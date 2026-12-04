//
//  TerminalColorThemes.swift
//  UnpeelNative
//
//  Settings ▸ Appearance ▸ Themes: one color theme for dark mode and one for
//  light mode, applied to every terminal and to the app chrome around them.
//
//  - The catalog is the vendored GhosttyTheme module (485 iTerm2-Color-
//    Schemes themes). It is read only inside GhosttyBridge.swift (the Ghostty
//    isolation rule); everything here works on the plain `TerminalColorTheme`.
//  - The picks are APP-WIDE: stored as `terminal_theme_dark` /
//    `terminal_theme_light` in the MACHINE home's `app-state.json` (the real
//    `~/.unpeel` for every registered workspace), so every workspace instance
//    follows one choice. `unpeel settings set terminal_theme_dark …` writes
//    the same keys.
//  - Live sync: every instance watches that file (and `themes/`), so a change
//    from Settings in any window, another workspace, or the CLI repaints every
//    open pane — attached, detached, split, side panel — without a relaunch.
//

import AppKit
import Foundation

/// A terminal color scheme in plain Swift (no Ghostty types). Colors are
/// 0xRRGGBB.
struct TerminalColorTheme: Equatable, Sendable, Identifiable {
    enum Source: Sendable {
        case builtIn
        case custom
    }

    let name: String
    let source: Source
    let background: UInt32
    let foreground: UInt32
    let cursor: UInt32?
    let cursorText: UInt32?
    let selectionBackground: UInt32?
    let selectionForeground: UInt32?
    /// ANSI 0–15, always 16 entries (gaps filled from Unpeel's default
    /// palette of the same darkness).
    let palette: [UInt32]

    var id: String { name }

    init(
        name: String,
        source: Source,
        background: UInt32,
        foreground: UInt32,
        cursor: UInt32? = nil,
        cursorText: UInt32? = nil,
        selectionBackground: UInt32? = nil,
        selectionForeground: UInt32? = nil,
        palette: [Int: UInt32]
    ) {
        self.name = name
        self.source = source
        self.background = background
        self.foreground = foreground
        self.cursor = cursor
        self.cursorText = cursorText
        self.selectionBackground = selectionBackground
        self.selectionForeground = selectionForeground
        let dark = Self.perceivedBrightness(background) < 128
        let fallback = (dark ? TerminalPaneStyle().dark : TerminalPaneStyle().light).palette
            .map { Self.parseHex($0) ?? 0 }
        self.palette = (0..<16).map { palette[$0] ?? fallback[$0] }
    }

    /// Same rule as GhosttyTheme's `isDark` (perceived brightness of the
    /// background below the midpoint), so the Dark/Light tabs agree with the
    /// catalog.
    var isDark: Bool { Self.perceivedBrightness(background) < 128 }

    /// "iTerm2 Solarized Dark" → "Solarized Dark": the catalog prefixes a few
    /// imports with their source app; the card shows the theme's own name.
    var displayName: String {
        name.hasPrefix("iTerm2 Solarized") ? String(name.dropFirst("iTerm2 ".count)) : name
    }

    // MARK: Terminal mapping

    /// The pane colors for this theme: background, foreground, cursor,
    /// selection and palette 0–15.
    var paneVariant: TerminalPaneStyle.Variant {
        TerminalPaneStyle.Variant(
            background: Self.hexString(background),
            foreground: Self.hexString(foreground),
            selectionBackground: Self.hexString(
                selectionBackground ?? Self.mix(background, foreground, 0.25)
            ),
            cursorColor: Self.hexString(cursor ?? foreground),
            palette: palette.map(Self.hexString),
            cursorText: cursorText.map(Self.hexString),
            selectionForeground: selectionForeground.map(Self.hexString)
        )
    }

    // MARK: Chrome derivation

    /// The app chrome colors this theme implies. The terminal canvas IS the
    /// content surface (so a pane sits flush, never as an inset patch); the
    /// window frame sits one step below it, like Unpeel's own dark design
    /// (#121314 frame under a #1A1B1D surface); text keeps WCAG AA contrast
    /// against both.
    struct Chrome: Equatable, Sendable {
        let surface: UInt32
        let frame: UInt32
        let foreground: UInt32
        let accent: UInt32
    }

