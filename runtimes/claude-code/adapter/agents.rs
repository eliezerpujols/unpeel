use crate::external_agents::{BackgroundAgentsAdapter, ListedAgent, ListedState};

/// Claude Code's background agents (`claude --bg`, the agent view): listed by
/// `claude agents --json`, opened with `claude attach <id>`. Both are
/// documented in `claude --help`.
pub(super) const ADAPTER: BackgroundAgentsAdapter = BackgroundAgentsAdapter {
    list,
    attach_command,
};

fn list() -> Result<Vec<ListedAgent>, String> {
    let claude = crate::external_agents::find_executable("claude")
        .ok_or_else(|| "claude is not installed".to_string())?;
    let output = std::process::Command::new(claude)
        .args(["agents", "--json"])
        .stdin(std::process::Stdio::null())
        .stderr(std::process::Stdio::null())
        .output()
        .map_err(|error| error.to_string())?;
    if !output.status.success() {
        return Err(format!("claude agents exited with {}", output.status));
    }
    Ok(parse(&output.stdout))
}

/// Background entries only: interactive ones already run in a terminal,
/// an Unpeel Session or not.
pub(super) fn parse(raw: &[u8]) -> Vec<ListedAgent> {
    let Ok(serde_json::Value::Array(entries)) = serde_json::from_slice(raw) else {
        return Vec::new();
    };
    entries
        .iter()
        .filter(|entry| entry.get("kind").and_then(|v| v.as_str()) == Some("background"))
        .filter_map(|entry| {
            let text = |key: &str| {
                entry
                    .get(key)
                    .and_then(|v| v.as_str())
                    .map(str::trim)
                    .filter(|v| !v.is_empty())
                    .map(str::to_owned)
            };
            let handle = text("id")?;
            let conversation_id = text("sessionId")?;
            let cwd = text("cwd")?;
            // The handle reaches a shell command line: keep it to the plain
            // id shape Claude prints.
            if !handle
                .chars()
                .all(|c| c.is_ascii_alphanumeric() || c == '-' || c == '_')
            {
                return None;
            }
            let state = match text("state").as_deref() {
                Some("working") => ListedState::Working,
                Some("blocked") => ListedState::Blocked,
                Some(_) => ListedState::Done,
                None if text("status").as_deref() == Some("busy") => ListedState::Working,
                None => ListedState::Done,
            };
            Some(ListedAgent {
                handle,
                conversation_id,
                name: text("name").unwrap_or_default(),
                cwd,
                state,
            })
        })
        .collect()
}

/// `command` skips shell functions and aliases named `claude` (wrappers),
/// so the attach always reaches the real CLI.
fn attach_command(handle: &str) -> String {
    format!("command claude attach {handle}")
}

#[cfg(test)]
mod agent_tests {
    use super::*;

    #[test]
    fn lists_background_agents_with_their_state() {
        let raw = br#"[
          {"id":"33f1fdf0","cwd":"/u/biteena-app","kind":"background","sessionId":"33f1fdf0-2565-4f3d-bca6-9dce0507e814","name":"Biteen app and API","startedAt":1,"state":"working","status":"busy","pid":28226},
          {"id":"ce4b4765","cwd":"/u/api","kind":"background","sessionId":"ce4b4765-5833-4ee7-86b0-f6cc4670c03c","name":"Linear issues","state":"blocked"},
          {"id":"0a867631","cwd":"/u/evolve","kind":"background","sessionId":"0a867631-7316-481c-99d5-cf4d9b9266c4","name":"Stripe","state":"done","status":"idle"},
          {"pid":72160,"cwd":"/u/x","kind":"interactive","sessionId":"745dd9e0-61b1-460d-8694-22a1656230d0","name":"x","status":"idle"},
          {"id":"bad;rm","cwd":"/u/y","kind":"background","sessionId":"11111111-1111-1111-1111-111111111111","state":"working"}
        ]"#;
        let agents = parse(raw);
        assert_eq!(agents.len(), 3);
        assert_eq!(agents[0].handle, "33f1fdf0");
        assert_eq!(agents[0].conversation_id, "33f1fdf0-2565-4f3d-bca6-9dce0507e814");
        assert_eq!(agents[0].state, ListedState::Working);
        assert_eq!(agents[1].state, ListedState::Blocked);
        assert_eq!(agents[2].state, ListedState::Done);
        assert_eq!(attach_command("33f1fdf0"), "command claude attach 33f1fdf0");
    }

    #[test]
    fn malformed_output_lists_nothing() {
        assert!(parse(b"not json").is_empty());
        assert!(parse(b"{}").is_empty());
    }
}
