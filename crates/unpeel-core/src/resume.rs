//! Provider-neutral resume/restart dispatch and shell-command helpers.
//!
//! Provider recipes live beside their runtime adapters under
//! `runtimes/<package>/adapter/resume.rs`. The generated integration registry
//! binds those recipes to legacy runtime slugs, so adding a built-in runtime
//! does not require another central provider match table.

use std::path::Path;

pub type ResumeFailureMarkers = fn(&str) -> Option<Vec<String>>;

/// Runtime-owned recipe for relaunching the same agent conversation.
///
/// A new launch runs the user's command untouched; conversation identity is
/// captured from the installed integration's hooks (`provider-session.json`)
/// and turned into a resume command here, with each runtime's documented
/// continue-last fallback when no id was captured.
#[derive(Clone, Copy)]
pub struct ResumeAdapter {
    pub resumed: fn(&str, Option<&str>) -> String,
    pub fresh: fn(&str) -> String,
    pub resume_failure_markers: Option<ResumeFailureMarkers>,
    /// Recognize Unpeel-managed storage a command already pins (older Pi
    /// launches), so cleanup and relaunch keep honoring it.
    pub managed_session_dir: Option<fn(&str, &str) -> Option<String>>,
    /// The launch's initial prompt, for a relaunch that continues a known
    /// conversation (which must never receive it again).
    pub initial_prompt: Option<InitialPrompt>,
}

/// Runtime-owned knowledge of a launch's initial prompt.
#[derive(Clone, Copy)]
pub struct InitialPrompt {
    /// The command without its initial prompt, every other token kept as
    /// typed and in order. `None` when the command has no prompt, or when
    /// the adapter cannot tell for sure which token is the prompt: the
    /// caller then keeps the command unchanged.
    pub without_prompt: fn(&str) -> Option<String>,
    /// The conversation id the command itself names (`codex resume <id>`,
    /// `claude --resume <id>`), if any.
    pub conversation_id: fn(&str) -> Option<String>,
}

impl ResumeAdapter {
    pub const fn new(resumed: fn(&str, Option<&str>) -> String, fresh: fn(&str) -> String) -> Self {
        Self {
            resumed,
            fresh,
            resume_failure_markers: None,
            managed_session_dir: None,
            initial_prompt: None,
        }
    }

    pub const fn with_initial_prompt(mut self, initial_prompt: InitialPrompt) -> Self {
        self.initial_prompt = Some(initial_prompt);
        self
    }

    pub const fn with_failure_markers(
        mut self,
        resume_failure_markers: ResumeFailureMarkers,
    ) -> Self {
        self.resume_failure_markers = Some(resume_failure_markers);
        self
    }

    pub const fn with_managed_session_dir(
        mut self,
        managed_session_dir: fn(&str, &str) -> Option<String>,
    ) -> Self {
        self.managed_session_dir = Some(managed_session_dir);
        self
    }
}

fn adapter(command: &str) -> Option<&'static ResumeAdapter> {
    crate::integrations::integration_for_command(command)?
        .resume_adapter
        .as_ref()
}

/// Whether `command` names a built-in runtime with a real resume recipe.
/// This is intentionally narrower than runtime observation: recognizing a
/// foreground executable is not enough to prove a command can be relaunched.
pub fn can_resume(command: &str) -> bool {
    !command.trim().is_empty() && adapter(command).is_some()
}

/// Legacy presentation-side eligibility for restarting only the agent inside
/// a live hosted terminal. Retained for compatibility; current protocol-v3
/// surfaces use [`can_resume_agent`] so an active runtime is never eligible.
pub fn can_restart_agent(command: &str, active_runtime_id: Option<&str>) -> bool {
    if !can_resume(command) {
        return false;
    }
    let Some(runtime) = crate::integrations::runtime_for_command(command) else {
        return false;
    };
    active_runtime_id
        .map(|runtime_id| runtime_id.eq_ignore_ascii_case(&runtime.legacy_slug))
        .unwrap_or(true)
}

