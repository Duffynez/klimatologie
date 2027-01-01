// Stránka /o-projektu/: autor, kontakt a odkaz v patičce.
// Spouští se nad hotovým sestavením v dist/client (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import test from "node:test";
import { readFile } from "./readBuilt.mjs";

const client = new URL("../dist/client/", import.meta.url);

test("the about page names the author and gives a working e-mail link", async () => {
  const html = await readFile(new URL("o-projektu/index.html", client), "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.match(main, /<h1>O projektu<\/h1>/);
  assert.match(main, /Autorem webu je Matouš Brunát\./);
  assert.match(main, /<a href="mailto:mates\.brunat@gmail\.com">mates\.brunat@gmail\.com<\/a>/);
  assert.match(html, /"@type":"AboutPage"/);
  const sitemap = await readFile(new URL("sitemap.xml", client), "utf8");
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu/o-projektu/</loc>"));
});
