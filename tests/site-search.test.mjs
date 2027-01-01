// Hledání přes celý web: čisté funkce z app/components/siteSearch.ts, verzované nadpisy oddílů
// v app/data/searchHeadings.json a sestavená stránka /hledat/.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";
import { buildSearchHeadings, headingsFile, serializeSearchHeadings } from "../scripts/build-search-index.mjs";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);

const moduleText = readFileSync(new URL("app/components/siteSearch.ts", root), "utf8");
const { czechPlural, normalizeSiteSearchText, prepareSearchIndex, searchKeywords, searchSite, stemSearchWord } = await import(
  "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(moduleText)).toString("base64")
);

const entries = [
  { s: 0, u: "/pozorovani/ustup-ledovcu/", t: "Horské ledovce", d: "Jak se měří poloha čela a změna hmotnosti ledovců.", h: [["globalni-soucet", "Výpočet globální změny hmotnosti"], ["", "Hladina moře a tání"]] },
  { s: 0, u: "/pozorovani/gmsl/", t: "Globální střední hladina moře", d: "Jak se výška moře měří na pobřeží a z družic.", h: [["prispevky", "Příspěvek ledovců a příkrovů"]] },
  { s: 1, u: "/metody/terenni-mereni-bilance-ledovcu/", t: "Terénní měření bilance", d: "Tyče a sněhové sondy na ledovci." },
  { s: 2, u: "/mechanismy/puvod-rustu-atmosferickeho-co2/", t: "Proč v atmosféře přibývá CO₂?", d: "Izotopy uhlíku a úbytek kyslíku.", k: "moreny spalovani" },
  { s: 5, u: "/historie/#milnik-1958_Keeling", t: "Mauna Loa začíná pravidelně sledovat atmosférický CO₂", d: "Měření začalo v březnu 1958.", y: 1958, k: "charles david keeling scripps" },
];
const index = prepareSearchIndex(entries);
const addresses = (query) => searchSite(index, query).map((result) => result.entry.u);

test("search ignores case and diacritics and treats subscript digits as plain digits", () => {
  assert.equal(normalizeSiteSearchText("Hladina MOŘE, CO₂ a m²"), "hladina more, co2 a m2");
  assert.deepEqual(addresses("hladina more"), addresses("Hladina moře"));
  assert.ok(addresses("hladina more").includes("/pozorovani/gmsl/"));
  assert.deepEqual(addresses("CO2"), addresses("CO₂"));
  assert.deepEqual(addresses("co2"), ["/mechanismy/puvod-rustu-atmosferickeho-co2/", "/historie/#milnik-1958_Keeling"]);
});

test("different forms of a Czech word find the same articles", () => {
  for (const forms of [["ledovec", "ledovce", "ledovcu", "ledovcum"], ["more", "morem"], ["hladina", "hladiny", "hladinach"], ["vysledek", "vysledky"]]) {
    assert.equal(new Set(forms.map(stemSearchWord)).size, 1, "Different stems for " + forms.join(", "));
  }
  assert.deepEqual(addresses("ledovec"), addresses("ledovce"));
  assert.deepEqual(addresses("ledovec"), addresses("ledovců"));
  assert.equal(addresses("ledovce").length, 3);
  // Krátký kmen žádá úplnou shodu: „mořem“ nenajde „morény“ v klíčových slovech.
  assert.ok(addresses("mořem").includes("/pozorovani/gmsl/"));
  assert.ok(!addresses("mořem").includes("/mechanismy/puvod-rustu-atmosferickeho-co2/"));
  // Rozepsané slovo hledá podle začátku.
  assert.ok(addresses("ledov").includes("/pozorovani/ustup-ledovcu/"));
});

test("every word of the query must be found and results are ordered title, description, heading", () => {
  assert.deepEqual(addresses("ledovce keeling"), []);
  assert.deepEqual(addresses("   "), []);
  assert.deepEqual(addresses("a"), [], "Single letters are ignored");
  assert.deepEqual(addresses("xyzqw"), []);
  // Název „Horské ledovce“ před popisem metody a ten před nadpisem oddílu „Příspěvek ledovců“, bez ohledu na sekci.
  assert.deepEqual(addresses("ledovce"), ["/pozorovani/ustup-ledovcu/", "/metody/terenni-mereni-bilance-ledovcu/", "/pozorovani/gmsl/"]);
  // „hmotnosti“ je u ledovců v popisu i nadpisu, výš ale stojí shoda v názvu jiného článku.
  const [title, description] = searchSite(index, "hladina");
  assert.equal(title.entry.u, "/pozorovani/gmsl/");
  assert.equal(description.entry.u, "/pozorovani/ustup-ledovcu/");
  assert.ok(title.score > description.score);
  // Výsledky se řadí podle síly shody, při stejné síle podle pořadí sekcí.
  const found = searchSite(index, "CO2");
  assert.deepEqual(found.map((result) => result.score), found.map((result) => result.score).sort((a, b) => b - a));
});

test("a match in a section heading is returned with its anchor", () => {
  const [result] = searchSite(index, "globální změny");
  assert.equal(result.entry.u, "/pozorovani/ustup-ledovcu/");
  assert.deepEqual(result.headings[0], ["globalni-soucet", "Výpočet globální změny hmotnosti"]);
  assert.deepEqual(searchSite(index, "tání")[0].headings, [["", "Hladina moře a tání"]]);
  assert.deepEqual(addresses("Keeling"), ["/historie/#milnik-1958_Keeling"]);
});

