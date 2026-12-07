//
//  MascotPanel.swift
//  UnpeelNative
//
//  The floating mascot's AppKit side (MASCOT-1, MASCOT-2): a small
//  borderless, non-activating panel with the pixel creature, and a second
//  one for its popover — the activity list and a Session's mini chat. The
//  mascot never becomes key. The popover becomes key only while its message
//  field has focus, and never activates Unpeel, so typing there leaves the
//  user on their Space with their app still frontmost.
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

    var onClick: (Int) -> Void = { _ in }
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

    override func mouseUp(with event: NSEvent) {
        defer {
            pressLocation = nil
            dragging = false
        }
        guard pressLocation != nil else { return }
        if dragging, let window {
            onDragEnded(window.frame)
        } else {
            onClick(max(1, event.clickCount))
        }
    }

    static func isDrag(dx: CGFloat, dy: CGFloat) -> Bool {
        (dx * dx + dy * dy).squareRoot() >= dragThreshold
    }
}

/// The popover's window: floating and non-activating like the mascot, but
/// able to become key — only when a view that takes typing is clicked
/// (`becomesKeyOnlyIfNeeded`) or the composer is focused on purpose — so
/// hovering and clicking rows never take focus.
final class MascotPopoverPanel: NSPanel {
    var onBecomeKey: () -> Void = {}
    var onEscape: () -> Void = {}

    override var canBecomeKey: Bool { true }
    override var canBecomeMain: Bool { false }

    init() {
        super.init(
            contentRect: .zero,
            styleMask: [.borderless, .nonactivatingPanel],
            backing: .buffered,
            defer: true
        )
        isOpaque = false
        backgroundColor = .clear
        // The window server draws this shadow from the bubble's alpha, so it
        // hugs the rounded corners and the arrow.
        hasShadow = true
        animationBehavior = .none
        isFloatingPanel = true
        level = .floating
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        isMovable = false
        becomesKeyOnlyIfNeeded = true
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]
    }

    override func becomeKey() {
        super.becomeKey()
        onBecomeKey()
    }

    override func cancelOperation(_: Any?) { onEscape() }
}

/// Hosting view for the popover: takes the first click (the app is in the
/// background) and reports hover so a peek stays open while used.
private final class MascotPopoverHostingView<Content: View>: NSHostingView<Content> {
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

    /// The popover's natural size for the model's current page.
    static func popoverSize(_ model: MascotPopoverModel) -> NSSize {
        let unbounded = NSSize(width: CGFloat.greatestFiniteMagnitude, height: .greatestFiniteMagnitude)
        return NSHostingController(rootView: MascotPopoverView(model: model)).sizeThatFits(in: unbounded)
    }

    var events = MascotPresenterEvents() { didSet { wireViews() } }

    private let mascotPanel = MascotPanel()
    private let mascotView = MascotView()
    private let popoverPanel = MascotPopoverPanel()
    private let popoverRoot = MascotBubbleEffectView(frame: .zero)
    private var popoverHost: MascotPopoverHostingView<MascotPopoverView>?
    private weak var popoverModel: MascotPopoverModel?
    /// The app that was frontmost when the popover took the keyboard; it
    /// gets it back when the popover lets go.
    private var previousApp: NSRunningApplication?
    private var monitors: [Any] = []
    /// Bumped on every show/hide so a finished fade-out never orders out a
    /// mascot that was shown again meanwhile.
    private var generation = 0

    init() {
        mascotPanel.contentView = mascotView
        mascotView.setAccessibilityElement(true)
        mascotView.setAccessibilityRole(.button)
        mascotView.setAccessibilityLabel("Unpeel")
        mascotView.setAccessibilityHelp("Shows what agents are doing. Click to talk to one; double-click to open Unpeel.")
        wireViews()
    }

