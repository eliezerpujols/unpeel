import AppKit
import Foundation
import UnpeelShared

/// The `terminal_colors` record in a workspace home's `app-state.json`: the
/// colors this instance's terminal panes use, per appearance, and which
/// appearance is active. The Host answers a headless Session's `OSC 10/11/4`
/// color queries from it at query time (`crates/unpeel-core/src/
/// terminal_colors.rs`), so a Session an agent, the CLI or the phone created
/// gets the colors the user will see. Swift only publishes; Rust owns the
/// reply.
struct TerminalColorsRecord: Equatable {
    struct Variant: Equatable {
        var background: String
        var foreground: String
        /// ANSI 0–15, `#rrggbb`.
        var palette: [String]
    }

    static let stateKey = "terminal_colors"

    var isDark: Bool
    var light: Variant
    var dark: Variant

    var active: Variant { isDark ? dark : light }
    var appearance: String { isDark ? "dark" : "light" }

    var json: [String: Any] {
        func variant(_ value: Variant) -> [String: Any] {
            ["background": value.background, "foreground": value.foreground, "palette": value.palette]
        }
        return ["appearance": appearance, "light": variant(light), "dark": variant(dark)]
    }

    init(isDark: Bool, light: Variant, dark: Variant) {
        self.isDark = isDark
        self.light = light
        self.dark = dark
    }

    init?(json: Any?) {
        guard let root = json as? [String: Any],
              let appearance = root["appearance"] as? String,
              appearance == "light" || appearance == "dark"
        else { return nil }
        func variant(_ value: Any?) -> Variant? {
            guard let object = value as? [String: Any],
                  let background = object["background"] as? String,
                  let foreground = object["foreground"] as? String
            else { return nil }
            return Variant(
                background: background, foreground: foreground,
                palette: object["palette"] as? [String] ?? []
            )
        }
        guard let light = variant(root["light"]), let dark = variant(root["dark"]) else { return nil }
        self.init(isDark: appearance == "dark", light: light, dark: dark)
    }

    /// The colors panes resolve right now (theme, surface tone, workspace
    /// tint), lowercased like the Host's own hexes.
    static func resolved(isDark: Bool) -> TerminalColorsRecord {
        let style = TerminalPaneStyle.resolved()
        func variant(_ value: TerminalPaneStyle.Variant) -> Variant {
            Variant(
                background: value.background.lowercased(),
                foreground: value.foreground.lowercased(),
                palette: value.palette.prefix(16).map { $0.lowercased() }
            )
        }
        return TerminalColorsRecord(isDark: isDark, light: variant(style.light), dark: variant(style.dark))
    }
}

/// `terminal_colors_seen` on a Session manifest: what a program was told the
/// last time it asked for the background (stamped by the PTY core).
struct TerminalColorsSeen: Decodable, Equatable {
    let appearance: String
    let background: String?

    init(appearance: String, background: String?) {
        self.appearance = appearance
        self.background = background
    }

    /// Whether a program that read these colors still matches `record`.
    func matches(_ record: TerminalColorsRecord) -> Bool {
        guard appearance == record.appearance else { return false }
        guard let background else { return true }
        return background.lowercased() == record.active.background.lowercased()
    }
}

/// A reload in flight hides its Session's restart banner until the
/// replacement host is on disk, so neither the old program's stamp nor a
/// scan that has not caught up brings it back (RESUME-1). It ends when the
/// host identity changes (the new manifest carries no stamp until the new
/// program asks) or, if the reload never lands, after `limit`.
struct ReloadBannerHold: Equatable {
    static let limit: TimeInterval = 30

    /// `pid_started_at` of the host being replaced.
    let replacedHost: UInt64?
    let since: Date

    func holds(currentHost: UInt64?, now: Date) -> Bool {
        currentHost == replacedHost && now.timeIntervalSince(since) < Self.limit
    }
}

extension Notification.Name {
    /// The `terminal_colors` record changed on disk (posted after the write).
    static let unpeelTerminalColorsPublished = Notification.Name("unpeelTerminalColorsPublished")
}

