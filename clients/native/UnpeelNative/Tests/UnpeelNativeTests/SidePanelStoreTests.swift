import AppKit
import XCTest
@testable import UnpeelNative

/// The side panel's store verbs (open a picker tab, close a tab, hide/show,
/// cycle tabs, Close Side Panel) through a real `UnpeelStore`. The store
/// reads its state dir at init, so this suite only runs under a private
/// `UNPEEL_HOME` (never `~/.unpeel`); it skips otherwise.
@MainActor
final class SidePanelStoreTests: XCTestCase {
    private func makeStore() throws -> UnpeelStore {
        let env = ProcessInfo.processInfo.environment
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Side panel store tests need a private UNPEEL_HOME")
        }
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        let controllerHome = URL(fileURLWithPath: home)
            .appendingPathComponent("side-panel-\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: controllerHome, withIntermediateDirectories: true)
        addTeardownBlock { try? FileManager.default.removeItem(at: controllerHome) }
        let store = UnpeelStore(
            paneLayoutController: PaneLayoutController(controllerHome: controllerHome),
            deferInitialScan: true
        )
        let project = Project(
            id: "p1", name: "launch-plan", path: home,
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )
        let sessions = ["main", "a", "b"].enumerated().map { index, id in
            SessionEntry(
                id: id, projectID: "p1", label: id,
                command: "", createdAt: Int64(index), status: .idle
            )
        }
        store.setSessionsForTesting(projects: [project], sessions: sessions, selectedSessionID: "main")
        return store
    }

    private func addTabs(_ store: UnpeelStore, _ ids: [String]) throws -> [PaneLocation] {
        try ids.map { id in
            try store.paneLayoutController.mutate { try $0.insertTab(id, beside: "main") }
        }
    }

    func testOpenPaneLauncherAddsOnePickerTabAndReusesIt() throws {
        let store = try makeStore()
        XCTAssertTrue(store.canOpenPaneLauncher())
        store.openPaneLauncher()
        let group = try XCTUnwrap(store.paneLayoutState.group(containingSession: "main"))
        XCTAssertTrue(group.isSideTabs)
        XCTAssertEqual(group.mainPane?.content.sessionID, "main")
        XCTAssertEqual(group.tabs.count, 1)
        XCTAssertTrue(group.activeTab?.content.isLauncher == true)
        // A second ⌘D selects the open picker instead of adding another.
        store.openPaneLauncher()
        XCTAssertEqual(store.paneLayoutState.group(id: group.id)?.tabs.count, 1)
    }

    func testCloseTabKeepsTheSessionAsASidebarRow() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a", "b"])
        XCTAssertEqual(store.activePaneMemberSessionIDs, ["a", "b"])

        store.detachTerminalPane(tabs[1].paneID)
        let group = try XCTUnwrap(store.paneLayoutState.group(id: tabs[0].groupID))
        XCTAssertEqual(group.tabs.compactMap(\.content.sessionID), ["a"])
        XCTAssertEqual(group.activeTabPaneID, tabs[0].paneID)
        // "b" is back in the sidebar, still a live Session.
        XCTAssertEqual(store.activePaneMemberSessionIDs, ["a"])
        XCTAssertNotNil(store.displaySessionsByID["b"])

        // Closing the last tab hides the panel: the group dissolves.
        store.detachTerminalPane(tabs[0].paneID)
        XCTAssertNil(store.paneLayoutState.group(containingSession: "main"))
        XCTAssertTrue(store.activePaneMemberSessionIDs.isEmpty)
        XCTAssertNotNil(store.displaySessionsByID["a"])
    }

    func testCloseSidePanelReleasesEveryTab() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a", "b"])
        store.closeTerminalPaneGroup(tabs[0].groupID)
        XCTAssertTrue(store.paneLayoutState.groups.isEmpty)
        XCTAssertEqual(Set(store.displaySessionsByID.keys), ["main", "a", "b"])
    }

    func testHideShowAndCycleTabs() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a", "b"])
        let groupID = tabs[0].groupID
        XCTAssertEqual(store.paneLayoutState.group(id: groupID)?.activeTabPaneID, tabs[1].paneID)

        store.selectAdjacentSideTab(1)   // wraps to the first tab
        XCTAssertEqual(store.paneLayoutState.group(id: groupID)?.activeTabPaneID, tabs[0].paneID)
        store.selectAdjacentSideTab(-1)
        XCTAssertEqual(store.paneLayoutState.group(id: groupID)?.activeTabPaneID, tabs[1].paneID)

        store.toggleSidePanel()
        XCTAssertEqual(store.paneLayoutState.group(id: groupID)?.sidePanelHidden, true)
        // Hidden keeps the tabs (and their Sessions) in the group.
        XCTAssertEqual(store.activePaneMemberSessionIDs, ["a", "b"])
        store.toggleSidePanel()
        XCTAssertEqual(store.paneLayoutState.group(id: groupID)?.sidePanelHidden, false)
        XCTAssertEqual(store.paneLayoutState.group(id: groupID)?.activeTabPaneID, tabs[1].paneID)
    }

    func testDroppingADraggedSessionAddsASidePanelTab() throws {
        let store = try makeStore()
        XCTAssertTrue(store.canSplitTerminal(with: "a"))
        store.splitTerminal(with: "a", near: .groupEdge(.right))
        let first = try XCTUnwrap(store.paneLayoutState.group(containingSession: "main"))
        XCTAssertEqual(first.mainPane?.content.sessionID, "main")
        XCTAssertEqual(first.tabs.compactMap(\.content.sessionID), ["a"])

        // A second drop onto the panel adds another tab and selects it.
        store.splitTerminal(with: "b", near: .groupEdge(.right))
        let group = try XCTUnwrap(store.paneLayoutState.group(id: first.id))
        XCTAssertEqual(group.mainPane?.content.sessionID, "main")
        XCTAssertEqual(group.tabs.compactMap(\.content.sessionID), ["a", "b"])
        XCTAssertEqual(group.activeTab?.content.sessionID, "b")
        XCTAssertTrue(group.root.leaves.allSatisfy {
            group.root.spatialNeighbor(of: $0.id, direction: .down) == nil
        })
    }
}
