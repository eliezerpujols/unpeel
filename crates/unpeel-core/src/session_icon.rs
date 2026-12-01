//! Session icons: the icon a Session shows in the sidebar's status slot,
//! with the activity dot on top.
//!
//! By default a Session shows its **agent's** icon (Claude, Codex, a
//! terminal, an App), which Controllers derive from the live occupant exactly
//! like the row's right-side glyph; the Host stores nothing for that. Only a
//! user's pick is stored: the `icon.json` marker beside `title.json`,
//! `{"icon": "<name>", "source": "user", "updated_at": ms}`. A marker without
//! `"source": "user"` (SESSION-ICONS-1 wrote random ones at create) is
//! automatic and reads as the agent icon; scans never rewrite it.
//!
//! Wire: summaries carry `icon` + `iconSource: "user"` only for a user pick.
//! Choosing [`AGENT_ICON`] through the organization verb clears the pick.

/// The curated set, in picker order. Wire names are stable: renaming or
/// removing one would change existing Sessions' icons, so only append.
pub const SESSION_ICONS: &[&str] = &[
    "rocket",
    "leaf",
    "telescope",
    "atom",
    "music",
    "coffee",
    "puzzle",
    "moon",
    "sun",
    "flower",
    "tree",
    "diamond",
    "crown",
    "anchor",
    "compass",
    "heart",
    "umbrella",
    "gift",
    "palette",
    "pizza",
    "cat",
    "fish",
    "bird",
    "mountain",
    "sailboat",
    "bicycle",
    "trophy",
    "lightbulb",
    "ghost",
    "cherry",
    "feather",
    "cactus",
    "lighthouse",
    "rainbow",
    "mushroom",
    "balloon",
    "dialog",
];

/// Organization-verb value that resets a Session to its agent's icon.
pub const AGENT_ICON: &str = "agent";

/// `icon.json` `source` for a pick the user made.
pub const USER_SOURCE: &str = "user";

/// Whether `name` is a member of the curated set.
pub fn is_session_icon(name: &str) -> bool {
    SESSION_ICONS.contains(&name)
}

/// Whether the organization verb accepts `name`: a set member or the reset.
pub fn is_icon_choice(name: &str) -> bool {
    name == AGENT_ICON || is_session_icon(name)
}

/// The user's pick from a decoded `icon.json`, if it is one: the marker must
/// say `"source": "user"` and name a member of this build's set. Anything
/// else (an automatic SESSION-ICONS-1 marker, a future name) is the agent.
pub fn user_icon(marker: &serde_json::Value) -> Option<&'static str> {
    if marker.get("source").and_then(serde_json::Value::as_str) != Some(USER_SOURCE) {
        return None;
    }
    let name = marker.get("icon").and_then(serde_json::Value::as_str)?;
    SESSION_ICONS.iter().copied().find(|icon| *icon == name)
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    #[test]
    fn the_set_is_curated_unique_and_sized_for_the_picker() {
        let mut seen = std::collections::HashSet::new();
        assert!((24..=40).contains(&SESSION_ICONS.len()));
        for name in SESSION_ICONS {
            assert!(seen.insert(*name), "duplicate {name}");
            assert!(name.chars().all(|c| c.is_ascii_lowercase()), "{name}");
            assert_ne!(*name, AGENT_ICON, "the reset value is not an icon");
        }
    }

    /// The mapping doc is the generator's input for the client artwork;
    /// its `SessionIcon.*` rows must be exactly this set, in this order.
    #[test]
    fn the_set_matches_the_client_icon_mapping() {
        let doc = include_str!("../../../docs/agents/clients/hugeicons-mapping.md");
        let documented: Vec<&str> = doc
            .lines()
            .filter_map(|line| line.strip_prefix("| `SessionIcon."))
            .filter_map(|rest| rest.split('`').next())
            .collect();
        assert_eq!(documented, SESSION_ICONS);
    }

    #[test]
    fn only_a_user_marker_with_a_known_name_is_a_pick() {
        assert_eq!(user_icon(&json!({"icon": "rocket", "source": "user"})), Some("rocket"));
        // SESSION-ICONS-1's automatic create-time markers carry no source.
        assert_eq!(user_icon(&json!({"icon": "rocket", "updated_at": 1})), None);
        assert_eq!(user_icon(&json!({"icon": "rocket", "source": "host"})), None);
        assert_eq!(user_icon(&json!({"icon": "spaceship", "source": "user"})), None);
        assert_eq!(user_icon(&json!({"source": "user"})), None);
        assert!(is_icon_choice("agent") && is_icon_choice("leaf") && !is_icon_choice("x"));
    }
}
