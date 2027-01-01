import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const client = new URL("../dist/client/", import.meta.url);
const page = (route) => readFile(new URL(route.replace(/^\//, "") + "index.html", client), "utf8");

// Sekce hlavního menu. Prvních pět má články se štítkem „Sekce / Skupina“.
const menu = {
  pozorovani: "Pozorování",
  metody: "Metody",
  mechanismy: "Mechanismy",
  projekce: "Projekce",
  dusledky: "Důsledky",
  historie: "Historie",
  zdroje: "Zdroje",
};
const articleSections = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];

// Všechny stránky sekce: rozcestník, články i vnořené výběry.
async function routesUnder(route) {
  const entries = await readdir(new URL(route.replace(/^\//, ""), client), { withFileTypes: true });
  const nested = await Promise.all(entries.filter((entry) => entry.isDirectory()).map((entry) => routesUnder(route + entry.name + "/")));
  return [...(entries.some((entry) => entry.name === "index.html") ? [route] : []), ...nested.flat()];
}

// Položky hlavního menu označené jako aktuální, jako dvojice adresa a popisek.
function currentMenuItems(html) {
  const nav = html.match(/<nav class="site-nav" aria-label="Hlavní navigace">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(nav, "Missing main navigation");
  return [...nav.matchAll(/<a\b([^>]*)>([^<]*)<\/a>/g)]
    .filter((match) => /\baria-current="page"/.test(match[1]))
    .map((match) => [match[1].match(/\bhref="([^"]*)"/)?.[1], match[2]]);
}

const eyebrow = (html) => html.match(/<section class="page-lead"><div><p class="eyebrow">([\s\S]*?)<\/p>/)?.[1];
const links = (fragment) => [...fragment.matchAll(/<a href="([^"]*)">([^<]*)<\/a>/g)].map((match) => [match[1], match[2]]);
const ids = (html) => [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);

test("the observation directory groups all tiles under headings with counts", async () => {
  const html = await page("/pozorovani/");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, "Missing main content");

  const groups = [...main.matchAll(/<section class="mechanism-catalog__group" aria-labelledby="([^"]+)">([\s\S]*?)<\/section>/g)];
  const titles = [];
  const slugs = [];
  for (const [, id, body] of groups) {
    const heading = body.match(/^<div class="mechanism-catalog__heading"><h2 id="([^"]+)">([^<]+)<\/h2><span>(\d+) člán(?:ek|ky|ků)<\/span><\/div>/);
    assert.ok(heading, "Group " + id + " must start with a heading and a count");
    assert.equal(heading[1], id);
    const tiles = [...body.matchAll(/<article class="mechanism-tile"><a\b[^>]*\bhref="\/pozorovani\/([a-z0-9-]+)\/"[^>]*>([\s\S]*?)<\/a>/g)];
    assert.equal(tiles.length, Number(heading[3]), "Count in the heading of " + heading[2]);
    for (const [, slug, content] of tiles) {
      slugs.push(slug);
      assert.match(content, /^<h3>[^<]+<\/h3><p>[^<]+<\/p>$/, "Tile " + slug + " must not repeat the group as a label");
    }
    titles.push(heading[2]);
  }

  // Názvy skupin jsou stejné jako u téhož tématu v ostatních sekcích, bez odborného slova Kryosféra.
  assert.deepEqual(titles, ["Atmosféra", "Oceán a hladina moře", "Sníh a led", "Živá příroda", "Extrémy"]);
  // Nejméně tolik jich už je zveřejněných. Nový článek číslo měnit nemusí.
  assert.ok(slugs.length >= 17, "Published observations must not disappear: " + slugs.length);
  assert.equal(new Set(slugs).size, slugs.length, "Every observation belongs to exactly one group");
  const articles = (await routesUnder("/pozorovani/")).filter((route) => route !== "/pozorovani/");
  assert.deepEqual(slugs.toSorted(), articles.map((route) => route.split("/")[2]).toSorted());
});

test("directory anchors are unique, so a group anchor never collides with a tile", async () => {
  for (const section of articleSections) {
    const all = ids(await page("/" + section + "/"));
    const repeated = all.filter((id, index) => all.indexOf(id) !== index);
    assert.deepEqual(repeated, [], "Repeated id on /" + section + "/");
  }
});

test("the main menu marks exactly the current section on every page of a section", async () => {
  let checked = 0;
  for (const [section, label] of Object.entries(menu)) {
    for (const route of await routesUnder("/" + section + "/")) {
      assert.deepEqual(currentMenuItems(await page(route)), [["/" + section + "/", label]], "Wrong current menu item on " + route);
      checked += 1;
    }
  }
  assert.ok(checked > 130, "Expected directories and articles of all sections, found " + checked);

  assert.deepEqual(currentMenuItems(await page("/")), [["/", "Úvod"]]);
  for (const route of ["/zacnete-tady/", "/hledat/", "/o-projektu/"]) {
    assert.deepEqual(currentMenuItems(await page(route)), [], route + " belongs to no section");
  }
  assert.deepEqual(currentMenuItems(await readFile(new URL("404.html", client), "utf8")), []);
});

test("the label above an article title links to the directory of its section", async () => {
  let articles = 0;
  let groupLinks = 0;
  for (const section of articleSections) {
    const directory = "/" + section + "/";
    const anchors = new Set(ids(await page(directory)));
    for (const route of await routesUnder(directory)) {
      // Rozcestník má jako štítek jen název sekce. Výběry projekcí podle území a staré adresy
      // rozdělených článků hlídá tests/rozcestniky.test.mjs.
      if (route === directory || route.startsWith("/projekce/uzemi/")) continue;
      const label = eyebrow(await page(route));
      assert.ok(label, "Missing label above the title on " + route);
      const [first, second, ...rest] = links(label);
      assert.deepEqual(first, [directory, menu[section]], "Label on " + route + " must link to its directory");
      assert.deepEqual(rest, []);
      assert.match(label, /^<a href="[^"]*">[^<]+<\/a>(?:<!-- -->)? \/ (?:<!-- -->)?\S/, "Label on " + route + " keeps the form Section / Group");
      articles += 1;
      if (second) {
        const [href] = second;
        assert.ok(href.startsWith(directory + "#"), "Group link on " + route + " must stay in its directory");
        assert.ok(anchors.has(href.slice(directory.length + 1)), "Group link on " + route + " points to a missing anchor " + href);
        groupLinks += 1;
      } else {
        assert.notEqual(section, "pozorovani", "Observation " + route + " must link to its group");
      }
    }
  }
  assert.ok(articles > 120, "Expected all articles, found " + articles);
  assert.ok(groupLinks > 115, "Expected group links in all five sections, found " + groupLinks);
});

test("directories do not change their own label into a link", async () => {
  for (const route of ["/pozorovani/", "/metody/", "/mechanismy/", "/projekce/", "/dusledky/", "/zacnete-tady/", "/hledat/"]) {
    const label = eyebrow(await page(route));
    assert.ok(label, "Missing label on " + route);
    assert.doesNotMatch(label, /<a\b/, "Label on " + route + " must stay plain text");
  }
});