    private func wireViews() {
        mascotView.onClick = { [weak self] count in self?.events.click(count) }
        mascotView.onDragBegan = { [weak self] in self?.events.dragBegan() }
        mascotView.onDragEnded = { [weak self] frame in self?.events.dragEnded(frame) }
        mascotView.onHover = { [weak self] hovering in self?.events.mascotHover(hovering) }
        popoverPanel.onEscape = { [weak self] in self?.events.escape() }
        popoverPanel.onBecomeKey = { [weak self] in self?.rememberPreviousApp() }
        popoverHost?.onHover = { [weak self] hovering in self?.events.popoverHover(hovering) }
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

    // MARK: Popover

    func showPopover(_ model: MascotPopoverModel, beside mascot: NSRect) {
        let area = NSScreen.screens
            .first { $0.frame.intersects(mascot) }?.visibleFrame
            ?? NSScreen.main?.visibleFrame
            ?? mascot
        guard preparePopover(model, beside: mascot, in: area) != nil else { return }
        if !popoverPanel.isVisible {
            popoverPanel.alphaValue = 0
            popoverPanel.orderFrontRegardless()
            NSAnimationContext.runAnimationGroup { context in
                context.duration = Self.fadeDuration
                popoverPanel.animator().alphaValue = 1
            }
        }
    }

    /// Everything but ordering in: size, place, and build the panel's
    /// content (the material root with the SwiftUI host on top). Tests call
    /// this directly, so the panel is never put on screen.
    @discardableResult
    func preparePopover(
        _ model: MascotPopoverModel, beside mascot: NSRect, in area: NSRect
    ) -> MascotPopoverPlacement? {
        let host: MascotPopoverHostingView<MascotPopoverView>
        if let existing = popoverHost, popoverModel === model {
            host = existing
        } else {
            host = MascotPopoverHostingView(rootView: MascotPopoverView(model: model))
            host.onHover = { [weak self] hovering in self?.events.popoverHover(hovering) }
            host.sizingOptions = []
            host.autoresizingMask = [.width, .height]
            popoverHost = host
            popoverModel = model
        }
        // The host has no sizing options (it must never resize the panel by
        // itself), so its own fittingSize is zero; measure the view apart.
        let size = Self.popoverSize(model)
        guard size.width > 0, size.height > 0 else { return nil }
        let placement = MascotPlacement.popoverPlacement(size: size, mascot: mascot, area: area)
        model.placement = placement
        popoverPanel.setFrame(placement.frame, display: false)
        let bounds = NSRect(origin: .zero, size: placement.frame.size)
        if popoverPanel.contentView !== popoverRoot { popoverPanel.contentView = popoverRoot }
        popoverRoot.frame = bounds
        popoverRoot.shape = MascotBubbleShape(arrowEdge: placement.arrowEdge, arrowY: placement.arrowY)
        if host.superview !== popoverRoot {
            popoverRoot.subviews.forEach { $0.removeFromSuperview() }
            popoverRoot.addSubview(host)
        }
        host.frame = bounds
        popoverRoot.layoutSubtreeIfNeeded()
        popoverRoot.updateMask()
        // Recompute the native shadow from the new bubble's shape.
        popoverPanel.display()
        popoverPanel.invalidateShadow()
        return placement
    }

    /// For tests: the popover window, never ordered in by them.
    var popoverWindow: NSPanel { popoverPanel }

    func hidePopover() {
        popoverPanel.orderOut(nil)
        popoverHost?.removeFromSuperview()
        popoverHost = nil
        popoverModel = nil
    }

    func focusComposer() {
        // Next turn: the chat page's field is mounted by then.
        DispatchQueue.main.async { [weak self] in
            guard let self, self.popoverPanel.isVisible,
                  let field = self.popoverModel?.composerTextView
            else { return }
            self.rememberPreviousApp()
            // Non-activating: key without bringing Unpeel forward.
            self.popoverPanel.makeKey()
            self.popoverPanel.makeFirstResponder(field)
        }
    }

    func releaseFocus() {
        guard popoverPanel.isKeyWindow else { return }
        popoverPanel.makeFirstResponder(nil)
        if popoverPanel.isVisible {
            // Ordering out resigns key; the user's app takes it back. The
            // panel returns in the same turn, so nothing flickers.
            popoverPanel.orderOut(nil)
            popoverPanel.orderFrontRegardless()
        }
        if NSApp.isActive, let previousApp, previousApp != .current {
            previousApp.activate()
        }
    }

    private func rememberPreviousApp() {
        let front = NSWorkspace.shared.frontmostApplication
        if front != .current { previousApp = front }
    }

    func setDismissMonitoring(_ enabled: Bool) {
        for monitor in monitors { NSEvent.removeMonitor(monitor) }
        monitors.removeAll()
        guard enabled else { return }
        let mask: NSEvent.EventTypeMask = [.leftMouseDown, .rightMouseDown, .otherMouseDown]
        // Clicks in other apps (no Accessibility permission needed for
        // mouse events).
        if let global = NSEvent.addGlobalMonitorForEvents(matching: mask, handler: { [weak self] _ in
            MainActor.assumeIsolated { self?.events.clickOutside() }
        }) {
            monitors.append(global)
        }
        // Clicks in Unpeel's own windows other than the mascot's two.
        if let local = NSEvent.addLocalMonitorForEvents(matching: mask, handler: { [weak self] event in
            MainActor.assumeIsolated {
                guard let self else { return }
                if event.window !== self.popoverPanel, event.window !== self.mascotPanel {
                    self.events.clickOutside()
                }
            }
            return event
        }) {
            monitors.append(local)
        }
    }
}

// MARK: - The popover

/// The bubble: one continuous outline around a rounded card that detours
/// out through the arrow on the edge facing the mascot, so the fill, the
/// hairline and the native shadow all read as a single shape. `arrowY`
/// points down from the top and is kept on the straight part of the edge
/// (`MascotPopoverPlacement.arrowInset` from either end).
struct MascotBubbleShape: Shape {
    var arrowEdge: MascotPopoverPlacement.Edge
    var arrowY: CGFloat
    var radius = MascotPopoverPlacement.cornerRadius
    var arrowWidth = MascotPopoverPlacement.arrowWidth
    var arrowDepth = MascotPopoverPlacement.arrowDepth

