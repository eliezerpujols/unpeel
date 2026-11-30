//
//  SideChat.swift
//  UnpeelNative
//
//  The New tab picker's "Side chat": an agent in a new side-panel tab,
//  started with one prompt that names the main Session so the agent can
//  read it through Unpeel's sessions tools. The launch is the ordinary
//  preset launch (command untouched — "Launches are plain"); the prompt is
//  written to the session input once the Host reports the agent ready.
//  Pure rules live here so they are testable; UnpeelStore drives delivery.
//

import Combine
import Foundation
import os
import UnpeelShared

enum SideChat {
    /// How long to wait for the Host's ready report before sending anyway.
    static let readinessTimeout: TimeInterval = 10
    /// Gap between the prompt and Return, so a TUI sees the end of the
    /// bracketed paste before the submit key.
    static let submitDelay: TimeInterval = 0.2
    /// After Return, how long the agent has to turn working before the
    /// one extra Return is considered.
    static let submitConfirmDelay: TimeInterval = 2

    static let tileHelp = "Ask questions or make follow-up requests about this session in a new tab"
    static let noAgentHelp = "Add an agent in Settings ▸ Agents"

    static func tabLabel(mainTitle: String) -> String {
        "Side chat · \(mainTitle)"
    }

    /// One line on purpose: a single-line paste never trips a terminal's
    /// multi-line paste protection, with or without bracketed paste.
    static func prompt(mainTitle: String, sessionID: String) -> String {
        "This is a side chat about the Unpeel session \"\(mainTitle)\" (session id \(sessionID)). "
            + "I'll use it for questions and follow-up requests about that session. "
            + "When I ask about it, read it with the Unpeel sessions tools "
            + "(for example read its screen or transcript). "
            + "Don't type into that session or change anything in it unless I ask you to."
    }

    /// The main Session's own agent preset when it was launched from one
    /// that is still enabled; otherwise the first enabled agent preset; nil
    /// when there is no agent at all (the tile is then disabled).
    static func agentPreset(main: SessionEntry?, presets: [Preset]) -> Preset? {
        let agents = presets.filter { $0.enabled && !$0.isNewTerminal && !$0.command.isEmpty }
        if let presetID = main?.sourcePresetID,
           let same = agents.first(where: { $0.id == presetID }) {
            return same
        }
        return agents.first
    }

    /// Ready: the Host has heard from the agent itself (its program report,
    /// a hook, or the screen tier) and it is idle — checked against the
    /// CURRENT state, so a report that landed before the delivery was
    /// registered sends at once. Past the timeout the prompt goes anyway,
    /// with Return, unless the agent is blocked on a trust or select menu:
    /// then it waits until that menu is gone.
    static func isReady(
        activity: RemoteActivityState?,
        source: String?,
        elapsed: TimeInterval,
        timeout: TimeInterval = readinessTimeout
    ) -> Bool {
        let heard = ["program", "hooks", "screen"].contains(source ?? "")
        if heard, activity == .idle || activity == .done { return true }
        return elapsed >= timeout && activity != .blocked
    }

    /// Whether the input line still shows the unsent prompt: its tail, or
    /// Claude Code's collapsed "[Pasted text …]" placeholder. Whitespace is
    /// ignored because the terminal wraps the line.
    static func inputStillHoldsPrompt(screen: String, prompt: String) -> Bool {
        let squash: (String) -> String = { $0.filter { !$0.isWhitespace } }
        let tail = squash(String(prompt.suffix(48)))
        let visible = squash(screen)
        return visible.contains(tail) || screen.contains("[Pasted text")
    }
}

/// One-shot input request for the pane that shows `sessionID`. Fresh nonce
/// per request, like the pane focus request.
struct SideChatInputRequest: Equatable {
    enum Kind: Equatable {
        /// Write the prompt, then Return.
        case prompt(String)
        /// The agent did not start working after Return: press Return once
        /// more if the input line still holds the prompt.
        case confirmSubmit(prompt: String)
    }

    let sessionID: String
    let kind: Kind
    var nonce = UUID()
}

