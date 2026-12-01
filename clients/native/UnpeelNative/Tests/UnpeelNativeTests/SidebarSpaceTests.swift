import AppKit
import SwiftUI
import UnpeelShared
import XCTest
@testable import UnpeelNative

/// SIDEBAR-SPACE-1: a sidebar row reserves trailing space only for what it
/// shows right now (agent glyph, age, ⌘N hint, status). Hover actions lay
/// over the trailing end and never move the title. Measured from the real
/// SidebarView, rendered offscreen. Set UNPEEL_SIDEBAR_SPACE_SNAPSHOT_DIR to
/// write review renders, UNPEEL_SIDEBAR_SPACE_REPORT to print title widths,
/// and UNPEEL_SIDEBAR_SPACE_LABEL=before to only measure (no assertions).
@MainActor
final class SidebarSpaceTests: XCTestCase {
    private typealias Frames = [SidebarAlignmentAnchor: CGRect]
    /// One glyph plus the ellipsis: how far short a truncated title may stop.
    private static let truncationSlack: CGFloat = 10

    /// Row ids in report order, with what each one exercises.
    private static let measuredRows: [(id: String, kind: String)] = [
        ("agent", "session, agent icon (no glyph, no age)"),
        ("custom", "session, custom icon (agent glyph on the right)"),
        ("pinned", "pinned session"),
        ("parent", "creator with sub-agent chip"),
        ("helper", "sub-agent session (level 1, chip)"),
        ("helper-2", "sub-agent session (level 2)"),
        ("agent-explore", "in-process agent row"),
        ("deep", "session two groups down"),
        ("branch", "session in a worktree"),
        ("aged", "session with an age (date sort)"),
    ]

    func testRowsReserveOnlyVisibleTrailingContentAndHoverNeverMovesTheTitle() throws {
        let env = ProcessInfo.processInfo.environment
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Sidebar space tests need a private UNPEEL_HOME")
        }
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        SidebarAlignmentProbe.isEnabled = true
        SelectionChipPaint.rendersFlatForSnapshots = true
        defer {
            SidebarAlignmentProbe.isEnabled = false
            SelectionChipPaint.rendersFlatForSnapshots = false
            SessionRowView.debugHoverSession = nil
            ProjectRowView.debugHoverProject = nil
        }
        let outDir = env["UNPEEL_SIDEBAR_SPACE_SNAPSHOT_DIR"].flatMap { $0.isEmpty ? nil : $0 }
        if let outDir {
            try FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
        }
        let label = env["UNPEEL_SIDEBAR_SPACE_LABEL"].flatMap { $0.isEmpty ? nil : $0 } ?? "after"
        let asserting = label == "after"
        let reporting = env["UNPEEL_SIDEBAR_SPACE_REPORT"] != nil
        let store = try makeStore(home: home)

