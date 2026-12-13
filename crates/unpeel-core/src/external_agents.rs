//! Agents running outside Unpeel — a runtime's own background agents (Claude
//! Code's `claude --bg` / agent view) — adopted as first-class Sessions.
//!
//! A runtime package that can list its background agents ships
//! `adapter/agents.rs` exposing `ADAPTER: BackgroundAgentsAdapter`. Each
//! workspace worker runs [`adoption_pass`] periodically (off its main
//! thread): every listed agent that no live Session already holds becomes a
//! Session running the runtime's attach command (a live terminal on the
//! agent) in the project whose folder contains the agent's cwd, in the
//! workspace that owns that project. The Session records the agent's
//! conversation as its provider conversation, so transcripts, recents, and
//! caller identity (`mcp_host::adopt_caller_identity`) resolve to it.
//!
//! The agent's own hooks carry the environment of whatever Session first
//! started the runtime's daemon, so they cannot be trusted to reach this
//! Session; the pass reports each adopted Session's listed state instead and
//! the worker feeds it to the activity engine.

use crate::session_host::{HostedSessionManifest, HostedSessionState};
use std::collections::HashMap;
use std::path::{Path, PathBuf};

/// What a runtime reports about one of its background agents.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ListedAgent {
    /// The handle the runtime's attach command takes (Claude's short id).
    pub handle: String,
    /// The provider conversation id.
    pub conversation_id: String,
    pub name: String,
    pub cwd: String,
    pub state: ListedState,
    /// Conversations this one was forked from (a session the user sent to
    /// the background continues as a fork). A Session holding any of them
    /// already shows this agent's origin, so it is not adopted again.
    pub derived_from: Vec<String>,
}

#[derive(Debug, Clone, Copy, PartialEq, Eq, Hash)]
pub enum ListedState {
    Working,
    Blocked,
    Done,
}

/// A runtime's background-agent capability (`adapter/agents.rs`).
#[derive(Clone, Copy)]
pub struct BackgroundAgentsAdapter {
    /// Every live background agent, read-only and non-interactive.
    pub list: fn() -> Result<Vec<ListedAgent>, String>,
    /// The command that opens a live terminal on the agent.
    pub attach_command: fn(&str) -> String,
}

/// An adopted Session of this workspace and the state its agent reported.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AdoptedState {
    pub session_id: String,
    pub state: ListedState,
}

#[derive(Debug, Default, Clone, PartialEq, Eq)]
pub struct PassReport {
    pub adopted: Vec<String>,
    pub states: Vec<AdoptedState>,
}

/// Resolve an executable the way a login shell would find it, without
/// running one: `PATH`, then the usual per-user install locations (a Host
/// started by launchd has a minimal `PATH`).
pub fn find_executable(name: &str) -> Option<PathBuf> {
    let home = dirs::home_dir().unwrap_or_default();
    let mut dirs: Vec<PathBuf> = std::env::var_os("PATH")
        .map(|path| std::env::split_paths(&path).collect())
        .unwrap_or_default();
    dirs.extend([
        home.join(".local/bin"),
        home.join(".claude/local"),
        home.join(".npm-global/bin"),
        home.join(".bun/bin"),
        PathBuf::from("/opt/homebrew/bin"),
        PathBuf::from("/usr/local/bin"),
    ]);
    dirs.into_iter()
        .map(|dir| dir.join(name))
        .find(|candidate| is_executable(candidate))
}

fn is_executable(path: &Path) -> bool {
    use std::os::unix::fs::PermissionsExt;
    std::fs::metadata(path)
        .is_ok_and(|meta| meta.is_file() && meta.permissions().mode() & 0o111 != 0)
}

/// Whether this process's home may adopt agents: only the machine home or a
/// registered workspace. A private home (tests, blank dev instances) never
/// sees the user's real background agents.
pub fn adoption_enabled() -> bool {
    if std::env::var("UNPEEL_EXTERNAL_AGENTS").is_ok_and(|value| value.trim() == "0") {
        return false;
    }
    let current = crate::app_paths::unpeel_home();
    workspace_homes()
        .iter()
        .any(|home| same_dir(home, &current))
}

fn same_dir(a: &Path, b: &Path) -> bool {
    match (a.canonicalize(), b.canonicalize()) {
        (Ok(a), Ok(b)) => a == b,
        _ => a == b,
    }
}

