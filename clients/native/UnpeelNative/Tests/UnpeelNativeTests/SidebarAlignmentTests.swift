import AppKit
import SwiftUI
import UnpeelShared
import XCTest
@testable import UnpeelNative

/// SIDEBAR-ALIGN-1: a sidebar row's leading icon starts at its parent's
/// label x. Sessions line up under their folder's name at every depth (top
/// level, child groups, nested groups, worktrees, pinned), and sub-agents
/// under their creator's label. Measured from the real SidebarView,
/// rendered offscreen. Set UNPEEL_SIDEBAR_ALIGN_SNAPSHOT_DIR to also write
/// review renders.
@MainActor
final class SidebarAlignmentTests: XCTestCase {
    private struct Scene {
        let store: UnpeelStore
        /// Child row id → the anchor whose x its leading icon must match.
        let rules: [(child: SidebarAlignmentAnchor, parent: SidebarAlignmentAnchor, what: String)]
    }

    func testRowIconsStartAtTheirParentsLabel() throws {
        let env = ProcessInfo.processInfo.environment
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Sidebar alignment tests need a private UNPEEL_HOME")
        }
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        SidebarAlignmentProbe.isEnabled = true
        SelectionChipPaint.rendersFlatForSnapshots = true
        defer {
            SidebarAlignmentProbe.isEnabled = false
            SelectionChipPaint.rendersFlatForSnapshots = false
        }
        let scene = try makeScene(home: home)
        let outDir = env["UNPEEL_SIDEBAR_ALIGN_SNAPSHOT_DIR"].flatMap { $0.isEmpty ? nil : $0 }
        if let outDir {
            try FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
        }
        let label = env["UNPEEL_SIDEBAR_ALIGN_LABEL"].flatMap { $0.isEmpty ? nil : $0 } ?? "after"

