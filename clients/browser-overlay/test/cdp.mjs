// Minimal headless-Chrome driver over the DevTools protocol (Node's built-in
// WebSocket). Headless with a throwaway profile: no window, no user data.
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, existsSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

export const CHROME = process.env.UNPEEL_TEST_CHROME
  || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";

export async function launch() {
  const profile = mkdtempSync(join(process.env.UNPEEL_TEST_TMP || tmpdir(), "overlay-chrome-"));
  const proc = spawn(CHROME, [
    "--headless=new", `--user-data-dir=${profile}`, "--remote-debugging-port=0",
    "--no-first-run", "--no-default-browser-check", "--disable-extensions",
    "--disable-features=LocalNetworkAccessChecks", "--hide-scrollbars",
    "--window-size=1100,760", "about:blank",
  ], { stdio: "ignore" });
  // Never leave a headless Chrome behind, even when an assertion throws.
  process.on("exit", () => { try { proc.kill("SIGKILL"); rmSync(profile, { recursive: true, force: true }); } catch {} });
  const portFile = join(profile, "DevToolsActivePort");
  for (let i = 0; i < 100 && !existsSync(portFile); i += 1) await new Promise((r) => setTimeout(r, 100));
  const [port] = readFileSync(portFile, "utf8").split("\n");
  const version = await (await fetch(`http://127.0.0.1:${port}/json/version`)).json();
  const ws = new WebSocket(version.webSocketDebuggerUrl);
  await new Promise((resolve, reject) => { ws.onopen = resolve; ws.onerror = reject; });
  let nextId = 1;
  const pending = new Map();
  const listeners = [];
  ws.onmessage = (message) => {
    const data = JSON.parse(message.data);
    if (data.id && pending.has(data.id)) {
      const { resolve, reject } = pending.get(data.id);
      pending.delete(data.id);
      if (data.error) reject(new Error(JSON.stringify(data.error)));
      else resolve(data.result);
    } else if (data.method) {
      for (const listener of listeners) listener(data);
    }
  };
  const send = (method, params = {}, sessionId) => new Promise((resolve, reject) => {
    const id = nextId++;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params, sessionId }));
  });
  const { targetId } = await send("Target.createTarget", { url: "about:blank" });
  const { sessionId } = await send("Target.attachToTarget", { targetId, flatten: true });
  const page = (method, params) => send(method, params, sessionId);
  await page("Page.enable");
  await page("Runtime.enable");
  const consoleLines = [];
  listeners.push((event) => {
    if (event.sessionId !== sessionId) return;
    if (event.method === "Runtime.consoleAPICalled") {
      consoleLines.push(event.params.args.map((a) => a.value ?? a.description).join(" "));
    }
    if (event.method === "Runtime.exceptionThrown") {
      consoleLines.push("EXCEPTION " + JSON.stringify(event.params.exceptionDetails.exception?.description || event.params.exceptionDetails.text));
    }
  });
  const waitFor = (method) => new Promise((resolve) => {
    const listener = (event) => {
      if (event.sessionId === sessionId && event.method === method) {
        listeners.splice(listeners.indexOf(listener), 1);
        resolve(event.params);
      }
    };
    listeners.push(listener);
  });
  async function evaluate(expression) {
    const result = await page("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true });
    if (result.exceptionDetails) throw new Error(result.exceptionDetails.exception?.description || result.exceptionDetails.text);
    return result.result.value;
  }
  async function navigate(url) {
    const loaded = waitFor("Page.loadEventFired");
    await page("Page.navigate", { url });
    await loaded;
  }
  async function click(x, y) {
    for (const type of ["mouseMoved", "mousePressed", "mouseReleased"]) {
      await page("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
    }
  }
  async function key(keyName, code, text) {
    await page("Input.dispatchKeyEvent", { type: "keyDown", key: keyName, code, text, windowsVirtualKeyCode: keyName === "Enter" ? 13 : 0 });
    await page("Input.dispatchKeyEvent", { type: "keyUp", key: keyName, code, windowsVirtualKeyCode: keyName === "Enter" ? 13 : 0 });
  }
  async function type(text) { await page("Input.insertText", { text }); }
  async function screenshot(clip) {
    const { data } = await page("Page.captureScreenshot", { format: "png", clip: clip && { ...clip, scale: 2 } , captureBeyondViewport: false });
    return Buffer.from(data, "base64");
  }
  async function close() {
    try { ws.close(); } catch {}
    proc.kill("SIGTERM");
    await new Promise((r) => setTimeout(r, 300));
    rmSync(profile, { recursive: true, force: true });
  }
  return { page, evaluate, navigate, click, key, type, screenshot, close, consoleLines };
}

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
