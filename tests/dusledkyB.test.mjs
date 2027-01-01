import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const slugs = ["priliv-v-pobreznich-ulicich", "snih-a-letni-prutoky", "sucho-a-odumirani-smrku", "sucho-a-voda-ve-studnich",
  "umrti-v-horkych-dnech", "vedra-a-zdravi", "vytapeni-a-chlazeni-domu", "zvirata-bez-morskeho-ledu"];

for (const slug of slugs) {
  test(`the consequence article ${slug} uses the shared section names, cards and one file list`, () => {
    const html = readFileSync(new URL(`dist/client/dusledky/${slug}/index.html`, root), "utf8").replaceAll("\u00a0", " ");
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
    assert.ok(body);
    const headings = [...body.matchAll(/<h2 id="[^"]+">([^<]+)<\/h2>/g)].map(match => match[1]);
    for (const name of ["Přehledové studie", "Podíl oteplování", "Na čem spolehlivost odpovědi závisí", "Shrnutí"]) {
      assert.equal(headings.filter(heading => heading === name).length, 1, name);
    }
    assert.ok(body.includes("<summary>Podrobný rozbor nejistot</summary>"));
    assert.ok(html.includes("← Zpět na všechny důsledky"));
    // Úplný seznam stojí jednou a obsahuje každý soubor ze složky článku kromě obrázků.
    const lists = [...body.matchAll(/<ul class="file-list">([\s\S]*?)<\/ul>/g)];
    assert.equal(lists.length, 1);
    const folder = `/media/dusledky/${slug}/`;
    for (const file of readdirSync(new URL(`public${folder}`, root)).filter(name => /\.(?:json|csv|py)$/.test(name))) {
      assert.ok(lists[0][1].includes(`href="${folder}${file}"`), file);
    }
    assert.ok(body.includes('data-label="Zdroj"'), "Comparison tables must carry column names for phone cards");
  });
}
