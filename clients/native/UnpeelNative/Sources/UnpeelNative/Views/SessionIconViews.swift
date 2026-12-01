import SwiftUI
import UnpeelShared

// MARK: - Session icons (SESSION-ICONS-1, -2)
//
// Every session row shows an icon in the fixed 16×16 status slot: by default
// the agent's own mark (Claude, Codex, a shell, an App), or one the user
// picked from the curated set. The activity signal (spinner, attention,
// unread) rides on top as a small badge at the bottom-right corner. The badge
// punches a round hole out of the icon instead of drawing a colored ring, so
// it reads the same on the plain sidebar, a hover wash and the selection
// chip. Docs: docs/agents/clients/session-icons.md.

/// What a Session's status slot shows.
enum SessionIconChoice: Hashable {
    /// The live occupant's mark, like the row's right-side glyph.
    case agent
    /// The user's pick from the curated set.
    case custom(UnpeelSessionIcon)

    /// The organization verb's `icon` value.
    var wireValue: String {
        switch self {
        case .agent: return UnpeelSessionIcon.agentResetValue
        case .custom(let icon): return icon.rawValue
        }
    }
}

/// The resolved artwork for a status slot.
enum SessionIconArtwork: Equatable {
    case custom(UnpeelSessionIcon)
    case agent(appID: String?, command: String)
}

extension UnpeelSessionIcon {
    /// The Hugeicons artwork for this session icon (`SessionIcon.*` rows in
    /// docs/agents/clients/hugeicons-mapping.md → `AppIcon.session*`).
    var appIcon: AppIcon {
        AppIcon(rawValue: "session" + rawValue.prefix(1).uppercased() + rawValue.dropFirst())
            ?? .sessionRocket
    }
}

/// What sits on top of a session icon.
enum SessionIconBadge: Equatable {
    /// Working: the row's existing braille spinner, in the tool's color.
    case spinner(command: String)
    /// Needs the user (also a collapsed sub-agent that needs attention).
    case attention
    /// Done and not looked at yet.
    case unread
}

struct SessionIconStatusSlot: View {
    let artwork: SessionIconArtwork
    let badge: SessionIconBadge?
    var isSelected = false

    /// Badge geometry inside the 16-point slot.
    static let badgeDiameter: CGFloat = 8
    static let cutoutDiameter: CGFloat = 11
    static let badgeCenter = CGPoint(x: 12.5, y: 12.5)

    var body: some View {
        ZStack(alignment: .topLeading) {
            artworkView
                .frame(width: 16, height: 16)
                .mask { cutoutMask }
            badgeView
                .frame(width: Self.cutoutDiameter, height: Self.cutoutDiameter)
                .position(Self.badgeCenter)
                .allowsHitTesting(false)
        }
        .frame(width: 16, height: 16)
        .animation(.easeInOut(duration: 0.12), value: badge)
        .accessibilityElement(children: .ignore)
        .accessibilityLabel(accessibilityLabel)
    }

    @ViewBuilder
    private var artworkView: some View {
        switch artwork {
        case .custom(let icon):
            AppIconView(icon: icon.appIcon, size: 14)
                .foregroundStyle(Theme.foreground.opacity(isSelected ? 0.92 : 0.66))
        case .agent(let appID, let command):
            // Same mark and weight as the right-side glyph it replaces.
            ToolIconView(appID: appID, command: command, size: 13)
                .opacity(isSelected ? 0.92 : 0.82)
        }
    }

    /// Full icon without a badge; with one, a round hole where it sits.
    private var cutoutMask: some View {
        ZStack(alignment: .topLeading) {
            Rectangle().frame(width: 16, height: 16)
            if badge != nil {
                Circle()
                    .frame(width: Self.cutoutDiameter, height: Self.cutoutDiameter)
                    .position(Self.badgeCenter)
                    .blendMode(.destinationOut)
            }
        }
        .frame(width: 16, height: 16)
        .compositingGroup()
    }

    @ViewBuilder
    private var badgeView: some View {
        switch badge {
        case .spinner(let command):
            // The braille glyph fills only the middle of its 16-point
            // frame; drawn at 15 points it reads at badge size while its
            // dots still sit inside the cutout.
            BrailleSpinner(color: Theme.toolSpinnerColor(forCommand: command), size: 15)
        case .attention:
            Circle()
                .fill(Theme.attention)
                .frame(width: Self.badgeDiameter, height: Self.badgeDiameter)
        case .unread:
            Circle()
                .fill(Theme.unread)
                .frame(width: Self.badgeDiameter, height: Self.badgeDiameter)
        case nil:
            Color.clear
        }
    }

