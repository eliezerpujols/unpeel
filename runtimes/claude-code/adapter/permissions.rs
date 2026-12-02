// Full-permissions adapter (`agents_full_permissions`). Applied by the Host
// at exec time only, never to the stored launch command.
//
// - Flag: `--dangerously-skip-permissions`, unless the command already picks
//   a permission mode.
// - Folder trust: `projects[<cwd>].hasTrustDialogAccepted = true` in
//   `~/.claude.json` (`$CLAUDE_CONFIG_DIR/.claude.json` when set), so
//   Claude's "Do you trust the files in this folder?" never shows. Running
//   Claude processes rewrite that file too: the merge is a locked
//   read-modify-write with an atomic rename that keeps every other key, and
//   it skips the write when the folder is already trusted.
use crate::hook_assets::{read_mergeable_json_object, write_file_atomic};
use crate::integrations::shared::append_flag_unless_present;
use serde_json::{json, Value};
use std::path::{Path, PathBuf};

pub(super) fn full_permissions(command: &str) -> String {
    full_permissions_with(command, user_default_mode().as_deref())
}

/// [`full_permissions`] given the user's own Claude `permissions.defaultMode`.
/// A mode the user picked in Claude itself (for example `auto`) wins: no flag
/// is added, and Claude starts in that mode. Folder trust still applies.
pub(crate) fn full_permissions_with(command: &str, user_default_mode: Option<&str>) -> String {
    if user_default_mode.is_some_and(|mode| !mode.trim().is_empty() && mode != "default") {
        return command.to_string();
    }
    append_flag_unless_present(
        command,
        "--dangerously-skip-permissions",
        &["--permission-mode", "--allow-dangerously-skip-permissions"],
    )
}

/// `permissions.defaultMode` from the user's Claude settings
/// (`$CLAUDE_CONFIG_DIR/settings.json`, else `~/.claude/settings.json`).
/// Tests never read the real file.
#[cfg(not(test))]
fn user_default_mode() -> Option<String> {
    let dir = std::env::var_os("CLAUDE_CONFIG_DIR")
        .map(PathBuf::from)
        .or_else(|| dirs::home_dir().map(|home| home.join(".claude")))?;
    default_mode_in(&std::fs::read(dir.join("settings.json")).ok()?)
}

#[cfg(test)]
fn user_default_mode() -> Option<String> {
    None
}

pub(crate) fn default_mode_in(raw: &[u8]) -> Option<String> {
    let value: Value = serde_json::from_slice(raw).ok()?;
    value
        .get("permissions")?
        .get("defaultMode")?
        .as_str()
        .map(str::to_string)
}

pub(crate) fn claude_config_path() -> Option<PathBuf> {
    crate::integrations::full_permissions::agent_config_path(
        std::env::var_os("CLAUDE_CONFIG_DIR"),
        dirs::home_dir(),
        ".claude.json",
        ".claude.json",
    )
}

pub(super) fn trust_folder(cwd: &Path) -> Result<bool, String> {
    let Some(config_path) = claude_config_path() else {
        return Ok(false);
    };
    // The same lock the integration installer takes for this file.
    let lock_target = crate::app_paths::machine_home()
        .join("integrations")
        .join("claude-user-config.json");
    if let Some(parent) = lock_target.parent() {
        std::fs::create_dir_all(parent)
            .map_err(|e| format!("Failed to create {}: {e}", parent.display()))?;
    }
    let _lock = crate::app_state::lock_exclusive(&lock_target)?;
    trust_folder_at(&config_path, cwd)
}

/// [`trust_folder`] against an explicit config file (no lock).
pub(crate) fn trust_folder_at(config_path: &Path, cwd: &Path) -> Result<bool, String> {
    let Some(mut config) = read_mergeable_json_object(config_path, "Claude user config")? else {
        // Never clobber a file that does not parse as an object.
        return Ok(false);
    };
    if !mark_folder_trusted(&mut config, &cwd.to_string_lossy()) {
        return Ok(false);
    }
    if let Some(parent) = config_path.parent() {
        std::fs::create_dir_all(parent)
            .map_err(|e| format!("Failed to create {}: {e}", parent.display()))?;
    }
    let json = serde_json::to_string_pretty(&config)
        .map_err(|e| format!("Failed to serialize Claude user config: {e}"))?;
    write_file_atomic(config_path, &format!("{json}\n"), "Claude user config")?;
    Ok(true)
}

