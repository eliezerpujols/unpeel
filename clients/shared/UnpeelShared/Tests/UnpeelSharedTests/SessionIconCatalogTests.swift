import XCTest
@testable import UnpeelShared

final class SessionIconCatalogTests: XCTestCase {
    func testOnlyAUserSourcedKnownNameIsAPick() {
        XCTAssertEqual(UnpeelSessionIcon.userPick("leaf", source: "user"), .leaf)
        XCTAssertNil(UnpeelSessionIcon.userPick("leaf", source: nil), "automatic SESSION-ICONS-1 name")
        XCTAssertNil(UnpeelSessionIcon.userPick("leaf", source: "host"))
        XCTAssertNil(UnpeelSessionIcon.userPick("Leaf", source: "user"))
        XCTAssertNil(UnpeelSessionIcon.userPick(nil, source: "user"))
        XCTAssertNil(UnpeelSessionIcon(rawValue: UnpeelSessionIcon.agentResetValue),
                     "the reset value is never an icon")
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
