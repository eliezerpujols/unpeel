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
    let mut agents = parse(&output.stdout);
    for agent in &mut agents {
        agent.derived_from = transcript_head(&agent.conversation_id)
            .map(|head| derived_from(&head))
            .unwrap_or_default();
    }
    Ok(agents)
}

/// The first part of a conversation's transcript, where Claude writes the
/// `derived-from` record of a conversation forked off another one.
fn transcript_head(conversation: &str) -> Option<String> {
    use std::io::Read;
    let config = std::env::var_os("CLAUDE_CONFIG_DIR")
        .filter(|value| !value.is_empty())
        .map(std::path::PathBuf::from)
        .or_else(|| dirs::home_dir().map(|home| home.join(".claude")))?;
    let name = format!("{conversation}.jsonl");
    let path = std::fs::read_dir(config.join("projects"))
        .ok()?
        .flatten()
        .map(|entry| entry.path().join(&name))
        .find(|path| path.is_file())?;
    let mut head = Vec::new();
    std::fs::File::open(path)
        .ok()?
        .take(256 * 1024)
        .read_to_end(&mut head)
        .ok()?;
    Some(String::from_utf8_lossy(&head).into_owned())
}

/// The conversations a `derived-from` record names: a session sent to the
/// background continues as a fork of the one its terminal was showing.
pub(super) fn derived_from(transcript_head: &str) -> Vec<String> {
    transcript_head
        .lines()
        .filter_map(|line| serde_json::from_str::<serde_json::Value>(line).ok())
        .filter(|record| record.get("type").and_then(|v| v.as_str()) == Some("derived-from"))
        .flat_map(|record| {
            record
                .get("sessions")
                .and_then(|v| v.as_array())
                .cloned()
                .unwrap_or_default()
        })
        .filter_map(|source| source.get("id").and_then(|v| v.as_str()).map(str::to_owned))
        .collect()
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
                derived_from: Vec::new(),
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
        assert_eq!(
            agents[0].conversation_id,
            "33f1fdf0-2565-4f3d-bca6-9dce0507e814"
        );
        assert_eq!(agents[0].state, ListedState::Working);
        assert_eq!(agents[1].state, ListedState::Blocked);
        assert_eq!(agents[2].state, ListedState::Done);
        assert_eq!(attach_command("33f1fdf0"), "command claude attach 33f1fdf0");
    }

    #[test]
    fn a_forked_conversation_names_its_origin() {
        let head = concat!(
            r#"{"type":"ai-title","aiTitle":"Edge prototype","sessionId":"ed86420b"}"#,
            "\n",
            "not json\n",
            r#"{"type":"derived-from","v":"1","sessionId":"ed86420b","sessions":[{"type":"claude_code_session","id":"5ca3b02b-9cee-42c1-bcb0-27f71e62dd5a","via":"fork"}]}"#,
            "\n",
        );
        assert_eq!(
            derived_from(head),
            vec!["5ca3b02b-9cee-42c1-bcb0-27f71e62dd5a"]
        );
        assert!(derived_from(r#"{"type":"user"}"#).is_empty());
    }

    #[test]
    fn malformed_output_lists_nothing() {
        assert!(parse(b"not json").is_empty());
        assert!(parse(b"{}").is_empty());
    }
}
