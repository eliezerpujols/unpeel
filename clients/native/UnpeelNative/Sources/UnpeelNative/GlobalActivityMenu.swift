//
//  GlobalActivityMenu.swift
//  UnpeelNative
//
//  A compact, cached projection for the activity dropdown. Remote workspace
//  project trees are indexed once when their bootstrap changes; ordinary
//  SwiftUI redraws merge only the already-small active/blocked/unread rows.
//

import Combine
import Foundation
import UnpeelShared

struct WorkspaceActivityMenuSession: Equatable {
    let sessionID: String
    let title: String
    let command: String
    let projectPath: String
    let status: String
    /// Latest App alert when it is this Session's newest activity.
    let alertBody: String?
    /// Most recent activity, in ms since 1970: the Host-computed Recent
    /// timestamp (`updatedAtUnixMs`, or `lifecycleAtMs` on a local scan)
    /// floored by creation and raised by the latest App alert. Every group
    /// sorts newest first by it.
    var activityAtMs: Int64 = 0
    /// False once the Session's process has exited (it can't take input).
    var isLive = true
}

struct WorkspaceActivityMenuSlice: Equatable {
    var jobs: [WorkspaceActivityMenuSession] = []
    var blockers: [WorkspaceActivityMenuSession] = []
    var finished: [WorkspaceActivityMenuSession] = []
    /// Newest other Sessions (any state), at most
    /// `GlobalActivityMenuSessions.recentCap`: the mascot's "recent" group.
    var recent: [WorkspaceActivityMenuSession] = []

    init() {}

    /// Build once per accepted bootstrap. Project lookup/path construction is
    /// O(projects), session classification is O(sessions), and neither work is
    /// repeated by menu rendering or the spinner timer.
    init(snapshot: RemoteBootstrapSnapshot) {
        let projects = snapshot.projects.reduce(into: [String: RemoteProjectSummary]()) {
            $0[$1.id] = $1
        }
        var projectPaths: [String: String] = [:]

        func projectPath(_ projectID: String) -> String {
            if let cached = projectPaths[projectID] { return cached }
            guard projects[projectID] != nil else { return "Unknown project" }

            var names: [String] = []
            var seen = Set<String>()
            var cursor: String? = projectID
            // Malformed remote ancestry must never loop the Controller.
            while let id = cursor, let project = projects[id], seen.insert(id).inserted,
                  names.count < 32 {
                names.append(project.name)
                cursor = project.parentProjectID
            }
            let path = names.reversed().joined(separator: " › ")
            projectPaths[projectID] = path
            return path
        }

        var seen = Set<String>()
        var others: [WorkspaceActivityMenuSession] = []
        for summary in snapshot.sessions {
            guard seen.insert(summary.id).inserted else { continue }
            let item = WorkspaceActivityMenuSession(
                sessionID: summary.id,
                title: Self.title(summary.title, fallback: summary.command),
                command: summary.command,
                projectPath: projectPath(summary.projectID),
                status: Self.statusLabel(summary),
                alertBody: summary.latestAlertBody,
                activityAtMs: Self.recency(summary),
                isLive: summary.status == .running
            )
            if summary.status == .running, summary.activity == .blocked {
                blockers.append(item)
            } else if summary.status == .running,
                      summary.activity == .starting || summary.activity == .working {
                jobs.append(item)
            } else if summary.unread {
                finished.append(item)
            } else {
                others.append(item)
            }
        }
        sortByRecency()
        recent = Array(Self.newestFirst(others).prefix(GlobalActivityMenuSessions.recentCap))
    }

    /// The Host's Recent timestamp (`updatedAtUnixMs`, already floored by
    /// creation and raised by alerts on current Hosts), defensively floored
    /// again for older Hosts that omit it.
    static func recency(_ summary: RemoteSessionSummary) -> Int64 {
        max(summary.createdAtUnixMs, summary.updatedAtUnixMs ?? 0, summary.latestAlertAtUnixMs ?? 0)
    }

