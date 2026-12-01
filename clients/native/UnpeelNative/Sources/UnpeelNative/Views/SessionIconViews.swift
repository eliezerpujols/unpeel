import SwiftUI
import UnpeelShared

// MARK: - Session icons (SESSION-ICONS-1)
//
// Every session row shows its icon in the fixed 16×16 status slot; the
// activity signal (spinner, attention, unread) rides on top as a small badge
// at the bottom-right corner. The badge punches a round hole out of the icon
// instead of drawing a colored ring, so it reads the same on the plain
// sidebar, a hover wash and the selection chip. Docs:
// docs/agents/clients/session-icons.md.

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
    let icon: UnpeelSessionIcon
    let badge: SessionIconBadge?
    var isSelected = false

    /// Badge geometry inside the 16-point slot.
    static let badgeDiameter: CGFloat = 8
    static let cutoutDiameter: CGFloat = 11
    static let badgeCenter = CGPoint(x: 12.5, y: 12.5)

    var body: some View {
        ZStack(alignment: .topLeading) {
            AppIconView(icon: icon.appIcon, size: 14)
                .foregroundStyle(Theme.foreground.opacity(isSelected ? 0.92 : 0.66))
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
        switch badge {
        case .spinner: return "\(icon.displayName), working"
        case .attention: return "\(icon.displayName), needs attention"
        case .unread: return "\(icon.displayName), unread"
        case nil: return icon.displayName
        }
    }
}

/// "Change Icon…" picker: the curated set as a grid, the current one
/// selected. Choosing saves through the Host for every Controller.
struct SessionIconPicker: View {
    let current: UnpeelSessionIcon
    let onPick: (UnpeelSessionIcon) -> Void

    static let columns = 6
    private let grid = Array(
        repeating: GridItem(.fixed(30), spacing: 4),
        count: SessionIconPicker.columns
    )

    var body: some View {
        VStack(alignment: .leading, spacing: 8) {
            Text("Session Icon")
                .font(.system(size: 11, weight: .semibold))
                .foregroundStyle(Theme.mutedForeground)
            LazyVGrid(columns: grid, spacing: 4) {
                ForEach(UnpeelSessionIcon.allCases, id: \.self) { icon in
                    SessionIconPickerCell(
                        icon: icon,
                        isCurrent: icon == current,
                        action: { onPick(icon) }
                    )
                }
            }
        }
        .padding(12)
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
