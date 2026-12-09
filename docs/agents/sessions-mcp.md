<!-- Split out of the repo-root AGENTS.md (2026-08-05). The root AGENTS.md holds the map, hard rules, and invariants; this file is the full detail for its topic. -->

## Built-in Unpeel MCP server

`unpeel-host __mcp__` is one MCP server named **`unpeel`**. Do not call the
whole server “Sessions MCP” or rename it “Agents MCP”: `sessions` and `agents`
are sibling domains with different identities. A Session is the Host-owned
terminal container; an agent is a recognized runtime occurrence currently
occupying one. The other domains are `workspace`, `artifacts`, `browser`,
`computer`, preview `apps`, and the root `skills` registry.

**Compatibility gate:** Settings ▸ Features ▸ Sessions use
(`AppFeature.sessionsMcp`, `UNPEEL_DEV_SESSIONS_MCP=1`; shipped, no longer
listed as experimental since 2026-09-08) still owns
the saved `mcp_enabled` bit. For compatibility that one bit enables
`sessions`, `agents`, `workspace`, and `artifacts`; do not rename the persisted
field, environment variable, feature id, or provider config filenames. Existing
live Sessions keep their launch-time domain set until the runtime/MCP client is
restarted. Transcript display settings remain under Settings ▸ Transcripts.

Terminal messaging may later become channel-based — terminal↔terminal is the
default today; see the private "sessions-mcp-channels" design record. Every
`send_text` delivery carries `[message from id:<sender>, channel: terminal]`.
Route inter-session text through
`deliver_text_to_terminal`; do not bake “the other end is a PTY” into future
channel semantics.