/// The machine home, then every registered workspace home.
pub fn workspace_homes() -> Vec<PathBuf> {
    let real = crate::app_paths::real_unpeel_home();
    let mut homes = vec![real.clone()];
    for record in crate::app_paths::read_workspace_registry(&real) {
        if !homes.iter().any(|home| same_dir(home, &record.home)) {
            homes.push(record.home);
        }
    }
    homes
}

/// One project folder in one workspace home.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct ProjectFolder {
    pub home: PathBuf,
    pub project_id: String,
    pub folder: String,
}

pub fn project_folders(home: &Path) -> Vec<ProjectFolder> {
    let Ok(raw) = std::fs::read(home.join("app-state.json")) else {
        return Vec::new();
    };
    let Ok(value) = serde_json::from_slice::<serde_json::Value>(&raw) else {
        return Vec::new();
    };
    let mut result = Vec::new();
    for project in value
        .get("projects")
        .and_then(|projects| projects.as_array())
        .into_iter()
        .flatten()
    {
        if project.get("is_folder").and_then(|v| v.as_bool()) == Some(true) {
            continue;
        }
        let Some(id) = project.get("id").and_then(|v| v.as_str()) else {
            continue;
        };
        let mut folders: Vec<String> = project
            .get("path")
            .and_then(|v| v.as_str())
            .into_iter()
            .map(str::to_owned)
            .collect();
        for folder in project
            .get("folders")
            .and_then(|v| v.as_array())
            .into_iter()
            .flatten()
        {
            if let Some(path) = folder.get("path").and_then(|v| v.as_str()) {
                folders.push(path.to_owned());
            }
        }
        for folder in folders {
            let folder = folder.trim_end_matches('/').to_owned();
            if !folder.is_empty() {
                result.push(ProjectFolder {
                    home: home.to_path_buf(),
                    project_id: id.to_owned(),
                    folder,
                });
            }
        }
    }
    result
}

/// The project folder that most specifically contains `cwd`, across every
/// workspace.
pub fn owning_project<'a>(cwd: &str, folders: &'a [ProjectFolder]) -> Option<&'a ProjectFolder> {
    let cwd = cwd.trim_end_matches('/');
    folders
        .iter()
        .filter(|entry| cwd == entry.folder || cwd.starts_with(&format!("{}/", entry.folder)))
        .max_by_key(|entry| entry.folder.len())
}

/// A live Session (any workspace) and the conversations it holds: its
/// captured provider conversation and any named on its launch command.
#[derive(Debug, Clone)]
pub struct LiveSession {
    pub home: PathBuf,
    pub session_id: String,
    pub command: String,
    pub conversations: Vec<String>,
}

pub fn live_sessions(home: &Path) -> Vec<LiveSession> {
    let Ok(entries) = std::fs::read_dir(home.join("app-sessions")) else {
        return Vec::new();
    };
    entries
        .flatten()
        .filter_map(|entry| {
            let dir = entry.path();
            let raw = std::fs::read(dir.join("manifest.json")).ok()?;
            let manifest = serde_json::from_slice::<HostedSessionManifest>(&raw).ok()?;
            if manifest.state != HostedSessionState::Running {
                return None;
            }
            let mut conversations =
                crate::mcp_host::conversation_ids_in_command(&manifest.session.command);
            if let Some(captured) = crate::session_ops::provider_session_marker_at(&dir).0 {
                conversations.push(captured.to_ascii_lowercase());
            }
            Some(LiveSession {
                home: home.to_path_buf(),
                session_id: manifest.session.id,
                command: manifest.session.command,
                conversations,
            })
        })
        .collect()
}

/// What one pass should do, decided from plain data (tested without IO).
#[derive(Debug, Default, Clone, PartialEq, Eq)]
pub struct Plan {
    /// (runtime slug, agent, project id or "") to adopt into this home.
    pub adopt: Vec<(String, ListedAgent, String)>,
    pub states: Vec<AdoptedState>,
}