    var chrome: Chrome {
        let frame = isDark
            ? Self.scale(background, 0.70)
            : Self.scale(background, 0.96)
        let foreground = Self.readableForeground(
            foreground, against: [background, frame], dark: isDark
        )
        return Chrome(
            surface: background,
            frame: frame,
            foreground: foreground,
            accent: accentColor
        )
    }

    /// The theme's accent: its cursor when that is a real color, else its
    /// blue, else bright blue / cyan — the first that is saturated and stands
    /// off the background (3:1, WCAG's non-text contrast).
    private var accentColor: UInt32 {
        let candidates = [cursor, palette[4], palette[12], palette[6], palette[5]]
            .compactMap { $0 }
        for candidate in candidates
        where Self.saturation(candidate) >= 0.25
            && Self.contrastRatio(candidate, background) >= 3 {
            return candidate
        }
        return Self.readableForeground(foreground, against: [background], dark: isDark)
    }

    // MARK: Color math (sRGB, 0xRRGGBB)

    static func hexString(_ value: UInt32) -> String {
        String(format: "#%06x", value & 0xFFFFFF)
    }

    static func parseHex(_ raw: String) -> UInt32? {
        var body = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        if body.hasPrefix("#") { body.removeFirst() }
        guard body.count == 6, let value = UInt32(body, radix: 16) else { return nil }
        return value
    }

    static func channels(_ value: UInt32) -> (Double, Double, Double) {
        (
            Double((value >> 16) & 0xFF),
            Double((value >> 8) & 0xFF),
            Double(value & 0xFF)
        )
    }

    static func pack(_ r: Double, _ g: Double, _ b: Double) -> UInt32 {
        func clamp(_ v: Double) -> UInt32 { UInt32(min(255, max(0, v.rounded()))) }
        return clamp(r) << 16 | clamp(g) << 8 | clamp(b)
    }

    static func perceivedBrightness(_ value: UInt32) -> Double {
        let (r, g, b) = channels(value)
        return 0.299 * r + 0.587 * g + 0.114 * b
    }

    /// `from` → `to` by `t` (0…1) per channel.
    static func mix(_ from: UInt32, _ to: UInt32, _ t: Double) -> UInt32 {
        let (r1, g1, b1) = channels(from)
        let (r2, g2, b2) = channels(to)
        return pack(r1 + (r2 - r1) * t, g1 + (g2 - g1) * t, b1 + (b2 - b1) * t)
    }

    static func scale(_ value: UInt32, _ factor: Double) -> UInt32 {
        let (r, g, b) = channels(value)
        return pack(r * factor, g * factor, b * factor)
    }

    static func saturation(_ value: UInt32) -> Double {
        let (r, g, b) = channels(value)
        let maxC = max(r, g, b), minC = min(r, g, b)
        return maxC == 0 ? 0 : (maxC - minC) / maxC
    }

    /// WCAG 2 relative luminance.
    static func relativeLuminance(_ value: UInt32) -> Double {
        func linear(_ c: Double) -> Double {
            let s = c / 255
            return s <= 0.03928 ? s / 12.92 : pow((s + 0.055) / 1.055, 2.4)
        }
        let (r, g, b) = channels(value)
        return 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b)
    }

    static func contrastRatio(_ a: UInt32, _ b: UInt32) -> Double {
        let la = relativeLuminance(a), lb = relativeLuminance(b)
        return (max(la, lb) + 0.05) / (min(la, lb) + 0.05)
    }

    /// `color`, pushed toward white (dark themes) or black (light themes)
    /// until it reaches 4.5:1 against every background given.
    static func readableForeground(
        _ color: UInt32, against backgrounds: [UInt32], dark: Bool
    ) -> UInt32 {
        let target: UInt32 = dark ? 0xFFFFFF : 0x000000
        var candidate = color
        var step = 0.0
        while backgrounds.contains(where: { contrastRatio(candidate, $0) < 4.5 }), step < 1 {
            step = min(1, step + 0.1)
            candidate = mix(color, target, step)
        }
        return candidate
    }
}

// MARK: - Catalog

/// Built-in themes (the linked GhosttyTheme catalog — `builtIn` is defined in
/// GhosttyBridge.swift) plus Ghostty-format files from `<machine home>/themes/`.
enum TerminalThemeCatalog {
    /// Stored for Unpeel's own palette (the shipped `TerminalPaneStyle`).
    static let defaultName = "default"

