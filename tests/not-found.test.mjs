import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const sections = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky", "historie", "zdroje"];

test("404.html is a full page in the site design that works at any URL depth", async () => {
  const html = await readFile(new URL("dist/client/404.html", root), "utf8");
  assert.ok(html.length > 5000, "404.html must not be the bare Not Found text");
  assert.match(html, /<html lang="cs">/);
  assert.match(html, /<header class="site-header">/);
  assert.match(html, /<footer class="site-footer">/);
  assert.match(html, /<h1>Stránka nenalezena<\/h1>/);
  assert.match(html, /<meta (?:content="noindex" name="robots"|name="robots" content="noindex")\/>/);

  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1];
  assert.ok(main, "404.html must have main content");
  assert.match(main, /href="\/"/, "Missing link to the home page");
  assert.match(main, /<a href="\/hledat\/">hledání<\/a>/, "Missing link to the search page");
  // Otázka a věta každé sekce jsou ze společného seznamu, stejné jako v rozcestníku na úvodu.
  const home = await readFile(new URL("dist/client/index.html", root), "utf8");
  for (const section of sections) {
    const card = main.match(new RegExp('<a[^>]+href="/' + section + '/"[^>]*>([\\s\\S]*?)</a>'))?.[1];
    assert.ok(card, "Missing section link " + section);
    const parts = card.match(/^<p[^>]*>([^<]+)<\/p><h2>([^<]+\?)<\/h2><p>([^<]+\.)<\/p>/);
    assert.ok(parts, "Section card needs a name, a question and one sentence: " + section);
    const tile = home.match(new RegExp('<a[^>]*class="path-link"[^>]*href="/' + section + '/"[^>]*>([\\s\\S]*?)</a>'))?.[1] ?? "";
    assert.ok(tile.includes("<h3>" + parts[2] + "</h3><p>" + parts[3] + "</p>"), "Home directory must describe the section in the same words: " + section);
    assert.doesNotMatch(card, /;/);
    await access(new URL("dist/client/" + section + "/index.html", root));
  }

  // GitHub Pages serves this file at arbitrary depth, so every local URL must be root-relative.
  const urls = [...html.matchAll(/<(?:link|script|a|img)\b[^>]*?\s(?:href|src)="([^"]+)"/g)].map(match => match[1]);
  assert.ok(urls.length > 10);
  for (const url of urls) assert.match(url, /^(\/(?!\/)|https:\/\/|#)/, "Relative URL in 404.html: " + url);
  const assets = urls.filter(url => url.startsWith("/_next/static/"));
  assert.ok(assets.some(url => url.endsWith(".css")), "404.html must link the stylesheet");
  assert.ok(assets.some(url => url.endsWith(".js")), "404.html must load scripts for hydration");
  for (const asset of new Set(assets)) await access(new URL("dist/client" + asset, root));
});

test("the 404 page is not a public address", async () => {
  const sitemap = await readFile(new URL("dist/client/sitemap.xml", root), "utf8");
  assert.doesNotMatch(sitemap, /404|not-found/);
});
