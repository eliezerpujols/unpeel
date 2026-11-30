//
//  SessionLauncherView.swift
//  UnpeelNative
//
//  The "pick what to open" launcher: the app's search field above a grid of
//  tiles. With no query: Terminal, Files and an Agent tile whose menu lists
//  every enabled agent preset (then Manage Agents…). Typing reveals matching
//  agents as tiles so keyboard-only launching still works. Two hosts:
//    - compact: the empty pane opened by Split Pane (⌘D). Keyboard-driven:
//      focus lands in the search, arrows move across the grid, Return
//      launches (or opens the Agent menu), Escape removes the pane.
//    - page: the content area's empty state and the Finder "New Unpeel
//      Session Here" service (UnpeelStore.openLauncher).
//  Picking a tile launches a session via `onLaunch` or
//  UnpeelStore.launchSession, which replaces this launcher with the terminal.
//  Filtering and grid navigation live in `LauncherGrid` so they are testable
//  without a view.
//

import AppKit
import SwiftUI

// MARK: - Model

/// One tile in the launcher grid.
enum LauncherChoice: Hashable, Identifiable {
    case preset(Preset)
    case files
    /// Side panel only: an agent in a new tab, started with a prompt about
    /// the main Session. `enabled` is false when no agent preset exists.
    case sideChat(enabled: Bool)
    /// Opens the menu of every agent preset.
    case agentMenu

    var id: String {
        switch self {
        case .preset(let preset): "preset:\(preset.id)"
        case .files: "__launcher_files__"
        case .sideChat: "__launcher_side_chat__"
        case .agentMenu: "__launcher_agent_menu__"
        }
    }

    var label: String {
        switch self {
        case .preset(let preset): preset.label
        case .files: "Files"
        case .sideChat: "Side chat"
        case .agentMenu: "Agent"
        }
    }
}

/// Keys the compact picker handles.
enum LauncherKey: Equatable {
    case left, right, up, down, launch, cancel

    init?(keyCode: UInt16) {
        switch keyCode {
        case 123: self = .left
        case 124: self = .right
        case 126: self = .up
        case 125: self = .down
        case 36, 76: self = .launch // return / keypad enter
        case 53: self = .cancel // escape
        default: return nil
        }
    }

    var isHorizontal: Bool { self == .left || self == .right }
}

enum LauncherKeyOutcome: Equatable {
    case select(Int)
    case launch(LauncherChoice)
    case openAgentMenu
    case cancel
    case ignored
}

/// Pure filtering and grid navigation for `SessionLauncherView`.
enum LauncherGrid {
    static let minimumTileWidth: CGFloat = 132
    static let spacing: CGFloat = 12
    static let tileHeight: CGFloat = 92
    static let maximumContentWidth: CGFloat = 760

    /// Columns that fit `width` with every tile at least `minimumTileWidth`.
    static func columns(forWidth width: CGFloat) -> Int {
        max(1, Int((width + spacing) / (minimumTileWidth + spacing)))
    }

    static func queryWords(_ query: String) -> [String] {
        query
            .trimmingCharacters(in: .whitespacesAndNewlines)
            .split(whereSeparator: \.isWhitespace)
            .map { String($0).localizedLowercase }
    }

    /// `presets` is Terminal followed by the agent presets. With no query:
    /// Terminal, Files, Side chat, then the Agent tile (agents live in its
    /// menu). With a query, every query word must appear in a tile's label
    /// or command (Files, Side chat and Agent: their keywords), so matching
    /// agents surface as tiles: Terminal, agents, Files, Side chat, Agent.
    /// `sideChat` nil hides that tile (no main Session to talk about).
    static func choices(
        presets: [Preset], query: String, includesFiles: Bool, sideChat: Bool? = nil
    ) -> [LauncherChoice] {
        let words = queryWords(query)
        func matches(_ haystack: String) -> Bool {
            words.allSatisfy { haystack.localizedLowercase.contains($0) }
        }
        let matched = presets.filter { preset in
            if words.isEmpty { return preset.isNewTerminal }
            return matches("\(preset.label) \(preset.command)")
        }
        var result: [LauncherChoice] = rankedByLabel(matched, words: words)
            .map(LauncherChoice.preset)
        if includesFiles, matches("files file tree folder explorer") {
            result.append(.files)
        }
        if let sideChat, matches("side chat sidechat ask question follow up") {
            result.append(.sideChat(enabled: sideChat))
        }
        if matches("agent agents add new") {
            result.append(.agentMenu)
        }
        return result
    }

