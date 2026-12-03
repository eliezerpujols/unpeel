// Headless check of the overlay: images in comments and the detailed-output
// default, against the built bundle, a mock browser bridge and a mock
// Agentation server (never the real ones). Headless Chrome with a throwaway
// profile; nothing is shown on screen.
//
//   npm test                     # assertions only
//   OUT=<dir> npm test           # also writes screenshots + the send payload
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { randomBytes } from "node:crypto";
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { CHROME, launch, sleep } from "./cdp.mjs";

if (!existsSync(CHROME)) {
  console.log(`skipped: no Chrome at ${CHROME} (set UNPEEL_TEST_CHROME)`);
  process.exit(0);
}

const OUT = process.env.OUT || null;
if (OUT) mkdirSync(OUT, { recursive: true });
const bundle = readFileSync(new URL("../../../crates/unpeel-core/assets/browser/agentation-overlay.js", import.meta.url), "utf8");
const TOKEN = randomBytes(32).toString("hex");
const staging = mkdtempSync(join(process.env.UNPEEL_TEST_TMP || tmpdir(), "overlay-staging-"));
// OUT keeps the staged images: send.json points at them.
if (!OUT) process.on("exit", () => rmSync(staging, { recursive: true, force: true }));

// MARK: - Mock servers

const listen = (server) => new Promise((resolve) => server.listen(0, "127.0.0.1", () => resolve(server.address().port)));
const cors = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PATCH, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "content-type",
  "Access-Control-Allow-Private-Network": "true",
};
const body = (req) => new Promise((resolve) => {
  const chunks = [];
  req.on("data", (c) => chunks.push(c));
  req.on("end", () => resolve(Buffer.concat(chunks)));
});
const reply = (res, status, json) => {
  res.writeHead(status, { ...cors, "Content-Type": "application/json" });
  res.end(JSON.stringify(json));
};

const sends = [];
const uploads = [];
function kind(bytes) {
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) return "png";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  return null;
}
const bridgePort = await listen(createServer(async (req, res) => {
  if (req.method === "OPTIONS") return reply(res, 204, {});
  const raw = await body(req);
  if (req.url === "/browser-bridge/image") {
    const split = raw.indexOf(0x0a);
    const header = JSON.parse(raw.subarray(0, split).toString());
    if (header.token !== TOKEN) return reply(res, 401, { error: "unauthorized" });
    const bytes = raw.subarray(split + 1);
    const ext = kind(bytes);
    if (!ext) return reply(res, 415, { error: "only PNG, JPEG, GIF and WebP images can be attached" });
    const id = randomBytes(16).toString("hex");
    const path = join(staging, `agentation-${id}.${ext}`);
    writeFileSync(path, bytes);
    uploads.push({ id, path });
    return reply(res, 200, { image: { id, path, contentType: `image/${ext === "jpg" ? "jpeg" : ext}`, size: bytes.length } });
  }
  const json = JSON.parse(raw.toString() || "{}");
  if (json.token !== TOKEN) return reply(res, 401, { error: "unauthorized" });
  if (req.url === "/browser-bridge/sessions") {
    return reply(res, 200, { sessions: [{ id: "s1", title: "Fix the pricing page", project: "Storefront", workspace: "Mac", home: "/h", agent: "claude-code", color: "teal", inThisProject: true }, { id: "s2", title: "Other repo agent", project: "Elsewhere", workspace: "Mac", home: "/h", agent: "codex", color: "rose", inThisProject: false }] });
  }
  if (req.url === "/browser-bridge/send") {
    sends.push(json);
    return reply(res, 200, { ok: true });
  }
  reply(res, 404, { error: "not found" });
}));

