import AppKit
import XCTest
import UnpeelShared
@testable import UnpeelNative

/// SUBAGENTS-1: an agent's helper Sessions (`spawnedBy`) and in-process
/// sub-agents nest under it in the sidebar. Display only.
@MainActor
final class SubagentNestingTests: XCTestCase {
    private func entry(
        _ id: String,
        project: String = "p1",
        spawnedBy: String? = nil,
        status: SessionStatus = .idle,
        createdAt: Int64 = 1,
        agents: [RemoteBackgroundAgent]? = nil
    ) -> SessionEntry {
        var session = SessionEntry(
            id: id, projectID: project, label: id,
            command: "claude", createdAt: createdAt, status: status
        )
        session.spawnedBy = spawnedBy
        session.backgroundAgents = agents
        return session
    }

    private func byID(_ sessions: [SessionEntry]) -> [String: SessionEntry] {
        Dictionary(uniqueKeysWithValues: sessions.map { ($0.id, $0) })
    }

    // MARK: Nesting from spawned_by

    func testHelpersNestUnderTheirCreatorEvenAcrossProjects() {
        let nesting = SubagentNesting.build(sessions: byID([
            entry("parent", status: .busy),
            entry("b", spawnedBy: "parent", createdAt: 3),
            entry("a", project: "other-project", spawnedBy: "parent", createdAt: 2),
            entry("cli-made", spawnedBy: "cli"),          // `unpeel new` stamps "cli"
            entry("self", spawnedBy: "self"),
            entry("orphan", spawnedBy: "gone"),
        ]))
        XCTAssertEqual(nesting.children(of: "parent"), ["a", "b"], "spawn order, any project")
        XCTAssertEqual(nesting.nestedSessionIDs, ["a", "b"])
        XCTAssertEqual(nesting.parentByChild["a"], "parent")
    }

    func testChildrenArePromotedWhenTheParentClosesExitsOrIsHidden() {
        let child = entry("child", spawnedBy: "parent")
        // Closed: the creator is gone from the scope.
        XCTAssertTrue(SubagentNesting.build(sessions: byID([child])).nestedSessionIDs.isEmpty)
        // Exited: still listed, but no longer a live creator.
        XCTAssertTrue(SubagentNesting.build(sessions: byID([
            entry("parent", status: .exited), child,
        ])).nestedSessionIDs.isEmpty)
        // Hidden inside a pane group: its row is not drawn, so children
        // must stay visible on their own.
        XCTAssertTrue(SubagentNesting.build(
            sessions: byID([entry("parent"), child]),
            hiddenSessionIDs: ["parent"]
        ).nestedSessionIDs.isEmpty)
        // Live and shown: nested.
        XCTAssertEqual(SubagentNesting.build(sessions: byID([
            entry("parent"), child,
        ])).nestedSessionIDs, ["child"])
    }

    func testUnnestedChildrenStayFlatAndMarkTheirCreator() {
        let nesting = SubagentNesting.build(
            sessions: byID([entry("parent"), entry("a", spawnedBy: "parent"), entry("b", spawnedBy: "parent")]),
            unnested: ["a"]
        )
        XCTAssertEqual(nesting.children(of: "parent"), ["b"])
        XCTAssertEqual(nesting.parentsWithUnnestedChildren, ["parent"])
    }

    func testAppCompanionsCyclesAndDeepChainsDoNotNest() {
        var companion = entry("panel", spawnedBy: "parent")
        companion.role = "app-panel"
        let nesting = SubagentNesting.build(sessions: byID([
            entry("parent"), companion,
            entry("x", spawnedBy: "y"), entry("y", spawnedBy: "x"),
        ]))
        XCTAssertNil(nesting.parentByChild["panel"])
        XCTAssertEqual(nesting.nestedSessionIDs.intersection(["x", "y"]).count, 1, "a cycle is cut once")

        var chain = [entry("n0")]
        for level in 1...6 { chain.append(entry("n\(level)", spawnedBy: "n\(level - 1)")) }
        let deep = SubagentNesting.build(sessions: byID(chain))
        // The link past the cap is cut: n4 becomes an ordinary row (never
        // lost) and starts a fresh, shallow nest of its own helpers.
        XCTAssertEqual(deep.descendants(of: "n0"), ["n1", "n2", "n3"], "capped at \(SubagentNesting.maximumDepth)")
        XCTAssertNil(deep.parentByChild["n4"])
        XCTAssertEqual(deep.descendants(of: "n4"), ["n5", "n6"])
    }

