# Session icons

Every session row shows an icon in its leading status slot. By default it is
the **agent's own icon**: the same mark the right of the row used to show
(Claude, Codex, Grok and so on). It follows the live occupant, so a plain
shell shows the terminal glyph and an App session shows its App's mark. The
user can pick a different icon from a curated set instead.

The activity signal rides on top of the icon as a small badge in its
bottom-right corner, with the same states and precedence as before:

1. the busy spinner, in the tool's color;
2. the amber attention dot (this includes a collapsed sub-agent that needs
   the user);
3. the blue unread dot.

With no activity, only the icon shows. Exited rows show no badge.

The badge cuts a round hole out of the icon rather than drawing a colored
ring. That keeps it readable on the plain sidebar, on a hover wash and on the
selection chip. In-process sub-agent rows (see [sub-agents](subagents.md))
keep their spinner and get no icon, because they are not sessions.

## The right-side agent glyph

- **Agent icon on the left:** the right glyph is hidden, so the row doesn't
  show the same mark twice. The title gets that width back.
- **Custom icon on the left:** the right glyph stays, so you can still tell
  which agent it is.
- **Pane groups:** a row that stands for several panes always keeps its
  stack of marks on the right, because it names more than one session.

The Mac and the phone follow the same rule.

## Where the icon comes from

- **Nothing is stored by default.** Creating a session writes no icon. A
  Controller draws the agent's icon from the live occupant, exactly like the
  old right-side glyph.
- **Only a user's pick is stored.** `icon.json` sits beside `title.json` in
  the session directory: `{"icon": "<name>", "source": "user", "updated_at":
  <ms>}`. It never touches the manifest.
- **Older automatic markers.** SESSION-ICONS-1 wrote a random `icon.json`
  (with no `source`) at create. Any marker without `"source": "user"` is
  automatic and reads as the agent's icon. Scans never rewrite or delete
  these files.
- **Unknown names.** A user marker naming an icon this build doesn't know
  also reads as the agent's icon. The typed bridge and the Swift model keep
  the raw name, so a newer Host's pick survives every hop.

## Changing it

Right-click a session and choose **Change Icon…**. The picker opens with
**Use agent icon** at the top, then the grid of the set, with the current
choice selected. Choosing **Use agent icon** removes the pick.

The menu item shows wherever the scope can change the icon:
- local;
- other local workspaces;
- paired and SSH Hosts that advertise both `session.icon.set` and
  `session.icon.reset`.

A Host older than protocol minor 30 stores picks without `source`, which
current Controllers read as the agent's icon, so the Mac hides the item
there.

The choice shows at once, as a pending overlay, until the Host's next
snapshot publishes it. If the Host refuses, the row reverts.

The Host verb is `POST /mobile/session-organization` with
`{"sessionID", "icon"}`, on both the worker and the native Host:
- a name from the set saves a pick (`session.icon.set`, minor 29);
- `"agent"` removes it (`session.icon.reset`, minor 30);
- anything else is a 400 and leaves the rest of the patch unapplied.

The Mac's native bridge exposes it as
`unpeel_native_bridge_remote_session_icon_set`. Without a Host, the local
fallback writes or removes the same `icon.json` and announces on the state
bus.

The phone shows the icon with the dot on top. It doesn't offer a picker.

## Wire

Session summaries from the worker and the native Host carry `icon` and
`iconSource: "user"` only for a user's pick; otherwise both fields are
absent. Both fields are additive:
- A current Controller draws the agent's icon unless `iconSource` is
  `"user"`. That includes a SESSION-ICONS-1 Host, which sent a random `icon`
  with no source.
- A SESSION-ICONS-1 Controller still draws something sane against a current
  Host: a pick as published, and its id-derived icon when the field is
  absent.

MCP `sessions list` and `inspect` include `icon` read-only: the pick's name,
or `"agent"`. Setting the icon from MCP is not exposed.

Tests pin each hop:
- Host: the `session_icon` tests (the set matches the mapping doc; only a
  user marker with a known name is a pick), the `session_ops` marker tests
  (a pick writes `source`, reset removes it, an automatic marker reads as the
  agent and is never rewritten), and
  `session_icon_survives_the_worker_summary_and_the_typed_bridge_hop`;
- typed bridge: `bootstrap_preserves_the_session_icon_for_native_controllers`
  and `set_session_icon_refuses_names_outside_the_set_before_the_wire`;
- Swift: `SessionIconCatalogTests`, `testSessionSummaryCarriesTheSessionIcon`
  and `SessionIconTests` (agent default, only user picks cross the remote
  hop, the right glyph hidden only in agent mode, badge precedence, the dot
  drawn over both kinds of icon, pick and reset through the local marker);
- iOS: `testSidebarRowsCarryTheHostSessionIcon`;
- end to end: the `mobile` PTY case (create writes no marker and publishes
  no `icon`, an automatic marker reads as the agent and stays, a pick
  publishes with `iconSource`, `"agent"` resets it, bad names are refused).

## The set

There are 37 Hugeicons, listed under **Session icons** in the
[icon mapping](hugeicons-mapping.md). They are friendly objects, chosen so
none reads as a status, agent or chrome glyph. The doc is the generator's
input. `scripts/generate-hugeicons.mjs` writes the Mac's `AppIcon.session*`
cases and the shared `UnpeelSessionIcon` SVGs the phone draws. A Rust test
fails if the doc and `SESSION_ICONS` disagree. Names are stable wire values:
append new icons, never rename or remove one. `agent` is reserved for the
reset.

Renders come from `SessionIconSnapshotHarnessTests`. Set
`UNPEEL_SESSION_ICON_SNAPSHOT_DIR` and a private `UNPEEL_HOME`.

Logs:

```sh
/usr/bin/log show --last 10m --info --predicate 'subsystem == "com.unpeel" && category == "session-icons"'
```
