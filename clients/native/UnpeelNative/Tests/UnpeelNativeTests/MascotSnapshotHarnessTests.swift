import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders for MASCOT-1: the mascot (idle, a working frame
/// strip, needing attention) on a light and a dark wallpaper, the hover card
/// with mixed states and with nothing active, a card-beside-mascot scene,
/// and the settings row, light and dark. Opt-in: UNPEEL_MASCOT_SNAPSHOT_DIR
/// plus a private UNPEEL_HOME. Windows are never ordered on screen.
@MainActor
final class MascotSnapshotHarnessTests: XCTestCase {
    func testRenderMascot() throws {
        let env = ProcessInfo.processInfo.environment
        guard let dir = env["UNPEEL_MASCOT_SNAPSHOT_DIR"], !dir.isEmpty else {
            throw XCTSkip("Set UNPEEL_MASCOT_SNAPSHOT_DIR to render mascot snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Mascot snapshots need a private UNPEEL_HOME")
        }
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        _ = NSApplication.shared
        XCTAssertNotNil(MascotArt.frames, "the bundled frames load")

        let suite = "mascot-snapshots-\(UUID().uuidString)"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defer { defaults.removePersistentDomain(forName: suite) }
        let preferences = MascotPreferences(defaults: defaults)

        for dark in [false, true] {
            let look = dark ? "dark" : "light"
            // The mascot alone: resting, each working frame, attention.
            let strip = HStack(spacing: 0) {
                MascotTile(frame: 0, attention: false, label: "Idle", dark: dark)
                ForEach(0..<MascotArt.frameCount, id: \.self) { index in
                    MascotTile(frame: index, attention: false, label: "Working \(index + 1)/4", dark: dark)
                }
                MascotTile(frame: 0, attention: true, label: "Needs you", dark: dark)
            }
            try render(strip, size: NSSize(width: 6 * 110, height: 120), dark: dark,
                       to: "\(dir)/mascot-states-\(look).png")

            let mixed = MascotCardContent(activity: Self.mixedActivity)
            try render(
                cardOnWallpaper(mixed, dark: dark),
                size: NSSize(width: 380, height: 360), dark: dark,
                to: "\(dir)/card-mixed-\(look).png"
            )
            try render(
                cardOnWallpaper(MascotCardContent(activity: .empty), dark: dark),
                size: NSSize(width: 380, height: 90), dark: dark,
                to: "\(dir)/card-quiet-\(look).png"
            )

            // In place: the card to the left of a bottom-right mascot.
            let scene = ZStack(alignment: .bottomTrailing) {
                Wallpaper(dark: dark)
                HStack(alignment: .bottom, spacing: MascotPlacement.cardGap - 10) {
                    MascotHoverCard(content: mixed) { _ in }
                    MascotViewRepresentable(frame: 2, attention: true)
                        .frame(width: 62, height: 62)
                        .padding(.bottom, 10)
                }
                .padding(20)
            }
            try render(scene, size: NSSize(width: 560, height: 420), dark: dark,
                       to: "\(dir)/scene-\(look).png")

            let settings = Form {
                MascotSettingsSection(preferences: preferences)
            }
            .settingsForm()
            .frame(width: 640, height: 150)
            .background(SurfaceBackdrop())
            try render(settings, size: NSSize(width: 640, height: 150), dark: dark,
                       to: "\(dir)/settings-row-\(look).png")
        }
    }

    private func cardOnWallpaper(_ content: MascotCardContent, dark: Bool) -> some View {
        ZStack {
            Wallpaper(dark: dark)
            MascotHoverCard(content: content) { _ in }
        }
    }

    private static func item(
        _ id: String, _ title: String, command: String, project: String,
        status: String, alert: String? = nil, workspace: String = "Personal"
    ) -> GlobalActivityMenuItem {
        GlobalActivityMenuItem(
            workspaceKey: workspace, workspaceName: workspace, workspaceTint: .peel,
            session: WorkspaceActivityMenuSession(
                sessionID: id, title: title, command: command, projectPath: project,
                status: status, alertBody: alert
            )
        )
    }

    static var mixedActivity: GlobalActivityMenuSessions {
        var activity = GlobalActivityMenuSessions()
        activity.blockers = [
            item("b1", "Approve the migration plan", command: "claude", project: "billing",
                 status: "Blocked", alert: "Wants to run bun run db:migrate"),
        ]
        activity.jobs = [
            item("j1", "Redesign the settings sidebar", command: "codex", project: "unpeel", status: "Working"),
            item("j2", "Write the launch post", command: "claude", project: "website", status: "Working"),
            item("j3", "Sort the receipts folder", command: "gemini", project: "taxes",
                 status: "Starting", workspace: "Home"),
        ]
        activity.finished = [
            item("f1", "Fix the flaky upload test", command: "claude", project: "mobile", status: "Done"),
            item("f2", "Summarize the interviews", command: "codex", project: "research", status: "Done"),
            item("f3", "Rename the photo exports", command: "claude", project: "notes", status: "Done"),
        ]
        return activity
    }

    private func render<V: View>(_ view: V, size: NSSize, dark: Bool, to path: String) throws {
        let appearance = NSAppearance(named: dark ? .darkAqua : .aqua)
        NSApp.appearance = appearance
        defer { NSApp.appearance = nil }
        let host = NSHostingView(rootView: view.frame(width: size.width, height: size.height))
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
        for _ in 0..<6 {
            host.layoutSubtreeIfNeeded()
            RunLoop.main.run(until: Date().addingTimeInterval(0.05))
        }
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

/// A stand-in desktop so the shadow and the card read as they would on a
/// real wallpaper.
private struct Wallpaper: View {
    let dark: Bool

    var body: some View {
        LinearGradient(
            colors: dark
                ? [Color(red: 0.10, green: 0.12, blue: 0.20), Color(red: 0.22, green: 0.16, blue: 0.30)]
                : [Color(red: 0.80, green: 0.88, blue: 0.97), Color(red: 0.97, green: 0.86, blue: 0.80)],
            startPoint: .topLeading,
            endPoint: .bottomTrailing
        )
    }
}

private struct MascotTile: View {
    let frame: Int
    let attention: Bool
    let label: String
    let dark: Bool

    var body: some View {
        ZStack {
            Wallpaper(dark: dark)
            VStack(spacing: 6) {
                MascotViewRepresentable(frame: frame, attention: attention)
                    .frame(width: 62, height: 62)
                Text(label)
                    .font(.system(size: 11, weight: .medium))
                    .foregroundStyle(dark ? Color.white.opacity(0.8) : Color.black.opacity(0.7))
            }
        }
        .frame(width: 110, height: 120)
    }
}

/// The real AppKit `MascotView`, hosted for the render.
private struct MascotViewRepresentable: NSViewRepresentable {
    let frame: Int
    let attention: Bool

    func makeNSView(context _: Context) -> MascotView {
        let view = MascotView()
        view.frameIndex = frame
        view.needsAttention = attention
        return view
    }

    func updateNSView(_ view: MascotView, context _: Context) {
        view.frameIndex = frame
        view.needsAttention = attention
    }
}
