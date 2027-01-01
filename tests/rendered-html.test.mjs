import { contextOnlyLinks } from "../scripts/context-links.mjs";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { access, readdir } from "node:fs/promises";
import test from "node:test";
import { stripTypeScriptTypes } from "node:module";
import { runInNewContext } from "node:vm";
import { readFile } from "./readBuilt.mjs";

// Obsah článku bez položek, které v HTML článku nemají nadpis s kotvou: pododdíly s kotvou
// přidělovanou až v prohlížeči (data-generated) a závěrečný blok Kam dál. Obojí hlídá
// tests/obsah.test.mjs.
function articleContents(html) {
  return html.match(/<nav aria-label="Části článku">([\s\S]*?)<\/nav>/)?.[1]
    .replace(/<li data-generated=""><a\b[^>]*>[\s\S]*?<\/a><\/li>/g, "")
    .replace(/<li data-kind="next"[^>]*><a href="#kam-dal"[^>]*>[\s\S]*?<\/a><\/li>/, "")
    .replace(/ data-contents-level="[23]"/g, "");
}

test("thermal expansion connects laboratory controls to ocean measurements and reproducible density examples", async () => {
  const route = "/mechanismy/tepelna-roztaznost-morske-vody";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The final mechanism must have a complete article");
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.doesNotMatch(body, /katex-error|_vinext\/image/);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  for (const id of ["zmena-hustoty", "test-laborator", "test-ocean", "test-presnost", "mechanismus", "slanost", "vrstvy", "zaver"]) assert.ok(body.includes('id="' + id + '"'), id);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const [, href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes('id="' + anchor + '"'), "Broken target " + href);
  }
  for (const target of ["/pozorovani/gmsl", "/metody/konduktometrie", "/mechanismy/bilance-globalni-hladiny-more"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const base = new URL("public/media/tepelna-roztaznost/", root);
  const { density, calculate } = await import(new URL("vypocty.mjs", base));
  // Published reference value, Millero and Poisson 1981, Table 2.
  assert.ok(Math.abs(density(5, 35) - 1027.67547) < .000005);
  const result = calculate();
  assert.deepEqual(result.warming.map(r => Math.round(r.increase_ml)), [119, 301]);
  const csv = (await readFile(new URL("hustota-vypocet.csv", base), "utf8")).trim().split("\n").slice(1);
  assert.equal(csv.length, result.rows.length);
  csv.forEach((line, i) => {
    const [series, T, S, p, rho] = line.split(",");
    assert.equal(series, result.rows[i].series);
    assert.equal(+p, 1);
    assert.ok(Math.abs(+rho - density(+T, +S)) < .00000001);
  });
  const ocean = (await readFile(new URL("leuliette-2009-tabulka-1.csv", base), "utf8")).trim().split("\n").slice(1).map(l => l.split(","));
  assert.ok(ocean.every(r => r[1] === "2004-01" && r[2] === "2007-12"));
  assert.deepEqual(ocean.map(r => r.slice(3, 6).map(Number)), [[.8, 0, 1.6], [.8, .3, 1.3], [1.5, .5, 2.5], [2.4, 1.3, 3.5], [2.7, 1.2, 4.2]]);
  for (const file of ["teplota-slanost.svg", "hustota.svg", "hustota-vypocet.csv", "priklady.json", "leuliette-2009-tabulka-1.csv", "vypocty.mjs", "grafika.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/tepelna-roztaznost/" + file, root)));
    assert.ok(body.includes("/media/tepelna-roztaznost/" + file), "Missing public asset link " + file);
    if (file.endsWith(".svg")) {
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  assert.match(body, /stejné hmotnosti, slanosti a tlaku/);
  assert.match(body, /Čáry jsou výpočet pro zadané podmínky/);
  assert.match(body, /95% intervaly/);
  assert.match(body, /DOI_10_5194_os_6_379_2010/);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("sea level budget exposes comparable contributions, uncertainty data and reciprocal measurement links", async () => {
  const route = "/mechanismy/bilance-globalni-hladiny-more";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The complete article must replace the catalogue outline");
  assert.match(html, /<h1>Proč stoupá globální hladina moře\?<\/h1>/);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.doesNotMatch(body, /katex-error|_vinext\/image/);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  for (const id of ["rozpinani", "prisun-vody", "test-hustota", "test-profily", "test-pokles", "test-soucet", "mechanismus", "zaver"]) assert.ok(body.includes(`id="${id}"`), id);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken source or measurement anchor " + href);
  }
  for (const target of ["/pozorovani/gmsl", "/metody/druzicova-gravimetrie"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const base = new URL("public/media/bilance-hladiny-more/", root);
  const { calculate } = await import(new URL("vypocty.mjs", base));
  const result = calculate();
  assert.ok(result.rows.every(row => row.start_year === 1993 && row.end_year === 2018 && row.confidence_percent === 90 && row.unit === "mm/year"));
  assert.deepEqual(result.rows.map(row => [row.trend, row.lower, row.upper]), [
    [1.19, .99, 1.44], [1.97, 1.63, 2.33], [3.16, 2.78, 3.57], [3.35, 2.91, 3.82], [3.32, 2.87, 3.79], [.19, -.32, .70],
  ]); // Frederikse et al. 2020, Table 1, 1993–2018 column. Residual CI is published, not reconstructed as independent errors.
  assert.equal(result.height360GtMm, 1);
  assert.equal(result.heightMinus1800GtMm, -5);
  for (const file of ["rozpinani.svg", "presun-vody.svg", "bilance-1993-2018.svg", "frederikse-2020-tabulka-1.csv", "vypocty.mjs", "grafika.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/bilance-hladiny-more/" + file, root)));
    if (file.endsWith(".svg")) {
      assert.ok(body.includes("/media/bilance-hladiny-more/" + file));
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  const graph = await readFile(new URL("bilance-1993-2018.svg", base), "utf8");
  assert.match(graph, /1993–2018/);
  assert.match(graph, /90% intervaly/);
  for (const row of result.rows.slice(0, 5)) for (const key of ["trend", "lower", "upper"]) assert.ok(graph.includes(row[key].toFixed(2).replace(".", ",")));
  const uncertainty = body.match(/<h2 id="nejistoty">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("ocean acidification connects independent measurements, controls and reproducible trend data", async () => {
  const route = "/mechanismy/pohlcovani-co2-oceanem-a-uhlicitanova-chemie";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Replace the existing outline with the complete mechanism");
  assert.match(html, /<h1>Proč klesá pH povrchového oceánu\?<\/h1>/);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  for (const id of ["prisun-co2", "test-laborator", "test-havaj", "test-globalni", "chemie", "zaver"]) assert.ok(body.includes(`id="${id}"`));
  assert.match(body, /přirozenou složku/);
  assert.match(body, /Také tato složka může reagovat na oteplování způsobené člověkem/);
  assert.match(body, /1992–1998 a 2003–2007/);
  assert.match(body, /standardní chybu odhadu sklonu/);
  assert.doesNotMatch(body, /katex-error|_vinext\/image/);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken evidence link " + href);
  }
  for (const target of ["/pozorovani/acidifikace-oceanu", "/metody/spektrofotometrie"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const base = new URL("public/media/okyselovani-oceanu-mechanismus/", root);
  for (const file of ["mechanismus.svg", "aloha-srovnani.svg", "aloha-trendy.csv", "vypocty.mjs", "grafika.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/okyselovani-oceanu-mechanismus/" + file, root)));
    if (file.endsWith(".svg")) {
      assert.ok(body.includes("/media/okyselovani-oceanu-mechanismus/" + file));
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  const { calculate } = await import(new URL("vypocty.mjs", base));
  const result = calculate();
  assert.deepEqual(result.rows.map(r => r.annualSlope), [-0.0016, -0.0019, -0.0014]);
  assert.deepEqual(result.rows.map(r => r.annualStandardError), [0.00003, 0.0002, 0.0002]);
  assert.ok(Math.abs(result.illustrativeHydrogenRatio - 1.2589254117941673) < 1e-12);
  const graph = await readFile(new URL("aloha-srovnani.svg", base), "utf8");
  for (const row of result.rows) {
    assert.ok(Math.abs(row.decadeSlope - row.annualSlope * 10) < 1e-12);
    assert.ok(Math.abs(row.decadeStandardError - row.annualStandardError * 10) < 1e-12);
    assert.ok(graph.includes(row.decadeSlope.toFixed(3).replace("-", "−").replace(".", ",")));
  }
  assert.match(graph, /±1 standardní chyba/);
  assert.match(graph, /1992–1998 a 2003–2007/);
  const uncertainty = body.slice(body.indexOf('<h2 id="nejistoty"'), body.indexOf('<h2 id="dalsi-overeni"'));
  assert.ok(uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("albedo mechanism links its experiments and distinguishes measured radiation from reconstruction", async () => {
  const route = "/mechanismy/odrazivost-snehu-a-ledu-jako-zpetna-vazba";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Replace the existing outline with the complete article");
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  assert.match(body, /Jedna hypotéza a její předpovědi/);
  for (const id of ["svetly-povrch", "test-laborator", "test-druzice", "test-teren", "test-oteplovani", "zaver"]) assert.ok(body.includes(`id="${id}"`));
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//);
      assert.match(card, /Číst plný text|Stáhnout podíl sněhové pokrývky/);
    }
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken evidence link " + href);
  }
  for (const target of ["/pozorovani/ubytek-arktickeho-ledu", "/pozorovani/snehova-pokryvka-a-permafrost", "/metody/mereni-radiacnich-toku"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const observation = await readFile(new URL("dist/client/pozorovani/ubytek-arktickeho-ledu/index.html", root), "utf8");
  assert.match(observation, /2000–2011[\s\S]*?4,2 W\/m²/);
  assert.match(observation, /Starší období 1979–1999[\s\S]*?dopočítali/);
  assert.match(observation, /6,4 ± 0,9 W\/m²/);
  const fieldTest = body.slice(body.indexOf('id="test-teren"'), body.indexOf('id="test-druzice"'));
  assert.match(fieldTest, /porovnali s odrazem, který nad sněhem přímo naměřili při vlnových délkách 500 a 1 000 nanometrů/);
  assert.match(fieldTest, /výpočet rozšířili[^<]*300–3 000 nanometrů[^<]*0,87[^<]*0,70/);
  assert.match(body, /dennímu maximu teploty vzduchu/);
  const base = new URL("public/media/albedo-snehu-a-ledu/", root);
  for (const file of ["mechanismus.svg", "srovnani-vypoctu.svg", "grafika.mjs", "flanner-2011-tabulka-2.csv", "vypocty.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/albedo-snehu-a-ledu/" + file, root)));
    if (file.endsWith(".svg")) {
      assert.ok(body.includes("/media/albedo-snehu-a-ledu/" + file));
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  const { calculate } = await import(new URL("vypocty.mjs", base));
  const result = calculate();
  assert.equal(result.rows.length, 12);
  assert.equal(new Set(result.rows.map(row => row.atmosphere + "/" + row.contrast)).size, 12);
  assert.deepEqual(result.rows.map(row => row.deltaWm2), [0.26, 0.38, 0.48, 0.29, 0.40, 0.49, 0.40, 0.57, 0.72, 0.31, 0.48, 0.59]);
  assert.ok(Math.abs(result.meanWm2 - 0.4475) < 1e-12);
  assert.equal(result.minWm2, 0.26);
  assert.equal(result.maxWm2, 0.72);
  assert.ok(Math.abs(result.example.differenceWm2 - 120) < 1e-12);
  const graph = await readFile(new URL("srovnani-vypoctu.svg", base), "utf8");
  for (const row of result.rows) assert.ok(graph.includes(row.deltaWm2.toFixed(2).replace(".", ",")));
  assert.match(graph, /severní polokoule/);
  assert.match(graph, /Rozpětí variant není interval spolehlivosti/);
  const uncertainty = body.slice(body.indexOf('<h2 id="nejistoty"'), body.indexOf('<h2 id="dalsi-overeni"'));
  assert.ok(uncertainty.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("sea ice mechanism separates area export, volume export and measured melting with reproducible data", async () => {
  const route = "/mechanismy/vznik-tani-a-pohyb-morskeho-ledu";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Publish the full mechanism at its existing address");
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  assert.match(body, /Dvě hypotézy a jejich předpovědi/);
  for (const id of ["test-plocha", "test-objem", "test-boje", "test-priciny"]) assert.ok(body.includes(`id="${id}"`));
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//);
      assert.match(card, /Číst plný text|Otevřít data/);
    }
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken evidence link " + href);
  }
  for (const target of ["/pozorovani/ubytek-arktickeho-ledu", "/metody/pasivni-mikrovlnna-radiometrie"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const base = new URL("public/media/morsky-led-mechanismy/", root);
  for (const file of ["pohyb-a-vyvoz.svg", "energie-a-rust.svg", "grafika.mjs", "perovich-2011-tabulka.tsv", "vypocty.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/morsky-led-mechanismy/" + file, root)));
    if (file.endsWith(".svg")) {
      assert.ok(body.includes("/media/morsky-led-mechanismy/" + file));
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  const { calculate } = await import(new URL("vypocty.mjs", base));
  const result = calculate();
  const rows = [...body.matchAll(/<tr><th scope="row">([^<]+)<\/th>([\s\S]*?)<\/tr>/g)];
  assert.equal(rows.length, 7, "Keep all buoys, including the incomplete record");
  result.data.forEach((r, i) => {
    const cells = [...rows[i][2].matchAll(/<td>([^<]+)<\/td>/g)].map(m => Number(m[1].replace(",", ".")));
    assert.deepEqual(cells, [r.bottomMeltM, r.publishedMeltMJm2, r.solarMJm2]);
    assert.equal(Math.round(r.calculatedMeltMJm2), r.publishedMeltMJm2);
  });
  assert.ok(Math.abs(result.correlation - 0.9755836212195003) < 1e-12);
  assert.match(body, /0,94/);
  assert.match(body, /0,98/);
  assert.match(body, /před úplným roztáním kry/);
  assert.match(body, /GHG\+/);
  const uncertainty = body.slice(body.indexOf('<h2 id="nejistoty"'), body.indexOf('<h2 id="dalsi-overeni"'));
  assert.ok(uncertainty.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("snow mechanism publishes traceable evidence and distinguishes stock, melting and outflow", async () => {
  const route = "/mechanismy/vznik-a-zanik-snehove-pokryvky-na-sousi";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The full article must replace the catalogue outline");
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  for (const id of ["test-srazky", "test-skupenstvi", "test-povodi", "test-prisouzeni"]) assert.ok(body.includes(`id="${id}"`));
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//);
      assert.match(card, /Číst plný text|Otevřít data/);
    }
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken evidence link " + href);
  }
  for (const target of ["/pozorovani/snehova-pokryvka-a-permafrost", "/metody/mereni-vysky-hustoty-a-vodni-hodnoty-snehu"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const base = new URL("public/media/snehova-pokryvka-mechanismy/", root);
  for (const file of ["srazky-a-zasoba.svg", "teplota-a-tani.svg", "grafika.mjs", "mote-2005-tabulka-1.csv", "vypocty.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/snehova-pokryvka-mechanismy/" + file, root)));
    if (file.endsWith(".svg")) {
      assert.ok(body.includes("/media/snehova-pokryvka-mechanismy/" + file));
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  const data = (await readFile(new URL("mote-2005-tabulka-1.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(r => r.split(","));
  const rows = [...body.matchAll(/<tr><th scope="row">([^<]+)<\/th>([\s\S]*?)<\/tr>/g)];
  assert.equal(rows.length, data.length);
  data.forEach((r, i) => {
    assert.equal(r[1], "1945-1955");
    assert.equal(r[2], "1990-1997");
    const cells = [...rows[i][2].matchAll(/<td>([^<]+)<\/td>/g)].map(m => Number(m[1].replace("−", "-").replace(",", ".").replace(" %", "")));
    assert.deepEqual(cells, r.slice(3, 6).map(Number));
  });
  const { calculate } = await import(new URL("vypocty.mjs", base));
  const result = calculate();
  assert.equal(result.energyJm2, 2592000);
  assert.ok(Math.abs(result.meltwaterEquivalentMm - 7.760479041916168) < 1e-10);
  assert.equal(result.largerStockDurationDays, 20);
  assert.equal(result.smallerStockDurationDays, 10);
  assert.match(body, /Dokud zůstává ve sněhu, započítává se dál do zásoby/);
  assert.match(body, /Rozpětí vyjadřuje rozdíl mezi výsledky pro tři výchozí sezony/);
  assert.match(body, /Tento počet zahrnuje úbytky/);
  const uncertainty = body.match(/<h2 id="nejistoty">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("publishes glacier mechanisms with seasonal evidence, energy tests and delayed terminus response", async () => {
  const route = "/mechanismy/hmotnostni-bilance-horskych-ledovcu";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The mechanism must replace the catalogue outline");
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]), ["co-vysvetlujeme", "hypotezy", "pribehy", "jak-mechanismus-funguje", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  assert.match(html, /1\. ledna 2027/);
  for (const id of ["test-mala-doba-ledova", "test-sarennes", "test-morteratsch", "test-odezva-cela"]) assert.ok(body.includes(`id="${id}"`));
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.match(card, /doi\.org\//);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít data/);
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken evidence link " + href);
  }
  for (const target of ["/pozorovani/ustup-ledovcu", "/metody/terenni-mereni-bilance-ledovcu"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const base = new URL("public/media/horske-ledovce-mechanismy/", root);
  for (const file of ["mene-snehu.svg", "vetsi-tani.svg", "grafika.mjs", "sarennes-tabulka-1.csv", "vypocty.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/horske-ledovce-mechanismy/" + file, root)));
    if (file.endsWith(".svg")) {
      assert.ok(body.includes("/media/horske-ledovce-mechanismy/" + file));
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  const data = (await readFile(new URL("sarennes-tabulka-1.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(r => r.split(","));
  const rows = [...body.matchAll(/<tr><th scope="row">([^<]+)<\/th>([\s\S]*?)<\/tr>/g)];
  assert.equal(rows.length, data.length);
  data.forEach((r, i) => {
    const cells = [...rows[i][2].matchAll(/<td>([^<]+)<\/td>/g)].map(m => m[1]);
    assert.equal(cells[0], r[1].replace("-", "–"));
    assert.equal(cells[2], r[3].replace("-", "–"));
    assert.equal(Number(cells[1].replace("−", "-").replace(",", ".")), Number(r[2]));
    assert.equal(Number(cells[3].replace("−", "-").replace(",", ".")), Number(r[4]));
  });
  assert.match(body, /Čísla z různých období proto nesčítáme/);
  assert.match(body, /modelový odhad místního účinku/);
  assert.match(body, /Čelo se tak posouvá výš do údolí, zatímco led dál proudí dolů/);
  assert.match(body, /katex/);
  const uncertainty = body.slice(body.indexOf('<h3 id="nejistoty"'), body.indexOf('<h2 id="shrnuti"'));
  assert.ok(uncertainty.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("water-vapour mechanism connects two hypotheses to observations, methods and accessible evidence", async () => {
  const route = "/mechanismy/vodni-para-jako-zpetna-vazba";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  assert.match(html, /Jak změny vodní páry ovlivňují oteplování\?/);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek|autorskou kopii|podklady)|Stránka zdroje|Archivní kopie/);
  }
  for (const [, href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root));
    assert.ok(target.length, href);
    if (anchor) assert.ok(target.toString().includes('id="' + anchor + '"'), "Broken anchor " + href);
  }
  for (const target of ["/pozorovani/narust-vlhkosti", "/metody/hygrometrie", "/metody/pasivni-infracervena-radiometrie"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + target);
  }
  const limits = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(limits && limits.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /class="method-conclusion"/);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, ""), /;/);
  for (const name of ["vysusovani", "zesileni"]) {
    const png = await readFile(new URL("dist/client/media/vodni-para-jako-zpetna-vazba/" + name + ".png", root));
    assert.equal(png.subarray(1, 4).toString(), "PNG");
    assert.ok(png.readUInt32BE(16) >= 1024 && png.readUInt32BE(20) >= 1024);
    assert.ok(body.includes("/media/vodni-para-jako-zpetna-vazba/" + name + ".png"));
  }
});

test("water-vapour charts retain the published periods, uncertainty meanings and derived values", async () => {
  const path = "public/media/vodni-para-jako-zpetna-vazba/";
  const rows = async name => (await readFile(new URL(path + name, root), "utf8")).trim().split(/\r?\n/).slice(1).map(r => r.split(","));
  const pinatubo = await rows("pinatubo.csv");
  assert.deepEqual(pinatubo.map(r => +r[2]), [.30, .31, .19]);
  assert.ok(pinatubo.every(r => r[3] === "1991-06/1995-12" && r[5] === "not_reported_for_this_summary_value"));
  assert.match(pinatubo[0][4], /not_ENSO_adjusted/);
  const dessler = await rows("dessler2008.csv");
  assert.deepEqual(dessler.map(r => +r[0]), [2003, 2004, 2005, 2006, 2007]);
  assert.equal((dessler.reduce((sum,r) => sum + +r[4], 0) / 5).toFixed(2), "2.04");
  const chung = await rows("chung2014.csv");
  assert.deepEqual(chung.map(r => +r[2]), [.04, .17, .13, .15, -.08]);
  assert.deepEqual(chung.map(r => +r[3]), [.04, .06, .04, .04, .10]);
  assert.ok(chung.every(r => r[4] === "2_standard_errors_linear_trend" && r[5] === "1979/2005"));
  const observation = await readFile(new URL("dist/client/pozorovani/narust-vlhkosti/index.html", root), "utf8");
  assert.match(observation, /id="horni-troposfera"/);
  const tableRows = [...observation.matchAll(/<tr><th scope="row">[^<]+<\/th><td>\+([\d,]+) ± ([\d,]+)<\/td><\/tr>/g)];
  assert.equal(tableRows.length, 3);
  tableRows.forEach((r,i) => assert.deepEqual(r.slice(1).map(n => +n.replace(",", ".")), chung[i].slice(2,4).map(Number)));
  for (const name of ["vysusovani.png", "zesileni.png", "pinatubo.png", "pinatubo.svg", "pinatubo.csv", "dessler2008.csv", "chung2014.csv", "plot.py", "podklady.txt", "prompts.json"]) {
    assert.deepEqual(await readFile(new URL(path + name, root)), await readFile(new URL("dist/client/media/vodni-para-jako-zpetna-vazba/" + name, root)));
  }
});


test("publishes ice-sheet mechanisms with distinct water and ice budgets and traceable local tests", async () => {
  const route = "/mechanismy/hmotnostni-bilance-a-dynamika-ledovych-prikrovu";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Replace the catalogue outline with the full article");
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]), ["co-vysvetlujeme", "hypotezy", "pribehy", "jak-mechanismus-funguje", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  assert.match(html, /1\. ledna 2027/);
  for (const id of ["test-reka", "test-gronska-bilance", "test-larsen", "test-spodek-selfu"]) {
    assert.ok(body.includes(`id="${id}"`));
  }
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.match(card, /doi\.org\//);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít data/);
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken source or evidence link " + href);
  }
  for (const target of ["/pozorovani/nestabilita-prikrovu", "/metody/radarova-interferometrie-a-sledovani-pohybu-povrchu"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal explanation " + target);
  }
  const base = new URL("public/media/ledove-prikrovy-mechanismy/", root);
  for (const file of ["povrchova-bilance.svg", "povrch-a-odtok-ledu.svg", "grafika.mjs", "tabulka-4.csv", "bilance.mjs", "podklady.txt"]) {
    const original = await readFile(new URL(file, base));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/ledove-prikrovy-mechanismy/" + file, root)));
    if (file.endsWith(".svg")) {
      assert.ok(body.includes("/media/ledove-prikrovy-mechanismy/" + file));
      assert.match(original.toString(), /<title[^>]*>[^<]+<\/title>/);
      assert.match(original.toString(), /<desc[^>]*>[^<]+<\/desc>/);
    }
  }
  const rows = (await readFile(new URL("tabulka-4.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(r => r.split(","));
  const renderedRows = [...body.matchAll(/<tr><th scope="row">([^<]+)<\/th>([\s\S]*?)<\/tr>/g)];
  assert.equal(renderedRows.length, rows.length);
  rows.forEach((r,i) => {
    assert.ok(renderedRows[i][1].includes(r[1].replace("-", "–")));
    const numbers = [...renderedRows[i][2].replaceAll("−", "-").matchAll(/<td>([+-]?\d+) ± (\d+)<\/td>/g)].flatMap(m => [Number(m[1]), Number(m[2])]);
    assert.deepEqual(numbers, r.slice(2).map(Number), "Rendered table must preserve the primary publication's signed values and uncertainties");
  });
  assert.match(body, /odchylky od referenčních podmínek/);
  assert.match(body, /zbytek po odečtení modelové povrchové odchylky/);
  assert.match(body, /katex/);
  const uncertainty = body.slice(body.indexOf('<p id="nejistoty"'), body.indexOf('<h2 id="shrnuti"'));
  assert.ok(uncertainty.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("ocean heat transport connects the regional observation, two tested hypotheses and public evidence", async () => {
  const path = "/mechanismy/pohlcovani-a-presun-tepla-oceanem";
  const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  assert.match(html, /Proč se teplo v Jižním oceánu ukládá jinde, než přichází/);
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]),
    ["co-vysvetlujeme", "hypotezy", "pribehy", "jak-mechanismus-funguje", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  for (const id of ["test-promichavani", "test-rozlozeni", "test-stale-proudeni"]) {
    assert.ok(body.includes('id="' + id + '"'));
  }
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
  }
  for (const [, href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root));
    assert.ok(target.length, href);
    if (anchor) assert.ok(target.toString("utf8").includes('id="' + anchor + '"'), href);
  }
  for (const target of ["/pozorovani/tepelny-obsah-oceanu", "/metody/konduktometrie", "/metody/odporova-termometrie-a-termistory"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, path), "Missing reciprocal link " + target);
  }
  const observation = await readFile(new URL("dist/client/pozorovani/tepelny-obsah-oceanu/index.html", root), "utf8");
  assert.match(observation, /id="jizni-ocean"/);
  assert.match(observation, /povrchove-trendy.png/);
  for (const name of ["mistni-promichavani", "prenos-proudenim"]) {
    const png = await readFile(new URL("dist/client/media/pohlcovani-a-presun-tepla-oceanem/" + name + ".png", root));
    assert.equal(png.subarray(1, 4).toString(), "PNG");
    assert.ok(png.readUInt32BE(16) >= 1024 && png.readUInt32BE(20) >= 1024);
    assert.ok(body.includes("/media/pohlcovani-a-presun-tepla-oceanem/" + name + ".png"));
  }
  const limits = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(limits && limits.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, ""), /;/);
  assert.match(body, /class="method-conclusion"/);
  assert.match(body, /jedna směrodatná odchylka mezi modely/);
  assert.match(body, /Vlastní soubory výsledků této práce nabízí na vyžádání/);
});

test("ocean observation chart preserves published period, quantities and missing uncertainties", async () => {
  const base = "public/media/pohlcovani-a-presun-tepla-oceanem/";
  const csv = await readFile(new URL(base + "armour2016-sst.csv", root), "utf8");
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  assert.equal(header, "region,period,trend_C_per_decade,uncertainty,source");
  const rows = lines.map(l => l.split(","));
  assert.deepEqual(rows.map(r => Number(r[2])), [.02, .11, .08]);
  assert.ok(rows.every(r => r[1] === "1950-2012" && r[3] === "not_reported_for_this_summary"));
  const provenance = await readFile(new URL(base + "podklady.txt", root), "utf8");
  assert.match(provenance, /Neprováděli jsme nový výpočet/);
  for (const name of ["armour2016-sst.csv", "plot.py", "povrchove-trendy.png", "podklady.txt", "prompts.json", "edits.json"]) {
    assert.deepEqual(await readFile(new URL(base + name, root)),
      await readFile(new URL("dist/client/media/pohlcovani-a-presun-tepla-oceanem/" + name, root)));
  }
});

test("publishes the permafrost mechanism with complete evidence paths and reproducible physical examples", async () => {
  const path = "/mechanismy/prenos-tepla-do-pudy-a-tani-permafrostu";
  const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Publish the full article at the existing catalogue address");
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]), ["co-vysvetlujeme", "hypotezy", "pribehy", "jak-mechanismus-funguje", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.equal((body.match(/<h4 id="test-/g) ?? []).length, 4);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken evidence or source anchor " + href);
  }
  for (const target of ["/pozorovani/snehova-pokryvka-a-permafrost", "/metody/mereni-hloubky-sezonniho-rozmrzani"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, path), "Missing reciprocal explanation " + target);
  }
  for (const name of ["teplo-z-hloubky", "teplo-od-povrchu"]) {
    const svg = await readFile(new URL(`dist/client/media/permafrost-mechanismy/${name}.svg`, root), "utf8");
    assert.ok(body.includes(`/media/permafrost-mechanismy/${name}.svg`));
    assert.match(svg, /<title[^>]*>[^<]+<\/title>/);
    assert.match(svg, /<desc[^>]*>[^<]+<\/desc>/);
  }
  const { execFileSync } = await import("node:child_process");
  const { fileURLToPath } = await import("node:url");
  const example = new URL("public/media/permafrost-mechanismy/", root);
  const csv = await readFile(new URL("vypocty.csv", example), "utf8");
  const output = execFileSync(process.execPath, [fileURLToPath(new URL("vypocty.mjs", example))], { encoding: "utf8" });
  assert.equal(output.trim().replaceAll("\r\n", "\n"), csv.trim().replaceAll("\r\n", "\n"));
  for (const file of ["vypocty.csv", "vypocty.mjs", "podklady.txt"]) {
    assert.deepEqual(await readFile(new URL(file, example)), await readFile(new URL("dist/client/media/permafrost-mechanismy/" + file, root)));
  }
  assert.match(body, /katex/);
  const uncertainty = body.slice(body.indexOf('<h3 id="nejistoty"'), body.indexOf('<h2 id="shrnuti"'));
  assert.ok(uncertainty.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("publishes the volcanic mechanism with evidence, full texts, graphics and reciprocal observations", async () => {
  const html = await readFile(new URL("dist/client/mechanismy/sopecne-aerosoly/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]), ["co-vysvetlujeme", "hypotezy", "pribehy", "jak-mechanismus-funguje", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  for (const id of ["test-popel-teplota", "test-popel-slozeni", "test-kapky", "test-zareni", "test-teplota"]) assert.ok(body.includes('id="' + id + '"'));
  for (const value of ["4,3 W/m²", "40° jižní", "1985–1989", "59–77 %", "Sám nestačí", "Obstála, dnes přijímaná"]) assert.ok(body.includes(value), value);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) {
      assert.ok(card.includes("doi.org/"), "Missing DOI " + id);
      assert.ok(card.includes("Číst plný text"), "Missing full text " + id);
    }
  }
  for (const target of ["/pozorovani/gmst", "/pozorovani/stratosfericke-ochlazovani", "/metody/mereni-radiacnich-toku"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, "/mechanismy/sopecne-aerosoly"), "Missing reciprocal link " + target);
  }
  for (const [, target, anchor] of body.matchAll(/href="(\/(?:pozorovani|metody|mechanismy)\/[^"#]+)(?:#([^"]+))?"/g)) {
    const related = await readFile(new URL("dist/client" + target.replace(/\/$/, "") + "/index.html", root), "utf8");
    if (anchor) assert.ok(related.includes('id="' + anchor + '"'), "Missing anchor " + target + "#" + anchor);
  }
  for (const name of ["popel.png", "sirne-kapky.png", "podklady.csv", "podklady.txt"]) {
    assert.ok(body.includes("/media/sopecne-aerosoly/" + name));
    assert.ok((await readFile(new URL("dist/client/media/sopecne-aerosoly/" + name, root))).length > 100);
  }
  const limits = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(limits && limits.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, ""), /;/);
});

test("Pinatubo temperature comparison preserves inputs and distinct observed anomalies", async () => {
  const { createHash } = await import("node:crypto");
  const base = new URL("public/data/pinatubo/", root);
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const input of metadata.inputs) {
    const bytes = await readFile(new URL(input.file, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), input.sha256);
  }
  const rows = (await readFile(new URL("temperatures.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(l => l.split(","));
  assert.equal(rows.length, 108);
  assert.equal(new Set(rows.map(r => r[0])).size, 108);
  const reference = rows.filter(r => r[0] < "1991-01-01");
  assert.equal(reference.length, 36);
  for (const column of [3, 4]) assert.ok(Math.abs(reference.reduce((a, r) => a + Number(r[column]), 0) / 36) < 1e-6);
  const mean = year => { const selected = rows.filter(r => r[0].startsWith(year)); return selected.reduce((a,r) => a + Number(r[1]), 0) / selected.length; };
  assert.ok(Math.abs(mean("1992") - mean("1991") + 0.1833333333) < 1e-6);
  const peak = rows.reduce((a,b) => Number(a[4]) > Number(b[4]) ? a : b);
  assert.equal(peak[0], "1991-10-15");
  assert.ok(Math.abs(Number(peak[4]) - 1.440833) < 1e-6);
  const observation = await readFile(new URL("dist/client/pozorovani/gmst/index.html", root), "utf8");
  for (const name of ["temperatures.png", "gistemp-input.csv", "uah-tls-input.txt", "temperatures.csv", "provenance.json", "reproduce.py"]) {
    assert.ok(observation.includes("/data/pinatubo/" + name));
    assert.ok((await readFile(new URL("dist/client/data/pinatubo/" + name, root))).length > 100);
  }
});


const root = new URL("../", import.meta.url);

test("phenology mechanism publishes the full argument with working evidence paths and readable graphics", async () => {
  const route = "/mechanismy/biologicke-mechanismy-fenologickych-zmen";
  const html = await readFile(new URL("dist/client" + route + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Replace the outline at the existing address with a full article");
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(match => match[1]),
    ["co-vysvetlujeme", "hypotezy", "pribehy", "jak-mechanismus-funguje", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  for (const id of ["test-delka-dne", "test-terenni-rady", "test-kveteni", "test-teplota-ptaci", "test-potrava"]) {
    assert.ok(body.includes('id="' + id + '"'), "Missing test anchor " + id);
  }
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const sourcePage = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(match => match[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = sourcePage.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
  }
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes('id="' + anchor + '"'), "Broken evidence path " + href);
  }
  for (const name of ["kalendar", "prostredi"]) {
    const svg = await readFile(new URL(`dist/client/media/fenologicke-mechanismy/${name}.svg`, root), "utf8");
    assert.ok(body.includes(`/media/fenologicke-mechanismy/${name}.svg`));
    assert.match(svg, /<title[^>]*>[^<]+<\/title>/);
    assert.match(svg, /<desc[^>]*>[^<]+<\/desc>/);
  }
  for (const path of ["/pozorovani/fenologicke-posuny", "/metody/standardizovane-fenologicke-pozorovani"]) {
    const related = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, path));
    assert.ok(hasArticleLink(related, route), "Missing reciprocal link " + path);
  }
  const details = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(details && details.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, ""), /;/);
});

function hasArticleLink(html, path) {
  return [...html.matchAll(/href="([^"]+)"/g)].some(([, href]) =>
    href.split("#")[0].replace(/\/$/, "") === path.replace(/\/$/, ""));
}

test("links both GNSS examples to the original files with matching checksums", async () => {
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const [directory, id, hashKey, label] of [
    ["occultation", "DOI_10_5065_T353_C093", "profile_sha256", "Stáhnout použitý profil COSMIC-2 (NetCDF)"],
    ["gnss-water", "DOI_10_5065_047C_HV45", "station_file_sha256", "Stáhnout staniční soubor GOPE.2012"],
  ]) {
    const meta = JSON.parse(await readFile(new URL("public/data/methods/" + directory + "/provenance.json", root), "utf8"));
    const path = new URL(meta.public_download).pathname;
    const data = await readFile(new URL("dist/client" + path, root));
    assert.equal(createHash("sha256").update(data).digest("hex"), meta[hashKey], path);
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card?.includes('href="' + path + '"'), id);
    assert.ok(card.includes(label), id);
  }
});

test("links the interferometry and gravimetry examples to their exact inputs and versions", async () => {
  const [catalogue, netcdf, interferometryMeta, gravimetryMeta] = await Promise.all([
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/data/methods/interferometry/jakobshavn-2017-04-04-10.nc", root)),
    readFile(new URL("public/data/methods/interferometry/provenance.json", root), "utf8").then(JSON.parse),
    readFile(new URL("public/data/methods/gravimetry/provenance.json", root), "utf8").then(JSON.parse),
  ]);
  assert.equal(createHash("sha256").update(netcdf).digest("hex"), interferometryMeta.netcdf_sha256);
  const expectedLinks = [
    ["DOI_10_5281_zenodo_5606118", new URL(interferometryMeta.public_download).pathname, "Stáhnout použitou dvojici ITS_LIVE (NetCDF)"],
    ["WEB_NASA_Ice_Mass_Data_2023", gravimetryMeta.source_url, "Stáhnout původní sešit NASA (XLSX)"],
    ["DOI_10_5067_TEMSC_GT613", "https://doi.org/" + gravimetryMeta.greenland_series_doi, "Otevřít metadata grónské řady"],
    ["DOI_10_5067_TEMSC_3JC63", "https://doi.org/" + gravimetryMeta.dataset_doi, "Otevřít metadata globální mřížky"],
  ];
  for (const [id, href, label] of expectedLinks) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.ok(card.includes('href="' + href + '"'), href);
    assert.ok(card.includes(label), label);
  }
});

test("publishes altimetry with real data, open sources and reciprocal ocean and ice links", async () => {
  const slug = "radarova-a-laserova-altimetrie";
  const [html, source, catalogue, ocean, ice] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/AltimetryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/gmsl/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/nestabilita-prikrovu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak altimetrie určuje výšku hladiny a ledu", "Nejistoty a ověření",
    "Příklad: jeden záznam hladiny v Tichém oceánu", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /6,7 centimetru nad místním referenčním průměrem/);
  assert.match(body, /historický produkt GDR-D/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const [observationSlug, observation] of [["gmsl", ocean], ["nestabilita-prikrovu", ice]]) {
    assert.ok(hasArticleLink(body, `/pozorovani/${observationSlug}`));
    assert.ok(hasArticleLink(observation, `/metody/${slug}`));
  }
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing altimetry source " + id);
    if (id === "DATA_Jason3_GDRD_C066_P082") {
      const record = JSON.parse(await readFile(new URL("public/data/methods/altimetry/jason3-record.json", root), "utf8"));
      assert.ok(card.includes('href="' + record.source_url + '"'));
      assert.match(card, /Stáhnout původní přelet Jasonu-3 \(NetCDF\)/);
    } else if (id === "WEB_NASA_ATLAS_Testing_11709") {
      assert.match(card, /href="https:\/\/svs\.gsfc\.nasa\.gov\/vis\/[^"]+\.jpg"/);
      assert.match(card, /Otevřít původní snímek ATLAS \(JPG\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const m of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(m[1]) ? m[1] : m[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("Jason-3 correction signs reproduce the separately stored archive anomaly", async () => {
  const base = new URL("public/data/methods/altimetry/", root);
  const bytes = await readFile(new URL("jason3-record.json", base));
  const record = JSON.parse(bytes);
  assert.equal(record.source_sha256, "81d8caa581daafc24db725e2862538a2f9149c052fb7feb82c4414e7e31c29ad");
  assert.equal(record.record_index_zero_based, 1500);
  assert.equal(record.time_utc, "2017-11-26T03:11:51.757132");
  const v = Object.fromEntries(Object.entries(record.fields).map(([k, f]) => [k, Number(f.value)]));
  const range = v.range_ku + v.model_dry_tropo_corr + v.rad_wet_tropo_corr + v.iono_corr_alt_ku + v.sea_state_bias_ku;
  const ssh = v.alt - range;
  const anomaly = ssh - v.mean_sea_surface - v.ocean_tide_sol1 - v.solid_earth_tide - v.pole_tide - v.inv_bar_corr - v.hf_fluctuations_corr;
  assert.ok(Math.abs(anomaly - v.ssha) < 0.001, "Compare with CNES ssha stored separately in the original NetCDF");
  assert.equal(ssh.toFixed(4), "7.2261");
  assert.equal(anomaly.toFixed(4), "0.0672");
  assert.equal(v.ssha, 0.067);
  assert.equal(v.range_numval_ku, 19);
  for (const field of Object.values(record.fields)) {
    assert.ok(Math.abs(field.raw * Number(field.scale_factor) + Number(field.add_offset) - Number(field.value)) < 1e-8);
  }
  const readme = await readFile(new URL("README.txt", base), "utf8");
  for (const name of ["jason3-record.json", "reproduce.py", "extract_record.py"]) {
    const data = await readFile(new URL(name, base));
    assert.ok(readme.includes(name + "  " + createHash("sha256").update(data).digest("hex")));
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/altimetry/" + name, root)), data);
  }
});

test("publishes lidar with accessible sources, local illustrations and a reciprocal humidity link", async () => {
  const slug = "lidar-a-laserove-mereni-vzdalenosti";
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/LidarArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/narust-vlhkosti/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak lidar rozpoznává vrstvy atmosféry a porostu", "Nejistoty a ověření", "Příklad: výška porostu z jednoho pulzu GEDI", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /10,90 metru/);
  assert.match(body, /historické produkty V001/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /href="\/pozorovani\/narust-vlhkosti\/?(?:#[^"]+)?"/);
  assert.ok(hasArticleLink(observation, `/metody/${slug}`));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  const meta = JSON.parse(await readFile(new URL("public/data/methods/lidar/provenance.json", root), "utf8"));
  const dataArchives = new Map([
    ["DOI_10_5067_GEDI_GEDI01_B_001", meta.download_archives[0].url],
    ["DOI_10_5067_GEDI_GEDI02_A_001", meta.download_archives[1].url],
  ]);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing lidar source " + id);
    if (dataArchives.has(id)) {
      assert.ok(card.includes('href="' + dataArchives.get(id) + '"'));
      assert.match(card, /Stáhnout výřez s (křivkou návratu L1B|výškami L2A) \(ZIP\)/);
    } else if (id === "WEB_NASA_GEDI_Receiver_Photo_2019") {
      assert.match(card, /href="https:\/\/www\.nasa\.gov\/wp-content\/uploads\/[^"]+\.jpg\?w=2048"/);
      assert.match(card, /Otevřít fotografii dalekohledu \(JPG\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const m of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(m[1]) ? m[1] : m[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("GEDI example preserves shot identity and agrees with the published independent RH field", async () => {
  const base = new URL("public/data/methods/lidar/", root);
  const inputs = JSON.parse(await readFile(new URL("inputs.json", base), "utf8"));
  const result = JSON.parse(await readFile(new URL("result.json", base), "utf8"));
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const rows = (await readFile(new URL("waveform.csv", base), "utf8")).trim().split(/\r?\n/).slice(1);
  assert.equal(inputs.shot_number, "19640521100108408");
  assert.equal(typeof inputs.shot_number, "string", "The shot exceeds safe JavaScript integer precision");
  assert.equal(inputs.version, "001");
  assert.equal(inputs.beam, "BEAM0101");
  assert.equal(rows.length, 878);
  rows.forEach((row, i) => assert.equal(Number(row.split(",")[0]), i));
  // Test against a separately stored NASA L2A result, including the reference ground.
  assert.ok(Math.abs(result.rh98_m - inputs.product_rh98_m) < 0.005);
  assert.ok(Math.abs(result.rh100_m - inputs.product_rh100_m) < 0.005);
  assert.ok(Math.abs(inputs.elevation_bin0_m - inputs.ground_bin * result.vertical_step_m - inputs.product_ground_elevation_m) < 0.001);
  assert.equal(result.rh98_m.toFixed(2), "10.90");
  assert.equal(result.rh100_m.toFixed(2), "12.81");
  for (const [name, expected] of Object.entries(meta.sha256)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), expected);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/lidar/" + name, root)), bytes);
  }
});

test("publishes radar with a complete explanation, real echo and reciprocal precipitation link", async () => {
  const slug = "aktivni-radarove-mereni";
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/RadarArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/srazky-a-privalove-srazky/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Radar must render the full article instead of its catalogue placeholder");
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak radar měří déšť a rozpoznává vrstvy ledu", "Nejistoty a ověření", "Příklad: radarové měření u Houstonu", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /41 dBZ/);
  assert.match(body, /26,2 mm\/h/);
  assert.match(body, /nikoli oficiální srážkový produkt NOAA/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /href="\/pozorovani\/srazky-a-privalove-srazky\/?(?:#[^"]+)?"/);
  assert.ok(hasArticleLink(observation, `/metody/${slug}`));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing radar source " + id);
    if (id === "DOI_10_7289_V5W9574V") {
      assert.match(card, /href="https:\/\/unidata-nexrad-level2\.s3\.amazonaws\.com\/2017\/08\/27\/KHGX\/KHGX20170827_120416_V06"[^>]*title="Stáhnout původní měření KHGX \(Level II\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const m of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(m[1]) ? m[1] : m[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("radar example keeps observed reflectivity separate from the assumed rainfall conversion", async () => {
  const base = new URL("public/data/radar/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const result = JSON.parse(await readFile(new URL("result.json", base), "utf8"));
  const lines = (await readFile(new URL("reflectivity.csv", base), "utf8")).trim().split(/\r?\n/).map(line => line.split(","));
  const sample = Object.fromEntries(lines[0].map((key, i) => [key, lines[1][i]]));
  assert.equal(sample.station, "KHGX");
  assert.equal(sample.observed_at_utc, "2017-08-27T12:04:19.890Z");
  assert.equal(Number(sample.reflectivity_dbz), 41);
  assert.equal(Number(sample.range_km), 2.125 + Number(sample.gate_index) * 0.250);
  assert.deepEqual([Number(sample.sweep_index), Number(sample.ray_index), Number(sample.gate_index)], [0, 160, 112]);
  assert.equal(meta.original_sha256, "70995375338dd2287ea39fb81ed836d3680b2935ed66ca2b9087446e5367ae5b");
  assert.equal(result.assumed_zr_a, 250);
  assert.equal(result.assumed_zr_b, 1.2);
  // Reverse the result through Z = a R^b and the logarithmic definition.
  const recoveredDbz = 10 * Math.log10(250 * result.estimated_rain_rate_mm_h ** 1.2);
  assert.ok(Math.abs(recoveredDbz - Number(sample.reflectivity_dbz)) < 1e-10);
  assert.equal(result.estimated_rain_rate_mm_h.toFixed(1), "26.2");
  for (const [name, expected] of Object.entries(meta.sha256)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), expected);
    assert.deepEqual(await readFile(new URL("dist/client/data/radar/" + name, root)), bytes);
  }
});

test("publishes microwave radiometry with the full signal-to-ice explanation and reciprocal observation link", async () => {
  const slug = "pasivni-mikrovlnna-radiometrie";
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/MicrowaveRadiometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/ubytek-arktickeho-ledu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak mikrovlny rozliší led a vodu", "Nejistoty a ověření", "Příklad: zimní měření severně od Aljašky", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /matematické jádro metody, nikoli oficiální/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /href="\/pozorovani\/ubytek-arktickeho-ledu\/?(?:#[^"]+)?"/);
  assert.ok(hasArticleLink(observation, `/metody/${slug}`));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing microwave source " + id);
    if (id === "DOI_10_7289_V5SJ1HKZ") {
      const meta = JSON.parse(await readFile(new URL("public/data/methods/microwave-radiometry/example.json", root), "utf8"));
      assert.ok(card.includes(`href="${meta.source_url}"`));
      assert.match(card, /Stáhnout původní data oběhu F11 \(NetCDF\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const m of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(m[1]) ? m[1] : m[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("independently recovers microwave ice fractions with a three-channel scaled mixture", async () => {
  const base = new URL("public/data/methods/microwave-radiometry/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const lines = (await readFile(new URL("sample.csv", base), "utf8")).trim().split(/\r?\n/).map(r => r.split(","));
  const row = Object.fromEntries(lines[0].map((key, i) => [key, Number(lines[1][i])]));
  assert.deepEqual([row.scan, row.footprint, row.latitude_deg, row.longitude_deg], [797, 44, 76.92, -157.84]);
  for (let i = 1; i <= 14; i++) assert.equal(row[`quality_${i}`], 0);
  assert.equal(row.land_percentage_raw, 0);
  assert.deepEqual(meta.tie_points_K, [[185.1, 113.6, 204.8], [251.4, 235.3, 242], [222.5, 198.3, 185.1]]);
  const [water, first, old] = meta.tie_points_K;
  const observed = [row.TB_19V_K, row.TB_19H_K, row.TB_37V_K];
  // Solve M_j = scale * observed_j directly, rather than using the two ratio equations.
  const matrix = observed.map((v, j) => [first[j] - water[j], old[j] - water[j], -v]);
  const rhs = water.map(v => -v);
  const det = a => a[0][0] * (a[1][1] * a[2][2] - a[1][2] * a[2][1])
    - a[0][1] * (a[1][0] * a[2][2] - a[1][2] * a[2][0])
    + a[0][2] * (a[1][0] * a[2][1] - a[1][1] * a[2][0]);
  const solution = [0, 1, 2].map(k => det(matrix.map((r, i) => r.map((v, j) => j === k ? rhs[i] : v))) / det(matrix));
  assert.ok(Math.abs(solution[0] - meta.results.f) < 1e-12);
  assert.ok(Math.abs(solution[1] - meta.results.m) < 1e-12);
  assert.equal(((solution[0] + solution[1]) * 100).toFixed(2), "98.27");
  for (const [name, expected] of Object.entries(meta.sha256)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), expected);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/microwave-radiometry/" + name, root)), bytes);
  }
});

test("publishes thermal infrared radiometry with its source trail and temperature observation link", async () => {
  const slug = "pasivni-infracervena-radiometrie";
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/InfraredRadiometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/gmst/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak ze záření zjistíme teplotu", "Nejistoty a ověření",
    "Příklad: teplota jednoho místa u Aletschského ledovce", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /href="\/pozorovani\/gmst\/?(?:#[^"]+)?"/);
  assert.ok(hasArticleLink(observation, `/metody/${slug}`));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    if (id === "2023_Landsat_Aletsch_STAC") {
      assert.match(card, /href="https:\/\/planetarycomputer\.microsoft\.com\/api\/stac\/v1\/collections\/landsat-c2-l2\/items\/LC08_L2SP_195028_20230820_02_T1"[^>]*title="Otevřít metadata celé scény \(STAC\)/);
    } else if (id === "2023_Landsat_Aletsch_Thermal_Window") {
      assert.match(card, /href="\/data\/methods\/infrared-radiometry\/aletsch-thermal\.tif"[^>]*title="Stáhnout tepelný výřez \(GeoTIFF\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const m of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(m[1]) ? m[1] : m[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("recomputes infrared surface temperature from separate atmospheric and emissivity inputs", async () => {
  const base = new URL("public/data/methods/infrared-radiometry/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const lines = (await readFile(new URL("sample.csv", base), "utf8")).trim().split(/\r?\n/).map(line => line.split(","));
  assert.equal(lines.length, 2);
  const row = Object.fromEntries(lines[0].map((key, i) => [key, lines[1][i]]));
  assert.deepEqual([Number(row.source_row), Number(row.source_col)], [2717, 5609]);
  assert.equal(Number(row.qa_pixel) & 31, 0);
  assert.equal(Number(row.qa_radsat), 0);
  const L = Number(row.trad) / 1000, U = Number(row.urad) / 1000, D = Number(row.drad) / 1000;
  const tau = Number(row.atran) / 10000, emissivity = Number(row.emis) / 10000;
  const B = ((L - U) / tau - (1 - emissivity) * D) / emissivity;
  const temperature = meta.K2 / Math.log1p(meta.K1 / B);
  const official = Number(row.lwir11) * 0.00341802 + 149;
  assert.ok(Math.abs(B - 10.808081219658575) < 1e-10);
  assert.ok(Math.abs(temperature - 308.21159872305276) < 1e-9);
  assert.ok(Math.abs(official - meta.results.product_surface_temperature_K) < 1e-9);
  assert.ok(Math.abs(official - temperature) < 0.13, "Approximation agrees with separately supplied USGS output");
  const brightness = meta.K2 / Math.log1p(meta.K1 / L);
  assert.ok(temperature - brightness > 7, "At-sensor brightness temperature is not surface temperature");
  assert.equal(Number(row.qa) / 100, 2.52);
  for (const [name, expected] of Object.entries(meta.sha256)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), expected);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/infrared-radiometry/" + name, root)), bytes);
  }
});

test("publishes radiative fluxes with a complete example and reciprocal ocean connection", async () => {
  const slug = "mereni-radiacnich-toku";
  const [html, source, catalogue, ocean] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/RadiativeFluxArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/tepelny-obsah-oceanu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak měříme přenos energie zářením", "Nejistoty a ověření",
    "Příklad: jedna hodina na stanici Table Mountain", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error|Potřebné informace|RTV/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /href="\/pozorovani\/tepelny-obsah-oceanu\/?(?:#[^"]+)?"/);
  assert.ok(hasArticleLink(ocean, `/metody/${slug}`));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const m of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(m[1]) ? m[1] : m[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("recomputes SURFRAD radiation from quality checked end-of-minute records", async () => {
  const base = new URL("public/data/methods/radiative-fluxes/", root);
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const raw = await readFile(new URL("tbl23172.dat", base), "utf8");
  const all = raw.trim().split(/\r?\n/).slice(2).map(line => line.trim().split(/\s+/).map(Number));
  assert.equal(all.length, 1440);
  const rows = all.filter(r => r[4] * 60 + r[5] > 1080 && r[4] * 60 + r[5] <= 1140);
  assert.deepEqual(rows.map(r => r[4] * 60 + r[5]), Array.from({length: 60}, (_, i) => 1081 + i));
  let sum = 0, directPyranometerSum = 0;
  for (const r of rows) {
    assert.equal(r.length, 48);
    assert.deepEqual(r.slice(0, 4), [2023, 172, 6, 21]);
    for (const i of [10, 12, 14, 16, 22]) {
      assert.equal(r[i + 1], 0, "Only measurements that passed NOAA QC");
      assert.ok(r[i] >= 0);
    }
    assert.ok(r[7] >= 0 && r[7] < 90);
    const net = r[12] * Math.cos(r[7] * Math.PI / 180) + r[14] - r[10] + r[16] - r[22];
    assert.ok(Math.abs(net - r[36]) < 0.16, "Compare against NOAA's independently supplied net column");
    sum += net;
    directPyranometerSum += r[8] - r[10] + r[16] - r[22];
  }
  assert.ok(Math.abs(sum / 60 - 658.0361937036682) < 1e-8);
  assert.ok(Math.abs(sum * 60 / 1e6 - metadata.results.net_energy_MJ_m2) < 1e-10);
  assert.ok(Math.abs(directPyranometerSum - sum) / 60 > 10, "The example must use NOAA's preferred component sum");
  const csv = (await readFile(new URL("hour.csv", base), "utf8")).trim().split(/\r?\n/);
  assert.equal(csv.length, 61);
  assert.match(csv[1], /^2023-06-21T18:01:00Z,/);
  assert.match(csv.at(-1), /^2023-06-21T19:00:00Z,/);
  for (const [name, expected] of Object.entries(metadata.sha256)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), expected);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/radiative-fluxes/" + name, root)), bytes);
  }
});

test("publishes photogrammetry with its actual example, accessible sources and a glacier backlink", async () => {
  const path = "fotogrammetrie-a-porovnavani-vyskovych-modelu";
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL(`dist/client/metody/${path}/index.html`, root), "utf8"),
    readFile(new URL("app/components/PhotogrammetryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/ustup-ledovcu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak ze snímků určíme výšku povrchu", "Nejistoty a ověření",
    "Příklad: změna části ledovce Scott Turnerbreen", "Shrnutí",
  ]);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /href="\/pozorovani\/ustup-ledovcu\/?(?:#[^"]+)?"/);
  assert.ok(hasArticleLink(observation, `/metody/${path}`));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const m of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(m[1]) ? m[1] : m[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("recomputes glacier patch volume from aligned heights and preserves source rasters", async () => {
  const base = new URL("public/data/methods/photogrammetry/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("patch.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.results.csv_sha256_lf);
  const lines = csv.trim().split("\n").map(line => line.split(","));
  const rows = lines.slice(1).map(values => Object.fromEntries(lines[0].map((key, i) => [key, Number(values[i])])));
  assert.equal(rows.length, 400);
  assert.equal(new Set(rows.map(r => `${r.row},${r.col}`)).size, 400);
  let volume = 0, rawVolume = 0, area = 0;
  for (const row of rows) {
    assert.ok(row.row >= 208 && row.row < 228 && row.col >= 917 && row.col < 937);
    assert.equal(row.easting_m, 502810 + 20 * (row.col + 0.5));
    assert.equal(row.northing_m, 8674030 - 20 * (row.row + 0.5));
    assert.equal(row.area_m2, 20 * 20);
    const difference = row.z2009_m - row.z1990_aligned_m;
    assert.ok(Math.abs(difference - row.dh_m) < 2e-9);
    volume += difference * row.area_m2;
    rawVolume += (row.z2009_m - row.z1990_raw_m) * row.area_m2;
    area += row.area_m2;
  }
  assert.equal(area, 160000);
  assert.ok(Math.abs(volume + 2770899.8897466287) < 0.001);
  assert.ok(Math.abs(volume - meta.results.volume_change_m3) < 0.001);
  assert.equal((volume / area).toFixed(2), "-17.32");
  assert.ok(Math.abs(rawVolume - volume) > 100000, "Omitting coregistration must change this example materially");
  assert.equal(meta.results.fit_count, 12000);
  assert.equal(meta.results.after.count, 160866);
  assert.ok(Math.abs(meta.results.after.median_m) < 0.1);
  assert.ok(meta.results.after.nmad_m < meta.results.before.nmad_m);
  for (const [name, expectedHash] of Object.entries(meta.sha256)) {
    const data = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(data).digest("hex"), expectedHash);
  }
  for (const name of ["DEM_1990.tif", "DEM_2009_ref.tif", "excluded-glaciers.tif", "patch.csv", "example.json", "process.py", "reproduce.py", "plot.py", "build-mask.py", "source-README.md", "scott-outline-1990.geojson"]) {
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/photogrammetry/" + name, root)), await readFile(new URL(name, base)));
  }
});

test("publishes optical imaging with open evidence, a reproducible scene and reciprocal observation links", async () => {
  const [html, source, catalogue] = await Promise.all([
    readFile(new URL("dist/client/metody/opticke-a-multispektralni-snimkovani/index.html", root), "utf8"),
    readFile(new URL("app/components/OpticalImagingArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.deepEqual([...body.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak z odraženého světla poznáváme povrch", "Nejistoty a ověření",
    "Příklad: tři povrchy u Aletschského ledovce", "Shrnutí",
  ]);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const slug of ["ustup-ledovcu", "snehova-pokryvka-a-permafrost", "fenologicke-posuny"]) {
    assert.ok(hasArticleLink(body, `/pozorovani/${slug}`));
    const observation = await readFile(new URL(`dist/client/pozorovani/${slug}/index.html`, root), "utf8");
    assert.match(observation, /href="\/metody\/opticke-a-multispektralni-snimkovani\/?(?:#[^"]+)?"/);
  }
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing optical source " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id === "2023_Landsat_Aletsch_STAC") {
      assert.match(card, /Otevřít metadata celé scény \(STAC\)/);
      assert.match(card, /href="\/data\/methods\/optical-imaging\/aletsch-20230820\.tif"[^>]*title="Stáhnout optický výřez \(GeoTIFF\)/);
    } else if (id === "DOI_10_1594_PANGAEA_909133") {
      assert.match(card, /href="https:\/\/store\.pangaea\.de\/Publications\/PaulF-etal_2019\/c3s_gi_rgi11_s2_2015_v2\.zip"[^>]*title="Stáhnout obrysy z PANGAEA \(ZIP\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : href.replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("recalculates Aletsch indices from stored integers including the required additive offset", async () => {
  const base = new URL("public/data/methods/optical-imaging/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("samples.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.csv_sha256_lf);
  const lines = csv.trim().split("\n").map(line => line.split(","));
  const rows = lines.slice(1).map(values => Object.fromEntries(lines[0].map((key, i) => [key, i ? Number(values[i]) : values[i]])));
  assert.equal(meta.source_product_id, "LC08_L2SP_195028_20230820_20230826_02_T1");
  assert.equal(meta.source_processing.LaSRC, "1.6.0");
  assert.deepEqual(rows.map(r => [r.label, r.source_row, r.source_col]), [["A", 2277, 5429], ["B", 2562, 5439], ["C", 2717, 5609]]);
  const actual = rows.map(row => {
    assert.equal(row.source_row, row.crop_row + meta.window.window_row);
    assert.equal(row.source_col, row.crop_col + meta.window.window_col);
    assert.equal(row.qa_pixel & 31, 0);
    assert.equal(row.qa_radsat, 0);
    assert.notEqual((row.qa_aerosol >> 6) & 3, 3);
    // Independent constants from USGS Table 6-1 and the saved source metadata.
    const rho = key => row[key] * 0.0000275 - 0.2;
    const ndsi = (rho("green") - rho("swir16")) / (rho("green") + rho("swir16"));
    const ndvi = (rho("nir08") - rho("red")) / (rho("nir08") + rho("red"));
    const expected = meta.results.find(r => r.label === row.label);
    assert.ok(Math.abs(ndsi - expected.ndsi) < 1e-12);
    assert.ok(Math.abs(ndvi - expected.ndvi) < 1e-12);
    return [ndsi.toFixed(3), ndvi.toFixed(3)];
  });
  assert.deepEqual(actual, [["0.976", "-0.089"], ["-0.309", "0.105"], ["-0.585", "0.681"]]);
  const rawIndex = (rows[0].green - rows[0].swir16) / (rows[0].green + rows[0].swir16);
  assert.ok(Math.abs(rawIndex - meta.results[0].ndsi) > 0.4, "Using stored DN directly must not reproduce the reflectance index");
  const tif = await readFile(new URL("aletsch-20230820.tif", base));
  assert.equal(createHash("sha256").update(tif).digest("hex"), meta.tif_sha256);
  for (const file of ["samples.csv", "example.json", "aletsch-20230820.tif", "source-MTL.txt", "reproduce.py", "plot.py", "download.py"]) {
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/optical-imaging/" + file, root)), await readFile(new URL(file, base)));
  }
});

const sourceCatalogueText = (await Promise.all([
  readFile(new URL("app/data/sources.ts", root), "utf8"),
  readFile(new URL("app/data/articleSources.ts", root), "utf8"),
])).join("\n");

test("keeps the source library, categories, and its download model in the site", async () => {
  const [sources, articleSources, sourceArchive, sourceCard, sourceLibrary, sourcePage, styles] = await Promise.all([
    readFile(new URL("app/data/sources.ts", root), "utf8"),
    readFile(new URL("app/data/articleSources.ts", root), "utf8"),
    readFile(new URL("app/data/sourceArchive.ts", root), "utf8"),
    readFile(new URL("app/components/SourceCard.tsx", root), "utf8"),
    readFile(new URL("app/components/SourceLibrary.tsx", root), "utf8"),
    readFile(new URL("app/zdroje/page.tsx", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.match(sources, /1681_Mariotte/);
  assert.match(sources, /2000_Argo/);
  assert.match(sources, /\.\.\.articleSources/);
  const articleSourceIds = [...articleSources.matchAll(/^  \{ id: "([^"]+)"/gm)].map((match) => match[1]);
  assert.ok(articleSourceIds.length > 0);
  assert.equal(new Set(articleSourceIds).size, articleSourceIds.length, "Article source IDs must be unique");
  assert.doesNotMatch(articleSources, /author: "doi\.org"|<\/?(?:sub|sup|i)>|�/);
  assert.match(sources, /drive\.google\.com\/uc\?export=download/);
  assert.equal((sourceArchive.match(/"driveFileId":/g) ?? []).length, 227);
  assert.match(sourceArchive, /"relation": "source-copy"/);
  assert.match(sourceArchive, /"relation": "related-material"/);
  assert.match(sources, /sourceArchiveFiles/);
  assert.match(sources, /archiveRelation/);
  assert.match(sources, /SourceCategory/);
  assert.match(sources, /"science" \| "book" \| "politics" \| "organization"/);
  assert.doesNotMatch(sources, /"media"|Média a kultura/);
  assert.match(sourceCard, /source-card--\$\{source\.category\}/);
  assert.match(sourceCard, /source-card__body/);
  // Popisky tlačítek karty sjednocuje sourcePresentation.ts.
  const sourcePresentation = await readFile(new URL("app/components/sourcePresentation.ts", root), "utf8");
  assert.match(sourceCard, /sourceActions\(source\)/);
  assert.match(sourcePresentation, /Google Drive/);
  assert.match(sourcePresentation, /Záznam u vydavatele \(DOI\)/);
  assert.match(sourcePresentation, /Číst plný text/);
  assert.match(sourcePresentation, /"Související soubor"/);
  assert.match(sourcePresentation, /Stáhnout související soubor/);
  assert.match(sourceLibrary, /^"use client"/);
  assert.match(sourceLibrary, /Typ zdroje/);
  assert.match(sourceLibrary, /Všechna období/);
  assert.match(sourceLibrary, /Od nejnovějších/);
  assert.match(sourceLibrary, /Hledat ve zdrojích/);
  assert.match(sourceLibrary, /matchesSourceQuery/);
  assert.match(sourceLibrary, /aria-live="polite"/);
  assert.match(sourcePage, /<SourceLibrary sources=\{sources\}/);
  assert.match(styles, /\.source-filters/);
  assert.match(styles, /\.source-card__actions \{[\s\S]*?justify-content: flex-end/);
});

test("routes every published article source through the central catalogue", async () => {
  const componentDirectory = new URL("app/components/", root);
  const articleFiles = (await readdir(componentDirectory)).filter((name) => name.endsWith("Article.tsx"));
  const sourceIds = new Set([...sourceCatalogueText.matchAll(/\bid:\s*"([^"]+)"/g)].map((match) => match[1]));

  for (const file of articleFiles) {
    const article = await readFile(new URL(file, componentDirectory), "utf8");
    assert.doesNotMatch(article, /<ReferenceLink\b/, `${file} still uses ReferenceLink`);
    assert.doesNotMatch(article, /<a\b[^>]*href="https?:\/\//, `${file} contains an uncatalogued URL`);

    for (const match of article.matchAll(/<(?:Citation|SourceLink)\s+id="([^"]+)"/g)) {
      assert.ok(sourceIds.has(match[1]), `${file} references missing source ${match[1]}`);
    }
  }
});

test("publishes the interactive landscape with every observation and its measurement sources", async () => {
  const [home, layout, header, footer, robots, sitemap] = await Promise.all([
    readFile(new URL("dist/client/index.html", root), "utf8"),
    readFile(new URL("app/layout.tsx", root), "utf8"),
    readFile(new URL("app/components/SiteHeader.tsx", root), "utf8"),
    readFile(new URL("app/components/SiteFooter.tsx", root), "utf8"),
    readFile(new URL("public/robots.txt", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);

  assert.match(home, /<h1>Klima, které můžete zkoumat sami\.<\/h1>/);
  assert.match(home, /href="#detail-pozorovani"/);
  assert.match(home, /Co v krajině sledujeme\?/);
  assert.doesNotMatch(home, /<img\b[^>]*earth-europe|usgs-grinnell-1938-2019/);
  const [evidence, landscape, panorama, drawings, library] = await Promise.all([
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
    readFile(new URL("app/data/landscape.ts", root), "utf8"),
    readFile(new URL("dist/client/media/krajina-pozorovani/krajina.svg", root), "utf8"),
    readFile(new URL("dist/client/media/krajina-pozorovani/mereni.svg", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const { landscapeGroups } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(landscape)).toString("base64")
  );
  const options = home.match(/<select\b[^>]*aria-controls="krajina-pozorovani detail-pozorovani"[\s\S]*?<\/select>/)?.[0];
  assert.ok(options, "The observation picker must be present in static HTML");
  const offered = [...options.matchAll(/<option\b[^>]*\bvalue="([^"]+)"/g)].map(match => match[1]).sort();
  const topics = landscapeGroups.flatMap(group => group.observations);
  assert.deepEqual(offered, [...evidence.matchAll(/slug: "([^"]+)"/g)].map(match => match[1]).sort());
  assert.deepEqual(topics.map(topic => topic.slug).sort(), offered);
  assert.equal(new Set(topics.map(topic => topic.drawing)).size, offered.length);
  for (const topic of topics) {
    assert.ok(panorama.includes(`id="ko-a-${topic.drawing}"`), topic.slug);
    assert.ok(drawings.includes(`<symbol id="ko-f-${topic.drawing}"`), topic.slug);
    assert.equal(topic.annotations.length, 2, topic.slug);
    const article = await readFile(new URL(`dist/client/pozorovani/${topic.slug}/index.html`, root), "utf8");
    assert.ok(article.includes(`id="${topic.articleSection ?? "pozorovani"}"`), topic.slug);
    assert.ok(topic.sources.length, topic.slug);
    for (const source of topic.sources) assert.ok(library.includes(`id="${source.id}"`), source.id);
  }
  const glacierExample = home.match(/<section[^>]*id="ledovce"[\s\S]*?<\/section>/)?.[0];
  assert.ok(glacierExample);
  assert.ok(home.indexOf(glacierExample) < home.indexOf('id="rozcestnik-nadpis"'));
  for (const href of [
    "/pozorovani/ustup-ledovcu/#pozorovani",
    "/metody/terenni-mereni-bilance-ledovcu/#terenni-odecty",
    "/mechanismy/hmotnostni-bilance-horskych-ledovcu/",
    "/zdroje/#DOI_10_1038_s41586_024_08545_z",
  ]) assert.ok(glacierExample.includes('href="' + href + '"'), "Missing example link " + href);
  const directory = home.match(/<section[^>]*aria-labelledby="rozcestnik-nadpis"[\s\S]*?<\/section>/)?.[0];
  assert.ok(directory && hasArticleLink(directory, "/mechanismy/"));
  assert.match(layout, /siteName/);
  assert.match(layout, /static\.cloudflareinsights\.com\/beacon\.min\.js/);
  assert.match(layout, /3112c89910e34b7abc8013fa7f1c7ff6/);
  assert.match(header, /label: "Úvod"[\s\S]*label: "Pozorování"[\s\S]*label: "Metody"[\s\S]*label: "Mechanismy"[\s\S]*label: "Projekce"[\s\S]*label: "Důsledky"[\s\S]*label: "Historie"[\s\S]*label: "Zdroje"/);
  assert.doesNotMatch(header, /Slovníček|Otázky|Osobnosti|\/slovnicek|\/disidenti|\/osobnosti/);
  assert.doesNotMatch(footer, /Jak pracujeme s daty|Zápisník projektu|\/metody|\/blog/);
  assert.match(robots, /Sitemap: https:\/\/klimatologie\.eu\/sitemap\.xml/);
  assert.match(sitemap, /https:\/\/klimatologie\.eu\/pozorovani\/stratosfericke-ochlazovani\//);
  assert.match(sitemap, /https:\/\/klimatologie\.eu\/pozorovani\/tepelny-obsah-oceanu\//);
  assert.match(sitemap, /https:\/\/klimatologie\.eu\/metody\//);
  assert.doesNotMatch(sitemap, /\/slovnicek\/|\/disidenti\/|\/osobnosti\//);
  assert.doesNotMatch(sitemap, /https:\/\/klimatologie\.eu\/blog\//);
  assert.doesNotMatch(home, /SkeletonPreview|codex-preview/);
});

test("publishes all measurement and analysis methods with working routes", async () => {
  const [detailPage, methods, styles, catalogueHtml, sitemap] = await Promise.all([
    readFile(new URL("app/metody/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/methods.ts", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
    readFile(new URL("dist/client/metody/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);

  const methodRecords = [...methods.matchAll(/slug: "([^"]+)"/g)];
  // Zveřejněných metod je nejméně 45. Nový článek číslo měnit nemusí.
  assert.ok(methodRecords.length >= 45, "Published methods must not disappear: " + methodRecords.length);
  assert.equal(new Set(methodRecords.map((match) => match[1])).size, methodRecords.length);
  assert.equal((catalogueHtml.match(/class="method-tile"/g) ?? []).length, methodRecords.length);
  assert.equal((catalogueHtml.match(/class="method-catalog__group"/g) ?? []).length, 5);
  assert.match(catalogueHtml, /Zpracování dat a vyhodnocování výsledků/);
  for (const [, slug] of methodRecords) {
    assert.ok(catalogueHtml.includes(`href="/metody/${slug}/"`), `Missing catalogue link: ${slug}`);
    assert.ok(sitemap.includes(`<loc>https://klimatologie.eu/metody/${slug}/</loc>`), `Missing sitemap entry: ${slug}`);
    const html = await readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8");
    assert.match(html, /<h1>[^<]+<\/h1>/, `Missing rendered method: ${slug}`);
  }
  assert.match(methods, /title: "Plynová chromatografie"/);
  assert.match(methods, /title: "Družicová gravimetrie"/);
  assert.match(methods, /title: "Ledová jádra a analýza uzavřeného vzduchu"/);
  assert.match(methods, /title: "Dendrochronologie"/);
  assert.match(methods, /title: "Radiometrické a expoziční datování"/);
  assert.match(methods, /title: "Rekonstrukce teploty z vrtů"/);
  // Dlaždice nemají pořadové číslo, začínají rovnou obsahem.
  const tiles = [...catalogueHtml.matchAll(/<a\b[^>]*class="method-tile"[^>]*><div><h3>/g)];
  assert.equal(tiles.length, methodRecords.length);
  assert.doesNotMatch(catalogueHtml, /class="method-tile"[^>]*><span>\d+<\/span>/);
  assert.match(detailPage, /generateStaticParams/);
  assert.match(detailPage, /methodBySlug/);
  assert.match(detailPage, /Zpět na všechny metody/);
  assert.match(styles, /\.method-catalog__grid/);
  assert.match(styles, /\.method-tile:hover/);
});

test("preserves the former titration and coulometry address as a two-method guide", async () => {
  const [page, catalogue, sitemap] = await Promise.all([
    readFile(new URL("dist/client/metody/titrace-a-coulometrie/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.match(page, /<h1>Titrace a coulometrie<\/h1>/);
  assert.match(page, /href="\/metody\/titrace\/"/);
  assert.match(page, /href="\/metody\/coulometrie\/"/);
  assert.doesNotMatch(catalogue, /href="\/metody\/titrace-a-coulometrie\/?"/);
  // Stará adresa je jen ukazatel na dva články: neindexuje se a není v mapě webu.
  assert.match(page, /Téma je rozdělené do dvou samostatných článků\./);
  assert.match(page, /<meta name="robots" content="noindex, follow"/);
  assert.match(page, /<link rel="canonical" href="https:\/\/klimatologie\.eu\/metody\/"/);
  assert.ok(!sitemap.includes("/metody/titrace-a-coulometrie/"));
});

test("groups all mechanism topics by their link to observations and preserves the split snow-and-sea-ice address", async () => {
  const [catalogue, mechanisms, sitemap, legacy] = await Promise.all([
    readFile(new URL("dist/client/mechanismy/index.html", root), "utf8"),
    readFile(new URL("app/data/mechanisms.ts", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
    readFile(new URL("dist/client/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/index.html", root), "utf8"),
  ]);
  const records = [...mechanisms.matchAll(/slug: "([^"]+)",\s+title: "([^"]+)"/g)];
  assert.ok(records.length >= 23, "Published mechanisms must not disappear: " + records.length);
  assert.equal(new Set(records.map(([, slug]) => slug)).size, records.length);
  assert.equal((catalogue.match(/class="mechanism-tile"/g) ?? []).length, records.length);
  // Skupiny podle tématu jako v ostatních sekcích. Hlavní otázky stojí ve skupině první a nesou štítek.
  const groups = [...catalogue.matchAll(/<section class="mechanism-catalog__group" aria-labelledby="([^"]+)"><div class="mechanism-catalog__heading"><h2 id="[^"]+">([^<]+)<\/h2><span>(\d+) člán(?:ek|ky|ků)<\/span><\/div>([\s\S]*?)<\/section>/g)];
  assert.deepEqual(groups.map(([, id, title]) => [id, title]), [
    ["zareni-a-slozeni-atmosfery", "Záření a složení atmosféry"],
    ["oblaka-srazky-a-proudeni", "Oblaka, srážky a proudění"],
    ["ocean-a-hladina-more", "Oceán a hladina moře"],
    ["snih-a-led", "Sníh a led"],
    ["ziva-priroda", "Živá příroda"],
    ["extremy", "Extrémy"],
  ]);
  assert.doesNotMatch(catalogue, /Hlavní otázky|Další otázky|Kryosféra/);
  const groupNav = catalogue.match(/<nav class="mechanism-catalog__nav catalog-group-nav" aria-label="Skupiny článků">([\s\S]*?)<\/nav>/)?.[1];
  assert.ok(groupNav, "Missing links to groups");
  assert.deepEqual([...groupNav.matchAll(/href="#([^"]+)"/g)].map(([, id]) => id), groups.map(([, id]) => id));
  const mechanismSlugs = (section) => [...section.matchAll(/href="\/mechanismy\/([^"/]+)\/?"/g)].map(([, slug]) => slug);
  const mainSlugs = [];
  for (const [, id, , count, body] of groups) {
    const tiles = [...body.matchAll(/<article class="mechanism-tile">[\s\S]*?<\/article>/g)].map(([tile]) => tile);
    assert.equal(tiles.length, Number(count), id);
    const marked = tiles.map((tile) => tile.includes('<p class="mechanism-tile__category">Hlavní otázka</p>'));
    assert.deepEqual(marked, marked.toSorted((a, b) => Number(b) - Number(a)), "Main questions come first in " + id);
    tiles.forEach((tile, index) => { if (marked[index]) mainSlugs.push(mechanismSlugs(tile)[0]); });
  }
  const publishedMainQuestions = [
    "energeticka-bilance-zeme",
    "puvod-rustu-atmosferickeho-co2",
    "prumyslove-aerosoly-a-oblaka",
    "zmeny-ozonu-ve-stratosfere",
    "pohlcovani-a-presun-tepla-oceanem",
    "vznik-tani-a-pohyb-morskeho-ledu",
    "hmotnostni-bilance-horskych-ledovcu",
    "hmotnostni-bilance-a-dynamika-ledovych-prikrovu",
  ];
  assert.deepEqual(mainSlugs.filter((slug) => publishedMainQuestions.includes(slug)), publishedMainQuestions);
  assert.deepEqual(groups.flatMap(([, , , , body]) => mechanismSlugs(body)).toSorted(), records.map(([, slug]) => slug).toSorted());
  const cards = [...catalogue.matchAll(/<article class="mechanism-tile">[\s\S]*?<\/article>/g)].map(([card]) => card);
  const linkedCards = cards.filter((card) => card.includes('class="mechanism-tile__observations"'));
  assert.equal(cards.length, records.length);
  assert.equal(linkedCards.length, records.length);
  const firstCard = cards[0];
  assert.match(firstCard, /<\/a><div class="mechanism-tile__observations"><p class="mechanism-tile__observation-label">Vysvětluje pozorování<\/p>/);
  assert.match(firstCard, /href="\/pozorovani\/tepelny-obsah-oceanu\/#souvislost-s-bilanci"[^>]*>Přírůstek energie v klimatickém systému<\/a>/);
  const pinatuboCard = linkedCards.find((card) => hasArticleLink(card, "/mechanismy/sopecne-aerosoly"));
  assert.ok(pinatuboCard);
  assert.match(pinatuboCard, /href="\/pozorovani\/gmst\/#pinatubo"/);
  assert.match(pinatuboCard, /href="\/pozorovani\/stratosfericke-ochlazovani\/#pinatubo"/);
  const observationLinks = new Set(linkedCards.flatMap((card) =>
    [...card.matchAll(/href="(\/pozorovani\/[^"]+)"/g)].map(([, href]) => href)
  ));
  for (const href of observationLinks) {
    const [path, anchor] = href.split("#");
    const observation = await readFile(new URL("dist/client" + path + "index.html", root), "utf8");
    if (anchor) assert.ok(observation.includes('id="' + anchor + '"'), "Missing observation section " + href);
  }
  for (const [, slug, title] of records) {
    assert.ok(hasArticleLink(catalogue, `/mechanismy/${slug}`), "Missing catalogue link " + slug);
    assert.ok(sitemap.includes(`<loc>https://klimatologie.eu/mechanismy/${slug}/</loc>`), "Missing sitemap route " + slug);
    const html = await readFile(new URL(`dist/client/mechanismy/${slug}/index.html`, root), "utf8");
    assert.ok(html.includes(`<h1>${title}</h1>`), "Wrong detail title " + slug);
    // Téma bez plného článku. Zveřejněné články hlídá tests/mechanismy.test.mjs.
    if (!html.includes('<article class="article-layout">')) {
      assert.match(html, /Co musí toto vysvětlení objasnit/);
      assert.match(html, /<section class="mechanism-detail-evidence"[^>]*>[\s\S]*<p>[^<]+<\/p><\/section>/);
    }
    assert.ok(hasArticleLink(html, "/mechanismy"), "Missing catalogue return " + slug);
  }
  for (const slug of ["vznik-tani-a-pohyb-morskeho-ledu", "vznik-a-zanik-snehove-pokryvky-na-sousi"]) {
    assert.ok(hasArticleLink(legacy, `/mechanismy/${slug}`), "Missing split destination " + slug);
  }
  assert.match(catalogue, /Jak oblaka zesilují nebo tlumí oteplování\?/);
  assert.match(catalogue, /Jak úbytek sněhu a ledu mění příjem sluneční energie\?/);
  assert.match(catalogue, /Jak změny vodní páry ovlivňují oteplování\?/);
  assert.match(catalogue, /Proč se objem mořské vody mění s teplotou a slaností\?/);
  assert.match(catalogue, /Proč se za loděmi a továrnami mění jas oblaků\?/);
  assert.ok(!hasArticleLink(catalogue, "/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu"));
  // Stará adresa je jen ukazatel na dva články: bez data a pořadových čísel, neindexuje se a není v mapě webu.
  assert.match(legacy, /Téma je rozdělené do dvou samostatných článků\./);
  const legacyMain = legacy.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.doesNotMatch(legacyMain, /class="page-lead__meta"|<h2\b[^>]*>Samostatná témata|>0[12]<\/span>/);
  assert.match(legacy, /<meta name="robots" content="noindex, follow"/);
  assert.match(legacy, /<link rel="canonical" href="https:\/\/klimatologie\.eu\/mechanismy\/"/);
  assert.ok(!sitemap.includes("/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/"));
});

test("publishes the global warming projection with the assessed IPCC periods, intervals and sources", async () => {
  const site = new URL("dist/client/", root);
  const page = await readFile(new URL("projekce/globalni-otepleni/index.html", site), "utf8");
  const body = page.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Projection 01 must contain the full article");
  const date = page.match(/<time dateTime="(\d{4}-\d{2}-\d{2})">([^<]+)<\/time>/i);
  assert.ok(date, "The projection shows its revision date");
  assert.equal(date[2], new Date(date[1]).toLocaleDateString("cs-CZ", { dateStyle: "long", timeZone: "UTC" }));
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(body, /<h2 id="pet-scenaru">/);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  assert.ok(body.includes('href="/media/projekce/globalni-otepleni/data.json"'));
  assert.ok(body.includes('href="/media/projekce/globalni-otepleni/graf.py"'));
  assert.doesNotMatch(page, /citation--missing|chybějící zdroj/);

  const assets = new URL("media/projekce/globalni-otepleni/", site);
  const data = JSON.parse(await readFile(new URL("data.json", assets), "utf8"));
  assert.equal(data.reference, "1850–1900");
  const { periods } = data.assessed;
  assert.deepEqual(Object.keys(data.scenarios).map(id => [id, periods["2041-2060"][id][0], periods["2081-2100"][id][0]]), [
    ["SSP1-1.9", 1.6, 1.4], ["SSP1-2.6", 1.7, 1.8], ["SSP2-4.5", 2.0, 2.7],
    ["SSP3-7.0", 2.1, 3.6], ["SSP5-8.5", 2.4, 4.4],
  ]);
  const text = body.replace(/<[^>]+>/g, "");
  const number = value => value.toFixed(1).replace(".", ",");
  const graphic = await readFile(new URL("odhad.svg", assets), "utf8");
  for (const id of Object.keys(data.scenarios)) {
    assert.ok(graphic.includes(id));
    for (const values of Object.values(periods)) {
      const [best, low, high] = values[id];
      assert.ok(text.includes(`${number(best)}(${number(low)}–${number(high)})`));
    }
    assert.ok(graphic.includes(`>${number(periods["2081-2100"][id][0])}</text>`));
  }
  const words = part => part.replace(/<[^>]+>/g, " ").split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
  assert.ok(words(body) >= 4000, "A projection article has at least 4,000 words");
  const details = [...body.matchAll(/<details[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4);
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && words(uncertainty) <= 600);
  assert.ok(!text.includes(";"));
  for (const [, href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const file = path.startsWith("media/") ? path : path.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL(file, site), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("publishes the global warming figures with reproducible data behind each of them", async () => {
  const site = new URL("dist/client/", root);
  const assets = new URL("media/projekce/globalni-otepleni/", site);
  const page = await readFile(new URL("projekce/globalni-otepleni/index.html", site), "utf8");
  const csv = async name => (await readFile(new URL(name, assets), "utf8"))
    .trimEnd().split(/\r?\n/).slice(1).map(row => row.split(","));
  const lines = { prubeh: 5, cmip7: 7 };
  for (const name of ["odhad", "vypocet", "modely", "prubeh", "trend", "studie", "evropa", "cmip7"]) {
    assert.ok(page.includes(`src="/media/projekce/globalni-otepleni/${name}.svg"`), name);
    const svg = await readFile(new URL(name + ".svg", assets), "utf8");
    assert.match(svg, /<title>[^<]+<\/title>/);
    assert.match(svg, /<desc>[^<]+<\/desc>/);
    if (lines[name]) assert.equal((svg.match(/<polyline\b/g) ?? []).length, lines[name]);
  }
  for (const name of ["prubeh-ipcc.csv", "modely-ssp245.csv", "atlas-modely.csv", "scenare-cmip7.json", "atlas.py", "prubehy.py"]) {
    assert.ok(page.includes(`href="/media/projekce/globalni-otepleni/${name}"`), name);
  }
  const assessed = await csv("prubeh-ipcc.csv");
  const scenarios = new Set(assessed.map(row => row[0]));
  assert.equal(scenarios.size, 5);
  for (const id of scenarios) {
    const selected = assessed.filter(row => row[0] === id);
    assert.equal(selected.length, 85);
    selected.forEach(([, year, lower, central, upper], i) => {
      assert.equal(+year, 2015 + i);
      assert.ok(+lower <= +central && +central <= +upper);
    });
  }
  const modelRows = await csv("modely-ssp245.csv");
  const models = new Set(modelRows.map(row => row[0]));
  assert.equal(models.size, 32);
  for (const id of models) {
    const series = modelRows.filter(row => row[0] === id);
    const years = [...Array.from({ length: 51 }, (_, i) => 1850 + i), ...Array.from({ length: 151 }, (_, i) => 1950 + i)];
    assert.deepEqual(series.map(row => +row[2]), years);
    const average = rows => rows.reduce((sum, row) => sum + Number(row[3]), 0) / rows.length;
    assert.ok(Math.abs(average(series.slice(0, 51))) < 1e-6);
  }
  const regional = await csv("atlas-modely.csv");
  const count = (scenario, region) => regional
    .filter(row => row[0] === scenario && row[3] === region && row[4] === "2081-2100").length;
  assert.deepEqual(["SSP1-2.6", "SSP2-4.5", "SSP3-7.0", "SSP5-8.5"].map(id => [count(id, "world"), count(id, "WCE")]),
    [[30, 30], [32, 32], [28, 28], [31, 31]]);
  const median = values => {
    const sorted = [...values].sort((a, b) => a - b);
    const half = sorted.length / 2;
    return sorted.length % 2 ? sorted[Math.floor(half)] : (sorted[half - 1] + sorted[half]) / 2;
  };
  const late = region => regional
    .filter(row => row[0] === "SSP2-4.5" && row[3] === region && row[4] === "2081-2100").map(row => +row[5]);
  assert.deepEqual([median(late("world")), median(late("WCE"))].map(value => value.toFixed(1)), ["3.0", "3.4"]);

  const fair = JSON.parse(await readFile(new URL("scenare-cmip7.json", assets), "utf8"));
  assert.equal(fair.configurations, 841);
  assert.deepEqual(fair.scenarios.map(row => row.id), ["VL", "LN", "L", "ML", "M", "H", "HL"]);
  const last = fair.years.indexOf(2100);
  const high = fair.scenarios.find(row => row.id === "H");
  assert.deepEqual([high.p05[last], high.median[last], high.p95[last]].map(value => value.toFixed(1)), ["2.5", "3.5", "4.7"]);
});

test("the hot-day projection plots the ten-year threshold and uses the published CEDA percentiles", async () => {
  const site = new URL("dist/client/", root);
  const slug = "cetnost-mimoradne-horkych-dnu";
  const asset = name => new URL(`media/projekce/${slug}/${name}`, site);
  const [html, csv, json, graphic] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    readFile(asset("TXx_freq_change_10_year_event.csv"), "utf8"),
    readFile(asset("cetnost.json"), "utf8"),
    readFile(asset("cetnost-vedra.svg"), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  const data = JSON.parse(json);
  assert.equal(data.reference, "1850–1900");
  assert.equal(data.baselineYearsPerDecade, 1);
  const [header, ...rows] = csv.trim().split(/\r?\n/);
  assert.equal(header, "warming_level,50th,17th,83th,5th,95th,");
  const expected = rows.map(row => {
    const [warming, median, , , low, high] = row.split(",").map(Number);
    return { warming, median, low, high };
  });
  assert.deepEqual(data.levels, expected);
  assert.deepEqual(expected.map(row => row.warming), [1, 1.5, 2, 3, 4]);
  assert.deepEqual(expected.find(row => row.warming === 2), { warming: 2, median: 5.57, low: 3.77, high: 6.03 });
  assert.equal((graphic.match(/<circle\b/g) ?? []).length, expected.length + 1);
  assert.ok(body.includes(`/media/projekce/${slug}/cetnost-vedra.svg`));
  assert.ok(body.includes(`/media/projekce/${slug}/TXx_freq_change_10_year_event.csv`));
  const visibleText = body.replace(/<[^>]+>/g, "");
  const format = value => value.toFixed(2).replace(".", ",");
  for (const row of expected) {
    assert.ok(visibleText.includes(`${format(row.median)}${format(row.low)}–${format(row.high)}`));
    assert.ok(graphic.includes(`>${row.median.toFixed(1).replace(".", ",")}</text>`));
  }
  // Standard článku o projekci: rozsah, stavba, grafy s daty a skriptem, rozbor nejistot.
  const figures = ["cetnost-vedra", "intenzita", "vzacnost", "vypocet", "srovnani-studii", "zapadni-evropa"];
  const [script, values, study, ...graphics] = await Promise.all([
    readFile(asset("graf.py"), "utf8"), readFile(asset("hodnoty.json"), "utf8"), readFile(asset("data.json"), "utf8"),
    ...figures.map(name => readFile(asset(`${name}.svg`), "utf8")),
  ]);
  assert.ok(script.includes("data.json"));
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  const published = JSON.parse(values);
  assert.deepEqual(published.intensity10.map(row => row.median), [1.15, 1.88, 2.6, 3.91, 5.11]);
  assert.deepEqual(published.frequency50.map(row => row.median), [4.81, 8.64, 13.92, 27.4, 39.19]);
  for (const value of ["1,1", "1,9", "2,6", "3,9", "5,1"]) assert.ok(graphics[1].includes(`>${value}</text>`), value);
  const extra = JSON.parse(study);
  assert.deepEqual(extra.rarity.rows.map(row => [row.returnPeriod, row.ratio]), [[10, 3], [20, 4.43], [50, 5.4], [50, 6.17]]);
  assert.deepEqual([extra.westernEurope.total.simulations, extra.westernEurope.total.aboveObserved], [273, 4]);
  assert.deepEqual(extra.timing.rows.map(row => row["2"]), [2053, 2046, 2040]);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  assert.doesNotMatch(visibleText, /;/);
  const words = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && words(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = words(body).length;
  const main = words(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(main >= 3200, `The main text has ${main} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["o 2 °C", "5,6 roku z deseti", "mezi 3,8 a 6,0", "1850–1900"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "cetnost", "kdy", "intenzita", "vzacnejsi", "oblasti", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the summer runoff projection follows the projection standard and shows the published values", async () => {
  const site = new URL("dist/client/", root);
  const slug = "letni-prutok";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["hlavni-vysledek", "vypocet", "snih-a-dest", "dve-varianty", "vyska", "urovne-otepleni", "srovnani-s-merenim"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"),
    asset("graf.py"),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const data = JSON.parse(json);
  assert.deepEqual(data.jenicek2021.snowByScenario2070to2099.SWEmaxChange_percent, { "RCP2.6": -29, "RCP8.5": -68 });
  assert.deepEqual(data.jenicek2021.setup.chainsByScenario, { "RCP2.6": 1, "RCP4.5": 10, "RCP8.5": 6 });
  assert.deepEqual(data.muelchi2021regime.summerChangeAllCatchments["RCP8.5"], { mean: -35, min: -59, max: -16 });
  assert.deepEqual(data.marx2018.rows.Alpine, { "1.5": 22.2, "2": 29.6, "3": 44.8 });
  assert.ok(script.includes("data.json"));
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["−29 %", "−68 %", "−6 %", "−35 %"]) assert.ok(graphics[0].includes(`>${value}</text>`), value);
  for (const id of ["DOI_10_1016_j_ejrh_2021_100899", "DOI_10_5194_hess_24_3475_2020", "DOI_10_5194_hess_20_859_2016",
    "DOI_10_3390_w12123575", "DOI_10_5194_hess_25_3071_2021", "DOI_10_5194_hess_25_3577_2021",
    "DOC_Weingartner_Schwanbeck_2020_Niedrigwasser", "DOI_10_5194_hess_22_1017_2018"]) {
    assert.ok(body.includes(id), id);
  }
});

test("the snow season projection follows the projection standard and shows published and computed values", async () => {
  const site = new URL("dist/client/", root);
  const slug = "snih-v-ceskych-horach";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["hlavni-vysledek", "vypocet", "mereni", "mesice", "vyska", "prubeh", "srovnani-s-merenim", "srovnani-studii"];
  const [html, json, computed, script, calculation, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"),
    asset("vypocty.json"),
    asset("graf.py"),
    asset("vypocet.py"),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const data = JSON.parse(json);
  assert.deepEqual(data.jenicek2021.snowDaysChange, { "RCP2.6": -22, "RCP8.5": -82, source: "oddíl 3.1" });
  assert.deepEqual(data.jenicek2021.boundaryChains.snowPoorDry.snowDays, [131, 39]);
  const own = JSON.parse(computed);
  assert.deepEqual(own.dny.borderUplands["600-1000"].rcp85["2071to2100"].change_days, { mean: -47, min: -57, max: -31, n: 23 });
  assert.equal(own.stanice.average.trend.perDecade, -5.8);
  assert.equal(own.crocus.change_percent.RCP85["2070to2099"].all.mean, -67);
  assert.ok(script.includes("data.json") && script.includes("vypocty.json") && calculation.includes("10.5281/zenodo.6489002"));
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["−22", "−82", "−14", "−47"]) assert.ok(graphics[0].includes(`>${value}</text>`), value);
  for (const id of ["DOI_10_1016_j_ejrh_2021_100899", "DATA_Projekce_Snehova_Sezona_2026", "DOI_10_5281_zenodo_5109574",
    "DOI_10_5194_tc_15_1343_2021", "DOC_Nedelcev_2026_Disertace", "DOI_10_1007_s00704_019_02770_7",
    "DOI_10_1007_s10584_016_1806_y", "DOI_10_1038_s41467_018_03629_7", "DOI_10_5194_hess_26_3037_2022",
    "DOI_10_5281_zenodo_6489002", "DOI_10_5194_tc_17_567_2023", "DOI_10_1016_j_cliser_2021_100215",
    "DOI_10_5281_zenodo_15190216", "DOI_10_5194_tc_17_3617_2023", "DOI_10_3390_atmos11010046", "DOI_10_5194_tc_11_517_2017"]) {
    assert.ok(body.includes(id), id);
  }
});

test("the heaviest day projection follows the projection standard and shows the CMIP6 values", async () => {
  const site = new URL("dist/client/", root);
  const slug = "nejdestivejsi-den";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["vypocet", "hlavni-vysledek", "scenare", "prumer-a-extrem", "cetnost", "oblasti", "srovnani-s-merenim"];
  const [html, json, script, models, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"),
    asset("graf.py"),
    asset("rx1day-modely.csv"),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const data = JSON.parse(json);
  assert.deepEqual(data.cmip6.rx1day.publishedMedianWCE["2.0"], 9.51);
  assert.deepEqual(data.kharin2018.rows[0], { region: "Střední Evropa (SREX 12)", r20_15: 1.18, r20_20: 1.37, r50_15: 1.2, r50_20: 1.44 });
  assert.ok(models.includes("WCE,West&Central-Europe,MPI-ESM1-2-LR,r1i1p1f1,ssp245,day,gn,pr,7.85,8.95,,"));
  assert.ok(script.includes("data.json") && script.includes("rx1day-modely.csv"));
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["+7,5 %", "+9,5 %", "+13,8 %", "+18,4 %"]) assert.ok(graphics[1].includes(`>${value}</text>`), value);
  for (const id of ["DOI_10_5281_zenodo_4603427", "DOI_10_1002_2018EF000813", "DOI_10_1175_JCLI_D_19_1013_1",
    "DOI_10_1016_j_wace_2020_100266", "DOI_10_1175_JCLI_D_19_0892_1", "DOI_10_1038_s41598_019_52277_4",
    "DOI_10_1038_nclimate3287", "DOI_10_1155_2014_943487", "DOI_10_1029_2022JD037845"]) {
    assert.ok(body.includes(id), id);
  }
});

test("the tropical Pacific projection follows the projection standard and shows the computed values", async () => {
  const site = new URL("dist/client/", root);
  const slug = "pacificke-pasaty";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["oblasti", "mereni", "vypocet", "hlavni-vysledek", "prubeh", "podel-rovniku", "kolisani", "kolisani-v-case",
    "vydatne-zimy", "stredni-evropa", "srovnani-s-merenim", "srovnavana-obdobi"];
  const downloads = ["data.json", "modely.csv", "prubehy.csv", "profil.csv", "urovne.csv", "mereni.csv", "listopady.csv",
    "stazeni.py", "vypocet.py", "graf.py"];
  const [html, ...assets] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    ...downloads.map(asset),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const graphics = assets.slice(downloads.length);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  const text = markup => markup.replace(/<[^>]*>/g, " ").replace(/&[^;\s]+;/g, " ");
  const words = markup => text(markup).split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
  assert.doesNotMatch(text(body), /;/);
  assert.ok(words(body) >= 4000, String(words(body)));
  assert.ok(words(body.replace(/<details[\s\S]*?<\/details>/g, "").replace(/<(figure|table)[\s\S]*?<\/\1>/g, "")) >= 3200);
  const uncertainty = body.match(/<details class="method-details"><summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && words(uncertainty) <= 600, "The uncertainty section stays within 600 words");
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const name of downloads) assert.ok(body.includes(`href="/media/projekce/${slug}/${name}"`), name);

  const rows = csv => csv.trimEnd().split("\n").slice(1).map(row => row.split(","));
  const median = values => {
    const sorted = values.toSorted((a, b) => a - b);
    const middle = sorted.length >> 1;
    return sorted.length % 2 ? sorted[middle] : (sorted[middle - 1] + sorted[middle]) / 2;
  };
  const middle = rows(assets[1]).filter(row => row[2] === "ssp245");
  assert.equal(middle.length, 43);
  assert.equal(median(middle.map(row => Number(row[5]))).toFixed(2), "-0.36");
  assert.ok(middle.every(row => Number(row[7]) < 0), "The pressure gradient weakens in every model");
  assert.equal(median(middle.filter(row => row[16]).map(row => Number(row[16]))).toFixed(0), "42");
  const trend = csv => {
    const points = rows(csv).map(row => [Number(row[0]), Number(row[1])]);
    const mean = index => points.reduce((sum, point) => sum + point[index], 0) / points.length;
    const [year, value] = [mean(0), mean(1)];
    return 10 * points.reduce((sum, [x, y]) => sum + (x - year) * (y - value), 0) / points.reduce((sum, [x]) => sum + (x - year) ** 2, 0);
  };
  const measured = trend(assets[5]);
  assert.equal(measured.toFixed(2), "0.13");
  assert.ok(middle.every(row => Number(row[20]) < measured), "No model reproduces the measured trend");
});

test("the precipitation pattern projection follows the projection standard and shows the computed values", async () => {
  const site = new URL("dist/client/", root);
  const slug = "rozlozeni-srazek";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["mapa-2c", "oblasti", "vypocet", "procenta-a-milimetry", "mapa-4c", "podil-plochy", "scenare", "mapa-sezony", "cesko", "srovnani-s-merenim", "generace-modelu"];
  const downloads = ["oblasti-modely.csv", "cesko-modely.csv", "trendy.csv", "oblasti.py", "mapy.py", "trendy.py", "graf.py"];
  const [html, ...assets] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    ...downloads.map(asset),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const graphics = assets.slice(downloads.length);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  const text = markup => markup.replace(/<[^>]*>/g, " ").replace(/&[^;\s]+;/g, " ");
  const words = markup => text(markup).split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
  assert.doesNotMatch(text(body), /;/);
  assert.ok(words(body) >= 4000, String(words(body)));
  assert.ok(words(body.replace(/<details[\s\S]*?<\/details>/g, "").replace(/<(figure|table)[\s\S]*?<\/\1>/g, "")) >= 3200);
  const uncertainty = body.match(/<details class="method-details"><summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && words(uncertainty) <= 600, String(uncertainty && words(uncertainty)));
  for (const [, id] of body.matchAll(/href="#([^"]+)"/g)) assert.ok(body.includes(`id="${id}"`), id);
  for (const name of [...downloads, "mapy.csv.gz"]) assert.ok(body.includes(`href="/media/projekce/${slug}/${name}"`), name);
  assert.ok((await readFile(new URL(`media/projekce/${slug}/mapy.csv.gz`, site))).length > 0);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  // Mediány při 2 °C přepočítané z publikovaného souboru modelů musí odpovídat grafu i tabulce v článku.
  const [header, ...rows] = assets[0].split("\n").filter(line => line && !line.startsWith("#")).map(line => line.split(","));
  const at = name => header.indexOf(name);
  const selected = rows.filter(row => row[at("gen")] === "CMIP6" && row[at("season")] === "rok" && row[at("what")] === "2.0");
  assert.equal(selected.length, 108);
  assert.equal(new Set(selected.map(row => row[at("model")])).size, 34);
  for (const [region, expected] of [["ARO", 25], ["MED", -9.5], ["NEU", 7.8], ["WCE", 3.3]]) {
    const values = selected.map(row => Number(row[at(region)])).sort((a, b) => a - b);
    const median = (values[53] + values[54]) / 2;
    assert.ok(Math.abs(median - expected) < 0.06, `${region}: ${median}`);
    const label = `${expected < 0 ? "−" : "+"}${Math.abs(expected).toFixed(1).replace(".", ",")}`;
    assert.ok(graphics[1].includes(`>${label}</text>`) && body.includes(`<td>${label}</td>`), label);
  }
  for (const id of ["DOI_10_1038_s41597_022_01739_y", "DOI_10_1038_s41467_023_44513_3", "DOI_10_3389_feart_2022_1018661",
    "DOI_10_1175_JCLI_D_17_0672_1", "DOI_10_1038_s41586_024_08576_6", "DOI_10_1175_JCLI_D_19_0910_1",
    "DOI_10_1175_JCLI_D_15_0369_1", "DOI_10_1029_2022JD037845", "DOI_10_5194_esd_11_491_2020"]) {
    assert.ok(body.includes(id), id);
  }
});

test("the ocean pH projection follows the projection standard and shows the computed scenario means", async () => {
  const site = new URL("dist/client/", root);
  const slug = "okyselovani-oceanu";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["hlavni-vysledek", "vypocet", "co2-a-ph", "prubeh", "mapa", "oblasti", "po-roce-2100", "evropska-more",
    "srovnani-s-merenim", "stanice", "srovnani-studii", "emise-a-koncentrace"];
  const [html, json, script, series, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"),
    asset("graf.py"),
    asset("ph-modely.csv"),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  const text = markup => markup.replace(/<[^>]*>/g, " ").replace(/&[^;\s]+;/g, " ");
  const words = markup => text(markup).split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.doesNotMatch(text(body), /;/);
  assert.ok(words(body) >= 4000, String(words(body)));
  assert.ok(words(body.replace(/<details[\s\S]*?<\/details>/g, "").replace(/<(figure|table)[\s\S]*?<\/\1>/g, "")) >= 3200);
  const uncertainty = body.match(/<details class="method-details"><summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && words(uncertainty) <= 600, String(uncertainty && words(uncertainty)));
  for (const [, id] of body.matchAll(/href="#([^"]+)"/g)) assert.ok(body.includes(`id="${id}"`), id);
  const lead = text(body.match(/<p id="odpoved"[\s\S]*?<\/p>/)[0]).replace(/\s+/g, " ");
  for (const value of ["2080–2099", "1870–1899", "o 0,16", "o 0,26", "o 0,44", "0,02"]) assert.ok(lead.includes(value), value);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["−0,12", "−0,16", "−0,26", "−0,36", "−0,44"]) assert.ok(graphics[0].includes(`>${value}</text>`), value);
  assert.deepEqual(JSON.parse(json).kwiatkowski2020.CMIP6, { ssp126: [-0.16, 0.002], ssp245: [-0.26, 0.003], ssp370: [-0.35, 0.003], ssp585: [-0.44, 0.005] });
  assert.ok(script.includes("data.json") && script.includes("ph-modely.csv"));
  // Hlavní čísla článku musí vyjít přímo ze zveřejněných dat.
  const rows = series.trim().split("\n").slice(1).map(line => line.split(","));
  const average = (model, scenario, from, to) => {
    const values = rows.filter(([m, s, year]) => m === model && s === scenario && +year >= from && +year <= to).map(row => +row[3]);
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  };
  const models = [...new Set(rows.filter(([, s]) => s === "ssp245").map(([m]) => m))];
  assert.equal(models.length, 14);
  for (const [scenario, expected] of [["ssp126", -0.16], ["ssp245", -0.26], ["ssp370", -0.36], ["ssp585", -0.44]]) {
    const changes = models.map(model => average(model, scenario, 2080, 2099) - average(model, "historical", 1870, 1899));
    assert.ok(Math.abs(changes.reduce((sum, value) => sum + value, 0) / 14 - expected) <= 0.005, scenario);
    assert.ok(Math.max(...changes) - Math.min(...changes) < 0.02, scenario);
  }
});

test("the zero emissions projection follows the projection standard and shows the published model results", async () => {
  const site = new URL("dist/client/", root);
  const slug = "teplota-po-zastaveni-emisi-co2";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["co2-a-teplo", "vypocet", "hlavni-vysledek", "prubeh", "mnozstvi", "staleti", "vsechny-emise",
    "stredni-evropa", "srovnani-s-merenim", "srovnani-studii"];
  const [html, json, script, calculation, europe, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    ...["data.json", "graf.py", "vypocet.py", "evropa.py"].map(asset),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const { zecmip, flat10mip, fair } = JSON.parse(json);
  const published = zecmip["1000"].models.map(model => model.table5_zec50);
  assert.equal(published.length, 18);
  assert.equal(Math.min(...published), -0.36);
  assert.equal(Math.max(...published), 0.29);
  assert.equal((published.reduce((sum, value) => sum + value, 0) / 18).toFixed(2), "-0.07");
  // Vlastní přepočet z časových průběhů musí souhlasit s publikovanou tabulkou.
  for (const model of zecmip["1000"].models) assert.ok(Math.abs(model.zec50 - model.table5_zec50) < 0.03, model.model);
  assert.equal(flat10mip.models.length, 10);
  assert.equal(fair.configs, 841);
  assert.ok(script.includes("data.json") && calculation.includes("evropa.json") && europe.includes("evropa.json"));
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["+0,29", "+0,28", "−0,33", "−0,36"]) assert.ok(graphics[2].includes(`>${value}</text>`), value);
  const cited = new Set([...body.matchAll(/href="\/zdroje\/?#([^"]+)"/g)].map(match => match[1]));
  const evidence = html.match(/<section\b[^>]*aria-labelledby="podklady"[^>]*>([\s\S]*?)<\/section>/)?.[1];
  assert.ok(evidence);
  const listed = new Set([...evidence.matchAll(/href="\/zdroje\/?#([^"]+)"/g)].map(match => match[1]));
  assert.ok(cited.size > 15);
  assert.deepEqual([...cited].sort(), [...listed].sort());
});

test("the airborne fraction projection follows the projection standard and shows the computed scenario shares", async () => {
  const site = new URL("dist/client/", root);
  const slug = "podil-co2-v-atmosfere";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["hlavni-vysledek", "mereni", "jednorazovy-prisun", "vypocet", "souse-a-ocean", "prubeh", "budouci-emise",
    "po-roce-2100", "ceske-lesy", "srovnani-s-merenim", "starsi-projekce", "srovnani-studii"];
  const [html, json, computed, series, scenarios, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    ...["data.json", "podil.json", "modely-rocne.csv", "scenare.csv", "graf.py"].map(asset),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  const text = markup => markup.replace(/<[^>]*>/g, " ").replace(/&[^;\s]+;/g, " ");
  const words = markup => text(markup).split(/\s+/).filter(word => /[\p{L}\p{N}]/u.test(word)).length;
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.doesNotMatch(text(body), /;/);
  assert.ok(words(body) >= 4000, String(words(body)));
  assert.ok(words(body.replace(/<details[\s\S]*?<\/details>/g, "").replace(/<(figure|table)[\s\S]*?<\/\1>/g, "")) >= 3200);
  const uncertainty = body.match(/<details class="method-details"><summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && words(uncertainty) <= 600, String(uncertainty && words(uncertainty)));
  const lead = text(body.match(/<p id="odpoved"[\s\S]*?<\/p>/)[0]).replace(/\s+/g, " ");
  for (const value of ["1850", "2100", "35 %", "47 %", "63 %", "šest procentních bodů"]) assert.ok(lead.includes(value), value);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["30 %", "35 %", "47 %", "56 %", "63 %"]) assert.ok(graphics[0].includes(`>${value}</text>`), value);
  for (const name of ["data.json", "podil.json", "graf.py", "modely.py", "vstupy.py", "podil.py", "modely-rocne.csv", "scenare.csv", "mereni.csv"]) {
    assert.ok(body.includes(`href="/media/projekce/${slug}/${name}"`), name);
  }
  assert.ok(script.includes("data.json") && script.includes("podil.json"));
  // Hlavní čísla článku musí vyjít přímo ze zveřejněných dat.
  const published = JSON.parse(json).allocation2100.rows;
  const result = JSON.parse(computed).scenare;
  const rows = series.trim().split("\n").slice(1).map(line => line.split(","));
  const inputs = scenarios.trim().split("\n").slice(1).map(line => line.split(","));
  const sum = values => values.reduce((total, value) => total + value, 0);
  for (const [scenario, code, mean] of [["ssp126", "SSP1-2.6", 36.3], ["ssp245", "SSP2-4.5", 47.9], ["ssp370", "SSP3-7.0", 57.8], ["ssp585", "SSP5-8.5", 64.0]]) {
    const forcing = inputs.filter(([name]) => name === scenario);
    const landUse = sum(forcing.map(row => +row[3]));
    const air = 2.124 * (+forcing.find(row => row[1] === "2100")[4] - 284.317);
    const names = [...new Set(rows.filter(row => row[1] === scenario && row[2] === "oceán").map(row => row[0]))];
    const shares = names.map(model => {
      const uptake = sink => {
        const flux = rows.filter(row => row[0] === model && row[2] === sink);
        const control = flux.filter(row => row[1] === "piControl").map(row => +row[4]);
        const years = flux.filter(row => row[1] === "historical" || row[1] === scenario).map(row => +row[4]);
        return sum(years) - years.length * sum(control) / control.length;
      };
      return 100 * air / (air + uptake("oceán") + uptake("souš") + landUse);
    });
    assert.ok(Math.abs(sum(shares) / shares.length - mean) < 0.1, `${scenario}: ${sum(shares) / shares.length}`);
    assert.equal(result[scenario].souhrn["1850-2100"].ovzdusi.mean, mean);
    const reference = published.find(row => row.scenario === code).atmosphere;
    assert.ok(shares.every(share => Math.abs(share - reference) <= (code === "SSP3-7.0" ? 7 : 6)), code);
  }
});

test("the soil moisture projection follows the projection standard and shows the published land fractions", async () => {
  const site = new URL("dist/client/", root);
  const slug = "sucho-a-pudni-vlhkost";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["plocha-vysychani", "vypocet", "intenzita", "druha-studie", "evropa-trvani", "evropa-urovne", "cesko", "srovnani-s-merenim"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"),
    asset("graf.py"),
    ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(body, /<figure\b[^>]*\bid="graf"/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  const data = JSON.parse(json);
  assert.deepEqual(data.cook.areaByVariable.rows.map(row => row[2]), [25.1, 58.1, 43.4, 35.5, 32.3]);
  assert.deepEqual(data.cook.surfaceSoilMoistureByScenario.values, { "SSP1-2.6": 47.7, "SSP3-7.0": 58.1, "SSP5-8.5": 62.1 });
  assert.deepEqual(data.lindenlaub.extremeArea.rows.map(row => row.high), [10, 20, 40]);
  assert.deepEqual(data.samaniego.monthsPerYear.rows.Mediterranean, [2.1, 3.2, 3.7, 5.6]);
  assert.deepEqual(data.trnka.observedAndProjected1956to2080.rows.map(row => row["Jul–Sep"][0]), [0.89, 0.72, 0.83]);
  assert.ok(script.includes("data.json"));
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const [, , value] of data.cook.areaByVariable.rows) {
    assert.ok(graphics[0].includes(`>${value.toFixed(1).replace(".", ",")}</text>`), String(value));
  }
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  for (const id of ["DOI_10_1029_2019EF001461", "DOI_10_5194_esd_17_81_2026", "DOI_10_1038_s41598_019_41196_z",
    "DOI_10_1029_2021EF002394", "DOI_10_1038_s41558_018_0138_5", "DOI_10_1016_j_agwat_2022_107460", "DOI_10_1073_pnas_1604581113",
    "DOI_10_1038_s41598_020_68872_9", "DOI_10_3390_atmos12070913"]) {
    assert.ok(body.includes(`/zdroje/#${id}`), id);
  }
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const words = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && words(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = words(body).length;
  const main = words(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(main >= 3200, `The main text has ${main} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["13 klimatických modelů", "58 % souše", "čtvrtině souše"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "plocha", "intenzita", "oblasti", "extremni-sucho", "evropa", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    if (href.startsWith("/zdroje")) continue;
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the Atlantic circulation projection follows the projection standard with the RAPID constraint", async () => {
  const site = new URL("dist/client/", root);
  const slug = "atlanticka-cirkulace";
  const asset = name => new URL(`media/projekce/${slug}/${name}`, site);
  const figures = ["mereni", "vypocet", "hlavni-vysledek", "po-roce-2100", "cas-zvratu", "srovnani-s-merenim", "zuzeni"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    readFile(asset("data.json"), "utf8"),
    readFile(asset("graf.py"), "utf8"),
    ...figures.map(name => readFile(asset(`${name}.svg`), "utf8")),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json"));
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  const data = JSON.parse(json);
  assert.equal(data.measurements.rapidReference.mean, 17.4);
  assert.deepEqual(data.measurements.rapidPeriods.rows.map(row => row.mean), [18.8, 15.9, 16.3]);
  assert.deepEqual(data.projection.rows.map(row => [row.decline, row.declineLow, row.declineHigh, row.percent]), [[6, 2.5, 9, 34], [8, 6, 11, 45]]);
  assert.deepEqual(data.after2100.rows.map(row => [row.runs, row.shutdown]), [[9, 2], [14, 2], [5, 0], [9, 9]]);
  assert.equal(data.collapseThreshold.value, 6);
  for (const value of ["17,4", "11,4", "9,4", "8,4", "14,9", "6,4"]) assert.ok(graphics[2].replaceAll("\u00a0", " ").includes(`>${value}</text>`), value);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const words = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && words(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = words(body).length;
  const main = words(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(main >= 3200, `The main text has ${main} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["o 6 Sv", "o 8 Sv", "2091–2100", "2005–2014", "od 2,5 do 9 Sv", "od 6 do 11 Sv"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "co-vychazi", "po-roce-2100", "varovne-signaly", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    if (href.startsWith("/zdroje")) continue;
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
  for (const [, anchor] of body.matchAll(/href="#([-\w]+)"/g)) assert.ok(body.includes(`id="${anchor}"`), anchor);
});

test("the ocean heat projection follows the projection standard and shows the published scenario values", async () => {
  const site = new URL("dist/client/", root);
  const slug = "ohrev-svetoveho-oceanu";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["vypocet", "zuzeni", "hlavni-vysledek", "prubeh", "mapa", "po-roce-2100", "stredozemni-more", "srovnani-s-merenim", "srovnani-studii"];
  const [html, json, own, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"), asset("souhrn.json"), asset("graf.py"), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json"));
  const data = JSON.parse(json);
  assert.deepEqual(data.projection.rows.map(row => [row.scenario, row.constrained, row.constrainedCI, row.prior, row.priorCI]), [
    ["SSP1-2.6", 1244, 141, 1205, 163], ["SSP2-4.5", 1678, 129, 1528, 178], ["SSP3-7.0", 2193, 270, 1981, 308], ["SSP5-8.5", 2595, 208, 2273, 314],
  ]);
  const summary = JSON.parse(own);
  for (const [index, key] of ["ssp126", "ssp245", "ssp370", "ssp585"].entries()) {
    const { prior } = data.projection.rows[index];
    assert.ok(Math.abs(summary.scenarios[key].total2024_2100.median / prior - 1) < 0.03, `The recomputed ${key} median must agree with the published one`);
  }
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["1 244 ± 141", "1 678 ± 129", "2 193 ± 270", "2 595 ± 208", "396"]) assert.ok(graphics[2].includes(`>${value}</text>`), value);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  for (const file of ["graf.py", "vypocet.py", "modely.csv", "prubeh.csv", "prodlouzeni.csv", "mereni.csv", "mapa.csv", "souhrn.json"]) assert.ok(body.includes(`href="/media/projekce/${slug}/${file}"`), file);
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const mainText = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(mainText >= 3200, `The main text has ${mainText} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "").replaceAll("\u00a0", " ");
  for (const phrase of ["1 244 ± 141", "2 595 ± 208", "2024 až 2100", "1971 a 2018", "66 %"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "zuzeni", "co-vychazi", "prubeh", "kde", "po-roce-2100", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the glacier mass projection follows the projection standard", async () => {
  const site = new URL("dist/client/", root);
  const slug = "hmotnost-svetovych-ledovcu";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["vypocet", "hlavni-vysledek", "hladina", "tempo", "po-roce-2100", "stredni-evropa", "srovnani-s-merenim", "srovnani-studii"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"), asset("graf.py"), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json"));
  const data = JSON.parse(json);
  assert.deepEqual(data.warmingLevels.rows.map(row => [row.warming, row.seaLevelMm, row.seaLevelMmCI]), [[1.5, 90, 26], [2, 99, 31], [2.7, 115, 40], [3, 125, 39], [4, 154, 44]]);
  assert.deepEqual(data.scenarios.rows.map(row => [row.scenario, row.global, row.globalCI, row.centralEurope]), [["SSP1-2.6", 28, 9, 86], ["SSP2-4.5", 32, 12, 95], ["SSP5-8.5", 44, 20, 100]]);
  assert.deepEqual(data.longTerm.rows.map(row => row.loss), [39, 47, 63, 76, 77, 86, 91]);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["26 ± 6", "41 ± 11", "28 ± 9", "32 ± 12", "44 ± 20"]) assert.ok(graphics[1].includes(`>${value}</text>`), value);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const mainText = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(mainText >= 3200, `The main text has ${mainText} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["26 ± 6 %", "41 ± 11 %", "1,5 °C", "1850–1900", "2015"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "svet", "prubeh", "po-roce-2100", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the sea level projection follows the projection standard", async () => {
  const site = new URL("dist/client/", root);
  const slug = "vzestup-hladiny";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["hlavni-vysledek", "vypocet", "prubeh", "slozky", "zpusoby-vypoctu", "po-roce-2150", "pristavy", "srovnani-s-merenim", "srovnani-studii"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"), asset("graf.py"), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json"));
  const data = JSON.parse(json);
  const in2150 = scenario => {
    const { p17, p50, p83 } = data.ar6.mediumConfidence[scenario].at(-1);
    return [p17, p50, p83];
  };
  assert.deepEqual(["ssp126", "ssp245", "ssp585"].map(in2150), [[46.3, 68.4, 101.4], [66.4, 92.7, 133.2], [98.4, 133.2, 189.3]]);
  for (const scenario of ["ssp126", "ssp245", "ssp585"]) {
    const [low, middle, high] = in2150(scenario);
    const { "1f": a, "2f": b } = data.workflows2150[scenario];
    assert.equal(Math.min(a.p17, b.p17), low, scenario);
    assert.equal(Math.max(a.p83, b.p83), high, scenario);
    assert.ok(Math.abs((a.p50 + b.p50) / 2 - middle) <= 0.1, scenario);
  }
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["68 cm (46 až 101)", "93 cm (66 až 133)", "133 cm (98 až 189)"]) assert.ok(graphics[0].includes(`>${value}</text>`), value);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const mainText = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(mainText >= 3200, `The main text has ${mainText} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["68 cm", "46 až 101 cm", "133 cm", "98 až 189 cm", "1995–2014", "2150"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "svet", "prubeh", "slozky", "antarktida", "po-roce-2150", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the permafrost carbon projection follows the projection standard", async () => {
  const site = new URL("dist/client/", root);
  const slug = "permafrost-a-uhlik";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["vypocet", "hlavni-vysledek", "zasoba", "otepleni", "po-roce-2100", "nahle-rozmrzani", "bilance", "hluboky-uhlik", "evropa", "srovnani-s-merenim", "srovnani-studii"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"), asset("graf.py"), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json"));
  const data = JSON.parse(json);
  const inYear = year => data.release.rows.map(row => {
    const value = row.values.find(item => item.year === year);
    return [row.scenario, value.median, value.low, value.high];
  });
  assert.deepEqual(inYear(2100), [["RCP2.6", 36, 20, 58], ["RCP4.5", 54, 28, 92], ["RCP6.0", 60, 29, 101], ["RCP8.5", 87, 42, 141]]);
  assert.deepEqual(inYear(2300), [["RCP2.6", 64, 40, 98], ["RCP4.5", 155, 104, 216], ["RCP6.0", 193, 134, 270], ["RCP8.5", 228, 157, 313]]);
  assert.deepEqual(data.studies.rows.map(row => [row["RCP2.6"].median, row["RCP8.5"].median]), [[36, 87], [46, 75]]);
  assert.deepEqual(data.balance.rows.map(row => row.total.mean), [71, -208]);
  assert.deepEqual(data.deepCarbon.rows.map(row => [row.withoutDeep, row.withDeep]), [[87, 41], [65, -3], [42, -32]]);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["36", "54", "87"]) assert.ok(graphics[1].includes(`>${value}</text>`), value);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const mainText = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(mainText >= 3200, `The main text has ${mainText} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["36 miliard", "87 miliard", "mezi 20 a 58", "mezi 42 a 141", "do roku 2100", "nízkých emisích", "předprůmyslovou"]) assert.ok(first.replace(/\s+/g, " ").includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "uvolneni", "po-roce-2100", "rostliny", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the ice sheet projection follows the projection standard", async () => {
  const site = new URL("dist/client/", root);
  const slug = "ledove-prikrovy";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["vypocet", "prispevek-k-hladine", "rozptyl", "po-roce-2100", "mereni", "srovnani-studii"];
  const [html, json, mainJson, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"), asset("prispevek-k-hladine.json"), asset("graf.py"), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json"));
  const main = JSON.parse(mainJson);
  assert.deepEqual(main.greenland.rows.map(row => [row.scenario, row.mean, row.twoSigma, row.runs]), [["RCP2.6", 3.2, 1.7, 21], ["RCP8.5", 9, 5, 144]]);
  assert.deepEqual(main.antarctica.rows.map(row => [row.scenario, row.low, row.high]), [["RCP2.6", -1.4, 15.5], ["RCP8.5", -7.8, 30]]);
  const data = JSON.parse(json);
  assert.deepEqual(data.spread.rows.map(row => row.mm), [40, 36, 19]);
  assert.deepEqual(data.longTerm.greenland.rows.find(row => row.scenario === "RCP8.5")["2300"], [94, 374]);
  assert.equal(data.conversion.gigatonnesPerMillimetre, 360);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["3,2", "1,5", "4,9", "9,0", "4,0", "14,0", "−1,4", "15,5", "−7,8", "30,0"]) assert.ok(graphics[1].includes(`>${value}</text>`), value);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const mainText = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(mainText >= 3200, `The main text has ${mainText} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["9,0 ± 5,0 cm", "3,2 ± 1,7 cm", "30 cm", "od roku 2015"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "gronsko", "antarktida", "po-roce-2100", "rychlejsi-rozpad", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the carbon budget projection follows the projection standard", async () => {
  const site = new URL("dist/client/", root);
  const slug = "zbyvajici-uhlikovy-rozpocet";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["hlavni-vysledek", "vypusteno", "vypocet", "drahy", "ostatni-plyny", "odstraneni", "cesko", "srovnani-s-merenim", "starsi-odhady", "srovnani-studii"];
  const [html, json, annual, czechia, script, preparation, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    ...["data.json", "emise-a-otepleni.csv", "cesko-emise.csv", "graf.py", "priprava.py"].map(asset), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json") && preparation.includes("emise-a-otepleni.csv"));
  const data = JSON.parse(json);
  assert.deepEqual(data.main.probabilities, [10, 17, 33, 50, 67, 83, 90]);
  assert.deepEqual(data.main.limits["1.5"], [480, 340, 210, 130, 80, 30, 10]);
  assert.deepEqual(data.main.limits["2.0"], [2300, 1800, 1310, 1050, 860, 690, 600]);
  // Přepočet starších studií na začátek roku 2026 musí odpovídat součtu ročních emisí v témže souboru.
  const spent = from => Object.entries(data.emissionsFrom.annual).reduce((sum, [year, value]) => sum + (Number(year) >= from ? value : 0), 0);
  for (const [from, value] of Object.entries(data.emissionsFrom.toStartOf2026)) assert.ok(Math.abs(spent(Number(from)) - value) < 1, from);
  const row = (limit, name) => data.studies[limit].find(study => study.name.startsWith(name));
  for (const [limit, name, from, values] of [
    ["1.5", "Lamboll", 2023, [250, -200, 830]], ["2.0", "Lamboll", 2023, [1220, 600, 2240]], ["1.5", "Matthews", 2020, [440, 230, 670]],
    ["1.5", "Cox", 2020, [186, 69, 304].map(value => value * data.carbonToCO2)], ["2.0", "Cox", 2020, [422, 258, 586].map(value => value * data.carbonToCO2)],
  ]) ["value", "low", "high"].forEach((key, index) => assert.ok(Math.abs(values[index] - spent(from) - row(limit, name)[key]) <= 6, `${name} ${limit} ${key}`));
  const rows = annual.trim().split("\n").slice(1).map(line => line.split(",").map(Number));
  assert.deepEqual([rows.length, rows[0][0], rows.at(-1)[0]], [176, 1850, 2025]);
  const sum = rows.reduce((total, [, fossil, land]) => total + fossil + land, 0);
  assert.ok(Math.abs(sum - data.emitted.total) < 5 && Math.abs(sum - rows.at(-1)[3]) < 1);
  const czechEmissions = czechia.trim().split("\n").slice(1).map(line => line.split(",").map(Number));
  assert.equal(Math.round(czechEmissions.filter(([year]) => year >= 2023).reduce((total, [, value]) => total + value, 0)), data.czechia.emitted2023to2025);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["130", "320", "500", "680", "860", "1 050"]) assert.ok(graphics[0].includes(`>${value}</text>`), value);
  for (const name of ["data.json", "emise-a-otepleni.csv", "cesko-emise.csv", "graf.py"]) assert.ok(body.includes(`href="/media/projekce/${slug}/${name}"`), name);
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, ""), /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const main = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(main >= 3200, `The main text has ${main} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["130 miliard tun CO₂", "30 až 340", "1 050 miliard tun", "690 až 1 800", "1850–1900", "roku 2026"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "vysledek", "drahy", "ostatni-plyny", "prekroceni", "cesko", "srovnani-s-merenim", "starsi-odhady", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the European warming projection follows the projection standard", async () => {
  const site = new URL("dist/client/", root);
  const slug = "otepleni-evropy";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["vypocet", "odhad", "prubeh", "mapa", "oblasti", "cesko", "mereni", "studie"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("odhad.json"), asset("graf.py"), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("odhad.json"));
  const { warming, ratio, measured, global_since_1995_2014: world } = JSON.parse(json);
  assert.deepEqual(["SSP1-2.6", "SSP2-4.5", "SSP3-7.0", "SSP5-8.5"].map(id => warming[`evropa rok ${id} 2081-2100`]),
    [[2.6, 1.9, 3.7], [3.7, 2.8, 4.9], [5, 3.8, 6.4], [5.9, 4.4, 7.8]]);
  const byHand = measured["evropa rok"]["1995-2014"] + ratio["evropa rok SSP2-4.5 2081-2100"][0] * world["2081-2100"]["SSP2-4.5"][1];
  assert.ok(Math.abs(byHand - warming["evropa rok SSP2-4.5 2081-2100"][0]) < 0.1, "The medium estimate must match the hand calculation");
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["2,6", "3,7", "5,0", "5,9"]) assert.ok(graphics[1].includes(`>${value}</text>`), value);
  for (const file of ["odhad.json", "graf.py", "vypocet.py", "modely.py", "oblasti.py", "mereni.csv", "mapa.csv", "oblasti.csv", "modely-obdobi.csv"]) {
    assert.ok(body.includes(`href="/media/projekce/${slug}/${file}"`), file);
  }
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const mainText = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(mainText >= 3200, `The main text has ${mainText} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["3,7 °C", "2,8 a 4,9 °C", "2081–2100", "1850–1900", "středních emisích"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "co-vychazi", "prubeh", "kde", "rocni-doby", "amoc", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the Arctic September projection follows the projection standard", async () => {
  const site = new URL("dist/client/", root);
  const slug = "arkticke-zari";
  const asset = name => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const figures = ["prvni-zari", "vypocet", "otepleni-a-emise", "mesice", "trendy", "kolisani"];
  const [html, json, script, ...graphics] = await Promise.all([
    readFile(new URL(`projekce/${slug}/index.html`, site), "utf8"),
    asset("data.json"), asset("graf.py"), ...figures.map(name => asset(`${name}.svg`)),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The catalogue entry must display the full projection");
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.doesNotMatch(html, /citation--missing|chybějící zdroj/);
  assert.ok(script.includes("data.json"));
  const data = JSON.parse(json);
  assert.deepEqual(data.firstSeptember.bonan2021.rows.map(row => [row.scenario, row.raw, row.constrained, row.range]),
    [["SSP1-2.6", 2101, 2091, null], ["SSP2-4.5", 2064, 2051, [2040, 2062]], ["SSP5-8.5", 2057, 2046, [2036, 2056]]]);
  assert.deepEqual(data.internalVariability.rows.map(row => [row.runs, row.first, row.last]), [[15, 2043, 2058], [40, 2032, 2053]]);
  assert.deepEqual(data.thresholdConditions.warming.map(row => [row.runs, row.low, row.high]), [[243, 0.9, 3.2], [128, 1.3, 2.9]]);
  assert.deepEqual(data.trends.rows.map(row => [row.observed, row.models]), [[-7.8, -2.5], [-9.1, -4.3], [-17.9, -6.6]]);
  figures.forEach((name, index) => {
    assert.match(graphics[index], /<title>[^<]+<\/title>/, name);
    assert.match(graphics[index], /<desc>[^<]+<\/desc>/, name);
    assert.ok(body.includes(`src="/media/projekce/${slug}/${name}.svg"`), name);
  });
  for (const value of ["2046", "2051", "2091", "2057", "2064"]) assert.ok(graphics[0].includes(`>${value}</text>`), value);
  assert.ok(body.includes(`href="/media/projekce/${slug}/data.json"`));
  assert.ok(body.includes(`href="/media/projekce/${slug}/graf.py"`));
  const text = fragment => fragment.replace(/<[^>]+>/g, " ").trim().split(/\s+/);
  const visibleText = body.replace(/<[^>]+>/g, "");
  assert.doesNotMatch(visibleText, /;/);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(match => match[0]);
  assert.ok(details.length <= 4, "At most three collapsible parts besides the uncertainty analysis");
  const uncertainty = details.find(part => part.includes("Podrobný rozbor nejistot"));
  assert.ok(uncertainty && text(uncertainty).length <= 600, "The uncertainty analysis must stay within 600 words");
  const total = text(body).length;
  const main = text(details.reduce((rest, part) => rest.replace(part, ""), body)).length;
  assert.ok(total >= 4000, `The article has ${total} words, the standard requires 4000`);
  assert.ok(main >= 3200, `The main text has ${main} words, the standard requires 3200`);
  const first = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)?.[1].replace(/<[^>]+>/g, "");
  for (const phrase of ["pod milion km²", "před rokem 2050", "30. až 50. let", "3,3 milionu"]) assert.ok(first.includes(phrase), phrase);
  for (const id of ["vychozi-stav", "co-ridi", "vypocet", "kdy", "kolisani", "otepleni", "dalsi-mesice", "cesko", "srovnani-s-merenim", "rozdily-studii", "nejistoty", "shrnuti"]) assert.ok(body.includes(`id="${id}"`), id);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  for (const [, href] of body.matchAll(/href="(\/[^"]+#[-\w]+)"/g)) {
    const [path, anchor] = href.slice(1).split("#");
    const target = await readFile(new URL(path.replace(/\/$/, "") + "/index.html", site), "utf8");
    assert.ok(target.includes(`id="${anchor}"`), href);
  }
});

test("the projection figures use the original reference periods and the station counts can be reproduced", async () => {
  const site = new URL("dist/client/", root);
  const warming = "globalni-otepleni";
  const heat = "cetnost-mimoradne-horkych-dnu";
  const asset = (slug, name) => readFile(new URL(`media/projekce/${slug}/${name}`, site), "utf8");
  const [studies, regions, station] = await Promise.all([
    asset(warming, "data.json").then(JSON.parse),
    asset(heat, "oblasti.json").then(JSON.parse),
    asset(heat, "klementinum.csv"),
  ]);
  assert.equal(studies.offset.value, 0.85);
  assert.deepEqual(studies.calculation.assessed_vs_1995_2014, [1.8, 1.2, 2.6]);
  assert.deepEqual(studies.studies.rows.find(row => row.id === "liang").published["SSP5-8.5"], [3.82, 2.72, 4.77]);
  assert.equal(regions.globalWarmingReference, "1861–1880");
  assert.equal(regions.baselineAnnualProbability, 1 / 20);
  assert.deepEqual(regions.rows.map(row => row[3]), [9.22, 3.9, 3.17]);

  const records = station.trim().split(/\r?\n/).slice(1).map(row => row.split(","));
  const maxima = records.map(([year, date, temp, days], index) => {
    assert.equal(Number(year), 1961 + index);
    assert.ok(date.startsWith(year + "-"));
    assert.equal(Number(days), (Date.UTC(+year + 1, 0, 1) - Date.UTC(+year, 0, 1)) / 86400000);
    return Number(temp);
  });
  assert.equal(maxima.length, 60);
  const reference = maxima.slice(0, 30);
  const threshold = [...reference].sort((a, b) => a - b)[26];
  assert.equal(threshold, 34.4);
  assert.deepEqual([reference, maxima.slice(30)].map(period => period.filter(t => t > threshold).length), [3, 18]);

  for (const [slug, names] of [[heat, ["klementinum", "oblasti"]]]) {
    const html = await readFile(new URL(`projekce/${slug}/index.html`, site), "utf8");
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)[1];
    for (const name of names) {
      const source = `/media/projekce/${slug}/${name}`;
      assert.ok(body.includes(`src="${source}.svg"`));
      assert.ok(body.includes(`href="${source}.${name === "klementinum" ? "csv" : "json"}"`));
      const drawing = await asset(slug, name + ".svg");
      assert.match(drawing, /<title>[^<]+<\/title>/);
      assert.match(drawing, /<desc>[^<]+<\/desc>/);
    }
  }
});

test("links each projection topic and consequence to observations, a mechanism and sources", async () => {
  const [projections, consequences, header, sitemap, consequenceData] = await Promise.all([
    readFile(new URL("dist/client/projekce/index.html", root), "utf8"),
    readFile(new URL("dist/client/dusledky/index.html", root), "utf8"),
    readFile(new URL("app/components/SiteHeader.tsx", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
    readFile(new URL("app/data/consequences.ts", root), "utf8"),
  ]);

  assert.match(projections, /<h1>Co bude dál\?<\/h1>/);
  const projectionGroups = [...projections.matchAll(/<section class="method-catalog__group"[^>]*><div class="method-catalog__heading"><h2\b[^>]*>([^<]+)<\/h2><span>(\d+) člán(?:ek|ky|ků)<\/span><\/div><div class="method-catalog__grid">([\s\S]*?)<\/section>/g)];
  assert.deepEqual(projectionGroups.map(([, name]) => name), [
    "Teplota a vedra",
    "Srážky a voda na pevnině",
    "Proudění vzduchu a bouře",
    "Sníh, led a zmrzlá půda",
    "Oceán a hladina moře",
    "Složení atmosféry a koloběh uhlíku",
  ]);
  const topics = [];
  // Ve výběru jednoho území dlaždice název tohoto území neopakuje, štítek proto může chybět.
  const tilePattern = /<a\b([^>]*class="method-tile"[^>]*)><div>(?:<span class="projection-area">([\s\S]*?)<\/span>)?<h3>([^<]+\?)<\/h3><p>[^<]+<\/p><\/div><\/a>/g;
  const areas = new Map();
  for (const [, name, count, group] of projectionGroups) {
    const tiles = [...group.matchAll(tilePattern)];
    assert.equal(tiles.length, Number(count), name);
    assert.ok(tiles.length > 0, name);
    for (const [, attributes, areaMarkup, question] of tiles) {
      const slug = attributes.match(/href="\/projekce\/([\w-]+)\/?"/)?.[1];
      assert.ok(slug, question);
      assert.ok(areaMarkup, "Every tile of the whole directory names its area: " + slug);
      const area = areaMarkup.replace(/<[^>]+>/g, "");
      assert.equal(areaMarkup.includes('class="projection-area__map"'), area === "Česko", slug);
      if (area === "Česko") assert.match(areaMarkup, /<svg\b[^>]*aria-hidden="true"[^>]*><path\b/);
      areas.set(slug, { area });
      assert.ok(attributes.includes(`id="${slug}"`), "Missing original topic anchor " + slug);
      const html = await readFile(new URL(`dist/client/projekce/${slug}/index.html`, root), "utf8");
      assert.ok(html.includes(`<h1>${question}</h1>`), slug);
      assert.ok(html.includes(`href="/projekce/#${slug}"`), "Missing catalogue return for " + slug);
      assert.ok(sitemap.includes(`<loc>https://klimatologie.eu/projekce/${slug}/</loc>`), slug);
      const evidence = html.match(/<section\b[^>]*aria-labelledby="podklady"[^>]*>([\s\S]*?)<\/section>/)?.[1];
      assert.ok(evidence, slug);
      assert.doesNotMatch(evidence, /chybějící zdroj/);
      topics.push([slug, evidence]);
    }
  }
  // Zveřejněné projekce v pořadí rozcestníku. Nová projekce se sem dopisovat nemusí.
  const publishedProjections = [
    "globalni-otepleni", "teplota-po-zastaveni-emisi-co2", "otepleni-evropy",
    "cetnost-mimoradne-horkych-dnu", "delka-vln-veder",
    "rozlozeni-srazek", "nejdestivejsi-den", "letni-prutok", "sucho-a-pudni-vlhkost",
    "nejsilnejsi-tropicke-cyklony", "pacificke-pasaty", "hmotnost-svetovych-ledovcu",
    "snih-v-ceskych-horach", "arkticke-zari", "ledove-prikrovy", "permafrost-a-uhlik",
    "vzestup-hladiny", "ohrev-svetoveho-oceanu", "atlanticka-cirkulace",
    "okyselovani-oceanu", "podil-co2-v-atmosfere", "zbyvajici-uhlikovy-rozpocet",
  ];
  assert.deepEqual(topics.map(([slug]) => slug).filter((slug) => publishedProjections.includes(slug)), publishedProjections);
  // Území nových projekcí se berou z katalogu. Zařazení zveřejněných článků drží tabulky níže.
  const catalogueAreas = new Map((await readFile(new URL("app/data/projections.ts", root), "utf8"))
    .split(/^ {2}\{\n(?= {4}slug: ")/m).slice(1)
    .map((record) => [record.match(/slug: "([^"]+)"/)[1], { area: record.match(/^ {4}area: "([^"]+)"/m)?.[1], note: record.match(/^ {4}furtherAreas: \[(\w+)/m)?.[1] }]));
  const localAreas = {
    "otepleni-evropy": "Evropa",
    "delka-vln-veder": "Evropa",
    "nejdestivejsi-den": "Střední Evropa",
    "letni-prutok": "Česko",
    "pacificke-pasaty": "Rovníkový Pacifik",
    "snih-v-ceskych-horach": "Česko",
    "arkticke-zari": "Arktida",
  };
  // Články s hlavním územím jinde, které mají pro Česko vlastní výsledek nebo mu věnují oddíl.
  // Patří i do výběru Česko a dlaždice to říká.
  const czechNotes = {
    "otepleni-evropy": "s výsledkem pro Česko",
    "delka-vln-veder": "s oddílem o Česku",
    "rozlozeni-srazek": "s výsledkem pro Česko",
    "nejdestivejsi-den": "s oddílem o Česku",
    "sucho-a-pudni-vlhkost": "s výsledkem pro Česko",
    "zbyvajici-uhlikovy-rozpocet": "s výsledkem pro Česko",
  };
  for (const slug of areas.keys()) {
    if (publishedProjections.includes(slug)) continue;
    const { area, note } = catalogueAreas.get(slug);
    if (area !== "Celý svět") localAreas[slug] = area;
    if (note) czechNotes[slug] = { czechResult: "s výsledkem pro Česko", czechSection: "s oddílem o Česku" }[note];
  }
  const fullLabel = (slug) => (localAreas[slug] ?? "Celý svět") + (czechNotes[slug] ? ", " + czechNotes[slug] : "");
  for (const [slug, { area }] of areas) assert.equal(area, fullLabel(slug), slug);
  for (const slug of Object.keys(czechNotes)) {
    const article = await readFile(new URL(`dist/client/projekce/${slug}/index.html`, root), "utf8");
    assert.match(article, /<h2 id="cesko">/, "A projection listed under Česko needs its own section about Česko: " + slug);
  }
  const inCzechia = (slug) => localAreas[slug] === "Česko" || slug in czechNotes;
  const views = [
    ["/projekce/", "Všechna území", [...areas.keys()]],
    ["/projekce/uzemi/svet/", "Celý svět", [...areas.keys()].filter(slug => !localAreas[slug])],
    ["/projekce/uzemi/regiony/", "Regiony světa", [...areas.keys()].filter(slug => localAreas[slug] && localAreas[slug] !== "Česko")],
    ["/projekce/uzemi/cesko/", "Česko", [...areas.keys()].filter(inCzechia)],
  ];
  const capitalized = (text) => text.charAt(0).toUpperCase() + text.slice(1);
  for (const [path, label, expected] of views) {
    const html = await readFile(new URL("dist/client" + path + "index.html", root), "utf8");
    assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
    const nav = html.match(/<nav\b[^>]*aria-label="Projekce podle území"[^>]*>([\s\S]*?)<\/nav>/)?.[1];
    assert.ok(nav, path);
    // Přepínač území: popisek „Území:“ a u každé volby počet článků.
    assert.match(nav, /^<span class="projection-scope-nav__label">Území:<\/span>/, path);
    const links = [...nav.matchAll(/<a\b([^>]*)>([^<]+?)(?:<!-- -->)? (?:<!-- -->)?<span>(\d+)<\/span><\/a>/g)];
    assert.deepEqual(links.map(([, attrs, text, count]) => [attrs.match(/href="([^"]+)"/)[1], text, Number(count)]), views.map(([href, text, slugs]) => [href, text, slugs.length]));
    assert.deepEqual(links.filter(([, attrs]) => attrs.includes('aria-current="page"')).map(([, , text]) => text), [label]);
    // Štítek stránky nese vybrané území, nadpis zůstává otázkou sekce.
    const lead = html.match(/<section class="page-lead"><div><p class="eyebrow">([\s\S]*?)<\/p><h1>([^<]+)<\/h1>/);
    assert.ok(lead, path);
    assert.equal(lead[1].replace(/<!-- -->|<[^>]+>/g, ""), path === "/projekce/" ? "Projekce" : "Projekce / " + label, path);
    assert.equal(lead[2], "Co bude dál?");
    const visibleTiles = [...html.matchAll(tilePattern)];
    const visibleSlugs = visibleTiles.map(([, attrs]) => attrs.match(/id="([\w-]+)"/)[1]);
    assert.deepEqual(visibleSlugs, expected, path);
    visibleTiles.forEach(([, , markup], i) => {
      const slug = visibleSlugs[i];
      const area = localAreas[slug] ?? "Celý svět";
      // Název vybraného území se na dlaždici neopakuje, zůstane jen doplněk o dalším území.
      const parts = [...(area === label ? [] : [area]), ...(czechNotes[slug] ? [czechNotes[slug]] : [])];
      assert.equal((markup ?? "").replace(/<[^>]+>/g, ""), capitalized(parts.join(", ")), path + " " + slug);
      assert.equal((markup ?? "").includes("<svg"), path === "/projekce/" && area === "Česko");
    });
    const counts = [...html.matchAll(/class="method-catalog__heading"><h2\b[^>]*>[^<]+<\/h2><span>(\d+) člán(?:ek|ky|ků)<\/span>/g)].map(([, count]) => Number(count));
    assert.ok(counts.every(n => n > 0));
    assert.equal(counts.reduce((sum, count) => sum + count, 0), expected.length);
  }
  assert.match(consequences, /<h1>Co to znamená pro lidi a přírodu\?<\/h1>/);
  assert.doesNotMatch(projections + consequences, /chybějící zdroj/);
  assert.doesNotMatch(projections + consequences, /Obsah připravujeme/);

  // Zveřejněná témata v pořadí rozcestníku. Nové téma se sem dopisovat nemusí.
  const publishedTopics = {
    "zdravi-a-sidla": {
      "lidske-zdravi": ["vedra-a-zdravi", "umrti-v-horkych-dnech"],
      "povodne-a-zivot-na-pobrezi": ["povodne", "priliv-v-pobreznich-ulicich"],
      "budovy-energie-a-doprava": ["vytapeni-a-chlazeni-domu", "nizka-voda-a-ricni-plavba", "permafrost-a-stavby"],
    },
    "voda-a-zemedelstvi": {
      "voda-v-ceske-krajine": ["snih-a-letni-prutoky", "sucho-a-voda-ve-studnich"],
      "uroda-a-potraviny": ["jarni-mraz-v-sadech", "horko-sucho-a-vynos-psenice"],
    },
    "ziva-priroda": {
      "lesy-a-volne-zijici-zivocichove": ["sucho-a-odumirani-smrku", "posun-jara-a-souhra-druhu"],
      "morsky-zivot": ["beleni-a-obnova-koralu", "okyselovani-more-a-schranky", "zvirata-bez-morskeho-ledu"],
    },
  };
  const fullArticles = new Set(["vedra-a-zdravi", "umrti-v-horkych-dnech", "povodne", "jarni-mraz-v-sadech", "horko-sucho-a-vynos-psenice", "sucho-a-odumirani-smrku", "snih-a-letni-prutoky", "sucho-a-voda-ve-studnich", "beleni-a-obnova-koralu", "vytapeni-a-chlazeni-domu", "nizka-voda-a-ricni-plavba", "priliv-v-pobreznich-ulicich", "okyselovani-more-a-schranky", "posun-jara-a-souhra-druhu", "permafrost-a-stavby", "zvirata-bez-morskeho-ledu"]);
  const consequenceSections = [...consequences.matchAll(/<section\b[^>]*aria-labelledby="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)];
  assert.deepEqual(consequenceSections.map(([, id]) => id), Object.keys(publishedTopics));
  const { consequenceAreas } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(consequenceData)).toString("base64")
  );
  const topicsById = new Map(consequenceAreas.flatMap(area =>
    area.groups.flatMap(group => group.topics.map(topic => [topic.id, topic]))
  ));
  const areasWithTopics = Object.fromEntries(consequenceAreas.map(area => [area.id, Object.fromEntries(area.groups.map(group => [group.id, group.topics.map(topic => topic.id)]))]));
  for (const [areaId, groups] of Object.entries(publishedTopics)) {
    for (const [groupId, ids] of Object.entries(groups)) {
      assert.deepEqual(areasWithTopics[areaId][groupId].filter(id => ids.includes(id)), ids, "Published topics stay in " + groupId);
    }
  }
  for (const id of fullArticles) {
    assert.equal(topicsById.get(id)?.articleHref, `/dusledky/${id}/`, id);
  }
  const tileTargets = [];
  for (const [, areaId, area] of consequenceSections) {
    assert.ok(!consequences.includes(`<a class="text-link" href="#${areaId}"`), areaId);
    assert.ok(area.includes(`<h2 id="${areaId}"`), areaId);
    // Stejná dlaždice jako na rozcestníku mechanismů. Kotvu skupiny nese štítek její první dlaždice.
    // Dlaždice nese kotvu tema-id pro návrat z článku, její odkaz kotvu id pro starší adresy /dusledky/#id.
    const tiles = [...area.matchAll(/<article class="mechanism-tile" id="tema-([^"]+)"><a class="mechanism-tile__content" id="([^"]+)" href="([^"]+)">([\s\S]*?)<\/a><\/article>/g)];
    assert.equal(tiles.length, (area.match(/<article\b/g) ?? []).length, "The whole tile must be one link");
    assert.match(area, new RegExp(`<span>${tiles.length} člán(?:ek|ky|ků)</span>`), areaId);
    const expected = Object.entries(areasWithTopics[areaId]);
    const groupIds = [...area.matchAll(/<p class="mechanism-tile__category" id="([^"]+)">/g)].map(([, id]) => id);
    assert.deepEqual(groupIds, expected.map(([groupId]) => groupId));
    const ids = tiles.map(([, id, linkId, href, body]) => {
      const topic = topicsById.get(id);
      assert.ok(topic, id);
      assert.equal(linkId, id);
      assert.equal(href, topic.articleHref);
      const [groupId] = expected.find(([, topicIds]) => topicIds.includes(id)) ?? [];
      const group = consequenceAreas.flatMap(area => area.groups).find(group => group.id === groupId);
      assert.ok(group, id);
      const anchor = group.topics[0].id === id ? ` id="${groupId}"` : "";
      assert.equal(
        body,
        `<p class="mechanism-tile__category"${anchor}>${group.title}</p><h3>${topic.title}</h3><p>${topic.question ?? topic.description}</p>`,
        id,
      );
      return id;
    });
    assert.deepEqual(ids, expected.flatMap(([, topicIds]) => topicIds));
    tileTargets.push(...ids);
  }

  assert.equal(new Set(tileTargets).size, tileTargets.length);
  // Rozcestník nemá skryté karty témat: každé téma je jen dlaždice vedoucí na článek.
  assert.equal((consequences.match(/<article\b/g) ?? []).length, tileTargets.length);
  assert.doesNotMatch(consequences, /Zpět na přehled témat|Přečíst celý článek/);
  const targets = new Map();
  for (const [id, html] of topics) {
    const hrefs = [...html.matchAll(/href="(\/[^"]+)"/g)].map((match) => match[1]);
    for (const section of ["/pozorovani/", "/mechanismy/", "/zdroje"]) {
      assert.ok(hrefs.some((href) => href.startsWith(section)), `Missing ${section} link in ${id}`);
    }
    for (const href of hrefs) {
      const [path, anchor] = href.split("#");
      if (!targets.has(path)) {
        targets.set(path, await readFile(new URL(`dist/client${path.replace(/\/$/, "")}/index.html`, root), "utf8"));
      }
      if (anchor) assert.ok(targets.get(path).includes(`id="${anchor}"`), `Missing target ${href}`);
    }
  }
  assert.match(header, /href: "\/projekce\/", label: "Projekce"/);
  assert.match(header, /href: "\/dusledky\/", label: "Důsledky"/);
  assert.match(sitemap, /https:\/\/klimatologie\.eu\/projekce\//);
  assert.match(sitemap, /https:\/\/klimatologie\.eu\/dusledky\//);
});

test("publishes the heat and emergency visits article with checkable daily data and working evidence links", async () => {
  const path = "/dusledky/vedra-a-zdravi/";
  const [html, directory, catalogue, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client/dusledky/index.html", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.match(html, /<h1>Vedra a návštěvy pohotovostí<\/h1>/);
  assert.match(html, /<time dateTime="2027-01-01">1\. ledna 2027<\/time>/i);
  assert.ok(html.includes('href="/dusledky/#tema-vedra-a-zdravi"'));
  assert.ok(directory.includes('href="' + path + '"'), "The directory must link to the article");
  assert.ok(html.includes("Fakultní nemocnice Ostrava") && html.includes("Fakultní nemocnice Brno"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));

  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  // Společný obsah článku stojí nad článkem a pevné mezery v nadpisech klade podle vlastního pravidla.
  const sections = [...contents.matchAll(/<a href="#([^"]+)">([^<]+)<\/a>/g)].map(([, id, title]) => [id, title.replace(/\s/g, " ")]);
  const listed = new Set(sections.map(([id]) => id));
  const headings = [...body.matchAll(/<h[23] id="([^"]+)">([^<]+)<\/h[23]>/g)].map(([, id, title]) => [id, title.replace(/\s/g, " ")]);
  assert.equal(headings[0][0], "cesko");
  assert.deepEqual(sections, headings.filter(([id]) => listed.has(id)), "Contents must follow the article and use its headings");
  for (const id of [
    "cesko", "ceska-evidence", "horko-a-zdravi", "tri-nemocnice", "diagnozy", "ledvinova-kolika", "bez-domova", "evropa",
    "ochrana", "vyvoj", "prehledove-studie", "podil-otepleni", "vyhled", "nejistoty", "shrnuti",
  ]) assert.ok(listed.has(id), id);
  const introduction = body.slice(0, body.indexOf('<h2 id="cesko"'));
  assert.equal((introduction.match(/<p>/g) ?? []).length, 3, "The answer must stand before the first section");
  assert.equal((body.match(/<details\b/g) ?? []).length, 3);
  const media = "/media/dusledky/vedra-a-zdravi/";
  const figures = [...body.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(figures, [
    "ostravsko-2026", "cesko-roky", "cesta", "seattle-2021", "diagnozy-usa", "vek-cesko", "ochrana", "japonsko", "severozapad-2021", "vyhled",
  ].map(name => media + name + ".svg"));
  for (const file of [...figures.map(src => src.slice(media.length)), "data.json", "vypocty.json", "vypocet.py", "graf.py", "tropicke-dny.csv", "mosnov-2026.csv", "severozapad-2021.csv"]) {
    assert.ok(body.includes(media + file), file);
    assert.ok((await readFile(new URL("dist/client" + media + file, root))).length > 0, file);
  }
  const figureData = JSON.parse(await readFile(new URL("dist/client" + media + "data.json", root), "utf8"));
  const calculations = JSON.parse(await readFile(new URL("dist/client" + media + "vypocty.json", root), "utf8"));
  const text = body.replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
  assert.equal(calculations.mosnov.cervnoveMaximum, 37.4);
  assert.ok(text.includes("průměrně 161,1 pacienta denně") && calculations.verona.denneHorke === 161.1);
  assert.ok(text.includes("144,5") && calculations.verona.denneOstatni === 144.5);
  assert.ok(text.includes("45 tisíc") && Math.round(calculations.japonsko.prumer2010_2014 / 1000) === 45);
  assert.ok(text.includes("74 tisíc") && Math.round(calculations.japonsko.prumer2022_2026 / 1000) === 74);
  assert.ok(text.includes("4 929") && Math.round(calculations.severozapad.podil28Cervna) === 27);
  assert.deepEqual(figureData.seattle.horko, [33, 113]);
  assert.doesNotMatch(body, /<(?:h[23]|summary|caption)\b[^>]*>[^<]*\?/);
  const diagnosisTable = body.match(/<table aria-describedby="diagnozy-usa-podklady">([\s\S]*?)<\/table>/)?.[1];
  assert.ok(diagnosisTable);
  const estimates = [...diagnosisTable.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)]
    .map(([, cause, change, interval]) => [cause, change, interval]);
  assert.deepEqual(estimates, [
    ["Všechny návštěvy", "+7,8", "+7,3 až +8,2"],
    ["Potíže z horka", "+66,3", "+60,2 až +72,7"],
    ["Vybrané nemoci ledvin", "+30,4", "+23,4 až +37,8"],
    ["Duševní poruchy", "+7,9", "+5,2 až +10,7"],
    ["Nemoci srdce a cév", "−2,2", "−3,7 až −0,6"],
    ["Nemoci dýchací soustavy", "−5,0", "−6,5 až −3,4"],
    ["Epilepsie", "−3,3", "−11,2 až +5,3"],
  ]);
  const seattleTable = body.match(/<table aria-describedby="seattle-podklady">([\s\S]*?)<\/table>/)?.[1];
  assert.ok(seattleTable);
  const rows = [...seattleTable.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td>(\d+)<\/td><\/tr>/g)]
    .map(([, day, temperature, visits]) => [day, temperature, Number(visits)]);
  assert.deepEqual(rows, [
    ["5. června", "18,9", 12], ["6. června", "12,8", 12], ["7. června", "17,2", 9],
    ["26. června", "38,9", 20], ["27. června", "40,0", 29], ["28. června", "42,2", 64],
  ]);
  const hospitalTable = body.match(/<table aria-describedby="dve-nemocnice-podklady">([\s\S]*?)<\/table>/)?.[1];
  assert.ok(hospitalTable);
  const means = [...hospitalTable.matchAll(/<tr><th scope="row">([^<]+)<\/th><td>([^<]+)<\/td><td>([^<]+)<\/td><\/tr>/g)]
    .map(([, city, other, hot]) => [city, other, hot]);
  assert.deepEqual(means, [["Gaborone", "60,9", "68,7"], ["Karáčí", "157,6", "171,0"]]);
  const reviewStart = body.indexOf('id="prehledove-studie"');
  const cases = body.slice(0, reviewStart);
  for (const id of ["tri-nemocnice", "ctyri-staty", "deti", "cina-a-dalsi-zeme"]) assert.ok(cases.includes('id="' + id + '"'), id);
  const summaries = body.slice(reviewStart, body.indexOf('id="podil-otepleni"'));
  for (const id of [
    "DOI_10_1111_1742_6723_14317", "DOI_10_1016_j_scitotenv_2025_178869", "DOI_10_3390_diseases14050176",
    "DOI_10_1016_j_joclim_2024_100335", "DOI_10_1016_j_xkme_2025_101179", "DOI_10_1007_s11524_025_00968_x",
  ]) {
    assert.ok(summaries.includes('href="/zdroje/#' + id + '"'), id);
  }
  const pediatric = body.slice(body.indexOf('id="deti"'), body.indexOf('id="bez-domova"'));
  for (const id of ["DOI_10_1093_pch_pxaa096", "DOI_10_1289_EHP8083"]) {
    assert.ok(pediatric.includes('href="/zdroje/#' + id + '"'), id);
  }
  for (const [href, anchor] of [
    ["/pozorovani/vlny-veder/", "vedra-v-cesku"],
    ["/pozorovani/vlny-veder/", "severni-amerika-2021"],
    ["/mechanismy/mechanismy-vln-veder/", "predpoved-2021"],
  ]) {
    const related = await readFile(new URL("dist/client" + href + "index.html", root), "utf8");
    assert.ok(body.includes('href="' + href + "#" + anchor + '"'));
    assert.ok(related.includes('id="' + anchor + '"') && related.includes('href="' + path + '"'));
  }
  for (const id of [
    "DOI_10_15585_mmwr_mm7029e1", "DOI_10_1002_emp2_13098", "DATA_Wettstein_2024_Seattle_Supplement",
    "DATA_NOAA_Seattle_Tacoma_TMAX_2021_06", "WEB_NIOSH_Heat_Related_Illnesses", "DOI_10_1038_s41467_024_48280_7",
    "WEB_MZCR_Vedra_Urgentni_Prijmy_2026", "DOI_10_1787_9119ebd1_en", "DOI_10_1093_ije_dyaf051",
    "DOI_10_1186_1472_6947_9_14", "DOI_10_3390_ijerph17061957", "DOI_10_1371_journal_pone_0214242",
    "DOI_10_7910_DVN_QHPZOX", "DOI_10_1038_s41467_026_73338_z", "DOI_10_1007_s10584_026_04247_9",
    "DOI_10_1186_s12940_026_01289_5", "WEB_VZP_Ucinky_Horka_2025", "DOI_10_1371_journal_pone_0141054",
    "DOI_10_1371_journal_pone_0141054_s002", "DOI_10_1007_s00420_024_02082_y", "DOI_10_1016_j_envint_2020_105486",
    "DOI_10_1177_20101058241232182", "WEB_MINSAL_Chile_Urgencias_Calor_2026", "DOI_10_1111_1742_6723_14317",
    "DOI_10_1016_j_scitotenv_2025_178869", "DOI_10_3390_diseases14050176", "DOI_10_1016_j_joclim_2024_100335",
    "DOI_10_1093_pch_pxaa096", "DOI_10_1289_EHP8083",
    "DATA_Dusledky_Vedra_Pohotovosti_2026", "DATA_CHMU_Denni_Maxima", "DOC_ZZSMSK_Rekord_Cerven_2026", "WEB_CT24_Zachranky_Cerven_2026",
    "WEB_Denik_MSK_Kolapsy_Cerven_2026", "WEB_POLAR_Kolapsy_Cerven_2026", "WEB_iROZHLAS_Kolapsy_Cerven_2026", "WEB_VZP_Ucinky_Horka_2024",
    "DOI_10_1136_bmjopen_2016_012125", "DOI_10_5694_mja2_52364", "DOI_10_1097_JOM_0000000000001639", "DOI_10_1093_aje_kwq231",
    "DOI_10_5281_zenodo_22680804", "DATA_FDMA_Uzeh_2008_2026", "DATA_FDMA_Uzeh_2015", "DATA_STATJP_Seniori_2025",
    "WEB_WWA_Evropa_Cerven_2026", "DOC_CCC_Extreme_Heat_Health_2026", "DOI_10_1289_ehp_1408826", "DOI_10_1136_bmjopen_2012_001842",
    "DATA_UZIS_Urgentni_Prijmy_2025", "WEB_VZP_Ucinky_Horka_2026", "WEB_SPF_Falola_Urgences_2023",
    "DOI_10_1136_bmj_2021_065653", "DOI_10_3346_jkms_2016_31_5_750", "DOI_10_1016_j_xkme_2025_101179",
    "DOI_10_2105_AJPH_2021_306557", "DOI_10_2105_AJPH_2023_307351", "DOI_10_1007_s11524_025_00968_x",
  ]) {
    assert.ok(body.includes('href="/zdroje/#' + id + '"') && catalogue.includes('id="' + id + '"'), id);
  }
});

test("publishes the Czech heat mortality article with results that follow from the published data", async () => {
  const site = new URL("dist/client/", root);
  const path = "/dusledky/umrti-v-horkych-dnech/";
  const assets = "media/dusledky/umrti-v-horkych-dnech/";
  const read = file => readFile(new URL(file, site), "utf8");
  const [html, sources, sitemap, daily, weekly, yearly, waves, own, data] = await Promise.all([
    read(path.slice(1) + "index.html"), read("zdroje/index.html"), read("sitemap.xml"),
    ...["srpen-2015.csv", "umrti-tydny.csv", "odhad-po-letech.csv", "vlny.csv"].map(name => read(assets + name)),
    ...["vypocty.json", "data.json"].map(name => read(assets + name).then(JSON.parse)),
  ]);
  assert.ok(html.includes("<h1>Úmrtí v horkých dnech</h1>"));
  assert.ok(html.includes('href="/dusledky/#tema-umrti-v-horkych-dnech"'));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body && !html.includes("citation--missing"));
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)">/g)].map(match => match[1]),
    ["srpen-v-cesku", "dve-vlny", "telo-v-horku", "ohrozene-skupiny", "evropska-leta", "svet", "velikost", "ochrana", "vyvoj",
      "prehledove-studie", "podil-oteplovani", "vyhled", "nejistoty", "shrnuti"]);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  // Kotvy z předchozí verze článku zůstávají platné.
  for (const id of ["vek", "zeny-a-muzi", "leta-2022-2024", "francie-2003-a-2006", "kanada-a-indie", "afrika-a-amerika",
    "horko-a-chlad", "praha-2000-2025", "svet-1991-2018"]) {
    assert.ok(body.includes('id="' + id + '"'), id);
  }
  // Úvod stojí před prvním mezititulkem a má dva až tři odstavce.
  const intro = body.slice(0, body.indexOf("<h2"));
  assert.equal([...intro.matchAll(/<p>/g)].length, 3);
  const uncertainty = body.match(/<summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  const text = body.replace(/<!-- -->/g, "");
  assert.ok(!text.replace(/<[^>]+>/g, " ").replace(/&[#\w]+;/g, "").includes(";"));

  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  for (const id of ["DOI_10_1007_s00484_023_02507_2", "DOI_10_1016_j_uclim_2022_101197", "DOI_10_1093_ije_dym253",
    "DOI_10_1088_1748_9326_ae2775", "DOI_10_1097_EDE_0000000000001241", "DOI_10_1038_s44360_026_00209_8", "DOI_10_1038_s44360_026_00220_z",
    "DOI_10_1088_2752_5295_aea925", "DOI_10_1038_s41591_024_03452_2", "DATA_Eurostat_Umrti_Tydny", "DATA_Dusledky_Umrti_Horko_2026"]) {
    assert.ok(body.includes('href="/zdroje/#' + id + '"'), id);
  }
  const graphs = ["srpen-2015", "leto-2015", "cesta", "skupiny", "evropa", "vlny", "francie-2006", "plany", "vyvoj", "praha", "podil-oteplovani", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "graf.py", "srpen-2015.csv", "srpen-2015.py",
    "teploty-denni.csv", "umrti-tydny.csv", "vlny.csv", "odhad-po-letech.csv"]) {
    assert.ok(body.includes("/" + assets + file), file);
    await access(new URL(assets + file, site));
  }
  await access(new URL(assets + "vypocet.py", site));

  // Součty v textu musí vyjít ze souborů, které si čtenář stáhne.
  const rows = csv => {
    const [head, ...lines] = csv.trim().split(/\r?\n/).map(row => row.split(","));
    return lines.map(row => Object.fromEntries(head.map((name, i) => [name, row[i]])));
  };
  const number = value => String(value).replace(/\B(?=(\d{3})+$)/g, " ");
  const has = value => assert.ok(text.includes(value), value);
  const sum = values => values.reduce((total, value) => total + value, 0);
  const counts = rows(daily).map((row, i) => {
    assert.equal(row.datum, "2015-08-" + String(i + 1).padStart(2, "0"));
    return Number(row.zem_celkem);
  });
  assert.equal(counts.length, 31);
  assert.equal(counts[13], 385);
  assert.equal(sum(counts.slice(2, 15)), 4351);
  const week = new Map(rows(weekly).map(row => [row.tyden, row]));
  const pair = (year, column = "celkem") => Number(week.get(year + "-W32")[column]) + Number(week.get(year + "-W33")[column]);
  assert.equal(pair(2015), sum(counts.slice(2, 16)));
  has(number(pair(2015)));
  const around = [2012, 2013, 2014, 2016, 2017, 2018];
  has(number(Math.round(sum(around.map(year => pair(year))) / 6)));
  assert.equal(pair(2015, "zeny_85+"), 1014);
  assert.equal(Math.round(100 * (1014 / (sum(around.map(year => pair(year, "zeny_85+"))) / 6) - 1)), 35);
  const summer = own.leto_2015.filter(row => ["2015-W32", "2015-W33"].includes(row.tyden));
  has(number(sum(summer.map(row => row.ocekavane))));
  has(number(sum(summer.map(row => row.umrti - row.ocekavane))));

  const estimate = new Map(rows(yearly).map(row => [Number(row.rok), Number(row.odhad)]));
  assert.equal(estimate.size, 22);
  assert.deepEqual([...estimate].sort((a, b) => b[1] - a[1]).slice(0, 3).map(([year]) => year), [2015, 2024, 2026]);
  for (const [first, last] of [[2005, 2015], [2016, 2026]]) {
    has(number(Math.round(sum([...estimate].filter(([year]) => year >= first && year <= last).map(row => row[1])) / 11)));
  }
  assert.equal(rows(waves).length, 49);
  assert.equal(rows(waves).filter(row => Number(row.dolni) > 0).length, 40);
  assert.deepEqual(rows(waves).sort((a, b) => b.navic - a.navic).slice(0, 2).map(row => row.vlna), ["1994_4", "2015_3"]);

  for (const { celkem, clovek } of data.podil.hodnoty) for (const [value] of [celkem, clovek]) has(number(value));
  const decades = body.match(/<table aria-describedby="praha-desetileti-podklad">([\s\S]*?)<\/table>/)?.[1];
  assert.deepEqual([...decades.matchAll(/<td>(\d+) \(\d+–\d+\)<\/td>/g)].map(match => Number(match[1])), data.praha.hodnoty.map(row => row.umrti[0]));
  const outlook = body.match(/<table\b[^>]*aria-describedby="vyhled-cesko-podklad">([\s\S]*?)<\/table>/)?.[1];
  const cells = [...outlook.matchAll(/<td[^>]*>([−+]?[\d\s]+) \([^<]*\)<\/td>/g)].map(match => Number(match[1].replace("−", "-").replace(/\s/g, "")));
  assert.equal(cells.length, 15);
  for (let i = 0; i < 15; i += 3) assert.ok(Math.abs(cells[i] + cells[i + 1] - cells[i + 2]) <= 10, String(cells[i]));
});

test("publishes the spruce drought article with felling records that readers can recompute", async () => {
  const path = "/dusledky/sucho-a-odumirani-smrku/";
  const assets = "/media/dusledky/sucho-a-odumirani-smrku/";
  const [html, data, own, sources, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "data.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Sucho a odumírání smrků</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["pocasi-a-tezba", "tezba", "kalamity", "cesta", "rozdily", "evropa", "smiseny-les", "vliv-oteplovani", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vypocet.py", "graf.py"]) {
    assert.ok(body.includes(assets + file), file);
  }
  // Tabulka v článku musí jít přepočítat z hodnot ČSÚ, které si čtenář stáhne.
  const insects = year => data.tezba_csu.roky[year].hmyz;
  const usual = Array.from({ length: 15 }, (_, i) => insects(2000 + i)).reduce((sum, value) => sum + value, 0) / 15;
  assert.equal(Math.round(usual), own.tezba.prumer_2000_2014_m3);
  const table = body.match(/<table aria-describedby="vypocet-podklad">([\s\S]*?)<\/table>/)?.[1];
  const values = [...table.matchAll(/<td>(\d{1,2}(?:\s\d{3}){2})<\/td>/g)].map(match => Number(match[1].replace(/\s/g, "")));
  const peak = [2018, 2019, 2020, 2021].map(insects);
  assert.deepEqual(values, [Math.round(usual), ...peak, peak.reduce((sum, value) => sum + value, 0)]);
});

test("publishes the winter snow and summer streamflow article with flows that readers can recompute", async () => {
  const path = "/dusledky/snih-a-letni-prutoky/";
  const assets = "/media/dusledky/snih-a-letni-prutoky/";
  const [html, years, own, sources, directory, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "leta.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/dusledky/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Zimní sníh a letní průtoky řek</h1>"));
  assert.ok(directory.includes('href="' + path + '"'));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body && !html.includes("citation--missing"));
  assert.doesNotMatch(body.replace(/&[a-z#0-9]+;/gi, ""), /;/, "Czech article text must not contain semicolons");
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["vydra-2025", "vydra-leta", "mesice", "cesta", "povodi", "alpy", "dest-a-snih", "lipno", "vyvoj", "podil-cloveka", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "leta.json", "vypocty.json", "priprav.py", "vypocet.py", "graf.py"]) {
    assert.ok(body.includes(assets + file), file);
  }
  // Tabulka Vydry musí jít přepočítat z měsíčních průměrů a počtu dní.
  const table = body.match(/<table aria-describedby="vypocet-podklad">([\s\S]*?)<\/table>/)?.[1];
  const rows = [...table.matchAll(/<td>(\d+)<\/td><td>([\d,]+)<\/td><td>([\d,]+)<\/td><td>(\d+)\s%<\/td>/g)]
    .map(match => match.slice(1).map(cell => Number(cell.replace(",", "."))));
  assert.equal(rows.length, 4);
  const summer = rows.pop();
  for (const column of [1, 2]) {
    const mean = rows.reduce((sum, row) => sum + row[0] * row[column], 0) / summer[0];
    assert.ok(Math.abs(mean - summer[column]) < 0.002);
  }
  for (const [, year2025, normal, share] of [...rows, summer]) assert.equal(Math.round(100 * year2025 / normal), share);
  const record = Object.entries(years.vydra_leta_m3s).sort((a, b) => a[1] - b[1]);
  assert.equal(record.length, 87);
  assert.deepEqual(record.slice(0, 3).map(([year]) => year), ["2025", "1950", "2015"]);
  assert.equal(record[0][1].toFixed(3), summer[1].toFixed(3));
  const groups = own.skupiny.vsechna_povodi;
  assert.equal(Math.round(groups.q_4_5.zmena_procent), -51);
  assert.equal(Math.round(own.pri_stejnem_desti.vsechna_povodi.q_6_8.snih_chuda_proti_bohate.zmena_procent), -12);
});

test("publishes the drought and wells article with levels that readers can recompute", async () => {
  const path = "/dusledky/sucho-a-voda-ve-studnich/";
  const assets = "/media/dusledky/sucho-a-voda-ve-studnich/";
  const [html, own, data, wells, sources, directory, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "data.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "vrty.csv", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/dusledky/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Sucho a voda ve studních</h1>"));
  assert.ok(directory.includes('href="' + path + '"'));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body && !html.includes("citation--missing"));
  assert.doesNotMatch(body.replace(/&[a-z#0-9]+;/gi, ""), /;/, "Czech article text must not contain semicolons");
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["rijen-2026", "dest-a-hladina", "vyvoj", "cesta", "mapa-vrtu", "prubeh", "kalifornie", "oteplovani", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vrty.csv", "vypocet.py", "graf.py"]) {
    assert.ok(body.includes(assets + file), file);
  }
  // Tabulka hladin ve Slatinách musí odpovídat výsledkům výpočtu ke stažení.
  const table = body.match(/<table aria-describedby="slatiny-podklad">([\s\S]*?)<\/table>/)?.[1];
  const rows = [...table.matchAll(/<th scope="row">[^<]+<\/th><td>([\d,]+)<\/td><td>([\d,]+)<\/td><td>−([\d,]+)<\/td>/g)]
    .map(match => match.slice(1).map(cell => Number(cell.replace(",", "."))));
  const level = own.slatiny_vp0403;
  assert.deepEqual(rows.map(([measured, usual]) => [measured, usual]),
    [1, 3, 5, 7, 9].map(month => [level["2026"][month], level.obvykla_hladina_1991_2020[month]]));
  for (const [measured, usual, difference] of rows) assert.ok(Math.abs(usual - measured - difference) < 0.011);
  // Souhrn za říjen 2026 lze spočítat ze seznamu vrtů.
  const changes = wells.trim().split("\n").slice(1).map(row => row.split(",").at(-1)).filter(Boolean).map(Number).sort((a, b) => a - b);
  assert.equal(changes.length, own.rijen_2026.vrtu_s_udajem);
  assert.ok(Math.abs((changes[134] + changes[135]) / 2 - own.rijen_2026.median_rozdilu_m) < 0.011);
  const ranking = Object.entries(own.podil_nizkych_hladin_procenta).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([year]) => year);
  assert.deepEqual(ranking, ["2026", "2018", "2019"]);
  const waves = [2014, 2015, 2016, 2021, 2022, 2023].reduce((sum, year) => sum + data.kalifornie.hlaseni[year], 0);
  assert.equal(Math.round(100 * waves / 5899), 86);
});

test("publishes the heating and cooling article with a gas estimate that readers can recompute", async () => {
  const path = "/dusledky/vytapeni-a-chlazeni-domu/";
  const assets = "/media/dusledky/vytapeni-a-chlazeni-domu/";
  const [html, own, sources, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Vytápění a chlazení domů</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["unor", "mesice", "primka", "cesta", "spotreba", "skupiny", "evropa", "ochrana", "vyvoj", "podil-cloveka", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vypocet.py", "graf.py", "modely.py", "modely-vliv-cloveka.csv"]) {
    assert.ok(body.includes(assets + file), file);
    await access(new URL("dist/client" + assets + file, root));
  }
  // Tabulka v článku musí jít přepočítat z přímky a měsíčních hodnot, které si čtenář stáhne.
  const { mesice, primka } = own.plyn;
  const table = body.match(/<table aria-describedby="vypocet-podklad">([\s\S]*?)<\/table>/)?.[1];
  const rows = [...table.matchAll(/<tr><th scope="row">[^<]+<\/th><td>(\d+)<\/td><td>([\d\s]+)<\/td><td>([\d\s]+)<\/td><\/tr>/g)]
    .map(match => match.slice(1).map(value => Number(value.replace(/\s/g, ""))));
  assert.deepEqual(rows, ["2024-02", "2025-02", "2025-07"].map(month => {
    const { denostupne, plyn_gwh } = mesice[month];
    return [denostupne, Math.round(primka.zaklad_gwh + primka.gwh_na_denostupen * denostupne), plyn_gwh];
  }));
});

test("publishes the high tide flooding article with day counts that readers can recompute", async () => {
  const path = "/dusledky/priliv-v-pobreznich-ulicich/";
  const assets = "/media/dusledky/priliv-v-pobreznich-ulicich/";
  const [html, own, maxima, sources, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "benatky-denni-maxima.csv", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Příliv v pobřežních ulicích</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["benatky", "tyden", "cesta", "ulice", "citlivost", "bariery", "vyvoj", "podil", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vypocet.py", "graf.py", "benatky-denni-maxima.csv"]) {
    assert.ok(body.includes(assets + file), file);
    await access(new URL("dist/client" + assets + file, root));
  }
  const uncertainty = body.match(/<summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  // Čtenář si podle článku spočítá dny s hladinou od 80 cm ze staženého souboru.
  const days = maxima.trim().split(/\r?\n/).slice(1).map(row => row.split(",")).map(([day, level]) => [Number(day.slice(0, 4)), Number(level)]);
  const perYear = (first, last) => days.filter(([year, level]) => year >= first && year <= last && level >= 80).length / (last - first + 1);
  for (const [first, last, printed] of [[1983, 1992, "39,3"], [2014, 2023, "94,2"]]) {
    const value = perYear(first, last);
    assert.equal(value.toFixed(1).replace(".", ","), printed);
    assert.ok(body.includes(printed), printed);
    assert.ok(Math.abs(value - own.benatky.obdobi[`${first}-${last}`].dny_80_cm) < 0.1);
  }
});

test("publishes the spring timing article with results that follow from the published data", async () => {
  const path = "/dusledky/posun-jara-a-souhra-druhu/";
  const assets = "/media/dusledky/posun-jara-a-souhra-druhu/";
  const [html, own, phenology, sources, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "ceska-fenologie.csv", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Posun jara a souhra druhů</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["jaro-2018", "svetla-obdobi", "cesta", "potomci-sykor", "ctyri-druhy", "posuny-dvojic", "vyvoj", "podil-oteplovani", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "graf.py", "ceska-fenologie.csv"]) {
    assert.ok(body.includes(assets + file), file);
    await access(new URL("dist/client" + assets + file, root));
  }
  const uncertainty = body.match(/<summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  // Čtenář si podle článku spočítá světlé období pod buky v roce 2018 ze stažené tabulky.
  const beech = phenology.trim().split(/\r?\n/).slice(1).map(row => row.split(",")).filter(([tree, , year]) => tree === "buk" && year === "2018");
  const days = beech.map(([, , , flower, leaf]) => leaf - flower);
  const mean = (days.reduce((sum, value) => sum + value, 0) / days.length).toFixed(1);
  assert.equal(days.length, 27);
  assert.equal(Number(mean), own.okno.buk.rocne["2018"]);
  assert.ok(body.includes("je " + mean.replace(".", ",") + " dne, na jednotlivých místech vyšlo " + Math.min(...days) + " až " + Math.max(...days) + " dní"));
  const late = own.potomci.tridy.find(group => group.od === 15);
  for (const value of [late.pomer, late.dolni, late.horni]) {
    assert.ok(body.includes(value.toFixed(2).replace(".", ",")), String(value));
  }
  for (const { median, nejvice } of [own.podilCloveka.souhrn["nesoulad navíc"]]) {
    assert.ok(body.includes("Nesoulad se zvětšil o " + median.toFixed(1).replace(".", ",") + " dne"));
    assert.ok(body.includes(nejvice.toFixed(1).replace(".", ",") + " dne"));
  }
});

test("publishes the permafrost buildings article with shares that follow from the published data", async () => {
  const path = "/dusledky/permafrost-a-stavby/";
  const assets = "/media/dusledky/permafrost-a-stavby/";
  const [html, own, data, models, sources, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "data.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "modely-vliv-cloveka.csv", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Stavby na rozmrzající půdě</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["prehled-domu", "mapa-point-lay", "vzdalenost", "cesta", "sidla", "norilsk-povrch", "ochrana", "norilsk-vyvoj", "vliv-cloveka", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vypocet.py", "graf.py", "modely.py", "modely-vliv-cloveka.csv"]) {
    assert.ok(body.includes(assets + file), file);
    await access(new URL("dist/client" + assets + file, root));
  }
  const uncertainty = body.match(/<summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  const text = body.replace(/<!-- -->/g, "");
  const { domu, zavazne, mensi, bezPotizi } = data.prehledDomu;
  assert.equal(zavazne + mensi + bezPotizi, domu);
  assert.ok(text.includes("U " + (zavazne + mensi) + " z nich"));
  const bands = own.pointLay.pasy;
  assert.ok(text.includes("propadlo " + Math.round(bands[0]["2019"]) + " % povrchu, padesát až sto metrů od nich " + Math.round(bands[4]["2019"]) + " %"));
  const { SSP245, SSP585 } = own.vyhled;
  assert.ok(text.includes("vychází střední hodnota " + Math.round(SSP245.celkemMldUsd2024[1]) + " miliard"));
  assert.ok(text.includes(Math.round(SSP585.celkemMldUsd2024[1]) + " miliard dolarů v cenách roku 2024"));
  // Čtenář si z tabulky modelů spočítá, o kolik lidský vliv oteplil Point Lay v letech 2011–2020.
  const means = {};
  for (const row of models.trim().split(/\r?\n/).slice(1)) {
    const [model, climate, site, year, temperature] = row.split(",");
    if (site !== "Point Lay" || year < "2011") continue;
    ((means[model] ??= {})[climate] ??= []).push(Number(temperature));
  }
  const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
  const differences = Object.values(means).map(model => mean(model["s vlivem člověka"]) - mean(model["bez vlivu člověka"])).sort((a, b) => a - b);
  assert.equal(differences.length, 15);
  assert.equal(Number(differences[7].toFixed(1)), own.vlivCloveka.mista["Point Lay"].teplota_c.rozdil[1]);
});

test("publishes the sea ice animals article with results that follow from the published data", async () => {
  const path = "/dusledky/zvirata-bez-morskeho-ledu/";
  const assets = "/media/dusledky/zvirata-bez-morskeho-ledu/";
  const [html, own, data, ice, sources, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "data.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "led-hudsonuv-zaliv.csv", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Lední medvědi a další zvířata bez mořského ledu</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["hmotnost", "leto-2021", "doba-bez-ledu", "cesta", "mladata-tulenu", "tucnaci", "populace", "zaveje", "vliv-cloveka", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vypocet.py", "graf.py", "led.py", "led-hudsonuv-zaliv.csv", "modely.py", "modely-led.csv"]) {
    assert.ok(body.includes(assets + file), file);
    await access(new URL("dist/client" + assets + file, root));
  }
  const uncertainty = body.match(/<summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  const text = body.replace(/<!-- -->/g, "");
  // Průměr devatenácti medvědů, kteří zhubli, si čtenář spočítá z tabulky hmotností.
  const rates = data.medvedi.hodnoty.map(bear => (bear.druheKg - bear.prvniKg) / bear.dni);
  const losses = rates.filter(rate => rate < 0);
  assert.equal(rates.length, 20);
  assert.equal(losses.length, 19);
  assert.equal((losses.reduce((sum, rate) => sum + rate, 0) / losses.length).toFixed(1), "-1.0");
  assert.ok(text.includes("dává průměr 1,0 kilogramu denně"));
  // Období bez ledu v roce 2021 z denních hodnot vyhlazených pětidenním průměrem.
  const [head, ...rows] = ice.trim().split(/\r?\n/).map(row => row.split(","));
  const column = head.indexOf("2021");
  const cover = rows.filter(([day]) => day !== "02-29").map(row => Number(row[column]));
  const days = cover.filter((_, day) => {
    const window = cover.slice(Math.max(0, day - 2), day + 3);
    return window.reduce((sum, value) => sum + value, 0) / window.length < own.led.mezProcent;
  }).length;
  assert.equal(days, own.led.rok2021.dni);
  assert.ok(text.includes("skoro žádný po " + days + " dní"));
  const { "1981-1989": before, "2017-2026": now } = own.led.prumery;
  assert.ok(text.includes("plochy průměrně " + Math.round(before) + " dní, v letech 2017 až 2026 už " + Math.round(now) + " dní"));
  const influence = Object.values(own.vlivCloveka).map(model => Math.round(model.rozdil)).sort((a, b) => a - b);
  assert.deepEqual(influence, [9, 20, 28]);
  assert.ok(text.includes("o 9, 20 nebo 28 dní"));
});

test("publishes the low water article with counts that follow from the published data", async () => {
  const path = "/dusledky/nizka-voda-a-ricni-plavba/";
  const assets = "/media/dusledky/nizka-voda-a-ricni-plavba/";
  const [html, data, own, sources, sitemap] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "data.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Nízká voda a říční plavba</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["pocasi-a-naklad", "vyvoj", "cesta", "lode", "prehrady", "naklad", "naklad-podle-vody", "vliv-oteplovani", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vypocet.py", "graf.py"]) {
    assert.ok(body.includes(assets + file), file);
  }
  // Průměr v textu musí vyjít ze čtvrtletních hodnot a počtů dnů, které si čtenář stáhne.
  const quarters = data.naklad_eurostat.ctvrtleti_mezinarodni_tis_t;
  const days = own.naklad_a_nizka_voda.dny_ve_ctvrtleti;
  const mean = keep => {
    const values = Array.from({ length: 10 }, (_, i) => 1997 + i)
      .flatMap(year => quarters[year].filter((_, quarter) => keep(days[year][quarter])));
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  };
  assert.equal(Math.round(mean(count => count <= 10)), 261);
  assert.equal(Math.round(mean(count => count > 45)), 103);
  assert.equal(own.nizka_voda.usti_dny_stav_nejvys_160_cm[2018], 213);
});

test("publishes the shell acidification article with larval shares that follow from the published data", async () => {
  const path = "/dusledky/okyselovani-more-a-schranky/";
  const assets = "/media/dusledky/okyselovani-more-a-schranky/";
  const [html, data, own, sources, sitemap, projection] = await Promise.all([
    readFile(new URL("dist/client" + path + "index.html", root), "utf8"),
    readFile(new URL("dist/client" + assets + "data.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client" + assets + "vypocty.json", root), "utf8").then(JSON.parse),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
    readFile(new URL("dist/client/projekce/okyselovani-oceanu/index.html", root), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Okyselování moře a život se schránkami</h1>"));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  assert.ok(projection.includes('href="' + path + '"'));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  for (const match of body.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
    assert.ok(sources.includes('id="' + match[1] + '"'), match[1]);
  }
  const graphs = ["lihen-2008", "ctyri-skupiny", "cesta", "nasyceni", "skupiny", "sbirky", "francie", "podil-cloveka", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "vypocet.py", "graf.py"]) {
    assert.ok(body.includes(assets + file), file);
  }
  // Podíly v textu musí vyjít z 64 zveřejněných pokusů a ze vzorce, který si čtenář může dosadit.
  const oysters = data.nasyceni_a_larvy.ustrice_velka;
  assert.equal(oysters.length + data.nasyceni_a_larvy.slavka_stredomorska.length, 64);
  const share = keep => {
    const values = oysters.filter(keep).map(row => row.podil_normalnich * 100);
    return Math.round(values.reduce((sum, value) => sum + value, 0) / values.length);
  };
  assert.equal(share(row => row.nasyceni < 0.7), 24);
  assert.equal(share(row => row.nasyceni >= 1.4), 91);
  assert.equal(share(row => row.nasyceni >= 1.4 && row.co2_uatm > 1000), 90);
  assert.equal(own.nasyceni_pri_nulove_vyrobe, 1.75);
  const [slope, intercept] = data.plovouci_plzi.koeficienty;
  assert.equal(Math.round(slope * Math.log(1.05) + intercept), 58);
});

test("publishes the harvest article from the existing frost tile with results that follow from the published data", async () => {
  const site = new URL("dist/client/", root);
  const path = "/dusledky/jarni-mraz-v-sadech/";
  const [html, directory, catalogue, sitemap] = await Promise.all([
    readFile(new URL(path.slice(1) + "index.html", site), "utf8"),
    readFile(new URL("dusledky/index.html", site), "utf8"),
    readFile(new URL("zdroje/index.html", site), "utf8"),
    readFile(new URL("sitemap.xml", site), "utf8"),
  ]);
  assert.match(html, /<h1>Jarní mráz a úroda<\/h1>/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.ok(html.includes('href="/dusledky/#tema-jarni-mraz-v-sadech"'));
  assert.ok(directory.includes('href="' + path + '"'), "The directory must link to the article");
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));

  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body && !html.includes("citation--missing"));
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)">/g)].map(match => match[1]),
    ["cesko", "delsi-obdobi", "cesta", "plodiny", "evropa", "ochrana", "vyvoj", "srovnani-vysledku", "vliv-oteplovani", "vyhled", "nejistoty", "shrnuti"]);
  // Kotvy z předchozí verze článku zůstávají platné.
  for (const id of ["jablka", "ovocne-druhy", "vinice", "jednotlive-stromy", "styrsko-2016", "raseni", "psenice", "ceske-stanice", "severni-polokoule", "francie-2021", "vyhled-jablone"]) {
    assert.ok(body.includes('id="' + id + '"'), id);
  }
  const fruit = body.match(/<table aria-describedby="ovoce-podklady">([\s\S]*?)<\/table>/)?.[1];
  const fruitRows = [...fruit.matchAll(/<th scope="row">([^<]+)<\/th><td>([\d\s]+)<\/td><td>([\d\s]+)<\/td><td>(\d+)<\/td>/g)]
    .map(([, name, harvest, average, share]) => [name, Number(harvest.replace(/\s/g, "")), Number(average.replace(/\s/g, "")), Number(share)]);
  assert.equal(fruitRows.length, 11);
  // ÚKZÚZ počítá podíly z nezaokrouhlených tun, proto se mohou lišit o jeden procentní bod.
  for (const [name, harvest, average, share] of fruitRows) assert.ok(Math.abs(100 * harvest / average - share) < 1, name);
  // Součet zahrnuje i angrešt, který má v původní tabulce sklizeň 0 a průměr 1 tunu.
  const speciesRows = fruitRows.slice(0, -1);
  assert.ok(Math.abs(speciesRows.reduce((sum, row) => sum + row[1], 0) - fruitRows.at(-1)[1]) <= 2);
  assert.ok(Math.abs(speciesRows.reduce((sum, row) => sum + row[2], 0) + 1 - fruitRows.at(-1)[2]) <= 3);
  const table = body.match(/<table aria-describedby="psenice-podklady">([\s\S]*?)<\/table>/)?.[1];
  assert.ok(table);
  const rows = [...table.matchAll(/<th scope="row">[^<]+<\/th><td>([\d\s]+)<\/td><td>([\d\s]+)<\/td>/g)]
    .map(([, grains, yieldKg]) => [grains, yieldKg].map(cell => Number(cell.replace(/\s/g, ""))));
  assert.deepEqual(rows, [[15890, 6822], [14804, 6783], [9586, 4679]]);
  const lossPercent = Math.round(100 * (rows[0][1] - rows[2][1]) / rows[0][1]);
  assert.ok(body.replace(/\s/g, "").includes(lossPercent + "%"));

  const sourceIds = new Set([...html.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(match => match[1]));
  for (const id of ["DATA_UKZUZ_Sklizen_Ovoce_2024", "WEB_MZE_Reva_Vinna_2025", "DOI_10_1111_jac_12319",
    "DOI_10_3390_genes13040578", "DATA_Agreste_Cukrovka_2021", "DATA_Drepper_2022_Vynosy", "DOI_10_5194_nhess_23_1045_2023",
    "DOI_10_1371_journal_pone_0200201", "DOI_10_1007_s10584_019_02570_y", "DOI_10_1073_pnas_1920816117",
    "DOI_10_1007_s00704_023_04671_2", "DOI_10_1016_j_eja_2026_128288", "DATA_Dusledky_Jarni_Mraz_2026"]) {
    assert.ok(sourceIds.has(id), id);
  }

  const assets = "media/dusledky/jarni-mraz-v-sadech/";
  const [own, data, yearly, yields] = await Promise.all([
    readFile(new URL(assets + "vypocty.json", site), "utf8").then(JSON.parse),
    readFile(new URL(assets + "data.json", site), "utf8").then(JSON.parse),
    readFile(new URL(assets + "mrazy-po-letech.csv", site), "utf8"),
    readFile(new URL(assets + "urody-csu.csv", site), "utf8"),
  ]);
  const graphs = ["duben-2024", "sklizen", "vztah", "cesta", "druhy", "nahrada", "psenice", "ochrana", "vyvoj", "podil-oteplovani", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "graf.py"]) {
    assert.ok(body.includes("/" + assets + file), file);
  }
  for (const file of [...graphs.map(name => name + ".svg"), "vypocet.py", "modely.py", "stanice.csv", "tresen-a-stanice.csv"]) {
    await access(new URL(assets + file, site));
  }
  const uncertainty = body.match(/<summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);

  // Průměry, korelace a pětiletý průměr v textu musí vyjít ze souborů, které si čtenář stáhne.
  const parse = text => {
    const [head, ...lines] = text.trim().split(/\r?\n/).map(row => row.split(","));
    return new Map(lines.map(row => [Number(row[0]), Object.fromEntries(head.map((name, i) => [name, row[i]]))]));
  };
  const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
  const frost = parse(yearly);
  const share = (column, first, last) => Math.round(100 * mean([...frost]
    .filter(([year]) => year >= first && year <= last).map(([, row]) => Number(row[column]))));
  const text = body.replace(/<!-- -->/g, "");
  assert.ok(text.includes("průměrně " + share("podil", 1961, 1990) + " % stanic a v letech 1996–2025 " + share("podil", 1996, 2025) + " %"));
  assert.ok(text.includes("v průměru " + share("podil_jablone", 1961, 1990) + " % stanic, v letech 1996–2025 " + share("podil_jablone", 1996, 2025) + " %"));
  const pairs = [...parse(yields)].map(([year, row]) => [Number(frost.get(year).podil_jablone), Number(row.jablka_kg_na_strom)]);
  assert.equal(pairs.length, 16);
  const centre = [0, 1].map(i => mean(pairs.map(pair => pair[i])));
  const spread = (a, b) => mean(pairs.map(pair => (pair[a] - centre[a]) * (pair[b] - centre[b])));
  const correlation = (spread(0, 1) / Math.sqrt(spread(0, 0) * spread(1, 1))).toFixed(2);
  assert.equal(Number(correlation), own.jablone.korelaceSUrodou);
  assert.ok(text.includes("korelace " + correlation.replace("-", "−").replace(".", ",")));
  const tons = data.jablkaProdukcniSady.tuny;
  assert.equal(Math.round(mean([2019, 2020, 2021, 2022, 2023].map(year => tons[year]))), 113882);
  for (const [key, label] of [["hlavni", "zasáhl "], ["jablone", "i bez něj "]]) {
    assert.ok(text.includes(label + Math.round(100 * own.podilCloveka[key].souhrn.podilBez.median) + " % případů"), key);
  }
  for (const id of sourceIds) assert.ok(catalogue.includes('id="' + id + '"'), id);
  const related = [...body.matchAll(/href="\/((?:pozorovani|mechanismy)\/[^"]+\/)#([^"]+)"/g)];
  assert.ok(related.some(([, route]) => route.startsWith("pozorovani/")));
  assert.ok(related.some(([, route]) => route.startsWith("mechanismy/")));
  for (const [, route, id] of related) {
    const target = await readFile(new URL(route + "index.html", site), "utf8");
    assert.ok(target.includes('id="' + id + '"'), route + "#" + id);
  }
});

test("publishes the flood consequences article with Krnov as one of its sections", async () => {
  const page = "/dusledky/povodne/";
  const media = "/media/dusledky/povoden-v-krnove/";
  const [html, sources, directory, sitemap, geometry, map] = await Promise.all([
    readFile(new URL("dist/client" + page + "index.html", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/dusledky/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
    readFile(new URL("dist/client" + media + "rozliv.geojson", root), "utf8"),
    readFile(new URL("dist/client" + media + "rozliv.png", root)),
  ]);
  assert.match(html, /<h1>Povodně a jejich následky<\/h1>/);
  assert.ok(html.includes('href="/dusledky/#tema-povodne"'));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + page + "</loc>"));
  assert.ok(directory.includes('"povoden-v-krnove":"povodne"'), "legacy topic anchor");

  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body && !html.includes("citation--missing"));
  assert.doesNotMatch(body.replace(/&[a-z#0-9]+;/gi, ""), /;/, "Czech article text must not contain semicolons");
  // Článek se jmenuje podle důsledku. Místní událost je oddíl s vlastními pododdíly.
  const sections = [...body.matchAll(/<h2 id="([^"]+)">/g)].map(match => match[1]);
  assert.deepEqual(sections, ["zari-2024", "krnov", "cesta", "ceske-povodne", "skupiny", "evropa", "velikost-skod", "vyvoj",
    "prehledove-studie", "vliv-oteplovani", "vyhled", "nejistoty", "shrnuti"]);
  // Kotvy z předchozí verze článku zůstávají platné.
  for (const id of ["skody-2024", "domacnosti-a-site", "srpen-2002-a-cerven-2013", "evropa-2024", "nemecko-2021", "obeti",
    "vyse-skod", "dvojice-povodni", "nize-boris", "zapadni-evropa-2021", "podil-na-ztratach"]) {
    assert.ok(body.includes('id="' + id + '"'), id);
  }
  const contents = articleContents(html);
  assert.ok(contents);
  const headings = [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]), headings);
  const krnov = body.slice(body.indexOf('<h2 id="krnov">'), body.indexOf('<h2 id="cesta">'));
  for (const id of ["mestske-domy", "mapa-rozlivu", "domy-v-zaplavenem-uzemi", "opava-a-opavice"]) {
    assert.ok(krnov.includes('<h3 id="' + id + '">'), id);
  }
  assert.match(krnov, /<th scope="row">Bytové<\/th><td>81<\/td><td>103<\/td>/);
  for (const file of ["rozliv.png", "rozliv.geojson", "rozliv.py"]) {
    assert.ok(krnov.includes('href="' + media + file + '"'), file);
  }
  assert.equal(map.readUInt32BE(16), 1800);
  assert.equal(map.readUInt32BE(20), 1200);
  const feature = JSON.parse(geometry);
  assert.ok(["Polygon", "MultiPolygon"].includes(feature.geometry.type));
  assert.equal(feature.properties.kategorie, 1);

  // Čísla v tabulkách musí vyjít ze souborů, které si čtenář stáhne.
  const assets = "media/dusledky/povodne/";
  const [own, data] = await Promise.all(["vypocty.json", "data.json"]
    .map(file => readFile(new URL("dist/client/" + assets + file, root), "utf8").then(JSON.parse)));
  const graphs = ["vlastnici", "krnov", "cesta", "skody", "obeti-misto", "dusevni-zdravi", "opatreni", "vyvoj", "vlivy", "vliv-oteplovani", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "graf.py", "krnov-hladina.csv", "krnov-srazky.csv", "krnov-prutoky-modely.csv"]) {
    assert.ok(body.includes("/" + assets + file), file);
    await access(new URL("dist/client/" + assets + file, root));
  }
  await access(new URL("dist/client/" + assets + "vypocet.py", root));
  const number = cell => Number(cell.replace(",", "."));
  const rowsOf = id => [...body.match(new RegExp('<table aria-describedby="' + id + '">([\\s\\S]*?)<\\/table>'))[1]
    .matchAll(/<th scope="row">([^<]+)<\/th>((?:<td>[^<]*<\/td>)+)/g)]
    .map(([, name, cells]) => [name, ...[...cells.matchAll(/<td>([^<]*)<\/td>/g)].map(([, cell]) => number(cell))]);
  const floods = rowsOf("ceske-povodne-podklady");
  assert.equal(floods.length, own.ceskeSkody.povodne.length);
  const index = own.ceskeSkody.indexHicp;
  own.ceskeSkody.povodne.forEach((flood, i) => {
    const source = data.ceskePovodne.hodnoty[i];
    assert.deepEqual(floods[i].slice(1), [source.zemreli, source.skodaMldKc, Math.round(flood.ceny2024), Number(flood.podilHdpProcent.toFixed(1))], floods[i][0]);
    assert.ok(Math.abs(source.skodaMldKc * index[2024] / index[flood.rok] - flood.ceny2024) < 0.06, String(flood.rok));
  });
  for (const [region, before, after] of rowsOf("povodne-2002-2013-podklady")) {
    assert.deepEqual([before, after], Object.values(own.ceskeSkody.krajeMldKc[region]), region);
  }
  assert.equal(data.skodyPodleVlastnika2024.hodnoty.reduce((sum, [, value]) => sum + value, 0).toFixed(1), "68.0");
  const text = body.replace(/<!-- -->/g, "").replace(/\s+/g, " ");
  const europe = own.evropskePovodne.zemreliRekyADeste;
  for (const deaths of Object.values(europe)) assert.ok(text.includes(String(deaths).replace(/^(\d)/, "$1 ")), String(deaths));
  const flows = Object.values(own.nazornyPrevodProOpavu).map(({ prutok }) => prutok).sort();
  assert.ok(text.includes(flows.join(" až ")));

  // Rozsah a stavba podle CONSEQUENCES.md, oddílů 5 a 6.
  const words = value => value.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length;
  const main = body.replace(/<details[\s\S]*?<\/details>|<figure[\s\S]*?<\/figure>/g, " ");
  assert.ok(words(body) >= 4500 && words(main) >= 3600, words(body) + " / " + words(main));
  const collapsible = [...body.matchAll(/<summary>([^<]+)<\/summary>([\s\S]*?)<\/details>/g)];
  assert.ok(collapsible.length <= 5);
  const uncertainty = collapsible.find(([, summary]) => summary.startsWith("Podrobný rozbor nejistot"))?.[2];
  assert.ok(uncertainty && words(uncertainty) <= 600, String(uncertainty && words(uncertainty)));

  const sourceIds = new Set([...html.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(match => match[1]));
  for (const id of ["DOC_MV_Povodne_2024_Vyhodnoceni", "DOC_MMR_Strategie_Obnovy_2024", "DOC_Krnov_Mestske_Domy_2024",
    "DOC_Puncochar_2015_Prevence_Povodni", "DOI_10_3390_w11081682", "DOI_10_1002_2017EF000606", "DATA_Dusledky_Povodne_2026",
    "DOI_10_5194_essd_16_5145_2024", "DOI_10_5194_nhess_14_1731_2014", "DOI_10_1186_s12889_016_4000_2",
    "DOI_10_1038_s41467_018_04253_1", "DOI_10_1126_sciadv_adt7068", "DOI_10_1126_sciadv_aef7703",
    "DOI_10_1038_s41558_022_01540_0"]) {
    assert.ok(sourceIds.has(id), id);
  }
  for (const id of sourceIds) assert.ok(sources.includes('id="' + id + '"'), id);
  const related = [...body.matchAll(/href="\/((?:pozorovani|mechanismy)\/[^"]+\/)#([^"]+)"/g)];
  assert.ok(related.some(([, route]) => route.startsWith("pozorovani/")));
  assert.ok(related.some(([, route]) => route.startsWith("mechanismy/")));
});

test("keeps the former Krnov flood address as a redirect to the flood article", async () => {
  const [html, sitemap] = await Promise.all([
    readFile(new URL("dist/client/dusledky/povoden-v-krnove/index.html", root), "utf8"),
    readFile(new URL("dist/client/sitemap.xml", root), "utf8"),
  ]);
  assert.match(html, /<meta http-equiv="refresh" content="0; url=\/dusledky\/povodne\/#krnov"/i);
  assert.ok(html.includes('location.replace("/dusledky/povodne/" + (location.hash || "#krnov"))'));
  assert.ok(html.includes('href="/dusledky/povodne/#krnov"'));
  assert.match(html, /<link rel="canonical" href="https:\/\/klimatologie\.eu\/dusledky\/povodne\/?"/);
  assert.ok(!sitemap.includes("/dusledky/povoden-v-krnove/"));
});

test("publishes the wheat heat and drought article with results that follow from the published data", async () => {
  const site = new URL("dist/client/", root);
  const path = "/dusledky/horko-sucho-a-vynos-psenice/";
  const [html, directory, catalogue, sitemap] = await Promise.all([
    readFile(new URL(path.slice(1) + "index.html", site), "utf8"),
    readFile(new URL("dusledky/index.html", site), "utf8"),
    readFile(new URL("zdroje/index.html", site), "utf8"),
    readFile(new URL("sitemap.xml", site), "utf8"),
  ]);
  assert.match(html, /<h1>Horko, sucho a výnos pšenice<\/h1>/);
  assert.match(html, /<time dateTime="\d{4}-\d{2}-\d{2}">[^<]+<\/time>/i);
  assert.ok(html.includes('href="/dusledky/#tema-horko-sucho-a-vynos-psenice"'));
  assert.ok(directory.includes('href="' + path + '"'), "The directory must link to the article");
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));

  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body && !html.includes("citation--missing"));
  assert.doesNotMatch(body.replace(/&[a-z#0-9]+;/gi, ""), /;/, "Czech article text must not contain semicolons");
  const contents = articleContents(html);
  assert.ok(contents);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]),
    [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]));
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)">/g)].map(match => match[1]),
    ["ruzyne", "ceska-sklizen", "cesta-k-zrnu", "puda-a-kraje", "evropa", "ochrana", "vyvoj", "srovnani-studii", "vliv-oteplovani", "vyhled", "nejistoty", "shrnuti"]);
  // Kotvy z předchozí verze článku zůstávají platné.
  for (const id of ["teplota-porostu", "rok-2018", "sklizne-2012-2023", "sucho-od-roku-1961", "evropa-2018", "sucha-a-vedra-1964-2015", "kveteni-a-rust-zrna", "souhrn-pokusu", "stupen-otepleni", "evropske-vynosy", "kazachstan"]) {
    assert.ok(body.includes('id="' + id + '"'), id);
  }

  // Standard CONSEQUENCES.md: rozsah, rozbor nejistot a odpověď před prvním nadpisem.
  const words = (part) => part.replace(/<[^>]+>/g, " ").split(/\s+/).filter(word => /[\p{L}\d]/u.test(word)).length;
  const main = body.replace(/<(details|figure|table)\b[\s\S]*?<\/\1>/g, " ");
  assert.ok(words(main) >= 3600, "main text: " + words(main));
  assert.ok(words(body) >= 4500, "whole article: " + words(body));
  const uncertainty = body.match(/<summary>Podrobný rozbor nejistot<\/summary>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && words(uncertainty) <= 600, "uncertainty analysis: " + words(uncertainty ?? ""));
  assert.equal([...main.slice(0, main.indexOf("<h2")).matchAll(/<p>/g)].length, 3);

  const table = body.match(/<table aria-describedby="ruzyne-podklady">([\s\S]*?)<\/table>/)?.[1];
  assert.ok(table);
  const rows = [...table.matchAll(/<th scope="row">[^<]+<\/th><td>([\d,]+)<\/td><td>([\d,]+)<\/td>/g)]
    .map(([, yieldTons, canopy]) => [yieldTons, canopy].map(cell => Number(cell.replace(",", "."))));
  assert.deepEqual(rows, [[4.12, 36.05], [7.03, 32.7], [8.19, 26.9]]);
  assert.equal(Math.round(100 * (rows[1][0] - rows[0][0]) / rows[1][0]), 41);
  const text = body.replace(/<!-- -->/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ");
  assert.ok(text.includes("773 678 hektarů") && text.includes("4 227 344 tun"));
  assert.equal((4227344 / 773678).toFixed(2), "5.46");
  assert.match(body, /<th\b[^>]*scope="col"[^>]*>Místo a období<\/th>/);

  // Každý graf má soubor, data i skript a čísla v textu vycházejí ze souborů, které si čtenář stáhne.
  const assets = "media/dusledky/horko-sucho-a-vynos-psenice/";
  const graphs = ["ruzyne-2018", "vynosy", "skupiny", "cesta", "doba-horka", "oblasti", "zavlaha", "vyvoj-pocasi", "podil-cloveka", "vyhled"];
  for (const file of [...graphs.map(name => name + ".svg"), "data.json", "vypocty.json", "graf.py"]) {
    assert.ok(body.includes("/" + assets + file), file);
  }
  for (const file of [...graphs.map(name => name + ".svg"), "vypocet.py", "stanice.csv", "vynosy-csu.csv", "vynosy-oblasti.csv", "ruzyne-2018.csv"]) {
    await access(new URL(assets + file, site));
  }
  const [own, data, yearly] = await Promise.all([
    readFile(new URL(assets + "vypocty.json", site), "utf8").then(JSON.parse),
    readFile(new URL(assets + "data.json", site), "utf8").then(JSON.parse),
    readFile(new URL(assets + "roky.csv", site), "utf8"),
  ]);
  assert.deepEqual(data.ruzyne.hodnoty[0].bezDeste[0], rows[0][0]);
  const [head, ...lines] = yearly.trim().split(/\r?\n/).map(row => row.split(","));
  const years = lines.map(row => Object.fromEntries(head.map((name, i) => [name, row[i]])));
  assert.equal(years.length, 66);
  const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;
  for (const [name, group] of Object.entries(own.skupiny)) {
    const values = years.filter(row => row.skupina === name && row.rok !== "2026").map(row => Number(row.odchylka_procent));
    assert.equal(values.length, group.let, name);
    assert.ok(Math.abs(mean(values) - group.prumer) < 0.1, name);
  }
  const yieldOf = year => Number(years.find(row => row.rok === String(year)).vynos_t_ha);
  const versusFive = year => Math.round(100 * (1 - yieldOf(year) / mean([1, 2, 3, 4, 5].map(step => yieldOf(year - step)))));
  assert.ok(text.includes("asi o " + versusFive(2018) + " % nižší než v průměru předchozích pěti let, v nejhorším roce 2012 o " + versusFive(2012) + " %"));
  const czech = (value) => String(Math.abs(value)).replace(".", ",");
  assert.ok(text.includes("v průměru o " + czech(own.vztah.sklonProcentNaStupen) + " % nižší, s rozpětím " + own.vztah.sklonRozpeti95.map(czech).reverse().join(" až ") + " %"));
  assert.ok(text.includes("v průměru o " + czech(own.lidskyVlivKvetenCerven.prumer) + " °C teplejší"));

  const sourceIds = new Set([...html.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(match => match[1]));
  for (const id of ["DOI_10_3390_agronomy12122941", "DOI_10_3390_agriculture13071315", "DATA_CSU_Sklizen_2018", "2010_Talukder_Horko_Kveteni",
    "DOI_10_1371_journal_pone_0285218", "DOI_10_1016_j_agrformet_2026_111189", "DOI_10_1088_2752_5295_ad53f7", "DOI_10_1088_2752_5295_ae541a",
    "DATA_CSU_Sklizen_2023", "DATA_CSU_Zemedelstvi_1918_2024", "DOI_10_1007_s00704_009_0148_3", "DOI_10_1098_rstb_2019_0510", "DOI_10_1088_1748_9326_abf004",
    "DOI_10_1073_pnas_1701762114", "DOI_10_1073_pnas_1409606112", "DOI_10_1038_s41467_018_06525_2", "DATA_Dusledky_Psenice_2026"]) {
    assert.ok(sourceIds.has(id), id);
  }
  for (const id of sourceIds) assert.ok(catalogue.includes('id="' + id + '"'), id);
  const related = [...body.matchAll(/href="\/((?:pozorovani|mechanismy)\/[^"]+\/)#([^"]+)"/g)];
  assert.ok(related.some(([, route]) => route.startsWith("pozorovani/")));
  assert.ok(related.some(([, route]) => route.startsWith("mechanismy/")));
  for (const [, route, id] of related) {
    const target = await readFile(new URL(route + "index.html", site), "utf8");
    assert.ok(target.includes('id="' + id + '"'), route + "#" + id);
  }
});

test("publishes the coral bleaching article with graphs that match their published data", async () => {
  const site = new URL("dist/client/", root);
  const path = "/dusledky/beleni-a-obnova-koralu/";
  const media = "media/dusledky/beleni-a-obnova-koralu/";
  const [html, catalogue, sitemap, data, script] = await Promise.all([
    readFile(new URL(path.slice(1) + "index.html", site), "utf8"),
    readFile(new URL("zdroje/index.html", site), "utf8"),
    readFile(new URL("sitemap.xml", site), "utf8"),
    readFile(new URL(media + "data.json", site), "utf8").then(JSON.parse),
    readFile(new URL(media + "graf.py", site), "utf8"),
  ]);
  assert.ok(html.includes("<h1>Bělení a obnova korálových útesů</h1>"));
  assert.ok(html.includes('href="/dusledky/#tema-beleni-a-obnova-koralu"'));
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu" + path + "</loc>"));
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);

  // Standard CONSEQUENCES.md: obsah, povinné části, rozsah a rozbor nejistot.
  const headings = [...body.matchAll(/<h[23] id="([^"]+)">/g)].map(match => match[1]);
  const contents = articleContents(html);
  assert.deepEqual([...contents.matchAll(/href="#([^"]+)"/g)].map(match => match[1]), headings);
  for (const id of ["doba-obnovy", "ochrana-koralu", "vyvoj-ve-svete", "prehledove-studie", "podil-oteplovani", "vyhled", "nejistoty"]) {
    assert.ok(headings.includes(id), id);
  }
  assert.equal(headings.at(-1), "shrnuti");
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion">/);
  const words = (part) => part.replace(/<[^>]+>/g, " ").split(/\s+/).filter(word => /[\p{L}\d]/u.test(word)).length;
  const main = body.replace(/<(details|figure|table)\b[\s\S]*?<\/\1>/g, " ");
  assert.ok(words(main) >= 3600, "main text: " + words(main));
  assert.ok(words(body) >= 4500);
  const details = [...body.matchAll(/<details\b[\s\S]*?<\/details>/g)].map(([part]) => part);
  // Rozbor nejistot a úplný seznam souborů na konci článku.
  assert.equal(details.length, 2);
  assert.ok(details[0].includes("<summary>Podrobný rozbor nejistot</summary>") && details[1].includes('id="data-a-postup"'));
  assert.ok(words(details[0]) <= 600, "uncertainty analysis: " + words(details[0]));
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[#\w]+;/g, " "), /;/);

  const sourceIds = new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(match => match[1]));
  assert.ok(sourceIds.size >= 35);
  for (const id of sourceIds) assert.ok(catalogue.includes('id="' + id + '"'), id);

  // Každý graf má soubor, data i skript a jeho hodnoty odpovídají datům.
  const images = [...body.matchAll(/src="\/(media\/dusledky\/beleni-a-obnova-koralu\/[^"]+\.svg)"/g)].map(match => match[1]);
  assert.equal(images.length, 10);
  for (const image of images) {
    const svg = await readFile(new URL(image, site), "utf8");
    assert.match(svg, /<svg\b/);
    assert.ok(script.includes(image.split("/").at(-1).replace(".svg", "")), image);
  }
  // Odkaz pod každým obrázkem a jednou v seznamu souborů.
  assert.equal(body.split(media + "data.json").length - 1, images.length + 1);
  assert.equal(body.split(media + "graf.py").length - 1, images.length + 1);

  const table = body.match(/<table aria-describedby="tri-oblasti-podklad">([\s\S]*?)<\/table>/)?.[1];
  const number = (value) => Number(value.replace(",", "."));
  const rows = [...table.matchAll(/<tr><th scope="row">[^<]+<\/th>([\s\S]*?)<\/tr>/g)].map(([, row]) =>
    [...row.matchAll(/<td>([\d,]+) \(([^)]+)\)<\/td>/g)].map(([, value, note]) => [number(value), ...note.split("–").map(number)]));
  for (const [i, part] of ["sever", "stred", "jih"].entries()) {
    const region = data.utes[part];
    assert.deepEqual(rows[i], [
      [region.nejnizsi.stred, region.nejnizsi.rok],
      ...["2024", "2025", "2026"].map(year => [region[year].stred, region[year].od, region[year].do]),
    ], part);
  }
  const { sever } = data.utes;
  assert.equal((100 * (sever["2024"].stred - sever["2025"].stred) / sever["2024"].stred).toFixed(1), "24.6");
  const cover = data.svet.pokryv.hodnoty;
  assert.equal(Math.round(100 * (1 - cover.at(-1).stred / cover[0].stred)), 15);

  for (const [, route, id] of body.matchAll(/href="\/((?:pozorovani|mechanismy)\/[^"]+\/)#([^"]+)"/g)) {
    const target = await readFile(new URL(route + "index.html", site), "utf8");
    assert.ok(target.includes('id="' + id + '"'), route + "#" + id);
  }
});

test("leaves local consequence fragments to the browser and other routes to the router", async () => {
  for (const [page, marker, fragments] of [
    ["/dusledky/", "tematicke-okruhy", ["#vedra-a-zdravi", "#tema-vedra-a-zdravi", ""]],
    ["/dusledky/vedra-a-zdravi/", "clanek-vedra-a-zdravi", ["#cesko", "#diagnozy", "#prehledove-studie", ""]],
    ["/dusledky/umrti-v-horkych-dnech/", "clanek-umrti-v-horkych-dnech", ["#dve-vlny", "#vyvoj", "#podil-oteplovani", "#vyhled", "#shrnuti", ""]],
    ["/dusledky/priliv-v-pobreznich-ulicich/", "clanek-priliv-v-pobreznich-ulicich", ["#pocet-dnu", "#bariery", "#podil-oteplovani", "#shrnuti", ""]],
    ["/dusledky/posun-jara-a-souhra-druhu/", "clanek-posun-jara-a-souhra-druhu", ["#jaro-2018", "#sykory", "#podil-oteplovani", "#shrnuti", ""]],
    ["/dusledky/permafrost-a-stavby/", "clanek-permafrost-a-stavby", ["#mapa-propadu", "#ochrana", "#podil-oteplovani", "#shrnuti", ""]],
    ["/dusledky/zvirata-bez-morskeho-ledu/", "clanek-zvirata-bez-morskeho-ledu", ["#leto-2021", "#svalbard", "#podil-cloveka", "#shrnuti", ""]],
    ["/dusledky/povodne/", "clanek-povodne", ["#krnov", "#mapa-rozlivu", "#opava-a-opavice", "#vliv-oteplovani", "#shrnuti", ""]],
    ["/dusledky/jarni-mraz-v-sadech/", "clanek-jarni-mraz", ["#cesko", "#psenice", "#shrnuti", ""]],
    ["/dusledky/horko-sucho-a-vynos-psenice/", "clanek-horko-sucho-psenice", ["#ruzyne", "#teplota-porostu", "#shrnuti", ""]],
    ["/dusledky/snih-a-letni-prutoky/", "clanek-snih-a-letni-prutoky", ["#vydra-2025", "#nadrze", "#podil-cloveka", "#shrnuti", ""]],
    ["/dusledky/sucho-a-voda-ve-studnich/", "clanek-sucho-a-voda-ve-studnich", ["#slatiny", "#kalifornie", "#podil-oteplovani", "#shrnuti", ""]],
    ["/dusledky/sucho-a-odumirani-smrku/", "clanek-sucho-a-odumirani-smrku", ["#krajina", "#smiseny-les", "#podil-oteplovani", "#shrnuti", ""]],
    ["/dusledky/okyselovani-more-a-schranky/", "clanek-okyselovani-more-a-schranky", ["#lihen", "#balt", "#podil-cloveka", "#shrnuti", ""]],
    ["/dusledky/nizka-voda-a-ricni-plavba/", "clanek-nizka-voda-a-ricni-plavba", ["#labe-2018", "#prehrady", "#podil-oteplovani", "#shrnuti", ""]],
    ["/dusledky/vytapeni-a-chlazeni-domu/", "clanek-vytapeni-a-chlazeni-domu", ["#vypocet", "#zatepleni", "#podil-oteplovani", "#shrnuti", ""]],
    ["/dusledky/beleni-a-obnova-koralu/", "clanek-beleni-koralu", ["#velky-utes", "#one-tree", "#doba-obnovy", "#podil-oteplovani", "#shrnuti", ""]],
  ]) {
    const html = await readFile(new URL("dist/client" + page + "index.html", root), "utf8");
    const beforeFirstHeading = html.slice(html.indexOf("<main"), html.indexOf("<h1>"));
    const guard = [...beforeFirstHeading.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((match) => match[1]).find((script) => script.includes(marker));
    assert.ok(guard && html.includes('id="' + marker + '"'), page);
    const location = new URL(page, "https://klimatologie.eu");
    const window = Object.assign(new EventTarget(), { location });
    let pageMounted = true;
    const document = { getElementById: (id) => id === marker && pageMounted };
    runInNewContext(guard, { window, location, document });
    const routed = [];
    window.addEventListener("popstate", () => routed.push(location.href));
    for (const hash of fragments) {
      location.hash = hash;
      window.dispatchEvent(new Event("popstate"));
    }
    assert.deepEqual(routed, []);
    for (const path of ["/pozorovani/", page + "?vyber=1"]) {
      location.href = new URL(path, location).href;
      window.dispatchEvent(new Event("popstate"));
    }
    pageMounted = false;
    location.href = new URL(page, location).href;
    window.dispatchEvent(new Event("popstate"));
    assert.deepEqual(routed.map((href) => href.replace(location.origin, "")), ["/pozorovani/", page + "?vyber=1", page]);
  }
});

test("publishes a complete, chronological history with traceable sources and stable anchors", async () => {
  const [html, eventsText, catalogue] = await Promise.all([
    readFile(new URL("dist/client/historie/index.html", root), "utf8"),
    readFile(new URL("app/data/history.ts", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const { historyEvents, historyBranches, historyCategories, historyPeriods, historyImportances, historyLegacyLinks } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(eventsText)).toString("base64")
  );
  assert.ok(historyEvents.length > 0);
  assert.equal(new Set(historyEvents.map(event => event.id)).size, historyEvents.length);
  assert.deepEqual(historyEvents.map(event => event.year), historyEvents.map(event => event.year).toSorted((a, b) => a - b));
  const rendered = [...html.matchAll(/<li\b[^>]*data-history-year="[^"]+"[^>]*>([\s\S]*?)<\/article><\/li>/g)];
  assert.equal(rendered.length, historyEvents.length, "Static HTML must contain the entire timeline without JavaScript");
  for (const [index, event] of historyEvents.entries()) {
    const card = rendered[index][0];
    assert.ok(card.includes('id="milnik-' + event.id + '"'));
    assert.ok(card.includes('data-history-year="' + event.year + '"'));
    assert.ok(card.includes('data-history-category="' + event.category + '"'));
    assert.doesNotMatch(card, /\shidden(?:=|>)/);
    assert.ok(Number.isInteger(event.importance) && Object.hasOwn(historyImportances, event.importance));
    assert.ok(card.includes('data-history-importance="' + event.importance + '"'));
    assert.ok(card.includes('aria-label="Důležitost ' + event.importance + ': ' + historyImportances[event.importance].label + '"'));
    assert.ok(card.includes(event.title));
    assert.ok(card.includes(event.dateMeaning));
    assert.ok(Object.hasOwn(historyCategories, event.category));
    assert.ok(Object.hasOwn(historyBranches, historyCategories[event.category].branch));
    assert.ok(card.includes('data-history-branch="' + historyCategories[event.category].branch + '"'));
    assert.ok(card.includes(historyBranches[historyCategories[event.category].branch]));
    assert.ok(card.includes(historyCategories[event.category].label));
    assert.equal(historyPeriods.filter(period => event.year >= period.from && event.year <= period.to).length, 1);
    assert.ok(event.paragraphs.length > 0);
    for (const paragraph of [...event.paragraphs, ...(event.sourceNotes ?? [])]) {
      assert.ok(paragraph.text.trim());
      assert.doesNotMatch(paragraph.text, /;/);
      assert.ok(paragraph.references.length > 0);
      for (const reference of paragraph.references) {
        assert.ok(card.includes('/zdroje/#' + reference.sourceId));
        assert.ok(catalogue.includes('id="' + reference.sourceId + '"'), reference.sourceId);
      }
    }
    if (event.image) {
      assert.ok(card.includes(event.image.src));
      assert.ok(card.includes(event.image.alt));
      assert.ok(card.includes(event.image.caption));
      assert.ok(card.includes(event.image.credit));
      assert.ok(catalogue.includes('id="' + event.image.sourceId + '"'));
      assert.ok((await readFile(new URL("public" + event.image.src, root))).length > 0);
    }
    for (const link of event.relatedLinks) {
      assert.ok(hasArticleLink(card, link.href));
      const [route, anchor] = link.href.split("#");
      const target = await readFile(new URL("dist/client" + route.replace(/\/$/, "") + "/index.html", root), "utf8");
      if (anchor) assert.ok(target.includes('id="' + anchor + '"'));
    }
  }
  // Curation must not break previously published links, including retired events.
  const publishedIds = [
    "1681_Mariotte", "1735_Hadley", "1742_Celsius", "1767_Saussure", "1801_Herschel",
    "1804_Leslie", "1824_Fourier", "1838_Pouillet", "1840_Agassiz", "1853_Brusel",
    "1854_MetOffice", "1856_Foote", "1860_Kirchhoff", "1862_Tyndall", "1864_Croll",
    "1870_US_WeatherService", "1879_Stefan_Boltzmann", "1884_Langley", "1894_Hogbom",
    "1896_Arrhenius", "1900_Planck", "1902_Stratosfera", "1919_Douglass",
    "1919_Parizska_Letecka_Umluva", "1919_Statni_Meteorologicky_Ustav", "1929_Radiosondy",
    "1929_SOLAS", "1935_Soil_Conservation_Act", "1936_Flood_Control_Act", "1938_Callendar",
    "1941_Milankovic", "1944_Chicagska_Umluva", "1952_Libby", "1950_WMO",
    "1950_Numericka_Predpoved", "1955_Emiliani", "1956_Plass", "1958_Keeling",
    "1967_Manabe_Wetherald", "1976_Hays_Imbrie_Shackleton", "1979_Charney", "1987_Vostok",
    "1988_IPCC", "1990_IPCC_FAR", "1992_UNFCCC", "1992_TOPEX_Poseidon", "1997_Kyoto",
    "2000_Argo", "2005_Barnett", "2013_Santer", "2015_Feldman", "2015_Paris",
  ];
  const anchorIds = [...historyEvents, ...historyLegacyLinks].map(event => event.id);
  assert.equal(new Set(anchorIds).size, anchorIds.length);
  for (const id of publishedIds) assert.ok(html.includes('id="milnik-' + id + '"'), id);
  for (const legacy of historyLegacyLinks) {
    assert.ok(!historyEvents.some(event => event.id === legacy.id));
    const notice = html.match(new RegExp('<aside\\b[^>]*id="milnik-' + legacy.id + '"[^>]*>[\\s\\S]*?</aside>'))?.[0];
    assert.ok(notice, legacy.id);
    assert.ok(notice.includes(legacy.title));
    assert.ok(notice.includes('href="#historicka-osa"'));
    for (const id of legacy.sourceIds) {
      assert.ok(notice.includes('/zdroje/#' + id));
      assert.ok(catalogue.includes('id="' + id + '"'));
    }
  }
  assert.equal(historyEvents.find(event => event.id === "1862_Tyndall").year, 1861);
  assert.equal(historyEvents.find(event => event.id === "1952_Libby").year, 1949);
  assert.doesNotMatch(html, /citation--missing|Předchozí milník|Další milník/);
});

test("keeps science and politics above scientific areas and hides unpopulated branches", async () => {
  const [html, eventsText] = await Promise.all([
    readFile(new URL("dist/client/historie/index.html", root), "utf8"),
    readFile(new URL("app/data/history.ts", root), "utf8"),
  ]);
  const { historyEvents, historyBranches, historyCategories, historyPeriods } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(eventsText)).toString("base64")
  );
  assert.match(html, /aria-label="Filtry historické osy"/);
  assert.match(html, /<button\b[^>]*data-history-branch="all"[^>]*aria-pressed="true"/);
  assert.doesNotMatch(html, /<select id="history-kind"|data-history-lane=/);
  assert.match(html, /role="status" aria-live="polite" aria-atomic="true"/);
  assert.match(html, /<noscript>/);
  const fieldsets = [...html.matchAll(/<fieldset\b([^>]*)>([\s\S]*?)<\/fieldset>/g)];
  const branches = fieldsets.find(fieldset => fieldset[2].includes("<legend>Část historie</legend>"));
  const science = fieldsets.find(fieldset => fieldset[2].includes("<legend>Oblast vědy</legend>"));
  assert.ok(branches && science, "Preserve both levels of the history hierarchy");
  assert.doesNotMatch(branches[1], /\bhidden\b/);
  assert.match(science[1], /\bhidden\b/, "Choose science before offering its subareas");
  const buttons = [...branches[2].matchAll(/<button\b[^>]*>([\s\S]*?)<\/button>/g)].map(match => match[0]);
  for (const [value, label] of Object.entries(historyBranches)) {
    const button = buttons.find(button => button.includes('data-history-branch="' + value + '"') && button.includes(">" + label));
    if (historyEvents.some(event => historyCategories[event.category].branch === value)) {
      assert.ok(button, "Missing top-level filter " + label);
      assert.ok(button.includes('aria-pressed="false"'));
    } else {
      assert.equal(button, undefined, "Do not publish an empty branch " + label);
    }
  }
  for (const value of ["observations", "methods", "mechanisms"]) {
    const category = historyCategories[value];
    assert.equal(category.branch, "science");
    assert.ok(science[2].includes('data-history-category="' + value + '"'));
    assert.ok(science[2].includes("<span>" + category.label + "</span>"));
    assert.ok(science[2].includes(category.description));
    assert.ok(!branches[2].includes('data-history-category="' + value + '"'));
  }
  assert.ok(science[2].includes('data-history-category="all"'));
  assert.ok(!science[2].includes('data-history-branch="politics"'));
  assert.doesNotMatch(branches[2] + science[2], /<button\b[^>]*aria-label=/, "Filter names come from their visible text");
  for (const period of historyPeriods) {
    assert.ok(html.includes('href="#' + period.id + '"'));
    assert.ok(html.includes('id="' + period.id + '"'));
    assert.ok(historyEvents.some(event => event.year >= period.from && event.year <= period.to));
  }
});

test("allows every importance combination with branches and areas and reveals linked milestones", async () => {
  const text = await readFile(new URL("app/components/historyFilters.ts", root), "utf8");
  const { matchesHistoryFilters, toggleHistoryImportance, historyFiltersForAnchor, defaultHistoryFilters, allHistoryFilters } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(text)).toString("base64")
  );
  const items = [
    { id: "core-method", branch: "science", category: "methods", importance: 1 },
    { id: "extended-observation", branch: "science", category: "observations", importance: 2 },
    { id: "further-mechanism", branch: "science", category: "mechanisms", importance: 3 },
    { id: "core-policy", branch: "politics", category: "politics", importance: 1 },
    { id: "extended-policy", branch: "politics", category: "politics", importance: 2 },
    { id: "further-policy", branch: "politics", category: "politics", importance: 3 },
  ];
  const select = filters => items.filter(item => matchesHistoryFilters(item, filters)).map(item => item.id);
  assert.deepEqual(select(defaultHistoryFilters), ["core-method", "core-policy"]);
  const combinations = [
    { importances: [], ids: [] },
    { importances: [1], ids: ["core-method", "core-policy"] },
    { importances: [2], ids: ["extended-observation", "extended-policy"] },
    { importances: [3], ids: ["further-mechanism", "further-policy"] },
    { importances: [1, 2], ids: ["core-method", "extended-observation", "core-policy", "extended-policy"] },
    { importances: [1, 3], ids: ["core-method", "further-mechanism", "core-policy", "further-policy"] },
    { importances: [2, 3], ids: ["extended-observation", "further-mechanism", "extended-policy", "further-policy"] },
    { importances: [1, 2, 3], ids: items.map(item => item.id) },
  ];
  for (const { importances, ids } of combinations) {
    assert.deepEqual(select({ ...defaultHistoryFilters, importances }), ids, JSON.stringify(importances));
  }
  assert.deepEqual(select(allHistoryFilters), items.map(item => item.id));
  assert.deepEqual(select({ ...defaultHistoryFilters, branch: "science", importances: [2, 3] }),
    ["extended-observation", "further-mechanism"]);
  assert.deepEqual(select({ ...allHistoryFilters, branch: "politics", importances: [2] }), ["extended-policy"]);
  assert.deepEqual(select({ ...allHistoryFilters, branch: "science", category: "methods" }), ["core-method"]);
  assert.deepEqual(select({ ...allHistoryFilters, branch: "politics", category: "methods" }), []);
  assert.deepEqual(select({ ...allHistoryFilters, branch: "science", category: "methods", importances: [2, 3] }), []);
  const filtered = Object.freeze({ branch: "science", category: "methods", importances: Object.freeze([1]) });
  const withoutOne = toggleHistoryImportance(filtered, 1);
  assert.deepEqual(withoutOne, { ...filtered, importances: [] });
  const withThree = toggleHistoryImportance(withoutOne, 3);
  assert.deepEqual(withThree, { ...filtered, importances: [3] });
  assert.deepEqual(toggleHistoryImportance(withThree, 1), { ...filtered, importances: [1, 3] });
  assert.deepEqual(filtered.importances, [1], "Toggling must not mutate earlier selections");
  assert.deepEqual(select(historyFiltersForAnchor(items, "#milnik-further-mechanism")), items.map(item => item.id));
  assert.equal(historyFiltersForAnchor(items, "#obdobi-1900-1969"), null);
  assert.equal(historyFiltersForAnchor(items, "#milnik-missing"), null);
});

test("publishes accessible importance controls and complete content without JavaScript", async () => {
  const [html, text, styles] = await Promise.all([
    readFile(new URL("dist/client/historie/index.html", root), "utf8"),
    readFile(new URL("app/data/history.ts", root), "utf8"),
    readFile(new URL("app/components/HistoryTimeline.module.css", root), "utf8"),
  ]);
  const { historyImportances } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(text)).toString("base64")
  );
  assert.ok(html.includes('aria-describedby="history-importance-help"'));
  assert.ok(html.includes("1 je nejvyšší důležitost"));
  for (const [value, importance] of Object.entries(historyImportances)) {
    const control = html.match(new RegExp('<input\\b[^>]*data-history-importance-option="' + value + '"[^>]*>'))?.[0];
    assert.ok(control, value);
    assert.ok(control.includes('type="checkbox"'));
    assert.ok(!control.includes("aria-label"), "The visible label names the checkbox: " + importance.label);
    assert.match(control, /\schecked(?:=|\s|\/?>)/, "Static view includes every level");
  }
  assert.ok(html.includes("Zaškrtněte libovolnou kombinaci"));
  assert.ok(html.includes("Vybrat všechny stupně"));
  assert.match(html, /<noscript><p>Filtry vyžadují JavaScript/);
  assert.match(styles, /\.legacyNotice\s*\{[^}]*display:\s*none/);
  assert.match(styles, /\.legacyNotice:target\s*\{[^}]*display:\s*block/);
});

test("restores all history filter combinations from shareable URLs, including an empty selection", async () => {
  const text = await readFile(new URL("app/components/historyFilters.ts", root), "utf8");
  const { historyFiltersFromSearch, historySearchForFilters, defaultHistoryFilters } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(text)).toString("base64")
  );
  const scopes = [
    { branch: "all", category: "all" },
    { branch: "science", category: "all" },
    { branch: "politics", category: "all" },
    { branch: "culture", category: "all" },
    ...["observations", "methods", "mechanisms"].map(category => ({ branch: "science", category })),
  ];
  for (const scope of scopes) {
    for (let mask = 0; mask < 8; mask++) {
      const filters = { ...scope, importances: [1, 2, 3].filter(value => mask & (1 << (value - 1))) };
      const search = historySearchForFilters(filters, "?utm_source=reference&oblast=methods");
      assert.deepEqual(historyFiltersFromSearch(search), filters);
      assert.equal(new URLSearchParams(search).get("utm_source"), "reference");
    }
  }
  assert.equal(historyFiltersFromSearch("?utm_source=reference"), null);
  assert.deepEqual(historyFiltersFromSearch("?vetev=invalid&oblast=methods&dulezitost=invalid"), defaultHistoryFilters);
  assert.deepEqual(historyFiltersFromSearch("?vetev=politics&oblast=methods&dulezitost=3,1,3,9"),
    { branch: "politics", category: "all", importances: [1, 3] });
  assert.deepEqual(historyFiltersFromSearch("?vetev=science&oblast=methods"),
    { branch: "science", category: "methods", importances: [1] });
});

test("publishes the global surface temperature article instead of the generic placeholder", async () => {
  const [article, evidencePage, evidence, styles] = await Promise.all([
    readFile(new URL("app/components/GmstArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.match(evidencePage, /GmstArticle/);
  assert.match(evidencePage, /title="Globální teplota u povrchu"/);
  assert.match(evidencePage, /title="Globální teplota u povrchu"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Globální teplota u povrchu vyjadřuje, jak se průměrná teplota/);
  assert.match(article, /Historie globálního výpočtu/);
  assert.match(article, /Jak vzniká globální výpočet/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.doesNotMatch(article, /Potřebné informace|article-glossary/);
  assert.match(article, /NOAAGlobalTemp v6\.1\.0/);
  assert.match(article, /HadCRUT\.5\.2\.0\.0/);
  assert.match(article, /NASA GISTEMP v4/);
  assert.match(article, /Berkeley Earth Land\/Ocean/);
  assert.match(article, /1,43 ± 0,13 °C/);
  assert.match(article, /1,09 °C/);
  assert.doesNotMatch(article, /časová řada/);
  assert.doesNotMatch(styles, /\.article-figure--scroll-wide \.article-figure__media/);
  assert.match(sourceCatalogueText, /10\.1002\/qj\.49706427503/);
  assert.doesNotMatch(sourceCatalogueText, /10\.1002\/qj\.49708737102/);
  assert.doesNotMatch(sourceCatalogueText, /10\.1038\/322430a0/);
  assert.doesNotMatch(sourceCatalogueText, /10\.1029\/94JD00548/i);
  assert.match(sourceCatalogueText, /10\.1029\/JD092iD11p13345/);
  assert.match(sourceCatalogueText, /10\.1029\/2010RG000345/);
  assert.match(sourceCatalogueText, /10\.1029\/2019JD032361/);
  assert.match(sourceCatalogueText, /10\.1175\/BAMS-D-24-0012\.1/);
  assert.match(sourceCatalogueText, /10\.1029\/2023JD040179/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-12-3469-2020/);
  assert.match(sourceCatalogueText, /giss\.nasa\.gov\/pubs\/docs\/1987\/1987_Hansen_ha00700d\.pdf/);
  assert.match(sourceCatalogueText, /metoffice\.gov\.uk\/hadobs\/hadcrut3\/HadCRUT3_accepted\.pdf/);
  assert.match(sourceCatalogueText, /repository\.library\.noaa\.gov\/view\/noaa\/66587/);
  assert.doesNotMatch(article, /DOI_10_1002_qj_49708737102|DOI_10_1038_322430a0|DOI_10_1029_94jd00548/);
  assert.match(article, /gistemp-stations-robinson\.png/);
  assert.match(article, /noaa-drifting-buoy-deployment\.jpg/);
  assert.match(article, /gistemp-five-year-anomaly-1880-2025\.mp4/);
  assert.match(article, /c3s-global-temperature-datasets-1850-2025\.png/);
  assert.match(article, /NASA Scientific Visualization Studio/);
  assert.match(article, /Copernicus \(C3S\) a evropské středisko ECMWF/);
  assert.match(sourceCatalogueText, /licence-to-use-copernicus-products/);
  assert.match(styles, /\.article-figure__media\s*\{/);
  assert.match(evidence, /slug: "gmst"[\s\S]*status: "hotovo"/);
});
test("publishes a full stratospheric temperature article instead of the generic placeholder", async () => {
  const [article, evidencePage, evidence, styles] = await Promise.all([
    readFile(new URL("app/components/StratosphericCoolingArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.match(evidencePage, /StratosphericCoolingArticle/);
  assert.match(evidencePage, /title="Teplota stratosféry"/);
  assert.match(evidencePage, /title="Teplota stratosféry"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Teplotou stratosféry označujeme teplotu vzduchu mezi tropopauzou a stratopauzou/);
  assert.doesNotMatch(article, /Potřebné informace|article-glossary/);
  assert.match(article, /váhová funkce/);
  assert.match(article, /noaa-atmosphere-temperature-profile\.png/);
  assert.match(article, /ncar-stratospheric-weighting-functions\.png/);
  assert.match(article, /ncar-stratospheric-temperature-1979-2024\.png/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /<h2 id="shrnuti">Shrnutí<\/h2>/);
  assert.match(article, /−0,25 ± 0,16 K za desetiletí/);
  assert.match(article, /State of the Climate in 2024/);
  assert.match(article, /Usage Restrictions: None/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.doesNotMatch(article, /atmosphere-with-ionosphere-cs\.svg/);
  assert.doesNotMatch(article, /jra3q-lower-stratosphere-comparison-2021\.png/);
  assert.doesNotMatch(article, /nasa-satellite-atmospheric-trends-1979-2005\.jpg/);
  assert.match(sourceCatalogueText, /10\.1029\/2008JD010421/);
  assert.match(sourceCatalogueText, /10\.1029\/2004JD005753/);
  assert.match(sourceCatalogueText, /10\.1175\/JCLI-D-11-00668\.1/);
  assert.match(sourceCatalogueText, /10\.1175\/2008JTECHA1176\.1/);
  assert.match(sourceCatalogueText, /10\.1175\/JTECH-D-16-0018\.1/);
  assert.match(sourceCatalogueText, /10\.1175\/JCLI-D-19-0998\.1/);
  assert.match(sourceCatalogueText, /10\.5194\/acp-24-12925-2024/);
  assert.match(sourceCatalogueText, /10\.1038\/s41612-022-00229-7/);
  assert.match(sourceCatalogueText, /10\.1029\/2003JD003909/);
  assert.match(sourceCatalogueText, /10\.1029\/2010RS004614/);
  assert.match(sourceCatalogueText, /10\.5067\/GHRC\/AMSU-A\/DATA401/);
  assert.match(sourceCatalogueText, /AlgorithmDescription_01B-10\.pdf/);
  assert.match(sourceCatalogueText, /repository\.library\.noaa\.gov\/view\/noaa\/41066/);
  assert.match(sourceCatalogueText, /wegc_steiner-etal_rs-2011_roforclimate\.pdf/);
  assert.match(sourceCatalogueText, /arl\.noaa\.gov\/wp-content\/uploads\/documents\/JournalPDFs\/FreeEtal\.JGR2005\.pdf/);
  assert.match(sourceCatalogueText, /Zou_Wang_JGR_2011_AMSU-A-1\.pdf/);
  assert.doesNotMatch(
    `${article}\n${sourceCatalogueText}`,
    /DOI_10_1002_2014jd021603|DOI_10_1007_s13143_017_0010_y|DOI_10_1016_s0273_1177_03_00591_x|DOI_10_1029_2009gl039777/,
  );
  assert.match(article, /Všechny odborné práce, metodické dokumenty a datové soubory použité v tomto článku lze otevřít bez/);
  assert.match(article, /noaa-radiosonde-balloon-1944\.jpg/);
  assert.doesNotMatch(styles, /\.article-figure--scroll-wide \.article-figure__media/);
  assert.match(evidence, /slug: "stratosfericke-ochlazovani"[\s\S]*status: "hotovo"/);
});

test("publishes a sourced ocean heat content article instead of the generic placeholder", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/OceanHeatArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /OceanHeatArticle/);
  assert.match(evidencePage, /title="Obsah tepla v oceánu"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Obsah tepla v oceánu vyjadřuje/);
  assert.match(article, /Jak vzniká globální výpočet/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /pan-2026-ohc-upper-2000m\.png/);
  assert.match(article, /noaa-ohc-trend-1993-2024\.png/);
  assert.match(article, /argo-float-deployment\.jpg/);
  assert.match(sourceCatalogueText, /10\.1038\/nature07080/);
  assert.match(sourceCatalogueText, /10\.1029\/2012GL051106/);
  assert.match(sourceCatalogueText, /10\.1126\/sciadv\.1601545/);
  assert.match(sourceCatalogueText, /10\.1175\/BAMS-D-15-00031\.1/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-16-3517-2024/);
  assert.match(sourceCatalogueText, /10\.1007\/s00376-026-5876-0/);
  assert.match(sourceCatalogueText, /10\.1029\/2024GL111229/);
  assert.match(sourceCatalogueText, /10\.1038\/s41597-026-06957-2/);
  assert.match(article, /21,6 ± 6,5 terawattu/);
  assert.match(article, /12,9 ± 1,8 terawattu/);
  assert.match(article, /18,6 milionu profilů vodního sloupce/);
  assert.match(article, /K odborným pracím uvádíme veřejný plný text bez předplatného/);
  assert.match(article, /zdrojů tohoto článku nepoužívají/);
  assert.doesNotMatch(
    article,
    /DOI_10_1126_science_287_5461_2225|DOI_10_1029_2008gl037155|DOI_10_1038_nature09043/,
  );
  // Levitus 2000 now supports the history timeline with an open full text.
  assert.doesNotMatch(sourceCatalogueText, /DOI_10_1029_2008gl037155|DOI_10_1038_nature09043/);
  const oceanHeatSourceIds = [
    ...article.matchAll(/<SourceLink id="([^"]+)"/g),
  ].map((match) => match[1]);
  assert.equal(new Set(oceanHeatSourceIds).size, 47);
  const renderedSources = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set(oceanHeatSourceIds)) {
    const start = renderedSources.indexOf('id="' + id + '"');
    assert.ok(start >= 0, "Missing ocean source " + id);
    const card = renderedSources.slice(start, renderedSources.indexOf("</article>", start));
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
  }
  assert.match(sourceCatalogueText, /repository\.library\.noaa\.gov\/view\/noaa\/73259\/noaa_73259_DS1\.pdf/);
  assert.match(sourceCatalogueText, /drum\.lib\.umd\.edu\/bitstreams\/e5f2ef03/);
  assert.match(sourceCatalogueText, /msdc\.qdio\.ac\.cn\/data\/metadata-special-detail/);
  assert.match(sourceCatalogueText, /scidb\.cn\/detail\?dataSetId=d216bc6517214dfba6646c4117a9b02f/);
  assert.match(article, /CC BY 4\.0/);
  assert.doesNotMatch(article, /Teplo je energie uložená ve vodě/);
  assert.doesNotMatch(article, /Tepelná energie/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "tepelny-obsah-oceanu"[\s\S]*status: "hotovo"/);
});

test("publishes a sourced atmospheric carbon dioxide article instead of the generic placeholder", async () => {
  const [article, evidencePage, evidence, styles] = await Promise.all([
    readFile(new URL("app/components/AtmosphericCo2Article.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
    readFile(new URL("app/globals.css", root), "utf8"),
  ]);

  assert.match(evidencePage, /AtmosphericCo2Article/);
  assert.match(evidencePage, /title="Oxid uhličitý v atmosféře"/);
  assert.match(evidencePage, /title="Oxid uhličitý v atmosféře"\s+meta="1\. ledna 2027"/);
  assert.match(article, /href="\/metody\/plynova-chromatografie\/?(?:#[^"]+)?"/);
  assert.match(article, /Atmosférický oxid uhličitý popisujeme podílem molekul CO₂ v suchém vzduchu/);
  assert.doesNotMatch(article, /Potřebné informace|article-glossary/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /315,98 ± 0,12 ppm/);
  assert.match(article, /425,62 ± 0,05 ppm/);
  assert.match(article, /noaa-mauna-loa-co2-monthly\.png/);
  assert.match(article, /noaa-global-co2-monthly\.png/);
  assert.match(article, /noaa-co2-800000-years\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 5);
  assert.match(sourceCatalogueText, /keeling_proceeding_1957\.pdf/);
  assert.match(sourceCatalogueText, /10\.1111\/j\.2153-3490\.1960\.tb01300\.x/);
  assert.match(sourceCatalogueText, /10\.3189\/1984AoG5-1-160-164/);
  assert.match(sourceCatalogueText, /10\.5194\/amt-6-251-2013/);
  assert.match(sourceCatalogueText, /10\.5194\/amt-10-2669-2017/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-11-473-2019/);
  assert.match(sourceCatalogueText, /10\.5194\/cp-16-503-2020/);
  assert.match(sourceCatalogueText, /10\.5194\/amt-14-3015-2021/);
  assert.match(sourceCatalogueText, /10\.1038\/nature06949/);
  assert.match(sourceCatalogueText, /10\.1002\/2014GL061957/);
  assert.match(sourceCatalogueText, /10\.5194\/amt-10-549-2017/);
  assert.match(sourceCatalogueText, /epic\.awi\.de\/id\/eprint\/18281/);
  assert.match(sourceCatalogueText, /cambridge\.org\/core\/journals\/annals-of-glaciology/);
  assert.match(article, /Všechny odborné práce, metodické dokumenty a datové soubory použité v tomto článku lze otevřít bez/);
  assert.match(article, /verzi 11\.3r/);
  assert.doesNotMatch(
    `${article}\n${sourceCatalogueText}`,
    /10\.1016\/0016-7037\(58\)90033-4|10\.1029\/94JD01951|10\.1029\/95JD00859|10\.1038\/295220a0|10\.1029\/95JD03410|10\.1029\/96GL03156|10\.1029\/2003JD003562|10\.1029\/2005JD006003/,
  );
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(styles, /\.article-figure--sample/);
  assert.match(evidence, /slug: "atmosfericka-koncentrace-co2"[\s\S]*status: "hotovo"/);
});

test("publishes a sourced atmospheric humidity article instead of the generic placeholder", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/AtmosphericHumidityArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /AtmosphericHumidityArticle/);
  assert.match(evidencePage, /title="Vlhkost atmosféry"/);
  assert.match(evidencePage, /title="Vlhkost atmosféry"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Vlhkost atmosféry popisuje množství vodní páry ve vzduchu/);
  assert.doesNotMatch(article, /Potřebné informace|article-glossary/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /\+0,10 g\/kg za desetiletí/);
  assert.match(article, /−0,17 procentního bodu za desetiletí/);
  assert.match(article, /\+0,48 ± 0,07 kg\/m² za desetiletí/);
  assert.match(article, /hadisdh-specific-humidity-trend-1973-2024\.png/);
  assert.match(article, /hadisdh-relative-humidity-trend-1973-2024\.png/);
  assert.match(article, /nasa-water-vapor-noaa20\.jpg/);
  assert.match(article, /noaa-rawinsonde-launch\.jpg/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 4);
  assert.match(sourceCatalogueText, /10\.1175\/JCLI3816\.1/);
  assert.match(sourceCatalogueText, /10\.1175\/2008JCLI2274\.1/);
  assert.match(sourceCatalogueText, /10\.5194\/cp-10-1983-2014/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-12-2853-2020/);
  assert.match(sourceCatalogueText, /10\.1029\/2008JD010989/);
  assert.match(sourceCatalogueText, /10\.1002\/2018EA000363/);
  assert.match(sourceCatalogueText, /10\.1029\/2022JD036728/);
  assert.match(sourceCatalogueText, /10\.7289\/V5X63K0Q/);
  assert.match(sourceCatalogueText, /centaur\.reading\.ac\.uk\/105632/);
  assert.match(sourceCatalogueText, /metoffice\.gov\.uk\/hadobs\/hadcruh\/data\/Willettetal2008\.pdf/);
  assert.match(sourceCatalogueText, /repository\.library\.noaa\.gov\/view\/noaa\/59958/);
  assert.match(sourceCatalogueText, /agupubs\.onlinelibrary\.wiley\.com\/doi\/full\/10\.1002\/2018EA000363/);
  assert.match(article, /Všechny odborné práce, metodické dokumenty a datové soubory použité v tomto článku lze otevřít bez/);
  assert.match(article, /předběžné verze za rok[\s\S]*2025/);
  assert.match(article, /Stith a kol\. 2018/);
  assert.doesNotMatch(article, /Fleming (?:et al\.,|a kol\.) 2018|DOI_10_1175_jcli3594_1|WEB_repository_oceanbestpractice_WMO/);
  assert.doesNotMatch(sourceCatalogueText, /DOI_10_1175_jcli3594_1/);
  const humiditySourceIds = [
    ...article.matchAll(/<SourceLink id="([^"]+)"/g),
  ].map((match) => match[1]);
  assert.equal(new Set(humiditySourceIds).size, 40);
  for (const id of new Set(humiditySourceIds)) {
    const catalogueOccurrences = sourceCatalogueText.split(id).length - 1;
    const inlineRecord = sourceCatalogueText.split(/\r?\n/).find(line => line.includes(`id: "${id}"`));
    const inlineOpenAccess = inlineRecord?.includes('availability: "open-access"');
    assert.ok(catalogueOccurrences >= 2 || inlineOpenAccess, `${id} must exist and be marked as open access`);
    if (id.startsWith("DOI_")) {
      if (inlineOpenAccess) assert.match(inlineRecord, /openAccessUrl: "https:\/\//);
      else assert.match(sourceCatalogueText, new RegExp(`${id}:\\s*"https://`));
    }
  }
  assert.match(article, /Open Government Licence v3\.0/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "narust-vlhkosti"[\s\S]*status: "hotovo"/);
});

test("publishes a sourced precipitation article with separate daily and sub-daily observations", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/PrecipitationArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /PrecipitationArticle/);
  assert.match(evidencePage, /title="Srážky a přívalové srážky"/);
  assert.match(evidencePage, /title="Srážky a přívalové srážky"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Srážkový úhrn udává, jak vysoká vrstva vody dopadla/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /Celkové úhrny/);
  assert.match(article, /Nejvyšší jednodenní úhrny/);
  assert.match(article, /Hodinové extrémy/);
  assert.match(article, /hadex3-prcptot-timeseries\.png/);
  assert.match(article, /hadex3-prcptot-trend\.png/);
  assert.match(article, /hadex3-rx1day-timeseries\.png/);
  assert.match(article, /hadex3-rx1day-trend\.png/);
  assert.match(article, /gsdr-i-station-coverage\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 7);
  assert.match(sourceCatalogueText, /10\.1175\/JCLI-D-12-00502\.1/);
  assert.match(sourceCatalogueText, /10\.1029\/2019JD032263/);
  assert.match(sourceCatalogueText, /10\.1038\/s41597-023-02238-4/);
  assert.match(sourceCatalogueText, /10\.1007\/s00382-022-06567-9/);
  assert.match(sourceCatalogueText, /10\.3390\/atmos9040138/);
  assert.match(article, /Hellmann 1897/);
  assert.match(article, /K odborným pracím uvádíme veřejný plný text bez předplatného/);
  assert.match(article, /zdrojů tohoto článku nepoužívají/);
  assert.match(sourceCatalogueText, /assets-eu\.researchsquare\.com\/files\/rs-2023755/);
  assert.match(sourceCatalogueText, /repository\.library\.noaa\.gov\/view\/noaa\/46579\/noaa_46579_DS1\.pdf/);
  assert.match(sourceCatalogueText, /pmc\.ncbi\.nlm\.nih\.gov\/articles\/PMC10287747/);
  assert.match(sourceCatalogueText, /dspace\.library\.uvic\.ca\/bitstreams/);
  assert.match(sourceCatalogueText, /ueaeprints\.uea\.ac\.uk\/id\/eprint\/68099\/1\/Accepted_manuscript\.pdf/);
  assert.match(sourceCatalogueText, /repository\.library\.noaa\.gov\/view\/noaa\/25396\/noaa_25396_DS1\.pdf/);
  assert.doesNotMatch(
    `${article}\n${sourceCatalogueText}`,
    /DOI_10_1038_095262a0|DOI_10_1061_jrcea4_0000523|DOI_10_1002_jgrd_50150|DOI_10_1175_jcli_d_18_0143_1|DOI_10_1175_1525_7541_2003_004_1147_tvgpcp_2_0_co_2|WEB_repository_oceanbestpractice_WMO_kapitola_o_mereni_vlhkosti_0667b41b/,
  );
  const precipitationSourceIds = [
    ...article.matchAll(/<SourceLink id="([^"]+)"/g),
  ].map((match) => match[1]);
  assert.equal(new Set(precipitationSourceIds).size, 37);
  for (const id of new Set(precipitationSourceIds)) {
    const catalogueOccurrences = sourceCatalogueText.split(id).length - 1;
    assert.ok(catalogueOccurrences >= 1, `${id} must exist`);
    if (id.startsWith("DOI_")) {
      const mappedUrl = new RegExp(`${id}:\\s*"https://`).test(sourceCatalogueText);
      const record = sourceCatalogueText.match(new RegExp('\\{[^{}]*id:\\s*"' + id + '"[^{}]*\\}'))?.[0] ?? "";
      assert.ok(mappedUrl || /openAccessUrl:\s*"https:\/\//.test(record), `${id} must link a public full text`);
    }
  }
  assert.match(article, /Open Government Licence v3\.0/);
  assert.match(article, /CC BY 4\.0/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "srazky-a-privalove-srazky"[\s\S]*status: "hotovo"/);
});

test("publishes a sourced global mean sea-level article with tide-gauge and satellite evidence", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/GlobalMeanSeaLevelArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /GlobalMeanSeaLevelArticle/);
  assert.match(evidencePage, /title="Globální střední hladina moře"/);
  assert.match(evidencePage, /title="Globální střední hladina moře"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Globální střední hladina moře vyjadřuje průměrnou změnu výšky světového oceánu/);
  assert.match(article, /Jak vzniká globální výsledek/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /nasa-global-mean-sea-level-1993-2025\.png/);
  assert.match(article, /noaa-san-francisco-tide-station\.jpg/);
  assert.match(article, /hamlington-global-mean-sea-level-1993-2023\.png/);
  assert.match(article, /copernicus-regional-sea-level-trends-1999-2025\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 4);
  assert.match(sourceCatalogueText, /10\.1007\/s10712-019-09525-z/);
  assert.match(sourceCatalogueText, /10\.1038\/s41586-020-2591-3/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-11-1189-2019/);
  assert.match(sourceCatalogueText, /10\.1038\/s43247-024-01761-5/);
  assert.match(sourceCatalogueText, /10\.5067\/NSIND-GMSV1/);
  assert.match(sourceCatalogueText, /psmsl\.org\/data\/obtaining\/complete\.php/);
  assert.match(article, /Po uzavření roku 2025/);
  assert.match(article, /K odborným pracím uvádíme DOI a veřejný plný text bez předplatného/);
  assert.match(article, /zdrojů tohoto článku nepoužívají/);
  assert.doesNotMatch(
    `${article}\n${sourceCatalogueText}`,
    /DOI_10_1038_nature14093|DOI_10_1017_s0080455x00002083|DOI_10_2112_jcoastres_d_12_00175_1|DOI_10_1080_01490410050128591|WEB_NASA_Sea_Level_Earth_Indicator_NASA_Science_07caffec|WEB_NASA_NASA_SSH_popis_globalniho_vypoctu_2d3d3dce/,
  );
  const seaLevelSourceIds = [
    ...article.matchAll(/<SourceLink id="([^"]+)"/g),
  ].map((match) => match[1]);
  assert.equal(new Set(seaLevelSourceIds).size, 42);
  for (const id of new Set(seaLevelSourceIds)) {
    const catalogueOccurrences = sourceCatalogueText.split(id).length - 1;
    const inlineEntry = sourceCatalogueText.match(new RegExp(`\\{[^\\n]*id: "${id}"[^\\n]*\\}`))?.[0] ?? "";
    const explicitOpenAccess = /openAccessUrl: "https:\/\//.test(inlineEntry) && /availability: "open-access"/.test(inlineEntry);
    assert.ok(catalogueOccurrences >= 2 || explicitOpenAccess, `${id} must exist and be marked as open access`);
    if (id.startsWith("DOI_")) {
      assert.ok(explicitOpenAccess || new RegExp(`${id}:\\s*"https://`).test(sourceCatalogueText), `${id} must provide a public full text`);
    }
  }
  assert.match(sourceCatalogueText, /zanna-researchteam\.github\.io\/files\/Frederikse-et-al-2020\.pdf/);
  assert.match(sourceCatalogueText, /nora\.nerc\.ac\.uk\/id\/eprint\/525251\/1\/s41558-019-0531-8\.pdf/);
  assert.match(sourceCatalogueText, /scholarwolf\.unr\.edu\/server\/api\/core\/bitstreams/);
  assert.match(sourceCatalogueText, /www\.earthdata\.nasa\.gov\/data\/catalog\/pocloud-nasa-ssh-gmsl-indicator-1/);
  assert.match(article, /CC BY-NC-ND 4\.0/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "gmsl"[\s\S]*status: "hotovo"/);
});

test("publishes a sourced ocean acidification article with measured and reconstructed evidence", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/OceanAcidificationArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /OceanAcidificationArticle/);
  assert.match(evidencePage, /title="Acidifikace oceánu"/);
  assert.match(evidencePage, /title="Acidifikace oceánu"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Acidifikace oceánu je dlouhodobý posun chemického stavu mořské vody/);
  assert.match(article, /Jak se chemie oceánu měří/);
  assert.match(article, /Jak vzniká zveřejněný výsledek/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /copernicus-global-surface-ph\.png/);
  assert.match(article, /noaa-wcoa-2026-ctd-rosette\.jpeg/);
  assert.match(article, /bats-ph-aragonite-1983-2023\.webp/);
  assert.match(article, /copernicus-surface-ph-trend-map\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 4);
  assert.match(sourceCatalogueText, /10\.5670\/oceanog\.2010\.22/);
  assert.match(sourceCatalogueText, /10\.5194\/os-7-597-2011/);
  assert.match(sourceCatalogueText, /10\.1073\/pnas\.0906044106/);
  assert.match(sourceCatalogueText, /10\.3389\/fmars\.2023\.1289931/);
  assert.match(sourceCatalogueText, /10\.1029\/2023GB007765/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-16-121-2024/);
  assert.match(sourceCatalogueText, /10\.25921\/m6tp-mj50/);
  assert.match(sourceCatalogueText, /10\.25921\/8dba-fr90/);
  assert.match(article, /CC BY 4\.0/);
  assert.match(evidence, /slug: "acidifikace-oceanu"[\s\S]*status: "hotovo"/);
});

test("renders open texts and data without Drive archives for every ocean acidification source", async () => {
  const [article, sourcesHtml] = await Promise.all([
    readFile(new URL("app/components/OceanAcidificationArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const ids = new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((match) => match[1]));
  const cards = new Map([...sourcesHtml.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match) => [match[1], match[2]]));
  for (const id of ids) {
    const card = cards.get(id);
    assert.ok(card, `Missing rendered source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive archive: ${id}`);
    const publicAccess = id === "DOI_10_12157_iocas_20230720_001"
      ? /Otevřít katalog dat pH \(stažení po přihlášení\)/
      : /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/;
    assert.match(card, publicAccess, `Missing public access link: ${id}`);
    if (id.includes("9661bd2a")) assert.match(card, /ncei\.noaa\.gov\/access\/ocean-carbon-acidification-data-system\/oceans\/Handbook_2007\.html/, "The handbook DOI has no repository record, link the NCEI page");
    else if (id.startsWith("DOI_") || id.includes("e42bd642")) {
      assert.match(card, /doi\.org\//, `Missing DOI: ${id}`);
      assert.match(card, id === "DOI_10_12157_iocas_20230720_001" ? /Otevřít katalog dat pH/ : /Číst plný text|Otevřít data/, `Missing separate full-text, data or labelled catalogue link: ${id}`);
    }
  }
  assert.ok(ids.has("DOI_10_26008_1912_bco_dmo_3782_10"), "BATS must cite the checked data version");
  assert.match(cards.get("DOI_10_12157_iocas_20230720_001"), /id=1681888486912692226&amp;lan=en/);
  assert.match(cards.get("DOI_10_26008_1912_bco_dmo_3782_10"), /3782_v10_bats_bottle\.csv/);
  assert.doesNotMatch(article, /DOI_10_1016_j_marchem_2007_01_013|DOI_10_1093_icesjms_5_3_401/,
    "Unrelated papers must not return under incorrect bibliographic labels");
});

test("publishes a sourced Arctic sea ice article with extent, age, and thickness evidence", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/ArcticSeaIceArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /ArcticSeaIceArticle/);
  assert.match(evidencePage, /title="Arktický mořský led"/);
  assert.match(evidencePage, /title="Arktický mořský led"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Arktický mořský led je zmrzlá mořská voda/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /nasa-minimum-2025\.jpg/);
  assert.match(article, /noaa-seasonal-cycle-2025\.png/);
  assert.match(article, /copernicus-march-1979-2026\.png/);
  assert.match(article, /copernicus-september-1979-2025\.png/);
  assert.match(article, /noaa-sea-ice-age-1985-2005-2025\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 5);
  assert.match(article, /4,60 milionu km²/);
  assert.match(article, /14,29 milionu km²/);
  assert.match(article, /95 000/);
  assert.match(article, /přibližně o 66 %/);
  assert.match(sourceCatalogueText, /19980076134/);
  assert.match(sourceCatalogueText, /10\.7265\/a98x-0f50/);
  assert.match(sourceCatalogueText, /10\.5194\/tc-18-2473-2024/);
  assert.match(sourceCatalogueText, /10\.1088\/1748-9326\/aae3ec/);
  assert.match(article, /Licence to use Copernicus Products/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "ubytek-arktickeho-ledu"[\s\S]*status: "hotovo"/);
});

test("renders public texts and versioned data for every Arctic sea ice source", async () => {
  const [article, sourcesHtml] = await Promise.all([
    readFile(new URL("app/components/ArcticSeaIceArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const ids = new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((match) => match[1]));
  const cards = new Map([...sourcesHtml.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match) => [match[1], match[2]]));
  for (const id of ids) {
    const card = cards.get(id);
    assert.ok(card, `Missing rendered source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Public source has a Drive archive: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing public access: ${id}`);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//, `Missing DOI: ${id}`);
      assert.match(card, /Číst plný text|Otevřít data/, `Missing separate text or data: ${id}`);
    }
  }
  assert.ok(ids.has("DOI_10_5067_mpyg15waa4wx"), "NASA Team must link to downloadable version 2");
  assert.match(cards.get("DOI_10_5067_mpyg15waa4wx"), /nsidc-0051\/versions\/2/);
  assert.ok(ids.has("DOI_10_15770_eum_saf_osi_0027"), "The current OSI SAF continuation must be available");
  assert.ok(ids.has("WEB_NSIDC_Arctic_Sea_Ice_Minimum_2026"), "The preliminary 2026 minimum must have a source");
  assert.doesNotMatch(article, /DOI_10_5067_8gq8lzqvl0vl/, "Retired NASA Team version 1 must not return");
});

test("publishes a sourced mountain glaciers article with field and satellite evidence", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/MountainGlaciersArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /MountainGlaciersArticle/);
  assert.match(evidencePage, /title="Horské ledovce"/);
  assert.match(evidencePage, /title="Horské ledovce"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Horský ledovec je dlouhodobě přetrvávající masa ledu/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /usgs-grinnell-1938-2019\.jpg/);
  assert.match(article, /usgs-ablation-stake\.jpg/);
  assert.match(article, /copernicus-observation-locations-2026\.png/);
  assert.match(article, /copernicus-annual-mass-1976-2025\.png/);
  assert.match(article, /copernicus-cumulative-mass-1976-2025\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 5);
  assert.match(article, /−408 ± 132 Gt/);
  assert.match(article, /−9 583 ± 1 211 Gt/);
  assert.match(article, /26,4 ± 3,3 mm/);
  assert.match(sourceCatalogueText, /10\.3189\/S002214300002757X/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-17-1977-2025/);
  assert.match(sourceCatalogueText, /10\.1038\/s41586-021-03436-z/);
  assert.match(sourceCatalogueText, /10\.1038\/s41586-024-08545-z/);
  assert.match(sourceCatalogueText, /10\.1038\/s43017-026-00777-z/);
  assert.match(sourceCatalogueText, /licence-to-use-copernicus-products/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "ustup-ledovcu"[\s\S]*status: "hotovo"/);
});

test("renders public mountain-glacier sources with separate DOI and full-text links", async () => {
  const [article, sourcesHtml, articleHtml] = await Promise.all([
    readFile(new URL("app/components/MountainGlaciersArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/ustup-ledovcu/index.html", root), "utf8"),
  ]);
  const ids = new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((match) => match[1]));
  const cards = new Map([...sourcesHtml.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match) => [match[1], match[2]]));
  for (const id of ids) {
    const card = cards.get(id);
    assert.ok(card, `Missing rendered glacier source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Public source has a Drive archive: ${id}`);
    const publicAccess = id === "DOI_10_6096_13"
      ? /Stáhnout regionální tabulky \(TAR, 14,8 MB\)/
      : /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/;
    assert.match(card, publicAccess, `Missing public access: ${id}`);
    if (id.startsWith("DOI_") || id === "WEB_World_Glacier_Monitoring_Ser_glosar_UNESCO_a_WGMS_06fc9a79" || id === "WEB_glims_org_GLIMS_Glacier_Database_2d3c95bb") {
      assert.match(card, /doi\.org\//, `Missing DOI: ${id}`);
      assert.match(card, id === "DOI_10_6096_13" ? /Stáhnout regionální tabulky/ : /Číst plný text|Otevřít data/, `Missing separate full text or data: ${id}`);
    }
  }
  assert.match(cards.get("DOI_10_1038_s43017_026_00777_z"), /openaccess\.wgtn\.ac\.nz\/ndownloader\/files\/67784403/);
  assert.match(cards.get("DOI_10_1038_s41586_021_03436_z"), /dora\.lib4ri\.ch/);
  assert.match(cards.get("DOI_10_7265_4m1f_gd79"), /nsidc-0770\/versions\/6/);
  assert.match(cards.get("DOI_10_5067_f6jmovy5navz"), /nsidc-0770\/versions\/7/);
  assert.match(cards.get("DOI_10_6096_13"), /api\.sedoo\.fr\/sedoo-glaciers-rest\/data\/v1_0\/downloadTimeSeries\?filter=regionvarying/);
  assert.doesNotMatch(cards.get("DOI_10_6096_13"), /Otevřít metadata dat|stažení celého archivu nebylo/);
  assert.match(cards.get("DATA_Hugonnet_2021_Figure1"), /41586_2021_3436_MOESM4_ESM\.xlsx/);
  assert.match(articleHtml, /68% pokrytí/);
  assert.match(articleHtml, /95% intervaly/);
  assert.match(articleHtml, /1975\/76–2024\/25/);
  assert.match(articleHtml, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
});

test("publishes a sourced ice-sheet mass article with three measurement methods", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/IceSheetsArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /IceSheetsArticle/);
  assert.match(evidencePage, /title="Změna hmotnosti ledových příkrovů"/);
  assert.match(evidencePage, /title="Změna hmotnosti ledových příkrovů"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Změna hmotnosti ledového příkrovu vyjadřuje, o kolik se mezi dvěma určenými okamžiky změnila/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /Výška povrchu/);
  assert.match(article, /Změna gravitačního pole/);
  assert.match(article, /Vstup a výstup ledu/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /nasa-grace-polar-mass-2025\.png/);
  assert.match(article, /nasa-grace-how-gravity-is-measured\.jpg/);
  assert.match(article, /imbie-method-comparison-2023\.png/);
  assert.match(article, /imbie-cumulative-mass-2023\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 4);
  assert.match(article, /7 563 ± 699 Gt/);
  assert.match(article, /4 892 ± 457 Gt/);
  assert.match(article, /2 671 ± 530 Gt/);
  assert.match(article, /21,0 ± 1,9 mm/);
  assert.match(sourceCatalogueText, /10\.1126\/science\.1073888/);
  assert.match(sourceCatalogueText, /10\.1126\/science\.1228102/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-15-1597-2023/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-18-1729-2026/);
  assert.match(sourceCatalogueText, /10\.5285\/77B64C55-7166-4A06-9DEF-2E400398E452/);
  assert.match(article, /CC BY 4\.0/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "nestabilita-prikrovu"[\s\S]*status: "hotovo"/);
});

test("renders open ice-sheet papers and distinguishes revised estimates and data access limits", async () => {
  const [article, sourcesHtml, articleHtml] = await Promise.all([
    readFile(new URL("app/components/IceSheetsArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/nestabilita-prikrovu/index.html", root), "utf8"),
  ]);
  const ids = new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((match) => match[1]));
  const cards = new Map([...sourcesHtml.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match) => [match[1], match[2]]));
  for (const id of ids) {
    const card = cards.get(id);
    assert.ok(card, `Missing rendered ice-sheet source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive archive: ${id}`);
    const publicAccess = id === "DOI_10_5281_zenodo_14217193"
      ? /Stáhnout výpočetní kód \(ZIP, 516 kB\)/
      : /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/;
    assert.match(card, publicAccess, `Missing public access: ${id}`);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//, `Missing DOI: ${id}`);
      assert.match(card, id === "DOI_10_5281_zenodo_14217193" ? /Stáhnout výpočetní kód/ : /Číst plný text|Otevřít data/, `Missing separate text, data or code: ${id}`);
    }
  }
  assert.match(cards.get("DOI_10_1038_274539a0"), /19810013163\.pdf#page=18/);
  assert.match(cards.get("DOI_10_1038_s41597_026_08088_0"), /escholarship\.org\/content\/qt37q7g6zh\/qt37q7g6zh\.pdf/);
  assert.match(cards.get("DOI_10_5281_zenodo_14217193"), /zenodo\.org\/api\/records\/14217193\/files\/imbie-v3\.1\.zip\/content/);
  assert.match(cards.get("DOI_10_5067_temsc_3jc634"), /earthdata\.nasa\.gov\/data\/catalog\/pocloud-tellus-grac-grfo-mascon-cri-grid-rl06\.3-v4-rl06\.3mv04/);
  assert.match(articleHtml, /11 309 ± 565 Gt/);
  assert.match(articleHtml, /−11 308,974 Gt/);
  assert.match(articleHtml, /160 ± 17 Gt za rok/);
  assert.match(articleHtml, /23 ± 5 Gt za rok/);
  assert.doesNotMatch(articleHtml, /dočasnou nedostupnost/);
  assert.match(articleHtml, /Obě vydání jsou v archivu British Antarctic Survey dostupná bez přihlášení/);
  assert.match(cards.get("WEB_imbie_org_imbie_org_e2c3f887"), /https:\/\/imbie\.org\/science\//);
  assert.match(cards.get("DOI_10_5285_77b64c55_7166_4a06_9def_2e400398e452"), /ramadda\.data\.bas\.ac\.uk/);
  assert.match(cards.get("DOI_10_5285_128c5e33_5224_4197_82f0_19dcc95b80a0"), /ramadda\.data\.bas\.ac\.uk/);
  assert.match(articleHtml, /1,85 GB/);
  assert.match(articleHtml, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.doesNotMatch(articleHtml, /5 120 ± 544|intervaly zasahují na obě strany nuly/);
});

test("publishes a sourced snow-cover and permafrost article with distinct observables", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/SnowPermafrostArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /SnowPermafrostArticle/);
  assert.match(evidencePage, /title="Sněhová pokrývka a permafrost"/);
  assert.match(evidencePage, /title="Sněhová pokrývka a permafrost"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Sníh na souši pozorujeme jako plochu, dobu trvání, výšku a množství vody/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /Mapa rozsahu sněhu/);
  assert.match(article, /Teplota ve vrtu/);
  assert.match(article, /Hloubka aktivní vrstvy/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /usgs-snow-core-measurement\.jpg/);
  assert.match(article, /noaa-arctic-snow-extent-1967-2025\.png/);
  assert.match(article, /noaa-arctic-snow-mass-1981-2025\.png/);
  assert.match(article, /biskaborn-global-permafrost-2007-2016\.png/);
  assert.match(article, /noaa-alaska-permafrost-2024\.jpg/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 5);
  assert.match(article, /15 %/);
  assert.match(article, /50 %/);
  assert.match(article, /3 062 ± 35 Gt/);
  assert.match(article, /0,29 ± 0,12 °C/);
  assert.match(article, /9 z 20/);
  assert.match(article, /0,8 cm za rok/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-7-137-2015/);
  assert.match(sourceCatalogueText, /10\.1038\/s41597-021-00939-2/);
  assert.match(sourceCatalogueText, /10\.1126\/sciadv\.adv7926/);
  assert.match(sourceCatalogueText, /10\.1038\/s41467-018-08240-4/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-7-245-2015/);
  assert.match(sourceCatalogueText, /10\.1002\/ppp\.2088/);
  assert.match(sourceCatalogueText, /10\.5285\/a6fbedd8ee5b472c8e84e55f746c1704/);
  assert.match(article, /CC BY 4\.0/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "snehova-pokryvka-a-permafrost"[\s\S]*status: "hotovo"/);
});

test("renders open snow and permafrost sources with qualified trends and data coverage", async () => {
  const [article, sourcesHtml, articleHtml] = await Promise.all([
    readFile(new URL("app/components/SnowPermafrostArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/snehova-pokryvka-a-permafrost/index.html", root), "utf8"),
  ]);
  const ids = new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((match) => match[1]));
  const cards = new Map([...sourcesHtml.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match) => [match[1], match[2]]));
  for (const id of ids) {
    const card = cards.get(id);
    assert.ok(card, `Missing rendered snow/permafrost source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive archive: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing public access: ${id}`);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//, `Missing DOI: ${id}`);
      assert.match(card, /Číst plný text|Otevřít data/, `Missing separate text or data: ${id}`);
    }
  }
  assert.match(cards.get("DOI_10_1080_1088937x_2021_1988001"), /par\.nsf\.gov\/servlets\/purl\/10326621/);
  assert.match(cards.get("DOI_10_1002_ppp_2088"), /doi\/full\/10\.1002\/ppp\.2088/);
  assert.match(cards.get("DOI_10_6084_m9_figshare_32885756"), /ndownloader\.figshare\.com\/files\/66270764/);
  assert.match(cards.get("DOI_10_7265_n52r3pmc"), /Datový soubor/);
  assert.match(cards.get("DOI_10_1594_pangaea_842821"), /Datový soubor/);
  assert.match(cards.get("DOI_10_5194_essd_7_137_2015"), /essd-7-137-2015\.pdf/);
  assert.match(cards.get("DOI_10_5194_essd_7_245_2015"), /essd-7-245-2015\.pdf/);
  assert.match(cards.get("DOI_10_5194_essd_6_201_2014"), /essd-6-201-2014\.pdf/);
  assert.match(articleHtml, /0,29 ± 0,12 °C za desetiletí/);
  assert.match(articleHtml, /průměr pouze 37 lokalit se statisticky průkazným/);
  assert.match(articleHtml, /3 500 řádků pro 140 kódů lokalit/);
  assert.match(articleHtml, /Z 316 registrovaných míst vybrala 156/);
  assert.match(articleHtml, /Jediný panel porovnává dubnovou hmotnost/);
  assert.match(articleHtml, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.doesNotMatch(articleHtml, /Čtyři nezávislé podklady|s úplným desetiletým výsledkem|severoamerické \(a\) a euroasijské \(b\)/);
});

test("publishes a sourced phenology article with organism, camera, and satellite observations", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/PhenologyArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /PhenologyArticle/);
  assert.match(evidencePage, /title="Sezonní jevy v živé přírodě"/);
  assert.match(evidencePage, /title="Sezonní jevy v živé přírodě"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Fenologické pozorování/);
  assert.match(article, /je datum nebo sled opakovaných záznamů/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /Jednotlivá rostlina/);
  assert.match(article, /Populace a pohybliví živočichové/);
  assert.match(article, /<h3\b[^>]*>Kamery<\/h3>/);
  assert.match(article, /<h3\b[^>]*>Družice<\/h3>/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /denny-event-status-intensity\.png/);
  assert.match(article, /phenocam-greenness-comparison\.png/);
  assert.match(article, /buntgen-uk-flowering-1753-2019\.jpg/);
  assert.match(sourceCatalogueText, /10\.1016\/j\.agrformet\.2018\.03\.003/);
  assert.doesNotMatch(article, /10\.1016\/j\.agrformet\.2018\.02\.032/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 3);
  assert.match(article, /125 000/);
  assert.match(article, /96 996/);
  assert.match(article, /419 354/);
  assert.match(article, /25,94 dne/);
  assert.match(article, /2 826 588/);
  assert.match(article, /5 589 výsledků\s+pro 684 druhů/);
  assert.match(sourceCatalogueText, /10\.1007\/s00484-014-0789-5/);
  assert.match(sourceCatalogueText, /10\.1111\/gcb\.15000/);
  assert.match(sourceCatalogueText, /10\.1098\/rspb\.2021\.2456/);
  assert.match(sourceCatalogueText, /10\.1111\/2041-210X\.13280/);
  assert.match(sourceCatalogueText, /10\.1002\/ecm\.1552/);
  assert.match(sourceCatalogueText, /10\.5194\/essd-17-6531-2025/);
  assert.match(sourceCatalogueText, /10\.5067\/MODIS\/MCD12Q2\.061/);
  assert.match(article, /CC BY 4\.0/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "fenologicke-posuny"[\s\S]*status: "hotovo"/);
});

test("renders public phenology sources and preserves the meaning of dates and samples", async () => {
  const [article, sourcesHtml, articleHtml] = await Promise.all([
    readFile(new URL("app/components/PhenologyArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/fenologicke-posuny/index.html", root), "utf8"),
  ]);
  const ids = new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((match) => match[1]));
  const cards = new Map([...sourcesHtml.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match) => [match[1], match[2]]));
  for (const id of ids) {
    const card = cards.get(id);
    assert.ok(card, `Missing rendered phenology source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive archive: ${id}`);
    assert.match(card, /href="https:\/\/(?!doi\.org\/|drive\.google\.com\/)[^"]+"/, `Missing public access: ${id}`);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//, `Missing DOI: ${id}`);
    }
  }
  assert.match(cards.get("DOI_10_1007_s00484_021_02185_y"), /Susanne S\. Renner a Frank-M\. Chmielewski/);
  assert.match(cards.get("DOI_10_3334_ornldaac_2389"), /Datový soubor/);
  assert.match(cards.get("DOI_10_6084_m9_figshare_c_5800155"), /Doplňkový materiál/);
  assert.ok(ids.has("DOI_10_25921_1xy4_ht08"));
  assert.ok(ids.has("DOI_10_6084_m9_figshare_21803880_v1"));
  assert.ok(ids.has("DOI_10_13130_rd_unimi_jnnscx"));
  assert.ok(ids.has("DOI_10_1002_joc_1594"), "The Kyoto record must cite the paper describing its historical sources");
  assert.match(articleHtml, /Číslo neoznačuje jednotlivé návštěvy/);
  assert.match(articleHtml, /přechodová data z něj nepočítá/);
  assert.match(articleHtml, /15 % tedy neznamená, že 15 % stromů má listy/);
  assert.match(articleHtml, /VNP22Q2\.002 poskytuje výsledky od roku 2013/);
  assert.match(articleHtml, /Není to soubor všech 419 354 původních pozorování/);
  assert.match(articleHtml, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(articleHtml, /href="\/metody\/standardizovane-fenologicke-pozorovani\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(articleHtml, /Brügger a Vassella|Reed et al\., 1994|125 000 měření v čase/);
  assert.equal((articleHtml.match(/class="article-figure__scroll"/g) ?? []).length, 3);
});

test("publishes a sourced heat-wave article that keeps definitions and observations distinct", async () => {
  const [article, evidencePage, evidence] = await Promise.all([
    readFile(new URL("app/components/HeatWavesArticle.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/data/evidence.ts", root), "utf8"),
  ]);

  assert.match(evidencePage, /HeatWavesArticle/);
  assert.match(evidencePage, /title="Vlny veder"/);
  assert.match(evidencePage, /title="Vlny veder"\s+meta="1\. ledna 2027"/);
  assert.match(article, /Vlna veder je souvislé období několika dnů/);
  assert.match(article, /Jak vzniká zveřejněný záznam/);
  assert.match(article, /Standardní ukazatel WSDI/);
  assert.match(article, /Jaké výsledky lze srovnávat/);
  assert.match(article, /<h2 id="pozorovani">Co měření ukazují<\/h2>/);
  assert.match(article, /hadex3-wsdi-timeseries\.png/);
  assert.match(article, /hadex3-wsdi-trend\.png/);
  assert.equal((article.match(/<ArticleFigure\b|<Image\b/g) ?? []).length, 2);
  assert.match(article, /0,61 dne/);
  assert.match(article, /6 °C·den/);
  assert.match(article, /Od 3\. do 16\. srpna 2015/);
  assert.match(article, /18,5 tropického dne/);
  assert.match(sourceCatalogueText, /10\.3354\/cr019193/);
  assert.match(sourceCatalogueText, /10\.1175\/JCLI-D-12-00383\.1/);
  assert.match(sourceCatalogueText, /10\.1038\/s41467-020-16970-7/);
  assert.match(sourceCatalogueText, /10\.1038\/s41467-022-31432-y/);
  assert.match(sourceCatalogueText, /dly-0-203-0-11755-TMA\.csv/);
  assert.match(article, /Open Government Licence/);
  assert.doesNotMatch(article, /datové řady|časové řady|pozorovací řady/);
  assert.match(evidence, /slug: "vlny-veder"[\s\S]*status: "hotovo"/);
});

test("gives every heat-wave source public access and preserves corrected measurement distinctions", async () => {
  const [article, sourcesHtml, articleHtml] = await Promise.all([
    readFile(new URL("app/components/HeatWavesArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/vlny-veder/index.html", root), "utf8"),
  ]);
  const ids = new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((match) => match[1]));
  const cards = new Map([...sourcesHtml.matchAll(/<article\b[^>]*\bid="([^"]+)"[^>]*>([\s\S]*?)<\/article>/g)]
    .map((match) => [match[1], match[2]]));
  assert.equal(ids.size, 37);
  for (const id of ids) {
    const card = cards.get(id);
    assert.ok(card, `Missing rendered heat-wave source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive archive: ${id}`);
    assert.match(card, /href="https:\/\/(?!doi\.org\/|drive\.google\.com\/)[^"]+"/, `Missing public access: ${id}`);
    if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//, `Missing DOI: ${id}`);
    }
  }
  assert.ok(!cards.has("DOI_10_1002_joc_7505"));
  assert.match(cards.get("DOI_10_1038_sdata_2018_206"), /Ehsan Raei/);
  assert.match(cards.get("DOI_10_6084_m9_figshare_c_4004668"), /Datový soubor/);
  assert.match(cards.get("WEB_CHMU_Straznice_denni_maxima_TMA"), /dly-0-203-0-11755-TMA\.csv/);
  assert.match(articleHtml, /nikoli záporný počet dnů/);
  assert.match(articleHtml, /WSDI tedy neudává počet událostí/);
  assert.match(articleHtml, /nemusely připadat na stejné datum/);
  assert.match(articleHtml, /neuvádí úplný seznam použitých stanic/);
  assert.match(articleHtml, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.doesNotMatch(articleHtml, /Sadegh et al\., 2018|133 homogenizovaných českých stanic|souvislá zasažená plocha/);
  assert.equal((articleHtml.match(/class="article-figure__scroll"/g) ?? []).length, 2);
});

test("keeps catalogue headers compact and gives history a dated header with one shared sentence", async () => {
  const [evidenceIndex, evidenceFallback, history, sources] = await Promise.all([
    readFile(new URL("app/pozorovani/page.tsx", root), "utf8"),
    readFile(new URL("app/pozorovani/[slug]/page.tsx", root), "utf8"),
    readFile(new URL("app/historie/page.tsx", root), "utf8"),
    readFile(new URL("app/zdroje/page.tsx", root), "utf8"),
  ]);

  assert.doesNotMatch(evidenceIndex, /topic\.status|Tahle mapa propojí/);
  assert.doesNotMatch(evidenceFallback, /topic\.status|<PageLead[^>]*>[\s\S]*topic\.summary/);
  assert.doesNotMatch(history, /Tato osa začíná knihovnou/);
  assert.match(history, /meta="[1-9]\d?\. [^"]+ 20\d{2}"/);
  assert.match(evidenceFallback, /<PageLead[^>]*\/>/);
  // Historie a Zdroje mají pod nadpisem jednu větu ze společného seznamu sekcí.
  assert.match(history, /<PageLead eyebrow=\{section\.name\} title=\{section\.question\} meta="[^"]+">\s*<p className="page-lead__description">\{section\.description\}<\/p>\s*<\/PageLead>/);
  // Stránka Zdroje má pod nadpisem jednu větu ze seznamu sekcí a počet zdrojů (tests/zdroje.test.mjs).
  assert.match(sources, /<PageLead eyebrow=\{name\} title=\{question\}>\s*<p className="page-lead__description">\{description\}/);
  // Rozcestníky berou štítek, otázku a jednu větu ze společného seznamu sekcí.
  const hubs = await Promise.all(["pozorovani/page.tsx", "metody/page.tsx", "mechanismy/page.tsx", "projekce/ProjectionDirectory.tsx", "dusledky/page.tsx"]
    .map(file => readFile(new URL("app/" + file, root), "utf8")));
  for (const page of hubs) {
    assert.match(page, /<DirectoryLead section="[a-z]+"[^>]*\/>/);
    assert.doesNotMatch(page, /<PageLead/);
  }
});

test("uses one observation-only summary in every completed observation article", async () => {
  const articleFiles = [
    "GmstArticle.tsx",
    "StratosphericCoolingArticle.tsx",
    "AtmosphericCo2Article.tsx",
    "AtmosphericHumidityArticle.tsx",
    "PrecipitationArticle.tsx",
    "OceanHeatArticle.tsx",
    "GlobalMeanSeaLevelArticle.tsx",
    "OceanAcidificationArticle.tsx",
    "ArcticSeaIceArticle.tsx",
    "MountainGlaciersArticle.tsx",
    "IceSheetsArticle.tsx",
    "SnowPermafrostArticle.tsx",
    "PhenologyArticle.tsx",
    "HeatWavesArticle.tsx",
  ];
  const articles = await Promise.all(
    articleFiles.map((file) => readFile(new URL(`app/components/${file}`, root), "utf8")),
  );

  for (const [index, article] of articles.entries()) {
    const summaries = article.match(/<div className="article-observation-summary">[\s\S]*?<\/div>/g) ?? [];
    assert.equal(summaries.length, 1);
    assert.equal((article.match(/<h2 id="shrnuti">Shrnutí<\/h2>\s*<div className="article-observation-summary">/g) ?? []).length, 1, articleFiles[index]);
    assert.doesNotMatch(summaries[0], /Přesné shrnutí|Pozorování v jedné|±|nejist|metod|přístroj|stanic|družic|produkt|soubor|výpočet|map|není|nejsou|nelze|nikoli|neznamen|závis/i);
    const summaryText = summaries[0].replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
    assert.ok(summaryText.split(" ").length >= 70, `${articleFiles[index]} has an undersized observation summary`);
  }
});

test("exports typeset equations and accessible fractions across every method article", async () => {
  const methods = [
    ["ResistanceThermometryArticle", "odporova-termometrie-a-termistory"],
    ["HygrometryArticle", "hygrometrie"],
    ["RadiosoundingArticle", "radiosondaz"],
    ["PressureHeightArticle", "mereni-tlaku-a-hydrostaticke-vysky"],
    ["ConductometryArticle", "konduktometrie"],
    ["RainGaugeArticle", "srazkomery-a-disdrometry"],
    ["TideGaugeArticle", "pobrezni-mereni-hladiny-a-vyskova-reference"],
    ["SnowMeasurementArticle", "mereni-vysky-hustoty-a-vodni-hodnoty-snehu"],
    ["GlacierBalanceArticle", "terenni-mereni-bilance-ledovcu"],
    ["ThawDepthArticle", "mereni-hloubky-sezonniho-rozmrzani"],
    ["PhenologyMonitoringArticle", "standardizovane-fenologicke-pozorovani"],
    ["GasChromatographyArticle", "plynova-chromatografie"],
    ["AbsorptionSpectroscopyArticle", "absorpcni-spektroskopie"],
    ["IsotopeMassSpectrometryArticle", "hmotnostni-a-izotopova-spektrometrie"],
  ];
  for (const [component, slug] of methods) {
    const [source, html] = await Promise.all([
      readFile(new URL(`app/components/${component}.tsx`, root), "utf8"),
      readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    ]);
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
    assert.ok(body, slug);
    assert.equal((body.match(/class="article-equation"/g) ?? []).length,
      (source.match(/<Equation\b/g) ?? []).length, `${slug}: every display equation is exported`);
    assert.equal((body.match(/class="article-math"/g) ?? []).length,
      (source.match(/<InlineMath\b/g) ?? []).length, `${slug}: inline math is exported`);
    assert.doesNotMatch(body, /katex-error|article-formula|method-equation/);
    if (source.includes("\\frac")) {
      assert.match(body, /<mfrac>/, `${slug}: fractions have a numerator and denominator`);
    }
    const mathCount = (body.match(/<math\b/g) ?? []).length;
    assert.ok(mathCount > 0, slug);
    assert.equal((body.match(/class="katex-html" aria-hidden="true"/g) ?? []).length, mathCount,
      `${slug}: visual math has a semantic MathML counterpart without duplicate speech`);
    assert.equal((body.match(/<annotation encoding="application\/x-tex">/g) ?? []).length, mathCount,
      `${slug}: the original equation remains available in the static export`);
  }
});

test("publishes reproducible thermometry examples with open sources and working local links", async () => {
  const [html, article, catalogue] = await Promise.all([
    readFile(new URL("dist/client/metody/odporova-termometrie-a-termistory/index.html", root), "utf8"),
    readFile(new URL("app/components/ResistanceThermometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  const displayedDate = html.match(/<p class="page-lead__meta">([^<]*)<\/p>/)?.[1];
  assert.equal(displayedDate, "1. ledna 2027", "Show only the last edit date, without a label");
  assert.doesNotMatch(article, /<Citation\b/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/, "Czech prose must not contain semicolons");
  assert.match(body, /29,8627 °C/);
  assert.match(body, /<mn>5,4083<\/mn>/);
  assert.equal((body.match(/<tr>/g) ?? []).length, 13, "Header plus all twelve original values");
  assert.equal((body.match(/<details/g) ?? []).length, 2);
  const uncertaintyDetails = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertaintyDetails);
  const uncertaintyWords = uncertaintyDetails
    .replace(/<math\b[\s\S]*?<\/math>/g, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[^;\s]+;/g, " ")
    .trim().split(/\s+/).length;
  assert.ok(uncertaintyWords <= 600, `Uncertainty supplement exceeds 600 words: ${uncertaintyWords}`);
  assert.match(body, /class="method-flow"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source still has a Drive button: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces the published thermometry calculations and rejects incomplete or misdated input", async () => {
  const base = new URL("public/data/methods/resistance-thermometry/", root);
  const { summarizeHour, calibratedTemperature } = await import(new URL("reproduce.mjs", base));
  const [metadataText, subhourly, hourly] = await Promise.all([
    readFile(new URL("example.json", base), "utf8"),
    readFile(new URL("blue-hill-five-minute.txt", base), "utf8"),
    readFile(new URL("blue-hill-hourly.txt", base), "utf8"),
  ]);
  const metadata = JSON.parse(metadataText);
  const result = summarizeHour(subhourly, hourly, metadata);
  assert.equal(result.count, 12);
  assert.equal(result.sumC, 64.9);
  assert.ok(Math.abs(result.meanC - 5.408333333333333) < 1e-12);
  assert.equal(Number(result.meanC.toFixed(1)), result.publishedHourlyC);
  assert.equal(result.publishedHourlyC, metadata.publishedHourlyC);
  const rows = subhourly.trim().split(/\r?\n/);
  assert.deepEqual(rows.map((r) => ({ endLST: r.split(/\s+/)[4], temperatureC: Number(r.split(/\s+/)[8]) })), metadata.rows);
  assert.throws(() => summarizeHour(rows.slice(1).join("\n"), hourly, metadata));
  assert.throws(() => summarizeHour(subhourly + rows[0], hourly, metadata));
  assert.throws(() => summarizeHour(subhourly.replace("     5.1", " -9999.0"), hourly, metadata));
  assert.throws(() => summarizeHour(subhourly.replace("0505", "0405"), hourly, metadata));
  const lab = metadata.calibration;
  assert.ok(Math.abs(calibratedTemperature(lab.resistanceOhm, lab.coefficientsAscending) - 29.862741854281) < 1e-10);
});

test("publishes hygrometry with a reproducible hour, source cards and observation links", async () => {
  const [html, article, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/hygrometrie/index.html", root), "utf8"),
    readFile(new URL("app/components/HygrometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/narust-vlhkosti/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The method must render its full article, not the catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /84,666/);
  assert.match(body, /85 %/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 12);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/, "Czech prose must not contain semicolons");
  assert.match(observation, /href="\/metody\/hygrometrie\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces the NOAA humidity hour and rejects gaps, duplicates, wrong times and quality flags", async () => {
  const base = new URL("public/data/methods/hygrometry/", root);
  const { summarizeHumidityHour } = await import(new URL("reproduce.mjs", base));
  const [metadataText, subhourly, hourly] = await Promise.all([
    readFile(new URL("example.json", base), "utf8"),
    readFile(new URL("blue-hill-five-minute.txt", base), "utf8"),
    readFile(new URL("blue-hill-hourly.txt", base), "utf8"),
  ]);
  const metadata = JSON.parse(metadataText);
  for (const [name, hash] of Object.entries(metadata.sha256)) {
    const exported = await readFile(new URL(`dist/client/data/methods/hygrometry/${name}`, root));
    assert.equal(createHash("sha256").update(exported).digest("hex"), hash);
  }
  const result = summarizeHumidityHour(subhourly, hourly, metadata);
  assert.deepEqual(result, { count: 12, sumPercent: 1016, meanPercent: 1016 / 12,
    roundedMeanPercent: 85, publishedHourlyPercent: 85, agreesAfterRounding: true });
  const rows = subhourly.trim().split(/\r?\n/).map((row) => row.trim().split(/\s+/));
  assert.deepEqual(rows.map((r) => ({ endLST: r[4], relativeHumidityPercent: Number(r[15]), qualityFlag: Number(r[16]) })), metadata.rows);
  const changed = (index, value) => rows.map((r, i) => r.map((v, j) => i === 0 && j === index ? value : v).join(" ")).join("\n");
  assert.throws(() => summarizeHumidityHour(rows.slice(1).map((r) => r.join(" ")).join("\n"), hourly, metadata));
  assert.throws(() => summarizeHumidityHour(subhourly + rows[0].join(" "), hourly, metadata));
  for (const [column, value] of [[15, "-9999"], [15, "101"], [16, "3"], [2, "0405"], [5, "2.000"]]) {
    assert.throws(() => summarizeHumidityHour(changed(column, value), hourly, metadata));
  }
  const h = hourly.trim().split(/\s+/);
  h[27] = "3";
  assert.throws(() => summarizeHumidityHour(subhourly, h.join(" "), metadata));
  h[27] = "0";
  h[26] = "86";
  assert.equal(summarizeHumidityHour(subhourly, h.join(" "), metadata).agreesAfterRounding, false);
});

test("publishes radiosounding with its original profile, open sources and connected observations", async () => {
  const [html, article, catalogue, ...related] = await Promise.all([
    readFile(new URL("dist/client/metody/radiosondaz/index.html", root), "utf8"),
    readFile(new URL("app/components/RadiosoundingArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    ...["pozorovani/stratosfericke-ochlazovani", "pozorovani/narust-vlhkosti", "metody/odporova-termometrie-a-termistory"]
      .map((path) => readFile(new URL(`dist/client/${path}/index.html`, root), "utf8")),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The method must render its full article, not the catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /−6,72 °C\/km/);
  assert.match(body, /prague-temperature-profile\.png/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 8);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/, "Czech prose must not contain semicolons");
  for (const page of related) assert.match(page, /href="\/metody\/radiosondaz\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces the Prague sounding from unchanged data and rejects invalid or incomplete profiles", async () => {
  const base = new URL("public/data/methods/radiosounding/", root);
  const { parseProfile, summarizeProfile } = await import(new URL("reproduce.mjs", base));
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const bytes = await readFile(new URL(metadata.archiveMember, base));
  const exported = await readFile(new URL(`dist/client/data/methods/radiosounding/${metadata.archiveMember}`, root));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), metadata.fileSha256);
  assert.deepEqual(exported, bytes, "The static export must preserve original line endings and bytes");
  const text = bytes.toString("utf8");
  const result = summarizeProfile(text, metadata);
  assert.equal(result.recordCount, 5059);
  assert.equal(result.durationSeconds, 5254);
  assert.deepEqual(result.selectedRows, metadata.selectedRows);
  assert.ok(Math.abs(result.temperatureDifferenceC - (-27.8)) < 1e-10);
  assert.ok(Math.abs(result.heightDifferenceGpm - 4137.8) < 1e-10);
  assert.ok(Math.abs(result.temperatureGradientCPerGeopotentialKm - (-6.718546087292761)) < 1e-12);
  const rows = text.trim().split(/[\r\n]+/).slice(1);
  const fromRows = (dataRows) => `sep=,\n${dataRows.join("\n")}`;
  assert.throws(() => parseProfile(rows.join("\n")), /delimiter/);
  assert.throws(() => summarizeProfile(fromRows(rows.slice(1)), metadata));
  assert.throws(() => summarizeProfile(fromRows([...rows, rows.at(-1)]), metadata), /time/);
  assert.throws(() => parseProfile(fromRows([rows[1], rows[0]])), /time/);
  for (const [column, value] of [[1, "60"], [2, ""], [3, "NaN"], [4, "-9999"], [5, "101"], [9, "91"]]) {
    const cells = rows[0].split(",");
    cells[column] = value;
    assert.throws(() => parseProfile(fromRows([cells.join(",")])), `Invalid column ${column} must fail`);
  }
  const endpoints = structuredClone(metadata);
  endpoints.calculation.endElapsedSeconds = 600.5;
  assert.throws(() => summarizeProfile(text, endpoints), /endpoints/);
  // Real transmission has gaps. Sampling frequency must not be assumed to be exactly one second.
  assert.deepEqual(parseProfile(fromRows([rows[0], rows.at(-1)])).map((r) => r.elapsedSeconds), [0, 5254]);
});

test("publishes pressure and hydrostatic height with traceable calibration data and related articles", async () => {
  const [html, article, catalogue, ...related] = await Promise.all([
    readFile(new URL("dist/client/metody/mereni-tlaku-a-hydrostaticke-vysky/index.html", root), "utf8"),
    readFile(new URL("app/components/PressureHeightArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    ...["pozorovani/tepelny-obsah-oceanu", "pozorovani/acidifikace-oceanu", "pozorovani/gmsl", "metody/radiosondaz"]
      .map((path) => readFile(new URL(`dist/client/${path}/index.html`, root), "utf8")),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The full method must replace its catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /calibration-residuals\.png/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 11);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/, "Czech prose must not contain semicolons");
  for (const page of related) assert.match(page, /href="\/metody\/mereni-tlaku-a-hydrostaticke-vysky\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.equal(ids.length, 21, "Nineteen method sources plus the photograph and NOAA reuse policy");
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing pressure source card: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.doesNotMatch(card, /vyžaduje přihlášení/, `Source must stay public: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces all pressure calibration residuals and detects incomplete or corrupted input", async () => {
  const base = new URL("public/data/methods/pressure-height/", root);
  const { parseCalibration, summarizeCalibration } = await import(new URL("reproduce.mjs", base));
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const bytes = await readFile(new URL("calibration.csv", base));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), metadata.csvSha256);
  assert.deepEqual(await readFile(new URL("dist/client/data/methods/pressure-height/calibration.csv", root)), bytes);
  const text = bytes.toString("utf8");
  const rows = parseCalibration(text);
  const result = summarizeCalibration(text);
  assert.equal(result.rowCount, 11);
  assert.equal(metadata.sourceId, "2018_SeaBird_P0906_Calibration");
  assert.equal(metadata.certificateDate, "2018-01-15");
  assert.equal(metadata.instrumentSerialNumber, "0906");
  assert.ok(metadata.sourceUrl.startsWith("https://oer.hpc.msstate.edu/okeanos/"));
  assert.ok(metadata.sourceArchiveUrl.startsWith("https://data.ngdc.noaa.gov/"));
  assert.equal(result.selected.step, 8);
  assert.ok(result.selected.afterDbar > 0, "The selected example must preserve the positive residual");
  assert.equal(result.selected.frequencyHz, 35150.8);
  assert.equal(result.selected.internalTemperatureC, 20.7);
  assert.ok(Math.abs(result.minBeforeDbar - 7.833826312) < 1e-9);
  assert.ok(Math.abs(result.maxAbsBeforeDbar - 8.947330052) < 1e-9);
  assert.ok(Math.abs(result.maxAbsAfterDbar - 0.47918582) < 1e-9);
  assert.ok(Math.abs(result.illustrativeResidualHeightM - 0.488633549683) < 1e-9);
  for (let index = 0; index < rows.length; index++) {
    for (const key of ["referenceDbar", "beforeDbar", "afterDbar"]) {
      assert.ok(Math.abs(rows[index][key] - metadata.rows[index][key]) < 1e-8, "Rendered table must match recalculation");
    }
  }
  const lines = text.trim().split(/\r?\n/);
  assert.throws(() => parseCalibration(lines.slice(0, -1).join("\n")), /row count/);
  assert.throws(() => parseCalibration(text.replace("reference_psia", "reference_dbar")), /columns/);
  assert.throws(() => parseCalibration(text.replace("11,14.618", "10,14.618")), /sequence/);
  assert.throws(() => parseCalibration(text.replace("33074.20", "NaN")), /numerical/);
  assert.throws(() => parseCalibration(text.replace("0.132", "-0.132")), /Residual/);
  assert.throws(() => parseCalibration(text.replace("33074.20", "")), /numerical/);
  assert.throws(() => parseCalibration(text.replace("26.554,14.752,0.132", "36.554,14.752,0.132")), /slope and offset/);
});

test("publishes conductometry with a reproducible signal conversion and open source cards", async () => {
  const [html, article, catalogue, ...related] = await Promise.all([
    readFile(new URL("dist/client/metody/konduktometrie/index.html", root), "utf8"),
    readFile(new URL("app/components/ConductometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    ...["pozorovani/tepelny-obsah-oceanu", "pozorovani/acidifikace-oceanu", "metody/mereni-tlaku-a-hydrostaticke-vysky"]
      .map((path) => readFile(new URL(`dist/client/${path}/index.html`, root), "utf8")),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The full method must replace its catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /conductivity-temperature\.png/);
  assert.match(body, /34,6058/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 6);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/, "Czech prose must not contain semicolons");
  for (const page of related) assert.match(page, /href="\/metody\/konduktometrie\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing conductometry source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.doesNotMatch(card, /vyžaduje přihlášení/, `Source must stay public: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces conductivity calibration and matches independent published PSS-78 check values", async () => {
  const base = new URL("public/data/methods/conductometry/", root);
  const { practicalSalinity, parseCalibration, reproduceCalibration } = await import(new URL("reproduce.mjs", base));
  // TEOS-10 gsw_SP_from_C v3.05 documentation. Conductivities there are in mS/cm.
  const cases = [
    [34.5487, 28.7856, 10, 20.009869599086951],
    [34.7275, 28.4329, 50, 20.265511864874270],
    [34.8605, 22.8103, 125, 22.981513062527689],
    [34.6810, 10.2600, 250, 31.204503263727982],
    [34.5680, 6.8863, 600, 34.032315787432829],
    [34.5600, 4.4036, 1000, 36.400308494388170],
  ];
  for (const [c, t, p, expected] of cases) {
    assert.ok(Math.abs(practicalSalinity(c / 10, t, p).SP - expected) < 1e-10);
  }
  for (const args of [[0, 15, 0], [0.1, 15, 0], [10, 15, 0], [4.2, 36, 0], [4.2, 15, -1], [4.2, 15, 10001], [NaN, 15, 0]]) {
    assert.throws(() => practicalSalinity(...args), "Reject values outside the explicitly supported domain");
  }
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const bytes = await readFile(new URL("calibration.csv", base));
  assert.equal(createHash("sha256").update(bytes).digest("hex"), metadata.csvSha256);
  assert.deepEqual(await readFile(new URL("dist/client/data/methods/conductometry/calibration.csv", root)), bytes);
  const text = bytes.toString("utf8");
  const result = reproduceCalibration(text, metadata);
  assert.equal(result.recordCount, 7);
  assert.equal(result.selectedCount, 6);
  assert.equal(result.excludedStep, 1);
  assert.deepEqual(result.rows, metadata.rows, "The rendered results must agree with recalculation");
  assert.ok(Math.abs(result.selected.calculatedSm - 4.248525886041351) < 1e-12);
  assert.ok(Math.abs(result.selected.SP - 34.605820433861794) < 1e-10);
  assert.throws(() => parseCalibration(text.replace("frequency_khz", "frequency_hz")), /columns/);
  assert.throws(() => parseCalibration(text.trim().split(/\r?\n/).slice(0, -1).join("\n")), /row count/);
  assert.throws(() => parseCalibration(text.replace("4.93981", "NaN")), /numerical/);
  assert.throws(() => reproduceCalibration(text.replace("5.81093", "5810.93"), metadata));
});

test("publishes rain gauges and disdrometers with open sources, data and an observation backlink", async () => {
  const [html, article, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/srazkomery-a-disdrometry/index.html", root), "utf8"),
    readFile(new URL("app/components/RainGaugeArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/srazky-a-privalove-srazky/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /blue-hill-rain\.png/);
  assert.match(body, /31,2 mm\/h/);
  assert.match(body, /nepřiřazuje samostatný příznak kvality/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 12);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/, "No semicolons in Czech prose");
  assert.match(observation, /href="\/metody\/srazkomery-a-disdrometry\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing rain method source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces the NOAA rain hour, distinguishes interval depth from intensity and rejects gaps", async () => {
  const base = new URL("public/data/methods/rain-gauges/", root);
  const { summarizeRainHour } = await import(new URL("reproduce.mjs", base));
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const names = ["blue-hill-five-minute.txt", "blue-hill-hourly.txt"];
  const buffers = await Promise.all(names.map((name) => readFile(new URL(name, base))));
  for (let i = 0; i < names.length; i++) {
    assert.equal(createHash("sha256").update(buffers[i]).digest("hex"), metadata.sha256[names[i]]);
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/rain-gauges/${names[i]}`, root)), buffers[i]);
  }
  const [subhourly, hourly] = buffers.map((b) => b.toString("utf8"));
  const result = summarizeRainHour(subhourly, hourly, metadata);
  assert.equal(result.count, 12);
  assert.equal(result.hourlyDepthMm, 9.2);
  assert.equal(result.publishedHourlyDepthMm, 9.2);
  assert.equal(result.hourlyMeanRateMmPerHour, 9.2);
  assert.equal(result.maxFiveMinuteRateMmPerHour, 31.2);
  assert.equal(result.agreesWithPublishedHour, true);
  assert.deepEqual(result.rows, metadata.rows);
  const lines = subhourly.trim().split(/\r?\n/);
  const mutate = (index, field, value) => lines.map((line, i) => {
    const columns = line.trim().split(/\s+/);
    if (i === index) columns[field] = value;
    return columns.join(" ");
  }).join("\n");
  for (const value of ["-9999.0", "NaN", "", "-0.1"])
    assert.throws(() => summarizeRainHour(mutate(0, 9, value), hourly, metadata));
  assert.throws(() => summarizeRainHour(lines.slice(1).join("\n"), hourly, metadata), /Expected 12/);
  assert.throws(() => summarizeRainHour(mutate(0, 4, "1410"), hourly, metadata), /timestamp/);
  assert.throws(() => summarizeRainHour(mutate(0, 2, "2005"), hourly, metadata), /timestamp/);
  // Column 12 is a solar-radiation flag. It must not reject valid precipitation.
  assert.equal(summarizeRainHour(mutate(0, 11, "3"), hourly, metadata).hourlyDepthMm, 9.2);
  // A valid zero is dry, whereas a missing value must never be silently filled.
  const dryFirst = summarizeRainHour(mutate(0, 9, "0.0"), hourly, metadata);
  assert.equal(dryFirst.hourlyDepthMm, 8.9);
  assert.equal(dryFirst.agreesWithPublishedHour, false);
});

test("publishes coastal tide gauges with an actual datum conversion and open sources", async () => {
  const [html, article, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/pobrezni-mereni-hladiny-a-vyskova-reference/index.html", root), "utf8"),
    readFile(new URL("app/components/TideGaugeArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/gmsl/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /san-francisco-datums\.png/);
  assert.match(body, /0,951 m/);
  assert.match(body, /0,969/);
  assert.match(body, /0,018/);
  assert.match(body, /od zveřejněných šestiminutových údajů/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 4);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(observation, /href="\/metody\/pobrezni-mereni-hladiny-a-vyskova-reference\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing tide gauge source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces NOAA tide heights, preserves negative values and validates reference and coverage", async () => {
  const base = new URL("public/data/methods/tide-gauges/", root);
  const { summarizeDay, reproduce } = await import(new URL("reproduce.mjs", base));
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const names = ["water-level-mllw.json", "water-level-msl.json", "datums.json"];
  const buffers = await Promise.all(names.map((name) => readFile(new URL(name, base))));
  for (let i = 0; i < names.length; i++) {
    assert.equal(createHash("sha256").update(buffers[i]).digest("hex"), metadata.sha256[names[i]]);
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/tide-gauges/${names[i]}`, root)), buffers[i]);
  }
  const datasets = buffers.map((b) => JSON.parse(b));
  const result = await reproduce();
  assert.deepEqual(result, metadata.result);
  assert.equal(result.count, 240);
  assert.equal(result.offsetM, 0.951);
  assert.equal(result.min.mllwM, -0.358, "Negative heights are valid below the reference zero");
  assert.equal(result.max.mllwM, 1.973);
  assert.equal(result.rangeM, 2.331);
  assert.ok(Math.abs(result.meanMllwM - 0.9685166666666667) < 1e-12);
  assert.ok(Math.abs(result.meanMslM - 0.0175166666666667) < 1e-12);
  // Changing datum must preserve the physical range and all increments.
  for (let i = 1; i < result.rows.length; i++) {
    const a = result.rows[i], b = result.rows[i - 1];
    assert.ok(Math.abs((a.mllwM - b.mllwM) - (a.mslM - b.mslM)) < 1e-12);
  }
  const reject = (mutate, pattern) => {
    const inputs = structuredClone(datasets);
    mutate(inputs);
    assert.throws(() => summarizeDay(...inputs, metadata), pattern);
  };
  reject((a) => a[0].data.pop(), /240/);
  reject((a) => { a[0].data[1].t = a[0].data[0].t; }, /timestamp/);
  for (const value of ["", "NaN", "-99999.0"]) reject((a) => { a[0].data[0].v = value; });
  reject((a) => { a[0].data[0].q = "p"; }, /Unverified/);
  reject((a) => { a[0].data[0].f = "1,0,0,0"; }, /inferred/);
  reject((a) => { a[1].metadata.id = "wrong"; }, /Station/);
  reject((a) => { a[2].units = "feet"; }, /units/);
  reject((a) => { a[2].epoch = "2002-2020"; }, /epoch/);
  reject((a) => { a[2].datums.find((d) => d.name === "MSL").value += 0.1; }, /disagrees/);
});

test("publishes snow measurement with a reproducible layer profile and open sources", async () => {
  const [html, article, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/mereni-vysky-hustoty-a-vodni-hodnoty-snehu/index.html", root), "utf8"),
    readFile(new URL("app/components/SnowMeasurementArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/snehova-pokryvka-a-permafrost/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /snow-profile\.png/);
  assert.match(body.replace(/<!--[\s\S]*?-->/g, ""), /28,5 mm SWE/);
  assert.match(body.replace(/<!--[\s\S]*?-->/g, ""), /237,5 kg\/m³/);
  assert.match(body, /již vypočtené hustoty/);
  assert.match(body, /Původní hmotnosti nádobek a sněhu/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 4);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(observation, /href="\/metody\/mereni-vysky-hustoty-a-vodni-hodnoty-snehu\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing snow source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("preserves the original snow workbook and its published mass-per-area calculation", async () => {
  const base = new URL("public/data/methods/snow-measurements/", root);
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const original = await readFile(new URL("density.xlsx", base));
  assert.equal(createHash("sha256").update(original).digest("hex"), metadata.sha256);
  assert.deepEqual(await readFile(new URL("dist/client/data/methods/snow-measurements/density.xlsx", root)), original);
  assert.equal(metadata.selection.event, "PS122-1_10-11");
  assert.deepEqual(metadata.selection.excelRows, [2, 3, 4, 5]);
  assert.equal(metadata.result.depthCm, 12);
  assert.equal(metadata.result.sweMm, 28.5);
  assert.equal(metadata.result.meanDensityKgM3, 237.5);
  assert.deepEqual(metadata.result.layers.map((r) => r.densityKgM3), [174, 218, 288, 270]);
  assert.deepEqual(metadata.result.layers.map((r) => r.sweMm), [5.22, 6.54, 8.64, 8.1]);
  for (const name of ["reproduce.py", "plot.py", "example.json"]) {
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/snow-measurements/${name}`, root)),
      await readFile(new URL(name, base)));
  }
});

test("publishes glacier field balance with traceable point and area calculations", async () => {
  const [html, article, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/terenni-mereni-bilance-ledovcu/index.html", root), "utf8"),
    readFile(new URL("app/components/GlacierBalanceArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/ustup-ledovcu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue fallback");
  assert.match(body, /class="method-flow"/);
  assert.match(body, /gries-balance\.png/);
  assert.match(body, /−3 582 mm vodního ekvivalentu/);
  assert.match(body, /−0,893 m vodního ekvivalentu/);
  assert.match(body, /již zpracovaných bilancí deseti výškových pásem/);
  assert.match(body, /Původní dvě délky odkryté tyče/);
  assert.match(body, /necelý 1 mm/);
  assert.match(body, /původní terénní zápisník ani celé/);
  assert.equal((body.match(/<tbody>[\s\S]*?<\/tbody>/)?.[0].match(/<tr>/g) ?? []).length, 10);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(observation, /href="\/metody\/terenni-mereni-bilance-ledovcu\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing glacier source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("preserves GLAMOS archive bytes and weights glacier balance by area", async () => {
  const base = new URL("public/data/methods/glacier-balance/", root);
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  for (const name of ["point.zip", "balance.zip", "reproduce.py", "plot.py", "example.json"]) {
    const data = await readFile(new URL(name, base));
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/glacier-balance/${name}`, root)), data);
    if (metadata.archives[name]) {
      assert.equal(createHash("sha256").update(data).digest("hex"), metadata.archives[name].sha256);
    }
  }
  const result = metadata.result;
  assert.equal(metadata.selection.glacierId, "B45-04");
  assert.equal(result.point.calculatedMm, -3582);
  assert.equal(result.points.length, 16);
  assert.equal(result.bands.length, 10);
  const area = result.bands.reduce((sum, b) => sum + b.areaKm2, 0);
  const mean = result.bands.reduce((sum, b) => sum + b.areaKm2 * b.annualMm, 0) / area;
  assert.ok(Math.abs(mean - result.meanMm) < 1e-9);
  assert.ok(Math.abs(mean - (-892.8693525895442)) < 1e-9);
  assert.ok(Math.abs(mean - result.publishedMeanMm) < 1);
  assert.ok(Math.abs(mean - result.unweightedBandMeanMm) > 100);
  assert.equal(result.winterMm + result.summerMm, result.publishedMeanMm);
});

test("publishes thaw depth with grid sampling, surface reference and open evidence", async () => {
  const [html, article, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/mereni-hloubky-sezonniho-rozmrzani/index.html", root), "utf8"),
    readFile(new URL("app/components/ThawDepthArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/snehova-pokryvka-a-permafrost/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue fallback");
  const text = body.replace(/<!--[\s\S]*?-->/g, "");
  assert.match(text, /class="method-flow"/);
  assert.match(text, /barrow-grid\.png/);
  assert.match(text, /35,60 cm/);
  assert.match(text, /119 platných hodnot/);
  assert.match(text, /Samostatné odečty obou vpichů v exportu nejsou/);
  assert.match(text, /průměr měřených bodů sítě/);
  assert.match(text, /Teplotní metoda vychází z jiného fyzikálního signálu/);
  assert.match(text, /Povrch klesl o 7 cm/);
  assert.match(text, /neznáme velikost společné chyby/i);
  assert.doesNotMatch(text.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(observation, /href="\/metody\/mereni-hloubky-sezonniho-rozmrzani\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing thaw depth source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/, `Open source has a Drive button: ${id}`);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/, `Missing open access: ${id}`);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("preserves the GTN-P snapshot and excludes water-related missing readings", async () => {
  const base = new URL("public/data/methods/thaw-depth/", root);
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  for (const name of ["barrow-gtnp.zip", "barrow-1996.csv", "reproduce.py", "plot.py", "example.json"]) {
    const data = await readFile(new URL(name, base));
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/thaw-depth/${name}`, root)), data);
    if (name === metadata.archive.filename) {
      assert.equal(createHash("sha256").update(data).digest("hex"), metadata.archive.sha256);
    }
  }
  const csv = await readFile(new URL("barrow-1996.csv", base), "utf8");
  const rows = csv.trim().split(/\r?\n/).slice(1).map((line) => line.split(","));
  assert.equal(rows.length, 121);
  assert.ok(rows.every((r) => r[1] === "1996-08-18" && r[6] === "14"));
  const valid = rows.filter((r) => r[4] !== "").map((r) => Number(r[4]));
  const missing = rows.filter((r) => r[4] === "");
  assert.equal(valid.length, 119);
  assert.equal(missing.length, 2);
  assert.ok(missing.every((r) => r[5] === "no data entry - no measurement because of water"));
  assert.equal(valid.reduce((sum, d) => sum + d, 0), 4236.5);
  assert.equal(4236.5 / valid.length, metadata.result.meanCm);
  assert.ok(Math.abs(metadata.result.meanCm - 35.60084033613445) < 1e-10);
  assert.equal(Math.min(...valid), 19);
  assert.equal(Math.max(...valid), 68);
  assert.equal(metadata.license, "CC BY 4.0");
});

test("publishes the full phenology method with traceable observations and bounded uncertainty", async () => {
  const [html, article, catalogue] = await Promise.all([
    readFile(new URL("dist/client/metody/standardizovane-fenologicke-pozorovani/index.html", root), "utf8"),
    readFile(new URL("app/components/PhenologyMonitoringArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const body = html.match(/<div class="article-prose">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The complete method must replace the catalogue placeholder");
  assert.equal((body.match(/<h2\b/g) ?? []).length, 4);
  assert.equal((body.match(/<details\b/g) ?? []).length, 2);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /class="method-flow"/);
  assert.match(body, /nps-field-observations\.jpg/);
  assert.match(body, /leaf-onset\.png/);
  assert.match(body, /13\. května 2016/);
  assert.match(body, /<td>352210<\/td><td>11\. 5\.<\/td><td>13\. 5\.<\/td><td>2<\/td>/);
  assert.match(body, /href="\/pozorovani\/fenologicke-posuny\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const details = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  const words = details.replace(/<[^>]*>/g, " ").replace(/&[^;\s]+;/g, " ").trim().split(/\s+/);
  assert.ok(words.length <= 600, `Uncertainty supplement has ${words.length} words`);
  const ids = [...new Set([...article.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing phenology source: ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /href="https:\/\/(?!doi\.org\/|drive\.google\.com\/)[^"]+"/);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("preserves the phenology snapshot and brackets onset with actual negative and positive visits", async () => {
  const base = new URL("public/data/methods/phenology-monitoring/", root);
  const metadata = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const snapshot = await readFile(new URL("harvard-leaves.json", base));
  assert.equal(createHash("sha256").update(snapshot).digest("hex"), metadata.snapshot.sha256);
  const rows = JSON.parse(snapshot);
  assert.equal(rows.length, 930);
  assert.ok(rows.every((r) => r.site_id === 57027 && r.species_id === 3 && r.phenophase_id === 483 && r.dataset_id === 16));
  const expected = [
    [352210, "2016-05-11", "2016-05-13", 132, 134, 2],
    [352216, "2016-04-27", "2016-04-29", 118, 120, 2],
    [352219, "2016-04-22", "2016-04-25", 113, 116, 3],
  ];
  for (const [id, noDate, yesDate, noDay, yesDay, width] of expected) {
    const visits = rows.filter((r) => r.individual_id === id).sort((a, b) => a.observation_date.localeCompare(b.observation_date));
    assert.equal(visits.length, 31);
    assert.ok(visits.filter((r) => r.observation_date < yesDate).every((r) => r.phenophase_status === 0));
    assert.equal(visits.find((r) => r.observation_date === noDate).day_of_year, noDay);
    assert.equal(visits.find((r) => r.observation_date === yesDate).phenophase_status, 1);
    assert.equal(visits.find((r) => r.observation_date === yesDate).day_of_year, yesDay);
    assert.equal((Date.parse(yesDate) - Date.parse(noDate)) / 86400000, width);
    const result = metadata.result.plants.find((r) => r.individualId === id);
    assert.deepEqual([result.lastNo, result.firstYes, result.intervalDays], [noDate, yesDate, width]);
  }
  const csv = await readFile(new URL("selected-visits.csv", base), "utf8");
  assert.equal(csv.trim().split(/\r?\n/).length, 94);
  assert.equal(metadata.license, "CC BY 4.0");
  assert.match(metadata.acknowledgement, /National Ecological Observatory Network/);
  for (const file of ["harvard-leaves.json", "selected-visits.csv", "example.json", "reproduce.py", "plot.py", "leaf-onset.png"]) {
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/phenology-monitoring/${file}`, root)), await readFile(new URL(file, base)));
  }
});

test("publishes the complete chromatography method with accessible sources and reproducible inputs", async () => {
  const [html, source, catalogue] = await Promise.all([
    readFile(new URL("dist/client/metody/plynova-chromatografie/index.html", root), "utf8"),
    readFile(new URL("app/components/GasChromatographyArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
  ]);
  const body = html.match(/<div class="article-prose">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "A full article must replace the catalogue placeholder");
  assert.equal((body.match(/<h2\b[^>]*>/g) ?? []).length, 4);
  assert.equal((body.match(/<details\b/g) ?? []).length, 2);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /noaa-analysis-system\.jpg/);
  assert.match(body, /class="method-flow__track"/);
  assert.match(body, /repeated-analyses\.png/);
  assert.match(body, /<strong>1 851,79 ppb<\/strong>/);
  assert.match(body, /koeficienty tehdejší křivky tabulka neobsahuje/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing chromatography source ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje|Stáhnout použitý sešit Law Dome \(XLSX\)/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("recomputes the NOAA chromatographic response ratios and mean from all twenty analyses", async () => {
  const base = new URL("public/data/methods/gas-chromatography/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("noaa-table-a1.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.table.sha256_lf);
  const rows = csv.trim().split("\n").slice(1).map((line) => line.split(","));
  assert.equal(rows.length, 41);
  const values = [];
  for (let i = 0; i < rows.length; i++) {
    assert.equal(rows[i][0], "2015-07-23");
    assert.equal(rows[i][2], i % 2 ? "S" : "R");
    if (i % 2) {
      const ratio = Number(rows[i][4]) / ((Number(rows[i - 1][4]) + Number(rows[i + 1][4])) / 2);
      assert.ok(Math.abs(ratio - Number(rows[i][5])) <= 0.5e-9, `NOAA ratio at ${rows[i][1]}`);
      values.push(Number(rows[i][6]));
    }
  }
  assert.equal(values.length, 20);
  assert.equal(rows[1][4], "8214265");
  const mean = values.reduce((a, b) => a + b, 0) / values.length;
  const sd = Math.sqrt(values.reduce((sum, x) => sum + (x - mean) ** 2, 0) / (values.length - 1));
  assert.ok(Math.abs(mean - 1851.7915) < 1e-9);
  assert.equal(Number(sd.toFixed(2)), 0.74);
  assert.equal(meta.result.mean_ppb, 1851.7915);
  assert.equal(meta.license, "Public Domain");
  assert.match(meta.scope, /conversion is not reproduced/);
  for (const file of ["noaa-table-a1.csv", "example.json", "reproduce.py", "plot.py", "repeated-analyses.png"]) {
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/gas-chromatography/${file}`, root)), await readFile(new URL(file, base)));
  }
});

test("publishes absorption spectroscopy with a boxed conclusion and complete source links", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/absorpcni-spektroskopie/index.html", root), "utf8"),
    readFile(new URL("app/components/AbsorptionSpectroscopyArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/atmosfericka-koncentrace-co2/index.html", root), "utf8"),
  ]);
  const body = html.match(/<div class="article-prose">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "The article must replace the catalogue placeholder");
  assert.equal((body.match(/<h2\b/g) ?? []).length, 4);
  assert.equal((body.match(/<details\b/g) ?? []).length, 2);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /Příklad: výpočet z osmi měření/);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /noaa-aircraft-crds\.jpg/);
  assert.match(body, /crds-principle\.svg/);
  assert.match(body, /repeat-measurements\.png/);
  assert.match(body, /386,727 ppm podoby ¹⁶O¹²C¹⁶O/);
  assert.match(body, /Reference následující po osmém vzorku/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(observation, /href="\/metody\/absorpcni-spektroskopie\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map((m) => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing spectroscopy source ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_") || id === "1862_Tyndall") assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces the optical response calibration without inventing the missing reference", async () => {
  const base = new URL("public/data/methods/absorption-spectroscopy/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("noaa-table-a1.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.table.sha256_lf);
  const rows = csv.trim().split("\n").slice(1).map((line) => line.split(","));
  assert.equal(rows.length, 16);
  const values = [];
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    assert.equal(row[0], "2017-01-24");
    assert.equal(row[2], i % 2 ? "SMP" : "REF");
    assert.equal(row[5], "10");
    if (i % 2) {
      const ratio = Number(row[7]);
      if (i < rows.length - 1) {
        const calculated = Number(row[3]) / ((Number(rows[i - 1][3]) + Number(rows[i + 1][3])) / 2);
        assert.ok(Math.abs(ratio - calculated) < 0.5e-9);
      }
      const value = 0.18436648 + 395.56334783 * ratio;
      assert.ok(Math.abs(value - Number(row[8])) < 0.0005);
      values.push(value);
    }
  }
  assert.equal(values.length, 8);
  const mean = values.reduce((a, b) => a + b, 0) / 8;
  const sd = Math.sqrt(values.reduce((sum, x) => sum + (x - mean) ** 2, 0) / 7);
  assert.equal(Number(mean.toFixed(3)), 386.728);
  assert.equal(Number(sd.toFixed(3)), 0.003);
  assert.match(meta.table.x626_meaning, /NOT total CO2/);
  assert.match(meta.table.missing_data, /not printed/);
  assert.match(meta.calibration.scope, /Do not relabel these values as X2019/);
  for (const file of ["noaa-table-a1.csv", "example.json", "reproduce.py", "plot.py", "repeat-measurements.png"]) {
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/absorption-spectroscopy/${file}`, root)), await readFile(new URL(file, base)));
  }
});

test("keeps every published observation in the catalogue", async () => {
  const evidence = await readFile(new URL("app/data/evidence.ts", root), "utf8");
  const slugs = [...evidence.matchAll(/\{ slug: "([^"]+)"/g)].map((match) => match[1]);

  // Zveřejněné adresy v tomto pořadí. Nové pozorování se sem dopisovat nemusí.
  const published = [
    "oblaka-a-radiacni-bilance",
    "gmst",
    "stratosfericke-ochlazovani",
    "slunecni-zareni",
    "stopy-v-oblacich",
    "atmosfericka-koncentrace-co2",
    "narust-vlhkosti",
    "srazky-a-privalove-srazky",
    "tepelny-obsah-oceanu",
    "gmsl",
    "acidifikace-oceanu",
    "ubytek-arktickeho-ledu",
    "ustup-ledovcu",
    "nestabilita-prikrovu",
    "snehova-pokryvka-a-permafrost",
    "fenologicke-posuny",
    "vlny-veder",
  ];
  assert.deepEqual(slugs.filter((slug) => published.includes(slug)), published);
  assert.match(evidence, /title: "Globální teplota u povrchu"/);
  assert.match(evidence, /title: "Teplota stratosféry"/);
  assert.match(evidence, /title: "Oxid uhličitý v atmosféře"/);
  assert.match(evidence, /title: "Obsah tepla v oceánu"/);
  assert.match(evidence, /title: "Sněhová pokrývka a permafrost"/);
});

test("publishes isotope mass spectrometry with an honest example and open sources", async () => {
  const slug = "hmotnostni-a-izotopova-spektrometrie";
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/IsotopeMassSpectrometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/srazky-a-privalove-srazky/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  const headings = [...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]);
  assert.deepEqual(headings, ["Jak změříme izotopové složení vody", "Nejistoty a ověření", "Příklad: stejná voda ve třech laboratořích", "Shrnutí"]);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /Začínáme zveřejněnými průměry δ¹⁸O po kalibraci/);
  assert.match(body, /97,531 % referenčního poměru/);
  assert.match(body, /standardní chybu průměru/);
  assert.equal((body.match(/<tr>/g) ?? []).length, 4);
  assert.doesNotMatch(body, /_vinext\/image|katex-error/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(observation, /href="\/metody\/hmotnostni-a-izotopova-spektrometrie\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing isotope source ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces the isotope comparison while preserving distinct uncertainty meanings", async () => {
  const base = new URL("public/data/methods/isotope-mass-spectrometry/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("gisp-comparison.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.table_sha256_lf);
  const rows = csv.trim().split("\n").slice(1).map(line => line.split(","));
  assert.deepEqual(rows.map(r => [r[0], r[1], Number(r[3]), Number(r[4]), Number(r[5])]), [
    ["GISP", "LSCE", 3, -24.69, 0.08],
    ["GISP", "JHU", 9, -24.79, 0.08],
    ["GISP", "Los_Gatos_Research", 26, -24.74, 0.03],
  ]);
  assert.equal(rows[0][6], "standard_error_of_mean");
  assert.equal(rows[1][6], "standard_error_of_mean");
  assert.equal(rows[2][6], "convolved_instrumental_precision_limit");
  for (const row of rows) {
    assert.ok(Math.abs(1 + Number(row[4]) / 1000 - meta.expected[row[1] + "_relative_ratio"]) < 1e-12);
  }
  assert.equal(Number((Number(rows[0][4]) - Number(rows[1][4])).toFixed(2)), 0.10);
  assert.equal(Number((100 * (1 + Number(rows[0][4]) / 1000)).toFixed(3)), 97.531);
  assert.match(meta.data_level, /NOT raw ion currents/);
  assert.match(meta.method_context.independence, /share VSMOW2 and SLAP2/);
  for (const file of ["gisp-comparison.csv", "example.json", "reproduce.py"]) {
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/isotope-mass-spectrometry/${file}`, root)), await readFile(new URL(file, base)));
  }
});

test("publishes solution spectrophotometry with the correct data level and connected sources", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/spektrofotometrie/index.html", root), "utf8"),
    readFile(new URL("app/components/SpectrophotometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/acidifikace-oceanu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak změříme pH pomocí světla", "Nejistoty a ověření", "Příklad: výpočet ze skutečných absorbancí", "Shrnutí",
  ]);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /pH před korekcí přídavku indikátoru/);
  assert.match(body, /Výsledek 7,6391 souhlasí s publikovaným údajem/);
  assert.match(body, /Calculated_Temperature/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(observation, /href="\/metody\/spektrofotometrie\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(observation, /m-kresolové\s+červeně/);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp(`<article[^>]*id="${id}"[\\s\\S]*?<\\/article>`))?.[0];
    assert.ok(card, `Missing spectrophotometry source ${id}`);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id === "DOI_10_26008_1912_bco_dmo_905235_1") {
      assert.match(card, /DOI 10\.26008\/1912\/bco-dmo\.905235\.1/);
      assert.match(card, /Otevřít veřejný zdroj a dokumentaci/);
      assert.match(card, /Stáhnout úplný datový soubor/);
    } else if (id.startsWith("DOI_")) {
      assert.match(card, /doi\.org\//);
    }
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : `${href.replace(/\/$/, "")}/index.html`;
    await readFile(new URL(`dist/client${file}`, root));
  }
});

test("reproduces four measured pH values from absorbances before dye correction", async () => {
  const base = new URL("public/data/methods/spectrophotometry/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("woosley-batch2-bottle15.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.subset_sha256_lf);
  const [header, ...lines] = csv.trim().split("\n");
  const keys = header.split(",");
  const rows = lines.map(line => Object.fromEntries(line.split(",").map((v, i) => [keys[i], v])));
  assert.equal(rows.length, 4);
  assert.deepEqual(rows.map(r => r.Rep), ["A", "B", "C", "D"]);
  const calculated = [];
  for (const row of rows) {
    assert.equal(row.Batch, "2"); assert.equal(row.Bottle, "15"); assert.equal(row.flag, "2");
    const s = Number(row.Practical_Salinity);
    const t = Number(row.Calculated_Temperature) + 273.15;
    assert.ok(t >= 278.15 && t <= 308.15 && s >= 20 && s <= 40);
    const a = -246.64209 + 0.315971 * s + 2.8855e-4 * s * s;
    const b = 7229.23864 - 7.098137 * s - 0.057034 * s * s;
    const c = 44.493382 - 0.052711 * s;
    const p = a + b / t + c * Math.log(t) - 0.0781344 * t;
    const ea = -0.007762 + 4.5174e-5 * t;
    const eb = -0.020813 + 2.60262e-4 * t + 1.0436e-4 * (s - 35);
    const r = (Number(row.A578) - Number(row.A730)) / (Number(row.A434) - Number(row.A730));
    const ph = p + Math.log10((r - ea) / (1 - r * eb));
    assert.ok(Math.abs(r - Number(row.R)) < 0.5e-6);
    assert.ok(Math.abs(ph - Number(row.raw_pHt)) < 0.5e-4);
    calculated.push(Number(ph.toFixed(4)));
  }
  assert.deepEqual(calculated, [7.6391, 7.6378, 7.6381, 7.6376]);
  assert.match(meta.data_level, /BEFORE indicator perturbation correction/);
  assert.match(meta.sample_context, /modified in a laboratory experiment/);
  for (const file of ["woosley-batch2-bottle15.csv", "example.json", "reproduce.py"]) {
    assert.deepEqual(await readFile(new URL(`dist/client/data/methods/spectrophotometry/${file}`, root)), await readFile(new URL(file, base)));
  }
});

test("publishes potentiometry with connected sources and distinct actual and illustrative examples", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/potenciometrie/index.html", root), "utf8"),
    readFile(new URL("app/components/PotentiometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/acidifikace-oceanu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak měříme pH pomocí elektrod", "Nejistoty a ověření", "Příklad: kalibrace a kontrola výsledku", "Shrnutí",
  ]);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /přebíráme již vypočtené hodnoty/);
  assert.match(body, /není přiřazen ke konkrétnímu odběru v oceánu/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(observation, /href="\/metody\/potenciometrie\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing potentiometry source " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : href.replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("reproduces published potentiometric control results and the SOP 6a illustration separately", async () => {
  const base = new URL("public/data/methods/potentiometry/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const actual = meta.actual_experiment;
  assert.equal(actual.source_doi, "10.1515/pac-2020-0202");
  assert.deepEqual(actual.tables, [3, 7]);
  assert.deepEqual(actual.calibration_buffers.map(b => [b.buffer, Number(b.pHT)]), [[1, 7.622], [3, 8.209]]);
  assert.equal(actual.control_buffer, 2);
  assert.equal(Number(actual.reference_pHT), 8.101);
  assert.deepEqual(actual.results.map(r => Number(r.pHT)), [8.10, 8.10, 8.09, 8.10]);
  const diffs = actual.results.map(r => Number((Number(r.pHT) - Number(actual.reference_pHT)).toFixed(3)));
  assert.deepEqual(diffs, [-0.001, -0.001, -0.011, -0.001]);
  assert.match(actual.data_level, /not raw electrode voltages/);
  const ex = meta.handbook_illustration;
  assert.match(ex.data_level, /No actual ocean sample identification/);
  const slope = (Number(ex.E_AMP_mV) - Number(ex.E_TRIS_mV)) / (Number(ex.pHT_TRIS) - Number(ex.pHT_AMP));
  const ph = Number(ex.pHT_TRIS) + (Number(ex.E_TRIS_mV) - Number(ex.E_sample_mV)) / Number(ex.ideal_slope_mV_per_pH);
  assert.equal(slope.toFixed(2), "59.14");
  assert.equal(ph.toFixed(4), "8.0023");
  const csv = (await readFile(new URL("control-results.csv", base), "utf8")).trim().split("\n").slice(1);
  assert.deepEqual(csv.map(r => Number(r.split(",")[5])), diffs);
  for (const file of ["control-results.csv", "example.json", "reproduce.py"]) {
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/potentiometry/" + file, root)), await readFile(new URL(file, base)));
  }
});

test("publishes titration with open sources, full data and a clearly scoped calculation", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/titrace/index.html", root), "utf8"),
    readFile(new URL("app/components/TitrationArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/acidifikace-oceanu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak ze spotřeby kyseliny zjistíme alkalinitu", "Nejistoty a ověření", "Příklad: přepočet zveřejněné titrace", "Shrnutí",
  ]);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /Konečnou hodnotu zde přebíráme ze zdroje/);
  assert.match(body, /Příručka u tohoto vzorku neuvádí místo ani datum odběru/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(observation, /href="\/metody\/titrace\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing titration source " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : href.replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("reproduces the initial Gran estimate without claiming to repeat the final nonlinear fit", async () => {
  const base = new URL("public/data/methods/titration/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("sop3b-titration.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.csv_sha256_lf);
  const rows = csv.trim().split("\n").slice(1).map(r => r.split(",").map(Number));
  assert.equal(rows.length, 22);
  assert.deepEqual(rows[0], [3.5, 0.18607, 1]);
  assert.deepEqual(rows.at(-1), [4.55, 0.21820, 0]);
  const selected = rows.filter(r => r[2] === 1);
  assert.equal(selected.length, 21);
  const m0 = meta.sample_mass_kg;
  const q = meta.gas_constant_J_per_mol_K * (meta.temperature_C + 273.15) / meta.faraday_constant_C_per_mol;
  const x = selected.map(r => r[0] * meta.acid_density_g_per_ml / 1000);
  const y = selected.map((r, i) => (m0 + x[i]) * Math.exp((r[1] - meta.gran_reference_potential_V) / q));
  const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
  const mx = mean(x), my = mean(y);
  const slope = x.reduce((s, v, i) => s + (v - mx) * (y[i] - my), 0) / x.reduce((s, v) => s + (v - mx) ** 2, 0);
  const intercept = my - slope * mx;
  const equivalence = -intercept / slope;
  const estimate = equivalence * meta.acid_concentration_mol_per_kg_solution / m0 * 1e6;
  assert.ok(Math.abs(equivalence - 0.0031614268491929165) < 1e-12);
  assert.equal(estimate.toFixed(2), "2263.38");
  assert.equal(meta.published_final_alkalinity_umol_per_kg, 2260.06);
  assert.equal((estimate - meta.published_final_alkalinity_umol_per_kg).toFixed(2), "3.32");
  assert.match(meta.data_level, /initial Gran estimate only/);
  assert.match(meta.data_level, /final nonlinear result is quoted/);
  for (const file of ["sop3b-titration.csv", "example.json", "reproduce.py"]) {
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/titration/" + file, root)), await readFile(new URL(file, base)));
  }
});

test("publishes coulometry with a complete charge-to-carbon explanation and open evidence", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/coulometrie/index.html", root), "utf8"),
    readFile(new URL("app/components/CoulometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/acidifikace-oceanu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak elektrický náboj určí množství uhlíku", "Nejistoty a ověření",
    "Příklad: dva rozbory z původního výpisu přístroje", "Shrnutí",
  ]);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /Místo ani datum odběru nejsou uvedeny/);
  assert.match(body, /2122,132 µmol\/kg/);
  assert.doesNotMatch(body, /_vinext\/image|katex-error/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(observation, /href="\/metody\/coulometrie\/?(?:#[^"]+)?"/);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing coulometry source " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const href = match[1];
    const file = /\.[a-z0-9]+$/i.test(href) ? href : href.replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("reproduces both original SOMMA sample analyses from all twenty published readings", async () => {
  const base = new URL("public/data/methods/coulometry/", root);
  const meta = JSON.parse(await readFile(new URL("example.json", base), "utf8"));
  const csv = (await readFile(new URL("somma-1992-counts.csv", base), "utf8")).replace(/\r\n/g, "\n");
  assert.equal(createHash("sha256").update(csv).digest("hex"), meta.csv_sha256_lf);
  assert.equal(meta.source_doi, "10.2172/10194787");
  const rows = csv.trim().split("\n").slice(1).map(r => r.split(",").map(Number));
  assert.equal(rows.length, 20);
  const concentrations = [];
  for (const replicate of [1, 2]) {
    const series = rows.filter(r => r[0] === replicate);
    assert.deepEqual(series.map(r => r[1]), [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    if (replicate === 2) assert.equal(series[1][2], 192681, "Match minute 2 of replicate 2 in Figure 10");
    const count = series.at(-1)[2];
    assert.equal(count, replicate === 1 ? 301133 : 301107);
    const amount = (
      count / meta.counts_per_umol_nominal
      - meta.background_umol_per_min * meta.analysis_duration_min
      - meta.electronic_intercept_umol_per_min * meta.significant_current_duration_min
    ) / meta.electronic_slope;
    assert.ok(Math.abs(amount - meta.published_corrected_umol[replicate - 1]) < 0.000005);
    const concentration = amount * meta.gas_calibration_factor * meta.published_volume_factor_per_kg;
    concentrations.push(concentration);
  }
  assert.deepEqual(concentrations.map(v => v.toFixed(3)), ["2122.224", "2122.041"]);
  assert.equal(((concentrations[0] + concentrations[1]) / 2).toFixed(3), meta.published_mean_umol_per_kg.toFixed(3));
  assert.match(meta.sample_context, /collection place, collection date and identifier are not provided/);
  assert.match(meta.reported_result_stage, /No additional preservative or headspace correction/);
  for (const file of ["somma-1992-counts.csv", "example.json", "reproduce.py"]) {
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/coulometry/" + file, root)), await readFile(new URL(file, base)));
  }
});

test("ice-core method publishes reproducible dated measurements and reciprocal CO2 links", async () => {
  const slug = "ledova-jadra-a-analyza-uzavreneho-vzduchu";
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/IceCoreArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/atmosfericka-koncentrace-co2/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue placeholder");
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(body, /31 let mladší/);
  assert.match(body, /o 38,3 ppm více/);
  assert.ok(hasArticleLink(observation, `/metody/${slug}`));
  assert.ok(hasArticleLink(body, "/pozorovani/atmosfericka-koncentrace-co2"));
  const base = new URL("public/data/methods/ice-cores/", root);
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing ice-core source " + id);
    if (id === "DOI_10_25919_5bfe29ff807fb") {
      assert.ok(card.includes(`href="${metadata.source_url}"`));
      assert.ok(card.includes("Stáhnout použitý sešit Law Dome (XLSX)"));
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
  for (const [name, sha] of Object.entries(metadata.sha256)) {
    assert.equal(createHash("sha256").update(await readFile(new URL(name, base))).digest("hex"), sha);
  }
});

test("sediment-core method publishes dated source data and links to the ice archive", async () => {
  const slug = "sedimentarni-jadra-a-stratigrafie";
  const [html, source, catalogue, ice] = await Promise.all([
    readFile(new URL(`dist/client/metody/${slug}/index.html`, root), "utf8"),
    readFile(new URL("app/components/SedimentCoreArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/ledova-jadra-a-analyza-uzavreneho-vzduchu/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue placeholder");
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(body, /8,33 centimetru za tisíc let/);
  assert.match(body, /120 let na centimetr/);
  assert.ok(ice.includes(`href="/metody/${slug}/"`));
  assert.ok(body.includes('href="/metody/ledova-jadra-a-analyza-uzavreneho-vzduchu/"'));
  assert.ok(hasArticleLink(body, "/pozorovani/atmosfericka-koncentrace-co2"));
  const base = new URL("public/data/methods/sediment-cores/", root);
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing sediment-core source " + id);
    if (id === "DOI_10_14379_iodp_proc_397_204supp_2026") {
      assert.ok(card.includes(`href="${metadata.source_url}"`));
      assert.ok(card.includes("Stáhnout sešit s tabulkou 11 (XLSX)"));
    } else if (id === "DOI_10_1594_PANGAEA_917503") {
      assert.ok(card.includes('href="https://doi.pangaea.de/10.1594/PANGAEA.917503?format=zip"'));
      assert.ok(card.includes("Stáhnout data CENOGRID (ZIP)"));
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
  for (const [name, sha] of Object.entries(metadata.sha256)) {
    assert.equal(createHash("sha256").update(await readFile(new URL(name, base))).digest("hex"), sha);
  }
});

test("dendrochronology publishes the full method, open evidence and unchanged measurement files", async () => {
  const [html, source, catalogue, sediment] = await Promise.all([
    readFile(new URL("dist/client/metody/dendrochronologie/index.html", root), "utf8"),
    readFile(new URL("app/components/DendrochronologyArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/sedimentarni-jadra-a-stratigrafie/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue placeholder");
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(body, /YAD011/);
  assert.match(body, /−0,061/);
  assert.match(body, /bez standardizace a převodu na teplotu/);
  assert.ok(sediment.includes('href="/metody/dendrochronologie/"'));
  assert.ok(body.includes('href="/metody/sedimentarni-jadra-a-stratigrafie/"'));
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing dendrochronology source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id === "1917_Douglass_Tree_Records") assert.match(card, /sim_american-forests_1917-12_23_288\/page\/732\//);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
  const base = new URL("public/data/methods/dendrochronology/", root);
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const [name, sha] of Object.entries(metadata.sha256)) {
    const original = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/dendrochronology/" + name, root)), original);
  }
});

test("coral sclerochronology publishes a sourced method and a reproducible negative temperature conversion", async () => {
  const [html, source, catalogue, dendro] = await Promise.all([
    readFile(new URL("dist/client/metody/koralova-sclerochronologie/index.html", root), "utf8"),
    readFile(new URL("app/components/CoralSclerochronologyArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/dendrochronologie/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue placeholder");
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(html, /1\. ledna 2027/);
  assert.match(body, /26,32 °C/);
  assert.match(body, /26,16 °C/);
  assert.match(body, /není nezávislou zkouškou převodu/);
  assert.ok(dendro.includes('href="/metody/koralova-sclerochronologie/"'));
  assert.ok(body.includes('href="/metody/dendrochronologie/"'));
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing coral source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id === "DOI_10_7289_V5T72FNM") assert.ok(card.includes('href="https://klimatologie.eu/data/methods/coral-sclerochronology/ersst-fiji-original.txt"'));
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
  const base = new URL("public/data/methods/coral-sclerochronology/", root);
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const [name, sha] of Object.entries(metadata.sha256)) {
    const original = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(original).digest("hex"), sha);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/coral-sclerochronology/" + name, root)), original);
  }
  const rows = (await readFile(new URL("annual-comparison.csv", base), "utf8")).trim().split("\n").slice(1).map(row => row.split(",").map(Number));
  assert.equal(rows.length, 115);
  assert.equal(rows[0][0], 1883);
  assert.equal(rows.at(-1)[0], 1997);
  const average = values => values.reduce((a, b) => a + b, 0) / values.length;
  const variance = values => average(values.map(value => (value - average(values)) ** 2));
  const measured = rows.map(row => row[2]);
  const inferred = rows.map(row => row[3]);
  assert.ok(Math.abs(average(measured) - average(inferred)) < 1e-7, "Scaling preserves the reference mean");
  assert.ok(Math.abs(variance(measured) - variance(inferred)) < 1e-7, "Scaling preserves reference variability");
  const byRatio = [...rows].sort((a, b) => a[1] - b[1]);
  assert.ok(byRatio[0][3] > byRatio.at(-1)[3], "Higher Sr/Ca must mean lower temperature");
  const year1900 = rows.find(row => row[0] === 1900);
  assert.equal(year1900[1], 9.18979);
  assert.equal(year1900[3].toFixed(2), "26.32");
  assert.equal(year1900[2].toFixed(2), "26.16");
});

test("speleothems connect measured isotope values to a dated, reproducible 21-sample record", async () => {
  const [html, source, catalogue, coral] = await Promise.all([
    readFile(new URL("dist/client/metody/krapniky-a-jeskynni-sedimenty/index.html", root), "utf8"),
    readFile(new URL("app/components/SpeleothemArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/koralova-sclerochronologie/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the catalogue placeholder");
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(html, /1\. ledna 2027/);
  assert.match(body, /−5,05 ‰/);
  assert.match(body, /přibližně 292 let/);
  assert.match(body, /již kalibrovanými hodnotami/);
  assert.match(body, /není zcela nezávislou/);
  assert.ok(coral.includes('href="/metody/krapniky-a-jeskynni-sedimenty/"'));
  assert.ok(body.includes('href="/metody/koralova-sclerochronologie/"'));
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = [...new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))];
  assert.ok(ids.length >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing speleothem source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id === "DOI_10_3133_ofr01257") {
      assert.ok(card.includes('href="https://pubs.usgs.gov/of/2001/of01-257/pdf/ofr01-257.pdf"'));
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
  const base = new URL("public/data/methods/speleothems/", root);
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const original = await readFile(new URL("bu4-original.txt", base));
  assert.equal(createHash("sha256").update(original).digest("hex"), metadata.sha256["bu4-original.txt"]);
  assert.deepEqual(await readFile(new URL("dist/client/data/methods/speleothems/bu4-original.txt", root)), original);
  const values = original.toString("utf8").split(/\r?\n/).filter(line => line.trim() && !line.startsWith("#")).slice(1)
    .map(line => line.split("\t").map(Number));
  const processed = (await readFile(new URL("bu4-processed.csv", base), "utf8")).trim().split("\n").slice(1).map(line => line.split(","));
  assert.equal(values.length, 1008);
  assert.equal(processed.length, values.length);
  const centers = processed.filter(row => row[4] !== "");
  assert.equal(centers.length, 988);
  for (let i = 0; i < processed.length; i++) {
    assert.equal(Number(processed[i][1]), values[i][0], "Retain the published chronology");
    assert.equal(Number(processed[i][3]), values[i][3], "Retain measured delta, not carbon or Mg/Ca");
    if (i < 10 || i >= values.length - 10) {
      assert.equal(processed[i][4], "", "Never pad incomplete windows");
    } else {
      const expected = values.slice(i-10,i+11).reduce((sum, row) => sum + row[3], 0) / 21;
      assert.ok(Math.abs(Number(processed[i][4]) - expected) < 1e-9);
    }
  }
  assert.equal(Number(processed[38][1]), 496.9);
  assert.equal(Number(processed[38][4]).toFixed(2), "-5.05");
  assert.equal((values[48][0] - values[28][0]).toFixed(1), "291.7");
});


test("pollen analysis publishes the complete method with linked open sources and reproducible inputs", async () => {
  const [html, source, catalogue, sediment] = await Promise.all([
    readFile(new URL("dist/client/metody/pylova-analyza-a-mikrofosilie/index.html", root), "utf8"),
    readFile(new URL("app/components/PollenAnalysisArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/sedimentarni-jadra-a-stratigrafie/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the placeholder");
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /88,1 %/);
  assert.match(body, /85,2 procentního bodu/);
  assert.match(body, /Jednotlivé počty zrn tento soubor neobsahuje/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(html, /1\. ledna 2027/);
  assert.ok(sediment.includes('href="/metody/pylova-analyza-a-mikrofosilie/"'));
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const id of new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing pollen source " + id);
    if (id === "DOI_10_1594_PANGAEA_915749") {
      assert.match(card, /href="https:\/\/doi\.pangaea\.de\/10\.1594\/PANGAEA\.915749\?format=textfile"[^>]*title="Stáhnout původní data PG1351 \(TSV\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("pollen example retains published denominators, chronology and all eleven selected samples", async () => {
  const base = new URL("public/data/methods/pollen/", root);
  const original = await readFile(new URL("pg1351-original.tsv", base));
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  assert.equal(createHash("sha256").update(original).digest("hex"), metadata.sha256["pg1351-original.tsv"]);
  assert.deepEqual(await readFile(new URL("dist/client/data/methods/pollen/pg1351-original.tsv", root)), original);
  const [header, ...lines] = original.toString("utf8").split("*/")[1].trim().split(/\r?\n/);
  const names = header.split("\t");
  const input = lines.map(line => Object.fromEntries(line.split("\t").map((v, i) => [names[i], v])));
  assert.equal(input.length, 19);
  const selected = input.filter(row => ["5e", "6"].includes(row.MIS));
  const rows = (await readFile(new URL("selected-pollen.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(line => line.split(","));
  assert.equal(rows.length, 11);
  assert.equal(rows.length, selected.length);
  assert.deepEqual(rows.map(row => row[0]).sort(), selected.map(row => row["Sample ID"]).sort());
  for (const row of rows) {
    const published = selected.find(r => r["Sample ID"] === row[0]);
    assert.equal(Number(row[2]), Number(published["Age [ka BP]"]));
    assert.equal(Number(row[3]), Number(published["Age [ka BP]"]) * 1000);
    assert.equal(Number(row[4]), Number(published["Depth sed [m]"]));
    for (const [index, column] of [[5, "Bet.Se.N-T [%]"], [6, "Alnus [%]"], [7, "Poac [%]"], [8, "Artemisia [%]"]]) {
      assert.equal(Number(row[index]), Number(published[column]), "Do not renormalize selected taxa");
    }
    assert.ok(Math.abs(Number(row[9]) - Number(published["Poac [%]"]) - Number(published["Artemisia [%]"])) < 1e-10);
  }
  const older = rows.find(row => row[0] === "117");
  const younger = rows.find(row => row[0] === "109");
  assert.equal(older[9], "88.1");
  assert.equal(younger[9], "2.9");
  assert.ok(Math.abs(Number(older[9]) - Number(younger[9]) - 85.2) < 1e-10);
  assert.equal(rows[0][3], "117460");
  assert.equal(rows.at(-1)[3], "144460");
});


test("isotope paleothermometry publishes its complete calibrated pathway with open sources", async () => {
  const [html, source, catalogue, massSpectrometry] = await Promise.all([
    readFile(new URL("dist/client/metody/izotopova-paleotermometrie/index.html", root), "utf8"),
    readFile(new URL("app/components/IsotopePaleothermometryArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/hmotnostni-a-izotopova-spektrometrie/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Full article must replace the placeholder");
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /19,1 °C/);
  assert.match(body, /95 000 000/);
  assert.match(body, /Vzorky byly součástí kalibrace/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(massSpectrometry, /href="\/metody\/izotopova-paleotermometrie\/"/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const id of new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing isotope source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id === "DOI_10_25921_0n13_nf40") {
      assert.match(card, /href="https:\/\/www\.ncei\.noaa\.gov\/pub\/data\/paleo\/paleocean\/by_contributor\/bemis1998\/lab_forams\.txt"/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("isotope example preserves NOAA bytes, selects all 39 low-light samples and applies the offset only once", async () => {
  const base = new URL("public/data/methods/isotope-temperature/", root);
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const [name, hash] of Object.entries(metadata.sha256)) {
    const original = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(original).digest("hex"), hash);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/isotope-temperature/" + name, root)), original);
  }
  const raw = await readFile(new URL("bemis1998-original.txt", base));
  const [header, ...lines] = raw.toString("latin1").trim().split(/\r?\n/);
  const names = header.split("\t");
  const input = lines.map((line, index) => ({ ...Object.fromEntries(line.split("\t").map((v, i) => [names[i], v])), number: index + 1 }));
  assert.equal(input.length, 135);
  const selected = input.filter(r => r.Species === "O. universa" && r.Irradiance === "LL" && r["[CO32-]"] === "171");
  const rows = (await readFile(new URL("selected-results.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(line => line.split(",").map(Number));
  assert.equal(selected.length, 39);
  assert.deepEqual(rows.map(r => r[0]), selected.map(r => r.number));
  for (const row of rows) {
    const original = input[row[0] - 1];
    assert.equal(row[1], Number(original["T(°C)"]));
    assert.equal(row[2], Number(original["dc-dw (VPDB)"]));
    assert.ok(Math.abs(row[3] - (16.5 - 4.8 * row[2])) < 1e-10, "Published D is already adjusted: no extra 0.27");
    assert.ok(Math.abs(row[4] - (row[3] - row[1])) < 1e-10);
  }
  const groups = (await readFile(new URL("group-means.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(line => line.split(",").map(Number));
  assert.deepEqual(groups.map(r => r.slice(0, 2)), [[15, 6], [17, 4], [18, 2], [19, 5], [22, 13], [24, 6], [25, 3]]);
  for (const [bath, n, meanD, meanT] of groups) {
    const measurements = rows.filter(r => r[1] === bath);
    assert.equal(n, measurements.length);
    assert.ok(Math.abs(meanD - measurements.reduce((sum, r) => sum + r[2], 0) / n) < 1e-10);
    assert.ok(Math.abs(meanT - measurements.reduce((sum, r) => sum + r[3], 0) / n) < 1e-10);
  }
  const nineteen = groups.find(r => r[0] === 19);
  assert.equal(nineteen[2], -0.542);
  assert.equal(nineteen[3], 19.1016);
});

test("chemical paleothermometers publish a complete explanation, linked sources and repeatable data", async () => {
  const [html, source, catalogue, chromatography] = await Promise.all([
    readFile(new URL("dist/client/metody/chemicke-a-biologicke-paleoteplomery/index.html", root), "utf8"),
    readFile(new URL("app/components/ChemicalPaleothermometersArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/plynova-chromatografie/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.equal([...body.matchAll(/<h2\b/g)].length, 4);
  assert.match(body, /<h2 id="shrnuti">Shrnutí<\/h2><div class="method-conclusion"><p>/);
  assert.match(body, /15,1 °C/);
  assert.match(body, /0 až 29 °C/);
  assert.match(body, /75 vzorků/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  assert.match(chromatography, /href="\/metody\/chemicke-a-biologicke-paleoteplomery\/"/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const id of new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("alkenone example preserves all 75 original concentration pairs and published corrected depths", async () => {
  const base = new URL("public/data/methods/organic-thermometers/", root);
  const raw = await readFile(new URL("fujine2003-table-original.txt", base));
  const metadata = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  assert.equal(createHash("sha256").update(raw).digest("hex"), metadata.sha256["fujine2003-table-original.txt"]);
  assert.deepEqual(await readFile(new URL("dist/client/data/methods/organic-thermometers/fujine2003-table-original.txt", root)), raw);
  const input = [...raw.toString("latin1").matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)].map(m =>
    [...m[1].matchAll(/<td\b[^>]*>([\s\S]*?)<\/td>/gi)].map(c => c[1].replace(/<[^>]*>/g, "").trim())
  ).slice(3);
  const rows = (await readFile(new URL("results.tsv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(line => line.split("\t"));
  assert.equal(input.length, 75);
  assert.equal(rows.length, input.length);
  for (let i = 0; i < rows.length; i++) {
    const r = rows[i], p = input[i];
    assert.equal(r[0], "186-1151C-" + p[0]);
    assert.equal(Number(r[1]), Number(p[1]));
    assert.equal(Number(r[2]), Number(p[2]));
    assert.equal(Number(r[3]), Number(p[6]));
    assert.equal(Number(r[4]), Number(p[4]));
    assert.equal(Number(r[7]), Number(p[17]));
    assert.ok(Math.abs(Number(r[6]) - Number(p[17])) < 0.06, "Recalculation must agree with the independently published SST column");
    assert.ok(Math.abs(Number(r[5]) - Number(r[3]) / (Number(r[3]) + Number(r[4]))) < 1e-12);
  }
  assert.equal(rows[0][3], "30.39");
  assert.equal(rows[0][4], "24.64");
  assert.ok(Math.abs(Number(rows[0][6]) - 15.095418541757969) < 1e-12);
  assert.equal(rows.at(-1)[1], "121.24", "Preserve the unusual upstream value");
  assert.equal(rows.at(-1)[2], "21.01", "Plot the published corrected depth");
});

test("radiometric dating connects a complete article, calibration data and open sources", async () => {
  const [html, source, catalogue, linked] = await Promise.all([
    readFile(new URL("dist/client/metody/radiometricke-a-expozicni-datovani/index.html", root), "utf8"),
    readFile(new URL("app/components/RadiometricDatingArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/metody/chemicke-a-biologicke-paleoteplomery/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak určujeme stáří přírodních záznamů", "Nejistoty a ověření", "Příklad: stáří dřeva u ledovce Forno", "Shrnutí",
  ]);
  assert.match(body, /8 252 ± 31 let BP/);
  assert.match(body, /9 050 do 9 400 cal BP/);
  assert.match(body, /0–55 000/);
  assert.match(body, /600 000 let/);
  const conclusion = body.match(/<div class="method-conclusion">([\s\S]*?)<\/div>/)?.[1];
  assert.ok(conclusion);
  assert.equal([...conclusion.matchAll(/<p>/g)].length, 2);
  assert.match(linked, /href="\/metody\/radiometricke-a-expozicni-datovani\/"/);
  assert.match(body, /href="\/metody\/chemicke-a-biologicke-paleoteplomery\/"/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const id of new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing dating source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    if (id === "DOI_10_1191_0959683606hl964rp") assert.match(card, /joerin06hol\.pdf#page=4"/);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("Forno calibration preserves original IntCal20 bytes and a normalized complete age distribution", async () => {
  const base = new URL("public/data/methods/radiometric-dating/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const [name, hash] of Object.entries(meta.sha256)) {
    const raw = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(raw).digest("hex"), hash);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/radiometric-dating/" + name, root)), raw);
  }
  const sample = (await readFile(new URL("sample.csv", base), "utf8")).trim().split(/\r?\n/)[1].split(",");
  assert.deepEqual(sample.slice(0, 6), ["Fo-101", "B-8518", "wood", "Forno", "8252", "31"]);
  const rawCurve = (await readFile(new URL("intcal20-original.14c", base), "utf8")).trim().split(/\r?\n/).filter(l => !l.startsWith("#")).map(l => l.split(",").map(Number));
  assert.equal(rawCurve.length, 9501);
  const result = JSON.parse(await readFile(new URL("results.json", base), "utf8"));
  const rows = (await readFile(new URL("posterior.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(l => l.split(",").map(Number));
  assert.equal(rows.length, 55001);
  let sum = 0;
  const quantiles = new Map();
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    assert.equal(row[0], i);
    assert.ok(Number.isFinite(row[3]) && row[3] >= 0);
    sum += row[3];
    for (const q of [0.023, 0.5, 0.977]) if (!quantiles.has(q) && sum >= q) quantiles.set(q, i);
  }
  assert.ok(Math.abs(sum - 1) < 1e-12);
  assert.equal(quantiles.get(0.5), result.median_cal_bp);
  assert.deepEqual([quantiles.get(0.023), quantiles.get(0.977)], result.equal_tailed_95_4_cal_bp);
  assert.equal(result.median_cal_bp, 9221);
  assert.deepEqual(result.equal_tailed_95_4_cal_bp, [9050, 9396]);
  // Published curve nodes must survive interpolation without changes.
  for (const [year, age, sigma] of rawCurve) {
    assert.ok(Math.abs(rows[year][1] - age) < 1e-10);
    assert.ok(Math.abs(rows[year][2] - sigma) < 1e-10);
  }
  assert.ok(Math.abs(result.equivalent_fraction_modern - Math.exp(-8252 / 8033)) < 1e-14);
});


test("borehole reconstruction publishes a complete article linked to permafrost observations", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/rekonstrukce-teploty-z-vrtu/index.html", root), "utf8"),
    readFile(new URL("app/components/BoreholeTemperatureArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/snehova-pokryvka-a-permafrost/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak teplota v podzemí uchovává minulost", "Nejistoty a ověření", "Příklad: teplotní profil českého vrtu", "Shrnutí",
  ]);
  assert.match(html, /1\. ledna 2027/);
  assert.match(body, /CZ-hv-105n/);
  assert.match(body, /1,252 °C/);
  assert.match(body, /0,3–0,4 °C/);
  assert.match(body, /500 let/);
  assert.match(body, /4 000 let/);
  assert.match(body, /úplnou inverzi povrchové historie neprovádí/);
  assert.match(body, /href="\/pozorovani\/snehova-pokryvka-a-permafrost\/?(?:#[^"]+)?"/);
  assert.match(observation, /href="\/metody\/rekonstrukce-teploty-z-vrtu\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const conclusion = body.match(/<div class="method-conclusion">([\s\S]*?)<\/div>/)?.[1];
  assert.equal([...conclusion.matchAll(/<p>/g)].length, 2);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const id of new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing borehole source " + id);
    if (id === "DOI_10_6084_m9_figshare_13516487_v4") {
      assert.match(card, /href="https:\/\/ndownloader\.figshare\.com\/files\/31073704"[^>]*title="Stáhnout profily vrtů Xibalbá \(ZIP\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("borehole example preserves original temperatures and subtracts the fitted geothermal background", async () => {
  const base = new URL("public/data/methods/borehole-temperature/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const name = "huang2016-CZ-hv-105n-original.txt";
  const raw = await readFile(new URL(name, base));
  assert.equal(createHash("sha256").update(raw).digest("hex"), meta.sha256[name]);
  assert.deepEqual(await readFile(new URL("dist/client/data/methods/borehole-temperature/" + name, root)), raw);
  const original = raw.toString("utf8").split(/\r?\n/).filter(l => /^\s*\d+\.\d+\s+\d+\.\d+\s*$/.test(l)).map(l => l.trim().split(/\s+/).map(Number));
  assert.equal(original.length, 38);
  assert.deepEqual(original[0], [20, 10.410]);
  assert.deepEqual(original.at(-1), [390, 22.920]);
  const rows = (await readFile(new URL("profile.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(l => l.split(",").map(Number));
  const results = JSON.parse(await readFile(new URL("results.json", base), "utf8"));
  assert.equal(rows.length, 29);
  assert.equal(rows.filter(r => r[4]).length, 11);
  assert.ok(Math.abs(results.intercept_degC - 7.989090909090907) < 1e-12);
  assert.ok(Math.abs(results.gradient_K_per_m - 0.03858181818181818) < 1e-14);
  let residualSum = 0, depthResidualSum = 0;
  for (const [z, temp, background, anomaly, fitted] of rows) {
    assert.equal(temp, original.find(r => r[0] === z)[1]);
    assert.ok(Math.abs(background - (results.intercept_degC + results.gradient_K_per_m*z)) < 1e-11);
    assert.ok(Math.abs(temp-background-anomaly) < 1e-11);
    assert.equal(fitted, Number(z >= 200 && z <= 300));
    if (fitted) { residualSum += anomaly; depthResidualSum += z*anomaly; }
  }
  // Independent defining conditions of an OLS fit with an intercept.
  assert.ok(Math.abs(residualSum) < 1e-10);
  assert.ok(Math.abs(depthResidualSum) < 1e-8);
  assert.ok(Math.abs(rows.find(r => r[0] === 50)[3] - 1.251818181818) < 1e-11);
});


test("quality control and homogenization connects a complete method to global temperature observations", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/kontrola-kvality-a-homogenizace/index.html", root), "utf8"),
    readFile(new URL("app/components/QualityHomogenizationArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/gmst/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak získáme srovnatelný klimatický záznam", "Nejistoty a ověření", "Příklad: kontrola a úpravy teplot v Ruzyni", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(observation, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /EZM00011518/);
  assert.match(body, /v4\.0\.1\.20261029/);
  assert.match(body, /719/);
  assert.match(body, /0,34 °C/);
  assert.match(body, /1 hodina nebo 1 den/);
  assert.match(body, /1 měsíc/);
  assert.match(body, /původní\s+hledání zlomů v celé síti zde znovu neprovádí/);
  assert.match(body, /href="\/pozorovani\/gmst\/?(?:#[^"]+)?"/);
  assert.match(observation, /href="\/metody\/kontrola-kvality-a-homogenizace\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace|citation--missing/);
  assert.doesNotMatch(source, /T_\{mathrm/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const conclusion = body.match(/<div class="method-conclusion">([\s\S]*?)<\/div>/)?.[1];
  assert.equal([...conclusion.matchAll(/<p>/g)].length, 2);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const id of new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]))) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing homogenization source " + id);
    if (id === "WEB_NOAA_GHCNMv4_20261029") {
      assert.ok(card.includes('href="https://klimatologie.eu/data/methods/homogenization/EZM00011518.qcu-original.dat"'));
      assert.ok(card.includes('href="https://klimatologie.eu/data/methods/homogenization/EZM00011518.qcf-original.dat"'));
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("Ruzyně comparison preserves both NOAA versions, quality exclusions and signed adjustments", async () => {
  const base = new URL("public/data/methods/homogenization/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const data = {};
  for (const [name, hash] of Object.entries(meta.sha256)) {
    const raw = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(raw).digest("hex"), hash);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/homogenization/" + name, root)), raw);
    if (!name.endsWith(".dat")) continue;
    const mode = name.includes(".qcu-") ? "qcu" : "qcf";
    data[mode] = new Map();
    const lines = raw.toString("ascii").split(/\r?\n/).filter(line => line.length > 0);
    assert.equal(lines.length, 82);
    for (const line of lines) {
      assert.equal(line.length, 115);
      assert.equal(line.slice(0, 11), "EZM00011518");
      assert.equal(line.slice(15, 19), "TAVG");
      for (let m = 1; m <= 12; m++) {
        const cell = line.slice(19 + (m - 1) * 8, 27 + (m - 1) * 8);
        data[mode].set(`${line.slice(11, 15)}-${String(m).padStart(2, "0")}`, {value: Number(cell.slice(0, 5)), flags: cell.slice(5)});
      }
    }
  }
  const rows = (await readFile(new URL("comparison.csv", base), "utf8")).trimEnd().split(/\r?\n/).slice(1).map(l => l.split(","));
  assert.equal(rows.length, 720);
  assert.equal(rows[0][0], "1961-01");
  assert.equal(rows.at(-1)[0], "2020-12");
  assert.equal(new Set(rows.map(r => r[0])).size, 720);
  const included = rows.filter(r => r[9] === "1");
  assert.equal(included.length, 719);
  for (const row of rows) {
    const u = data.qcu.get(row[0]), h = data.qcf.get(row[0]);
    assert.equal(row[1], u.value === -9999 ? "" : (u.value / 100).toFixed(2));
    assert.equal(row[2], h.value === -9999 ? "" : (h.value / 100).toFixed(2));
    assert.deepEqual(row.slice(3, 6), [...u.flags].map(x => x.trim()));
    assert.deepEqual(row.slice(6, 9), [...h.flags].map(x => x.trim()));
    const valid = u.value !== -9999 && h.value !== -9999 && u.flags[1] === " " && h.flags[1] === " ";
    assert.equal(row[9], valid ? "1" : "0");
    assert.equal(row[10], valid ? ((h.value-u.value)/100).toFixed(2) : "");
  }
  assert.deepEqual(rows.filter(r => r[9] === "0").map(r => r[0]), ["2020-03"]);
  const rejected = rows.find(r => r[0] === "2020-03");
  assert.deepEqual([rejected[1], rejected[2], rejected[4], rejected[7]], ["4.80", "", "W", "Q"]);
  const known = new Map([["1965-01", "-0.34"], ["1990-01", "0.01"], ["2005-01", "-0.31"], ["2015-01", "0.00"]]);
  for (const [month, correction] of known) assert.equal(rows.find(r => r[0] === month)[10], correction);
  const results = JSON.parse(await readFile(new URL("results.json", base), "utf8"));
  assert.equal(results.paired_valid_months, 719);
  assert.equal(results.min_adjustment_degC, -0.34);
  assert.equal(results.max_adjustment_degC, 0.01);
});


test("spatial processing publishes a complete method with reciprocal GMST links and open sources", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/prostorove-zpracovani-a-plosne-prumery/index.html", root), "utf8"),
    readFile(new URL("app/components/SpatialAveragesArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/gmst/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak z měření sestavíme mapu a průměr území", "Nejistoty a ověření", "Příklad: šestnáct buněk nad Evropou", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(body, /5\.2\.0\.0/);
  assert.match(body, /1,35 °C/);
  assert.match(body, /1,16 °C/);
  assert.match(body, /opakujeme krok plošného/);
  assert.match(body, /href="\/pozorovani\/gmst\/?(?:#[^"]+)?"/);
  assert.match(observation, /href="\/metody\/prostorove-zpracovani-a-plosne-prumery\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace|citation--missing/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const conclusion = body.match(/<div class="method-conclusion">([\s\S]*?)<\/div>/)?.[1];
  assert.equal([...conclusion.matchAll(/<p>/g)].length, 2);
  assert.match(conclusion, /5° × 5°/);
  assert.match(conclusion, /1850/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]));
  assert.ok(ids.size >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing spatial processing source " + id);
    if (id === "DATA_CRUTEM_5_2_0_0_Grids") {
      assert.match(card, /href="https:\/\/www\.metoffice\.gov\.uk\/hadobs\/crutem5\/data\/CRUTEM\.5\.2\.0\.0\/grids\/CRUTEM\.5\.2\.0\.0\.anomalies\.nc"[^>]*title="Stáhnout původní mřížku CRUTEM5 \(NetCDF\)/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("CRUTEM example preserves source bytes and uses spherical cell areas for all sixteen cells", async () => {
  const base = new URL("public/data/methods/spatial-averages/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const [name, hash] of [[meta.saved_as, meta.source_sha256], ["cells.csv", meta.cells_sha256]]) {
    const raw = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(raw).digest("hex"), hash);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/spatial-averages/" + name, root)), raw);
  }
  assert.equal(meta.version, "CRUTEM.5.2.0.0");
  assert.equal(meta.source_variable, "tas");
  const rows = (await readFile(new URL("cells.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(l => l.split(","));
  assert.equal(rows.length, 16);
  assert.deepEqual([...new Set(rows.map(r => Number(r[1])))], [47.5, 52.5, 57.5, 62.5]);
  assert.deepEqual([...new Set(rows.map(r => Number(r[2])))], [7.5, 12.5, 17.5, 22.5]);
  assert.equal(new Set(rows.map(r => r.slice(1, 3).join(","))).size, 16);
  const rad = d => d * Math.PI / 180;
  let area = 0, weighted = 0, sum = 0;
  for (const row of rows) {
    assert.equal(row[0], "2024-01");
    const [lat, lon, south, north, west, east, anomaly] = row.slice(1).map(Number);
    assert.ok(Number.isFinite(anomaly));
    assert.deepEqual([south, north, west, east], [lat-2.5, lat+2.5, lon-2.5, lon+2.5]);
    // Exact spherical cell area, with the common squared radius cancelled.
    const a = rad(east-west) * (Math.sin(rad(north))-Math.sin(rad(south)));
    area += a;
    weighted += a * anomaly;
    sum += anomaly;
  }
  const result = JSON.parse(await readFile(new URL("results.json", base), "utf8"));
  assert.ok(Math.abs(weighted/area - result.area_mean_c) < 1e-12);
  assert.ok(Math.abs(sum/16 - result.equal_cell_mean_c) < 1e-12);
  assert.ok(Math.abs(result.area_mean_c - 1.3516312044766368) < 1e-12);
  assert.ok(Math.abs(result.difference_c - 0.18731426219019132) < 1e-12);
  assert.equal(Number(rows.find(r => r[1] === "47.5" && r[2] === "7.5")[7]), 2.1769032258064516);
  assert.equal(Number(rows.find(r => r[1] === "62.5" && r[2] === "22.5")[7]), -1.705);
});


test("time changes and extremes publish the full method, reproducible example and reciprocal links", async () => {
  const [html, source, catalogue, heat, rain] = await Promise.all([
    readFile(new URL("dist/client/metody/analyza-casovych-zmen-a-extremu/index.html", root), "utf8"),
    readFile(new URL("app/components/TimeExtremesArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/vlny-veder/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/srazky-a-privalove-srazky/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak rozpoznáváme změny v čase", "Nejistoty a ověření", "Příklad: denní teploty z Blue Hill", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(heat, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  assert.match(rain, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  for (const observation of [heat, rain]) assert.match(observation, /href="\/metody\/analyza-casovych-zmen-a-extremu\/?(?:#[^"]+)?"/);
  for (const slug of ["vlny-veder", "srazky-a-privalove-srazky"]) assert.ok(hasArticleLink(body, "/pozorovani/" + slug));
  for (const text of ["23 376", "3.35-upd-2026102817", "15,8773", "84 dnů", "−0,09 až +0,25", "nejmenších čtverců", "oboustranný test", "není homogenizován"]) assert.ok(body.includes(text), text);
  assert.doesNotMatch(body, /katex-error|Potřebné informace|citation--missing/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const conclusion = body.match(/<div class="method-conclusion">([\s\S]*?)<\/div>/)?.[1];
  assert.equal([...conclusion.matchAll(/<p>/g)].length, 2);
  assert.match(conclusion, /1901–2018/);
  assert.match(conclusion, /za 10 let/);
  const uncertainty = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]));
  assert.ok(ids.size >= 5);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing time-extremes source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("Blue Hill example preserves NOAA bytes, complete daily inputs and independently checked trends", async () => {
  const base = new URL("public/data/methods/time-extremes/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const [name, hash] of Object.entries(meta.sha256)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), hash);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/time-extremes/" + name, root)), bytes);
  }
  const readCsv = async name => {
    const lines = (await readFile(new URL(name, base), "utf8")).trim().split(/\r?\n/);
    const keys = lines.shift().split(",");
    return lines.map(line => Object.fromEntries(line.split(",").map((v, i) => [keys[i], v])));
  };
  const daily = await readCsv("daily.csv"), annual = await readCsv("annual.csv"), monthly = await readCsv("monthly.csv");
  assert.equal(daily.length, 23376);
  assert.equal(annual.length, 64);
  assert.equal(monthly.length, 768);
  const original = new Map();
  for (const line of (await readFile(new URL("USW00014753-original.dly", base), "utf8")).split(/\r?\n/).filter(Boolean)) {
    assert.equal(line.length, 269);
    if (line.slice(17, 21) === "TMAX") original.set(line.slice(11, 15) + "-" + line.slice(15, 17), line);
  }
  let date = Date.UTC(1961, 0, 1);
  for (const row of daily) {
    assert.equal(row.date, new Date(date).toISOString().slice(0, 10));
    date += 86400000;
    const line = original.get(row.date.slice(0, 7)), day = Number(row.date.slice(8));
    const cell = line.slice(21 + (day - 1) * 8, 29 + (day - 1) * 8);
    assert.notEqual(Number(cell.slice(0, 5)), -9999);
    assert.equal(Number(row.tmax_c), Number(cell.slice(0, 5)) / 10);
    assert.equal(row.qflag, "");
    assert.deepEqual([row.mflag, row.qflag, row.sflag], [...cell.slice(5)].map(v => v.trim()));
  }
  assert.equal(new Date(date).toISOString().slice(0, 10), "2025-01-01");
  const average = values => values.reduce((a, b) => a + b, 0) / values.length;
  for (const row of annual) {
    const days = daily.filter(d => d.date.startsWith(row.year)), values = days.map(d => Number(d.tmax_c));
    assert.equal(Number(row.days), values.length);
    assert.ok(Math.abs(Number(row.mean_tmax_c) - average(values)) < 1e-12);
    assert.equal(Number(row.txx_c), Math.max(...values));
    assert.equal(Number(row.su_days), values.filter(v => v > 25).length);
    assert.equal(row.txx_dates, days.filter(d => Number(d.tmax_c) === Number(row.txx_c)).map(d => d.date).join("|"));
  }
  const last = annual.at(-1);
  assert.equal(last.txx_dates, "2024-06-20|2024-08-02");
  assert.equal(Number(last.su_days), 84);
  assert.ok(Math.abs(Number(last.anomaly_c) - 1.823838485914614) < 1e-12);
  const result = JSON.parse(await readFile(new URL("results.json", base), "utf8"));
  // OLS normal equations: residuals are orthogonal to the intercept and centered time.
  for (const [key, column, slope, se] of [["annual_mean_trend", "mean_tmax_c", 0.27748621215286945, 0.03465339477852557], ["txx_trend", "txx_c", 0.08095238095238124, 0.08495915921011295]]) {
    const r = result[key], values = annual.map(a => Number(a[column]));
    const residuals = annual.map((a, i) => values[i] - r.mean_c - r.slope_c_per_year * (Number(a.year) - r.center_year));
    assert.ok(Math.abs(residuals.reduce((a, b) => a + b, 0)) < 1e-9);
    assert.ok(Math.abs(residuals.reduce((sum, e, i) => sum + e * (Number(annual[i].year) - r.center_year), 0)) < 1e-9);
    assert.ok(Math.abs(r.slope_c_per_decade - slope) < 1e-12);
    assert.ok(Math.abs(r.standard_error_c_per_decade - se) < 1e-12);
    assert.ok(Math.abs(r.mean_c - average(values)) < 1e-12);
  }
  for (const pair of Object.values(result.lag_sensitivity)) {
    assert.ok(pair.mean.normal_95_interval_c_per_decade[0] > 0);
    assert.ok(pair.txx.normal_95_interval_c_per_decade[0] < 0 && pair.txx.normal_95_interval_c_per_decade[1] > 0);
  }
});


test("uncertainty method explains propagation, links observations and publishes open references", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/vycisleni-a-prenos-nejistoty/index.html", root), "utf8"),
    readFile(new URL("app/components/UncertaintyArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/gmst/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak určujeme nejistotu výsledku", "Nejistoty a ověření", "Příklad: globální teplota roku 2024", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  for (const text of ["1,187449", "0,021262", "0,003618", "1,187 ± 0,042", "0,02093", "0,02875", "1961–1990", "standardní nejistota", "Monte Carlo"]) assert.ok(body.includes(text), text);
  assert.match(body, /href="\/pozorovani\/gmst\/?(?:#[^"]+)?"/);
  assert.match(observation, /href="\/metody\/vycisleni-a-prenos-nejistoty\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace|citation--missing/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const conclusion = body.match(/<div class="method-conclusion">([\s\S]*?)<\/div>/)?.[1];
  assert.equal([...conclusion.matchAll(/<p>/g)].length, 2);
  assert.match(conclusion, /5° × 5°/);
  assert.match(conclusion, /1850–2025/);
  const limits = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(limits.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]));
  assert.equal(ids.size, 16);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing uncertainty reference " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("HadCRUT uncertainty reproduces official values and preserves covariance between years", async () => {
  const base = new URL("public/data/methods/uncertainty/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  for (const [name, info] of Object.entries(meta.files)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), info.sha256);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/uncertainty/" + name, root)), bytes);
  }
  const readCsv = async name => {
    const lines = (await readFile(new URL(name, base), "utf8")).trim().split(/\r?\n/);
    const keys = lines.shift().split(",");
    return lines.map(line => Object.fromEntries(line.split(",").map((v, i) => [keys[i], v])));
  };
  const original = await readCsv("ensemble-original.csv"), selected = await readCsv("realizations.csv");
  const previous = original.find(r => r.Time === "2023"), current = original.find(r => r.Time === "2024");
  assert.equal(original[0].Time, "1850");
  assert.ok(original.some(r => r.Time === "2025"));
  assert.equal(selected.length, 200);
  for (let i = 0; i < 200; i++) {
    const r = selected[i];
    assert.equal(Number(r.realization), i + 1);
    assert.equal(Number(r.anomaly_2023_c), Number(previous["Realization " + (i + 1)]));
    assert.equal(Number(r.anomaly_2024_c), Number(current["Realization " + (i + 1)]));
    assert.equal(Number(r.difference_c), Number(r.anomaly_2024_c) - Number(r.anomaly_2023_c));
  }
  const a = selected.map(r => Number(r.anomaly_2023_c)), b = selected.map(r => Number(r.anomaly_2024_c));
  const average = values => values.reduce((sum, v) => sum + v, 0) / values.length;
  const variance = values => values.reduce((sum, v) => sum + (v - average(values)) ** 2, 0) / (values.length - 1);
  const cov = a.reduce((sum, v, i) => sum + (v - average(a)) * (b[i] - average(b)), 0) / 199;
  const coverage = Number(current["Coverage uncertainty (1 sigma)"]);
  const u = Math.sqrt(variance(b) + coverage ** 2), mean = average(b);
  const result = JSON.parse(await readFile(new URL("results.json", base), "utf8"));
  const close = (x, y, tolerance = 1e-12) => assert.ok(Math.abs(x - y) < tolerance, `${x} != ${y}`);
  close(result.mean_c, mean);
  close(result.ensemble_standard_uncertainty_c, Math.sqrt(variance(b)));
  close(result.combined_standard_uncertainty_c, u);
  close(result.normal_95_interval_c[0], mean - 1.96 * u);
  close(result.normal_95_interval_c[1], mean + 1.96 * u);
  const component = (await readCsv("component-original.csv")).find(r => r.Time === "2024");
  const summary = (await readCsv("summary-original.csv")).find(r => r.Time === "2024");
  for (const [calculated, published] of [
    [mean, summary["Anomaly (deg C)"]],
    [Math.sqrt(variance(b)), component["Ensemble standard deviation (1 sigma)"]],
    [coverage, component["Coverage uncertainty (1 sigma)"]],
    [u, component["Total uncertainty (1 sigma)"]],
    [mean - 1.96 * u, summary["Lower confidence limit (2.5%)"]],
    [mean + 1.96 * u, summary["Upper confidence limit (97.5%)"]],
  ]) close(calculated, Number(published), 1e-7);
  const pair = result.pairing_2023_2024;
  close(pair.covariance_c2, cov);
  close(pair.correlation, cov / Math.sqrt(variance(a) * variance(b)));
  close(pair.paired_difference_standard_uncertainty_c, Math.sqrt(variance(b.map((v, i) => v - a[i]))));
  close(pair.paired_difference_standard_uncertainty_c, Math.sqrt(variance(a) + variance(b) - 2 * cov));
  close(pair.independent_assumption_standard_uncertainty_c, Math.sqrt(variance(a) + variance(b)));
  assert.ok(pair.paired_difference_standard_uncertainty_c < pair.independent_assumption_standard_uncertainty_c);
  assert.match(pair.scope, /only the uncertainty represented by the ensemble/);
});


test("reanalysis explains assimilation and links open references and observations", async () => {
  const [html, source, catalogue, observation] = await Promise.all([
    readFile(new URL("dist/client/metody/asimilace-dat-a-reanalyzy/index.html", root), "utf8"),
    readFile(new URL("app/components/ReanalysisArticle.tsx", root), "utf8"),
    readFile(new URL("dist/client/zdroje/index.html", root), "utf8"),
    readFile(new URL("dist/client/pozorovani/gmst/index.html", root), "utf8"),
  ]);
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2\b[^>]*>(.*?)<\/h2>/g)].map(m => m[1]), [
    "Jak měření a model společně rekonstruují atmosféru", "Nejistoty a ověření", "Příklad: tlak u New Yorku v březnu 1888", "Shrnutí",
  ]);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  for (const text of ["pozorovací operátor", "kovariance", "Kalman", "1 001,84 hPa", "999,60 hPa", "1 003,09 hPa", "80 realizací", "41° s. š., 74° z. d."]) assert.ok(body.includes(text), text);
  assert.match(body, /href="\/pozorovani\/gmst\/?(?:#[^"]+)?"/);
  assert.match(observation, /href="\/metody\/asimilace-dat-a-reanalyzy\/?(?:#[^"]+)?"/);
  assert.doesNotMatch(body, /katex-error|Potřebné informace|citation--missing/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const conclusion = body.match(/<div class="method-conclusion">([\s\S]*?)<\/div>/)?.[1];
  assert.equal([...conclusion.matchAll(/<p>/g)].length, 2);
  for (const text of ["1836–2015", "1806–1835", "1. ledna 1940", "0,25° × 0,25°", "půdní"]) assert.ok(conclusion.includes(text), text);
  const limits = body.match(/<details\b[^>]*>([\s\S]*?)<\/details>/)?.[1];
  assert.ok(limits.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  const ids = new Set([...source.matchAll(/<SourceLink id="([^"]+)"/g)].map(m => m[1]));
  assert.equal(ids.size, 16);
  for (const id of ids) {
    const card = catalogue.match(new RegExp('<article[^>]*id="' + id + '"[\\s\\S]*?<\\/article>'))?.[0];
    assert.ok(card, "Missing reanalysis reference " + id);
    assert.match(card, /href="https:\/\/(?!doi\.org\/|drive\.google\.com\/)[^"]+"/);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org\//);
  }
  for (const match of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#[^"]*)?"/g)) {
    const file = /\.[a-z0-9]+$/i.test(match[1]) ? match[1] : match[1].replace(/\/$/, "") + "/index.html";
    await readFile(new URL("dist/client" + file, root));
  }
});

test("20CR example preserves the northern coordinate, units, time axis and published ensemble spread", async () => {
  const base = new URL("public/data/methods/reanalysis/", root);
  const meta = JSON.parse(await readFile(new URL("provenance.json", base), "utf8"));
  const originals = {};
  for (const [name, info] of Object.entries(meta.files)) {
    const bytes = await readFile(new URL(name, base));
    assert.equal(createHash("sha256").update(bytes).digest("hex"), info.sha256);
    assert.deepEqual(await readFile(new URL("dist/client/data/methods/reanalysis/" + name, root)), bytes);
    const text = bytes.toString("utf8");
    assert.match(text, /prmsl.lat\[1\]\s+41\.0/);
    assert.match(text, /prmsl.lon\[1\]\s+286\.0/);
    originals[name] = [...text.matchAll(/^\[\d+\]\[0\], (.+)$/gm)].map(m => Number(m[1]));
    assert.equal(originals[name].length, 48);
    const hours = text.match(/prmsl.time\[48\]\s*([^\n]+)/)[1].split(",").map(Number);
    assert.deepEqual(hours, Array.from({ length: 48 }, (_, i) => 773040 + 3 * i));
  }
  const lines = (await readFile(new URL("pressure.csv", base), "utf8")).trim().split(/\r?\n/);
  const header = lines.shift().split(","), rows = lines.map(line => Object.fromEntries(line.split(",").map((v, i) => [header[i], v])));
  assert.equal(rows.length, 48);
  rows.forEach((row, i) => {
    assert.equal(row.time_utc, new Date(Date.UTC(1888, 2, 10) + i * 3 * 3600000).toISOString().replace(".000Z", "Z"));
    assert.equal(Number(row.mean_hpa), originals["mean-original.txt"][i] / 100);
    // Spread is a member standard deviation, so it must not be divided by sqrt(80).
    assert.equal(Number(row.ensemble_sd_hpa), originals["spread-original.txt"][i] / 100);
  });
  const r = JSON.parse(await readFile(new URL("results.json", base), "utf8"));
  const mean = rows.slice(24, 32).reduce((sum, row) => sum + Number(row.mean_hpa), 0) / 8;
  assert.ok(Math.abs(mean - 1003.0873625) < 1e-10);
  assert.ok(Math.abs(r.march_13_mean_hpa - mean) < 1e-10);
  assert.equal(r.march_13_noon.mean_hpa, 1001.8442);
  assert.equal(r.march_13_noon.ensemble_sd_hpa, 3.5707092);
  assert.equal(r.minimum.mean_hpa, Math.min(...rows.map(row => Number(row.mean_hpa))));
  assert.equal(r.minimum.time_utc, "1888-03-13T21:00:00Z");
  assert.equal(r.minimum.mean_hpa, 999.5978);
  assert.equal(r.illustrative_update.analysis_hpa, 1003.2);
  assert.match(r.scope, /No station measurement, new assimilation, daily uncertainty interval or central storm minimum/);
});


test("all observation-method links resolve to sections and explainable return paths", async () => {
  const cache = new Map();
  async function article(path) {
    path = path.replace(/\/$/, "");
    if (!cache.has(path)) {
      const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
      // The "Kam dál" block sits inside observation articles and links to whole articles.
      // It is checked by next-steps.test.mjs, so only links in the text count here.
      const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1]
        .replace(/<nav\b[^>]*\sdata-next-steps[\s=>][\s\S]*?<\/nav>/g, "");
      assert.ok(body, "Expected a full article at " + path);
      const ids = [...body.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
      assert.equal(new Set(ids).size, ids.length, "Duplicate section ID at " + path);
      cache.set(path, { body, ids: new Set(ids) });
    }
    return cache.get(path);
  }
  const processedGroups = ["gmst", "stratosfericke-ochlazovani", "narust-vlhkosti", "srazky-a-privalove-srazky", "vlny-veder", "tepelny-obsah-oceanu", "gmsl", "acidifikace-oceanu", "atmosfericka-koncentrace-co2", "ubytek-arktickeho-ledu", "ustup-ledovcu", "nestabilita-prikrovu", "snehova-pokryvka-a-permafrost", "fenologicke-posuny"];
  for (const slug of processedGroups) {
    const path = "/pozorovani/" + slug;
    const { body } = await article(path);
    const links = [...body.matchAll(/href="(\/metody\/[^"#]+)(#[^"]+)?"/g)];
    assert.ok(links.length > 0, "No method connections for " + slug);
    for (const [, target, hash] of links) {
      const method = await article(target);
      assert.ok(hash, "Expected a specific method section for " + target);
      assert.ok(method.ids.has(decodeURIComponent(hash.slice(1))), "Missing destination: " + target + hash);
      assert.ok(hasArticleLink(method.body, path), "Missing return path: " + target + " -> " + path);
    }
  }
  // These archives compare past climate with modern records, rather than supplying
  // their measurements. The content gap is documented in OBSERVATION-METHOD-LINKS.md.
  const seenContext = new Set();
  for (const section of ["pozorovani", "metody"]) {
    for (const dir of await readdir(new URL("dist/client/" + section + "/", root), { withFileTypes: true })) {
      if (!dir.isDirectory() || dir.name === "titrace-a-coulometrie") continue;
      const path = `/${section}/${dir.name}`;
      const { body } = await article(path);
      const opposite = section === "pozorovani" ? "metody" : "pozorovani";
      for (const [, target, hash] of body.matchAll(/href="(\/(?:pozorovani|metody)\/[^"#]+)(?:#([^"]+))?"/g)) {
        if (!target.startsWith("/" + opposite + "/")) continue;
        assert.ok(hash, path + ": expected a destination section at " + target);
        const destination = await article(target);
        assert.ok(destination.ids.has(decodeURIComponent(hash)), `${path}: missing ${target}#${hash}`);
        const pair = path + " -> " + target.replace(/\/$/, "");
        if (contextOnlyLinks.has(pair)) {
          assert.ok(!hasArticleLink(destination.body, path), "Remove obsolete context exception: " + pair);
          seenContext.add(pair);
        } else {
          assert.ok(hasArticleLink(destination.body, path), "Missing return path: " + pair);
        }
      }
    }
  }
  assert.deepEqual(seenContext, contextOnlyLinks, "Keep the documented context exceptions current");
});


test("publishes the greenhouse mechanism with two linked stories and open evidence", async () => {
  const path = "/mechanismy/radiacni-pusobeni-sklenikovych-plynu";
  const html = await readFile(new URL(`dist/client${path}/index.html`, root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Publish a full article rather than the catalogue placeholder");
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  const sections = [...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(sections, ["co-vysvetlujeme", "hypotezy", "pribehy", "mechanismus", "shrnuti", "prameny"]);
  const intro = body.slice(0, body.indexOf('<h2 id="hypotezy"'));
  assert.equal((intro.match(/<p\b/g) ?? []).length, 2);
  const diagram = body.match(/<figure[^>]+aria-labelledby="greenhouse-hypotheses-caption"[\s\S]*?<\/figure>/)?.[0];
  assert.ok(diagram);
  const stories = [...diagram.matchAll(/href="#([^"]+)"/g)].map(m => m[1]);
  assert.equal(stories.length, 2);
  assert.ok(body.indexOf(`id="${stories[0]}"`) < body.indexOf(`id="${stories[1]}"`));
  for (const label of ["Rozlišující předpověď", "Jak hypotézu testujeme", "Výsledek testů", "Dnešní hodnocení"]) {
    assert.equal((diagram.match(new RegExp(`<dt>${label}</dt>`, "g")) ?? []).length, 2);
  }
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const sourcePage = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  const citations = new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]));
  for (const id of citations) {
    assert.ok(bibliography.includes(`href="/zdroje/#${id}"`), "Missing bibliography entry " + id);
    const card = sourcePage.match(new RegExp(`<article[^>]+id="${id}"[\\s\\S]*?</article>`))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
  }
  for (const relatedPath of ["/pozorovani/atmosfericka-koncentrace-co2", "/metody/absorpcni-spektroskopie", "/metody/mereni-radiacnich-toku", "/mechanismy/energeticka-bilance-zeme"]) {
    const related = await readFile(new URL(`dist/client${relatedPath}/index.html`, root), "utf8");
    assert.ok(hasArticleLink(body, relatedPath));
    assert.ok(hasArticleLink(related, path), "Missing reciprocal link " + relatedPath);
  }
  const ids = [...body.matchAll(/\bid="([^"]+)"/g)].map(m => m[1]);
  assert.equal(ids.length, new Set(ids).size);
  for (const [, target, anchor] of body.matchAll(/(?:href|src)="(\/[^"#]*)(?:#([^"]*))?"/g)) {
    const targetFile = /\.[a-z0-9]+$/i.test(target) ? target : target.replace(/\/$/, "") + "/index.html";
    const targetHtml = await readFile(new URL("dist/client" + targetFile, root), "utf8");
    if (anchor) assert.ok(targetHtml.includes(`id="${anchor}"`), "Missing target " + target + "#" + anchor);
  }
  const uncertainty = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(uncertainty && uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  assert.match(body, /<div class="method-conclusion">/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
});

test("publishes the full energy-balance mechanism with evidence, sources and return links", async () => {
  const html = await readFile(new URL("dist/client/mechanismy/energeticka-bilance-zeme/index.html", root), "utf8");
  const catalogue = await readFile(new URL("dist/client/mechanismy/index.html", root), "utf8");
  const title = html.match(/<h1[^>]*>([^<]+)<\/h1>/)?.[1];
  assert.ok(title);
  const tile = catalogue.match(/<a[^>]+href="\/mechanismy\/energeticka-bilance-zeme\/?"[\s\S]*?<\/a>/)?.[0];
  assert.ok(tile?.includes(`<h3>${title}</h3>`), "Keep the catalogue and article title consistent");
  assert.match(html, /<article class="article-layout">/);
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  for (const anchor of ["co-vysvetlujeme", "toky-energie", "nerovnovaha-a-teplota", "vypocet-bilance", "predpovedi", "historie", "porovnani", "priciny", "nejistoty", "shrnuti", "prameny"]) {
    assert.ok(html.includes(`id="${anchor}"`), "Missing mechanism section " + anchor);
  }
  const mechanismBody = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)[1];
  const mainSections = [...mechanismBody.matchAll(/<h2 id="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(mainSections, ["co-vysvetlujeme", "priciny", "predpovedi", "vysvetleni", "shrnuti", "prameny"],
    "Keep observation, hypotheses, tests, explanation and summary in reading order");
  const introduction = mechanismBody.slice(0, mechanismBody.indexOf('<h2 id="priciny"'));
  assert.ok([...introduction.matchAll(/<p\b/g)].length <= 2, "Keep the observation introduction focused");
  const diagram = mechanismBody.match(/<figure[^>]+aria-labelledby="hypothesis-map-caption"[\s\S]*?<\/figure>/)?.[0];
  assert.ok(diagram, "Introduce the hypotheses with an accessible diagram");
  const diagramIntroduction = mechanismBody.slice(mechanismBody.indexOf('<h2 id="priciny"'), mechanismBody.indexOf(diagram));
  assert.match(diagramIntroduction, /<p[^>]*>Diagram porovnává očekávané výsledky zkoušek/,
    "Explain how to read the diagram immediately below its heading");
  for (const label of ["Rozlišující předpověď", "Jak hypotézu testujeme", "Výsledek testů", "Dnešní hodnocení"]) {
    assert.equal([...diagram.matchAll(new RegExp(`<dt>${label}</dt>`, "g"))].length, 3,
      "Keep the shared diagram fields consistent for every hypothesis");
  }
  const storyLinks = [...diagram.matchAll(/href="#([^"]+)"/g)].map(match => match[1]);
  assert.equal(storyLinks.length, 3, "Compare three hypotheses including the accepted explanation");
  const stories = mechanismBody.slice(mechanismBody.indexOf('<h2 id="predpovedi"'), mechanismBody.indexOf('<h2 id="vysvetleni"'));
  assert.deepEqual([...stories.matchAll(/<h3 id="([^"]+)"/g)].map(match => match[1]), storyLinks,
    "Every diagram branch must lead to its full story in the same order");
  const solarStory = stories.slice(stories.indexOf('id="slunecni-hypoteza"'), stories.indexOf('id="prirozena-hypoteza"'));
  for (const anchor of ["slunecni-schema", "slunecni-prikon", "slunecni-vyskovy-test"]) {
    assert.ok(solarStory.includes(`id="${anchor}"`), "Keep the solar mechanism and both tests together");
  }
  assert.match(solarStory, /src="\/media-web\/media\/energeticka-bilance-zeme\/silnejsi-slunce\.webp"[^>]*data-full="\/media\/energeticka-bilance-zeme\/silnejsi-slunce\.png"/);
  assert.match(solarStory, /href="(?:\/media-web)?\/media\/energeticka-bilance-zeme\/silnejsi-slunce\.(?:png|webp)"/);
  assert.match(solarStory, /délky šipek nevyjadřují její velikost/);
  assert.match(solarStory, /nikoli naměřené hodnoty/);
  assert.match(solarStory, /href="\/pozorovani\/stratosfericke-ochlazovani\/#pozorovani"/);
  for (const id of ["DOI_10_1029_2008JD010114", "DOI_10_1175_jcli_d_19_0998_1", "DOI_10_1073_pnas_1305332110"]) {
    assert.ok(solarStory.includes(`href="/zdroje/#${id}"`), "Connect each solar temperature test to its source");
  }
  assert.match(html, /Stefanův–Boltzmannův zákon/);
  assert.match(html, /Planckova/);
  assert.ok(mechanismBody.indexOf('<details class="method-details"') > mechanismBody.indexOf('id="porovnani"'),
    "Place detailed uncertainties after the explanation and quantitative comparison");
  assert.match(html, /<details class="method-details">/);
  assert.match(html, /<div class="method-conclusion">/);
  assert.doesNotMatch(html, /Potřebné informace/);
  for (const path of ["/pozorovani/gmst/#pozorovani", "/pozorovani/tepelny-obsah-oceanu/#pozorovani", "/pozorovani/tepelny-obsah-oceanu/#souvislost-s-bilanci", "/pozorovani/tepelny-obsah-oceanu/#porovnani-se-zarenim", "/metody/mereni-radiacnich-toku/#druzicova-bilance"]) {
    assert.ok(html.includes(`href="${path}"`), "Missing evidence or method connection " + path);
  }
  for (const path of ["pozorovani/gmst", "pozorovani/tepelny-obsah-oceanu", "metody/mereni-radiacnich-toku"]) {
    const related = await readFile(new URL(`dist/client/${path}/index.html`, root), "utf8");
    assert.match(related, /href="\/mechanismy\/energeticka-bilance-zeme\/#/);
  }
  const stratosphere = await readFile(new URL("dist/client/pozorovani/stratosfericke-ochlazovani/index.html", root), "utf8");
  assert.ok(stratosphere.includes('href="/mechanismy/energeticka-bilance-zeme/#lidske-pusobeni"'));
  for (const id of ["DOI_10_1029_2008GL034864", "DOI_10_1038_nature12534", "DOI_10_1073_pnas_1305332110", "DOI_10_1029_2008JD010114", "DOI_10_1175_jcli_d_19_0998_1"]) {
    assert.ok(stories.includes(`href="/zdroje/#${id}"`), "Cite each new investigation within its story");
    assert.ok(mechanismBody.slice(mechanismBody.indexOf('<h2 id="prameny"')).includes(`href="/zdroje/#${id}"`),
      "Include each investigation in the bibliography");
  }
  const sourcePage = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  const heatInventoryCard = sourcePage.match(/<article[^>]+id="DATA_GCOS_EHI_1960_2020"[\s\S]*?<\/article>/)?.[0];
  assert.match(heatInventoryCard, /entry\?acronym=GCOS_EHI_1960-2020_OHC_d_v2/);
  assert.match(heatInventoryCard, /vyžaduje přihlášení ke stažení/);
  for (const id of ["DOI_10_1029_2008GL034864", "DOI_10_1038_nature12534", "DOI_10_1073_pnas_1305332110", "DOI_10_1029_2008JD010114"]) {
    const card = sourcePage.match(new RegExp(String.raw`<article[^>]+id="${id}"[\s\S]*?</article>`));
    assert.ok(card, "Publish a source card for " + id);
    assert.match(card[0], /Číst plný text/);
    assert.doesNotMatch(card[0], /drive\.google\.com/);
  }
  for (const id of ["1827_Fourier_Temperatures", "1896_Arrhenius", "DOI_10_1086_140874", "1967_Manabe_Wetherald", "DOI_10_1175_2007JCLI2110_1", "DOI_10_1029_2021GL093047", "DOI_10_5194_essd_15_1675_2023", "DOI_10_1038_s41467_021_24544_4", "HERSCHEL_1801_SOLAR_VARIATION", "DOI_10_1029_2010GL045777", "DOI_10_1175_BJERKNES_1969", "DOI_10_1126_science_1112418", "DOI_10_1038_nature14240", "DOI_10_1017_9781009157896_005", "1862_Tyndall"]) {
    assert.ok(html.includes(`href="/zdroje/#${id}"`), "Missing source citation " + id);
    const card = sourcePage.match(new RegExp(String.raw`<article[^>]+id="${id}"[\s\S]*?</article>`));
    assert.ok(card, "Missing public source card " + id);
    assert.doesNotMatch(card[0], /drive\.google\.com/);
  }
  for (const file of ["toky-energie.svg", "porovnani-trendu.svg", "porovnani-trendu.csv", "README.txt", "generate_figures.py", "silnejsi-slunce.png", "silnejsi-slunce.txt"]) {
    const asset = await readFile(new URL(`dist/client/media/energeticka-bilance-zeme/${file}`, root));
    assert.ok(asset.length > 100, "Missing reproducibility asset " + file);
  }
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)[1];
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const uncertainty = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)[1];
  assert.ok(uncertainty.replace(/<[^>]*>/g, " ").trim().split(/\s+/).length <= 600);
  for (const [, path, anchor] of body.matchAll(/href="(\/[^"#]*)(?:#([^"]*))?"/g)) {
    if (/\.[a-z0-9]+$/i.test(path)) continue;
    const target = await readFile(new URL("dist/client" + path.replace(/\/$/, "") + "/index.html", root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Missing target anchor " + path + "#" + anchor);
  }
  const csv = await readFile(new URL("dist/client/media/energeticka-bilance-zeme/porovnani-trendu.csv", root), "utf8");
  for (const row of csv.trim().split(/\r?\n/).slice(1)) {
    const [, estimate, uncertainty, lower, upper, start, end] = row.split(",");
    assert.ok(Math.abs(Number(estimate) - Number(uncertainty) - Number(lower)) < 1e-9);
    assert.ok(Math.abs(Number(estimate) + Number(uncertainty) - Number(upper)) < 1e-9);
    assert.equal(start, "mid-2005");
    assert.equal(end, "mid-2019");
  }
});


test("keeps each hypothesis independently collapsible with complete content and stable anchors", async () => {
  for (const [slug, ids] of [
    ["energeticka-bilance-zeme", ["slunecni-hypoteza", "prirozena-hypoteza", "lidske-pusobeni"]],
    ["radiacni-pusobeni-sklenikovych-plynu", ["nasyceni", "promena-prenosu"]],
    ["puvod-rustu-atmosferickeho-co2", ["ocean", "pevnina", "fosilni-uhlik"]],
    ["slunecni-promenlivost", ["kosmicke-zareni", "zmeny-zareni"]],
    ["sopecne-aerosoly", ["popel", "sirne-kapky"]],
    ["prumyslove-aerosoly-a-oblaka", ["teplo-a-para", "castice-a-kapky"]],
    ["zmeny-ozonu-ve-stratosfere", ["rust-co2", "ubytek-ozonu"]],
    ["pohlcovani-a-presun-tepla-oceanem", ["mistni-promichavani", "prenos-proudenim"]],
    ["mechanismy-vln-veder", ["samotne-proudeni", "teplejsi-klima"]],
    ["biologicke-mechanismy-fenologickych-zmen", ["pevny-kalendar", "rytmus-a-prostredi"]],
    ["prenos-tepla-do-pudy-a-tani-permafrostu", ["teplo-z-hloubky", "teplo-od-povrchu"]],
    ["hmotnostni-bilance-a-dynamika-ledovych-prikrovu", ["povrchova-bilance", "povrch-a-odtok-ledu"]],
    ["vodni-para-jako-zpetna-vazba", ["vysusovani", "zesileni"]],
    ["oblaka-a-jejich-klimaticke-zpetne-vazby", ["plocha-vysokych-oblaku", "vyska", "nizka-oblacnost"]],
    ["termodynamika-a-dynamika-srazek", ["vodni-para", "energie", "proudeni"]],
    ["vnitrni-promenlivost-atmosfery-a-oceanu", ["zpetna-vazba", "pamet-oceanu", "vetrne-impulzy"]],
    ["hmotnostni-bilance-horskych-ledovcu", ["mene-snehu", "vetsi-tani"]],
    ["vznik-a-zanik-snehove-pokryvky-na-sousi", ["zmena-srazek", "teplota-a-tani"]],
    ["vznik-tani-a-pohyb-morskeho-ledu", ["silnejsi-vyvoz", "energie-a-tani"]],
  ]) {
    const html = await readFile(new URL(`dist/client/mechanismy/${slug}/index.html`, root), "utf8");
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)[1];
    const stories = [...body.matchAll(/<details\b([^>]*data-hypothesis-story="([^"]+)"[^>]*)>([\s\S]*?<\/button><\/div>)<\/details>/g)];
    assert.deepEqual(stories.map(story => story[2]), ids);
    for (const [, attributes, id, story] of stories) {
      assert.match(attributes, /\bopen(?:="")?(?:\s|$)/, "Keep the initial article readable without JavaScript");
      const summary = story.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/)?.[1];
      assert.ok(summary?.includes(`<h3 id="${id}"`), "Keep the original anchor in the visible heading");
      assert.ok(body.includes(`href="#${id}"`), "Connect the diagram to the collapsible story");
      assert.match(story, /href="\/zdroje\/#/);
      assert.match(story, /Sbalit (?:hypotézu|oddíl) a vrátit se k nadpisu/);
      assert.doesNotMatch(story, /<h2\b|data-hypothesis-story=/, "Do not hide another story or the following explanation");
    }
  }
});

test("heatwave mechanism connects every local evidence anchor and publishes a reproducible threshold example", async () => {
  const path = "/mechanismy/mechanismy-vln-veder";
  const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body, "Publish the full article at the existing catalogue address");
  for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root), "utf8");
    if (anchor) assert.ok(target.includes(`id="${anchor}"`), "Broken evidence or source anchor " + href);
  }
  for (const name of ["proudeni", "oteplovani-a-puda"]) {
    assert.ok(body.includes(`/media/mechanismy-vln-veder/${name}.svg`));
    const svg = await readFile(new URL(`dist/client/media/mechanismy-vln-veder/${name}.svg`, root), "utf8");
    assert.match(svg, /<title[^>]*>[^<]+<\/title>/);
    assert.match(svg, /<desc[^>]*>[^<]+<\/desc>/);
  }
  const csv = await readFile(new URL("dist/client/media/mechanismy-vln-veder/ilustracni-rada.csv", root), "utf8");
  const rows = csv.trim().split(/\r?\n/).slice(1).map(line => line.split(","));
  assert.equal(rows.length, 9);
  for (const [, initial, shift, final, before, after] of rows) {
    assert.equal(Number(final), Number(initial) + Number(shift));
    assert.equal(before, String(Number(initial) > 30));
    assert.equal(after, String(Number(final) > 30));
  }
  assert.deepEqual(rows.filter(row => row[4] === "true").map(row => Number(row[0])), [4, 5, 6]);
  assert.deepEqual(rows.filter(row => row[5] === "true").map(row => Number(row[0])), [2, 3, 4, 5, 6, 7]);
  assert.match(body, /vymyšlených denních maxim/);
  assert.match(body, /striktně nad 30 °C/);
  assert.doesNotMatch(body.replace(/<[^>]*>/g, "").replace(/&[^;\s]+;/g, ""), /;/);
  const observation = await readFile(new URL("dist/client/pozorovani/vlny-veder/index.html", root), "utf8");
  assert.ok(hasArticleLink(observation, path));
});

test("publishes the solar cycle mechanism with testable hypotheses, open sources and reciprocal links", async () => {
  const path = "/mechanismy/slunecni-promenlivost";
  const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]), ["co-vysvetlujeme", "hypotezy", "pribehy", "mechanismus", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  for (const id of ["test-komora", "test-rust", "test-oblaka", "test-stratosfera", "test-povrch"]) assert.ok(body.includes('id="' + id + '"'));
  for (const value of ["0,2 %", "0,05 °C", "0,03–0,09 °C", "1979–2015", "1882–2019", "1,7 W/m²", "Silné zesílení není prokázané"]) assert.ok(body.includes(value), value);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
  }
  for (const target of ["/pozorovani/slunecni-zareni", "/pozorovani/stratosfericke-ochlazovani", "/metody/mereni-radiacnich-toku", "/mechanismy/energeticka-bilance-zeme"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, path), "Missing reciprocal link " + target);
  }
  for (const [, target, anchor] of body.matchAll(/href="(\/(?:pozorovani|metody|mechanismy)\/[^"#]+)(?:#([^"]+))?"/g)) {
    const related = await readFile(new URL("dist/client" + target.replace(/\/$/, "") + "/index.html", root), "utf8");
    if (anchor) assert.ok(related.includes('id="' + anchor + '"'), "Missing anchor " + target + "#" + anchor);
  }
  for (const name of ["kosmicke-zareni.png", "zmeny-zareni.png", "podklady.csv", "podklady.txt"]) {
    assert.ok(body.includes("/media/slunecni-promenlivost/" + name));
    assert.ok((await readFile(new URL("dist/client/media/slunecni-promenlivost/" + name, root))).length > 100);
  }
  const limits = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(limits);
  assert.ok(limits.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, ""), /;/);
});

test("solar observation preserves real daily data, missing days and reproducible complete-year means", async () => {
  const base = new URL("public/media/slunecni-zareni/", root);
  const raw = await readFile(new URL("sorce_tsi_L3_c24h_v20.txt", base), "utf8");
  const rows = raw.split(/\r?\n/).filter(l => l.trim() && !l.startsWith(";")).map(l => l.trim().split(/\s+/).map(Number));
  assert.equal(rows.length, 6210);
  const valid = rows.filter(r => r[4] > 0 && r[14] === 0);
  assert.equal(valid.length, 5882);
  const year = y => valid.filter(r => Math.floor(r[0] / 10000) === y);
  assert.equal(year(2008).length, 366);
  assert.equal(year(2015).length, 365);
  const mean = a => a.reduce((s, r) => s + r[4], 0) / a.length;
  const meta = JSON.parse(await readFile(new URL("metadata.json", base), "utf8"));
  assert.ok(Math.abs(mean(year(2015)) - mean(year(2008)) - meta.difference_2015_minus_2008) < 1e-9);
  const monthly = (await readFile(new URL("mesicni-prumery.csv", base), "utf8")).trim().split(/\r?\n/).slice(1).map(l => l.split(","));
  assert.ok(monthly.some(r => Number(r[1]) === 0 && r[2] === ""), "Keep measurement gaps visible");
  assert.ok(monthly.every(r => Number(r[1]) >= 20 || r[2] === ""));
  const html = await readFile(new URL("dist/client/pozorovani/slunecni-zareni/index.html", root), "utf8");
  assert.match(html, /1 360,78 W\/m²/);
  assert.match(html, /1 361,68 W\/m²/);
  assert.match(html, /class="article-observation-summary"/);
  assert.ok(hasArticleLink(html, "/mechanismy/slunecni-promenlivost"));
  for (const name of ["sorce_tsi_L3_c24h_v20.txt", "mesicni-prumery.csv", "rocni-prumery.csv", "reproduce.py", "metadata.json", "sorce-tim-2003-2020.png", "podklady.txt"]) {
    assert.ok(html.includes(name));
    assert.ok((await readFile(new URL("dist/client/media/slunecni-zareni/" + name, root))).length > 100);
  }
});

test("ship cloud tracks connect observations, methods, tested hypotheses and public evidence", async () => {
  const paths = ["/mechanismy/prumyslove-aerosoly-a-oblaka", "/pozorovani/stopy-v-oblacich"];
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const path of paths) {
    const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
    assert.ok(body, path);
    const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
    for (const [, href] of body.matchAll(/href="(\/[^\"]+)"/g)) {
      const [pathname, anchor] = href.split("#");
      const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
      const target = await readFile(new URL("dist/client" + file, root));
      assert.ok(target.length, href);
      if (anchor) assert.ok(target.toString("utf8").includes(`id="${anchor}"`), href);
    }
    for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
      assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
      const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
      assert.ok(card, "Missing source card " + id);
      assert.doesNotMatch(card, /drive\.google\.com/);
    }
    assert.ok(hasArticleLink(body, paths.find(p => p !== path)), "Reciprocal observation and explanation");
    for (const method of ["opticke-a-multispektralni-snimkovani", "mereni-radiacnich-toku"]) {
      assert.ok(hasArticleLink(body, "/metody/" + method));
      const related = await readFile(new URL("dist/client/metody/" + method + "/index.html", root), "utf8");
      assert.ok(hasArticleLink(related, path));
    }
    assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, ""), /;/);
    const limits = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
    assert.ok(limits && limits.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  }
  const mechanism = await readFile(new URL("dist/client" + paths[0] + "/index.html", root), "utf8");
  for (const id of ["test-teplota-para", "test-model-teplo", "test-dve-lode", "test-palivo"]) assert.ok(mechanism.includes(`id="${id}"`));
  for (const name of ["teplo-a-para", "castice-a-kapky"]) {
    assert.ok(mechanism.includes(`/media/prumyslove-aerosoly-a-oblaka/${name}.png`));
    const png = await readFile(new URL(`dist/client/media/prumyslove-aerosoly-a-oblaka/${name}.png`, root));
    assert.equal(png.subarray(1, 4).toString(), "PNG");
    assert.ok(png.readUInt32BE(16) >= 1024 && png.readUInt32BE(20) >= 1024);
  }
});

test("cloud track graph preserves the published intervals and distinguishes micrometres from percentage points", async () => {
  const csv = await readFile(new URL("public/media/stopy-v-oblacich/diamond-2023-table-s1.csv", root), "utf8");
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  assert.match(header, /radius_difference_um/);
  assert.match(header, /overcast_albedo_difference_pp/);
  const rows = lines.map(line => line.split(","));
  assert.equal(rows.length, 7);
  assert.deepEqual(rows.map(r => r[0]), ["2002-2004", "2005-2007", "2008-2010", "2011-2013", "2014-2016", "2017-2019", "2020-2022"]);
  for (const row of rows) {
    assert.equal(row[1], "SON");
    for (const index of [2, 5]) assert.ok(Number(row[index + 1]) < Number(row[index]) && Number(row[index]) < Number(row[index + 2]));
    assert.ok(Number(row[4]) < 0, "Radius intervals remain negative");
  }
  const last = rows.at(-1);
  assert.equal(Number(last[2]), -0.16);
  assert.equal(Number(last[5]), 0.36);
  assert.equal(Number(last[6]), -0.004, "Do not round away the interval crossing zero");
  assert.ok(Number(last[7]) > 0);
  const observation = await readFile(new URL("dist/client/pozorovani/stopy-v-oblacich/index.html", root), "utf8");
  assert.match(observation, /class="article-observation-summary"/);
  assert.match(observation, /procentního bodu/);
  assert.match(observation, /od −0,004 do \+0,71/);
  assert.match(observation, /přepis čísel z doplňkové tabulky S1/);
});

test("ozone cooling links observed seasons, model interventions and accessible evidence", async () => {
  const path = "/mechanismy/zmeny-ozonu-ve-stratosfere";
  const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /Proč se nad Antarktidou ochladila jarní stratosféra/);
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  for (const id of ["rust-co2", "ubytek-ozonu", "test-co2", "test-profily", "test-chemie"]) {
    assert.ok(body.includes('id="' + id + '"'));
  }
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id !== "MEDIA_OZONE_STRATOSPHERE_2026") assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
  }
  for (const target of ["/pozorovani/stratosfericke-ochlazovani", "/metody/radiosondaz", "/metody/absorpcni-spektroskopie"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, path), "Missing reciprocal link " + target);
  }
  for (const [, href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    const [pathname, anchor] = href.split("#");
    const file = /\.[a-z0-9]+$/i.test(pathname) ? pathname : pathname.replace(/\/$/, "") + "/index.html";
    const target = await readFile(new URL("dist/client" + file, root));
    assert.ok(target.length, href);
    if (anchor) assert.ok(target.toString("utf8").includes('id="' + anchor + '"'), href);
  }
  for (const name of ["co2-a-ochlazovani", "ozon-a-ohrev"]) {
    assert.ok(body.includes("/media/zmeny-ozonu-ve-stratosfere/" + name + ".png"));
    const png = await readFile(new URL("dist/client/media/zmeny-ozonu-ve-stratosfere/" + name + ".png", root));
    assert.equal(png.subarray(1, 4).toString(), "PNG");
    assert.ok(png.readUInt32BE(16) >= 1024 && png.readUInt32BE(20) >= 1024);
  }
  const limits = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(limits && limits.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, ""), /;/);
  assert.match(body, /class="method-conclusion"/);
  const observation = await readFile(new URL("dist/client/pozorovani/stratosfericke-ochlazovani/index.html", root), "utf8");
  assert.match(observation, /id="antarkticke-jaro"/);
  assert.match(observation, /1986–1995 minus 1970–1979/);
  assert.match(observation, /Výrazná společná změna nebyla rozlišena/);
});

test("ozone model data retain model boundaries and published uncertainty columns", async () => {
  const csv = await readFile(new URL("public/media/zmeny-ozonu-ve-stratosfere/ivy2016-table1.csv", root), "utf8");
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  assert.match(header, /uncertainty_2sigma_C_per_decade/);
  const rows = lines.map(l => l.split(","));
  assert.equal(rows.length, 35);
  assert.equal(new Set(rows.map(r => r[0])).size, 7);
  assert.ok(rows.every(r => r[4] === "1980-2000" && r[5] === "60S-90S" && r[6] === "50"));
  const ghg = season => rows.find(r => r[0] === "CO2_CH4_N2O_radiative" && r[1] === season);
  assert.equal(Number(ghg("JJA")[2]), -0.16);
  assert.equal(Number(ghg("SON")[2]), -0.15);
  assert.equal(Number(rows.find(r => r[0] === "MERRA_temperature" && r[1] === "SON")[3]), 2.32);
  const provenance = await readFile(new URL("public/media/zmeny-ozonu-ve-stratosfere/podklady.txt", root), "utf8");
  assert.match(provenance, /Zaokrouhlené 0,00 není doklad nulové nejistoty/);
});

test("publishes the CO2 origin mechanism with three illustrated stories and traceable evidence", async () => {
  const path = "/mechanismy/puvod-rustu-atmosferickeho-co2";
  const html = await readFile(new URL("dist/client" + path + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  assert.deepEqual([...body.matchAll(/<h2 id="([^"]+)"/g)].map(m => m[1]),
    ["co-vysvetlujeme", "hypotezy", "pribehy", "mechanismus", "shrnuti", "prameny"]);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  const diagram = body.match(/<figure[^>]+aria-labelledby="carbon-origin-hypotheses-caption"[\s\S]*?<\/figure>/)?.[0];
  assert.ok(diagram);
  assert.deepEqual([...diagram.matchAll(/href="#([^"]+)"/g)].map(m => m[1]), ["ocean", "pevnina", "fosilni-uhlik"]);
  for (const label of ["Rozlišující předpověď", "Jak hypotézu testujeme", "Výsledek testů", "Dnešní hodnocení"]) {
    assert.equal((diagram.match(new RegExp("<dt>" + label + "</dt>", "g")) ?? []).length, 3);
  }
  for (const id of ["ocean-hladina", "ocean-zasoba", "pevnina-kyslik", "pevnina-bilance", "fosilni-radiouhlik", "fosilni-bilance"]) {
    assert.ok(body.includes('id="' + id + '"'));
  }
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const sources = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  const carbonBudgetCard = sources.match(/<article[^>]+id="DATA_GCB_2025"[\s\S]*?<\/article>/)?.[0];
  assert.match(carbonBudgetCard, /globalcarbonbudget\.org\/download\/2341/);
  const oceanCarbonCard = sources.match(/<article[^>]+id="DATA_GRUBER_2019_OCEAN"[\s\S]*?<\/article>/)?.[0];
  assert.match(oceanCarbonCard, /inv_dcant_emlr_cstar_gruber_94-07_vs1\.nc/);
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography " + id);
    const card = sources.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing card " + id);
    assert.doesNotMatch(card, /drive\.google\.com/);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
  }
  for (const target of ["/pozorovani/atmosfericka-koncentrace-co2", "/pozorovani/acidifikace-oceanu", "/metody/hmotnostni-a-izotopova-spektrometrie"]) {
    const related = await readFile(new URL("dist/client" + target + "/index.html", root), "utf8");
    assert.ok(hasArticleLink(body, target));
    assert.ok(hasArticleLink(related, path), "Missing reciprocal link " + target);
  }
  for (const [, target, anchor] of body.matchAll(/href="(\/(?:pozorovani|metody|mechanismy)\/[^"#]+)(?:#([^"]+))?"/g)) {
    const related = await readFile(new URL("dist/client" + target.replace(/\/$/, "") + "/index.html", root), "utf8");
    if (anchor) assert.ok(related.includes('id="' + anchor + '"'), "Missing anchor " + target + "#" + anchor);
  }
  for (const name of ["ocean.png", "pevnina.png", "fosilni-uhlik.png", "podklady.csv", "podklady.txt"]) {
    assert.ok(body.includes("/media/puvod-rustu-atmosferickeho-co2/" + name));
    const asset = await readFile(new URL("dist/client/media/puvod-rustu-atmosferickeho-co2/" + name, root));
    assert.ok(asset.length > 100);
  }
  const detail = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(detail);
  assert.ok(detail.replace(/<[^>]+>/g, " ").trim().split(/\s+/).length <= 600);
  const prose = body.replace(/<[^>]+>/g, " ").replace(/&(?:#\d+|#x[0-9a-f]+|[a-z]+);/gi, "");
  assert.doesNotMatch(prose, /;/);
  assert.match(body, /class="method-conclusion"/);
});

test("publishes cloud feedback with concurrent processes, testable predictions and accessible evidence", async () => {
  const slug = "oblaka-a-jejich-klimaticke-zpetne-vazby";
  const html = await readFile(new URL("dist/client/mechanismy/" + slug + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /1\. ledna 2027/);
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  assert.match(body, /mohou probíhat současně/);
  assert.match(body, /Silná stabilizace nebyla doložena/);
  assert.equal((body.match(/<h4\b/g) ?? []).length, 6);
  assert.equal((body.match(/<img\b/g) ?? []).length, 3);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek|podklady)|Stránka zdroje/);
    assert.doesNotMatch(card, /drive\.google\.com/);
  }
  for (const name of ["iris.png", "vyska.png", "nizka.png", "prompts.json", "podklady.txt"]) {
    const original = await readFile(new URL("public/media/" + slug + "/" + name, root));
    const exported = await readFile(new URL("dist/client/media/" + slug + "/" + name, root));
    assert.deepEqual(original, exported);
    if (name.endsWith(".png")) {
      assert.equal(original.readUInt32BE(16), 1536);
      assert.equal(original.readUInt32BE(20), 1024);
    }
  }
  for (const route of ["pozorovani/oblaka-a-radiacni-bilance", "metody/mereni-radiacnich-toku", "metody/pasivni-infracervena-radiometrie", "metody/aktivni-radarove-mereni"]) {
    const linked = await readFile(new URL("dist/client/" + route + "/index.html", root), "utf8");
    assert.ok(linked.includes("/mechanismy/" + slug + "/"), "Missing reciprocal link " + route);
  }
  const details = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(details && details.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

test("cloud radiation observation preserves the CERES edition, period, signs and published rounded net", async () => {
  const html = await readFile(new URL("dist/client/pozorovani/oblaka-a-radiacni-bilance/index.html", root), "utf8");
  assert.match(html, /<h1>Oblaka a radiační bilance<\/h1>/);
  assert.match(html, /1\. ledna 2027/);
  for (const anchor of ["pozorovani", "historie", "mereni", "data", "vysledky", "porovnani", "shrnuti", "prameny"]) {
    assert.ok(html.includes('id="' + anchor + '"'));
  }
  assert.match(html, /−17,9/);
  assert.match(html, /−0,18 ± 0,17/);
  assert.match(html, /0,1 W\/m²/);
  assert.match(html, /Nejde o výpočet z nejnovějšího/);
  const csv = await readFile(new URL("public/media/oblaka-a-radiacni-bilance/ceres-table6-1.csv", root), "utf8");
  const rows = csv.trim().split(/\r?\n/).slice(1).map(l => l.split(","));
  assert.equal(rows.length, 6);
  for (const row of rows) assert.deepEqual(row.slice(3), ["2005-07", "2015-06"]);
  assert.deepEqual(rows.filter(r => r[0] === "4.0").map(r => Number(r[2])), [-45.8, 28, -17.9]);
  assert.deepEqual(rows.filter(r => r[0] === "2.8").map(r => Number(r[2])), [-47.1, 25.8, -21.3]);
  for (const name of ["ceres-table6-1.csv", "plot.py", "radiacni-ucinek.png", "podklady.txt"]) {
    assert.deepEqual(await readFile(new URL("public/media/oblaka-a-radiacni-bilance/" + name, root)), await readFile(new URL("dist/client/media/oblaka-a-radiacni-bilance/" + name, root)));
  }
  const sitemap = await readFile(new URL("dist/client/sitemap.xml", root), "utf8");
  assert.match(sitemap, /https:\/\/klimatologie\.eu\/pozorovani\/oblaka-a-radiacni-bilance\//);
  for (const [,href] of html.matchAll(/href="(\/[^"]+)"/g)) {
    if (href.startsWith("/_") || href.startsWith("/assets/") || href.startsWith("/media/") || href === "/" || /\.[a-z0-9]+$/.test(href)) continue;
    const [path, anchor] = href.split("#");
    const target = await readFile(new URL("dist/client" + path.replace(/\/$/, "") + "/index.html", root), "utf8");
    if (anchor) assert.ok(target.includes('id="' + anchor + '"'), "Broken anchor " + href);
  }
});

test("precipitation mechanisms connect distinct scales, six tests, open sources and reciprocal evidence", async () => {
  const slug = "termodynamika-a-dynamika-srazek";
  const html = await readFile(new URL("dist/client/mechanismy/" + slug + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /1\. ledna 2027/);
  assert.doesNotMatch(html, /class="mechanism-detail-evidence"/);
  assert.equal((body.match(/<h4\b/g) ?? []).length, 6);
  assert.equal((body.match(/<img\b/g) ?? []).length, 3);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  assert.match(body, /Vlhkost, energie a proudění působí současně/);
  assert.match(body, /5,9 až 7,7 %[^<]*mezi variantami výpočtu[^<]*nejistotu jednoho odhadu/);
  assert.match(body, /přes 90 % odchylky svislého přenosu vlhkosti[^<]*v klimatu bez lidského vlivu/);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  for (const id of new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]))) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek|podklady)|Stránka zdroje/);
    assert.doesNotMatch(card, /drive\.google\.com/);
  }
  for (const name of ["vodni-para.png", "energie.png", "proudeni.png", "prompts.json", "podklady.txt"]) {
    const original = await readFile(new URL("public/media/" + slug + "/" + name, root));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/" + slug + "/" + name, root)));
    if (name.endsWith(".png")) {
      assert.equal(original.readUInt32BE(16), 1536);
      assert.equal(original.readUInt32BE(20), 1024);
    }
  }
  for (const [route, updated] of [
    ["pozorovani/srazky-a-privalove-srazky", "1. ledna 2027"],
    ["metody/srazkomery-a-disdrometry", "1. ledna 2027"],
    ["metody/asimilace-dat-a-reanalyzy", "1. ledna 2027"],
  ]) {
    const linked = await readFile(new URL("dist/client/" + route + "/index.html", root), "utf8");
    assert.ok(linked.includes("/mechanismy/" + slug + "/"), "Missing reciprocal link " + route);
    assert.ok(linked.includes('<p class="page-lead__meta">' + updated + '</p>'), "Unexpected date for " + route);
  }
  for (const [,href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    if (/^\/media(?:-web)?\//.test(href)) {
      await access(new URL("dist/client" + href.split("#")[0], root));
      continue;
    }
    const [path, anchor] = href.split("#");
    const target = await readFile(new URL("dist/client" + path.replace(/\/$/, "") + "/index.html", root), "utf8");
    if (anchor) assert.ok(target.includes('id="' + anchor + '"'), "Broken anchor " + href);
  }
  const details = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(details && details.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});


test("ENSO connects six causal tests, open sources, observed data and reciprocal links", async () => {
  const slug = "vnitrni-promenlivost-atmosfery-a-oceanu";
  const html = await readFile(new URL("dist/client/mechanismy/" + slug + "/index.html", root), "utf8");
  const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1];
  assert.ok(body);
  assert.match(html, /<h1>Jak vznikají výkyvy El Niño a La Niña\?<\/h1>/);
  assert.match(html, /<p class="page-lead__meta">1\. ledna 2027<\/p>/);
  // Šest nadpisů testů a nadpis interaktivní pomůcky.
  assert.equal((body.match(/<h4\b/g) ?? []).length, 7);
  assert.equal((body.match(/<img\b/g) ?? []).length, 3);
  assert.equal((body.slice(0, body.indexOf('<h2 id="hypotezy"')).match(/<p\b/g) ?? []).length, 2);
  const bibliography = body.slice(body.indexOf('<h2 id="prameny"'));
  const catalogue = await readFile(new URL("dist/client/zdroje/index.html", root), "utf8");
  const ids = new Set([...body.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map(m => m[1]));
  assert.equal(ids.size, 18);
  // McPhaden (2012): volně čitelný plný text není ověřený. Karta proto smí nabízet jen shrnutí
  // a článek z práce přebírá jen údaje ze shrnutí. Po ověření plného textu výjimku zrušte.
  const abstractOnly = new Set(["DOI_10_1029_2012GL051826"]);
  for (const id of ids) {
    assert.ok(bibliography.includes('href="/zdroje/#' + id + '"'), "Missing bibliography entry " + id);
    const card = catalogue.match(new RegExp('<article[^>]+id="' + id + '"[\\s\\S]*?</article>'))?.[0];
    assert.ok(card, "Missing source " + id);
    if (abstractOnly.has(id)) {
      assert.match(card, /Číst shrnutí u NOAA PMEL/);
      assert.match(card, /Volně čitelný plný text jsme neověřili/);
      assert.doesNotMatch(card, /Číst plný text|Otevřít plný text/);
      assert.match(bibliography, /článek přebírá jen údaje z veřejného shrnutí/);
    } else {
      assert.match(card, /Číst plný text|Otevřít (data|zdroj|obrázek)|Stránka zdroje/);
    }
    assert.doesNotMatch(card, /drive\.google\.com/);
    if (id.startsWith("DOI_")) assert.match(card, /doi\.org/);
  }
  for (const name of ["zpetna-vazba.png", "pamet-oceanu.png", "vetrne-impulzy.png", "prompts.json", "podklady.txt", "oni-1996-1999.csv", "oni-provenance.json", "oni-1996-1999.svg", "graf.py", "wwv-nino3-1980-2026.csv", "korelace-s-posunem.mjs", "priprava-dat-pomucky.py"]) {
    const original = await readFile(new URL("public/media/enso-mechanismus/" + name, root));
    assert.deepEqual(original, await readFile(new URL("dist/client/media/enso-mechanismus/" + name, root)));
    if (name.endsWith(".png")) {
      assert.equal(original.readUInt32BE(16), 1536);
      assert.equal(original.readUInt32BE(20), 1024);
    }
  }
  for (const route of ["pozorovani/tepelny-obsah-oceanu", "pozorovani/gmst", "metody/odporova-termometrie-a-termistory"]) {
    const target = await readFile(new URL("dist/client/" + route + "/index.html", root), "utf8");
    assert.ok(target.includes("/mechanismy/" + slug + "/"), "Missing reciprocal link " + route);
    assert.match(target, /<p class="page-lead__meta">(?:24\. prosince 2026|1\. ledna 2027)<\/p>/);
  }
  const ocean = await readFile(new URL("dist/client/pozorovani/tepelny-obsah-oceanu/index.html", root), "utf8");
  assert.ok(ocean.includes('id="enso-pacifik"'));
  assert.ok(ocean.includes('/media/enso-mechanismus/oni-1996-1999.svg'));
  const csv = await readFile(new URL("public/media/enso-mechanismus/oni-1996-1999.csv", root), "utf8");
  assert.equal(csv.trim().split(/\r?\n/).length, 49);
  assert.match(csv, /1997-12,NDJ,2\.4/);
  assert.match(csv, /1998-12,NDJ,-1\.5/);
  for (const [,href] of body.matchAll(/href="(\/[^"]+)"/g)) {
    if (/^\/media(?:-web)?\//.test(href)) {
      await access(new URL("dist/client" + href.split("#")[0], root));
      continue;
    }
    const [path, anchor] = href.split("#");
    const target = await readFile(new URL("dist/client" + path.replace(/\/$/, "") + "/index.html", root), "utf8");
    if (anchor) assert.ok(target.includes('id="' + anchor + '"'), "Broken anchor " + href);
  }
  const details = body.match(/<details class="method-details">([\s\S]*?)<\/details>/)?.[1];
  assert.ok(details && details.replace(/<[^>]+>/g, " ").split(/\s+/).length <= 600);
  assert.doesNotMatch(body.replace(/<[^>]+>/g, " ").replace(/&[^;]+;/g, " "), /;/);
});

// Článek nemá pod nadpisem shrnutí (STYLE.md, oddíl 7). Rozcestník sekce, Historie a Zdroje článkem nejsou
// a pod nadpisem mají jednu větu o sekci ze seznamu app/data/sections.ts.
test("hlavička článku nemá úvodní shrnutí vedle nadpisu, větu o sekci mají jen přehledové stránky", async () => {
  const dist = new URL("dist/client/", root);
  const pages = (await readdir(dist, { recursive: true })).filter(file => file.endsWith("index.html"));
  assert.ok(pages.length > 100);
  for (const page of pages) {
    const html = await readFile(new URL(page, dist), "utf8");
    assert.doesNotMatch(html, /class="page-lead__copy"/, page);
    const lead = html.match(/<section class="page-lead">([\s\S]*?)<\/section>/)?.[1];
    if (!lead) continue;
    const overview = /^[^/]+\/index\.html$|^projekce\/uzemi\/[^/]+\/index\.html$/.test(page.replaceAll("\\", "/"));
    const allowed = overview ? /<p class="(?:eyebrow|page-lead__meta|page-lead__description)">[\s\S]*?<\/p>/g : /<p class="(?:eyebrow|page-lead__meta)">[\s\S]*?<\/p>/g;
    assert.doesNotMatch(lead.replace(allowed, ""), /<p\b/, page);
  }
});
