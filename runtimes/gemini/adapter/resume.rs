use crate::resume::{
    has_resume_flag, id_in_command, is_clearly_prompt, join, parse_args, quoted,
    strip_resume_flags, tokenize, with_flag, Arity, InitialPrompt, ResumeAdapter,
};

const RESUME_FLAGS: &[(&str, bool)] = &[("-r", true), ("--resume", true), ("--session-id", true)];
const ID_FLAGS: &[&str] = &["--session-id", "--resume", "-r"];

/// Gemini CLI's flags (`gemini --help`) and how many tokens each takes.
/// yargs string options take the next token, array options every token up
/// to the next flag. Anything else makes the prompt ambiguous.
const FLAGS: &[(&str, Arity)] = &[
    ("-d", Arity::Switch),
    ("--debug", Arity::Switch),
    ("-m", Arity::One),
    ("--model", Arity::One),
    ("-p", Arity::One),
    ("--prompt", Arity::One),
    ("-i", Arity::One),
    ("--prompt-interactive", Arity::One),
    ("--skip-trust", Arity::Switch),
    ("-w", Arity::Optional),
    ("--worktree", Arity::Optional),
    ("-s", Arity::Switch),
    ("--sandbox", Arity::Switch),
    ("-y", Arity::Switch),
    ("--yolo", Arity::Switch),
    ("--approval-mode", Arity::One),
    ("--policy", Arity::Variadic),
    ("--admin-policy", Arity::Variadic),
    ("--allowed-mcp-server-names", Arity::Variadic),
    ("--allowed-tools", Arity::Variadic),
    ("-e", Arity::Variadic),
    ("--extensions", Arity::Variadic),
    ("-r", Arity::One),
    ("--resume", Arity::One),
    ("--session-file", Arity::One),
    ("--session-id", Arity::One),
    ("--include-directories", Arity::Variadic),
    ("--screen-reader", Arity::Switch),
    ("-o", Arity::One),
    ("--output-format", Arity::One),
    ("--raw-output", Arity::Switch),
    ("--accept-raw-output-risk", Arity::Switch),
];

/// `gemini [query..]` or `gemini -i <prompt>` in an interactive launch.
/// Headless `-p`, a subcommand, both prompt forms at once, or anything
/// ambiguous keeps the command.
fn without_prompt(command: &str) -> Option<String> {
    let parsed = parse_args(command, FLAGS)?;
    if parsed.has_flag(&["-p", "--prompt"]) {
        return None;
    }
    let interactive: Vec<&(String, usize, Option<usize>)> = parsed
        .flags
        .iter()
        .filter(|(name, _, _)| name == "-i" || name == "--prompt-interactive")
        .collect();
    match (interactive.as_slice(), parsed.positionals.as_slice()) {
        ([], []) => None,
        ([], query) => query
            .iter()
            .all(|index| is_clearly_prompt(&parsed.tokens[*index]))
            .then(|| parsed.without(query)),
        ([(_, flag, value)], []) => {
            let mut remove = vec![*flag];
            remove.extend(*value);
            Some(parsed.without(&remove))
        }
        _ => None,
    }
}

fn conversation_id(command: &str) -> Option<String> {
    id_in_command(&tokenize(command), ID_FLAGS)
}

fn resumed(command: &str, provider_session_id: Option<&str>) -> String {
    let tokens = tokenize(command);
    let has_resume_marker = has_resume_flag(&tokens, RESUME_FLAGS);
    let id = provider_session_id
        .map(str::to_string)
        .filter(|id| !id.is_empty())
        .or_else(|| id_in_command(&tokens, ID_FLAGS));
    let stripped = strip_resume_flags(tokens, RESUME_FLAGS);
    match id {
        Some(id) => join(with_flag(stripped, &["--resume", &quoted(&id)])),
        None if has_resume_marker => command.trim().to_string(),
        None => join(with_flag(stripped, &["--resume", "latest"])),
    }
}

fn fresh(command: &str) -> String {
    join(strip_resume_flags(tokenize(command), RESUME_FLAGS))
}

pub(super) const ADAPTER: ResumeAdapter =
    ResumeAdapter::new(resumed, fresh).with_initial_prompt(InitialPrompt {
        without_prompt,
        conversation_id,
    });

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn exact_and_latest_forms_replace_existing_markers() {
        assert_eq!(
            resumed("gemini --yolo", None),
            "gemini --yolo --resume latest"
        );
        assert_eq!(
            resumed("gemini --yolo --resume old", Some("new")),
            "gemini --yolo --resume 'new'"
        );
        assert_eq!(
            resumed("gemini -r old --yolo", Some("new")),
            "gemini --yolo --resume 'new'"
        );
        assert_eq!(fresh("gemini -r=old --yolo"), "gemini --yolo");
        // Without a hook-captured id an existing marker is preserved (in its
        // normalized spelling); nothing mints a new one.
        assert_eq!(resumed("gemini -r old", None), "gemini --resume 'old'");
        assert_eq!(resumed("gemini --resume=latest", None), "gemini --resume=latest");
    }

    #[test]
    fn a_known_conversation_never_gets_the_launch_prompt_again() {
        assert_eq!(
            crate::resume::resumed("gemini --yolo 'refactor the parser'", Some("s1")),
            "gemini --yolo --resume 's1'"
        );
        assert_eq!(
            crate::resume::resumed("gemini -i \"$(cat task.md)\" -m pro", Some("s1")),
            "gemini -m pro --resume 's1'"
        );
        assert_eq!(
            crate::resume::resumed("gemini --resume abc --prompt-interactive='go'", None),
            "gemini --resume 'abc'"
        );
        // No id: `--resume latest` keeps the prompt as before.
        assert_eq!(
            crate::resume::resumed("gemini 'go'", None),
            "gemini 'go' --resume latest"
        );
        for command in ["gemini", "gemini -p 'headless'", "gemini mcp list", "gemini -i 'a' 'b'"] {
            assert_eq!(without_prompt(command), None, "{command}");
        }
    }
}
