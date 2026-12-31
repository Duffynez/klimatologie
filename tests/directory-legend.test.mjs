import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

// Značka „Hotový článek“ stála u všech dlaždic Projekcí, takže nic nerozlišovala.
// Rozcestníky ji proto nezobrazují. Příznak projectionArticleSlugs dál řídí stránku tématu.
test("topic directories carry no finished-article marker or legend", async () => {
  const pages = [
    "projekce/index.html",
    "projekce/uzemi/svet/index.html",
    "projekce/uzemi/regiony/index.html",
    "projekce/uzemi/cesko/index.html",
    "metody/index.html",
  ];
  for (const page of pages) {
    const html = await readFile(new URL(`dist/client/${page}`, root), "utf8");
    assert.match(html, /class="method-tile"/, page);
    assert.doesNotMatch(html, /projection-done|projection-legend/, page);
    assert.doesNotMatch(html, /Hotový článek/, page);
  }

  const css = await readFile(new URL("app/globals.css", root), "utf8");
  assert.doesNotMatch(css, /\.projection-done|\.projection-legend|--done\b/);
});
