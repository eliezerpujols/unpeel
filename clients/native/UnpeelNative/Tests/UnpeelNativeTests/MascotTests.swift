import AppKit
import XCTest
@testable import UnpeelNative

/// MASCOT-1: the floating mascot's rules, driven through a recording
/// presenter. Nothing here creates or orders a panel.
@MainActor
final class MascotTests: XCTestCase {
    private var suiteName = ""
    private var defaults: UserDefaults!
    private var lockDir: URL!

    override func setUp() async throws {
        suiteName = "mascot-tests-\(UUID().uuidString)"
        defaults = UserDefaults(suiteName: suiteName)
        lockDir = FileManager.default.temporaryDirectory
            .appendingPathComponent("mascot-\(UUID().uuidString)")
    }

    override func tearDown() async throws {
        defaults.removePersistentDomain(forName: suiteName)
        try? FileManager.default.removeItem(at: lockDir)
    }

    // MARK: Show / hide

    /// A mascot click centers the window on the display under the pointer,
    /// keeping its size and shrinking it only to fit.
    func testWindowCentersOnTheMascotDisplay() {
        let area = NSRect(x: 1512, y: 0, width: 1920, height: 1050)
        XCTAssertEqual(
            AppDelegate.frame(NSRect(x: 10, y: 20, width: 1200, height: 800), centeredIn: area),
            NSRect(x: 1512 + 360, y: 125, width: 1200, height: 800)
        )
        XCTAssertEqual(
            AppDelegate.frame(NSRect(x: 0, y: 0, width: 2400, height: 1400), centeredIn: area),
            area
        )
    }

    func testShowsOnlyWhenEnabledInBackgroundUnpinnedWithAVisibleWindow() {
        let shown = MascotConditions(
            enabled: true, unpeelActive: false, pinned: false, window: .visible, ownsMascot: true
        )
        XCTAssertTrue(shown.shouldShow)

        var conditions = shown
        conditions.enabled = false
        XCTAssertFalse(conditions.shouldShow, "setting off")
        conditions = shown
        conditions.unpeelActive = true
        XCTAssertFalse(conditions.shouldShow, "Unpeel in front")
        conditions = shown
        conditions.pinned = true
        XCTAssertFalse(conditions.shouldShow, "Keep on Top")
        for window in [MascotWindowState.none, .minimized, .hidden] {
            conditions = shown
            conditions.window = window
            XCTAssertFalse(conditions.shouldShow, "window \(window)")
        }
        conditions = shown
        conditions.ownsMascot = false
        XCTAssertFalse(conditions.shouldShow, "another instance owns the mascot")
        XCTAssertTrue(conditions.wantsMascot)
    }

    func testControllerFollowsActivationPinSettingAndWindow() {
        let harness = makeController()
        let (controller, presenter) = (harness.controller, harness.presenter)

        harness.env.active = true
        controller.evaluate()
        XCTAssertFalse(controller.isShowing)
        XCTAssertEqual(presenter.shows, 0)

        harness.env.active = false
        controller.evaluate()
        XCTAssertTrue(controller.isShowing)
        XCTAssertEqual(presenter.shows, 1)
        XCTAssertTrue(controller.lease.isHeld)

        // Unpeel comes back: a fade, not a jump.
        harness.env.active = true
        controller.evaluate()
        XCTAssertFalse(controller.isShowing)
        XCTAssertEqual(presenter.hides, [true])

        harness.env.active = false
        controller.evaluate()
        harness.env.pinned = true
        controller.evaluate()
        XCTAssertFalse(controller.isShowing, "pinning hides it")
        harness.env.pinned = false
        controller.evaluate()
        XCTAssertTrue(controller.isShowing)

        // Turning the setting off hides it at once.
        controller.preferences.setEnabled(false)
        controller.evaluate()
        XCTAssertFalse(controller.isShowing)
        XCTAssertEqual(presenter.hides.last, false)
        controller.preferences.setEnabled(true)
        controller.evaluate()
        XCTAssertTrue(controller.isShowing)

        harness.env.window = .minimized
        controller.evaluate()
        XCTAssertFalse(controller.isShowing, "all minimized")
        XCTAssertTrue(controller.lease.isHeld)

        // A closed window gives the lease up for another instance.
        harness.env.window = .none
        controller.evaluate()
        XCTAssertFalse(controller.isShowing)
        XCTAssertFalse(controller.lease.isHeld)
    }