    /// Best match first, so typing then Return picks the obvious tile
    /// ("cod" → Codex before Claude Code): label starts with the query, then a
    /// label word starts with it, then any other match. Stable within a rank.
    static func rankedByLabel(_ presets: [Preset], words: [String]) -> [Preset] {
        guard let first = words.first else { return presets }
        let phrase = words.joined(separator: " ")
        func rank(_ preset: Preset) -> Int {
            let label = preset.label.localizedLowercase
            if label.hasPrefix(phrase) { return 0 }
            let labelWords = label.split { !$0.isLetter && !$0.isNumber }
            if labelWords.contains(where: { $0.hasPrefix(first) }) { return 1 }
            return 2
        }
        return presets.enumerated()
            .sorted { (rank($0.element), $0.offset) < (rank($1.element), $1.offset) }
            .map(\.element)
    }

    /// The tile `key` moves to. Left and right step through the grid in
    /// reading order and wrap across rows; up and down move by a row, and
    /// wrap between the first and last rows in the same column.
    static func move(from index: Int, key: LauncherKey, count: Int, columns: Int) -> Int {
        guard count > 0 else { return 0 }
        let columns = max(1, columns)
        let index = min(max(index, 0), count - 1)
        let lastRow = (count - 1) / columns
        switch key {
        case .right:
            return (index + 1) % count
        case .left:
            return (index - 1 + count) % count
        case .down:
            if index + columns < count { return index + columns }
            // Next row is shorter than this column: land on its last tile.
            if index / columns < lastRow { return count - 1 }
            return index % columns
        case .up:
            if index - columns >= 0 { return index - columns }
            var target = lastRow * columns + index % columns
            if target >= count { target -= columns }
            return target >= 0 ? target : index
        case .launch, .cancel:
            return index
        }
    }

    static func handle(
        _ key: LauncherKey, selected: Int, choices: [LauncherChoice], columns: Int
    ) -> LauncherKeyOutcome {
        switch key {
        case .cancel:
            return .cancel
        case .launch:
            guard choices.indices.contains(selected) else { return .ignored }
            if choices[selected] == .agentMenu { return .openAgentMenu }
            if choices[selected] == .sideChat(enabled: false) { return .ignored }
            return .launch(choices[selected])
        case .left, .right, .up, .down:
            guard !choices.isEmpty else { return .ignored }
            return .select(move(from: selected, key: key, count: choices.count, columns: columns))
        }
    }
}

/// The Agent tile's menu: every enabled agent preset with its logo, then
/// Manage Agents… below a separator. Built as an NSMenu like the pane menus
/// (`presetMenuItem` in TerminalPaneView).
enum LauncherAgentMenu {
    enum Item: Equatable {
        case agent(Preset)
        case separator
        case manageAgents
    }

    static func items(presets: [Preset]) -> [Item] {
        presets.filter { !$0.isNewTerminal }.map(Item.agent) + [.separator, .manageAgents]
    }

    @MainActor
    static func makeMenu(
        presets: [Preset],
        launch: @escaping (Preset) -> Void,
        manageAgents: @escaping () -> Void
    ) -> NSMenu {
        let menu = NSMenu()
        menu.autoenablesItems = false
        for item in items(presets: presets) {
            switch item {
            case .agent(let preset):
                menu.addItem(actionItem(
                    preset.label,
                    image: ToolIcons.menuImage(command: preset.command)
                ) { launch(preset) })
            case .separator:
                menu.addItem(.separator())
            case .manageAgents:
                menu.addItem(actionItem("Manage Agents…", image: nil, run: manageAgents))
            }
        }
        return menu
    }

