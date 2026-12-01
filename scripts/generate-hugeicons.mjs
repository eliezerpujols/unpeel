#!/usr/bin/env node

import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const packageName = "@hugeicons/core-free-icons";
const packageVersion = "4.4.0";
const root = new URL("../", import.meta.url);
const mapping = new URL("docs/agents/clients/hugeicons-mapping.md", root);
const destination = new URL(
  "clients/native/UnpeelNative/Sources/UnpeelNative/Hugeicons.generated.swift",
  root,
);

// Session icons are shared with the iPhone/iPad app: their artwork is also
// emitted as complete SVGs in UnpeelShared, in mapping order (= the Host's
// SESSION_ICONS order, which unpeel-core's tests pin against this doc).
const sharedDestination = new URL(
  "clients/shared/UnpeelShared/Sources/UnpeelShared/SessionIcons.generated.swift",
  root,
);

const [packagePath, mode] = process.argv.slice(2);
if (!packagePath || (mode && mode !== "--check")) {
  throw new Error("Usage: node scripts/generate-hugeicons.mjs PATH_TO_EXTRACTED_PACKAGE [--check]");
}

const packageDir = resolve(packagePath);
const metadata = JSON.parse(await readFile(resolve(packageDir, "package.json"), "utf8"));
if (metadata.name !== packageName || metadata.version !== packageVersion || metadata.license !== "MIT") {
  throw new Error(`Expected the MIT-licensed ${packageName}@${packageVersion}`);
}

const artwork = new Map();
const originals = new Set();
const sessionIcons = [];
const rows = (await readFile(mapping, "utf8")).split("\n").filter((line) => line.startsWith("| `"));
for (const row of rows) {
  const parts = /^\| `([\w.]+)` \| `([a-z][\w]*)` \| `(\w+Icon)` \| `([^\x60]+)` \|/.exec(row);
  if (!parts) throw new Error(`Invalid mapping row: ${row}`);
  const [, original, icon, exported, treatment] = parts;
  if (originals.has(original)) throw new Error(`Duplicate original icon: ${original}`);
  originals.add(original);
  if (original.startsWith("SessionIcon.")) {
    sessionIcons.push({ name: original.slice("SessionIcon.".length), exported, treatment });
  }
  const existing = artwork.get(icon);
  if (existing && (existing.exported !== exported || existing.treatment !== treatment)) {
    throw new Error(`Conflicting artwork for AppIcon.${icon}`);
  }
  artwork.set(icon, { exported, treatment });
}
if (!artwork.size) throw new Error("The icon mapping is empty");

const stockArtwork = new Map();
for (const { exported } of artwork.values()) {
  if (stockArtwork.has(exported)) continue;
  const module = pathToFileURL(resolve(packageDir, "dist/esm", `${exported}.js`));
  const { default: elements } = await import(module);
  if (!Array.isArray(elements) || !elements.length) {
    throw new Error(`Missing elements in ${exported}`);
  }
  stockArtwork.set(exported, elements);
}

const nameFor = (exported) => exported[0].toLowerCase() + exported.slice(1, -4);
const raw = (value) => `##"${value}"##`;
const attributeName = (key) => key.replace(/[A-Z]/g, (letter) => `-${letter.toLowerCase()}`);

