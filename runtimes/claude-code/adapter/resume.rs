use crate::resume::{
    has_resume_flag, id_in_command, is_clearly_prompt, join, parse_args, quoted,
    strip_resume_flags, tokenize, uuid_flag_value, with_flag, Arity, InitialPrompt, ResumeAdapter,
};

const RESUME_FLAGS: &[(&str, bool)] = &[
    ("-r", true),
    ("--resume", true),
    ("-c", false),
    ("--continue", false),
    ("--from-pr", true),
    ("--session-id", true),
];
const ID_FLAGS: &[&str] = &["--session-id", "--resume", "-r"];

/// Claude Code's flags (`claude --help`, plus the documented hidden ones)
/// and how many tokens each takes. Commander's variadic options take every
/// following token up to the next flag, and its optional ones the next token
/// that is not a flag. Anything else makes the prompt ambiguous.
const FLAGS: &[(&str, Arity)] = &[
    ("--add-dir", Arity::Variadic),
    ("--agent", Arity::One),
    ("--agents", Arity::One),
    ("--allow-dangerously-skip-permissions", Arity::Switch),
    ("--allowedTools", Arity::Variadic),
    ("--allowed-tools", Arity::Variadic),
    ("--append-system-prompt", Arity::One),
    ("--append-system-prompt-file", Arity::One),
    ("--autocompact", Arity::One),
    ("--ax-screen-reader", Arity::Switch),
    ("--bg", Arity::Switch),
    ("--background", Arity::Switch),
    ("--bare", Arity::Switch),
    ("--betas", Arity::Variadic),
    ("--brief", Arity::Switch),
    ("--chrome", Arity::Switch),
    ("--no-chrome", Arity::Switch),
    ("--cloud", Arity::Optional),
    ("-c", Arity::Switch),
    ("--continue", Arity::Switch),
    ("--dangerously-skip-permissions", Arity::Switch),
    ("-d", Arity::Optional),
    ("--debug", Arity::Optional),
    ("--debug-file", Arity::One),
    ("--desktop", Arity::Switch),
    ("--disable-slash-commands", Arity::Switch),
    ("--disallowedTools", Arity::Variadic),
    ("--disallowed-tools", Arity::Variadic),
    ("--effort", Arity::One),
    ("--environment", Arity::One),
    ("--exclude-dynamic-system-prompt-sections", Arity::Switch),
    ("--fallback-model", Arity::One),
    ("--file", Arity::Variadic),
    ("--fork-session", Arity::Switch),
    ("--from-pr", Arity::Optional),
    ("--ide", Arity::Switch),
    ("--max-budget-usd", Arity::One),
    ("--max-turns", Arity::One),
    ("--mcp-config", Arity::Variadic),
    ("--model", Arity::One),
    ("-n", Arity::One),
    ("--name", Arity::One),
    ("--no-session-persistence", Arity::Switch),
    ("--permission-mode", Arity::One),
    ("--permission-prompts", Arity::One),
    ("--plugin-dir", Arity::One),
    ("--plugin-url", Arity::One),
    ("--prompt-suggestions", Arity::Optional),
    ("--remote-control", Arity::Optional),
    ("--remote-control-session-name-prefix", Arity::One),
    ("--restricted", Arity::Switch),
    ("-r", Arity::Optional),
    ("--resume", Arity::Optional),
    ("--safe-mode", Arity::Switch),
    ("--session-id", Arity::One),
    ("--setting-sources", Arity::One),
    ("--settings", Arity::One),
    ("--strict-mcp-config", Arity::Switch),
    ("--system-prompt", Arity::One),
    ("--system-prompt-file", Arity::One),
    ("--system-prompt-snapshot", Arity::One),
    ("--teleport", Arity::Optional),
    ("--tmux", Arity::Switch),
    ("--tools", Arity::Variadic),
    ("--verbose", Arity::Switch),
    ("-w", Arity::Optional),
    ("--worktree", Arity::Optional),
    // Print mode: the prompt is the whole run, never dropped.
    ("-p", Arity::Switch),
    ("--print", Arity::Switch),
];

/// `claude [options] [prompt]`, in an interactive launch. Print mode, a
/// subcommand, or anything ambiguous keeps the command.
fn without_prompt(command: &str) -> Option<String> {
    let parsed = parse_args(command, FLAGS)?;
    if parsed.has_flag(&["-p", "--print"]) {
        return None;
    }
    match parsed.positionals.as_slice() {
        [prompt] if is_clearly_prompt(&parsed.tokens[*prompt]) => Some(parsed.without(&[*prompt])),
        _ => None,
    }
}

fn conversation_id(command: &str) -> Option<String> {
    id_in_command(&tokenize(command), ID_FLAGS)
}

fn conversation_exists_on_disk(id: &str) -> bool {
    let Some(home) = dirs::home_dir() else {
        return false;
    };
    let projects = home.join(".claude").join("projects");
    let Ok(entries) = std::fs::read_dir(projects) else {
        return false;
    };
    entries
        .flatten()
        .any(|entry| entry.path().join(format!("{id}.jsonl")).exists())
}

