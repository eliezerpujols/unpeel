//! The Mac app's active terminal colors, as the Host answers them.
//!
//! The Mac app resolves the user's terminal themes (Settings ▸ Appearance ▸
//! Themes) and publishes the colors its panes really use, with its current
//! light/dark appearance, as the `terminal_colors` record in its workspace
//! home's `app-state.json` (the default workspace's home is the machine
//! home). Appearance is per workspace instance, so each instance writes its
//! own home; the Host reads the Session's home first, then the machine
//! home:
//!
//! ```json
//! "terminal_colors": {
//!   "appearance": "light",
//!   "light": { "background": "#ffffff", "foreground": "#111217", "palette": ["#…", …16] },
//!   "dark":  { "background": "#1a1a1f", "foreground": "#f3f5fb", "palette": [ … ] }
//! }
//! ```
//!
//! While this record exists, the Host answers a program's `OSC 10/11/4`
//! color queries itself (`session_io`), even with a Ghostty surface
//! attached, whose core can answer from the wrong light/dark variant
//! (THEMES-4). It reads the record at query time, so any Session, including
//! a headless one created by an agent, the CLI or the phone, gets the
//! colors the user actually sees, in the current appearance. With no record
//! (a Linux Host, an older app) an attached surface answers, and while none
//! is attached the replies keep the launch's `dark_mode` and Unpeel's fixed
//! hexes.

use serde::{Deserialize, Serialize};
use std::path::Path;

/// `app-state.json` key of the record.
pub const STATE_KEY: &str = "terminal_colors";

/// Unpeel's fixed fallback colors (the pre-theme replies).
pub const FALLBACK_DARK_BACKGROUND: &str = "#1a1a1f";
pub const FALLBACK_DARK_FOREGROUND: &str = "#f3f5fb";
pub const FALLBACK_LIGHT_BACKGROUND: &str = "#ffffff";
pub const FALLBACK_LIGHT_FOREGROUND: &str = "#111217";

#[derive(Debug, Clone, Copy, PartialEq, Eq, Serialize, Deserialize)]
#[serde(rename_all = "snake_case")]
pub enum Appearance {
    Light,
    Dark,
}

impl Appearance {
    pub fn from_dark(dark: bool) -> Self {
        if dark {
            Self::Dark
        } else {
            Self::Light
        }
    }

    pub fn is_dark(self) -> bool {
        self == Self::Dark
    }
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct TerminalColorVariant {
    pub background: String,
    pub foreground: String,
    /// ANSI 0–15, `#rrggbb`. Shorter or malformed entries fall back to the
    /// xterm palette per index.
    #[serde(default)]
    pub palette: Vec<String>,
}

#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct TerminalColorsRecord {
    pub appearance: Appearance,
    pub light: TerminalColorVariant,
    pub dark: TerminalColorVariant,
}

impl TerminalColorsRecord {
    pub fn variant(&self, appearance: Appearance) -> &TerminalColorVariant {
        match appearance {
            Appearance::Light => &self.light,
            Appearance::Dark => &self.dark,
        }
    }

    pub fn active(&self) -> &TerminalColorVariant {
        self.variant(self.appearance)
    }

    /// A record is usable only when both variants carry parseable
    /// background and foreground colors.
    fn is_valid(&self) -> bool {
        [&self.light, &self.dark].iter().all(|variant| {
            parse_hex(&variant.background).is_some() && parse_hex(&variant.foreground).is_some()
        })
    }
}

/// The record in an `app-state.json`, if present and well-formed.
pub fn read_from(state_path: &Path) -> Option<TerminalColorsRecord> {
    let text = std::fs::read_to_string(state_path).ok()?;
    let value: serde_json::Value = serde_json::from_str(&text).ok()?;
    let record: TerminalColorsRecord =
        serde_json::from_value(value.get(STATE_KEY)?.clone()).ok()?;
    record.is_valid().then_some(record)
}