    func testOneMascotPerMac() {
        let first = makeController()
        let second = makeController()
        first.env.active = false
        second.env.active = false

        first.controller.evaluate()
        second.controller.evaluate()
        XCTAssertTrue(first.controller.isShowing)
        XCTAssertFalse(second.controller.isShowing, "the lease is taken")
        XCTAssertEqual(second.presenter.shows, 0)

        // The first instance's window closes: the next evaluation of the
        // second takes over.
        first.env.window = .none
        first.controller.evaluate()
        second.controller.evaluate()
        XCTAssertTrue(second.controller.isShowing)
        first.env.window = .visible
        first.controller.evaluate()
        XCTAssertFalse(first.controller.isShowing)
    }

    func testLeaseIsExclusiveAndReleasable() {
        let url = lockDir.appendingPathComponent("mascot.lock")
        let a = MascotLease(url: url)
        let b = MascotLease(url: url)
        XCTAssertTrue(a.tryAcquire())
        XCTAssertFalse(b.tryAcquire())
        a.release()
        XCTAssertTrue(b.tryAcquire())
        b.release()
    }

    // MARK: Animation

    func testWorkingAnimatesIdleStaysStillAndHiddenRunsNoTimer() {
        let harness = makeController()
        let controller = harness.controller

        controller.update(activity: activity(jobs: 1))
        XCTAssertTrue(controller.look.animates)
        XCTAssertFalse(controller.animator.isRunning, "hidden: no timer")

        harness.env.active = false
        controller.evaluate()
        XCTAssertTrue(controller.animator.isRunning, "working: the loop runs")

        controller.update(activity: activity())
        XCTAssertFalse(controller.animator.isRunning, "idle: still")
        XCTAssertEqual(controller.animator.frameIndex, MascotArt.restingFrame)
        XCTAssertEqual(harness.presenter.lastFrame, MascotArt.restingFrame)

        controller.update(activity: activity(jobs: 2))
        XCTAssertTrue(controller.animator.isRunning)
        harness.env.active = true
        controller.evaluate()
        XCTAssertFalse(controller.animator.isRunning, "hidden again: the timer stops")
    }

    func testFramesStepAtTheWebpCadence() {
        let animator = MascotAnimator()
        var seen: [Int] = []
        animator.onFrame = { seen.append($0) }
        for _ in 0..<5 { animator.step() }
        XCTAssertEqual(seen, [1, 2, 3, 0, 1])
        animator.setRunning(false)
        XCTAssertEqual(animator.frameIndex, MascotArt.restingFrame)
        XCTAssertEqual(MascotArt.frameDuration, 0.2)
    }

    func testReduceMotionAndAttention() {
        XCTAssertEqual(
            MascotLook.from(activity(jobs: 1), reduceMotion: true),
            MascotLook(animates: false, needsAttention: false)
        )
        XCTAssertEqual(
            MascotLook.from(activity(blockers: 1), reduceMotion: false),
            MascotLook(animates: false, needsAttention: true)
        )
        XCTAssertEqual(
            MascotLook.from(activity(jobs: 1, blockers: 1), reduceMotion: true),
            MascotLook(animates: false, needsAttention: true),
            "the attention dot is static, so Reduce Motion keeps it"
        )

        let harness = makeController()
        harness.env.reduceMotion = true
        harness.env.active = false
        harness.controller.update(activity: activity(jobs: 3))
        harness.controller.evaluate()
        XCTAssertFalse(harness.controller.animator.isRunning)
    }

