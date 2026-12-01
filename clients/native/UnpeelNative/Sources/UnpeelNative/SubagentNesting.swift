import Foundation
import os
import UnpeelShared

/// Sidebar sub-agent nesting: an agent's helpers render indented under it.
///
/// Display-only. The tree is built from launch provenance (`spawnedBy`, the
/// Host stamps it when an agent runs `sessions create`), never from the
/// retired lineage fields (`parentSessionID`, `session_parents`), and it
/// never grants, revokes or narrows any access: MCP policy and Agent access
/// roles are decided by the Host on Session ids alone
/// (docs/agents/sessions-mcp.md).
///
/// A child nests only while its creator is shown and live. When the creator
/// is closed, exits, or sits hidden inside a pane group, its children are
/// promoted to ordinary rows again (they are never removed). A child the
/// user dragged out (or chose "Show Separately" on) stays flat.
struct SubagentNesting: Equatable {
    /// Creator id → nested child ids, oldest first (spawn order).
    private(set) var childrenByParent: [String: [String]] = [:]
    /// Child id → the creator it renders under.
    private(set) var parentByChild: [String: String] = [:]
    /// Creators with at least one child the user moved out ("Nest
    /// Sub-agents" brings them back).
    private(set) var parentsWithUnnestedChildren: Set<String> = []

    static let empty = SubagentNesting()

    /// Session ids that leave their own project's list (they render under
    /// their creator instead).
    var nestedSessionIDs: Set<String> { Set(parentByChild.keys) }

    func children(of parentID: String) -> [String] {
        childrenByParent[parentID] ?? []
    }

    /// Every nested descendant (children, grandchildren, …) of `parentID`.
    func descendants(of parentID: String) -> [String] {
        var result: [String] = []
        var stack = children(of: parentID).reversed() as [String]
        var seen: Set<String> = [parentID]
        while let next = stack.popLast() {
            guard seen.insert(next).inserted else { continue }
            result.append(next)
            stack.append(contentsOf: children(of: next).reversed())
        }
        return result
    }

    /// Nesting is capped so a pathological chain cannot indent off-screen.
    static let maximumDepth = 3

    /// - Parameters:
    ///   - sessions: the shown scope's Sessions by id.
    ///   - unnested: children the user moved out of their creator.
    ///   - hiddenSessionIDs: rows not rendered on their own (pane-group
    ///     members); a hidden creator cannot hold children, so they promote.
    static func build(
        sessions: [String: SessionEntry],
        unnested: Set<String> = [],
        hiddenSessionIDs: Set<String> = []
    ) -> SubagentNesting {
        var nesting = SubagentNesting()
        func canParent(_ id: String) -> Bool {
            guard let parent = sessions[id] else { return false }
            return parent.isLive && !hiddenSessionIDs.contains(id)
        }
        // Candidate edges, child → creator.
        var edges: [String: String] = [:]
        for session in sessions.values {
            if let creator = session.spawnedBy, unnested.contains(session.id) {
                nesting.parentsWithUnnestedChildren.insert(creator)
            }
            guard let creator = session.spawnedBy,
                  creator != session.id,
                  !unnested.contains(session.id),
                  !hiddenSessionIDs.contains(session.id),
                  // App companions (`apps.open`) are panels the agent
                  // opened, not helpers doing work.
                  session.activeApp == nil,
                  session.role != "app-panel",
                  canParent(creator)
            else { continue }
            edges[session.id] = creator
        }
        // Drop edges that would form a cycle or exceed the depth cap.
        func depth(of id: String) -> Int? {
            var current = id
            var visited: Set<String> = [id]
            var levels = 0
            while let up = edges[current] {
                guard visited.insert(up).inserted else { return nil }
                levels += 1
                current = up
            }
            return levels
        }
        // Sorted so the result is deterministic when a cycle forces a cut.
        for child in edges.keys.sorted() {
            if let levels = depth(of: child), levels <= maximumDepth { continue }
            edges[child] = nil
        }
        for (child, creator) in edges {
            nesting.parentByChild[child] = creator
            nesting.childrenByParent[creator, default: []].append(child)
        }
        for (creator, children) in nesting.childrenByParent {
            nesting.childrenByParent[creator] = children.sorted { lhs, rhs in
                let l = sessions[lhs]?.createdAt ?? 0
                let r = sessions[rhs]?.createdAt ?? 0
                return l == r ? lhs < rhs : l < r
            }
        }
        return nesting
    }
}

/// What a parent row needs to draw its sub-agent affordances.
struct SubagentParentPresentation: Equatable {
    /// Direct nested children: spawned Sessions plus in-process agents.
    let childCount: Int
    let isCollapsed: Bool
    /// A hidden (collapsed) descendant needs attention: the parent row
    /// carries the badge so it is never lost.
    let childNeedsAttention: Bool
    /// A hidden descendant is working.
    let childIsBusy: Bool
}

/// Persisted per-parent collapse state and per-child "show separately"
/// choices. UserDefaults overlays (display preferences, not shared state);
/// Session ids are globally unique, so one set serves every Host scope.
@MainActor
final class SubagentSidebarPreferences: ObservableObject {
    static let collapsedKey = "sidebar.subagents.collapsedParents"
    static let unnestedKey = "sidebar.subagents.unnestedChildren"
    /// Bound so years of closed Sessions never grow the defaults blob.
    static let maximumRemembered = 500

    @Published private(set) var collapsedParentIDs: Set<String>
    @Published private(set) var unnestedChildIDs: Set<String>
    private let defaults: UserDefaults

