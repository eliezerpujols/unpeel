//
//  MascotController.swift
//  UnpeelNative
//
//  The floating mascot's state machine (MASCOT-1): it decides when the
//  mascot shows, what it looks like, where it sits, and when the hover card
//  opens. All screen work goes through `MascotPresenting`, so tests drive
//  the whole controller without ever putting a window on screen.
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
    func showCard(_ content: MascotCardContent, beside mascot: NSRect)
    func hideCard()
}

/// Callbacks from the panels back to the controller.
struct MascotPresenterEvents {
    var click: () -> Void = {}
    var dragBegan: () -> Void = {}
    var dragEnded: (NSRect) -> Void = { _ in }
    var mascotHover: (Bool) -> Void = { _ in }
    var cardHover: (Bool) -> Void = { _ in }
    var selectRow: (GlobalActivityMenuItem) -> Void = { _ in }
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

    static let hoverDelay: TimeInterval = 0.35
    static let unhoverDelay: TimeInterval = 0.3

    let preferences: MascotPreferences
    let lease: MascotLease
    let animator = MascotAnimator()
    private let presenter: MascotPresenting
    private let environment: Environment
    private let onOpen: () -> Void
    private let onSelect: (GlobalActivityMenuItem) -> Void

    private(set) var activity: GlobalActivityMenuSessions
    private(set) var isShowing = false
    private(set) var isCardShowing = false
    private(set) var look = MascotLook.resting
    private(set) var mascotFrame: NSRect = .zero
    private var isDragging = false
    private var hoveringMascot = false
    private var hoveringCard = false
    private var pendingCard: DispatchWorkItem?
    private var cancellables = Set<AnyCancellable>()
    private var observers: [(NotificationCenter, NSObjectProtocol)] = []

    init(
        activity: GlobalActivityMenuSessions,
        preferences: MascotPreferences,
        lease: MascotLease,
        environment: Environment,
        presenter: MascotPresenting,
        onOpen: @escaping () -> Void,
        onSelect: @escaping (GlobalActivityMenuItem) -> Void
    ) {
        self.activity = activity
        self.preferences = preferences
        self.lease = lease
        self.environment = environment
        self.presenter = presenter
        self.onOpen = onOpen
        self.onSelect = onSelect

        animator.onFrame = { [weak self] index in
            guard let self else { return }
            self.presenter.render(frameIndex: index, look: self.look)
        }
        presenter.events = MascotPresenterEvents(
            click: { [weak self] in self?.handleClick() },
            dragBegan: { [weak self] in self?.handleDragBegan() },
            dragEnded: { [weak self] frame in self?.handleDragEnded(frame) },
            mascotHover: { [weak self] hovering in self?.handleMascotHover(hovering) },
            cardHover: { [weak self] hovering in self?.handleCardHover(hovering) },
            selectRow: { [weak self] item in self?.handleSelect(item) }
        )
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
        pendingCard?.cancel()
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
        self.activity = activity
        updateLook()
        if isCardShowing {
            presenter.showCard(MascotCardContent(activity: activity), beside: mascotFrame)
        }
    }

    func updateLook() {
        let next = MascotLook.from(activity, reduceMotion: environment.reduceMotion())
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
        cancelPendingCard()
        hoveringMascot = false
        hoveringCard = false
        isDragging = false
        if isCardShowing {
            isCardShowing = false
            presenter.hideCard()
        }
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
        if isCardShowing {
            presenter.showCard(MascotCardContent(activity: activity), beside: mascotFrame)
        }
    }

    // MARK: Events

    func handleClick() {
        guard isShowing else { return }
        closeCard()
        onOpen()
    }

    func handleDragBegan() {
        isDragging = true
        closeCard()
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
        hoverChanged()
    }

    func handleCardHover(_ hovering: Bool) {
        hoveringCard = hovering
        hoverChanged()
    }

    func handleSelect(_ item: GlobalActivityMenuItem) {
        closeCard()
        onSelect(item)
    }

    private func hoverChanged() {
        cancelPendingCard()
        guard isShowing, !isDragging else { return }
        let wantsCard = hoveringMascot || hoveringCard
        guard wantsCard != isCardShowing else { return }
        let work = DispatchWorkItem { [weak self] in
            guard let self else { return }
            self.pendingCard = nil
            if wantsCard { self.openCard() } else { self.closeCard() }
        }
        pendingCard = work
        DispatchQueue.main.asyncAfter(
            deadline: .now() + (wantsCard ? Self.hoverDelay : Self.unhoverDelay),
            execute: work
        )
    }

    /// Open the card now (the hover delay has passed).
    func openCard() {
        guard isShowing, !isDragging else { return }
        isCardShowing = true
        presenter.showCard(MascotCardContent(activity: activity), beside: mascotFrame)
    }

    private func closeCard() {
        cancelPendingCard()
        // A panel ordered out sends no exit event.
        hoveringCard = false
        guard isCardShowing else { return }
        isCardShowing = false
        presenter.hideCard()
    }

    private func cancelPendingCard() {
        pendingCard?.cancel()
        pendingCard = nil
    }
}