    func path(in rect: CGRect) -> Path {
        let depth = arrowDepth
        let card = arrowEdge == .leading
            ? CGRect(x: rect.minX + depth, y: rect.minY, width: rect.width - depth, height: rect.height)
            : CGRect(x: rect.minX, y: rect.minY, width: rect.width - depth, height: rect.height)
        let r = min(radius, card.width / 2, card.height / 2)
        let half = arrowWidth / 2
        let mid = MascotPopoverPlacement.clampArrowY(arrowY, height: rect.height)
        let minX = card.minX, maxX = card.maxX, minY = card.minY, maxY = card.maxY

        var path = Path()
        // Clockwise in a y-down space, starting after the top-left corner.
        path.move(to: CGPoint(x: minX + r, y: minY))
        path.addLine(to: CGPoint(x: maxX - r, y: minY))
        path.addArc(tangent1End: CGPoint(x: maxX, y: minY), tangent2End: CGPoint(x: maxX, y: minY + r), radius: r)
        if arrowEdge == .trailing {
            path.addLine(to: CGPoint(x: maxX, y: mid - half))
            Self.addArrow(to: &path, baseX: maxX, mid: mid, half: half, depth: depth, direction: 1)
        }
        path.addLine(to: CGPoint(x: maxX, y: maxY - r))
        path.addArc(tangent1End: CGPoint(x: maxX, y: maxY), tangent2End: CGPoint(x: maxX - r, y: maxY), radius: r)
        path.addLine(to: CGPoint(x: minX + r, y: maxY))
        path.addArc(tangent1End: CGPoint(x: minX, y: maxY), tangent2End: CGPoint(x: minX, y: maxY - r), radius: r)
        if arrowEdge == .leading {
            path.addLine(to: CGPoint(x: minX, y: mid + half))
            Self.addArrow(to: &path, baseX: minX, mid: mid, half: half, depth: depth, direction: -1)
        }
        path.addLine(to: CGPoint(x: minX, y: minY + r))
        path.addArc(tangent1End: CGPoint(x: minX, y: minY), tangent2End: CGPoint(x: minX + r, y: minY), radius: r)
        path.closeSubpath()
        return path
    }

