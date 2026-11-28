import AppKit

@MainActor
final class ComputerGhostCursor {
    private final class Panel: NSPanel {
        override var canBecomeKey: Bool { false }
        override var canBecomeMain: Bool { false }
    }

    private var panel: NSPanel?
    private var dismiss: Task<Void, Never>?

    var windowID: CGWindowID? { panel.flatMap { CGWindowID(exactly: $0.windowNumber) } }

    func show(at point: CGPoint, over window: CGWindowID?) {
        guard let frame = Self.frame(at: point, on: NSScreen.screens.map(\.frame)) else {
            clear()
            return
        }
        dismiss?.cancel()
        let panel = self.panel ?? Self.makePanel(frame: frame)
        self.panel = panel
        let wasVisible = panel.isVisible
        if !wasVisible {
            panel.setFrameOrigin(frame.origin)
        }
        panel.alphaValue = 0.76
        if let window {
            panel.order(.above, relativeTo: Int(window))
        } else {
            panel.orderFrontRegardless()
        }
        if wasVisible {
            NSAnimationContext.runAnimationGroup { animation in
                animation.duration = 0.15
                panel.animator().setFrameOrigin(frame.origin)
            }
        }
        dismiss = Task { @MainActor [weak self, weak panel] in
            try? await Task.sleep(for: .milliseconds(310))
            guard !Task.isCancelled, let panel else { return }
            await NSAnimationContext.runAnimationGroup { animation in
                animation.duration = 0.22
                panel.animator().alphaValue = 0
            }
            guard !Task.isCancelled else { return }
            self?.clear()
        }
    }

    func clear() {
        dismiss?.cancel()
        dismiss = nil
        panel?.orderOut(nil)
    }

    static func frame(at point: CGPoint, on screens: [CGRect]) -> CGRect? {
        guard let primary = screens.first, point.x.isFinite, point.y.isFinite else { return nil }
        let anchor = CGPoint(x: point.x, y: primary.maxY - point.y)
        guard screens.contains(where: { NSMouseInRect(anchor, $0, false) }) else { return nil }
        return CGRect(x: anchor.x, y: anchor.y - 22, width: 24, height: 24)
    }

    static func makePanel(frame: CGRect) -> NSPanel {
        let panel = Panel(contentRect: frame, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: true)
        panel.isOpaque = false
        panel.backgroundColor = .clear
        panel.hasShadow = false
        panel.animationBehavior = .none
        panel.ignoresMouseEvents = true
        panel.hidesOnDeactivate = false
        panel.isExcludedFromWindowsMenu = true
        panel.collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .ignoresCycle]
        panel.sharingType = .none
        let image = NSImageView(frame: NSRect(origin: .zero, size: frame.size))
        image.image = AppIcon.cursor.tintedImage(.systemOrange, size: 18, weight: .semibold)
        panel.contentView = image
        return panel
    }
}