const agentation = { sessions: new Map(), patches: [] };
const agentationPort = await listen(createServer(async (req, res) => {
  if (req.method === "OPTIONS") return reply(res, 204, {});
  const raw = (await body(req)).toString();
  const json = raw ? JSON.parse(raw) : {};
  const url = new URL(req.url, "http://x");
  let m;
  if (url.pathname === "/health") return reply(res, 200, { ok: true });
  if (req.method === "POST" && url.pathname === "/sessions") {
    const session = { id: `as${agentation.sessions.size + 1}`, url: json.url, annotations: [] };
    agentation.sessions.set(session.id, session);
    return reply(res, 200, session);
  }
  if ((m = url.pathname.match(/^\/sessions\/([^/]+)$/)) && req.method === "GET") {
    const session = agentation.sessions.get(m[1]);
    return session ? reply(res, 200, session) : reply(res, 404, {});
  }
  if ((m = url.pathname.match(/^\/sessions\/([^/]+)\/annotations$/)) && req.method === "POST") {
    const session = agentation.sessions.get(m[1]);
    session.annotations.push({ ...json });
    return reply(res, 200, json);
  }
  if ((m = url.pathname.match(/^\/annotations\/([^/]+)$/)) && req.method === "PATCH") {
    for (const session of agentation.sessions.values()) {
      const found = session.annotations.find((a) => a.id === m[1]);
      if (found) Object.assign(found, json);
    }
    agentation.patches.push({ id: m[1], ...json });
    return reply(res, 200, json);
  }
  reply(res, 200, {});
}));

const PAGE = `<!doctype html><html><head><meta charset="utf-8"><title>Storefront</title>
<style>body{margin:0;font:16px/1.5 system-ui,-apple-system,sans-serif;color:#1d1d1f;background:#f5f5f7}
header{padding:18px 40px;background:#fff;border-bottom:1px solid #e5e5ea;font-weight:600}
main{padding:40px;display:grid;grid-template-columns:repeat(3,220px);gap:20px}
.card{background:#fff;border-radius:14px;padding:22px;box-shadow:0 1px 3px rgba(0,0,0,.08)}
.card h2{margin:0 0 6px;font-size:18px}.price{font-size:30px;font-weight:700;white-space:nowrap;overflow:hidden;width:120px}
button{margin-top:14px;border:0;border-radius:8px;background:#0a66ff;color:#fff;padding:8px 14px;font:inherit}</style></head>
<body><header>Storefront</header><main>
<div class="card"><h2>Starter</h2><div class="price">$9/month</div><button>Choose</button></div>
<div class="card"><h2 id="pro">Pro</h2><div class="price" id="price">$29.99/month billed yearly</div><button>Choose</button></div>
<div class="card"><h2>Team</h2><div class="price">$99/month</div><button>Choose</button></div>
</main></body></html>`;
const pagePort = await listen(createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "text/html" });
  res.end(PAGE);
}));
const ORIGIN = `http://127.0.0.1:${pagePort}`;

// MARK: - Browser helpers

