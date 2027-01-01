import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";

const root = new URL("../", import.meta.url);
const source = (path) => readFile(new URL(path, root), "utf8");
const load = async (path) => import("data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(await source(path))).toString("base64"));
const text = (html) => html.replace(/<[^>]+>/g, "").replace(/<!-- -->/g, "");

test("the sentence above the timeline says how many milestones the selection hides", async () => {
  const { historySelectionSentence, historyMilestoneNoun, defaultHistoryFilters, allHistoryFilters } = await load("app/components/historyFilters.ts");
  assert.equal(historySelectionSentence(defaultHistoryFilters, 23, 65),
    "Ukazujeme 23 zásadních milníků. Dalších 42 zobrazíte tlačítkem Zobrazit celou osu.");
  assert.equal(historySelectionSentence(defaultHistoryFilters, 3, 5),
    "Ukazujeme 3 zásadní milníky. Další 2 zobrazíte tlačítkem Zobrazit celou osu.");
  assert.equal(historySelectionSentence({ ...defaultHistoryFilters, branch: "science" }, 17, 65),
    "Ukazujeme 17 z 65 milníků. Dalších 48 zobrazíte tlačítkem Zobrazit celou osu.");
  assert.equal(historySelectionSentence({ ...allHistoryFilters, importances: [] }, 0, 65),
    "Výběru neodpovídá žádný milník. Všech 65 zobrazíte tlačítkem Zobrazit celou osu.");
  assert.equal(historySelectionSentence(allHistoryFilters, 65, 65), "Ukazujeme všech 65 milníků.");
  assert.deepEqual([1, 2, 4, 5, 23].map(historyMilestoneNoun), ["milník", "milníky", "milníky", "milníků", "milníků"]);
});

test("a milestone link reveals the whole timeline only when the selection would hide its target", async () => {
  const { historySelectionForLocation, historyDecadeStops, defaultHistoryFilters, allHistoryFilters } = await load("app/components/historyFilters.ts");
  const items = [
    { id: "core", year: 1824, branch: "science", category: "mechanisms", importance: 1 },
    { id: "extended", year: 1827, branch: "science", category: "methods", importance: 2 },
    { id: "policy", year: 1992, branch: "politics", category: "politics", importance: 1 },
    { id: "later", year: 1997, branch: "politics", category: "politics", importance: 3 },
  ];
  assert.deepEqual(historySelectionForLocation(items, "", ""), { filters: defaultHistoryFilters, target: null, revealed: false });
  assert.deepEqual(historySelectionForLocation(items, "#milnik-core", ""), { filters: defaultHistoryFilters, target: items[0], revealed: false });
  assert.deepEqual(historySelectionForLocation(items, "#milnik-extended", ""), { filters: allHistoryFilters, target: items[1], revealed: true });
  assert.equal(historySelectionForLocation(items, "#milnik-core", "?vetev=politics&dulezitost=1").revealed, true);
  const kept = historySelectionForLocation(items, "#milnik-later", "?vetev=politics&dulezitost=1,3");
  assert.equal(kept.revealed, false);
  assert.deepEqual(kept.filters, { branch: "politics", category: "all", importances: [1, 3] });
  assert.equal(historySelectionForLocation(items, "#desetileti-1990", "").target, null);
  assert.equal(historySelectionForLocation(items, "#milnik-missing", "").revealed, false);
  assert.deepEqual(historyDecadeStops(items), [{ decade: 1820, id: "core" }, { decade: 1990, id: "policy" }]);
  assert.deepEqual(historyDecadeStops(items.slice(1)), [{ decade: 1820, id: "extended" }, { decade: 1990, id: "policy" }]);
});

test("the history page introduces the section like the other directories", async () => {
  const [html, { siteSection }] = await Promise.all([source("dist/client/historie/index.html"), load("app/data/sections.ts")]);
  const section = siteSection("historie");
  const lead = html.match(/<section class="page-lead">[\s\S]*?<\/section>/)?.[0];
  assert.ok(lead, "Missing page lead");
  assert.ok(lead.includes('<p class="eyebrow">' + section.name + "</p>"));
  assert.ok(lead.includes("<h1>" + section.question + "</h1>"));
  assert.ok(lead.includes('<p class="page-lead__description">' + section.description + "</p>"));
  assert.doesNotMatch(section.question, /\.$/);
});

test("the static timeline offers a jump by decade, a way up and a link to every milestone", async () => {
  const [html, { historyEvents, historyPeriods }] = await Promise.all([source("dist/client/historie/index.html"), load("app/data/history.ts")]);
  const status = html.match(/<p\b[^>]*role="status"[^>]*>([\s\S]*?)<\/p>/)?.[1];
  assert.equal(text(status ?? ""), `Ukazujeme všech ${historyEvents.length} milníků.`);
  assert.ok(html.includes("Čísla u voleb udávají počet milníků při současném výběru ostatních filtrů."));

  const nav = html.match(/<nav\b[^>]*aria-label="Skok po desetiletích"[^>]*>[\s\S]*?<\/nav>/)?.[0];
  assert.ok(nav, "Missing the jump strip");
  assert.match(nav, /<a\b[^>]*href="#historicka-osa"[^>]*>[\s\S]*?Nahoru<\/a>/);
  const jumps = [...nav.matchAll(/<li><a href="#([^"]+)"[^>]*>(\d{4})<\/a><\/li>/g)].map(match => [match[1], Number(match[2])]);
  const decades = [...new Set(historyEvents.map(event => Math.floor(event.year / 10) * 10))];
  assert.deepEqual(jumps.map(jump => jump[1]), decades);
  assert.ok(jumps.length > historyPeriods.length, "The jump must be finer than the periods");
  for (const [id, decade] of jumps) {
    assert.equal(html.split(' id="' + id + '"').length, 2, "One target for " + id);
    const period = historyPeriods.find(option => option.id === id);
    if (period) assert.ok(decade >= period.from && decade <= period.to, id);
    else assert.equal(id, "desetileti-" + decade);
  }
  for (const period of historyPeriods) assert.ok(jumps.some(jump => jump[0] === period.id), period.id);

  for (const event of historyEvents) {
    const card = html.match(new RegExp('<li\\b[^>]*id="milnik-' + event.id + '"[\\s\\S]*?</article></li>'))?.[0];
    assert.ok(card, event.id);
    assert.match(card, new RegExp('<a\\b[^>]*href="#milnik-' + event.id + '"[^>]*><time datetime="' + event.year + '">' + event.year + "</time></a>", "i"),
      "Year of " + event.id + " links to its anchor");
    assert.ok(card.includes("<summary>Zdroje k milníku</summary>"), event.id);
    const related = card.match(/<nav\b[^>]*aria-label="Kam dál: [^"]*"[^>]*>[\s\S]*?<\/nav>/)?.[0];
    assert.equal(Boolean(related), event.relatedLinks.length > 0, event.id);
    for (const link of event.relatedLinks) assert.ok(related.includes('href="' + link.href + '"'), link.href);
  }
  assert.ok(!html.includes("Prameny k milníku"));
});

test("history citations look like the citations in articles", async () => {
  const [html, { historyEvents }] = await Promise.all([source("dist/client/historie/index.html"), load("app/data/history.ts")]);
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, "Missing main content");
  assert.doesNotMatch(main, /class="citation\b/, "No bracket citations on the timeline");
  const citations = [...main.matchAll(/<a class="article-reference article-reference--[a-z]+" href="\/zdroje\/#[^"]+"[^>]*>([\s\S]*?)<\/a>/g)].map(match => text(match[1]));
  const expected = historyEvents.reduce((count, event) =>
    count + [...event.paragraphs, ...(event.sourceNotes ?? [])].reduce((sum, paragraph) => sum + paragraph.references.length, 0) + (event.image ? 1 : 0), 0);
  assert.ok(citations.length >= expected, "Every reference of every paragraph is rendered");
  for (const citation of citations) assert.match(citation, /^\([^()[\]]+(?:\([^()]*\)[^()[\]]*)*\)$/, citation);
  // Upřesnění místa v prameni je uvnitř téže závorky.
  const located = historyEvents.flatMap(event => event.paragraphs).flatMap(paragraph => paragraph.references).find(reference => reference.locator && !/[()&<>"']/.test(reference.locator));
  assert.ok(located && citations.some(citation => citation.endsWith(", " + located.locator + ")")), "Locator inside the parentheses");
});

test("the linked milestone is highlighted and the jump strip stays in view", async () => {
  const [styles, component] = await Promise.all([source("app/components/HistoryTimeline.module.css"), source("app/components/HistoryTimeline.tsx")]);
  assert.match(styles, /\.event:target \.milestone\s*\{[^}]*box-shadow:[^}]*var\(--target-glow\)/);
  assert.match(styles, /\.jumpNav\s*\{[^}]*position:\s*sticky/);
  assert.match(styles, /\.applyBar\s*\{[^}]*position:\s*sticky;[^}]*bottom:\s*0/);
  assert.match(component, /Zobrazit \$\{visibleItems\.length\} \$\{historyMilestoneNoun\(visibleItems\.length\)\}/);
  assert.match(component, /proto ukazujeme celou osu se všemi \{items\.length\} milníky/);
});
