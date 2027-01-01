// Společná stavba druhé poloviny článků Metod: názvy bloků, seznam souborů, popisky a odkazy.
// Kontroluje hotové sestavení v dist/client. Spouští se po `pnpm build` (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

const slugs = [
  "aktivni-radarove-mereni",
  "lidar-a-laserove-mereni-vzdalenosti",
  "radarova-a-laserova-altimetrie",
  "radarova-interferometrie-a-sledovani-pohybu-povrchu",
  "druzicova-gravimetrie",
  "radiove-zakryty-gnss",
  "pozemni-mereni-vodni-pary-pomoci-gnss",
  "ledova-jadra-a-analyza-uzavreneho-vzduchu",
  "sedimentarni-jadra-a-stratigrafie",
  "dendrochronologie",
  "koralova-sclerochronologie",
  "krapniky-a-jeskynni-sedimenty",
  "pylova-analyza-a-mikrofosilie",
  "izotopova-paleotermometrie",
  "chemicke-a-biologicke-paleoteplomery",
  "radiometricke-a-expozicni-datovani",
  "rekonstrukce-teploty-z-vrtu",
  "kontrola-kvality-a-homogenizace",
  "prostorove-zpracovani-a-plosne-prumery",
  "analyza-casovych-zmen-a-extremu",
  "vycisleni-a-prenos-nejistoty",
  "asimilace-dat-a-reanalyzy",
];

// Metody, které zatím žádné pozorování na webu nepoužívá, a proto na něj v úvodu neodkazují.
const withoutObservation = new Set([
  "pylova-analyza-a-mikrofosilie",
  "izotopova-paleotermometrie",
  "chemicke-a-biologicke-paleoteplomery",
]);

const plain = (html) => html.replace(/<[^>]*>/g, "").replace(/&#x27;/g, "'").replace(/\s+/g, " ").trim();

async function articleOf(slug) {
  const html = await readFile(new URL("dist/client/metody/" + slug + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Chybí článek " + slug);
  return body;
}

for (const slug of slugs) {
  test("metoda " + slug + " má jednotné názvy oddílů a bloků", async () => {
    const body = await articleOf(slug);
    const headings = [...body.matchAll(/<h2\b[^>]*>([\s\S]*?)<\/h2>/g)].map((match) => plain(match[1]));
    assert.equal(headings.length, 4, headings.join(" | "));
    assert.equal(headings[1], "Nejistoty a ověření");
    assert.match(headings[2], /^Příklad: /);
    assert.equal(headings[3], "Shrnutí");
    const summaries = [...body.matchAll(/<summary>([\s\S]*?)<\/summary>/g)].map((match) => plain(match[1]));
    assert.deepEqual(summaries.slice(0, 2), ["Podrobný rozbor nejistot", "Data a postup pro zopakování"]);
  });

  test("metoda " + slug + " má soubory v jednom seznamu s formátem a velikostí", async () => {
    const body = await articleOf(slug);
    const block = body.match(/<summary>Data a postup pro zopakování<\/summary>([\s\S]*?)<\/details>/)?.[1];
    assert.ok(block);
    assert.match(block, /^\s*<p>Z těchto souborů zopakujete [^<]+\.<\/p>/);
    assert.equal([...body.matchAll(/<ul class="file-list">/g)].length, 1);
    const list = block.match(/<ul class="file-list">([\s\S]*?)<\/ul>/)[1];
    for (const [, item] of list.matchAll(/<li>([\s\S]*?)<\/li>/g)) {
      assert.match(plain(item), /\([^()]+, [\d\s,.\u00a0]+(?:kB|MB)\)/, plain(item));
    }
    // Mimo seznam smí na soubor odkazovat jen tichý řádek pod obrázkem a takový soubor je i v seznamu.
    const listed = new Set([...list.matchAll(/href="([^"]+)"/g)].map((match) => match[1]));
    const rest = body.replace(list, "");
    for (const [, href] of rest.replace(/<span class="figure-files">[\s\S]*?<\/span>/g, "").matchAll(/href="(\/data\/[^"]+)"/g)) {
      assert.fail("Odkaz na soubor mimo seznam: " + href);
    }
    for (const [, href] of rest.matchAll(/href="(\/data\/[^"]+)"/g)) assert.ok(listed.has(href), href);
  });

  test("metoda " + slug + " začíná popisky obsahem obrázku a zdroj má odděleně", async () => {
    const body = await articleOf(slug);
    const captions = [...body.matchAll(/<figcaption\b[^>]*>([\s\S]*?)<\/figcaption>/g)].map((match) => match[1]);
    assert.ok(captions.length > 0);
    for (const caption of captions) {
      assert.match(caption, /<span class="figure-source">/, plain(caption));
      assert.doesNotMatch(plain(caption), /^(?:Vlastní|Foto|Zdroj|Převzato)/);
    }
  });

  test("metoda " + slug + " odkazuje na pozorování už v úvodu", { skip: withoutObservation.has(slug) }, async () => {
    const body = await articleOf(slug);
    const intro = body.slice(0, body.search(/<h3\b/));
    assert.match(intro, /href="\/pozorovani\/[a-z0-9-]+\/#[a-z0-9-]+"/);
  });
}
