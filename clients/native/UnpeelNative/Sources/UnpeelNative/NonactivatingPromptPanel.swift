import AppKit
import SwiftUI

/// Shared window presentation for the control pill and floating prompts.
final class NonactivatingPromptPanel: NSPanel {
    override var canBecomeKey: Bool { false }
    override var canBecomeMain: Bool { false }

    init() {
        super.init(contentRect: .zero, styleMask: [.borderless, .nonactivatingPanel], backing: .buffered, defer: true)
        isOpaque = false
        backgroundColor = .clear
        hasShadow = false
        animationBehavior = .none
        isFloatingPanel = true
        level = .floating
        hidesOnDeactivate = false
        isReleasedWhenClosed = false
        collectionBehavior = [.canJoinAllSpaces, .fullScreenAuxiliary, .transient, .ignoresCycle]
    }

    @discardableResult
    func present<Content: View>(
        _ root: Content, in visibleFrame: NSRect,
        orderFront: (NSPanel) -> Void = { $0.orderFrontRegardless() }, origin: (NSSize) -> NSPoint
    ) -> Bool {
        guard prepare(root, in: visibleFrame, origin: origin) else { return false }
        orderFront(self)
        return true
    }

    /// Resolve the entire frame before touching the live window. SwiftUI
    /// supplies the ideal size, and AppKit uses the frame we give it.
    func prepare<Content: View>(
        _ root: Content, in visibleFrame: NSRect, origin: (NSSize) -> NSPoint
    ) -> Bool {
        let content = NonactivatingPromptHostingView(rootView: root)
        let size = content.fittingSize
        guard size.width.isFinite, size.height.isFinite, size.width > 0, size.height > 0 else {
            dismiss()
            return false
        }
        let position = origin(size)
        let frame = NSRect(origin: position, size: size)
        guard position.x.isFinite, position.y.isFinite, visibleFrame.contains(frame) else {
            dismiss()
            return false
        }

        // With sizing handled here, attaching a new hosting view cannot
        // install window size constraints or resize a visible panel again.
        content.sizingOptions = []
        content.frame = NSRect(origin: .zero, size: size)
        NSAnimationContext.runAnimationGroup { context in
            context.duration = 0
            context.allowsImplicitAnimation = false
            setFrame(frame, display: false)
            contentView = content
            content.layoutSubtreeIfNeeded()
        }
        return true
    }

    func dismiss() {
        orderOut(nil)
        contentView = nil
    }
}

private final class NonactivatingPromptHostingView<Content: View>: NSHostingView<Content> {
    override func acceptsFirstMouse(for event: NSEvent?) -> Bool { true }
}
