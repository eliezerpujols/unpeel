// Runs as an agent-browser init script in every top-level page of the Unpeel
// project browser. The Host wraps this bundle in a function that defines
// `UNPEEL_BRIDGE` ({ port, token, projectId, projectName }) as a local — it
// is never put on `window`, so page scripts cannot read the token.
/* global UNPEEL_BRIDGE */
import { createRoot } from "react-dom/client";
import { Agentation } from "agentation";
import { IMAGE_NOTE, applyDefaultSettings, createCommentImages, stripFooter } from "./images.js";

const bridge = typeof UNPEEL_BRIDGE === "object" && UNPEEL_BRIDGE ? UNPEEL_BRIDGE : null;
// Captured before any page script runs, so a page can't intercept sends.
const nativeFetch = window.fetch.bind(window);
const base = bridge ? `http://127.0.0.1:${bridge.port}/browser-bridge` : null;

async function bridgeCall(path, payload) {
  // text/plain keeps this a "simple" request (no CORS preflight); the token
  // rides in the body, never in a header or the page.
  const response = await nativeFetch(`${base}${path}`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({ token: bridge.token, ...payload }),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(json.error || `Unpeel answered ${response.status}`);
  return json;
}

// MARK: - Session picker
//
// Opens upward from Agentation's toolbar like its own Settings panel: same
// anchor (right-aligned, 8px above), same card, colors, and type. Light DOM
// on purpose — Agentation skips clicks inside [data-feedback-toolbar] (no
// markers behind the panel) and skips its shortcuts while an INPUT is the
// event target, which a shadow root would hide. Styles are scoped and reset.

/* global __AGENT_ICONS__ */
const AGENT_ICONS = typeof __AGENT_ICONS__ === "object" ? __AGENT_ICONS__ : {};
const TERMINAL_ICON = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg>';
const SEARCH_ICON = '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><line x1="16.5" y1="16.5" x2="21" y2="21"/></svg>';

const PICKER_CSS = `
[data-unpeel-send], [data-unpeel-send] *:not(svg):not(svg *) { all: revert; box-sizing: border-box; }
[data-unpeel-send] svg { display: block; overflow: visible; }
[data-unpeel-send] { position: fixed; z-index: 2147483647; width: 300px;
  background: #1a1a1a; color: #fff; border-radius: 1rem; padding: 13px 0 8px;
  box-shadow: 0 4px 20px rgba(0,0,0,.3), 0 0 0 1px rgba(255,255,255,.08);
  font: 13px/1.35 system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
  -webkit-font-smoothing: antialiased; cursor: default; user-select: none;
  transform-origin: bottom right; animation: unpeel-send-in .22s cubic-bezier(.19,1,.22,1); }
[data-unpeel-send].below { transform-origin: top right; }
@keyframes unpeel-send-in { from { opacity: 0; transform: scale(.94) translateY(6px); } }
[data-unpeel-send] .us-head { display: flex; align-items: center; justify-content: space-between;
  min-height: 24px; margin: 0 16px 8px; padding-bottom: 9px; border-bottom: 1px solid rgba(255,255,255,.07); }
[data-unpeel-send] .us-title { font-size: .8125rem; font-weight: 600; letter-spacing: -.0094em; }
[data-unpeel-send] .us-hint { font-size: 11px; color: rgba(255,255,255,.45); }
[data-unpeel-send] .us-search { display: flex; align-items: center; gap: 7px; margin: 0 10px 6px;
  padding: 0 10px; height: 30px; border-radius: 8px; background: rgba(255,255,255,.06);
  color: rgba(255,255,255,.45); }
[data-unpeel-send] .us-search input { all: unset; flex: 1; min-width: 0; font: inherit;
  color: #fff; caret-color: #fff; }
[data-unpeel-send] .us-search input::placeholder { color: rgba(255,255,255,.4); }
[data-unpeel-send] .us-list { max-height: 300px; overflow-y: auto; padding: 0 6px; scrollbar-width: none; }
[data-unpeel-send] .us-list::-webkit-scrollbar { display: none; }
[data-unpeel-send] .us-section { padding: 8px 10px 4px; font-size: 11px; font-weight: 500;
  color: rgba(255,255,255,.4); }
[data-unpeel-send] .us-row { display: flex; align-items: center; gap: 9px; padding: 6px 10px;
  border-radius: 8px; cursor: pointer; }
[data-unpeel-send] .us-row.active { background: rgba(255,255,255,.08); }
[data-unpeel-send] .us-icon { flex: none; width: 24px; height: 24px; border-radius: 6px;
  display: flex; align-items: center; justify-content: center;
  background: rgba(255,255,255,.08); color: rgba(255,255,255,.85); }
[data-unpeel-send] .us-icon svg { display: block; }
[data-unpeel-send] .us-text { min-width: 0; flex: 1; }
[data-unpeel-send] .us-name { font-weight: 500; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
[data-unpeel-send] .us-project { display: flex; align-items: center; gap: 5px; font-size: 11.5px;
  font-weight: 600; color: rgba(255,255,255,.7); }
[data-unpeel-send] .us-project span:last-child { min-width: 0; white-space: nowrap; overflow: hidden;
  text-overflow: ellipsis; }
[data-unpeel-send] .us-dot { flex: none; width: 7px; height: 7px; border-radius: 50%;
  background: rgba(255,255,255,.35); }
[data-unpeel-send].light .us-project { color: rgba(0,0,0,.6); }
[data-unpeel-send].light .us-dot { background: rgba(0,0,0,.25); }
[data-unpeel-send] .us-meta { font-size: 11.5px; color: rgba(255,255,255,.5); white-space: nowrap;
  overflow: hidden; text-overflow: ellipsis; }
[data-unpeel-send] .us-empty { padding: 18px 16px; text-align: center; color: rgba(255,255,255,.5); }
[data-unpeel-send] .us-foot { margin: 6px 16px 0; padding-top: 8px; border-top: 1px solid rgba(255,255,255,.07);
  font-size: 11px; color: rgba(255,255,255,.4); }
[data-unpeel-send].light { background: #fff; color: rgba(0,0,0,.85);
  box-shadow: 0 2px 8px rgba(0,0,0,.08), 0 4px 16px rgba(0,0,0,.06), 0 0 0 1px rgba(0,0,0,.04); }
[data-unpeel-send].light .us-head, [data-unpeel-send].light .us-foot { border-color: rgba(0,0,0,.07); }
[data-unpeel-send].light .us-hint, [data-unpeel-send].light .us-section,
[data-unpeel-send].light .us-foot, [data-unpeel-send].light .us-meta { color: rgba(0,0,0,.45); }
[data-unpeel-send].light .us-search { background: rgba(0,0,0,.05); color: rgba(0,0,0,.4); }
[data-unpeel-send].light .us-search input { color: rgba(0,0,0,.85); caret-color: rgba(0,0,0,.85); }
[data-unpeel-send].light .us-search input::placeholder { color: rgba(0,0,0,.35); }
[data-unpeel-send].light .us-row.active { background: rgba(0,0,0,.05); }
[data-unpeel-send].light .us-icon { background: rgba(0,0,0,.06); color: rgba(0,0,0,.75); }
`;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text != null) node.textContent = text;
  return node;
}

