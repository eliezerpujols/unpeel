//
//  MascotController.swift
//  UnpeelNative
//
//  The floating mascot's state machine (MASCOT-1, MASCOT-2): it decides when
//  the mascot shows, what it looks like, where it sits, and when its popover
//  opens — as a hover peek, or sticky after a click — and drives the
//  popover's list and mini chat pages. All screen work goes through
//  `MascotPresenting`, so tests drive the whole controller without ever
//  putting a window on screen.
//

import AppKit
import Combine

/// What the controller asks of the screen. `MascotPanelPresenter` is the
/// AppKit implementation; tests use a recorder.
@MainActor
protocol MascotPresenting: AnyObject {
    var events: MascotPresenterEvents { get set }
    /// Panel size for a display's backing scale.
    func mascotSize(backingScale: CGFloat) -> NSSize
    func showMascot(at frame: NSRect)
    func hideMascot(animated: Bool)
    func moveMascot(to frame: NSRect)
    func render(frameIndex: Int, look: MascotLook)
    /// Show the popover beside the mascot, or lay it out again after its
    /// page changed.
    func showPopover(_ model: MascotPopoverModel, beside mascot: NSRect)
    func hidePopover()
    /// Make the popover key and put the cursor in the message field. The
    /// panel is non-activating: Unpeel stays in the background.
    func focusComposer()
    /// Give keyboard focus back to the app the user was in.
    func releaseFocus()
    /// Watch for a click anywhere outside the mascot and the popover.
    func setDismissMonitoring(_ enabled: Bool)
}

/// Callbacks from the panels back to the controller.
struct MascotPresenterEvents {
    /// A click on the mascot (never a drag), with its click count.
    var click: (Int) -> Void = { _ in }
    var dragBegan: () -> Void = {}
    var dragEnded: (NSRect) -> Void = { _ in }
    var mascotHover: (Bool) -> Void = { _ in }
    var popoverHover: (Bool) -> Void = { _ in }
    var clickOutside: () -> Void = {}
    var escape: () -> Void = {}
}

@MainActor
final class MascotController {
    /// Everything the controller reads from the running app.
    struct Environment {
        var isUnpeelActive: () -> Bool
        var isPinned: () -> Bool
        var windowState: () -> MascotWindowState
        var reduceMotion: () -> Bool
        var displays: () -> [MascotDisplay]
        var backingScale: () -> CGFloat = { NSScreen.main?.backingScaleFactor ?? 2 }
    }

    /// What the popover can do in the app.
    struct Actions {
        /// Expand: the window comes to the user's current Space and display.
        var expand: () -> Void = {}
        /// Expand on one Session (switching workspace when needed).
        var open: (GlobalActivityMenuItem) -> Void = { _ in }
        /// Type `text` and Return into the Session, through the app's own
        /// terminal input path.
        var send: (GlobalActivityMenuItem, String) -> Void = { _, _ in }
        /// The latest conversation for the chat page.
        var conversation: (GlobalActivityMenuItem) async -> MascotConversation = { _ in MascotConversation() }
        var canMarkAllRead: ([GlobalActivityMenuItem]) -> Bool = { _ in false }
        var markAllRead: ([GlobalActivityMenuItem]) -> Void = { _ in }
    }

    static let hoverDelay: TimeInterval = 0.35
    static let unhoverDelay: TimeInterval = 0.3
    /// How often an open chat re-reads a working Session's conversation.
    static let liveRefreshInterval: TimeInterval = 2

    let preferences: MascotPreferences
    let lease: MascotLease
    let animator = MascotAnimator()
    let popover = MascotPopoverModel()
    private let presenter: MascotPresenting
    private let environment: Environment
    private let actions: Actions

    private(set) var activity: GlobalActivityMenuSessions
    private(set) var isShowing = false
    private(set) var isPopoverShowing = false
    /// Opened by a click (or by using it): hover no longer closes it.
    private(set) var isSticky = false
    private(set) var look = MascotLook.resting
    private(set) var mascotFrame: NSRect = .zero
    private(set) var composerFocused = false
    private var isDragging = false
    private var hoveringMascot = false
    private var hoveringPopover = false
    /// After a close while the pointer is still on the mascot (second
    /// click, Esc), hover waits for the pointer to leave before peeking.
    private var peekSuppressed = false
    private var pendingPopover: DispatchWorkItem?
    private var liveRefresh: Timer?
    private var conversationLoad: Task<Void, Never>?
    private var conversationGeneration = 0
    private var cancellables = Set<AnyCancellable>()
    private var observers: [(NotificationCenter, NSObjectProtocol)] = []

