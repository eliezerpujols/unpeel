import AppKit
import SwiftUI

@MainActor
final class ComputerControlPill {
    struct Screen {
        let frame: NSRect
        let visibleFrame: NSRect

        @MainActor
        static var current: [Self] {
            NSScreen.screens.map { Self(frame: $0.frame, visibleFrame: $0.visibleFrame) }
        }
    }

    enum State {
        case controlling(ComputerControl.Activity)
        case paused

        var message: String {
            switch self {
            case let .controlling(activity): activity.message
            case .paused: "Computer use paused"
            }
        }

        var targetPoint: CGPoint? {
            if case let .controlling(activity) = self { return activity.targetPoint }
            return nil
        }

        var targetWindowBounds: CGRect? {
            if case let .controlling(activity) = self { return activity.targetWindowBounds }
            return nil
        }

        var paused: Bool {
            if case .paused = self { return true }
            return false
        }
    }

    private(set) var panel: NonactivatingPromptPanel?
    private let orderFront: (NSPanel) -> Void
    private var postingPointer = false
    private var paused = false

    init(orderFront: @escaping (NSPanel) -> Void = { $0.orderFrontRegardless() }) {
        self.orderFront = orderFront
    }

    func setPointerDelivery(_ posting: Bool) {
        postingPointer = posting
        panel?.ignoresMouseEvents = posting && !paused
    }

    func update(
        _ state: State?, screens: [Screen] = Screen.current, mouse: NSPoint = NSEvent.mouseLocation,
        setPaused: @escaping (Bool) -> Void
    ) {
        guard let state, let primary = screens.first else {
            panel?.dismiss()
            return
        }

        let screenTop = primary.frame.maxY
        let pointer = state.targetPoint.map { NSPoint(x: $0.x, y: screenTop - $0.y) }
        func screen(containing point: NSPoint) -> Screen? {
            screens.first { NSMouseInRect(point, $0.frame, false) }
        }
        let visible = (pointer.flatMap(screen(containing:))
            ?? Self.screen(overlapping: state.targetWindowBounds, screenTop: screenTop, screens: screens)
            ?? screen(containing: mouse)
            ?? primary).visibleFrame
        let pointToAvoid = state.paused ? mouse : pointer

        let panel = self.panel ?? NonactivatingPromptPanel()
        self.panel = panel
        paused = state.paused
        panel.ignoresMouseEvents = postingPointer && !paused
        panel.present(pill(state, maxWidth: visible.width, setPaused: setPaused), in: visible, orderFront: orderFront) { size in
            let inset = min(10, max(0, (visible.height - size.height) / 2))
            let top = visible.maxY - size.height - inset
            let bottom = visible.minY + inset
            let left = visible.midX - size.width / 2
            let topFrame = NSRect(x: left, y: top, width: size.width, height: size.height)
            let overlapsPointer = pointToAvoid.map { NSMouseInRect($0, topFrame, false) } ?? false
            return NSPoint(x: left, y: overlapsPointer ? bottom : top)
        }
    }

    private static func screen(overlapping bounds: CGRect?, screenTop: CGFloat, screens: [Screen]) -> Screen? {
        guard let bounds, !bounds.isEmpty, !bounds.isInfinite else { return nil }
        let window = NSRect(x: bounds.minX, y: screenTop - bounds.maxY, width: bounds.width, height: bounds.height)
        return screens.compactMap { screen -> (screen: Screen, area: CGFloat)? in
            let overlap = screen.frame.intersection(window)
            return overlap.isEmpty ? nil : (screen, overlap.width * overlap.height)
        }.max { $0.area < $1.area }?.screen
    }

    private func pill(_ state: State, maxWidth: CGFloat, setPaused: @escaping (Bool) -> Void) -> some View {
        HStack(spacing: 10) {
            AppIconView(icon: state.paused ? .pauseCircleFilled : .cursorClick)
                .foregroundStyle(.orange)
            Text(state.message)
                .font(.system(size: 13, weight: .semibold))
                .lineLimit(1)
                .frame(maxWidth: 390)
            Button(state.paused ? "Resume" : "Stop") { setPaused(!state.paused) }
                .controlSize(.small)
                .fixedSize()
        }
        .fixedSize(horizontal: false, vertical: true)
        .padding(.leading, 13)
        .padding(.trailing, 8)
        .padding(.vertical, 6)
        .background(.regularMaterial, in: Capsule())
        .overlay { Capsule().strokeBorder(.primary.opacity(0.14)) }
        .padding(4)
        .frame(maxWidth: maxWidth)
    }
}

struct ComputerControlRowMark: View {
    @ObservedObject private var control = ComputerControl.shared
    let sessionID: String
    let paneIDs: [String]

    var body: some View {
        if let activity = control.activity, activity.sessionID == sessionID || paneIDs.contains(activity.sessionID) {
            AppIconView(icon: .cursorClick, size: 11, weight: .semibold)
                .foregroundStyle(.orange)
                .help(activity.message)
                .accessibilityLabel(activity.message)
        }
    }
}