function icon(svg) {
  const span = el("span", "us-icon");
  span.innerHTML = svg; // build-time constants only, never page or session data
  return span;
}

function ensureStyle() {
  if (document.getElementById("unpeel-send-style")) return;
  const style = el("style");
  style.id = "unpeel-send-style";
  style.textContent = PICKER_CSS;
  (document.head || document.documentElement).appendChild(style);
}

/** Agentation renders its toolbar inside <agentation-toolbar>'s shadow root. */
function toolbarRoot() {
  return document.querySelector("agentation-toolbar")?.shadowRoot || document;
}

/** Agentation's toolbar pill, to anchor the panel on. */
function toolbarRect() {
  const root = toolbarRoot();
  const bar = root.querySelector('[class*="toolbarContainer"]')
    || root.querySelector("[data-feedback-toolbar]");
  return bar ? { rect: bar.getBoundingClientRect(), bar } : null;
}

function isLightToolbar(bar) {
  const match = getComputedStyle(bar).backgroundColor.match(/\d+/g);
  return !!match && Number(match[0]) > 200;
}

let openPanel = null;

// The Mac app's folder colors (Theme.swift ProjectFolderColor), light / dark.
const FOLDER_COLORS = {
  sky: ["#2095C9", "#7DD3FC"],
  blue: ["#4F73E6", "#7EA6FF"],
  violet: ["#7B5BDA", "#B79CFF"],
  rose: ["#D75F8F", "#F79AC0"],
  amber: ["#B87511", "#F8C86A"],
  moss: ["#5F9A3D", "#9DD67A"],
  teal: ["#159B91", "#64DCCB"],
  graphite: ["#687083", "#B8BCC8"],
};

