//
//  Mascot.swift
//  UnpeelNative
//
//  The floating mascot (MASCOT-1): while Unpeel is in the background, the
//  13×13 pixel creature sits on the desktop. Hover shows what agents are
//  doing, click brings Unpeel back. This file is the pure, testable part:
//  the show/hide rule, the animation look, the hover card's rows, placement
//  and clamping, the per-Mac preference, and the one-per-Mac lease. The
//  AppKit panels live in `MascotPanel.swift`.
//

import AppKit
import Combine
import Darwin

// MARK: - When it shows

/// The state of this instance's main window, as the mascot sees it.
enum MascotWindowState: Equatable {
    /// Closed (the app lives on in the menu bar): no mascot.
    case none
    /// Minimized to the Dock: no mascot. The user put Unpeel away on
    /// purpose, and the Dock tile is the way back.
    case minimized
    /// The app is hidden (⌘H): treated like minimized.
    case hidden
    case visible
}

struct MascotConditions: Equatable {
    var enabled: Bool
    /// Any Unpeel instance is the frontmost app.
    var unpeelActive: Bool
    /// Keep on Top: the window itself stays visible, so no mascot.
    var pinned: Bool
    var window: MascotWindowState
    /// This instance holds the one-per-Mac lease.
    var ownsMascot: Bool

    /// Everything except the lease. An instance that does not want the
    /// mascot never takes the lease from one that might.
    var wantsMascot: Bool {
        enabled && !unpeelActive && !pinned && window == .visible
    }

    var shouldShow: Bool { wantsMascot && ownsMascot }
}

// MARK: - How it looks

struct MascotLook: Equatable {
    /// The 4-frame loop runs (some Session is working).
    var animates: Bool
    /// A Session is blocked on the user: a small attention dot.
    var needsAttention: Bool

    static let resting = MascotLook(animates: false, needsAttention: false)

    /// Host activity drives the look. Reduce Motion keeps the resting frame
    /// whatever the activity; the attention dot is static, so it stays.
    static func from(_ activity: GlobalActivityMenuSessions, reduceMotion: Bool) -> MascotLook {
        MascotLook(
            animates: !reduceMotion && !activity.jobs.isEmpty,
            needsAttention: !activity.blockers.isEmpty
        )
    }
}

enum MascotArt {
    static let frameCount = 4
    /// The webp's cadence, like the empty-state face and the phone.
    static let frameDuration: TimeInterval = 0.2
    /// Frame 0 is the resting pose.
    static let restingFrame = 0
    static let pixels: CGFloat = 13
    /// Target on-screen size; the actual size snaps to whole device pixels
    /// per art pixel so the creature stays crisp (39 pt at 1×, 45.5 pt at 2×).
    static let targetPoints: CGFloat = 44

    static func artPoints(backingScale: CGFloat) -> CGFloat {
        let scale = max(1, backingScale)
        let devicePixelsPerArtPixel = max(1, (targetPoints * scale / pixels).rounded())
        return devicePixelsPerArtPixel * pixels / scale
    }

    /// The bundled frames (`MascotFrame0…3.png`), or nil if any is missing.
    @MainActor static let frames: [NSImage]? = {
        let frames = (0..<frameCount).compactMap { index -> NSImage? in
            guard let url = ModuleResources.url(
                forResource: "MascotFrame\(index)", withExtension: "png"
            ) else { return nil }
            return NSImage(contentsOf: url)
        }
        return frames.count == frameCount ? frames : nil
    }()
}

// MARK: - The hover card

// MARK: - Popover content

extension GlobalActivityMenuSessions {
    /// Which popover group a Session sits in.
    enum Group: Equatable {
        case needsYou
        case working
        case unread
        case recent
    }

    func group(of itemID: String) -> Group? {
        if blockers.contains(where: { $0.id == itemID }) { return .needsYou }
        if jobs.contains(where: { $0.id == itemID }) { return .working }
        if finished.contains(where: { $0.id == itemID }) { return .unread }
        if recent.contains(where: { $0.id == itemID }) { return .recent }
        return nil
    }

    func item(id: String) -> GlobalActivityMenuItem? {
        for group in [blockers, jobs, finished, recent] {
            if let item = group.first(where: { $0.id == id }) { return item }
        }
        return nil
    }

    /// Nothing at all to list: no Session exists in any workspace.
    var isEmptyIncludingRecent: Bool { rowCount == 0 && recent.isEmpty }
}

/// The mini chat's body: the latest user prompts and agent messages from
/// the Host's transcript render, or the terminal's last lines when the
/// runtime has no readable transcript.
struct MascotConversation: Equatable {
    enum Role: Equatable {
        case user
        case agent
    }

    struct Message: Identifiable, Equatable {
        let id: Int
        let role: Role
        let text: String
    }

