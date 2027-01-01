// Stránka /zacnete-tady/ se čtenářskými cestami přes hotové články.
// Spouští se nad hotovým sestavením v dist/client (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);
const sections = {
  metody: "Metody",
  pozorovani: "Pozorování",
  mechanismy: "Mechanismy",
  projekce: "Projekce",
  dusledky: "Důsledky",
};

const text = (html) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

async function readingPaths() {
  const html = await readFile(new URL("zacnete-tady/index.html", client), "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, "Missing main content on /zacnete-tady/");
  const paths = [...main.matchAll(/<section[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)]
    // Hlavička stránky je také <section>, cesta má navíc seznam kroků.
    .filter(([, , body]) => body.includes("<ol"))
    .map(([, id, body]) => ({
      id,
      title: text(body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? ""),
      intro: text(body.match(/<\/h2><p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ""),
      steps: [...body.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(([, step]) => ({
        label: text(step.match(/^<p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ""),
        href: step.match(/<h3><a href="([^"]+)"/)?.[1] ?? "",
        title: text(step.match(/<h3>([\s\S]*?)<\/h3>/)?.[1] ?? ""),
        about: text(step.match(/<\/h3><p[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ""),
      })),
    }));
  return { html, main, paths };
}

test("the start page offers at least four reading paths with at least four steps each", async () => {
  const { main, paths } = await readingPaths();
  assert.match(main, /<h1>Začněte tady<\/h1>/);
  assert.match(main, /každý článek ale můžete číst i samostatně/, "The page must say that articles stand on their own");
  // Jedna krátká cesta bez metod a šest cest od měření k důsledku. Délky a návaznost v článcích hlídá tests/cesty.test.mjs.
  assert.ok(paths.length >= 4 && paths.length <= 7, "Expected four to seven paths, found " + paths.length);
  assert.equal(new Set(paths.map(({ id }) => id)).size, paths.length, "Path anchors must be unique");

  for (const { id, title, intro, steps } of paths) {
    assert.ok(title, "Path without a title: " + id);
    assert.ok(intro.endsWith(".") && !intro.includes(";"), "Path needs an intro sentence: " + id);
    assert.ok(main.includes('href="#' + id + '"'), "Path missing in the overview: " + id);
    assert.ok(steps.length >= 4, "Path " + id + " has only " + steps.length + " steps");
    assert.equal(new Set(steps.map(({ href }) => href)).size, steps.length, "Repeated article in path " + id);
  }
});

test("every step names its section, links to an existing full article and describes it in one sentence", async () => {
  const { paths } = await readingPaths();
  const covered = new Set();

  for (const { id, steps } of paths) {
    for (const { label, href, title, about } of steps) {
      const [, section, slug] = href.match(/^\/([a-z]+)\/([a-z0-9-]+)\/$/) ?? [];
      assert.ok(section in sections, "Step outside the five article sections in path " + id + ": " + href);
      assert.equal(label, sections[section], "Wrong section label for " + href);
      covered.add(section);
      assert.ok(about.endsWith(".") && !about.includes(";"), "Step needs one sentence about the article: " + href);

      // Název kroku pochází z katalogu, na stránce článku je stejný v nadpisu.
      const article = await readFile(new URL(section + "/" + slug + "/index.html", client), "utf8");
      const articleMain = article.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
      assert.equal(text(articleMain.match(/<h1[^>]*>([\s\S]*?)<\/h1>/)?.[1] ?? ""), title, "Step title differs from the article heading: " + href);
      // Hotový článek má vlastní oddíly, katalogová stránka bez článku jen stručný popis.
      const headings = [...articleMain.matchAll(/<h2[\s>]/g)].length;
      assert.ok(headings >= 4 && articleMain.length > 20000, "Step leads to a page without a full article: " + href);
    }
  }

  assert.deepEqual([...covered].sort(), Object.keys(sections).sort(), "Paths must cover all five article sections");
});

test("the start page is linked from the home directory, the footer and the header beside the section menu", async () => {
  const home = await readFile(new URL("index.html", client), "utf8");
  const directory = home.match(/<section[^>]*aria-labelledby="rozcestnik-nadpis"[\s\S]*?<\/section>/)?.[0] ?? "";
  // První dlaždice rozcestníku, před dlaždicemi sekcí.
  const intro = directory.split('class="path-link"')[0];
  assert.match(intro, /<a[^>]*href="\/zacnete-tady\/"[^>]*>[\s\S]*?<h3>Začněte tady<\/h3>/, "Missing start tile in the home directory");

  const footer = home.match(/<footer class="site-footer">[\s\S]*?<\/footer>/)?.[0] ?? "";
  assert.match(footer, /<a[^>]*href="\/zacnete-tady\/"[^>]*>Začněte tady<\/a>/, "Missing link in the footer");
  const header = home.match(/<header class="site-header">[\s\S]*?<\/header>/)?.[0] ?? "";
  // Odkaz stojí vedle Hledat, mimo osmipoložkový seznam sekcí.
  assert.doesNotMatch(header.match(/<nav[\s\S]*?<\/nav>/)?.[0] ?? "", /zacnete-tady/);
  assert.match(header.replace(/<nav[\s\S]*?<\/nav>/, ""), /<a class="site-start-link" href="\/zacnete-tady\/"[^>]*>Začněte tady<\/a>/);

  const sitemap = await readFile(new URL("sitemap.xml", client), "utf8");
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu/zacnete-tady/</loc>"));
});
