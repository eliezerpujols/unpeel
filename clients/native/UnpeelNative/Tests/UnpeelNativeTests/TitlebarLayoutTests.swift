import XCTest
@testable import UnpeelNative

/// The titlebar never overlaps: from widths alone, `TitlebarLayout` drops
/// the title, then the pin, the activity menu and "+", never the sidebar
/// toggle, and a hidden item needs extra room to come back.
final class TitlebarLayoutTests: XCTestCase {
    /// Sidebar collapsed (all four buttons): the leading group ends at
    /// 80 + 4×28 + 3×4 = 204. "unpeel" is ~50 wide; Open-in + chevron +
    /// inset ~90.
    private func metrics(_ width: CGFloat, title: CGFloat? = 50) -> TitlebarLayout.Metrics {
        TitlebarLayout.Metrics(
            windowWidth: width,
            leadingInset: 80,
            items: [.sidebarToggle, .activity, .pin, .newSession],
            titleWidth: title,
            trailingWidth: 90
        )
    }

    private func visible(_ v: TitlebarLayout.Visibility) -> [String] {
        (v.showsTitle ? ["title"] : [])
            + TitlebarItem.allCases.filter(v.shows).map { "\($0)" }
    }

    func testWidthsToVisibleItems() {
        let all = ["title", "sidebarToggle", "activity", "pin", "newSession"]
        XCTAssertEqual(visible(TitlebarLayout.resolve(metrics(1200))), all)
        // Title needs (W − 50)/2 ≥ 204 + 8 → W ≥ 474.
        XCTAssertEqual(visible(TitlebarLayout.resolve(metrics(474))), all)
        XCTAssertEqual(visible(TitlebarLayout.resolve(metrics(473))),
                       ["sidebarToggle", "activity", "pin", "newSession"])
        // Buttons alone need 204 + 8 ≤ W − 90 → W ≥ 302.
        XCTAssertEqual(visible(TitlebarLayout.resolve(metrics(301))),
                       ["sidebarToggle", "activity", "newSession"])
        XCTAssertEqual(visible(TitlebarLayout.resolve(metrics(269))),
                       ["sidebarToggle", "newSession"])
        XCTAssertEqual(visible(TitlebarLayout.resolve(metrics(237))), ["sidebarToggle"])
        // The sidebar toggle always stays.
        XCTAssertEqual(visible(TitlebarLayout.resolve(metrics(120))), ["sidebarToggle"])
    }

    func testNoTitleStripKeepsEveryButtonThatFits() {
        var m = metrics(600, title: nil)
        m.items = [.sidebarToggle, .activity, .pin]
        // Sidebar open: no title strip, nothing to drop at this width.
        XCTAssertTrue(TitlebarLayout.resolve(m).hiddenItems.isEmpty)
        // Narrow with no title: buttons still drop in order.
        m.windowWidth = 250  // 80 + 3×28 + 8 + 8 = 180 > 160; without pin 148 fits
        XCTAssertEqual(TitlebarLayout.resolve(m).hiddenItems, [.pin])
        XCTAssertTrue(TitlebarLayout.resolve(metrics(0)).hiddenItems.isEmpty, "unmeasured shows all")
    }

    func testNothingEverOverlapsAtAnyWidth() {
        var previous: TitlebarLayout.Visibility?
        for width in stride(from: 1400, through: 100, by: -1) {
            let m = metrics(CGFloat(width))
            let v = TitlebarLayout.resolve(m, previous: previous)
            previous = v
            let shown = m.items.filter(v.shows)
            let left = TitlebarLayout.leadingEdge(m, showing: shown)
            let right = m.windowWidth - m.trailingWidth
            guard shown.count > 1 || v.showsTitle else { continue }  // toggle only: nothing left to drop
            if v.showsTitle {
                XCTAssertLessThanOrEqual(left, (m.windowWidth - 50) / 2, "width \(width)")
                XCTAssertLessThanOrEqual((m.windowWidth + 50) / 2, right, "width \(width)")
            } else {
                XCTAssertLessThanOrEqual(left, right, "width \(width)")
            }
        }
    }

    func testHysteresisKeepsALiveResizeFromFlickering() {
        // Shrink just past the title threshold: hidden.
        let hidden = TitlebarLayout.resolve(metrics(473), previous: TitlebarLayout.Visibility())
        XCTAssertFalse(hidden.showsTitle)
        // Growing a little does not bring it back yet…
        XCTAssertFalse(TitlebarLayout.resolve(metrics(480), previous: hidden).showsTitle)
        XCTAssertFalse(TitlebarLayout.resolve(metrics(505), previous: hidden).showsTitle)
        // …only past the threshold plus the hysteresis (2 × 16 for a
        // centered title: 474 + 32).
        XCTAssertTrue(TitlebarLayout.resolve(metrics(506), previous: hidden).showsTitle)

        // Jitter of a few points around a threshold changes it at most once.
        var previous = TitlebarLayout.resolve(metrics(476))
        var changes = 0
        for width in [473, 476, 472, 477, 471, 478, 473, 475] {
            let next = TitlebarLayout.resolve(metrics(CGFloat(width)), previous: previous)
            if next != previous { changes += 1 }
            previous = next
        }
        XCTAssertEqual(changes, 1)

        // Same for a button: pin hidden below 302 returns only at 318.
        let noPin = TitlebarLayout.resolve(metrics(300), previous: hidden)
        XCTAssertFalse(noPin.shows(.pin))
        XCTAssertFalse(TitlebarLayout.resolve(metrics(317), previous: noPin).shows(.pin))
        XCTAssertTrue(TitlebarLayout.resolve(metrics(318), previous: noPin).shows(.pin))
    }
}