    var messages: [Message] = []
    /// Plain terminal text (last ~20 lines), only when `messages` is empty.
    var terminalText: String?

    static let messageCap = 12
    static let terminalLineCap = 20
    /// Transcript entries asked of the Host per refresh. Tool and reasoning
    /// entries count too, so this is well above `messageCap`.
    static let transcriptEntries = 40

    var isEmpty: Bool { messages.isEmpty && (terminalText?.isEmpty ?? true) }

    /// `format_transcript_markdown` (crates/unpeel-core/src/transcripts):
    /// `## User` and `## Assistant` sections carry the conversation; `###`
    /// sections (tools, reasoning, plans, file changes, info) are skipped.
    static func messages(fromTranscriptMarkdown markdown: String) -> [Message] {
        var messages: [Message] = []
        var role: Role?
        var lines: [Substring] = []
        var inFence = false

        func flush() {
            defer { lines.removeAll() }
            guard let role else { return }
            let text = lines.joined(separator: "\n").trimmingCharacters(in: .whitespacesAndNewlines)
            guard !text.isEmpty else { return }
            messages.append(Message(id: messages.count, role: role, text: text))
        }

        for line in markdown.split(separator: "\n", omittingEmptySubsequences: false) {
            if line.hasPrefix("```") { inFence.toggle() }
            if !inFence, line.hasPrefix("## ") || line.hasPrefix("### ") {
                flush()
                switch line {
                case "## User": role = .user
                case "## Assistant": role = .agent
                default: role = nil
                }
                continue
            }
            lines.append(line)
        }
        flush()
        let recent = messages.suffix(messageCap)
        return recent.enumerated().map { Message(id: $0.offset, role: $0.element.role, text: $0.element.text) }
    }

    /// The last non-blank lines of a terminal screen, trailing spaces cut.
    static func terminalTail(_ screen: String, lines cap: Int = terminalLineCap) -> String? {
        var lines = screen.split(separator: "\n", omittingEmptySubsequences: false).map {
            String($0).replacingOccurrences(of: "\\s+$", with: "", options: .regularExpression)
        }
        while lines.last?.isEmpty == true { lines.removeLast() }
        while lines.first?.isEmpty == true { lines.removeFirst() }
        guard !lines.isEmpty else { return nil }
        return lines.suffix(cap).joined(separator: "\n")
    }
}

// MARK: - Placement

/// One screen, by a stable identity (the display's UUID) and its usable
/// area (`visibleFrame`: no menu bar, no Dock).
struct MascotDisplay: Equatable {
    let id: String
    let visibleFrame: NSRect

    @MainActor static func current() -> [MascotDisplay] {
        // NSScreen.screens.first is the main display (the menu bar's).
        NSScreen.screens.map { screen in
            MascotDisplay(id: screen.mascotDisplayID, visibleFrame: screen.visibleFrame)
        }
    }
}

extension NSScreen {
    var mascotDisplayID: String {
        guard let number = deviceDescription[NSDeviceDescriptionKey("NSScreenNumber")] as? NSNumber,
              let uuid = CGDisplayCreateUUIDFromDisplayID(number.uint32Value)?.takeRetainedValue(),
              let string = CFUUIDCreateString(nil, uuid) as String?
        else { return localizedName }
        return string
    }
}

/// Where the mascot was left: a display and the offset of the panel's
/// origin from that display's visible origin.
struct MascotSavedPosition: Codable, Equatable {
    var display: String
    var dx: Double
    var dy: Double
}

enum MascotPlacement {
    /// Distance from the screen edges (and so from the Dock) by default.
    static let inset: CGFloat = 20
    /// Gap between the mascot and its hover card.
    /// The arrow spans the gap, so the popover sits right against the
    /// mascot panel (whose own padding keeps the tip off the art).
    static let cardGap: CGFloat = 0

    /// Bottom-right of the main display, above the Dock.
    static func defaultFrame(size: NSSize, displays: [MascotDisplay]) -> NSRect {
        guard let main = displays.first else { return NSRect(origin: .zero, size: size) }
        let area = main.visibleFrame
        return NSRect(
            x: area.maxX - inset - size.width,
            y: area.minY + inset,
            width: size.width,
            height: size.height
        )
    }

    static func restore(
        _ saved: MascotSavedPosition?, size: NSSize, displays: [MascotDisplay]
    ) -> NSRect {
        guard let saved,
              let display = displays.first(where: { $0.id == saved.display }) ?? displays.first
        else { return defaultFrame(size: size, displays: displays) }
        // A display that went away: keep the same corner offset on the
        // main display, then clamp.
        let frame = NSRect(
            x: display.visibleFrame.minX + saved.dx,
            y: display.visibleFrame.minY + saved.dy,
            width: size.width,
            height: size.height
        )
        return clamp(frame, to: displays)
    }

