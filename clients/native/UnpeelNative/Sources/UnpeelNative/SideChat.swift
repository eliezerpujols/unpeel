//
//  SideChat.swift
//  UnpeelNative
//
//  The New tab picker's "Side chat": an agent in a new side-panel tab,
//  started with one prompt that names the main Session so the agent can
//  read it through Unpeel's sessions tools. The launch is the ordinary
//  preset launch (command untouched — "Launches are plain"); the prompt is
//  pasted as input once the Host reports the agent ready. Pure rules live
//  here so they are testable; UnpeelStore drives the delivery.
//

import Foundation
import UnpeelShared

enum SideChat {
    /// How long to wait for the Host's ready report before pasting the
    /// prompt without submitting it.
    static let readinessTimeout: TimeInterval = 30
    /// Gap between the paste and Return, so a TUI sees the end of the
    /// bracketed paste before the submit key.
    static let submitDelay: TimeInterval = 0.2

    static let tileHelp = "Ask questions or make follow-up requests about this session in a new tab"
    static let noAgentHelp = "Add an agent in Settings ▸ Agents"
    static let pasteOnlyNote = "Side chat prompt is ready — press Return to send"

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

    enum Step: Equatable {
        case wait
        case pasteAndSubmit
        case pasteOnly
    }

    /// Ready means the Host has heard from the agent itself (its program
    /// report, a hook, or the screen tier for a recognized agent) and it is
    /// idle. Before that the agent may still be drawing its first prompt,
    /// so nothing is sent. Past the timeout the prompt is pasted without
    /// Return, except into a blocked agent (a trust or select menu), where
    /// typed text could pick an option.
    static func step(
        activity: RemoteActivityState?,
        source: String?,
        elapsed: TimeInterval,
        timeout: TimeInterval = readinessTimeout
    ) -> Step {
        let heard = ["program", "hooks", "screen"].contains(source ?? "")
        if heard, activity == .idle || activity == .done {
            return .pasteAndSubmit
        }
        if elapsed >= timeout, activity != .blocked {
            return .pasteOnly
        }
        return .wait
    }
}

/// One-shot request for the pane that shows `sessionID` to paste `text`
/// into its terminal (and press Return when `submit`). Fresh nonce per
/// request, like the pane focus request.
struct SideChatPasteRequest: Equatable {
    let sessionID: String
    let text: String
    let submit: Bool
    var nonce = UUID()
}

/// Prompts waiting for their side chat to become ready, and the side chats
/// whose prompt was pasted without Return. Pure: the store feeds it Host
/// activity and performs the paste requests it returns.
struct SideChatDeliveries: Equatable {
    struct Pending: Equatable {
        let prompt: String
        let queuedAt: Date
    }

    struct Row {
        var activity: RemoteActivityState?
        var source: String?
        var exited = false
    }

    private(set) var pending: [String: Pending] = [:]
    /// Side chats showing "press Return to send".
    private(set) var notes: Set<String> = []

    var isEmpty: Bool { pending.isEmpty }

    mutating func queue(_ prompt: String, for sessionID: String, now: Date) {
        pending[sessionID] = Pending(prompt: prompt, queuedAt: now)
    }

    /// Each prompt is removed the moment its paste is decided, so it is
    /// delivered exactly once.
    mutating func evaluate(now: Date, row: (String) -> Row?) -> [SideChatPasteRequest] {
        var requests: [SideChatPasteRequest] = []
        for sessionID in pending.keys.sorted() {
            guard let item = pending[sessionID] else { continue }
            let current = row(sessionID)
            if current?.exited == true {
                pending.removeValue(forKey: sessionID)
                continue
            }
            let step = SideChat.step(
                activity: current?.activity,
                source: current?.source,
                elapsed: now.timeIntervalSince(item.queuedAt)
            )
            guard step != .wait else { continue }
            pending.removeValue(forKey: sessionID)
            let submit = step == .pasteAndSubmit
            if !submit { notes.insert(sessionID) }
            requests.append(SideChatPasteRequest(sessionID: sessionID, text: item.prompt, submit: submit))
        }
        // The note goes once the agent is working on the prompt.
        for sessionID in notes where row(sessionID)?.activity == .working {
            notes.remove(sessionID)
        }
        return requests
    }

    mutating func dismissNote(_ sessionID: String) {
        notes.remove(sessionID)
    }
}

/// Where a side chat prompt is written: a terminal surface's session input.
@MainActor
protocol SideChatInputTarget: AnyObject {
    /// Text into the session input, bracketed only if the program enabled
    /// bracketed paste. False when the surface is not ready.
    func writeSideChatText(_ text: String) -> Bool
    func writeSideChatReturn()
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
}
