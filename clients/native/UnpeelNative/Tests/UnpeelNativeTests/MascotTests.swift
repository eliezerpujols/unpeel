import AppKit
import XCTest
@testable import UnpeelNative

/// MASCOT-1: the floating mascot's rules, driven through a recording
/// presenter. Nothing here creates or orders a panel.
@MainActor
final class MascotTests: XCTestCase {
    /// The real presenter measures the popover itself: its host has no
    /// sizing options, so a zero size here would mean it never shows.
    func testPopoverHasARealSizeOnBothPages() {
        let model = MascotPopoverModel()
        let list = MascotPanelPresenter.popoverSize(model)
        XCTAssertGreaterThan(list.width, 0)
        XCTAssertGreaterThan(list.height, 0)
        model.page = .chat(GlobalActivityMenuItem(
            workspaceKey: "w", workspaceName: "Work", workspaceTint: .peel,
            session: WorkspaceActivityMenuSession(
                sessionID: "s", title: "Fix it", command: "codex", projectPath: "app",
                status: "Working", alertBody: nil, activityAtMs: 1
            )
        ))
        let chat = MascotPanelPresenter.popoverSize(model)
        XCTAssertGreaterThanOrEqual(chat.height, MascotPopoverView.chatHeight)
    }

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

    // MARK: Popover: show and close rules

    func testHoverPeeksAndLetsGoWhenThePointerLeaves() {
        let harness = makeVisibleController(activity(jobs: 1))
        harness.presenter.events.mascotHover(true)
        XCTAssertFalse(harness.controller.isPopoverShowing, "a short hover delay first")
        pump(MascotController.hoverDelay + 0.1)
        XCTAssertTrue(harness.controller.isPopoverShowing)
        XCTAssertFalse(harness.controller.isSticky)
        XCTAssertEqual(harness.presenter.focusRequests, 0, "hover never takes focus")

        // Into the popover: stays. Out of both: closes.
        harness.presenter.events.mascotHover(false)
        harness.presenter.events.popoverHover(true)
        pump(MascotController.unhoverDelay + 0.1)
        XCTAssertTrue(harness.controller.isPopoverShowing)
        harness.presenter.events.popoverHover(false)
        pump(MascotController.unhoverDelay + 0.1)
        XCTAssertFalse(harness.controller.isPopoverShowing)
        XCTAssertEqual(harness.presenter.dismissMonitoring, [], "a peek watches no clicks")
    }

    func testClickIsStickyAndClosesOnSecondClickEscAndClickOutside() {
        let harness = makeVisibleController(activity(jobs: 1))
        // Click: open now and sticky; leaving does not close it.
        harness.presenter.events.mascotHover(true)
        harness.presenter.events.click(1)
        XCTAssertTrue(harness.controller.isPopoverShowing)
        XCTAssertTrue(harness.controller.isSticky)
        XCTAssertEqual(harness.presenter.dismissMonitoring, [true])
        harness.presenter.events.mascotHover(false)
        pump(MascotController.unhoverDelay + 0.1)
        XCTAssertTrue(harness.controller.isPopoverShowing)

        // Second click on the mascot closes it, and the hover it is still
        // under does not reopen it.
        harness.presenter.events.mascotHover(true)
        harness.presenter.events.click(1)
        XCTAssertFalse(harness.controller.isPopoverShowing)
        XCTAssertEqual(harness.presenter.dismissMonitoring, [true, false])
        pump(MascotController.hoverDelay + 0.1)
        XCTAssertFalse(harness.controller.isPopoverShowing)
        harness.presenter.events.mascotHover(false)

        // Esc on the list closes.
        harness.presenter.events.click(1)
        harness.presenter.events.escape()
        XCTAssertFalse(harness.controller.isPopoverShowing)

        // A click anywhere else closes.
        harness.presenter.events.click(1)
        harness.presenter.events.clickOutside()
        XCTAssertFalse(harness.controller.isPopoverShowing)
        XCTAssertEqual(harness.box.expanded, 0, "a click never brings the window back")
    }