> **Unified surface (2026-07-18, renamed 2026-07-25):** `unpeel-host __mcp__`
> is now the single
> **`unpeel`** MCP server for all built-in capabilities (named `unpeel-mcp`
> until 2026-07-25; the old name lives on only as pruned legacy config
> entries and in the pre-rename config *file names*, which are kept so
> restart commands recorded by older sessions keep resolving): **one action-enum
> tool per domain** — `sessions`, `agents`, `workspace`, `artifacts`,
> `browser`, `apps`, and `skills` — instead of one server per domain
> with a dozen tools each. Schemas are terse (~1.5k tokens for both domains,
> enforced by a byte-ceiling test in `mcp_host.rs`); full per-action docs load
> lazily via `{"action":"help"}`. A domain is advertised only if the caller's
> saved domain grant (`mcp_enabled` / `browser_mcp_enabled`) is set — a session launched without a domain never
> pays its context cost — and
> per-call gates still apply live. Legacy per-tool names and the standalone
> `__browser_mcp__` argv keep working for sessions launched pre-unification.
> The separate `*_client_registered` fields are setup evidence: the user has
> installed that runtime's Unpeel integration on this Host
> (`~/.unpeel/integrations/<runtime>.json`), the runtime declares the domain,
> and the launch granted it. They stay false for a blank shell and for a
> runtime whose integration was never installed; a CLI configured by hand
> with `unpeel-host __mcp__` still receives only the saved grants.
> Registration is **one persistent entry per provider**, written only by the
> explicit integration install (never by a launch): every provider points at
> the same shim `~/.unpeel/bin/unpeel-mcp` (claude user-scope `~/.claude.json`,
> codex `[mcp_servers.unpeel]` in `config.toml`, Kimi Code `~/.kimi-code/
> mcp.json`, cursor `~/.cursor/mcp.json`, cline's user MCP settings, kiro
> `settings/mcp.json`, fx `~/.fx/mcp.json`, muse's plugin manifest). The shim
> runs `__mcp_gate__ unified`; the gate reads the calling Session's manifest
> grants and serves no tools outside a hosted Session, which is what makes a
> global registration safe. Persistent configs prune the Unpeel-owned
> pre-rename `unpeel-mcp`/`unpeel-sessions`/`unpeel-browser` entries.
>

- Server: `crates/unpeel-core/src/mcp_host.rs`, run as `unpeel-host __mcp__`. Speaks MCP JSON-RPC over stdio; hand-rolled, no SDK dependency. The `unpeel` CLI is a second client of the same dispatcher (`mcp_host::call_tool`, `unpeel mcp …` and the family verbs in `docs/agents/cli.md`), so an agent working from the shell gets identical identity, grants, and write approvals — including `unpeel send` from inside a Session.
- It talks directly to per-session artifacts (`manifest.json`, `output.bin`, `session.sock`) under `~/.unpeel/app-sessions/`; it does not need the app running, only the session hosts.
- Each provider/client starts its own stdio sidecar process. This is
  intentionally not embedded in the long-lived `unpeel serve` worker: MCP
  connection lifetime follows the agent client, while Host authority follows
  the workspace. Reusable implementation stays in `unpeel-core`; workspace
  policy, approvals, and semantic effects converge on the worker/capability
  adapters, while terminal data operations may remain direct to Session
  artifacts and `session.sock`.
- Caller identity comes from `UNPEEL_SESSION_ID` in the inherited env; when a
  launcher strips the environment from its MCP children (cursor-agent does),
  `self_session_id` falls back to walking the server's process ancestry against
  the running manifests — the hosted login shell (`manifest.pid`) is an
  ancestor of everything the session's agent spawns, and only a
  start-time-verified `PidIdentity::Matches` ancestor grants identity (fail
  closed on recycled pids and unverifiable legacy manifests). Writing into the
  calling session's own terminal is refused.
- When the inherited identity is missing or names a Session that no longer
  exists, the gate and the `unpeel` CLI run `adopt_caller_identity` once at
  startup. It searches every workspace home (the current one, the machine
  home, and each `profiles.json` record), so an env-stripped Codex gate in a
  scoped workspace is found too. It first does the verified ancestry walk, then
  reads the provider conversation id from an ancestor's command line
  (`--session-id`, else `--resume`/`-r`, or a `resume`/`fork` subcommand). The
  Session whose captured conversation (`provider-session.json`) or launch
  command names that id is the caller; when several live Sessions match, the
  newest wins. This ties an agent that outlived its Session back to the live
  one (a Claude Code background agent under Claude's daemon keeps the
  `UNPEEL_SESSION_ID` of whichever Session first started that daemon). The
  process then adopts that Session's id and workspace home. Only that
  Session's own Agent access roles apply.
- Agents running outside Unpeel are adopted as Sessions
  (`crates/unpeel-core/src/external_agents.rs`). A runtime whose package
  ships `adapter/agents.rs` lists its background agents:
  - Claude Code: `claude agents --json`, opened with `claude attach <id>`.
  - Codex: the threads loaded in its local app-server daemon. They are read
    over `$CODEX_HOME/app-server-control/app-server-control.sock` with
    `codex app-server proxy` (`initialize`, then `thread/loaded/list`, then
    `thread/read`), and opened with `codex resume <id> --remote unix://`.
    Without a running daemon nothing is spawned. Sub-agent and ephemeral
    threads are skipped. The daemon runs one MCP server process for all its
    threads, so the gate under `codex app-server --listen unix://` advertises
    the unified server and settles identity per tool call
    (`mcp_host::run_as_caller`): Codex puts the calling thread in every
    request's `_meta["x-codex-turn-metadata"].thread_id` (then
    `parent_thread_id` for a sub-agent), the call runs as the live Session
    holding that conversation, in its workspace home, with that Session's own
    grants, and a thread no Session holds is refused with a reason. The Codex desktop app's own threads live in its
    private stdio app-server, which no socket reaches, so they are not
    adoptable.
  - Gemini CLI has no background mode, so there is nothing to adopt.

  Every ~10 s each workspace worker adopts, on its own thread, the listed agents whose cwd lies in one of
  its projects (the most specific project folder across all workspaces wins;
  no match goes to the machine home with no project).
  - An adopted agent becomes a Session running the attach command, labelled
    with the agent's name, with `spawned_by: "external:<runtime>"`. Its
    conversation is recorded as the Session's provider conversation, so
    transcripts and caller identity resolve to it.
  - It is never adopted when a live Session already holds the conversation
    (captured, or named on its launch command), and each conversation is
    adopted once (`~/.unpeel/external-agents.json`, under
    `external-agents.lock`), so a Session the user stops or removes stays
    that way.
  - The agent's own hooks carry a stale Session id, so the worker mirrors the
    listed state into the activity engine on each change (working →
    UserPromptSubmit, blocked → PermissionRequest, done → Stop, never a
    Stop on first sighting).
  - Only the machine home and registered workspace homes adopt
    (`UNPEEL_EXTERNAL_AGENTS=0` turns it off); a private `UNPEEL_HOME` never
    sees the user's real agents. Adopted Sessions get no Agent access role
    until the user grants one.
- `agents.read_transcript` uses the shared provider transcript API in
  `crates/unpeel-core/src/transcripts/mod.rs`, so adapter/parser changes affect
  MCP and remote clients together. It refuses a transcript when the observed
  runtime occupant is not bound to the saved launch runtime.

Advertised ownership (old mixed `sessions` spellings remain decode-only):

- `sessions`: `current`, `list`, `inspect`, `read_screen`, `read_output`,
  `wait_for_text`, `send_text`, `send_keys`, `report`. This domain reports
  terminal/container state only; `inspect` no
  longer smuggles in provider transcript or agent identity.
- `agents`: `list`, `get`, `read_transcript`, `wait`. Every action targets one
  explicit recognized occurrence; the unreleased group-wide wait and summary
  actions were removed. `list` returns an occurrence-bound `agent_ref`
  (`session_id`, runtime id, pid/start time, runtime launch generation).
  Follow-up operations validate it so a replacement foreground process cannot
  be mistaken for the same agent. `session_id` remains a weaker compatibility
  target.
