//! Scriptable workspace settings over the same raw, locked app-state path as
//! the app and TUI settings panels.
//!
//! Parsing is deliberately separate from the local persistence adapter. The
//! command enum can later be dispatched through `settings.workspace.set` for
//! a remote Host without changing the public CLI grammar or value semantics.

use serde_json::{Map, Value};

use unpeel_core::state::{BrowserAccess, ComputerAccess, McpNonChildWriteAccess, McpRole};

const SETTINGS_USAGE: &str = "usage: unpeel settings list|get <key>|set <key> <value> [--json]";

pub const HELP: &str = "\
usage: unpeel settings list [--json]
       unpeel settings get <key> [--json]
       unpeel settings set <key> <value> [--json]
       unpeel settings openers set <selector> <editor|system|app:id> [--json]

Script this workspace's allowlisted settings:
  experimental_features.sessions_mcp   true | false
  experimental_features.browser_mcp    true | false
  browser_default_access               on | ask | off
  mcp_nonchild_write_access            ask | allow | deny
  mcp_default_access                   read | send | manage (new sessions' Agent access)
  agents_full_permissions              true | false (launch agents with full permissions)
  mcp_worktree_access                  true | false
  mcp_auto_add_browser_screenshots     true | false
  auto_stop_archive_minutes            0 | 30 | 60 | 120 | 240 | 480 | 1440
  sidebar_stopped_limit                0 | 3 | 5 | 10 | 15 | 25 (stopped sessions kept per group)
  theme                                system | light | dark
  terminal_theme_dark                  default | <theme name> (terminals and app in dark mode)
  terminal_theme_light                 default | <theme name> (terminals and app in light mode)
  restart_agents_on_theme_change       true | false (restart idle Codex to apply a theme or mode change)

Terminal themes and restart_agents_on_theme_change are app-wide: every workspace on this Mac follows them, and a
running Unpeel applies a change at once. A theme name is one of the built-in
catalog names (case-insensitive) or a file in ~/.unpeel/themes/.

The Sessions and Browser MCP gates are captured when a Session launches.
Start or restart a Session after changing either of them.";

#[derive(Debug, Clone, Copy, PartialEq, Eq)]
enum SettingKey {
    SessionsMcp,
    BrowserMcp,
    ComputerUse,
    BrowserDefaultAccess,
    McpNonchildWriteAccess,
    McpDefaultAccess,
    AgentsFullPermissions,
    ComputerAccess,
    McpWorktreeAccess,
    McpAutoAddBrowserScreenshots,
    AutoStopArchiveMinutes,
    SidebarStoppedLimit,
    Theme,
    TerminalThemeDark,
    TerminalThemeLight,
    RestartAgentsOnThemeChange,
}

/// The same value sets the Host's `settings.workspace.set` whitelist accepts
/// (`controller_host.rs`) — keep them in sync.
const AUTO_STOP_MINUTE_OPTIONS: [u64; 7] = [0, 30, 60, 120, 240, 480, 1440];
const SIDEBAR_LIMIT_OPTIONS: [u64; 6] = [0, 3, 5, 10, 15, 25];

impl SettingKey {
    const ALL: [Self; 14] = [
        Self::SessionsMcp,
        Self::BrowserMcp,
        Self::BrowserDefaultAccess,
        Self::McpNonchildWriteAccess,
        Self::McpDefaultAccess,
        Self::AgentsFullPermissions,
        Self::McpWorktreeAccess,
        Self::McpAutoAddBrowserScreenshots,
        Self::AutoStopArchiveMinutes,
        Self::SidebarStoppedLimit,
        Self::Theme,
        Self::TerminalThemeDark,
        Self::TerminalThemeLight,
        Self::RestartAgentsOnThemeChange,
    ];

    fn parse(raw: &str) -> Result<Self, String> {
        match raw {
            "experimental_features.sessions_mcp" => Ok(Self::SessionsMcp),
            "experimental_features.browser_mcp" => Ok(Self::BrowserMcp),
            // Legacy aliases stay parseable, but no longer enable a domain.
            "experimental_features.computer_use" | "computer_use" => Ok(Self::ComputerUse),
            "browser_default_access" => Ok(Self::BrowserDefaultAccess),
            "mcp_nonchild_write_access" => Ok(Self::McpNonchildWriteAccess),
            "mcp_default_access" => Ok(Self::McpDefaultAccess),
            "agents_full_permissions" => Ok(Self::AgentsFullPermissions),
            "computer_access" => Ok(Self::ComputerAccess),
            "mcp_worktree_access" => Ok(Self::McpWorktreeAccess),
            "mcp_auto_add_browser_screenshots" => Ok(Self::McpAutoAddBrowserScreenshots),
            "auto_stop_archive_minutes" => Ok(Self::AutoStopArchiveMinutes),
            "sidebar_stopped_limit" => Ok(Self::SidebarStoppedLimit),
            "theme" => Ok(Self::Theme),
            "terminal_theme_dark" => Ok(Self::TerminalThemeDark),
            "terminal_theme_light" => Ok(Self::TerminalThemeLight),
            "restart_agents_on_theme_change" => Ok(Self::RestartAgentsOnThemeChange),
            _ => Err(format!(
                "unknown setting {raw:?}; supported keys: {}",
                Self::ALL
                    .iter()
                    .map(|key| key.name())
                    .collect::<Vec<_>>()
                    .join(", ")
            )),
        }
    }

    fn name(self) -> &'static str {
        match self {
            Self::SessionsMcp => "experimental_features.sessions_mcp",
            Self::BrowserMcp => "experimental_features.browser_mcp",
            Self::ComputerUse => "experimental_features.computer_use",
            Self::BrowserDefaultAccess => "browser_default_access",
            Self::McpNonchildWriteAccess => "mcp_nonchild_write_access",
            Self::McpDefaultAccess => "mcp_default_access",
            Self::AgentsFullPermissions => "agents_full_permissions",
            Self::ComputerAccess => "computer_access",
            Self::McpWorktreeAccess => "mcp_worktree_access",
            Self::McpAutoAddBrowserScreenshots => "mcp_auto_add_browser_screenshots",
            Self::AutoStopArchiveMinutes => "auto_stop_archive_minutes",
            Self::SidebarStoppedLimit => "sidebar_stopped_limit",
            Self::Theme => "theme",
            Self::TerminalThemeDark => "terminal_theme_dark",
            Self::TerminalThemeLight => "terminal_theme_light",
            Self::RestartAgentsOnThemeChange => "restart_agents_on_theme_change",
        }
    }

    /// Keys stored in the machine home's `app-state.json` rather than this
    /// workspace's, so every workspace instance on the Mac follows one value.
    fn is_machine_wide(self) -> bool {
        matches!(
            self,
            Self::TerminalThemeDark | Self::TerminalThemeLight | Self::RestartAgentsOnThemeChange
        )
    }

    fn allowed_values(self) -> &'static str {
        match self {
            Self::SessionsMcp | Self::BrowserMcp | Self::ComputerUse => "true or false",
            Self::BrowserDefaultAccess => "on, ask, or off",
            Self::McpNonchildWriteAccess => "ask, allow, or deny",
            Self::McpDefaultAccess => "read, send, or manage",
            Self::AgentsFullPermissions => "true or false",
            Self::ComputerAccess => "ask, allow, or off",
            Self::McpWorktreeAccess
            | Self::McpAutoAddBrowserScreenshots
            | Self::RestartAgentsOnThemeChange => "true or false",
            Self::AutoStopArchiveMinutes => "0, 30, 60, 120, 240, 480, or 1440 (0 = off)",
            Self::SidebarStoppedLimit => "0, 3, 5, 10, 15, or 25",
            Self::Theme => "system, light, or dark",
            Self::TerminalThemeDark | Self::TerminalThemeLight => {
                "default, a built-in theme name, or a file in ~/.unpeel/themes"
            }
        }
    }

    fn parse_value(self, raw: &str) -> Result<Value, String> {
        self.parse_value_with_custom(raw, &custom_theme_names())
    }

    fn parse_value_with_custom(self, raw: &str, custom_themes: &[String]) -> Result<Value, String> {
        let normalized = raw.trim().to_ascii_lowercase();
        let value = match self {
            Self::SessionsMcp | Self::BrowserMcp | Self::ComputerUse => match normalized.as_str() {
                "true" => Value::Bool(true),
                "false" => Value::Bool(false),
                _ => return self.invalid_value(raw),
            },
            Self::BrowserDefaultAccess => match normalized.as_str() {
                "on" | "ask" | "off" => Value::String(normalized),
                _ => return self.invalid_value(raw),
            },
            Self::McpNonchildWriteAccess => match normalized.as_str() {
                "ask" | "allow" | "deny" => Value::String(normalized),
                _ => return self.invalid_value(raw),
            },
            Self::ComputerAccess => match normalized.as_str() {
                "ask" | "allow" | "off" => Value::String(normalized),
                _ => return self.invalid_value(raw),
            },
            Self::McpDefaultAccess => match normalized.as_str() {
                "read" | "send" | "manage" => Value::String(normalized),
                _ => return self.invalid_value(raw),
            },
            Self::McpWorktreeAccess
            | Self::McpAutoAddBrowserScreenshots
            | Self::AgentsFullPermissions
            | Self::RestartAgentsOnThemeChange => {
                match normalized.as_str() {
                    "true" => Value::Bool(true),
                    "false" => Value::Bool(false),
                    _ => return self.invalid_value(raw),
                }
            }
            Self::AutoStopArchiveMinutes => match normalized.parse::<u64>() {
                Ok(minutes) if AUTO_STOP_MINUTE_OPTIONS.contains(&minutes) => {
                    Value::Number(minutes.into())
                }
                _ => return self.invalid_value(raw),
            },
            Self::SidebarStoppedLimit => match normalized.parse::<u64>() {
                Ok(limit) if SIDEBAR_LIMIT_OPTIONS.contains(&limit) => Value::Number(limit.into()),
                _ => return self.invalid_value(raw),
            },
            Self::Theme => match normalized.as_str() {
                "system" | "light" | "dark" => Value::String(normalized),
                _ => return self.invalid_value(raw),
            },
            Self::TerminalThemeDark | Self::TerminalThemeLight => {
                match canonical_terminal_theme(raw, custom_themes) {
                    Some(name) => Value::String(name),
                    None => {
                        return Err(format!(
                            "unknown terminal theme {raw:?} for {}; expected {} \
                             (Settings ▸ Appearance ▸ Themes lists them)",
                            self.name(),
                            self.allowed_values()
                        ))
                    }
                }
            }
        };
        Ok(value)
    }

    fn invalid_value<T>(self, raw: &str) -> Result<T, String> {
        Err(format!(
            "invalid value {raw:?} for {}; expected {}",
            self.name(),
            self.allowed_values()
        ))
    }

    /// Effective value using the same defaults/fail-closed behavior as the
    /// Session launch and MCP consumers, while leaving the stored document
    /// completely untyped.
    fn read(self, state: &Map<String, Value>) -> Value {
        match self {
            Self::SessionsMcp => Value::Bool(read_experiment(state, "sessions_mcp", true)),
            Self::BrowserMcp => Value::Bool(read_experiment(state, "browser_mcp", true)),
            // Saved values cannot re-enable the retired domain.
            Self::ComputerUse => Value::Bool(false),
            Self::BrowserDefaultAccess => {
                let access = match state.get("browser_default_access") {
                    None => BrowserAccess::default(),
                    Some(Value::String(raw)) => BrowserAccess::from_state_str(raw),
                    Some(_) => BrowserAccess::Off,
                };
                Value::String(access.as_state_str().into())
            }
            Self::McpNonchildWriteAccess => {
                let access = state
                    .get("mcp_nonchild_write_access")
                    .and_then(Value::as_str)
                    .map(McpNonChildWriteAccess::from_state_str)
                    .unwrap_or_default();
                Value::String(access.as_state_str().into())
            }
            Self::McpDefaultAccess => {
                // The Host's lenient reader: anything unknown is Read.
                let role = state
                    .get("mcp_default_access")
                    .and_then(|grant| grant.get("role"))
                    .and_then(Value::as_str)
                    .map(McpRole::from_state_str)
                    .unwrap_or_default();
                Value::String(role.as_state_str().into())
            }
            Self::AgentsFullPermissions => Value::Bool(
                unpeel_core::integrations::full_permissions::enabled_in_state(&Value::Object(
                    state.clone(),
                )),
            ),
            Self::ComputerAccess => {
                // The Host stores `computer_default_access`; the short-lived
                // minor-13 `computer_access` spelling is a read fallback only.
                let access = state
                    .get("computer_default_access")
                    .or_else(|| state.get("computer_access"))
                    .and_then(Value::as_str)
                    .map(ComputerAccess::from_state_str)
                    .unwrap_or_default();
                Value::String(access.as_state_str().into())
            }
            // On unless explicitly false (THEMES-5).
            Self::RestartAgentsOnThemeChange => Value::Bool(
                state
                    .get("restart_agents_on_theme_change")
                    .and_then(Value::as_bool)
                    .unwrap_or(true),
            ),
            Self::McpWorktreeAccess => Value::Bool(
                state
                    .get("mcp_worktree_access")
                    .and_then(Value::as_bool)
                    .unwrap_or(false),
            ),
            Self::McpAutoAddBrowserScreenshots => Value::Bool(
                state
                    .get("mcp_auto_add_browser_screenshots")
                    .and_then(Value::as_bool)
                    .unwrap_or(true),
            ),
            Self::AutoStopArchiveMinutes => Value::Number(
                state
                    .get("auto_stop_archive_minutes")
                    .and_then(Value::as_u64)
                    .filter(|minutes| AUTO_STOP_MINUTE_OPTIONS.contains(minutes))
                    .unwrap_or(unpeel_serve::auto_stop::DEFAULT_MINUTES)
                    .into(),
            ),
            Self::SidebarStoppedLimit => Value::Number(
                state
                    .get("sidebar_stopped_limit")
                    .and_then(Value::as_u64)
                    .filter(|limit| SIDEBAR_LIMIT_OPTIONS.contains(limit))
                    .unwrap_or(unpeel_serve::sessions::DEFAULT_SIDEBAR_STOPPED_LIMIT)
                    .into(),
            ),
            Self::Theme => {
                let theme = state
                    .get("theme")
                    .and_then(Value::as_str)
                    .filter(|value| matches!(*value, "system" | "light" | "dark"))
                    .unwrap_or("system");
                Value::String(theme.into())
            }
            // The app falls back to Unpeel's default palette for anything it
            // cannot resolve; report the same.
            Self::TerminalThemeDark | Self::TerminalThemeLight => {
                let stored = state.get(self.name()).and_then(Value::as_str).unwrap_or("");
                Value::String(
                    canonical_terminal_theme(stored, &custom_theme_names())
                        .unwrap_or_else(|| DEFAULT_TERMINAL_THEME.into()),
                )
            }
        }
    }

    fn write(self, state: &mut Map<String, Value>, value: Value) -> Result<(), String> {
        match self {
            Self::SessionsMcp | Self::BrowserMcp | Self::ComputerUse => {
                let features = state
                    .entry("experimental_features")
                    .or_insert_with(|| Value::Object(Map::new()));
                let Some(features) = features.as_object_mut() else {
                    return Err(
                        "experimental_features is not an object; refusing to replace it".into(),
                    );
                };
                let nested_key = match self {
                    Self::SessionsMcp => "sessions_mcp",
                    Self::BrowserMcp => "browser_mcp",
                    Self::ComputerUse => "computer_use",
                    _ => unreachable!(),
                };
                features.insert(nested_key.into(), value);
            }
            Self::BrowserDefaultAccess => {
                state.insert("browser_default_access".into(), value);
            }
            Self::McpNonchildWriteAccess => {
                state.insert("mcp_nonchild_write_access".into(), value);
            }
            Self::McpDefaultAccess => {
                // Keep any reach (and future fields) the grant already has.
                let mut grant = state
                    .get("mcp_default_access")
                    .and_then(Value::as_object)
                    .cloned()
                    .unwrap_or_default();
                grant.insert("role".into(), value);
                grant
                    .entry("reach")
                    .or_insert_with(|| Value::String("project".into()));
                state.insert("mcp_default_access".into(), Value::Object(grant));
            }
            Self::AgentsFullPermissions => {
                state.insert(
                    unpeel_core::integrations::full_permissions::SETTING_KEY.into(),
                    value,
                );
            }
            Self::ComputerAccess => {
                state.insert("computer_default_access".into(), value);
                // Never leave the legacy spelling able to shadow the Host's key.
                state.remove("computer_access");
            }
            Self::McpWorktreeAccess => {
                state.insert("mcp_worktree_access".into(), value);
            }
            Self::McpAutoAddBrowserScreenshots => {
                state.insert("mcp_auto_add_browser_screenshots".into(), value);
            }
            Self::AutoStopArchiveMinutes => {
                state.insert("auto_stop_archive_minutes".into(), value);
            }
            Self::SidebarStoppedLimit => {
                state.insert("sidebar_stopped_limit".into(), value);
            }
            Self::Theme => {
                state.insert("theme".into(), value);
            }
            Self::TerminalThemeDark
            | Self::TerminalThemeLight
            | Self::RestartAgentsOnThemeChange => {
                state.insert(self.name().into(), value);
            }
        }
        Ok(())
    }
}