        for width: CGFloat in [280, 196] {
            for (mode, name) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
                let size = NSSize(width: width, height: 520)
                let file = outDir.map { "\($0)/sidebar-align-\(label)-\(Int(width))-\(mode).png" }
                let xs = try render(scene.store, size: size, appearance: NSAppearance(named: name), to: file)
                for rule in scene.rules {
                    let child = try XCTUnwrap(xs[rule.child], "\(rule.what): no child anchor at \(width)pt")
                    let parent = try XCTUnwrap(xs[rule.parent], "\(rule.what): no parent anchor at \(width)pt")
                    if env["UNPEEL_SIDEBAR_ALIGN_REPORT"] != nil {
                        print("ALIGN \(Int(width)) \(mode) \(rule.what): icon \(child) label \(parent)")
                    }
                    if label == "after" {
                        XCTAssertEqual(child, parent, accuracy: 0.5,
                                       "\(rule.what) at \(Int(width))pt \(mode)")
                    }
                }
            }
        }
        scene.store.setSessionsForTesting(projects: [], sessions: [], selectedSessionID: nil, unreadSessionIDs: [])
        scene.store.setPinnedSessionsForTesting([])
    }

    // MARK: Scene

    private func makeScene(home: String) throws -> Scene {
        let root = URL(fileURLWithPath: home).appendingPathComponent("unpeel")
        let worktree = URL(fileURLWithPath: home).appendingPathComponent("unpeel-feature")
        for dir in [root, worktree] {
            try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
        }
        func project(_ id: String, _ name: String, path: URL, parent: String? = nil,
                     folder: Bool? = nil, branch: String? = nil) -> Project {
            Project(
                id: id, name: name, path: path.path,
                parentProjectID: parent, sortOrder: nil, isFolder: folder,
                worktreeBranch: branch, workspacesEnabled: nil, mcpBlocked: nil
            )
        }
        let projects = [
            project("p1", "unpeel", path: root),
            project("g1", "Research", path: root, parent: "p1", folder: true),
            project("g2", "Pricing", path: root, parent: "g1", folder: true),
            project("w1", "feature-x", path: worktree, parent: "p1", branch: "feature-x"),
        ]
        let now = Int64(Date().timeIntervalSince1970 * 1000)
        func session(_ id: String, _ label: String, _ command: String, _ status: SessionStatus,
                     in projectID: String, minutesAgo: Int64, icon: UnpeelSessionIcon? = nil,
                     spawnedBy: String? = nil, agents: [RemoteBackgroundAgent]? = nil) -> SessionEntry {
            var entry = SessionEntry(
                id: id, projectID: projectID, label: label, command: command,
                createdAt: now - minutesAgo * 60_000, status: status
            )
            entry.icon = icon?.rawValue
            entry.spawnedBy = spawnedBy
            entry.backgroundAgents = agents
            return entry
        }
        let explore = RemoteBackgroundAgent(id: "agent-explore", agentType: "Explore", startedAtUnixMs: now - 2 * 60_000)
        let sessions = [
            session("pinned", "Ship the release", "claude", .idle, in: "p1", minutesAgo: 5),
            session("parent", "Refactor the auth flow", "claude", .busy, in: "p1", minutesAgo: 60, agents: [explore]),
            session("helper", "Write migration tests", "codex", .busy, in: "p1", minutesAgo: 30, spawnedBy: "parent"),
            session("helper-2", "Review the API docs", "claude", .attention, in: "p1", minutesAgo: 20,
                    icon: .feather, spawnedBy: "helper"),
            session("shell", "Terminal", "", .idle, in: "p1", minutesAgo: 10),
            session("research", "Competitor notes", "codex", .idle, in: "g1", minutesAgo: 40),
            session("pricing", "Pricing pages", "claude", .idle, in: "g2", minutesAgo: 45, icon: .telescope),
            session("branch", "Fix flaky test", "codex", .busy, in: "w1", minutesAgo: 15),
        ]
        let store = UnpeelStore(deferInitialScan: true)
        store.expandedProjectIDs.formUnion(["p1", "g1", "g2", "w1"])
        for parent in ["parent", "helper"] {
            store.subagentPreferences.setCollapsed(false, parentID: parent)
        }
        store.setSessionsForTesting(projects: projects, sessions: sessions, selectedSessionID: "shell", unreadSessionIDs: [])
        store.setPinnedSessionsForTesting([
            PinnedSidebarSession(key: PinnedSidebarSession.key(forSessionID: "pinned"),
                                 projectID: "p1", sessionID: "pinned", pinnedAt: 1),
        ])
        XCTAssertTrue(store.isPinned(sessionID: "pinned", projectID: "p1"))
        func folder(_ session: String, _ folder: String, _ what: String)
            -> (SidebarAlignmentAnchor, SidebarAlignmentAnchor, String) {
            (.sessionSlot(session), .folderLabel(folder), what)
        }
        func nested(_ child: String, _ parent: String, _ what: String)
            -> (SidebarAlignmentAnchor, SidebarAlignmentAnchor, String) {
            (.sessionSlot(child), .sessionLabel(parent), what)
        }
        return Scene(store: store, rules: [
            folder("pinned", "p1", "pinned session under the project"),
            folder("parent", "p1", "session under the project"),
            folder("shell", "p1", "terminal under the project"),
            folder("research", "g1", "session under a child group"),
            folder("pricing", "g2", "session under a nested group"),
            folder("branch", "w1", "session under a worktree"),
            nested("helper", "parent", "sub-agent under its creator"),
            nested("helper-2", "helper", "sub-agent two levels down"),
            nested("agent-explore", "parent", "in-process agent under its creator"),
        ].map { (child: $0.0, parent: $0.1, what: $0.2) })
    }

    // MARK: Render

    private func render(
        _ store: UnpeelStore, size: NSSize, appearance: NSAppearance?, to path: String?
    ) throws -> [SidebarAlignmentAnchor: CGFloat] {
        var anchors: [SidebarAlignmentAnchor: CGRect] = [:]
        let view = ZStack {
            SidebarBackground()
            SidebarView(store: store, sessionDragController: SidebarSessionDragController())
        }
        .frame(width: size.width, height: size.height)
        .onPreferenceChange(SidebarAlignmentKey.self) { anchors = $0 }
        let host = NSHostingView(rootView: view)
        host.appearance = appearance
        host.frame = NSRect(origin: .zero, size: size)
        let window = NSWindow(
            contentRect: NSRect(origin: .zero, size: size),
            styleMask: [.borderless], backing: .buffered, defer: false
        )
        window.isReleasedWhenClosed = false
        window.appearance = appearance
        window.contentView = host
        XCTAssertFalse(window.isVisible)
        for _ in 0..<10 {
            host.layoutSubtreeIfNeeded()
            RunLoop.main.run(until: Date().addingTimeInterval(0.08))
        }
        host.layoutSubtreeIfNeeded()
        if let path {
            host.display()
            let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
            host.cacheDisplay(in: host.bounds, to: rep)
            let png = try XCTUnwrap(rep.representation(using: .png, properties: [:]))
            try png.write(to: URL(fileURLWithPath: path))
        }
        XCTAssertFalse(window.isVisible)
        window.contentView = nil
        window.close()
        return anchors.mapValues(\.minX)
    }
}
