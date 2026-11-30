import AppKit
import Combine
import SwiftUI
import XCTest
@testable import UnpeelNative

/// TerminalArea's `terminalMount`, minus the warm pane host (Ghostty cannot
/// attach headless): the shown Session's validated group through the real
/// `TerminalPaneContainer`, remounting exactly when the app would.
private struct PaneMount: View {
    @ObservedObject var store: UnpeelStore
    let cache: SurfaceCache

    var body: some View {
        if let shownID = store.selectedSessionID,
           let session = store.displaySessionsByID[shownID] {
            let group = store.validatedPaneGroup(containingSession: shownID)
            let representative = group?.representativeSessionID
                .flatMap { store.displaySessionsByID[$0] } ?? session
            var entries: [String: SessionEntry] = [:]
            let _ = group?.sessionIDs.forEach { entries[$0] = store.displaySessionsByID[$0] }
            TerminalPaneContainer(
                store: store, cache: cache,
                representative: representative,
                group: group,
                entries: group == nil ? [session.id: session] : entries,
                frameBackground: { _ in Theme.terminalBackgroundNSColor }
            )
            .id("term:\(store.selectedHostScope.paneScopeID):" + representative.id)
            .padding(8)
            .padding(.leading, 240)  // the sidebar
        } else {
            Color.clear
        }
    }
}

/// "The side panel opens and closes really fast after I resize the window a
/// lot": the real store + PaneLayoutController + the shipping RootView in an
/// offscreen (never ordered) window, resized across the PANE-7 threshold many
/// times, then the panel opened via ⌘D, + and a drop. Every published change
/// is recorded; the panel must stay open, shown and side by side while wide.
@MainActor
final class SidePanelFlashReproTests: XCTestCase {
    private var window: NSWindow?
    private var host: NSView?

    override func tearDown() async throws {
        TerminalPaneContainer.terminalStandInForSnapshots = nil
        window?.contentView = nil
        window?.close()
        window = nil
        try await super.tearDown()
    }

