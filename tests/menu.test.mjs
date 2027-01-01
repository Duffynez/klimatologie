import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const labels = ["Úvod", "Pozorování", "Metody", "Mechanismy", "Projekce", "Důsledky", "Historie", "Zdroje"];

async function builtCss() {
  const directory = new URL("dist/client/_next/static/css/", root);
  const files = (await readdir(directory)).filter((name) => name.endsWith(".css"));
  const sheets = await Promise.all(files.map((name) => readFile(new URL(name, directory), "utf8")));
  return sheets.join("\n");
}

// Declarations of every rule whose selector list contains exactly the given selector.
function declarations(css, selector) {
  const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const pattern = new RegExp("(?:^|[{},])\\s*" + escaped + "\\s*(?:,[^{}]*)?\\{([^{}]*)\\}", "g");
  return [...css.matchAll(pattern)].map((match) => match[1]);
}

test("main navigation lists all sections as plain links on the home page, a directory and an article", async () => {
  for (const route of ["", "/pozorovani", "/mechanismy/energeticka-bilance-zeme"]) {
    const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
    const nav = html.match(/<nav class="site-nav" aria-label="Hlavní navigace">([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav, "Missing main navigation on " + (route || "/"));
    assert.deepEqual([...nav.matchAll(/<a\b[^>]*>([^<]*)<\/a>/g)].map((match) => match[1]), labels);
    assert.doesNotMatch(nav, /<button|<details|hidden/, "Navigation must work without JavaScript");
  }
});

test("narrow screens wrap the navigation instead of scrolling it sideways", async () => {
  const css = await builtCss();
  const nav = declarations(css, ".site-nav");
  const links = declarations(css, ".site-nav a");
  const header = declarations(css, ".site-header");
  assert.ok(nav.some((rule) => /flex-wrap:\s*wrap/.test(rule)), "Navigation must wrap");
  assert.ok(nav.some((rule) => /overflow-x:\s*visible/.test(rule)), "Navigation must not scroll sideways");
  assert.ok(nav.some((rule) => /grid-template-columns:\s*repeat\(4,\s*auto\)/.test(rule)), "Phones show two rows of four links");
  assert.ok(links.some((rule) => /min-height:\s*40px/.test(rule)), "Links need a 40px touch height");
  assert.ok(header.some((rule) => /position:\s*sticky/.test(rule)), "Desktop header stays sticky");
  assert.ok(header.some((rule) => /position:\s*static/.test(rule)), "Two-row header must not stay sticky on phones");
});