    /// From the edge out to a softly rounded tip and back. `direction` is
    /// +1 going down the trailing edge, -1 going up the leading edge.
    private static func addArrow(
        to path: inout Path, baseX: CGFloat, mid: CGFloat, half: CGFloat, depth: CGFloat, direction: CGFloat
    ) {
        let out: CGFloat = direction > 0 ? 1 : -1 // trailing tips point right
        let tipX = baseX + out * depth
        let start = mid - direction * half
        let end = mid + direction * half
        // A gentle flare off the edge, straight-ish flanks, a round tip.
        path.addCurve(
            to: CGPoint(x: baseX + out * depth * 0.82, y: mid - direction * 2.2),
            control1: CGPoint(x: baseX + out * depth * 0.30, y: start + direction * half * 0.30),
            control2: CGPoint(x: baseX + out * depth * 0.62, y: mid - direction * 4.5)
        )
        path.addQuadCurve(
            to: CGPoint(x: baseX + out * depth * 0.82, y: mid + direction * 2.2),
            control: CGPoint(x: tipX, y: mid)
        )
        path.addCurve(
            to: CGPoint(x: baseX, y: end),
            control1: CGPoint(x: baseX + out * depth * 0.62, y: mid + direction * 4.5),
            control2: CGPoint(x: baseX + out * depth * 0.30, y: end - direction * half * 0.30)
        )
    }
}

/// The popover's window root: the system popover material, masked to the
/// bubble, owned by AppKit rather than nested in SwiftUI. It blends with
/// what is behind the window (`.behindWindow`) and stays `.active` because
/// Unpeel is never the active app while the popover shows.
final class MascotBubbleEffectView: NSVisualEffectView {
    var shape: MascotBubbleShape? { didSet { needsLayout = true } }

    override init(frame: NSRect) {
        super.init(frame: frame)
        material = .popover
        blendingMode = .behindWindow
        state = .active
        isEmphasized = false
    }

    @available(*, unavailable)
    required init?(coder _: NSCoder) { fatalError("init(coder:) has not been implemented") }

    override func layout() {
        super.layout()
        updateMask()
    }

    func updateMask() {
        let size = bounds.size
        guard let shape, size.width > 0, size.height > 0 else { return }
        let path = shape.path(in: CGRect(origin: .zero, size: size))
        maskImage = NSImage(size: size, flipped: true) { _ in
            guard let context = NSGraphicsContext.current?.cgContext else { return false }
            context.addPath(path.cgPath)
            context.setFillColor(NSColor.black.cgColor)
            context.fillPath()
            return true
        }
    }
}

struct MascotPopoverView: View {
    @ObservedObject var model: MascotPopoverModel
    /// Offscreen renders: a flat fill in place of the live material, which
    /// a capture can't draw.
    var flatBackground: Color? = nil

    static let width: CGFloat = 360
    static let chatHeight: CGFloat = 430

    private var shape: MascotBubbleShape {
        MascotBubbleShape(arrowEdge: model.placement.arrowEdge, arrowY: model.placement.arrowY)
    }

