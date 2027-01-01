// Stránka /o-projektu/: autor, kontakt a odkaz v patičce.
// Spouští se nad hotovým sestavením v dist/client (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import { readFile } from "./readBuilt.mjs";

const client = new URL("../dist/client/", import.meta.url);

test("the about page names the author and gives a working e-mail link", async () => {
  const html = await readFile(new URL("o-projektu/index.html", client), "utf8");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  assert.match(main, /<h1>O projektu<\/h1>/);
  assert.match(main, /<p[^>]*>Hlavní autor: Matouš Brunát<\/p>/);
  assert.match(main, /<a href="mailto:mates\.brunat@gmail\.com">mates\.brunat@gmail\.com<\/a>/);
  assert.match(html, /"@type":"AboutPage"/);
  const sitemap = await readFile(new URL("sitemap.xml", client), "utf8");
  assert.ok(sitemap.includes("<loc>https://klimatologie.eu/o-projektu/</loc>"));
});

test("the account number, the IBAN and the QR payment belong to the same account", async () => {
  const html = (await readFile(new URL("o-projektu/index.html", client), "utf8")).replaceAll("\u00a0", " ");
  const main = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";
  const [, number, bank] = main.match(/<dd>(\d+)\/(\d{4})<\/dd>/) ?? [];
  const iban = main.match(/<dd>(CZ[\d ]+)<\/dd>/)?.[1].replaceAll(" ", "");
  assert.equal(iban?.slice(4), bank + number.padStart(16, "0"));
  assert.equal(BigInt(iban.slice(4) + "1235" + iban.slice(2, 4)) % 97n, 1n, "Wrong IBAN check digits");
  // Obsah kódu byl při vytvoření dekódován a porovnán s účtem. Otisk hlídá, že se soubor od té doby nezměnil.
  const code = await readFile(new URL("media/o-projektu/qr-platba.svg", client), "utf8");
  assert.equal(createHash("sha256").update(code.trim()).digest("hex"), "81a42099dab73253a8a3e2945de34024eb086e181199aa4b62e2ca177482f091");
});