function projectLine(session, light) {
  const line = el("div", "us-project");
  const dot = el("span", "us-dot");
  const color = FOLDER_COLORS[session.color];
  if (color) dot.style.background = color[light ? 0 : 1];
  line.append(dot, el("span", null, session.project || "No project"));
  return line;
}

/** Agentation's own Settings toggle (not anything inside our panel). */
function settingsButton() {
  return [...toolbarRoot().querySelectorAll("button")].find(
    (b) => !b.closest("[data-unpeel-send]")
      && (b.getAttribute("aria-label") === "Settings" || b.title === "Settings")
  ) || null;
}

/** Resolves with the chosen session, or rejects when dismissed. */
function pickSession(sessions) {
  openPanel?.cancel();
  return new Promise((resolve, reject) => {
    ensureStyle();
    const panel = el("div");
    panel.setAttribute("data-unpeel-send", "");
    panel.setAttribute("data-feedback-toolbar", "");
    const head = el("div", "us-head");
    head.append(el("span", "us-title", "Send to session"));
    const searchBox = el("label", "us-search");
    const searchIcon = el("span");
    searchIcon.innerHTML = SEARCH_ICON;
    const search = el("input");
    search.placeholder = "Search open sessions";
    search.spellcheck = false;
    searchBox.append(searchIcon, search);
    const list = el("div", "us-list");
    const foot = el("div", "us-foot", "↑↓ move · ↵ send · esc close");
    panel.append(head, searchBox, list, foot);

    const anchor = toolbarRect();
    if (anchor) {
      const { rect, bar } = anchor;
      if (isLightToolbar(bar)) panel.classList.add("light");
      panel.style.right = `${Math.max(8, window.innerWidth - rect.right)}px`;
      if (rect.top > 380) {
        panel.style.bottom = `${window.innerHeight - rect.top + 8}px`;
      } else {
        panel.classList.add("below");
        panel.style.top = `${rect.bottom + 8}px`;
      }
    } else {
      panel.style.right = "20px";
      panel.style.bottom = "80px";
    }

    let visible = [];
    let active = 0;
    // Clicks on the toolbar itself (e.g. Settings) also count as outside.
    const onOutside = (event) => { if (!event.composedPath().includes(panel)) cancel(); };
    let stopWatching = () => {};
    const close = () => {
      stopWatching();
      panel.remove();
      document.removeEventListener("mousedown", onOutside, true);
      openPanel = null;
    };
    const choose = (session) => { close(); resolve(session); };
    const cancel = () => { close(); reject(new Error("cancelled")); };
    openPanel = { cancel };

    // One panel at a time: close Agentation's Settings now, and close this
    // panel whenever Settings opens.
    const settings = settingsButton();
    if (settings?.getAttribute("aria-expanded") === "true") settings.click();
    const watcher = settings && new MutationObserver(() => {
      if (settings.getAttribute("aria-expanded") === "true") cancel();
    });
    watcher?.observe(settings, { attributes: true, attributeFilter: ["aria-expanded"] });
    stopWatching = () => watcher?.disconnect();

    function row(session, index) {
      const node = el("div", "us-row" + (index === active ? " active" : ""));
      node.appendChild(icon(AGENT_ICONS[session.agent] || TERMINAL_ICON));
      const text = el("div", "us-text");
      text.append(
        projectLine(session, panel.classList.contains("light")),
        el("div", "us-name", session.title)
      );
      node.appendChild(text);
      node.title = session.agent ? `${session.agent} — ${session.title}` : session.title;
      node.addEventListener("mouseenter", () => { active = index; mark(); });
      node.addEventListener("click", (event) => { event.stopPropagation(); choose(session); });
      return node;
    }

    function render() {
      const q = search.value.trim().toLowerCase();
      const match = (s) => !q || [s.title, s.project, s.workspace, s.agent]
        .some((v) => v && v.toLowerCase().includes(q));
      // Sessions this tab sent to come first, most recent first.
      const order = recentKeys();
      const rank = (s) => order.indexOf(sessionKey(s));
      const recent = sessions.filter((s) => rank(s) >= 0 && match(s))
        .sort((a, b) => rank(a) - rank(b));
      const rest = sessions.filter((s) => rank(s) < 0);
      const here = rest.filter((s) => s.inThisProject && match(s));
      const others = rest.filter((s) => !s.inThisProject && match(s));
      visible = [...recent, ...here, ...others];
      active = Math.min(active, Math.max(visible.length - 1, 0));
      list.replaceChildren();
      if (!visible.length) {
        list.appendChild(el("div", "us-empty", sessions.length ? "No matching sessions" : "No open sessions"));
        return;
      }
      let index = 0;
      const section = (title, items) => {
        if (!items.length) return;
        list.appendChild(el("div", "us-section", title));
        items.forEach((s) => list.appendChild(row(s, index++)));
      };
      section("Recent in this tab", recent);
      section(bridge?.projectName || "This project", here);
      section(recent.length || here.length ? "Other sessions" : "Open sessions", others);
    }
    function mark() {
      const rows = list.querySelectorAll(".us-row");
      rows.forEach((node, i) => node.classList.toggle("active", i === active));
      rows[active]?.scrollIntoView({ block: "nearest" });
    }

    search.addEventListener("input", () => { active = 0; render(); });
    panel.addEventListener("keydown", (event) => {
      event.stopPropagation();
      if (event.key === "Escape") cancel();
      else if (event.key === "ArrowDown") { active = Math.min(active + 1, visible.length - 1); mark(); event.preventDefault(); }
      else if (event.key === "ArrowUp") { active = Math.max(active - 1, 0); mark(); event.preventDefault(); }
      else if (event.key === "Enter" && visible[active]) { choose(visible[active]); event.preventDefault(); }
    });
    // Don't let a click inside reach the page (or Agentation) at all.
    for (const type of ["mousedown", "mouseup", "click", "pointerdown", "pointerup"]) {
      panel.addEventListener(type, (event) => event.stopPropagation());
    }
    document.documentElement.appendChild(panel);
    setTimeout(() => document.addEventListener("mousedown", onOutside, true), 0);
    render();
    search.focus();
  });
}