fn resumed(command: &str, provider_session_id: Option<&str>) -> String {
    let tokens = tokenize(command);
    let has_resume_marker = has_resume_flag(&tokens, RESUME_FLAGS);
    let reserved_id = id_in_command(&tokens, &["--session-id"]);
    let id = provider_session_id
        .map(str::to_string)
        .filter(|id| !id.is_empty())
        .or_else(|| id_in_command(&tokens, ID_FLAGS));
    let stripped = strip_resume_flags(tokens, RESUME_FLAGS);
    match id {
        // A user-reserved `--session-id` whose conversation never hit disk
        // (no prompt sent yet) must relaunch as-is: `--resume` would
        // hard-fail.
        Some(ref id)
            if reserved_id.as_deref() == Some(id.as_str()) && !conversation_exists_on_disk(id) =>
        {
            command.to_string()
        }
        Some(id) => join(with_flag(stripped, &["--resume", &quoted(&id)])),
        None if has_resume_marker => command.trim().to_string(),
        None => join(with_flag(stripped, &["--continue"])),
    }
}

fn fresh(command: &str) -> String {
    join(strip_resume_flags(tokenize(command), RESUME_FLAGS))
}

fn failure_markers(command: &str) -> Option<Vec<String>> {
    let id = uuid_flag_value(command.trim(), &["-r", "--resume"])?;
    Some(vec![
        "No conversation found with session ID".to_string(),
        id,
    ])
}

pub(super) const ADAPTER: ResumeAdapter = ResumeAdapter::new(resumed, fresh)
    .with_failure_markers(failure_markers)
    .with_initial_prompt(InitialPrompt {
        without_prompt,
        conversation_id,
    });

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn unused_reserved_id_does_not_become_a_failing_resume() {
        let command = "claude --dangerously-skip-permissions --session-id 'abc-123'";
        assert_eq!(resumed(command, None), command);
        assert_eq!(fresh(command), "claude --dangerously-skip-permissions");

        // A hook-captured id is not a launch reservation. Even when its
        // transcript has gone missing, preserve the exact resume attempt so
        // the Host-published failure markers can offer Start fresh.
        assert_eq!(
            resumed("claude --model opus", Some("missing-hook-id")),
            "claude --model opus --resume 'missing-hook-id'"
        );
    }

    #[test]
    fn continue_is_the_fallback_when_no_hook_captured_an_id() {
        assert_eq!(
            resumed("claude --dangerously-skip-permissions", None),
            "claude --dangerously-skip-permissions --continue"
        );
        assert_eq!(
            resumed("claude", Some("hook-captured")),
            "claude --resume 'hook-captured'"
        );
    }

    #[test]
    fn legacy_short_and_creation_markers_remain_resume_aware() {
        assert_eq!(
            resumed("claude -r stale -c --model opus", Some("current")),
            "claude --model opus --resume 'current'"
        );
        assert_eq!(
            fresh("claude -r stale -c --from-pr 42 --session-id=reserved --model opus"),
            "claude --model opus"
        );
        assert_eq!(
            resumed("claude --from-pr 42 --model opus", None),
            "claude --from-pr 42 --model opus"
        );
    }

    #[test]
    fn a_known_conversation_never_gets_the_launch_prompt_again() {
        // Captured id: the positional prompt goes, every flag stays.
        assert_eq!(
            crate::resume::resumed(
                "claude --model opus \"$(cat brief.md)\" --permission-mode acceptEdits",
                Some("hook-id")
            ),
            "claude --model opus --permission-mode acceptEdits --resume 'hook-id'"
        );
        // An id in the command is a known conversation too.
        assert_eq!(
            crate::resume::resumed("claude --resume 'abc' 'keep going'", None),
            "claude --resume 'abc'"
        );
        assert_eq!(
            crate::resume::resumed("claude -r abc --effort high -- 'keep going'", Some("new")),
            "claude --effort high --resume 'new'"
        );
        // No id: continue-last keeps today's command.
        assert_eq!(
            crate::resume::resumed("claude 'fix it'", None),
            "claude 'fix it' --continue"
        );
    }

    #[test]
    fn prompt_parsing_respects_commander_arity_and_fails_closed() {
        assert_eq!(
            without_prompt("claude --add-dir /a /b --model opus 'go'").as_deref(),
            Some("claude --add-dir /a /b --model opus")
        );
        assert_eq!(
            without_prompt("claude 'go' --allowed-tools Bash Edit").as_deref(),
            Some("claude --allowed-tools Bash Edit")
        );
        for command in [
            "claude",
            "claude --model opus",
            // A variadic option swallows what follows: no prompt there.
            "claude --add-dir /a 'go'",
            // Print mode: the prompt is the whole run.
            "claude -p 'summarize'",
            // Subcommands and bare words.
            "claude doctor",
            "claude mcp list",
            // Unknown flag.
            "claude --new-flag 'go'",
        ] {
            assert_eq!(without_prompt(command), None, "{command}");
        }
    }
}
