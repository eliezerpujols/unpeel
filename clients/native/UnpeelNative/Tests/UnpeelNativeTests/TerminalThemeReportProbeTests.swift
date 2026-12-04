import AppKit
import XCTest
@testable import UnpeelNative

/// What a TUI inside a pane sees when the theme changes live: Ghostty's
/// answers to OSC 10/11 color queries and its DEC mode 2031 color-scheme
/// reports. Uses a real host-managed Ghostty surface in a window that is
/// never ordered on screen. Opt-in (`UNPEEL_THEME_PROBE=1`): a surface needs
/// a Metal device and a WindowServer connection.
@MainActor
final class TerminalThemeReportProbeTests: XCTestCase {
    private var output = Data()

    override func tearDown() async throws {
        Theme.colorThemeDark = nil
        Theme.colorThemeLight = nil
    }

    func testColorQueriesAndSchemeReportsFollowALiveThemeChange() throws {
        guard ProcessInfo.processInfo.environment["UNPEEL_THEME_PROBE"] == "1" else {
            throw XCTSkip("Set UNPEEL_THEME_PROBE=1 to probe a live Ghostty surface")
        }
        let home = FileManager.default.temporaryDirectory
            .appendingPathComponent("unpeel-theme-probe-\(UUID().uuidString.prefix(8))")
        defer { try? FileManager.default.removeItem(at: home) }
        let model = TerminalThemeModel(machineHome: home, watch: false)
        model.select("Nord", forDark: true)
        model.select("Catppuccin Latte", forDark: false)

        if ProcessInfo.processInfo.environment["UNPEEL_THEME_PROBE_DEBUG"] == "1" {
            GhosttyTerminalPane.enableDebugLogging()
        }
        let cache = RemoteGhosttyPaneCache()
        let pane = cache.pane(
            for: RemoteTerminalPaneKey(hostID: "probe", sessionID: "probe"),
            style: .resolved(),
            onInput: { [weak self] data in
                MainActor.assumeIsolated { self?.output.append(data) }
            },
            onResize: { _ in }
        )
        let size = NSSize(width: 640, height: 400)
        let window = NSWindow(
            contentRect: NSRect(origin: .zero, size: size),
            styleMask: [.borderless], backing: .buffered, defer: false
        )
        window.isReleasedWhenClosed = false
        window.appearance = NSAppearance(named: .darkAqua)
        pane.frame = NSRect(origin: .zero, size: size)
        window.contentView = pane
        defer {
            window.contentView = nil
            window.close()
        }
        XCTAssertFalse(window.isVisible)
        pump(until: { pane.isReadyForHostBytes })
        try XCTSkipUnless(pane.isReadyForHostBytes, "no Ghostty surface without a display")

        var lines: [String] = []
        lines.append("pane dark config: \(pane.appliedThemeConfig.dark.split(separator: "\n").prefix(3).joined(separator: " | "))")
        lines.append("pane light config: \(pane.appliedThemeConfig.light.split(separator: "\n").prefix(3).joined(separator: " | "))")
        pump(until: { false }, seconds: 0.5)
        lines.append("unsolicited at start: \(Self.printable(output))")
        output.removeAll()
        func ask(_ label: String, _ sequence: String) {
            output.removeAll()
            _ = pane.receiveHostBytes(Data(sequence.utf8))
            pump(until: { !self.output.isEmpty }, seconds: 1)
            lines.append("\(label): \(Self.printable(output))")
        }
        func observe(_ label: String) {
            pump(until: { false }, seconds: 0.6)
            lines.append("\(label): \(Self.printable(output))")
            output.removeAll()
        }

        // Subscribe like a TUI that wants scheme updates.
        ask("DECRQM 2031 (supported?)", "\u{1b}[?2031$p")
        _ = pane.receiveHostBytes(Data("\u{1b}[?2031h".utf8))
        observe("after enabling 2031")
        ask("OSC 11 (dark, Nord)", "\u{1b}]11;?\u{07}")
        ask("OSC 10 (dark, Nord)", "\u{1b}]10;?\u{07}")
        ask("CSI ?996n scheme query (dark)", "\u{1b}[?996n")

        model.select("Dracula", forDark: true)
        observe("2031 reports after Nord → Dracula (still dark)")
        ask("OSC 11 after Nord → Dracula", "\u{1b}]11;?\u{07}")

        window.appearance = NSAppearance(named: .aqua)
        observe("2031 reports after dark → light (Catppuccin Latte)")
        ask("OSC 11 (light, Latte)", "\u{1b}]11;?\u{07}")
        ask("CSI ?996n scheme query (light)", "\u{1b}[?996n")

        window.appearance = NSAppearance(named: .darkAqua)
        observe("2031 reports after light → dark (Dracula)")

        let report = lines.joined(separator: "\n")
        print("THEME-PROBE\n\(report)\nTHEME-PROBE-END")
        if let dir = ProcessInfo.processInfo.environment["UNPEEL_THEME_PROBE_OUT"] {
            try report.write(
                to: URL(fileURLWithPath: dir).appendingPathComponent("ghostty-theme-reports.txt"),
                atomically: true, encoding: .utf8
            )
        }
        XCTAssertTrue(report.contains("OSC 11 after Nord → Dracula: ESC]11;rgb:2828/2a2a/3636"), report)
    }

    private func pump(until done: () -> Bool, seconds: TimeInterval = 3) {
        let deadline = Date().addingTimeInterval(seconds)
        while !done(), Date() < deadline {
            RunLoop.main.run(until: Date().addingTimeInterval(0.02))
        }
    }

    private static func printable(_ data: Data) -> String {
        if data.isEmpty { return "(nothing)" }
        return String(decoding: data, as: UTF8.self)
            .replacingOccurrences(of: "\u{1b}", with: "ESC")
            .replacingOccurrences(of: "\u{07}", with: "BEL")
    }
}
