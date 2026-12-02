# Sub-agents in the sidebar

When an agent splits work across helpers, the helpers render **inside** its
row in the sidebar. They appear as an indented, collapsible group under a
thin vertical guide line, each helper's icon starting at its creator's label
x (the sidebar's [column rule](worktrees.md)), and the creator's row gets a hierarchy chip. This
is presentation only. It never grants, revokes or narrows any access (see
[Sessions MCP](../sessions-mcp.md)).

## What counts as a sub-agent

| Kind | Where it comes from | How it renders |
| --- | --- | --- |
| **Helper Session** | An agent runs `sessions create`, which needs the user-granted **Create & remove** role. The Host stamps `spawned_by = <caller id>` on the new manifest. | A full Session row (click, rename, stop, its own status) nested under its creator. |
| **In-process agent** | A provider's own child agents, reported by its hooks. Today only Claude Code reports them, through `SubagentStart`/`SubagentStop`, which write `background-hooks/<generation>/<agent_id>.json` ([background agents](session-activity.md#background-agents)). | A read-only row: the parent's spinner, the child's kind (Claude's `agent_type`, such as "Explore") and elapsed time. Clicking it selects the parent, whose terminal shows the work. The row disappears when the child stops. |

Other runtimes don't report in-process children. Codex, Gemini, OpenCode and
the rest have no child start/stop hooks in their runtime packages. Grok fires
turn hooks inside its children, but they are deliberately ignored. Those
runtimes show only helper Sessions. A runtime gains in-process rows by writing
the same markers from its own hook reporter.

## Rules

- **The edge is launch provenance.** Nesting follows `spawned_by`, never the
  retired lineage fields (`parent_session_id`, `session_parents`,
  `parentSessionID`). The CLI's `"cli"` stamp, a self-reference or an unknown
  id leaves a row flat.
- **Only a live, shown creator holds children.** When the creator is closed,
  exits, or is hidden inside a pane group, its children are promoted back to
  ordinary rows in their own project. They are never removed or hidden.
- **Children follow their creator across projects.** A helper whose project,
  group or worktree differs from its creator's still renders under the
  creator, because the creator is where the user expects to find it. It
  leaves its own project's list while nested. Its pin, sort and drag verbs
  keep using its own project.
- **App companions don't nest.** Sessions from `apps.open` (role
  `app-panel`, or a live App identity) are panels the agent opened, not
  helpers.
- **Bounded depth.** Nesting goes at most three levels deep. A chain past
  that, or a cycle, is cut at the deepest link: that row becomes an ordinary
  row and can still hold its own helpers.

## Interaction

- **Collapse.** The hierarchy chip on the creator's row (icon, child count
  while collapsed, disclosure chevron) toggles the group. The row's context
  menu has the same toggle. Collapse state persists per creator.
- **Attention.** A collapsed group never hides a helper that needs the user.
  The chip turns amber, and the creator's status slot shows the attention dot
  unless the creator's own spinner occupies it. A selected helper stays
  visible under a collapsed creator.
- **Un-nest.** Dragging a nested helper out and releasing it over the list,
  or choosing **Show Separately** in its context menu, makes it an ordinary
  row. The choice persists. **Nest Sub-agents** on the creator undoes it for
  all of that creator's helpers.
- Both choices are per-viewer UserDefaults overlays keyed by Session id
  (`sidebar.subagents.*`), not shared state.
- Every decision logs under `com.unpeel` / `subagents`:

  ```sh
  /usr/bin/log show --last 10m --info --predicate 'subsystem == "com.unpeel" && category == "subagents"'
  ```

## Wire

Both fields are additive and omitted when empty:

- `spawnedBy` (string) is the creator's Session id.
- `backgroundAgents` is a list of `[{id, agentType?, startedAtUnixMs}]`.

They ride every session summary: the worker's `session_summary`
(`crates/unpeel-serve/src/sessions.rs`) and the native Host's
(`controller_host.rs`). So they reach local, other local workspaces, paired
and SSH scopes, and the phone. The typed `RemoteSessionSummary` in
`remote_session_backend.rs` carries them through the native bridge. Before
this, a missing field there silently stripped `activitySource`. Tests pin each
hop:
- `subagent_nesting_survives_the_worker_summary_and_the_typed_bridge_hop`
- `bootstrap_preserves_subagent_nesting_for_native_controllers`
- the shared `testSessionSummaryCarriesSubagentNesting`
- the native `testRemoteSummaryCarriesNestingIntoTheSidebarEntry`

The pooled workspace-swipe page applies the same nesting, so the swipe never
re-lays rows. The iPhone/iPad sidebar nests helpers one level under a running
creator, always expanded, with in-process rows below them.

## Teaching agents: the `unpeel/subagents` skill

Unpeel ships a built-in skill, embedded in the Host
(`crates/unpeel-core/skills/subagents.md`). Every provider can read it through
the `skills` MCP tool (`{"action":"get","id":"unpeel/subagents"}`) or
`unpeel skills get id=unpeel/subagents`. It teaches the full loop:
1. `create` with a preset and a `label`;
2. `agents wait` for idle, then `send_text` the task;
3. `agents wait` for idle, then `read_transcript`;
4. `close`.

It also tells the agent the user must grant **Create & remove**, either for
one session (sidebar ▸ Agent access) or for every new session (Settings ▸
Permissions ▸ New sessions get, `mcp_default_access`), and that with
[full permissions](../sessions-mcp.md#launch-agents-with-full-permissions)
on, helpers start without permission or trust prompts. No new MCP
verb or field was needed, because `sessions create` already takes `label`.

To see nesting:
1. Right-click the agent's session and choose **Agent access** ▸ **Create &
   remove**.
2. Ask that agent to create sub-agents.

Code: `SubagentNesting.swift` (tree, presentation, preferences),
`ProjectNodeView.subagentChildren` and `SubagentDisclosureChip` /
`SubagentActivityRow` in `Views/SidebarView.swift`, and the drag hook in
`SidebarSessionDrag.endDrag`. Tests are `SubagentNestingTests`. Renders come
from `SubagentSidebarSnapshotHarnessTests`; set
`UNPEEL_SUBAGENT_SNAPSHOT_DIR` and a private `UNPEEL_HOME`.