    var body: some View {
        Group {
            switch model.page {
            case .list:
                MascotListPage(model: model)
            case let .chat(item):
                MascotChatPage(model: model, item: item)
                    .frame(height: Self.chatHeight)
            }
        }
        .frame(width: Self.width)
        .padding(model.placement.arrowEdge == .leading ? .leading : .trailing, MascotPopoverPlacement.arrowDepth)
        // Live, the material is the panel's root view (`MascotBubbleEffectView`);
        // SwiftUI draws only the content and the hairline on top of it.
        .background { if let flatBackground { shape.fill(flatBackground) } }
        .overlay(shape.stroke(Color.primary.opacity(0.12), lineWidth: 0.5))
        .contentShape(shape)
        .onExitCommand { model.actions.escape() }
    }
}

/// The list: needs you, working, finished and unread, then recent — the
/// menu-bar popover's own list and rows.
private struct MascotListPage: View {
    @ObservedObject var model: MascotPopoverModel

    var body: some View {
        let activity = model.activity
        VStack(alignment: .leading, spacing: 0) {
            HStack(spacing: 8) {
                Text(summary(activity))
                    .font(.system(size: 12))
                    .foregroundStyle(Theme.mutedForeground)
                Spacer(minLength: 0)
                MascotHeaderButton(icon: .expand, help: "Open Unpeel here") {
                    model.actions.expand()
                }
            }
            .padding(.leading, 14)
            .padding(.trailing, 8)
            .padding(.top, 8)
            ActivityMenuList(
                jobs: activity.jobs,
                blockers: activity.blockers,
                finished: activity.finished,
                recent: activity.recent,
                onSelect: { model.actions.select($0) },
                onShowAll: nil,
                onMarkAllRead: model.canMarkAllRead ? { model.actions.markAllRead() } : nil,
                emptyText: "No sessions yet",
                maxVisibleRows: 8
            )
            .padding(6)
        }
    }

    private func summary(_ activity: GlobalActivityMenuSessions) -> String {
        var parts: [String] = []
        if !activity.blockers.isEmpty { parts.append("\(activity.blockers.count) need\(activity.blockers.count == 1 ? "s" : "") you") }
        if !activity.jobs.isEmpty { parts.append("\(activity.jobs.count) working") }
        if !activity.finished.isEmpty { parts.append("\(activity.finished.count) unread") }
        return parts.isEmpty ? "Sessions" : parts.joined(separator: " · ")
    }
}

private struct MascotHeaderButton: View {
    let icon: AppIcon
    let help: String
    let action: () -> Void

    @State private var hovering = false

    var body: some View {
        Button(action: action) {
            AppIconView(icon: icon, size: 13, weight: .medium)
                .foregroundStyle(hovering ? Theme.foreground : Theme.mutedForeground)
                .frame(width: 26, height: 26)
                .background(
                    RoundedRectangle(cornerRadius: 7, style: .continuous)
                        .fill(hovering ? Theme.hoverRow : .clear)
                )
                .contentShape(Rectangle())
        }
        .buttonStyle(.plain)
        .compatFocusEffectDisabled()
        .onHover { hovering = $0 }
        .help(help)
        .accessibilityLabel(help)
    }
}

/// One Session's mini chat: header, latest conversation, message field.
private struct MascotChatPage: View {
    @ObservedObject var model: MascotPopoverModel
    let item: GlobalActivityMenuItem

    private var session: WorkspaceActivityMenuSession { item.session }
    private var group: GlobalActivityMenuSessions.Group? { model.activity.group(of: item.id) }

    var body: some View {
        VStack(spacing: 0) {
            header
            Divider().padding(.horizontal, 10)
            MascotConversationView(
                conversation: model.conversation,
                loading: model.isLoadingConversation,
                command: session.command,
                alertBody: session.alertBody
            )
            footer
        }
    }

