import XCTest
import AppKit
@testable import UnpeelNative

/// The new-pane picker's filtering and grid keyboard model.
final class SessionLauncherGridTests: XCTestCase {
    private func preset(_ id: String, _ label: String, _ command: String) -> Preset {
        Preset(id: id, label: label, command: command, enabled: true, quickLaunch: false)
    }

    private lazy var presets: [Preset] = [
        .newTerminal,
        preset("claude", "Claude Code", "claude"),
        preset("codex", "Codex", "codex --full-auto"),
        preset("gemini", "Gemini", "gemini"),
        preset("amp", "Amp", "amp"),
        preset("yolo", "Claude (skip permissions)", "claude --dangerously-skip-permissions"),
    ]

    // MARK: Content and filtering

    func testDefaultTilesAreTerminalFilesAndAgent() {
        XCTAssertEqual(
            LauncherGrid.choices(presets: presets, query: "", includesFiles: true),
            [.preset(.newTerminal), .files, .agentMenu],
            "agents live in the Agent menu until the user searches"
        )
        XCTAssertEqual(
            LauncherGrid.choices(presets: presets, query: "  ", includesFiles: false),
            [.preset(.newTerminal), .agentMenu]
        )
        XCTAssertEqual(
            LauncherGrid.choices(presets: [.newTerminal], query: "", includesFiles: true),
            [.preset(.newTerminal), .files, .agentMenu],
            "the Agent tile stays even with no presets (Manage Agents…)"
        )
    }

    func testSearchRevealsMatchingAgentsAsTiles() {
        func ids(_ query: String) -> [String] {
            LauncherGrid.choices(presets: presets, query: query, includesFiles: true).map(\.id)
        }
        XCTAssertEqual(ids("cod"), ["preset:codex", "preset:claude"],
                       "Codex (label starts with cod) before Claude Code (a word does)")
        XCTAssertEqual(ids("permissions"), ["preset:yolo"])
        XCTAssertEqual(ids("auto"), ["preset:codex"], "command-only match still shows")
        XCTAssertEqual(ids("claude"), ["preset:claude", "preset:yolo"])
        XCTAssertEqual(ids("  CLAUDE   skip "), ["preset:yolo"], "case-insensitive, all words")
        XCTAssertEqual(ids("full-auto"), ["preset:codex"], "matches the command too")
        XCTAssertEqual(ids("term"), ["preset:\(Preset.newTerminalID)"])
        XCTAssertEqual(ids("folder"), ["__launcher_files__"])
        XCTAssertEqual(ids("agent"), ["__launcher_agent_menu__"])
        XCTAssertEqual(ids("zzz"), [])
        // Order while searching: Terminal, agents, Files, Agent.
        let all = LauncherGrid.choices(presets: presets, query: "e", includesFiles: true)
        XCTAssertEqual(all.first, .preset(.newTerminal))
        XCTAssertEqual(Array(all.suffix(2)), [.files, .agentMenu])

        // Type "cod", Return: launches Codex.
        let cod = LauncherGrid.choices(presets: presets, query: "cod", includesFiles: true)
        XCTAssertEqual(LauncherGrid.handle(.launch, selected: 0, choices: cod, columns: 3),
                       .launch(.preset(presets[2])))
    }

    func testReturnOnTheAgentTileOpensItsMenu() {
        let choices = LauncherGrid.choices(presets: presets, query: "", includesFiles: true)
        // Terminal → right → Files → right → Agent → Return.
        var index = 0
        for _ in 0..<2 {
            guard case .select(let next) = LauncherGrid.handle(.right, selected: index, choices: choices, columns: 3)
            else { return XCTFail("right should select") }
            index = next
        }
        XCTAssertEqual(choices[index], .agentMenu)
        XCTAssertEqual(LauncherGrid.handle(.launch, selected: index, choices: choices, columns: 3),
                       .openAgentMenu)
    }

    func testAgentMenuListsEveryAgentThenManageAgents() {
        XCTAssertEqual(
            LauncherAgentMenu.items(presets: presets),
            presets.dropFirst().map(LauncherAgentMenu.Item.agent) + [.separator, .manageAgents],
            "Terminal is a tile, not a menu item"
        )
        XCTAssertEqual(LauncherAgentMenu.items(presets: []), [.separator, .manageAgents])
    }

    @MainActor
    func testChoosingAnAgentFromTheMenuLaunchesIt() {
        _ = NSApplication.shared
        var launched: [String] = []
        var managed = 0
        let agents = Array(presets.dropFirst())
        let menu = LauncherAgentMenu.makeMenu(
            presets: agents,
            launch: { launched.append($0.id) },
            manageAgents: { managed += 1 }
        )
        XCTAssertEqual(menu.items.map(\.title),
                       agents.map(\.label) + ["", "Manage Agents…"])
        XCTAssertTrue(menu.items[agents.count].isSeparatorItem)
        for item in menu.items.prefix(agents.count) {
            XCTAssertNotNil(item.image, "\(item.title) shows its logo")
        }
        menu.performActionForItem(at: 1)
        XCTAssertEqual(launched, ["codex"])
        menu.performActionForItem(at: menu.items.count - 1)
        XCTAssertEqual(managed, 1)
        XCTAssertEqual(launched, ["codex"])
    }

    // MARK: Grid navigation

