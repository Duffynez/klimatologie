import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const css = (await readFile(new URL("app/globals.css", root), "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");

// Vrátí deklarace všech pravidel, jejichž seznam selektorů obsahuje přesně daný selektor.
function declarations(selector) {
  const found = [];
  for (const match of css.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selectors = match[1].split(",").map((item) => item.trim());
    if (selectors.includes(selector)) found.push(match[2]);
  }
  return found;
}

function color(selector) {
  const colors = declarations(selector)
    .map((body) => body.match(/(?:^|;)\s*color:\s*([^;]+);/)?.[1].trim())
    .filter(Boolean);
  assert.ok(colors.length > 0, "No color declared for " + selector);
  return colors.at(-1);
}

function luminance(hex) {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const [r, g, b] = channels.map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

test("running text of articles uses the dark ink colour", () => {
  for (const selector of [
    ".article-prose p",
    ".method-data-output td",
    // Popisek vysvětluje osy a barvy grafu, proto má barvu běžného textu.
    ".article-figure figcaption",
    ".method-data-output figcaption",
    ".method-grid p",
    ".mechanism-detail-evidence > p:last-child",
  ]) {
    assert.equal(color(selector), "var(--ink)", selector + " must use --ink");
  }
});

test("secondary elements of articles keep the muted colour", () => {
  for (const selector of [
    ".article-figure__key p",
    ".page-lead__meta",
    ".article-source-groups li",
  ]) {
    assert.equal(color(selector), "var(--muted)", selector + " must stay muted");
  }
});

test("ink on paper reaches at least 7 : 1 in the light theme", () => {
  const root = css.match(/:root[^{]*\{([^}]*)\}/)[1];
  const value = (name) => root.match(new RegExp("--" + name + ":\\s*(#[0-9a-fA-F]{6})"))[1];
  const [light, dark] = [luminance(value("paper")), luminance(value("ink"))].sort((a, b) => b - a);
  assert.ok((light + 0.05) / (dark + 0.05) >= 7, "Body text contrast fell below 7 : 1");
});

test("no article stylesheet sets the muted colour on plain paragraphs, list items or table cells", async () => {
  const directories = ["app/components/", "app/dusledky/"];
  for (const directory of directories) {
    for (const name of await readdir(new URL(directory, root))) {
      if (!name.endsWith("Article.module.css")) continue;
      const sheet = (await readFile(new URL(directory + name, root), "utf8")).replace(/\/\*[\s\S]*?\*\//g, "");
      for (const match of sheet.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
        if (!/color:\s*var\(--muted\)/.test(match[2])) continue;
        for (const selector of match[1].split(",")) {
          assert.doesNotMatch(selector.trim(), /(^|[\s>])(p|li|td)$/, name + ": " + selector.trim());
        }
      }
    }
  }
});
