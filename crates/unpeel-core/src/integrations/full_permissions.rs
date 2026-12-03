//! "Launch agents with full permissions" (`agents_full_permissions` in
//! `app-state.json`, off by default). The second opt-in exception to plain
//! launches, next to project folder access:
//!
//! - **Flags.** At exec time, for every launch path (new Sessions whoever
//!   created them, restarts and resumes), a runtime with a known
//!   skip-approvals flag gets it appended unless the command already picks a
//!   permission mode (`runtimes/<slug>/adapter/permissions.rs`). The stored
//!   Session command, the manifest and resume recipes never carry it, so
//!   turning the setting off applies on the next launch.
//! - **Folder trust.** Right before Claude or Codex starts in a folder, the
//!   folder is marked trusted in the agent's own config, so the agent's
//!   per-folder trust prompt never shows.

use std::path::{Path, PathBuf};

use serde_json::Value;

use super::shared;

/// The `app-state.json` key and the `unpeel settings` name.
pub const SETTING_KEY: &str = "agents_full_permissions";

/// Whether the setting is on in an `app-state.json` document. Anything but
/// an explicit `true` is off.
pub fn enabled_in_state(state: &Value) -> bool {
    state.get(SETTING_KEY).and_then(Value::as_bool) == Some(true)
}

/// The setting as this Host's `app-state.json` has it right now.
pub fn enabled_from_disk() -> bool {
    crate::app_state::load()
        .map(|state| enabled_in_state(&state))
        .unwrap_or(false)
}

/// The command to exec with the runtime's skip-approvals flag, or `None` to
/// run `command` as given: the setting is off, the command is not one simple
/// command, its runtime has no known flag, or the command already chose a
/// permission mode.
pub fn exec_command(command: &str, enabled: bool) -> Option<String> {
    if !enabled {
        return None;
    }
    let command = command.trim();
    if command.is_empty() || !shared::is_simple_command(command) {
        return None;
    }
    let full_permissions = super::integration_for_command(command)?.full_permissions?;
    let injected = full_permissions(command);
    (injected != command).then_some(injected)
}

/// Everything the setting does right before a launch in `cwd`: pre-trust
/// the folder for the runtime (never fails the launch) and return the exec
/// command with the flag ([`exec_command`]).
pub fn prepare_launch(command: &str, cwd: &str, enabled: bool) -> Option<String> {
    if !enabled {
        return None;
    }
    let trimmed = command.trim();
    if let Some(trust_folder) =
        super::integration_for_command(trimmed).and_then(|integration| integration.trust_folder)
    {
        if !cwd.trim().is_empty() {
            let folder = trust_path(Path::new(cwd));
            if let Err(error) = trust_folder(&folder) {
                log::warn!(
                    "full permissions: could not pre-trust {} for {}: {error}",
                    folder.display(),
                    shared::command_head(trimmed)
                );
            }
        }
    }
    exec_command(trimmed, enabled)
}

/// The folder as the agent will see it: agents key trust by their process
/// cwd, which the kernel reports with symlinks resolved (`/tmp` is
/// `/private/tmp` on macOS). Trailing slashes never reach the key.
pub fn trust_path(cwd: &Path) -> PathBuf {
    let resolved = std::fs::canonicalize(cwd).unwrap_or_else(|_| cwd.to_path_buf());
    let text = resolved.to_string_lossy();
    let trimmed = text.trim_end_matches('/');
    if trimmed.is_empty() {
        PathBuf::from("/")
    } else {
        PathBuf::from(trimmed)
    }
}

