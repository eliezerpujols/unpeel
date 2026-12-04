import AppKit
import SwiftUI
import XCTest
import UnpeelShared
@testable import UnpeelNative

/// THEMES-3: the app publishes the colors its panes use as the
/// `terminal_colors` record (the Host answers headless color queries from
/// it), and offers Codex Sessions a restart when their startup colors no
/// longer match.
@MainActor
final class TerminalColorsPublisherTests: XCTestCase {
    private var home: URL!

    override func setUp() async throws {
        home = FileManager.default.temporaryDirectory
            .appendingPathComponent("unpeel-colors-\(UUID().uuidString.prefix(8))")
    }

    override func tearDown() async throws {
        Theme.colorThemeDark = nil
        Theme.colorThemeLight = nil
        try? FileManager.default.removeItem(at: home)
    }

    private func record(in home: URL) -> TerminalColorsRecord? {
        TerminalColorsRecord(
            json: TerminalThemeModel.readState(home.appendingPathComponent("app-state.json"))[
                TerminalColorsRecord.stateKey
            ]
        )
    }

    func testRecordIsWrittenOnThemeAndAppearanceChangesOnlyWhenValuesChange() throws {
        let themes = TerminalThemeModel(machineHome: home, watch: false)
        let publisher = TerminalColorsPublisher(home: home, live: false)
        var dark = true
        publisher.appearanceIsDark = { dark }
        // Keep an unrelated key to prove the edit is field-preserving.
        try FileManager.default.createDirectory(at: home, withIntermediateDirectories: true)
        try #"{"keep":"me"}"#.write(
            to: home.appendingPathComponent("app-state.json"), atomically: true, encoding: .utf8
        )

        XCTAssertTrue(publisher.publishNow(), "first publish writes")
        var written = try XCTUnwrap(record(in: home))
        XCTAssertTrue(written.isDark)
        XCTAssertEqual(written.dark.palette.count, 16)
        XCTAssertEqual(written, publisher.current)
        XCTAssertEqual(TerminalThemeModel.readState(publisher.stateFile)["keep"] as? String, "me")
        XCTAssertFalse(publisher.publishNow(), "unchanged values never rewrite")

        // Appearance flip.
        dark = false
        XCTAssertTrue(publisher.publishNow())
        written = try XCTUnwrap(record(in: home))
        XCTAssertFalse(written.isDark)
        XCTAssertEqual(written.active, written.light)
        XCTAssertFalse(publisher.publishNow())

