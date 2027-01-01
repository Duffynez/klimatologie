// Popisky dlaždic rozcestníků. Tentýž text je popisem stránky pro vyhledávače, náhledem
// při sdílení a textem výsledku v /hledat/. Test čte katalogy v app/data a sestavený web.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);
const source = (name) => readFile(new URL("app/data/" + name + ".ts", root), "utf8");
const page = (route) => readFile(new URL(route.replace(/^\//, "") + "index.html", client), "utf8");
const escapeHtml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const description = (html) => html.match(/<meta name="description" content="([^"]*)"/)?.[1];

// Dvojice [slug, popisek] z katalogu. Záznam začíná polem slug na začátku řádku nebo za složenou
// závorkou (jednořádkový zápis pozorování). Výčet území s poli slug a label se vynechá.
const catalogue = (text, field) =>
  [...text.matchAll(new RegExp('(?:\\n {4}|\\n {2}\\{ )slug: "([^"]+)",(?! label:)[\\s\\S]*?\\b' + field + ': "([^"]+)"', "g"))].map((match) => [match[1], match[2]]);

// Text dlaždice v sestaveném rozcestníku, bez ohledu na značku, která ho obaluje.
const shows = (html, text) => html.includes(">" + escapeHtml(text) + "<");

const length = (text) => [...text].length;

test("observation summaries say what is measured instead of repeating one template", async () => {
  const summaries = catalogue(await source("evidence"), "summary");
  assert.ok(summaries.length >= 17, "Could not read the catalogue: " + summaries.length);
  const directory = await page("/pozorovani/");

  for (const [slug, summary] of summaries) {
    assert.doesNotMatch(summary, /^Jak se /, "Template opening in " + slug);
    assert.doesNotMatch(summary, /co ukazují zveřejněná data\.$/, "Template ending in " + slug);
    assert.match(summary, /\.$/, "Summary of " + slug + " must end with a full stop");
    assert.ok(length(summary) >= 70 && length(summary) <= 150, "Length of " + slug + ": " + length(summary));
    assert.ok(shows(directory, summary), "Tile of " + slug + " must show the catalogue summary");
  }
});

test("method summaries are one plain sentence of 70 to 130 characters", async () => {
  const summaries = catalogue(await source("methods"), "summary");
  assert.ok(summaries.length >= 45, "Could not read the catalogue: " + summaries.length);
  const directory = await page("/metody/");
  // Odborná slova, která popisek nesmí předpokládat. Článek je vysvětluje až ve výkladu.
  const jargon = /speleotém|alkenon|TEX₈₆|kosmogenn|nuklid|aktivit[ayu] iontů|psychrometr|salinit|alkalinit|izotop|karbonát|aerosol|morén|anorganick|interferometri|homogeniz|reanalýz/i;

  for (const [slug, summary] of summaries) {
    assert.ok(length(summary) >= 70 && length(summary) <= 130, "Length of " + slug + ": " + length(summary));
    assert.doesNotMatch(summary, jargon, "Unexplained term in " + slug);
    // Tečka za řadovou číslovkou („od 19. století“) větu nekončí.
    assert.equal(summary.replace(/\d\. /g, " ").match(/[.?!]/g)?.length, 1, "Summary of " + slug + " must be one sentence");
    assert.match(summary, /\.$/, "Summary of " + slug + " must end with a full stop");
    assert.ok(shows(directory, summary), "Tile of " + slug + " must show the catalogue summary");
    assert.equal(description(await page("/metody/" + slug + "/")), escapeHtml(summary), "Page description of " + slug);
  }
});

test("projection summaries stay short and do not open with the question from the title", async () => {
  const text = await source("projections");
  const summaries = catalogue(text, "summary");
  const titles = new Map(catalogue(text, "title"));
  assert.ok(summaries.length >= 22, "Could not read the catalogue: " + summaries.length);
  const directory = await page("/projekce/");

  for (const [slug, summary] of summaries) {
    assert.ok(length(summary) >= 60 && length(summary) <= 120, "Length of " + slug + ": " + length(summary));
    const firstWords = (value) => value.split(" ").slice(0, 4).join(" ");
    assert.notEqual(firstWords(summary), firstWords(titles.get(slug)), "Summary of " + slug + " repeats the title");
    assert.ok(shows(directory, summary), "Tile of " + slug + " must show the catalogue summary");
    assert.equal(description(await page("/projekce/" + slug + "/")), escapeHtml(summary), "Page description of " + slug);
  }
  const average = summaries.reduce((sum, [, summary]) => sum + length(summary), 0) / summaries.length;
  assert.ok(average <= 110, "Average length of projection summaries: " + average.toFixed(1));
});

test("every consequence tile asks one short question", async () => {
  const text = await source("consequences");
  const topics = [...text.matchAll(/\n {12}id: "([^"]+)",\n {12}title: "[^"]+",\n(?: {12}articleHref: "[^"]+",\n)?(?: {12}question: "([^"]+)",\n)?/g)];
  assert.ok(topics.length >= 16, "Could not read the consequence catalogue");
  const directory = await page("/dusledky/");

  for (const [, id, question] of topics) {
    assert.ok(question, "Topic " + id + " has no question");
    assert.match(question, /^[^.?!]+\?$/, "Question of " + id + " must be a single question");
    assert.ok(length(question) <= 100, "Length of the question of " + id + ": " + length(question));
    assert.ok(shows(directory, question), "Tile of " + id + " must show the question");
  }
});

test("mechanism tiles do not describe the article by a bare noun phrase with technical terms", async () => {
  const summaries = catalogue(await source("mechanisms"), "cardSummary");
  assert.ok(summaries.length >= 23, "Could not read the catalogue: " + summaries.length);
  for (const [slug, summary] of summaries) {
    assert.doesNotMatch(summary, /^(Pohlcování a vyzařování|Změny odrazivosti|Zdroje oxidu uhličitého)/, "Old noun phrase in " + slug);
    assert.ok(length(summary) <= 130, "Length of " + slug + ": " + length(summary));
  }
});
