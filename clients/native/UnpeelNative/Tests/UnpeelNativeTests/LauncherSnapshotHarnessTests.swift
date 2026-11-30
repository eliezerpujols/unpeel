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
        let store = UnpeelStore()
        let project = Project(
            id: "p1", name: "unpeel", path: "/Users/preview/Projects/unpeel",
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )

        struct Shot { let name: String; let width: CGFloat; let height: CGFloat
            let presets: Int; let compact: Bool; let query: String }
        var shots: [Shot] = []
        for presets in [2, 9] {
            for (w, label) in [(420.0, "narrow"), (720.0, "medium"), (1100.0, "wide")] {
                shots.append(Shot(name: "pane-\(label)-\(presets)p", width: w, height: 620,
                                  presets: presets, compact: true, query: ""))
            }
        }
        shots.append(Shot(name: "pane-medium-nomatch", width: 720, height: 620,
                          presets: 9, compact: true, query: "zzz"))
        shots.append(Shot(name: "page-2p", width: 1100, height: 760,
                          presets: 2, compact: false, query: ""))
        shots.append(Shot(name: "page-9p", width: 1100, height: 760,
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
                    initialQuery: shot.query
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
        }
    }
}
