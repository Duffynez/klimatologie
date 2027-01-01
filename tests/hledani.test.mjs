// Hledání slovy čtenářů: synonyma v app/data/searchSynonyms.ts, řazení podle síly shody,
// oprava překlepu a podoba stránky /hledat/ (prázdný stav, popisky sekcí, stará rozcestí mimo index).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";
import { articleFiles } from "../scripts/build-search-index.mjs";

const root = new URL("../", import.meta.url);
const load = (path) => import("data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(readFileSync(new URL(path, root), "utf8"))).toString("base64"));

const { correctedSearchQuery, differsByOneEdit, prepareSearchIndex, searchQueryTokens, searchSectionKeys, searchSite, searchWords } = await load("app/components/siteSearch.ts");
const { searchSynonyms, sectionSearchWords } = await load("app/data/searchSynonyms.ts");
const { siteSections } = await load("app/data/sections.ts");

// Index tak, jak ho sestavená stránka předává klientské komponentě.
const html = readFileSync(new URL("dist/client/hledat/index.html", root), "utf8");
function builtEntries() {
  const start = html.indexOf('[{\\"s\\":0,');
  assert.ok(start > 0, "Search index not found in /hledat/");
  return JSON.parse(JSON.parse('"' + html.slice(start, html.indexOf("}]", start) + 2) + '"'));
}
const entries = builtEntries();
const index = prepareSearchIndex(entries);
const addresses = (query) => searchSite(index, query).map((result) => result.entry.u);

test("every article has 3 to 8 reader words and every key is an existing article", () => {
  const articles = [...articleFiles().keys()].sort();
  assert.ok(articles.length >= 123, "Expected at least 123 articles, found " + articles.length);
  assert.deepEqual(Object.keys(searchSynonyms).sort(), articles, "app/data/searchSynonyms.ts must have exactly one record per article");
  for (const [address, words] of Object.entries(searchSynonyms)) {
    assert.ok(words.length >= 3 && words.length <= 8, address + " needs 3 to 8 words, has " + words.length);
    assert.equal(new Set(words.map((word) => searchWords(word).join(" "))).size, words.length, address + " repeats a word");
    for (const word of words) {
      assert.ok(word.trim() === word && word.length >= 2 && !word.includes(";"), address + ": bad word „" + word + "“");
    }
  }
  assert.deepEqual(Object.keys(sectionSearchWords).filter((key) => !searchSectionKeys.includes(key)), []);
});

test("the built index carries the reader words of every article and no retired addresses", () => {
  const indexed = new Map(entries.map((entry) => [entry.u, entry]));
  for (const [address, words] of Object.entries(searchSynonyms)) {
    assert.equal(indexed.get(address)?.a, words.join(";"), "Index entry of " + address + " lacks its reader words");
  }
  const articlesInIndex = entries.filter((entry) => entry.s < searchSectionKeys.indexOf("historie"));
  assert.deepEqual(articlesInIndex.filter((entry) => !entry.a).map((entry) => entry.u), [], "Catalog entries without reader words");
  // Stará rozcestí jen přesměrovávají na nástupnické články.
  for (const retired of ["/metody/titrace-a-coulometrie/", "/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/", "/dusledky/povoden-v-krnove/"]) {
    assert.ok(!indexed.has(retired), retired + " must not be a search result");
  }
});

test("everyday words find the article that answers them", () => {
  const first = {
    "skleníkový efekt": "/mechanismy/radiacni-pusobeni-sklenikovych-plynu/",
    "hurikán": "/projekce/nejsilnejsi-tropicke-cyklony/",
    "Golfský proud": "/projekce/atlanticka-cirkulace/",
    "ozonová díra": "/mechanismy/zmeny-ozonu-ve-stratosfere/",
    "sopky": "/mechanismy/sopecne-aerosoly/",
    "gmst": "/pozorovani/gmst/",
    "gmsl": "/pozorovani/gmsl/",
    "proč se otepluje": "/mechanismy/energeticka-bilance-zeme/",
    "1,5 °C": "/projekce/zbyvajici-uhlikovy-rozpocet/",
    "sucho": "/dusledky/sucho-a-voda-ve-studnich/",
    "kůrovec": "/dusledky/sucho-a-odumirani-smrku/",
    "AMOC": "/projekce/atlanticka-cirkulace/",
  };
  for (const [query, address] of Object.entries(first)) {
    assert.equal(addresses(query)[0], address, "First result for „" + query + "“");
  }
  for (const query of ["věčně zmrzlá půda", "bouřky", "prognóza", "globální oteplování", "povodně"]) {
    assert.ok(addresses(query).length > 0, "Nothing found for „" + query + "“");
  }
  assert.ok(addresses("věčně zmrzlá půda").includes("/pozorovani/snehova-pokryvka-a-permafrost/"));
  assert.ok(addresses("prognóza").every((address) => address.startsWith("/projekce/")));
  // Dvě jména téhož jevu najdou stejné články.
  const acidification = ["/pozorovani/acidifikace-oceanu/", "/mechanismy/pohlcovani-co2-oceanem-a-uhlicitanova-chemie/", "/projekce/okyselovani-oceanu/", "/dusledky/okyselovani-more-a-schranky/"];
  for (const query of ["acidifikace", "okyselování"]) {
    for (const address of acidification) assert.ok(addresses(query).includes(address), "„" + query + "“ misses " + address);
  }
});

const small = prepareSearchIndex([
  { s: 2, u: "/mechanismy/a/", t: "Proč další CO₂ mění tepelné záření Země?", d: "Pohlcování infračerveného záření.", a: "skleníkový efekt;proč se otepluje" },
  { s: 3, u: "/projekce/b/", t: "Kolik CO₂ lze ještě vypustit, aby oteplení nepřekročilo 1,5 °C?", d: "Zbývající rozpočet.", k: "efekt" },
  { s: 4, u: "/dusledky/c/", t: "Sucho a voda ve studních", d: "Hladina v mělkých vrtech.", a: "permafrost;podzemní voda" },
  { s: 5, u: "/historie/#milnik-x", t: "Skleníkový efekt freonů", d: "Milník.", y: 1975 },
  { s: 0, u: "/pozorovani/d/", t: "Vlhkost atmosféry", d: "Sucho v popisu, efekt skleníkový v obráceném pořadí." },
]);
const smallAddresses = (query) => searchSite(small, query).map((result) => result.entry.u);

test("results are ordered by match strength regardless of section", () => {
  // Název před popisem, i když popis patří sekci, která stojí dřív.
  assert.deepEqual(smallAddresses("sucho"), ["/dusledky/c/", "/pozorovani/d/"]);
  // Slova čtenářů u článku stojí před názvem milníku historie a před slovy roztroušenými v popisu.
  assert.deepEqual(smallAddresses("skleníkový efekt"), ["/mechanismy/a/", "/historie/#milnik-x", "/pozorovani/d/"]);
  // Slova čtenářů před dalšími slovy.
  assert.deepEqual(smallAddresses("efekt").slice(0, 2), ["/mechanismy/a/", "/historie/#milnik-x"]);
  assert.equal(smallAddresses("efekt").at(-1), "/projekce/b/");
});

test("decimal numbers stay whole and connecting words do not block a match", () => {
  assert.deepEqual(searchWords("Oteplení o 1,5 °C a 2.5 mm v roce 2015."), ["otepleni", "o", "1,5", "c", "a", "2,5", "mm", "v", "roce", "2015"]);
  assert.deepEqual(smallAddresses("1,5 °C"), ["/projekce/b/"]);
  assert.deepEqual(smallAddresses("1.5"), ["/projekce/b/"]);
  assert.deepEqual(searchQueryTokens("proč se otepluje").map((token) => token.word), ["otepluje"]);
  assert.deepEqual(searchQueryTokens("proč se").map((token) => token.word), ["proc", "se"], "A query of connecting words only keeps them");
  assert.equal(smallAddresses("proč se otepluje")[0], "/mechanismy/a/");
});

test("a typo is corrected only when nothing matches and only by one edit in a longer word", () => {
  assert.ok(differsByOneEdit("permafrots", "permafrost"));
  assert.ok(differsByOneEdit("permafrast", "permafrost"));
  assert.ok(differsByOneEdit("permafost", "permafrost"));
  assert.ok(differsByOneEdit("permafrostt", "permafrost"));
  assert.ok(!differsByOneEdit("permafrost", "permafrost"));
  assert.ok(!differsByOneEdit("pemrafrots", "permafrost"));
  assert.equal(correctedSearchQuery(small, "permafrots"), "permafrost");
  assert.equal(correctedSearchQuery(small, "sklenikovy efkt"), null, "Words of five letters and shorter are left alone");
  assert.equal(correctedSearchQuery(small, "xyzqwert"), null);
  assert.equal(correctedSearchQuery(small, "hermafrost"), null, "The first letter must match");
  // Na skutečném indexu.
  assert.deepEqual(addresses("permafrots"), []);
  assert.equal(correctedSearchQuery(index, "permafrots"), "permafrost");
  assert.equal(correctedSearchQuery(index, "Hansen"), null);
});

test("the search page starts with a short placeholder and introduces sections with the shared texts", () => {
  assert.match(html, /<input[^>]*placeholder="Například permafrost"/);
  const cards = html.match(/<nav[^>]*aria-label="Sekce webu"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
  const text = cards.replace(/<[^>]+>/g, "|").replaceAll("&amp;", "&");
  for (const section of siteSections) {
    assert.ok(cards.includes('href="' + section.href + '"'), "Missing card for " + section.href);
    for (const part of [section.name, section.question, section.description]) {
      assert.ok(text.includes("|" + part + "|"), "Card of " + section.href + " must use the text from app/data/sections.ts: " + part);
    }
  }
});
