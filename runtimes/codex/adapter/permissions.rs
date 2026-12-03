// Full-permissions adapter (`agents_full_permissions`). Applied by the Host
// at exec time only, never to the stored launch command.
//
// - Flag: `--dangerously-bypass-approvals-and-sandbox`, unless the command
//   already has it (or `--yolo`). Weaker modes a launching agent picked
//   (`-a`/`--ask-for-approval`, `-s`/`--sandbox`, `--full-auto`, and
//   `-c approval_policy=`/`sandbox_mode=` overrides) are dropped for it.
// - Folder trust: `[projects."<cwd>"] trust_level = "trusted"` in
//   `~/.codex/config.toml` (`$CODEX_HOME/config.toml` when set), so Codex's
//   trust screen never shows. The table is appended (or the line added under
//   an existing header) without reformatting the rest of the file; a folder
//   that already has any `trust_level` is left as the user set it.
use crate::hook_assets::write_file_atomic;
use crate::integrations::shared::{command_words, has_any_flag, shell_quote};
use std::path::{Path, PathBuf};

pub(super) fn full_permissions(command: &str) -> String {
    let command = command.trim_end();
    const BYPASS: &str = "--dangerously-bypass-approvals-and-sandbox";
    if has_any_flag(command, &[BYPASS, "--yolo"]) {
        return command.to_string();
    }
    // The user asked for full permissions: an approval or sandbox mode that
    // the launching agent picked (`-s workspace-write -a on-request`,
    // `--full-auto`, `-c approval_policy=...`) is dropped for the bypass.
    let words = command_words(command);
    let mut kept: Vec<&str> = Vec::with_capacity(words.len());
    let mut dropped = false;
    let mut index = 1;
    let mut after_terminator = false;
    while index < words.len() {
        let word = words[index].as_str();
        if after_terminator {
            kept.push(word);
            index += 1;
            continue;
        }
        if word == "--" {
            after_terminator = true;
            kept.push(word);
            index += 1;
            continue;
        }
        let takes_value = matches!(word, "-a" | "-s" | "--ask-for-approval" | "--sandbox");
        let inline = word == "--full-auto"
            || word.starts_with("--ask-for-approval=")
            || word.starts_with("--sandbox=")
            || (!word.starts_with("--")
                && word.len() > 2
                && (word.starts_with("-a") || word.starts_with("-s")));
        if takes_value {
            dropped = true;
            index += 2;
            continue;
        }
        if inline {
            dropped = true;
            index += 1;
            continue;
        }
        if matches!(word, "-c" | "--config")
            && words.get(index + 1).is_some_and(|value| is_mode_override(value))
        {
            dropped = true;
            index += 2;
            continue;
        }
        kept.push(word);
        index += 1;
    }
    if !dropped {
        return format!("{command} {BYPASS}");
    }
    let mut rebuilt = command.split_whitespace().next().unwrap_or_default().to_string();
    for word in kept {
        rebuilt.push(' ');
        rebuilt.push_str(&shell_quote(word));
    }
    rebuilt.push(' ');
    rebuilt.push_str(BYPASS);
    rebuilt
}

fn is_mode_override(value: &str) -> bool {
    let key = value.split('=').next().unwrap_or("").trim();
    matches!(key, "approval_policy" | "sandbox_mode")
}

pub(crate) fn codex_config_path() -> Option<PathBuf> {
    crate::integrations::full_permissions::agent_config_path(
        std::env::var_os("CODEX_HOME"),
        dirs::home_dir(),
        "config.toml",
        ".codex/config.toml",
    )
}

pub(super) fn trust_folder(cwd: &Path) -> Result<bool, String> {
    let Some(config_path) = codex_config_path() else {
        return Ok(false);
    };
    if let Some(parent) = config_path.parent() {
        std::fs::create_dir_all(parent)
            .map_err(|e| format!("Failed to create Codex config dir {}: {e}", parent.display()))?;
    }
    // The same lock the integration installer takes for this file.
    let _lock = crate::app_state::lock_exclusive(&config_path)?;
    trust_folder_at(&config_path, cwd)
}

/// [`trust_folder`] against an explicit config file (no lock).
pub(crate) fn trust_folder_at(config_path: &Path, cwd: &Path) -> Result<bool, String> {
    let raw = match std::fs::read_to_string(config_path) {
        Ok(raw) => raw,
        Err(error) if error.kind() == std::io::ErrorKind::NotFound => String::new(),
        Err(error) => return Err(format!("Failed to read Codex config.toml: {error}")),
    };
    let Some(updated) = trust_folder_in_toml(&raw, &cwd.to_string_lossy())? else {
        return Ok(false);
    };
    write_file_atomic(config_path, &updated, "Codex config.toml")?;
    Ok(true)
}