    private var header: some View {
        HStack(spacing: 6) {
            MascotHeaderButton(icon: .chevronLeft, help: "Back") { model.actions.back() }
            VStack(alignment: .leading, spacing: 1) {
                Text(session.title)
                    .font(.system(size: 13, weight: .semibold))
                    .foregroundStyle(Theme.foreground)
                    .lineLimit(1)
                    .truncationMode(.tail)
                HStack(spacing: 4) {
                    Circle()
                        .fill(item.workspaceTint.swatch)
                        .frame(width: 6, height: 6)
                    Text(item.workspaceName)
                    Text("›").opacity(0.65)
                    Text(session.projectPath).truncationMode(.tail)
                }
                .font(.system(size: 11))
                .foregroundStyle(Theme.mutedForeground)
                .lineLimit(1)
            }
            Spacer(minLength: 4)
            stateBadge
            ToolIconView(command: session.command, size: 16)
                .frame(width: 16, height: 16)
                .padding(.horizontal, 2)
            MascotHeaderButton(icon: .expand, help: "Open in Unpeel") { model.actions.expand() }
        }
        .padding(.horizontal, 8)
        .padding(.vertical, 8)
    }

    @ViewBuilder
    private var stateBadge: some View {
        HStack(spacing: 5) {
            switch group {
            case .working:
                if model.reduceMotion {
                    Circle().fill(Theme.toolSpinnerColor(forCommand: session.command)).frame(width: 6, height: 6)
                } else {
                    BrailleSpinner(color: Theme.toolSpinnerColor(forCommand: session.command), size: 12)
                }
                Text(session.status == "Starting" ? "Starting" : "Working")
                    .foregroundStyle(Theme.mutedForeground)
            case .needsYou:
                Circle().fill(Theme.attention).frame(width: 6, height: 6)
                Text("Needs you")
                    .fontWeight(.semibold)
                    .foregroundStyle(Theme.attention)
            case .unread:
                Circle().fill(Theme.unread).frame(width: 6, height: 6)
                Text(session.alertBody == nil ? "Done" : "Alert")
                    .foregroundStyle(Theme.mutedForeground)
            case .recent, nil:
                Text(session.status)
                    .foregroundStyle(Theme.mutedForeground)
            }
        }
        .font(.system(size: 11))
        .fixedSize()
    }

    @ViewBuilder
    private var footer: some View {
        VStack(alignment: .leading, spacing: 6) {
            if group == .needsYou {
                Text("Waiting for your answer. Type it below, or open the terminal.")
                    .font(.system(size: 11))
                    .foregroundStyle(Theme.attention)
                    .padding(.horizontal, 4)
            }
            if session.isLive {
                MascotComposer(model: model, item: item)
            } else {
                Text("This session has ended.")
                    .font(.system(size: 12))
                    .foregroundStyle(Theme.mutedForeground)
                    .padding(.horizontal, 4)
                    .padding(.vertical, 6)
            }
        }
        .padding(.horizontal, 10)
        .padding(.top, 6)
        .padding(.bottom, 10)
    }
}

/// The conversation, newest at the bottom; terminal text when there is no
/// readable transcript.
struct MascotConversationView: View {
    let conversation: MascotConversation
    let loading: Bool
    let command: String
    let alertBody: String?

    /// Long agent replies keep their end, which is what the user needs.
    static let messageCharacterCap = 1600