    init(
        activity: GlobalActivityMenuSessions,
        preferences: MascotPreferences,
        lease: MascotLease,
        environment: Environment,
        presenter: MascotPresenting,
        actions: Actions
    ) {
        self.activity = activity
        self.preferences = preferences
        self.lease = lease
        self.environment = environment
        self.presenter = presenter
        self.actions = actions

        animator.onFrame = { [weak self] index in
            guard let self else { return }
            self.presenter.render(frameIndex: index, look: self.look)
        }
        presenter.events = MascotPresenterEvents(
            click: { [weak self] count in self?.handleClick(count: count) },
            dragBegan: { [weak self] in self?.handleDragBegan() },
            dragEnded: { [weak self] frame in self?.handleDragEnded(frame) },
            mascotHover: { [weak self] hovering in self?.handleMascotHover(hovering) },
            popoverHover: { [weak self] hovering in self?.handlePopoverHover(hovering) },
            clickOutside: { [weak self] in self?.handleClickOutside() },
            escape: { [weak self] in self?.handleEscape() }
        )
        popover.actions = MascotPopoverModel.Actions(
            select: { [weak self] item in self?.openChat(item) },
            back: { [weak self] in self?.backToList() },
            expand: { [weak self] in self?.expand() },
            send: { [weak self] in self?.sendDraft() },
            markAllRead: { [weak self] in self?.markAllRead() },
            escape: { [weak self] in self?.handleEscape() },
            composerFocus: { [weak self] focused in self?.handleComposerFocus(focused) }
        )
        popover.activity = activity
        popover.canMarkAllRead = actions.canMarkAllRead(activity.finished)
    }

    var conditions: MascotConditions {
        MascotConditions(
            enabled: preferences.isEnabled,
            unpeelActive: environment.isUnpeelActive(),
            pinned: environment.isPinned(),
            window: environment.windowState(),
            ownsMascot: lease.isHeld
        )
    }

    // MARK: Wiring

    /// Observe the app. Every input is an event; nothing polls.
    func start(
        activityPublisher: AnyPublisher<GlobalActivityMenuSessions, Never>,
        pinPublisher: AnyPublisher<Bool, Never>
    ) {
        activityPublisher
            .removeDuplicates()
            .sink { [weak self] in self?.update(activity: $0) }
            .store(in: &cancellables)
        pinPublisher
            .removeDuplicates()
            .dropFirst()
            .sink { [weak self] _ in self?.scheduleEvaluate() }
            .store(in: &cancellables)
        preferences.$isEnabled
            .removeDuplicates()
            .dropFirst()
            .sink { [weak self] _ in self?.scheduleEvaluate() }
            .store(in: &cancellables)

        let app = NotificationCenter.default
        for name in [
            NSApplication.didBecomeActiveNotification,
            NSApplication.didResignActiveNotification,
            NSApplication.didHideNotification,
            NSApplication.didUnhideNotification,
            NSWindow.didMiniaturizeNotification,
            NSWindow.didDeminiaturizeNotification,
            NSWindow.willCloseNotification,
            NSWindow.didBecomeMainNotification,
        ] {
            observe(app, name) { [weak self] in self?.scheduleEvaluate() }
        }
        observe(app, NSApplication.didChangeScreenParametersNotification) { [weak self] in
            self?.displaysChanged()
        }

        // Another app (or another Unpeel instance) came forward or quit.
        let workspace = NSWorkspace.shared.notificationCenter
        observe(workspace, NSWorkspace.didActivateApplicationNotification) { [weak self] in
            self?.scheduleEvaluate(reloadPreferences: true)
        }
        observe(workspace, NSWorkspace.didTerminateApplicationNotification) { [weak self] in
            self?.scheduleEvaluate()
        }
        observe(workspace, NSWorkspace.accessibilityDisplayOptionsDidChangeNotification) { [weak self] in
            self?.updateLook()
        }
        evaluate()
    }