    func testColumnsAdaptToWidth() {
        XCTAssertEqual(LauncherGrid.columns(forWidth: 0), 1)
        XCTAssertEqual(LauncherGrid.columns(forWidth: 372), 2)   // ~420pt pane
        XCTAssertEqual(LauncherGrid.columns(forWidth: 672), 4)   // ~720pt pane
        XCTAssertEqual(LauncherGrid.columns(forWidth: 760), 5)   // capped content width
        for width in stride(from: CGFloat(0), through: 1200, by: 37) {
            let columns = LauncherGrid.columns(forWidth: width)
            let tile = (width - CGFloat(columns - 1) * LauncherGrid.spacing) / CGFloat(columns)
            if columns > 1 { XCTAssertGreaterThanOrEqual(tile, LauncherGrid.minimumTileWidth) }
        }
    }

    func testLeftRightStepAndWrapAcrossRows() {
        // 7 tiles, 3 columns: rows [0 1 2] [3 4 5] [6]
        XCTAssertEqual(LauncherGrid.move(from: 0, key: .right, count: 7, columns: 3), 1)
        XCTAssertEqual(LauncherGrid.move(from: 2, key: .right, count: 7, columns: 3), 3, "row wrap")
        XCTAssertEqual(LauncherGrid.move(from: 3, key: .left, count: 7, columns: 3), 2, "row wrap back")
        XCTAssertEqual(LauncherGrid.move(from: 6, key: .right, count: 7, columns: 3), 0, "end wraps to start")
        XCTAssertEqual(LauncherGrid.move(from: 0, key: .left, count: 7, columns: 3), 6, "start wraps to end")
    }

    func testUpDownMoveByRow() {
        // rows [0 1 2] [3 4 5] [6]
        XCTAssertEqual(LauncherGrid.move(from: 1, key: .down, count: 7, columns: 3), 4)
        XCTAssertEqual(LauncherGrid.move(from: 4, key: .up, count: 7, columns: 3), 1)
        XCTAssertEqual(LauncherGrid.move(from: 5, key: .down, count: 7, columns: 3), 6,
                       "short last row: land on its last tile")
        XCTAssertEqual(LauncherGrid.move(from: 6, key: .down, count: 7, columns: 3), 0,
                       "last row wraps to the top, same column")
        XCTAssertEqual(LauncherGrid.move(from: 0, key: .up, count: 7, columns: 3), 6,
                       "first row wraps to the bottom, same column")
        XCTAssertEqual(LauncherGrid.move(from: 2, key: .up, count: 7, columns: 3), 5,
                       "bottom row lacks the column: the row above it")
        // One row: up/down stay put; one column: up/down step.
        XCTAssertEqual(LauncherGrid.move(from: 1, key: .down, count: 3, columns: 4), 1)
        XCTAssertEqual(LauncherGrid.move(from: 1, key: .up, count: 3, columns: 4), 1)
        XCTAssertEqual(LauncherGrid.move(from: 1, key: .down, count: 3, columns: 1), 2)
        XCTAssertEqual(LauncherGrid.move(from: 0, key: .up, count: 3, columns: 1), 2)
    }

    func testNavigationIsSafeWhenEmptyOrOutOfRange() {
        XCTAssertEqual(LauncherGrid.move(from: 0, key: .down, count: 0, columns: 3), 0)
        XCTAssertEqual(LauncherGrid.handle(.right, selected: 0, choices: [], columns: 3), .ignored)
        XCTAssertEqual(LauncherGrid.handle(.launch, selected: 0, choices: [], columns: 3), .ignored)
        XCTAssertEqual(LauncherGrid.move(from: 99, key: .left, count: 4, columns: 2), 2)
    }

    // MARK: Keys

    func testKeyCodesMapToLauncherKeys() {
        XCTAssertEqual(LauncherKey(keyCode: 123), .left)
        XCTAssertEqual(LauncherKey(keyCode: 124), .right)
        XCTAssertEqual(LauncherKey(keyCode: 126), .up)
        XCTAssertEqual(LauncherKey(keyCode: 125), .down)
        XCTAssertEqual(LauncherKey(keyCode: 36), .launch)
        XCTAssertEqual(LauncherKey(keyCode: 76), .launch)
        XCTAssertEqual(LauncherKey(keyCode: 53), .cancel)
        XCTAssertNil(LauncherKey(keyCode: 0), "letters go to the search field")
    }

    func testReturnLaunchesTheSelectedTile() {
        let choices = LauncherGrid.choices(presets: presets, query: "", includesFiles: true)
        XCTAssertEqual(LauncherGrid.handle(.launch, selected: 0, choices: choices, columns: 3),
                       .launch(.preset(.newTerminal)))
        XCTAssertEqual(LauncherGrid.handle(.launch, selected: 1, choices: choices, columns: 3),
                       .launch(.files))

        // Filter, then move, then Return: launches the filtered tile.
        let filtered = LauncherGrid.choices(presets: presets, query: "claude", includesFiles: true)
        guard case .select(let index) = LauncherGrid.handle(.right, selected: 0, choices: filtered, columns: 3)
        else { return XCTFail("right should select") }
        XCTAssertEqual(LauncherGrid.handle(.launch, selected: index, choices: filtered, columns: 3),
                       .launch(.preset(presets[5])))
    }

    func testEscapeCancels() {
        let choices = LauncherGrid.choices(presets: presets, query: "", includesFiles: false)
        let key = try? XCTUnwrap(LauncherKey(keyCode: 53))
        XCTAssertEqual(LauncherGrid.handle(key!, selected: 1, choices: choices, columns: 3), .cancel)
        XCTAssertEqual(LauncherGrid.handle(.cancel, selected: 0, choices: [], columns: 3), .cancel,
                       "Escape removes the pane even with no matches")
    }
}
