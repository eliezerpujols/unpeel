# Session icons

Every session has an icon. The sidebar draws it in the row's leading status
slot, where the activity dot used to sit alone. The activity signal now rides
on top of the icon as a small badge in its bottom-right corner, with the same
states and precedence as before:

1. the busy spinner, in the tool's color;
2. the amber attention dot (this includes a collapsed sub-agent that needs
   the user);
3. the blue unread dot.

With no activity, only the icon shows. Exited rows show no badge.

The badge cuts a round hole out of the icon rather than drawing a colored
ring. That keeps it readable on the plain sidebar, on a hover wash and on the
selection chip. The agent glyph on the right of the row (Claude, Codex and so
on) is unchanged. In-process sub-agent rows (see [sub-agents](subagents.md))
keep their spinner and get no icon, because they are not sessions.

## Where the icon comes from

- **Picked on the Host at create.** Every launch goes through
  `session_host::write_launch_file`. When the session directory has no
  `launch.json`, `manifest.json` or `icon.json` yet, the Host writes
  `icon.json` with a random icon from the curated set
  (`session_icon::random_icon`). That covers the sidebar, a new tab, side chat,
  `sessions create` over MCP, the CLI and the phone. A restart or resume keeps
  the icon it has.
- **Stored like the title.** `icon.json` is the shared-contract marker beside
  `title.json`: `{"icon": "<name>", "updated_at": <ms>}`. It never touches the
  manifest.
- **Older sessions.** A session with no marker resolves to a stable icon
  derived from its id: FNV-1a (32-bit) over the id's UTF-8 bytes, modulo the
  set size (`session_icon::fallback_icon`, mirrored by
  `UnpeelSessionIcon.fallback`). Scans never write the marker. Known-answer
  vectors pin the Rust and Swift implementations together.
- **Unknown names fall back.** A stored or published name outside this build's
  set resolves to the id fallback. The typed bridge and the Swift model keep
  the raw name, so a newer Host's icon survives every hop.

## Changing it

Right-click a session and choose **Change Icon…** to open a grid of the set,
with the current icon selected. The menu item shows wherever the scope can
change the icon:
- local;
- other local workspaces;
- paired and SSH Hosts that advertise `session.icon.set`.

The pick shows at once, as a pending overlay, until the Host's next snapshot
publishes it. If the Host refuses, the row reverts.

The Host verb is `POST /mobile/session-organization` with
`{"sessionID", "icon"}` (capability `session.icon.set`, protocol minor 29), on
both the worker and the native Host. A name outside the set is a 400 and
leaves the rest of the patch unapplied. The Mac's native bridge exposes it as
`unpeel_native_bridge_remote_session_icon_set`. Without a Host, the local
fallback writes the same `icon.json` and announces on the state bus.

The phone shows the icon with the dot on top. It doesn't offer a picker.

## Wire

`icon` is always present in session summaries from a current Host: the
resolved name, from both the worker and the native Host. It is additive;
older Hosts omit it and Controllers fall back by id. MCP `sessions list` and
`inspect` include `icon` read-only. Setting the icon from MCP is not exposed.

Tests pin each hop:
- Host: `session_icon` tests (the set matches the mapping doc, vectors,
  fallback, random picks), the `session_ops` marker tests, and
  `session_icon_survives_the_worker_summary_and_the_typed_bridge_hop`;
- typed bridge: `bootstrap_preserves_the_session_icon_for_native_controllers`
  and `set_session_icon_refuses_names_outside_the_set_before_the_wire`;
- Swift: `SessionIconCatalogTests`, `testSessionSummaryCarriesTheSessionIcon`
  and `SessionIconTests` (badge precedence, the dot drawn over the icon, the
  local marker write);
- iOS: `testSidebarRowsCarryTheHostSessionIcon`;
- end to end: the `mobile` PTY case (a real create picks from the set, a
  fixture shows its fallback unwritten, and the verb changes the icon and
  refuses bad names).

## The set

There are 36 Hugeicons, listed under **Session icons** in the
[icon mapping](hugeicons-mapping.md). They are friendly objects, chosen so
none reads as a status, agent or chrome glyph. The doc is the generator's
input. `scripts/generate-hugeicons.mjs` writes the Mac's `AppIcon.session*`
cases and the shared `UnpeelSessionIcon` SVGs the phone draws. A Rust test
fails if the doc and `SESSION_ICONS` disagree. Names are stable wire values:
append new icons, never rename or remove one.

Renders come from `SessionIconSnapshotHarnessTests`. Set
`UNPEEL_SESSION_ICON_SNAPSHOT_DIR` and a private `UNPEEL_HOME`.

Logs:

```sh
/usr/bin/log show --last 10m --info --predicate 'subsystem == "com.unpeel" && category == "session-icons"'
```
