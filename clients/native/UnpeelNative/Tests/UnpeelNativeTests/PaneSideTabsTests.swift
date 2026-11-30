import AppKit
import Foundation
import XCTest
@testable import UnpeelNative

/// Main pane + tabbed side panel: the read migration of saved free-form
/// layouts and the durable tab state, through the real controller file.
@MainActor
final class PaneSideTabsTests: XCTestCase {
    private func pid(_ n: Int) -> String {
        String(format: "00000000-0000-4000-8000-%012d", n)
    }

    private func leaf(_ n: Int) -> [String: Any] {
        ["pane": ["id": pid(n), "sessionID": "s\(n)"]]
    }

    private func split(_ direction: String, _ left: [String: Any], _ right: [String: Any], ratio: Double = 0.5) -> [String: Any] {
        ["split": ["direction": direction, "ratio": ratio, "left": left, "right": right]]
    }

    private func home() -> URL {
        let url = FileManager.default.temporaryDirectory
            .appendingPathComponent("side-tabs-\(UUID().uuidString)", isDirectory: true)
        try? FileManager.default.createDirectory(at: url, withIntermediateDirectories: true)
        addTeardownBlock { try? FileManager.default.removeItem(at: url) }
        return url
    }

    private func writeLegacyLayout(_ groups: [[String: Any]], in home: URL) throws {
        let file: [String: Any] = [
            "version": 1,
            "windows": ["main": ["local": ["version": 2, "groups": groups]]],
        ]
        try JSONSerialization.data(withJSONObject: file)
            .write(to: home.appendingPathComponent(PaneLayoutController.storageFileName))
    }

    func testSavedDownSplitGridAndEightLeafTreeMigrateWithoutLosingASession() throws {
        let home = home()
        let vertical = split("vertical", leaf(1), leaf(2), ratio: 0.7)
        let grid = split(
            "horizontal",
            split("vertical", leaf(11), leaf(13)),
            split("vertical", leaf(12), leaf(14))
        )
        let eight = split(
            "vertical",
            split("horizontal", leaf(21), split("horizontal", leaf(22), leaf(23))),
            split(
                "horizontal",
                split("vertical", leaf(24), leaf(25)),
                split("horizontal", leaf(26), split("vertical", leaf(27), leaf(28)))
            )
        )
        try writeLegacyLayout([
            ["id": "11111111-0000-4000-8000-000000000001", "representativePaneID": pid(1), "root": vertical],
            ["id": "11111111-0000-4000-8000-000000000002", "representativePaneID": pid(11), "root": grid],
            ["id": "11111111-0000-4000-8000-000000000003", "representativePaneID": pid(21), "root": eight],
        ], in: home)

        let controller = PaneLayoutController(controllerHome: home)
        let groups = controller.state.groups
        XCTAssertEqual(groups.count, 3)
        let expected: [(main: Int, tabs: [Int])] = [
            (1, [2]),
            (11, [12, 13, 14]),
            (21, [22, 23, 24, 26, 27, 25, 28]),
        ]
        for (group, want) in zip(groups, expected) {
            XCTAssertTrue(group.isSideTabs)
            XCTAssertEqual(group.mainPane?.content.sessionID, "s\(want.main)")
            XCTAssertEqual(group.tabs.compactMap(\.content.sessionID), want.tabs.map { "s\($0)" })
            XCTAssertEqual(group.activeTab?.id, pid(want.tabs[0]))
            // Every saved Session survives, nothing duplicated.
            XCTAssertEqual(Set(group.sessionIDs).count, want.tabs.count + 1)
            // Constrained shape: main on the left, a flat row of tabs.
            guard case let .split(root) = group.root, case .leaf = root.left else {
                return XCTFail("root is not main | tabs")
            }
            XCTAssertEqual(root.direction, .horizontal)
            XCTAssertTrue(group.root.leaves.allSatisfy { leaf in
                group.root.spatialNeighbor(of: leaf.id, direction: .down) == nil
            })
        }
    }

    func testMigrationIsWrittenBackOnTheNextChangeAndReadsTheSame() throws {
        let home = home()
        try writeLegacyLayout([
            ["id": "11111111-0000-4000-8000-000000000001", "representativePaneID": pid(1),
             "root": split("vertical", leaf(1), split("horizontal", leaf(2), leaf(3)))],
        ], in: home)
        let controller = PaneLayoutController(controllerHome: home)
        let groupID = try XCTUnwrap(controller.state.groups.first?.id)
        try controller.mutate { try $0.selectTab(pid(3)) }

        let reloaded = PaneLayoutController(controllerHome: home)
        let group = try XCTUnwrap(reloaded.state.group(id: groupID))
        XCTAssertEqual(group.sessionIDs, ["s1", "s2", "s3"])
        XCTAssertEqual(group.activeTabPaneID, pid(3))
    }