- `workspace`: `list_presets`, `create_worktree`, `list_worktrees`.
  Worktree creation remains opt-in and never launches a Session.
- `artifacts`: `add_to_gallery` for a caller-owned image artifact.

Session creation and closing remain user-only. Stale start/delegate/close tool
calls are refused. Legacy mixed action names and per-tool names continue to
dispatch where safe for already-running/cached clients, but are absent from
the new schemas. `list_group` remains an organizational compatibility query;
`report_to_group` aliases `report` and uses the ordinary write policy. The
unreleased group-wide wait/summary spellings are intentionally not retained.

Preset/worktree effects and write-approval prompts are Host-owned: the
worker answers `POST /mcp/*` on its own hook port and mirrors approvals to
the app through the `approval.present` platform callback (answers return
over the Host approval verb). The native `MCPBridge.swift` compatibility
adapter was retired 2026-09-03; the historical route contract below is the
worker's.

- Bridge: `crates/unpeel-serve` hook port, authenticated `POST /mcp/*`
  calls. Public effects use `list-presets`,
  `create-worktree`, `list-worktrees`, and `approve-write`
  (`approve-app-open` is still served for MCP binaries older than
  2026-09-06, but current App opens need no approval and never call it);
  `start-session` remains reserved for user/controller launches. Approval routes reply asynchronously (150s bridge ceiling, ~130s
  MCP client timeout). The MCP host tries launch-time `UNPEEL_APP_PORT`, then
  `~/.unpeel/app-ports` newest-first. App-less `unpeel serve` Hosts serve the
  same routes and the same shared approval queue.
- Auth: unlike hook routes, `/mcp/*` requires the `x-unpeel-auth` header matching `<UNPEEL_HOME>/mcp/auth-token` (0600; the workspace worker mints it at start and the MCP host mints it on first use via `mcp_auth::ensure_auth_token`, so a fresh workspace home never reaches its first approval prompt without one — that gap broke every agent write in a new workspace until 2026-09-16) — the endpoints can launch arbitrary commands, and localhost is reachable by browser CSRF.
- Worktree creation maps onto the same native path as its UI verb. The MCP host defaults `project_id` to the calling session's project.

> **Security scope (2026-08-14): these are cooperative controls, not
> same-UID isolation.** Hosted commands run as the user's account and are not
> sandboxed by Unpeel. The `0700` Unpeel home and `0600` MCP token protect
> against other local users and browser-origin CSRF; they do not stop code in
> a hosted session from reading same-user state or discovering local sockets.
> Consequently the Ask/Deny rules below govern agents that use
> the supported MCP surface, but must never be described as a security boundary
> against malicious shell code. A hard boundary requires a Host-owned broker
> plus OS-enforced session confinement.

Cooperative access policy — **open reads, approval-controlled writes to every
other session** (reworked 2026-08-31):