    static func position(of frame: NSRect, displays: [MascotDisplay]) -> MascotSavedPosition? {
        guard let display = bestDisplay(for: frame, in: displays) else { return nil }
        return MascotSavedPosition(
            display: display.id,
            dx: Double(frame.minX - display.visibleFrame.minX),
            dy: Double(frame.minY - display.visibleFrame.minY)
        )
    }

    /// Fully on one visible screen: the one it overlaps most, else the
    /// nearest one (a display was unplugged or shrank).
    static func clamp(_ frame: NSRect, to displays: [MascotDisplay]) -> NSRect {
        guard let display = bestDisplay(for: frame, in: displays) else { return frame }
        return clamp(frame, into: display.visibleFrame)
    }

    static func clamp(_ frame: NSRect, into area: NSRect) -> NSRect {
        var result = frame
        result.origin.x = min(max(frame.minX, area.minX), max(area.minX, area.maxX - frame.width))
        result.origin.y = min(max(frame.minY, area.minY), max(area.minY, area.maxY - frame.height))
        return result
    }

    static func bestDisplay(for frame: NSRect, in displays: [MascotDisplay]) -> MascotDisplay? {
        var best: MascotDisplay?
        var bestArea: CGFloat = 0
        for display in displays {
            let overlap = display.visibleFrame.intersection(frame)
            guard !overlap.isNull else { continue }
            let area = overlap.width * overlap.height
            if area > bestArea {
                best = display
                bestArea = area
            }
        }
        if let best { return best }
        let center = NSPoint(x: frame.midX, y: frame.midY)
        return displays.min { distance(center, to: $0.visibleFrame) < distance(center, to: $1.visibleFrame) }
    }

    private static func distance(_ point: NSPoint, to rect: NSRect) -> CGFloat {
        let dx = max(rect.minX - point.x, 0, point.x - rect.maxX)
        let dy = max(rect.minY - point.y, 0, point.y - rect.maxY)
        return (dx * dx + dy * dy).squareRoot()
    }

    /// The hover card goes beside the mascot: left when the mascot sits on
    /// the right half of its screen, right otherwise, flipping when that
    /// side has no room. Bottom-aligned with the mascot, then kept fully on
    /// the screen.
    static func cardFrame(size: NSSize, mascot: NSRect, area: NSRect) -> NSRect {
        popoverPlacement(size: size, mascot: mascot, area: area).frame
    }

    /// Where the popover goes and which way its arrow points: beside the
    /// mascot on the side facing the screen's center (the other side when
    /// that one has no room), kept on screen. Vertically its bottom sits
    /// `arrowInset` below the mascot's middle, so a corner mascot gets an
    /// arrow on the straight part of the edge, pointing straight at it;
    /// only when the screen edge forces the popover up does the arrow stop
    /// at the inset, still on the mascot's body.
    static func popoverPlacement(size: NSSize, mascot: NSRect, area: NSRect) -> MascotPopoverPlacement {
        let leftX = mascot.minX - cardGap - size.width
        let rightX = mascot.maxX + cardGap
        let prefersLeft = mascot.midX > area.midX
        let fitsLeft = leftX >= area.minX
        let fitsRight = rightX + size.width <= area.maxX
        let onLeft = prefersLeft ? (fitsLeft || !fitsRight) : !(fitsRight || !fitsLeft)
        let proposed = NSRect(
            x: onLeft ? leftX : rightX,
            y: mascot.midY - MascotPopoverPlacement.arrowInset,
            width: size.width,
            height: size.height
        )
        let frame = clamp(proposed, into: area)
        return MascotPopoverPlacement(
            frame: frame,
            arrowEdge: onLeft ? .trailing : .leading,
            arrowY: MascotPopoverPlacement.clampArrowY(frame.maxY - mascot.midY, height: frame.height)
        )
    }
}

/// The popover's frame and arrow: the arrow sits on the edge facing the
/// mascot, `arrowY` points down from the popover's top.
struct MascotPopoverPlacement: Equatable {
    enum Edge: Equatable {
        case leading
        case trailing
    }

    static let cornerRadius: CGFloat = 18
    static let arrowWidth: CGFloat = 20
    static let arrowDepth: CGFloat = 9
    /// Arrow center to the popover's top or bottom, at least: the corner,
    /// half the arrow, and a clear stretch of straight edge between them.
    static let arrowInset: CGFloat = cornerRadius + arrowWidth / 2 + 10

    var frame: NSRect
    var arrowEdge: Edge
    var arrowY: CGFloat

