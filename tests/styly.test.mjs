// Čitelnost textu článku: odkazy, citace, rozbalovací bloky, tabulky, délka řádku, popisky,
// hlavička a dotykové plochy. Pravidla jsou v app/globals.css, zarovnání číselných sloupců
// dodává app/components/TableAlign.tsx (popis v docs/ARCHITECTURE.md).

import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("app/globals.css", root), "utf8");
const css = source.replace(/\/\*[\s\S]*?\*\//g, "");

async function builtCss() {
  const directory = new URL("dist/client/_next/static/css/", root);
  const files = (await readdir(directory)).filter((name) => name.endsWith(".css"));
  const sheets = await Promise.all(files.map((name) => readFile(new URL(name, directory), "utf8")));
  return sheets.join("\n");
}

// Tělo bloku, který začíná na dané pozici složenou závorkou.
function blockAt(text, open) {
  let depth = 0;
  for (let index = open; index < text.length; index++) {
    if (text[index] === "{") depth++;
    if (text[index] === "}" && --depth === 0) return text.slice(open + 1, index);
  }
  throw new Error("Unclosed block");
}

// Spojená těla všech bloků @media s danou podmínkou.
function media(condition) {
  const found = [];
  let from = 0;
  for (;;) {
    const start = css.indexOf("@media " + condition, from);
    if (start < 0) break;
    const open = css.indexOf("{", start);
    if (css.slice(start + 7, open).trim() === condition) found.push(blockAt(css, open));
    from = open;
  }
  assert.ok(found.length > 0, "Missing @media " + condition);
  return found.join("\n");
}

// Deklarace všech pravidel, jejichž seznam selektorů obsahuje přesně daný selektor.
function declarations(selector, text = css) {
  const found = [];
  for (const match of text.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const selectors = match[1].split(/,(?![^(]*\))/).map((item) => item.trim());
    if (selectors.includes(selector)) found.push(match[2]);
  }
  return found;
}

function value(selector, property, text = css) {
  const values = declarations(selector, text)
    .map((body) => body.match(new RegExp("(?:^|;)\\s*" + property + ":\\s*([^;]+);"))?.[1].trim())
    .filter(Boolean);
  assert.ok(values.length > 0, `No ${property} declared for ${selector}`);
  return values.at(-1);
}

function luminance(hex) {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const [r, g, b] = channels.map((item) => (item <= 0.04045 ? item / 12.92 : ((item + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first, second) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

const rem = (text) => Number(text.match(/^([\d.]+)rem$/)?.[1]);
const px = (text) => Number(text.match(/^([\d.]+)px$/)?.[1]);

test("every link in article text is visible, not only links to the five sections", () => {
  const rule = [...css.matchAll(/\.article-prose a:is\(([^{}]*)\)\s*\{([^{}]*)\}/g)].find((match) => !/:hover|:focus/.test(match[0]));
  assert.ok(rule, "Missing the rule for links in article text");
  assert.match(rule[1], /:not\(\[class\]\)/, "Links without their own class (data files, scripts, anchors) must be covered");
  for (const section of ["metody", "pozorovani", "mechanismy", "projekce", "dusledky"]) {
    assert.ok(rule[1].includes(`[href^="/${section}/"]`), "Links to /" + section + "/ must stay covered");
  }
  assert.match(rule[2], /color:\s*var\(--sea\)/);
  assert.match(rule[2], /text-decoration:\s*underline/);
});

test("both kinds of collapsible block share one look", () => {
  const box = declarations(".article-details");
  assert.ok(box.length > 0, ".article-details must have a style");
  assert.deepEqual(box, declarations(".method-details").slice(0, box.length), "Both classes must share the same rule");
  assert.match(box[0], /border:\s*1px solid var\(--line\)/);
  const summary = declarations(":is(.method-details, .article-details) > summary")[0];
  assert.ok(summary, "Missing the shared summary rule");
  assert.match(summary, /cursor:\s*pointer/);
  assert.match(summary, /font-weight:\s*700/);
});

test("citations use the regular weight, one colour and an underline", () => {
  assert.notEqual(value(".article-reference", "font-weight"), "800");
  assert.match(value(".article-reference", "text-decoration"), /underline/);
  const colour = value(".article-reference", "color");
  assert.equal(colour, "var(--source-science)");
  for (const kind of ["book", "politics", "organization"]) {
    assert.equal(value(".article-reference--" + kind, "color"), colour, kind + " citations must share the colour");
  }
});

test("the citation colour reaches 4.5 : 1 on page and card backgrounds in both themes", () => {
  const light = css.match(/:root,[^{}]*\{([^}]*)\}/)[1];
  const darkStart = css.indexOf("@media screen and (prefers-color-scheme: dark)");
  const darkBlock = blockAt(css, css.indexOf("{", darkStart));
  const dark = blockAt(darkBlock, darkBlock.indexOf("{", darkBlock.indexOf(":root")));
  for (const [name, palette] of [["light", light], ["dark", dark]]) {
    const hex = (variable) => palette.match(new RegExp("--" + variable + ":\\s*(#[0-9a-fA-F]{6})"))[1];
    for (const background of ["paper", "white", "paper-tint", "surface-inset"]) {
      const ratio = contrast(hex("source-science"), hex(background));
      assert.ok(ratio >= 4.5, `${name}: --source-science on --${background} has contrast ${ratio.toFixed(2)}`);
    }
  }
});

test("table cells are left-aligned by default and only marked numeric columns go right", async () => {
  assert.equal(value(".method-data-output td", "text-align"), "left");
  assert.equal(value('.method-data-output :is(th, td)[data-align="right"]', "text-align"), "right");
  const firstColumn = css.indexOf(".method-data-output th:first-child");
  const marked = css.indexOf('.method-data-output :is(th, td)[data-align="right"]');
  assert.ok(marked > firstColumn, "The marked-column rule must follow the first-column rule");

  const projection = await readFile(new URL("app/components/ProjectionFigure.module.css", root), "utf8");
  assert.match(projection, /\.table :is\(th, td\)\[data-align="right"\]\s*\{\s*text-align:\s*right/);

  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");
  assert.match(layout, /import \{ TableAlign \} from "\.\/components\/TableAlign";/);
  assert.match(layout, /<TableAlign \/>/);
  const component = await readFile(new URL("app/components/TableAlign.tsx", root), "utf8");
  assert.match(component, /^"use client";/);
  assert.ok(component.includes('"data-align"'), "TableAlign must set data-align");

  const built = /\[data-align="?right"?\][^{}]*\{[^}]*text-align:right/.test(await builtCss());
  assert.ok(built, "The built stylesheet must keep the rule for marked columns");
});

test("a column is numeric only when every filled cell is a number", async () => {
  const moduleText = await readFile(new URL("app/components/tableAlign.ts", root), "utf8");
  const { isNumericColumn, isNumericText, rightAlignedColumns } = await import(
    "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(moduleText)).toString("base64")
  );

  for (const text of [
    "81", "62,6", "1 850", "1\u00a0244 ± 141", "−0,3 až 0,5 °C", "12,4 mm", "+0,04 ± 0,04", "2,5(2,0–3,3)",
    "39,8 (34,8–44,2)", "−4 238,98 Gt", "9,724 W/(m²·sr·µm)", "180 ± 12 Gt za rok", "1995–2014", "asi −33 %",
    "36 %", "11. 5.", "1,3krát více",
  ]) {
    assert.ok(isNumericText(text), text + " must count as a number");
  }
  for (const text of [
    "", "Praha", "Sedm velkých povodní podle úředního přehledu", "Škody v cenách roku 2024",
    "68 proti 150 mld. Kč (140 až 177 podle cenového indexu)", "5. až 95. percentil váženého souboru",
    "27 modelů CMIP5, velmi vysoké emise (RCP8.5)", "−29 % a −68 %", "90. léta 20. století",
    "1980–2005, 131 dní", "Průměr −0,07 °C, −0,36 až +0,29 °C",
  ]) {
    assert.ok(!isNumericText(text), text + " must count as text");
  }

  assert.ok(isNumericColumn(["60", "16", "9"]));
  assert.ok(isNumericColumn(["26 ± 6 %", "neuvádí se", "–", ""]), "Placeholders for a missing value do not break a numeric column");
  assert.ok(!isNumericColumn(["−40 %", "Průtok v mnoha povodích beze změny"]), "One sentence makes the column text");
  assert.ok(!isNumericColumn(["", "–"]), "A column without any number is not numeric");

  // Číselná tabulka s názvy řádků a sloupcem zdrojů: čísla vpravo, text vlevo.
  assert.deepEqual(
    rightAlignedColumns([["Praha", "Brno"], ["34,2", "20,0"], ["3,8 %", "2,0 %"], ["úřední přehled", "vlastní přepočet"]], true),
    [false, true, true, false],
  );
  // Srovnávací tabulka s větami: osamělý sloupec roků zůstává vlevo jako ostatní.
  assert.deepEqual(
    rightAlignedColumns([["Garner a kol.", "Kopp a kol."], ["2150", "2100"], ["68 (46 až 101), medián", "o 6 více"], ["Medián a percentily", "Rozdíl mediánů"], ["výpočet", "dotazník"]], true),
    [false, false, false, false, false],
  );
  // Číselný první sloupec bez názvů řádků se zarovná také.
  assert.deepEqual(rightAlignedColumns([["3,500 ml", "4,000 ml"], ["186,07 mV", "206,17 mV"]], false), [true, true]);
});

test("wide screens set article text at 18px with a capped line, tablets cap the line too", () => {
  const wide = media("(min-width: 1001px)");
  assert.equal(value(".article-prose", "font-size", wide), "1.125rem");
  const wideCap = px(value(":where(.article-prose) :where(p, li)", "max-width", wide));
  assert.ok(wideCap >= 640 && wideCap <= 740, "Text line on wide screens must stay near 85 characters");
  assert.ok(
    declarations(":where(.article-prose) :where(figure, table, [class*=\"tableScroll\"], .light-island, .article-source-groups, .article-sources, .article-reference-groups)", wide)
      .some((body) => /font-size:\s*1rem/.test(body)),
    "Figures and tables must keep their size",
  );

  const tablet = media("(min-width: 621px) and (max-width: 1000px)");
  const tabletCap = px(value(":where(.article-prose) :where(p, li)", "max-width", tablet));
  assert.ok(tabletCap >= 620 && tabletCap <= 700, "Text line on tablets must be capped near 680px");
  assert.equal(value(".article-prose", "max-width"), "770px", "Figures and tables keep the 770px column");
});

test("third-level headings in article text are bold", () => {
  assert.equal(value(".article-prose h3:not([class])", "font-weight"), "700");
  assert.ok(rem(value(".article-prose h3:not([class])", "font-size")) >= 1.28);
});

test("figure captions are at least 15px in the text colour and their links match the caption", () => {
  for (const selector of [".article-figure figcaption", ".method-data-output figcaption"]) {
    assert.ok(rem(value(selector, "font-size")) * 16 >= 15, selector + " must be at least 15px");
    assert.equal(value(selector, "color"), "var(--ink)");
  }
  const link = ".article-prose :is(p, li, figcaption, td) > a.text-link";
  assert.equal(value(link, "font-size"), "inherit");
  assert.equal(value(link, "font-weight"), "inherit");
  assert.match(value(link, "text-decoration"), /underline/);
});

test("the header does not stick in a low window", () => {
  assert.match(value(".site-header", "position", media("(max-height: 500px)")), /static/);
});

test("phones get touch-sized links and a shorter lead above the article text", () => {
  const phone = media("(max-width: 620px)");
  assert.ok(px(value(".catalog-back-link", "min-height", phone)) >= 44);
  // Štítek má písmo 12 px a řádek asi 14 px, s výplní 15 px nahoře i dole je plocha vysoká 44 px.
  assert.ok(px(value(".page-lead .eyebrow a", "padding-block", phone)) >= 15);
  const citations = declarations(".article-reference", phone).find((body) => /padding-block/.test(body));
  assert.ok(citations, "Citations need vertical padding on phones");
  // Písmo 16 px: řádkový prvek je vysoký asi 17 px, výplň ho musí zvednout aspoň na 24 px.
  const padding = Number(citations.match(/padding-block:\s*([\d.]+)em/)[1]);
  assert.ok(17 + 2 * padding * 16 >= 24, "Citation touch height must reach 24px");

  assert.ok(px(value(".page-shell", "padding-top", phone)) <= 20);
  assert.ok(px(value(".page-lead", "padding-bottom", phone)) <= 20);
  assert.ok(px(value(".article-layout", "margin-top", phone)) <= 36);
});