    func testTabsSelectionAndHiddenPanelPersistAcrossRelaunch() throws {
        let home = home()
        let controller = PaneLayoutController(controllerHome: home)
        let first = try controller.mutate { try $0.insertTab("agent", beside: "main") }
        let files = try controller.mutate { try $0.insertTab("shell", beside: "main") }
        XCTAssertEqual(files.groupID, first.groupID)
        try controller.mutate { try $0.selectTab(first.paneID) }
        try controller.mutate { try $0.setSidePanelHidden(true, groupID: first.groupID) }

        let reloaded = PaneLayoutController(controllerHome: home)
        let group = try XCTUnwrap(reloaded.state.group(id: first.groupID))
        XCTAssertEqual(group.mainPane?.content.sessionID, "main")
        XCTAssertEqual(group.tabs.compactMap(\.content.sessionID), ["agent", "shell"])
        XCTAssertEqual(group.activeTabPaneID, first.paneID)
        XCTAssertTrue(group.sidePanelHidden)
    }

    func testClosingATabReleasesItsSessionAndTheLastTabDissolvesTheGroup() throws {
        var state = PaneLayoutState()
        let a = try state.insertTab("a", beside: "main")
        let b = try state.insertTab("b", beside: "main")

        let closeB = try state.detachPane(b.paneID)
        XCTAssertEqual(closeB.releasedSessionIDs, ["b"])
        XCTAssertFalse(closeB.dissolved)
        XCTAssertEqual(state.group(id: a.groupID)?.activeTabPaneID, a.paneID)

        let closeA = try state.detachPane(a.paneID)
        XCTAssertTrue(closeA.dissolved)
        XCTAssertEqual(Set(closeA.releasedSessionIDs), ["main", "a"])
        XCTAssertTrue(state.groups.isEmpty)
    }

    func testCloseSidePanelReleasesEveryTabAndStopsNothing() throws {
        var state = PaneLayoutState()
        let a = try state.insertTab("a", beside: "main")
        _ = try state.insertTab("b", beside: "main")
        let change = try state.closeGroup(a.groupID)
        XCTAssertEqual(Set(change.releasedSessionIDs), ["main", "a", "b"])
        XCTAssertTrue(state.groups.isEmpty)
    }

    func testReloadingTheSameLayoutKeepsALivePickerAndFilesTab() throws {
        let home = home()
        let controller = PaneLayoutController(controllerHome: home)
        try controller.mutate { _ = try $0.insertTab("a", beside: "main") }
        let files = try controller.mutate { try $0.insertLauncherTab(projectID: "p", beside: "main") }
        try controller.mutate { try $0.bindLauncher(files.paneID, toFilesOf: "p") }
        let picker = try controller.mutate { try $0.insertLauncherTab(projectID: "p", beside: "main") }
        // Another frontend rewrites the same durable content.
        let url = home.appendingPathComponent(PaneLayoutController.storageFileName)
        let data = try Data(contentsOf: url)
        Thread.sleep(forTimeInterval: 0.02)
        try data.write(to: url)
        controller.reloadFromDisk()
        XCTAssertNotNil(controller.state.pane(id: picker.paneID))
        XCTAssertNotNil(controller.state.pane(id: files.paneID))
    }

    func testDurableProjectionNeverWritesAFilesLeafWhileAPickerIsOpen() throws {
        var state = PaneLayoutState()
        _ = try state.insertTab("a", beside: "main")
        let files = try state.insertLauncherTab(projectID: "p", beside: "main")
        try state.bindLauncher(files.paneID, toFilesOf: "p")
        _ = try state.insertLauncherTab(projectID: "p", beside: "main")
        let durable = try XCTUnwrap(DurablePaneLayout(state: state).groups.first)
        let restored = DurablePaneLayout(state: state).restoredState()
        XCTAssertEqual(restored.groups.first?.sessionIDs, ["main", "a"])
        XCTAssertFalse(String(describing: durable.root).contains("sessionID: \"\""))
    }

    func testMainShareSurvivesTabChanges() throws {
        var state = PaneLayoutState()
        let a = try state.insertTab("a", beside: "main")
        try state.resizeSplit(in: a.groupID, at: PaneSplitPath(), ratio: 0.62)
        let b = try state.insertTab("b", beside: "a")
        try state.detachPane(a.paneID)
        XCTAssertEqual(try XCTUnwrap(state.group(id: b.groupID)?.mainShare), 0.62, accuracy: 1e-9)
    }

