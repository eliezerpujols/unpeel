# Floating mascot (Mac)

While Unpeel is in the background, the 13×13 pixel mascot (the bundled
`MascotFrame0…3.png`) sits on the desktop. Hover it to see what agents are
doing. Click it to bring Unpeel back. Settings ▸ Appearance ▸ Window ▸
**Show mascot when Unpeel is in the background** turns it on and off. It is
on by default and stored per Mac (`AppDefaults.machine`, key
`mascot_show_in_background`), like Keep on Top.

Code: `Mascot.swift` holds the pure rules, `MascotController.swift` the state
machine, and `MascotPanel.swift` the AppKit panels, hover card and settings
row. Tests: `MascotTests`. Offscreen renders: `MascotSnapshotHarnessTests`
(opt-in with `UNPEEL_MASCOT_SNAPSHOT_DIR` and a private `UNPEEL_HOME`).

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

The mascot and its hover card are borderless `.nonactivatingPanel` panels
that can never become key or main. They sit at `.floating` level with
`[.canJoinAllSpaces, .fullScreenAuxiliary, .stationary, .ignoresCycle]` and
`hidesOnDeactivate = false`. Showing, hovering, dragging and clicking never
take focus from the app the user is in. Hover uses `.activeAlways` tracking
areas.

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

## Hover card

After a 0.35 s hover, a card opens beside the mascot. It goes on the side
facing the screen's center, flips when that side has no room, and is clamped
on screen.

Rows follow the activity dropdown's order: blocked ("Needs you"), then
working, then finished and unread. Each row shows the agent icon, title, and
either the latest alert or the project, plus its state. Rows are named by
workspace when they span more than one. The card shows at most 5 rows, then
"+N more". With nothing active it shows "All quiet. No agents working."

Clicking a row calls `openActivitySession`, which shows the window and
rescopes to that row's workspace.

Clicking the mascot or a row brings Unpeel to the user, never the user to
Unpeel. The window joins the desktop (Space) the user is on instead of
switching desktops (`showMainWindowOnActiveSpace`). When it is on another
display, it moves to the display under the pointer, centered and keeping its
size (shrunk to fit). A full-screen window keeps its own Space and is just
shown. The card stays open while it is hovered
and closes 0.3 s after the pointer leaves both panels.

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
- A click brings back the holder's window, which then rescopes to the
  Session's workspace.
