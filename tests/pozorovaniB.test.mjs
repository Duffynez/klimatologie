// Jednotná stavba devíti článků Pozorování: názvy oddílů, nadpis shrnutí, zdroj obrázku
// na vlastním řádku a zápis citací. Obsah článků hlídá tests/rendered-html.test.mjs.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const slugs = [
  "tepelny-obsah-oceanu", "gmsl", "acidifikace-oceanu", "ubytek-arktickeho-ledu", "ustup-ledovcu",
  "nestabilita-prikrovu", "snehova-pokryvka-a-permafrost", "fenologicke-posuny", "vlny-veder",
];

for (const slug of slugs) {
  test(`observation article ${slug} keeps the shared structure`, async () => {
    const html = await readFile(new URL(`dist/client/pozorovani/${slug}/index.html`, root), "utf8");
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
    assert.ok(body);
    assert.match(body, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
    assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2>/);
    assert.match(body, /<h2 id="prameny">Zdroje a data<\/h2>/);
    assert.match(body, /id="kam-dal"/);
    assert.doesNotMatch(body, /class="article-related/);
    assert.doesNotMatch(body.replace(/<[^>]+>/g, ""), /et al\./);
    const figures = body.match(/<figure\b[\s\S]*?<\/figure>/g) ?? [];
    assert.ok(figures.length > 0);
    for (const figure of figures) assert.match(figure, /class="figure-source"/);
  });
}
