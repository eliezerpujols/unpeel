import Foundation
import XCTest
@testable import UnpeelNative

/// Pure hit-test rules for Session-drag drop targets, in AppKit window
/// coordinates (y-up: PaneEdge.up is the maxY side).
final class TerminalPaneDropTargetTests: XCTestCase {
    private let content = NSRect(x: 100, y: 0, width: 800, height: 600)

    private func resolve(
        _ point: NSPoint,
        panes: [(paneID: String, isSolo: Bool, rect: NSRect)]
    ) -> PaneDropTarget? {
        SidebarSessionDragController.dropTarget(
            at: point, contentRect: content, panes: panes
        )
    }

    func testOnlyTheRightBandIsAnEdgeTarget() {
        let pane = (paneID: "p1", isSolo: false, rect: content)
        XCTAssertEqual(
            resolve(NSPoint(x: 890, y: 300), panes: [pane]), .groupEdge(.right)
        )
        // No down split: the old left/top/bottom bands are gone.
        XCTAssertNil(resolve(NSPoint(x: 110, y: 300), panes: [pane]))
        XCTAssertNil(resolve(NSPoint(x: 300, y: 590), panes: [pane]))
        XCTAssertNil(resolve(NSPoint(x: 300, y: 10), panes: [pane]))
    }

    func testDroppingOnTheSidePanelOrMainRightHalfAddsATab() {
        let main = (paneID: "main", isSolo: false, rect: NSRect(x: 100, y: 0, width: 440, height: 600))
        let tab = (paneID: "tab", isSolo: false, rect: NSRect(x: 548, y: 0, width: 352, height: 600))
        let panes = [main, tab]
        // Anywhere over the side panel, including its top and bottom.
        for point in [NSPoint(x: 560, y: 300), NSPoint(x: 700, y: 590), NSPoint(x: 700, y: 10)] {
            XCTAssertEqual(resolve(point, panes: panes), .groupEdge(.right), "\(point)")
        }
        // The main pane: right half adds a tab; left half and its top/bottom
        // edges never split.
        XCTAssertEqual(resolve(NSPoint(x: 400, y: 300), panes: panes), .groupEdge(.right))
        XCTAssertNil(resolve(NSPoint(x: 200, y: 300), panes: panes))
        XCTAssertNil(resolve(NSPoint(x: 200, y: 590), panes: panes))
        XCTAssertNil(resolve(NSPoint(x: 200, y: 10), panes: panes))
    }

    func testNoDropTargetEverSplitsDownOrUp() {
        let main = (paneID: "main", isSolo: false, rect: NSRect(x: 100, y: 0, width: 440, height: 600))
        let tab = (paneID: "tab", isSolo: false, rect: NSRect(x: 548, y: 0, width: 352, height: 600))
        let solo = (paneID: "solo:s1", isSolo: true, rect: content)
        for panes in [[main, tab], [solo], []] {
            for x in stride(from: 101, to: 900, by: 37) {
                for y in stride(from: 1, to: 600, by: 29) {
                    let target = resolve(NSPoint(x: CGFloat(x), y: CGFloat(y)), panes: panes)
                    XCTAssertTrue(target == nil || target == .groupEdge(.right), "\(x),\(y) → \(String(describing: target))")
                }
            }
        }
    }

    func testSoloPaneRightHalfOpensTheSidePanel() {
        let solo = (paneID: "solo:s1", isSolo: true, rect: NSRect(x: 200, y: 100, width: 400, height: 400))
        XCTAssertEqual(resolve(NSPoint(x: 500, y: 120), panes: [solo]), .groupEdge(.right))
        XCTAssertNil(resolve(NSPoint(x: 220, y: 300), panes: [solo]))
    }

    func testOutsideContentRectIsNil() {
        XCTAssertNil(resolve(NSPoint(x: 50, y: 300), panes: []))
        XCTAssertNil(
            resolve(
                NSPoint(x: 500, y: 300),
                panes: [(
                    paneID: "p1",
                    isSolo: false,
                    rect: NSRect(x: 200, y: 100, width: 100, height: 100)
                )]
            )
        )
    }

    func testEmptyProjectSidebarPinTargetIsTopTrailingSquare() {
        let rect = SidebarSessionDragController.projectSidebarPinTargetRect(
            in: content
        )
        XCTAssertEqual(rect.width, 76)
        XCTAssertEqual(rect.height, 76)
        XCTAssertEqual(rect.maxY, content.maxY - 12)
        XCTAssertEqual(rect.maxX, content.maxX - 4)
        XCTAssertTrue(
            SidebarSessionDragController.isProjectSidebarPinTarget(
                at: NSPoint(x: rect.midX, y: rect.midY),
                contentRect: content,
                trailingEdgeX: content.maxX + 6,
                projectSidebarIsOpen: false,
                canPin: true
            )
        )
        XCTAssertTrue(
            SidebarSessionDragController.isProjectSidebarPinTarget(
                at: NSPoint(x: content.maxX + 5, y: content.maxY - 1),
                contentRect: content,
                trailingEdgeX: content.maxX + 6,
                projectSidebarIsOpen: false,
                canPin: true
            ),
            "a straight drag to the literal right edge reaches the inset square"
        )
        XCTAssertTrue(
            SidebarSessionDragController.isProjectSidebarPinTarget(
                at: NSPoint(x: content.maxX + 20, y: content.midY),
                contentRect: content,
                trailingEdgeX: content.maxX,
                projectSidebarIsOpen: false,
                canPin: true
            ),
            "the sticky field tolerates a decisive throw just past the edge"
        )
        XCTAssertFalse(
            SidebarSessionDragController.isProjectSidebarPinTarget(
                at: NSPoint(x: content.maxX + 25, y: content.midY),
                contentRect: content,
                trailingEdgeX: content.maxX,
                projectSidebarIsOpen: false,
                canPin: true
            ),
            "the edge overshoot remains bounded"
        )
    }