    /// Settings ▸ Appearance ▸ Themes "Built-in": a curated dozen per mode.
    /// Every name must exist in the catalog with the matching darkness
    /// (TerminalColorThemeTests).
    static let curatedDark = [
        "Catppuccin Mocha", "Rose Pine", "TokyoNight", "Gruvbox Dark",
        "Nord", "Dracula", "Everforest Dark Hard", "Kanagawa Wave",
        "iTerm2 Solarized Dark", "GitHub Dark Default", "Atom One Dark", "Night Owl",
    ]
    static let curatedLight = [
        "Catppuccin Latte", "Rose Pine Dawn", "TokyoNight Day", "Gruvbox Light",
        "Nord Light", "Everforest Light Med", "Kanagawa Lotus",
        "iTerm2 Solarized Light", "GitHub Light Default", "Atom One Light",
        "Ayu Light", "Dayfox",
    ]

    /// Case-insensitive lookup. `default` (or nothing) → nil, meaning Unpeel's
    /// own palette; a name that resolves to nothing also yields nil, so an
    /// unknown or retired name falls back to the default.
    static func theme(
        named raw: String?, custom: [TerminalColorTheme] = []
    ) -> TerminalColorTheme? {
        guard let wanted = raw?.trimmingCharacters(in: .whitespacesAndNewlines),
              !wanted.isEmpty,
              wanted.caseInsensitiveCompare(defaultName) != .orderedSame
        else { return nil }
        // A user's file wins over a catalog theme of the same name.
        if let match = custom.first(where: {
            $0.name.caseInsensitiveCompare(wanted) == .orderedSame
        }) {
            return match
        }
        return builtInByLowercasedName[wanted.lowercased()]
    }

    private static let builtInByLowercasedName: [String: TerminalColorTheme] = {
        var map: [String: TerminalColorTheme] = [:]
        for theme in builtIn { map[theme.name.lowercased()] = theme }
        return map
    }()

    static func curated(dark: Bool) -> [TerminalColorTheme] {
        (dark ? curatedDark : curatedLight).compactMap { theme(named: $0) }
    }

    /// Search over the whole catalog (Browse all): every theme of the
    /// requested darkness whose name contains the query.
    static func search(_ query: String, dark: Bool) -> [TerminalColorTheme] {
        let trimmed = query.trimmingCharacters(in: .whitespacesAndNewlines)
        return builtIn
            .filter { $0.isDark == dark }
            .filter { trimmed.isEmpty || $0.name.localizedCaseInsensitiveContains(trimmed) }
            .sorted { $0.name.localizedCaseInsensitiveCompare($1.name) == .orderedAscending }
    }

    // MARK: Custom themes (Ghostty format)

    /// Every readable theme file in `directory` (hidden files skipped); the
    /// file name is the theme name.
    static func loadCustomThemes(in directory: URL) -> [TerminalColorTheme] {
        guard let entries = try? FileManager.default.contentsOfDirectory(
            at: directory, includingPropertiesForKeys: [.isRegularFileKey]
        ) else { return [] }
        return entries
            .filter { !$0.lastPathComponent.hasPrefix(".") }
            .filter { (try? $0.resourceValues(forKeys: [.isRegularFileKey]).isRegularFile) == true }
            .sorted { $0.lastPathComponent.localizedCaseInsensitiveCompare($1.lastPathComponent) == .orderedAscending }
            .compactMap { url in
                guard let text = try? String(contentsOf: url, encoding: .utf8) else { return nil }
                return parseGhosttyTheme(text, name: url.lastPathComponent)
            }
    }