    private var accessibilityLabel: String {
        let name: String
        switch artwork {
        case .custom(let icon): name = icon.displayName
        case .agent(_, let command): name = SessionIconPicker.agentName(command: command)
        }
        switch badge {
        case .spinner: return "\(name), working"
        case .attention: return "\(name), needs attention"
        case .unread: return "\(name), unread"
        case nil: return name
        }
    }
}

/// "Change Icon…" picker: "Use agent icon" first, then the curated set as
/// a grid, the current choice selected. Choosing saves through the Host for
/// every Controller.
struct SessionIconPicker: View {
    let current: SessionIconChoice
    var agentAppID: String? = nil
    var agentCommand: String = ""
    let onPick: (SessionIconChoice) -> Void

    static let columns = 6
    private let grid = Array(
        repeating: GridItem(.fixed(30), spacing: 4),
        count: SessionIconPicker.columns
    )

    static func agentName(command: String) -> String {
        UnpeelRuntimeCatalog.runtime(command: command)?.label
            ?? (command.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty ? "Terminal" : "Agent")
    }

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Session Icon")
                .font(.system(size: 11, weight: .semibold))
                .foregroundStyle(Theme.mutedForeground)
            SessionIconAgentChoice(
                appID: agentAppID,
                command: agentCommand,
                isCurrent: current == .agent,
                action: { onPick(.agent) }
            )
            LazyVGrid(columns: grid, spacing: 4) {
                ForEach(UnpeelSessionIcon.allCases, id: \.self) { icon in
                    SessionIconPickerCell(
                        icon: icon,
                        isCurrent: current == .custom(icon),
                        action: { onPick(.custom(icon)) }
                    )
                }
            }
        }
        .padding(12)
    }
}

/// The picker's reset entry, a full-width row above the grid: the agent's
/// own mark and "Use agent icon".
private struct SessionIconAgentChoice: View {
    let appID: String?
    let command: String
    let isCurrent: Bool
    let action: () -> Void

    @State private var hovering = false

    var body: some View {
        Button(action: action) {
            HStack(spacing: 8) {
                ToolIconView(appID: appID, command: command, size: 14)
                    .frame(width: 16, height: 16)
                Text("Use agent icon")
                    .font(.system(size: 12))
                    .foregroundStyle(isCurrent ? Theme.foreground : Theme.foreground.opacity(0.82))
                Spacer(minLength: 0)
            }
            .padding(.horizontal, 7)
            .frame(height: 30)
            .background(
                RoundedRectangle(cornerRadius: 7, style: .continuous)
                    .fill(isCurrent ? Theme.foreground.opacity(0.14)
                          : hovering ? Theme.hoverRow : .clear)
            )
            .overlay(
                RoundedRectangle(cornerRadius: 7, style: .continuous)
                    .strokeBorder(Theme.foreground.opacity(isCurrent ? 0.32 : 0), lineWidth: 1)
            )
            .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .onHover { hovering = $0 }
        .help("Show \(SessionIconPicker.agentName(command: command))'s icon")
        .accessibilityLabel("Use agent icon")
        .accessibilityAddTraits(isCurrent ? .isSelected : [])
    }
}

private struct SessionIconPickerCell: View {
    let icon: UnpeelSessionIcon
    let isCurrent: Bool
    let action: () -> Void

    @State private var hovering = false

    var body: some View {
        Button(action: action) {
            AppIconView(icon: icon.appIcon, size: 16)
                .foregroundStyle(isCurrent ? Theme.foreground : Theme.foreground.opacity(0.72))
                .frame(width: 30, height: 30)
                .background(
                    RoundedRectangle(cornerRadius: 7, style: .continuous)
                        .fill(isCurrent ? Theme.foreground.opacity(0.14)
                              : hovering ? Theme.hoverRow : .clear)
                )
                .overlay(
                    RoundedRectangle(cornerRadius: 7, style: .continuous)
                        .strokeBorder(Theme.foreground.opacity(isCurrent ? 0.32 : 0), lineWidth: 1)
                )
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .onHover { hovering = $0 }
        .help(icon.displayName)
        .accessibilityLabel(icon.displayName)
        .accessibilityAddTraits(isCurrent ? .isSelected : [])
    }
}