    func testDoubleClickExpandsAndDragNeverClicks() {
        let harness = makeVisibleController(activity(jobs: 1))
        harness.presenter.events.click(1)
        harness.presenter.events.click(2)
        XCTAssertEqual(harness.box.expanded, 1)
        XCTAssertFalse(harness.controller.isPopoverShowing)

        harness.presenter.events.click(1)
        harness.presenter.events.dragBegan()
        XCTAssertFalse(harness.controller.isPopoverShowing, "a drag puts the popover away")
        harness.presenter.events.dragEnded(NSRect(x: 5000, y: 5000, width: 60, height: 60))
        XCTAssertEqual(harness.box.expanded, 1)
    }

    // MARK: Popover: list, chat, expand, send

    func testRowOpensChatThenBackAndEscGoBack() {
        var sessions = activity(jobs: 1, blockers: 1)
        sessions.recent = [item("r0", status: "Idle")]
        let harness = makeVisibleController(sessions)
        harness.box.conversation = MascotConversation(messages: [
            .init(id: 0, role: .user, text: "Fix the build"),
            .init(id: 1, role: .agent, text: "Done. The build passes."),
        ])
        harness.presenter.events.click(1)
        let row = sessions.jobs[0]
        harness.controller.popover.actions.select(row)

        XCTAssertEqual(harness.controller.popover.page, .chat(row))
        XCTAssertEqual(harness.presenter.focusRequests, 1, "ready to type")
        XCTAssertGreaterThanOrEqual(harness.presenter.popoverShows, 2, "laid out again for the chat")
        pump(0.05)
        XCTAssertEqual(harness.box.conversationRequests, [row.id])
        XCTAssertEqual(harness.controller.popover.conversation.messages.map(\.text), ["Fix the build", "Done. The build passes."])
        XCTAssertTrue(harness.controller.isLiveRefreshing, "a working Session refreshes live")

        // Focus keeps it open; ‹ goes back and gives focus back.
        harness.presenter.events.popoverHover(false)
        harness.controller.popover.actions.composerFocus(true)
        harness.controller.popover.actions.back()
        XCTAssertEqual(harness.controller.popover.page, .list)
        XCTAssertEqual(harness.presenter.focusReleases, 1)
        XCTAssertFalse(harness.controller.isLiveRefreshing)
        XCTAssertTrue(harness.controller.isPopoverShowing)

        // Esc in a chat goes back; Esc again closes.
        harness.controller.popover.actions.select(sessions.recent[0])
        XCTAssertFalse(harness.controller.isLiveRefreshing, "an idle Session needs no timer")
        harness.presenter.events.escape()
        XCTAssertEqual(harness.controller.popover.page, .list)
        harness.presenter.events.escape()
        XCTAssertFalse(harness.controller.isPopoverShowing)
    }

    func testExpandUsesTheActiveSpacePathFromTheListAndTheChat() {
        let sessions = activity(jobs: 1)
        let harness = makeVisibleController(sessions)
        harness.presenter.events.click(1)
        harness.controller.popover.actions.expand()
        XCTAssertEqual(harness.box.expanded, 1)
        XCTAssertEqual(harness.box.opened, [])
        XCTAssertFalse(harness.controller.isPopoverShowing)

        harness.presenter.events.click(1)
        harness.controller.popover.actions.select(sessions.jobs[0])
        harness.controller.popover.actions.expand()
        XCTAssertEqual(harness.box.opened, [sessions.jobs[0].id])
        XCTAssertEqual(harness.box.expanded, 1)
        XCTAssertFalse(harness.controller.isPopoverShowing)
    }

