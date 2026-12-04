import XCTest
@testable import UnpeelNative

/// THEMES-5: an open Codex restarts by itself (restart-with-resume) when the
/// colors it started with no longer match, without ever interrupting.
@MainActor
final class AgentColorAutoRestartTests: XCTestCase {
    private let t0 = Date(timeIntervalSince1970: 1_000_000)

    private func candidate(
        _ status: SessionStatus = .idle,
        token: String = "colors:dark:#1a1b26",
        draft: Bool = false,
        canRestart: Bool = true
    ) -> AgentColorAutoRestart.Candidate {
        .init(sessionID: "s1", token: token, status: status, composerDraft: draft, canRestart: canRestart)
    }

    func testIdleMismatchRestartsOnceAfterTheDebounce() {
        var auto = AgentColorAutoRestart()
        auto.noteColorsChanged(at: t0)
        // Still flipping through the picker: wait.
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: t0.addingTimeInterval(0.4)), .wait)
        XCTAssertNotNil(auto.debounceDeadline(now: t0.addingTimeInterval(0.4)))
        auto.noteColorsChanged(at: t0.addingTimeInterval(1))
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: t0.addingTimeInterval(2)), .wait)
        // 1.5 s after the last change: restart, once.
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: t0.addingTimeInterval(2.6)), .restart)
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: t0.addingTimeInterval(3)), .wait)
    }

    func testBusySessionWaitsForIdle() {
        var auto = AgentColorAutoRestart()
        XCTAssertEqual(auto.decide(candidate(.busy), enabled: true, now: t0), .wait)
        XCTAssertEqual(auto.decide(candidate(.starting), enabled: true, now: t0), .wait)
        XCTAssertEqual(auto.decide(candidate(.idle), enabled: true, now: t0.addingTimeInterval(30)), .restart)
    }

    func testBlockedSessionWaits() {
        var auto = AgentColorAutoRestart()
        XCTAssertEqual(auto.decide(candidate(.attention), enabled: true, now: t0), .wait)
        XCTAssertEqual(auto.decide(candidate(.attention), enabled: true, now: t0.addingTimeInterval(60)), .wait)
        XCTAssertEqual(auto.decide(candidate(.idle), enabled: true, now: t0.addingTimeInterval(61)), .restart)
    }

    func testDraftInTheComposerBlocksTheRestart() {
        var auto = AgentColorAutoRestart()
        XCTAssertEqual(auto.decide(candidate(draft: true), enabled: true, now: t0), .wait)
        XCTAssertEqual(auto.decide(candidate(draft: true), enabled: true, now: t0.addingTimeInterval(600)), .wait)
        // Sent or cleared.
        XCTAssertEqual(auto.decide(candidate(draft: false), enabled: true, now: t0.addingTimeInterval(601)), .restart)
    }

    func testStillMismatchedAfterARestartFallsBackToTheBannerWithoutLooping() {
        var auto = AgentColorAutoRestart()
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: t0), .restart)
        // The old stamp lingers until the new process asks: no banner yet.
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: t0.addingTimeInterval(5)), .wait)
        // Past the settle window it never restarts again for this record.
        let late = t0.addingTimeInterval(AgentColorAutoRestart.settleGrace + 1)
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: late), .banner)
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: late.addingTimeInterval(60)), .banner)
        // A new record change is a new chance.
        XCTAssertEqual(
            auto.decide(candidate(token: "colors:light:#ffffff"), enabled: true, now: late.addingTimeInterval(61)),
            .restart
        )
    }

    func testAReloadsFreshUnstampedManifestDoesNotReArmTheRestart() {
        var auto = AgentColorAutoRestart()
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: t0), .restart)
        // The reload's new manifest has no stamp yet (no candidate), the
        // Session is still live: its restart is remembered.
        auto.retain(live: ["s1"])
        // The new Codex was told the wrong colors again: no second restart.
        let late = t0.addingTimeInterval(AgentColorAutoRestart.settleGrace + 1)
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: late), .banner)
        // A Session that is gone forgets it.
        auto.retain(live: [])
        XCTAssertEqual(auto.decide(candidate(), enabled: true, now: late), .restart)
    }

    func testMatchingStampNeverRestarts() throws {
        // A matching stamp produces no candidate at all.
        let palette = Array(repeating: "#808080", count: 16)
        let colors = TerminalColorsRecord(
            isDark: true,
            light: .init(background: "#ffffff", foreground: "#000000", palette: palette),
            dark: .init(background: "#1a1b26", foreground: "#c0caf5", palette: palette)
        )
        let manifest = try JSONDecoder().decode(HostedSessionManifest.self, from: JSONSerialization.data(withJSONObject: [
            "session": ["id": "s1", "project_id": "p", "command": "codex"],
            "state": "running",
            "runtime": ["currentObservation": ["id": "codex"]],
            "terminal_colors_seen": ["appearance": "dark", "background": "#1A1B26"],
            "composer_draft": true,
        ] as [String: Any]))
        XCTAssertNil(UnpeelStore.colorRestartRecommendation(for: manifest, colors: colors))
        XCTAssertTrue(manifest.composerDraft)
    }

    func testToggleOffOrNoRestartPathGivesTheBannerOnly() {
        var auto = AgentColorAutoRestart()
        XCTAssertEqual(auto.decide(candidate(), enabled: false, now: t0), .banner)
        // Remote scope (or a Session that cannot relaunch): banner only.
        XCTAssertEqual(auto.decide(candidate(canRestart: false), enabled: true, now: t0), .banner)
    }

    func testSettingRoundTripsThroughTheMachineHomeAndDefaultsOn() throws {
        let home = FileManager.default.temporaryDirectory
            .appendingPathComponent("unpeel-autorestart-\(UUID().uuidString.prefix(8))")
        defer {
            try? FileManager.default.removeItem(at: home)
            Theme.colorThemeDark = nil
            Theme.colorThemeLight = nil
        }
        let model = TerminalThemeModel(machineHome: home, watch: false)
        XCTAssertTrue(model.restartAgentsOnThemeChange)
        model.setRestartAgentsOnThemeChange(false)
        XCTAssertEqual(
            TerminalThemeModel.readState(model.stateFile)["restart_agents_on_theme_change"] as? Bool, false
        )
        // Another instance (or `unpeel settings`) reads the same value.
        XCTAssertFalse(TerminalThemeModel(machineHome: home, watch: false).restartAgentsOnThemeChange)
        model.setRestartAgentsOnThemeChange(true)
        XCTAssertTrue(TerminalThemeModel(machineHome: home, watch: false).restartAgentsOnThemeChange)
    }
}