/// Presentation-side eligibility for resuming the saved agent recipe only
/// after the hosted terminal has returned to its owned shell. A recognized
/// foreground runtime is deliberately a rejection even when it matches the
/// saved launch: Resume Agent never stops a live process. The Host repeats a
/// fresh foreground/PTY ownership check at execution time.
pub fn can_resume_agent(command: &str, active_runtime_id: Option<&str>) -> bool {
    if active_runtime_id.is_some() || !can_resume(command) {
        return false;
    }
    crate::integrations::runtime_for_command(command).is_some_and(|runtime| {
        runtime
            .capabilities
            .contains(&crate::runtime_catalog::RuntimeCapability::RestartAgent)
    })
}

/// Rewrite `command` so its next launch resumes the previous conversation.
/// A hook-captured provider id is preferred over ids already in the launch;
/// each runtime adapter owns its exact fallback and idempotency rules.
///
/// When the conversation is known (a captured id, or one the command names)
/// the launch's initial prompt is dropped first: the resumed conversation
/// already holds it, and resending it starts the task over. Without an id
/// (continue-last) the command keeps it, as before.
pub fn resumed(command: &str, provider_session_id: Option<&str>) -> String {
    let Some(adapter) = adapter(command) else {
        return command.to_string();
    };
    let base = if continues_known_conversation(command, provider_session_id) {
        without_initial_prompt(command).unwrap_or_else(|| command.to_string())
    } else {
        command.to_string()
    };
    (adapter.resumed)(&base, provider_session_id)
}

/// Whether relaunching `command` continues a conversation Unpeel can name:
/// a hook-captured provider id, or an id the command itself carries.
pub fn continues_known_conversation(command: &str, provider_session_id: Option<&str>) -> bool {
    provider_session_id.is_some_and(|id| !id.trim().is_empty())
        || adapter(command)
            .and_then(|adapter| adapter.initial_prompt)
            .and_then(|prompt| (prompt.conversation_id)(command))
            .is_some()
}

/// `command` without the launch's initial prompt, when its runtime adapter
/// is sure which token that is. `None` when there is no prompt, the runtime
/// declares no prompt grammar, or the command is ambiguous.
pub fn without_initial_prompt(command: &str) -> Option<String> {
    let stripped = (adapter(command)?.initial_prompt?.without_prompt)(command)?;
    (stripped.trim() != command.trim()).then_some(stripped)
}

/// Strip the runtime's resume markers so the next launch starts fresh.
pub fn fresh(command: &str) -> String {
    adapter(command)
        .map(|adapter| (adapter.fresh)(command))
        .unwrap_or_else(|| command.to_string())
}

/// Provider-verified markers for a precise-resume conversation-not-found
/// failure. Unknown and unverified forms return `None` and fail closed.
pub fn resume_failure_markers(command: &str) -> Option<Vec<String>> {
    adapter(command)
        .and_then(|adapter| adapter.resume_failure_markers)
        .and_then(|markers| markers(command))
}

/// Return an Unpeel-managed Pi storage directory, when the Pi adapter proves
/// the command was pinned beneath `root`.
pub fn unpeel_managed_pi_session_dir(command: &str, root: &str) -> Option<String> {
    managed_storage_path(command, Path::new(root)).map(|path| path.to_string_lossy().to_string())
}

/// Return runtime-owned storage referenced by `command`, but only when the
/// runtime adapter proves that it lives beneath `unpeel_home`. This is the
/// provider-neutral cleanup/recovery seam used by Hosts and clients; the
/// compatibility Pi-named wrapper above remains for older callers.
pub fn managed_storage_path(command: &str, unpeel_home: &Path) -> Option<std::path::PathBuf> {
    let path = adapter(command)
        .and_then(|adapter| adapter.managed_session_dir)
        .and_then(|managed| managed(command, &unpeel_home.to_string_lossy()))?;
    let path = std::path::PathBuf::from(path);
    let relative = path.strip_prefix(unpeel_home).ok()?;
    let mut components = relative.components();
    if !matches!(components.next(), Some(std::path::Component::Normal(_)))
        || components.any(|component| !matches!(component, std::path::Component::Normal(_)))
    {
        return None;
    }
    Some(path)
}