pub fn plan(
    current_home: &Path,
    listed: &[(String, ListedAgent, String)],
    live: &[LiveSession],
    folders: &[ProjectFolder],
    machine_home: &Path,
    already_adopted: &std::collections::HashSet<String>,
) -> Plan {
    let mut plan = Plan::default();
    for (runtime, agent, attach) in listed {
        let conversation = agent.conversation_id.to_ascii_lowercase();
        let origins: Vec<String> = agent
            .derived_from
            .iter()
            .map(|id| id.to_ascii_lowercase())
            .collect();
        let holder = live
            .iter()
            .filter(|session| {
                session.command.trim() == attach.trim()
                    || session.conversations.contains(&conversation)
                    || origins.iter().any(|id| session.conversations.contains(id))
            })
            // Prefer the Session this pass adopted (its attach command) over
            // one that only resumed the same conversation.
            .max_by_key(|session| session.command.trim() == attach.trim());
        if let Some(holder) = holder {
            if same_dir(&holder.home, current_home) && holder.command.trim() == attach.trim() {
                plan.states.push(AdoptedState {
                    session_id: holder.session_id.clone(),
                    state: agent.state,
                });
            }
            continue;
        }
        // Each conversation is adopted once: a Session the user stopped or
        // removed stays that way instead of reappearing on the next pass.
        if already_adopted.contains(&conversation) {
            continue;
        }
        let owner = owning_project(&agent.cwd, folders);
        let owner_home = owner.map_or(machine_home, |entry| entry.home.as_path());
        if same_dir(owner_home, current_home) {
            plan.adopt.push((
                runtime.clone(),
                agent.clone(),
                owner
                    .map(|entry| entry.project_id.clone())
                    .unwrap_or_default(),
            ));
        }
    }
    plan
}

/// Every runtime's listed background agents, with their attach commands.
pub fn list_all() -> Vec<(String, ListedAgent, String)> {
    let mut result = Vec::new();
    for (slug, adapter) in crate::integrations::background_agent_adapters() {
        match (adapter.list)() {
            Ok(agents) => {
                for agent in agents {
                    let attach = (adapter.attach_command)(&agent.handle);
                    result.push((slug.to_owned(), agent, attach));
                }
            }
            Err(_) => continue,
        }
    }
    result
}

/// One adoption pass for this process's workspace home. Call off the main
/// loop; it runs the runtimes' list commands.
pub fn adoption_pass() -> PassReport {
    if !adoption_enabled() {
        return PassReport::default();
    }
    let listed = list_all();
    if listed.is_empty() {
        return PassReport::default();
    }
    let current = crate::app_paths::unpeel_home();
    let machine = crate::app_paths::real_unpeel_home();
    let homes = workspace_homes();
    // Adopting is check-then-spawn across workspace workers: serialize it
    // machine-wide so two workers never adopt one agent.
    let _guard = AdoptionLock::acquire(&machine);
    let live: Vec<LiveSession> = homes.iter().flat_map(|home| live_sessions(home)).collect();
    let folders: Vec<ProjectFolder> = homes
        .iter()
        .flat_map(|home| project_folders(home))
        .collect();
    let mut record = AdoptionRecord::load(&machine);
    let plan = plan(
        &current,
        &listed,
        &live,
        &folders,
        &machine,
        &record.conversations(),
    );
    let mut report = PassReport {
        adopted: Vec::new(),
        states: plan.states,
    };
    for (runtime, agent, project_id) in plan.adopt {
        let Some(attach) = listed
            .iter()
            .find(|(_, listed, _)| listed.conversation_id == agent.conversation_id)
            .map(|(_, _, attach)| attach.clone())
        else {
            continue;
        };
        match adopt(&runtime, &agent, &attach, &project_id) {
            Ok(id) => {
                record.insert(&agent.conversation_id, &id, &current);
                record.save(&machine);
                report.states.push(AdoptedState {
                    session_id: id.clone(),
                    state: agent.state,
                });
                report.adopted.push(id);
            }
            Err(error) => trace(&format!(
                "external agent {} adoption failed: {error}",
                agent.conversation_id
            )),
        }
    }
    report
}