    /// `recentCandidates` are every Session the sidebar lists; those not
    /// already in another group become the "recent" group.
    init(
        local activity: ActivityMenuSessions,
        recentCandidates: [SessionEntry] = [],
        projectName: (String) -> String,
        statusLabel: (SessionEntry) -> String,
        alertBody: (SessionEntry) -> String?,
        recency: (SessionEntry) -> Int64 = { $0.lifecycleSortTimestampMs }
    ) {
        func item(_ session: SessionEntry) -> WorkspaceActivityMenuSession {
            WorkspaceActivityMenuSession(
                sessionID: session.id,
                title: Self.title(session.label, fallback: session.presentationCommand),
                command: session.presentationCommand,
                projectPath: projectName(session.projectID),
                status: statusLabel(session),
                alertBody: alertBody(session),
                activityAtMs: recency(session),
                isLive: session.isLive
            )
        }
        jobs = activity.jobs.map(item)
        blockers = activity.blockers.map(item)
        finished = activity.finished.map(item)
        sortByRecency()

        var shown = Set(blockers.map(\.sessionID) + jobs.map(\.sessionID) + finished.map(\.sessionID))
        // Recency first, so only the newest few pay for row projection.
        let candidates = recentCandidates
            .filter { shown.insert($0.id).inserted }
            .map { (session: $0, stamp: recency($0)) }
            .sorted { $0.stamp != $1.stamp ? $0.stamp > $1.stamp : $0.session.id < $1.session.id }
            .prefix(GlobalActivityMenuSessions.recentCap)
        recent = candidates.map { item($0.session) }
    }

    private mutating func sortByRecency() {
        blockers = Self.newestFirst(blockers)
        jobs = Self.newestFirst(jobs)
        finished = Self.newestFirst(finished)
    }

    static func newestFirst(_ sessions: [WorkspaceActivityMenuSession]) -> [WorkspaceActivityMenuSession] {
        sessions.sorted {
            $0.activityAtMs != $1.activityAtMs ? $0.activityAtMs > $1.activityAtMs : $0.sessionID < $1.sessionID
        }
    }

    private static func title(_ raw: String, fallback: String) -> String {
        let title = raw.trimmingCharacters(in: .whitespacesAndNewlines)
        if !title.isEmpty { return title }
        let fallback = fallback.trimmingCharacters(in: .whitespacesAndNewlines)
        return fallback.isEmpty ? "Untitled session" : fallback
    }

    private static func statusLabel(_ session: RemoteSessionSummary) -> String {
        guard session.status == .running else { return "Exited" }
        switch session.activity {
        case .starting: return "Starting"
        case .working: return "Working"
        case .blocked: return "Blocked"
        case .done: return "Done"
        case .idle, .unknown: return "Idle"
        }
    }
}

struct GlobalActivityMenuItem: Identifiable, Equatable {
    let workspaceKey: String
    let workspaceName: String
    let workspaceTint: AppTint
    let session: WorkspaceActivityMenuSession

    var id: String { workspaceKey + "\u{1f}" + session.sessionID }
}

struct GlobalActivityMenuSessions: Equatable {
    var jobs: [GlobalActivityMenuItem] = []
    var blockers: [GlobalActivityMenuItem] = []
    var finished: [GlobalActivityMenuItem] = []
    /// The newest Sessions in no other group, across every workspace, capped
    /// at `recentCap`. Only the mascot shows it: the menu-bar and titlebar
    /// menus are activity indicators with their own "All recent" page.
    var recent: [GlobalActivityMenuItem] = []

    static let empty = GlobalActivityMenuSessions()
    static let recentCap = 8

    init() {}

    /// The selected workspace uses the sidebar's current projection, including
    /// restart and attention overlays. Other workspaces use their Host cache.
    /// Even an empty foreground slice overrides an older cached Busy row.
    init(
        workspaces: [WorkspaceListRowModel],
        foregroundKey: String?,
        foreground: WorkspaceActivityMenuSlice,
        cachedSlice: (String) -> WorkspaceActivityMenuSlice?
    ) {
        for workspace in workspaces {
            let slice = workspace.id == foregroundKey ? foreground : cachedSlice(workspace.id)
            guard let slice else { continue }
            func wrap(_ sessions: [WorkspaceActivityMenuSession]) -> [GlobalActivityMenuItem] {
                sessions.map {
                    GlobalActivityMenuItem(
                        workspaceKey: workspace.id,
                        workspaceName: workspace.name,
                        workspaceTint: workspace.tint,
                        session: $0
                    )
                }
            }
            blockers.append(contentsOf: wrap(slice.blockers))
            jobs.append(contentsOf: wrap(slice.jobs))
            finished.append(contentsOf: wrap(slice.finished))
            recent.append(contentsOf: wrap(slice.recent))
        }
        // Newest activity first across workspaces; ties keep workspace
        // order (the merge order above), then Session id.
        let order = Dictionary(
            workspaces.enumerated().map { ($1.id, $0) }, uniquingKeysWith: { first, _ in first }
        )
        blockers = Self.newestFirst(blockers, order: order)
        jobs = Self.newestFirst(jobs, order: order)
        finished = Self.newestFirst(finished, order: order)
        recent = Array(Self.newestFirst(recent, order: order).prefix(Self.recentCap))
    }