    func testArtSnapsToWholeDevicePixels() {
        for scale in [1.0, 2.0, 3.0] as [CGFloat] {
            let points = MascotArt.artPoints(backingScale: scale)
            let devicePixelsPerArtPixel = points * scale / MascotArt.pixels
            XCTAssertEqual(devicePixelsPerArtPixel, devicePixelsPerArtPixel.rounded(), "\(scale)x")
            XCTAssertTrue((38...48).contains(points), "\(points) pt at \(scale)x")
        }
    }

    // MARK: Hover card

    func testCardOrdersNeedsYouThenWorkingThenDoneAndCapsAtFive() {
        let content = MascotCardContent(activity: activity(jobs: 3, blockers: 2, finished: 4))
        XCTAssertEqual(content.rows.count, 5)
        XCTAssertEqual(content.overflow, 4)
        XCTAssertEqual(content.rows.map(\.state), [.needsYou, .needsYou, .working, .working, .working])
        XCTAssertEqual(content.needsYouCount, 2)
        XCTAssertEqual(content.workingCount, 3)

        let small = MascotCardContent(activity: activity(jobs: 1, blockers: 1, finished: 1))
        XCTAssertEqual(small.rows.map(\.state), [.needsYou, .working, .done])
        XCTAssertEqual(small.overflow, 0)
        XCTAssertFalse(small.showsWorkspace)

        let quiet = MascotCardContent(activity: activity())
        XCTAssertTrue(quiet.isQuiet)
        XCTAssertEqual(quiet.overflow, 0)
    }

    func testCardNamesWorkspacesOnlyWhenRowsSpanSeveral() {
        var sessions = activity(jobs: 1)
        sessions.blockers = [item("b", workspace: "other")]
        XCTAssertTrue(MascotCardContent(activity: sessions).showsWorkspace)
    }

    func testCardOpensAfterHoverAndRowsReachTheirSession() {
        let harness = makeController()
        harness.env.active = false
        harness.controller.update(activity: activity(jobs: 1))
        harness.controller.evaluate()

        harness.presenter.events.mascotHover(true)
        XCTAssertFalse(harness.controller.isCardShowing, "a short hover delay first")
        let opened = expectation(description: "card")
        DispatchQueue.main.asyncAfter(deadline: .now() + MascotController.hoverDelay + 0.1) {
            opened.fulfill()
        }
        wait(for: [opened], timeout: 2)
        XCTAssertTrue(harness.controller.isCardShowing)
        XCTAssertEqual(harness.presenter.cards.last?.rows.count, 1)

        // Live updates while the card is open.
        harness.controller.update(activity: activity(jobs: 2))
        XCTAssertEqual(harness.presenter.cards.last?.rows.count, 2)

        let row = harness.presenter.cards.last!.rows[0].item
        harness.presenter.events.selectRow(row)
        XCTAssertEqual(harness.selected, [row.id])
        XCTAssertFalse(harness.controller.isCardShowing)

        // A drag closes the card and never counts as a click.
        harness.controller.openCard()
        harness.presenter.events.dragBegan()
        XCTAssertFalse(harness.controller.isCardShowing)
        harness.presenter.events.dragEnded(NSRect(x: 5000, y: 5000, width: 60, height: 60))
        XCTAssertEqual(harness.opened, 0)
        harness.presenter.events.click()
        XCTAssertEqual(harness.opened, 1)
    }

    func testDragThreshold() {
        XCTAssertFalse(MascotView.isDrag(dx: 1, dy: 2))
        XCTAssertTrue(MascotView.isDrag(dx: 3, dy: 0))
        XCTAssertTrue(MascotView.isDrag(dx: -2.5, dy: 2.5))
    }

    // MARK: Placement

    private let main = MascotDisplay(id: "main", visibleFrame: NSRect(x: 0, y: 80, width: 1512, height: 870))
    private let side = MascotDisplay(id: "side", visibleFrame: NSRect(x: 1512, y: 0, width: 2560, height: 1415))