/// A background agent Unpeel adopted before asks for Unpeel tools, but no
/// live Session holds it any more (its Session was closed or removed). Adopt
/// it again into the workspace it lived in, so it keeps its tools: an agent
/// still calling Unpeel is one the user is still using. Anything never
/// adopted (a Claude in a plain terminal) returns at once, before any listing.
/// True once a Session holds the conversation.
pub fn readopt_for_caller(conversation: &str) -> bool {
    let conversation = conversation.trim().to_ascii_lowercase();
    if conversation.is_empty() || !adoption_enabled() {
        return false;
    }
    let machine = crate::app_paths::real_unpeel_home();
    let Some(home) = AdoptionRecord::load(&machine).home_of(&conversation) else {
        return false;
    };
    if !home.join("app-sessions").is_dir() {
        return false;
    }
    let listed = list_all();
    let Some((runtime, agent, attach)) = listed
        .into_iter()
        .find(|(_, agent, _)| agent.conversation_id.eq_ignore_ascii_case(&conversation))
    else {
        return false;
    };
    let _guard = AdoptionLock::acquire(&machine);
    let homes = workspace_homes();
    let held = homes
        .iter()
        .flat_map(|home| live_sessions(home))
        .any(|session| {
            session.command.trim() == attach.trim() || session.conversations.contains(&conversation)
        });
    if held {
        return true;
    }
    let project_id = project_folders(&home)
        .into_iter()
        .filter(|folder| same_dir(&folder.home, &home))
        .collect::<Vec<_>>();
    let project_id = owning_project(&agent.cwd, &project_id)
        .map(|folder| folder.project_id.clone())
        .unwrap_or_default();
    // Sessions are spawned under the process's Unpeel home.
    std::env::set_var("UNPEEL_HOME", &home);
    match adopt(&runtime, &agent, &attach, &project_id) {
        Ok(id) => {
            let mut record = AdoptionRecord::load(&machine);
            record.insert(&conversation, &id, &home);
            record.save(&machine);
            trace(&format!(
                "re-adopted {conversation} as {id}: its agent asked for Unpeel tools"
            ));
            true
        }
        Err(error) => {
            trace(&format!("re-adopting {conversation} failed: {error}"));
            false
        }
    }
}

fn adopt(
    runtime: &str,
    agent: &ListedAgent,
    attach: &str,
    project_id: &str,
) -> Result<String, String> {
    let label = if agent.name.trim().is_empty() {
        crate::state::initial_session_label(attach, &agent.cwd)
    } else {
        agent.name.trim().to_owned()
    };
    let session = crate::state::SessionInfo {
        id: String::new(),
        project_id: project_id.to_owned(),
        label,
        custom_title: true,
        command: attach.to_owned(),
        created_at: crate::state::current_timestamp_ms(),
        owner_principal_id: None,
        created_by_device_id: None,
        source_preset_id: None,
        tag_id: None,
        worktree_path: None,
        worktree_branch: None,
        parent_session_id: None,
        spawned_by: Some(format!("external:{runtime}")),
        role: None,
        task: None,
    };
    let id = crate::session_ops::spawn_session(session, &agent.cwd, None, 120, 32)?;
    crate::session_ops::set_provider_session_with_runtime(
        &id,
        Some(&agent.conversation_id),
        None,
        Some(runtime),
    )?;
    trace(&format!(
        "adopted external {runtime} agent {} ({}) as {id}",
        agent.conversation_id, agent.handle
    ));
    Ok(id)
}

fn trace(message: &str) {
    use std::io::Write;
    let path = crate::app_paths::unpeel_home()
        .join("hooks")
        .join("trace.log");
    if let Ok(mut file) = std::fs::OpenOptions::new()
        .create(true)
        .append(true)
        .open(path)
    {
        let _ = writeln!(
            file,
            "{} external-agents {message}",
            crate::state::current_timestamp_ms()
        );
    }
}

/// `external-agents.json` at the machine home: every conversation ever
/// adopted, and as which Session in which workspace.
#[derive(Default)]
struct AdoptionRecord(serde_json::Map<String, serde_json::Value>);

impl AdoptionRecord {
    fn path(machine_home: &Path) -> PathBuf {
        machine_home.join("external-agents.json")
    }

    fn load(machine_home: &Path) -> Self {
        std::fs::read(Self::path(machine_home))
            .ok()
            .and_then(|raw| serde_json::from_slice::<serde_json::Value>(&raw).ok())
            .and_then(|value| value.get("adopted").and_then(|v| v.as_object()).cloned())
            .map(Self)
            .unwrap_or_default()
    }

    fn home_of(&self, conversation: &str) -> Option<PathBuf> {
        self.0
            .get(conversation)
            .and_then(|entry| entry.get("home"))
            .and_then(|home| home.as_str())
            .map(PathBuf::from)
    }

    fn conversations(&self) -> std::collections::HashSet<String> {
        self.0.keys().map(|key| key.to_ascii_lowercase()).collect()
    }