    init(defaults: UserDefaults = AppDefaults.shared) {
        self.defaults = defaults
        collapsedParentIDs = Set(defaults.stringArray(forKey: Self.collapsedKey) ?? [])
        unnestedChildIDs = Set(defaults.stringArray(forKey: Self.unnestedKey) ?? [])
    }

    func isCollapsed(_ parentID: String) -> Bool {
        collapsedParentIDs.contains(parentID)
    }

    func setCollapsed(_ collapsed: Bool, parentID: String) {
        guard collapsedParentIDs.contains(parentID) != collapsed else { return }
        if collapsed {
            collapsedParentIDs.insert(parentID)
        } else {
            collapsedParentIDs.remove(parentID)
        }
        SubagentLog.log.info(
            "\(collapsed ? "collapse" : "expand", privacy: .public) parent \(parentID, privacy: .public)"
        )
        persist(collapsedParentIDs, key: Self.collapsedKey)
    }

    func setUnnested(_ unnested: Bool, childID: String) {
        guard unnestedChildIDs.contains(childID) != unnested else { return }
        if unnested {
            unnestedChildIDs.insert(childID)
        } else {
            unnestedChildIDs.remove(childID)
        }
        SubagentLog.log.info(
            "\(unnested ? "un-nest" : "re-nest", privacy: .public) child \(childID, privacy: .public)"
        )
        persist(unnestedChildIDs, key: Self.unnestedKey)
    }

    private func persist(_ ids: Set<String>, key: String) {
        defaults.set(Array(ids.sorted().suffix(Self.maximumRemembered)), forKey: key)
    }
}

enum SessionIconLog {
    static let log = Logger(subsystem: "com.unpeel", category: "session-icons")
}

enum SubagentLog {
    static let log = Logger(subsystem: "com.unpeel", category: "subagents")
}

extension RemoteBackgroundAgent {
    /// Row title: the provider's agent kind, else a neutral name.
    var displayName: String {
        let kind = agentType?.trimmingCharacters(in: .whitespaces) ?? ""
        return kind.isEmpty ? "Sub-agent" : kind
    }

    /// Elapsed time like the sidebar age column: "now / 5m / 3h".
    func elapsedString(now: Date = Date()) -> String {
        guard startedAtUnixMs > 0 else { return "" }
        let seconds = max(0, now.timeIntervalSince1970 - TimeInterval(startedAtUnixMs) / 1000)
        if seconds < 60 { return "now" }
        let minutes = Int(seconds / 60)
        if minutes < 60 { return "\(minutes)m" }
        let hours = minutes / 60
        if hours < 24 { return "\(hours)h" }
        return "\(hours / 24)d"
    }
}

/// Nesting inputs for the pooled workspace-swipe page, which renders a
/// neighbor scope's rows outside the live tree (SidebarListContentBuilder).
/// Same rules as the live sidebar so the swipe commit never re-lays rows.
@MainActor
struct SubagentPageNesting {
    let nesting: SubagentNesting
    let sessionsByID: [String: SessionEntry]
    let selectedSessionID: String?
    private let collapsedParentIDs: Set<String>

    static let none = SubagentPageNesting(
        nesting: .empty, sessionsByID: [:], selectedSessionID: nil, collapsedParentIDs: []
    )

    private init(
        nesting: SubagentNesting,
        sessionsByID: [String: SessionEntry],
        selectedSessionID: String?,
        collapsedParentIDs: Set<String>
    ) {
        self.nesting = nesting
        self.sessionsByID = sessionsByID
        self.selectedSessionID = selectedSessionID
        self.collapsedParentIDs = collapsedParentIDs
    }

    init(
        sessionsByID: [String: SessionEntry],
        hiddenSessionIDs: Set<String>,
        selectedSessionID: String?,
        preferences: SubagentSidebarPreferences
    ) {
        self.init(
            nesting: SubagentNesting.build(
                sessions: sessionsByID,
                unnested: preferences.unnestedChildIDs,
                hiddenSessionIDs: hiddenSessionIDs
            ),
            sessionsByID: sessionsByID,
            selectedSessionID: selectedSessionID,
            collapsedParentIDs: preferences.collapsedParentIDs
        )
    }

    func isCollapsed(_ parentID: String) -> Bool {
        collapsedParentIDs.contains(parentID)
    }

    func presentation(_ sessionID: String) -> SubagentParentPresentation? {
        SubagentParentPresentation.make(
            parentID: sessionID,
            nesting: nesting,
            sessionsByID: sessionsByID,
            isCollapsed: isCollapsed(sessionID)
        )
    }
}

extension SubagentParentPresentation {
    /// Shared by the live sidebar (`UnpeelStore`) and the pooled page.
    static func make(
        parentID: String,
        nesting: SubagentNesting,
        sessionsByID: [String: SessionEntry],
        isCollapsed: Bool
    ) -> SubagentParentPresentation? {
        let spawned = nesting.children(of: parentID)
        let inProcess = sessionsByID[parentID]?.inProcessAgents ?? []
        guard !spawned.isEmpty || !inProcess.isEmpty else { return nil }
        let hidden = isCollapsed
            ? nesting.descendants(of: parentID).compactMap { sessionsByID[$0] }
            : []
        let hiddenInProcess = isCollapsed
            && (!inProcess.isEmpty || hidden.contains { !$0.inProcessAgents.isEmpty })
        return SubagentParentPresentation(
            childCount: spawned.count + inProcess.count,
            isCollapsed: isCollapsed,
            childNeedsAttention: hidden.contains { $0.status == .attention },
            childIsBusy: hiddenInProcess
                || hidden.contains { $0.status == .busy || $0.status == .starting }
        )
    }
}