    func testSendRoutesToTheChatSessionAndWorkspace() {
        var sessions = activity(jobs: 1)
        sessions.blockers = [item("same", workspace: "laptop")]
        sessions.recent = [item("same", workspace: "local", status: "Idle")]
        let harness = makeVisibleController(sessions)
        harness.presenter.events.click(1)
        let target = sessions.blockers[0]
        harness.controller.popover.actions.select(target)
        harness.controller.popover.setDraft("  yes, run it\nthen push  ", for: target)
        harness.controller.popover.actions.send()

        XCTAssertEqual(harness.box.sent.count, 1)
        XCTAssertEqual(harness.box.sent.first?.workspace, "laptop", "Session ids are per Host")
        XCTAssertEqual(harness.box.sent.first?.session, "same")
        XCTAssertEqual(harness.box.sent.first?.text, "yes, run it\nthen push")
        XCTAssertEqual(harness.controller.popover.draft(for: target), "")
        XCTAssertEqual(harness.controller.popover.conversation.messages.last?.text, "yes, run it\nthen push")

        // Blank drafts and ended Sessions send nothing.
        harness.controller.popover.actions.send()
        var ended = item("gone", status: "Exited")
        ended = GlobalActivityMenuItem(
            workspaceKey: ended.workspaceKey, workspaceName: ended.workspaceName,
            workspaceTint: ended.workspaceTint,
            session: { var s = ended.session; s.isLive = false; return s }()
        )
        harness.controller.popover.actions.back()
        harness.controller.popover.actions.select(ended)
        XCTAssertEqual(harness.presenter.focusRequests, 1, "no field to focus on an ended Session")
        harness.controller.popover.setDraft("hello", for: ended)
        harness.controller.popover.actions.send()
        XCTAssertEqual(harness.box.sent.count, 1)

        // The app types it through the side chat input path: text, then
        // Return, into exactly that Session.
        let request = UnpeelStore.activityPromptRequest(sessionID: "same", text: "yes")
        XCTAssertEqual(request.sessionID, "same")
        XCTAssertEqual(request.kind, .prompt("yes"))
    }

    func testOpenChatFollowsLiveActivity() {
        var sessions = activity(jobs: 1)
        let harness = makeVisibleController(sessions)
        harness.presenter.events.click(1)
        harness.controller.popover.actions.select(sessions.jobs[0])
        pump(0.05)
        XCTAssertEqual(harness.box.conversationRequests.count, 1)

        // The agent stops and asks for something: the chat re-reads and
        // the live timer stops.
        let blocked = item("j0", status: "Blocked")
        sessions.jobs = []
        sessions.blockers = [blocked]
        harness.controller.update(activity: sessions)
        pump(0.05)
        XCTAssertEqual(harness.controller.popover.chatItem?.session.status, "Blocked")
        XCTAssertEqual(harness.box.conversationRequests.count, 2)
        XCTAssertFalse(harness.controller.isLiveRefreshing)
        XCTAssertEqual(harness.controller.popover.activity.group(of: blocked.id), .needsYou)
    }

    func testMarkAllReadClearsTheUnreadGroup() {
        let sessions = activity(finished: 2)
        let harness = makeVisibleController(sessions)
        XCTAssertTrue(harness.controller.popover.canMarkAllRead)
        harness.controller.popover.actions.markAllRead()
        XCTAssertEqual(harness.box.markedRead, sessions.finished.map(\.id))
    }

    // MARK: Conversation

    func testTranscriptMarkdownBecomesUserAndAgentMessages() {
        let markdown = """
        ## User

        Rename the exports

        ### Tool: Bash

        ```
        ## not a heading inside a fence
        ls
        ```

        ### Reasoning

        > thinking

        ## Assistant

        Renamed 12 files.

        ```swift
        ## still the reply
        ```

        ### Info

        compacted
        """
        let messages = MascotConversation.messages(fromTranscriptMarkdown: markdown)
        XCTAssertEqual(messages.map(\.role), [.user, .agent])
        XCTAssertEqual(messages[0].text, "Rename the exports")
        XCTAssertTrue(messages[1].text.hasPrefix("Renamed 12 files."))
        XCTAssertTrue(messages[1].text.contains("## still the reply"))

        let many = (0..<30).map { "## User\n\nq\($0)\n\n## Assistant\n\na\($0)" }.joined(separator: "\n\n")
        let capped = MascotConversation.messages(fromTranscriptMarkdown: many)
        XCTAssertEqual(capped.count, MascotConversation.messageCap)
        XCTAssertEqual(capped.last?.text, "a29", "keeps the newest")
        XCTAssertEqual(capped.map(\.id), Array(0..<MascotConversation.messageCap))
        XCTAssertTrue(MascotConversation.messages(fromTranscriptMarkdown: "").isEmpty)
    }

