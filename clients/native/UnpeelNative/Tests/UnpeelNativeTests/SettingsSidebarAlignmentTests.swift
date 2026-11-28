import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Every Settings sidebar row shares one centered icon column and one label
/// edge: Back, the workspace picker, and each tab. Measured from real
/// layout (offscreen, never ordered), not from the metric constants.
@MainActor
final class SettingsSidebarAlignmentTests: XCTestCase {
    func testPickerBackAndTabsShareTheIconColumnAndLabelEdge() throws {
        var frames: [String: CGRect] = [:]
        let tabs = SettingsTab.visibleCases(computerUseControllable: true)
        let list = VStack(alignment: .leading, spacing: SettingsSidebarMetrics.rowSpacing) {
            SettingsNavRow(title: "Back", leadingIcon: .back, isActive: false, action: {})
            SettingsScopePickerLabel(name: "Personal", tint: .blue)
            ForEach(SettingsTabGroup.allCases) { group in
                SettingsNavSectionHeader(title: group.title)
                ForEach(tabs.filter { $0.group == group }) { tab in
                    SettingsNavRow(
                        title: tab.title, leadingIcon: tab.icon,
                        isActive: tab == .appearance, action: {}
                    )
                }
            }
        }
        .padding(.horizontal, SettingsSidebarMetrics.outerInset)
        .frame(width: 250)
        .fixedSize(horizontal: false, vertical: true)
        .coordinateSpace(name: SettingsNavRowFramesKey.space)
        .onPreferenceChange(SettingsNavRowFramesKey.self) { frames = $0 }

        let host = NSHostingView(rootView: list)
        host.frame = NSRect(x: 0, y: 0, width: 250, height: 900)
        host.layoutSubtreeIfNeeded()
        RunLoop.main.run(until: Date().addingTimeInterval(0.05))
        host.layoutSubtreeIfNeeded()

        let names = ["Back", "Workspace"] + tabs.map(\.title)
        for name in names {
            XCTAssertNotNil(frames["\(name).icon"], "\(name) icon not measured")
            XCTAssertNotNil(frames["\(name).label"], "\(name) label not measured")
        }
        let iconCenter = try XCTUnwrap(frames["Back.icon"]).midX
        let labelX = try XCTUnwrap(frames["Back.label"]).minX
        for name in names {
            let icon = try XCTUnwrap(frames["\(name).icon"])
            let label = try XCTUnwrap(frames["\(name).label"])
            XCTAssertEqual(icon.midX, iconCenter, accuracy: 0.5, "\(name) icon column")
            XCTAssertEqual(icon.width, SettingsSidebarMetrics.iconColumn, accuracy: 0.5, "\(name) icon width")
            XCTAssertEqual(label.minX, labelX, accuracy: 0.5, "\(name) label edge")
        }
        XCTAssertEqual(
            labelX,
            SettingsSidebarMetrics.outerInset + SettingsSidebarMetrics.labelX,
            accuracy: 0.5
        )
    }
}
