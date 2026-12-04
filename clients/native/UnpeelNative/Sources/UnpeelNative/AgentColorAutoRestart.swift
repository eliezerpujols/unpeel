import Foundation
import os

/// THEMES-5: a runtime that reads the terminal colors only at startup
/// (Codex) restarts by itself, through restart-with-resume, once its
/// `terminal_colors_seen` no longer matches the current `terminal_colors`
/// record. It never interrupts: it waits out a burst of theme clicks, a turn
/// in progress, a pending approval or menu, and unsent composer text. It
/// restarts a Session at most once per record change. If the colors still
/// do not match after that, it falls back to the THEMES-3 banner instead of
/// looping.
///
/// Pure state: the store's rescan feeds it one candidate per mismatched
/// Session and acts on the decision.
struct AgentColorAutoRestart {
    /// Quiet period after the last theme or mode change before anything
    /// restarts, so flipping through the picker restarts once.
    static let debounce: TimeInterval = 1.5
    /// After a restart, the old stamp stays on the manifest until the new
    /// process asks for its colors. Past this window a mismatch for the same
    /// record means the restart did not take.
    static let settleGrace: TimeInterval = 20

    struct Candidate: Equatable {
        let sessionID: String
        /// The record the mismatch is against (the recommendation token).
        let token: String
        let status: SessionStatus
        /// Host-observed unsent composer text, or no empty composer on
        /// screen (`composer_draft`).
        let composerDraft: Bool
        /// Restart-with-resume is available for this Session here.
        let canRestart: Bool
    }

    enum Decision: Equatable {
        /// Restart it now.
        case restart
        /// Not yet: debounce, busy, blocked, a draft, or a restart settling.
        case wait
        /// Leave it to the user: the THEMES-3 banner.
        case banner
    }

    private static let log = Logger(subsystem: "com.unpeel.native", category: "colors")

    private(set) var lastColorsChange: Date?
    private var restarted: [String: (token: String, at: Date)] = [:]
    private var reportedStuck: Set<String> = []

    mutating func noteColorsChanged(at date: Date) {
        lastColorsChange = date
    }

    /// When the debounce ends, if it is still running: the store rescans
    /// then.
    func debounceDeadline(now: Date) -> Date? {
        guard let last = lastColorsChange else { return nil }
        let end = last.addingTimeInterval(Self.debounce)
        return end > now ? end : nil
    }

    mutating func decide(_ candidate: Candidate, enabled: Bool, now: Date) -> Decision {
        guard enabled else { return .banner }
        if let previous = restarted[candidate.sessionID], previous.token == candidate.token {
            if now.timeIntervalSince(previous.at) < Self.settleGrace { return .wait }
            if reportedStuck.insert(candidate.sessionID).inserted {
                Self.log.notice(
                    "Session \(candidate.sessionID, privacy: .public) still has old colors after its restart; showing the banner"
                )
            }
            return .banner
        }
        guard candidate.canRestart else { return .banner }
        if debounceDeadline(now: now) != nil { return .wait }
        switch candidate.status {
        case .idle:
            break
        case .busy, .attention, .starting, .exited:
            return .wait
        }
        if candidate.composerDraft { return .wait }
        restarted[candidate.sessionID] = (candidate.token, now)
        reportedStuck.remove(candidate.sessionID)
        return .restart
    }

    /// Drop state for Sessions that are no longer live. A restarted
    /// Session's entry outlives a match on purpose: a reload starts a fresh
    /// manifest with no stamp, so "not mismatched right now" proves nothing,
    /// and only a new record (a new token) earns another restart.
    mutating func retain(live sessionIDs: Set<String>) {
        restarted = restarted.filter { sessionIDs.contains($0.key) }
        reportedStuck.formIntersection(sessionIDs)
    }
}