/// Prompts waiting for their side chat to become ready, then the one
/// submit check after each send. Pure: the store feeds it Host activity
/// and performs the input requests it returns.
struct SideChatDeliveries: Equatable {
    struct Pending: Equatable {
        let prompt: String
        let queuedAt: Date
    }

    struct Sent: Equatable {
        let prompt: String
        let sentAt: Date
    }

    struct Row {
        var activity: RemoteActivityState?
        var source: String?
        var exited = false
    }

    private(set) var pending: [String: Pending] = [:]
    private(set) var sent: [String: Sent] = [:]

    var isEmpty: Bool { pending.isEmpty && sent.isEmpty }

    mutating func queue(_ prompt: String, for sessionID: String, now: Date) {
        pending[sessionID] = Pending(prompt: prompt, queuedAt: now)
    }

    /// Each prompt is removed the moment its send is decided (exactly one
    /// send), and each send gets at most one extra Return.
    mutating func evaluate(now: Date, row: (String) -> Row?) -> [SideChatInputRequest] {
        var requests: [SideChatInputRequest] = []
        for sessionID in pending.keys.sorted() {
            guard let item = pending[sessionID] else { continue }
            let current = row(sessionID)
            if current?.exited == true {
                pending.removeValue(forKey: sessionID)
                continue
            }
            guard SideChat.isReady(
                activity: current?.activity,
                source: current?.source,
                elapsed: now.timeIntervalSince(item.queuedAt)
            ) else { continue }
            pending.removeValue(forKey: sessionID)
            sent[sessionID] = Sent(prompt: item.prompt, sentAt: now)
            requests.append(SideChatInputRequest(sessionID: sessionID, kind: .prompt(item.prompt)))
        }
        for sessionID in sent.keys.sorted() {
            guard let item = sent[sessionID] else { continue }
            let current = row(sessionID)
            // Working (or asking for something): the prompt was submitted.
            if current?.exited == true || current?.activity == .working || current?.activity == .blocked {
                sent.removeValue(forKey: sessionID)
                continue
            }
            guard now.timeIntervalSince(item.sentAt)
                    >= SideChat.submitDelay + SideChat.submitConfirmDelay
            else { continue }
            sent.removeValue(forKey: sessionID)
            requests.append(SideChatInputRequest(
                sessionID: sessionID, kind: .confirmSubmit(prompt: item.prompt)
            ))
        }
        return requests
    }
}

/// Where a side chat prompt is written: a terminal surface's session input.
@MainActor
protocol SideChatInputTarget: AnyObject {
    /// Text into the session input, bracketed only if the program enabled
    /// bracketed paste. False when the surface is not ready.
    func writeSideChatText(_ text: String) -> Bool
    func writeSideChatReturn()
    /// The terminal's visible text, for the one submit check.
    func sideChatScreenText() -> String?
}

/// Writes the prompt straight to the session input — never through the
/// pasteboard (clipboard managers would record it, and a copy made in that
/// moment would be lost) — then Return after `SideChat.submitDelay`.
@MainActor
enum SideChatInput {
    @discardableResult
    static func deliver(
        _ text: String,
        submit: Bool,
        to target: SideChatInputTarget,
        delay: TimeInterval = SideChat.submitDelay
    ) -> Bool {
        guard target.writeSideChatText(text) else { return false }
        if submit {
            DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak target] in
                target?.writeSideChatReturn()
            }
        }
        return true
    }

    /// Perform one request. False when the surface is not ready yet (the
    /// pane retries the prompt; a submit check is simply dropped).
    @discardableResult
    static func perform(_ request: SideChatInputRequest, on target: SideChatInputTarget) -> Bool {
        switch request.kind {
        case let .prompt(text):
            return deliver(text, submit: true, to: target)
        case let .confirmSubmit(prompt):
            if let screen = target.sideChatScreenText(),
               SideChat.inputStillHoldsPrompt(screen: screen, prompt: prompt) {
                target.writeSideChatReturn()
            }
            return true
        }
    }
}

