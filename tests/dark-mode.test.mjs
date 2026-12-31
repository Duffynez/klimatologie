import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const stripComments = (text) => text.replace(/\/\*[\s\S]*?\*\//g, "");
const globals = stripComments(await readFile(new URL("app/globals.css", root), "utf8"));

const DARK_QUERY = "@media screen and (prefers-color-scheme: dark)";
const COLOR = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g;

// Vrátí tělo bloku, který začíná na dané pozici složenou závorkou, a pozici za jeho koncem.
function blockAt(text, open) {
  let depth = 0;
  for (let index = open; index < text.length; index++) {
    if (text[index] === "{") depth++;
    if (text[index] === "}" && --depth === 0) return { body: text.slice(open + 1, index), end: index + 1 };
  }
  throw new Error("Unclosed block");
}

function darkBlock() {
  const start = globals.indexOf(DARK_QUERY);
  assert.ok(start >= 0, "globals.css must contain " + DARK_QUERY);
  const block = blockAt(globals, globals.indexOf("{", start));
  return { start, ...block };
}

function lightPaletteRule() {
  const match = globals.match(/:root,[^{}]*\{/);
  assert.ok(match, "Missing the light palette rule that starts with :root,");
  const open = match.index + match[0].length - 1;
  const selectors = match[0].slice(0, -1).split(",").map((item) => item.trim());
  return { selectors, start: match.index, ...blockAt(globals, open) };
}

function variables(body) {
  return Object.fromEntries([...body.matchAll(/(--[a-z0-9-]+):\s*([^;]+);/g)].map((match) => [match[1], match[2].trim()]));
}

function darkPalette() {
  const dark = darkBlock().body;
  return variables(blockAt(dark, dark.indexOf("{", dark.indexOf(":root"))).body);
}

function luminance(hex) {
  const channels = [1, 3, 5].map((index) => parseInt(hex.slice(index, index + 2), 16) / 255);
  const [r, g, b] = channels.map((value) => (value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

function contrast(first, second) {
  const [light, dark] = [luminance(first), luminance(second)].sort((a, b) => b - a);
  return (light + 0.05) / (dark + 0.05);
}

async function cssFiles(directory = new URL("app/", root), prefix = "app/") {
  const found = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    if (entry.isDirectory()) found.push(...(await cssFiles(new URL(entry.name + "/", directory), prefix + entry.name + "/")));
    else if (entry.name.endsWith(".css")) found.push(prefix + entry.name);
  }
  return found.sort();
}

test("the dark set is switched on in exactly one place", async () => {
  assert.equal(globals.split("prefers-color-scheme").length - 1, 1, "globals.css must mention prefers-color-scheme once");
  for (const file of await cssFiles()) {
    if (file === "app/globals.css") continue;
    const text = await readFile(new URL(file, root), "utf8");
    assert.doesNotMatch(text, /prefers-color-scheme/, file + " must take dark colours from the variables in globals.css");
  }
  assert.match(lightPaletteRule().body, /color-scheme:\s*light;/);
  assert.match(darkBlock().body, /:root\s*\{\s*color-scheme:\s*dark;/);
});

test("the dark set is not used for print", () => {
  assert.ok(globals.includes(DARK_QUERY), "The dark block must be limited to screen");
});

test("every colour variable of the light palette has a dark value", () => {
  const light = variables(lightPaletteRule().body);
  const dark = darkPalette();
  const colourNames = Object.keys(light).filter((name) => /^(#|rgb|hsl)/.test(light[name]));
  assert.ok(colourNames.length >= 30, "The light palette looks incomplete");
  for (const name of colourNames) assert.ok(dark[name], name + " has no value in the dark set");
  for (const name of Object.keys(dark)) assert.ok(light[name], name + " is defined only in the dark set");
});

test("text colours of the dark set reach 4.5 : 1 on every layout background", () => {
  const dark = darkPalette();
  const check = (foreground, background) => {
    for (const name of [foreground, background]) assert.match(dark[name] ?? "", /^#[0-9a-fA-F]{6}$/, name + " must be a six-digit colour");
    const ratio = contrast(dark[foreground], dark[background]);
    assert.ok(ratio >= 4.5, foreground + " on " + background + " has contrast " + ratio.toFixed(2) + " in the dark set");
  };
  const text = ["--ink", "--muted", "--sea", "--sea-dark", "--coral", "--source-science", "--source-book", "--source-politics", "--source-organization"];
  for (const background of ["--paper", "--white", "--paper-tint", "--surface-inset", "--surface-selected", "--field"]) {
    for (const foreground of text) check(foreground, background);
  }
  for (const category of ["observations", "methods", "mechanisms", "politics", "culture"]) {
    const accent = "--history-" + category;
    for (const background of ["--paper", "--white", accent + "-surface"]) check(accent, background);
    for (const foreground of ["--ink", "--muted", "--sea", "--source-science", "--history-book", "--history-politics", "--source-organization"]) check(foreground, accent + "-surface");
    check("--on-accent", accent);
  }
  for (const accent of ["--sea", "--source-science", "--source-book", "--source-politics", "--source-organization"]) check("--on-accent", accent);
  check("--on-band", "--band");
  check("--on-band-muted", "--band");
});

test("figures stay on a light card in the dark set", () => {
  const { selectors } = lightPaletteRule();
  for (const selector of [":root", ".light-island", ".article-figure__media", ".article-prose img"]) {
    assert.ok(selectors.includes(selector), selector + " must receive the light palette");
  }
  const dark = darkBlock().body;
  assert.match(dark, /\.article-figure__media,[^{}]*\{[^{}]*background-color:\s*#ffffff;/);
  assert.match(dark, /\.light-island\s*\{[^{}]*background-color:\s*var\(--white\);[^{}]*color:\s*var\(--ink\);/);
});

test("the browser bar colour follows the page background in both sets", async () => {
  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");
  const light = variables(lightPaletteRule().body)["--paper"];
  const dark = darkPalette()["--paper"];
  assert.ok(layout.includes('{ media: "(prefers-color-scheme: light)", color: "' + light + '" }'), "theme-color for light must equal --paper");
  assert.ok(layout.includes('{ media: "(prefers-color-scheme: dark)", color: "' + dark + '" }'), "theme-color for dark must equal --paper");
});

// Pevné barvy mimo paletu. Nová barva rozvržení patří do proměnné v globals.css se světlou i tmavou hodnotou.
// Kresba s pevnými barvami musí být světlým ostrovem (viz docs/ARCHITECTURE.md, oddíl 10) a dostat tu řádek.
const fixedColourBudget = {
  // Interaktivní pomůcky: celý rámec pomůcky je světlý ostrov (InteractiveAid.tsx), barvy štítků a kresby se nemění.
  "app/components/InteractiveAid.module.css": 6,
  "app/components/GreenhouseRadiationAid.module.css": 2,
  "app/components/InternalVariabilityAid.module.css": 3,
  // Kresba krajiny na úvodu: scéna a detail mají vlastní světlý podklad.
  "app/components/ObservationLandscape.module.css": 39,
  // Barvy čtyř hodnocení hypotéz (jen horní linka dlaždice).
  "app/components/HypothesisDiagram.module.css": 4,
  // Zvýrazněná buňka tabulky se světlým podkladem a tmavým textem, plus průhledný nádech nadpisu.
  "app/components/HeatWaveMechanismsArticle.module.css": 3,
  // Průhledný zelenomodrý nádech pod nadpisem zkoušky nebo hlavičkou tabulky; text bere barvu z --ink.
  "app/components/AlbedoFeedbackArticle.module.css": 1,
  "app/components/AnthropogenicAerosolsArticle.module.css": 1,
  "app/components/CarbonDioxideOriginArticle.module.css": 1,
  "app/components/CloudFeedbackArticle.module.css": 1,
  "app/components/EarthEnergyBalanceArticle.module.css": 1,
  "app/components/GlacierMechanismsArticle.module.css": 2,
  "app/components/GreenhouseRadiationArticle.module.css": 1,
  "app/components/HypothesisStory.module.css": 1,
  "app/components/IceSheetMechanismsArticle.module.css": 2,
  "app/components/InternalVariabilityArticle.module.css": 1,
  "app/components/OceanAcidificationMechanismArticle.module.css": 1,
  "app/components/OceanHeatTransportArticle.module.css": 1,
  "app/components/OzoneStratosphereArticle.module.css": 1,
  "app/components/PermafrostMechanismsArticle.module.css": 1,
  "app/components/PhenologyMechanismsArticle.module.css": 1,
  "app/components/PrecipitationMechanismsArticle.module.css": 1,
  "app/components/SeaIceMechanismsArticle.module.css": 2,
  "app/components/SeaLevelBudgetArticle.module.css": 1,
  "app/components/SnowCoverMechanismsArticle.module.css": 2,
  "app/components/SolarVariabilityArticle.module.css": 1,
  "app/components/ThermalExpansionArticle.module.css": 1,
  "app/components/VolcanicAerosolsArticle.module.css": 1,
  "app/components/WaterVapourFeedbackArticle.module.css": 1,
};

test("fixed colours do not spread outside the palette", async () => {
  for (const file of await cssFiles()) {
    if (file === "app/globals.css") continue;
    const text = stripComments(await readFile(new URL(file, root), "utf8"));
    const count = (text.match(COLOR) ?? []).length;
    const allowed = fixedColourBudget[file] ?? 0;
    assert.ok(
      count <= allowed,
      file + " has " + count + " fixed colours, allowed " + allowed + ". Use a palette variable from app/globals.css, or make the drawing a light island.",
    );
  }
  // V globals.css smějí pevné barvy stát jen v obou sadách palety a v pravidlech tmavého bloku.
  const palette = lightPaletteRule();
  const dark = darkBlock();
  const rest = globals.slice(0, palette.start) + globals.slice(palette.end, dark.start) + globals.slice(dark.end);
  const outside = rest.match(COLOR) ?? [];
  // Žluté tlačítko: tmavý text a světlejší žlutá po najetí platí v obou sadách.
  assert.ok(outside.length <= 2, "globals.css has fixed colours outside the palette: " + outside.join(", "));
});
