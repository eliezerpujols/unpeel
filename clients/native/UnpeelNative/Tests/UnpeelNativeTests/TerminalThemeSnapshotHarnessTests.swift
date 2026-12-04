import AppKit
import SwiftUI
import XCTest
@testable import UnpeelNative

/// Offscreen review renders for Settings ▸ Appearance ▸ Themes: the picker
/// (light + dark), the app with Default and three themes, and one pane before
/// and after a live change. Opt-in: set UNPEEL_THEME_SNAPSHOT_DIR and a
/// private UNPEEL_HOME. Windows are never ordered on screen.
///
/// The terminal area is drawn by SwiftUI from the exact `TerminalPaneStyle`
/// handed to Ghostty (Metal surfaces do not render into `cacheDisplay`); the
/// sidebar, frame and surface around it are the real chrome views.
@MainActor
final class TerminalThemeSnapshotHarnessTests: XCTestCase {
    private var outDir = ""
    private var model: TerminalThemeModel!

    override func tearDown() async throws {
        Theme.colorThemeDark = nil
        Theme.colorThemeLight = nil
    }

    func testRenderThemes() throws {
        let env = ProcessInfo.processInfo.environment
        guard let dir = env["UNPEEL_THEME_SNAPSHOT_DIR"], !dir.isEmpty else {
            throw XCTSkip("Set UNPEEL_THEME_SNAPSHOT_DIR to render theme snapshots")
        }
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Theme snapshots need a private UNPEEL_HOME")
        }
        outDir = dir
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        _ = NSApplication.shared
        SelectionChipPaint.rendersFlatForSnapshots = true
        defer { SelectionChipPaint.rendersFlatForSnapshots = false }
        model = TerminalThemeModel(
            machineHome: URL(fileURLWithPath: home).appendingPathComponent("theme-home"),
            watch: false
        )
        model.select("default", forDark: true)
        model.select("default", forDark: false)

        let store = UnpeelStore(deferInitialScan: true)
        let folder = URL(fileURLWithPath: home).appendingPathComponent("website")
        try FileManager.default.createDirectory(at: folder, withIntermediateDirectories: true)
        let project = Project(
            id: "p1", name: "website", path: folder.path,
            parentProjectID: nil, sortOrder: nil, isFolder: nil,
            worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
        )
        let now = Int64(Date().timeIntervalSince1970 * 1000)
        let sessions = [
            SessionEntry(id: "s1", projectID: "p1", label: "Fix the pricing page",
                         command: "claude", createdAt: now - 3_600_000, status: .busy),
            SessionEntry(id: "s2", projectID: "p1", label: "Release notes",
                         command: "codex", createdAt: now - 1_800_000, status: .idle),
            SessionEntry(id: "s3", projectID: "p1", label: "Terminal",
                         command: "", createdAt: now - 600_000, status: .idle),
        ]
        store.expandedProjectIDs.insert("p1")
        store.setSessionsForTesting(projects: [project], sessions: sessions, selectedSessionID: "s3")

        // 1. The picker, light and dark.
        model.select("TokyoNight", forDark: true)
        model.select("Catppuccin Latte", forDark: false)
        for (mode, dark) in [("dark", true), ("light", false)] {
            let picker = Form { TerminalThemesSection(model: model, editingDark: dark) }
                .settingsForm()
                .frame(width: 720, height: 980)
                .background(SurfaceBackdrop())
            try render(picker, size: NSSize(width: 720, height: 980), dark: dark,
                       to: "picker-\(mode).png")
        }

        // 2. The app: Default (both modes) and three themes.
        let looks: [(file: String, dark: Bool, theme: String)] = [
            ("app-default-dark.png", true, "default"),
            ("app-default-light.png", false, "default"),
            ("app-tokyonight-dark.png", true, "TokyoNight"),
            ("app-gruvbox-dark.png", true, "Gruvbox Dark"),
            ("app-catppuccin-latte-light.png", false, "Catppuccin Latte"),
        ]
        for look in looks {
            model.select(look.theme, forDark: look.dark)
            try render(AppMock(store: store), size: AppMock.size, dark: look.dark, to: look.file)
        }