function elementSVG([tag, props], overrides = {}) {
  if (!/^(path|circle|rect|line|polyline|polygon|ellipse)$/.test(tag)) {
    throw new Error(`Unsupported SVG element: ${tag}`);
  }
  // The enclosing SVG supplies the default stroke and width so the same
  // data can follow the view's weight and the glass gradient.
  const attributes = Object.entries({ ...props, ...overrides })
    .filter(([name, value]) =>
      value != null && name !== "key" &&
      !(name === "stroke" && value === "currentColor") &&
      !(name === "strokeWidth" && Number(value) === 1.5),
    )
    .map(([name, value]) => {
      const content = String(value).replaceAll("currentColor", "#FFFFFF");
      if (/["<&\n]/.test(content)) throw new Error(`Invalid SVG attribute: ${name}`);
      return ` ${attributeName(name)}="${content}"`;
    });
  return `<${tag}${attributes.join("")}/>`;
}

function bodyElement(elements, index) {
  const [tag, attributes] = elements[index];
  if (tag !== "path") return elements[index];

  // The open folder export places the closed front panel and open back
  // outline in one element. Only the first closed contour gets a fill.
  const end = attributes.d.indexOf("Z");
  if (end < 0) throw new Error("A filled path must contain a closed contour");
  const firstContour = attributes.d.slice(0, end + 1);
  // A closed outline can have multiple subpaths before the close command.
  // Keep those together so a seal's original contour is preserved.
  return [tag, { ...attributes, d: firstContour }];
}

function themedArtwork(exported, treatment) {
  const elements = stockArtwork.get(exported);
  const glyph = `HugeiconsGlyph.${nameFor(exported)}`;
  switch (treatment) {
    case "line": return `.init(strokes: ${glyph})`;
    case "compact": return `.init(strokes: ${glyph}, inset: 3)`;
    case "glass": return `.init(strokes: ${glyph}, glass: true)`;
    case "bold": return `.init(strokes: ${glyph}, minimumStroke: 1.9)`;
  }

  const [style, selection] = treatment.split(":");
  if (!selection || !/^\d+(?:\/\d+(?:,\d+)*)?$/.test(selection)) {
    throw new Error(`Invalid icon treatment: ${treatment}`);
  }
  const [body, cutouts] = selection.split("/");
  const bodyIndex = Number(body);
  const contour = bodyElement(elements, bodyIndex);
  if (style === "glass-fill") {
    const fill = elementSVG(contour, { fill: "url(#glass)", fillOpacity: 0.52, stroke: "none" });
    return `.init(strokes: ${glyph}, fill: ${raw(fill)}, glass: true)`;
  }
  if (style !== "filled") throw new Error(`Unknown icon treatment: ${treatment}`);

  const cutoutIndices = cutouts?.split(",").map(Number) ?? [];
  const remaining = elements.filter((_, index) => index !== bodyIndex && !cutoutIndices.includes(index));
  const fill = elementSVG(contour, { fill: "#FFFFFF", stroke: "none" });
  const mask = cutoutIndices.map((index) =>
    elementSVG(elements[index], {
      fill: elements[index][0] === "circle" ? "#000000" : undefined,
      stroke: "#000000",
      strokeWidth: 2.3,
    }),
  ).join("");
  return `.init(strokes: ${raw(remaining.map((element) => elementSVG(element)).join(""))}, fill: ${raw(fill)}${mask ? `, cutout: ${raw(mask)}` : ""})`;
}

const cases = new Map();
for (const [icon, { exported, treatment }] of artwork) {
  const source = themedArtwork(exported, treatment);
  const icons = cases.get(source) ?? [];
  cases.set(source, [...icons, icon]);
}

const outlinedGlyphs = new Set([...artwork.values()]
  .filter(({ treatment }) => !treatment.startsWith("filled:"))
  .map(({ exported }) => exported));
const glyphs = [...stockArtwork]
  .filter(([exported]) => outlinedGlyphs.has(exported))
  .sort(([left], [right]) => left < right ? -1 : left > right ? 1 : 0)
  .map(([exported, elements]) => {
    const lines = elements.map((element) => `    ${elementSVG(element)}`).join("\n");
    return `    static let ${nameFor(exported)} = ##"""\n${lines}\n    """##`;
  });

const output = `// Generated by scripts/generate-hugeicons.mjs from ${packageName}@${packageVersion} (MIT).
// Mapping and regeneration instructions: docs/agents/clients/hugeicons-mapping.md.

enum AppIcon: String, CaseIterable, Sendable {
${[...artwork.keys()].sort().map((icon) => `    case ${icon}`).join("\n")}

    var artwork: AppIconArtwork {
        switch self {
${[...cases].map(([source, icons]) =>
    `        case ${icons.map((icon) => `.${icon}`).join(", ")}:\n            return ${source}`,
  ).join("\n")}
        }
    }
}

private enum HugeiconsGlyph {
${glyphs.join("\n\n")}
}
`;

for (const { name, treatment } of sessionIcons) {
  if (!/^[a-z]+$/.test(name)) throw new Error(`Session icon names are lowercase words: ${name}`);
  if (treatment !== "line") throw new Error(`Session icons use the line treatment: ${name}`);
}
const sessionSVG = (exported) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="#FFFFFF" stroke-width="1.5">${
    stockArtwork.get(exported).map((element) => elementSVG(element)).join("")
  }</svg>`;
const sharedOutput = `// Generated by scripts/generate-hugeicons.mjs from ${packageName}@${packageVersion} (MIT).
// Mapping and regeneration instructions: docs/agents/clients/hugeicons-mapping.md.

/// The Host's curated session icon set, in picker order. Raw values are the
/// wire names in the session summary's \`icon\` field.
public enum UnpeelSessionIcon: String, CaseIterable, Sendable {
${sessionIcons.map(({ name }) => `    case ${name}`).join("\n")}

    /// White template artwork on a 24-point grid.
    public var svgSource: String {
        switch self {
${sessionIcons.map(({ name, exported }) => `        case .${name}:\n            return ${raw(sessionSVG(exported))}`).join("\n")}
        }
    }
}
`;

for (const [file, contents] of [[destination, output], [sharedDestination, sharedOutput]]) {
  if (mode === "--check") {
    if (contents !== await readFile(file, "utf8").catch(() => "")) {
      throw new Error(`${fileURLToPath(file)} is out of date`);
    }
  } else {
    await writeFile(file, contents);
  }
}
console.log(`Validated ${originals.size} mappings to ${artwork.size} AppIcon cases using ${packageName}@${packageVersion}`);
