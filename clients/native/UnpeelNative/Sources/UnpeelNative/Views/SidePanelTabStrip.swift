//
//  SidePanelTabStrip.swift
//  UnpeelNative
//
//  The side panel's header: one chip per tab (runtime or Files mark +
//  title), the selected chip on the sidebar's selection paint with its
//  close ×, a + for a new tab, and the active tab's trailing controls.
//  Pure presentation: TerminalPaneContainer feeds it the group's tabs and
//  owns every verb.
//

import AppKit
import SwiftUI

struct SidePanelTab: Identifiable, Equatable {
    enum Mark: Equatable {
        /// Runtime / App art for a Session (same resolution as the sidebar).
        case session(appID: String?, command: String)
        case files
        case newTab
    }

    let id: String
    let title: String
    let mark: Mark
    var isWorking = false
    var spinnerColor: Color = Theme.mutedForeground
    /// False for the main session's tab in the expanded view: it is the
    /// session the group belongs to, so it has no close ×.
    var isClosable = true

    /// The expanded view's first tab: the group's main session, with its own
    /// runtime mark and title and no close ×.
    static func mainTab(
        paneID: String,
        entry: SessionEntry?,
        isWorking: Bool = false,
        spinnerColor: Color = Theme.mutedForeground
    ) -> SidePanelTab {
        SidePanelTab(
            id: paneID,
            title: entry?.label ?? "Session",
            mark: .session(
                appID: entry?.activeApp?.id,
                command: entry?.presentationCommand ?? ""
            ),
            isWorking: isWorking,
            spinnerColor: spinnerColor,
            isClosable: false
        )
    }
}

struct SidePanelTabStrip<Trailing: View>: View {
    static var chipHeight: CGFloat { Theme.sessionRowHeight - 2 }
    static var chipCornerRadius: CGFloat { 8 }

    let tabs: [SidePanelTab]
    let activeID: String?
    var canAddTab = true
    let onSelect: (String) -> Void
    let onClose: (String) -> Void
    let onAdd: () -> Void
    @ViewBuilder let trailing: () -> Trailing

    #if DEBUG
    /// Offscreen review renders: show this chip as hovered.
    var forcedHoverID: String?
    #endif

    var body: some View {
        // Chips share the row and shrink (titles truncate) as tabs are added
        // or the window narrows; the selected one shrinks last. Every tab
        // stays visible and clickable — no hidden overflow.
        HStack(spacing: 4) {
            HStack(spacing: 2) {
                SidePanelTabRowLayout(
                    activeIndex: tabs.firstIndex { $0.id == activeID },
                    spacing: 2
                ) {
                    ForEach(tabs) { tab in
                        SidePanelTabChip(
                            tab: tab,
                            isSelected: tab.id == activeID,
                            forcedHover: isForcedHover(tab.id),
                            onSelect: { onSelect(tab.id) },
                            onClose: { if tab.isClosable { onClose(tab.id) } }
                        )
                    }
                }
                if canAddTab {
                    SidePanelIconButton(
                        icon: .plus,
                        help: "New Tab (⌘D)",
                        action: onAdd
                    )
                    .fixedSize()
                }
            }
            .frame(maxWidth: .infinity, alignment: .leading)

            trailing()
                .fixedSize(horizontal: true, vertical: false)
        }
    }

    private func isForcedHover(_ id: String) -> Bool {
        #if DEBUG
        return forcedHoverID == id
        #else
        return false
        #endif
    }
}

/// Lays tab chips out in one row. Each chip gets its ideal width when they
/// all fit; otherwise the width is shared fairly (water-filling: short chips
/// keep their ideal, long ones split the rest), and the selected chip keeps
/// at least `activeFloor` so its title stays readable. Never overflows.
struct SidePanelTabRowLayout: Layout {
    static let chipMinimum: CGFloat = 36
    static let chipMaximum: CGFloat = 180
    static let activeFloor: CGFloat = 96

    var activeIndex: Int?
    var spacing: CGFloat

    func sizeThatFits(proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) -> CGSize {
        let widths = Self.widths(
            ideals: subviews.map { idealWidth($0) },
            available: proposal.width,
            activeIndex: activeIndex,
            spacing: spacing
        )
        let height = subviews.map { $0.sizeThatFits(.unspecified).height }.max() ?? 0
        return CGSize(width: total(widths), height: height)
    }