    @MainActor
    private static func actionItem(_ title: String, image: NSImage?, run: @escaping () -> Void) -> NSMenuItem {
        let handler = LauncherMenuAction(run)
        let item = NSMenuItem(title: title, action: #selector(LauncherMenuAction.fire), keyEquivalent: "")
        item.target = handler
        // NSMenuItem.target is weak; the item keeps its handler alive.
        item.representedObject = handler
        item.image = image
        return item
    }

    /// Pops `menu` up just below `anchor`'s bottom-left corner.
    @MainActor
    static func present(_ menu: NSMenu, below anchor: NSView) {
        let y = anchor.isFlipped ? anchor.bounds.maxY + 4 : -4
        menu.popUp(positioning: nil, at: NSPoint(x: 0, y: y), in: anchor)
    }
}

final class LauncherMenuAction: NSObject {
    private let run: () -> Void
    init(_ run: @escaping () -> Void) { self.run = run }
    @objc func fire() { run() }
}

// MARK: - View

struct SessionLauncherView: View {
    @ObservedObject var store: UnpeelStore
    let project: Project
    /// Compact chrome for an empty pane opened by Split Pane (⌘D). Page is
    /// the full content-area launcher.
    var compact = false
    /// Override the default "launch into this project" action (the pane
    /// launcher binds the new Session without selecting it).
    var onLaunch: ((Preset) -> Void)? = nil
    /// Compact pane launcher only: Escape removes the still-empty pane.
    var onCancel: (() -> Void)? = nil
    /// Pane launcher only: turn this pane into a Files tree. nil hides the
    /// tile (scopes whose folders aren't on this Mac).
    var onOpenFiles: (() -> Void)? = nil
    /// Overrides the section title ("New tab" in the side panel).
    var heading: String? = nil
    /// Side panel only: the Side chat tile's state and action. nil hides it.
    var sideChat: LauncherSideChat? = nil

    @State private var query: String
    @State private var selectedIndex = 0
    @State private var columns = 1
    @State private var selectionScrollRequest = 0
    @State private var keyMonitor: Any?
    @State private var agentAnchor = LauncherMenuAnchorBox()
    @FocusState private var searchFocused: Bool

    init(
        store: UnpeelStore,
        project: Project,
        compact: Bool = false,
        onLaunch: ((Preset) -> Void)? = nil,
        onCancel: (() -> Void)? = nil,
        onOpenFiles: (() -> Void)? = nil,
        heading: String? = nil,
        sideChat: LauncherSideChat? = nil,
        initialQuery: String = "",
        initialSelection: Int = 0
    ) {
        self.heading = heading
        self.sideChat = sideChat
        self.store = store
        self.project = project
        self.compact = compact
        self.onLaunch = onLaunch
        self.onCancel = onCancel
        self.onOpenFiles = onOpenFiles
        _query = State(initialValue: initialQuery)
        _selectedIndex = State(initialValue: initialSelection)
    }

    /// Blank terminal first, then every enabled preset (same content as the
    /// sidebar "+" menu). Display projection, so a scoped workspace/Host
    /// launcher offers THAT Host's presets, not this instance's.
    private var presets: [Preset] {
        [.newTerminal] + store.displayAvailablePresets
    }

    private var choices: [LauncherChoice] {
        LauncherGrid.choices(
            presets: presets, query: query,
            includesFiles: onOpenFiles != nil,
            sideChat: sideChat.map(\.isEnabled)
        )
    }

    private var horizontalPadding: CGFloat { compact ? 24 : 40 }

    var body: some View {
        GeometryReader { geo in
            let width = min(
                LauncherGrid.maximumContentWidth,
                max(0, geo.size.width - horizontalPadding * 2)
            )
            ScrollViewReader { proxy in
                ScrollView(.vertical) {
                    content(width: width)
                        .frame(width: width)
                        .padding(.vertical, compact ? 24 : 40)
                        .frame(maxWidth: .infinity)
                        .frame(minHeight: geo.size.height)
                }
                .scrollIndicators(.automatic)
                // Hover follows the pointer as tiles move beneath it during a
                // wheel gesture, so scrolling on every selection change would
                // loop. Only keyboard and search requests move the grid.
                .onChange(of: selectionScrollRequest) { _ in
                    let current = choices
                    guard current.indices.contains(selectedIndex) else { return }
                    proxy.scrollTo(current[selectedIndex].id)
                }
            }
            .onAppear { columns = LauncherGrid.columns(forWidth: width) }
            .onChange(of: width) { columns = LauncherGrid.columns(forWidth: $0) }
        }
        .onAppear {
            guard compact else { return }
            installKeyMonitor()
            // The picker starts clipped at zero width; focus on the next turn
            // so ⌘D immediately routes typing into the mounted search field.
            DispatchQueue.main.async { searchFocused = true }
        }
        .onDisappear { removeKeyMonitor() }
    }

    @ViewBuilder
    private func content(width: CGFloat) -> some View {
        VStack(alignment: .leading, spacing: 0) {
            if !compact {
                header
                    .frame(maxWidth: .infinity)
                    .padding(.bottom, 24)
            }
            searchField
            sectionBar
                .padding(.top, 24)
                .padding(.bottom, 10)
            grid(width: width)
        }
    }