/// Stored for "Unpeel's own palette".
const DEFAULT_TERMINAL_THEME: &str = "default";

/// The built-in catalog, one name per line: exactly the names of the
/// GhosttyTheme module the Mac app links (`clients/native/vendor/
/// libghostty-spm/Sources/GhosttyTheme`); a test keeps the two in step.
const TERMINAL_THEME_NAMES: &str = include_str!("terminal_theme_names.txt");

/// `default`, a catalog name, or a custom theme file name, matched without
/// regard to case and returned in its canonical spelling. Custom files win
/// over a catalog theme of the same name, as they do in the app.
fn canonical_terminal_theme(raw: &str, custom_themes: &[String]) -> Option<String> {
    let wanted = raw.trim();
    if wanted.is_empty() {
        return None;
    }
    if wanted.eq_ignore_ascii_case(DEFAULT_TERMINAL_THEME) {
        return Some(DEFAULT_TERMINAL_THEME.into());
    }
    custom_themes
        .iter()
        .map(String::as_str)
        .chain(TERMINAL_THEME_NAMES.lines())
        .find(|name| name.eq_ignore_ascii_case(wanted))
        .map(str::to_string)
}

/// Ghostty-format theme files in the machine home's `themes/` folder; the
/// file name is the theme name.
fn custom_theme_names() -> Vec<String> {
    custom_theme_names_in(&unpeel_core::app_paths::machine_home().join("themes"))
}

