import AppKit
import XCTest
@testable import UnpeelNative

/// Settings ▸ Appearance ▸ Themes: catalog, terminal mapping, chrome
/// derivation, the app-wide settings keys and the live restyle of panes
/// that already exist. Every model here runs on a private temp home.
@MainActor
final class TerminalColorThemeTests: XCTestCase {
    private var home: URL!

    override func setUp() async throws {
        home = FileManager.default.temporaryDirectory
            .appendingPathComponent("unpeel-themes-\(UUID().uuidString.prefix(8))")
        try FileManager.default.createDirectory(at: home, withIntermediateDirectories: true)
        Theme.colorThemeDark = nil
        Theme.colorThemeLight = nil
    }

    override func tearDown() async throws {
        Theme.colorThemeDark = nil
        Theme.colorThemeLight = nil
        try? FileManager.default.removeItem(at: home)
    }

    private func theme(_ name: String) throws -> TerminalColorTheme {
        try XCTUnwrap(TerminalThemeCatalog.theme(named: name), name)
    }

    // MARK: Catalog

    func testCatalogLookupIsCaseInsensitiveAndDefaultsToNil() throws {
        XCTAssertEqual(TerminalThemeCatalog.builtIn.count, 485)
        XCTAssertEqual(TerminalThemeCatalog.theme(named: "catppuccin MOCHA")?.name, "Catppuccin Mocha")
        XCTAssertNil(TerminalThemeCatalog.theme(named: "default"))
        XCTAssertNil(TerminalThemeCatalog.theme(named: "Default"))
        XCTAssertNil(TerminalThemeCatalog.theme(named: ""))
        XCTAssertNil(TerminalThemeCatalog.theme(named: nil))
        XCTAssertNil(TerminalThemeCatalog.theme(named: "No Such Theme"))
        for theme in TerminalThemeCatalog.builtIn {
            XCTAssertEqual(theme.palette.count, 16, theme.name)
        }
    }

    func testCuratedThemesExistWithTheRightDarkness() {
        XCTAssertEqual(TerminalThemeCatalog.curated(dark: true).count, 12)
        XCTAssertEqual(TerminalThemeCatalog.curated(dark: false).count, 12)
        for name in TerminalThemeCatalog.curatedDark {
            XCTAssertEqual(TerminalThemeCatalog.theme(named: name)?.isDark, true, name)
        }
        for name in TerminalThemeCatalog.curatedLight {
            XCTAssertEqual(TerminalThemeCatalog.theme(named: name)?.isDark, false, name)
        }
        let dark = TerminalThemeCatalog.search("solarized", dark: true)
        XCTAssertFalse(dark.isEmpty)
        XCTAssertTrue(dark.allSatisfy(\.isDark))
        XCTAssertTrue(TerminalThemeCatalog.search("", dark: false).allSatisfy { !$0.isDark })
    }

    func testCustomGhosttyThemeFilesParseAndWin() throws {
        let text = """
        # my theme
        background = #101820
        foreground = f0f0f0
        cursor-color = #ff8800
        palette = 0=#000000
        palette = 4=#3366ff
        palette = 99=#ffffff
        """
        let custom = try XCTUnwrap(TerminalThemeCatalog.parseGhosttyTheme(text, name: "Nord"))
        XCTAssertEqual(custom.background, 0x101820)
        XCTAssertEqual(custom.foreground, 0xF0F0F0)
        XCTAssertEqual(custom.cursor, 0xFF8800)
        XCTAssertEqual(custom.palette[4], 0x3366FF)
        XCTAssertEqual(custom.palette.count, 16)
        XCTAssertEqual(TerminalThemeCatalog.theme(named: "nord", custom: [custom])?.source, .custom)
        XCTAssertNil(TerminalThemeCatalog.parseGhosttyTheme("foreground = #ffffff", name: "x"))
    }

    // MARK: Mapping

    func testThemeMapsToTheTerminalVariantIncludingThePalette() throws {
        let nord = try theme("Nord")
        let variant = nord.paneVariant
        XCTAssertEqual(variant.background, "#2e3440")
        XCTAssertEqual(variant.foreground, "#d8dee9")
        XCTAssertEqual(variant.cursorColor, nord.cursor.map(TerminalColorTheme.hexString))
        XCTAssertEqual(variant.palette.count, 16)
        XCTAssertEqual(variant.palette, nord.palette.map(TerminalColorTheme.hexString))
        XCTAssertEqual(variant.palette[1], "#bf616a")

        let shipped = TerminalPaneStyle.resolved()
        Theme.colorThemeDark = nord
        let style = TerminalPaneStyle.resolved()
        XCTAssertEqual(style.dark.background, variant.background)
        XCTAssertEqual(style.dark.foreground, variant.foreground)
        XCTAssertEqual(style.dark.palette, variant.palette)
        XCTAssertEqual(style.dark.selectionBackground, variant.selectionBackground)
        // The light pick is still Default.
        XCTAssertEqual(style.light.palette, shipped.light.palette)
        XCTAssertEqual(style.light.background, shipped.light.background)
    }