const b = await launch();
await b.page("Page.addScriptToEvaluateOnNewDocument", {
  source: `(function(){const UNPEEL_BRIDGE=${JSON.stringify({
    port: bridgePort, token: TOKEN, projectId: "p", projectName: "Storefront",
    agentationEndpoint: `http://127.0.0.1:${agentationPort}`,
  })};\n${bundle}\n})();`,
});
await b.page("Emulation.setDeviceMetricsOverride", { width: 1100, height: 760, deviceScaleFactor: 2, mobile: false });

const SHADOW = `document.querySelector("agentation-toolbar").shadowRoot`;
const shadowEval = (fn) => b.evaluate(`(${fn})(${SHADOW})`);
async function until(what, fn, timeout = 6000) {
  const start = Date.now();
  for (;;) {
    const value = await fn();
    if (value) return value;
    if (Date.now() - start > timeout) throw new Error(`timed out waiting for ${what}`);
    await sleep(100);
  }
}
async function centerOf(selectorExpr) {
  return b.evaluate(`(() => { const r = (${selectorExpr}).getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
}
async function clickButton(label) {
  const point = await shadowEval(`(s) => { const el = [...s.querySelectorAll("button")].find((x) => x.getAttribute("aria-label") === ${JSON.stringify(label)}); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }`);
  assert.ok(point, `button ${label}`);
  await b.click(point.x, point.y);
}
const popupTextarea = `[...${SHADOW}.querySelectorAll("[data-annotation-editor] textarea")].find((t) => !t.readOnly)`;
const strip = () => b.evaluate(`(() => { const t = ${popupTextarea}; const s = t && t.closest("[data-annotation-editor]").querySelector("[data-unpeel-images]"); return s ? [...s.querySelectorAll(".ui-item")].map((i) => ({ label: i.title, thumb: !!i.querySelector("img").getAttribute("src"), uploading: i.classList.contains("uploading"), removable: !!i.querySelector(".ui-remove") })) : null; })()`);
const value = () => b.evaluate(`${popupTextarea}?.value ?? null`);

/** A real PNG drawn in the page, delivered as a synthetic paste or drop. */
function imageEvent(kind, color, label) {
  return b.evaluate(`(async () => {
    const c = document.createElement("canvas"); c.width = 640; c.height = 400;
    const g = c.getContext("2d"); g.fillStyle = ${JSON.stringify(color)}; g.fillRect(0, 0, 640, 400);
    g.fillStyle = "#fff"; g.font = "bold 64px system-ui"; g.fillText(${JSON.stringify(label)}, 40, 220);
    const blob = await new Promise((r) => c.toBlob(r, "image/png"));
    const dt = new DataTransfer(); dt.items.add(new File([blob], "shot.png", { type: "image/png" }));
    const t = ${popupTextarea}; t.focus();
    const e = ${kind === "paste"
      ? `new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true, composed: true })`
      : `new DragEvent("drop", { dataTransfer: dt, bubbles: true, cancelable: true, composed: true })`};
    t.dispatchEvent(e); return e.defaultPrevented;
  })()`);
}
function textPaste(text) {
  return b.evaluate(`(() => { const dt = new DataTransfer(); dt.setData("text/plain", ${JSON.stringify(text)});
    const t = ${popupTextarea}; const e = new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true, composed: true });
    t.dispatchEvent(e); return e.defaultPrevented; })()`);
}
async function shotPopup(name) {
  if (!OUT) return;
  const rect = await b.evaluate(`(() => { const p = ${popupTextarea}.closest("[data-annotation-popup]"); const r = p.getBoundingClientRect(); return { x: r.x, y: r.y, width: r.width, height: r.height }; })()`);
  const pad = 70;
  writeFileSync(join(OUT, name), await b.screenshot({ x: Math.max(0, rect.x - pad), y: Math.max(0, rect.y - pad), width: rect.width + pad * 2, height: rect.height + pad * 2 }));
}

// MARK: - 1. Detailed by default, once

await b.navigate(ORIGIN + "/");
await until("toolbar", () => b.evaluate(`!!document.querySelector("agentation-toolbar")?.shadowRoot?.querySelector("button")`));
const settings = () => b.evaluate(`JSON.parse(localStorage.getItem("feedback-toolbar-settings") || "{}")`);
assert.equal((await settings()).outputDetail, "detailed", "first load sets detailed");
assert.equal(await b.evaluate(`localStorage.getItem("unpeel-agentation-defaults-v1")`), "1");
// The user picks another level in Agentation's Settings…
await clickButton("Start feedback mode"); // expands the toolbar
await sleep(600);
await clickButton("Settings");
await sleep(1200); // let the panel finish opening
const cycled = await shadowEval(`(s) => { const el = [...s.querySelectorAll("button")].find((x) => x.textContent.trim() === "Detailed"); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }`);
await b.click(cycled.x, cycled.y);
await sleep(500);
const picked = (await settings()).outputDetail;
assert.notEqual(picked, "detailed", "the cycle button changed the level");
// …and a reload keeps it.
await b.navigate(ORIGIN + "/");
await until("toolbar", () => b.evaluate(`!!document.querySelector("agentation-toolbar")?.shadowRoot?.querySelector("button")`));
await sleep(300);
assert.equal((await settings()).outputDetail, picked, "the user's choice is not forced back");
// An origin that already had settings gets detailed once, other keys kept.
await b.evaluate(`localStorage.removeItem("unpeel-agentation-defaults-v1"); localStorage.setItem("feedback-toolbar-settings", JSON.stringify({ outputDetail: "compact", annotationColorId: "green" }))`);
await b.navigate(ORIGIN + "/");
await until("toolbar", () => b.evaluate(`!!document.querySelector("agentation-toolbar")?.shadowRoot?.querySelector("button")`));
await sleep(300);
assert.equal((await settings()).outputDetail, "detailed");
assert.equal((await settings()).annotationColorId, "green");
console.log("ok - detailed by default, once per origin");