    func testProjectSidebarPinTargetRequiresClosedPanelAndPinnableSession() {
        let rect = SidebarSessionDragController.projectSidebarPinTargetRect(
            in: content
        )
        let point = NSPoint(x: rect.midX, y: rect.midY)
        for (isOpen, canPin) in [
            (true, true),
            (false, false),
        ] {
            XCTAssertFalse(
                SidebarSessionDragController.isProjectSidebarPinTarget(
                    at: point,
                    contentRect: content,
                    trailingEdgeX: content.maxX + 6,
                    projectSidebarIsOpen: isOpen,
                    canPin: canPin
                )
            )
        }
        XCTAssertFalse(
            SidebarSessionDragController.isProjectSidebarPinTarget(
                at: NSPoint(x: content.midX, y: content.midY),
                contentRect: content,
                trailingEdgeX: content.maxX + 6,
                projectSidebarIsOpen: false,
                canPin: true
            )
        )
    }

    func testProjectSidebarPinHoverExpandsToPersistedPaneFootprint() {
        let sidebarWidth: CGFloat = 340
        let preview = SidebarSessionDragController.projectSidebarPinPreviewRect(
            in: content,
            projectSidebarWidth: sidebarWidth
        )
        XCTAssertEqual(preview.width, sidebarWidth - Theme.surfaceInset * 2)
        XCTAssertEqual(preview.minY, content.minY)
        XCTAssertEqual(preview.maxY, content.maxY)
        XCTAssertEqual(preview.maxX, content.maxX)

        // This point is well left of both the compact square and edge runway.
        // It becomes sticky only after the square has expanded, preventing
        // the full-sidebar preview from collapsing under the pointer.
        let point = NSPoint(x: preview.minX + 4, y: preview.midY)
        XCTAssertFalse(
            SidebarSessionDragController.isProjectSidebarPinTarget(
                at: point,
                contentRect: content,
                trailingEdgeX: content.maxX,
                projectSidebarIsOpen: false,
                canPin: true,
                projectSidebarWidth: sidebarWidth,
                targetWasExpanded: false
            )
        )
        XCTAssertTrue(
            SidebarSessionDragController.isProjectSidebarPinTarget(
                at: point,
                contentRect: content,
                trailingEdgeX: content.maxX,
                projectSidebarIsOpen: false,
                canPin: true,
                projectSidebarWidth: sidebarWidth,
                targetWasExpanded: true
            )
        )
    }

    func testProjectSidebarPinIndicatorLeansTowardCursorWithoutMovingCard() {
        let target = NSRect(x: 400, y: 400, width: 76, height: 76)
        let belowRight = SidebarSessionDragController.projectSidebarPinSquareLean(
            cursor: NSPoint(x: 520, y: 320),
            targetRect: target
        )
        XCTAssertGreaterThan(belowRight.width, 0)
        XCTAssertGreaterThan(belowRight.height, 0)
        XCTAssertLessThanOrEqual(hypot(belowRight.width, belowRight.height), 10.001)
        XCTAssertEqual(
            SidebarSessionDragController.projectSidebarPinSquareLean(
                cursor: NSPoint(x: target.midX, y: target.midY),
                targetRect: target
            ),
            .zero
        )
    }

    func testPreviewTakesTheSidePanelFootprint() {
        // The renderer reserves its 8pt divider; the panel gets its share.
        XCTAssertEqual(
            TerminalPaneDropPreviewGeometry.sidePanelExtent(totalExtent: 808, panelShare: 0.5), 400
        )
        XCTAssertEqual(
            TerminalPaneDropPreviewGeometry.sidePanelExtent(totalExtent: 1008, panelShare: 0.25), 250
        )
        XCTAssertEqual(
            TerminalPaneDropPreviewGeometry.sidePanelExtent(totalExtent: 4, panelShare: 0.5), 0
        )
    }

    func testPreviewInsetKeepsItsFinalPaneFootprint() {
        XCTAssertEqual(
            TerminalPaneDropPreviewGeometry.insetHighlightExtent(
                for: 400
            ) + TerminalPaneDropPreviewGeometry.previewInset * 2,
            400
        )
    }
}