    func testProviderThemedSessionsKeepTheShippedPalette() throws {
        Theme.colorThemeDark = try theme("Dracula")
        Theme.colorThemeLight = try theme("GitHub Light Default")
        Theme.colorThemeDark = nil
        let unthemed = TerminalPaneStyle.resolved(command: "opencode")
        Theme.colorThemeDark = try theme("Dracula")
        let opencode = TerminalPaneStyle.resolved(command: "opencode")
        let grok = TerminalPaneStyle.resolved(command: "grok")
        XCTAssertFalse(opencode.appliesColorTheme)
        XCTAssertFalse(grok.appliesColorTheme)
        XCTAssertEqual(opencode.dark.palette, unthemed.dark.palette)
        XCTAssertEqual(opencode.dark.background, unthemed.dark.background)
        XCTAssertNotEqual(opencode.dark.background, "#282a36")
        // A plain shell does follow the theme.
        XCTAssertEqual(TerminalPaneStyle.resolved(command: "zsh").dark.background, "#282a36")
        // And the provider frame keeps the shipped canvas.
        let frame = TerminalFrameStyle.resolved(command: "opencode", background: nil, canvasOverride: nil)
        XCTAssertEqual(
            Self.resolve(frame.backgroundColor, dark: true),
            Self.resolve(Theme.unthemedTerminalBackgroundNSColor, dark: true)
        )
    }

    // MARK: Chrome

    func testChromeTokensDeriveFromTheTheme() throws {
        let nord = try theme("Nord")
        let latte = try theme("Catppuccin Latte")
        let shippedDarkSurface = Self.resolve(Theme.terminalBackgroundNSColor, dark: true)
        Theme.colorThemeDark = nord
        Theme.colorThemeLight = latte

        XCTAssertEqual(Self.resolve(Theme.terminalBackgroundNSColor, dark: true), nord.background)
        XCTAssertEqual(Self.resolve(Theme.terminalBackgroundNSColor, dark: false), latte.background)
        XCTAssertNotEqual(shippedDarkSurface, nord.background)
        // The pane canvas Ghostty paints is the same hex: flush, no inset.
        XCTAssertEqual(
            TerminalPaneStyle.resolved().dark.background,
            TerminalColorTheme.hexString(nord.background)
        )
        XCTAssertEqual(Self.resolve(NSColor(Theme.appBackground), dark: true), nord.chrome.frame)
        XCTAssertEqual(Self.resolve(NSColor(Theme.foreground), dark: true), nord.chrome.foreground)
        XCTAssertEqual(Self.resolve(NSColor(Theme.foreground), dark: false), latte.chrome.foreground)
        XCTAssertEqual(Self.resolve(NSColor(Theme.themeAccent), dark: true), nord.chrome.accent)
        // Frame one step below the surface in dark themes.
        XCTAssertLessThan(
            TerminalColorTheme.perceivedBrightness(nord.chrome.frame),
            TerminalColorTheme.perceivedBrightness(nord.background)
        )

        Theme.colorThemeDark = nil
        XCTAssertEqual(Self.resolve(Theme.terminalBackgroundNSColor, dark: true), shippedDarkSurface)
    }

    func testChromeTextKeepsAAContrastForEveryCuratedTheme() {
        for theme in TerminalThemeCatalog.curated(dark: true) + TerminalThemeCatalog.curated(dark: false) {
            let chrome = theme.chrome
            XCTAssertGreaterThanOrEqual(
                TerminalColorTheme.contrastRatio(chrome.foreground, chrome.surface), 4.5, theme.name
            )
            XCTAssertGreaterThanOrEqual(
                TerminalColorTheme.contrastRatio(chrome.foreground, chrome.frame), 4.5, theme.name
            )
        }
    }

    // MARK: Settings keys

