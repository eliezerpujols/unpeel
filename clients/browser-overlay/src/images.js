// Images in Agentation comments, like Claude Code's terminal: paste (⌘V) or
// drop an image into a comment and it is uploaded to the Host, an
// `[Image #N]` token goes in at the cursor, and a thumbnail strip appears
// under the text. On send every token gets the image's absolute path.
//
// Agentation has no image support, so this hooks its DOM. PINNED TO
// agentation 3.1.2 — re-check every selector below when bumping it:
//   - the toolbar renders into `<agentation-toolbar>`'s open shadow root;
//   - both the new-comment popup (`[data-annotation-popup]`) and the edit
//     card (`[data-annotation-card]`) render `[data-annotation-editor]` >
//     `[data-shared-note]` > `textarea` (React-controlled);
//   - the card's AnnotationEditor fiber is keyed by the annotation id;
//   - `[data-agentation-theme="light"|"dark"]` wraps everything.
// When any of that is missing the hook does nothing and Agentation works as
// before.

const STORE_KEY = "unpeel-agentation-images-v1";
const TYPES = /^image\/(png|jpeg|gif|webp)$/;
const MAX_BYTES = 20 * 1024 * 1024;
const PLACEHOLDER = (id) => `{{unpeel-image:${id}}}`;
export const IMAGE_NOTE = "Each [Image #N] above is an image the user attached to that comment, "
  + "saved as a file on this Mac. Read the image file at that path to see it.";
