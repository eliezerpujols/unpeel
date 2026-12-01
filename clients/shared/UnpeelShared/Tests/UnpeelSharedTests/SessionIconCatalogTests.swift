import XCTest
@testable import UnpeelShared

final class SessionIconCatalogTests: XCTestCase {
    /// Same vectors as unpeel-core `the_id_fallback_is_stable_and_pinned_for_swift`.
    func testFallbackMatchesTheHost() {
        XCTAssertEqual(UnpeelSessionIcon.fallback(for: ""), .bicycle)
        XCTAssertEqual(UnpeelSessionIcon.fallback(for: "s-1"), .crown)
        XCTAssertEqual(
            UnpeelSessionIcon.fallback(for: "7f3c2a90-1d2e-4b5f-9a61-0c8e2f4d6b13"), .umbrella
        )
        XCTAssertEqual(UnpeelSessionIcon.fallback(for: "ünïcode"), .pizza)
    }

    func testResolveAcceptsOnlyKnownNames() {
        XCTAssertEqual(UnpeelSessionIcon.resolve("leaf", sessionID: "s-1"), .leaf)
        XCTAssertEqual(UnpeelSessionIcon.resolve("Leaf", sessionID: "s-1"), .crown)
        XCTAssertEqual(UnpeelSessionIcon.resolve(nil, sessionID: "s-1"), .crown)
    }

    func testEverySessionIconHasTemplateArtwork() {
        XCTAssertTrue((24...40).contains(UnpeelSessionIcon.allCases.count))
        for icon in UnpeelSessionIcon.allCases {
            XCTAssertTrue(icon.svgSource.hasPrefix("<svg"), icon.rawValue)
            XCTAssertTrue(icon.svgSource.contains("stroke=\"#FFFFFF\""), icon.rawValue)
            XCTAssertFalse(icon.displayName.isEmpty)
        }
    }
}