fn custom_theme_names_in(dir: &std::path::Path) -> Vec<String> {
    let Ok(entries) = std::fs::read_dir(dir) else {
        return Vec::new();
    };
    let mut names: Vec<String> = entries
        .filter_map(Result::ok)
        .filter(|entry| entry.file_type().map(|kind| kind.is_file()).unwrap_or(false))
        .filter_map(|entry| entry.file_name().to_str().map(str::to_string))
        .filter(|name| !name.starts_with('.'))
        .collect();
    names.sort();
    names
}

fn machine_state_path() -> std::path::PathBuf {
    unpeel_core::app_paths::machine_home().join("app-state.json")
}

fn read_experiment(state: &Map<String, Value>, key: &str, fallback: bool) -> bool {
    state
        .get("experimental_features")
        .and_then(Value::as_object)
        .and_then(|features| features.get(key))
        .and_then(Value::as_bool)
        .unwrap_or(fallback)
}

#[derive(Debug, Clone, PartialEq, Eq)]
enum SettingsCommand {
    List,
    Get(SettingKey),
    Set { key: SettingKey, value: Value },
}

fn parse_command(args: &[String]) -> Result<SettingsCommand, String> {
    match args.first().map(String::as_str) {
        None | Some("list") if args.len() <= 1 => Ok(SettingsCommand::List),
        Some("get") if args.len() == 2 => Ok(SettingsCommand::Get(SettingKey::parse(&args[1])?)),
        Some("set") if args.len() == 3 => {
            let key = SettingKey::parse(&args[1])?;
            let value = key.parse_value(&args[2])?;
            Ok(SettingsCommand::Set { key, value })
        }
        Some("list" | "get" | "set") | None => Err(SETTINGS_USAGE.into()),
        Some(other) => Err(format!(
            "unknown settings subcommand {other:?}; {SETTINGS_USAGE}"
        )),
    }
}

