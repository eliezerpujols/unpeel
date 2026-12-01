import Foundation

/// Session icons (SESSION-ICONS-2). A Session shows its agent's icon unless
/// the user picked one from this set. The Host publishes a pick as the
/// summary's `icon` with `iconSource: "user"`; anything else (no field, an
/// automatic SESSION-ICONS-1 name without a source, a name this build does
/// not know) means "draw the agent's icon".
extension UnpeelSessionIcon {
    /// Organization-verb value that resets a Session to its agent's icon.
    public static let agentResetValue = "agent"
    /// `iconSource` / `icon.json` `source` for a pick the user made.
    public static let userSource = "user"

    /// The user's pick, or nil for the agent's icon.
    public static func userPick(_ name: String?, source: String?) -> UnpeelSessionIcon? {
        guard source == userSource else { return nil }
        return name.flatMap(UnpeelSessionIcon.init(rawValue:))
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