        for width: CGFloat in [280, 196] {
            for (mode, name) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
                let appearance = NSAppearance(named: name)
                func file(_ scene: String) -> String? {
                    outDir.map { "\($0)/sidebar-space-\(label)-\(scene)-\(Int(width))-\(mode).png" }
                }
                store.setCommandHintsVisibleForTesting(false)
                SessionRowView.debugHoverSession = nil
                ProjectRowView.debugHoverProject = nil
                let rest = try render(store, width: width, appearance: appearance, to: file("rest"))

                if reporting, mode == "light" {
                    for row in Self.measuredRows {
                        let title = rest[.sessionLabel(row.id)]?.width ?? -1
                        print("SPACE \(label) \(Int(width)) \(row.id): title \(title) — \(row.kind)")
                    }
                    for folder in ["p1", "g1", "g2", "w1", "p2", "p3"] {
                        print("SPACE \(label) \(Int(width)) folder \(folder): label \(rest[.folderLabel(folder)]?.width ?? -1)")
                    }
                }

                SessionRowView.debugHoverSession = "agent"
                ProjectRowView.debugHoverProject = "p2"
                let hovered = try render(store, width: width, appearance: appearance, to: file("hover"))
                SessionRowView.debugHoverSession = "custom"
                let hoveredCustom = try render(store, width: width, appearance: appearance, to: nil)
                SessionRowView.debugHoverSession = "aged"
                let hoveredAged = try render(store, width: width, appearance: appearance, to: nil)
                SessionRowView.debugHoverSession = nil
                ProjectRowView.debugHoverProject = nil

                store.setCommandHintsVisibleForTesting(true)
                let hints = try render(store, width: width, appearance: appearance, to: file("hints"))
                store.setCommandHintsVisibleForTesting(false)

                guard asserting else { continue }
                let at = "\(Int(width))pt \(mode)"
                // A truncated title is only as wide as the glyphs that fit
                // plus "…", so it can stop up to one glyph short of the
                // space it was offered. Before this change a row reserved
                // 35pt+ for absent content, far outside this slack.
                func reserved(_ gap: CGFloat, expected: CGFloat, _ what: String) {
                    XCTAssertGreaterThanOrEqual(gap - expected, -0.5, "\(what) (\(at))")
                    XCTAssertLessThanOrEqual(gap - expected, Self.truncationSlack, "\(what) (\(at))")
                }
                // A row with nothing trailing: the title runs to the content edge.
                let agentRow = try XCTUnwrap(rest[.sessionRow("agent")])
                let agentTitle = try XCTUnwrap(rest[.sessionLabel("agent")])
                reserved(agentRow.maxX - 9 - agentTitle.maxX, expected: 0,
                         "no age, no glyph: no reserved trailing width")
                XCTAssertNil(rest[.sessionMeta("agent")], "no age: no meta slot at all (\(at))")
                // Agent glyph only: title, 7pt gap, 14pt glyph, 9pt inset.
                let customRow = try XCTUnwrap(rest[.sessionRow("custom")])
                let customTitle = try XCTUnwrap(rest[.sessionLabel("custom")])
                reserved(customRow.maxX - customTitle.maxX, expected: 9 + 14 + 7,
                         "glyph only: nothing else reserved")
                // An age sits 6pt after the title, at the row's trailing edge.
                let agedRow = try XCTUnwrap(rest[.sessionRow("aged")])
                let agedTitle = try XCTUnwrap(rest[.sessionLabel("aged")])
                let agedMeta = try XCTUnwrap(rest[.sessionMeta("aged")])
                reserved(agedMeta.minX - agedTitle.maxX, expected: SessionRowView.metaGap, "age gap")
                XCTAssertEqual(agedMeta.maxX, agedRow.maxX - 9, accuracy: 0.5, "age right edge (\(at))")
                // ⌘N hints keep the row's right edge and the same 6pt gap.
                let hintMeta = try XCTUnwrap(hints[.sessionMeta("agent")], "⌘N hint shows (\(at))")
                let hintTitle = try XCTUnwrap(hints[.sessionLabel("agent")])
                XCTAssertEqual(hintMeta.maxX, agentRow.maxX - 9, accuracy: 0.5, "hint right edge (\(at))")
                reserved(hintMeta.minX - hintTitle.maxX, expected: SessionRowView.metaGap, "hint gap")

                // Hover lays actions over the row: nothing moves, anywhere.
                for (name, frames) in [("agent", hovered), ("custom", hoveredCustom), ("aged", hoveredAged)] {
                    for (anchor, frame) in rest {
                        let other = try XCTUnwrap(frames[anchor], "\(anchor) while hovering \(name)")
                        XCTAssertEqual(other.minX, frame.minX, accuracy: 0.5, "\(anchor) x, hovering \(name) (\(at))")
                        XCTAssertEqual(other.width, frame.width, accuracy: 0.5, "\(anchor) width, hovering \(name) (\(at))")
                    }
                }
            }
        }
        store.setSessionsForTesting(projects: [], sessions: [], selectedSessionID: nil, unreadSessionIDs: [])
        store.setPinnedSessionsForTesting([])
    }

    // MARK: Scene

    private func makeStore(home: String) throws -> UnpeelStore {
        let root = URL(fileURLWithPath: home).appendingPathComponent("unpeel")
        let worktree = URL(fileURLWithPath: home).appendingPathComponent("unpeel-feature")
        let notes = URL(fileURLWithPath: home).appendingPathComponent("notes")
        let agents = URL(fileURLWithPath: home).appendingPathComponent("agents")
        for dir in [root, worktree, notes, agents] {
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
            project("p2", "notes", path: notes),
            project("p3", "agents", path: agents),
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
        let explore = RemoteBackgroundAgent(
            id: "agent-explore", agentType: "Explore the attach code paths", startedAtUnixMs: now - 2 * 60_000
        )
        let sessions = [
            session("pinned", "Unpeel release checklist for 0.9", "claude", .idle, in: "p1", minutesAgo: 5),
            session("agent", "Unpeel review of the settings redesign", "claude", .idle, in: "p1", minutesAgo: 8),
            session("custom", "Research pricing pages across competitors", "codex", .idle, in: "p1",
                    minutesAgo: 9, icon: .telescope),
            session("parent", "Refactor the auth flow end to end", "claude", .busy, in: "p3",
                    minutesAgo: 60, agents: [explore]),
            session("helper", "Write migration tests for the new schema", "codex", .busy, in: "p3",
                    minutesAgo: 30, spawnedBy: "parent"),
            session("helper-2", "Review the API docs and examples", "claude", .attention, in: "p3",
                    minutesAgo: 20, spawnedBy: "helper"),
            session("deep", "Pricing pages for every plan tier", "claude", .idle, in: "g2", minutesAgo: 45),
            session("branch", "Fix the flaky test in the attach suite", "codex", .busy, in: "w1", minutesAgo: 15),
            session("aged", "Weekly planning notes and follow ups", "claude", .idle, in: "p2", minutesAgo: 95),
        ]
        let store = UnpeelStore(deferInitialScan: true)
        store.expandedProjectIDs.formUnion(["p1", "g1", "g2", "w1", "p2", "p3"])
        for parent in ["parent", "helper"] {
            store.subagentPreferences.setCollapsed(false, parentID: parent)
        }
        store.setSessionsForTesting(projects: projects, sessions: sessions, selectedSessionID: "agent", unreadSessionIDs: [])
        store.setPinnedSessionsForTesting([
            PinnedSidebarSession(key: PinnedSidebarSession.key(forSessionID: "pinned"),
                                 projectID: "p1", sessionID: "pinned", pinnedAt: 1),
        ])
        store.setSessionSortModeForTesting(.updated, for: "p2")
        return store
    }

    // MARK: Render

    private func render(
        _ store: UnpeelStore, width: CGFloat, appearance: NSAppearance?, to path: String?
    ) throws -> Frames {
        let size = NSSize(width: width, height: 720)
        var anchors: Frames = [:]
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
        return anchors
    }
}