pub fn run(args: &[String], json: bool) -> Result<(), String> {
    if args.first().map(String::as_str) == Some("openers") {
        return set_opener(&args[1..], json);
    }
    match parse_command(args)? {
        SettingsCommand::List => {
            let state = unpeel_core::app_state::load()?;
            let state = state
                .as_object()
                .ok_or_else(|| "app-state.json is not an object".to_string())?;
            let machine = load_machine_state()?;
            let source = |key: SettingKey| if key.is_machine_wide() { &machine } else { state };
            if json {
                let values: Map<String, Value> = SettingKey::ALL
                    .iter()
                    .map(|key| (key.name().into(), key.read(source(*key))))
                    .collect();
                println!(
                    "{}",
                    serde_json::to_string(&values).map_err(|e| e.to_string())?
                );
            } else {
                for key in SettingKey::ALL {
                    println!(
                        "{:<42} {}",
                        key.name(),
                        display_value(&key.read(source(key)))
                    );
                }
            }
            Ok(())
        }
        SettingsCommand::Get(key) if key.is_machine_wide() => {
            print_value(key, key.read(&load_machine_state()?), json)
        }
        SettingsCommand::Get(key) => {
            let state = unpeel_core::app_state::load()?;
            let state = state
                .as_object()
                .ok_or_else(|| "app-state.json is not an object".to_string())?;
            print_value(key, key.read(state), json)
        }
        SettingsCommand::Set { key, value } if key.is_machine_wide() => {
            let effective = value.clone();
            // The machine home's file, locked like every app-state edit; a
            // running app watches it and applies the change live. `edit_at`
            // never announces (tests use it), so announce here.
            unpeel_core::app_state::edit_at(&machine_state_path(), |state| {
                key.write(state, value)
            })?;
            unpeel_core::state_bus::announce(unpeel_core::state_bus::Change::AppState, None);
            print_value(key, effective, json)
        }
        SettingsCommand::Set { key, value } => {
            let effective = value.clone();
            unpeel_core::app_state::edit(|state| key.write(state, value))?;
            print_value(key, effective, json)
        }
    }
}