    private func makeStore() throws -> UnpeelStore {
        let env = ProcessInfo.processInfo.environment
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Side panel flash repro needs a private UNPEEL_HOME")
        }
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        let controllerHome = URL(fileURLWithPath: home)
            .appendingPathComponent("flash-\(UUID().uuidString)", isDirectory: true)
        try FileManager.default.createDirectory(at: controllerHome, withIntermediateDirectories: true)
        addTeardownBlock { try? FileManager.default.removeItem(at: controllerHome) }
        let store = UnpeelStore(
            paneLayoutController: PaneLayoutController(controllerHome: controllerHome),
            deferInitialScan: true
        )
        let project = Project(
            id: "p1", name: "flash", path: home,
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )
        let sessions = ["main", "a", "b", "other"].enumerated().map { index, id in
            SessionEntry(
                id: id, projectID: "p1", label: id,
                command: "", createdAt: Int64(index), status: .idle
            )
        }
        store.setSessionsForTesting(projects: [project], sessions: sessions, selectedSessionID: "main")
        return store
    }

    /// What the user sees for the shown session, one line per change.
    private struct Seen: Equatable, CustomStringConvertible {
        var tabs = 0
        var hidden = false
        var forced = false
        var expanded = false
        var zoomedMain = false
        var active = "-"
        var description: String {
            "tabs=\(tabs) hidden=\(hidden) forced=\(forced) expanded=\(expanded) zoomedMain=\(zoomedMain) active=\(active)"
        }
        /// The side panel is visible beside main.
        var panelVisible: Bool { tabs > 0 && !hidden && !expanded }
    }

    private func seen(_ store: UnpeelStore) -> Seen {
        guard let group = store.paneLayoutState.group(containingSession: "main") else { return Seen() }
        let zoomed = store.zoomedTerminalPane
        return Seen(
            tabs: group.tabs.count,
            hidden: group.sidePanelHidden,
            forced: store.isSidePanelWidthForced,
            expanded: store.isTerminalPaneExpanded,
            zoomedMain: zoomed?.groupID == group.id && zoomed?.paneID == group.representativePaneID,
            active: store.activeTerminalPane.map {
                $0.paneID == group.representativePaneID ? "main" : "tab"
            } ?? "nil"
        )
    }

    private func mount(_ store: UnpeelStore, width: CGFloat) {
        TerminalPaneContainer.terminalStandInForSnapshots = { _ in
            AnyView(Color(nsColor: Theme.terminalBackgroundNSColor))
        }
        let size = NSSize(width: width, height: 700)
        let view = NSHostingView(rootView: PaneMount(store: store, cache: SurfaceCache()))
        view.frame = NSRect(origin: .zero, size: size)
        let window = NSWindow(
            contentRect: NSRect(origin: .zero, size: size),
            styleMask: [.borderless], backing: .buffered, defer: false
        )
        window.isReleasedWhenClosed = false
        window.contentView = view
        XCTAssertFalse(window.isVisible)
        self.window = window
        host = view
        pump()
    }

    private func resize(_ width: CGFloat) {
        guard let window, let host else { return }
        window.setContentSize(NSSize(width: width, height: 700))
        host.frame = NSRect(origin: .zero, size: NSSize(width: width, height: 700))
        host.layoutSubtreeIfNeeded()
        RunLoop.main.run(until: Date().addingTimeInterval(0.005))
    }

    private func pump(_ seconds: TimeInterval = 0.3) {
        let end = Date().addingTimeInterval(seconds)
        while Date() < end {
            host?.layoutSubtreeIfNeeded()
            RunLoop.main.run(until: Date().addingTimeInterval(0.02))
        }
    }

    func testThePanelStaysOpenAfterManyResizes() throws {
        let store = try makeStore()
        var timeline: [String] = []
        var bag = Set<AnyCancellable>()
        let t0 = Date()
        func note(_ why: String) {
            timeline.append(String(format: "%6.0f ms ", Date().timeIntervalSince(t0) * 1000)
                + "\(why): \(seen(store))")
        }
        let controller = store.paneLayoutController
        controller.$paneAreaTooNarrow.dropFirst().sink { narrow in
            DispatchQueue.main.async { note("pane area narrow=\(narrow)") }
        }.store(in: &bag)
        controller.$zoomedPane.dropFirst().sink { _ in
            DispatchQueue.main.async { note("user zoom") }
        }.store(in: &bag)
        controller.$state.dropFirst().sink { _ in
            DispatchQueue.main.async { note("layout") }
        }.store(in: &bag)

        mount(store, width: 1500)

        // Each way of opening, after a long resize storm with the panel
        // open (and closed) crossing the threshold, including zero-width
        // and jittery frames and a detour to another session while narrow.
        let opens: [(String, () -> Void)] = [
            ("⌘D", { store.openPaneLauncher() }),
            ("+", { store.openPaneLauncher() }),
            ("drop", { store.splitTerminal(with: "a", near: .groupEdge(.right)) }),
            ("⌘D again", { store.openPaneLauncher() }),
        ]
        for (round, (how, open)) in opens.enumerated() {
            note("round \(round) storm")
            if round > 0 { store.openPaneLauncher(); pump(0.1) }
            for width in [1500, 900, 700, 0, 1400, 1100, 980, 960, 1000, 940, 1200, 600, 1500] {
                resize(CGFloat(width))
            }
            // Narrow, then another session, then wide, then back.
            resize(700)
            pump(0.1)
            store.selectedSessionID = "other"
            pump(0.1)
            resize(1500)
            pump(0.1)
            store.selectedSessionID = "main"
            pump(0.1)
            // Close the panel so the open below creates it again.
            if let group = store.paneLayoutState.group(containingSession: "main") {
                store.closeTerminalPaneGroup(group.id)
            }
            for width in [1500, 650, 1500, 640, 1500] { resize(CGFloat(width)) }
            pump(0.2)
            XCTAssertNil(store.paneLayoutState.group(containingSession: "main"), how)

            note("open via \(how)")
            open()
            // Watch it for a while: it must stay open, visible and side by side.
            var samples: [Seen] = []
            let end = Date().addingTimeInterval(1.2)
            while Date() < end {
                pump(0.03)
                samples.append(seen(store))
            }
            note("settled after \(how)")
            // The tab just opened keeps focus (its reveal was claimed).
            XCTAssertEqual(samples.last?.active, "tab", "focus after \(how)\n" + timeline.joined(separator: "\n"))
            let bad = samples.filter { !$0.panelVisible }
            XCTAssertTrue(
                bad.isEmpty,
                "panel not visible after \(how) at 1500 pt: \(bad.first.map(String.init(describing:)) ?? "")\n"
                    + timeline.joined(separator: "\n")
            )
        }
        print("side panel timeline:\n" + timeline.joined(separator: "\n"))
    }

    /// Narrow window: ⌘D, + and a drop must show the new tab (full width,
    /// since side by side does not fit) from the first frame on, never
    /// side by side for a frame and then main alone.
    func testOpeningInANarrowWindowShowsTheNewTab() throws {
        let store = try makeStore()
        mount(store, width: 900)   // pane area ~644 pt: too narrow for two columns
        var timeline: [String] = []
        let t0 = Date()
        let opens: [(String, () -> Void)] = [
            ("⌘D", { store.openPaneLauncher() }),
            ("drop", { store.splitTerminal(with: "a", near: .groupEdge(.right)) }),
        ]
        for (how, open) in opens {
            if let group = store.paneLayoutState.group(containingSession: "main") {
                store.closeTerminalPaneGroup(group.id)
            }
            pump(0.2)
            open()
            var samples: [Seen] = []
            let end = Date().addingTimeInterval(1)
            while Date() < end {
                samples.append(seen(store))
                timeline.append(String(format: "%6.0f ms %@: ", Date().timeIntervalSince(t0) * 1000, how)
                    + "\(samples.last!)")
                pump(0.03)
            }
            let bad = samples.filter {
                !($0.tabs > 0 && $0.expanded && !$0.zoomedMain && $0.active == "tab")
            }
            XCTAssertTrue(
                bad.isEmpty,
                "after \(how) in a narrow window the new tab must fill the area: "
                    + "\(bad.first.map(String.init(describing:)) ?? "")\n"
                    + timeline.suffix(8).joined(separator: "\n")
            )
        }
    }
}
