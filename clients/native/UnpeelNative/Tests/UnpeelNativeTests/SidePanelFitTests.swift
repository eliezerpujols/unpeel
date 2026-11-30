import XCTest
@testable import UnpeelNative

/// When the pane area is too narrow for main + side panel at ~80 columns
/// each, the expanded view is forced; hysteresis keeps a live resize from
/// flickering.
final class SidePanelFitTests: XCTestCase {
    func testThresholdAndHysteresis() {
        XCTAssertEqual(SidePanelFit.minimumWidth, 880)
        XCTAssertEqual(SidePanelFit.hysteresis, 24)
        // Side by side until the width drops below 880.
        XCTAssertFalse(SidePanelFit.forcesExpanded(width: 1200, wasForced: false))
        XCTAssertFalse(SidePanelFit.forcesExpanded(width: 880, wasForced: false))
        XCTAssertTrue(SidePanelFit.forcesExpanded(width: 879, wasForced: false))
        // Once forced, it stays forced up to 880 + 24.
        XCTAssertTrue(SidePanelFit.forcesExpanded(width: 890, wasForced: true))
        XCTAssertTrue(SidePanelFit.forcesExpanded(width: 903, wasForced: true))
        XCTAssertFalse(SidePanelFit.forcesExpanded(width: 904, wasForced: true))
        // Unmeasured keeps the previous answer.
        XCTAssertTrue(SidePanelFit.forcesExpanded(width: 0, wasForced: true))
        XCTAssertFalse(SidePanelFit.forcesExpanded(width: 0, wasForced: false))
    }

    func testDraggingAcrossTheThresholdChangesTheViewOncePerCrossing() {
        var forced = false
        var changes = 0
        for width in [900, 881, 879, 885, 878, 890, 900, 895, 903, 899] as [CGFloat] {
            let next = SidePanelFit.forcesExpanded(width: width, wasForced: forced)
            if next != forced { changes += 1 }
            forced = next
        }
        XCTAssertEqual(changes, 1, "jitter around 880 must not flicker")
        XCTAssertTrue(forced)
        XCTAssertFalse(SidePanelFit.forcesExpanded(width: 910, wasForced: forced))
    }
}
