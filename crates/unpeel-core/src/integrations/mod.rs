use portable_pty::CommandBuilder;

pub mod full_permissions;
pub mod install;
pub mod native_skills;
pub mod shared;

use crate::session_host::SessionHostLaunch;

/// Absolute path of the `unpeel-host` that hosts a session, exported to every
/// hosted child so Apps and scripts talk to the Host they run under.
pub const HOST_BIN_ENV: &str = "UNPEEL_HOST_BIN";
const APP_ACCENT_ENV: &str = "UNPEEL_APP_ACCENT";
/// `project.folders`: newline-separated effective folders of the Session's
/// project, primary first. Exported only when the project has two or more.
pub const PROJECT_FOLDERS_ENV: &str = "UNPEEL_PROJECT_FOLDERS";
/// `1` when this launch appended the runtime's workspace-dir flags
/// ([`folder_access_exec_command`]); unset otherwise.
pub const PROJECT_FOLDERS_ACCESS_ENV: &str = "UNPEEL_PROJECT_FOLDERS_ACCESS";

/// The command to EXEC for a launch, restart, or resume when the project's
/// `agent_folder_access` is on: `command` plus its runtime's workspace-dir
/// flags for every effective folder except `cwd`. `None` (run the command as
/// stored) unless all hold: the toggle is on, the project has two or more
/// effective folders, the command is one simple command, and its runtime
/// declares an `extra_dirs` adapter. The stored Session command never
/// carries these flags, so turning the toggle off applies on the next launch
/// and resume recipes never see them.
pub fn folder_access_exec_command(
    command: &str,
    cwd: &str,
    folders: &crate::state::ProjectFolderLaunch,
) -> Option<String> {
    if !folders.agent_folder_access || folders.folders.len() < 2 {
        return None;
    }
    let command = command.trim();
    if command.is_empty() || !shared::is_simple_command(command) {
        return None;
    }
    let extra_dirs = integration_for_command(command)?.extra_dirs?;
    let cwd = crate::state::normalize_project_folder_path(cwd);
    let dirs: Vec<String> = folders
        .folders
        .iter()
        .filter(|folder| crate::state::normalize_project_folder_path(folder) != cwd)
        .cloned()
        .collect();
    if dirs.is_empty() {
        return None;
    }
    let injected = extra_dirs(command, &dirs);
    (injected != command).then_some(injected)
}

/// Pre-trusts every folder [`folder_access_exec_command`] hands the agent,
/// in its runtime's own config, so Claude's "Adding a new directory" prompt
/// does not come back in each new Session. Turning folder access on is the
/// user's grant of those folders to agents. Never fails a launch.
pub fn trust_folder_access_dirs(
    command: &str,
    cwd: &str,
    folders: &crate::state::ProjectFolderLaunch,
) {
    if folder_access_exec_command(command, cwd, folders).is_none() {
        return;
    }
    let trimmed = command.trim();
    let Some(trust_folder) =
        integration_for_command(trimmed).and_then(|integration| integration.trust_folder)
    else {
        return;
    };
    let cwd = crate::state::normalize_project_folder_path(cwd);
    for folder in folders
        .folders
        .iter()
        .filter(|folder| crate::state::normalize_project_folder_path(folder) != cwd)
    {
        let path = full_permissions::trust_path(std::path::Path::new(folder));
        if let Err(error) = trust_folder(&path) {
            log::warn!(
                "folder access: could not pre-trust {} for {}: {error}",
                path.display(),
                shared::command_head(trimmed)
            );
        }
    }
}

#[derive(Clone, Copy)]
pub struct BuiltinPresetDefinition {
    pub id: &'static str,
    pub label: &'static str,
    pub command: &'static str,
    pub quick_launch: bool,
}

/// Marks a launch folder trusted in a runtime's own config; returns whether
/// the file changed.
pub type TrustFolderFn = fn(&std::path::Path) -> Result<bool, String>;

/// Where a runtime loads user skills from (`adapter/setup.rs`'s
/// `user_skills_dir`), given an environment lookup and the home directory.
/// Injected so tests never resolve the real home.
pub type SkillsDirFn = fn(
    &dyn Fn(&str) -> Option<std::ffi::OsString>,
    Option<&std::path::Path>,
) -> Option<std::path::PathBuf>;

