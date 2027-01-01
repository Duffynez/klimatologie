import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { stripTypeScriptTypes } from "node:module";

// Stránka Zdroje: názvy, příchod z citace, sjednocené typy a tlačítka karet, odlehčení stránky.

const root = new URL("../", import.meta.url);
const read = (path) => readFile(new URL(path, root), "utf8");
const load = async (path) => import("data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(await read(path))).toString("base64"));

const html = await read("dist/client/zdroje/index.html");
const presentation = await load("app/components/sourcePresentation.ts");
const { sourceActions, sourceActionLabels, sourceKind, sourceKindLabels, sourceKindOrder, sourcePeriods, sourceInPeriod, sourceTypeDetail, sourceYearText } = presentation;

const staticList = html.match(/<noscript>[\s\S]*?<\/noscript>/)?.[0] ?? "";
const livePage = html.replace(staticList, "");
const cardPattern = /<article class="source-card source-card--([a-z]+)" id="([^"]+)">([\s\S]*?)<\/article>/g;
const cards = [...staticList.matchAll(cardPattern)].map(([, category, id, body]) => ({ category, id, body }));
const buttons = (body) => [...body.matchAll(/<a href="([^"]*)"( class="is-primary")?( title="[^"]*")? target="_blank" rel="noreferrer">([^<]+)(?:<small>([^<]*)<\/small>)?<\/a>/g)]
  .map(([, href, primary, , label, note]) => ({ href, primary: Boolean(primary), label, note: note ?? null }));

test("the page is called Zdroje and says what it holds", async () => {
  const sections = await read("app/data/sections.ts");
  const description = sections.match(/key: "zdroje",[\s\S]*?description: "([^"]+)"/)?.[1];
  assert.ok(description);
  assert.match(html, /<section class="page-lead"><div><p class="eyebrow">Zdroje<\/p><h1>Kde si to ověřím\?<\/h1>/);
  const lead = html.match(/<p class="page-lead__description">([\s\S]*?)<\/p>/)?.[1].replace(/<!-- -->/g, "");
  assert.ok(lead?.startsWith(description), "The lead must start with the sentence from app/data/sections.ts");
  const count = lead.match(/knihovně je (\d[\d\u00a0]*) zdrojů\.$/)?.[1];
  assert.equal(Number(count?.replace(/\u00a0/g, "")), cards.length);
  assert.doesNotMatch(html, /Databáze pramenů|Databáze zdrojů/);
  assert.match(html, /<section class="source-library" aria-label="Knihovna zdrojů">/);
});

test("the page shows cards in parts and keeps the whole catalogue for reading without JavaScript", () => {
  assert.ok(cards.length > 2000, "The static list must hold the whole catalogue");
  assert.equal(new Set(cards.map((card) => card.id)).size, cards.length, "Card IDs must be unique");
  assert.match(staticList, /^<noscript><style>\.source-library__browse\{display:none\}<\/style>/);

  const live = [...livePage.matchAll(cardPattern)];
  assert.equal(live.length, 50, "The live list starts with 50 cards");
  assert.ok((livePage.match(/<[a-z]/g) ?? []).length < 2500, "The page outside the static list must stay small");
  const more = livePage.match(/<div class="source-list__more">[\s\S]*?<\/div>/)?.[0].replace(/<!-- -->/g, "");
  assert.match(more ?? "", /<p>Zobrazeno 50 z [\d\u00a0]+\.<\/p><button type="button">Zobrazit dalších 50<\/button>/);
});

