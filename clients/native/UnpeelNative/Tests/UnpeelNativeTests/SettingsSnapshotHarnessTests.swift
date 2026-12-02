import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders of every Settings page (sidebar + content), light
/// and dark. Opt-in: set `UNPEEL_SETTINGS_SNAPSHOT_DIR` and a private
/// `UNPEEL_HOME` (the store reads and writes its state dir). The window is
/// never ordered on screen — it only gives AppKit-backed controls (grouped
/// Forms, switches) a backing store for `cacheDisplay`.
@MainActor
final class SettingsSnapshotHarnessTests: XCTestCase {
    func testRenderEverySettingsPage() throws {
        let env = ProcessInfo.processInfo.environment
        guard let outDir = env["UNPEEL_SETTINGS_SNAPSHOT_DIR"], !outDir.isEmpty else {
            throw XCTSkip("Set UNPEEL_SETTINGS_SNAPSHOT_DIR to render Settings snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Settings snapshots need a private UNPEEL_HOME")
        }
        try FileManager.default.createDirectory(
            atPath: outDir, withIntermediateDirectories: true
        )
        // Show every gated page.
        for feature in [AppFeature.workspaces, .worktrees, .sessionsMcp, .browserMcp] {
            AppDefaults.shared.set(true, forKey: feature.defaultsKey)
        }

        _ = NSApplication.shared
        // Never the login Keychain: the in-memory store is selected under
        // XCTest; show a fake active license on the Remote Control page.
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        LicenseManager.shared.setStateForTesting(.active(LicensePayload(
            v: 1, id: "lic_preview", email: "preview@example.com",
            plan: "pro", seats: 2, iat: 1_767_225_600
        )))
        let store = UnpeelStore()
        store.openSettings(tab: .agents)
        // Optional: render Permissions as a fully open setup (Create & remove
        // for new sessions, full permissions on), through the real setters
        // into the private home's app-state.json.
        if env["UNPEEL_SETTINGS_SNAPSHOT_FULL_ACCESS"] == "1" {
            store.setMcpDefaultAccess(.manage)
            store.setAgentsFullPermissions(true)
            store.setMcpNonChildWriteAccess(.allow)
        }
        let keychainRefusals = SystemKeychainBackend.refusedTestProcessCalls
        defer {
            XCTAssertEqual(SystemKeychainBackend.refusedTestProcessCalls, keychainRefusals)
        }
        let size = NSSize(width: 1180, height: 820)
        let tabs = SettingsTab.visibleCases(computerUseControllable: store.canEditComputerUse)

        for (name, appearanceName) in [("light", NSAppearance.Name.aqua), ("dark", .darkAqua)] {
            let appearance = NSAppearance(named: appearanceName)
            for tab in tabs {
                store.settingsTab = tab
                var rowFrames: [String: CGRect] = [:]
                let root = HStack(spacing: 0) {
                    SettingsSidebarPanel(store: store, onRowFrames: { rowFrames = $0 })
                        .frame(width: 250)
                    SettingsContentHost(store: store)
                        .padding(.trailing, 8)
                        .padding(.bottom, 8)
                }
                .frame(width: size.width, height: size.height)
                .background(Color(nsColor: .windowBackgroundColor))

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
                // Let async loads (.task/.onAppear) settle.
                for _ in 0..<6 {
                    host.layoutSubtreeIfNeeded()
                    RunLoop.main.run(until: Date().addingTimeInterval(0.1))
                }
                host.layoutSubtreeIfNeeded()
                host.display()
                // The real panel: picker, Back and every tab share one icon
                // column and one label edge.
                let back = try XCTUnwrap(rowFrames["Back.label"])
                let backIcon = try XCTUnwrap(rowFrames["Back.icon"])
                for (key, frame) in rowFrames {
                    if key.hasSuffix(".label") {
                        XCTAssertEqual(frame.minX, back.minX, accuracy: 0.5, key)
                    } else {
                        XCTAssertEqual(frame.midX, backIcon.midX, accuracy: 0.5, key)
                    }
                }
                XCTAssertNotNil(rowFrames["Workspace.label"])
                let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
                host.cacheDisplay(in: host.bounds, to: rep)
                let png = try XCTUnwrap(rep.representation(using: .png, properties: [:]))
                try png.write(to: URL(fileURLWithPath: outDir)
                    .appendingPathComponent("\(tab.rawValue)-\(name).png"))
                XCTAssertFalse(window.isVisible)
                window.contentView = nil
                window.close()
            }
        }
    }
}
