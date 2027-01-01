// Jednotná stavba prvních 23 článků Metod: názvy oddílů, blok dat, popisky a odkazy za shrnutím.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../dist/client/", import.meta.url);
const page = (path) => readFile(new URL(`${path}index.html`, root), "utf8");

// adresa článku a pozorování, na které odkazuje úvodní odstavec
const articles = {
  "odporova-termometrie-a-termistory": "gmst",
  hygrometrie: "narust-vlhkosti",
  radiosondaz: "stratosfericke-ochlazovani",
  "mereni-tlaku-a-hydrostaticke-vysky": "tepelny-obsah-oceanu",
  konduktometrie: "tepelny-obsah-oceanu",
  "srazkomery-a-disdrometry": "srazky-a-privalove-srazky",
  "pobrezni-mereni-hladiny-a-vyskova-reference": "gmsl",
  "mereni-vysky-hustoty-a-vodni-hodnoty-snehu": "snehova-pokryvka-a-permafrost",
  "terenni-mereni-bilance-ledovcu": "ustup-ledovcu",
  "mereni-hloubky-sezonniho-rozmrzani": "snehova-pokryvka-a-permafrost",
  "standardizovane-fenologicke-pozorovani": "fenologicke-posuny",
  "plynova-chromatografie": "atmosfericka-koncentrace-co2",
  "absorpcni-spektroskopie": "atmosfericka-koncentrace-co2",
  "hmotnostni-a-izotopova-spektrometrie": "atmosfericka-koncentrace-co2",
  spektrofotometrie: "acidifikace-oceanu",
  potenciometrie: "acidifikace-oceanu",
  titrace: "acidifikace-oceanu",
  coulometrie: "acidifikace-oceanu",
  "opticke-a-multispektralni-snimkovani": "snehova-pokryvka-a-permafrost",
  "fotogrammetrie-a-porovnavani-vyskovych-modelu": "ustup-ledovcu",
  "mereni-radiacnich-toku": "oblaka-a-radiacni-bilance",
  "pasivni-infracervena-radiometrie": "stratosfericke-ochlazovani",
  "pasivni-mikrovlnna-radiometrie": "ubytek-arktickeho-ledu",
};

// projekce, na které dřív odkazovala věta za shrnutím a teď stojí ve výkladu o použití metody
const projections = {
  "odporova-termometrie-a-termistory": ["globalni-otepleni"],
  "srazkomery-a-disdrometry": ["rozlozeni-srazek", "nejdestivejsi-den"],
  "pobrezni-mereni-hladiny-a-vyskova-reference": ["vzestup-hladiny"],
  "mereni-vysky-hustoty-a-vodni-hodnoty-snehu": ["snih-v-ceskych-horach"],
  "terenni-mereni-bilance-ledovcu": ["hmotnost-svetovych-ledovcu"],
  "mereni-hloubky-sezonniho-rozmrzani": ["permafrost-a-uhlik"],
  "absorpcni-spektroskopie": ["podil-co2-v-atmosfere"],
  spektrofotometrie: ["okyselovani-oceanu"],
  potenciometrie: ["okyselovani-oceanu"],
  "pasivni-mikrovlnna-radiometrie": ["arkticke-zari"],
};

const body = (html) => html.match(/<article class="article-layout"[^>]*>([\s\S]*?)<\/article>/)?.[1] ?? "";

for (const [slug, observation] of Object.entries(articles)) {
  test(`metoda ${slug} má jednotnou stavbu`, async () => {
    const html = await page(`metody/${slug}/`);
    const text = body(html);
    assert.ok(text, "chybí tělo článku");
    assert.match(text, /<h2 id="nejistoty">Nejistoty a ověření<\/h2>/);
    assert.match(text, /<h2 id="priklad">Příklad: [^<]+<\/h2>/);
    assert.match(text, /<h2 id="shrnuti">Shrnutí<\/h2>/);

    const summaries = [...text.matchAll(/<summary>([^<]*)<\/summary>/g)].map((match) => match[1]);
    assert.equal(summaries[0], "Podrobný rozbor nejistot");
    assert.equal(summaries[1], "Data a postup pro zopakování");
    assert.match(text, /<summary>Data a postup pro zopakování<\/summary><p>\s*Soubory umožňují zopakovat /);
    assert.equal(text.match(/class="file-list"/g)?.length, 1, "seznam souborů je v článku jednou");

    const intro = text.match(/<p class="article-prose__intro">([\s\S]*?)<\/p>/)?.[1] ?? "";
    if (slug !== "spektrofotometrie") assert.ok(intro.includes(`href="/pozorovani/${observation}/`), "úvod neodkazuje na pozorování");
    assert.ok(text.includes(`href="/pozorovani/${observation}/`));

    // za rámečkem shrnutí smí být jen oddíl se zdroji
    const tail = text.slice(text.indexOf('class="method-conclusion"'));
    const rest = tail.slice(tail.indexOf("</div>") + 6).split('<h2 id="zdroje">Zdroje a data</h2>')[0];
    assert.doesNotMatch(rest, /<p>|article-related-mechanism/);

    assert.match(text, /class="figure-source"/);
    const plain = text.replace(/<[^>]*>/g, " ");
    assert.doesNotMatch(plain, /\b[Kk]art(a|y|ě|u|ou|ách) zdroj|bibliografick|sezón/);
    assert.doesNotMatch(plain, /et al\./);
  });
}

test("odkaz na projekci stojí v prvním oddíle článku", async () => {
  for (const [slug, targets] of Object.entries(projections)) {
    const text = body(await page(`metody/${slug}/`));
    const first = text.slice(0, text.indexOf('<h2 id="nejistoty">'));
    for (const target of targets) assert.ok(first.includes(`href="/projekce/${target}/"`), `${slug}: chybí ${target}`);
  }
});

test("záporná čísla v tabulkách mají znaménko minus", async () => {
  for (const slug of Object.keys(articles)) {
    const cells = [...body(await page(`metody/${slug}/`)).matchAll(/<td[^>]*>([^<]*)<\/td>/g)].map((match) => match[1].trim());
    assert.deepEqual(cells.filter((cell) => /^-\d/.test(cell)), [], slug);
  }
});