// MARK: - Agentation sync
//
// When the Agentation MCP server runs on this Mac, the toolbar syncs its
// comments there; an agent that resolves one (agentation_resolve) makes it
// disappear from the page, the same as Agentation's own MCP flow.

// `agentationEndpoint` exists for the overlay's own headless test only.
const AGENTATION_ENDPOINT = bridge?.agentationEndpoint || "http://localhost:4747";
let agentationSessionId = null;

async function agentationServerUp() {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 800);
  try {
    const response = await nativeFetch(`${AGENTATION_ENDPOINT}/health`, { signal: controller.signal });
    return response.ok;
  } catch {
    return false;
  } finally {
    clearTimeout(timer);
  }
}

function resolveInstructions(annotations, synced) {
  if (!synced) return "";
  const ids = (annotations || []).map((a) => a.id).filter(Boolean);
  const sessionId = annotations?.find((a) => a.sessionId)?.sessionId || agentationSessionId;
  if (!ids.length) return "";
  return "\n\n---\nThese comments are synced to Agentation"
    + (sessionId ? ` (session ${sessionId})` : "")
    + ". As you finish each one, mark it done with the Agentation MCP tool "
    + "`agentation_resolve` so it disappears from the page. Annotation ids: "
    + ids.join(", ") + ".";
}

// MARK: - Comment images
//
// Pasted or dropped images upload to the Host as soon as they land in a
// comment (`/browser-bridge/image`: a token line, then the raw bytes); a send
// names the ids it uses and the Host copies them into the chosen Session's
// gallery, putting each absolute path where the overlay left a placeholder.