/// A built-in runtime's compiled adapter.
///
/// Launching is provider-neutral: a preset runs its command in the user's
/// own login shell exactly as typed, with only Unpeel's generic session
/// environment exported (see [`configure_host_command`]). Nothing here
/// rewrites the command, wraps the executable, or edits provider
/// configuration at launch. Provider-specific behavior is limited to the
/// explicitly installed integration ([`Integration::install`]), the
/// resume recipe, and the one opt-in exception: `extra_dirs`, applied at
/// exec time only for a project with agent folder access on
/// ([`folder_access_exec_command`]).
#[derive(Clone, Copy)]
pub struct Integration {
    /// Escape interrupts the foreground turn in this runtime. Opt in only
    /// from a documented provider contract; generic terminal input has no
    /// lifecycle authority.
    pub escape_cancels_turn: bool,
    /// Install this runtime's Unpeel integration — lifecycle hooks and the
    /// persistent registration of the unified `unpeel` MCP server — into the
    /// provider's own global configuration. Idempotent, locked, and
    /// content-guarded. It runs only when the user asks
    /// (`unpeel integrations install`, the `integrations.install` Host verb)
    /// or when the Host refreshes an integration the user already installed
    /// after an upgrade; never as a side effect of launching or observing
    /// an agent.
    pub install: Option<fn() -> Result<(), String>>,
    pub resume_adapter: Option<crate::resume::ResumeAdapter>,
    /// The single opt-in exception to plain launches: when the user turned on
    /// a project's `agent_folder_access`, append this runtime's
    /// workspace-dir flags for the project's other folders to the command at
    /// exec time (`adapter/folders.rs`). Never applied to a stored command.
    pub extra_dirs: Option<fn(&str, &[String]) -> String>,
    /// The second opt-in exception, the app-wide "Launch agents with full
    /// permissions" setting (`agents_full_permissions`): this runtime's own
    /// skip-approvals flag, appended at exec time unless the command already
    /// picks a permission mode (`adapter/permissions.rs`). Never applied to a
    /// stored command.
    pub full_permissions: Option<fn(&str) -> String>,
    /// With full permissions on, mark a launch folder trusted in the
    /// runtime's own config right before it starts, so its per-folder trust
    /// prompt never shows. Returns whether the file changed.
    pub trust_folder: Option<TrustFolderFn>,
    /// The runtime's own user skills folder, where the integration writes
    /// Unpeel's native skills (`native_skills`).
    pub skills_dir: Option<SkillsDirFn>,
    /// Lists the runtime's own background agents and opens one in a terminal
    /// (`adapter/agents.rs`), so Unpeel can adopt them as Sessions.
    pub background_agents: Option<crate::external_agents::BackgroundAgentsAdapter>,
}

impl Integration {
    pub const fn new(install: Option<fn() -> Result<(), String>>) -> Self {
        Self {
            escape_cancels_turn: false,
            install,
            resume_adapter: None,
            extra_dirs: None,
            full_permissions: None,
            trust_folder: None,
            skills_dir: None,
            background_agents: None,
        }
    }

    pub const fn with_background_agents(
        mut self,
        adapter: crate::external_agents::BackgroundAgentsAdapter,
    ) -> Self {
        self.background_agents = Some(adapter);
        self
    }

    pub const fn with_full_permissions(mut self, full_permissions: fn(&str) -> String) -> Self {
        self.full_permissions = Some(full_permissions);
        self
    }

    pub const fn with_trust_folder(mut self, trust_folder: TrustFolderFn) -> Self {
        self.trust_folder = Some(trust_folder);
        self
    }

    pub const fn with_skills_dir(mut self, skills_dir: SkillsDirFn) -> Self {
        self.skills_dir = Some(skills_dir);
        self
    }

    pub const fn with_escape_cancellation(mut self) -> Self {
        self.escape_cancels_turn = true;
        self
    }

    pub const fn with_extra_dirs(mut self, extra_dirs: fn(&str, &[String]) -> String) -> Self {
        self.extra_dirs = Some(extra_dirs);
        self
    }

    pub const fn with_resume_adapter(
        mut self,
        resume_adapter: crate::resume::ResumeAdapter,
    ) -> Self {
        self.resume_adapter = Some(resume_adapter);
        self
    }
}

include!(concat!(
    env!("OUT_DIR"),
    "/integration_adapters_generated.rs"
));

/// Every runtime that can list its background agents, by legacy slug.
pub fn background_agent_adapters() -> Vec<(
    &'static str,
    crate::external_agents::BackgroundAgentsAdapter,
)> {
    INTEGRATIONS
        .iter()
        .filter_map(|(slug, integration)| {
            integration
                .background_agents
                .map(|adapter| (*slug, adapter))
        })
        .collect()
}

pub(crate) fn integration_for_id(tool: &str) -> Option<&'static Integration> {
    let normalized = tool.trim();
    INTEGRATIONS
        .iter()
        .find(|(legacy_slug, _)| legacy_slug.eq_ignore_ascii_case(normalized))
        .map(|(_, integration)| integration)
}

pub(crate) fn runtime_for_command(
    command: &str,
) -> Option<&'static crate::runtime_catalog::RuntimeDescriptor> {
    crate::runtime_catalog::builtin_runtime_catalog()
        .by_command_alias_for_current_platform(command_head(command))
}

