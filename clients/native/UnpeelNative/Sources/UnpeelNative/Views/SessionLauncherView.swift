//
//  SessionLauncherView.swift
//  UnpeelNative
//
//  The "pick what to open" launcher: a pill search field above a grid of
//  tiles (Terminal, every enabled agent preset, then Files). Two hosts:
//    - compact: the empty pane opened by Split Pane (⌘D). Keyboard-driven:
//      focus lands in the search, arrows move across the grid, Return
//      launches, Escape removes the pane.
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

    var id: String {
        switch self {
        case .preset(let preset): "preset:\(preset.id)"
        case .files: "__launcher_files__"
        }
    }

    var label: String {
        switch self {
        case .preset(let preset): preset.label
        case .files: "Files"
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

    /// Terminal first, then the presets, then Files. Every query word must
    /// appear in a preset's label or command (Files: its keywords).
    static func choices(presets: [Preset], query: String, includesFiles: Bool) -> [LauncherChoice] {
        let words = queryWords(query)
        var result: [LauncherChoice] = presets
            .filter { preset in
                let haystack = "\(preset.label) \(preset.command)".localizedLowercase
                return words.allSatisfy { haystack.contains($0) }
            }
            .map(LauncherChoice.preset)
        if includesFiles {
            let haystack = "files file tree folder explorer"
            if words.allSatisfy({ haystack.contains($0) }) { result.append(.files) }
        }
        return result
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
            return .launch(choices[selected])
        case .left, .right, .up, .down:
            guard !choices.isEmpty else { return .ignored }
            return .select(move(from: selected, key: key, count: choices.count, columns: columns))
        }
    }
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

    @State private var query: String
    @State private var selectedIndex = 0
    @State private var columns = 1
    @State private var selectionScrollRequest = 0
    @State private var keyMonitor: Any?
    @FocusState private var searchFocused: Bool

    init(
        store: UnpeelStore,
        project: Project,
        compact: Bool = false,
        onLaunch: ((Preset) -> Void)? = nil,
        onCancel: (() -> Void)? = nil,
        onOpenFiles: (() -> Void)? = nil,
        initialQuery: String = ""
    ) {
        self.store = store
        self.project = project
        self.compact = compact
        self.onLaunch = onLaunch
        self.onCancel = onCancel
        self.onOpenFiles = onOpenFiles
        _query = State(initialValue: initialQuery)
    }

    /// Blank terminal first, then every enabled preset (same content as the
    /// sidebar "+" menu). Display projection, so a scoped workspace/Host
    /// launcher offers THAT Host's presets, not this instance's.
    private var presets: [Preset] {
        [.newTerminal] + store.displayAvailablePresets
    }

    private var choices: [LauncherChoice] {
        LauncherGrid.choices(presets: presets, query: query, includesFiles: onOpenFiles != nil)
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
                .padding(.top, 28)
                .padding(.bottom, 12)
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
        HStack(spacing: 10) {
            AppIconView(icon: .search, size: 16)
                .foregroundStyle(Theme.mutedForeground)
            TextField("Search agents and tools", text: $query)
                .textFieldStyle(.plain)
                .font(.system(size: 14))
                .focused($searchFocused)
                .onChange(of: query) { _ in
                    selectedIndex = 0
                    selectionScrollRequest &+= 1
                }
                .onSubmit { perform(.launch) }
        }
        .padding(.horizontal, 18)
        .frame(height: 44)
        .background(Capsule(style: .continuous).fill(Theme.foreground.opacity(0.07)))
        .contentShape(Capsule())
        .onTapGesture { searchFocused = true }
    }

    private var sectionBar: some View {
        HStack {
            Text(compact ? "New pane" : "New session")
                .font(.system(size: 13))
                .foregroundStyle(Theme.mutedForeground)
            Spacer(minLength: 8)
            Menu {
                Button("Manage Agents…") { store.openSettings(tab: .agents) }
            } label: {
                AppIconView(icon: .more, size: 16)
                    .foregroundStyle(Theme.mutedForeground)
                    .frame(width: 24, height: 20)
                    .contentShape(Rectangle())
            }
            .menuStyle(.borderlessButton)
            .menuIndicator(.hidden)
            .fixedSize()
            .help("More")
            .accessibilityLabel("More")
        }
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
        case .preset(let preset):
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
    }

    private func perform(_ key: LauncherKey) {
        switch LauncherGrid.handle(key, selected: selectedIndex, choices: choices, columns: columns) {
        case .select(let index):
            selectedIndex = index
            selectionScrollRequest &+= 1
        case .launch(let choice):
            open(choice)
        case .cancel:
            onCancel?()
        case .ignored:
            break
        }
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

// MARK: - Tile

/// One launch choice: icon at the top-left, label below, on a quiet filled
/// surface. Hover and keyboard selection share the sidebar's hover fill.
private struct LauncherTile: View {
    let choice: LauncherChoice
    var isSelected = false
    let action: () -> Void
    var hoverChanged: (Bool) -> Void = { _ in }

    @State private var hovering = false

    var body: some View {
        let highlighted = hovering || isSelected
        Button(action: action) {
            VStack(alignment: .leading, spacing: 0) {
                icon
                    .frame(width: 20, height: 20, alignment: .leading)
                Spacer(minLength: 10)
                Text(choice.label)
                    .font(.system(size: 13, weight: .medium))
                    .foregroundStyle(Theme.foreground.opacity(highlighted ? 1 : 0.88))
                    .lineLimit(1)
                    .truncationMode(.tail)
            }
            .padding(16)
            .frame(maxWidth: .infinity, minHeight: LauncherGrid.tileHeight,
                   maxHeight: LauncherGrid.tileHeight, alignment: .leading)
            .background(
                RoundedRectangle(cornerRadius: 14, style: .continuous)
                    .fill(highlighted ? Theme.hoverRow : Theme.foreground.opacity(0.045))
            )
            .contentShape(RoundedRectangle(cornerRadius: 14, style: .continuous))
        }
        .buttonStyle(.plain)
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
        case .preset(let preset): "Start \(preset.label)"
        }
    }
}