    // MARK: Pieces

    private var header: some View {
        VStack(spacing: 4) {
            Text(project.name)
                .font(.system(size: 17, weight: .semibold))
                .foregroundStyle(Theme.foreground)
            Text(SessionTitleDefaults.abbreviatedPath(project.path))
                .font(.system(size: 11))
                .foregroundStyle(Theme.mutedForeground)
                .lineLimit(1)
                .truncationMode(.middle)
        }
    }

    private var searchField: some View {
        AppSearchField(
            prompt: "Search agents and tools",
            text: $query,
            focus: $searchFocused,
            onSubmit: { perform(.launch) }
        )
        .onChange(of: query) { _ in
            selectedIndex = 0
            selectionScrollRequest &+= 1
        }
    }

    private var sectionBar: some View {
        Text(heading ?? (compact ? "New pane" : "New session"))
            .font(.system(size: 13))
            .foregroundStyle(Theme.mutedForeground)
            .padding(.leading, 2)
    }

    @ViewBuilder
    private func grid(width: CGFloat) -> some View {
        let current = choices
        if current.isEmpty {
            VStack(spacing: 4) {
                Text("No matches")
                    .font(.system(size: 13, weight: .medium))
                    .foregroundStyle(Theme.foreground)
                Text("Try another name.")
                    .font(.system(size: 12))
                    .foregroundStyle(Theme.mutedForeground)
            }
            .frame(maxWidth: .infinity)
            .frame(height: LauncherGrid.tileHeight)
        } else {
            let columnCount = LauncherGrid.columns(forWidth: width)
            LazyVGrid(
                columns: Array(
                    repeating: GridItem(.flexible(), spacing: LauncherGrid.spacing),
                    count: columnCount
                ),
                alignment: .leading,
                spacing: LauncherGrid.spacing
            ) {
                ForEach(Array(current.enumerated()), id: \.element.id) { index, choice in
                    LauncherTile(
                        choice: choice,
                        isSelected: compact && index == selectedIndex,
                        action: { open(choice) },
                        menuAnchor: choice == .agentMenu ? agentAnchor : nil,
                        hoverChanged: { hovering in
                            if compact && hovering { selectedIndex = index }
                        }
                    )
                    .id(choice.id)
                }
            }
        }
    }

    // MARK: Actions

    private func open(_ choice: LauncherChoice) {
        switch choice {
        case .files:
            onOpenFiles?()
        case .sideChat(let enabled):
            if enabled { sideChat?.start() }
        case .agentMenu:
            openAgentMenu()
        case .preset(let preset):
            launch(preset)
        }
    }

    private func launch(_ preset: Preset) {
        if let onLaunch {
            onLaunch(preset)
        } else {
            store.launchSession(
                projectID: project.id,
                command: preset.command,
                sourcePresetID: preset.command.isEmpty ? nil : preset.id
            )
        }
    }

    private func perform(_ key: LauncherKey) {
        switch LauncherGrid.handle(key, selected: selectedIndex, choices: choices, columns: columns) {
        case .select(let index):
            selectedIndex = index
            selectionScrollRequest &+= 1
        case .launch(let choice):
            open(choice)
        case .openAgentMenu:
            openAgentMenu()
        case .cancel:
            onCancel?()
        case .ignored:
            break
        }
    }

    private func openAgentMenu() {
        let menu = LauncherAgentMenu.makeMenu(
            presets: store.displayAvailablePresets,
            launch: { launch($0) },
            manageAgents: { store.openSettings(tab: .agents) }
        )
        guard let anchor = agentAnchor.view else { return }
        LauncherAgentMenu.present(menu, below: anchor)
    }

    // MARK: Compact picker keyboard

    private func installKeyMonitor() {
        guard keyMonitor == nil else { return }
        keyMonitor = NSEvent.addLocalMonitorForEvents(matching: .keyDown) { event in
            let consumed = MainActor.assumeIsolated { () -> Bool in
                guard let key = LauncherKey(keyCode: event.keyCode) else { return false }
                if key.isHorizontal {
                    // Left/right only move tiles while the search has focus
                    // and no modifier asks for text navigation (⌥←, ⌘→).
                    let modifiers = event.modifierFlags.intersection([.command, .option, .control, .shift])
                    guard searchFocused, modifiers.isEmpty else { return false }
                }
                perform(key)
                return true
            }
            return consumed ? nil : event
        }
    }

