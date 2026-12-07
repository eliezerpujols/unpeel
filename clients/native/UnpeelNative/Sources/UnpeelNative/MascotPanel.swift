//
//  MascotPanel.swift
//  UnpeelNative
//
//  The floating mascot's AppKit side (MASCOT-1): a small borderless,
//  non-activating panel with the pixel creature, and a second one for the
//  hover card. Neither can become key, so showing, hovering, dragging and
//  clicking never take focus from the app the user is in.
//

import AppKit
import SwiftUI

/// Borderless, transparent, floating on every Space (and beside full-screen
/// apps), never key or main.
final class MascotPanel: NSPanel {
    override var canBecomeKey: Bool { false }
    override var canBecomeMain: Bool { false }

    init(size: NSSize = .zero) {
        super.init(
            contentRect: NSRect(origin: .zero, size: size),
            styleMask: [.borderless, .nonactivatingPanel],
            backing: .buffered,
            defer: true
        )
        isOpaque = false
        backgroundColor = .clear
        hasShadow = false
        animationBehavior = .none
        isFloatingPanel = true
        level = .floating
        // Panels hide with their app by default; this one exists for
        // exactly that moment.
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        isMovable = false
        becomesKeyOnlyIfNeeded = true
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
    }
}

/// The creature itself: crisp nearest-neighbor pixels, a soft shadow so it
/// reads on any wallpaper, and an attention dot when a Session needs you.
/// Handles its own drag (a drag never counts as a click) and hover.
final class MascotView: NSView {
    static let padding: CGFloat = 8

    var frameIndex = MascotArt.restingFrame { didSet { if frameIndex != oldValue { needsDisplay = true } } }
    var needsAttention = false { didSet { if needsAttention != oldValue { needsDisplay = true } } }

    var onClick: () -> Void = {}
    var onDragBegan: () -> Void = {}
    var onDragEnded: (NSRect) -> Void = { _ in }
    var onHover: (Bool) -> Void = { _ in }

    /// Movement past this many points turns a press into a drag.
    static let dragThreshold: CGFloat = 3

    private var pressLocation: NSPoint?
    private var pressOrigin: NSPoint = .zero
    private var dragging = false
    private var trackingArea: NSTrackingArea?

    override var isFlipped: Bool { false }
    override var isOpaque: Bool { false }
    override func acceptsFirstMouse(for _: NSEvent?) -> Bool { true }

    /// Art size snapped to whole device pixels for this view's screen.
    var artSide: CGFloat {
        MascotArt.artPoints(backingScale: window?.backingScaleFactor ?? 2)
    }

    static func panelSize(backingScale: CGFloat) -> NSSize {
        let side = MascotArt.artPoints(backingScale: backingScale) + padding * 2
        return NSSize(width: side, height: side)
    }

    override func draw(_: NSRect) {
        let side = artSide
        let art = NSRect(
            x: ((bounds.width - side) / 2).rounded(.down),
            y: ((bounds.height - side) / 2).rounded(.down),
            width: side,
            height: side
        )
        guard let context = NSGraphicsContext.current else { return }
        context.saveGraphicsState()
        context.imageInterpolation = .none
        let shadow = NSShadow()
        shadow.shadowColor = NSColor.black.withAlphaComponent(0.38)
        shadow.shadowBlurRadius = 3.5
        shadow.shadowOffset = NSSize(width: 0, height: -1.5)
        shadow.set()
        if let frames = MascotArt.frames {
            frames[min(max(frameIndex, 0), frames.count - 1)].draw(
                in: art, from: .zero, operation: .sourceOver, fraction: 1
            )
        }
        context.restoreGraphicsState()

        guard needsAttention else { return }
        // A calm, static badge on the top-right, ringed so it holds up on
        // light and dark wallpapers alike.
        let dot: CGFloat = 9
        let badge = NSRect(x: art.maxX - dot + 2, y: art.maxY - dot + 2, width: dot, height: dot)
        NSColor.black.withAlphaComponent(0.35).setFill()
        NSBezierPath(ovalIn: badge.insetBy(dx: -1.5, dy: -1.5)).fill()
        NSColor(Theme.attention).setFill()
        NSBezierPath(ovalIn: badge).fill()
    }