- **Reads are open across ALL sessions.** Any enabled caller can `list_sessions`/`inspect_session`/read any session in any project (`McpSecurity::permits_manifest` = caller known and not internally `Off`). The old project/worktree reach machinery was removed from the gate; `McpScope` survives only as a decode-tolerant legacy field (an explicit per-session `Off` override in `mcp_orchestrators` still disables a session's tools entirely).
- **Sidebar groups are organizational only.** Project roots, plain groups, and worktrees remain useful filing and layout context, but moving a session never grants or revokes authority.
- **Every write to another session goes through the app-wide write policy** stored under the compatibility key `AppState.mcp_nonchild_write_access` (`ask` default / `deny` / `allow`, `McpNonChildWriteAccess` in `state.rs`), re-read per call so changes apply live. Under `ask`, `require_session(_, Write)` first checks the persisted pair map `AppState.mcp_write_approvals` (`caller id → [target ids]`, directional); on a miss it POSTs `/mcp/approve-write` to the app with a 130s read timeout (`request_write_approval`) and the user answers the approval prompt — Allow persists the pair, Deny fails the tool call with a clear "don't retry" message. Prompts are FIFO and identical pairs coalesce; the exited-target check runs before the prompt so a dead session never asks.
- **Default Agent access (app-wide).** `AppState.mcp_default_access = { role, reach }` is the role of every session without its own override, whoever started it: the sidebar, ⌘D, MCP `sessions create`, the CLI or the phone. The Host resolves it per call (`McpSecurity::effective_grant`), so it reaches running sessions without a restart. Set it in Settings ▸ Permissions ▸ **New sessions get** (Read / Write / Create & remove) or with `unpeel settings set mcp_default_access read|send|manage`. A fresh install is `read`; existing state is never migrated. With `manage` as the default, the helpers an agent creates can create helpers too. `close` still removes only sessions the caller created.
- **Agent access roles (per session, sidebar right-click ▸ Agent access).** Stored as `AppState.mcp_orchestrators[<session id>] = { role, reach }` and re-read per call, so a change reaches a running agent without a restart. A session's own role always wins over the default; choosing the default role removes the entry. Roles: `read` (the shipped default), `send` (**Write** — writes to any other session skip the Ask prompt; Never allow still denies), `manage` (**Create & remove** — Write plus `sessions create` and `sessions close`). Retired lineage spellings (`write`, `orchestrator`, bare-string grants) decode as inert Read. The menu shows only for agent sessions on this Mac's own Host (the grant lives in that Host's app-state); remote Hosts have no grant verb yet.
- **Session lifecycle is user-owned by default.** Without `manage`, `create`/`close` (and the stale `start_session`/`delegate_*` names) refuse with a pointer to the role. `create` launches a preset (id or label, project-scoped first), a raw `command`, or a plain shell, in the caller's cwd and project unless given, and stamps `spawned_by = <caller id>`; `close` runs `session_ops::remove_session` only on a session whose `spawned_by` is the caller (App companions from `apps.open` qualify) and never the caller itself. Both actions are always advertised because providers cache `tools/list`; the gate is at call time. A caller replaced by Resume gets a new id, so it loses removal rights over helpers it created before.
- **Legacy lineage is decode-only.** `parent_session_id`, `session_parents`, and the remote protocol's `parentSessionID` remain tolerated for older manifests/controllers, but current hosts never write or enforce them, and no client groups by them.
- **Session icons are read-only to agents.** `sessions list` and `inspect` include each Session's `icon`: the user's pick from the Host's curated set, or `"agent"` when the Session shows its agent's icon (see [Session icons](clients/session-icons.md)). Only the user changes it, through the sidebar.
- **Sub-agent nesting is display only.** Clients nest a helper Session under the agent that created it, keyed on launch provenance (`spawned_by`, published as the additive `spawnedBy` summary field). They also list a Session's running in-process agents (`backgroundAgents`). Like sidebar groups, nesting never grants, revokes or narrows any read or write access; the gates above decide on Session ids alone. See [Sub-agents in the sidebar](clients/subagents.md). The built-in `unpeel/subagents` skill (`skills get`) teaches agents the create → task → wait → read → close loop.
- **Agents use the Unpeel browser for web pages.** The server instructions and the `browser` tool description name it as the tool for every page, localhost URL and dev server, and name what not to use instead: Claude in Chrome, a built-in browser, Playwright or Puppeteer scripts, `open <url>` and Codex's browser plugin. The built-in `unpeel/browser` skill covers the loop, screenshots and Agentation comments. The installed integration also writes both skills into Claude's, Codex's and Gemini's own skills folders as `unpeel-browser` and `unpeel-subagents` (see [Native skills](providers.md#native-skills)).
- **Launch agents with full permissions.** <a id="launch-agents-with-full-permissions"></a>`AppState.agents_full_permissions` (only an explicit `true`; off by default; Settings ▸ Permissions ▸ **Launching agents**, or `unpeel settings set agents_full_permissions true`). The Host reads it at every launch, restart and resume, including sessions agents create, and changes two things:
  - **Flags.** For one simple command whose runtime has a known skip-approvals flag, it appends that flag at exec time (`integrations::full_permissions`, `runtimes/<slug>/adapter/permissions.rs`), before any folder-access flags. The stored command, manifest and resume recipe never carry it. A command that already picks a mode is left alone.

    | Runtime | Flag | Left alone when the command has |
    | --- | --- | --- |
    | claude-code | `--dangerously-skip-permissions` | it, `--permission-mode`, `--allow-dangerously-skip-permissions`, or a `permissions.defaultMode` the user set in Claude's own `settings.json` (for example `auto`: Claude starts in that mode; folder trust still applies) |
    | codex | `--dangerously-bypass-approvals-and-sandbox` | it, `--yolo`. Weaker modes a launching agent picked (`-a`/`--ask-for-approval`, `-s`/`--sandbox`, `--full-auto`, `-c approval_policy=`/`sandbox_mode=`) are dropped for the bypass |
    | gemini | `--yolo` | it, `-y`, `--approval-mode` |
    | cursor-agent | `--force` | it, `-f` |
    | grok | `--always-approve` | it |
    | kimi | `--yolo` | it, `-y`, `--yes` |
    | muse-code | `--yolo` | it |
    | antigravity | `--dangerously-skip-permissions` | it |
    | amp | `--dangerously-allow-all` | it |
    | github-copilot | `--allow-all-tools` | it, `--allow-all`, `--yolo` |

    Other runtimes (opencode, pi, omp, cline, kiro, fx) have no known flag and launch unchanged.
  - **Folder trust.** Right before Claude or Codex starts, the launch folder (symlinks resolved, as the agent sees it) is marked trusted in the agent's own config, so its per-folder trust prompt never shows. Claude: `projects[<cwd>].hasTrustDialogAccepted = true` in `~/.claude.json` (`$CLAUDE_CONFIG_DIR/.claude.json` when set), a locked read-modify-write with an atomic rename that keeps every other key and skips the write when already true. Codex: `[projects."<cwd>"] trust_level = "trusted"` appended to `~/.codex/config.toml` (`$CODEX_HOME/config.toml` when set) without reformatting the file; a folder with any `trust_level` already set is left alone, and a file that wouldn't parse afterwards is never written. A trust failure is logged and never blocks the launch.

  Claude still asks once, globally, to accept bypass-permissions mode the first time it runs with the flag.
- **Unified approval prompts, answerable from controllers:**
  `/mcp/approve-write|browser|computer|app-open` share one pending queue
  (`PendingMcpApproval` in `MCPApprovalCenter.swift`; route handlers keep fast
  paths). Desktop and phone both show an in-pane overlay on the Session the
  grant is about (write: the destination, otherwise the caller) plus that
  Session's attention badge — never a floating window and never
  `NSAlert.runModal()`, which stalls queued main-actor work including mobile
  bootstrap. Pending prompts ride every Controller bootstrap as
  `pendingApprovals` — the HTTP `/mobile` route sets it in the route context,
  and the framed gateway route (`host.sock`, the path a window scoped to a
  sibling local workspace uses) stamps it onto the disk-built body
  (`ApprovalHub::decorate_bootstrap`; before 0.7.3 that path could answer
  prompts but was never told about them, so a scoped workspace showed no
  prompt anywhere). Answers go through `POST /mobile/approvals/answer` /
  the live `approval.answer` gateway route; first answer wins. Computer use
  prompts advertise `allowsOnce: true`. An answer with `approved: true` and
  `remember: false` releases only the waiting action. Omitting `remember`
  grants access for the session. A prompt
  nobody answers within the Host's 125 s window resolves as `timedOut: true`
  (not a decline): the MCP host tells the agent nothing was sent and to ask
  the user, instead of "the user declined". `mcp_app_open_approvals`
  (caller Session → App ids) is a pre-2026-09-06 grant map: still decoded,
  pruned/carried with caller replacement like other Session-keyed grants, but
  no current open consults it.
- **Approval lifecycle:** pairs live in `~/.unpeel/app-state.json`; an in-place Resume Agent after the managed runtime returns to its shell keeps the same Session id and therefore needs no migration. Replacement Resume/handoff paths snapshot the map before `pruneNativeState` and re-add every pair under the new Session id (both directions), using the same read-before-prune discipline as the carried access grant.
- **No launch injection (0.7):** a launch runs the preset command as typed; `SessionHostLaunch.mcp_enabled` only records the saved Sessions-domain grant in the manifest. The MCP server reaches an agent solely through its installed integration (the shim registered in the provider's own global config) — never through a flag, an environment gate, or a per-session config file. The manifest still records `mcp_enabled` and `mcp_client_registered` as distinct facts; the latter now means "the provider's config points at the shim".
- **Native UI:** Settings ▸ Permissions (Sessions section) explains open reads and per-target
  write approval, offers the app-wide write policy and gallery toggle, and lists both approved
  Session-write pairs and approved App launches with per-entry Revoke. Changes
  apply live; nothing here drives a restart banner.

> **Removed (2026-06-22):** the per-project MCP *block* feature (`mcp_blocked_projects`, `Project.mcp_blocked`, the Settings "Block individual projects" section, host/bridge block gates) is gone. The native `AppStateFile`/`Project` decoders still tolerate the old `mcp_blocked*` keys for backward-compatible reads, but nothing writes or enforces them.

Registration per provider (all through the explicitly installed integration,
`docs/agents/providers.md` has the per-CLI file paths):

- The shim (`integrations::install::write_mcp_shim`) is rewritten by every
  integration install and by the worker's post-upgrade refresh, so it always
  execs the current `unpeel-host`; inside a hosted shell it prefers the
  exported `UNPEEL_HOST_BIN`.
- Launchers that strip their MCP children's environment (codex, cursor-agent,
  muse) get identity from `self_session_id`'s process-ancestry fallback; Kiro
  v3 passes only a declared env block, so its entry forwards the generic
  `UNPEEL_*` variables; fx and Claude inherit the hosted environment.
- Per-Session grants never appear in any config file: the gate reads
  `sessions_mcp_enabled()`/`browser_mcp_enabled()` from the calling Session's
  manifest per call. The older `UNPEEL_*_MCP_ENABLED` environment grants and
  the runtime-local aliases remain readable for configurations older builds
  wrote around a launch.

## Computer use on macOS

Default to the [Unpeel `browser` tool](browser-mcp.md) for websites and localhost
URLs. Use `computer` for the native Mac app the user names. Use it in an
installed browser only when the user names that browser and **Let agents
control any app** is on. An agent's built-in browser and computer-use
tools fail inside an Unpeel terminal. Call `computer` with `{"action":"help"}`
for the supported actions or `{"action":"status"}` to check permissions, the
frontmost app, and active displays. `status` lists each display's index,
origin and size in Quartz screen points, and whether it is the main display.
Prefer `{"action":"get_app_state","app":"com.apple.Safari"}`. It returns an
isolated window screenshot and a capped, numbered Accessibility tree with
roles, labels, values, URLs, and advertised actions. Use the latest tree for
the same session and app. A Safari window capture may briefly show macOS's
sharing indicator. If the screenshot result reports a blank page area, use
the Accessibility tree when available. For example, if element 7 is the Explore link,
call `{"action":"press","app":"com.apple.Safari","element":7}`. Refresh app
state after navigation or a UI change.

- `press` and `click` invoke a control's default press action. `set_value`
  replaces the text of a writable control. `focus` sets focus within that app.
  If a web press leaves the observed state unchanged, the tool may post a
  click to the same window and control. The tool reports `pid_click` for a
  web fallback only after it observes a change.
- `scroll` with `app` and `element` uses the Accessibility scroll control.
  Pass `scroll_direction` and `scroll_amount` from 1 to 20 steps.
- `perform_action` takes `ax_action`, such as `AXShowMenu`. Actions that raise
  or activate windows are unavailable even if the app advertises them.

Use screenshots for visual checks. `screenshot` with `app` captures just that
app's top window, even behind other windows or on another display. Use the
returned `windows` list to find an ID and pass it as `window`. `get_app_state`
accepts the same window selector. Both return `on_current_space` for the
selected window and each window in the list. Input requires the window's
desktop to be active, and the window can stay behind other windows.
Minimized windows also report `on_current_space: false` and must be restored.
Use `{"action":"screenshot","display":1}`
for the whole display or omit both selectors for the main display. Click
coordinates use the latest image's pixels with the origin at the top left.

`open_app` opens an app in the background. For keyboard input, `key`,
`hold_key`, and `type` accept
an optional running app bundle ID, such as
`{"action":"type","app":"com.apple.TextEdit","text":"Hello"}`. Omitting
`app` targets the current foreground app. Background input requires an
existing window or control that accepts it. Some macOS shortcuts, including
menu commands in apps such as TextEdit, only work in the foreground.

Coordinate actions use the captured window or the visible window under the
point in a display capture. A translucent agent cursor shows where an action
lands while the user's cursor and foreground app stay in place. A single
left click uses macOS Accessibility to press the nearest
control that supports it, including links, buttons, checkboxes, and menu
items. Clicking a focusable text field sets its Accessibility focus for
follow-up typing with `app`. Other clicks, scrolling, dragging, and button
holds use process-targeted events when the destination supports them. If a
background click needs the app in front, the tool asks the user to bring it
forward manually.

Never send money, trade, buy, or transfer funds. Ask the user to do it. Never
click links in emails or messages. Use the Unpeel browser and check unfamiliar
URLs with the user before opening them.

The tool uses the existing Unpeel MCP integration. A running session with
Sessions use or Browser use enabled can reach the workspace Host. The local
Mac app must be connected as its platform adapter and have macOS Screen
Recording and Accessibility permissions. Set the mode in **Unpeel Settings ▸
Computer use**.

- **Off** blocks computer use. **Ask** prompts for screen access and app input.
  **Allow** grants screen access and ordinarily requires each app to be approved
  for the session.
- **Let agents control any app** is off by default. With it off, browsers
  support screenshots. Terminals, IDEs, and Unpeel support app state,
  left-click, press, and scroll.
  Turning it on enables full input in all apps, including browsers signed in to
  your accounts. Ask still prompts for app approval. Allow skips those prompts
  while the setting is on.
- Use the control pill or `⌃⌥⌘.` to pause computer use, and resume from the pill
  or Settings.
- The workspace Host checks approvals and chooses paths under the session's
  `artifacts/computer/screenshots/`. The Mac app captures the screenshots and
  sends the input. The Host logs action metadata in
  `artifacts/computer/actions.jsonl`. For typed text and values it records
  only the length.

### Verify on an isolated Unpeel Dev workspace

On macOS, use a fresh, short private home so the dev app, its Host, and the
verifier share the same workspace.

```sh
UNPEEL_HOME="$(mktemp -d /tmp/up-computer.XXXXXX)" bun run dev:native:blank
```

In that instance, enable Sessions use, set Computer use to Allow, leave
**Let agents control any app** off, and grant Screen Recording and Accessibility. Open a fresh shell session and copy its
ID with `printenv UNPEEL_SESSION_ID`. In macOS Terminal, run the following from
the checkout with the home printed by the launcher and that session ID.
The shell needs `jq` and macOS Automation permission for TextEdit. Approve
TextEdit in Unpeel Dev when prompted. The check works with the scratch
window on any active display.

```sh
UNPEEL_HOME='/tmp/up-computer.XXXXXX' UNPEEL_SESSION_ID='session ID' \
  UNPEEL_BIN="$PWD/clients/native/dist/Unpeel.app/Contents/MacOS/unpeel" \
  scripts/verify-computer.sh
```

The [verification script](../../scripts/verify-computer.sh) exercises
background `open_app`, screenshots on every active display, an isolated
window screenshot, and Accessibility focus and text editing. It checks the
resulting text and foreground app, closes the scratch document without
saving, and verifies the read-only error when `computer` tries to open Safari.
It skips when the Host or its Mac adapter is unavailable or permissions are
missing. Screenshots and the TextEdit approval stay in the isolated workspace.

## The `apps` and root `skills` domains (2026-08-24)

`apps_mcp.rs` is the first landed piece of the Unpeel Apps agent contract
(the private "unpeel-apps" design record "Agent access" is authoritative). An installed
Unpeel App is an entry in `protocol/app-registry.json` whose declared
CLI resolves through the Host's search path (including its managed App bin
directory). This catalog plus search-path check is the entire
current discovery contract; **no app ever runs its own MCP server**. The `apps`
domain advertises `list`, `catalog`, `describe`, `search`, `context`, and
`open`. `catalog` includes missing official Apps, their declared file
extensions/resource kinds/defaults, and the exact user-facing installation
command. Agents cannot install software through MCP.
`context` returns agent-safe attached/project relationships plus the same
caller-relative direct-neighbor snapshot as `sessions.current`. A neighboring
App includes its ordinary readable companion Session id so “check Design on
the left” resolves to an explicit target. Each neighbor entry is a one-call
identity card (2026-08-26): kind (terminal/agent/unpeel_app), label, `cwd`,
state, activity, and for agent panes the catalog `runtime_id` plus resolved
`runtime_name`; an App entry inlines the central catalog description. Future
package tool summaries and skill references remain reserved for the declared
tool-execution slice; the current catalog publishes neither. The snapshot
comes only from this Host's durable `windows["main"]["local"]` Controller tree and exposes no
pane ids, ratios, pixel geometry, focus, zoom, or transient visibility.
Because some provider CLIs (Codex) never surface MCP *server* instructions to
the model, the routing cues that map user language onto this snapshot —
spatial words ("left", "next to me") and selection words ("the selected …",
"what I have open", for any App: a design, document, note) — must live in the
per-tool descriptions themselves (`sessions`/`apps`, 2026-08-26). Keep new
routing guidance there, not only in server instructions. A pane
currently branded as an App also carries that App's self-published **live
context**: the App writes an `app-context.json` marker beside
`app-title.json` in its session dir (`{"app": id, "context": {…app-defined…},
"updated_at": ms}`, a JSON object ≤ 16 KB), and pane-context queries read it
fresh per call and surface it verbatim as the neighbor entry's `app_context`
(`session_host::read_app_context_marker`). It is never folded into Host
state (selection-frequency updates cost no manifest churn or state-bus
pings), never exposed for a pane that is not currently App-branded — a
marker left behind by an exited App must not speak for the shell that
remains — and always framed as app-authored data, never instructions; each
App's public documentation defines its own `context` schema (the Markdown
App: current file, cursor line, selection lines). `open`
resolves only an installed catalog entry, derives caller/project/cwd Host-side,
then — with no approval prompt: installing the App was the user's consent,
and the App runs with the authority the agent already has (decided
2026-09-06) — creates or reuses the project/resource App instance,
starts its companion Session when it is missing or exited, and binds the
caller's semantic panel. This is the one bounded exception to user-only
Session creation (decided 2026-09-06: agents may open files in panes). MCP
never installs an App and never removes a companion; a missing App returns
exact guidance to ask the user to install it. A caller-scoped `request_id` deduplicates retries;
`reveal:false` attaches without advancing the reveal revision. The root `skills` domain provides
`list`, `search`, and `get`; future App package guidance uses namespaced ids
there rather than adding an Apps action. Every App action rechecks the Host's
resolved PATH, so a mid-session install is visible without a restart.

`apps.open` and the Controller's user-initiated `apps.open` Host effect share
the typed resolver, presentation model, and companion lifecycle in
`app_open::open_app`; the agent path is the same effect with the same
validation (App not installed, unsupported media type, relative path all fail
before any state is written). An explicit `resource` plus `media_type`
defaults to `resource_kind:file`; otherwise callers use a declared typed kind
such as `folder` or `git.working-tree`. Future kinds such as
`github.pull-request` use the same wire. The Host passes any resource as one
shell-safe argument to the resolved App executable. Cmd-click is a direct user
action and may additionally install a missing App first.

The install boundary is enforced on the supported MCP adapter, not as an
OS sandbox around arbitrary commands. A hosted process runs as the user's
account and can invoke the ordinary `unpeel` CLI; noninteractive
`unpeel apps install` requires an explicit `--yes`, but the cooperative-policy
contract still depends on agents using the MCP surface for App actions.

Presentation state is the versioned `app_presentations` envelope in
`app-state.json`: App instances are project/resource identities; bindings pair
one caller with a view/`panel` target and monotonic reveal revision. Agent MCP
open receipts never expose the backing companion Session or claim placement;
a later `sessions.current` or `apps.context` snapshot may identify it only
when it is a direct neighbor in the local durable Controller tree. Native
Controllers consume the trusted binding and project a first reveal as their
own trailing/right split. Pane ids, ratios, focus, visibility, and durable
membership remain in Controller-owned pane state. Each Controller persists a
local handled/dismissed revision, so detaching stays detached until a later
intentional `open` increments the Host revision. The validated semantic
envelope is also published as bootstrap `appPresentations`, so scoped and
remote Controllers use the same projection; do not infer it from Session role,
commands, or pane files.

Advertising: the `apps` and `skills` tools appear whenever any other domain is advertised
(`McpDomainMask.apps`; the `__mcp_gate__` unified entry grants it when any
domain grant is present) and its tool description embeds the live installed
App/skill ids, computed at server launch. Declared RoomStore tool *execution* is intentionally
absent until RoomFS/the Host worker exist — `describe` says so and points
agents at the app's standalone command and root skill reference.

Reference convention: an app can hand agents a token like
`[mcp:unpeel.app.markdown README.md LOC:12:32]`; the tool description and
server instructions teach agents to resolve it by fetching that app's
skill through `skills.get`. "Send to agent" in the shipped Apps is
`unpeel-app-kit`'s handoff: it types the reference into the neighboring
agent through `unpeel-host __mcp__` sessions `send_keys` (and therefore the
same policy as any other inter-session write), resolving the Host through
`UNPEEL_HOST_BIN`. (The earlier Unpeel Design App and its `.presence/`
bridge were removed from the catalog on 2026-09-07; nothing in core refers
to them.)

## Dual-era MCP transport (Cloudflare/MCP v2 review, 2026-08-23)

The local stdio server accepts both the shipped initialize-era protocol and
the 2026-07-28 discovery protocol described in Cloudflare's MCP v2 review:

- legacy `initialize`, `tools/list`, and `tools/call` response shapes remain
  unchanged for existing CLIs;
- modern clients start with `server/discover` and send
  `params._meta["io.modelcontextprotocol/protocolVersion"]` plus the client
  capabilities object on every request;
- unsupported versions fail with `-32022`; every modern success includes
  `resultType:"complete"` and server-info metadata;
- discovery/tool-list caching is `ttlMs:0`, `cacheScope:"private"`, because
  authorization, installed Apps, and skills are caller/Host-specific.

Do **not** advertise `io.modelcontextprotocol/ui`: Unpeel Apps are standalone
Host Apps, not MCP Apps iframe resources. Streamable-HTTP method headers and
OAuth are irrelevant to this local stdio transport. In-flight cancellation is
implemented (2026-08-23) as a reader/worker split, deliberately **not** full
concurrent dispatch: tool calls run strictly in submission order on one
worker thread, because pipelined callers depend on that ordering and one
caller's verbs must never race each other (the `apps.open` dedup proof
encodes this). The reader thread stays live to answer fast protocol methods
(`ping`, `tools/list`, discovery) and to observe `notifications/cancelled`:
cancelling a queued call skips it, cancelling the in-flight call unwinds its
poll loop within ~250ms (`mcp_cancel::bail_if_cancelled` in every wait
loop), and the response is dropped per spec. A cancellation cannot interrupt
a blocking approval-bridge read, but the approved effect is suppressed at
the post-approval boundary — an approval answered after cancellation never
types into the target or commits App state. EOF still drains the queue
completely, so piped batch callers keep exact sequential behavior. Process
proof: `crates/unpeel-host/tests/mcp_cancel_process.rs`.
MRTR/input-required should be added only for actual MCP-client elicitation,
not as a replacement for Unpeel's Host/Controller approval UI.

References: `https://blog.cloudflare.com/mcp-v2/` and the official
`https://modelcontextprotocol.io/specification/2026-07-28/server/discover` /
`basic/versioning` / `server/utilities/caching` sections.

Debugging: `mcp-host` lines in `~/.unpeel/hooks/trace.log`. Test with `printf '...' | unpeel-host __mcp__`.