/// Shell-ish tokenizer: split on whitespace while retaining quote characters
/// so joining untouched tokens is lossless for the command forms we rewrite.
pub(crate) fn tokenize(command: &str) -> Vec<String> {
    let mut tokens = Vec::new();
    let mut current = String::new();
    let mut quote: Option<char> = None;
    for ch in command.chars() {
        match quote {
            Some(q) => {
                current.push(ch);
                if ch == q {
                    quote = None;
                }
            }
            None => match ch {
                '\'' | '"' => {
                    current.push(ch);
                    quote = Some(ch);
                }
                c if c.is_whitespace() => {
                    if !current.is_empty() {
                        tokens.push(std::mem::take(&mut current));
                    }
                }
                c => current.push(c),
            },
        }
    }
    if !current.is_empty() {
        tokens.push(current);
    }
    tokens
}

pub(crate) fn unquote(token: &str) -> String {
    let token = token.trim();
    if token.len() >= 2
        && ((token.starts_with('\'') && token.ends_with('\''))
            || (token.starts_with('"') && token.ends_with('"')))
    {
        token[1..token.len() - 1].to_string()
    } else {
        token.to_string()
    }
}

pub(crate) fn quoted(id: &str) -> String {
    format!("'{}'", id.replace('\'', ""))
}

fn inline_flag_value<'a>(token: &'a str, flag: &str) -> Option<&'a str> {
    token.strip_prefix(flag)?.strip_prefix('=')
}

pub(crate) fn has_resume_flag(tokens: &[String], flags: &[(&str, bool)]) -> bool {
    tokens.iter().any(|token| {
        flags
            .iter()
            .any(|(flag, _)| token == flag || inline_flag_value(token, flag).is_some())
    })
}

pub(crate) fn id_in_command(tokens: &[String], id_flags: &[&str]) -> Option<String> {
    let mut index = 0;
    while index < tokens.len() {
        if let Some(value) = id_flags
            .iter()
            .find_map(|flag| inline_flag_value(&tokens[index], flag))
        {
            let value = unquote(value);
            if !value.is_empty() && !value.starts_with('-') && value != "latest" {
                return Some(value);
            }
        } else if id_flags.contains(&tokens[index].as_str()) {
            if let Some(value) = tokens.get(index + 1) {
                let value = unquote(value);
                if !value.is_empty() && !value.starts_with('-') && value != "latest" {
                    return Some(value);
                }
            }
        }
        index += 1;
    }
    None
}

/// Strip resume flags, consuming a value only when the next token is not
/// another flag. This preserves the historical relaunch behavior.
pub(crate) fn strip_resume_flags(tokens: Vec<String>, flags: &[(&str, bool)]) -> Vec<String> {
    let mut output = Vec::new();
    let mut index = 0;
    while index < tokens.len() {
        if flags
            .iter()
            .any(|(flag, _)| inline_flag_value(&tokens[index], flag).is_some())
        {
            index += 1;
            continue;
        }
        if let Some((_, takes_value)) = flags.iter().find(|(flag, _)| *flag == tokens[index]) {
            index += 1;
            if *takes_value && index < tokens.len() && !tokens[index].starts_with('-') {
                index += 1;
            }
            continue;
        }
        output.push(tokens[index].clone());
        index += 1;
    }
    output
}

/// Strip a provider subcommand sequence wherever it occurs, plus one target
/// (`<id>` or `--last`). Used by subcommand-based resume adapters.
pub(crate) fn strip_resume_subcommand(tokens: Vec<String>, subcommand: &[&str]) -> Vec<String> {
    let mut output = Vec::new();
    let mut index = 0;
    while index < tokens.len() {
        let matches = tokens[index..]
            .iter()
            .zip(subcommand)
            .all(|(actual, expected)| actual == expected)
            && tokens.len() - index >= subcommand.len();
        if matches {
            index += subcommand.len();
            if index < tokens.len()
                && (tokens[index] == "--last" || !tokens[index].starts_with('-'))
            {
                index += 1;
            }
            continue;
        }
        output.push(tokens[index].clone());
        index += 1;
    }
    output
}

pub(crate) fn insert_subcommand(mut tokens: Vec<String>, subcommand: Vec<String>) -> Vec<String> {
    if tokens.is_empty() {
        return subcommand;
    }
    let mut output = vec![tokens.remove(0)];
    output.extend(subcommand);
    output.extend(tokens);
    output
}

