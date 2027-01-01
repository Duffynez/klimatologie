import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const slugs = ["okyselovani-oceanu", "otepleni-evropy", "pacificke-pasaty", "permafrost-a-uhlik", "podil-co2-v-atmosfere",
  "rozlozeni-srazek", "snih-v-ceskych-horach", "sucho-a-pudni-vlhkost", "teplota-po-zastaveni-emisi-co2", "vzestup-hladiny",
  "zbyvajici-uhlikovy-rozpocet"];

for (const slug of slugs) {
  test(`projekce ${slug} má jednotnou odpověď, nejistoty a soubory`, async () => {
    const html = await readFile(new URL(`dist/client/projekce/${slug}/index.html`, root), "utf8");
    const body = html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)[1];
    const answer = body.match(/<p id="odpoved"[^>]*>([\s\S]*?)<\/p>/)[1].replace(/<[^>]+>/g, "");
    assert.doesNotMatch(answer, /SSP\d|RCP\d/, "Kód scénáře nepatří do prvního odstavce");
    assert.ok(body.includes("<summary>Podrobný rozbor nejistot</summary>"));
    assert.ok(body.includes('<h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>'));
    // Úplný seznam souborů je v článku jednou, za rozborem nejistot a před Shrnutím.
    assert.equal(body.match(/<ul class="file-list">/g)?.length, 1);
    const list = body.indexOf('<ul class="file-list">');
    assert.ok(body.indexOf("<summary>Podrobný rozbor nejistot") < list && list < body.indexOf('<h2 id="shrnuti">'));
    assert.ok(body.includes("<summary>Data a postup pro zopakování</summary>"));
    const files = body.match(/<ul class="file-list">([\s\S]*?)<\/ul>/)[1];
    for (const [, href] of body.matchAll(/href="(\/media\/projekce\/[^"]+\.(?:csv|json|py|gz))"/g)) {
      assert.ok(files.includes(`href="${href}"`), href);
    }
  });
}

test("nadpis projekce sněhu říká, že jde o české hory", async () => {
  const html = await readFile(new URL("dist/client/projekce/snih-v-ceskych-horach/index.html", root), "utf8");
  assert.match(html, /<h1[^>]*>O kolik se může zkrátit sněhová sezona v českých horách\?<\/h1>/);
});
