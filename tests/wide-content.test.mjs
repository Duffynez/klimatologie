import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

// Široké grafy a tabulky na telefonu. Popis řešení: docs/ARCHITECTURE.md, oddíl Široký obsah na telefonu.

const root = new URL("../", import.meta.url);
const sections = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];

async function builtCss() {
  const directory = new URL("dist/client/_next/static/css/", root);
  const files = (await readdir(directory)).filter((name) => name.endsWith(".css"));
  const sheets = await Promise.all(files.map((name) => readFile(new URL(name, directory), "utf8")));
  return sheets.join("\n");
}

async function articlePages() {
  const pages = [];
  for (const section of sections) {
    const directory = new URL(`dist/client/${section}/`, root);
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      // Složky bez vlastní stránky (například /projekce/uzemi/) článkem nejsou.
      const html = await readFile(new URL(`${entry.name}/index.html`, directory), "utf8").catch(() => null);
      if (html === null) continue;
      pages.push({ route: `/${section}/${entry.name}/`, html });
    }
  }
  return pages;
}

// Minified and unminified CSS differ only in whitespace around punctuation.
const compact = (css) => css.replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/:\s+/g, ":");

test("images in articles are limited to the width of the text column", async () => {
  const css = compact(await builtCss());
  assert.match(css, /img,video\{max-width:100%;height:auto;?\}/, "Base rule must keep images inside their container");
  assert.match(css, /\.article-figure__media\{[^}]*width:100%/, "Article media fill the column");
  assert.doesNotMatch(
    css,
    /\.article-figure__media\{[^}]*(?:width:\d+px|max-width:none)/,
    "Article media must not get a fixed pixel width that overflows a phone",
  );
});

test("no article image carries an inline minimum width", async () => {
  const pages = await articlePages();
  assert.ok(pages.length >= 120, "Expected all articles in the build");
  for (const { route, html } of pages) {
    const article = html.slice(html.search(/<main\b/));
    for (const [image] of article.matchAll(/<img\b[^>]*>/g)) {
      assert.doesNotMatch(image, /style="[^"]*min-width/, `Image with inline min-width on ${route}`);
    }
  }
});

test("wide figures that shrink on phones are not announced as scrollable regions", async () => {
  for (const { route, html } of await articlePages()) {
    for (const [wrapper] of html.matchAll(/<div\b[^>]*class="article-figure__scroll"[^>]*>/g)) {
      assert.doesNotMatch(wrapper, /tabindex|role=|aria-label/, `Stale scroll attributes on ${route}`);
    }
  }
});

test("scroll containers share one scroll hint, sticky row headers and a wrapped caption", async () => {
  const css = compact(await builtCss());
  for (const edge of ["start", "middle", "end"]) {
    const pattern = new RegExp(`\\[data-scroll-edge="?${edge}"?\\][^{}]*\\{[^}]*mask-image:linear-gradient`);
    assert.match(css, pattern, `Missing scroll hint for the ${edge} position`);
  }
  assert.match(
    css,
    /\[data-scroll-edge\] tbody th\[scope="?row"?\]:first-child[^{}]*\{[^}]*position:sticky;[^}]*left:0/,
    "Row headers must stay in place while the table scrolls",
  );
  assert.match(css, /\[data-scroll-edge\] caption\{[^}]*max-width:var\(--scroll-window/, "Caption must wrap to the visible width");
  assert.match(css, /img\[data-zoomable\]\{[^}]*cursor:zoom-in/);
});

test("data tables on phones size columns by their text instead of a fixed minimum", async () => {
  const css = compact(await builtCss());
  assert.match(
    css,
    /\.method-data-output:not\(\.method-data-output--compact\) table\{[^}]*width:max-content;[^}]*min-width:100%/,
  );
  assert.match(css, /\.method-data-output:not\(\.method-data-output--compact\) (?::is\(th,td\)|th)[^{}]*\{[^}]*max-width:10rem/);
  assert.match(css, /\._?tableScroll[\w-]*>\._?table[\w-]*:not\([^{}]*\{[^}]*width:max-content;[^}]*min-width:100%/);
  // Srovnávací tabulka studií se na telefonu neposouvá, každá studie je karta s názvy sloupců z data-label.
  assert.match(css, /\._?studyCards[\w-]* tbody td:{1,2}before\{[^}]*content:attr\(data-label\)/);
});

test("the shared component marks scroll containers and zoomable images on every page", async () => {
  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");
  assert.match(layout, /import \{ WideContent \} from "\.\/components\/WideContent";/);
  assert.match(layout, /<WideContent \/>/);

  const component = await readFile(new URL("app/components/WideContent.tsx", root), "utf8");
  assert.match(component, /^"use client";/);
  for (const name of ["data-scroll-edge", "data-zoomable", "--scroll-window", "--scroll-surface"]) {
    assert.ok(component.includes(name), `WideContent must set ${name}`);
  }
  assert.match(component, /setAttribute\("tabindex", "0"\)/);
  assert.match(component, /setAttribute\("role", "group"\)/);
  assert.match(component, /setAttribute\("aria-label", scrollerName\(element\)\)/);

  const styles = await readFile(new URL("app/globals.css", root), "utf8");
  const shared = styles.slice(styles.indexOf("/* Široký obsah:"));
  assert.ok(shared.length > 0 && shared.length < styles.length, "Shared wide-content rules must stay together");
  const rules = shared.slice(0, shared.indexOf(".source-filters"));
  assert.doesNotMatch(rules, /#[0-9a-f]{3,8}\b/i, "Wide-content rules use colour variables only");
});
