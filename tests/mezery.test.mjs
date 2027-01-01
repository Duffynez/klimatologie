import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { tieSource, tieText } from "../scripts/tie-text.mjs";

const shown = (text) => tieText(text).replaceAll("\u00a0", "_");

test("numbers stay with units, signs and digit groups, one-letter words with the next word", () => {
  assert.equal(shown("o 1,5 °C, 30 cm a 12 %"), "o_1,5_°C, 30_cm a_12_%");
  assert.equal(shown("20 924 stanic"), "20_924 stanic");
  assert.equal(shown("1,2 ± 0,3 W/m²"), "1,2_±_0,3_W/m²");
  assert.equal(shown("v\n      letech 1985 120 stanic"), "v_letech 1985 120 stanic");
  assert.equal(shown("5 cest a 3 kmeny"), "5 cest a_3 kmeny");
});

test("only the text between tags changes", () => {
  const source = 'const a = "5 cm"; export const B = () => <p title="5 cm">výška 5 cm</p>;';
  assert.equal(tieSource(source, "b.tsx"), source.replace("výška 5 cm", "výška 5\u00a0cm"));
});

test("the built articles contain the ties", () => {
  const html = readFileSync(new URL("../dist/client/pozorovani/gmst/index.html", import.meta.url), "utf8");
  // Popisky v bloku Kam dál pocházejí z katalogu, ne z textu článku.
  const text = html.slice(html.indexOf('<article class="article-layout"'), html.indexOf('id="kam-dal"')).replace(/<[^>]+>/g, "|");
  assert.ok((text.match(/\u00a0/g) ?? []).length > 50);
  assert.doesNotMatch(text, /\d (?:°C|cm|km)(?![\p{L}])/u);
});
