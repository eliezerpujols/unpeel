# Floating mascot (Mac)

While Unpeel is in the background, the 13×13 pixel mascot (the bundled
`MascotFrame0…3.png`) sits on the desktop. Hover it to peek at what agents
are doing. Click it to open its popover, where clicking a Session opens a
mini chat with it. Settings ▸ Appearance ▸ Window ▸
**Show mascot when Unpeel is in the background** turns it on and off. It is
on by default and stored per Mac (`AppDefaults.machine`, key
`mascot_show_in_background`), like Keep on Top.

Code: `Mascot.swift` holds the pure rules, `MascotController.swift` the state
machine and the popover's model, and `MascotPanel.swift` the AppKit panels,
the popover views and the settings row. Tests: `MascotTests` and
`GlobalActivityMenuProjectionTests` (ordering). Offscreen renders:
`MascotSnapshotHarnessTests` (opt-in with `UNPEEL_MASCOT_SNAPSHOT_DIR` and a
private `UNPEEL_HOME`; `UNPEEL_MASCOT_REFERENCE` adds a side-by-side with a
reference image).

## When it shows

The mascot shows only when all of these are true:

- the setting is on;
- no Unpeel instance is the frontmost app;
- Keep on Top is off;
- this instance's main window is open and on screen.

A closed window, a minimized window and a hidden app (⌘H) all count as "no
window". The user put Unpeel away on purpose, and the Dock tile or menu bar
brings it back. The mascot fades in and out (0.18 s). Turning the setting off
hides it at once.

Every input is an event, so nothing polls:

- app activation, resignation, hide and unhide;
- `NSWorkspace` app activation and termination;
- window minimize, deminiaturize and close;
- screen parameter changes;
- Keep on Top changes and the setting;
- the activity model.

## The panels

The mascot and its popover are borderless `.nonactivatingPanel` panels at
`.floating` level with
`[.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]` and
`hidesOnDeactivate = false`. Hover uses `.activeAlways` tracking areas.

The mascot panel can never become key or main. The popover panel
(`MascotPopoverPanel`) can become key, but only when its message field takes
focus (`becomesKeyOnlyIfNeeded`, or the presenter focusing the field after a
row click). Because the panel is non-activating, Unpeel stays in the
background and the user stays on their Space: the other app remains
frontmost while its keyboard goes to the field. Showing, hovering, dragging
and clicking rows never take focus. Going back to the list or closing the
popover gives the keyboard back to the app the user was in.

The art is drawn with nearest-neighbor scaling at a whole number of device
pixels per art pixel: 39 pt at 1× and 45.5 pt at 2×. A soft shadow keeps it
readable on any wallpaper.

## Dragging and position

A press that moves 3 pt or more is a drag and never a click. On release the
mascot is clamped fully onto the visible frame of the display it overlaps
most, or the nearest display if it overlaps none.

The position is saved as a display UUID plus an offset from that display's
visible origin (`mascot_position`). If that display is gone, the same offset
is applied to the main display and then clamped. A display change re-clamps a
visible mascot.

The default position is the bottom-right of the main display, 20 pt in from
the edges of its `visibleFrame`, so it stays above the Dock.

## Animation

Host activity drives the animation, through the same `GlobalActivityMenuModel`
as the titlebar bell and the menu bar:

- **Any Session working:** the 4-frame loop at 200 ms.
- **Nothing working:** still on frame 0.
- **A Session blocked on the user:** a static attention-colored dot on the
  mascot's top-right. It stays under Reduce Motion, which otherwise freezes
  the mascot on frame 0.

The frame timer exists only while the mascot is visible and animating.

## The popover

### Opening and closing

- **Hover** peeks: the popover opens after 0.35 s and closes 0.3 s after the
  pointer leaves both the mascot and the popover.
- **Click** (not a drag) opens it at once and makes it sticky: leaving no
  longer closes it, and neither does typing.
- It closes on a **second click** of the mascot, on **Esc**, or on a **click
  outside** it. Outside clicks are watched only while it is sticky: a global
  mouse-down monitor for other apps (mouse events need no Accessibility
  permission) and a local one for Unpeel's other windows. Esc works whenever
  the popover has the keyboard. In a chat, Esc goes back to the list first.
- **Double-click** the mascot to expand.
- Dragging the mascot puts the popover away.

The popover sits beside the mascot on the side facing the screen's center,
flips when that side has no room, and is clamped on screen
(`MascotPlacement.popoverPlacement`). Its bottom sits `arrowInset` below
the mascot's middle, so the arrow points straight at a corner mascot from
the straight part of the edge. The arrow never comes closer than
`arrowInset` (the corner radius, half the arrow, and 10 pt) to the top or
bottom; when a screen edge clamps the popover, the arrow stops there, still
on the mascot.

`MascotBubbleShape` is one closed outline: it runs around the rounded card
and detours out through the arrow, so the fill, the hairline and the native
window shadow read as a single bubble.

