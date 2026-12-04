use crate::resume::{
    insert_subcommand, is_clearly_prompt, join, parse_args, quoted, strip_resume_subcommand,
    tokenize, unquote, Arity, InitialPrompt, ResumeAdapter,
};

/// Codex's interactive flags (`codex --help`, `codex resume --help`) and
/// how many tokens each takes. Anything else makes the prompt ambiguous.
const FLAGS: &[(&str, Arity)] = &[
    ("-c", Arity::One),
    ("--config", Arity::One),
    ("--enable", Arity::One),
    ("--disable", Arity::One),
    ("--remote", Arity::One),
    ("--remote-auth-token-env", Arity::One),
    ("--strict-config", Arity::Switch),
    ("--cloud", Arity::Switch),
    ("--env", Arity::One),
    ("-i", Arity::Variadic),
    ("--image", Arity::Variadic),
    ("-m", Arity::One),
    ("--model", Arity::One),
    ("--oss", Arity::Switch),
    ("--local-provider", Arity::One),
    ("-p", Arity::One),
    ("--profile", Arity::One),
    ("-s", Arity::One),
    ("--sandbox", Arity::One),
    ("--approve-for-me", Arity::Switch),
    ("--full-auto", Arity::Switch),
    ("--yolo", Arity::Switch),
    ("--dangerously-bypass-approvals-and-sandbox", Arity::Switch),
    ("--dangerously-bypass-hook-trust", Arity::Switch),
    ("-C", Arity::One),
    ("--cd", Arity::One),
    ("--worktree", Arity::Switch),
    ("--add-dir", Arity::One),
    ("-a", Arity::One),
    ("--ask-for-approval", Arity::One),
    ("--search", Arity::Switch),
    ("--no-alt-screen", Arity::Switch),
    ("--no-daemon", Arity::Switch),
    // `codex resume`
    ("--last", Arity::Switch),
    ("--all", Arity::Switch),
    ("--include-non-interactive", Arity::Switch),
];

/// `codex [OPTIONS] [PROMPT]` and `codex resume [OPTIONS] [SESSION_ID]
/// [PROMPT]` (with `--last`, the one positional is the prompt). Any other
/// subcommand, or anything ambiguous, keeps the command.
fn without_prompt(command: &str) -> Option<String> {
    let parsed = parse_args(command, FLAGS)?;
    let first = parsed.positionals.first().map(|&index| parsed.tokens[index].as_str());
    let prompt = if first == Some("resume") {
        let after: &[usize] = &parsed.positionals[1..];
        match (parsed.has_flag(&["--last"]), after) {
            (true, [prompt]) | (false, [_, prompt]) => *prompt,
            _ => return None,
        }
    } else {
        match parsed.positionals.as_slice() {
            [prompt] => *prompt,
            _ => return None,
        }
    };
    is_clearly_prompt(&parsed.tokens[prompt]).then(|| parsed.without(&[prompt]))
}

fn conversation_id(command: &str) -> Option<String> {
    embedded_resume_id(&tokenize(command))
}

fn embedded_resume_id(tokens: &[String]) -> Option<String> {
    if tokens.get(1).is_none_or(|value| value != "resume") {
        return None;
    }
    tokens
        .get(2)
        .filter(|value| value.as_str() != "--last" && !value.starts_with('-'))
        .map(|value| unquote(value))
        .filter(|value| !value.is_empty())
}

fn resumed(command: &str, provider_session_id: Option<&str>) -> String {
    let tokens = tokenize(command);
    let embedded_id = embedded_resume_id(&tokens);
    let stripped = strip_resume_subcommand(tokens, &["resume"]);
    let subcommand = match provider_session_id
        .map(str::to_string)
        .filter(|id| !id.is_empty())
        .or(embedded_id)
    {
        Some(id) => vec!["resume".to_string(), quoted(&id)],
        None => vec!["resume".to_string(), "--last".to_string()],
    };
    join(insert_subcommand(stripped, subcommand))
}