/// Drop one leading provider subcommand plus its optional target.
pub(crate) fn strip_leading_subcommands(tokens: Vec<String>, names: &[&str]) -> Vec<String> {
    let Some(head) = tokens.first().cloned() else {
        return tokens;
    };
    let Some(subcommand) = tokens.get(1) else {
        return tokens;
    };
    if !names.contains(&subcommand.to_lowercase().as_str()) {
        return tokens;
    }
    let mut remainder: Vec<String> = tokens.into_iter().skip(2).collect();
    if let Some(target) = remainder.first() {
        if target == "--last" || !target.starts_with('-') {
            remainder.remove(0);
        }
    }
    let mut output = vec![head];
    output.extend(remainder);
    output
}

#[cfg(test)]
pub(crate) fn has_any_flag(tokens: &[String], flags: &[&str]) -> bool {
    tokens.iter().skip(1).any(|token| {
        flags
            .iter()
            .any(|flag| token == flag || token.starts_with(&format!("{flag}=")))
    })
}

/// First matching flag value when it has UUID shape. Picker forms and bare
/// flags are intentionally excluded.
pub(crate) fn uuid_flag_value(command: &str, flags: &[&str]) -> Option<String> {
    let tokens = tokenize(command);
    let value = id_in_command(&tokens, flags)?;
    let pieces: Vec<&str> = value.split('-').collect();
    let shape = [8usize, 4, 4, 4, 12];
    let is_uuid = pieces.len() == 5
        && pieces
            .iter()
            .zip(shape.iter())
            .all(|(part, len)| part.len() == *len && part.chars().all(|c| c.is_ascii_hexdigit()));
    is_uuid.then_some(value)
}

pub(crate) fn with_flag(mut tokens: Vec<String>, extra: &[&str]) -> Vec<String> {
    tokens.extend(extra.iter().map(|value| value.to_string()));
    tokens
}

pub(crate) fn join(tokens: Vec<String>) -> String {
    tokens.join(" ")
}

/// How a runtime's CLI reads one flag, for finding a launch's prompt.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
pub(crate) enum Arity {
    /// A switch: never takes a value.
    Switch,
    /// Always takes the next token (or `=value`, or an attached short value).
    One,
    /// Takes the next token only when it does not start with `-`.
    Optional,
    /// Takes every following token up to the next one starting with `-`.
    Variadic,
}

/// A command's argv, parsed against a runtime's flag table.
#[derive(Debug)]
pub(crate) struct ParsedArgs {
    pub tokens: Vec<String>,
    /// Indexes of positional tokens (never the executable).
    pub positionals: Vec<usize>,
    /// Index of a `--` separator, if any.
    pub separator: Option<usize>,
    /// Flags present, as `(canonical name as written, index of the flag,
    /// index of a separate value token)`.
    pub flags: Vec<(String, usize, Option<usize>)>,
}

impl ParsedArgs {
    pub fn has_flag(&self, names: &[&str]) -> bool {
        self.flags.iter().any(|(name, _, _)| names.contains(&name.as_str()))
    }

    /// The command with the tokens at `remove` dropped, and a `--` that no
    /// longer separates anything dropped with them.
    pub fn without(&self, remove: &[usize]) -> String {
        let mut remove: Vec<usize> = remove.to_vec();
        if let Some(separator) = self.separator {
            let left_after = self
                .positionals
                .iter()
                .any(|index| *index > separator && !remove.contains(index));
            if !left_after {
                remove.push(separator);
            }
        }
        join(
            self.tokens
                .iter()
                .enumerate()
                .filter(|(index, _)| !remove.contains(index))
                .map(|(_, token)| token.clone())
                .collect(),
        )
    }
}

/// Whether `token` has shell syntax outside quotes that the tokenizer does
/// not model (command substitution, operators, redirection, escapes).
fn has_unquoted_shell_syntax(token: &str) -> bool {
    let mut quote: Option<char> = None;
    for ch in token.chars() {
        match quote {
            Some(q) if ch == q => quote = None,
            Some(_) => {}
            None => match ch {
                '\'' | '"' => quote = Some(ch),
                ';' | '|' | '&' | '<' | '>' | '(' | ')' | '`' | '\\' | '#' | '{' | '}' => {
                    return true
                }
                _ => {}
            },
        }
    }
    quote.is_some()
}

