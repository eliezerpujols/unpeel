# Sub-agents as Unpeel sessions

Use this when the user asks you to split work across helper agents
("spin up sub-agents", "parallelize this", "have another agent review it").
Each helper becomes its own Unpeel session: a real terminal the user can see,
click into and talk to. In the sidebar it appears nested under your session,
and your row gets a hierarchy icon. This works the same with Claude, Codex,
Gemini, OpenCode or any other CLI agent, because it only uses the `unpeel`
MCP tools (or the identical `unpeel mcp …` shell verbs).

Your provider's own in-process sub-agents (for example Claude's Task tool)
still work. Unpeel lists the running ones under your row as read-only rows.
Prefer Unpeel sessions when the user should be able to watch or steer a
helper, or when the helper should use a different agent CLI.

## 0. You need the Create & remove role

`sessions create` and `sessions close` refuse unless your session has the
role. Only the user grants it, in one of two places:

- **Every new session:** Settings ▸ Permissions ▸ **New sessions get** ▸
  **Create & remove** (`unpeel settings set mcp_default_access manage`). The
  helpers you create get it too, so they can start helpers of their own.
- **One session:** right-click it in the sidebar ▸ **Agent access** ▸
  **Create & remove**. A session's own choice always wins over the default.

`sessions current` shows your role. If `create` answers that creation is
disabled, stop and ask the user to grant it. Never try to work around the
refusal. The role also lets you write to other sessions without an approval
prompt, and you can close only the sessions you created.

If the user turned on Settings ▸ Permissions ▸ **Launch agents with full
permissions** (`agents_full_permissions`), every helper starts with its own
skip-approvals flag (Claude `--dangerously-skip-permissions`, Codex
`--dangerously-bypass-approvals-and-sandbox`, Gemini `--yolo`…) and its
folder already trusted, so it won't stop at a permission or trust prompt.
Don't add those flags to `command` yourself.

## 1. Pick what to launch

`workspace list_presets` shows the user's saved launch presets. Prefer a
preset (`preset` = its id or label) so the helper starts exactly the way the
user configured that agent. Otherwise pass a raw `command` (for example
`"codex"`). Pass neither to get a plain shell.

## 2. Create each helper with a clear label

```json
{"action":"create","preset":"Codex","label":"Write migration tests"}
```

through the `sessions` tool (shell: `unpeel mcp sessions create
preset=Codex label="Write migration tests"`). The label is the row title the
user sees under your session, so make it a short, specific task name. It
also keeps the helper from being auto-renamed. The helper starts in your
working directory and project unless you pass `cwd` or `project_id`; it
still nests under you either way. Keep the returned `session_id`.

## 3. Hand it the task

Wait until the agent is ready, then send one self-contained prompt that
includes everything it needs, because it cannot see your conversation:

```json
{"action":"wait","session_id":"<id>","status":"idle","timeout_ms":60000}
```

through `agents` (a freshly started agent reports idle once its prompt is
up; for a plain shell, `sessions wait_for_text` on its prompt instead), then:

```json
{"action":"send_text","session_id":"<id>","text":"<the full task, constraints, and what to report back>"}
```

through `sessions`.

Ask it to finish with a short summary you can read back. For parallel work,
create all helpers first, then send each its task.

## 4. Wait for it and read the result

```json
{"action":"wait","session_id":"<id>","status":"idle","timeout_ms":600000}
```

through the `agents` tool. `idle` also matches `done`. Then read what it
produced:

```json
{"action":"read_transcript","session_id":"<id>","entries":5}
```

through `agents` (or `sessions read_screen` for a plain terminal). If the
wait times out, check `sessions read_screen`: the helper may be asking a
question, in which case answer it with `send_text` or tell the user.

## 5. Close it when you are done

```json
{"action":"close","session_id":"<id>"}
```

through `sessions`. This removes the helper and its row. Leave a helper open
instead when the user may want to look at it, and say so in your reply. You
can never close your own session or sessions you did not create.

## Rules

- Nesting in the sidebar is display only: it never changes what any session
  may read or write.
- One task per helper. Do not ask helpers to create helpers of their own
  unless the user asked for that. They can only when the user's default
  role is Create & remove.
- Report back to the user with what each helper did, naming them by label.