fn fresh(command: &str) -> String {
    join(strip_resume_subcommand(tokenize(command), &["resume"]))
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
    fn subcommands_are_inserted_after_the_executable_and_replaced() {
        assert_eq!(
            resumed("codex --full-auto", Some("t1")),
            "codex resume 't1' --full-auto"
        );
        assert_eq!(
            resumed("codex resume 'old' --full-auto", None),
            "codex resume 'old' --full-auto"
        );
        assert_eq!(
            resumed("codex resume 'old' --full-auto", Some("new")),
            "codex resume 'new' --full-auto"
        );
    }

    /// RESUME-1: the launch an agent created (`eb2ea3aa`, "codex-api"):
    /// an embedded conversation id, value flags, and the prompt last.
    const AGENT_LAUNCH: &str = "codex resume '01a2398e-7b1c-4d2e-9f00-123456789abc' -a never -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir /work/docs/plan \"$(cat /work/codex-api.prompt.md)\"";
    const AGENT_LAUNCH_NO_PROMPT: &str = "codex resume '01a2398e-7b1c-4d2e-9f00-123456789abc' -a never -s workspace-write -c sandbox_workspace_write.network_access=true --add-dir /work/docs/plan";

    #[test]
    fn a_known_conversation_never_gets_the_launch_prompt_again() {
        assert_eq!(without_prompt(AGENT_LAUNCH).as_deref(), Some(AGENT_LAUNCH_NO_PROMPT));
        // Through the core dispatch: the embedded id is a known
        // conversation, with or without a captured one.
        assert_eq!(crate::resume::resumed(AGENT_LAUNCH, None), AGENT_LAUNCH_NO_PROMPT);
        assert_eq!(
            crate::resume::resumed(AGENT_LAUNCH, Some("01a2398e-7b1c-4d2e-9f00-123456789abc")),
            AGENT_LAUNCH_NO_PROMPT
        );
        // A plain launch with a prompt and a captured id.
        assert_eq!(
            crate::resume::resumed("codex --yolo -m gpt-5 'fix the build'", Some("t1")),
            "codex resume 't1' --yolo -m gpt-5"
        );
        // No id at all: continue-last keeps today's command, prompt included.
        assert_eq!(
            crate::resume::resumed("codex --yolo 'fix the build'", None),
            "codex resume --last --yolo 'fix the build'"
        );
    }

    #[test]
    fn the_prompt_is_found_in_every_position_and_only_the_prompt_goes() {
        let cases = [
            // Flags after the prompt.
            ("codex 'do it' -a never --add-dir /x", "codex -a never --add-dir /x"),
            // A `--` separator goes with the prompt it introduced.
            ("codex -a never -- \"$PROMPT\"", "codex -a never"),
            ("codex resume abc -s read-only -- 'do it'", "codex resume abc -s read-only"),
            // `-c` values with `=` (and inline `--flag=value`) are flag values.
            ("codex -c model=\"o3\" --config=k=v 'go'", "codex -c model=\"o3\" --config=k=v"),
            // With `--last`, the one positional is the prompt.
            ("codex resume --last 'go on'", "codex resume --last"),
            // Short flags with attached values.
            ("codex -mo3 'go'", "codex -mo3"),
        ];
        for (command, expected) in cases {
            assert_eq!(without_prompt(command).as_deref(), Some(expected), "{command}");
        }
    }

    #[test]
    fn no_prompt_or_any_doubt_keeps_the_command() {
        for command in [
            "codex",
            "codex --yolo -a never",
            "codex resume abc -a never",
            "codex resume abc",
            // A bare word might be a subcommand.
            "codex review",
            "codex fix",
            "codex exec 'do it'",
            // Unknown flag: it might take the prompt as its value.
            "codex --brand-new-flag 'do it'",
            // Bundled short switches, unmodeled shell syntax, env prefixes.
            "codex -hV 'do it'",
            "codex $(cat prompt.md)",
            "codex 'a' && echo done",
            "FOO=1 codex 'do it'",
            // Two prompts is not a launch this adapter understands.
            "codex 'one' 'two'",
            // A missing value.
            "codex 'do it' -m",
            // `--image` takes every following value.
            "codex -i shot.png 'describe it'",
        ] {
            assert_eq!(without_prompt(command), None, "{command}");
            assert_eq!(crate::resume::without_initial_prompt(command), None, "{command}");
        }
        assert_eq!(
            crate::resume::resumed("codex --brand-new-flag 'do it'", Some("t1")),
            "codex resume 't1' --brand-new-flag 'do it'"
        );
    }
}