    func testPicksRoundTripThroughTheMachineAppStateAndUnknownFallsBack() throws {
        let stateFile = home.appendingPathComponent("app-state.json")
        try Data(#"{"projects":[],"kept":{"x":1}}"#.utf8).write(to: stateFile)
        let model = TerminalThemeModel(machineHome: home, watch: false)
        XCTAssertEqual(model.darkName, "default")

        model.select("rose pine", forDark: true)
        model.select("Rose Pine Dawn", forDark: false)
        XCTAssertEqual(model.darkName, "Rose Pine")
        XCTAssertEqual(Theme.colorThemeDark?.name, "Rose Pine")
        let saved = TerminalThemeModel.readState(stateFile)
        XCTAssertEqual(saved["terminal_theme_dark"] as? String, "Rose Pine")
        XCTAssertEqual(saved["terminal_theme_light"] as? String, "Rose Pine Dawn")
        XCTAssertEqual((saved["kept"] as? [String: Int])?["x"], 1)

        // A second instance (another workspace) reads the same picks.
        let peer = TerminalThemeModel(machineHome: home, watch: false)
        XCTAssertEqual(peer.darkName, "Rose Pine")
        XCTAssertEqual(peer.lightName, "Rose Pine Dawn")

        // What `unpeel settings set` writes, including a stale name.
        var root = saved
        root["terminal_theme_dark"] = "Gone Theme"
        root["terminal_theme_light"] = "default"
        try JSONSerialization.data(withJSONObject: root).write(to: stateFile)
        peer.reloadFromDisk()
        XCTAssertEqual(peer.darkName, "default")
        XCTAssertEqual(peer.lightName, "default")
        XCTAssertNil(Theme.colorThemeDark)
        XCTAssertNil(Theme.colorThemeLight)
    }

    func testWatcherAppliesAnExternalWriteLive() throws {
        let stateFile = home.appendingPathComponent("app-state.json")
        let model = TerminalThemeModel(machineHome: home, watch: true)
        XCTAssertNil(Theme.colorThemeDark)
        let changed = expectation(forNotification: .unpeelTerminalThemeChanged, object: nil)
        try Data(#"{"terminal_theme_dark":"Kanagawa Wave"}"#.utf8)
            .write(to: stateFile, options: .atomic)
        wait(for: [changed], timeout: 3)
        XCTAssertEqual(model.darkName, "Kanagawa Wave")
        XCTAssertEqual(Theme.colorThemeDark?.name, "Kanagawa Wave")
    }

    // MARK: Live panes

    /// A retained, detached remote pane (never in a window) takes a theme
    /// change in place: same object, new colors in the Ghostty controller.
    func testThemeChangeUpdatesAnExistingDetachedRemotePane() throws {
        let cache = RemoteGhosttyPaneCache()
        let key = RemoteTerminalPaneKey(hostID: "host", sessionID: "s1")
        var style = TerminalPaneStyle.resolved()
        let pane = cache.pane(for: key, style: style, onInput: { _ in }, onResize: { _ in })
        XCTAssertNil(pane.window)
        XCTAssertFalse(pane.appliedThemeConfig.dark.contains("#bf616a"))

        let model = TerminalThemeModel(machineHome: home, watch: false)
        model.select("Nord", forDark: true)

        XCTAssertTrue(cache.existingPane(for: key) === pane)
        XCTAssertEqual(pane.currentPaneStyle.dark.background, "#2e3440")
        XCTAssertTrue(pane.appliedThemeConfig.dark.contains("#2e3440"), pane.appliedThemeConfig.dark)
        XCTAssertTrue(pane.appliedThemeConfig.dark.contains("#bf616a"))

        // A pinned (Host-resolved) canvas survives the retheme.
        style = TerminalPaneStyle.resolved()
        style.overrideBackground("#123456")
        let pinnedKey = RemoteTerminalPaneKey(hostID: "host", sessionID: "s2")
        let pinned = cache.pane(for: pinnedKey, style: style, onInput: { _ in }, onResize: { _ in })
        model.select("Dracula", forDark: true)
        XCTAssertEqual(pinned.currentPaneStyle.dark.background, "#123456")
        XCTAssertEqual(pinned.currentPaneStyle.dark.foreground, "#f8f8f2")
        XCTAssertEqual(pane.currentPaneStyle.dark.background, "#282a36")
    }

    /// The local SurfaceCache: a retained pane that is not on screen is
    /// restyled in place by the theme notification.
    func testThemeChangeUpdatesAnExistingDetachedLocalPane() throws {
        let cache = SurfaceCache()
        let session = SessionEntry(
            id: "theme-test", projectID: "project", label: "shell",
            command: "", createdAt: 0, status: .idle
        )
        let pane = cache.pane(for: session, workingDirectory: home.path, sessionsDir: home)
        XCTAssertNil(pane.window)
        let before = pane.appliedThemeConfig.dark

        let model = TerminalThemeModel(machineHome: home, watch: false)
        model.select("Gruvbox Dark", forDark: true)
        model.select("Gruvbox Light", forDark: false)

        XCTAssertTrue(cache.pane(for: session, workingDirectory: home.path, sessionsDir: home) === pane)
        let gruvbox = try theme("Gruvbox Dark")
        XCTAssertNotEqual(pane.appliedThemeConfig.dark, before)
        XCTAssertTrue(pane.appliedThemeConfig.dark.contains(TerminalColorTheme.hexString(gruvbox.background)))
        let light = try theme("Gruvbox Light")
        XCTAssertTrue(pane.appliedThemeConfig.light.contains(TerminalColorTheme.hexString(light.background)))

        model.select("default", forDark: true)
        XCTAssertEqual(pane.appliedThemeConfig.dark, before)
    }

    // MARK: Helpers

    static func resolve(_ color: NSColor, dark: Bool) -> UInt32 {
        var result: UInt32 = 0
        let appearance = NSAppearance(named: dark ? .darkAqua : .aqua)!
        appearance.performAsCurrentDrawingAppearance {
            let rgb = color.usingColorSpace(.sRGB) ?? color
            result = TerminalColorTheme.pack(
                Double(rgb.redComponent * 255),
                Double(rgb.greenComponent * 255),
                Double(rgb.blueComponent * 255)
            )
        }
        return result
    }
}
