import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

// Přednačítání odkazů se v hotovém HTML nijak neprojeví: vlastnost `prefetch` komponenta Link
// spotřebuje a do značky <a> ji nepropíše. Většinu pravidel proto hlídáme ve zdrojových souborech.
// Skutečný přenos měří skript popsaný v docs/ARCHITECTURE.md, oddíl Přednačítání odkazů.

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");

async function sourceFiles(directory = "app/") {
  const entries = await readdir(new URL(directory, root), { withFileTypes: true });
  const nested = await Promise.all(entries.map((entry) => {
    if (entry.isDirectory()) return sourceFiles(directory + entry.name + "/");
    return entry.name.endsWith(".tsx") ? [directory + entry.name] : [];
  }));
  return nested.flat();
}

// Otevírací značky <Link ...>, i víceřádkové.
const linkTags = (source) => source.match(/<Link\b[^>]*>/g) ?? [];
const usesNextLink = (source) => /from\s+["']next\/link["']/.test(source);

test("header and citation links are plain anchors that never fetch RSC data", async () => {
  for (const path of ["app/components/SiteHeader.tsx", "app/components/Citation.tsx", "app/components/SourceLink.tsx"]) {
    const source = await read(path);
    // Odkaz přidaný do hlavičky jako Link musí mít přednačítání vypnuté.
    for (const tag of linkTags(source)) {
      assert.match(tag, /prefetch=\{false\}/, path + " renders a prefetching Link: " + tag);
    }
    if (path !== "app/components/SiteHeader.tsx") {
      assert.ok(!usesNextLink(source), path + " must not use next/link");
    }
  }

  const header = await read("app/components/SiteHeader.tsx");
  assert.match(header, /<a key=\{item\.href\} href=\{item\.href\}/, "Main navigation must render plain anchors");
  assert.match(await read("app/components/Citation.tsx"), /<a\s[^>]*href=\{`\/zdroje\/#\$\{source\.id\}`\}/);
  assert.match(await read("app/components/SourceLink.tsx"), /<a\s[^>]*href=\{`\/zdroje\/#\$\{source\.id\}`\}/);
});

test("shared tiles, footer, home directory and the 404 page switch prefetching off", async () => {
  const files = [
    "app/components/SiteFooter.tsx",
    "app/components/QuestionTile.tsx",
    "app/components/TopicCatalog.tsx",
    "app/not-found.tsx",
  ];
  for (const path of files) {
    const tags = linkTags(await read(path));
    assert.ok(tags.length > 0, path + " no longer renders a Link, update this test");
    for (const tag of tags) {
      assert.match(tag, /prefetch=\{false\}/, path + " renders a prefetching Link: " + tag);
    }
  }
  assert.match(await read("app/page.tsx"), /<Link className="path-link"[^>]*prefetch=\{false\}/);
  // Rozcestník pozorování skládá dlaždice z QuestionTile a vlastní Link nemá.
  assert.ok(!usesNextLink(await read("app/pozorovani/page.tsx")), "app/pozorovani/page.tsx must render tiles through QuestionTile");
});

test("no Link with a literal address of the source library, history or home page prefetches", async () => {
  const heavyTarget = /href=(?:"|\{["'`])\/(?:(?:zdroje|historie)(?:[/#"'`]|$)|["'`])/;
  const offenders = [];
  for (const path of await sourceFiles()) {
    for (const tag of linkTags(await read(path))) {
      if (heavyTarget.test(tag) && !/prefetch=\{false\}/.test(tag)) offenders.push(path + ": " + tag);
    }
  }
  assert.deepEqual(offenders, []);
});

test("the root layout mounts the shared prefetch switch and Vinext still honours it", async () => {
  const layout = await read("app/layout.tsx");
  assert.match(layout, /<LinkPrefetchOff \/>/);
  const switchSource = await read("app/components/LinkPrefetchOff.tsx");
  assert.match(switchSource, /^"use client";/);
  assert.match(switchSource, /__VINEXT_LINK_PREFETCH_ROUTES__ = undefined/);

  // Vypínač stojí na vnitřním chování Vinextu. Po jeho aktualizaci tento test selže,
  // pokud se mechanismus změnil. Pak je nutné přenos znovu změřit a vypínač upravit.
  const link = await read("node_modules/vinext/dist/shims/link.js");
  assert.match(
    link,
    /const routes = window\.__VINEXT_LINK_PREFETCH_ROUTES__;\s*if \(!routes\) return false;/,
    "Vinext no longer skips prefetching when the route list is missing",
  );
  assert.match(link, /if \(mode === "auto" && !canAutoPrefetchFullAppRoute\(prefetchHref\)\) return;/);
  const decision = await read("node_modules/vinext/dist/shims/link-prefetch.js");
  assert.match(decision, /input\.prefetch !== false/, "Vinext no longer honours prefetch={false}");
});

test("the built site ships the prefetch switch and plain header and citation links", async () => {
  const directory = new URL("dist/client/assets/", root);
  const scripts = (await readdir(directory)).filter((name) => name.endsWith(".js"));
  const sources = await Promise.all(scripts.map((name) => readFile(new URL(name, directory), "utf8")));
  assert.ok(
    sources.some((source) => /__VINEXT_LINK_PREFETCH_ROUTES__\s*=\s*(?:void 0|undefined)/.test(source)),
    "No built script clears the Vinext prefetch route list",
  );

  const article = await read("dist/client/dusledky/povodne/index.html");
  const nav = article.match(/<nav class="site-nav" aria-label="Hlavní navigace">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, "Missing main navigation");
  assert.match(nav, /<a href="\/zdroje\/?">Zdroje<\/a>/);
  assert.match(nav, /<a href="\/historie\/?">Historie<\/a>/);
  assert.ok((article.match(/<a class="article-reference[^"]*" href="\/zdroje\/?#[^"]+"/g) ?? []).length > 20);
});