/// Parse `command` against `flags`. `None` whenever anything is uncertain:
/// an unknown flag (it might take the next token), bundled short switches,
/// shell syntax the tokenizer does not model, an environment prefix, or a
/// value flag missing its value.
pub(crate) fn parse_args(command: &str, flags: &[(&str, Arity)]) -> Option<ParsedArgs> {
    let tokens = tokenize(command);
    let executable = tokens.first()?;
    if executable.contains('=') || tokens.iter().any(|token| has_unquoted_shell_syntax(token)) {
        return None;
    }
    let arity = |name: &str| flags.iter().find(|(flag, _)| *flag == name).map(|(_, a)| *a);
    let mut parsed = ParsedArgs {
        tokens: tokens.clone(),
        positionals: Vec::new(),
        separator: None,
        flags: Vec::new(),
    };
    let mut index = 1;
    while index < tokens.len() {
        let token = &tokens[index];
        if parsed.separator.is_some() || token == "-" || !token.starts_with('-') {
            parsed.positionals.push(index);
            index += 1;
            continue;
        }
        if token == "--" {
            parsed.separator = Some(index);
            index += 1;
            continue;
        }
        let (name, attached) = if token.starts_with("--") {
            match token.split_once('=') {
                Some((name, _)) => (name.to_string(), true),
                None => (token.clone(), false),
            }
        } else {
            (token.chars().take(2).collect::<String>(), token.chars().count() > 2)
        };
        let arity = arity(&name)?;
        if attached && arity == Arity::Switch {
            // `--switch=value` or bundled short switches (`-hv`).
            return None;
        }
        let flag_index = index;
        index += 1;
        let mut value_index = None;
        if !attached {
            match arity {
                Arity::Switch => {}
                Arity::One => {
                    tokens.get(index)?;
                    value_index = Some(index);
                    index += 1;
                }
                Arity::Optional => {
                    if tokens.get(index).is_some_and(|next| !next.starts_with('-')) {
                        value_index = Some(index);
                        index += 1;
                    }
                }
                Arity::Variadic => {
                    while tokens.get(index).is_some_and(|next| !next.starts_with('-')) {
                        value_index.get_or_insert(index);
                        index += 1;
                    }
                }
            }
        }
        parsed.flags.push((name, flag_index, value_index));
    }
    Some(parsed)
}

/// Whether a positional token is unmistakably a prompt rather than a
/// subcommand or keyword: a bare unquoted word (`doctor`, `fix`) could be
/// either, so it is not.
pub(crate) fn is_clearly_prompt(token: &str) -> bool {
    let bare_word = token
        .chars()
        .all(|ch| ch.is_ascii_alphanumeric() || ch == '-' || ch == '_' || ch == '.');
    !bare_word && !unquote(token).trim().is_empty()
}

#[cfg(test)]
mod tests {
    use super::*;
    use crate::runtime_catalog::RuntimeCapability;

    #[test]
    fn argv_parser_tracks_arity_and_refuses_what_it_cannot_model() {
        let flags = &[
            ("-a", Arity::One),
            ("--yolo", Arity::Switch),
            ("-r", Arity::Optional),
            ("--dir", Arity::Variadic),
        ];
        let parsed = parse_args("tool -a never 'p' --yolo -r --dir x y -- z", flags).unwrap();
        let positional: Vec<&str> =
            parsed.positionals.iter().map(|i| parsed.tokens[*i].as_str()).collect();
        assert_eq!(positional, ["'p'", "z"]);
        assert_eq!(parsed.separator, Some(9));
        assert!(parsed.has_flag(&["-r"]) && parsed.has_flag(&["--dir"]));
        assert_eq!(parsed.without(&[3]), "tool -a never --yolo -r --dir x y -- z");
        assert_eq!(parsed.without(&[10]), "tool -a never 'p' --yolo -r --dir x y");
        for command in [
            "tool --unknown 'p'",
            "tool --yolo=1 'p'",
            "tool -a",
            "X=1 tool 'p'",
            "tool 'p' ; rm x",
            "tool $(cat f)",
            "tool a\\ b",
            "tool 'unterminated",
        ] {
            assert!(parse_args(command, flags).is_none(), "{command}");
        }
        assert!(is_clearly_prompt("'fix it'"));
        assert!(is_clearly_prompt("\"$(cat f)\""));
        assert!(is_clearly_prompt("$PROMPT"));
        assert!(!is_clearly_prompt("doctor"));
        assert!(!is_clearly_prompt("''"));
    }