    func testTabRowSharesWidthFairlyAndKeepsTheSelectedTabReadable() {
        let widths = { (ideals: [CGFloat], available: CGFloat, active: Int?) in
            SidePanelTabRowLayout.widths(
                ideals: ideals, available: available, activeIndex: active, spacing: 0
            )
        }
        // Everything fits: ideal widths.
        XCTAssertEqual(widths([80, 120, 60], 400, 1), [80, 120, 60])
        // Too tight: short chips keep their ideal, long ones share the rest.
        XCTAssertEqual(widths([60, 180, 180], 300, nil), [60, 120, 120])
        // The selected chip keeps its floor; the others split what is left.
        XCTAssertEqual(widths([150, 150, 150, 150], 240, 3), [48, 48, 48, 96])
        // Never below the chip minimum, never wider than offered when it can fit.
        let narrow = widths([150, 150, 150], 120, 0)
        XCTAssertEqual(narrow.reduce(0, +), 120, accuracy: 0.5)
        XCTAssertTrue(narrow.allSatisfy { $0 >= SidePanelTabRowLayout.chipMinimum })
    }

    func testSessionMenuHasSidePanelVerbsAndNoDownSplit() {
        let menu = NSMenu()
        AppDelegate.addPaneMenuItems(to: menu, target: nil)
        let items = menu.items.filter { !$0.isSeparatorItem }
        let titles = items.map(\.title)
        for gone in ["Split Pane Down", "Split Pane Right", "Focus Pane Up", "Focus Pane Down", "Equalize Splits"] {
            XCTAssertFalse(titles.contains(gone), gone)
        }
        func chord(_ item: NSMenuItem) -> String {
            let mods = item.keyEquivalentModifierMask.intersection([.command, .shift, .option, .control])
            return "\(mods.rawValue):\(item.keyEquivalent)"
        }
        let chords = Dictionary(uniqueKeysWithValues: items.filter { !$0.keyEquivalent.isEmpty }.map { (chord($0), $0.title) })
        // ⌘⇧D is gone; nothing claims it.
        XCTAssertNil(chords["\(NSEvent.ModifierFlags([.command, .shift]).rawValue):d"])
        XCTAssertNil(chords["\(NSEvent.ModifierFlags.command.rawValue):D"])
        XCTAssertEqual(chords["\(NSEvent.ModifierFlags.command.rawValue):d"], "New Side Panel Tab")
        XCTAssertEqual(chords["\(NSEvent.ModifierFlags.command.rawValue):j"], "Hide Side Panel")
        XCTAssertEqual(chords["\(NSEvent.ModifierFlags.control.rawValue):\t"], "Next Side Panel Tab")
        XCTAssertEqual(chords["\(NSEvent.ModifierFlags([.control, .shift]).rawValue):\t"], "Previous Side Panel Tab")
        XCTAssertTrue(titles.contains("Close Side Panel"))
        XCTAssertEqual(
            titles.filter { $0.hasPrefix("Focus Pane") }.sorted(),
            ["Focus Pane Left", "Focus Pane Right"]
        )
    }

    func testExpandedMainTabHasItsOwnMarkAndNoClose() throws {
        let entry = SessionEntry(
            id: "main", projectID: "p", label: "Plan the launch week",
            command: "codex", createdAt: 1, status: .idle
        )
        let tab = SidePanelTab.mainTab(paneID: "pane-main", entry: entry)
        XCTAssertFalse(tab.isClosable)
        XCTAssertEqual(tab.title, "Plan the launch week")
        XCTAssertEqual(tab.mark, .session(appID: nil, command: entry.presentationCommand))
        // Ordinary tabs keep their ×.
        XCTAssertTrue(SidePanelTab(id: "t", title: "zsh", mark: .files).isClosable)
    }

    func testExpandZoomIsSetDirectlyAndTogglesOff() {
        let controller = PaneLayoutController(controllerHome: home())
        controller.setZoom(groupID: "g", paneID: "main")
        XCTAssertEqual(controller.zoomedPane?.paneID, "main")
        controller.setZoom(groupID: "g", paneID: "tab")
        XCTAssertEqual(controller.zoomedPane?.paneID, "tab")
        controller.toggleZoom(groupID: "g", paneID: "tab")
        XCTAssertNil(controller.zoomedPane)
    }

    func testPickerTabHasNoMoreMenuButSessionsAndFilesDo() {
        XCTAssertFalse(TerminalPaneContainer.sidePanelShowsMoreMenu(for: .launcher(projectID: "p")))
        XCTAssertTrue(TerminalPaneContainer.sidePanelShowsMoreMenu(for: .session(id: "s")))
        XCTAssertTrue(TerminalPaneContainer.sidePanelShowsMoreMenu(
            for: .files(projectID: "p", folderPath: nil)
        ))
    }
}
