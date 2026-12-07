import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders for MASCOT-1 and MASCOT-2: the mascot (idle,
/// a working frame strip, needing attention), the popover's list (mixed
/// groups including recent, and empty), its mini chat (working, blocked,
/// with a typed draft), each beside the mascot on a light and a dark
/// wallpaper, a side-by-side with the reference popover, and the settings
/// row. Opt-in: UNPEEL_MASCOT_SNAPSHOT_DIR plus a private UNPEEL_HOME;
/// UNPEEL_MASCOT_REFERENCE adds the comparison. Windows are never ordered
/// on screen. The live popover blurs the desktop (`.popover` material) and
/// has the native window shadow; an offscreen capture can draw neither, so
/// renders use a flat stand-in fill and a SwiftUI shadow.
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

            let mixed = Self.mixedActivity
            let blocked = mixed.blockers[0]
            let working = mixed.jobs[0]
            let scenes: [(name: String, model: MascotPopoverModel)] = [
                ("list-mixed", popoverModel(mixed)),
                ("list-empty", popoverModel(.empty)),
                ("chat-working", popoverModel(mixed, chat: working, conversation: Self.workingConversation)),
                ("chat-blocked", popoverModel(mixed, chat: blocked, conversation: Self.blockedConversation)),
                ("chat-draft", popoverModel(
                    mixed, chat: working, conversation: Self.workingConversation,
                    draft: "Also add a dark-mode screenshot\nand keep the old one"
                )),
            ]
            for scene in scenes {
                try render(
                    PopoverScene(model: scene.model, dark: dark),
                    size: PopoverScene.size(for: scene.model), dark: dark,
                    to: "\(dir)/\(scene.name)-\(look).png"
                )
            }

            let settings = Form {
                MascotSettingsSection(preferences: preferences)
            }
            .settingsForm()
            .frame(width: 640, height: 150)
            .background(SurfaceBackdrop())
            try render(settings, size: NSSize(width: 640, height: 150), dark: dark,
                       to: "\(dir)/settings-row-\(look).png")
        }

        if let reference = env["UNPEEL_MASCOT_REFERENCE"],
           let image = NSImage(contentsOfFile: reference),
           let ours = NSImage(contentsOfFile: "\(dir)/list-mixed-light.png") {
            try sideBySide(reference: image, ours: ours, to: "\(dir)/compare-reference.png")
        }
    }

    private func popoverModel(
        _ activity: GlobalActivityMenuSessions,
        chat: GlobalActivityMenuItem? = nil,
        conversation: MascotConversation = MascotConversation(),
        draft: String? = nil
    ) -> MascotPopoverModel {
        let model = MascotPopoverModel()
        model.activity = activity
        model.canMarkAllRead = !activity.finished.isEmpty
        if let chat {
            model.page = .chat(chat)
            model.conversation = conversation
            if let draft { model.setDraft(draft, for: chat) }
        }
        return model
    }

    static let workingConversation = MascotConversation(messages: [
        .init(id: 0, role: .user, text: "Redesign the settings sidebar: group the panes and drop the icons."),
        .init(id: 1, role: .agent, text: "Grouped the panes into General, Agents and Advanced, and removed the icons. The window is 40 pt narrower now."),
        .init(id: 2, role: .user, text: "Looks good. Take light and dark screenshots."),
        .init(id: 3, role: .agent, text: "Rendering both now. I'll put them under artifacts/settings."),
    ])

    static let blockedConversation = MascotConversation(messages: [
        .init(id: 0, role: .user, text: "Plan the billing migration and run it when it's safe."),
        .init(id: 1, role: .agent, text: "The plan adds two columns and backfills them in batches of 1,000. It needs to run bun run db:migrate. Should I go ahead?"),
    ])

    private func sideBySide(reference: NSImage, ours: NSImage, to path: String) throws {
        // Both at the same physical scale: the reference is a 2x capture.
        let refSize = NSSize(width: reference.size.width / 2, height: reference.size.height / 2)
        let gap: CGFloat = 24
        let label: CGFloat = 28
        let size = NSSize(
            width: refSize.width + gap + ours.size.width + 32,
            height: max(refSize.height, ours.size.height) + label + 16
        )
        let rep = try XCTUnwrap(NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: Int(size.width * 2), pixelsHigh: Int(size.height * 2),
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0
        ))
        rep.size = size
        NSGraphicsContext.saveGraphicsState()
        NSGraphicsContext.current = NSGraphicsContext(bitmapImageRep: rep)
        NSColor.white.setFill()
        NSRect(origin: .zero, size: size).fill()
        let attributes: [NSAttributedString.Key: Any] = [
            .font: NSFont.systemFont(ofSize: 13, weight: .semibold),
            .foregroundColor: NSColor.darkGray,
        ]
        let top = size.height - label
        ("Reference: menu-bar popover" as NSString).draw(at: NSPoint(x: 16, y: top + 6), withAttributes: attributes)
        ("Mascot popover (MASCOT-2)" as NSString).draw(
            at: NSPoint(x: 16 + refSize.width + gap, y: top + 6), withAttributes: attributes
        )
        reference.draw(in: NSRect(x: 16, y: top - refSize.height, width: refSize.width, height: refSize.height))
        ours.draw(in: NSRect(
            x: 16 + refSize.width + gap, y: top - ours.size.height,
            width: ours.size.width, height: ours.size.height
        ))
        NSGraphicsContext.restoreGraphicsState()
        try XCTUnwrap(rep.representation(using: .png, properties: [:])).write(to: URL(fileURLWithPath: path))
    }

    private static func item(
        _ id: String, _ title: String, command: String, project: String,
        status: String, alert: String? = nil, workspace: String = "Personal",
        tint: AppTint = .peel, live: Bool = true
    ) -> GlobalActivityMenuItem {
        var session = WorkspaceActivityMenuSession(
            sessionID: id, title: title, command: command, projectPath: project,
            status: status, alertBody: alert
        )
        session.isLive = live
        return GlobalActivityMenuItem(
            workspaceKey: workspace, workspaceName: workspace, workspaceTint: tint, session: session
        )
    }

    static var mixedActivity: GlobalActivityMenuSessions {
        var activity = GlobalActivityMenuSessions()
        activity.blockers = [
            item("b1", "Approve the migration plan", command: "claude", project: "billing",
                 status: "Blocked", workspace: "Work", tint: .violet),
        ]
        activity.jobs = [
            item("j1", "Redesign the settings sidebar", command: "codex", project: "unpeel", status: "Working"),
            item("j2", "Write the launch post", command: "claude", project: "website", status: "Working"),
        ]
        activity.finished = [
            item("f1", "Fix the flaky upload test", command: "claude", project: "mobile", status: "Done",
                 workspace: "Work", tint: .violet),
        ]
        activity.recent = [
            item("r1", "Worka earnings timer app", command: "claude", project: "worka", status: "Idle"),
            item("r2", "SIP specs builder", command: "claude", project: "sip", status: "Idle",
                 workspace: "Work", tint: .violet),
            item("r3", "Job Details: Jobs for you + tips", command: "codex", project: "sip", status: "Exited",
                 workspace: "Work", tint: .violet, live: false),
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

/// The popover beside a bottom-right mascot, arrow pointing at it.
private struct PopoverScene: View {
    @ObservedObject var model: MascotPopoverModel
    let dark: Bool

    static func size(for model: MascotPopoverModel) -> NSSize {
        let popover = NSHostingView(rootView: MascotPopoverView(model: model, flatBackground: .gray)).fittingSize
        return NSSize(width: popover.width + 62 + 48, height: popover.height + 48)
    }

    var body: some View {
        ZStack(alignment: .bottomTrailing) {
            Wallpaper(dark: dark)
            HStack(alignment: .bottom, spacing: 0) {
                MascotPopoverView(
                    model: model,
                    flatBackground: dark ? Color(white: 0.19) : Color(white: 0.965)
                )
                .shadow(color: .black.opacity(dark ? 0.5 : 0.22), radius: 14, y: 4)
                MascotViewRepresentable(frame: 2, attention: !model.activity.blockers.isEmpty)
                    .frame(width: 62, height: 62)
            }
            .padding(24)
        }
        .onAppear {
            // Arrow at the mascot's middle, as the presenter places it.
            let height = NSHostingView(rootView: MascotPopoverView(model: model, flatBackground: .gray)).fittingSize.height
            model.placement = MascotPopoverPlacement(
                frame: .zero, arrowEdge: .trailing, arrowY: height - 31
            )
        }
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