    fn insert(&mut self, conversation: &str, session_id: &str, home: &Path) {
        self.0.insert(
            conversation.to_ascii_lowercase(),
            serde_json::json!({
                "session_id": session_id,
                "home": home.to_string_lossy(),
                "adopted_at": crate::state::current_timestamp_ms(),
            }),
        );
    }

    fn save(&self, machine_home: &Path) {
        let body = serde_json::json!({ "version": 1, "adopted": self.0 });
        let path = Self::path(machine_home);
        let tmp = machine_home.join(".external-agents.json.tmp");
        if let Ok(raw) = serde_json::to_vec_pretty(&body) {
            if std::fs::write(&tmp, raw).is_ok() {
                let _ = std::fs::rename(&tmp, path);
            }
        }
    }
}

struct AdoptionLock(Option<std::fs::File>);

impl AdoptionLock {
    fn acquire(machine_home: &Path) -> Self {
        let path = machine_home.join("external-agents.lock");
        let file = std::fs::OpenOptions::new()
            .create(true)
            .truncate(false)
            .write(true)
            .open(path)
            .ok();
        if let Some(file) = &file {
            use std::os::unix::io::AsRawFd;
            // SAFETY: flock on a valid, owned descriptor.
            unsafe { libc::flock(file.as_raw_fd(), libc::LOCK_EX) };
        }
        Self(file)
    }
}

impl Drop for AdoptionLock {
    fn drop(&mut self) {
        if let Some(file) = &self.0 {
            use std::os::unix::io::AsRawFd;
            // SAFETY: unlocking the descriptor locked in `acquire`.
            unsafe { libc::flock(file.as_raw_fd(), libc::LOCK_UN) };
        }
    }
}

/// Group adopted states by Session (a stable order for the worker).
pub fn states_by_session(report: &PassReport) -> HashMap<String, ListedState> {
    report
        .states
        .iter()
        .map(|state| (state.session_id.clone(), state.state))
        .collect()
}

#[cfg(test)]
mod tests {
    use super::*;

    fn agent(conversation: &str, cwd: &str) -> ListedAgent {
        ListedAgent {
            handle: conversation[..8].to_owned(),
            conversation_id: conversation.to_owned(),
            name: "Biteen app".into(),
            cwd: cwd.into(),
            state: ListedState::Working,
            derived_from: Vec::new(),
        }
    }

    fn folder(home: &str, id: &str, path: &str) -> ProjectFolder {
        ProjectFolder {
            home: PathBuf::from(home),
            project_id: id.into(),
            folder: path.into(),
        }
    }

    const CONV: &str = "0a867631-7316-481c-99d5-cf4d9b9266c4";

    #[test]
    fn most_specific_project_folder_owns_the_agent() {
        let folders = vec![
            folder("/w", "projects", "/u/Projects"),
            folder("/p", "biteen", "/u/Projects/biteena-app"),
        ];
        let owner = owning_project("/u/Projects/biteena-app/src", &folders).unwrap();
        assert_eq!(owner.project_id, "biteen");
        assert!(owning_project("/u/Projectsx", &folders).is_none());
        assert_eq!(
            owning_project("/u/Projects/other", &folders)
                .unwrap()
                .project_id,
            "projects"
        );
    }

    #[test]
    fn agent_is_adopted_only_by_the_owning_workspace() {
        let listed = vec![(
            "claude".into(),
            agent(CONV, "/u/evolve"),
            format!("claude attach {}", &CONV[..8]),
        )];
        let folders = vec![folder("/w", "evolve", "/u/evolve")];
        let work = plan(
            Path::new("/w"),
            &listed,
            &[],
            &folders,
            Path::new("/p"),
            &Default::default(),
        );
        assert_eq!(work.adopt.len(), 1);
        assert_eq!(work.adopt[0].2, "evolve");
        let personal = plan(
            Path::new("/p"),
            &listed,
            &[],
            &folders,
            Path::new("/p"),
            &Default::default(),
        );
        assert!(personal.adopt.is_empty());
    }

    #[test]
    fn unmatched_folder_goes_to_the_machine_home_without_a_project() {
        let listed = vec![(
            "claude".into(),
            agent(CONV, "/tmp/x"),
            "claude attach 0a867631".into(),
        )];
        let personal = plan(
            Path::new("/p"),
            &listed,
            &[],
            &[],
            Path::new("/p"),
            &Default::default(),
        );
        assert_eq!(personal.adopt.len(), 1);
        assert_eq!(personal.adopt[0].2, "");
    }

