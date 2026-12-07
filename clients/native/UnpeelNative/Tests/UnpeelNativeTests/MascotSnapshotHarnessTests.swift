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
            // MASCOT-3 scenes go under ../mascot-3 when that is the dir.
            let scrolling = Self.scrollingActivity
            let scenes: [(name: String, model: MascotPopoverModel, mascot: PopoverScene.Spot)] = [
                ("list-scrolling", popoverModel(scrolling), .middle),
                ("arrow-corner", popoverModel(mixed), .bottomCorner),
                ("arrow-middle", popoverModel(mixed), .middle),
                ("list-empty", popoverModel(.empty), .middle),
                ("chat-working", popoverModel(mixed, chat: working, conversation: Self.workingConversation), .bottomCorner),
                ("chat-blocked", popoverModel(mixed, chat: blocked, conversation: Self.blockedConversation), .middle),
                ("chat-draft", popoverModel(
                    mixed, chat: working, conversation: Self.workingConversation,
                    draft: "Also add a dark-mode screenshot\nand keep the old one"
                ), .bottomCorner),
            ]
            for scene in scenes {
                let view = PopoverScene(model: scene.model, dark: dark, spot: scene.mascot)
                try render(view, size: view.canvas, dark: dark, to: "\(dir)/\(scene.name)-\(look).png")
            }
            try zoomArrow(
                from: "\(dir)/arrow-corner-\(look).png",
                scene: PopoverScene(model: popoverModel(mixed), dark: dark, spot: .bottomCorner),
                to: "\(dir)/arrow-zoom-\(look).png"
            )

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
           let ours = NSImage(contentsOfFile: "\(dir)/list-scrolling-light.png") {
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

    /// The arrow and its join with the card, cropped from a render and
    /// enlarged 4×.
    private func zoomArrow(from path: String, scene: PopoverScene, to output: String) throws {
        let data = try Data(contentsOf: URL(fileURLWithPath: path))
        let rep = try XCTUnwrap(NSBitmapImageRep(data: data))
        let scale = CGFloat(rep.pixelsWide) / scene.canvas.width
        let placement = scene.placement
        // Around the tip: the card edge, the arrow, and a corner below it.
        let tipX = placement.frame.maxX
        let tipY = scene.canvas.height - placement.frame.maxY + placement.arrowY // top-down
        let crop = CGRect(x: (tipX - 70) * scale, y: (tipY - 45) * scale, width: 100 * scale, height: 90 * scale)
        let cg = try XCTUnwrap(rep.cgImage?.cropping(to: crop))
        let zoom: CGFloat = 4
        let size = NSSize(width: 100 * zoom, height: 90 * zoom)
        let out = try XCTUnwrap(NSBitmapImageRep(
            bitmapDataPlanes: nil, pixelsWide: Int(size.width), pixelsHigh: Int(size.height),
            bitsPerSample: 8, samplesPerPixel: 4, hasAlpha: true, isPlanar: false,
            colorSpaceName: .deviceRGB, bytesPerRow: 0, bitsPerPixel: 0
        ))
        NSGraphicsContext.saveGraphicsState()
        let context = NSGraphicsContext(bitmapImageRep: out)
        NSGraphicsContext.current = context
        context?.imageInterpolation = .high
        NSImage(cgImage: cg, size: .zero).draw(in: NSRect(origin: .zero, size: size))
        NSGraphicsContext.restoreGraphicsState()
        try XCTUnwrap(out.representation(using: .png, properties: [:])).write(to: URL(fileURLWithPath: output))
    }

    /// More rows than fit: blocked, working, unread, and the full recent
    /// group, so the list scrolls above the pinned footer.
    static var scrollingActivity: GlobalActivityMenuSessions {
        var activity = mixedActivity
        let more: [(String, String, String, String, AppTint)] = [
            ("Unpeel repository clone and run", "claude", "unpeel", "Personal", .peel),
            ("SETTINGS-1 Settings redesign", "claude", "unpeel", "Personal", .peel),
            ("Stripe card last 4 digits without storing", "claude", "evolve", "Work", .violet),
            ("~/Documents/Projects/unpeel", "zsh", "unpeel", "Personal", .peel),
            ("Gnarlysoft session", "codex", "gnarly", "Work", .violet),
        ]
        activity.recent += more.enumerated().map { index, row in
            item("m\(index)", row.0, command: row.1, project: row.2, status: "Idle", workspace: row.3, tint: row.4)
        }
        return activity
    }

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
    enum Spot {
        /// Bottom-right corner of the screen, where it starts.
        case bottomCorner
        /// Right edge, halfway up.
        case middle
    }

    @ObservedObject var model: MascotPopoverModel
    let dark: Bool
    let spot: Spot

    static let mascotSide: CGFloat = 62

    /// A stand-in screen: the popover's width plus room for the mascot,
    /// tall enough for the popover with margins.
    var canvas: NSSize {
        let popover = MascotPanelPresenter.popoverSize(model)
        return NSSize(width: popover.width + Self.mascotSide + 60, height: max(popover.height + 140, 520))
    }

    /// The mascot in AppKit's bottom-up coordinates, inset like the real
    /// default position.
    var mascot: NSRect {
        let side = Self.mascotSide
        switch spot {
        case .bottomCorner:
            return NSRect(x: canvas.width - 20 - side, y: 20, width: side, height: side)
        case .middle:
            return NSRect(x: canvas.width - 20 - side, y: (canvas.height - side) / 2, width: side, height: side)
        }
    }

    /// The real placement rules, as the presenter runs them.
    var placement: MascotPopoverPlacement {
        MascotPlacement.popoverPlacement(
            size: MascotPanelPresenter.popoverSize(model),
            mascot: mascot,
            area: NSRect(origin: .zero, size: canvas)
        )
    }

    var body: some View {
        let placement = placement
        let height = canvas.height
        ZStack(alignment: .topLeading) {
            Wallpaper(dark: dark)
            MascotPopoverView(
                model: model,
                flatBackground: dark ? Color(white: 0.19) : Color(white: 0.965)
            )
            .shadow(color: .black.opacity(dark ? 0.5 : 0.22), radius: 14, y: 4)
            .frame(width: placement.frame.width, height: placement.frame.height)
            .offset(x: placement.frame.minX, y: height - placement.frame.maxY)
            MascotViewRepresentable(frame: 2, attention: !model.activity.blockers.isEmpty)
                .frame(width: mascot.width, height: mascot.height)
                .offset(x: mascot.minX, y: height - mascot.maxY)
        }
        .frame(width: canvas.width, height: canvas.height, alignment: .topLeading)
        .onAppear { model.placement = placement }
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