pub(crate) fn integration_for_command(command: &str) -> Option<&'static Integration> {
    let runtime = runtime_for_command(command)?;
    integration_for_id(&runtime.legacy_slug)
}

pub(crate) fn runtime_for_dispatch(
    runtime_or_command: &str,
) -> Option<&'static crate::runtime_catalog::RuntimeDescriptor> {
    let catalog = crate::runtime_catalog::builtin_runtime_catalog();
    catalog
        .by_legacy_slug_for_current_platform(runtime_or_command)
        .or_else(|| {
            catalog
                .by_id(runtime_or_command)
                .filter(|runtime| runtime.supports_current_platform())
        })
        .or_else(|| runtime_for_command(runtime_or_command))
}

fn integration_for_dispatch(runtime_or_command: &str) -> Option<&'static Integration> {
    let runtime = runtime_for_dispatch(runtime_or_command)?;
    integration_for_id(&runtime.legacy_slug)
}

pub fn command_head(command: &str) -> &str {
    shared::command_head(command)
}

pub fn builtin_presets() -> &'static [BuiltinPresetDefinition] {
    BUILTIN_PRESETS
}

/// Whether a preset with this command may be starred for Quick Launch. A
/// catalog runtime answers with its descriptor flag (fx opts out); any other
/// non-empty command — an App or a plain custom command — may be starred
/// and becomes its own quick-launch chip (community #13). The empty
/// blank-terminal pseudo-preset never is; the sidebar strip draws that chip
/// itself.
pub fn preset_supports_quick_launch(command: &str) -> bool {
    match runtime_for_command(command) {
        Some(runtime) => runtime.supports_quick_launch,
        None => !command.trim().is_empty(),
    }
}

pub fn uses_hook_port(tool: &str) -> bool {
    runtime_for_dispatch(tool)
        .map(|runtime| runtime.lifecycle.uses_hook_port())
        .unwrap_or(false)
}

/// Whether `tool` (a legacy slug, catalog id, or command) names a runtime
/// with an installable Unpeel integration.
pub fn has_integration_installer(tool: &str) -> bool {
    integration_for_dispatch(tool).is_some_and(|integration| integration.install.is_some())
}

/// The user skills folder resolver of `tool`'s runtime, if it has one.
pub(crate) fn integration_skills_dir(tool: &str) -> Option<SkillsDirFn> {
    integration_for_dispatch(tool).and_then(|integration| integration.skills_dir)
}

/// Run the runtime's integration installer. Callers are the explicit install
/// surfaces and the post-upgrade refresh in [`install`]; the launch path
/// never calls this.
pub(crate) fn run_integration_installer(tool: &str) -> Result<(), String> {
    match integration_for_dispatch(tool).and_then(|integration| integration.install) {
        Some(installer) => installer(),
        None => Err(format!("{tool} has no Unpeel integration to install")),
    }
}

/// Export Unpeel's generic session environment into a hosted PTY. This is
/// the whole of what a launch adds on top of the user's login shell: the
/// session identity hook scripts and the MCP server read, the Host binary,
/// the installed-Apps bin, the workspace accent, and the hook port.
/// Provider-specific variables never appear here.
pub fn configure_host_command(
    launch: &SessionHostLaunch,
    cmd: &mut CommandBuilder,
    shell_prelude: &mut Vec<String>,
) -> Result<(), String> {
    let folders = crate::state::project_folder_launch_from_disk(&launch.session.project_id);
    let injected =
        folder_access_exec_command(&launch.session.command, &launch.cwd, &folders).is_some();
    configure_host_command_with_folders(launch, cmd, shell_prelude, &folders, injected)
}

