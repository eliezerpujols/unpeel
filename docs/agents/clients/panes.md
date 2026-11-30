# Pane Layouts

> Status (2026-11-29): a pane group is a **main pane plus a tabbed side
> panel**. The selected Session is always the main pane on the left; the
> group's other panes are tabs in a side panel on the right, one visible at a
> time. There is no down (vertical) split. The durable form is still the v2
> split tree, constrained to one shape (see [Side panel shape](#side-panel-shape)),
> so the file, the mobile summary and the Host's self-context reader keep
> working. (2026-08-24 to 2026-11-29 the model was a free recursive split
> tree with mixed horizontal/vertical splits; saved trees of that era
> migrate on read.)
> Native is a client of `<controllerHome>/pane-layouts.json`
> `windows["main"][scopeID]`, conformance-tested against
> `protocol/pane-layout-operations-v1.json` — the normative operation
> contract. `windowID` remains the future native tear-out key. Transient
> focus, zoom, drop highlight, and launchers stay process-local. (Before
> 2026-09-03 the interactive terminal UI held its own Rust client of the same
> contract; that client was removed with the TUI, but the contract and file
> format are unchanged.) Mobile bootstrap carries only an optional sidebar summary:
> each group's representative Session and ordered Session members, never its
> geometry or transient state.

## Vocabulary

- **Main pane**: the group's representative Session, always on the left.
- **Side panel**: the right-hand area holding the group's **tabs**; one tab
  is visible (the *active tab*). It can be hidden without closing it.
- **New Side Panel Tab** (⌘D) opens a new-tab picker in the side panel;
  dropping a Session on the side panel (or the content's right edge, or the
  main pane's right half) adds it as a tab.
- **Close Tab** (the tab's ×) and **Close Side Panel** are presentation
  verbs: the Session keeps running and reappears as its own sidebar row.
- Do not assign elevated semantics to any pane beyond this presentation:
  main and tab have no lifecycle, authorization, or Host meaning.

### Shortcuts

| Chord | Command |
| --- | --- |
| ⌘D | New Side Panel Tab (selects an already-open picker instead of adding a second) |
| ⌘J | Hide / Show Side Panel |
| ⌃Tab / ⌃⇧Tab | Next / Previous side panel tab (wraps; showing a hidden panel) |
| ⌥⌘← / ⌥⌘→ | Focus the main pane / the active tab |
| ⇧⌘↩ | Expand the focused pane; again, Show Side by Side (the Session menu item retitles itself) |
| — | Close Side Panel (Session menu, pane ⋯ menu) |
| ⌘W | Unchanged: the focused Session's lifecycle close (see below) |

⌃Tab is free because Unpeel clears libghostty's keybinds, so the terminal
never claims it. Split Pane Down (⌘⇧D), Focus Pane Up/Down and Equalize
Splits were removed with the down split.

## Ownership and model

`PaneLayoutState.swift` is the transport-neutral value model; the interactive
terminal UI's now-removed `panes` module was its Rust twin. **The shared fixture
`protocol/pane-layout-operations-v1.json` is the normative contract** — its
`contract` notes define every operation's semantics, the durable schema, the
v1→v2 migration, equalize weights, and spatial navigation. Both
implementations run every fixture case in their unit-test suites
(`PaneLayoutOperationsConformanceTests.swift`, the panes module's
`conformance` test). Change the fixture first; a semantics change that lands
in only one implementation fails that side's suite.

Model essentials:

- `PaneNode = leaf(Pane) | split(direction, ratio, left, right)` — a binary
  tree per group. Ratio is the left/top child's share, clamped to
  **[0.1, 0.9]**. A vertical split's *left* child is the *top* pane. The app
  only ever produces the side panel shape below; the general tree stays as
  the file format and the input to migration.
- `Pane` has a stable UUID id and content: a Session id or a transient
  launcher. Pane ids remain stable when a launcher binds to its new Session.
- The launcher (`SessionLauncherView`) is the app's search field
  (`AppSearchField`, shared with Settings ▸ Agents / Plugins) over a tile
  grid. With no query the tiles are Terminal, Files (when the pane can show
  it) and **Agent**, whose menu lists every enabled agent preset with its
  logo (the scope's display projection), then Manage Agents…. Typing
  reveals matching agents as tiles, best match first ("cod" → Codex), so
  keyboard-only launching works. Columns adapt to width (`LauncherGrid`,
  132pt minimum tile). Tiles rest on the search field's fill; hovered or
  selected they wear the sidebar's selected-row chip (`SelectionChipPaint`).
  In a pane, focus starts in the search; arrows move across the grid
  (left/right wrap across rows, up/down by row), Return launches or opens
  the Agent menu, Escape cancels the pane.
- `PaneGroup` has a stable id, the tree root, and one `representativePaneID`
  used to carry the collapsed sidebar row. The representative is a
  presentation anchor only — no special lifecycle, authorization, or Host
  meaning. Promotion picks the first session leaf in **preorder** (left-first
  traversal), which is also the sidebar enumeration order and the cap-trim
  order.
- A Session appears at most once within one layout state; a group holds up to
  **8 session leaves** (`maximumSessionLeafCount`). Session ids may collide
  across Hosts because window and scope identify the layout first.
- Inserting splits the target leaf 50/50 (left/up edges put the new leaf on
  the left/top side). A group-edge insert splits the root and gives the new
  leaf `1/(leafCount+1)`. Detaching collapses the parent split into the
  surviving sibling, so single-child splits never exist; a group dissolves
  below 2 session leaves (unless 1 session + a live launcher).
- **Equalize** sets each split's ratio by direction-aware leaf weights
  (Ghostty's algorithm). **Swap** exchanges two leaves' positions. **Resize**
  addresses a split by path (`[left|right]*` from the root).
- Opening a transient launcher snapshots the group's tree
  (`preLauncherRoot`). Canceling restores it exactly; binding, resizing,
  swapping, equalizing, or inserting a session makes the visible geometry
  durable instead.
- **Spatial focus navigation** (left/right/up/down) is a pure query over the
  tree's artificial grid dimensions — never over rendered pixels — so both
  frontends always agree on the neighbor. For a side panel group the app
  narrows it to main ↔ active tab (⌥⌘←/→).

### Side panel shape

A side panel group is a v2 tree in one constrained shape plus two additive
optional group fields:

```text
root = split(horizontal, mainShare, leaf(main), tabChain(t1 … tn))
tabChain(t)        = leaf(t)
tabChain(t1 … tn)  = split(horizontal, 1/n, leaf(t1), tabChain(t2 … tn))
activeTabPaneID    = the visible tab (its presence marks a side panel group)
sidePanelHidden    = true while the panel is collapsed (written only when true)
```

`main` is the representative pane. `mainShare` is the root ratio — the
divider the user drags; the last dragged width is remembered
(`panes.sidePanel.mainShare` in AppDefaults) and applied to the next new
panel. Tab order is the chain's preorder.

Why this shape and not a new schema: the layout stays **version 2**, so an
older build, the Host's `pane_context` reader and mobile bootstrap all still
parse it (an older reader just sees the tabs as columns), and the fixture's
existing operations keep their meaning. A new `version 3` would have made
every older reader fail closed.

`normalizeSideTabs` (run after every controller mutation and on every load)
rewrites any group into this shape:

- **main** = the root's left leaf when the group is already a side panel
  group (so a swap can move main), otherwise the representative;
- **tabs** = every other leaf, in preorder for a side panel group and in
  **reading order** (top-to-bottom, then left-to-right by the leaf's slot in
  the tree's grid; preorder breaks ties) when migrating a free-form tree;
- **mainShare** = the root ratio when main is already the root's left child
  of a horizontal root, else 0.5;
- the active tab survives if it is still a tab, else the first tab.
  It is idempotent and never drops or duplicates a Session.

So a saved down split `[A / B]` becomes main A + tab B; a 2×2 grid
`[A B / C D]` becomes main A + tabs B, C, D; an 8-leaf tree keeps all
eight. Migration happens in memory on read and is written back on the next
change. Side panel operations (all in the fixture): `insertTab`,
`insertLauncherTab`, `selectTab` (also unhides), `setSidePanelHidden`, plus
the generic ones, which re-normalize: detaching the active tab selects its
right neighbor, else its left; a generic insert or detach keeps the
pre-operation main share; swapping a tab with main moves the selection with
the slot.

`PaneLayoutController.swift` (and, before 2026-09-03, the terminal UI's own
controller) are/were clients of the same file. The Mac controller is an `@MainActor`, window-owned
`ObservableObject` publishing the current `PaneLayoutState` plus transient
presentation: the drop target (a pane edge or group edge), nonce-bearing
focus, one-shot reveal, active pane, and **zoom**. Zoom (temporarily
maximizing one pane, ⇧⌘↩) is process-local, never persisted, cleared on scope
switch, and cleared by any structural change to the zoomed group. Mutations
are copy-based transactions: a throwing or no-op mutation publishes and
persists nothing.

Durable membership and geometry are shared Controller-home state, same as
session order: writers flock `pane-layouts.json.lock` and ping
`/state-changed` (`pane-layouts`) so the other UI re-reads. Never put pane
membership in a Host capability, Session manifest, or Host operation. The
deliberate presentation-only exception is mobile bootstrap's optional
`paneGroups` projection: stable group id, representative Session id, and
ordered Session ids. It is additive, may be absent (which means render the
ordinary flat Session list), and excludes tree geometry, focus, zoom, drop
state, and launchers.

### Narrow windows

When the window's main pane area is narrower than 880 pt (two columns of
about 80 terminal columns each, `SidePanelFit.minimumWidth`), a shown side panel shows
the expanded view instead of two cramped columns: one full-width pane with
the whole tab strip (main first, without a close button, then the side
tabs), showing the focused pane (the main pane unless a side tab has focus).
Selecting a tab or ⌃Tab switches the pane shown. Collapse is disabled with
the tooltip "Widen the window to show side by side", and ⇧⌘↩ and the menu's
Show Side by Side do nothing. Widening past 904 pt (24 pt of hysteresis, so
a live resize never flickers) returns to side by side at the remembered main
share, unless the user had expanded manually, which stays expanded. A
hidden side panel is never forced. This is process-local view state
(`PaneLayoutController.paneAreaTooNarrow`, read through the store's
effective `zoomedTerminalPane`); the saved layout and its main share never
change.

The width is one fact per window, measured by the main area's pane
container whether or not a panel is open (never by the project sidebar's
panes, and a zero-width layout pass keeps the last answer). A panel opened
in a narrow window (⌘D, +, a drop) is therefore expanded from its first
frame, and the tab just opened is focused when it is added, so the
expanded view shows that tab rather than main. Before this, a new panel
rendered side by side for a frame and then expanded on main: the panel
seemed to open and close at once.

The pane container's lifecycle handlers sit on one stable `ZStack`, not a
`Group` (a `Group` gives each branch its own copy, so switching to the
expanded view in the same update dropped that update's `onChange`), and
the presented-panes `onChange` resolves the group it is showing from its
new value: SwiftUI may run the action with the previous view value (a solo
container that just became a group), which used to clear the active pane
and skip the new tab's reveal.

Every open, close, hide, show, force, unforce, zoom and layout reload logs
its reason under subsystem `com.unpeel`, category `side-panel`:

```sh
/usr/bin/log show --last 10m --info --predicate 'subsystem == "com.unpeel" && category == "side-panel"'
```

## Persistence and scope

Durable state lives at:

```text
<controllerHome>/pane-layouts.json
```

The versioned envelope is keyed in this order:

```text
windows[windowID][scopeID] = DurablePaneLayout
```

`DurablePaneLayout` is **version 2**: stable group ids, the representative,
the optional `activeTabPaneID` / `sidePanelHidden`, and the tree as nested
`{"pane":{"id","sessionID"}}` /
`{"split":{"direction","ratio","left","right"}}` nodes (exact key spellings
are normative — the v1 era had a Swift/Rust casing mismatch that broke
cross-frontend reads; v2 pins them). It deliberately removes launcher and
Files panes — including from the pre-launcher snapshot it encodes while a
picker is open — re-normalizes side panel groups after stripping them (a
stripped active tab falls back to the nearest surviving tab before it, else
the first), and omits any group with fewer than two session leaves. (Files
tabs persist in the Mac-only companion file next to it.)

**Version-1 flat layouts migrate on read** (both frontends, both legacy key
spellings): the pane list folds into a right-leaning horizontal chain with
ratios derived from the old fractions. Writes are always v2. Unknown future
versions fail closed: the Controller keeps the live in-memory layout but
refuses to rewrite the file, and never discards unknown sibling window/scope
state. Scope switches retain live state for the process even when a
persistence write could not complete.

`controllerHome` is the Controller process's home. It is never replaced with
a selected local workspace's `UNPEEL_HOME`, a paired/SSH Host path, or a
Session directory. Switching Host scope clears drop/focus/reveal/active/zoom
state and restores only the current `windowID` + `scopeID` slot.
Reconciliation must use eligible Session ids from that selected scope, never
the local Host's background scan.

## Rendering and Host boundary

The desktop Controller (`TerminalPaneContainer`) renders a side panel group
as an HStack: the main pane, the 8pt gap-divider (live drags are local view
state and commit one ratio on release, which is also remembered as the next
panel's width), and the side panel. The side panel's header is
`SidePanelTabStrip`: one chip per tab with the runtime's `ToolIconView` art
(or the Files mark) and its title, the active chip on the sidebar's
`SelectionChipPaint` with its close ×, which also appears on hover, a + for a
new tab, then the active tab's presence, ⋯ menu, expand, and hide buttons.
A new-tab picker has no ⋯ menu (nothing in it applies before a Session
exists); session and Files tabs keep it. Chips share the row by
water-filling (`SidePanelTabRowLayout`) and the active chip keeps a readable
floor, so no tab scrolls out of view. Minimum widths: main 300pt, side
panel 260pt.

**Expanded view.** Expand (⇧⌘↩, or the strip's expand button) fills the
area with one pane — a side tab, or the main pane — and keeps the full tab
strip on it, with the **main Session as the first tab** (its own runtime
mark and title, no close ×: `SidePanelTab.mainTab`, and
`UnpeelStore.closeSideTab` refuses the main pane). Clicking a tab switches
the expanded pane in place (`selectExpandedPane`; a side tab also becomes
the panel's selected tab). Where expand sat, a collapse button ("Show side
by side", ⇧⌘↩ again, `collapseExpandedPane`) returns to main on the left and
the panel on the right at its remembered width, the tab last shown still
selected; collapsing also shows a panel that was hidden. The hide button is
not shown while expanded. Expansion is the process-local zoom state
(`PaneLayoutController.zoomedPane`), so nothing about it is persisted.

**Only the active tab is mounted.** The other tabs' terminals stay alive in
`SurfaceCache` — `RootView` adds every Session of the shown group to the
prune-protected set — so switching tabs reattaches a warm surface with no
relaunch and no blank frame. The tab is keyed by its pane id, so binding a
picker to its new Session never remounts the panel.

A new tab is the compact `SessionLauncherView` titled "New tab": Terminal,
Files (when the scope's folders are on this Mac), Side chat and the Agent
menu; Plugin presets stay hidden as everywhere else. Choosing one binds that
tab.

**Side chat** (`SideChat.swift`) starts an agent in the new tab to ask
questions or make follow-up requests about the main Session. The tile shows
only in the side panel's picker, where a main Session exists, never on the
full-page launcher. It uses the main Session's own agent preset when that
preset is still enabled, otherwise the first enabled agent; with no agent at
all the tile is disabled ("Add an agent in Settings ▸ Agents"). The launch is
the ordinary pane launch (`session.create` with the preset id, so the Host
runs the stored command exactly as typed, in every scope); the tab is then
renamed "Side chat · ‹main title›" through the normal rename, so the user can
rename it again. The starter prompt is input after launch, never part of the
command or any provider config:

> This is a side chat about the Unpeel session "‹main title›" (session id
> ‹id›). I'll use it for questions and follow-up requests about that
> session. When I ask about it, read it with the Unpeel sessions tools (for
> example read its screen or transcript). Don't type into that session or
> change anything in it unless I ask you to.

It is sent as soon as the Host reports the agent ready: activity `idle` or
`done` whose `activitySource` is `program`, `hooks` or `screen`. The check
runs against the current state when the tab binds (an agent that reported
idle before that gets the prompt at once) and again on every Host snapshot
(the idle edge; `RemoteHostRuntime.sessionRenderEqual` compares
`activitySource`, so a change of source alone is published). The native
bridge's typed summary (`remote_session_backend::RemoteSessionSummary`)
carries `activitySource` through to Swift, and while a prompt waits the
`SideChatCoordinator` refreshes the Host snapshot every 0.25 s instead of
the normal 2 s, so the prompt follows the agent's idle report within a few
hundred milliseconds (`SideChatHostIntegrationTests` measures this against a
real `unpeel serve`). Each step logs under subsystem `com.unpeel`, category
`side-chat` (queue, every evaluate decision, the request, the write result):
`/usr/bin/log show --last 5m --predicate 'subsystem == "com.unpeel" && category == "side-chat"' --info`. A fresh row
with no report yet (`none`) is not ready. The prompt is written straight to
the tab's session input through its terminal surface (`ghostty_surface_text`,
`SideChatInput`), which adds the bracketed-paste markers (`ESC[200~` …
`ESC[201~`) only while the agent has bracketed paste (mode 2004) on and sends
plain text otherwise; locally the bytes go to the attached PTY, on a paired
or SSH Host through `session.input.write`. The pasteboard is never used.
Return follows 0.2 s later. Not ready within 10 s: the prompt is sent anyway,
with Return, unless the agent is blocked on a trust or select menu, in which
case it waits until the menu is gone. If the agent has not turned working
2 s after Return and its input line still shows the prompt (a screen check
of the pane), Return is pressed once more, never again. Writes from the side
chat into the main Session still follow Settings ▸ Permissions.

Closing the last tab dissolves the group (the panel disappears); hiding
keeps the tabs and their Sessions in the group. The main header shows
**Open Side Panel** (⌘D) when there is no panel, or **Show Side Panel**
(⌘J) when it is hidden.

Clicking a member's row in the sidebar (or any focus request for a tab that
is not visible) selects that tab first, then focuses it.

Pointer focus is routed by `TerminalPaneWindow.sendEvent` to the frontmost
local or remote terminal mount, before forwarding the original mouse press
to AppKit. Mount `hitTest` methods must remain read-only: AppKit also calls
them during SwiftUI layout and workspace replacement while `currentEvent`
still contains an earlier click. Activating a pane there publishes inside
the view update and can repeatedly invalidate the UI during fast switches.

Multi-pane views work in every Host scope:

- this Controller's local Sessions use retained `SurfaceCache` terminals;
- loopback-workspace, paired, and SSH scopes use runtime-owned in-memory
  Ghostty panes with independent output cursor and resize state per visible
  Session; and
- remote panes never launch a local `unpeel-attach` or local hosted Session.

Dragging a Session over the content has **one target: add it as a side
panel tab**. It lights up over the content's right-edge band, anywhere over
the side panel, or over the main pane's right half; the main pane's left half
and every top/bottom edge are inert. The preview takes the side panel's
footprint (the visible panel's width, else the remembered width). Dragging
works in every scope. When the current project's right sidebar is empty, dragging any
eligible Session or pane — including the ordinary solo pane — onto its
distinct green top-trailing Pin square files that Session into the project
Sidebar group and detaches it from the pane layout when it belonged to a
split. The square appears in a quiet armed state as soon as that empty-sidebar
drag starts. On hover it strengthens and morphs into the exact full-height
pane footprint produced by that root project's persisted sidebar width; the
expanded footprint remains the sticky hit area, its centered Pin glyph leans
toward the pointer, and the dragged card remains cursor-locked. Once open,
the panel's real pane frames remain the insertion targets. A sidebar
mouse-down still selects immediately for fast ordinary
navigation; once that press crosses the drag threshold, native restores the
terminal that was selected before the press so it remains the pane receiving
the dragged Session. (Historical gap, moot since the TUI's removal 2026-09-03: its remote-Host
scope had 4-edge drag/drop parity but not the `\`/`z`/`=`/alt-nav keyboard
verbs, because its navigation path would have called `mark_read`, a
local-marker write the remote-scope purity rule forbids.) The menu-driven empty pane launcher remains local-only because
choosing a preset creates a Session; remote preset creation needs its own
Host-routed binding and must never fall back to a local spawn.

Pane-layout operations do not mutate Host organization or lifecycle.
**Close Tab** and **Close Side Panel** must not move a Session between
projects/groups, stop it, restart it, or close it. The Host-backed
Sessions continue independently and their ordinary sidebar rows reappear when
the view no longer collapses them under its representative row.

⌘W is intentionally a Session lifecycle command, not a pane-layout verb. Like
Ghostty's active-surface close, it targets the focused pane (including a solo
terminal): an empty launcher detaches immediately, a plain/non-resumable
terminal stops and removes immediately, and a live resumable agent asks before
it is stopped. Its row stays in the sidebar's stopped section, ready to
Resume; an already-stopped resumable row asks before it is removed.
**Close Tab** remains the non-lifecycle alternative.
The collapsed row's busy spinner aggregates every member Session; the
representative is only the row anchor, so activity in another pane must remain
visible in the sidebar.

Host-side Sessions MCP does not own or expose the full Controller pane tree.
There is no `panes`/`list_panes` action, Session-list `split_with`, inspect
`split_role`, or pane mutation, and no Host protocol capability is required
for panes. The narrow read-only exception is agent self-context:
`sessions.current` and `apps.context` re-read this Host's own
`windows["main"]["local"]` durable tree and return only the caller's direct
neighbors. For a side panel group (`pane_context.rs`) the main pane's right
neighbor is the active tab and every tab's left neighbor is the main pane; a
hidden panel has no neighbors and there is never an up/down neighbor. Older
free-form trees still answer left/right/up/down. Each neighbor is classified as terminal, agent,
or Unpeel App and carries the ordinary Session id needed for an open read.
They expose no pane ids, ratios, pixel geometry, focus, zoom, or transient
visibility. A remote Controller's arrangement is not inferred from Host state;
that needs an explicit future protocol projection. A Mac frontend serving
mobile bootstrap may expose only the sidebar projection for its `main`
window and selected scope; the phone cannot read or mutate the private split
tree or its geometry.

Unpeel App panels use one deliberate semantic seam without weakening that
boundary. `apps.open` records that an App instance is associated with its
calling Session, a `panel` target, and a monotonic reveal revision. It does not
record a side, ratio, focus, visibility, or pane id. Local native Controllers
read the trusted binding, insert the companion on their own trailing/right
edge, and retain a Controller-local receipt when the user detaches it. A repeated transport request cannot undo that dismissal; a new
intentional open advances the revision and may reveal it again. The immediate
`apps.open` receipt returns only the association and makes no layout claim.
Once a Controller has projected the binding, `apps.context` can identify
the companion Session only if it is one of the caller's direct durable
neighbors, using the narrow self-context projection above. Native and headless
Hosts publish the validated semantic envelope as additive bootstrap
`appPresentations`, so scoped and remote Controllers render the same intent;
exited companion Sessions are filtered before projection, and Controllers
never infer bindings from commands, Session roles, or pane summaries. MCP may
only attach/reveal an existing user-created App instance and cannot create or
restart the companion Session.

The phone still presents one terminal per screen. In its sidebar, a pane
group's representative Session (the main pane) keeps the ordinary main row
and the remaining members (the tabs, in tab order — the shape's preorder)
appear immediately below it, indented with a `└` marker. The bootstrap
`paneGroups` summary is unchanged.
Selecting any child opens that Session's own full-screen terminal. Malformed,
overlapping, or stale summaries fail open to the ordinary flat Session list.
This is a Controller UI choice, not a limitation of the selected Host.

## Window tear-out seam

Today `AppDelegate` creates one window and one `PaneLayoutController` with
`windowID = "main"`. Future workspace drag-out and **Open in New Window** must
move one scope and its saved layout to one destination window with its own
stable id. Initially reuse `UnpeelWorkspaceLauncher` for local workspaces; do
not invent another launch path.

The destination window remounts panes from Host-backed Session identities.
Never clone, share, or reparent live Ghostty/AppKit terminal `NSView`s between
windows. Session hosts survive the presentation handoff unchanged.