    static func newestFirst(
        _ items: [GlobalActivityMenuItem], order: [String: Int]
    ) -> [GlobalActivityMenuItem] {
        items.sorted { lhs, rhs in
            if lhs.session.activityAtMs != rhs.session.activityAtMs {
                return lhs.session.activityAtMs > rhs.session.activityAtMs
            }
            let left = order[lhs.workspaceKey] ?? Int.max
            let right = order[rhs.workspaceKey] ?? Int.max
            if left != right { return left < right }
            return lhs.session.sessionID < rhs.session.sessionID
        }
    }

    var sectionCount: Int {
        [blockers, jobs, finished].reduce(into: 0) { count, sessions in
            if !sessions.isEmpty { count += 1 }
        }
    }

    var rowCount: Int { jobs.count + blockers.count + finished.count }
}

/// One shared cache feeds both the titlebar and macOS menu-bar surfaces.
/// Rebuilds are coalesced to one per main-runloop turn, so a scope transition
/// that publishes several related properties still performs one merge.
@MainActor
final class GlobalActivityMenuModel: ObservableObject {
    @Published private(set) var activity = GlobalActivityMenuSessions.empty

    private weak var store: UnpeelStore?
    private let pool: WorkspacePool
    private var rows: [WorkspaceListRowModel]
    private var cancellables = Set<AnyCancellable>()
    private var rebuildScheduled = false
    private var rowsNeedRefresh = false

    init(store: UnpeelStore, pool: WorkspacePool) {
        self.store = store
        self.pool = pool
        rows = WorkspaceSwitching.orderedRows(store: store)

        store.objectWillChange
            .sink { [weak self] _ in self?.scheduleRebuild() }
            .store(in: &cancellables)
        pool.$snapshots
            .dropFirst()
            .sink { [weak self] snapshots in
                guard let self else { return }
                let known = Set(self.rows.map(\.id))
                if !Set(snapshots.keys).isSubset(of: known) {
                    self.rowsNeedRefresh = true
                }
                self.scheduleRebuild()
            }
            .store(in: &cancellables)
        store.remoteHostStore.objectWillChange
            .sink { [weak self] _ in
                self?.rowsNeedRefresh = true
                self?.scheduleRebuild()
            }
            .store(in: &cancellables)
        NotificationCenter.default.publisher(for: .unpeelWorkspaceTintChanged)
            .receive(on: DispatchQueue.main)
            .sink { [weak self] _ in
                self?.rowsNeedRefresh = true
                self?.scheduleRebuild()
            }
            .store(in: &cancellables)

        rebuild()
    }

    func refreshWorkspaceMetadata() {
        guard let store else { return }
        rows = WorkspaceSwitching.orderedRows(store: store)
        rowsNeedRefresh = false
        rebuild()
    }

    private func scheduleRebuild() {
        guard !rebuildScheduled else { return }
        rebuildScheduled = true
        DispatchQueue.main.async { [weak self] in
            guard let self else { return }
            self.rebuildScheduled = false
            self.rebuild()
        }
    }

    private func rebuild() {
        guard let store else { return }
        if rowsNeedRefresh {
            rows = WorkspaceSwitching.orderedRows(store: store)
            rowsNeedRefresh = false
        }

        let currentLocalRow = rows.first { row in
            if case let .local(_, _, isCurrentInstance, _) = row.kind {
                return isCurrentInstance
            }
            return false
        }
        let foregroundActivity = ActivityMenuSessions(
            nodes: store.displayNodes,
            allSessions: Array(store.displaySessionsByID.values),
            jobs: store.activeJobSessions,
            finished: store.unreadJobSessions
        )
        let foregroundSlice = WorkspaceActivityMenuSlice(
            local: foregroundActivity,
            recentCandidates: store.activityRecentCandidates,
            projectName: { store.activityProjectName($0) },
            statusLabel: { store.activityStatusLabel(for: $0) },
            alertBody: { store.activityAlertBody(for: $0) },
            recency: { store.activityRecencyMs(for: $0) }
        )
        // Before the first Local Host snapshot the sidebar uses its disk
        // seed. Once connected, its display projection is Host-owned. Neither
        // may be assigned to another workspace after a scope switch.
        let foregroundKey = store.workspacePoolForegroundKey()
            ?? (store.selectedHostScope == .local ? currentLocalRow?.id : nil)
        let result = GlobalActivityMenuSessions(
            workspaces: rows,
            foregroundKey: foregroundKey,
            foreground: foregroundSlice,
            cachedSlice: { pool.activitySlice(forKey: $0) }
        )

        if result != activity { activity = result }
    }
}
