// Blok „Kam dál“ na konci článku (v Pozorování před oddílem Zdroje a data) nad hotovým sestavením v dist/client.
// Blok skládá app/data/articleLinks.ts z katalogů a z redakčních odkazů v textu,
// které scripts/build-article-links.mjs ukládá do app/data/articleTextLinks.json.
// Řádek čtenářské cesty na začátku bloku a redakční doplňkové vazby hlídá tests/cesty.test.mjs.
// Spouští se po `pnpm build` (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { buildArticleTextLinks, serializeArticleTextLinks, textLinksFile } from "../scripts/build-article-links.mjs";
import { readFileSync } from "./readBuilt.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = process.env.NEXT_STEPS_DIST ?? join(root, "dist", "client");
// Pořadí skupin v bloku: metoda, pozorování, mechanismus, projekce, důsledek. Vlastní sekce je poslední.
const sections = ["metody", "pozorovani", "mechanismy", "projekce", "dusledky"];

// Adresáře, které nejsou samostatným článkem, a proto blok nemají. Novou výjimku doplňte i s důvodem.
const notArticles = new Map([
  ["/projekce/uzemi/", "rozcestníky projekcí podle území"],
  ["/dusledky/povoden-v-krnove/", "přesměrování na širší článek o povodních"],
  ["/metody/titrace-a-coulometrie/", "rozcestník na dva nástupnické články"],
  ["/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/", "rozcestník na dva nástupnické články"],
]);

// Články, jejichž blok smí být prázdný. Dnes žádný: každý článek má aspoň jednu vazbu.
// Výjimku doplňte jmenovitě a s důvodem.
const withoutBlock = new Map([]);

// První štítek má skupina, která vede do jiné sekce: název sekce a její otázka z app/data/sections.ts.
// Druhý štítek má skupina s články stejné sekce.
const groupLabels = {
  metody: ["Metody: jak to víme?", "Související metody"],
  pozorovani: ["Pozorování: co se změnilo?", "Související pozorování"],
  mechanismy: ["Mechanismy: proč se to děje?", "Související mechanismy"],
  projekce: ["Projekce: co bude dál?", "Související projekce"],
  dusledky: ["Důsledky: co to znamená pro lidi a přírodu?", "Související důsledky"],
};
const groupLimit = 4;

const text = (html) => html.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").trim();

// Článek → { html, blocks }. Blok je prvek <nav data-next-steps>, skupina prvek s data-next-steps-group.
const articles = new Map();
for (const section of sections) {
  const directory = join(dist, section);
  if (!existsSync(directory)) continue;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const route = `/${section}/${entry.name}/`;
    const file = join(directory, entry.name, "index.html");
    if (!entry.isDirectory() || !existsSync(file)) continue;
    const html = readFileSync(file, "utf8");
    const blocks = [...html.matchAll(/<nav\b[^>]*\sdata-next-steps[\s=>][\s\S]*?<\/nav>/g)].map((match) => ({
      start: match.index,
      end: match.index + match[0].length,
      heading: text(match[0].match(/<h2\b[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? ""),
      groups: match[0].split(/(?=<div\b[^>]*\sdata-next-steps-group=)/).slice(1).map((group) => ({
        section: group.match(/data-next-steps-group="([^"]*)"/)[1],
        label: text(group.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] ?? ""),
        links: [...group.matchAll(/<a\b[^>]*\shref="([^"]*)"[^>]*>([\s\S]*?)<\/a>/g)].map((link) => ({ href: link[1], title: text(link[2]) })),
      })),
    }));
    articles.set(route, { html, blocks });
  }
}

const realArticles = [...articles.keys()].filter((route) => !notArticles.has(route)).sort();
const blockOf = (route) => articles.get(route).blocks[0];
const linksOf = (route) => (blockOf(route)?.groups ?? []).flatMap((group) => group.links);

test("verzovaný seznam odkazů z textu odpovídá článkům", () => {
  assert.ok(existsSync(textLinksFile), "Chybí app/data/articleTextLinks.json");
  assert.equal(
    readFileSync(textLinksFile, "utf8"),
    serializeArticleTextLinks(buildArticleTextLinks()),
    "app/data/articleTextLinks.json je zastaralý. Spusťte: node scripts/build-article-links.mjs",
  );
});

test("sestavení obsahuje články všech pěti sekcí", () => {
  for (const section of sections) {
    assert.ok(realArticles.some((route) => route.startsWith(`/${section}/`)), `V dist/client chybějí články sekce ${section}. Spusťte pnpm build.`);
  }
});

test("každý článek má právě jeden blok Kam dál aspoň s jednou skupinou", () => {
  const wrong = realArticles.filter((route) => {
    const { blocks } = articles.get(route);
    if (withoutBlock.has(route)) return blocks.length !== 0;
    return blocks.length !== 1 || blocks[0].heading !== "Kam dál" || blocks[0].groups.length === 0;
  });
  assert.deepEqual(wrong, [], `Blok chybí, je prázdný nebo je na stránce víckrát: ${wrong.join(", ")}`);
});