fn load_machine_state() -> Result<Map<String, Value>, String> {
    let state = unpeel_core::app_state::load_for_edit_at(&machine_state_path())?;
    state
        .as_object()
        .cloned()
        .ok_or_else(|| "app-state.json is not an object".to_string())
}

fn set_opener(args: &[String], json_output: bool) -> Result<(), String> {
    if args.len() != 3 || args[0] != "set" {
        return Err(
            "usage: unpeel settings openers set <file:media-type|resource:kind> <editor|system|app:id>".into(),
        );
    }
    let (status, body) = unpeel_core::controller_host::opener_response(
        &serde_json::json!({ "selector": args[1], "opener": args[2] }),
    );
    if status != 200 {
        return Err(body
            .get("error")
            .and_then(Value::as_str)
            .unwrap_or("could not set resource opener")
            .into());
    }
    if json_output {
        println!(
            "{}",
            serde_json::json!({ "selector": args[1], "opener": args[2] })
        );
    } else {
        println!("{} -> {}", args[1], args[2]);
    }
    Ok(())
}

fn print_value(key: SettingKey, value: Value, json: bool) -> Result<(), String> {
    if json {
        println!(
            "{}",
            serde_json::to_string(&serde_json::json!({
                "key": key.name(),
                "value": value,
            }))
            .map_err(|e| e.to_string())?
        );
    } else {
        println!("{}", display_value(&value));
    }
    Ok(())
}

