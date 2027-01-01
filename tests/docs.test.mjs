// Dokumentace pro ty, kdo web rozšiřují (hlavně AI nástroje), nesmí odkazovat na něco, co neexistuje.
// Nepotřebuje sestavený web.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const documents = ["", "docs", ".github"].flatMap((folder) =>
  readdirSync(join(root, folder)).filter((name) => name.endsWith(".md")).map((name) => join(root, folder, name)));
const read = (file) => readFileSync(file, "utf8");
const withoutCode = (text) => text.replace(/^```[\s\S]*?^```/gm, "");

// Kotvy nadpisů tak, jak je tvoří GitHub.
function anchors(file) {
  const seen = new Map();
  return new Set([...withoutCode(read(file)).matchAll(/^#{1,6} (.+)$/gm)].map(([, heading]) => {
    const base = heading.replace(/\[([^\]]+)\]\([^)]*\)/g, "$1").toLowerCase().replace(/[^\p{L}\p{N}\p{M}_\- ]/gu, "").trim().replaceAll(" ", "-");
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count ? base + "-" + count : base;
  }));
}

test("links between the documents lead to existing files and headings", () => {
  const broken = [];
  for (const file of documents) {
    for (const [, target] of withoutCode(read(file)).matchAll(/\]\((?!https?:|mailto:)([^)\s]+)\)/g)) {
      const [path, hash] = target.split("#");
      const destination = path ? resolve(dirname(file), path) : file;
      if (!existsSync(destination)) broken.push(relative(root, file) + " -> " + target);
      else if (hash && destination.endsWith(".md") && !anchors(destination).has(decodeURIComponent(hash))) broken.push(relative(root, file) + " -> " + target);
    }
  }
  assert.deepEqual(broken, []);
});

test("files and commands named in the documents exist", () => {
  const { scripts } = JSON.parse(read(join(root, "package.json")));
  const builtIn = new Set(["install", "exec", "add"]);
  const missing = [];
  for (const file of documents) {
    const text = read(file);
    for (const [, path] of text.matchAll(/`((?:app|docs|scripts|tests|public|audits|\.github)\/[^`\s]*)`/g)) {
      if (/[<>*{}…]/.test(path)) continue;
      if (!existsSync(join(root, path.replace(/[#?].*$/, "")))) missing.push(relative(root, file) + ": " + path);
    }
    for (const [, name] of text.matchAll(/(?:^|`)pnpm (?:run )?([a-z][a-z:-]*)/gm)) {
      if (!builtIn.has(name) && !(name in scripts)) missing.push(relative(root, file) + ": pnpm " + name);
    }
  }
  assert.deepEqual(missing, []);
});

test("pnpm generate runs every script that builds a versioned file from the articles", () => {
  const generate = read(join(root, "scripts/generate.mjs"));
  for (const name of readdirSync(join(root, "scripts")).filter((entry) => entry.startsWith("build-"))) {
    assert.ok(generate.includes('"' + name + '"'), name + " is missing in scripts/generate.mjs");
  }
});

test("the starting guide is the first thing CLAUDE.md offers and stays short", () => {
  assert.match(read(join(root, "CLAUDE.md")), /\]\(docs\/START\.md\)/);
  const size = Buffer.byteLength(read(join(root, "docs/START.md")));
  assert.ok(size < 10000, "docs/START.md má být krátký vstup, podrobnosti patří do ostatních dokumentů: " + size);
});