/// [`configure_host_command`] with the project's folder facts already read;
/// `folder_access_injected` says whether the exec command carries the
/// runtime's workspace-dir flags.
pub fn configure_host_command_with_folders(
    launch: &SessionHostLaunch,
    cmd: &mut CommandBuilder,
    shell_prelude: &mut Vec<String>,
    project_folders: &crate::state::ProjectFolderLaunch,
    folder_access_injected: bool,
) -> Result<(), String> {
    // The unified MCP host uses this identity for every domain. These paths
    // must also be explicit for hookless headless/CLI launches: otherwise an
    // isolated `UNPEEL_HOME` can fall back to the user's default ~/.unpeel.
    let session_dir = crate::app_paths::app_sessions_root().join(&launch.session.id);
    let session_dir_value = session_dir.to_string_lossy().to_string();
    let home = crate::app_paths::unpeel_home();
    let registry_value = home.join("app-ports").to_string_lossy().to_string();
    let trace_value = home
        .join("hooks")
        .join("trace.log")
        .to_string_lossy()
        .to_string();
    cmd.env("UNPEEL_SESSION_ID", &launch.session.id);
    cmd.env("UNPEEL_SESSION_DIR", &session_dir_value);
    cmd.env("UNPEEL_APP_PORT_REGISTRY_FILE", &registry_value);
    cmd.env("UNPEEL_HOOK_TRACE_FILE", &trace_value);
    shell_prelude.push(format!(
        "export UNPEEL_SESSION_ID={} UNPEEL_SESSION_DIR={} UNPEEL_APP_PORT_REGISTRY_FILE={} UNPEEL_HOOK_TRACE_FILE={}",
        shared::shell_quote(&launch.session.id),
        shared::shell_quote(&session_dir_value),
        shared::shell_quote(&registry_value),
        shared::shell_quote(&trace_value),
    ));

    // Installed Unpeel Apps live in the Host's own `apps/bin`, which no
    // shell startup file knows about. Put it first in PATH — on the child
    // process for blank terminals (rc files may reorder it but keep it) and
    // through the prelude for command launches (which run after rc files) —
    // so an App launched by name from the launch list, a script, or an agent
    // resolves. The directory holds only App binaries, so it shadows nothing.
    let apps_bin = crate::app_installer::install_dir(&home)
        .to_string_lossy()
        .to_string();
    let inherited_path = cmd
        .get_env("PATH")
        .map(|value| value.to_string_lossy().to_string())
        .or_else(|| std::env::var("PATH").ok())
        .unwrap_or_default();
    let child_path = if inherited_path.split(':').any(|dir| dir == apps_bin) {
        inherited_path
    } else if inherited_path.is_empty() {
        apps_bin.clone()
    } else {
        format!("{apps_bin}:{inherited_path}")
    };
    cmd.env("PATH", &child_path);
    shell_prelude.push(format!(
        "export PATH={}:\"$PATH\"",
        shared::shell_quote(&apps_bin),
    ));

    // Every hosted child must reach THIS Host's own binary — never whatever
    // `unpeel-host` happens to sit on the user's PATH (a stale CLI install
    // there answers with an older protocol). Unpeel Apps use it to spawn the
    // unified MCP server for peer discovery and agent handoff, and the
    // installed MCP shim (`integrations::install::mcp_shim_path`) prefers it
    // over the path recorded at install time.
    if let Ok(host_bin) = crate::session_host::resolve_current_executable() {
        let host_bin = host_bin.to_string_lossy().to_string();
        cmd.env(HOST_BIN_ENV, &host_bin);
        shell_prelude.push(format!(
            "export {HOST_BIN_ENV}={}",
            shared::shell_quote(&host_bin),
        ));
    }

    // Frontends resolve the most local applicable color before launch:
    // project folder first, then workspace. Keep this an explicit hosted
    // environment value and clear any inherited parent-session accent when
    // the launch has none, so standalone/default styling remains honest.
    if let Some(accent) = launch.app_accent.as_deref().and_then(normalize_app_accent) {
        cmd.env(APP_ACCENT_ENV, &accent);
        shell_prelude.push(format!(
            "export {APP_ACCENT_ENV}={}",
            shared::shell_quote(&accent),
        ));
    } else {
        cmd.env_remove(APP_ACCENT_ENV);
        shell_prelude.push(format!("unset {APP_ACCENT_ENV}"));
    }

    // Multi-folder projects: generic session environment only (a launch
    // never appends provider flags). Read at launch, so a restart or resume
    // sees the project's current folders.
    let folders = &project_folders.folders;
    if folders.len() >= 2 {
        let value = folders.join("\n");
        cmd.env(PROJECT_FOLDERS_ENV, &value);
        shell_prelude.push(format!(
            "export {PROJECT_FOLDERS_ENV}={}",
            shared::shell_quote(&value),
        ));
    } else {
        cmd.env_remove(PROJECT_FOLDERS_ENV);
        shell_prelude.push(format!("unset {PROJECT_FOLDERS_ENV}"));
    }
    if folder_access_injected {
        cmd.env(PROJECT_FOLDERS_ACCESS_ENV, "1");
        shell_prelude.push(format!("export {PROJECT_FOLDERS_ACCESS_ENV}=1"));
    } else {
        cmd.env_remove(PROJECT_FOLDERS_ACCESS_ENV);
        shell_prelude.push(format!("unset {PROJECT_FOLDERS_ACCESS_ENV}"));
    }

    if let Some(port) = launch.hook_port {
        let port_value = port.to_string();
        // Hook scripts persist the last lifecycle event into the session dir
        // (last-hook-event.json) so a restarted app can re-seed busy/attention
        // state. The shared paths above keep that state workspace-isolated.
        cmd.env("UNPEEL_APP_PORT", &port_value);
        shell_prelude.push(format!(
            "export UNPEEL_APP_PORT={}",
            shared::shell_quote(&port_value),
        ));
    } else {
        // `unpeel create` can itself run inside another hosted Session. Never
        // let the nested child inherit its parent's hook endpoint.
        cmd.env_remove("UNPEEL_APP_PORT");
        shell_prelude.push("unset UNPEEL_APP_PORT".to_string());
    }

    Ok(())
}