const FOOTER_LINE = /^\[Image #\d+\]: .*$/;

const token = (n) => `[Image #${n}]`;
const TOKEN_RE = /\[Image #(\d+)\]/g;

const STRIP_CSS = `
.unpeel-images { display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0 2px; }
.unpeel-images:empty { display: none; }
.unpeel-images .ui-item { position: relative; width: 52px; height: 52px; flex: none; border-radius: 8px;
  overflow: hidden; background: rgba(255,255,255,.1); box-shadow: inset 0 0 0 1px rgba(255,255,255,.1); }
.unpeel-images .ui-thumb { display: block; width: 100%; height: 100%; object-fit: cover; }
.unpeel-images .ui-thumb:not([src]) { visibility: hidden; }
.unpeel-images .ui-item.uploading .ui-thumb { opacity: .4; }
.unpeel-images .ui-label { position: absolute; left: 3px; bottom: 3px; padding: 1px 5px; border-radius: 5px;
  font: 600 10px/14px system-ui, -apple-system, sans-serif; color: #fff; background: rgba(0,0,0,.62); }
.unpeel-images .ui-item.uploading .ui-label::after { content: "…"; }
.unpeel-images .ui-remove { all: unset; position: absolute; top: 3px; right: 3px; width: 16px; height: 16px;
  cursor: pointer; display: flex; align-items: center; justify-content: center; border-radius: 50%;
  color: #fff; background: rgba(0,0,0,.62); font: 600 12px/1 system-ui, -apple-system, sans-serif; }
.unpeel-images .ui-remove:hover { background: rgba(0,0,0,.85); }
.unpeel-images .ui-error { flex-basis: 100%; font: 11.5px/1.3 system-ui, -apple-system, sans-serif; color: #ff8a80; }
[data-agentation-theme="light"] .unpeel-images .ui-item { background: rgba(0,0,0,.05); box-shadow: inset 0 0 0 1px rgba(0,0,0,.08); }
[data-agentation-theme="light"] .unpeel-images .ui-error { color: #c62828; }
textarea.unpeel-drop-target { outline: 2px dashed currentColor; outline-offset: -4px; }
`;

// MARK: - Stored attachments (per page origin, like Agentation's comments)

function loadStore() {
  try {
    const value = JSON.parse(localStorage.getItem(STORE_KEY) || "{}");
    return value && typeof value === "object" ? value : {};
  } catch {
    return {};
  }
}

/** Strip the path lines a synced comment may carry back from the server. */
export function stripFooter(comment) {
  const lines = String(comment || "").split("\n");
  const kept = lines.filter((line) => !FOOTER_LINE.test(line) && line !== IMAGE_NOTE);
  return kept.join("\n").replace(/\s+$/, "");
}

/**
 * Rewrite Agentation's output for sending: after each comment with images,
 * one `[Image #N]: {{unpeel-image:<id>}}` line per image (the Host swaps in
 * the absolute path), then one note telling the agent to read them.
 */
export function expandOutput(output, annotations, entryFor) {
  let text = output;
  let cursor = 0;
  const ids = [];
  const unplaced = [];
  for (const annotation of annotations || []) {
    const entry = entryFor(annotation);
    if (!entry) continue;
    const comment = stripFooter(annotation.comment);
    const images = entry.images
      .filter((image) => image.id && comment.includes(token(image.n)))
      .sort((a, b) => a.n - b.n);
    if (!images.length) continue;
    const lines = images.map((image) => `${token(image.n)}: ${PLACEHOLDER(image.id)}`);
    ids.push(...images.map((image) => image.id));
    const at = text.indexOf(annotation.comment, cursor);
    if (at >= 0) {
      const replacement = `${comment}\n${lines.join("\n")}`;
      text = text.slice(0, at) + replacement + text.slice(at + annotation.comment.length);
      cursor = at + replacement.length;
    } else {
      const excerpt = comment.length > 60 ? `${comment.slice(0, 60)}…` : comment;
      unplaced.push(`Images for "${excerpt}":\n${lines.join("\n")}`);
    }
  }
  if (!ids.length) return { text: output, images: [] };
  if (unplaced.length) text += `\n\n${unplaced.join("\n\n")}`;
  return { text: `${text}\n\n${IMAGE_NOTE}`, images: [...new Set(ids)] };
}

// MARK: - Textarea editing (React-controlled)

function setValue(textarea, value) {
  const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, "value").set;
  setter.call(textarea, value);
  textarea.dispatchEvent(new Event("input", { bubbles: true }));
}

function insertAtCursor(textarea, text) {
  const value = textarea.value;
  const focused = textarea.getRootNode().activeElement === textarea;
  const start = focused ? textarea.selectionStart : value.length;
  const end = focused ? textarea.selectionEnd : value.length;
  const before = value.slice(0, start);
  const after = value.slice(end);
  const lead = before && !/\s$/.test(before) ? " " : "";
  const trail = after && /^\s/.test(after) ? "" : " ";
  const inserted = lead + text + trail;
  setValue(textarea, before + inserted + after);
  const caret = before.length + inserted.length;
  textarea.setSelectionRange(caret, caret);
}

function removeToken(textarea, n) {
  const escaped = token(n).replace(/[[\]#]/g, "\\$&");
  const next = textarea.value
    .replace(new RegExp(` ?${escaped} ?`, "g"), (match) => (match.startsWith(" ") && match.endsWith(" ") ? " " : ""))
    .replace(/^ +/, "");
  setValue(textarea, next);
}

function makeThumb(file) {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const size = 96;
        const scale = Math.max(size / img.naturalWidth, size / img.naturalHeight);
        const canvas = document.createElement("canvas");
        canvas.width = size;
        canvas.height = size;
        const ctx = canvas.getContext("2d");
        const w = img.naturalWidth * scale;
        const h = img.naturalHeight * scale;
        ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
        resolve(canvas.toDataURL("image/jpeg", 0.75));
      } catch {
        resolve(null);
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    img.onerror = () => { URL.revokeObjectURL(url); resolve(null); };
    img.src = url;
  });
}

function imageFiles(list) {
  return [...(list || [])].filter((file) => TYPES.test(file.type));
}

/** The annotation id a card editor shows (its AnnotationEditor's key). */
function cardAnnotationId(card) {
  const form = card.querySelector("[data-annotation-editor]");
  const key = form && Object.keys(form).find((k) => k.startsWith("__reactFiber$"));
  let fiber = key ? form[key] : null;
  for (let i = 0; fiber && i < 8; i += 1, fiber = fiber.return) {
    if (fiber.key != null && fiber.memoizedProps?.variant === "card") return String(fiber.key);
  }
  return null;
}

// MARK: - The hook

/**
 * `upload(file)` resolves `{ id, path }` from the Host. `syncToServer`
 * (optional) mirrors paths into the Agentation server's copy of a comment.
 */
export function createCommentImages({ upload, syncToServer }) {
  const store = loadStore();
  const states = new WeakMap(); // textarea → { mode, annotationId, images }
  const wired = new WeakSet();
  let pendingCreate = null;
  let currentEdit = null;
  let root = null;

  function persist() {
    const out = {};
    for (const [id, entry] of Object.entries(store)) {
      const images = entry.images
        .filter((image) => image.id)
        .map(({ n, id: imageId, path, thumb }) => ({ n, id: imageId, path, thumb }));
      if (images.length) out[id] = { comment: entry.comment, images };
    }
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(out));
    } catch {
      // Quota or storage disabled: images still work until reload.
    }
  }

  function entryFor(annotation) {
    if (!annotation) return null;
    if (store[annotation.id]) return store[annotation.id];
    // A synced comment can come back under the server's id.
    const comment = stripFooter(annotation.comment);
    return Object.values(store).find((entry) => entry.comment === comment) || null;
  }

  function nextNumber(state, textarea) {
    let max = 0;
    for (const image of state.images) max = Math.max(max, image.n);
    for (const match of textarea.value.matchAll(TOKEN_RE)) max = Math.max(max, Number(match[1]));
    return max + 1;
  }

  async function addFiles(textarea, files) {
    const state = stateFor(textarea);
    if (!state || state.mode === "preview") return;
    for (const file of files) {
      const image = { n: nextNumber(state, textarea), id: null, path: null, thumb: null, uploading: true };
      state.images.push(image);
      insertAtCursor(textarea, token(image.n));
      render(textarea);
      makeThumb(file).then((thumb) => { image.thumb = thumb; render(textarea); });
      try {
        if (file.size > MAX_BYTES) throw new Error("Images can be up to 20 MB");
        const result = await upload(file);
        image.id = result.id;
        image.path = result.path;
        image.uploading = false;
        persist();
      } catch (error) {
        state.images = state.images.filter((other) => other !== image);
        if (textarea.isConnected) removeToken(textarea, image.n);
        state.error = error?.message || "Couldn't attach the image";
        setTimeout(() => { state.error = null; render(textarea); }, 4000);
      }
      render(textarea);
    }
  }

  function removeImage(textarea, image) {
    const state = stateFor(textarea);
    if (!state) return;
    state.images = state.images.filter((other) => other !== image);
    removeToken(textarea, image.n);
    render(textarea);
    textarea.focus();
  }

  function stateFor(textarea) {
    const card = textarea.closest("[data-annotation-card]");
    const previous = states.get(textarea);
    if (!card) {
      if (!previous) states.set(textarea, { mode: "create", images: [] });
      pendingCreate = states.get(textarea);
      return pendingCreate;
    }
    const annotationId = cardAnnotationId(card);
    const editing = !textarea.readOnly;
    const saved = annotationId ? store[annotationId] : null;
    if (editing) {
      if (previous?.mode !== "edit" || previous.annotationId !== annotationId) {
        // Edit a copy: Cancel must leave the saved images alone.
        states.set(textarea, {
          mode: "edit",
          annotationId,
          images: (saved?.images || []).map((image) => ({ ...image })),
        });
        // A synced comment may have come back with its path lines.
        const stripped = stripFooter(textarea.value);
        if (stripped !== textarea.value) setValue(textarea, stripped);
      }
      currentEdit = states.get(textarea);
      return currentEdit;
    }
    states.set(textarea, { mode: "preview", annotationId, images: saved?.images || [] });
    return states.get(textarea);
  }

  function render(textarea) {
    const state = states.get(textarea);
    const note = textarea.closest("[data-shared-note]") || textarea;
    let strip = state?.strip;
    if (!strip) {
      strip = document.createElement("div");
      strip.className = "unpeel-images";
      strip.setAttribute("data-unpeel-images", "");
      if (state) state.strip = strip;
    }
    if (note.nextElementSibling !== strip) note.after(strip);
    strip.replaceChildren();
    if (!state) return;
    const editable = state.mode !== "preview";
    for (const image of [...state.images].sort((a, b) => a.n - b.n)) {
      const item = document.createElement("div");
      item.className = `ui-item${image.uploading ? " uploading" : ""}`;
      const thumb = document.createElement("img");
      thumb.className = "ui-thumb";
      thumb.alt = "";
      if (image.thumb) thumb.src = image.thumb;
      const label = document.createElement("span");
      label.className = "ui-label";
      label.textContent = `#${image.n}`;
      item.title = token(image.n);
      item.append(thumb, label);
      if (editable) {
        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "ui-remove";
        remove.setAttribute("aria-label", `Remove ${token(image.n)}`);
        remove.textContent = "×";
        // Keep focus (and Agentation's popup) where it is.
        remove.addEventListener("mousedown", (event) => event.preventDefault());
        remove.addEventListener("click", (event) => {
          event.stopPropagation();
          removeImage(textarea, image);
        });
        item.appendChild(remove);
      }
      strip.appendChild(item);
    }
    if (state.error) {
      const error = document.createElement("div");
      error.className = "ui-error";
      error.textContent = state.error;
      strip.appendChild(error);
    }
  }

  function wire(textarea) {
    if (wired.has(textarea)) return;
    wired.add(textarea);
    textarea.addEventListener("paste", (event) => {
      const files = imageFiles(event.clipboardData?.files);
      if (!files.length || textarea.readOnly) return; // text pastes are Agentation's
      event.preventDefault();
      event.stopPropagation();
      addFiles(textarea, files);
    }, true);
    const hasFiles = (event) => [...(event.dataTransfer?.types || [])].includes("Files");
    for (const type of ["dragenter", "dragover"]) {
      textarea.addEventListener(type, (event) => {
        if (!hasFiles(event) || textarea.readOnly) return;
        event.preventDefault();
        event.stopPropagation();
        event.dataTransfer.dropEffect = "copy";
        textarea.classList.add("unpeel-drop-target");
      }, true);
    }
    textarea.addEventListener("dragleave", () => textarea.classList.remove("unpeel-drop-target"));
    textarea.addEventListener("drop", (event) => {
      textarea.classList.remove("unpeel-drop-target");
      const files = imageFiles(event.dataTransfer?.files);
      if (!files.length || textarea.readOnly) return;
      event.preventDefault();
      event.stopPropagation();
      textarea.focus();
      addFiles(textarea, files);
    }, true);
    // Deleting a token by hand drops its image, like Claude Code.
    textarea.addEventListener("input", () => {
      const state = states.get(textarea);
      if (!state || state.mode === "preview") return;
      const kept = state.images.filter((image) => textarea.value.includes(token(image.n)));
      if (kept.length !== state.images.length) {
        state.images = kept;
        render(textarea);
      }
    });
  }

  function scan() {
    if (!root) return;
    for (const textarea of root.querySelectorAll("[data-annotation-editor] textarea")) {
      wire(textarea);
      stateFor(textarea);
      render(textarea);
    }
  }

  function attach(shadow) {
    root = shadow;
    if (!shadow.querySelector("style[data-unpeel-images]")) {
      const style = document.createElement("style");
      style.setAttribute("data-unpeel-images", "");
      style.textContent = STRIP_CSS;
      shadow.appendChild(style);
    }
    let queued = false;
    const observer = new MutationObserver((records) => {
      // Ignore our own strip updates.
      if (records.every((r) => r.target.closest?.("[data-unpeel-images]") || r.target.matches?.("[data-unpeel-images]"))) return;
      if (queued) return;
      queued = true;
      requestAnimationFrame(() => {
        queued = false;
        try { scan(); } catch (error) { console.warn("[Unpeel] comment images:", error); }
      });
    });
    observer.observe(shadow, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ["readonly", "data-annotation-popup", "data-state", "data-preview"],
    });
    scan();
  }

  function start() {
    const tryAttach = () => {
      const shadow = document.querySelector("agentation-toolbar")?.shadowRoot;
      if (!shadow) return false;
      attach(shadow);
      return true;
    };
    if (tryAttach()) return;
    const observer = new MutationObserver(() => { if (tryAttach()) observer.disconnect(); });
    observer.observe(document.documentElement, { childList: true, subtree: true });
  }

  function bind(annotation, state) {
    const comment = stripFooter(annotation.comment);
    const images = (state?.images || []).filter((image) => comment.includes(token(image.n)));
    if (images.length) store[annotation.id] = { comment, images };
    else delete store[annotation.id];
    persist();
    if (images.length) syncToServer?.(annotation, images);
  }

  return {
    start,
    entryFor,
    expand: (output, annotations) => expandOutput(output, annotations, entryFor),
    onAnnotationAdd(annotation) {
      bind(annotation, pendingCreate);
      pendingCreate = null;
    },
    onAnnotationUpdate(annotation) {
      const state = currentEdit?.annotationId === annotation.id ? currentEdit : store[annotation.id];
      bind(annotation, state);
      currentEdit = null;
    },
    onAnnotationDelete(annotation) {
      delete store[annotation.id];
      persist();
    },
    onAnnotationsClear(annotations) {
      for (const annotation of annotations || []) delete store[annotation.id];
      persist();
    },
  };
}

// MARK: - Detailed output by default

const SETTINGS_KEY = "feedback-toolbar-settings";
const DEFAULTS_MARK = "unpeel-agentation-defaults-v1";

/**
 * Once per origin: Agentation's output detail becomes "detailed", keeping
 * any other saved settings. After that the user's choice stands.
 */
export function applyDefaultSettings(storage = window.localStorage) {
  try {
    if (storage.getItem(DEFAULTS_MARK)) return false;
    let settings = {};
    try {
      const saved = JSON.parse(storage.getItem(SETTINGS_KEY) || "{}");
      if (saved && typeof saved === "object" && !Array.isArray(saved)) settings = saved;
    } catch {
      // Unreadable settings: Agentation falls back to its defaults too.
    }
    storage.setItem(SETTINGS_KEY, JSON.stringify({ ...settings, outputDetail: "detailed" }));
    storage.setItem(DEFAULTS_MARK, "1");
    return true;
  } catch {
    return false;
  }
}