    #[test]
    fn an_agent_forked_from_a_session_conversation_is_not_adopted() {
        const ORIGIN: &str = "5ca3b02b-9cee-42c1-bcb0-27f71e62dd5a";
        let mut forked = agent(CONV, "/u/x");
        forked.derived_from = vec![ORIGIN.to_ascii_uppercase()];
        let listed = vec![("claude".into(), forked, "claude attach 0a867631".into())];
        let origin = LiveSession {
            home: PathBuf::from("/p"),
            session_id: "edge".into(),
            command: "claude".into(),
            conversations: vec![ORIGIN.into()],
        };
        let result = plan(
            Path::new("/p"),
            &listed,
            &[origin],
            &[],
            Path::new("/p"),
            &Default::default(),
        );
        assert!(result.adopt.is_empty());
        assert!(result.states.is_empty());
    }

    #[test]
    fn a_session_already_holding_the_conversation_is_not_duplicated() {
        let listed = vec![(
            "claude".into(),
            agent(CONV, "/u/x"),
            "claude attach 0a867631".into(),
        )];
        let resumed = LiveSession {
            home: PathBuf::from("/p"),
            session_id: "orch".into(),
            command: format!("claude --resume '{CONV}'"),
            conversations: vec![CONV.into()],
        };
        let result = plan(
            Path::new("/p"),
            &listed,
            &[resumed],
            &[],
            Path::new("/p"),
            &Default::default(),
        );
        assert!(result.adopt.is_empty());
        // Not adopted by us, so its activity stays its own.
        assert!(result.states.is_empty());
    }

    #[test]
    fn adopted_session_reports_the_listed_state() {
        let mut listed_agent = agent(CONV, "/u/x");
        listed_agent.state = ListedState::Blocked;
        let listed = vec![(
            "claude".into(),
            listed_agent,
            "claude attach 0a867631".into(),
        )];
        let adopted = LiveSession {
            home: PathBuf::from("/p"),
            session_id: "s1".into(),
            command: "claude attach 0a867631".into(),
            conversations: vec![CONV.into()],
        };
        let result = plan(
            Path::new("/p"),
            &listed,
            &[adopted],
            &[],
            Path::new("/p"),
            &Default::default(),
        );
        assert!(result.adopt.is_empty());
        assert_eq!(
            result.states,
            vec![AdoptedState {
                session_id: "s1".into(),
                state: ListedState::Blocked
            }]
        );
    }

    #[test]
    fn a_conversation_is_adopted_only_once() {
        let listed = vec![(
            "claude".into(),
            agent(CONV, "/u/x"),
            "claude attach 0a867631".into(),
        )];
        let seen: std::collections::HashSet<String> = [CONV.to_string()].into();
        let result = plan(Path::new("/p"), &listed, &[], &[], Path::new("/p"), &seen);
        assert!(result.adopt.is_empty());
    }

    #[test]
    fn adoption_record_round_trips() {
        let temp = tempfile::tempdir().unwrap();
        let mut record = AdoptionRecord::load(temp.path());
        assert!(record.conversations().is_empty());
        record.insert(&CONV.to_uppercase(), "s1", Path::new("/p"));
        record.save(temp.path());
        let loaded = AdoptionRecord::load(temp.path());
        assert!(loaded.conversations().contains(CONV));
        // A closed Session's agent is re-adopted into the home it lived in.
        assert_eq!(loaded.home_of(CONV), Some(PathBuf::from("/p")));
        assert_eq!(loaded.home_of("other"), None);
    }

    #[test]
    fn project_folders_read_path_and_extra_folders_and_skip_groups() {
        let temp = tempfile::tempdir().unwrap();
        std::fs::write(
            temp.path().join("app-state.json"),
            br#"{"projects":[
              {"id":"a","path":"/u/a/","folders":[{"path":"/u/a"},{"path":"/u/a-api"}]},
              {"id":"g","path":"/u/g","is_folder":true}
            ]}"#,
        )
        .unwrap();
        let folders = project_folders(temp.path());
        let paths: Vec<_> = folders.iter().map(|f| f.folder.as_str()).collect();
        assert_eq!(paths, vec!["/u/a", "/u/a", "/u/a-api"]);
    }

    #[test]
    fn private_homes_never_adopt() {
        // Tests run under a private UNPEEL_HOME that no registry names.
        assert!(!adoption_enabled());
    }
}