async function uploadImage(file) {
  if (!bridge) throw new Error("Unpeel bridge unavailable");
  const header = JSON.stringify({ token: bridge.token }) + "\n";
  const response = await nativeFetch(`${base}/image`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: new Blob([header, file]),
  });
  const json = await response.json().catch(() => ({}));
  if (!response.ok || !json.image) throw new Error(json.error || `Unpeel answered ${response.status}`);
  return json.image;
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Synced comments: put the image paths into the Agentation server's copy of
 * the comment, so an agent reading it over the Agentation MCP sees them.
 * Waits for uploads and for Agentation's own sync to land first.
 */
async function mirrorPathsToAgentation(annotation, images) {
  for (let i = 0; i < 40 && images.some((image) => image.uploading); i += 1) await sleep(500);
  const ready = images.filter((image) => image.path);
  if (!ready.length) return;
  const comment = stripFooter(annotation.comment);
  const text = `${comment}\n\n${ready.map((image) => `[Image #${image.n}]: ${image.path}`).join("\n")}\n${IMAGE_NOTE}`;
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    await sleep(400 * attempt);
    const sessionId = annotation.sessionId || agentationSessionId;
    if (!sessionId) continue;
    try {
      const session = await (await nativeFetch(`${AGENTATION_ENDPOINT}/sessions/${sessionId}`)).json();
      const remote = (session.annotations || []).find((a) => a.id === annotation.id)
        || (session.annotations || []).find((a) => stripFooter(a.comment) === comment);
      if (!remote) continue;
      if (remote.comment !== text) {
        await nativeFetch(`${AGENTATION_ENDPOINT}/annotations/${remote.id}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ comment: text }),
        });
      }
      return;
    } catch {
      // Server went away; the send to the session still carries the paths.
    }
  }
}

let commentImages = null;

// MARK: - Recent sessions (per browser tab)
//
// sessionStorage is per tab, so each tab remembers the sessions it sent to,
// most recent first. Storage can throw (blocked or opaque origins): then the
// picker just keeps its normal order.
const RECENT_KEY = "unpeel-send-recent-v1";
const sessionKey = (s) => `${s.home || ""}|${s.id}`;
function recentKeys() {
  try {
    const list = JSON.parse(sessionStorage.getItem(RECENT_KEY) || "[]");
    return Array.isArray(list) ? list.filter((k) => typeof k === "string") : [];
  } catch {
    return [];
  }
}
function rememberRecent(session) {
  try {
    const key = sessionKey(session);
    const next = [key, ...recentKeys().filter((k) => k !== key)].slice(0, 20);
    sessionStorage.setItem(RECENT_KEY, JSON.stringify(next));
  } catch {
    // Not remembered; ordering falls back to the default.
  }
}

async function sendToSession(output, annotations, synced) {
  if (!bridge) throw new Error("Unpeel bridge unavailable");
  const { sessions = [] } = await bridgeCall("/sessions", { projectId: bridge.projectId });
  const session = await pickSession(sessions);
  const expanded = commentImages ? commentImages.expand(output, annotations) : { text: output, images: [] };
  const text = expanded.text + resolveInstructions(annotations, synced);
  await bridgeCall("/send", { sessionId: session.id, home: session.home, text, images: expanded.images });
  rememberRecent(session);
}

// MARK: - Mount (top-level documents only, once)

async function mount() {
  if (window.top !== window || window.__unpeelAgentationMounted) return;
  window.__unpeelAgentationMounted = true;
  // Before Agentation reads its settings: detailed output, once per origin.
  applyDefaultSettings();
  const synced = await agentationServerUp();
  commentImages = createCommentImages({
    upload: uploadImage,
    syncToServer: synced ? mirrorPathsToAgentation : null,
  });
  const container = document.createElement("div");
  container.setAttribute("data-unpeel-agentation", "");
  document.documentElement.appendChild(container);
  createRoot(container).render(
    <Agentation
      endpoint={synced ? AGENTATION_ENDPOINT : undefined}
      onSessionCreated={(id) => { agentationSessionId = id; }}
      onSubmit={(output, annotations) => sendToSession(output, annotations, synced)}
      onAnnotationAdd={commentImages.onAnnotationAdd}
      onAnnotationUpdate={commentImages.onAnnotationUpdate}
      onAnnotationDelete={commentImages.onAnnotationDelete}
      onAnnotationsClear={commentImages.onAnnotationsClear}
    />
  );
  commentImages.start();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", mount, { once: true });
} else {
  mount();
}