    /// Ghostty theme syntax: `key = value` lines, `#` comments, colors as
    /// `#rrggbb` or `rrggbb`, palette entries as `palette = N=#rrggbb`.
    /// Needs at least a background and a foreground.
    static func parseGhosttyTheme(_ text: String, name: String) -> TerminalColorTheme? {
        var values: [String: UInt32] = [:]
        var palette: [Int: UInt32] = [:]
        for rawLine in text.split(whereSeparator: \.isNewline) {
            let line = rawLine.trimmingCharacters(in: .whitespaces)
            guard !line.isEmpty, !line.hasPrefix("#"),
                  let equals = line.firstIndex(of: "=") else { continue }
            let key = line[..<equals].trimmingCharacters(in: .whitespaces).lowercased()
            let value = line[line.index(after: equals)...].trimmingCharacters(in: .whitespaces)
            if key == "palette" {
                let parts = value.split(separator: "=", maxSplits: 1)
                guard parts.count == 2,
                      let index = Int(parts[0].trimmingCharacters(in: .whitespaces)),
                      (0..<16).contains(index),
                      let color = TerminalColorTheme.parseHex(String(parts[1]))
                else { continue }
                palette[index] = color
            } else if let color = TerminalColorTheme.parseHex(value) {
                values[key] = color
            }
        }
        guard let background = values["background"],
              let foreground = values["foreground"] else { return nil }
        return TerminalColorTheme(
            name: name,
            source: .custom,
            background: background,
            foreground: foreground,
            cursor: values["cursor-color"],
            cursorText: values["cursor-text"],
            selectionBackground: values["selection-background"],
            selectionForeground: values["selection-foreground"],
            palette: palette
        )
    }
}

extension Notification.Name {
    /// Posted after the effective dark or light theme changed (a pick in any
    /// window or workspace, a CLI `unpeel settings set`, or an edited custom
    /// theme file): SurfaceCache and the remote pane cache re-resolve every
    /// retained pane, and the chrome re-renders.
    static let unpeelTerminalThemeChanged = Notification.Name("unpeelTerminalThemeChanged")
}

// MARK: - Model

/// The app-wide theme picks and their live sync.
@MainActor
final class TerminalThemeModel: ObservableObject {
    static let shared: TerminalThemeModel = {
        // A test process never reads or watches the real ~/.unpeel: without
        // a private UNPEEL_HOME it gets a throwaway home of its own.
        if KeychainEnvironment.isTestProcess,
           LaunchConfig.machineUnpeelDir.standardizedFileURL
               == LaunchConfig.realUnpeelDir.standardizedFileURL {
            let scratch = FileManager.default.temporaryDirectory
                .appendingPathComponent("unpeel-theme-tests-\(ProcessInfo.processInfo.processIdentifier)")
            return TerminalThemeModel(machineHome: scratch, watch: false)
        }
        return TerminalThemeModel(machineHome: LaunchConfig.machineUnpeelDir, watch: true)
    }()

    nonisolated static let darkKey = "terminal_theme_dark"
    nonisolated static let lightKey = "terminal_theme_light"
    nonisolated static let restartAgentsKey = "restart_agents_on_theme_change"

    /// The stored picks in their canonical spelling, `default` when unset or
    /// unknown.
    @Published private(set) var darkName = TerminalThemeCatalog.defaultName
    @Published private(set) var lightName = TerminalThemeCatalog.defaultName
    @Published private(set) var customThemes: [TerminalColorTheme] = []
    /// THEMES-5: restart idle startup-only agents (Codex) to apply a theme
    /// or mode change. App-wide like the picks; on unless stored false.
    @Published private(set) var restartAgentsOnThemeChange = true

    /// nil = Unpeel's default palette for that appearance.
    var darkTheme: TerminalColorTheme? { Theme.colorThemeDark }
    var lightTheme: TerminalColorTheme? { Theme.colorThemeLight }

    let stateFile: URL
    let themesDirectory: URL
    private let machineHome: URL
    private var watchers: [DispatchSourceFileSystemObject] = []
    private var reloadScheduled = false
    private var lastFingerprint: String?

    init(machineHome: URL, watch: Bool) {
        self.machineHome = machineHome
        stateFile = machineHome.appendingPathComponent("app-state.json")
        themesDirectory = machineHome.appendingPathComponent("themes", isDirectory: true)
        reloadFromDisk(announce: false)
        if watch {
            startWatching()
        }
    }

    deinit {
        for watcher in watchers { watcher.cancel() }
    }

    func name(forDark dark: Bool) -> String { dark ? darkName : lightName }

    /// Settings ▸ Appearance ▸ Themes card click: persist into the machine
    /// home's app-state.json (locked like every app-state edit), apply here at
    /// once, and announce; other instances pick the write up through their
    /// own watchers.
    func select(_ name: String, forDark dark: Bool) {
        let canonical = TerminalThemeCatalog.theme(named: name, custom: customThemes)?.name
            ?? TerminalThemeCatalog.defaultName
        guard canonical != self.name(forDark: dark) else { return }
        let key = dark ? Self.darkKey : Self.lightKey
        // A fresh home has no folder yet, and the lock file lives beside
        // the state file.
        try? FileManager.default.createDirectory(
            at: machineHome, withIntermediateDirectories: true
        )
        PresetStateFile.edit(at: stateFile) { root in
            root[key] = canonical
        }
        UnpeelStore.announceStateChange(
            "app-state",
            registry: machineHome.appendingPathComponent("app-ports"),
            ownPort: nil
        )
        reloadFromDisk(announce: true)
    }