fn display_value(value: &Value) -> String {
    match value {
        Value::String(value) => value.clone(),
        other => other.to_string(),
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn browser_access_reads_fail_closed_and_missing_uses_shipped_default() {
        let missing = Map::new();
        assert_eq!(
            SettingKey::BrowserDefaultAccess.read(&missing),
            Value::String("on".into())
        );

        for malformed in [Value::String("surprise".into()), Value::Bool(true)] {
            let mut state = Map::new();
            state.insert("browser_default_access".into(), malformed);
            assert_eq!(
                SettingKey::BrowserDefaultAccess.read(&state),
                Value::String("off".into())
            );
        }
    }

    #[test]
    fn nested_experiment_edit_preserves_unknown_fields() {
        let mut state = serde_json::json!({
            "future_top_level": { "kept": true },
            "experimental_features": {
                "future_gate": "untouched",
                "browser_mcp": true,
            }
        })
        .as_object()
        .unwrap()
        .clone();

        SettingKey::SessionsMcp
            .write(&mut state, Value::Bool(false))
            .unwrap();
        assert_eq!(state["future_top_level"]["kept"], true);
        assert_eq!(state["experimental_features"]["future_gate"], "untouched");
        assert_eq!(state["experimental_features"]["browser_mcp"], true);
        assert_eq!(state["experimental_features"]["sessions_mcp"], false);
    }

    #[test]
    fn agent_access_defaults_round_trip_and_keep_the_grant_shape() {
        let mut state = serde_json::json!({
            "mcp_default_access": { "role": "read", "reach": "global", "future": 1 },
        })
        .as_object()
        .unwrap()
        .clone();
        assert_eq!(SettingKey::McpDefaultAccess.read(&state), "read");
        for role in ["send", "manage", "read"] {
            let SettingsCommand::Set { key, value } = parse_command(&[
                "set".into(),
                "mcp_default_access".into(),
                role.to_ascii_uppercase(),
            ])
            .unwrap() else {
                panic!("not a set")
            };
            key.write(&mut state, value).unwrap();
            assert_eq!(SettingKey::McpDefaultAccess.read(&state), role);
        }
        assert_eq!(state["mcp_default_access"]["reach"], "global");
        assert_eq!(state["mcp_default_access"]["future"], 1);

        // A fresh state reads Read and writes a full grant.
        let mut fresh = Map::new();
        assert_eq!(SettingKey::McpDefaultAccess.read(&fresh), "read");
        SettingKey::McpDefaultAccess
            .write(&mut fresh, Value::String("manage".into()))
            .unwrap();
        assert_eq!(
            Value::Object(fresh),
            serde_json::json!({ "mcp_default_access": { "role": "manage", "reach": "project" } })
        );
        assert!(parse_command(&["set".into(), "mcp_default_access".into(), "write".into()])
            .unwrap_err()
            .contains("expected read, send, or manage"));
    }

    #[test]
    fn full_permissions_is_off_until_set_true() {
        let mut state = Map::new();
        assert_eq!(SettingKey::AgentsFullPermissions.read(&state), false);
        let SettingsCommand::Set { key, value } =
            parse_command(&["set".into(), "agents_full_permissions".into(), "true".into()]).unwrap()
        else {
            panic!("not a set")
        };
        key.write(&mut state, value).unwrap();
        assert_eq!(state["agents_full_permissions"], true);
        assert_eq!(SettingKey::AgentsFullPermissions.read(&state), true);
        state.insert("agents_full_permissions".into(), Value::String("yes".into()));
        assert_eq!(SettingKey::AgentsFullPermissions.read(&state), false);
        assert!(parse_command(&["set".into(), "agents_full_permissions".into(), "on".into()])
            .is_err());
    }

    #[test]
    fn restart_agents_on_theme_change_defaults_on_and_round_trips() {
        let mut state = Map::new();
        let key = SettingKey::RestartAgentsOnThemeChange;
        assert_eq!(key.read(&state), true);
        assert!(key.is_machine_wide());
        let SettingsCommand::Set { key: parsed, value } = parse_command(&[
            "set".into(),
            "restart_agents_on_theme_change".into(),
            "false".into(),
        ])
        .unwrap() else {
            panic!("not a set")
        };
        assert_eq!(parsed, key);
        key.write(&mut state, value).unwrap();
        assert_eq!(state["restart_agents_on_theme_change"], false);
        assert_eq!(key.read(&state), false);
        key.write(&mut state, Value::Bool(true)).unwrap();
        assert_eq!(key.read(&state), true);
        assert!(parse_command(&[
            "set".into(),
            "restart_agents_on_theme_change".into(),
            "on".into()
        ])
        .is_err());
    }

    #[test]
    fn terminal_themes_canonicalize_round_trip_and_fall_back_to_default() {
        let custom = vec!["My Theme".to_string()];
        for (raw, expected) in [
            ("default", "default"),
            ("DEFAULT", "default"),
            ("catppuccin mocha", "Catppuccin Mocha"),
            ("  Rose Pine Dawn ", "Rose Pine Dawn"),
            ("my theme", "My Theme"),
        ] {
            assert_eq!(
                SettingKey::TerminalThemeDark
                    .parse_value_with_custom(raw, &custom)
                    .unwrap(),
                Value::String(expected.into()),
                "{raw}"
            );
        }
        assert!(SettingKey::TerminalThemeLight
            .parse_value_with_custom("Not A Theme", &custom)
            .unwrap_err()
            .contains("unknown terminal theme"));

        let mut state = Map::new();
        assert_eq!(SettingKey::TerminalThemeDark.read(&state), "default");
        SettingKey::TerminalThemeDark
            .write(&mut state, Value::String("Nord".into()))
            .unwrap();
        SettingKey::TerminalThemeLight
            .write(&mut state, Value::String("GitHub Light Default".into()))
            .unwrap();
        assert_eq!(SettingKey::TerminalThemeDark.read(&state), "Nord");
        assert_eq!(SettingKey::TerminalThemeLight.read(&state), "GitHub Light Default");
        // A name the catalog no longer has (or a hand edit) reads as default,
        // which is what the app renders.
        state.insert("terminal_theme_dark".into(), Value::String("Gone".into()));
        state.insert("terminal_theme_light".into(), Value::Bool(true));
        assert_eq!(SettingKey::TerminalThemeDark.read(&state), "default");
        assert_eq!(SettingKey::TerminalThemeLight.read(&state), "default");
        assert!(SettingKey::TerminalThemeDark.is_machine_wide());
        assert!(!SettingKey::Theme.is_machine_wide());
    }

    #[test]
    fn terminal_theme_machine_edit_writes_only_the_given_file() {
        let dir = std::env::temp_dir().join(format!("unpeel-themes-{}", std::process::id()));
        std::fs::create_dir_all(dir.join("themes")).unwrap();
        std::fs::write(dir.join("themes/Paper"), "background = #ffffff\n").unwrap();
        std::fs::write(dir.join("themes/.hidden"), "").unwrap();
        assert_eq!(custom_theme_names_in(&dir.join("themes")), vec!["Paper".to_string()]);
        let path = dir.join("app-state.json");
        std::fs::write(&path, r#"{"projects":[],"kept":1}"#).unwrap();
        let value = SettingKey::TerminalThemeLight
            .parse_value_with_custom("paper", &custom_theme_names_in(&dir.join("themes")))
            .unwrap();
        unpeel_core::app_state::edit_at(&path, |state| {
            SettingKey::TerminalThemeLight.write(state, value)
        })
        .unwrap();
        let saved: Value = serde_json::from_slice(&std::fs::read(&path).unwrap()).unwrap();
        assert_eq!(saved["terminal_theme_light"], "Paper");
        assert_eq!(saved["kept"], 1);
        let _ = std::fs::remove_dir_all(&dir);
    }

    /// The CLI's name list must be the catalog the Mac app links.
    #[test]
    fn terminal_theme_names_match_the_linked_catalog() {
        let dir = std::path::Path::new(env!("CARGO_MANIFEST_DIR"))
            .join("../../clients/native/vendor/libghostty-spm/Sources/GhosttyTheme/Themes");
        let mut files: Vec<_> = std::fs::read_dir(&dir)
            .unwrap()
            .filter_map(Result::ok)
            .map(|entry| entry.path())
            .filter(|path| {
                path.file_name()
                    .and_then(|name| name.to_str())
                    .is_some_and(|name| name.starts_with("Themes_"))
            })
            .collect();
        files.sort();
        let mut catalog = Vec::new();
        for file in files {
            for line in std::fs::read_to_string(file).unwrap().lines() {
                if let Some(rest) = line.strip_prefix("        name: \"") {
                    catalog.push(rest.trim_end_matches(',').trim_end_matches('"').to_string());
                }
            }
        }
        let mut listed: Vec<String> = TERMINAL_THEME_NAMES.lines().map(str::to_string).collect();
        assert_eq!(listed.len(), 485);
        listed.sort();
        catalog.sort();
        assert_eq!(listed, catalog);
    }

    #[test]
    fn command_parser_rejects_unknown_keys_and_values_before_writing() {
        let unknown_key = vec!["set".into(), "future.setting".into(), "true".into()];
        assert!(parse_command(&unknown_key)
            .unwrap_err()
            .contains("unknown setting"));

        let invalid_access = vec![
            "set".into(),
            "browser_default_access".into(),
            "allow".into(),
        ];
        assert!(parse_command(&invalid_access)
            .unwrap_err()
            .contains("expected on, ask, or off"));
    }
}