        // 3. One pane, before and after a live change: the SAME hosting view
        // and the SAME retained Ghostty pane, re-rendered after the pick.
        model.select("Nord", forDark: true)
        let cache = RemoteGhosttyPaneCache()
        let key = RemoteTerminalPaneKey(hostID: "snapshot", sessionID: "s3")
        let pane = cache.pane(for: key, style: .resolved(), onInput: { _ in }, onResize: { _ in })
        let host = makeHost(AppMock(store: store), size: AppMock.size, dark: true)
        try capture(host, to: "live-before-nord.png")
        let before = pane.appliedThemeConfig.dark
        model.select("Rose Pine", forDark: true)
        try capture(host, to: "live-after-rose-pine.png")
        let after = pane.appliedThemeConfig.dark
        XCTAssertTrue(cache.existingPane(for: key) === pane)
        XCTAssertNotEqual(before, after)
        let proof = """
        Same RemoteGhosttyTerminalPane object before and after: \(cache.existingPane(for: key) === pane)
        Ghostty dark theme config BEFORE (Nord):
        \(before)

        Ghostty dark theme config AFTER (Rose Pine, applied live, no rebuild):
        \(after)
        """
        try proof.write(
            to: URL(fileURLWithPath: outDir).appendingPathComponent("live-change-pane-config.txt"),
            atomically: true, encoding: .utf8
        )
        host.window?.contentView = nil
        host.window?.close()
    }

    // MARK: Rendering

    private func makeHost<V: View>(_ view: V, size: NSSize, dark: Bool) -> NSHostingView<V> {
        let appearance = NSAppearance(named: dark ? .darkAqua : .aqua)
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
        return host
    }

    private func capture(_ host: NSView, to name: String) throws {
        for _ in 0..<8 {
            host.layoutSubtreeIfNeeded()
            RunLoop.main.run(until: Date().addingTimeInterval(0.06))
        }
        host.layoutSubtreeIfNeeded()
        host.display()
        let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
        host.cacheDisplay(in: host.bounds, to: rep)
        let png = try XCTUnwrap(rep.representation(using: .png, properties: [:]))
        try png.write(to: URL(fileURLWithPath: outDir).appendingPathComponent(name))
        XCTAssertFalse(host.window?.isVisible ?? false)
    }

    private func render<V: View>(_ view: V, size: NSSize, dark: Bool, to name: String) throws {
        let host = makeHost(view, size: size, dark: dark)
        try capture(host, to: name)
        host.window?.contentView = nil
        host.window?.close()
    }
}

/// The window: real frame backdrop + real sidebar, and a terminal card on the
/// real surface backdrop whose text is painted from the resolved pane style.
private struct AppMock: View {
    static let size = NSSize(width: 1100, height: 560)
    @ObservedObject var store: UnpeelStore
    @ObservedObject private var tint = AppTintModel.shared

    var body: some View {
        HStack(spacing: 0) {
            SidebarView(store: store, sessionDragController: SidebarSessionDragController())
                .frame(width: 270)
            ZStack {
                SurfaceBackdrop()
                TerminalTextMock()
            }
            .clipShape(RoundedRectangle(cornerRadius: Theme.contentCornerRadius, style: .continuous))
            .padding([.top, .trailing, .bottom], Theme.surfaceInset)
        }
        .background(SidebarBackground())
        .frame(width: Self.size.width, height: Self.size.height)
    }
}

/// `ls --color`, a git status and the 16-color grid in the pane's colors.
private struct TerminalTextMock: View {
    @Environment(\.colorScheme) private var scheme
    @ObservedObject private var tint = AppTintModel.shared

    var body: some View {
        let style = TerminalPaneStyle.resolved()
        let v = scheme == .dark ? style.dark : style.light
        func c(_ index: Int) -> Color { Color(hexString: v.palette[index]) }
        let fg = Color(hexString: v.foreground)
        return VStack(alignment: .leading, spacing: 3) {
            line([("~/website", c(4)), (" on ", fg), ("main", c(5)), (" ❯ ", c(2)), ("ls --color", fg)])
            line([("app/  ", c(12)), ("public/  ", c(12)), ("deploy.sh*  ", c(10)),
                  ("README.md  ", fg), ("package.json  ", fg), ("logo.svg", c(13))])
            line([("~/website", c(4)), (" on ", fg), ("main", c(5)), (" ❯ ", c(2)), ("git status -s", fg)])
            line([(" M ", c(1)), ("app/pricing/page.tsx", fg)])
            line([("A  ", c(2)), ("app/pricing/plans.ts", fg)])
            line([("?? ", c(9)), ("notes.md", fg)])
            line([("~/website", c(4)), (" on ", fg), ("main", c(5)), (" ❯ ", c(2)), ("palette", fg)])
            ForEach(0..<2, id: \.self) { row in
                HStack(spacing: 0) {
                    ForEach(0..<8, id: \.self) { column in
                        let index = row * 8 + column
                        Text(String(format: " %2d ", index))
                            .foregroundStyle(index == 0 || index == 8 ? fg : Color(hexString: v.background))
                            .frame(width: 46, height: 20)
                            .background(c(index))
                    }
                }
            }
            HStack(spacing: 0) {
                line([("~/website", c(4)), (" on ", fg), ("main", c(5)), (" ❯ ", c(2))])
                Rectangle().fill(Color(hexString: v.cursorColor)).frame(width: 8, height: 15)
            }
            Spacer()
        }
        .font(.system(size: 13, design: .monospaced))
        .padding(14)
        .frame(maxWidth: .infinity, maxHeight: .infinity, alignment: .topLeading)
    }

    private func line(_ parts: [(String, Color)]) -> Text {
        parts.reduce(Text("")) { $0 + Text($1.0).foregroundColor($1.1) }
    }
}