test("keywords skip words already indexed and plural forms follow Czech rules", () => {
  assert.equal(searchKeywords(["Charles Keeling měřil CO₂ na Mauna Loa, na Mauna Loa"], ["Mauna Loa"]), "charles keeling meril co2");
  assert.deepEqual([1, 2, 4, 5, 12].map((count) => czechPlural(count, "výsledek", "výsledky", "výsledků")), ["výsledek", "výsledky", "výsledky", "výsledků", "výsledků"]);
});

test("the versioned section headings match the article sources", () => {
  assert.ok(existsSync(headingsFile), "Missing app/data/searchHeadings.json");
  assert.equal(
    readFileSync(headingsFile, "utf8"),
    serializeSearchHeadings(buildSearchHeadings()),
    "app/data/searchHeadings.json je zastaralý. Spusťte: node scripts/build-search-index.mjs",
  );
});

test("indexed headings cover every finished article and their anchors exist in the built pages", () => {
  const headings = JSON.parse(readFileSync(headingsFile, "utf8"));
  const articles = Object.keys(headings);
  assert.ok(articles.length >= 123, "Expected headings of at least 123 articles, found " + articles.length);
  for (const section of ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"]) {
    assert.ok(articles.some((address) => address.startsWith("/" + section + "/")), "No headings for /" + section + "/");
  }
  const missing = [];
  for (const [address, list] of Object.entries(headings)) {
    const file = new URL(address.slice(1) + "index.html", client);
    if (!existsSync(file)) {
      missing.push(address);
      continue;
    }
    const html = readFileSync(file, "utf8");
    for (const [level, anchor] of list) {
      assert.ok(level === 2 || level === 3);
      if (anchor && !html.includes('id="' + anchor + '"')) missing.push(address + "#" + anchor);
    }
  }
  assert.deepEqual(missing, [], "Indexed pages or anchors missing in the build");
});

test("the search page carries the index, works as a plain page and is linked from the header", () => {
  const html = readFileSync(new URL("hledat/index.html", client), "utf8");
  assert.ok(html.includes("<title>Hledat | Klimatologie.eu</title>"));
  assert.match(html, /<label[^>]*>\s*<span>Hledaný výraz<\/span>\s*<input[^>]*type="search"[^>]*name="q"/, "The field needs a visible label");
  assert.match(html, /<p[^>]*role="status"[^>]*aria-live="polite"/, "The result count must be announced");
  assert.match(html, /<noscript>[\s\S]*?Hledání vyžaduje JavaScript[\s\S]*?<\/noscript>/);
  const sections = html.match(/<nav[^>]*aria-label="Sekce webu"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  assert.deepEqual(
    [...sections.matchAll(/href="([^"]+)"/g)].map((match) => match[1]),
    ["/pozorovani/", "/metody/", "/mechanismy/", "/projekce/", "/dusledky/", "/historie/", "/zdroje/"],
  );

  // Adresy záznamů indexu, jak je stránka předává klientské komponentě.
  const indexed = new Set([...html.matchAll(/\\?"u\\?":\\?"(\/[^"\\]+)/g)].map((match) => match[1]));
  assert.ok(indexed.size >= 180, "Expected at least 180 indexed addresses, found " + indexed.size);
  for (const section of ["pozorovani", "metody", "mechanismy", "projekce", "dusledky", "historie"]) {
    assert.ok([...indexed].some((address) => address.startsWith("/" + section + "/")), "Index has no entry from /" + section + "/");
  }
  const broken = [...indexed].filter((address) => {
    const [path, anchor] = address.split("#");
    const file = new URL(path.slice(1) + "index.html", client);
    return !existsSync(file) || (anchor && !readFileSync(file, "utf8").includes('id="' + anchor + '"'));
  });
  assert.deepEqual(broken, [], "Indexed addresses missing in the build");
  assert.ok(Buffer.byteLength(html) < 450_000, "The search page grew over 450 kB, check the index size");

  // Index se načítá jen na stránce hledání a odkaz Hledat stojí mimo osmipoložkovou navigaci.
  for (const route of ["", "pozorovani/", "mechanismy/energeticka-bilance-zeme/"]) {
    const page = readFileSync(new URL(route + "index.html", client), "utf8");
    const header = page.match(/<header class="site-header">([\s\S]*?)<\/header>/)?.[1] ?? "";
    const outsideNav = header.replace(/<nav[\s\S]*?<\/nav>/, "");
    assert.match(outsideNav, /<a class="site-search-link" href="\/hledat\/"[^>]*>[\s\S]*?<span>Hledat<\/span><\/a>/, "Missing search link in the header on /" + route);
    assert.ok(!page.includes("milnik-1958_Keeling") || route === "historie/", "Search index leaked into /" + route);
  }
});

test("the search link keeps a 40px touch target and the page is in the sitemap", () => {
  const directory = new URL("_next/static/css/", client);
  const css = readdirSync(directory).filter((name) => name.endsWith(".css")).map((name) => readFileSync(new URL(name, directory), "utf8")).join("\n");
  const rules = [...css.matchAll(/\.site-search-link\s*\{([^{}]*)\}/g)].map((match) => match[1]);
  assert.ok(rules.some((rule) => /min-height:\s*40px/.test(rule)), "Search link needs a 40px touch height on narrow screens");
  assert.ok(readFileSync(new URL("dist/client/sitemap.xml", root), "utf8").includes("<loc>https://klimatologie.eu/hledat/</loc>"));
});
