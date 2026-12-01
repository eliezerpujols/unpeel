//! Session icons: every Session carries one friendly icon, drawn in the
//! sidebar's status slot with the activity dot on top.
//!
//! The Host picks one at random when a Session is created and stores it in
//! the `icon.json` marker beside the manifest (the same shared-contract shape
//! as `title.json`); a user's choice overwrites that marker. Sessions created
//! before icons existed have no marker and resolve to a stable icon derived
//! from their id, so they never change between launches and their manifests
//! are never rewritten. Controllers receive the resolved name as the additive
//! `icon` summary field and apply the same id fallback against older Hosts
//! (`SessionIcon.swift` mirrors [`fallback_icon`] byte for byte).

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
];

/// Whether `name` is a member of the curated set.
pub fn is_session_icon(name: &str) -> bool {
    SESSION_ICONS.contains(&name)
}

/// Stable icon for a Session without a stored one: FNV-1a (32-bit) over the
/// id's UTF-8 bytes, modulo the set size.
pub fn fallback_icon(session_id: &str) -> &'static str {
    let mut hash: u32 = 0x811c_9dc5;
    for byte in session_id.as_bytes() {
        hash ^= u32::from(*byte);
        hash = hash.wrapping_mul(0x0100_0193);
    }
    SESSION_ICONS[(hash as usize) % SESSION_ICONS.len()]
}

/// The icon to show: a stored name when it is in the set, otherwise the id
/// fallback (an unknown or future name never leaves a row without an icon).
pub fn resolve_icon(session_id: &str, stored: Option<&str>) -> &'static str {
    stored
        .and_then(|name| SESSION_ICONS.iter().copied().find(|icon| *icon == name))
        .unwrap_or_else(|| fallback_icon(session_id))
}

/// A random icon for a new Session. `RandomState` is seeded from the OS per
/// process; mixing in the id and the clock keeps successive picks
/// independent without a new dependency. Host-only: the portable core's
/// wasm target has no clock, and only a Host creates Sessions.
#[cfg(feature = "native-host")]
pub fn random_icon(session_id: &str) -> &'static str {
    use std::hash::{BuildHasher, Hash, Hasher};
    let mut hasher = std::collections::hash_map::RandomState::new().build_hasher();
    session_id.hash(&mut hasher);
    std::time::SystemTime::now()
        .duration_since(std::time::UNIX_EPOCH)
        .map(|elapsed| elapsed.as_nanos())
        .unwrap_or_default()
        .hash(&mut hasher);
    SESSION_ICONS[(hasher.finish() as usize) % SESSION_ICONS.len()]
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn the_set_is_curated_unique_and_sized_for_the_picker() {
        let mut seen = std::collections::HashSet::new();
        assert!((24..=40).contains(&SESSION_ICONS.len()));
        for name in SESSION_ICONS {
            assert!(seen.insert(*name), "duplicate {name}");
            assert!(name.chars().all(|c| c.is_ascii_lowercase()), "{name}");
        }
    }

    /// Known-answer vectors shared with Swift
    /// (`SessionIconCatalogTests.testFallbackMatchesTheHost`): both sides
    /// must derive the same icon for the same id.
    #[test]
    fn the_id_fallback_is_stable_and_pinned_for_swift() {
        assert_eq!(fallback_icon(""), "bicycle");
        assert_eq!(fallback_icon("s-1"), "crown");
        assert_eq!(fallback_icon("7f3c2a90-1d2e-4b5f-9a61-0c8e2f4d6b13"), "umbrella");
        assert_eq!(fallback_icon("ünïcode"), "pizza");
        assert_eq!(fallback_icon("s-1"), fallback_icon("s-1"));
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
    fn unknown_names_fall_back_to_the_id_icon() {
        assert_eq!(resolve_icon("abc", Some("rocket")), "rocket");
        assert_eq!(resolve_icon("abc", Some("not-an-icon")), fallback_icon("abc"));
        assert_eq!(resolve_icon("abc", Some("")), fallback_icon("abc"));
        assert_eq!(resolve_icon("abc", None), fallback_icon("abc"));
    }

    #[cfg(feature = "native-host")]
    #[test]
    fn random_picks_come_from_the_set_and_vary() {
        let picks: std::collections::HashSet<_> =
            (0..200).map(|n| random_icon(&format!("s-{n}"))).collect();
        assert!(picks.iter().all(|name| is_session_icon(name)));
        assert!(picks.len() > 10, "random picks should spread: {picks:?}");
    }
}