    // MARK: Parent presentation, attention bubbling, in-process children

    func testCollapsedParentCountsChildrenAndBubblesAttention() {
        let agents = [RemoteBackgroundAgent(id: "explore", agentType: "Explore", startedAtUnixMs: 1)]
        let sessions = byID([
            entry("parent", status: .busy, agents: agents),
            entry("a", spawnedBy: "parent", status: .attention),
            entry("b", spawnedBy: "parent"),
        ])
        let nesting = SubagentNesting.build(sessions: sessions)
        let expanded = SubagentParentPresentation.make(
            parentID: "parent", nesting: nesting, sessionsByID: sessions, isCollapsed: false
        )
        XCTAssertEqual(expanded?.childCount, 3, "2 spawned + 1 in-process")
        XCTAssertEqual(expanded?.childNeedsAttention, false, "visible children carry their own dot")

        let collapsed = SubagentParentPresentation.make(
            parentID: "parent", nesting: nesting, sessionsByID: sessions, isCollapsed: true
        )
        XCTAssertEqual(collapsed?.childCount, 3)
        XCTAssertEqual(collapsed?.childNeedsAttention, true, "a hidden blocked helper bubbles up")
        XCTAssertEqual(collapsed?.childIsBusy, true)
        XCTAssertNil(SubagentParentPresentation.make(
            parentID: "b", nesting: nesting, sessionsByID: sessions, isCollapsed: false
        ))
    }

    func testInProcessAgentsShowOnlyWhileTheSessionRuns() {
        let agents = [RemoteBackgroundAgent(id: "x", startedAtUnixMs: 1)]
        XCTAssertEqual(entry("s", status: .busy, agents: agents).inProcessAgents, agents)
        XCTAssertEqual(entry("s", status: .exited, agents: agents).inProcessAgents, [])
        XCTAssertEqual(agents[0].displayName, "Sub-agent")
        XCTAssertEqual(
            RemoteBackgroundAgent(id: "y", agentType: "Explore", startedAtUnixMs: 0).displayName,
            "Explore"
        )
        let started = RemoteBackgroundAgent(id: "z", startedAtUnixMs: 1_000_000)
        XCTAssertEqual(started.elapsedString(now: Date(timeIntervalSince1970: 1_000 + 300)), "5m")
    }

    // MARK: Wire → SessionEntry

    func testRemoteSummaryCarriesNestingIntoTheSidebarEntry() {
        let summary = RemoteSessionSummary(
            id: "child", projectID: "p", title: "Helper", command: "codex",
            createdAtUnixMs: 1, status: .running, activity: .working,
            spawnedBy: "parent",
            backgroundAgents: [RemoteBackgroundAgent(id: "a", agentType: "Plan", startedAtUnixMs: 5)]
        )
        let entry = UnpeelStore.sessionEntry(fromRemote: summary)
        XCTAssertEqual(entry.spawnedBy, "parent")
        XCTAssertEqual(entry.inProcessAgents.map(\.agentType), ["Plan"])
        let plain = UnpeelStore.sessionEntry(fromRemote: RemoteSessionSummary(
            id: "s", projectID: "p", title: "t", command: "c",
            createdAtUnixMs: 1, status: .running, activity: .idle
        ))
        XCTAssertNil(plain.spawnedBy)
        XCTAssertNil(plain.backgroundAgents)
    }

    // MARK: Persistence

    func testCollapseAndShowSeparatelyPersistPerSession() throws {
        let suite = "subagents-test-\(UUID().uuidString)"
        let defaults = try XCTUnwrap(UserDefaults(suiteName: suite))
        defer { defaults.removePersistentDomain(forName: suite) }
        let first = SubagentSidebarPreferences(defaults: defaults)
        first.setCollapsed(true, parentID: "parent")
        first.setUnnested(true, childID: "child")
        let reopened = SubagentSidebarPreferences(defaults: defaults)
        XCTAssertTrue(reopened.isCollapsed("parent"))
        XCTAssertFalse(reopened.isCollapsed("other"))
        XCTAssertEqual(reopened.unnestedChildIDs, ["child"])
        reopened.setCollapsed(false, parentID: "parent")
        XCTAssertFalse(SubagentSidebarPreferences(defaults: defaults).isCollapsed("parent"))
    }