    // MARK: Hover

    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let trackingArea { removeTrackingArea(trackingArea) }
        // `.activeAlways`: Unpeel is in the background whenever this shows.
        let area = NSTrackingArea(
            rect: .zero,
            options: [.mouseEnteredAndExited, .activeAlways, .inVisibleRect],
            owner: self,
            userInfo: nil
        )
        addTrackingArea(area)
        trackingArea = area
    }

    override func mouseEntered(with _: NSEvent) { onHover(true) }
    override func mouseExited(with _: NSEvent) { onHover(false) }

    // MARK: Click and drag

    override func mouseDown(with _: NSEvent) {
        pressLocation = NSEvent.mouseLocation
        pressOrigin = window?.frame.origin ?? .zero
        dragging = false
    }

    override func mouseDragged(with _: NSEvent) {
        guard let start = pressLocation, let window else { return }
        let now = NSEvent.mouseLocation
        let dx = now.x - start.x
        let dy = now.y - start.y
        if !dragging {
            guard Self.isDrag(dx: dx, dy: dy) else { return }
            dragging = true
            onDragBegan()
        }
        window.setFrameOrigin(NSPoint(x: pressOrigin.x + dx, y: pressOrigin.y + dy))
    }

    override func mouseUp(with _: NSEvent) {
        defer {
            pressLocation = nil
            dragging = false
        }
        guard pressLocation != nil else { return }
        if dragging, let window {
            onDragEnded(window.frame)
        } else {
            onClick()
        }
    }

    static func isDrag(dx: CGFloat, dy: CGFloat) -> Bool {
        (dx * dx + dy * dy).squareRoot() >= dragThreshold
    }
}

/// Hosting view for the hover card: takes the first click (the app is in
/// the background) and reports hover so the card stays open while used.
private final class MascotCardHostingView<Content: View>: NSHostingView<Content> {
    var onHover: (Bool) -> Void = { _ in }
    private var trackingArea: NSTrackingArea?

    override func acceptsFirstMouse(for _: NSEvent?) -> Bool { true }

    override func updateTrackingAreas() {
        super.updateTrackingAreas()
        if let trackingArea { removeTrackingArea(trackingArea) }
        let area = NSTrackingArea(
            rect: .zero,
            options: [.mouseEnteredAndExited, .activeAlways, .inVisibleRect],
            owner: self,
            userInfo: nil
        )
        addTrackingArea(area)
        trackingArea = area
    }

    override func mouseEntered(with event: NSEvent) {
        super.mouseEntered(with: event)
        onHover(true)
    }

    override func mouseExited(with event: NSEvent) {
        super.mouseExited(with: event)
        onHover(false)
    }
}

/// The AppKit presenter: the only code that orders the mascot panels.
@MainActor
final class MascotPanelPresenter: MascotPresenting {
    static let fadeDuration: TimeInterval = 0.18

    var events = MascotPresenterEvents() { didSet { wireMascotView() } }

    private let mascotPanel = MascotPanel()
    private let mascotView = MascotView()
    private let cardPanel = MascotPanel()
    /// Bumped on every show/hide so a finished fade-out never orders out a
    /// mascot that was shown again meanwhile.
    private var generation = 0

    init() {
        mascotPanel.contentView = mascotView
        mascotView.setAccessibilityElement(true)
        mascotView.setAccessibilityRole(.button)
        mascotView.setAccessibilityLabel("Unpeel")
        mascotView.setAccessibilityHelp("Shows what agents are doing. Click to open Unpeel.")
        cardPanel.level = .floating
        // The window server draws this shadow from the card's alpha, so it
        // hugs the rounded corners and is never clipped by the panel bounds.
        cardPanel.hasShadow = true
        wireMascotView()
    }

    private func wireMascotView() {
        mascotView.onClick = { [weak self] in self?.events.click() }
        mascotView.onDragBegan = { [weak self] in self?.events.dragBegan() }
        mascotView.onDragEnded = { [weak self] frame in self?.events.dragEnded(frame) }
        mascotView.onHover = { [weak self] hovering in self?.events.mascotHover(hovering) }
    }

    func mascotSize(backingScale: CGFloat) -> NSSize {
        MascotView.panelSize(backingScale: backingScale)
    }