    func testTerminalFallbackKeepsTheLastLines() {
        let screen = (1...40).map { "line \($0)   " }.joined(separator: "\n") + "\n\n\n"
        let tail = try! XCTUnwrap(MascotConversation.terminalTail(screen))
        let lines = tail.components(separatedBy: "\n")
        XCTAssertEqual(lines.count, MascotConversation.terminalLineCap)
        XCTAssertEqual(lines.first, "line 21")
        XCTAssertEqual(lines.last, "line 40")
        XCTAssertNil(MascotConversation.terminalTail("\n  \n"))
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

    func testPopoverSitsBesideTheMascotWithItsArrowAndFlipsAtEdges() {
        let area = main.visibleFrame
        let size = NSSize(width: 369, height: 300)
        let inset = MascotPopoverPlacement.arrowInset
        let rightCorner = NSRect(x: area.maxX - 80, y: area.minY + 20, width: 60, height: 60)
        let left = MascotPlacement.popoverPlacement(size: size, mascot: rightCorner, area: area)
        XCTAssertEqual(left.frame.maxX, rightCorner.minX, "left of a right-side mascot")
        XCTAssertEqual(left.arrowEdge, .trailing, "the arrow points right, at the mascot")
        // A corner mascot: the popover drops below its middle so the arrow
        // sits on the straight edge, aimed straight at it.
        XCTAssertEqual(left.frame.minY, rightCorner.midY - inset)
        XCTAssertEqual(left.arrowY, left.frame.maxY - rightCorner.midY)
        XCTAssertEqual(left.arrowY, size.height - inset)

        let leftEdge = NSRect(x: area.minX + 10, y: area.maxY - 70, width: 60, height: 60)
        let right = MascotPlacement.popoverPlacement(size: size, mascot: leftEdge, area: area)
        XCTAssertEqual(right.frame.minX, leftEdge.maxX, "right of a left-side mascot")
        XCTAssertEqual(right.arrowEdge, .leading)
        XCTAssertTrue(area.contains(right.frame), "kept on screen near the top: \(right.frame)")
        XCTAssertEqual(right.arrowY, right.frame.maxY - leftEdge.midY, accuracy: 0.001)
    }

    func testArrowKeepsClearOfTheCornersNearScreenEdges() {
        let area = main.visibleFrame
        let size = NSSize(width: 369, height: 300)
        let inset = MascotPopoverPlacement.arrowInset
        XCTAssertGreaterThan(
            inset, MascotPopoverPlacement.cornerRadius + MascotPopoverPlacement.arrowWidth / 2,
            "a stretch of straight edge between the corner and the arrow"
        )
        // Flush with the bottom and the top of the screen: the popover is
        // clamped, and the arrow stops at the inset (still on the mascot).
        let bottom = NSRect(x: area.maxX - 62, y: area.minY, width: 62, height: 20)
        let low = MascotPlacement.popoverPlacement(size: size, mascot: bottom, area: area)
        XCTAssertEqual(low.frame.minY, area.minY)
        XCTAssertEqual(low.arrowY, size.height - inset)
        let top = NSRect(x: area.minX, y: area.maxY - 20, width: 62, height: 20)
        let high = MascotPlacement.popoverPlacement(size: size, mascot: top, area: area)
        XCTAssertEqual(high.frame.maxY, area.maxY)
        XCTAssertEqual(high.arrowY, inset)

        // The shape clamps the same way, and a short popover centers it.
        XCTAssertEqual(MascotPopoverPlacement.clampArrowY(2, height: 300), inset)
        XCTAssertEqual(MascotPopoverPlacement.clampArrowY(299, height: 300), 300 - inset)
        XCTAssertEqual(MascotPopoverPlacement.clampArrowY(5, height: 60), 30)
    }

    func testBubbleIsOneClosedOutlineOnEitherEdge() {
        let rect = CGRect(x: 0, y: 0, width: 369, height: 300)
        for edge in [MascotPopoverPlacement.Edge.leading, .trailing] {
            for arrowY in [CGFloat(0), 150, 300] {
                let path = MascotBubbleShape(arrowEdge: edge, arrowY: arrowY).path(in: rect)
                var moves = 0
                var closes = 0
                path.forEach { element in
                    switch element {
                    case .move: moves += 1
                    case .closeSubpath: closes += 1
                    default: break
                    }
                }
                XCTAssertEqual(moves, 1, "\(edge) \(arrowY): one subpath")
                XCTAssertEqual(closes, 1)

                // The tip reaches the window edge at the clamped arrow
                // height; the card's own edge there is inside the shape, so
                // no straight edge shows through the arrow.
                let mid = MascotPopoverPlacement.clampArrowY(arrowY, height: rect.height)
                let depth = MascotPopoverPlacement.arrowDepth
                let tipX = edge == .leading ? rect.minX + 1 : rect.maxX - 1
                let cardEdge = edge == .leading ? rect.minX + depth : rect.maxX - depth
                XCTAssertTrue(path.contains(CGPoint(x: tipX, y: mid)), "\(edge) tip")
                XCTAssertTrue(path.contains(CGPoint(x: cardEdge, y: mid)))
                XCTAssertTrue(path.contains(CGPoint(x: cardEdge, y: mid + 8)))
                XCTAssertFalse(path.contains(CGPoint(x: tipX, y: mid + 25)), "only the arrow sticks out")
                XCTAssertTrue(path.contains(CGPoint(x: rect.midX, y: rect.midY)))
            }
        }
    }

    /// The opaque-gray report: the material is the popover window's root,
    /// configured for an app that's in the background, over a clear,
    /// non-opaque window. Built without ever ordering the panel in.
    func testPopoverMaterialIsTheTranslucentRootOfAClearWindow() throws {
        let presenter = MascotPanelPresenter()
        let model = MascotPopoverModel()
        model.activity = Self.fixtureActivity(recent: 9)
        let mascot = NSRect(x: 1400, y: 100, width: 62, height: 62)
        let placement = try XCTUnwrap(presenter.preparePopover(
            model, beside: mascot, in: NSRect(x: 0, y: 80, width: 1512, height: 870)
        ))
        let window = presenter.popoverWindow
        XCTAssertFalse(window.isVisible, "never on screen")
        XCTAssertFalse(window.isOpaque)
        XCTAssertEqual(window.backgroundColor.alphaComponent, 0)
        XCTAssertTrue(window.hasShadow)
        let root = try XCTUnwrap(window.contentView as? MascotBubbleEffectView)
        XCTAssertEqual(root.material, .popover)
        XCTAssertEqual(root.blendingMode, .behindWindow)
        XCTAssertEqual(root.state, .active, "Unpeel is never the active app here")
        XCTAssertNotNil(root.maskImage)
        XCTAssertEqual(root.frame.size, placement.frame.size)
        // The SwiftUI content sits on the material and paints no backdrop.
        let host = try XCTUnwrap(root.subviews.first)
        XCTAssertEqual(host.frame, root.bounds)
        XCTAssertFalse(host.isOpaque)
        XCTAssertNil(MascotPopoverView(model: model).flatBackground)
        presenter.hidePopover()
        XCTAssertFalse(window.isVisible)
    }

    func testOverlayScrollersReplaceTheLegacyStyle() {
        let scroll = NSScrollView(frame: NSRect(x: 0, y: 0, width: 200, height: 100))
        scroll.hasVerticalScroller = true
        scroll.scrollerStyle = .legacy
        let document = NSView(frame: NSRect(x: 0, y: 0, width: 200, height: 400))
        let probe = OverlayScrollerProbe(frame: .zero)
        document.addSubview(probe)
        scroll.documentView = document
        probe.apply()
        XCTAssertEqual(scroll.scrollerStyle, .overlay)
        XCTAssertTrue(scroll.autohidesScrollers)
    }

    func testListEndsOnARowOrFadesWhenItScrolls() {
        let row = ActivityMenuList.rowHeight
        let spacing = ActivityMenuList.spacing
        // Fits: exactly the rows, dividers and gaps.
        let fits = ActivityMenuList.scrollHeight(rows: 3, sections: 2, maxVisibleRows: 8)
        XCTAssertEqual(fits, 3 * row + ActivityMenuList.dividerHeight + 3 * spacing)
        XCTAssertFalse(ActivityMenuList.scrolls(rows: 3, sections: 2, maxVisibleRows: 8))
        // Scrolls: eight rows and half of the ninth, under the fade.
        let scrolls = ActivityMenuList.scrollHeight(rows: 14, sections: 4, maxVisibleRows: 8)
        XCTAssertEqual(scrolls, 8 * (row + spacing) + row / 2)
        XCTAssertTrue(ActivityMenuList.scrolls(rows: 14, sections: 4, maxVisibleRows: 8))
        XCTAssertGreaterThan(row / 2, ActivityMenuList.fadeHeight - 2, "the half row shows under the fade")
    }

    static func fixtureActivity(recent: Int) -> GlobalActivityMenuSessions {
        func item(_ id: String, _ status: String) -> GlobalActivityMenuItem {
            GlobalActivityMenuItem(
                workspaceKey: "w", workspaceName: "Work", workspaceTint: .violet,
                session: WorkspaceActivityMenuSession(
                    sessionID: id, title: "Session \(id)", command: "claude", projectPath: "app",
                    status: status, alertBody: nil
                )
            )
        }
        var activity = GlobalActivityMenuSessions()
        activity.jobs = [item("j", "Working")]
        activity.finished = [item("f", "Done")]
        activity.recent = (0..<recent).map { item("r\($0)", "Idle") }
        return activity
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
    }

    private final class Box {
        var expanded = 0
        var opened: [String] = []
        var sent: [(workspace: String, session: String, text: String)] = []
        var conversationRequests: [String] = []
        var conversation = MascotConversation()
        var markedRead: [String] = []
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
            actions: MascotController.Actions(
                expand: { box.expanded += 1 },
                open: { box.opened.append($0.id) },
                send: { box.sent.append((workspace: $0.workspaceKey, session: $0.session.sessionID, text: $1)) },
                conversation: { item in
                    await MainActor.run { box.conversationRequests.append(item.id) }
                    return await MainActor.run { box.conversation }
                },
                canMarkAllRead: { !$0.isEmpty },
                markAllRead: { box.markedRead = $0.map(\.id) }
            )
        )
        addTeardownBlock { @MainActor in controller.stop() }
        return Harness(controller: controller, presenter: presenter, env: env, box: box)
    }