test("the catalogue is not sent again inside the scripts of the page", async () => {
  const chunks = [...new Set([...html.matchAll(/(?:src|href)="(\/_next\/static\/chunks\/[^"]+\.js)"/g)].map((match) => match[1]))];
  assert.ok(chunks.length > 0);
  // Název jednoho zdroje z katalogu. Ve skriptech stránky být nemá, katalog přichází jednou v datech stránky.
  for (const chunk of chunks) {
    const script = await read("dist/client" + chunk);
    assert.ok(!script.includes("Thermal Equilibrium of the Atmosphere with a Given"), chunk + " contains the source catalogue");
  }
  const library = await read("app/components/SourceLibrary.tsx");
  const card = await read("app/components/SourceCard.tsx");
  for (const source of [library, card]) {
    assert.doesNotMatch(source, /^import \{[^}]*\} from "\.\.\/data\/sources"/m, "Only types may be imported from the catalogue");
    assert.match(source, /^import type \{ Source \} from "\.\.\/data\/sources";/m);
  }
});

test("a citation opens its source alone, with a way back and without smooth scrolling", async () => {
  const [library, page, styles] = await Promise.all([
    read("app/components/SourceLibrary.tsx"),
    read("app/zdroje/page.tsx"),
    read("app/globals.css"),
  ]);
  // Krátký skript skryje seznam dřív, než knihovna ukáže citovaný zdroj. Knihovna styl zase odstraní.
  assert.match(html, /<script>if\(location\.hash\.length>1\)\{[^<]*"source-arrival"[^<]*\.source-library__browse\{display:none\}[^<]*<\/script>/);
  assert.match(page, /s\.id="source-arrival"/);
  assert.match(library, /document\.getElementById\("source-arrival"\)\?\.remove\(\)/);
  assert.match(library, /className="source-arrival"/);
  assert.match(library, /Zpět do článku/);
  assert.match(library, /window\.history\.back\(\)/);
  assert.match(library, /document\.referrer/);
  assert.match(library, /window\.history\.length > 1/);
  assert.match(library, /Zobrazit celou knihovnu/);
  assert.match(library, /behavior: "instant"/);
  // Na stránce Zdroje se neroluje plynule: i bez JavaScriptu skočí prohlížeč rovnou na kartu.
  assert.match(styles, /html:has\(\.source-library\)\s*\{\s*scroll-behavior:\s*auto;/);
  assert.ok(styles.indexOf("html:has(.source-library)") > styles.search(/(?:^|\n)html\s*\{\s*scroll-behavior:\s*smooth/), "The exception must follow the general rule");
  assert.match(styles, /\.source-arrival \.source-card\s*\{[^}]*border-color:\s*var\(--coral\)/);
  // Bez JavaScriptu zůstává zvýraznění přes :target.
  assert.match(styles, /\.source-card:target\s*\{/);
});

test("search and filters are written to the address without touching the anchor of a cited source", async () => {
  const library = await read("app/components/SourceLibrary.tsx");
  for (const name of ["q", "typ", "obdobi", "razeni"]) assert.match(library, new RegExp(`params\\.get\\("${name}"\\)`), name);
  assert.match(library, /window\.history\.replaceState\(window\.history\.state, "", url\)/);
  assert.match(library, /if \(!keepAnchor\) url\.hash = "";/);
  assert.match(library, /writeAddress\(updated, Boolean\(cited\)\)/);
  assert.match(library, /Hledat ve všech typech a obdobích/);
  assert.match(library, /Zrušit filtry/);
  assert.match(library, /Zkuste jen příjmení autora nebo jedno slovo z názvu\./);
  assert.doesNotMatch(library, /Této kombinaci filtrů neodpovídá žádný zdroj/);
});

test("every card shows a type from the short list, a readable year and the original type in small print", () => {
  const labels = new Set(Object.values(sourceKindLabels));
  assert.equal(labels.size, sourceKindOrder.length);
  assert.ok(labels.size <= 10);
  const used = new Map();
  for (const card of cards) {
    const label = card.body.match(/<span class="source-card__category">([^<]+)<\/span>/)?.[1];
    assert.ok(labels.has(label), `${card.id}: unknown type label ${label}`);
    used.set(label, (used.get(label) ?? 0) + 1);
    const year = card.body.match(/<time dateTime="(\d{4})">([^<]+)<\/time>/);
    assert.ok(year, card.id + ": missing year");
    assert.doesNotMatch(year[2], /přístup/, card.id);
  }
  assert.deepEqual([...used.keys()].sort(), [...labels].sort(), "Every type of the short list is in use");
  assert.ok(used.get("Studie") > 1000);
  assert.match(staticList, /<time dateTime="2026">bez data, otevřeno 2026<\/time>/);
  // Volný popis typu z katalogu zůstává na kartě pod autorem.
  assert.match(staticList, /<p class="source-card__type">Původní modelová studie<\/p><p class="source-card__publication">/);

  assert.equal(sourceKind({ type: "Původní recenzovaná studie", category: "science" }), "study");
  assert.equal(sourceKind({ type: "Studie a datový soubor", category: "science" }), "study");
  assert.equal(sourceKind({ type: "Datový soubor a popis metody", category: "science" }), "data");
  assert.equal(sourceKind({ type: "Systematický přehled a metaanalýza", category: "science" }), "review");
  assert.equal(sourceKind({ type: "Metodická dokumentace", category: "organization" }), "method");
  assert.equal(sourceKind({ type: "Zpráva národní služby", category: "organization" }), "report");
  assert.equal(sourceKind({ type: "Tisková zpráva úřadu", category: "organization" }), "press");
  assert.equal(sourceKind({ type: "Mezinárodní úmluva", category: "politics" }), "law");
  assert.equal(sourceKind({ type: "Původní práce o zákonu tepelného záření", category: "science" }), "study");
  assert.equal(sourceKind({ type: "Fotografie měřicí stanice", category: "organization" }), "image");
  assert.equal(sourceKind({ type: "Vysokoškolská učebnice obecné chemie", category: "book" }), "book");
  assert.equal(sourceKind({ type: "Institucionální zdroj", category: "organization" }), "web");
  assert.equal(sourceTypeDetail({ type: "Studie", category: "science" }), null);
  assert.equal(sourceTypeDetail({ type: "Původní studie", category: "science" }), "Původní studie");
  assert.equal(sourceYearText({ year: 2026, yearLabel: "přístup 2026" }), "bez data, otevřeno 2026");
  assert.equal(sourceYearText({ year: 1988 }), "1988");
  assert.equal(sourceYearText({ year: 2013, yearLabel: "2013–2014" }), "2013–2014");
});

test("the period filter splits the years after 2000", async () => {
  assert.deepEqual(sourcePeriods.map((period) => period.label), ["Do roku 1899", "1900–1949", "1950–1999", "2000–2009", "2010–2019", "Od roku 2020"]);
  const years = cards.map((card) => Number(card.body.match(/<time dateTime="(\d{4})"/)[1]));
  const counts = sourcePeriods.map((period) => years.filter((year) => sourceInPeriod(year, period.value)).length);
  assert.equal(counts.reduce((sum, count) => sum + count, 0), years.length, "Every source falls into exactly one period");
  for (const count of counts) assert.ok(count > 0 && count < years.length * 0.6, "No period may hold most of the catalogue");
  assert.ok(sourceInPeriod(1999, "1950-1999") && !sourceInPeriod(2000, "1950-1999") && sourceInPeriod(2020, "od-2020"));
  const library = await read("app/components/SourceLibrary.tsx");
  assert.doesNotMatch(library, /Od roku 2000/);
});

test("buttons of every card use a few fixed labels in a fixed order", () => {
  const allowed = [...Object.values(sourceActionLabels), "Související soubor", "Stáhnout související soubor"];
  const order = ["Číst plný text", "Otevřít data", "Otevřít obrázek", "Otevřít zdroj", "Záznam u vydavatele (DOI)", "Stránka zdroje", "Archivní kopie", "Stáhnout kopii"];
  const used = new Map();
  for (const card of cards) {
    const found = buttons(card.body);
    const links = (card.body.match(/<a /g) ?? []).length;
    assert.ok(found.length >= 1, card.id + ": card without a button");
    assert.equal(found.length, links, card.id + ": a link is not a regular button opening a new tab");
    assert.equal(found.filter((button) => button.primary).length, 1, card.id + ": exactly one filled button");
    assert.equal(new Set(found.map((button) => button.label + "|" + button.note)).size, found.length, card.id + ": two buttons read the same");
    const positions = found.map((button) => order.indexOf(button.label));
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b), card.id + ": buttons out of order");
    for (const button of found) {
      assert.ok(allowed.includes(button.label), `${card.id}: unexpected button label ${button.label}`);
      used.set(button.label, (used.get(button.label) ?? 0) + 1);
      // Záznam DOI nikdy není popsaný jako text ke čtení, pokud má karta i jiný odkaz.
      if (button.label === "Záznam u vydavatele (DOI)") assert.match(button.href, /^https:\/\/doi\.org\//, card.id);
    }
  }
  assert.ok(used.size <= 8, "At most eight different button labels");
  assert.ok(used.get("Číst plný text") > 1000);
  assert.ok(used.get("Záznam u vydavatele (DOI)") > 1000);
  assert.ok(!used.has("Otevřít DOI"));
});

test("button rules keep the original wording as a note and never promise a full text that is not there", () => {
  const paper = { id: "A", year: 2020, category: "science", type: "Původní studie", availability: "open-access", externalUrl: "https://doi.org/10.1/x" };
  assert.deepEqual(
    sourceActions({ ...paper, openAccessUrl: "https://pmc.example/x", openAccessLinkLabel: "Číst plný text v PubMed Central" })
      .map(({ label, note, primary, original }) => [label, note, primary, original]),
    [["Číst plný text", "v PubMed Central", true, "Číst plný text v PubMed Central"], ["Záznam u vydavatele (DOI)", null, false, null]],
  );
  assert.deepEqual(
    sourceActions({ ...paper, openAccessUrl: "https://repo.example/x.pdf", openAccessLinkLabel: "Otevřít plný text (PDF)" }).map(({ label, note }) => [label, note]),
    [["Číst plný text", "PDF"], ["Záznam u vydavatele (DOI)", null]],
  );
  // Jen shrnutí: karta nesmí nabízet plný text.
  const summary = sourceActions({ ...paper, availability: undefined, openAccessUrl: "https://noaa.example/abstract", openAccessLinkLabel: "Číst shrnutí u NOAA PMEL" });
  assert.deepEqual(summary.map(({ label, primary }) => [label, primary]), [["Záznam u vydavatele (DOI)", false], ["Stránka zdroje", true]]);
  // Data a skript vedle sebe.
  const data = sourceActions({ id: "D", year: 2026, category: "science", type: "Data a skript vlastních grafů", availability: "open-access", externalUrl: "https://klimatologie.eu/media/x/data.json", openAccessUrl: "https://klimatologie.eu/media/x/graf.py", openAccessLinkLabel: "Otevřít skript grafů" });
  assert.deepEqual(data.map(({ label, note }) => [label, note]), [["Otevřít data", null], ["Otevřít data", "skript grafů"]]);
  // Archivní kopie na našem disku.
  const archived = sourceActions({ id: "H", year: 1801, category: "science", type: "Studie", driveFileId: "abc", archiveRelation: "source-copy" });
  assert.deepEqual(archived.map(({ label, note }) => [label, note]), [["Archivní kopie", "Google Drive"], ["Stáhnout kopii", null]]);
  assert.match(archived[1].href, /drive\.google\.com\/uc\?export=download&id=abc/);
  const related = sourceActions({ id: "R", year: 1801, category: "science", type: "Studie", driveFileId: "abc", archiveRelation: "related-material" });
  assert.deepEqual(related.map(({ label }) => label), ["Související soubor", "Stáhnout související soubor"]);
  // Webová stránka instituce.
  assert.deepEqual(
    sourceActions({ id: "W", year: 2026, category: "organization", type: "Institucionální zdroj", availability: "open-access", externalUrl: "https://example.org/" }).map(({ label }) => label),
    ["Otevřít zdroj"],
  );
});

test("buttons say that they open a new tab and card text is at least 12.5 px", async () => {
  const styles = await read("app/globals.css");
  assert.match(styles, /\.source-card__actions a::after\s*\{[^}]*content:\s*"↗"\s*\/\s*"otevře se v nové kartě";/);
  assert.match(livePage, /Odkazy na kartách se otevírají v nové kartě prohlížeče \(↗\)\./);
  // Kořenové písmo má 16 px, 0,8 rem je 12,8 px.
  const sizes = [...styles.matchAll(/(?:^|\n)(\.source-(?:card|filters|library|list|arrival)[^{]*)\{([^}]*)\}/g)]
    .map(([, selector, body]) => [selector.trim(), body.match(/font-size:\s*([\d.]+)rem/)?.[1]])
    .filter(([, size]) => size);
  assert.ok(sizes.length >= 8);
  for (const [selector, size] of sizes) assert.ok(Number(size) * 16 >= 12.5, `${selector} has ${size}rem`);
});