fn normalize_app_accent(value: &str) -> Option<String> {
    let value = value.trim();
    let digits = value.strip_prefix('#').unwrap_or(value);
    if digits.len() != 6 || !digits.bytes().all(|byte| byte.is_ascii_hexdigit()) {
        return None;
    }
    Some(format!("#{}", digits.to_ascii_uppercase()))
}

/// Evidence that the agent this Session launches can actually reach the
/// unified `unpeel` MCP server: the runtime declares the domain, the user has
/// installed its Unpeel integration on this Host, and the launch grants the
/// domain. Domain authorization is recorded independently on the Session
/// manifest; this is only setup evidence, so clients never mistake a launch
/// grant for a configured provider.
#[derive(Debug, Clone, Copy, Default, PartialEq, Eq)]
pub struct McpRegistrationEvidence {
    pub sessions: bool,
    pub browser: bool,
}

pub fn mcp_registration_evidence(
    tool: &str,
    mcp_enabled: bool,
    browser_mcp_enabled: bool,
) -> McpRegistrationEvidence {
    mcp_registration_evidence_in(
        &crate::app_paths::unpeel_home(),
        tool,
        mcp_enabled,
        browser_mcp_enabled,
    )
}

pub fn mcp_registration_evidence_in(
    home: &std::path::Path,
    tool: &str,
    mcp_enabled: bool,
    browser_mcp_enabled: bool,
) -> McpRegistrationEvidence {
    if !(mcp_enabled || browser_mcp_enabled) {
        return McpRegistrationEvidence::default();
    }
    let Some(runtime) = runtime_for_dispatch(tool) else {
        return McpRegistrationEvidence::default();
    };
    if !install::is_installed_in(home, &runtime.legacy_slug) {
        return McpRegistrationEvidence::default();
    }
    let supports = |capability| runtime.capabilities.contains(&capability);
    McpRegistrationEvidence {
        sessions: mcp_enabled && supports(crate::runtime_catalog::RuntimeCapability::McpSessions),
        browser: browser_mcp_enabled
            && supports(crate::runtime_catalog::RuntimeCapability::McpBrowser),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn custom_commands_can_be_quick_launched_but_a_blank_terminal_cannot() {
        assert!(preset_supports_quick_launch("my-tool --serve"));
        assert!(preset_supports_quick_launch("./scripts/dev.sh"));
        assert!(!preset_supports_quick_launch(""));
        assert!(!preset_supports_quick_launch("   "));
        assert!(preset_supports_quick_launch("claude"));
    }

    #[test]
    fn runtime_catalog_generated_registry_preserves_legacy_order_and_metadata() {
        let catalog = crate::runtime_catalog::builtin_runtime_catalog();
        let slugs = INTEGRATIONS
            .iter()
            .map(|(slug, _)| *slug)
            .collect::<Vec<_>>();
        let mut catalog_adapters = catalog
            .current_platform_descriptors()
            .filter(|runtime| {
                runtime
                    .adapter
                    .as_deref()
                    .is_some_and(|adapter| adapter.starts_with("builtin:"))
            })
            .collect::<Vec<_>>();
        catalog_adapters.sort_by_key(|runtime| runtime.legacy_order);
        assert_eq!(
            catalog_adapters
                .iter()
                .map(|runtime| runtime.legacy_slug.as_str())
                .collect::<Vec<_>>(),
            slugs,
            "every built-in descriptor must produce exactly one integration entry"
        );

        let mut catalog_preset_runtimes =
            catalog.current_platform_descriptors().collect::<Vec<_>>();
        catalog_preset_runtimes.sort_by(|left, right| {
            left.legacy_order
                .unwrap_or(u16::MAX)
                .cmp(&right.legacy_order.unwrap_or(u16::MAX))
                .then_with(|| left.slug.cmp(&right.slug))
                .then_with(|| left.id.cmp(&right.id))
        });
        let catalog_presets = catalog_preset_runtimes
            .iter()
            .flat_map(|runtime| runtime.suggested_presets.iter())
            .collect::<Vec<_>>();
        assert_eq!(catalog_presets.len(), BUILTIN_PRESETS.len());
        assert_eq!(catalog_presets.len(), BUILTIN_PRESET_IDS.len());
        for (catalog_preset, generated_preset) in catalog_presets.into_iter().zip(BUILTIN_PRESETS) {
            assert_eq!(catalog_preset.id, generated_preset.id);
            assert_eq!(catalog_preset.label, generated_preset.label);
            assert_eq!(catalog_preset.command, generated_preset.command);
            assert_eq!(catalog_preset.quick_launch, generated_preset.quick_launch);
        }
        for (preset_id, generated_preset) in BUILTIN_PRESET_IDS.iter().zip(BUILTIN_PRESETS) {
            assert_eq!(*preset_id, generated_preset.id);
        }

        for (legacy_slug, _) in INTEGRATIONS {
            let runtime = catalog
                .by_legacy_slug(legacy_slug)
                .unwrap_or_else(|| panic!("catalog missing {legacy_slug}"));
            assert!(runtime.supports_current_platform());
            assert_eq!(
                uses_hook_port(legacy_slug),
                runtime.lifecycle.uses_hook_port()
            );
            assert_eq!(
                preset_supports_quick_launch(legacy_slug),
                runtime.supports_quick_launch
            );

            let integration = integration_for_id(legacy_slug).expect("generated integration");
            assert_eq!(
                has_integration_installer(legacy_slug),
                integration.install.is_some(),
                "{legacy_slug}: installer dispatch must follow the adapter callback"
            );
            let declares_mcp = runtime.capabilities.iter().any(|capability| {
                matches!(
                    capability,
                    crate::runtime_catalog::RuntimeCapability::McpSessions
                        | crate::runtime_catalog::RuntimeCapability::McpBrowser
                        | crate::runtime_catalog::RuntimeCapability::McpComputer
                )
            });
            if declares_mcp || runtime.lifecycle.uses_hook_port() {
                assert!(
                    integration.install.is_some(),
                    "{legacy_slug}: hooks or MCP capabilities need an installer"
                );
            }
            // Catalog ids dispatch like legacy slugs, so every install
            // surface can accept either spelling.
            assert!(std::ptr::eq(
                integration_for_dispatch(&runtime.id).expect("id dispatch"),
                integration
            ));
        }
    }

    #[test]
    fn command_dispatch_normalizes_absolute_paths_and_every_declared_alias() {
        let catalog = crate::runtime_catalog::builtin_runtime_catalog();
        for runtime in catalog
            .current_platform_descriptors()
            .filter(|runtime| runtime.adapter.is_some())
        {
            let expected = integration_for_id(&runtime.legacy_slug).expect("generated integration");
            for alias in &runtime.detection.command_aliases {
                for command in [
                    alias.clone(),
                    format!("/opt/unpeel/bin/{alias} --test-flag"),
                ] {
                    let actual = integration_for_command(&command)
                        .unwrap_or_else(|| panic!("missing dispatch for {command}"));
                    assert!(
                        std::ptr::eq(actual, expected),
                        "{command} did not dispatch through {}",
                        runtime.legacy_slug
                    );
                    assert_eq!(
                        runtime_for_command(&command).map(|value| value.id.as_str()),
                        Some(runtime.id.as_str())
                    );
                    assert_eq!(uses_hook_port(&command), runtime.lifecycle.uses_hook_port());
                    assert_eq!(
                        preset_supports_quick_launch(&command),
                        runtime.supports_quick_launch
                    );
                }
            }
        }

        assert!(integration_for_command("/opt/unpeel/bin/not-an-agent --flag").is_none());
        assert!(!has_integration_installer("/opt/unpeel/bin/not-an-agent"));
        assert!(run_integration_installer("/opt/unpeel/bin/not-an-agent").is_err());
    }

    #[test]
    fn folder_access_injects_runtime_flags_only_when_every_gate_holds() {
        use crate::state::ProjectFolderLaunch;
        let on = ProjectFolderLaunch {
            folders: vec!["/src/app".into(), "/src/my api".into(), "/docs".into()],
            agent_folder_access: true,
        };
        assert_eq!(
            folder_access_exec_command("claude --resume 'a1'", "/src/app", &on).as_deref(),
            Some("claude --resume 'a1' --add-dir '/src/my api' --add-dir '/docs'")
        );
        // The session's own folder is never repeated (trailing slash too).
        assert_eq!(
            folder_access_exec_command("codex --full-auto", "/src/my api/", &on).as_deref(),
            Some("codex --full-auto --add-dir '/src/app' --add-dir '/docs'")
        );
        assert_eq!(
            folder_access_exec_command("gemini", "/docs", &on).as_deref(),
            Some("gemini --include-directories '/src/app,/src/my api'")
        );
        // Off, fewer than two folders, no adapter, unknown or compound
        // commands, and blank terminals all run exactly as stored.
        let off = ProjectFolderLaunch {
            agent_folder_access: false,
            ..on.clone()
        };
        let single = ProjectFolderLaunch {
            folders: vec!["/src/app".into()],
            agent_folder_access: true,
        };
        assert_eq!(folder_access_exec_command("claude", "/src/app", &off), None);
        assert_eq!(
            folder_access_exec_command("claude", "/src/app", &single),
            None
        );
        for command in [
            "",
            "my-script --flag",
            "opencode",
            "claude && echo done",
            "claude; rm -rf x",
            "claude \"$(whoami)\"",
            "claude -- 'prompt'",
            "claude # comment",
        ] {
            assert_eq!(
                folder_access_exec_command(command, "/src/app", &on),
                None,
                "{command:?}"
            );
        }
        // Quoted metacharacters stay plain arguments.
        assert!(folder_access_exec_command("claude 'a && b'", "/src/app", &on).is_some());
    }

    #[test]
    fn simple_command_scanner_respects_quotes() {
        assert!(shared::is_simple_command("claude --model 'opus;x' \"a|b\""));
        assert!(shared::is_simple_command("claude a\\;b"));
        assert!(!shared::is_simple_command("claude 'unterminated"));
        assert!(!shared::is_simple_command("claude \"$HOME\""));
        assert!(!shared::is_simple_command("claude > out.txt"));
        assert!(!shared::is_simple_command("claude\nrm x"));
        assert!(shared::is_simple_command("claude --x=a#b"));
    }

    /// A launch grant is never registration evidence on its own: the
    /// runtime must declare the domain and the user must have installed its
    /// integration on this Host (nothing is installed in a test home).
    #[test]
    fn registration_evidence_requires_an_installed_integration() {
        let home = std::path::PathBuf::from(format!("/tmp/upe-{}", std::process::id()));
        let _ = std::fs::remove_dir_all(&home);
        std::fs::create_dir_all(&home).unwrap();
        for tool in ["codex", "claude", "kiro-cli", "pi", "cat"] {
            assert_eq!(
                mcp_registration_evidence_in(&home, tool, true, true),
                McpRegistrationEvidence::default(),
                "{tool}"
            );
        }
        // Installed + declared + granted is the only true shape.
        std::fs::create_dir_all(home.join("integrations")).unwrap();
        std::fs::write(
            home.join("integrations").join("claude.json"),
            r#"{"schema":1,"host_build_id":"x","host_version":"0","installed_at_ms":1}"#,
        )
        .unwrap();
        assert_eq!(
            mcp_registration_evidence_in(&home, "claude", true, false),
            McpRegistrationEvidence {
                sessions: true,
                browser: false
            }
        );
        assert_eq!(
            mcp_registration_evidence_in(&home, "claude", false, false),
            McpRegistrationEvidence::default()
        );
        let _ = std::fs::remove_dir_all(&home);
    }

    /// The hook env block must pin the registry/trace fallback paths to this
    /// instance's UNPEEL_HOME — otherwise a workspace instance's hook scripts
    /// broadcast against (and trace into) the real ~/.unpeel.
    #[test]
    fn hook_env_block_pins_registry_and_trace_to_unpeel_home() {
        let launch: SessionHostLaunch = serde_json::from_value(serde_json::json!({
            "session": {
                "id": "test-session",
                "project_id": "test-project",
                "label": "test",
                "command": "sh"
            },
            "cwd": "/tmp",
            "dark_mode": null,
            "hook_port": 4321
        }))
        .expect("launch fixture");
        let mut cmd = CommandBuilder::new("true");
        let mut prelude = Vec::new();
        configure_host_command(&launch, &mut cmd, &mut prelude).expect("configure");
        let exports = prelude.join("\n");
        let home = crate::app_paths::unpeel_home();
        let registry = shared::shell_quote(&home.join("app-ports").to_string_lossy());
        let trace = shared::shell_quote(&home.join("hooks").join("trace.log").to_string_lossy());
        assert!(
            exports.contains(&format!("UNPEEL_APP_PORT_REGISTRY_FILE={registry}")),
            "registry path missing from prelude: {exports}"
        );
        assert!(
            exports.contains(&format!("UNPEEL_HOOK_TRACE_FILE={trace}")),
            "trace path missing from prelude: {exports}"
        );
    }

    #[test]
    fn hosted_app_accent_is_normalized_and_exported() {
        let launch: SessionHostLaunch = serde_json::from_value(serde_json::json!({
            "session": {
                "id": "accent-session",
                "project_id": "test-project",
                "label": "test",
                "command": "sh"
            },
            "cwd": "/tmp",
            "dark_mode": true,
            "app_accent": " 4ec3c9 "
        }))
        .expect("launch fixture");
        let mut cmd = CommandBuilder::new("true");
        let mut prelude = Vec::new();

        configure_host_command(&launch, &mut cmd, &mut prelude).expect("configure");

        assert_eq!(
            cmd.get_env(APP_ACCENT_ENV),
            Some(std::ffi::OsStr::new("#4EC3C9"))
        );
        assert!(prelude
            .join("\n")
            .contains("export UNPEEL_APP_ACCENT='#4EC3C9'"));
    }

    #[test]
    fn hookless_launch_keeps_mcp_identity_and_workspace_paths_without_parent_port() {
        let launch: SessionHostLaunch = serde_json::from_value(serde_json::json!({
            "session": {
                "id": "headless-session",
                "project_id": "test-project",
                "label": "test",
                "command": "sh"
            },
            "cwd": "/tmp",
            "dark_mode": null
        }))
        .expect("launch fixture");
        let mut cmd = CommandBuilder::new("true");
        cmd.env("UNPEEL_APP_PORT", "9999");
        cmd.env(APP_ACCENT_ENV, "#D97757");
        let mut prelude = Vec::new();

        configure_host_command(&launch, &mut cmd, &mut prelude).expect("configure");

        let session_dir = crate::app_paths::app_sessions_root().join("headless-session");
        let home = crate::app_paths::unpeel_home();
        assert_eq!(
            cmd.get_env("UNPEEL_SESSION_ID"),
            Some(std::ffi::OsStr::new("headless-session"))
        );
        assert_eq!(
            cmd.get_env("UNPEEL_SESSION_DIR"),
            Some(session_dir.as_os_str())
        );
        assert_eq!(
            cmd.get_env("UNPEEL_APP_PORT_REGISTRY_FILE"),
            Some(home.join("app-ports").as_os_str())
        );
        assert_eq!(
            cmd.get_env("UNPEEL_HOOK_TRACE_FILE"),
            Some(home.join("hooks").join("trace.log").as_os_str())
        );
        assert_eq!(cmd.get_env("UNPEEL_APP_PORT"), None);
        assert_eq!(cmd.get_env(APP_ACCENT_ENV), None);
        let host_bin = crate::session_host::resolve_current_executable().expect("current exe");
        assert_eq!(cmd.get_env(HOST_BIN_ENV), Some(host_bin.as_os_str()));
        let apps_bin = crate::app_installer::install_dir(&home)
            .to_string_lossy()
            .to_string();
        let child_path = cmd.get_env("PATH").unwrap().to_string_lossy().to_string();
        assert_eq!(child_path.split(':').next(), Some(apps_bin.as_str()));

        let exports = prelude.join("\n");
        assert!(exports.contains("UNPEEL_SESSION_ID='headless-session'"));
        assert!(exports.contains("UNPEEL_SESSION_DIR="));
        assert!(exports.contains("UNPEEL_APP_PORT_REGISTRY_FILE="));
        assert!(exports.contains("UNPEEL_HOOK_TRACE_FILE="));
        assert!(exports.contains("unset UNPEEL_APP_PORT"));
        assert!(exports.contains("unset UNPEEL_APP_ACCENT"));
        assert!(exports.contains(&format!(
            "export UNPEEL_HOST_BIN={}",
            shared::shell_quote(&host_bin.to_string_lossy())
        )));
        assert!(exports.contains(&format!(
            "export PATH={}:\"$PATH\"",
            shared::shell_quote(&apps_bin)
        )));
    }

    /// A launched agent command reaches the PTY untouched: no provider
    /// variable, wrapper directory, or injected flag appears in what the
    /// login shell runs.
    #[test]
    fn launch_environment_carries_no_provider_specific_variables() {
        let launch: SessionHostLaunch = serde_json::from_value(serde_json::json!({
            "session": {
                "id": "plain-session",
                "project_id": "test-project",
                "label": "test",
                "command": "codex --dangerously-bypass-approvals-and-sandbox"
            },
            "cwd": "/tmp",
            "dark_mode": null,
            "hook_port": 4321,
            "mcp_enabled": true,
            "browser_mcp_enabled": true
        }))
        .expect("launch fixture");
        let mut cmd = CommandBuilder::new("true");
        let mut prelude = Vec::new();
        configure_host_command(&launch, &mut cmd, &mut prelude).expect("configure");
        let exports = prelude.join("\n");
        for forbidden in [
            "UNPEEL_MCP_BIN",
            "UNPEEL_REAL_CODEX_BIN",
            "UNPEEL_ORIGINAL_PATH",
            "hooks/bin",
            "UNPEEL_SESSIONS_MCP_ENABLED",
            "UNPEEL_KIRO_",
            "CLINE_",
            "MUSE_EXPERIMENTAL_PLUGINS",
            "OPENCODE_CONFIG_DIR",
            "GROK_",
        ] {
            assert!(
                !exports.contains(forbidden),
                "{forbidden} leaked: {exports}"
            );
            assert!(
                cmd.get_env(forbidden).is_none(),
                "{forbidden} set on the child"
            );
        }
    }
}