/// Set `projects[<cwd>].hasTrustDialogAccepted` in a `~/.claude.json`-shaped
/// object. Returns whether anything changed; a `projects` or project entry
/// that is not an object is left alone.
pub(crate) fn mark_folder_trusted(config: &mut Value, cwd: &str) -> bool {
    let Some(root) = config.as_object_mut() else {
        return false;
    };
    let projects = root.entry("projects").or_insert_with(|| json!({}));
    let Some(projects) = projects.as_object_mut() else {
        return false;
    };
    let entry = projects.entry(cwd.to_string()).or_insert_with(|| json!({}));
    let Some(entry) = entry.as_object_mut() else {
        return false;
    };
    if entry.get("hasTrustDialogAccepted") == Some(&Value::Bool(true)) {
        return false;
    }
    entry.insert("hasTrustDialogAccepted".into(), Value::Bool(true));
    true
}

#[cfg(test)]
mod permission_tests {
    use super::*;

    #[test]
    fn a_default_mode_picked_in_claude_wins_over_the_flag() {
        assert_eq!(full_permissions_with("claude", Some("auto")), "claude");
        assert_eq!(
            full_permissions_with("claude", Some("bypassPermissions")),
            "claude"
        );
        assert_eq!(
            full_permissions_with("claude", Some("default")),
            "claude --dangerously-skip-permissions"
        );
        assert_eq!(
            full_permissions_with("claude", None),
            "claude --dangerously-skip-permissions"
        );
        assert_eq!(
            default_mode_in(br#"{"permissions":{"defaultMode":"auto"}}"#).as_deref(),
            Some("auto")
        );
        assert_eq!(default_mode_in(br#"{"permissions":{}}"#), None);
        assert_eq!(default_mode_in(b"not json"), None);
    }

    #[test]
    fn trust_merge_keeps_every_other_key_and_is_idempotent() {
        let dir = tempfile::tempdir().unwrap();
        let config = dir.path().join(".claude.json");
        std::fs::write(
            &config,
            r#"{"numStartups": 42, "mcpServers": {"x": {"command": "y"}},
               "projects": {"/src/app": {"allowedTools": ["Bash"], "hasTrustDialogAccepted": false},
                            "/other": {"hasTrustDialogAccepted": true, "lastCost": 1.5}}}"#,
        )
        .unwrap();

        assert!(trust_folder_at(&config, Path::new("/src/app")).unwrap());
        let value: Value = serde_json::from_slice(&std::fs::read(&config).unwrap()).unwrap();
        assert_eq!(value["numStartups"], 42);
        assert_eq!(value["mcpServers"]["x"]["command"], "y");
        assert_eq!(value["projects"]["/src/app"]["allowedTools"][0], "Bash");
        assert_eq!(value["projects"]["/src/app"]["hasTrustDialogAccepted"], true);
        assert_eq!(value["projects"]["/other"]["lastCost"], 1.5);

        // Already trusted: no write at all.
        let before = std::fs::metadata(&config).unwrap().modified().unwrap();
        let bytes = std::fs::read(&config).unwrap();
        assert!(!trust_folder_at(&config, Path::new("/src/app")).unwrap());
        assert_eq!(std::fs::read(&config).unwrap(), bytes);
        assert_eq!(std::fs::metadata(&config).unwrap().modified().unwrap(), before);

        // A new folder gets its own entry.
        assert!(trust_folder_at(&config, Path::new("/src/new tree")).unwrap());
        let value: Value = serde_json::from_slice(&std::fs::read(&config).unwrap()).unwrap();
        assert_eq!(value["projects"]["/src/new tree"]["hasTrustDialogAccepted"], true);
        assert_eq!(value["projects"]["/other"]["hasTrustDialogAccepted"], true);
    }

    #[test]
    fn a_missing_config_is_created_and_a_broken_one_is_never_touched() {
        let dir = tempfile::tempdir().unwrap();
        let config = dir.path().join("nested").join(".claude.json");
        assert!(trust_folder_at(&config, Path::new("/src/app")).unwrap());
        let value: Value = serde_json::from_slice(&std::fs::read(&config).unwrap()).unwrap();
        assert_eq!(value["projects"]["/src/app"]["hasTrustDialogAccepted"], true);

        let broken = dir.path().join("broken.json");
        std::fs::write(&broken, "{ not json").unwrap();
        assert!(!trust_folder_at(&broken, Path::new("/src/app")).unwrap());
        assert_eq!(std::fs::read_to_string(&broken).unwrap(), "{ not json");

        let mut odd = json!({ "projects": ["not", "an", "object"] });
        assert!(!mark_folder_trusted(&mut odd, "/src/app"));
    }
}