    private func removeKeyMonitor() {
        if let keyMonitor { NSEvent.removeMonitor(keyMonitor) }
        keyMonitor = nil
    }
}

/// The Side chat tile's host-side state: whether an agent preset exists,
/// and the launch.
struct LauncherSideChat {
    var isEnabled: Bool
    var start: () -> Void
}

// MARK: - Tile

/// Holds the Agent tile's NSView so its menu can pop up beneath it.
final class LauncherMenuAnchorBox {
    weak var view: NSView?
}

private struct LauncherMenuAnchor: NSViewRepresentable {
    let box: LauncherMenuAnchorBox
    func makeNSView(context: Context) -> NSView {
        let view = NSView()
        box.view = view
        return view
    }
    func updateNSView(_ nsView: NSView, context: Context) { box.view = nsView }
}

/// One launch choice: icon at the top-left, label below. At rest the tile
/// sits on the search field's quiet fill; hovered or selected it wears the
/// sidebar's selected-row chip (`SelectionChipPaint`).
private struct LauncherTile: View {
    static let cornerRadius = SelectionChipPaint.sidebarCornerRadius

    let choice: LauncherChoice
    var isSelected = false
    let action: () -> Void
    var menuAnchor: LauncherMenuAnchorBox? = nil
    var hoverChanged: (Bool) -> Void = { _ in }

    @State private var hovering = false

    private var isDisabled: Bool { choice == .sideChat(enabled: false) }

    var body: some View {
        let highlighted = (hovering || isSelected) && !isDisabled
        let shape = RoundedRectangle(cornerRadius: Self.cornerRadius, style: .continuous)
        Button(action: action) {
            VStack(alignment: .leading, spacing: 0) {
                HStack(spacing: 0) {
                    icon
                        .frame(width: 20, height: 20, alignment: .leading)
                    Spacer(minLength: 0)
                    if choice == .agentMenu {
                        AppIconView(icon: .chevronDown, size: 10, weight: .semibold)
                            .foregroundStyle(Theme.mutedForeground)
                    }
                }
                Spacer(minLength: 10)
                Text(choice.label)
                    .font(.system(size: 13, weight: .medium))
                    .foregroundStyle(
                        isDisabled
                            ? Theme.mutedForeground
                            : Theme.foreground.opacity(highlighted ? 1 : 0.88)
                    )
                    .lineLimit(1)
                    .truncationMode(.tail)
            }
            .padding(16)
            .frame(maxWidth: .infinity, minHeight: LauncherGrid.tileHeight,
                   maxHeight: LauncherGrid.tileHeight, alignment: .leading)
            .background {
                if highlighted {
                    SelectionChipPaint(
                        isSelected: true, isHovering: false, cornerRadius: Self.cornerRadius
                    )
                } else {
                    shape.fill(AppSearchField.fill)
                }
            }
            .background {
                if let menuAnchor { LauncherMenuAnchor(box: menuAnchor) }
            }
            .contentShape(shape)
        }
        .buttonStyle(.plain)
        .disabled(isDisabled)
        .onHover {
            hovering = $0
            hoverChanged($0)
        }
        .help(help)
        .accessibilityLabel(choice.label)
        .accessibilityAddTraits(isSelected ? .isSelected : [])
    }

    @ViewBuilder
    private var icon: some View {
        switch choice {
        case .files:
            AppIconView(icon: .fileTree, size: 18)
                .foregroundStyle(Theme.foreground)
        case .agentMenu:
            AppIconView(icon: .plus, size: 18)
                .foregroundStyle(Theme.foreground)
        case .sideChat(let enabled):
            AppIconView(icon: .sideChat, size: 18)
                .foregroundStyle(enabled ? Theme.foreground : Theme.mutedForeground)
        case .preset(let preset) where preset.isNewTerminal:
            AppIconView(icon: .terminal, size: 18)
                .foregroundStyle(Theme.foreground)
        case .preset(let preset):
            ToolIconView(command: preset.command, size: 20)
        }
    }

    private var help: String {
        switch choice {
        case .files: "Browse the project's folders"
        case .sideChat(let enabled): enabled ? SideChat.tileHelp : SideChat.noAgentHelp
        case .agentMenu: "Start an agent"
        case .preset(let preset): "Start \(preset.label)"
        }
    }
}
