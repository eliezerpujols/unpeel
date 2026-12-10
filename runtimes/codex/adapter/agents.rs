use crate::external_agents::{BackgroundAgentsAdapter, ListedAgent, ListedState};
use std::io::{BufRead, Write};
use std::path::PathBuf;
use std::time::{Duration, Instant};

/// Codex's background agents: threads loaded in the local app-server daemon
/// (`codex app-server daemon`, used by `codex agents` and remote control).
/// Listed over the daemon's control socket with the app-server protocol
/// (`thread/loaded/list`, `thread/read`) through `codex app-server proxy`,
/// and opened with `codex resume <id> --remote unix://`. Nothing is started:
/// without a running daemon there is nothing to list.
pub(super) const ADAPTER: BackgroundAgentsAdapter = BackgroundAgentsAdapter {
    list,
    attach_command,
};

const DEADLINE: Duration = Duration::from_secs(4);

fn codex_home() -> Option<PathBuf> {
    std::env::var_os("CODEX_HOME")
        .filter(|value| !value.is_empty())
        .map(PathBuf::from)
        .or_else(|| dirs::home_dir().map(|home| home.join(".codex")))
}

fn list() -> Result<Vec<ListedAgent>, String> {
    let socket = codex_home()
        .ok_or_else(|| "no home directory".to_string())?
        .join("app-server-control")
        .join("app-server-control.sock");
    if !socket.exists() {
        return Ok(Vec::new());
    }
    let codex = crate::external_agents::find_executable("codex")
        .ok_or_else(|| "codex is not installed".to_string())?;
    let mut child = std::process::Command::new(codex)
        .args(["app-server", "proxy", "--sock"])
        .arg(&socket)
        .stdin(std::process::Stdio::piped())
        .stdout(std::process::Stdio::piped())
        .stderr(std::process::Stdio::null())
        .spawn()
        .map_err(|error| error.to_string())?;
    let result = converse(&mut child);
    let _ = child.kill();
    let _ = child.wait();
    result
}

/// initialize → initialized → thread/loaded/list → thread/read per id.
fn converse(child: &mut std::process::Child) -> Result<Vec<ListedAgent>, String> {
    let mut stdin = child.stdin.take().ok_or("no stdin")?;
    let stdout = child.stdout.take().ok_or("no stdout")?;
    let (tx, rx) = std::sync::mpsc::channel::<serde_json::Value>();
    std::thread::spawn(move || {
        for line in std::io::BufReader::new(stdout)
            .lines()
            .map_while(Result::ok)
        {
            if let Ok(value) = serde_json::from_str::<serde_json::Value>(&line) {
                if tx.send(value).is_err() {
                    break;
                }
            }
        }
    });
    let started = Instant::now();
    let mut send = |value: serde_json::Value| -> Result<(), String> {
        writeln!(stdin, "{value}").map_err(|error| error.to_string())
    };
    let wait = |id: u64| -> Result<serde_json::Value, String> {
        loop {
            let left = DEADLINE
                .checked_sub(started.elapsed())
                .ok_or("codex app-server did not answer in time")?;
            let message = rx
                .recv_timeout(left)
                .map_err(|_| "codex app-server did not answer")?;
            if message.get("id").and_then(|v| v.as_u64()) == Some(id) {
                return message
                    .get("result")
                    .cloned()
                    .ok_or_else(|| format!("codex app-server error: {}", message["error"]));
            }
        }
    };
    send(
        serde_json::json!({"id": 1, "method": "initialize", "params": {
            "clientInfo": {"name": "unpeel", "version": env!("CARGO_PKG_VERSION")}
        }}),
    )?;
    wait(1)?;
    send(serde_json::json!({"method": "initialized"}))?;
    send(serde_json::json!({"id": 2, "method": "thread/loaded/list", "params": {}}))?;
    let ids: Vec<String> = wait(2)?
        .get("data")
        .and_then(|v| v.as_array())
        .into_iter()
        .flatten()
        .filter_map(|id| id.as_str().map(str::to_owned))
        .collect();
    let mut agents = Vec::new();
    for (offset, thread_id) in ids.iter().enumerate() {
        let id = 3 + offset as u64;
        send(
            serde_json::json!({"id": id, "method": "thread/read", "params": {
                "threadId": thread_id, "includeTurns": false
            }}),
        )?;
        if let Some(agent) = wait(id).ok().and_then(|result| parse_thread(&result)) {
            agents.push(agent);
        }
    }
    Ok(agents)
}

