// Společný obsah článku: každý článek pěti sekcí má obsah, odkazy obsahu vedou na kotvy téže
// stránky, každý nadpis h2 článku má id a id se na stránce neopakují.
// Pododdíly, plovoucí tlačítko a odvozené kotvy hlídá tests/obsah.test.mjs.
// Test čte sestavený web v dist/client. Komponenta: app/components/ArticleContents.tsx.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);
const sections = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];

// Stránka je článek, když obsahuje <article class="article-layout">. Zachované rozcestníky na
// původních adresách a přesměrování článek nemají a obsah nedostávají.
function articlePages() {
  const pages = [];
  for (const section of sections) {
    for (const entry of readdirSync(new URL(section + "/", client), { withFileTypes: true })) {
      const file = new URL(section + "/" + entry.name + "/index.html", client);
      if (!entry.isDirectory() || !existsSync(file)) continue;
      const html = readFileSync(file, "utf8");
      if (/<article class="article-layout"/.test(html)) pages.push({ address: "/" + section + "/" + entry.name + "/", html });
    }
  }
  return pages;
}

const pages = articlePages();
const mainOf = (html) => html.match(/<main\b[^>]*>([\s\S]*)<\/main>/)?.[1] ?? "";
const idsOf = (html) => [...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]);
const hrefsOf = (part) => [...part.matchAll(/<a\b[^>]*\bhref="#([^"]+)"/g)].map((match) => match[1]);
// Odkazy na oddíly (nadpisy h2) bez pododdílů.
const sectionHrefsOf = (part) => [...part.matchAll(/<a\b[^>]*\bhref="#([^"]+)"[^>]*\bdata-contents-level="2"/g)].map((match) => match[1]);
// Pododdíly bez id ve zdroji článku. Kotvu jim přiděluje až prohlížeč, v HTML proto není.
const generatedHrefsOf = (part) => [...part.matchAll(/<li data-generated=""><a\b[^>]*\bhref="#([^"]+)"/g)].map((match) => match[1]);
const collapsedContents = (html) => html.match(/<details class="method-details[^"]*"><summary>Obsah článku<\/summary><nav aria-label="Části článku">([\s\S]*?)<\/nav><\/details>/)?.[1];
const sideContents = (html) => html.match(/<nav\b[^>]*aria-label="Obsah článku"[^>]*>([\s\S]*?)<\/nav>/)?.[1];

test("every section has finished articles", () => {
  assert.ok(pages.length >= 123, "Expected at least 123 articles, found " + pages.length);
  for (const section of sections) {
    assert.ok(pages.some((page) => page.address.startsWith("/" + section + "/")), "No articles in /" + section + "/");
  }
});

test("every article has one collapsed contents block and one side column", () => {
  const wrong = [];
  for (const { address, html } of pages) {
    const collapsed = (html.match(/<summary>Obsah článku<\/summary>/g) ?? []).length;
    const side = (html.match(/<nav\b[^>]*aria-label="Obsah článku"/g) ?? []).length;
    if (collapsed !== 1 || side !== 1 || !collapsedContents(html)) wrong.push(address + " (" + collapsed + ", " + side + ")");
  }
  assert.deepEqual(wrong, [], "Articles without exactly one shared contents block");
});

test("the contents stand between the article header and the article text", () => {
  const wrong = [];
  for (const { address, html } of pages) {
    const main = mainOf(html);
    const contents = main.indexOf("<summary>Obsah článku</summary>");
    const article = main.indexOf('<article class="article-layout"');
    // Obsah je v HTML před hlavičkou stránky, pod ni ho řadí CSS. Do těla článku nepatří.
    if (contents < 0 || contents > article) wrong.push(address);
    const body = main.slice(article, main.indexOf("</article>", article));
    if (body.includes("Obsah článku")) wrong.push(address + " (second contents inside the article)");
  }
  assert.deepEqual(wrong, []);
});

test("every contents link leads to an id on the same page", () => {
  const broken = [];
  for (const { address, html } of pages) {
    const ids = new Set(idsOf(html));
    const collapsed = hrefsOf(collapsedContents(html) ?? "");
    const side = hrefsOf(sideContents(html) ?? "");
    if (collapsed.length < 2) broken.push(address + " (fewer than two contents links)");
    const generated = new Set(generatedHrefsOf(collapsedContents(html) ?? ""));
    for (const anchor of [...collapsed, ...side]) {
      if (!ids.has(anchor) && !generated.has(anchor)) broken.push(address + "#" + anchor);
    }
    // Sloupec má navíc odkaz Nahoru na začátek stránky.
    if (side.at(-1) !== "obsah") broken.push(address + " (side column without the link to the top)");
    // Sloupec i sbalený obsah vypisují stejné oddíly a pododdíly ve stejném pořadí.
    if (side.slice(0, -1).join() !== collapsed.join()) broken.push(address + " (side column differs from the collapsed contents)");
  }
  assert.deepEqual(broken, [], "Broken contents links");
});

test("every h2 of an article has an id and is listed in the contents in page order", () => {
  const wrong = [];
  for (const { address, html } of pages) {
    const main = mainOf(html);
    const headingIds = (part) => [...part.matchAll(/<h2\b([^>]*)>/g)].map((match) => match[1].match(/\bid="([^"]+)"/)?.[1] ?? "");
    const start = main.indexOf('<article class="article-layout"');
    const end = main.indexOf("</article>", start);
    const headings = headingIds(main.slice(start, end));
    if (headings.length < 2) wrong.push(address + " (fewer than two h2)");
    if (headings.includes("")) wrong.push(address + " (h2 without id)");
    const side = sectionHrefsOf(sideContents(html) ?? "");
    if (side.slice(0, headings.length).join() !== headings.join()) wrong.push(address + " (contents: " + side.join() + "; headings: " + headings.join() + ")");
    // Za oddíly článku smí obsah uvést jen oddíl, který za článek přidává stránka
    // (Zdroje a data v Projekcích, Kam dál). V Pozorování stojí Kam dál uvnitř článku a patří mezi jeho nadpisy.
    const after = headingIds(main.slice(end));
    for (const anchor of side.slice(headings.length)) {
      if (!after.includes(anchor)) wrong.push(address + " (contents entry outside the article: " + anchor + ")");
    }
  }
  assert.deepEqual(wrong, [], "Run node scripts/build-search-index.mjs after changing headings; every h2 needs an id");
});

test("ids are unique on every article page", () => {
  const repeated = [];
  for (const { address, html } of pages) {
    const seen = new Set();
    for (const id of idsOf(html)) {
      if (seen.has(id)) repeated.push(address + "#" + id);
      seen.add(id);
    }
  }
  assert.deepEqual(repeated, [], "Repeated ids");
});

test("the contents work without JavaScript and the side column is limited to wide screens with scripting", () => {
  const { html } = pages.find((page) => page.address === "/pozorovani/gmst/");
  // Sbalený obsah je nativní prvek details s obyčejnými odkazy.
  assert.match(collapsedContents(html), /<ol class="[^"]*"><li[^>]*><a href="#co-pozorujeme" data-contents-level="2">Co pozorujeme<\/a>/);
  const styles = readdirSync(new URL("_next/static/css/", client)).filter((name) => name.endsWith(".css"))
    .map((name) => readFileSync(new URL("_next/static/css/" + name, client), "utf8")).join("\n");
  // Minifikace může podmínku šířky přepsat, proto hledáme jen podmínku scripting.
  assert.match(styles, /@media[^{]*\(scripting:\s*enabled\)/, "The side column must be gated by the scripting media feature");
});