    /// A shown mascot (Unpeel in the background) with this activity.
    private func makeVisibleController(_ sessions: GlobalActivityMenuSessions) -> Harness {
        let harness = makeController()
        harness.env.active = false
        harness.controller.update(activity: sessions)
        harness.controller.evaluate()
        XCTAssertTrue(harness.controller.isShowing)
        return harness
    }

    private func pump(_ seconds: TimeInterval) {
        let done = expectation(description: "wait")
        DispatchQueue.main.asyncAfter(deadline: .now() + seconds) { done.fulfill() }
        wait(for: [done], timeout: seconds + 2)
    }

    private func item(_ id: String, workspace: String = "local", status: String = "Working") -> GlobalActivityMenuItem {
        GlobalActivityMenuItem(
            workspaceKey: workspace,
            workspaceName: workspace.capitalized,
            workspaceTint: .none,
            session: WorkspaceActivityMenuSession(
                sessionID: id, title: "Session \(id)", command: "claude",
                projectPath: "website", status: status, alertBody: nil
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
    var popoverShows = 0
    var popoverHides = 0
    var focusRequests = 0
    var focusReleases = 0
    var dismissMonitoring: [Bool] = []
    var lastFrame = -1

    func mascotSize(backingScale: CGFloat) -> NSSize { MascotView.panelSize(backingScale: backingScale) }
    func showMascot(at _: NSRect) { shows += 1 }
    func hideMascot(animated: Bool) { hides.append(animated) }
    func moveMascot(to frame: NSRect) { moves.append(frame) }
    func render(frameIndex: Int, look _: MascotLook) { lastFrame = frameIndex }
    func showPopover(_: MascotPopoverModel, beside _: NSRect) { popoverShows += 1 }
    func hidePopover() { popoverHides += 1 }
    func focusComposer() { focusRequests += 1 }
    func releaseFocus() { focusReleases += 1 }
    func setDismissMonitoring(_ enabled: Bool) { dismissMonitoring.append(enabled) }
}
