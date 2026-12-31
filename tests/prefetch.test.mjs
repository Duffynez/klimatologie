import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

// Web nepoužívá komponentu Link. GitHub Pages posílá soubory .rsc jako application/octet-stream,
// Vinext je zahodí a načte celou stránku. Link by proto data stahoval zbytečně, při přednačítání
// i při kliknutí. Všechny vnitřní odkazy jsou obyčejné značky <a>.
// Viz docs/ARCHITECTURE.md, oddíl Odkazy bez přednačítání.

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

async function sourceFiles(directory = "app/") {
  const entries = await readdir(new URL(directory, root), { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    if (entry.isDirectory()) return sourceFiles(directory + entry.name + "/");
    return /\.tsx?$/.test(entry.name) ? [directory + entry.name] : [];
  }));
  return nested.flat();
}

test("no source file uses the Link component", async () => {
  const offenders = [];
  for (const path of await sourceFiles()) {
    const source = await read(path);
    if (/from\s+["']next\/link["']/.test(source) || /<Link\b/.test(source)) offenders.push(path);
  }
  assert.deepEqual(offenders, []);
  assert.match(await read("eslint.config.mjs"), /"no-restricted-imports"[\s\S]*next\/link/);
});

test("header and citation links are plain anchors", async () => {
  const header = await read("app/components/SiteHeader.tsx");
  assert.match(header, /<a key=\{item\.href\} href=\{item\.href\}/, "Main navigation must render plain anchors");
  assert.match(await read("app/components/Citation.tsx"), /<a\s[^>]*href=\{`\/zdroje\/#\$\{source\.id\}`\}/);
  assert.match(await read("app/components/SourceLink.tsx"), /<a\s[^>]*href=\{`\/zdroje\/#\$\{source\.id\}`\}/);
});

test("the built site ships plain header, tile and citation links", async () => {
  const article = await read("dist/client/dusledky/povodne/index.html");
  const nav = article.match(/<nav class="site-nav" aria-label="Hlavní navigace">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, "Missing main navigation");
  assert.match(nav, /<a href="\/zdroje\/?">Zdroje<\/a>/);
  assert.match(nav, /<a href="\/historie\/?">Historie<\/a>/);
  assert.ok((article.match(/<a class="article-reference[^"]*" href="\/zdroje\/?#[^"]+"/g) ?? []).length > 20);
  assert.match(await read("dist/client/metody/index.html"), /<a\b[^>]*class="method-tile"[^>]*href="\/metody\/[a-z0-9-]+\/"/);
});