/// Keeps this instance's `terminal_colors` record current: on a theme pick
/// (any window, workspace or the CLI), an appearance change (this
/// workspace's mode, or macOS's while it follows the system), a surface tone
/// or workspace tint change. Writes only when the values change, under the
/// same `<file>.lock` as every app-state edit, and announces on the state
/// bus.
@MainActor
final class TerminalColorsPublisher {
    static let shared: TerminalColorsPublisher = {
        // A test process never writes or watches the real ~/.unpeel, and
        // never publishes from store side effects: tests drive their own.
        if KeychainEnvironment.isTestProcess {
            let scratch = FileManager.default.temporaryDirectory
                .appendingPathComponent("unpeel-colors-tests-\(ProcessInfo.processInfo.processIdentifier)")
            return TerminalColorsPublisher(home: scratch, live: false)
        }
        return TerminalColorsPublisher(home: LaunchConfig.unpeelDir, live: true)
    }()

    let stateFile: URL
    private let home: URL
    private let live: Bool
    /// The appearance this instance's windows actually render: the app's
    /// effective appearance, after the app/workspace override
    /// (`NSApp.appearance`) and macOS's own mode — including Auto, where
    /// the `AppleInterfaceStyle` default is absent even while dark
    /// (THEMES-4). Injectable for tests.
    var appearanceIsDark: @MainActor () -> Bool = { TerminalColorsPublisher.renderedIsDark() }
    /// What the record says now (after the last publish).
    private(set) var current: TerminalColorsRecord?
    private var observers: [NSObjectProtocol] = []
    private var distributedObserver: NSObjectProtocol?
    private var appearanceObservation: NSKeyValueObservation?
    private var publishScheduled = false

    init(home: URL, live: Bool) {
        self.home = home
        self.live = live
        stateFile = home.appendingPathComponent("app-state.json")
        guard live else { return }
        for name in [Notification.Name.unpeelTerminalThemeChanged,
                     .unpeelAppTintChanged, .unpeelTransparencyChanged] {
            observers.append(NotificationCenter.default.addObserver(
                forName: name, object: nil, queue: .main
            ) { [weak self] _ in
                MainActor.assumeIsolated { self?.schedulePublish() }
            })
        }
        distributedObserver = DistributedNotificationCenter.default().addObserver(
            forName: NSNotification.Name("AppleInterfaceThemeChangedNotification"),
            object: nil, queue: .main
        ) { [weak self] _ in
            MainActor.assumeIsolated { self?.schedulePublish() }
        }
        // The rendered appearance moves on its own (macOS Auto at dusk, the
        // workspace override applied, a scope switch): follow it.
        appearanceObservation = NSApp?.observe(\.effectiveAppearance) { [weak self] _, _ in
            DispatchQueue.main.async {
                MainActor.assumeIsolated { self?.schedulePublish() }
            }
        }
    }

    static func renderedIsDark() -> Bool {
        guard let app = NSApp else { return false }
        return Theme.isDark(app.effectiveAppearance)
    }

    /// Coalesce a burst (a theme pick restyles, retints and re-resolves in
    /// one turn) into one compare-and-write.
    func schedulePublish() {
        guard live, !publishScheduled else { return }
        publishScheduled = true
        DispatchQueue.main.asyncAfter(deadline: .now() + 0.15) { [weak self] in
            MainActor.assumeIsolated {
                guard let self else { return }
                self.publishScheduled = false
                self.publishNow()
            }
        }
    }

    /// Resolve and write if the record on disk differs. Returns whether it
    /// wrote.
    @discardableResult
    func publishNow() -> Bool {
        let record = TerminalColorsRecord.resolved(isDark: appearanceIsDark())
        current = record
        let onDisk = TerminalColorsRecord(
            json: TerminalThemeModel.readState(stateFile)[TerminalColorsRecord.stateKey]
        )
        guard onDisk != record else { return false }
        try? FileManager.default.createDirectory(at: home, withIntermediateDirectories: true)
        let wrote = PresetStateFile.edit(at: stateFile) { root in
            root[TerminalColorsRecord.stateKey] = record.json
        }
        guard wrote else { return false }
        UnpeelStore.announceStateChange(
            "app-state",
            registry: home.appendingPathComponent("app-ports"),
            ownPort: nil
        )
        NotificationCenter.default.post(name: .unpeelTerminalColorsPublished, object: nil)
        return true
    }
}