    func placeSubviews(in bounds: CGRect, proposal: ProposedViewSize, subviews: Subviews, cache: inout ()) {
        let widths = Self.widths(
            ideals: subviews.map { idealWidth($0) },
            available: bounds.width,
            activeIndex: activeIndex,
            spacing: spacing
        )
        var x = bounds.minX
        for (subview, width) in zip(subviews, widths) {
            subview.place(
                at: CGPoint(x: x, y: bounds.midY),
                anchor: .leading,
                proposal: ProposedViewSize(width: width, height: bounds.height)
            )
            x += width + spacing
        }
    }

    private func idealWidth(_ subview: LayoutSubview) -> CGFloat {
        let ideal = subview.sizeThatFits(ProposedViewSize(width: nil, height: nil)).width
        return min(Self.chipMaximum, max(Self.chipMinimum, ideal))
    }

    private func total(_ widths: [CGFloat]) -> CGFloat {
        widths.reduce(0, +) + spacing * CGFloat(max(0, widths.count - 1))
    }

    /// Pure so it can be unit-tested.
    static func widths(
        ideals: [CGFloat], available: CGFloat?, activeIndex: Int?, spacing: CGFloat
    ) -> [CGFloat] {
        guard !ideals.isEmpty else { return [] }
        let gaps = spacing * CGFloat(ideals.count - 1)
        guard let available, available.isFinite else { return ideals }
        let room = max(0, available - gaps)
        if ideals.reduce(0, +) <= room { return ideals }

        var widths = Array(repeating: CGFloat(0), count: ideals.count)
        var remaining = room
        var open = Array(ideals.indices)
        // The selected chip first takes min(ideal, floor) when room allows.
        if let active = activeIndex, ideals.indices.contains(active) {
            let others = CGFloat(ideals.count - 1) * chipMinimum
            let floor = min(ideals[active], activeFloor, max(chipMinimum, remaining - others))
            let fair = remaining / CGFloat(ideals.count)
            if floor > fair {
                widths[active] = floor
                remaining -= floor
                open.removeAll { $0 == active }
            }
        }
        // Water-fill the rest.
        while !open.isEmpty {
            let share = remaining / CGFloat(open.count)
            let satisfied = open.filter { ideals[$0] <= share }
            if satisfied.isEmpty {
                for index in open { widths[index] = max(chipMinimum, share) }
                break
            }
            for index in satisfied {
                widths[index] = ideals[index]
                remaining -= ideals[index]
            }
            open.removeAll { satisfied.contains($0) }
        }
        return widths
    }
}

/// One tab: mark, title, and a close × that appears on the selected chip
/// and on hover. The × slot is always reserved so the title never shifts;
/// a tab that cannot close (the expanded view's main tab) has none.
struct SidePanelTabChip: View {
    let tab: SidePanelTab
    let isSelected: Bool
    var forcedHover = false
    let onSelect: () -> Void
    let onClose: () -> Void

    @State private var hovering = false
    @State private var closeHovering = false

    private var showsHover: Bool { hovering || forcedHover }

    var body: some View {
        HStack(spacing: 6) {
            mark
                .frame(width: 14, height: 14)
            Text(tab.title)
                .font(Theme.sessionLabelFont)
                .layoutPriority(-1)
                .foregroundStyle(
                    isSelected || showsHover
                        ? Theme.foreground
                        : Theme.mutedForeground
                )
                .lineLimit(1)
                .truncationMode(.tail)
            if tab.isClosable {
            Button(action: onClose) {
                AppIconView(icon: .close, size: 8, weight: .semibold)
                    .foregroundStyle(
                        closeHovering ? Theme.foreground : Theme.mutedForeground
                    )
                    .frame(width: 16, height: 16)
                    .background {
                        Circle().fill(closeHovering ? Theme.hoverRow : .clear)
                    }
                    .contentShape(Circle())
            }
            .buttonStyle(.plain)
            .onHover { closeHovering = $0 }
            .opacity(isSelected || showsHover ? 1 : 0)
            .allowsHitTesting(isSelected || showsHover)
            .help("Close Tab — the session keeps running in the sidebar")
            .accessibilityLabel("Close \(tab.title)")
            }
        }
        .padding(.leading, 8)
        .padding(.trailing, tab.isClosable ? 3 : 10)
        .frame(height: SidePanelTabStrip<EmptyView>.chipHeight)
        .frame(
            minWidth: SidePanelTabRowLayout.chipMinimum,
            maxWidth: SidePanelTabRowLayout.chipMaximum,
            alignment: .leading
        )
        .background {
            SelectionChipPaint(
                isSelected: isSelected,
                isHovering: showsHover,
                cornerRadius: SidePanelTabStrip<EmptyView>.chipCornerRadius
            )
            // On the terminal canvas (not the sidebar's frame material) the
            // flat paint alone is faint in light mode; a hairline keeps the
            // selected tab legible.
            .overlay {
                if isSelected, !SelectionChipPaint.usesGlass {
                    RoundedRectangle(
                        cornerRadius: SidePanelTabStrip<EmptyView>.chipCornerRadius,
                        style: .continuous
                    )
                    .strokeBorder(Theme.contentHairline, lineWidth: 1)
                }
            }
        }
        .contentShape(
            RoundedRectangle(
                cornerRadius: SidePanelTabStrip<EmptyView>.chipCornerRadius,
                style: .continuous
            )
        )
        .onTapGesture(perform: onSelect)
        .onHover { hovering = $0 }
        .help(tab.title)
        .accessibilityElement(children: .combine)
        .accessibilityAddTraits(isSelected ? [.isButton, .isSelected] : .isButton)
    }