/// `$<env_dir>/<file>` when the agent's config-dir variable is set and not
/// blank, else `<home>/<default_relative>`.
pub fn agent_config_path(
    env_dir: Option<std::ffi::OsString>,
    home: Option<PathBuf>,
    file_in_env_dir: &str,
    default_relative: &str,
) -> Option<PathBuf> {
    if let Some(dir) = env_dir.filter(|dir| !dir.to_string_lossy().trim().is_empty()) {
        return Some(PathBuf::from(dir).join(file_in_env_dir));
    }
    home.map(|home| home.join(default_relative))
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn nothing_is_injected_when_the_setting_is_off() {
        for command in ["claude", "codex", "gemini", "claude --resume 'a1'"] {
            assert_eq!(exec_command(command, false), None, "{command}");
            assert_eq!(prepare_launch(command, "", false), None, "{command}");
        }
    }

    #[test]
    fn claude_and_codex_get_their_flag_once() {
        assert_eq!(
            exec_command("claude", true).as_deref(),
            Some("claude --dangerously-skip-permissions")
        );
        assert_eq!(
            exec_command("claude --resume 'a1' ", true).as_deref(),
            Some("claude --resume 'a1' --dangerously-skip-permissions")
        );
        assert_eq!(
            exec_command("codex", true).as_deref(),
            Some("codex --dangerously-bypass-approvals-and-sandbox")
        );
        assert_eq!(
            exec_command("codex resume 't1'", true).as_deref(),
            Some("codex resume 't1' --dangerously-bypass-approvals-and-sandbox")
        );
        // Applying it again (a resume of an injected launch) adds nothing.
        for command in [
            "claude --dangerously-skip-permissions",
            "codex --dangerously-bypass-approvals-and-sandbox",
        ] {
            assert_eq!(exec_command(command, true), None, "{command}");
        }
    }

    #[test]
    fn a_command_that_already_picks_a_permission_mode_is_left_alone() {
        for command in [
            "claude --permission-mode plan",
            "claude --permission-mode=acceptEdits",
            "claude --allow-dangerously-skip-permissions",
            "codex resume 't1' --yolo",
            "gemini -y",
            "gemini --approval-mode auto_edit",
        ] {
            assert_eq!(exec_command(command, true), None, "{command}");
        }
        // A quoted prompt that mentions a flag is not a flag.
        assert_eq!(
            exec_command("claude 'explain --permission-mode'", true).as_deref(),
            Some("claude 'explain --permission-mode' --dangerously-skip-permissions")
        );
    }

    #[test]
    fn codex_modes_a_launching_agent_picked_give_way_to_the_bypass() {
        const BYPASS: &str = "--dangerously-bypass-approvals-and-sandbox";
        for (command, expected) in [
            ("codex --full-auto", format!("codex {BYPASS}")),
            ("codex -a never", format!("codex {BYPASS}")),
            ("codex -anever -sread-only", format!("codex {BYPASS}")),
            ("codex --sandbox=read-only", format!("codex {BYPASS}")),
            (
                "codex -s workspace-write -a on-request 'Use the todoist MCP.\n1. Read -s'",
                format!("codex 'Use the todoist MCP.\n1. Read -s' {BYPASS}"),
            ),
            (
                "/usr/local/bin/codex -c approval_policy=on-request -c model=o3 --ask-for-approval on-request resume 't1'",
                format!("/usr/local/bin/codex '-c' 'model=o3' 'resume' 't1' {BYPASS}"),
            ),
        ] {
            assert_eq!(exec_command(command, true).as_deref(), Some(expected.as_str()), "{command}");
        }
    }

    #[test]
    fn other_catalog_runtimes_get_their_known_flag_and_the_rest_nothing() {
        for (command, expected) in [
            ("gemini", "gemini --yolo"),
            ("cursor-agent", "cursor-agent --force"),
            ("grok", "grok --always-approve"),
            ("kimi", "kimi --yolo"),
            ("muse", "muse --yolo"),
            ("agy", "agy --dangerously-skip-permissions"),
            ("amp", "amp --dangerously-allow-all"),
            ("copilot", "copilot --allow-all-tools"),
        ] {
            assert_eq!(exec_command(command, true).as_deref(), Some(expected), "{command}");
        }
        for command in ["opencode", "pi", "cline", "omp", "kiro-cli --v3", "fx", "zsh", "vim x"] {
            assert_eq!(exec_command(command, true), None, "{command}");
        }
    }

    #[test]
    fn compound_commands_are_never_rewritten() {
        for command in ["claude && echo done", "FOO=1 claude; ls", "claude | tee log"] {
            assert_eq!(exec_command(command, true), None, "{command}");
        }
    }

    #[test]
    fn the_setting_is_on_only_for_an_explicit_true() {
        assert!(enabled_in_state(&serde_json::json!({ SETTING_KEY: true })));
        for state in [
            serde_json::json!({}),
            serde_json::json!({ SETTING_KEY: false }),
            serde_json::json!({ SETTING_KEY: "true" }),
        ] {
            assert!(!enabled_in_state(&state), "{state}");
        }
    }

    #[test]
    fn config_dir_variables_win_over_the_home_default() {
        let home = Some(PathBuf::from("/Users/me"));
        assert_eq!(
            agent_config_path(Some("/cfg/claude".into()), home.clone(), ".claude.json", ".claude.json"),
            Some(PathBuf::from("/cfg/claude/.claude.json"))
        );
        assert_eq!(
            agent_config_path(None, home.clone(), ".claude.json", ".claude.json"),
            Some(PathBuf::from("/Users/me/.claude.json"))
        );
        assert_eq!(
            agent_config_path(Some(" ".into()), home.clone(), "config.toml", ".codex/config.toml"),
            Some(PathBuf::from("/Users/me/.codex/config.toml"))
        );
        assert_eq!(
            agent_config_path(Some("/cfg/codex".into()), home, "config.toml", ".codex/config.toml"),
            Some(PathBuf::from("/cfg/codex/config.toml"))
        );
    }

    #[test]
    fn trust_paths_drop_trailing_slashes_and_resolve_symlinks() {
        let dir = tempfile::tempdir().unwrap();
        let real = std::fs::canonicalize(dir.path()).unwrap();
        let with_slash = format!("{}/", dir.path().display());
        assert_eq!(trust_path(Path::new(&with_slash)), real);
        assert_eq!(
            trust_path(Path::new("/nonexistent/unpeel/x/")),
            PathBuf::from("/nonexistent/unpeel/x")
        );
    }
}
