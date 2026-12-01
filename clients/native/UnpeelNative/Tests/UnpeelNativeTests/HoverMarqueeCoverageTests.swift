import XCTest
@testable import UnpeelNative

/// The hover marquee scrolls a title only when the hover actions really hide
/// part of it — a short title that stays fully visible must not move.
final class HoverMarqueeCoverageTests: XCTestCase {
    func testShortTitleFarFromTheActionsIsNotCovered() {
        // Region 200pt, actions + fade cover the last 40pt, title ends at 90.
        XCTAssertEqual(
            HoverMarqueeSessionTitle.coveredWidth(
                obscuredTrailing: 40, regionWidth: 200, titleMaxX: 90
            ),
            0
        )
    }

    func testTitleRunningUnderTheActionsIsCoveredByTheOverlap() {
        XCTAssertEqual(
            HoverMarqueeSessionTitle.coveredWidth(
                obscuredTrailing: 40, regionWidth: 200, titleMaxX: 180
            ),
            20
        )
        // A truncated title fills the region: fully covered.
        XCTAssertEqual(
            HoverMarqueeSessionTitle.coveredWidth(
                obscuredTrailing: 40, regionWidth: 200, titleMaxX: 200
            ),
            40
        )
    }

    func testNoActionsOrUnknownRegion() {
        XCTAssertEqual(
            HoverMarqueeSessionTitle.coveredWidth(
                obscuredTrailing: 0, regionWidth: 200, titleMaxX: 200
            ),
            0
        )
        XCTAssertEqual(
            HoverMarqueeSessionTitle.coveredWidth(
                obscuredTrailing: 40, regionWidth: 0, titleMaxX: 50
            ),
            40
        )
    }
}
