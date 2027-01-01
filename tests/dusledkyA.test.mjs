import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
// Okyselování moře nezpůsobuje oteplování, ale CO₂ z lidské činnosti. Oddíl o příčině se proto jmenuje jinak.
const causes = { "okyselovani-more-a-schranky": "Podíl lidských emisí" };
const slugs = ["beleni-a-obnova-koralu", "horko-sucho-a-vynos-psenice", "jarni-mraz-v-sadech", "nizka-voda-a-ricni-plavba",
  "okyselovani-more-a-schranky", "permafrost-a-stavby", "posun-jara-a-souhra-druhu", "povodne"];

const pageOf = slug => readFileSync(new URL(`dist/client/dusledky/${slug}/index.html`, root), "utf8").replaceAll("\u00a0", " ");

for (const slug of slugs) {
  test(`the consequence article ${slug} has shared section names and one complete file list`, () => {
    const html = pageOf(slug);
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
    assert.ok(body);
    const headings = [...body.matchAll(/<h2 id="[^"]+">([^<]+)<\/h2>/g)].map(match => match[1]);
    for (const name of ["Přehledové studie", causes[slug] ?? "Podíl oteplování", "Na čem spolehlivost odpovědi závisí", "Shrnutí"]) {
      assert.equal(headings.filter(heading => heading === name).length, 1, name);
    }
    assert.ok(body.includes("<summary>Podrobný rozbor nejistot</summary>"));
    assert.ok(html.includes("← Zpět na všechny důsledky"));
    // Odkaz má říkat, kam vede.
    assert.doesNotMatch(body, />\(?zdroj\)?<\/a>/);

    // Úplný seznam stojí jednou, až za shrnutím, a obsahuje každý soubor článku kromě obrázků.
    const lists = [...body.matchAll(/<ul class="file-list">([\s\S]*?)<\/ul>/g)];
    assert.equal(lists.length, 1);
    assert.ok(lists[0].index > body.indexOf('<h2 id="shrnuti"'));
    const folder = `/media/dusledky/${slug}/`;
    for (const file of readdirSync(new URL(`public${folder}`, root)).filter(name => /\.(?:json|csv|py)$/.test(name))) {
      assert.ok(lists[0][1].includes(`href="${folder}${file}"`), file);
    }
  });

  test(`comparison tables in ${slug} keep table semantics and column names on phones`, () => {
    const tables = [...pageOf(slug).matchAll(/<table\b[^>]*role="table"[^>]*>([\s\S]*?)<\/table>/g)].map(match => match[1]);
    assert.ok(tables.length >= 1);
    for (const table of tables) {
      const columns = [...table.matchAll(/<th\b[^>]*role="columnheader"[^>]*>([\s\S]*?)<\/th>/g)].map(match => match[1].replace(/<[^>]+>/g, ""));
      const rows = [...table.split("<tbody")[1].matchAll(/<tr\b[^>]*role="row"[^>]*>([\s\S]*?)<\/tr>/g)].map(match => match[1]);
      assert.ok(rows.length);
      for (const row of rows) {
        const labels = [...row.matchAll(/data-label="([^"]*)"/g)].map(match => match[1]);
        assert.ok(labels.length >= columns.length - 1, labels.join());
        for (const label of labels) assert.ok(columns.map(name => name.replaceAll("&amp;", "&")).includes(label.replaceAll("&amp;", "&")), label);
      }
    }
  });
}