/// Drives side chat deliveries from a Host runtime's published snapshots:
/// checks the current state at queue time (an agent that already reported
/// idle gets its prompt now), then every snapshot (the idle edge), plus the
/// fallback and submit-check timers. Logs each step under
/// `com.unpeel` / `side-chat` so live timings read with `log show`.
@MainActor
final class SideChatCoordinator {
    static let log = Logger(subsystem: "com.unpeel", category: "side-chat")

    private let runtime: RemoteHostRuntime
    private let onRequest: (SideChatInputRequest) -> Void
    private(set) var deliveries = SideChatDeliveries()
    private var observer: AnyCancellable?
    private var fastRefresh: Timer?
    private var lastLogged: [String: String] = [:]

    /// While a prompt waits, poll the Host this often instead of its normal
    /// 2 s interval, so the idle report reaches us within well under a
    /// second. Stops once nothing is pending (bounded by the timeout).
    static let pendingRefreshInterval: TimeInterval = 0.25

    init(runtime: RemoteHostRuntime, onRequest: @escaping (SideChatInputRequest) -> Void) {
        self.runtime = runtime
        self.onRequest = onRequest
    }

    func queue(_ prompt: String, for sessionID: String) {
        Self.log.info("queue session=\(sessionID, privacy: .public)")
        deliveries.queue(prompt, for: sessionID, now: Date())
        if observer == nil {
            observer = runtime.$snapshot
                .receive(on: DispatchQueue.main)
                .sink { [weak self] _ in self?.evaluate(trigger: "snapshot") }
        }
        schedule(after: SideChat.readinessTimeout + 0.1, trigger: "timeout")
        evaluate(trigger: "queue")
        if !deliveries.pending.isEmpty, fastRefresh == nil {
            let timer = Timer(timeInterval: Self.pendingRefreshInterval, repeats: true) { [weak self] _ in
                Task { @MainActor in self?.refreshWhilePending() }
            }
            RunLoop.main.add(timer, forMode: .common)
            fastRefresh = timer
            runtime.requestImmediateRefresh()
        }
    }

    private func refreshWhilePending() {
        guard !deliveries.pending.isEmpty else {
            fastRefresh?.invalidate()
            fastRefresh = nil
            return
        }
        runtime.requestImmediateRefresh()
    }

    private func schedule(after delay: TimeInterval, trigger: String) {
        DispatchQueue.main.asyncAfter(deadline: .now() + delay) { [weak self] in
            self?.evaluate(trigger: trigger)
        }
    }

    func evaluate(trigger: String) {
        let sessions = runtime.snapshot?.sessions ?? []
        let rows = Dictionary(sessions.map { ($0.id, $0) }, uniquingKeysWith: { first, _ in first })
        for id in deliveries.pending.keys.sorted() + deliveries.sent.keys.sorted() {
            let row = rows[id]
            let line = row.map { "activity=\($0.activity.rawValue) source=\($0.activitySource ?? "nil") status=\($0.status.rawValue)" }
                ?? "row=missing (snapshot has \(sessions.count) rows)"
            if lastLogged[id] != line {
                lastLogged[id] = line
                Self.log.info("evaluate session=\(id, privacy: .public) trigger=\(trigger, privacy: .public) \(line, privacy: .public)")
            }
        }
        let requests = deliveries.evaluate(now: Date()) { id in
            rows[id].map {
                SideChatDeliveries.Row(
                    activity: $0.activity, source: $0.activitySource, exited: $0.status == .exited
                )
            }
        }
        for request in requests {
            switch request.kind {
            case .prompt:
                Self.log.info("request prompt session=\(request.sessionID, privacy: .public) trigger=\(trigger, privacy: .public)")
                schedule(after: SideChat.submitDelay + SideChat.submitConfirmDelay + 0.1, trigger: "submit-check")
            case .confirmSubmit:
                Self.log.info("request submit-check session=\(request.sessionID, privacy: .public)")
            }
            onRequest(request)
        }
        if deliveries.pending.isEmpty {
            fastRefresh?.invalidate()
            fastRefresh = nil
        }
        if deliveries.isEmpty {
            observer = nil
            lastLogged.removeAll()
        }
    }
}