    func testDefaultIsBottomRightOfTheMainDisplayAboveTheDock() {
        let frame = MascotPlacement.defaultFrame(size: NSSize(width: 60, height: 60), displays: [main, side])
        XCTAssertEqual(frame, NSRect(x: 1512 - 20 - 60, y: 80 + 20, width: 60, height: 60))
        XCTAssertEqual(MascotPlacement.restore(nil, size: frame.size, displays: [main, side]), frame)
    }

    func testPositionIsRememberedPerDisplay() {
        let size = NSSize(width: 60, height: 60)
        let onSide = NSRect(x: 3000, y: 700, width: 60, height: 60)
        let saved = try! XCTUnwrap(MascotPlacement.position(of: onSide, displays: [main, side]))
        XCTAssertEqual(saved.display, "side")
        XCTAssertEqual(MascotPlacement.restore(saved, size: size, displays: [side, main]), onSide)
    }

    func testClampsBackOnScreenAfterADisplayChange() {
        let size = NSSize(width: 60, height: 60)
        // Left far out on the side display, which is then unplugged: the
        // same offset lands on the main display, clamped fully inside it.
        let saved = MascotSavedPosition(display: "side", dx: 2400, dy: 1300)
        let restored = MascotPlacement.restore(saved, size: size, displays: [main])
        XCTAssertTrue(main.visibleFrame.contains(restored), "\(restored)")
        XCTAssertEqual(restored.maxX, main.visibleFrame.maxX)
        XCTAssertEqual(restored.maxY, main.visibleFrame.maxY)

        // A resolution drop on the same display.
        let shrunk = MascotDisplay(id: "side", visibleFrame: NSRect(x: 1512, y: 0, width: 1280, height: 720))
        let clamped = MascotPlacement.restore(saved, size: size, displays: [main, shrunk])
        XCTAssertTrue(shrunk.visibleFrame.contains(clamped), "\(clamped)")

        // Dragged half off the edge between displays: onto the one it
        // overlaps most; dragged into nowhere: the nearest one.
        let straddling = NSRect(x: 1500, y: 300, width: 60, height: 60)
        XCTAssertEqual(MascotPlacement.clamp(straddling, to: [main, side]).minX, 1512)
        let nowhere = NSRect(x: -900, y: 4000, width: 60, height: 60)
        XCTAssertTrue(main.visibleFrame.contains(MascotPlacement.clamp(nowhere, to: [main, side])))
    }

    func testControllerReclampsWhenDisplaysChangeAndSavesDrags() {
        let harness = makeController()
        harness.env.displays = [main, side]
        harness.env.active = false
        harness.controller.evaluate()
        harness.presenter.events.dragEnded(NSRect(x: 3500, y: 1200, width: 61, height: 61))
        XCTAssertEqual(harness.controller.preferences.savedPosition?.display, "side")

        harness.env.displays = [main]
        harness.controller.displaysChanged()
        XCTAssertTrue(main.visibleFrame.contains(harness.controller.mascotFrame))
        XCTAssertEqual(harness.presenter.moves.last, harness.controller.mascotFrame)
    }

    func testCardSitsBesideTheMascotAndFlipsAtEdges() {
        let area = main.visibleFrame
        let size = NSSize(width: 340, height: 200)
        let rightCorner = NSRect(x: area.maxX - 80, y: area.minY + 20, width: 60, height: 60)
        let card = MascotPlacement.cardFrame(size: size, mascot: rightCorner, area: area)
        XCTAssertEqual(card.maxX, rightCorner.minX - MascotPlacement.cardGap, "left of a right-side mascot")
        XCTAssertEqual(card.minY, rightCorner.minY)

        let leftEdge = NSRect(x: area.minX + 10, y: area.maxY - 70, width: 60, height: 60)
        let flipped = MascotPlacement.cardFrame(size: size, mascot: leftEdge, area: area)
        XCTAssertEqual(flipped.minX, leftEdge.maxX + MascotPlacement.cardGap, "right of a left-side mascot")
        XCTAssertTrue(area.contains(flipped), "kept on screen near the top: \(flipped)")
    }

    // MARK: Setting

