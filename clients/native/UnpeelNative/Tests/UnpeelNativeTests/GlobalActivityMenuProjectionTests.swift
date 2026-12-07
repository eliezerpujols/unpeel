import Testing
import UnpeelShared
@testable import UnpeelNative

struct GlobalActivityMenuProjectionTests {
    @Test(arguments: [RemoteActivityState.idle, .done, .blocked])
    func stoppedForegroundOverridesCachedWorkingRow(activity: RemoteActivityState) {
        let stale = slice(activity: .working)
        let current = slice(activity: activity, unread: activity != .idle)
        let menu = GlobalActivityMenuSessions(
            workspaces: [workspace("local", current: true)],
            foregroundKey: "local",
            foreground: current,
            cachedSlice: { _ in stale }
        )

        #expect(menu.jobs.isEmpty)
        #expect(menu.blockers.count == (activity == .blocked ? 1 : 0))
        #expect(menu.finished.count == (activity == .done ? 1 : 0))
    }

    @Test
    func switchingWorkspaceKeepsActivityWithItsOwnerAndAcceptsBackgroundStop() {
        let rows = [workspace("local", current: true), workspace("other")]
        var cached = ["local": slice(activity: .working), "other": slice(activity: .idle)]
        let foreground = slice(activity: .working)
        func menu() -> GlobalActivityMenuSessions {
            GlobalActivityMenuSessions(
                workspaces: rows, foregroundKey: "other", foreground: foreground,
                cachedSlice: { cached[$0] }
            )
        }

        // Both Hosts deliberately use the same Session id. Selection cannot
        // copy the foreground row into this app instance's Local workspace.
        #expect(menu().jobs.map(\.workspaceKey) == ["local", "other"])
        cached["local"] = slice(activity: .done, unread: true)
        #expect(menu().jobs.map(\.workspaceKey) == ["other"])
        #expect(menu().finished.map(\.workspaceKey) == ["local"])
        cached["local"] = slice(activity: .idle)
        #expect(menu().jobs.map(\.workspaceKey) == ["other"])
        #expect(menu().finished.isEmpty)
    }

    @Test
    func nextForegroundTurnOverridesAnIdleBackgroundCache() {
        let menu = GlobalActivityMenuSessions(
            workspaces: [workspace("local", current: true)],
            foregroundKey: "local", foreground: slice(activity: .working),
            cachedSlice: { _ in slice(activity: .idle) }
        )
        #expect(menu.jobs.map(\.session.sessionID) == ["same-session"])
        #expect(menu.jobs.first?.session.status == "Working")
    }

    // MARK: Ordering and recent (MASCOT-2)

    @Test
    func everyGroupIsNewestFirstAcrossWorkspacesAndRecentIsCapped() {
        // Two Hosts, each with blocked, working, unread and idle Sessions at
        // interleaved times. `updatedAtUnixMs` is the Host's Recent stamp.
        let laptop = snapshotSlice([
            summary("lb", .blocked, at: 300),
            summary("lw", .working, at: 100),
            summary("lu", .done, unread: true, at: 500),
            summary("li1", .idle, at: 700),
            summary("li2", .idle, at: 50),
            summary("li3", .idle, at: 900, alertAt: 950),
            summary("lx", .idle, at: 990, exited: true),
        ])
        let studio = snapshotSlice([
            summary("sb", .blocked, at: 400),
            summary("sw", .working, at: 600),
            summary("su", .done, unread: true, at: 200),
            summary("si1", .idle, at: 800),
            summary("si2", .idle, at: 10),
            summary("si3", .idle, at: 650),
            summary("si4", .idle, at: 700),
        ])
        let menu = GlobalActivityMenuSessions(
            workspaces: [workspace("laptop", current: true), workspace("studio")],
            foregroundKey: nil, foreground: WorkspaceActivityMenuSlice(),
            cachedSlice: { ["laptop": laptop, "studio": studio][$0] }
        )
        #expect(menu.blockers.map(\.session.sessionID) == ["sb", "lb"])
        #expect(menu.jobs.map(\.session.sessionID) == ["sw", "lw"])
        #expect(menu.finished.map(\.session.sessionID) == ["lu", "su"])
        // Alerts count as activity; exited Sessions stay listed but can't
        // take input; the tie at 700 keeps workspace order.
        #expect(GlobalActivityMenuSessions.recentCap == 8)
        #expect(menu.recent.map(\.session.sessionID) == ["lx", "li3", "si1", "li1", "si4", "si3", "li2", "si2"])
        #expect(menu.recent.count == GlobalActivityMenuSessions.recentCap)
        #expect(menu.recent.first?.session.isLive == false)
        #expect(menu.recent.dropFirst().allSatisfy { $0.session.isLive })
        #expect(menu.recent[1].session.activityAtMs == 950)

        // The menu-bar surfaces leave "recent" out of their counts.
        #expect(menu.rowCount == 6)
        #expect(menu.sectionCount == 3)
        // Ten rows and half of the eleventh. (Compared as Double: this file
        // doesn't import CoreGraphics, so the expected value is a Double.)
        let tenAndAHalf = Double(10 * (ActivityMenuList.rowHeight + ActivityMenuList.spacing) + ActivityMenuList.rowHeight / 2)
        let capped = Double(ActivityMenuList.scrollHeight(rows: 30, sections: 3))
        #expect(capped == tenAndAHalf)
        #expect(ActivityMenuList.scrollHeight(rows: 0, sections: 0) == ActivityMenuList.emptyScrollHeight)
    }