// MARK: - 2. Images in a comment

async function compose(theme) {
  await b.evaluate(`localStorage.setItem("feedback-toolbar-theme", ${JSON.stringify(theme)})`);
  await b.navigate(ORIGIN + "/");
  await until("toolbar", () => b.evaluate(`!!document.querySelector("agentation-toolbar")?.shadowRoot?.querySelector("button")`));
  await sleep(400);
  await clickButton("Start feedback mode");
  await sleep(500);
  const target = await centerOf(`document.getElementById("price")`);
  await b.click(target.x, target.y);
  await until("comment popup", () => b.evaluate(`!!(${popupTextarea})`));
  await sleep(400);
  await b.evaluate(`${popupTextarea}.focus()`);
  await b.type("The price wraps out of the card");
  assert.equal(await imageEvent("paste", "#d93025", "Pro card"), true, "image paste is handled");
  await b.type("— it should look like");
  assert.equal(await imageEvent("drop", "#188038", "Expected"), true, "image drop is handled");
  await until("uploads", async () => (await strip())?.every((i) => !i.uploading && i.thumb));
  return value();
}

let text = await compose("dark");
assert.equal(text, "The price wraps out of the card [Image #1] — it should look like [Image #2] ");
let items = await strip();
assert.deepEqual(items.map((i) => i.label), ["[Image #1]", "[Image #2]"]);
assert.ok(items.every((i) => i.thumb && i.removable));
await shotPopup("comment-two-images-dark.png");

// A text paste is left to the browser: not intercepted, no image.
assert.equal(await textPaste("plain words"), false, "text paste is not intercepted");
assert.equal((await strip()).length, 2);

