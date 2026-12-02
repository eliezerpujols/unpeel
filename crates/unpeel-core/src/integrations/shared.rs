use std::path::Path;

pub fn command_head(command: &str) -> &str {
    let head = command.split_whitespace().next().unwrap_or_default();
    Path::new(head)
        .file_name()
        .and_then(|value| value.to_str())
        .unwrap_or(head)
}

/// Whether `command` is one plain POSIX simple command: no unquoted control
/// operators, redirections, substitutions, comments, line breaks, or a `--`
/// end-of-options marker. Only such a command can take appended flags without
/// changing what else it runs.
pub fn is_simple_command(command: &str) -> bool {
    let mut single = false;
    let mut double = false;
    let mut escaped = false;
    let mut at_word_start = true;
    let mut word = String::new();
    for ch in command.chars() {
        if escaped {
            escaped = false;
            word.push(ch);
            at_word_start = false;
            continue;
        }
        if single {
            if ch == '\'' {
                single = false;
            }
            continue;
        }
        if double {
            match ch {
                '"' => double = false,
                '\\' => escaped = true,
                '$' | '`' => return false,
                _ => {}
            }
            continue;
        }
        match ch {
            '\'' => {
                single = true;
                at_word_start = false;
            }
            '"' => {
                double = true;
                at_word_start = false;
            }
            '\\' => escaped = true,
            ';' | '&' | '|' | '<' | '>' | '(' | ')' | '`' | '$' | '\n' | '\r' => return false,
            '#' if at_word_start => return false,
            ' ' | '\t' => {
                if word == "--" {
                    return false;
                }
                word.clear();
                at_word_start = true;
            }
            _ => {
                word.push(ch);
                at_word_start = false;
            }
        }
    }
    !single && !double && !escaped && word != "--"
}

/// The words of a simple command with shell quoting removed. Used only to
/// detect flags the user already typed; never to rebuild a command.
pub fn command_words(command: &str) -> Vec<String> {
    let mut words = Vec::new();
    let mut word = String::new();
    let mut in_word = false;
    let mut single = false;
    let mut double = false;
    let mut escaped = false;
    for ch in command.chars() {
        if escaped {
            escaped = false;
            word.push(ch);
            in_word = true;
            continue;
        }
        if single {
            if ch == '\'' {
                single = false;
            } else {
                word.push(ch);
            }
            continue;
        }
        if double {
            match ch {
                '"' => double = false,
                '\\' => escaped = true,
                _ => word.push(ch),
            }
            continue;
        }
        match ch {
            '\'' => {
                single = true;
                in_word = true;
            }
            '"' => {
                double = true;
                in_word = true;
            }
            '\\' => escaped = true,
            ' ' | '\t' => {
                if in_word {
                    words.push(std::mem::take(&mut word));
                    in_word = false;
                }
            }
            _ => {
                word.push(ch);
                in_word = true;
            }
        }
    }
    if in_word {
        words.push(word);
    }
    words
}

/// Whether the command already carries any of `flags`, as its own word or
/// in `--flag=value` form. The command head is never a flag.
pub fn has_any_flag(command: &str, flags: &[&str]) -> bool {
    command_words(command).iter().skip(1).any(|word| {
        flags.iter().any(|flag| {
            word == flag
                || (flag.starts_with("--")
                    && word.strip_prefix(flag).is_some_and(|rest| rest.starts_with('=')))
        })
    })
}

/// `command` with `flag` appended, unless the command already has `flag` or
/// one of `already`. Used by the runtimes' full-permission adapters.
pub fn append_flag_unless_present(command: &str, flag: &str, already: &[&str]) -> String {
    let command = command.trim_end();
    if has_any_flag(command, &[flag]) || has_any_flag(command, already) {
        return command.to_string();
    }
    format!("{command} {flag}")
}

pub fn shell_quote(value: &str) -> String {
    format!("'{}'", value.replace('\'', r#"'"'"'"#))
}

pub fn shell_name(shell_path: &str) -> String {
    Path::new(shell_path)
        .file_name()
        .and_then(|name| name.to_str())
        .unwrap_or(shell_path)
        .to_ascii_lowercase()
}