/// The record for this Host's Sessions: the workspace home's, else the
/// machine home's. Re-read whenever the file's identity (mtime, size,
/// inode) changes, so the answer is always the current one while a PTY
/// chunk costs at most a `stat`.
pub fn current() -> Option<TerminalColorsRecord> {
    let own = crate::app_paths::unpeel_home().join("app-state.json");
    cached_read(&own).or_else(|| {
        // Resolved once per process: it reads the workspace registry, and
        // this runs on every PTY chunk.
        static MACHINE: std::sync::OnceLock<std::path::PathBuf> = std::sync::OnceLock::new();
        let machine =
            MACHINE.get_or_init(|| crate::app_paths::machine_home().join("app-state.json"));
        (*machine != own).then(|| cached_read(machine)).flatten()
    })
}

type FileKey = (std::time::SystemTime, u64, u64);

fn cached_read(path: &Path) -> Option<TerminalColorsRecord> {
    use std::os::unix::fs::MetadataExt;
    static CACHE: std::sync::Mutex<Vec<(std::path::PathBuf, FileKey, Option<TerminalColorsRecord>)>> =
        std::sync::Mutex::new(Vec::new());
    let metadata = std::fs::metadata(path).ok()?;
    let key = (metadata.modified().ok()?, metadata.len(), metadata.ino());
    let mut cache = CACHE.lock().unwrap_or_else(|poison| poison.into_inner());
    if let Some((_, cached_key, record)) = cache.iter().find(|(p, _, _)| p == path) {
        if *cached_key == key {
            return record.clone();
        }
    }
    let record = read_from(path);
    cache.retain(|(p, _, _)| p != path);
    cache.push((path.to_path_buf(), key, record.clone()));
    record
}

/// The colors the Host answers with: the record's active variant, else the
/// launch's appearance and Unpeel's fixed hexes.
#[derive(Debug, Clone, PartialEq, Eq)]
pub struct AnsweredColors {
    pub appearance: Appearance,
    pub background: (u8, u8, u8),
    pub foreground: (u8, u8, u8),
    palette: Vec<Option<(u8, u8, u8)>>,
}

impl AnsweredColors {
    pub fn resolve(record: Option<&TerminalColorsRecord>, fallback_dark: bool) -> Self {
        if let Some(record) = record {
            let variant = record.active();
            if let (Some(background), Some(foreground)) =
                (parse_hex(&variant.background), parse_hex(&variant.foreground))
            {
                return Self {
                    appearance: record.appearance,
                    background,
                    foreground,
                    palette: variant.palette.iter().take(16).map(|hex| parse_hex(hex)).collect(),
                };
            }
        }
        let (background, foreground) = if fallback_dark {
            (FALLBACK_DARK_BACKGROUND, FALLBACK_DARK_FOREGROUND)
        } else {
            (FALLBACK_LIGHT_BACKGROUND, FALLBACK_LIGHT_FOREGROUND)
        };
        Self {
            appearance: Appearance::from_dark(fallback_dark),
            background: parse_hex(background).expect("fallback hex"),
            foreground: parse_hex(foreground).expect("fallback hex"),
            palette: Vec::new(),
        }
    }

    /// The `OSC 10/11` reply body color for `code` (10 = foreground).
    pub fn osc_color(&self, code: u8) -> (u8, u8, u8) {
        if code == 10 {
            self.foreground
        } else {
            self.background
        }
    }

    /// Palette entry `index` from the record, if it carries one.
    pub fn palette(&self, index: u16) -> Option<(u8, u8, u8)> {
        self.palette.get(usize::from(index)).copied().flatten()
    }

    pub fn background_hex(&self) -> String {
        to_hex(self.background)
    }
}

/// The xterm `rgb:rrrr/gggg/bbbb` form terminals answer color queries with.
pub fn xterm_rgb((r, g, b): (u8, u8, u8)) -> String {
    format!("rgb:{r:02x}{r:02x}/{g:02x}{g:02x}/{b:02x}{b:02x}")
}

pub fn to_hex((r, g, b): (u8, u8, u8)) -> String {
    format!("#{r:02x}{g:02x}{b:02x}")
}

