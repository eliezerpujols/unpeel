import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders of the main pane + tabbed side panel through the
/// real `TerminalPaneContainer`, light and dark. Opt-in: set
/// `UNPEEL_SIDE_PANEL_SNAPSHOT_DIR` and a private `UNPEEL_HOME`. Windows are
/// never ordered on screen. Ghostty cannot draw headless, so each terminal's
/// content is a static text stand-in; all chrome (headers, tab strip, picker,
/// Files tree) is the shipping view.
@MainActor
final class SidePanelSnapshotHarnessTests: XCTestCase {
    private struct Scene {
        let name: String
        let size: NSSize
        let setup: (UnpeelStore, Ids) throws -> Void
        var hoveredTab: String?
    }

    private struct Ids {
        var groupID = ""
        var terminalTab = ""
        var filesTab = ""
        var agentTab = ""
    }

    func testRenderSidePanel() throws {
        let env = ProcessInfo.processInfo.environment
        guard let outDir = env["UNPEEL_SIDE_PANEL_SNAPSHOT_DIR"], !outDir.isEmpty else {
            throw XCTSkip("Set UNPEEL_SIDE_PANEL_SNAPSHOT_DIR to render side panel snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Side panel snapshots need a private UNPEEL_HOME")
        }
        try FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        SelectionChipPaint.rendersFlatForSnapshots = true
        defer {
            SelectionChipPaint.rendersFlatForSnapshots = false
            TerminalPaneContainer.terminalStandInForSnapshots = nil
            TerminalPaneContainer.hoveredTabForSnapshots = nil
            TerminalPaneContainer.launcherSelectionForSnapshots = 0
            PaneHeaderIconButtonStyle.hoveredForSnapshots = []
        }

        // A small real folder for the Files tab.
        let folder = URL(fileURLWithPath: home).appendingPathComponent("launch-plan")
        for dir in ["docs", "assets", "notes"] {
            try FileManager.default.createDirectory(
                at: folder.appendingPathComponent(dir), withIntermediateDirectories: true
            )
        }
        for file in ["README.md", "timeline.md", "docs/press-kit.md", "notes/interviews.md"] {
            try Data("x".utf8).write(to: folder.appendingPathComponent(file))
        }

        let store = UnpeelStore()
        store.setAvailablePresetsForTesting(Array(LauncherSnapshotHarnessTests.ninePresets.prefix(6)))
        let project = Project(
            id: "p1", name: "launch-plan", path: folder.path,
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )
        let main = SessionEntry(
            id: "main", projectID: "p1", label: "Plan the launch week",
            command: "codex", createdAt: 1, status: .idle
        )
        let shell = SessionEntry(
            id: "shell", projectID: "p1", label: "zsh",
            command: "", createdAt: 2, status: .idle
        )
        let agent = SessionEntry(
            id: "agent", projectID: "p1", label: "Draft the press note",
            command: "claude", createdAt: 3, status: .idle
        )
        let sideChat = SessionEntry(
            id: "sidechat", projectID: "p1", label: SideChat.tabLabel(mainTitle: main.label),
            command: "claude", createdAt: 4, status: .idle
        )
        store.setSessionsForTesting(
            projects: [project], sessions: [main, shell, agent, sideChat], selectedSessionID: "main"
        )
        let presets = Array(LauncherSnapshotHarnessTests.ninePresets.prefix(6))
        TerminalPaneContainer.terminalStandInForSnapshots = { entry in
            AnyView(Self.standIn(for: entry))
        }

        var ids = Ids()
        let controller = store.paneLayoutController
        func buildThreeTabs() throws {
            for group in controller.state.groups {
                try controller.mutate { try $0.closeGroup(group.id) }
            }
            let shellTab = try controller.mutate { try $0.insertTab("shell", beside: "main") }
            let files = try controller.mutate {
                try $0.insertLauncherTab(projectID: "p1", beside: "main")
            }
            try controller.mutate { try $0.bindLauncher(files.paneID, toFilesOf: "p1") }
            let agentTab = try controller.mutate { try $0.insertTab("agent", beside: "main") }
            try controller.mutate {
                try $0.resizeSplit(in: shellTab.groupID, at: PaneSplitPath(), ratio: 0.56)
            }
            ids = Ids(
                groupID: shellTab.groupID, terminalTab: shellTab.paneID,
                filesTab: files.paneID, agentTab: agentTab.paneID
            )
        }

        let wide = NSSize(width: 1180, height: 700)
        var scenes: [Scene] = [
            Scene(name: "three-tabs-agent-active-terminal-hover", size: wide, setup: { _, _ in
                try buildThreeTabs()
            }, hoveredTab: "terminal"),
            Scene(name: "files-tab", size: wide, setup: { _, _ in
                try buildThreeTabs()
                try controller.mutate { try $0.selectTab(ids.filesTab) }
            }),
            Scene(name: "new-tab-picker", size: wide, setup: { _, _ in
                try buildThreeTabs()
                _ = try controller.mutate {
                    try $0.insertLauncherTab(projectID: "p1", beside: "main")
                }
            }),
            Scene(name: "side-panel-hidden", size: wide, setup: { _, _ in
                try buildThreeTabs()
                try controller.mutate { try $0.setSidePanelHidden(true, groupID: ids.groupID) }
            }),
            Scene(name: "narrow-window", size: NSSize(width: 620, height: 560), setup: { _, _ in
                try buildThreeTabs()
            }),
            // Expanded (⇧⌘↩): the strip keeps every tab, main first.
            Scene(name: "expanded-main-active", size: wide, setup: { store, _ in
                try buildThreeTabs()
                let group = try XCTUnwrap(store.paneLayoutState.group(id: ids.groupID))
                controller.setZoom(groupID: group.id, paneID: try XCTUnwrap(group.mainPane?.id))
            }),
            Scene(name: "expanded-tab-active", size: wide, setup: { _, _ in
                try buildThreeTabs()
                controller.setZoom(groupID: ids.groupID, paneID: ids.agentTab)
            }),
            Scene(name: "collapsed-again", size: wide, setup: { store, _ in
                try buildThreeTabs()
                controller.setZoom(groupID: ids.groupID, paneID: ids.agentTab)
                store.collapseExpandedPane()
            }),
        ]
        scenes += [
            // PANE-5: Terminal, Files, Side chat (selected), Agent.
            Scene(name: "side-chat-tile-selected", size: wide, setup: { store, _ in
                store.setAvailablePresetsForTesting(presets)
                TerminalPaneContainer.launcherSelectionForSnapshots = 2
                try buildThreeTabs()
                _ = try controller.mutate { try $0.insertLauncherTab(projectID: "p1", beside: "main") }
            }),
            Scene(name: "side-chat-no-agents", size: wide, setup: { store, _ in
                store.setAvailablePresetsForTesting([])
                TerminalPaneContainer.launcherSelectionForSnapshots = 2
                try buildThreeTabs()
                _ = try controller.mutate { try $0.insertLauncherTab(projectID: "p1", beside: "main") }
            }),
            Scene(name: "side-chat-tab", size: wide, setup: { store, _ in
                store.setAvailablePresetsForTesting(presets)
                TerminalPaneContainer.launcherSelectionForSnapshots = 0
                for group in controller.state.groups {
                    try controller.mutate { try $0.closeGroup(group.id) }
                }
                let shellTab = try controller.mutate { try $0.insertTab("shell", beside: "main") }
                _ = try controller.mutate { try $0.insertTab("sidechat", beside: "main") }
                try controller.mutate {
                    try $0.resizeSplit(in: shellTab.groupID, at: PaneSplitPath(), ratio: 0.5)
                }
                ids.groupID = shellTab.groupID
            }),
        ]
        scenes += [
            // "…" is the same button as +: hover both to compare.
            Scene(name: "more-and-plus-hover", size: wide, setup: { _, _ in
                try buildThreeTabs()
                PaneHeaderIconButtonStyle.hoveredForSnapshots = ["More", "New Tab (⌘D)"]
            }),
            Scene(name: "more-hover", size: wide, setup: { _, _ in
                try buildThreeTabs()
                PaneHeaderIconButtonStyle.hoveredForSnapshots = ["More"]
            }),
        ]
        scenes += [
            // PANE-7: too narrow for side by side → the expanded view with
            // the full tab strip and a disabled collapse button.
            Scene(name: "forced-narrow-main", size: NSSize(width: 720, height: 520), setup: { store, _ in
                try buildThreeTabs()
                let group = try XCTUnwrap(store.paneLayoutState.group(id: ids.groupID))
                let main = try XCTUnwrap(group.mainPane)
                store.setActiveTerminalPane(groupID: group.id, paneID: main.id, sessionID: "main")
            }),
            Scene(name: "forced-narrow-tab", size: NSSize(width: 720, height: 520), setup: { store, _ in
                try buildThreeTabs()
                store.setActiveTerminalPane(groupID: ids.groupID, paneID: ids.agentTab, sessionID: "agent")
            }),
            Scene(name: "wide-side-by-side", size: wide, setup: { _, _ in
                try buildThreeTabs()
            }),
        ]
        // UNPEEL_SIDE_PANEL_SNAPSHOT_SCENES=a,b renders only those scenes.
        let only = env["UNPEEL_SIDE_PANEL_SNAPSHOT_SCENES"].map {
            Set($0.split(separator: ",").map(String.init))
        }

        for (mode, appearanceName) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
            let appearance = NSAppearance(named: appearanceName)
            for scene in scenes where only?.contains(scene.name) ?? true {
                controller.clearZoom()
                PaneHeaderIconButtonStyle.hoveredForSnapshots = []
                try scene.setup(store, ids)
                TerminalPaneContainer.hoveredTabForSnapshots = scene.hoveredTab == "terminal"
                    ? ids.terminalTab : nil
                let group = try XCTUnwrap(store.validatedPaneGroup(containingSession: "main"))
                XCTAssertTrue(group.isSideTabs)
                var entries: [String: SessionEntry] = [:]
                for id in group.sessionIDs { entries[id] = store.displaySessionsByID[id] }
                let root = TerminalPaneContainer(
                    store: store,
                    cache: SurfaceCache(),
                    representative: main,
                    group: group,
                    entries: entries,
                    frameBackground: { _ in Theme.terminalBackgroundNSColor }
                )
                .padding(8)
                .frame(width: scene.size.width, height: scene.size.height)
                .background(Color(nsColor: .underPageBackgroundColor))
                try render(root, size: scene.size, appearance: appearance,
                           to: "\(outDir)/\(scene.name)-\(mode).png")
            }
        }
    }

    /// Plain text where Ghostty would draw: enough to read as a terminal.
    private static func standIn(for entry: SessionEntry) -> some View {
        let lines: [String]
        switch entry.id {
        case "shell":
            lines = ["~/launch-plan $ ls", "README.md  assets  docs  notes  timeline.md", "~/launch-plan $ "]
        case "agent":
            lines = [
                "> Draft a short press note from docs/press-kit.md",
                "",
                "Reading docs/press-kit.md and timeline.md…",
                "",
                "Here is a first draft (180 words). The launch date",
                "and the two quotes come from the press kit; I left",
                "the pricing line out until it is confirmed.",
            ]
        case "sidechat":
            lines = [
                "> " + SideChat.prompt(mainTitle: "Plan the launch week", sessionID: "main").prefix(52) + "…",
                "",
                "Got it. I'll read \"Plan the launch week\" with the",
                "Unpeel sessions tools when you ask about it, and won't",
                "type into it unless you tell me to.",
            ]
        default:
            lines = [
                "> What is left before Thursday?",
                "",
                "Three items are still open:",
                "  1. Final cut of the demo video",
                "  2. Press note (drafting in the side panel)",
                "  3. Update the FAQ with the new pricing",
            ]
        }
        return VStack(alignment: .leading, spacing: 3) {
            ForEach(Array(lines.enumerated()), id: \.offset) { _, line in
                Text(line.isEmpty ? " " : line)
            }
            Spacer(minLength: 0)
        }
        .font(.system(size: 12.5, design: .monospaced))
        .foregroundStyle(Theme.foreground.opacity(0.85))
        .padding(.horizontal, 12)
        .padding(.top, 10)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
        .background(Theme.terminalBackground)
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
        for _ in 0..<8 {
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
