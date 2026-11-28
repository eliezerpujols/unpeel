import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

final class ComputerPanelTests: XCTestCase {
    private let secondary = NSRect(x: -800, y: 100, width: 800, height: 600)

    @MainActor
    func testPromptHasItsFinalFrameAndClearBackgroundBeforeOrdering() {
        let panel = NonactivatingPromptPanel()
        XCTAssertFalse(panel.isVisible)

        for width in [160.0, 260.0] {
            let expected = NSRect(x: secondary.maxX - width - 16, y: 636, width: width, height: 48)
            XCTAssertTrue(panel.prepare(Color.red.frame(width: width, height: 48), in: secondary) { size in
                NSPoint(x: secondary.maxX - size.width - 16, y: secondary.maxY - size.height - 16)
            })
            XCTAssertEqual(panel.frame, expected)
            XCTAssertEqual(panel.contentView?.frame, NSRect(origin: .zero, size: expected.size))
            XCTAssertFalse(panel.isOpaque)
            XCTAssertEqual(panel.backgroundColor, .clear)
            XCTAssertFalse(panel.hasShadow)
            XCTAssertFalse(panel.isVisible)
        }
    }

    @MainActor
    func testPromptDiscardsStaleContentWhenItCannotFit() {
        let panel = NonactivatingPromptPanel()
        XCTAssertTrue(panel.prepare(Color.red.frame(width: 160, height: 48), in: secondary) { _ in
            secondary.origin
        })
        XCTAssertFalse(panel.prepare(Color.clear.frame(width: 0, height: 0), in: secondary) { _ in
            XCTFail("A zero-sized prompt should not be positioned")
            return secondary.origin
        })
        XCTAssertNil(panel.contentView)
        XCTAssertFalse(panel.isVisible)
        XCTAssertFalse(panel.prepare(Color.red.frame(width: 160, height: 48), in: secondary) { _ in .zero })
        XCTAssertNil(panel.contentView)
        XCTAssertFalse(panel.isVisible)
    }

    @MainActor
    func testKeyboardOnlyPillOrdersAtTopOfTargetWindowsScreen() throws {
        let primary = NSRect(x: 0, y: 0, width: 1000, height: 750)
        let screens = [primary, secondary].map { ComputerControlPill.Screen(frame: $0, visibleFrame: $0) }
        var orders: [NSRect] = []
        let pill = ComputerControlPill { orders.append($0.frame) }
        // The window spans both displays, with most of its area on the secondary.
        let activity = ComputerControl.Activity(
            sessionID: "id", sessionName: "Session", appName: "App", targetPoint: nil,
            targetWindowBounds: CGRect(x: -450, y: 100, width: 510, height: 400)
        )
        pill.update(.controlling(activity), screens: screens, mouse: CGPoint(x: 500, y: 500)) { _ in }

        let frame = try XCTUnwrap(orders.first)
        XCTAssertEqual(orders.count, 1)
        XCTAssertTrue(secondary.contains(frame))
        XCTAssertEqual(frame.midX, secondary.midX, accuracy: 1)
        XCTAssertEqual(frame.maxY, secondary.maxY - 10, accuracy: 1)
        XCTAssertGreaterThan(frame.width, 0)
        XCTAssertGreaterThan(frame.height, 0)
        XCTAssertGreaterThan(pill.panel?.contentView?.frame.width ?? 0, 0)
    }

    @MainActor
    func testKeyboardOnlyPillFallsBackToMouseThenPrimaryAndSkipsWithoutScreens() {
        let primary = NSRect(x: 0, y: 0, width: 1000, height: 750)
        let narrow = NSRect(x: -240, y: 100, width: 240, height: 600)
        let screens = [primary, narrow].map { ComputerControlPill.Screen(frame: $0, visibleFrame: $0) }
        var orders: [NSRect] = []
        let pill = ComputerControlPill { orders.append($0.frame) }
        let state = ComputerControlPill.State.controlling(.init(
            sessionID: "id", sessionName: String(repeating: "Long session name ", count: 20),
            appName: "App", targetPoint: nil
        ))
        pill.update(state, screens: screens, mouse: CGPoint(x: narrow.midX, y: narrow.maxY - 20)) { _ in }
        pill.update(state, screens: screens, mouse: CGPoint(x: -1_000_000, y: 0)) { _ in }
        pill.update(state, screens: [], mouse: .zero) { _ in }

        XCTAssertEqual(orders.count, 2)
        XCTAssertTrue(orders.first.map(narrow.contains) ?? false)
        XCTAssertEqual(orders.first?.maxY ?? 0, narrow.maxY - 10, accuracy: 1)
        XCTAssertTrue(orders.dropFirst().first.map(primary.contains) ?? false)
        XCTAssertNil(pill.panel?.contentView)
    }

    @MainActor
    func testGhostCursorStartsAtItsDestinationWithImageAndClearBackground() throws {
        let primary = NSRect(x: 0, y: 0, width: 1000, height: 750)
        let point = CGPoint(x: -300, y: 180)
        let frame = try XCTUnwrap(ComputerGhostCursor.frame(at: point, on: [primary, secondary]))
        XCTAssertEqual(frame, NSRect(x: -300, y: 548, width: 24, height: 24))
        let panel = ComputerGhostCursor.makePanel(frame: frame)
        XCTAssertEqual(panel.frame, frame)
        XCTAssertEqual(panel.contentView?.frame, NSRect(origin: .zero, size: frame.size))
        XCTAssertNotNil((panel.contentView as? NSImageView)?.image)
        XCTAssertFalse(panel.isOpaque)
        XCTAssertEqual(panel.backgroundColor, .clear)
        XCTAssertFalse(panel.hasShadow)
        XCTAssertFalse(panel.isVisible)
        XCTAssertTrue(panel.ignoresMouseEvents)
        XCTAssertTrue(panel.styleMask.contains(.nonactivatingPanel))
        XCTAssertFalse(panel.canBecomeKey)
        XCTAssertFalse(panel.canBecomeMain)

        XCTAssertNil(ComputerGhostCursor.frame(at: point, on: [primary]))
        XCTAssertNil(ComputerGhostCursor.frame(at: point, on: []))
    }
}
