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

    // MARK: Expanded view

    func testExpandShowsEveryTabAndTheSameChordCollapsesToTheRememberedWidth() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a", "b"])
        let groupID = tabs[0].groupID
        try store.paneLayoutController.mutate {
            try $0.resizeSplit(in: groupID, at: PaneSplitPath(), ratio: 0.64)
        }
        store.selectSideTab(tabs[0].paneID)

        store.toggleTerminalPaneZoom()   // ⇧⌘↩ on the active tab
        XCTAssertTrue(store.isTerminalPaneExpanded)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, tabs[0].paneID)

        // Switching to the main tab inside the expanded view stays expanded.
        let mainID = try XCTUnwrap(store.paneLayoutState.group(id: groupID)?.mainPane?.id)
        store.selectExpandedPane(mainID)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, mainID)
        // ...and to another side tab, which becomes the panel's selected tab.
        store.selectExpandedPane(tabs[1].paneID)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, tabs[1].paneID)
        XCTAssertEqual(store.paneLayoutState.group(id: groupID)?.activeTabPaneID, tabs[1].paneID)

        // The same chord collapses, whichever tab is showing.
        store.toggleTerminalPaneZoom()
        XCTAssertFalse(store.isTerminalPaneExpanded)
        XCTAssertNil(store.zoomedTerminalPane)
        let group = try XCTUnwrap(store.paneLayoutState.group(id: groupID))
        XCTAssertFalse(group.sidePanelHidden)
        XCTAssertEqual(try XCTUnwrap(group.mainShare), 0.64, accuracy: 1e-9)
        XCTAssertEqual(group.activeTabPaneID, tabs[1].paneID)
    }

    func testCollapsingAnExpandedMainPaneShowsAHiddenPanelAgain() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a"])
        store.setSidePanelHidden(true)
        // Hiding focuses main; ⇧⌘↩ now expands the main pane.
        store.toggleTerminalPaneZoom()
        let mainID = try XCTUnwrap(store.paneLayoutState.group(id: tabs[0].groupID)?.mainPane?.id)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, mainID)
        store.collapseExpandedPane()
        XCTAssertNil(store.zoomedTerminalPane)
        XCTAssertEqual(store.paneLayoutState.group(id: tabs[0].groupID)?.sidePanelHidden, false)
    }

    func testTheMainTabCannotBeClosedOrDetachedFromTheStrip() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a"])
        let group = try XCTUnwrap(store.paneLayoutState.group(id: tabs[0].groupID))
        let mainID = try XCTUnwrap(group.mainPane?.id)
        store.toggleTerminalPaneZoom()
        store.selectExpandedPane(mainID)

        store.closeSideTab(mainID)
        let after = try XCTUnwrap(store.paneLayoutState.group(id: group.id))
        XCTAssertEqual(after.mainPane?.content.sessionID, "main")
        XCTAssertEqual(after.tabs.compactMap(\.content.sessionID), ["a"])
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, mainID)

        // A real tab still closes through the same verb.
        store.closeSideTab(tabs[0].paneID)
        XCTAssertNil(store.paneLayoutState.group(containingSession: "main"))
    }

    // MARK: Width-forced expanded view (narrow windows)

    private func layoutFileBytes(_ store: UnpeelStore) -> Data? {
        try? Data(contentsOf: store.paneLayoutController.fileURL)
    }

    func testANarrowAreaShowsTheExpandedViewWithoutTouchingTheSavedLayout() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a", "b"])
        let groupID = tabs[0].groupID
        try store.paneLayoutController.mutate {
            try $0.resizeSplit(in: groupID, at: PaneSplitPath(), ratio: 0.64)
        }
        let savedState = store.paneLayoutState
        let mainID = try XCTUnwrap(savedState.group(id: groupID)?.mainPane?.id)
        store.setActiveTerminalPane(groupID: groupID, paneID: mainID, sessionID: "main")

        store.noteSidePanelAreaWidth(700)
        XCTAssertTrue(store.isSidePanelWidthForced)
        XCTAssertTrue(store.isTerminalPaneExpanded)
        // Whichever pane had focus fills the area: main here.
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, mainID)
        // The collapse verb and the chord do nothing while forced.
        store.collapseExpandedPane()
        store.toggleTerminalPaneZoom()
        XCTAssertTrue(store.isTerminalPaneExpanded)

        // Tabs in the strip and ⌃Tab keep working inside the forced view.
        store.selectExpandedPane(tabs[0].paneID)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, tabs[0].paneID)
        store.selectAdjacentSideTab(1)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, tabs[1].paneID)
        XCTAssertTrue(store.isTerminalPaneExpanded)

        // Within the hysteresis band: still expanded; past it: side by side.
        store.noteSidePanelAreaWidth(895)
        XCTAssertTrue(store.isTerminalPaneExpanded)
        store.noteSidePanelAreaWidth(905)
        XCTAssertFalse(store.isSidePanelWidthForced)
        XCTAssertFalse(store.isTerminalPaneExpanded)

        // View state only: the layout (main share, tabs, hidden flag) and
        // its file never changed, apart from the tab selection the user made.
        let after = try XCTUnwrap(store.paneLayoutState.group(id: groupID))
        XCTAssertEqual(try XCTUnwrap(after.mainShare), 0.64, accuracy: 1e-9)
        XCTAssertFalse(after.sidePanelHidden)
        XCTAssertEqual(after.panes.map(\.id), savedState.group(id: groupID)?.panes.map(\.id))
        XCTAssertNil(store.paneLayoutController.zoomedPane, "forcing never writes the user zoom")
    }

    func testForcingAloneNeverWritesTheLayoutFile() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a"])
        let before = layoutFileBytes(store)
        let state = store.paneLayoutState
        store.noteSidePanelAreaWidth(600)
        store.noteSidePanelAreaWidth(1200)
        XCTAssertEqual(layoutFileBytes(store), before)
        XCTAssertEqual(store.paneLayoutState, state)
    }

    func testAManualExpandStaysExpandedAfterWidening() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a"])
        let groupID = tabs[0].groupID
        store.noteSidePanelAreaWidth(1200)
        store.selectSideTab(tabs[0].paneID)
        store.toggleTerminalPaneZoom()   // the user expands
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, tabs[0].paneID)

        store.noteSidePanelAreaWidth(600)
        XCTAssertTrue(store.isTerminalPaneExpanded)
        store.noteSidePanelAreaWidth(1200)
        // Widening ends only the forced view; the user's expand remains.
        XCTAssertTrue(store.isTerminalPaneExpanded)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, tabs[0].paneID)
    }

    func testAHiddenPanelIsNeverForced() throws {
        let store = try makeStore()
        let tabs = try addTabs(store, ["a"])
        store.setSidePanelHidden(true)
        store.noteSidePanelAreaWidth(500)
        XCTAssertFalse(store.isSidePanelWidthForced)
        XCTAssertFalse(store.isTerminalPaneExpanded)
    }

    // MARK: Opening a panel in a narrow window (the "flash")

    func testOpeningInANarrowAreaShowsTheNewTabExpandedFromTheStart() throws {
        let store = try makeStore()
        // Measured with no panel open: the window is already narrow.
        store.noteSidePanelAreaWidth(640)
        XCTAssertFalse(store.isSidePanelWidthForced, "nothing to force without a panel")

        // ⌘D / +: the picker tab fills the area, not main.
        store.openPaneLauncher()
        let group = try XCTUnwrap(store.paneLayoutState.group(containingSession: "main"))
        let picker = try XCTUnwrap(group.activeTab)
        XCTAssertTrue(store.isSidePanelWidthForced)
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, picker.id)
        XCTAssertFalse(group.sidePanelHidden)

        // A drop: the dropped session's tab fills the area.
        store.closeTerminalPaneGroup(group.id)
        store.splitTerminal(with: "a", near: .groupEdge(.right))
        let dropped = try XCTUnwrap(store.paneLayoutState.group(containingSession: "main"))
        XCTAssertEqual(store.zoomedTerminalPane?.paneID, dropped.activeTab?.id)
        XCTAssertEqual(dropped.activeTab?.content.sessionID, "a")

        // Widening shows main and the panel side by side.
        store.noteSidePanelAreaWidth(1200)
        XCTAssertFalse(store.isTerminalPaneExpanded)
        XCTAssertEqual(store.paneLayoutState.group(id: dropped.id)?.tabs.count, 1)
    }

    func testWidthIsOneWindowFactNotKeptPerClosedGroup() throws {
        let store = try makeStore()
        let first = try addTabs(store, ["a"])[0]
        store.noteSidePanelAreaWidth(600)
        XCTAssertTrue(store.isSidePanelWidthForced)
        store.closeTerminalPaneGroup(first.groupID)
        // Widened while no panel was open: the next panel is side by side.
        store.noteSidePanelAreaWidth(1300)
        store.openPaneLauncher()
        XCTAssertFalse(store.isSidePanelWidthForced)
        XCTAssertFalse(store.isTerminalPaneExpanded)
        // An unmeasured (zero) frame never flips it.
        store.noteSidePanelAreaWidth(0)
        XCTAssertFalse(store.isSidePanelWidthForced)
    }
}