    static func clampArrowY(_ y: CGFloat, height: CGFloat) -> CGFloat {
        guard height > arrowInset * 2 else { return height / 2 }
        return min(max(y, arrowInset), height - arrowInset)
    }
}

// MARK: - Preference

/// "Show mascot when Unpeel is in the background" and where it was left.
/// Per Mac, like Keep on Top (`AppDefaults.machine`), so every workspace
/// instance shares one answer.
@MainActor
final class MascotPreferences: ObservableObject {
    static let shared = MascotPreferences()
    nonisolated static let enabledKey = "mascot_show_in_background"
    nonisolated static let positionKey = "mascot_position"

    @Published private(set) var isEnabled: Bool

    private let defaults: UserDefaults

    init(defaults: UserDefaults = AppDefaults.machine) {
        self.defaults = defaults
        isEnabled = Self.readEnabled(defaults)
    }

    /// On by default.
    nonisolated static func readEnabled(_ defaults: UserDefaults) -> Bool {
        defaults.object(forKey: enabledKey) as? Bool ?? true
    }

    func setEnabled(_ enabled: Bool) {
        defaults.set(enabled, forKey: Self.enabledKey)
        if enabled != isEnabled { isEnabled = enabled }
    }

    /// Re-read: another workspace instance may have changed it.
    func reload() {
        let enabled = Self.readEnabled(defaults)
        if enabled != isEnabled { isEnabled = enabled }
    }

    var savedPosition: MascotSavedPosition? {
        get {
            guard let data = defaults.data(forKey: Self.positionKey) else { return nil }
            return try? JSONDecoder().decode(MascotSavedPosition.self, from: data)
        }
        set {
            if let newValue, let data = try? JSONEncoder().encode(newValue) {
                defaults.set(data, forKey: Self.positionKey)
            } else {
                defaults.removeObject(forKey: Self.positionKey)
            }
        }
    }
}

// MARK: - One mascot per Mac

/// Several workspace instances (app processes) can run at once; only the
/// one holding this lease shows a mascot. It is an advisory `flock` on a
/// file in the machine home, so the kernel releases it when the holder
/// quits or crashes and nothing can go stale. Each holder's mascot already
/// covers every workspace: it reads the global activity model that the
/// titlebar bell and the menu bar use.
final class MascotLease {
    let url: URL
    private var descriptor: Int32 = -1

    init(url: URL) {
        self.url = url
    }

    /// `~/.unpeel/mascot-<bundle id>.lock` in the real machine home (never a
    /// workspace home), keyed by bundle id so a dev build and the release
    /// app each keep their own.
    static func machineDefault() -> MascotLease {
        let bundle = Bundle.main.bundleIdentifier ?? "com.unpeel.native"
        return MascotLease(
            url: UnpeelWorkspaceRegistry.realUnpeelDir
                .appendingPathComponent("mascot-\(bundle).lock")
        )
    }

    var isHeld: Bool { descriptor >= 0 }

    /// Non-blocking: true when this instance holds the lease afterwards.
    @discardableResult
    func tryAcquire() -> Bool {
        if isHeld { return true }
        try? FileManager.default.createDirectory(
            at: url.deletingLastPathComponent(), withIntermediateDirectories: true
        )
        let fd = open(url.path, O_RDWR | O_CREAT | O_CLOEXEC, 0o600)
        guard fd >= 0 else { return false }
        guard flock(fd, LOCK_EX | LOCK_NB) == 0 else {
            close(fd)
            return false
        }
        descriptor = fd
        return true
    }

    func release() {
        guard isHeld else { return }
        flock(descriptor, LOCK_UN)
        close(descriptor)
        descriptor = -1
    }

    deinit { release() }
}

// MARK: - Animation clock

/// Steps the 4 frames at 200 ms. The timer exists only while running: a
/// hidden or idle mascot schedules nothing and never wakes the CPU.
@MainActor
final class MascotAnimator {
    private(set) var frameIndex = MascotArt.restingFrame
    private var timer: Timer?
    var onFrame: ((Int) -> Void)?

    var isRunning: Bool { timer != nil }

    func setRunning(_ running: Bool) {
        if running {
            guard timer == nil else { return }
            let timer = Timer(timeInterval: MascotArt.frameDuration, repeats: true) { [weak self] _ in
                MainActor.assumeIsolated { self?.step() }
            }
            timer.tolerance = 0.02
            RunLoop.main.add(timer, forMode: .common)
            self.timer = timer
        } else {
            timer?.invalidate()
            timer = nil
            if frameIndex != MascotArt.restingFrame {
                frameIndex = MascotArt.restingFrame
                onFrame?(frameIndex)
            }
        }
    }

    func step() {
        frameIndex = (frameIndex + 1) % MascotArt.frameCount
        onFrame?(frameIndex)
    }
}