// A third image, then remove it: thumbnail and token both go.
await imageEvent("paste", "#1a73e8", "Extra");
await until("third upload", async () => (await strip())?.length === 3 && (await strip()).every((i) => !i.uploading));
assert.match(await value(), /\[Image #3\]/);
const removeAt = await b.evaluate(`(() => { const t = ${popupTextarea}; const r = t.closest("[data-annotation-editor]").querySelectorAll(".ui-remove")[2].getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; })()`);
await b.click(removeAt.x, removeAt.y);
await sleep(200);
assert.equal((await strip()).length, 2);
assert.equal(await value(), text, "removing #3 removes its token");
console.log("ok - paste/drop add tokens and thumbnails; remove drops both; text paste untouched");

// Add the comment (Enter), then reopen it: the images are still there.
await b.key("Enter", "Enter", "\r");
await until("annotation stored", () => b.evaluate(`Object.keys(JSON.parse(localStorage.getItem("unpeel-agentation-images-v1") || "{}")).length === 1`));
const stored = await b.evaluate(`Object.values(JSON.parse(localStorage.getItem("unpeel-agentation-images-v1")))[0]`);
assert.equal(stored.comment, text.trim());
assert.deepEqual(stored.images.map((i) => i.n), [1, 2]);
await sleep(600);
const marker = await shadowEval(`(s) => { const m = s.querySelector("[data-annotation-marker]"); const r = m.getBoundingClientRect(); return { x: r.x + r.width / 2, y: r.y + r.height / 2 }; }`);
await b.click(marker.x, marker.y);
await until("edit card", () => b.evaluate(`!!(${popupTextarea})?.closest("[data-annotation-card]")`));
await sleep(300);
items = await strip();
assert.deepEqual(items.map((i) => i.label), ["[Image #1]", "[Image #2]"], "editing keeps the images");
assert.ok(items.every((i) => i.thumb && i.removable));
await b.key("Escape", "Escape");
await sleep(500);
console.log("ok - editing a comment keeps its images");

// MARK: - 3. Send

await clickButton("Send Annotations");
await until("session picker", () => b.evaluate(`!!document.querySelector("[data-unpeel-send] .us-row")`));
await b.key("Enter", "Enter", "\r");
await until("send", () => sends.length === 1);
const sent = sends[0];
assert.equal(sent.sessionId, "s1");
assert.equal(sent.images.length, 2);
for (const [index, id] of sent.images.entries()) {
  assert.ok(uploads.some((u) => u.id === id), "sends name uploaded ids");
  assert.ok(sent.text.includes(`[Image #${index + 1}]: {{unpeel-image:${id}}}`), "each token gets its path line");
}
assert.ok(sent.text.includes(`${text.trim()}\n[Image #1]: `), "path lines follow the comment");
assert.ok(sent.text.includes("Read the image file at that path to see it."));
console.log("ok - send names the images and leaves a path line per token");

// Synced comment: the Agentation server's copy carries the staged paths.
await until("agentation mirror", () => agentation.patches.some((p) => p.comment?.includes("[Image #2]: ")), 15000);
const mirrored = agentation.patches.findLast((p) => p.comment?.includes("[Image #1]: ")).comment;
assert.ok(mirrored.startsWith(text.trim()));
for (const upload of uploads.slice(0, 2)) assert.ok(mirrored.includes(upload.path));
console.log("ok - synced comments carry the image paths on the Agentation server");

// Recent first: the tab remembers where it sent, and that session leads.
await until("recent remembered", () => b.evaluate(`sessionStorage.getItem("unpeel-send-recent-v1") === JSON.stringify(["/h|s1"])`), 15000);
await b.evaluate(`sessionStorage.setItem("unpeel-send-recent-v1", JSON.stringify(["/h|s2", "/h|s1"]))`);
// Agentation keeps Send busy for a moment after a send; retry the click.
await until("session picker again", async () => {
  if (await b.evaluate(`!!document.querySelector("[data-unpeel-send] .us-row")`)) return true;
  await clickButton("Send Annotations").catch(() => {});
  await sleep(400);
  return b.evaluate(`!!document.querySelector("[data-unpeel-send] .us-row")`);
}, 20000);
const order = JSON.parse(await b.evaluate(`JSON.stringify([...document.querySelectorAll("[data-unpeel-send] .us-section, [data-unpeel-send] .us-name")].map((n) => n.textContent))`));
assert.deepEqual(order.slice(0, 3), ["Recent in this tab", "Other repo agent", "Fix the pricing page"]);
await b.key("Escape", "Escape");
await until("picker closed", async () => !(await b.evaluate(`!!document.querySelector("[data-unpeel-send]")`)));
assert.equal(sends.length, 1, "dismissing the picker sends nothing");
console.log("ok - the picker lists this tab's recent sessions first, most recent first");

// MARK: - 4. Light screenshot (fresh comment)

await b.evaluate(`localStorage.removeItem("unpeel-agentation-images-v1"); for (const k of Object.keys(localStorage)) if (/^(feedback-annotations|agentation-session)-/.test(k)) localStorage.removeItem(k);`);
text = await compose("light");
await shotPopup("comment-two-images-light.png");

if (OUT) {
  writeFileSync(join(OUT, "send.json"), JSON.stringify({ text: sent.text, images: sent.images, staging }, null, 2));
}
const errors = b.consoleLines.filter((line) => /EXCEPTION|\[Unpeel\]/.test(line));
assert.deepEqual(errors, [], "no overlay errors");
await b.close();
console.log("all overlay checks passed");
process.exit(0);
