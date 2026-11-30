import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders of the new-pane picker and the full-page
/// launcher, light and dark. Opt-in: set `UNPEEL_LAUNCHER_SNAPSHOT_DIR` and a
/// private `UNPEEL_HOME`. Windows are never ordered on screen.
@MainActor
final class LauncherSnapshotHarnessTests: XCTestCase {
    static let ninePresets: [Preset] = [
        ("claude", "Claude Code", "claude"),
        ("codex", "Codex", "codex"),
        ("gemini", "Gemini", "gemini"),
        ("opencode", "OpenCode", "opencode"),
        ("amp", "Amp", "amp"),
        ("cursor", "Cursor Agent", "cursor-agent"),
        ("droid", "Droid", "droid"),
        ("copilot", "Copilot", "copilot"),
        ("claude-yolo", "Claude (skip permissions)", "claude --dangerously-skip-permissions"),
    ].map { Preset(id: $0.0, label: $0.1, command: $0.2, enabled: true, quickLaunch: false) }

    func testRenderLauncher() throws {
        let env = ProcessInfo.processInfo.environment
        guard let outDir = env["UNPEEL_LAUNCHER_SNAPSHOT_DIR"], !outDir.isEmpty else {
            throw XCTSkip("Set UNPEEL_LAUNCHER_SNAPSHOT_DIR to render launcher snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Launcher snapshots need a private UNPEEL_HOME")
        }
        try FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        // cacheDisplay cannot draw Liquid Glass; render the chip's flat paint.
        SelectionChipPaint.rendersFlatForSnapshots = true
        defer { SelectionChipPaint.rendersFlatForSnapshots = false }
        let store = UnpeelStore()
        let project = Project(
            id: "p1", name: "unpeel", path: "/Users/preview/Projects/unpeel",
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )

        struct Shot { let name: String; let width: CGFloat; let height: CGFloat
            let presets: Int; let compact: Bool; let query: String; var selection = 0 }
        var shots: [Shot] = []
        for (w, label) in [(420.0, "narrow"), (1100.0, "wide")] {
            // Default tiles: Terminal, Files, Agent (selected, index 2).
            shots.append(Shot(name: "pane-\(label)-default-agent-selected", width: w, height: 560,
                              presets: 9, compact: true, query: "", selection: 2))
            shots.append(Shot(name: "pane-\(label)-search-cod", width: w, height: 560,
                              presets: 9, compact: true, query: "cod"))
        }
        shots.append(Shot(name: "pane-medium-nomatch", width: 720, height: 560,
                          presets: 9, compact: true, query: "zzz"))
        shots.append(Shot(name: "page-default", width: 1100, height: 700,
                          presets: 9, compact: false, query: ""))

        for (mode, appearanceName) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
            let appearance = NSAppearance(named: appearanceName)
            for shot in shots {
                store.setAvailablePresetsForTesting(Array(Self.ninePresets.prefix(shot.presets)))
                let size = NSSize(width: shot.width, height: shot.height)
                let root = SessionLauncherView(
                    store: store, project: project, compact: shot.compact,
                    onLaunch: { _ in }, onCancel: {},
                    onOpenFiles: shot.compact ? {} : nil,
                    initialQuery: shot.query,
                    initialSelection: shot.selection
                )
                .frame(width: size.width, height: size.height)
                .background(Theme.terminalBackground)

                let host = NSHostingView(rootView: root)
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
                for _ in 0..<4 {
                    host.layoutSubtreeIfNeeded()
                    RunLoop.main.run(until: Date().addingTimeInterval(0.08))
                }
                host.layoutSubtreeIfNeeded()
                host.display()
                let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
                host.cacheDisplay(in: host.bounds, to: rep)
                let png = try XCTUnwrap(rep.representation(using: .png, properties: [:]))
                try png.write(to: URL(fileURLWithPath: outDir)
                    .appendingPathComponent("\(shot.name)-\(mode).png"))
                XCTAssertFalse(window.isVisible)
                window.contentView = nil
                window.close()
            }

            // The Agent menu, drawn from the real NSMenu's items.
            let menu = LauncherAgentMenu.makeMenu(
                presets: Self.ninePresets, launch: { _ in }, manageAgents: {}
            )
            let menuView = VStack(alignment: .leading, spacing: 0) {
                ForEach(Array(menu.items.enumerated()), id: \.offset) { _, item in
                    if item.isSeparatorItem {
                        Divider().padding(.vertical, 5)
                    } else {
                        HStack(spacing: 8) {
                            if let image = item.image {
                                Image(nsImage: image).frame(width: 16, height: 16)
                            } else {
                                Color.clear.frame(width: 16, height: 16)
                            }
                            Text(item.title).font(.system(size: 13))
                        }
                        .padding(.vertical, 3)
                    }
                }
            }
            .padding(12)
            .frame(width: 280, alignment: .leading)
            .background(RoundedRectangle(cornerRadius: 10).fill(Color(nsColor: .windowBackgroundColor)))
            .padding(16)
            .background(Theme.terminalBackground)
            try render(menuView, size: NSSize(width: 312, height: 360),
                       appearance: appearance, to: "\(outDir)/agent-menu-\(mode).png")

            // Border match: a sidebar-row-sized chip and a selected tile,
            // both painted by SelectionChipPaint.
            let compare = HStack(alignment: .top, spacing: 24) {
                VStack(alignment: .leading, spacing: 6) {
                    Text("Sidebar selected row").font(.system(size: 11)).foregroundStyle(Theme.mutedForeground)
                    HStack(spacing: 8) {
                        Text("Unpeel repository").font(.system(size: 13, weight: .medium))
                        Spacer()
                        Text("⌘1").font(.system(size: 11)).foregroundStyle(Theme.mutedForeground)
                    }
                    .padding(.horizontal, 10)
                    .frame(width: 240, height: Theme.sessionRowHeight)
                    .background(SelectionChipPaint(isSelected: true, isHovering: false))
                    HStack {
                        Text("pi").font(.system(size: 13, weight: .medium))
                        Spacer()
                    }
                    .padding(.horizontal, 10)
                    .frame(width: 240, height: Theme.sessionRowHeight)
                }
                VStack(alignment: .leading, spacing: 6) {
                    Text("Launcher tile, selected").font(.system(size: 11)).foregroundStyle(Theme.mutedForeground)
                    VStack(alignment: .leading) {
                        AppIconView(icon: .plus, size: 18).foregroundStyle(Theme.foreground)
                        Spacer()
                        Text("Agent").font(.system(size: 13, weight: .medium))
                    }
                    .padding(16)
                    .frame(width: 160, height: LauncherGrid.tileHeight, alignment: .leading)
                    .background(SelectionChipPaint(
                        isSelected: true, isHovering: false,
                        cornerRadius: SelectionChipPaint.sidebarCornerRadius
                    ))
                }
            }
            .padding(20)
            .background(Theme.terminalBackground)
            try render(compare, size: NSSize(width: 480, height: 160),
                       appearance: appearance, to: "\(outDir)/border-match-\(mode).png")
        }
    }

    private func render<V: View>(_ view: V, size: NSSize, appearance: NSAppearance?, to path: String) throws {
        let host = NSHostingView(rootView: view.frame(width: size.width, height: size.height)
            .background(Theme.terminalBackground))
        host.appearance = appearance
        host.frame = NSRect(origin: .zero, size: size)
        let window = NSWindow(contentRect: host.frame, styleMask: [.borderless], backing: .buffered, defer: false)
        window.isReleasedWhenClosed = false
        window.appearance = appearance
        window.contentView = host
        XCTAssertFalse(window.isVisible)
        host.layoutSubtreeIfNeeded()
        RunLoop.main.run(until: Date().addingTimeInterval(0.1))
        host.layoutSubtreeIfNeeded()
        host.display()
        let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
        host.cacheDisplay(in: host.bounds, to: rep)
        try XCTUnwrap(rep.representation(using: .png, properties: [:]))
            .write(to: URL(fileURLWithPath: path))
        XCTAssertFalse(window.isVisible)
        window.contentView = nil
        window.close()
    }
}
