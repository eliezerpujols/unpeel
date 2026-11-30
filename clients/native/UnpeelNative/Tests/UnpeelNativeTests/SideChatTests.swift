import AppKit
import Foundation
import XCTest
import UnpeelShared
@testable import UnpeelNative

/// The New tab picker's Side chat: where the tile shows, which agent it
/// starts, the starter prompt, when that prompt is delivered, and that the
/// launch itself stays plain.
@MainActor
final class SideChatTests: XCTestCase {
    private let claude = Preset(id: "claude", label: "Claude Code", command: "claude", enabled: true, quickLaunch: false)
    private let codex = Preset(id: "codex", label: "Codex", command: "codex", enabled: true, quickLaunch: false)

    private func main(sourcePresetID: String?, command: String = "codex") -> SessionEntry {
        var entry = SessionEntry(
            id: "s-main-1", projectID: "p", label: "Plan the launch week",
            command: command, createdAt: 1, status: .idle
        )
        entry.sourcePresetID = sourcePresetID
        return entry
    }

    // MARK: Tile

    func testTileShowsOnlyWithAMainSessionBetweenFilesAndAgent() {
        let presets = [Preset.newTerminal, claude, codex]
        // The full-page launcher and any launcher without a main Session.
        let plain = LauncherGrid.choices(presets: presets, query: "", includesFiles: true)
        XCTAssertFalse(plain.contains { $0.id == LauncherChoice.sideChat(enabled: true).id })

        let sidePanel = LauncherGrid.choices(presets: presets, query: "", includesFiles: true, sideChat: true)
        XCTAssertEqual(sidePanel.map(\.label), [Preset.newTerminal.label, "Files", "Side chat", "Agent"])
        // Search finds it.
        let searched = LauncherGrid.choices(presets: presets, query: "side", includesFiles: true, sideChat: true)
        XCTAssertEqual(searched, [.sideChat(enabled: true)])
    }

    func testDisabledTileIgnoresReturnAndEnabledTileLaunches() {
        let disabled: [LauncherChoice] = [.sideChat(enabled: false)]
        XCTAssertEqual(LauncherGrid.handle(.launch, selected: 0, choices: disabled, columns: 4), .ignored)
        let enabled: [LauncherChoice] = [.sideChat(enabled: true)]
        XCTAssertEqual(
            LauncherGrid.handle(.launch, selected: 0, choices: enabled, columns: 4),
            .launch(.sideChat(enabled: true))
        )
        XCTAssertEqual(SideChat.noAgentHelp, "Add an agent in Settings ▸ Agents")
    }

    // MARK: Agent choice

    func testAgentIsTheMainSessionsPresetThenTheFirstAgentThenNone() {
        let presets = [Preset.newTerminal, claude, codex]
        XCTAssertEqual(SideChat.agentPreset(main: main(sourcePresetID: "codex"), presets: presets), codex)
        // Main's preset disabled (or gone): the first enabled agent.
        var disabledCodex = codex
        disabledCodex.enabled = false
        XCTAssertEqual(
            SideChat.agentPreset(main: main(sourcePresetID: "codex"), presets: [.newTerminal, claude, disabledCodex]),
            claude
        )
        // Main is a plain terminal: the first enabled agent.
        XCTAssertEqual(SideChat.agentPreset(main: main(sourcePresetID: nil, command: ""), presets: presets), claude)
        // No agents: nil, so the tile is disabled.
        XCTAssertNil(SideChat.agentPreset(main: main(sourcePresetID: "codex"), presets: [.newTerminal, disabledCodex]))
    }

    // MARK: Prompt and label

    func testPromptNamesTheMainSessionAndItsID() {
        let prompt = SideChat.prompt(mainTitle: "Plan the launch week", sessionID: "s-main-1")
        XCTAssertTrue(prompt.contains("\"Plan the launch week\""))
        XCTAssertTrue(prompt.contains("session id s-main-1"))
        XCTAssertTrue(prompt.contains("Unpeel sessions tools"))
        XCTAssertFalse(prompt.contains("\n"), "one line: no multi-line paste prompt")
    }

    func testTabLabel() {
        XCTAssertEqual(SideChat.tabLabel(mainTitle: "Plan the launch week"), "Side chat · Plan the launch week")
    }

    // MARK: Delivery

    func testPromptIsSentOnlyAfterTheHostReportsReadyAndSubmittedOnce() {
        let start = Date(timeIntervalSince1970: 1000)
        var deliveries = SideChatDeliveries()
        deliveries.queue("hello", for: "chat", now: start)
        var row = SideChatDeliveries.Row(activity: .starting, source: nil)

        // Starting, idle-without-a-report, and working: wait.
        XCTAssertTrue(deliveries.evaluate(now: start + 1) { _ in row }.isEmpty)
        row = .init(activity: .idle, source: nil)
        XCTAssertTrue(deliveries.evaluate(now: start + 2) { _ in row }.isEmpty)
        row = .init(activity: .working, source: "hooks")
        XCTAssertTrue(deliveries.evaluate(now: start + 3) { _ in row }.isEmpty)

        // The agent's own report says idle: paste and submit.
        row = .init(activity: .idle, source: "program")
        let sent = deliveries.evaluate(now: start + 4) { _ in row }
        XCTAssertEqual(sent.count, 1)
        XCTAssertEqual(sent.first?.text, "hello")
        XCTAssertEqual(sent.first?.submit, true)
        XCTAssertTrue(deliveries.isEmpty)
        // Never again.
        XCTAssertTrue(deliveries.evaluate(now: start + 5) { _ in row }.isEmpty)
        XCTAssertTrue(deliveries.notes.isEmpty)

        for source in ["hooks", "screen"] {
            var other = SideChatDeliveries()
            other.queue("x", for: "c", now: start)
            XCTAssertEqual(other.evaluate(now: start + 1) { _ in .init(activity: .done, source: source) }.first?.submit, true)
        }
    }