    func showMascot(at frame: NSRect) {
        generation += 1
        mascotPanel.setFrame(frame, display: false)
        mascotView.frame = NSRect(origin: .zero, size: frame.size)
        if !mascotPanel.isVisible { mascotPanel.alphaValue = 0 }
        mascotPanel.orderFrontRegardless()
        NSAnimationContext.runAnimationGroup { context in
            context.duration = Self.fadeDuration
            mascotPanel.animator().alphaValue = 1
        }
    }

    func hideMascot(animated: Bool) {
        generation += 1
        let token = generation
        guard animated, mascotPanel.isVisible else {
            mascotPanel.orderOut(nil)
            return
        }
        NSAnimationContext.runAnimationGroup { context in
            context.duration = Self.fadeDuration
            mascotPanel.animator().alphaValue = 0
        } completionHandler: { [weak self] in
            MainActor.assumeIsolated {
                guard let self, self.generation == token else { return }
                self.mascotPanel.orderOut(nil)
            }
        }
    }

    func moveMascot(to frame: NSRect) {
        mascotPanel.setFrame(frame, display: true, animate: false)
    }

    func render(frameIndex: Int, look: MascotLook) {
        mascotView.frameIndex = frameIndex
        mascotView.needsAttention = look.needsAttention
    }

    func showCard(_ content: MascotCardContent, beside mascot: NSRect) {
        let card = MascotHoverCard(content: content) { [weak self] item in
            self?.events.selectRow(item)
        }
        let host = MascotCardHostingView(rootView: card)
        host.onHover = { [weak self] hovering in self?.events.cardHover(hovering) }
        let size = host.fittingSize
        guard size.width > 0, size.height > 0 else { return }
        let area = NSScreen.screens
            .first { $0.frame.intersects(mascot) }?.visibleFrame
            ?? NSScreen.main?.visibleFrame
            ?? mascot
        let frame = MascotPlacement.cardFrame(size: size, mascot: mascot, area: area)
        host.sizingOptions = []
        host.frame = NSRect(origin: .zero, size: size)
        let wasVisible = cardPanel.isVisible
        cardPanel.setFrame(frame, display: false)
        cardPanel.contentView = host
        // Recompute the native shadow from the new content's shape.
        host.layoutSubtreeIfNeeded()
        cardPanel.display()
        cardPanel.invalidateShadow()
        if !wasVisible {
            cardPanel.alphaValue = 0
            cardPanel.orderFrontRegardless()
            NSAnimationContext.runAnimationGroup { context in
                context.duration = Self.fadeDuration
                cardPanel.animator().alphaValue = 1
            }
        }
    }

    func hideCard() {
        cardPanel.orderOut(nil)
        cardPanel.contentView = nil
    }
}

// MARK: - The hover card

/// What's being worked on, styled like the activity popover: needs-you
/// rows first, then working, then just finished; five at most.
struct MascotHoverCard: View {
    let content: MascotCardContent
    let onSelect: (GlobalActivityMenuItem) -> Void

    static let width: CGFloat = 320

    var body: some View {
        VStack(alignment: .leading, spacing: 2) {
            if content.isQuiet {
                HStack(spacing: 8) {
                    Circle()
                        .fill(Theme.mutedForeground.opacity(0.5))
                        .frame(width: 6, height: 6)
                    Text("All quiet. No agents working.")
                        .font(.system(size: 13))
                        .foregroundStyle(Theme.mutedForeground)
                }
                .padding(.horizontal, 10)
                .padding(.vertical, 10)
                .frame(maxWidth: .infinity, alignment: .leading)
            } else {
                Text(summary)
                    .font(.system(size: 11, weight: .semibold))
                    .foregroundStyle(Theme.mutedForeground)
                    .padding(.horizontal, 10)
                    .padding(.top, 4)
                    .padding(.bottom, 2)
                ForEach(content.rows) { row in
                    MascotCardRowView(
                        row: row, showsWorkspace: content.showsWorkspace
                    ) { onSelect(row.item) }
                }
                if content.overflow > 0 {
                    Text("+\(content.overflow) more")
                        .font(.system(size: 11))
                        .foregroundStyle(Theme.mutedForeground)
                        .padding(.horizontal, 10)
                        .padding(.top, 2)
                        .padding(.bottom, 4)
                }
            }
        }
        .padding(6)
        .frame(width: Self.width, alignment: .leading)
        .background(
            RoundedRectangle(cornerRadius: 12, style: .continuous)
                .fill(Color(nsColor: .windowBackgroundColor))
        )
        .overlay(
            RoundedRectangle(cornerRadius: 12, style: .continuous)
                .strokeBorder(Theme.foreground.opacity(0.1))
        )
        // No SwiftUI shadow: it would be clipped at the panel's edge. The
        // card panel uses the native window shadow, which follows the
        // rounded card's alpha (see `MascotPanelPresenter.showCard`).
    }