    var body: some View {
        ScrollViewReader { proxy in
            ScrollView {
                VStack(alignment: .leading, spacing: 10) {
                    if !conversation.messages.isEmpty {
                        ForEach(conversation.messages) { message in
                            bubble(message).id(message.id)
                        }
                    } else if let terminal = conversation.terminalText, !terminal.isEmpty {
                        Text(terminal)
                            .font(.system(size: 10.5, design: .monospaced))
                            .foregroundStyle(Theme.foreground.opacity(0.85))
                            .textSelection(.enabled)
                            .frame(maxWidth: .infinity, alignment: .leading)
                            .padding(8)
                            .background(
                                RoundedRectangle(cornerRadius: 8, style: .continuous)
                                    .fill(Theme.foreground.opacity(0.05))
                            )
                    } else if loading {
                        ProgressView().controlSize(.small)
                            .frame(maxWidth: .infinity, alignment: .center)
                            .padding(.top, 30)
                    } else {
                        VStack(alignment: .leading, spacing: 4) {
                            if let alertBody, !alertBody.isEmpty {
                                Text(alertBody)
                                    .font(.system(size: 12.5))
                                    .foregroundStyle(Theme.foreground)
                            }
                            Text("No conversation to show yet. Open it in Unpeel to see the terminal.")
                                .font(.system(size: 12))
                                .foregroundStyle(Theme.mutedForeground)
                        }
                        .padding(.top, 8)
                    }
                    Color.clear.frame(height: 1).id("bottom")
                }
                .padding(.horizontal, 12)
                .padding(.vertical, 10)
                .scrollerStyleOverlay()
            }
            .onAppear { proxy.scrollTo("bottom", anchor: .bottom) }
            .onChange(of: conversation) { _ in proxy.scrollTo("bottom", anchor: .bottom) }
        }
    }

    @ViewBuilder
    private func bubble(_ message: MascotConversation.Message) -> some View {
        switch message.role {
        case .user:
            HStack {
                Spacer(minLength: 40)
                Text(message.text)
                    .font(.system(size: 12.5))
                    .foregroundStyle(Theme.foreground)
                    .textSelection(.enabled)
                    .padding(.horizontal, 10)
                    .padding(.vertical, 6)
                    .background(
                        RoundedRectangle(cornerRadius: 12, style: .continuous)
                            .fill(Theme.foreground.opacity(0.08))
                    )
            }
        case .agent:
            HStack(alignment: .top, spacing: 7) {
                ToolIconView(command: command, size: 13)
                    .frame(width: 13, height: 13)
                    .padding(.top, 2)
                Text(Self.capped(message.text))
                    .font(.system(size: 12.5))
                    .foregroundStyle(Theme.foreground)
                    .textSelection(.enabled)
                    .frame(maxWidth: .infinity, alignment: .leading)
            }
        }
    }

    static func capped(_ text: String) -> String {
        guard text.count > messageCharacterCap else { return text }
        return "…" + text.suffix(messageCharacterCap)
    }
}

/// The message field and send button. ⏎ sends, ⇧⏎ adds a line, Esc goes
/// back.
private struct MascotComposer: View {
    @ObservedObject var model: MascotPopoverModel
    let item: GlobalActivityMenuItem

    private var draft: String { model.draft(for: item) }
    private var lines: Int { min(5, max(1, draft.components(separatedBy: "\n").count)) }

    var body: some View {
        HStack(alignment: .bottom, spacing: 6) {
            MascotComposerField(
                text: Binding(get: { model.draft(for: item) }, set: { model.setDraft($0, for: item) }),
                model: model
            )
            .frame(height: CGFloat(lines) * 16 + 12)
            .overlay(alignment: .topLeading) {
                if draft.isEmpty {
                    Text("Message \(item.session.title)")
                        .font(.system(size: 12.5))
                        .foregroundStyle(Theme.mutedForeground.opacity(0.8))
                        .lineLimit(1)
                        .padding(.leading, 10)
                        .padding(.top, 6)
                        .allowsHitTesting(false)
                }
            }
            .background(
                RoundedRectangle(cornerRadius: 10, style: .continuous)
                    .fill(Theme.foreground.opacity(0.06))
            )
            .overlay(
                RoundedRectangle(cornerRadius: 10, style: .continuous)
                    .strokeBorder(Theme.foreground.opacity(0.12))
            )
            Button { model.actions.send() } label: {
                AppIconView(icon: .arrowUp, size: 12, weight: .bold)
                    .foregroundStyle(draft.isEmpty ? Theme.mutedForeground : Color.white)
                    .frame(width: 28, height: 28)
                    .background(Circle().fill(draft.isEmpty ? Theme.foreground.opacity(0.08) : Color.accentColor))
            }
            .buttonStyle(.plain)
            .compatFocusEffectDisabled()
            .disabled(draft.trimmingCharacters(in: .whitespacesAndNewlines).isEmpty)
            .help("Send (⏎)")
            .accessibilityLabel("Send")
        }
    }
}

/// A plain multi-line NSTextView: SwiftUI's field can't tell ⏎ from ⇧⏎.
/// It reports focus so the popover stays open while typing, and registers
/// itself so the presenter can focus it.
private struct MascotComposerField: NSViewRepresentable {
    @Binding var text: String
    let model: MascotPopoverModel