    @ViewBuilder
    private var mark: some View {
        if tab.isWorking {
            BrailleSpinner(color: tab.spinnerColor)
        } else {
            switch tab.mark {
            case let .session(appID, command):
                ToolIconView(appID: appID, command: command, size: 13)
            case .files:
                AppIconView(icon: .fileTree, size: 13)
                    .foregroundStyle(Theme.foreground.opacity(0.8))
            case .newTab:
                AppIconView(icon: .plus, size: 12)
                    .foregroundStyle(Theme.foreground.opacity(0.8))
            }
        }
    }
}

/// Header-sized icon button (the strip's +, expand/collapse, hide and "…"
/// controls, and the main pane header's): one icon size, hit target, tint
/// and hover/pressed background for every pane header control.
struct SidePanelIconButton: View {
    let icon: AppIcon
    let help: String
    var isOn = false
    var isEnabled = true
    let action: () -> Void

    var body: some View {
        Button(action: action) {
            AppIconView(icon: icon, size: PaneHeaderIconButtonStyle.iconSize)
        }
        .buttonStyle(PaneHeaderIconButtonStyle(isOn: isOn, snapshotKey: help))
        .disabled(!isEnabled)
        .help(help)
        .accessibilityLabel(help)
    }
}

/// The shared look of a pane header icon button. Hover lights the rounded
/// background; press lights it a step stronger.
struct PaneHeaderIconButtonStyle: ButtonStyle {
    static let iconSize: CGFloat = 14
    static let width: CGFloat = 26
    static var height: CGFloat { SidePanelTabStrip<EmptyView>.chipHeight }
    static let cornerRadius: CGFloat = 7

    var isOn = false
    /// Identifies the button for offscreen review renders (its help text).
    var snapshotKey: String? = nil

    #if DEBUG
    /// Offscreen review renders only: draw these buttons as hovered.
    nonisolated(unsafe) static var hoveredForSnapshots: Set<String> = []
    #endif

    func makeBody(configuration: Configuration) -> some View {
        StyledBody(configuration: configuration, isOn: isOn, forcedHover: Self.forcedHover(snapshotKey))
    }

    private static func forcedHover(_ key: String?) -> Bool {
        #if DEBUG
        return key.map { hoveredForSnapshots.contains($0) } ?? false
        #else
        return false
        #endif
    }

    private struct StyledBody: View {
        let configuration: Configuration
        let isOn: Bool
        let forcedHover: Bool
        @State private var hovering = false
        @Environment(\.isEnabled) private var isEnabled

        var body: some View {
            let lit = isEnabled && (hovering || forcedHover || isOn || configuration.isPressed)
            let shape = RoundedRectangle(
                cornerRadius: PaneHeaderIconButtonStyle.cornerRadius, style: .continuous
            )
            configuration.label
                .foregroundStyle(
                    lit ? Theme.foreground : Theme.foreground.opacity(isEnabled ? 0.75 : 0.3)
                )
                .frame(width: PaneHeaderIconButtonStyle.width, height: PaneHeaderIconButtonStyle.height)
                .background {
                    if configuration.isPressed {
                        shape.fill(Theme.foreground.opacity(0.14))
                    } else if lit {
                        shape.fill(Theme.hoverRow)
                    }
                }
                .contentShape(shape)
                .onHover { hovering = $0 }
                .animation(.easeInOut(duration: 0.12), value: hovering)
        }
    }
}