    func testReleasingADraggedChildOverTheListUnnests() {
        XCTAssertTrue(SidebarSessionDragController.releaseUnnestsSubagent(releaseX: 40, listWidth: 260))
        XCTAssertFalse(SidebarSessionDragController.releaseUnnestsSubagent(releaseX: -5, listWidth: 260))
        XCTAssertFalse(SidebarSessionDragController.releaseUnnestsSubagent(releaseX: 300, listWidth: 260))
    }

    // MARK: Store integration (private UNPEEL_HOME)

    private func makeStore(_ sessions: [SessionEntry]) throws -> UnpeelStore {
        let env = ProcessInfo.processInfo.environment
        guard let home = env["UNPEEL_HOME"], !home.isEmpty,
              !home.hasPrefix(NSHomeDirectory() + "/.unpeel") else {
            throw XCTSkip("Sub-agent store tests need a private UNPEEL_HOME")
        }
        _ = NSApplication.shared
        XCTAssertTrue(Keychain.current is InMemoryKeychainBackend)
        let store = UnpeelStore(deferInitialScan: true)
        let projects = ["p1", "p2"].map {
            Project(
                id: $0, name: $0, path: home,
                parentProjectID: nil, sortOrder: nil, isFolder: nil,
                worktreeBranch: nil, workspacesEnabled: nil, mcpBlocked: nil
            )
        }
        store.setSessionsForTesting(projects: projects, sessions: sessions, selectedSessionID: sessions.first?.id)
        for session in sessions {
            store.subagentPreferences.setCollapsed(false, parentID: session.id)
            store.subagentPreferences.setUnnested(false, childID: session.id)
        }
        return store
    }

    func testStoreNestsAndCollapsedParentsKeepTheSelectedChildVisible() throws {
        let store = try makeStore([
            entry("parent", status: .busy),
            entry("a", project: "p2", spawnedBy: "parent", createdAt: 2),
            entry("b", spawnedBy: "parent", createdAt: 3),
        ])
        let nesting = store.subagentNesting
        XCTAssertEqual(nesting.children(of: "parent"), ["a", "b"])
        XCTAssertEqual(store.visibleSubagentChildren(of: "parent", in: nesting).map(\.id), ["a", "b"])

        store.toggleSubagentsCollapsed("parent")
        store.selectedSessionID = "parent"
        XCTAssertEqual(store.visibleSubagentChildren(of: "parent", in: store.subagentNesting).map(\.id), [])
        store.selectedSessionID = "b"
        XCTAssertEqual(
            store.visibleSubagentChildren(of: "parent", in: store.subagentNesting).map(\.id), ["b"],
            "selection is never hidden by a collapse"
        )
        store.toggleSubagentsCollapsed("parent")

        store.unnestSubagent("a")
        XCTAssertEqual(store.subagentNesting.children(of: "parent"), ["b"])
        XCTAssertTrue(store.subagentNesting.parentsWithUnnestedChildren.contains("parent"))
        store.renestSubagents(of: "parent")
        XCTAssertEqual(store.subagentNesting.children(of: "parent"), ["a", "b"])
    }

    /// Nesting is presentation: collapsing, un-nesting and re-nesting never
    /// change any Session's Agent access role or whether it can be granted.
    func testAccessIsUnchangedByNesting() throws {
        let store = try makeStore([
            entry("parent", status: .busy),
            entry("child", spawnedBy: "parent"),
        ])
        func access() -> [String] {
            ["parent", "child"].map {
                "\($0):\(store.agentAccessRole(for: $0)):\(store.canSetAgentAccess($0))"
            }
        }
        let before = access()
        XCTAssertFalse(store.subagentNesting.nestedSessionIDs.isEmpty)
        store.toggleSubagentsCollapsed("parent")
        XCTAssertEqual(access(), before)
        store.unnestSubagent("child")
        XCTAssertEqual(access(), before)
        store.renestSubagents(of: "parent")
        store.toggleSubagentsCollapsed("parent")
        XCTAssertEqual(access(), before)
    }
}