    #[test]
    fn runtime_catalog_resume_capabilities_match_adapter_callbacks() {
        for runtime in
            crate::runtime_catalog::builtin_runtime_catalog().current_platform_descriptors()
        {
            let integration = crate::integrations::integration_for_id(&runtime.legacy_slug);
            let resume_adapter = integration.and_then(|integration| integration.resume_adapter);
            let has_resume = resume_adapter.is_some();
            assert_eq!(
                runtime.capabilities.contains(&RuntimeCapability::Resume),
                has_resume,
                "resume capability drift for {}",
                runtime.slug
            );
            assert!(
                !runtime
                    .capabilities
                    .contains(&RuntimeCapability::RestartAgent)
                    || has_resume,
                "restart-agent capability requires a resume adapter for {}",
                runtime.slug
            );
        }
    }

    #[test]
    fn resume_agent_eligibility_matches_the_runtime_capability() {
        for runtime in
            crate::runtime_catalog::builtin_runtime_catalog().current_platform_descriptors()
        {
            let expected = runtime.capabilities.contains(&RuntimeCapability::Resume)
                && runtime
                    .capabilities
                    .contains(&RuntimeCapability::RestartAgent);
            for alias in &runtime.detection.command_aliases {
                assert_eq!(
                    can_resume_agent(alias, None),
                    expected,
                    "resume-agent capability drift for {} alias {alias}",
                    runtime.slug
                );
                assert!(
                    !can_resume_agent(alias, Some(&runtime.legacy_slug)),
                    "an active {} runtime must never be resume-agent eligible",
                    runtime.slug
                );
            }
        }
    }

    #[test]
    fn unknown_commands_are_unchanged() {
        assert_eq!(resumed("bash -lc 'echo hi'", None), "bash -lc 'echo hi'");
        assert_eq!(fresh("htop"), "htop");
        assert!(!can_resume("bash"));
    }

    #[test]
    fn restart_requires_a_managed_launch_and_no_runtime_mismatch() {
        assert!(can_resume("claude --model opus"));
        assert!(can_resume("/opt/unpeel/bin/claude --model opus"));
        assert!(can_restart_agent("claude --model opus", Some("claude")));
        assert!(can_restart_agent(
            "/opt/unpeel/bin/claude --model opus",
            Some("claude")
        ));
        assert!(can_restart_agent("claude --model opus", None));
        assert!(!can_restart_agent("claude --model opus", Some("codex")));
        assert!(!can_restart_agent("", Some("claude")));
        assert!(!can_restart_agent("bash", None));

        assert!(can_resume_agent("claude --model opus", None));
        assert!(!can_resume_agent("claude --model opus", Some("claude")));
        assert!(!can_resume_agent("", None));
        assert!(!can_resume_agent("bash", None));
    }

    #[test]
    fn managed_storage_is_recognized_but_never_pinned_on_a_new_launch() {
        // Older Pi launches recorded `--session-dir` beneath the Unpeel home;
        // cleanup and relaunch keep honoring it, but nothing adds it now.
        assert_eq!(
            unpeel_managed_pi_session_dir("pi --yolo --session-dir '/root/pi/s1'", "/root/pi"),
            Some("/root/pi/s1".to_string())
        );
        assert_eq!(
            managed_storage_path("pi --yolo", Path::new("/root/pi")),
            None
        );
        assert_eq!(
            managed_storage_path("pi --session-dir '/elsewhere/s1'", Path::new("/root/pi")),
            None
        );
    }

    #[test]
    fn generic_flag_helpers_preserve_inline_value_compatibility() {
        let tokens = tokenize("agent --resume=thread-1 -c --model fast");
        assert_eq!(
            id_in_command(&tokens, &["--resume"]),
            Some("thread-1".into())
        );
        assert!(has_any_flag(&tokens, &["--resume"]));
        assert!(has_resume_flag(
            &tokens,
            &[("--resume", true), ("-c", false)]
        ));
        assert_eq!(
            strip_resume_flags(tokens, &[("--resume", true), ("-c", false)]),
            vec!["agent", "--model", "fast"]
        );
    }
}
