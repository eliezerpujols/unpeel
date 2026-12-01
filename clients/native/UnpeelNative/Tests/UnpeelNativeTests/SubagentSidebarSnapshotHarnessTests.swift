import AppKit
import SwiftUI
import UnpeelShared
import XCTest
@testable import UnpeelNative

/// Offscreen review renders of sub-agent nesting in the real SidebarView.
/// Opt-in: set UNPEEL_SUBAGENT_SNAPSHOT_DIR and a private UNPEEL_HOME.
/// Nothing is ever ordered on screen.
@MainActor
final class SubagentSidebarSnapshotHarnessTests: XCTestCase {
    func testRenderSubagentSidebar() throws {
        let env = ProcessInfo.processInfo.environment
        guard let outDir = env["UNPEEL_SUBAGENT_SNAPSHOT_DIR"], !outDir.isEmpty else {
            throw XCTSkip("Set UNPEEL_SUBAGENT_SNAPSHOT_DIR to render sub-agent sidebar snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Sub-agent snapshots need a private UNPEEL_HOME")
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
            createdAt: Int64, spawnedBy: String? = nil, agents: [RemoteBackgroundAgent]? = nil
        ) -> SessionEntry {
            var entry = SessionEntry(
                id: id, projectID: "p1", label: label,
                command: command, createdAt: createdAt, status: status
            )
            entry.spawnedBy = spawnedBy
            entry.backgroundAgents = agents
            return entry
        }
        let explore = RemoteBackgroundAgent(
            id: "agent-explore", agentType: "Explore", startedAtUnixMs: now - 2 * 60_000
        )
        func sessions(helperStatus: SessionStatus) -> [SessionEntry] {
            [
                session("release", "Release notes for 0.9", "codex", .idle, createdAt: now - 9_000_000),
                session("parent", "Refactor the auth flow", "claude", .busy,
                        createdAt: now - 3_600_000, agents: [explore]),
                session("helper-tests", "Write migration tests", "codex", helperStatus,
                        createdAt: now - 1_800_000, spawnedBy: "parent"),
                session("helper-docs", "Review the API docs", "claude", .idle,
                        createdAt: now - 1_200_000, spawnedBy: "parent"),
                session("shell", "Terminal", "", .idle, createdAt: now - 600_000),
            ]
        }

        store.expandedProjectIDs.insert("p1")
        let scenarios: [(name: String, collapsed: Bool, helper: SessionStatus, width: CGFloat)] = [
            ("expanded", false, .busy, 280),
            ("collapsed", true, .busy, 280),
            ("collapsed-attention", true, .attention, 280),
            ("narrow", false, .attention, 196),
        ]
        for (mode, name) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
            let appearance = NSAppearance(named: name)
            for scenario in scenarios {
                store.setSessionsForTesting(
                    projects: [project],
                    sessions: sessions(helperStatus: scenario.helper),
                    selectedSessionID: "release"
                )
                store.subagentPreferences.setCollapsed(scenario.collapsed, parentID: "parent")
                let size = NSSize(width: scenario.width, height: 300)
                let view = ZStack {
                    SidebarBackground()
                    SidebarView(
                        store: store,
                        sessionDragController: SidebarSessionDragController()
                    )
                }
                .frame(width: size.width, height: size.height)
                try render(view, size: size, appearance: appearance,
                           to: "\(outDir)/subagents-\(scenario.name)-\(mode).png")
            }
        }
        store.subagentPreferences.setCollapsed(false, parentID: "parent")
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