The material is the popover window's root view, `MascotBubbleEffectView`:
an `NSVisualEffectView` with the system popover material (`.popover`),
`.behindWindow` blending and `.active` state (Unpeel is never the active app
while it shows), masked to the bubble. It sits in a non-opaque window with
a clear background, and the SwiftUI content is hosted on top of it without
a backdrop of its own. Light and dark follow the user's appearance.

### Expand

The expand button in the list header brings the window back as it was. The
one in a chat opens the window on that Session (`openActivitySession`,
switching workspace when needed). Both bring Unpeel to the user, never the
user to Unpeel: the window joins the desktop (Space) the user is on instead
of switching desktops (`showMainWindowOnActiveSpace`). When it is on another
display, it moves to the display under the pointer, centered and keeping its
size (shrunk to fit). A full-screen window keeps its own Space and is just
shown.

### The list

The list is `ActivityMenuList`, the same list and rows as the menu-bar and
titlebar popovers, with dividers between groups:

1. needs you (blocked or attention);
2. working;
3. finished and unread, with **Mark all as read**;
4. **recent**: the newest other Sessions, any state, at most
   `GlobalActivityMenuSessions.recentCap` (8). An exited Session has a
   hollow dot.

Every group covers every workspace and is sorted newest activity first. The
timestamp is `WorkspaceActivityMenuSession.activityAtMs`:

- for Host-published rows, the Host's Recent stamp `updatedAtUnixMs` (raised
  by `latestAlertAtUnixMs` and floored by creation);
- for the foreground scope, `UnpeelStore.activityRecencyMs`: `lifecycleAtMs`
  under a Host projection, else the disk scan's `sessionRecencyMs`.

Ties keep workspace order, then Session id. The same sort applies to the
menu-bar and titlebar popovers. The "recent" group is mascot-only: those
menus are activity indicators whose empty state means "nothing active", and
they already link the "All recent" page.

Rows and dividers have fixed heights, so a list that fits ends exactly
after its last row. Past 8 rows the list scrolls: it shows 8 rows and half of
the next under a fade, and the footer stays pinned below it. Scrollers use
the overlay style (`scrollerStyleOverlay`), even when the system setting or
an attached mouse would show legacy scrollers with a track. The menu-bar and
titlebar popovers share all of this. With no Sessions at all it says "No
sessions yet".

### The mini chat

Clicking a row turns the popover into that Session's chat, with a ‹ back
button. The header shows the title, `workspace › project`, the state (an
animated spinner while working, static under Reduce Motion), the agent icon
and the expand button.

The body shows the newest 12 user prompts and agent replies. They come from
the Host's transcript render (`session.transcript.markdown`, the same
Markdown as Copy transcript), parsed by
`MascotConversation.messages(fromTranscriptMarkdown:)`: `## User` and
`## Assistant` sections are kept, and `###` sections (tools, reasoning,
plans, file changes, info) are skipped. Which entries exist follows
Settings ▸ Transcripts. The transcript is read through:

- this window's Host connection, for the window's own workspace;
- the bundled Host CLI (`__transcript__ markdown`), before a local Host
  connects;
- the workspace pool's read-only connection
  (`WorkspacePool.transcriptMarkdown`), for another workspace.

A runtime without a readable transcript shows the terminal's last 20 lines
instead, when the window has that Session mounted. Otherwise it shows the
latest alert and a pointer to expand. While the Session works, the chat
re-reads every 2 s; it also re-reads when its activity changes. No timer runs
otherwise.

The message field is a plain `NSTextView`: ⏎ sends, ⇧⏎ adds a line, and Esc
goes back. A blocked Session shows a "Waiting for your answer" hint. Agent
select menus are only detected, not parsed into options, so there are no
option buttons. An exited Session has no field.

### Sending

⏎ calls `UnpeelStore.sendActivityPrompt`, which uses the side chat's input
path:

1. Reveal the Session in this window (`revealGlobalActivitySession`, which
   switches workspace when needed and never activates the app).
2. Queue a `SideChatInputRequest(.prompt)`.

The pane showing the Session then types the text straight into the session
input (`SideChatInput`; for Host-managed panes, the Host's
`session.input.write`), with bracketed paste when the program enabled it,
and presses Return 0.2 s later. Nothing goes through the pasteboard, and
nothing writes to a PTY around the app's input path. A Session that never
mounts frees the queue after 15 s. Unsent drafts are kept per Session while
the app runs.

## One mascot per Mac

Workspace instances (separate app processes) coordinate through an advisory
`flock` on `~/.unpeel/mascot-<bundle id>.lock` in the real machine home.
Only the holder shows a mascot. The kernel drops the lock when the holder
quits or crashes, so it never goes stale. A dev build and the release app
have different bundle ids, so each keeps its own mascot.

An instance takes the lease when it wants the mascot. It gives the lease up
when its window closes, and the next instance that wants the mascot takes
over on its next evaluation.

The holder's mascot covers every workspace and paired Host that its global
activity model covers: the foreground scope plus the workspace pool. That is
the same set as the bell and the menu bar.

Known limits:

- The holder evaluates Keep on Top and window visibility for its own window
  only.
- Expanding, and sending from a chat, use the holder's window, which
  rescopes to the Session's workspace.