    func stop() {
        cancellables.removeAll()
        for (center, token) in observers { center.removeObserver(token) }
        observers.removeAll()
        pendingPopover?.cancel()
        hide(animated: false)
        lease.release()
    }

    private func observe(
        _ center: NotificationCenter,
        _ name: Notification.Name,
        _ block: @escaping @MainActor () -> Void
    ) {
        let token = center.addObserver(forName: name, object: nil, queue: .main) { _ in
            MainActor.assumeIsolated { block() }
        }
        observers.append((center, token))
    }

    /// AppKit posts several of these together (resign + activate, close +
    /// key change); one evaluation on the next turn sees the settled state.
    private var evaluateScheduled = false
    private func scheduleEvaluate(reloadPreferences: Bool = false) {
        if reloadPreferences { preferences.reload() }
        guard !evaluateScheduled else { return }
        evaluateScheduled = true
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            self.evaluateScheduled = false
            self.evaluate()
        }
    }

    // MARK: State

    func evaluate() {
        var current = conditions
        // A closed window gives the lease up, so another instance with a
        // window can take over; anyone who wants the mascot asks for it.
        if current.window == .none, lease.isHeld {
            lease.release()
        } else if current.wantsMascot, !lease.isHeld {
            lease.tryAcquire()
        }
        current.ownsMascot = lease.isHeld

        if current.shouldShow {
            show()
        } else {
            // The setting turned off: gone at once. Otherwise a short fade.
            hide(animated: current.enabled)
        }
        updateLook()
    }

    func update(activity: GlobalActivityMenuSessions) {
        guard activity != self.activity else { return }
        let previousChat = popover.chatItem
        self.activity = activity
        popover.activity = activity
        popover.canMarkAllRead = actions.canMarkAllRead(activity.finished)
        updateLook()
        if let previousChat, let fresh = activity.item(id: previousChat.id) {
            popover.page = .chat(fresh)
            // A new status or newer activity: re-read the conversation.
            if fresh != previousChat { loadConversation() }
        }
        updateLiveRefresh()
    }

    func updateLook() {
        let reduceMotion = environment.reduceMotion()
        popover.reduceMotion = reduceMotion
        let next = MascotLook.from(activity, reduceMotion: reduceMotion)
        let changed = next != look
        look = next
        animator.setRunning(isShowing && look.animates)
        if changed || !isShowing {
            presenter.render(frameIndex: animator.frameIndex, look: look)
        }
    }

    private func show() {
        guard !isShowing else { return }
        let scale = environment.backingScale()
        let size = presenter.mascotSize(backingScale: scale)
        mascotFrame = MascotPlacement.restore(
            preferences.savedPosition, size: size, displays: environment.displays()
        )
        isShowing = true
        presenter.render(frameIndex: animator.frameIndex, look: look)
        presenter.showMascot(at: mascotFrame)
    }

    private func hide(animated: Bool) {
        cancelPendingPopover()
        hoveringMascot = false
        hoveringPopover = false
        peekSuppressed = false
        isDragging = false
        closePopover()
        guard isShowing else { return }
        isShowing = false
        presenter.hideMascot(animated: animated)
    }

    func displaysChanged() {
        guard isShowing else { return }
        let displays = environment.displays()
        let clamped = MascotPlacement.clamp(mascotFrame, to: displays)
        guard clamped != mascotFrame else { return }
        mascotFrame = clamped
        presenter.moveMascot(to: clamped)
        if isPopoverShowing { presenter.showPopover(popover, beside: mascotFrame) }
    }

    // MARK: Mascot events

    /// One click toggles the sticky popover; a double click expands.
    func handleClick(count: Int = 1) {
        guard isShowing else { return }
        if count >= 2 {
            expand()
            return
        }
        if isPopoverShowing, isSticky {
            closePopover()
            peekSuppressed = hoveringMascot
        } else {
            openPopover(sticky: true)
        }
    }

    func handleDragBegan() {
        isDragging = true
        cancelPendingPopover()
        // The popover belongs beside the mascot; it reopens on the next
        // hover or click.
        closePopover()
    }

    func handleDragEnded(_ frame: NSRect) {
        isDragging = false
        let displays = environment.displays()
        let clamped = MascotPlacement.clamp(frame, to: displays)
        mascotFrame = clamped
        if clamped != frame { presenter.moveMascot(to: clamped) }
        preferences.savedPosition = MascotPlacement.position(of: clamped, displays: displays)
    }

    func handleMascotHover(_ hovering: Bool) {
        hoveringMascot = hovering
        if !hovering { peekSuppressed = false }
        hoverChanged()
    }

    func handlePopoverHover(_ hovering: Bool) {
        hoveringPopover = hovering
        hoverChanged()
    }

    func handleClickOutside() {
        guard isPopoverShowing else { return }
        closePopover()
    }

    /// Esc: from a chat, back to the list; from the list, close.
    func handleEscape() {
        guard isPopoverShowing else { return }
        if popover.chatItem != nil {
            backToList()
        } else {
            closePopover()
            peekSuppressed = hoveringMascot
        }
    }

    func handleComposerFocus(_ focused: Bool) {
        composerFocused = focused
        // Typing is using it: keep it open like a click would.
        if focused, isPopoverShowing { makeSticky() }
    }

    // MARK: Popover

    /// Hover peeks (after a short delay) and lets go when the pointer
    /// leaves both the mascot and the popover; a sticky or focused popover
    /// ignores hover.
    private func hoverChanged() {
        cancelPendingPopover()
        guard isShowing, !isDragging, !isSticky, !composerFocused else { return }
        let wantsPopover = (hoveringMascot && !peekSuppressed) || (hoveringPopover && isPopoverShowing)
        guard wantsPopover != isPopoverShowing else { return }
        let work = DispatchWorkItem { [weak self] in
            guard let self else { return }
            self.pendingPopover = nil
            if wantsPopover { self.openPopover(sticky: false) } else { self.closePopover() }
        }
        pendingPopover = work
        DispatchQueue.main.asyncAfter(
            deadline: .now() + (wantsPopover ? Self.hoverDelay : Self.unhoverDelay),
            execute: work
        )
    }

    /// Open now (the hover delay has passed, or a click).
    func openPopover(sticky: Bool) {
        guard isShowing, !isDragging else { return }
        cancelPendingPopover()
        if sticky { makeSticky() }
        guard !isPopoverShowing else { return }
        isPopoverShowing = true
        popover.page = .list
        presenter.showPopover(popover, beside: mascotFrame)
    }

    private func makeSticky() {
        guard !isSticky else { return }
        isSticky = true
        presenter.setDismissMonitoring(true)
    }

    func closePopover() {
        cancelPendingPopover()
        // A panel ordered out sends no exit event.
        hoveringPopover = false
        let wasSticky = isSticky
        isSticky = false
        if wasSticky { presenter.setDismissMonitoring(false) }
        stopConversation()
        popover.page = .list
        if isPopoverShowing {
            isPopoverShowing = false
            // Ordering out resigns key; the user's app gets the keyboard.
            presenter.hidePopover()
        }
        if composerFocused {
            composerFocused = false
            presenter.releaseFocus()
        }
    }

    private func cancelPendingPopover() {
        pendingPopover?.cancel()
        pendingPopover = nil
    }

    // MARK: List and chat

    /// A row: the popover becomes that Session's chat, ready to type.
    func openChat(_ item: GlobalActivityMenuItem) {
        guard isPopoverShowing else { return }
        makeSticky()
        popover.page = .chat(item)
        popover.conversation = MascotConversation()
        popover.isLoadingConversation = true
        presenter.showPopover(popover, beside: mascotFrame)
        if item.session.isLive { presenter.focusComposer() }
        loadConversation()
        updateLiveRefresh()
    }

    func backToList() {
        guard popover.chatItem != nil else { return }
        stopConversation()
        popover.page = .list
        if composerFocused {
            composerFocused = false
            presenter.releaseFocus()
        }
        presenter.showPopover(popover, beside: mascotFrame)
    }

    /// Expand: the list's button brings the window back as it was; the
    /// chat's opens it on that Session. Both come to the user's Space.
    func expand() {
        let item = popover.chatItem
        closePopover()
        if let item {
            actions.open(item)
        } else {
            actions.expand()
        }
    }

    /// ⏎ in the message field.
    func sendDraft() {
        guard let item = popover.chatItem, item.session.isLive else { return }
        let text = popover.draft(for: item).trimmingCharacters(in: .whitespacesAndNewlines)
        guard !text.isEmpty else { return }
        actions.send(item, text)
        popover.setDraft("", for: item)
        // Show the prompt at once; the transcript catches up shortly.
        popover.conversation.messages.append(
            MascotConversation.Message(id: popover.conversation.messages.count, role: .user, text: text)
        )
        popover.conversation.terminalText = nil
        DispatchQueue.main.asyncAfter(deadline: .now() + 1) { [weak self] in
            guard self?.popover.chatItem?.id == item.id else { return }
            self?.loadConversation()
        }
    }

    func markAllRead() {
        actions.markAllRead(activity.finished)
    }

    private func loadConversation() {
        guard let item = popover.chatItem else { return }
        conversationGeneration += 1
        let generation = conversationGeneration
        conversationLoad?.cancel()
        conversationLoad = Task { [weak self, actions] in
            let conversation = await actions.conversation(item)
            guard let self, !Task.isCancelled,
                  self.conversationGeneration == generation,
                  self.popover.chatItem?.id == item.id
            else { return }
            self.popover.conversation = conversation
            self.popover.isLoadingConversation = false
        }
    }

    private func stopConversation() {
        conversationGeneration += 1
        conversationLoad?.cancel()
        conversationLoad = nil
        liveRefresh?.invalidate()
        liveRefresh = nil
        popover.isLoadingConversation = false
    }

    /// While a chat shows a Session that is working, re-read it every
    /// couple of seconds; no timer otherwise.
    private func updateLiveRefresh() {
        let wantsRefresh: Bool
        if let item = popover.chatItem, isPopoverShowing {
            wantsRefresh = activity.group(of: item.id) == .working
        } else {
            wantsRefresh = false
        }
        if wantsRefresh, liveRefresh == nil {
            let timer = Timer(timeInterval: Self.liveRefreshInterval, repeats: true) { [weak self] _ in
                MainActor.assumeIsolated { self?.loadConversation() }
            }
            timer.tolerance = 0.5
            RunLoop.main.add(timer, forMode: .common)
            liveRefresh = timer
        } else if !wantsRefresh {
            liveRefresh?.invalidate()
            liveRefresh = nil
        }
    }

    var isLiveRefreshing: Bool { liveRefresh != nil }
}

