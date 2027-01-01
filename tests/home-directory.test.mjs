import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

const sections = [
  ["/pozorovani/", "Pozorování", "Co se změnilo?"],
  ["/metody/", "Metody", "Jak to víme?"],
  ["/mechanismy/", "Mechanismy", "Proč se to děje?"],
  ["/projekce/", "Projekce", "Co bude dál?"],
  ["/dusledky/", "Důsledky", "Co to znamená pro lidi a přírodu?"],
  ["/historie/", "Historie", "Jak se na to přišlo?"],
  ["/zdroje/", "Zdroje", "Kde si to ověřím?"],
];

test("home directory offers all seven sections in order, right below the landscape", async () => {
  const home = await readFile(new URL("dist/client/index.html", root), "utf8");
  const directory = home.match(/<section[^>]*aria-labelledby="rozcestnik-nadpis"[\s\S]*?<\/section>/)?.[0];
  assert.ok(directory, "Missing home directory");

  const tiles = [...directory.matchAll(/<a[^>]*class="path-link"[^>]*>[\s\S]*?<\/a>/g)].map(match => match[0]);
  assert.equal(tiles.length, sections.length);
  for (const [index, [href, section, question]] of sections.entries()) {
    const tile = tiles[index];
    assert.equal(tile.match(/href="([^"]+)"/)?.[1], href, section);
    assert.ok(tile.includes(`<p class="path-link__section">${section}</p>`), section);
    assert.ok(tile.includes(`<h3>${question}</h3>`), section);
    const sentence = tile.match(/<\/h3><p>([^<]+)<\/p>/)?.[1];
    assert.ok(sentence && sentence.endsWith(".") && !sentence.includes(";"), section);
    await readFile(new URL(`dist/client${href}index.html`, root), "utf8");
  }

  // Věty jsou ze společného seznamu sekcí, stejné jako na stránce 404.
  const shared = await readFile(new URL("app/data/sections.ts", root), "utf8");
  for (const tile of tiles) assert.ok(shared.includes(tile.match(/<\/h3><p>([^<]+)<\/p>/)[1]), "Sentence must come from app/data/sections.ts");
  const page = await readFile(new URL("app/page.tsx", root), "utf8");
  assert.match(page, /siteSections\.map/);

  // První dlaždicí je Začněte tady, teprve po ní sedm sekcí.
  const start = directory.match(/<a[^>]*class="path-link path-link--start"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.ok(start, "Missing the start tile");
  assert.match(start, /href="\/zacnete-tady\/"/);
  assert.ok(start.includes("<h3>Začněte tady</h3>"));
  assert.ok(directory.indexOf(start) < directory.indexOf(tiles[0]), "The start tile comes first");

  const landscape = home.indexOf('id="ledovce"');
  const position = home.indexOf('aria-labelledby="rozcestnik-nadpis"');
  const purpose = home.indexOf('id="proc-klimatologie"');
  assert.ok(landscape > -1 && landscape < position, "Directory must follow the landscape");
  assert.ok(position < purpose, "Directory must precede the purpose section");
});