    func setRestartAgentsOnThemeChange(_ enabled: Bool) {
        guard enabled != restartAgentsOnThemeChange else { return }
        try? FileManager.default.createDirectory(
            at: machineHome, withIntermediateDirectories: true
        )
        PresetStateFile.edit(at: stateFile) { root in
            root[Self.restartAgentsKey] = enabled
        }
        UnpeelStore.announceStateChange(
            "app-state",
            registry: machineHome.appendingPathComponent("app-ports"),
            ownPort: nil
        )
        reloadFromDisk(announce: true)
    }

    /// Re-read the picks and the custom themes; applies and posts only when
    /// the effective themes moved, so unrelated app-state writes are free.
    func reloadFromDisk(announce: Bool = true) {
        let custom = TerminalThemeCatalog.loadCustomThemes(in: themesDirectory)
        let root = Self.readState(stateFile)
        let dark = TerminalThemeCatalog.theme(named: root[Self.darkKey] as? String, custom: custom)
        let light = TerminalThemeCatalog.theme(named: root[Self.lightKey] as? String, custom: custom)
        let fingerprint = [dark, light].map { theme in
            guard let theme else { return "-" }
            return "\(theme.name):\(theme.background):\(theme.foreground):\(theme.palette)"
                + ":\(String(describing: theme.cursor)):\(String(describing: theme.selectionBackground))"
        }.joined(separator: "|")
        if custom != customThemes { customThemes = custom }
        let newDark = dark?.name ?? TerminalThemeCatalog.defaultName
        let newLight = light?.name ?? TerminalThemeCatalog.defaultName
        if newDark != darkName { darkName = newDark }
        if newLight != lightName { lightName = newLight }
        let restart = root[Self.restartAgentsKey] as? Bool ?? true
        if restart != restartAgentsOnThemeChange { restartAgentsOnThemeChange = restart }
        guard fingerprint != lastFingerprint else { return }
        lastFingerprint = fingerprint
        Theme.colorThemeDark = dark
        Theme.colorThemeLight = light
        objectWillChange.send()
        if announce {
            NotificationCenter.default.post(name: .unpeelTerminalThemeChanged, object: nil)
        }
    }

    nonisolated static func readState(_ url: URL) -> [String: Any] {
        guard let data = try? Data(contentsOf: url),
              let object = try? JSONSerialization.jsonObject(with: data) as? [String: Any]
        else { return [:] }
        return object
    }

    // MARK: Watching

    /// app-state.json is replaced by rename, so watch the directories: the
    /// machine home (any atomic write there) and `themes/` (custom files).
    /// Events are coalesced; the reload itself is a cheap compare.
    private func startWatching() {
        try? FileManager.default.createDirectory(
            at: machineHome, withIntermediateDirectories: true
        )
        for directory in [machineHome, themesDirectory] {
            let fd = open(directory.path, O_EVTONLY)
            guard fd >= 0 else { continue }
            let source = DispatchSource.makeFileSystemObjectSource(
                fileDescriptor: fd, eventMask: [.write, .rename, .delete], queue: .main
            )
            source.setEventHandler { [weak self] in
                MainActor.assumeIsolated { self?.scheduleReload() }
            }
            source.setCancelHandler { close(fd) }
            source.resume()
            watchers.append(source)
        }
    }

    private func scheduleReload() {
        guard !reloadScheduled else { return }
        reloadScheduled = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.1) { [weak self] in
            MainActor.assumeIsolated {
                guard let self else { return }
                self.reloadScheduled = false
                // `themes/` may have been created after launch.
                if self.watchers.count < 2,
                   FileManager.default.fileExists(atPath: self.themesDirectory.path) {
                    for watcher in self.watchers { watcher.cancel() }
                    self.watchers.removeAll()
                    self.startWatching()
                }
                self.reloadFromDisk()
            }
        }
    }
}