pub fn parse_hex(value: &str) -> Option<(u8, u8, u8)> {
    let hex = value.trim().strip_prefix('#').unwrap_or(value.trim());
    if hex.len() != 6 || !hex.bytes().all(|byte| byte.is_ascii_hexdigit()) {
        return None;
    }
    let channel = |at: usize| u8::from_str_radix(&hex[at..at + 2], 16).ok();
    Some((channel(0)?, channel(2)?, channel(4)?))
}

/// What a program in this Session was told its colors were the last time
/// it asked for the background (`OSC 11`), by the Host or an attached
/// surface. Runtimes that read colors once at startup (Codex) keep these
/// until restarted, so the Mac app compares them with the current record to
/// offer a restart. Recorded on the manifest, additively.
#[derive(Debug, Clone, PartialEq, Eq, Serialize, Deserialize)]
pub struct SeenTerminalColors {
    pub appearance: Appearance,
    /// `#rrggbb`. Absent when an attached surface answered and no record
    /// says what it showed.
    #[serde(default, skip_serializing_if = "Option::is_none")]
    pub background: Option<String>,
}

#[cfg(test)]
mod tests {
    use super::*;

    fn record(appearance: Appearance) -> TerminalColorsRecord {
        let variant = |bg: &str, fg: &str| TerminalColorVariant {
            background: bg.into(),
            foreground: fg.into(),
            palette: (0..16).map(|i| format!("#{i:02x}{i:02x}{i:02x}")).collect(),
        };
        TerminalColorsRecord {
            appearance,
            light: variant("#eff1f5", "#4c4f69"),
            dark: variant("#1a1b26", "#c0caf5"),
        }
    }

    #[test]
    fn answers_follow_the_record_and_fall_back_without_one() {
        let light = AnsweredColors::resolve(Some(&record(Appearance::Light)), true);
        assert_eq!(light.appearance, Appearance::Light);
        assert_eq!(xterm_rgb(light.osc_color(11)), "rgb:efef/f1f1/f5f5");
        assert_eq!(xterm_rgb(light.osc_color(10)), "rgb:4c4c/4f4f/6969");
        assert_eq!(light.palette(3), Some((3, 3, 3)));
        assert_eq!(light.palette(16), None);

        let dark = AnsweredColors::resolve(Some(&record(Appearance::Dark)), false);
        assert_eq!(dark.background_hex(), "#1a1b26");

        // No record: the launch's appearance and the fixed hexes.
        let none_dark = AnsweredColors::resolve(None, true);
        assert_eq!(xterm_rgb(none_dark.osc_color(11)), "rgb:1a1a/1a1a/1f1f");
        assert_eq!(xterm_rgb(none_dark.osc_color(10)), "rgb:f3f3/f5f5/fbfb");
        assert_eq!(none_dark.palette(1), None);
        let none_light = AnsweredColors::resolve(None, false);
        assert_eq!(xterm_rgb(none_light.osc_color(11)), "rgb:ffff/ffff/ffff");
        assert_eq!(xterm_rgb(none_light.osc_color(10)), "rgb:1111/1212/1717");
    }

    #[test]
    fn reads_the_record_from_app_state_and_rejects_malformed_ones() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("app-state.json");
        assert_eq!(read_from(&path), None);
        std::fs::write(&path, r#"{"terminal_theme_dark":"Nord"}"#).unwrap();
        assert_eq!(read_from(&path), None);
        let mut state = serde_json::json!({ "other": 1 });
        state[STATE_KEY] = serde_json::to_value(record(Appearance::Light)).unwrap();
        std::fs::write(&path, state.to_string()).unwrap();
        assert_eq!(read_from(&path), Some(record(Appearance::Light)));
        state[STATE_KEY]["dark"]["background"] = "not a color".into();
        std::fs::write(&path, state.to_string()).unwrap();
        assert_eq!(read_from(&path), None);
    }

    #[test]
    fn parses_hex_forms() {
        assert_eq!(parse_hex("#A0b1C2"), Some((0xa0, 0xb1, 0xc2)));
        assert_eq!(parse_hex("a0b1c2"), Some((0xa0, 0xb1, 0xc2)));
        assert_eq!(parse_hex("#abc"), None);
        assert_eq!(parse_hex("#gggggg"), None);
    }
}