/// One `thread/read` result. Ephemeral and sub-agent threads are not
/// adopted on their own; idle threads are listed as done.
pub(super) fn parse_thread(result: &serde_json::Value) -> Option<ListedAgent> {
    let thread = result.get("thread")?;
    let text = |key: &str| {
        thread
            .get(key)
            .and_then(|v| v.as_str())
            .map(str::trim)
            .filter(|v| !v.is_empty())
            .map(str::to_owned)
    };
    if thread.get("ephemeral").and_then(|v| v.as_bool()) == Some(true)
        || text("parentThreadId").is_some()
    {
        return None;
    }
    let id = text("id")?;
    let uuid_shaped = id.len() == 36 && id.chars().all(|c| c.is_ascii_hexdigit() || c == '-');
    if !uuid_shaped {
        return None;
    }
    let cwd = text("cwd")?;
    let status = thread.get("status")?;
    let state = match status.get("type").and_then(|v| v.as_str())? {
        "active" => {
            let waiting = status
                .get("activeFlags")
                .and_then(|v| v.as_array())
                .is_some_and(|flags| !flags.is_empty());
            if waiting {
                ListedState::Blocked
            } else {
                ListedState::Working
            }
        }
        "idle" => ListedState::Done,
        _ => return None,
    };
    let name = text("name")
        .or_else(|| text("preview").map(|preview| preview.chars().take(60).collect()))
        .unwrap_or_default();
    Some(ListedAgent {
        handle: id.clone(),
        conversation_id: id,
        name,
        cwd,
        state,
        derived_from: Vec::new(),
    })
}

/// A TUI on the daemon's own thread, so the Session shows the live agent
/// instead of starting a second one. `command` skips shell wrappers.
fn attach_command(handle: &str) -> String {
    format!("command codex resume {handle} --remote unix://")
}

#[cfg(test)]
mod agent_tests {
    use super::*;
    use serde_json::json;

    const ID: &str = "01a22d11-6573-7963-ae09-edccd32d636d";

    #[test]
    fn active_threads_are_working_or_blocked_and_idle_ones_done() {
        let working = json!({"thread": {"id": ID, "cwd": "/u/api", "name": "Fix login",
            "status": {"type": "active", "activeFlags": []}}});
        let agent = parse_thread(&working).unwrap();
        assert_eq!(agent.state, ListedState::Working);
        assert_eq!(agent.conversation_id, ID);
        assert_eq!(agent.name, "Fix login");
        let blocked = json!({"thread": {"id": ID, "cwd": "/u/api",
            "status": {"type": "active", "activeFlags": ["waitingOnApproval"]}, "preview": "Ship it"}});
        let agent = parse_thread(&blocked).unwrap();
        assert_eq!(agent.state, ListedState::Blocked);
        assert_eq!(agent.name, "Ship it");
        let idle = json!({"thread": {"id": ID, "cwd": "/u/api", "status": {"type": "idle"}}});
        assert_eq!(parse_thread(&idle).unwrap().state, ListedState::Done);
    }

    #[test]
    fn sub_agents_ephemeral_and_odd_threads_are_skipped() {
        let child = json!({"thread": {"id": ID, "cwd": "/u", "parentThreadId": "x",
            "status": {"type": "idle"}}});
        assert!(parse_thread(&child).is_none());
        let ephemeral = json!({"thread": {"id": ID, "cwd": "/u", "ephemeral": true,
            "status": {"type": "idle"}}});
        assert!(parse_thread(&ephemeral).is_none());
        let not_loaded =
            json!({"thread": {"id": ID, "cwd": "/u", "status": {"type": "notLoaded"}}});
        assert!(parse_thread(&not_loaded).is_none());
        let bad_id =
            json!({"thread": {"id": "x; rm -rf", "cwd": "/u", "status": {"type": "idle"}}});
        assert!(parse_thread(&bad_id).is_none());
    }

    #[test]
    fn attaches_a_tui_to_the_daemon_thread() {
        assert_eq!(
            attach_command(ID),
            format!("command codex resume {ID} --remote unix://")
        );
    }
}