/// The config text with `cwd` trusted, or `None` when the folder already has
/// a `trust_level`. A file that does not parse is an error and never touched.
pub(crate) fn trust_folder_in_toml(raw: &str, cwd: &str) -> Result<Option<String>, String> {
    let parsed: toml::Value = toml::from_str(raw)
        .map_err(|e| format!("Codex config.toml does not parse; leaving it alone: {e}"))?;
    let entry = parsed.get("projects").and_then(|projects| projects.get(cwd));
    if entry.and_then(|entry| entry.get("trust_level")).is_some() {
        return Ok(None);
    }
    let header = format!("[projects.{}]", toml_basic_string(cwd));
    let line = "trust_level = \"trusted\"";
    let updated = if entry.is_some() {
        // The table exists without a level: add the line under its header.
        let mut lines: Vec<&str> = raw.lines().collect();
        let Some(at) = lines.iter().position(|candidate| candidate.trim() == header) else {
            return Err(format!(
                "Codex config.toml defines {cwd:?} in a form Unpeel does not edit; leaving it alone"
            ));
        };
        lines.insert(at + 1, line);
        let mut joined = lines.join("\n");
        joined.push('\n');
        joined
    } else {
        let mut appended = raw.to_string();
        if !appended.is_empty() {
            if !appended.ends_with('\n') {
                appended.push('\n');
            }
            appended.push('\n');
        }
        appended.push_str(&header);
        appended.push('\n');
        appended.push_str(line);
        appended.push('\n');
        appended
    };
    // Never write a file Codex could not read back.
    let check: toml::Value = toml::from_str(&updated)
        .map_err(|e| format!("Trusting {cwd:?} would break Codex config.toml; leaving it alone: {e}"))?;
    let trusted = check
        .get("projects")
        .and_then(|projects| projects.get(cwd))
        .and_then(|entry| entry.get("trust_level"))
        .and_then(toml::Value::as_str)
        == Some("trusted");
    if !trusted {
        return Err(format!("Could not mark {cwd:?} trusted in Codex config.toml"));
    }
    Ok(Some(updated))
}

fn toml_basic_string(value: &str) -> String {
    let mut out = String::with_capacity(value.len() + 2);
    out.push('"');
    for ch in value.chars() {
        match ch {
            '"' => out.push_str("\\\""),
            '\\' => out.push_str("\\\\"),
            '\n' => out.push_str("\\n"),
            '\t' => out.push_str("\\t"),
            '\r' => out.push_str("\\r"),
            c if c.is_control() => out.push_str(&format!("\\u{:04X}", c as u32)),
            c => out.push(c),
        }
    }
    out.push('"');
    out
}

#[cfg(test)]
mod permission_tests {
    use super::*;

    const EXISTING: &str = "# my settings\nmodel = \"gpt-5\"   # keep this comment\napproval_policy = \"never\"\n\n[projects.\"/src/old\"]\ntrust_level = \"trusted\"\n\n[mcp_servers.unpeel]\ncommand = \"/x/unpeel-mcp\"\n";

    #[test]
    fn trust_is_appended_without_reformatting_and_is_idempotent() {
        let updated = trust_folder_in_toml(EXISTING, "/src/app").unwrap().unwrap();
        assert!(updated.starts_with(EXISTING), "the rest of the file is untouched");
        assert!(updated.ends_with("\n[projects.\"/src/app\"]\ntrust_level = \"trusted\"\n"));
        assert_eq!(trust_folder_in_toml(&updated, "/src/app").unwrap(), None);
        assert_eq!(trust_folder_in_toml(EXISTING, "/src/old").unwrap(), None);
    }

    #[test]
    fn an_existing_table_gets_the_line_and_an_explicit_level_is_kept() {
        let raw = "[projects.\"/src/app\"]\nnote = \"mine\"\n\n[other]\nx = 1\n";
        let updated = trust_folder_in_toml(raw, "/src/app").unwrap().unwrap();
        assert_eq!(
            updated,
            "[projects.\"/src/app\"]\ntrust_level = \"trusted\"\nnote = \"mine\"\n\n[other]\nx = 1\n"
        );
        let untrusted = "[projects.\"/src/app\"]\ntrust_level = \"untrusted\"\n";
        assert_eq!(trust_folder_in_toml(untrusted, "/src/app").unwrap(), None);
    }

    #[test]
    fn odd_paths_are_escaped_and_broken_files_are_left_alone() {
        let updated = trust_folder_in_toml("", "/src/my \"quoted\" \\dir").unwrap().unwrap();
        let parsed: toml::Value = toml::from_str(&updated).unwrap();
        assert_eq!(
            parsed["projects"]["/src/my \"quoted\" \\dir"]["trust_level"].as_str(),
            Some("trusted")
        );
        assert!(trust_folder_in_toml("model = ", "/src/app").is_err());
        // An inline `projects` table can't take an appended sub-table.
        assert!(trust_folder_in_toml("projects = { }\n", "/src/app").is_err());
    }

    #[test]
    fn trust_writes_the_file_only_when_needed() {
        let dir = tempfile::tempdir().unwrap();
        let config = dir.path().join("config.toml");
        std::fs::write(&config, EXISTING).unwrap();
        assert!(trust_folder_at(&config, Path::new("/src/app")).unwrap());
        let once = std::fs::read_to_string(&config).unwrap();
        assert!(once.starts_with(EXISTING));
        assert!(!trust_folder_at(&config, Path::new("/src/app")).unwrap());
        assert_eq!(std::fs::read_to_string(&config).unwrap(), once);

        let fresh = dir.path().join("fresh.toml");
        assert!(trust_folder_at(&fresh, Path::new("/src/app")).unwrap());
        assert_eq!(
            std::fs::read_to_string(&fresh).unwrap(),
            "[projects.\"/src/app\"]\ntrust_level = \"trusted\"\n"
        );
    }
}
