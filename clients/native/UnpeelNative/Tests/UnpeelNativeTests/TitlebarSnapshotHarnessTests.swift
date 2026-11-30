import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders of the responsive titlebar (sidebar collapsed)
/// at a few window widths. Opt-in: set UNPEEL_TITLEBAR_SNAPSHOT_DIR and a
/// private UNPEEL_HOME. Nothing is ever ordered on screen; the traffic
/// lights (window chrome, absent offscreen) are drawn as stand-in dots.
@MainActor
final class TitlebarSnapshotHarnessTests: XCTestCase {
    func testRenderTitlebarWidths() throws {
        let env = ProcessInfo.processInfo.environment
        guard let outDir = env["UNPEEL_TITLEBAR_SNAPSHOT_DIR"], !outDir.isEmpty else {
            throw XCTSkip("Set UNPEEL_TITLEBAR_SNAPSHOT_DIR to render titlebar snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Titlebar snapshots need a private UNPEEL_HOME")
        }
        try FileManager.default.createDirectory(atPath: outDir, withIntermediateDirectories: true)
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        TerminalPaneContainer.terminalStandInForSnapshots = { _ in
            AnyView(Color(nsColor: Theme.terminalBackgroundNSColor))
        }
        defer { TerminalPaneContainer.terminalStandInForSnapshots = nil }

        let folder = URL(fileURLWithPath: home).appendingPathComponent("unpeel")
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let store = UnpeelStore()
        let project = Project(
            id: "p1", name: "unpeel", path: folder.path,
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )
        let session = SessionEntry(
            id: "s1", projectID: "p1", label: "Unpeel repository clone and run",
            command: "claude", createdAt: 1, status: .idle
        )
        store.setSessionsForTesting(projects: [project], sessions: [session], selectedSessionID: "s1")
        let wasCollapsed = store.sidebarCollapsed
        store.sidebarCollapsed = true
        defer { store.sidebarCollapsed = wasCollapsed }

        let widths: [(String, CGFloat)] = [
            ("wide", 1000), ("medium", 440), ("narrow", 260), ("very-narrow", 225),
        ]
        for (mode, name) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
            let appearance = NSAppearance(named: name)
            for (label, width) in widths {
                let size = NSSize(width: width, height: 160)
                let root = RootView(store: store, cache: SurfaceCache())
                    .overlay(alignment: .topLeading) { Self.trafficLights }
                    .frame(width: size.width, height: size.height)
                try render(root, size: size, appearance: appearance,
                           to: "\(outDir)/titlebar-\(label)-\(mode).png")
            }
        }
    }

    private static var trafficLights: some View {
        HStack(spacing: 8) {
            ForEach([Color.red, .yellow, .green], id: \.self) { color in
                Circle().fill(color.opacity(0.85)).frame(width: 12, height: 12)
            }
        }
        .padding(.leading, 14)
        .padding(.top, 13)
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
        // Two passes: measure, then the resolved titlebar.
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
