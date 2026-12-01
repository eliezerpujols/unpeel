import AppKit
import SwiftUI
import UnpeelShared
import XCTest
@testable import UnpeelNative

/// Offscreen review renders of session icons in the real SidebarView.
/// Opt-in: set UNPEEL_SESSION_ICON_SNAPSHOT_DIR and a private UNPEEL_HOME.
/// Nothing is ever ordered on screen.
@MainActor
final class SessionIconSnapshotHarnessTests: XCTestCase {
    func testRenderSessionIconSidebar() throws {
        let env = ProcessInfo.processInfo.environment
        guard let outDir = env["UNPEEL_SESSION_ICON_SNAPSHOT_DIR"], !outDir.isEmpty else {
            throw XCTSkip("Set UNPEEL_SESSION_ICON_SNAPSHOT_DIR to render session icon snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Session icon snapshots need a private UNPEEL_HOME")
        }
        try FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        SelectionChipPaint.rendersFlatForSnapshots = true
        defer { SelectionChipPaint.rendersFlatForSnapshots = false }

        let folder = URL(fileURLWithPath: home).appendingPathComponent("unpeel")
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let store = UnpeelStore(deferInitialScan: true)
        let project = Project(
            id: "p1", name: "unpeel", path: folder.path,
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )
        let now = Int64(Date().timeIntervalSince1970 * 1000)
        func session(
            _ id: String, _ label: String, _ command: String, _ status: SessionStatus,
            icon: UnpeelSessionIcon? = nil, minutesAgo: Int64,
            spawnedBy: String? = nil, agents: [RemoteBackgroundAgent]? = nil
        ) -> SessionEntry {
            var entry = SessionEntry(
                id: id, projectID: "p1", label: label, command: command,
                createdAt: now - minutesAgo * 60_000, status: status
            )
            entry.icon = icon?.rawValue
            entry.spawnedBy = spawnedBy
            entry.backgroundAgents = agents
            return entry
        }
        // Agent icons by default; "Research pricing pages" has a user pick
        // (custom icon on the left, the agent glyph stays on the right).
        let mixed = [
            session("refactor", "Refactor the auth flow", "claude", .busy, minutesAgo: 70),
            session("blocked", "Approve the migration", "codex", .attention, minutesAgo: 50),
            session("done", "Release notes for 0.9", "claude", .idle, minutesAgo: 40),
            session("research", "Research pricing pages", "codex", .idle, icon: .telescope, minutesAgo: 30),
            session("shell", "Terminal", "", .idle, minutesAgo: 20),
            session("tests", "Flaky test hunt", "codex", .busy, minutesAgo: 10),
        ]
        let quiet = mixed.map { entry -> SessionEntry in
            var entry = entry
            entry.status = .idle
            return entry
        }
        let explore = RemoteBackgroundAgent(id: "agent-explore", agentType: "Explore", startedAtUnixMs: now - 2 * 60_000)
        let nested = [
            session("parent", "Refactor the auth flow", "claude", .busy, minutesAgo: 60, agents: [explore]),
            session("helper-tests", "Write migration tests", "codex", .busy,
                    minutesAgo: 30, spawnedBy: "parent"),
            session("helper-docs", "Review the API docs", "claude", .attention, icon: .feather,
                    minutesAgo: 20, spawnedBy: "parent"),
            session("release", "Release notes for 0.9", "codex", .idle, minutesAgo: 90),
        ]

        store.expandedProjectIDs.insert("p1")
        store.subagentPreferences.setCollapsed(false, parentID: "parent")
        let scenes: [(name: String, sessions: [SessionEntry], unread: Set<String>, width: CGFloat, height: CGFloat)] = [
            ("sidebar", mixed, ["done"], 280, 330),
            ("no-activity", quiet, [], 280, 330),
            ("subagents", nested, ["release"], 280, 290),
        ]
        for (mode, name) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
            let appearance = NSAppearance(named: name)
            for scene in scenes {
                store.setSessionsForTesting(
                    projects: [project], sessions: scene.sessions,
                    selectedSessionID: "tests", unreadSessionIDs: scene.unread
                )
                for id in scene.unread {
                    XCTAssertTrue(store.sessionIsUnread(id), "seeded unread \(id)")
                }
                let size = NSSize(width: scene.width, height: scene.height)
                let view = ZStack {
                    SidebarBackground()
                    SidebarView(store: store, sessionDragController: SidebarSessionDragController())
                }
                .frame(width: size.width, height: size.height)
                try render(view, size: size, appearance: appearance,
                           to: "\(outDir)/session-icons-\(scene.name)-\(mode).png")
                for id in scene.unread {
                    XCTAssertTrue(store.sessionIsUnread(id), "still unread after render \(id)")
                }
            }
            // The picker as its popover shows it.
            for (variant, current) in [("agent", SessionIconChoice.agent), ("custom", .custom(.lighthouse))] {
                let pickerSize = NSSize(width: 236, height: 286)
                let picker = SessionIconPicker(current: current, agentCommand: "claude") { _ in }
                    .frame(width: pickerSize.width, height: pickerSize.height)
                    .background(Color(nsColor: .windowBackgroundColor))
                try render(picker, size: pickerSize, appearance: appearance,
                           to: "\(outDir)/session-icons-picker-\(variant)-\(mode).png")
            }
        }
        store.setSessionsForTesting(projects: [], sessions: [], selectedSessionID: nil, unreadSessionIDs: [])
    }

    private func render<V: View>(
        _ view: V, size: NSSize, appearance: NSAppearance?, to path: String
    ) throws {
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
        host.display()
        let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
        host.cacheDisplay(in: host.bounds, to: rep)
        let png = try XCTUnwrap(rep.representation(using: .png, properties: [:]))
        try png.write(to: URL(fileURLWithPath: path))
        XCTAssertFalse(window.isVisible)
        window.contentView = nil
        window.close()
    }
}
