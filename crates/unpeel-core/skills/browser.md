# Web pages in the Unpeel browser

## First: are you in an Unpeel session?

Run `echo "$UNPEEL_SESSION_ID"`. If it prints nothing, you are not in an
Unpeel session: ignore this skill and use your usual tools.

If it prints an id, the rest of this skill applies.

## The rule

Use the `browser` tool of the `unpeel` MCP server for every web page you
open, show, preview, check, click through or screenshot. That includes
localhost and dev servers. The shell equivalent is `unpeel browser <action>`.

Never use these instead:

- Claude in Chrome (`mcp__claude-in-chrome__*`) or Claude's built-in browser;
- Playwright, Puppeteer or a headless Chrome you start yourself;
- `open <url>`, `open -a Safari` or any other browser app;
- Codex's browser plugin or in-app browser.

The Unpeel browser is the window the user watches next to your terminal.
It's also where they leave Agentation comments for you. A page you open
anywhere else is invisible to them.

If the `browser` tool isn't in your tool list, run `unpeel mcp browser
context` in the shell. It explains why, for example browser use is Off in
the user's settings. Tell the user instead of falling back to another
browser.

## Core loop

1. `{"action":"open","url":"http://localhost:3000"}`
2. `{"action":"snapshot"}` lists the page's elements with refs like `@e1`.
3. Act by ref: `{"action":"click","target":"@e3"}`,
   `{"action":"fill","target":"@e5","text":"hello"}`.
4. Snapshot again after a navigation or a DOM change, because refs go stale.
5. `{"action":"wait","load":"networkidle"}` after anything that loads.
6. `{"action":"screenshot"}` to see the page.

Prefer refs over CSS selectors. Check `{"action":"console"}` when a page
misbehaves. Use `{"action":"tab","op":"new","url":"…","label":"admin"}`
for a second tab. `{"action":"help"}` lists every action.

## Screenshots

A screenshot is saved in this session's artifact folder, and the tool
returns its absolute path. Read that file to look at it. If the user has
turned on adding browser screenshots to the gallery, it also shows in the
session's gallery. Don't save screenshots inside the user's project.

## Agentation comments come back to you

Each page in the Unpeel browser has the Agentation toolbar. The user marks
up the page and presses **Send to session**. The comments arrive in your
terminal as a normal message: one block per comment, with the element it
points at and the user's text.

When a comment has images, its text contains `[Image #N]` tokens. Under
the comment, each token is followed by the absolute path of an image file
on this Mac. Read every image file at those paths before you act on the
comment.

After you've changed the page, reload it with `open`, check it with
`snapshot` or `screenshot`, and tell the user what changed.
