import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "./readBuilt.mjs";

// Společná podoba článků o mechanismech: shrnutí, oddíl zdrojů, schémata a přehled hypotéz.

const root = new URL("../", import.meta.url);
const catalogue = await readFile(new URL("app/data/mechanisms.ts", root), "utf8");
const slugs = [...catalogue.matchAll(/^ {4}slug: "([^"]+)"/gm)].map((match) => match[1]);

const articles = await Promise.all(slugs.map(async (slug) => {
  const html = await readFile(new URL(`dist/client/mechanismy/${slug}/index.html`, root), "utf8");
  return { slug, body: html.match(/<article class="article-layout">([\s\S]*?)<\/article>/)?.[1] ?? "" };
}));

const textOf = (html) => html.replace(/<!--[\s\S]*?-->/g, "").replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

test("every mechanism has one Shrnutí above a box without an inner heading, followed by Zdroje a data", () => {
  assert.ok(articles.length >= 23, "Published mechanisms must not disappear: " + articles.length);
  for (const { slug, body } of articles) {
    assert.equal(body.split('<h2 id="shrnuti">Shrnutí</h2>').length - 1, 1, slug);
    assert.equal(body.split('<h2 id="prameny">Zdroje a data</h2>').length - 1, 1, slug);
    const summary = body.slice(body.indexOf('<h2 id="shrnuti">') + 30, body.indexOf('<h2 id="prameny">'));
    assert.match(summary, /class="method-conclusion"/, slug);
    assert.doesNotMatch(summary, /<h[2-6]\b/, `No second heading in the summary of ${slug}`);
  }
});

test("the full file list stands once in the sources and covers every file linked from captions", () => {
  for (const { slug, body } of articles) {
    assert.equal((body.match(/class="file-list"/g) ?? []).length, 1, slug);
    const sources = body.slice(body.indexOf('<h2 id="prameny">'));
    for (const [, line] of body.matchAll(/<span class="figure-files">([\s\S]*?)<\/span>/g)) {
      for (const [, href] of line.matchAll(/href="([^"]+)"/g)) {
        assert.ok(sources.includes(`href="${href}"`), `${slug}: ${href} is missing in the file list`);
      }
    }
  }
});

test("schemas carry no manual scrolling advice", () => {
  for (const { slug, body } of articles) {
    assert.doesNotMatch(textOf(body), /posouvat do stran|Otevřít v plné velikosti/, slug);
  }
});

test("citations belong to the sentence and share one pair of parentheses", () => {
  for (const { slug, body } of articles) {
    const prose = body.slice(0, body.indexOf('<h2 id="prameny">')).replace(/<figure\b[^>]*data-interactive-aid[\s\S]*?<\/figure>/g, "");
    const after = [...prose.matchAll(/[\p{L}\d%°]{3,}\.\s*<a class="article-reference[^>]*>\s*\([^<]*<\/a>/gu)].map((match) => textOf(match[0]));
    assert.deepEqual(after, [], slug);
    assert.doesNotMatch(prose, /\)<\/a>\s*<a class="article-reference[^>]*>\s*\(/, slug);
  }
});

test("the overview puts today's verdict right under the name and uses the article's own label", () => {
  for (const { slug, body } of articles) {
    const overview = body.slice(0, body.indexOf("data-hypothesis-story="));
    if (!overview.includes("<dt>Dnešní hodnocení</dt>")) continue;
    for (const branch of overview.split("<dt>Dnešní hodnocení</dt>").slice(1)) {
      assert.match(branch, /<summary>Předpověď, test a výsledek<\/summary>[\s\S]*<dt>Rozlišující předpověď<\/dt>[\s\S]*<dt>Výsledek testů<\/dt>/, slug);
    }
  }
  const labels = (slug) => textOf(articles.find((article) => article.slug === slug).body);
  assert.match(labels("termodynamika-a-dynamika-srazek"), /Proces 1/);
  assert.match(labels("bilance-globalni-hladiny-more"), /Příspěvek 1/);
  assert.match(labels("oblaka-a-jejich-klimaticke-zpetne-vazby"), /Změna oblaků 1/);
  assert.match(labels("radiacni-pusobeni-sklenikovych-plynu"), /Hypotéza 1/);
});