    func testTimeoutPastesWithoutSubmittingAndShowsTheNote() {
        let start = Date(timeIntervalSince1970: 1000)
        var deliveries = SideChatDeliveries()
        deliveries.queue("hello", for: "chat", now: start)
        let row = SideChatDeliveries.Row(activity: .starting, source: nil)
        XCTAssertTrue(deliveries.evaluate(now: start + 29) { _ in row }.isEmpty)

        let sent = deliveries.evaluate(now: start + SideChat.readinessTimeout) { _ in row }
        XCTAssertEqual(sent.map(\.submit), [false])
        XCTAssertEqual(deliveries.notes, ["chat"])
        XCTAssertEqual(SideChat.pasteOnlyNote, "Side chat prompt is ready — press Return to send")

        // The note clears once the user sends it and the agent works.
        _ = deliveries.evaluate(now: start + 40) { _ in .init(activity: .working, source: "hooks") }
        XCTAssertTrue(deliveries.notes.isEmpty)
    }

    func testTimeoutNeverTypesIntoABlockedAgentAndAnExitedChatIsDropped() {
        let start = Date(timeIntervalSince1970: 1000)
        var deliveries = SideChatDeliveries()
        deliveries.queue("hello", for: "chat", now: start)
        XCTAssertTrue(deliveries.evaluate(now: start + 60) { _ in .init(activity: .blocked, source: "screen") }.isEmpty)
        XCTAssertFalse(deliveries.isEmpty)
        XCTAssertTrue(deliveries.evaluate(now: start + 61) { _ in .init(activity: nil, source: nil, exited: true) }.isEmpty)
        XCTAssertTrue(deliveries.isEmpty)
    }

    // MARK: Plain launch

    func testLaunchIsThePresetUnchanged() {
        for preset in [claude, codex] {
            let args = UnpeelStore.paneLaunchArguments(for: preset)
            // The Host runs the stored preset command exactly; no command
            // override, no prompt, no appended flags.
            XCTAssertEqual(args.presetID, preset.id)
            XCTAssertNil(args.command)
        }
        let terminal = UnpeelStore.paneLaunchArguments(for: .newTerminal)
        XCTAssertNil(terminal.presetID)
        XCTAssertEqual(terminal.command, Preset.newTerminal.command)
    }

    // MARK: Input, never the pasteboard

    private final class FakeInput: SideChatInputTarget {
        var events: [String] = []
        var ready = true
        func writeSideChatText(_ text: String) -> Bool {
            guard ready else { return false }
            events.append("text:\(text)")
            return true
        }
        func writeSideChatReturn() { events.append("return") }
    }

    func testDeliveryWritesTheSessionInputThenReturnAndNeverTouchesThePasteboard() {
        let pasteboard = NSPasteboard.general.changeCount
        let input = FakeInput()
        XCTAssertTrue(SideChatInput.deliver("hello", submit: true, to: input, delay: 0.05))
        // Return is not sent with the text: it follows after the delay.
        XCTAssertEqual(input.events, ["text:hello"])
        let returned = expectation(description: "return")
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.2) { returned.fulfill() }
        wait(for: [returned], timeout: 2)
        XCTAssertEqual(input.events, ["text:hello", "return"])

        // Timeout path: text only, no Return.
        let quiet = FakeInput()
        XCTAssertTrue(SideChatInput.deliver("hello", submit: false, to: quiet, delay: 0.01))
        let settled = expectation(description: "settled")
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { settled.fulfill() }
        wait(for: [settled], timeout: 2)
        XCTAssertEqual(quiet.events, ["text:hello"])

        // A surface that is not ready writes nothing (the pane retries).
        let notReady = FakeInput()
        notReady.ready = false
        XCTAssertFalse(SideChatInput.deliver("hello", submit: true, to: notReady, delay: 0.01))
        XCTAssertTrue(notReady.events.isEmpty)

        XCTAssertEqual(NSPasteboard.general.changeCount, pasteboard)
    }

    /// The real targets write through `ghostty_surface_text` / the input
    /// relay. Guard their source so a future edit cannot route the prompt
    /// through the clipboard again.
    func testSideChatInputCodeHasNoPasteboardPath() throws {
        let sources = URL(fileURLWithPath: #filePath)
            .deletingLastPathComponent().deletingLastPathComponent().deletingLastPathComponent()
            .appendingPathComponent("Sources/UnpeelNative")
        let bridge = try String(contentsOf: sources.appendingPathComponent("GhosttyBridge.swift"), encoding: .utf8)
        let marker = try XCTUnwrap(bridge.range(of: "// MARK: - Side chat prompt input"))
        let targets = String(bridge[marker.lowerBound...])
        let sideChat = try String(contentsOf: sources.appendingPathComponent("SideChat.swift"), encoding: .utf8)
        for code in [targets, sideChat] {
            for banned in ["NSPasteboard", "clipboardPaste", "paste_from_clipboard"] {
                XCTAssertFalse(
                    code.components(separatedBy: "\n").contains { line in
                        !line.trimmingCharacters(in: .whitespaces).hasPrefix("//")
                            && !line.trimmingCharacters(in: .whitespaces).hasPrefix("///")
                            && line.contains(banned)
                    },
                    banned
                )
            }
        }
        XCTAssertTrue(targets.contains("sendText(text)"))
    }
}