/// What the popover's SwiftUI view shows and calls back into.
@MainActor
final class MascotPopoverModel: ObservableObject {
    enum Page: Equatable {
        case list
        case chat(GlobalActivityMenuItem)
    }

    struct Actions {
        var select: (GlobalActivityMenuItem) -> Void = { _ in }
        var back: () -> Void = {}
        var expand: () -> Void = {}
        var send: () -> Void = {}
        var markAllRead: () -> Void = {}
        var escape: () -> Void = {}
        /// The message field gained or lost keyboard focus.
        var composerFocus: (Bool) -> Void = { _ in }
    }

    @Published var page: Page = .list
    @Published var activity = GlobalActivityMenuSessions.empty
    @Published var conversation = MascotConversation()
    @Published var isLoadingConversation = false
    @Published var canMarkAllRead = false
    @Published var reduceMotion = false
    @Published var placement = MascotPopoverPlacement(frame: .zero, arrowEdge: .trailing, arrowY: 40)
    /// Unsent text per Session, kept when the popover closes.
    @Published private(set) var drafts: [String: String] = [:]

    var actions = Actions()
    /// The mounted message field, for `MascotPresenting.focusComposer`.
    weak var composerTextView: NSTextView?

    var chatItem: GlobalActivityMenuItem? {
        if case let .chat(item) = page { return item }
        return nil
    }

    func composerFocusChanged(_ focused: Bool) { actions.composerFocus(focused) }

    func draft(for item: GlobalActivityMenuItem) -> String { drafts[item.id] ?? "" }

    func setDraft(_ text: String, for item: GlobalActivityMenuItem) {
        if text.isEmpty {
            drafts.removeValue(forKey: item.id)
        } else {
            drafts[item.id] = text
        }
    }
}