    func testSettingDefaultsOnAndRoundTrips() {
        let preferences = MascotPreferences(defaults: defaults)
        XCTAssertTrue(preferences.isEnabled)
        XCTAssertNil(defaults.object(forKey: MascotPreferences.enabledKey))
        preferences.setEnabled(false)
        XCTAssertFalse(MascotPreferences(defaults: defaults).isEnabled)
        preferences.setEnabled(true)
        XCTAssertTrue(MascotPreferences(defaults: defaults).isEnabled)

        let position = MascotSavedPosition(display: "abc", dx: 12, dy: 34)
        preferences.savedPosition = position
        XCTAssertEqual(MascotPreferences(defaults: defaults).savedPosition, position)

        // Another instance changes it: picked up on reload.
        defaults.set(false, forKey: MascotPreferences.enabledKey)
        preferences.reload()
        XCTAssertFalse(preferences.isEnabled)
    }

    // MARK: Helpers

    private final class Env {
        var active = true
        var pinned = false
        var window = MascotWindowState.visible
        var reduceMotion = false
        var displays = [MascotDisplay(id: "main", visibleFrame: NSRect(x: 0, y: 0, width: 1440, height: 900))]
    }

    private struct Harness {
        let controller: MascotController
        let presenter: RecordingPresenter
        let env: Env
        let box: Box

        var opened: Int { box.opened }
        var selected: [String] { box.selected }
    }

    private final class Box {
        var opened = 0
        var selected: [String] = []
    }

    private func makeController() -> Harness {
        let env = Env()
        let presenter = RecordingPresenter()
        let box = Box()
        let controller = MascotController(
            activity: .empty,
            preferences: MascotPreferences(defaults: defaults),
            lease: MascotLease(url: lockDir.appendingPathComponent("mascot.lock")),
            environment: MascotController.Environment(
                isUnpeelActive: { env.active },
                isPinned: { env.pinned },
                windowState: { env.window },
                reduceMotion: { env.reduceMotion },
                displays: { env.displays },
                backingScale: { 2 }
            ),
            presenter: presenter,
            onOpen: { box.opened += 1 },
            onSelect: { box.selected.append($0.id) }
        )
        addTeardownBlock { @MainActor in controller.stop() }
        return Harness(controller: controller, presenter: presenter, env: env, box: box)
    }

    private func item(_ id: String, workspace: String = "local") -> GlobalActivityMenuItem {
        GlobalActivityMenuItem(
            workspaceKey: workspace,
            workspaceName: workspace.capitalized,
            workspaceTint: .none,
            session: WorkspaceActivityMenuSession(
                sessionID: id, title: "Session \(id)", command: "claude",
                projectPath: "website", status: "Working", alertBody: nil
            )
        )
    }

    private func activity(jobs: Int = 0, blockers: Int = 0, finished: Int = 0) -> GlobalActivityMenuSessions {
        var sessions = GlobalActivityMenuSessions()
        sessions.jobs = (0..<jobs).map { item("j\($0)") }
        sessions.blockers = (0..<blockers).map { item("b\($0)") }
        sessions.finished = (0..<finished).map { item("f\($0)") }
        return sessions
    }
}

/// Records what the controller asks of the screen.
@MainActor
private final class RecordingPresenter: MascotPresenting {
    var events = MascotPresenterEvents()
    var shows = 0
    var hides: [Bool] = []
    var moves: [NSRect] = []
    var cards: [MascotCardContent] = []
    var lastFrame = -1

    func mascotSize(backingScale: CGFloat) -> NSSize { MascotView.panelSize(backingScale: backingScale) }
    func showMascot(at _: NSRect) { shows += 1 }
    func hideMascot(animated: Bool) { hides.append(animated) }
    func moveMascot(to frame: NSRect) { moves.append(frame) }
    func render(frameIndex: Int, look _: MascotLook) { lastFrame = frameIndex }
    func showCard(_ content: MascotCardContent, beside _: NSRect) { cards.append(content) }
    func hideCard() {}
}
