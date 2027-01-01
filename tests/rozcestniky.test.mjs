// Rozcestníky pěti sekcí: jednotná hlavička, odkazy na skupiny, názvy skupin, výběr projekcí
// podle území a staré adresy rozdělených článků. Čte sestavený web v dist/client.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const client = new URL(process.env.ROZCESTNIKY_DIST ?? "dist/client/", root);
const page = (route) => readFile(new URL(route.replace(/^\//, "") + "index.html", client), "utf8");
const text = (html) => html.replace(/<!-- -->|<[^>]+>/g, "");

const order = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];

// Název, otázka a věta o sekci z jediného seznamu sekcí.
async function sections() {
  const source = await readFile(new URL("app/data/sections.ts", root), "utf8");
  const found = new Map();
  for (const [, key, href, name, question, description] of source.matchAll(/key: "([a-z]+)",\s+href: "([^"]+)",\s+name: "([^"]+)",\s+question: "([^"]+)",\s+description: "([^"]+)"/g)) {
    found.set(key, { href, name, question, description });
  }
  assert.ok(order.every((key) => found.has(key)), "sections.ts must list all five sections");
  return found;
}

// Skupiny rozcestníku: kotva, název a počet dlaždic pod nadpisem.
function groups(html) {
  return [...html.matchAll(/<section class="(?:method|mechanism)-catalog__group" aria-labelledby="([^"]+)"><div class="(?:method|mechanism)-catalog__heading"><h2 id="([^"]+)"[^>]*>([^<]+)<\/h2><span>([^<]+)<\/span><\/div>([\s\S]*?)<\/section>/g)]
    .map(([, labelledBy, id, title, count, body]) => ({
      labelledBy,
      id,
      title,
      count,
      tiles: (body.match(/class="(?:method|mechanism)-tile"/g) ?? []).length,
    }));
}

const countWords = (count) => (count === 1 ? "1 článek" : count + (count >= 2 && count <= 4 ? " články" : " článků"));

test("every directory opens with the section name, its question, one sentence and the order of sections", async () => {
  const list = await sections();
  for (const key of order) {
    const { href, name, question, description } = list.get(key);
    const html = await page(href);
    const lead = html.match(/<section class="page-lead"><div><p class="eyebrow">([^<]+)<\/p><h1>([^<]+)<\/h1><p class="page-lead__description">([^<]+)<\/p><nav class="section-order" aria-label="Pořadí sekcí"><ol>([\s\S]*?)<\/ol><\/nav><\/div><\/section>/);
    assert.ok(lead, "Unexpected header on " + href);
    assert.equal(lead[1], name, "The label above the title is the section name on " + href);
    assert.equal(lead[2], question, "The title is the question of the section on " + href);
    assert.doesNotMatch(lead[2], /\.$/, "The title has no full stop on " + href);
    assert.equal(lead[3], description);

    const items = [...lead[4].matchAll(/<li><a href="([^"]+)"( aria-current="page")?>([^<]+)<\/a><\/li>/g)];
    assert.deepEqual(items.map(([, link, , label]) => [link, label]), order.map((item) => [list.get(item).href, list.get(item).name]));
    assert.deepEqual(items.filter(([, , current]) => current).map(([, link]) => link), [href], "Only the current section is marked on " + href);
  }
});

test("a row of links under the header leads to every group and repeats its count", async () => {
  for (const key of order) {
    const html = await page("/" + key + "/");
    const found = groups(html);
    assert.ok(found.length >= 3, "Expected groups on /" + key + "/");
    for (const { labelledBy, id, title, count, tiles } of found) {
      assert.equal(labelledBy, id);
      assert.equal(count, countWords(tiles), "Count next to " + title + " on /" + key + "/");
    }
    const nav = html.match(/<nav class="mechanism-catalog__nav catalog-group-nav" aria-label="Skupiny článků">([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav, "Missing links to groups on /" + key + "/");
    const links = [...nav.matchAll(/<a href="#([^"]+)"><span class="catalog-group-nav__title">([^<]+)<\/span>(?:<!-- -->)? (?:<!-- -->)?<span class="catalog-group-nav__count">(\d+)<\/span><\/a>/g)];
    assert.deepEqual(
      links.map(([, id, title, count]) => [id, title, Number(count)]),
      found.map(({ id, title, tiles }) => [id, title, tiles]),
      "Links to groups on /" + key + "/",
    );
    // Odkazy na skupiny stojí mezi hlavičkou a první skupinou.
    assert.ok(html.indexOf("</h1>") < html.indexOf(nav) && html.indexOf(nav) < html.indexOf('class="' + (key === "metody" || key === "projekce" ? "method" : "mechanism") + '-catalog__group"'));
  }
});

test("the same topic carries the same group name in every section", async () => {
  const titles = {};
  for (const key of order) titles[key] = groups(await page("/" + key + "/")).map(({ title }) => title);
  for (const key of order) assert.ok(!titles[key].some((title) => /Kryosféra|Oceány$|Další otázky|Hlavní otázky/.test(title)), "Unexpected group name on /" + key + "/: " + titles[key]);

  assert.ok(titles.pozorovani.includes("Sníh a led") && titles.mechanismy.includes("Sníh a led"));
  assert.ok(titles.projekce.some((title) => title.startsWith("Sníh, led")), "Projections keep snow and ice first in the name of the group with permafrost");
  for (const key of ["pozorovani", "mechanismy", "projekce"]) assert.ok(titles[key].includes("Oceán a hladina moře"), key);
  for (const key of ["pozorovani", "mechanismy", "dusledky"]) assert.ok(titles[key].includes("Živá příroda"), key);
  for (const key of ["pozorovani", "mechanismy"]) assert.ok(titles[key].includes("Extrémy"), key);
});

test("mechanism tiles mark main questions and name what the links to observations are", async () => {
  const html = await page("/mechanismy/");
  const tiles = [...html.matchAll(/<article class="mechanism-tile">[\s\S]*?<\/article>/g)].map(([tile]) => tile);
  const catalogue = await readFile(new URL("../app/data/mechanisms.ts", import.meta.url), "utf8");
  assert.equal(tiles.length, [...catalogue.matchAll(/^ {4}slug: "/gm)].length);
  assert.ok(tiles.length >= 23, "Published mechanisms must not disappear: " + tiles.length);
  assert.equal(tiles.filter((tile) => tile.includes('<p class="mechanism-tile__category">Hlavní otázka</p>')).length, [...catalogue.matchAll(/^ {4}isMainQuestion: true/gm)].length);
  for (const tile of tiles) {
    assert.match(tile, /<p class="mechanism-tile__observation-label">Vysvětluje pozorování<\/p><ul>(?:<li><a class="text-link" href="\/pozorovani\/[^"]+">[^<]+<\/a><\/li>)+<\/ul>/);
  }
  // Článek v hlavičce odkazuje na svou skupinu v rozcestníku.
  const article = await page("/mechanismy/hmotnostni-bilance-horskych-ledovcu/");
  assert.match(article, /<p class="eyebrow"><a href="\/mechanismy\/">Mechanismy<\/a>(?:<!-- -->)? \/ (?:<!-- -->)?<a href="\/mechanismy\/#snih-a-led">Sníh a led<\/a><\/p>/);
  assert.ok(html.includes('<h2 id="snih-a-led">Sníh a led</h2>'));
});

test("the territory switch of projections is labelled, counted and the territory page names its territory", async () => {
  const views = [
    ["/projekce/", "Všechna území", undefined],
    ["/projekce/uzemi/svet/", "Celý svět", "Projekce / Celý svět"],
    ["/projekce/uzemi/regiony/", "Regiony světa", "Projekce / Regiony světa"],
    ["/projekce/uzemi/cesko/", "Česko", "Projekce / Česko"],
  ];
  const tilesOf = (html) => [...html.matchAll(/<a class="method-tile" id="([\w-]+)" href="\/projekce\/[\w-]+\/"><div>(?:<span class="projection-area">([\s\S]*?)<\/span>)?<h3>/g)]
    .map(([, slug, label]) => [slug, text(label ?? "")]);
  const pages = new Map();
  for (const [route] of views) pages.set(route, await page(route));

  for (const [route, label, eyebrow] of views) {
    const html = pages.get(route);
    const nav = html.match(/<nav class="projection-scope-nav" aria-label="Projekce podle území">([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav, route);
    assert.match(nav, /^<span class="projection-scope-nav__label">Území:<\/span>/);
    const links = [...nav.matchAll(/<a href="([^"]+)"( aria-current="page")?>([^<]+?)(?:<!-- -->)? (?:<!-- -->)?<span>(\d+)<\/span><\/a>/g)];
    assert.deepEqual(links.map(([, href, , name]) => [href, name]), views.map(([href, name]) => [href, name]));
    assert.deepEqual(links.filter(([, , current]) => current).map(([, , , name]) => name), [label]);
    for (const [, href, , name, count] of links) {
      assert.equal(Number(count), tilesOf(pages.get(href)).length, "Count next to " + name + " on " + route);
    }
    if (eyebrow) {
      assert.equal(text(html.match(/<p class="eyebrow">([\s\S]*?)<\/p>/)[1]), eyebrow);
      assert.match(html, /<p class="eyebrow"><a href="\/projekce\/">Projekce<\/a>/, "The label leads back to all projections on " + route);
    }
  }

  // Ve výběru Celý svět dlaždice neopakují „Celý svět“, zůstává jen doplněk o Česku.
  const world = tilesOf(pages.get("/projekce/uzemi/svet/"));
  assert.ok(world.length >= 10);
  assert.ok(world.every(([, label]) => label === "" || label === "S výsledkem pro Česko"), JSON.stringify(world));

  // Výběr Česko obsahuje i projekce s hlavním územím jinde, které o Česku prokazatelně píší.
  const czech = new Map(tilesOf(pages.get("/projekce/uzemi/cesko/")));
  assert.ok(czech.size >= 7, "Expected at least 7 projections under Česko, found " + czech.size);
  assert.equal(czech.get("letni-prutok"), "");
  assert.equal(czech.get("snih-v-ceskych-horach"), "");
  assert.equal(czech.get("otepleni-evropy"), "Evropa, s výsledkem pro Česko");
  assert.equal(czech.get("delka-vln-veder"), "Evropa, s oddílem o Česku");
  const all = new Map(tilesOf(pages.get("/projekce/")));
  for (const [slug, label] of czech) {
    if (label === "") {
      assert.equal(all.get(slug), "Česko", slug);
      continue;
    }
    assert.equal(all.get(slug), label, "The tile says the same on the whole directory: " + slug);
    assert.match(await page("/projekce/" + slug + "/"), /<h2 id="cesko">/, "Missing section about Česko in " + slug);
  }
});

test("old addresses of split or merged articles are short pointers outside the sitemap and the index", async () => {
  const sitemap = await readFile(new URL("sitemap.xml", client), "utf8");
  const pointers = [
    ["/metody/titrace-a-coulometrie/", "/metody/", ["/metody/titrace/", "/metody/coulometrie/"]],
    ["/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/", "/mechanismy/", ["/mechanismy/vznik-tani-a-pohyb-morskeho-ledu/", "/mechanismy/vznik-a-zanik-snehove-pokryvky-na-sousi/"]],
  ];
  for (const [route, canonical, successors] of pointers) {
    const html = await page(route);
    const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
    assert.ok(!sitemap.includes(route), route + " must not be in the sitemap");
    assert.match(html, /<meta name="robots" content="noindex, follow"/, route);
    assert.ok(html.includes('<link rel="canonical" href="https://klimatologie.eu' + canonical + '"'), route);
    assert.doesNotMatch(html, /<script type="application\/ld\+json"/, route + " carries no structured data");
    assert.match(main, /<p>Téma je rozdělené do dvou samostatných článků\.<\/p>/, route);
    assert.doesNotMatch(main, /class="page-lead__meta"|<h2\b[^>]*>Samostatná témata|<span aria-hidden="true">0\d<\/span>/, route + " must not look like an article");
    assert.deepEqual([...main.matchAll(/<a class="method-tile" href="([^"]+)">/g)].map(([, href]) => href), successors);
  }

  const krnov = await page("/dusledky/povoden-v-krnove/");
  const main = krnov.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.ok(!sitemap.includes("/dusledky/povoden-v-krnove/"));
  assert.match(krnov, /<meta name="robots" content="noindex, follow"/);
  assert.match(krnov, /<meta http-equiv="refresh" content="0; url=\/dusledky\/povodne\/#krnov"/i);
  assert.ok(main.includes('href="/dusledky/povodne/#krnov"'));
  // Krátká stránka s odkazem, ne kopie článku o povodních.
  assert.doesNotMatch(main, /<h2\b|<figure\b|class="article-figure"/);
  assert.ok(text(main.replace(/<script\b[\s\S]*?<\/script>/g, "")).split(/\s+/).length < 80, "The Krnov address must stay a short pointer");
});

test("the consequences directory has no hidden topic cards and old topic anchors land on tiles", async () => {
  const html = await page("/dusledky/");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  const tiles = [...main.matchAll(/<article class="mechanism-tile" id="tema-([^"]+)"><a class="mechanism-tile__content" id="([^"]+)" href="\/dusledky\/([^"/]+)\/">/g)];
  assert.ok(tiles.length >= 16, "Published consequences must not disappear: " + tiles.length);
  assert.equal((main.match(/<article\b/g) ?? []).length, tiles.length, "Every article element is a visible tile");
  for (const [, tileId, linkId, slug] of tiles) {
    assert.equal(linkId, tileId, "Old address /dusledky/#" + tileId + " lands on the tile");
    assert.equal(slug, tileId);
  }
  assert.doesNotMatch(main, /Zpět na přehled témat|Přečíst celý článek|href="\/zdroje\//);

  // Štítek na dlaždici a štítek v hlavičce článku jmenují stejnou skupinu.
  for (const [tile, label] of main.matchAll(/<article class="mechanism-tile" id="tema-[^"]+"><a class="mechanism-tile__content" id="[^"]+" href="[^"]+"><p class="mechanism-tile__category"[^>]*>([^<]+)<\/p>/g)) {
    const href = tile.match(/href="([^"]+)"/)[1];
    const eyebrow = text((await page(href)).match(/<p class="eyebrow">([\s\S]*?)<\/p>/)[1]);
    assert.equal(eyebrow, "Důsledky / " + label, href);
  }
});

test("styles keep touch targets and drop the fixed tile height in one column", async () => {
  const css = await readFile(new URL("app/globals.css", root), "utf8");
  const block = css.match(/\/\* === rozcestniky === \*\/([\s\S]*?)\/\* === konec: rozcestniky === \*\//)?.[1];
  assert.ok(block, "Missing the block of directory styles");
  const rule = (selector) => {
    const escaped = selector.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    return [...block.matchAll(new RegExp("(?:^|\\n)\\s*" + escaped + " \\{([^}]*)\\}", "g"))].map(([, body]) => body).join("\n");
  };
  assert.match(rule(".projection-scope-nav a"), /min-height: 44px/);
  // Odkaz na skupinu: řádek 22 px a 11 px nad i pod ním.
  assert.match(rule(".catalog-group-nav a"), /padding: 11px 0;[\s\S]*line-height: 22px/);
  const observation = Number(rule(".mechanism-tile__observations .text-link").match(/min-height: (\d+)px/)?.[1]);
  assert.ok(observation >= 32, "Links to observations inside a tile need a touch target of at least 32 px");

  const phone = block.match(/@media \(max-width: 620px\) \{([\s\S]*)\}\s*$/)?.[1];
  assert.ok(phone, "Missing the phone rules");
  assert.match(phone, /\.method-tile,\s*\.mechanism-tile \{\s*min-height: 0;/);
  assert.match(phone, /\.method-catalog__heading h2,\s*\.mechanism-catalog__heading h2 \{\s*font-size: 1\.5rem;/);
});