test("stránky, které nejsou článkem, blok nemají", () => {
  const wrong = [...notArticles.keys()].filter((route) => articles.has(route) && articles.get(route).blocks.length > 0);
  assert.deepEqual(wrong, []);
});

test("skupiny mají známý štítek, jsou seřazené po řetězci a mají nejvýš čtyři odkazy", () => {
  for (const route of realArticles) {
    const own = route.split("/")[1];
    const groups = blockOf(route)?.groups ?? [];
    const expectedOrder = [...sections.filter((section) => section !== own), own].filter((section) => groups.some((group) => group.section === section));
    assert.deepEqual(groups.map((group) => group.section), expectedOrder, `${route}: pořadí nebo opakování skupin`);
    for (const group of groups) {
      assert.equal(group.label, groupLabels[group.section][group.section === own ? 1 : 0], `${route}: štítek skupiny ${group.section}`);
      assert.ok(group.links.length >= 1 && group.links.length <= groupLimit, `${route}: skupina ${group.section} má ${group.links.length} odkazů`);
      for (const link of group.links) {
        assert.ok(link.href.startsWith(`/${group.section}/`), `${route}: odkaz ${link.href} nepatří do skupiny ${group.section}`);
        assert.ok(link.title.length > 0, `${route}: odkaz ${link.href} nemá název`);
      }
    }
  }
});

test("blok neodkazuje na vlastní článek a žádný článek neuvádí dvakrát", () => {
  for (const route of realArticles) {
    const hrefs = linksOf(route).map((link) => link.href);
    assert.ok(!hrefs.includes(route), `${route}: blok odkazuje sám na sebe`);
    assert.equal(new Set(hrefs).size, hrefs.length, `${route}: blok uvádí některý článek dvakrát`);
  }
});

test("odkazy bloku vedou na existující články, bez kotvy a s koncovým lomítkem", () => {
  for (const route of realArticles) {
    for (const { href } of linksOf(route)) {
      assert.match(href, /^\/[a-z]+\/[a-z0-9-]+\/$/, `${route}: odkaz ${href} má vést na celý článek`);
      assert.ok(articles.has(href) && !notArticles.has(href), `${route}: odkaz ${href} nevede na článek`);
    }
  }
});

test("blok stojí před odkazem zpět na přehled sekce", () => {
  const wrong = realArticles.filter((route) => {
    const block = blockOf(route);
    if (!block || route.startsWith("/pozorovani/")) return false;
    const next = articles.get(route).html.slice(block.end).match(/<a\b[^>]*>([\s\S]*?)<\/a>/);
    return !next || !text(next[1]).includes("Zpět na");
  });
  assert.deepEqual(wrong, [], `Za blokem nenásleduje odkaz zpět: ${wrong.join(", ")}`);
});

test("v Pozorování stojí blok za shrnutím a těsně před oddílem Zdroje a data", () => {
  for (const route of realArticles.filter((item) => item.startsWith("/pozorovani/"))) {
    const { html } = articles.get(route);
    const block = blockOf(route);
    assert.match(html.slice(block.end), /^(?:<!--[\s\S]*?-->|\s)*<h2 id="prameny">Zdroje a data<\/h2>/, `${route}: za blokem nenásledují zdroje`);
    const summary = html.indexOf('<h2 id="shrnuti">');
    assert.ok(summary > 0 && summary < block.start, `${route}: blok má stát až za shrnutím`);
    assert.match(html.slice(html.indexOf("</article>", block.end)), /<a\b[^>]*>[^<]*Zpět na/, `${route}: za článkem chybí odkaz zpět`);
  }
});

test("vazba z katalogu se zobrazí u obou konců", () => {
  // Projekce globálního oteplení má v katalogu pozorování globální teploty a mechanismus energetické bilance.
  const pairs = [
    ["/projekce/globalni-otepleni/", "/pozorovani/gmst/"],
    ["/projekce/globalni-otepleni/", "/mechanismy/energeticka-bilance-zeme/"],
    ["/dusledky/povodne/", "/pozorovani/srazky-a-privalove-srazky/"],
  ];
  for (const [a, b] of pairs) {
    assert.ok(linksOf(a).some((link) => link.href === b), `${a} nenabízí ${b}`);
    assert.ok(linksOf(b).some((link) => link.href === a), `${b} nenabízí ${a}`);
  }
});

test("pozorování globální teploty nabízí metody, mechanismy, projekce i důsledky", () => {
  const groups = blockOf("/pozorovani/gmst/").groups.map((group) => group.section);
  for (const section of ["metody", "mechanismy", "projekce", "dusledky"]) {
    assert.ok(groups.includes(section), `Chybí skupina ${section}`);
  }
});