    private var summary: String {
        var parts: [String] = []
        if content.needsYouCount > 0 { parts.append("\(content.needsYouCount) need\(content.needsYouCount == 1 ? "s" : "") you") }
        if content.workingCount > 0 { parts.append("\(content.workingCount) working") }
        return parts.isEmpty ? "Just finished" : parts.joined(separator: " · ")
    }
}

/// One card row: agent icon, title, project (or the latest alert), state.
private struct MascotCardRowView: View {
    let row: MascotCardRow
    let showsWorkspace: Bool
    let onSelect: () -> Void

    @State private var hovering = false

    private var session: WorkspaceActivityMenuSession { row.item.session }

    var body: some View {
        Button(action: onSelect) {
            HStack(alignment: .center, spacing: 8) {
                ToolIconView(command: session.command, size: 16)
                    .frame(width: 16, height: 16)
                VStack(alignment: .leading, spacing: 1) {
                    Text(session.title)
                        .font(.system(size: 13))
                        .foregroundStyle(Theme.foreground)
                        .lineLimit(1)
                        .truncationMode(.tail)
                    Group {
                        if let alert = session.alertBody, !alert.isEmpty {
                            Text(alert)
                        } else if showsWorkspace {
                            Text("\(row.item.workspaceName) › \(session.projectPath)")
                        } else {
                            Text(session.projectPath)
                        }
                    }
                    .font(.system(size: 11))
                    .foregroundStyle(Theme.mutedForeground)
                    .lineLimit(1)
                    .truncationMode(.tail)
                }
                Spacer(minLength: 0)
                stateLabel
            }
            .padding(.horizontal, 8)
            .padding(.vertical, 6)
            .frame(maxWidth: .infinity, alignment: .leading)
            .contentShape(Rectangle())
            .background(
                RoundedRectangle(cornerRadius: 7, style: .continuous)
                    .fill(hovering ? Theme.hoverRow : .clear)
            )
        }
        .buttonStyle(.plain)
        .compatFocusEffectDisabled()
        .onHover { hovering = $0 }
        .help("Open in Unpeel")
    }

    @ViewBuilder
    private var stateLabel: some View {
        HStack(spacing: 5) {
            Circle()
                .fill(stateColor)
                .frame(width: 6, height: 6)
            Text(stateText)
                .font(.system(size: 11, weight: row.state == .needsYou ? .semibold : .regular))
                .foregroundStyle(row.state == .needsYou ? Theme.attention : Theme.mutedForeground)
        }
        .fixedSize()
    }

    private var stateText: String {
        switch row.state {
        case .needsYou: return "Needs you"
        case .working: return session.status == "Starting" ? "Starting" : "Working"
        case .done: return session.alertBody == nil ? "Done" : "Alert"
        }
    }

    private var stateColor: Color {
        switch row.state {
        case .needsYou: return Theme.attention
        case .working: return Theme.toolSpinnerColor(forCommand: session.command)
        case .done: return Theme.unread
        }
    }
}

/// Settings ▸ Appearance ▸ Window.
struct MascotSettingsSection: View {
    @ObservedObject var preferences = MascotPreferences.shared

    var body: some View {
        Section {
            SettingsToggleRow(
                "Show mascot when Unpeel is in the background",
                subtitle: "Hover it to see what agents are doing. Click it to come back.",
                isOn: Binding(
                    get: { preferences.isEnabled },
                    set: { preferences.setEnabled($0) }
                )
            )
            .help("Appears when you switch to another app, unless Keep on Top is on. Drag it anywhere.")
        } header: {
            SettingsSectionHeader(title: "Window")
        }
    }
}