        // Theme pick: the light variant becomes Catppuccin Latte's colors.
        themes.select("Catppuccin Latte", forDark: false)
        let latte = try XCTUnwrap(TerminalThemeCatalog.theme(named: "Catppuccin Latte"))
        XCTAssertTrue(publisher.publishNow())
        written = try XCTUnwrap(record(in: home))
        XCTAssertEqual(written.light.foreground, TerminalColorTheme.hexString(latte.foreground).lowercased())
        XCTAssertEqual(written.light.palette[1], TerminalColorTheme.hexString(latte.palette[1]).lowercased())
        XCTAssertFalse(publisher.publishNow())
        // A pick for the other appearance changes the record too.
        themes.select("TokyoNight", forDark: true)
        XCTAssertTrue(publisher.publishNow())
        XCTAssertFalse(publisher.publishNow())
    }

    /// THEMES-4: the record follows what the windows render — the app or
    /// workspace override (`NSApp.appearance`) wins over macOS's own mode,
    /// which with macOS Auto has no `AppleInterfaceStyle` default even
    /// while the system is dark.
    func testRecordFollowsTheRenderedAppearanceNotTheRawMacOSSetting() throws {
        _ = NSApplication.shared
        defer { NSApp.appearance = nil }
        let publisher = TerminalColorsPublisher(home: home, live: false)
        // Default resolver: the rendered appearance.
        NSApp.appearance = NSAppearance(named: .darkAqua)
        XCTAssertTrue(publisher.publishNow())
        XCTAssertEqual(try XCTUnwrap(record(in: home)).appearance, "dark")
        NSApp.appearance = NSAppearance(named: .aqua)
        XCTAssertTrue(publisher.publishNow())
        XCTAssertEqual(try XCTUnwrap(record(in: home)).appearance, "light")
        // A dark override on a light macOS stays dark, publish after publish.
        NSApp.appearance = NSAppearance(named: .darkAqua)
        XCTAssertTrue(publisher.publishNow())
        XCTAssertFalse(publisher.publishNow(), "a steady appearance never rewrites")
        XCTAssertEqual(try XCTUnwrap(record(in: home)).appearance, "dark")
    }

    // MARK: Restart recommendations

    private func manifest(runtime: String?, seen: (String, String?)?) throws -> HostedSessionManifest {
        var root: [String: Any] = [
            "session": ["id": "s1", "project_id": "p", "command": runtime ?? ""],
            "state": "running",
        ]
        if let runtime {
            root["runtime"] = ["currentObservation": ["id": runtime]]
        }
        if let seen {
            var object: [String: Any] = ["appearance": seen.0]
            if let background = seen.1 { object["background"] = background }
            root["terminal_colors_seen"] = object
        }
        return try JSONDecoder().decode(
            HostedSessionManifest.self,
            from: JSONSerialization.data(withJSONObject: root)
        )
    }

    private func colors(dark: Bool, lightBackground: String = "#ffffff") -> TerminalColorsRecord {
        let palette = Array(repeating: "#808080", count: 16)
        return TerminalColorsRecord(
            isDark: dark,
            light: .init(background: lightBackground, foreground: "#09090b", palette: palette),
            dark: .init(background: "#1a1b1d", foreground: "#fafafa", palette: palette)
        )
    }

    func testCodexStartedDarkIsOfferedARestartInLightMode() throws {
        let codex = try manifest(runtime: "codex", seen: ("dark", "#1a1b1d"))
        let recommendation = try XCTUnwrap(
            UnpeelStore.restartRecommendation(for: codex, colors: colors(dark: false))
        )
        XCTAssertEqual(recommendation.action, .restartAgent)
        XCTAssertEqual(recommendation.action?.label, "Restart")
        XCTAssertTrue(recommendation.message.hasPrefix("Codex keeps its old colors until it restarts."))
        XCTAssertEqual(recommendation.token, "colors:light:#ffffff")
        // A new light theme is a new change: a new token, so a dismissal
        // of the previous one does not hide it.
        XCTAssertEqual(
            UnpeelStore.restartRecommendation(
                for: codex, colors: colors(dark: false, lightBackground: "#EFF1F5")
            )?.token,
            "colors:light:#eff1f5"
        )
    }

    func testNoRestartWhenStartupColorsMatchOrRuntimeFollowsLive() throws {
        let light = colors(dark: false)
        // Codex that started after the change (or already matches).
        XCTAssertNil(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: "codex", seen: ("light", "#FFFFFF")), colors: light
        ))
        // Same appearance, surface-answered with no background known.
        XCTAssertNil(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: "codex", seen: ("light", nil)), colors: light
        ))
        // Same appearance, different theme background: offered.
        XCTAssertNotNil(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: "codex", seen: ("light", "#eff1f5")), colors: light
        ))
        // Claude Code follows a live change on its own.
        XCTAssertNil(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: "claude", seen: ("dark", "#1a1b1d")), colors: light
        ))
        // Codex quit back to the shell: nothing in the foreground to restart.
        XCTAssertNil(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: nil, seen: ("dark", "#1a1b1d")), colors: light
        ))
        // Never asked (or an older Host): no evidence, no banner.
        XCTAssertNil(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: "codex", seen: nil), colors: light
        ))
        // No record published yet.
        XCTAssertNil(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: "codex", seen: ("dark", "#1a1b1d")), colors: nil
        ))
    }

    func testOnlyCodexDeclaresStartupOnlyColors() {
        let startupOnly = UnpeelRuntimeCatalog.runtimes.filter { !$0.followsLiveColorScheme }.map(\.slug)
        XCTAssertEqual(startupOnly, ["codex"])
    }

    /// RESUME-1: Restart hides the banner until the replacement host is on
    /// disk; the new manifest has no stamp until the new program asks.
    func testReloadHoldsTheBannerUntilTheReplacementHostAppears() throws {
        let t0 = Date(timeIntervalSince1970: 1_000_000)
        let hold = ReloadBannerHold(replacedHost: 1_000, since: t0)
        // The scan still shows the old host (or has not caught up): hidden.
        XCTAssertTrue(hold.holds(currentHost: 1_000, now: t0.addingTimeInterval(11)))
        // The replacement host is on disk: the hold ends, and its fresh
        // manifest offers nothing until the new program probes.
        XCTAssertFalse(hold.holds(currentHost: 2_000, now: t0.addingTimeInterval(1)))
        let fresh = try manifest(runtime: "codex", seen: nil)
        XCTAssertNil(UnpeelStore.restartRecommendation(for: fresh, colors: colors(dark: true)))
        // A reload that never lands gives the banner back.
        XCTAssertFalse(hold.holds(currentHost: 1_000, now: t0.addingTimeInterval(ReloadBannerHold.limit)))
    }

    /// Opt-in offscreen render of the banner (UNPEEL_COLORS_SNAPSHOT_DIR).
    /// The window is never ordered on screen.
    func testRenderCodexRestartBanner() throws {
        guard let dir = ProcessInfo.processInfo.environment["UNPEEL_COLORS_SNAPSHOT_DIR"],
              !dir.isEmpty else {
            throw XCTSkip("Set UNPEEL_COLORS_SNAPSHOT_DIR to render the banner")
        }
        _ = NSApplication.shared
        let recommendation = try XCTUnwrap(UnpeelStore.restartRecommendation(
            for: try manifest(runtime: "codex", seen: ("dark", "#1a1b1d")), colors: colors(dark: false)
        ))
        let size = NSSize(width: 720, height: 44)
        let view = RestartRecommendedBar(
            recommendation: recommendation, background: Color.white, onRestart: {}, onDismiss: {}
        )
        .frame(width: size.width, height: size.height)
        let appearance = NSAppearance(named: .aqua)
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
        for _ in 0..<6 {
            host.layoutSubtreeIfNeeded()
            RunLoop.main.run(until: Date().addingTimeInterval(0.05))
        }
        host.display()
        let rep = try XCTUnwrap(host.bitmapImageRepForCachingDisplay(in: host.bounds))
        host.cacheDisplay(in: host.bounds, to: rep)
        try FileManager.default.createDirectory(atPath: dir, withIntermediateDirectories: true)
        try XCTUnwrap(rep.representation(using: .png, properties: [:]))
            .write(to: URL(fileURLWithPath: dir).appendingPathComponent("codex-restart-banner.png"))
        XCTAssertFalse(window.isVisible)
        window.contentView = nil
        window.close()
    }
}
