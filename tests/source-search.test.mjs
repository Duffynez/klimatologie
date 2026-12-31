import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import { stripTypeScriptTypes } from "node:module";

const root = new URL("../", import.meta.url);

const searchModuleText = await readFile(new URL("app/components/sourceSearch.ts", root), "utf8");
const { buildSourceSearchIndex, matchesSourceQuery } = await import(
  "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(searchModuleText)).toString("base64")
);

const sourceCatalogueText = (await Promise.all([
  readFile(new URL("app/data/sources.ts", root), "utf8"),
  readFile(new URL("app/data/articleSources.ts", root), "utf8"),
])).join("\n");

const lemke = {
  id: "DOI_10_1038_nature08019",
  title: "Fecundity of marine planktonic copepods",
  author: "Ærø Čapek a Jana Nováková",
  publication: "Nature 459, s. 829–832",
  type: "Původní studie",
  citationLabel: "Čapek a Nováková 2009",
  externalUrl: "https://doi.org/10.1038/nature08019",
  openAccessUrl: "https://repozitar.example.org/handle/123/Plny-Text.pdf",
  topics: ["mechanismy", "oceán"],
};
const manabe = {
  id: "1967_Manabe_Wetherald",
  title: "Thermal Equilibrium of the Atmosphere with a Given Distribution of Relative Humidity",
  author: "Syukuro Manabe a Richard T. Wetherald",
  publication: "Journal of the Atmospheric Sciences 24(3), s. 241–259",
  type: "Studie",
  externalUrl: "https://doi.org/10.1175/1520-0469(1967)024%3C0241:TEOTAW%3E2.0.CO;2",
  topics: ["historie", "modely"],
};
const matches = (source, query) => matchesSourceQuery(buildSourceSearchIndex(source), query);

test("source search finds a record by DOI in every common notation", () => {
  for (const query of [
    "10.1038/nature08019",
    "nature08019",
    "NATURE08019",
    "https://doi.org/10.1038/nature08019",
    "http://dx.doi.org/10.1038/NATURE08019",
    "doi.org/10.1038/nature08019",
    "doi:10.1038/nature08019",
    "  10.1038/nature08019  ",
  ]) {
    assert.ok(matches(lemke, query), query);
    assert.ok(!matches(manabe, query), query);
  }
  // DOI se závorkami a lomenými závorkami, v adrese zapsanými jako %3C a %3E.
  assert.ok(matches(manabe, "10.1175/1520-0469(1967)024<0241:TEOTAW>2.0.CO;2"));
  assert.ok(matches(manabe, "10.1175/1520-0469(1967)024%3C0241:TEOTAW%3E2.0.CO;2"));
});

test("source search finds a record by its ID and by its addresses", () => {
  assert.ok(matches(lemke, "DOI_10_1038_nature08019"));
  assert.ok(matches(lemke, "doi_10_1038_NATURE08019"));
  assert.ok(matches(manabe, "1967_Manabe_Wetherald"));
  assert.ok(matches(manabe, "1967_manabe"));
  assert.ok(matches(lemke, "repozitar.example.org"));
  assert.ok(matches(lemke, "https://repozitar.example.org/handle/123/plny-text.pdf"));
  assert.ok(!matches(manabe, "repozitar.example.org"));
});

test("source search keeps matching titles, authors and topics without diacritics or case", () => {
  assert.ok(matches(lemke, "copepods"));
  assert.ok(matches(lemke, "capek"));
  assert.ok(matches(lemke, "NOVÁKOVÁ"));
  assert.ok(matches(lemke, "ocean"));
  assert.ok(matches(manabe, "relative humidity"));
  assert.ok(matches(lemke, ""));
  assert.ok(matches(lemke, "   "));
  assert.ok(!matches(lemke, "permafrost"));
  // Slovo bez číslice se nesmí shodnout přes hranice slov v adrese („handle/123/plny“ není „handleplny“).
  assert.ok(!matches(lemke, "handleplny"));
});

test("source library searches identifiers without sending extra data to the browser", async () => {
  const [library, page] = await Promise.all([
    readFile(new URL("app/components/SourceLibrary.tsx", root), "utf8"),
    readFile(new URL("app/zdroje/page.tsx", root), "utf8"),
  ]);
  assert.match(library, /from "\.\/sourceSearch"/);
  assert.match(library, /buildSourceSearchIndex\(source\)/);
  assert.match(library, /matchesSourceQuery\(search, query\)/);
  assert.match(library, /placeholder="Název, autor, téma, DOI nebo adresa"/);
  // Index vzniká až v prohlížeči z polí, která karta zdroje už má. Stránka dál předává jen katalog.
  assert.match(page, /<SourceLibrary sources=\{sources\}/);
  assert.doesNotMatch(searchModuleText, /^import /m);
});

test("source catalogue no longer holds records that no page cites", () => {
  const removed = [
    "1987_Vostok", "1887_Callendar_Thermometry", "1968_Steinhart_Hart", "2019_GCOS_GSRN", "2022_IEC_60751",
    "2025_USCRN_Blue_Hill", "2026_USCRN_Daily01_Readme", "DOI_10_1029_JD093iD08p09341",
    "DOI_10_1029_2019JD032356", "DOI_10_1029_2019GL085378", "DOI_10_5194_hess_25_5749_2021",
    "DOI_10_5285_b1ad4c02319b438884a72fea34cb5a18", "DOI_10_1104_pp_47_5_656", "WEB_C3S_ESOTC_2024_Flooding",
    "2000_NASA_Measuring_Vegetation",
  ];
  for (const id of removed) {
    assert.doesNotMatch(sourceCatalogueText, new RegExp('(?:\\bid: |^\\s*)"?' + id + '"?[,:]', "m"), id);
  }
});

test("restored citations lead to catalogue records and AR6 chapters share one type", async () => {
  const [snow, cyclones] = await Promise.all([
    readFile(new URL("app/components/SnowRunoffConsequencesArticle.tsx", root), "utf8"),
    readFile(new URL("app/components/TropicalCycloneIntensityProjectionArticle.tsx", root), "utf8"),
  ]);
  assert.match(snow, /<SourceLink id="DOI_10_5281_zenodo_3894699">/);
  assert.match(cyclones, /<SourceLink id="DOI_10_25921_82ty_9e16">/);
  for (const id of ["DOI_10_5281_zenodo_3894699", "DOI_10_25921_82ty_9e16"]) {
    assert.match(sourceCatalogueText, new RegExp('\\bid: "' + id + '"'), id);
  }
  const waterCycle = sourceCatalogueText.split("\n").find(line => line.includes('id: "DOI_10_1017_9781009157896_010"'));
  assert.ok(waterCycle);
  assert.match(waterCycle, /type: "Odborná syntéza"/);
});
