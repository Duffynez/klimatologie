// Úvodní stránka, patička a společné odkazy pro první návštěvu.
// Spouští se nad hotovým sestavením v dist/client (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import { readdir } from "node:fs/promises";
import test from "node:test";
import { readFile } from "./readBuilt.mjs";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);
const sections = [
  ["/pozorovani/", "Pozorování"],
  ["/metody/", "Metody"],
  ["/mechanismy/", "Mechanismy"],
  ["/projekce/", "Projekce"],
  ["/dusledky/", "Důsledky"],
  ["/historie/", "Historie"],
  ["/zdroje/", "Zdroje"],
];

async function builtCss() {
  const directory = new URL("_next/static/css/", client);
  const files = (await readdir(directory)).filter((name) => name.endsWith(".css"));
  return (await Promise.all(files.map((name) => readFile(new URL(name, directory), "utf8")))).join("\n");
}

test("the home page says what the site is and where to start, above the drawing", async () => {
  const home = await readFile(new URL("index.html", client), "utf8");
  const heading = home.indexOf("<h1>Klima, které můžete zkoumat sami.</h1>");
  const drawing = home.indexOf('id="krajina-pozorovani"');
  assert.ok(heading > -1 && drawing > heading);
  const intro = home.slice(heading, drawing);

  const lead = intro.match(/<\/h1><div[^>]*><p>([^<]+)<\/p>/)?.[1];
  assert.ok(lead, "Missing the sentence below the main heading");
  assert.match(lead, /lidem bez odborného vzdělání/);
  assert.match(lead, /původní studie a veřejná data/);
  assert.ok(lead.split(". ").length <= 2 && !lead.includes(";"), "One or two sentences, no semicolons");
  assert.match(intro, /<a class="action action--primary[^"]*" href="\/zacnete-tady\/">Začněte tady →<\/a>/);
});

test("the home page names the source catalogue only as Zdroje and has no separate band for it", async () => {
  const home = await readFile(new URL("index.html", client), "utf8");
  const main = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main);
  assert.doesNotMatch(main, /Knihovna zdrojů|Databáze zdrojů|Otevřít katalog|source-band/);
  // Jediné žluté tlačítko úvodu vede na Začněte tady.
  const buttons = [...main.matchAll(/<a class="action action--primary[^"]*" href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(buttons, ["/zacnete-tady/"]);
  // Na Zdroje vede z obsahu úvodu jen dlaždice rozcestníku. Odkazy na jednotlivé záznamy mají kotvu.
  assert.equal((main.match(/href="\/zdroje\/"/g) ?? []).length, 1);
});

test("the footer repeats the whole menu with touch-sized links", async () => {
  for (const route of ["", "pozorovani/", "zacnete-tady/", "o-projektu/"]) {
    const html = await readFile(new URL(route + "index.html", client), "utf8");
    const footer = html.match(/<footer class="site-footer">([\s\S]*?)<\/footer>/)?.[1];
    assert.ok(footer, "Missing footer on /" + route);
    assert.ok(footer.includes("Český rozcestník k datům, metodám a původním zdrojům o klimatu."));
    const links = [...footer.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map((match) => [match[1], match[2]]);
    assert.deepEqual(links, [["/zacnete-tady/", "Začněte tady"], ...sections, ["/hledat/", "Hledat"], ["/o-projektu/", "O projektu"]]);
  }
  const css = await builtCss();
  const rules = [...css.matchAll(/\.site-footer__links a\s*\{([^{}]*)\}/g)].map((match) => match[1]);
  assert.ok(rules.some((rule) => /min-height:\s*44px/.test(rule)), "Footer links need a 44px touch height on phones");
});

test("the footer and the menu use the same section names", async () => {
  const home = await readFile(new URL("index.html", client), "utf8");
  const nav = home.match(/<nav class="site-nav"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  for (const [href, name] of sections) {
    assert.ok(nav.includes('href="' + href + '"') && nav.includes(">" + name + "</a>"), name);
  }
});

test("landscape controls keep 40px touch targets on phones and drop the duplicate picker", async () => {
  const css = await builtCss();
  const narrow = css.match(/@container[^{]*\((?:max-width:\s*600px|width\s*<=\s*600px)\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/)?.[1];
  assert.ok(narrow, "Missing the narrow container block of the landscape");
  assert.match(narrow, /picker[^{}]*\{[^{}]*display:\s*none/, "The picker repeats the buttons below the drawing on phones");
  assert.match(narrow, /topics[^{}]*button[^{}]*\{[^{}]*min-height:\s*40px/);
  assert.match(narrow, /groups[^{}]*button[^{}]*\{[^{}]*min-height:\s*40px/);
  const medium = css.match(/@container[^{]*\((?:max-width:\s*720px|width\s*<=\s*720px)\)\s*\{((?:[^{}]|\{[^{}]*\})*)\}/)?.[1];
  assert.ok(medium);
  assert.match(medium, /pin[^{}]*\{[^{}]*width:\s*40px;\s*height:\s*40px/);
});
