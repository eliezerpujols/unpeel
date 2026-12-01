import Foundation

/// Session icons (SESSION-ICONS-1). The Host picks one per Session and
/// publishes it as the summary's `icon`; this mirrors the Host's rules so a
/// Controller always has an icon to draw — against an older Host that omits
/// the field, or for a name this build does not know.
extension UnpeelSessionIcon {
    /// Stable icon for a Session without a (known) stored one. Byte-for-byte
    /// the Host's `session_icon::fallback_icon`: FNV-1a (32-bit) over the id's
    /// UTF-8, modulo the set size.
    public static func fallback(for sessionID: String) -> UnpeelSessionIcon {
        var hash: UInt32 = 0x811c_9dc5
        for byte in sessionID.utf8 {
            hash ^= UInt32(byte)
            hash = hash &* 0x0100_0193
        }
        let all = allCases
        return all[Int(hash % UInt32(all.count))]
    }

    /// The icon to draw: the published name when known, else the fallback.
    public static func resolve(_ name: String?, sessionID: String) -> UnpeelSessionIcon {
        name.flatMap(UnpeelSessionIcon.init(rawValue:)) ?? fallback(for: sessionID)
    }

    /// Human name for menus and accessibility ("Light bulb").
    public var displayName: String {
        switch self {
        case .lightbulb: return "Light bulb"
        case .music: return "Music note"
        default: return rawValue.prefix(1).uppercased() + rawValue.dropFirst()
        }
    }
}