    @Test
    func localSliceSortsByRecencyAndRecentSkipsListedSessions() {
        func entry(_ id: String, at stamp: Int64, status: SessionStatus = .idle) -> SessionEntry {
            SessionEntry(id: id, projectID: "p", label: id, command: "claude", createdAt: 1, status: status, lifecycleAtMs: stamp)
        }
        let busyOld = entry("busy-old", at: 10, status: .busy)
        let busyNew = entry("busy-new", at: 90, status: .busy)
        let idle = (0..<11).map { entry("idle\($0)", at: Int64(100 + $0)) }
        let activity = ActivityMenuSessions(
            nodes: [], allSessions: [], jobs: [busyOld, busyNew], finished: []
        )
        let slice = WorkspaceActivityMenuSlice(
            local: activity,
            recentCandidates: [busyOld] + idle + [busyNew],
            projectName: { _ in "Project" },
            statusLabel: { _ in "Idle" },
            alertBody: { _ in nil }
        )
        #expect(slice.jobs.map(\.sessionID) == ["busy-new", "busy-old"])
        #expect(slice.recent.map(\.sessionID) == ["idle10", "idle9", "idle8", "idle7", "idle6", "idle5", "idle4", "idle3"])
        #expect(slice.recent.first?.activityAtMs == 110)
    }

    private func snapshotSlice(_ sessions: [RemoteSessionSummary]) -> WorkspaceActivityMenuSlice {
        WorkspaceActivityMenuSlice(snapshot: RemoteBootstrapSnapshot(
            folders: [],
            projects: [RemoteProjectSummary(id: "p", name: "Project", path: "/project")],
            presets: [],
            sessions: sessions,
            capturedAtUnixMs: 1
        ))
    }

    private func summary(
        _ id: String, _ activity: RemoteActivityState, unread: Bool = false,
        at stamp: Int64, alertAt: Int64? = nil, exited: Bool = false
    ) -> RemoteSessionSummary {
        RemoteSessionSummary(
            id: id, projectID: "p", title: id, command: "claude",
            createdAtUnixMs: 1, updatedAtUnixMs: stamp,
            status: exited ? .exited : .running,
            activity: activity, unread: unread, latestAlertAtUnixMs: alertAt
        )
    }

    private func slice(
        activity: RemoteActivityState, unread: Bool = false
    ) -> WorkspaceActivityMenuSlice {
        WorkspaceActivityMenuSlice(snapshot: RemoteBootstrapSnapshot(
            folders: [],
            projects: [RemoteProjectSummary(id: "p", name: "Project", path: "/project")],
            presets: [],
            sessions: [RemoteSessionSummary(
                id: "same-session", projectID: "p", title: "link detection",
                command: "codex", createdAtUnixMs: 1, status: .running,
                activity: activity, unread: unread
            )],
            capturedAtUnixMs: 1
        ))
    }

    private func workspace(_ key: String, current: Bool = false) -> WorkspaceListRowModel {
        WorkspaceListRowModel(
            id: key, name: key, detail: "", icon: .desktop, badge: nil,
            home: "/tmp/\(key)", tint: .none,
            kind: .local(record: nil, isDefault: current, isCurrentInstance: current, isRunning: true)
        )
    }
}