    func makeCoordinator() -> Coordinator { Coordinator(self) }

    func makeNSView(context: Context) -> NSScrollView {
        let scroll = NSScrollView()
        scroll.drawsBackground = false
        scroll.hasVerticalScroller = false
        scroll.borderType = .noBorder
        let textView = MascotComposerTextView()
        textView.delegate = context.coordinator
        textView.isRichText = false
        textView.allowsUndo = true
        textView.drawsBackground = false
        textView.font = .systemFont(ofSize: 12.5)
        textView.textColor = .labelColor
        textView.textContainerInset = NSSize(width: 6, height: 6)
        textView.isAutomaticQuoteSubstitutionEnabled = false
        textView.isAutomaticDashSubstitutionEnabled = false
        textView.isVerticallyResizable = true
        textView.autoresizingMask = [.width]
        textView.textContainer?.widthTracksTextView = true
        textView.string = text
        textView.setAccessibilityLabel("Message")
        scroll.documentView = textView
        model.composerTextView = textView
        return scroll
    }

    func updateNSView(_ scroll: NSScrollView, context: Context) {
        context.coordinator.parent = self
        guard let textView = scroll.documentView as? MascotComposerTextView else { return }
        textView.onFocus = { focused in model.composerFocusChanged(focused) }
        textView.onEscape = { model.actions.escape() }
        if textView.string != text { textView.string = text }
        model.composerTextView = textView
    }

    final class Coordinator: NSObject, NSTextViewDelegate {
        var parent: MascotComposerField

        init(_ parent: MascotComposerField) { self.parent = parent }

        func textDidChange(_ notification: Notification) {
            guard let textView = notification.object as? NSTextView else { return }
            parent.text = textView.string
        }

        func textView(_ textView: NSTextView, doCommandBy selector: Selector) -> Bool {
            switch selector {
            case #selector(NSResponder.insertNewline(_:)):
                if NSApp.currentEvent?.modifierFlags.contains(.shift) == true {
                    textView.insertNewlineIgnoringFieldEditor(nil)
                } else {
                    MainActor.assumeIsolated { parent.model.actions.send() }
                }
                return true
            case #selector(NSResponder.cancelOperation(_:)):
                MainActor.assumeIsolated { parent.model.actions.escape() }
                return true
            default:
                return false
            }
        }
    }
}

final class MascotComposerTextView: NSTextView {
    var onFocus: (Bool) -> Void = { _ in }
    var onEscape: () -> Void = {}

    override func acceptsFirstMouse(for _: NSEvent?) -> Bool { true }

    override func becomeFirstResponder() -> Bool {
        let became = super.becomeFirstResponder()
        if became { onFocus(true) }
        return became
    }

    override func resignFirstResponder() -> Bool {
        let resigned = super.resignFirstResponder()
        if resigned { onFocus(false) }
        return resigned
    }
}

/// Settings ▸ Appearance ▸ Window.
struct MascotSettingsSection: View {
    @ObservedObject var preferences = MascotPreferences.shared

    var body: some View {
        Section {
            SettingsToggleRow(
                "Show mascot when Unpeel is in the background",
                subtitle: "Hover it to see what agents are doing. Click it to talk to one.",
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
