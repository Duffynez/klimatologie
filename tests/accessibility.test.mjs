import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const page = (route) => readFile(new URL("dist/client" + route + "/index.html", root), "utf8");

async function builtCss() {
  const directory = new URL("dist/client/_next/static/css/", root);
  const files = (await readdir(directory)).filter((name) => name.endsWith(".css"));
  const sheets = await Promise.all(files.map((name) => readFile(new URL(name, directory), "utf8")));
  return sheets.join("\n");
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

test("the skip link is the first link of every page and leads to the main content", async () => {
  for (const route of ["", "/pozorovani", "/historie", "/zdroje", "/mechanismy/energeticka-bilance-zeme"]) {
    const html = await page(route);
    const body = html.slice(html.indexOf("<body"));
    const firstLink = body.match(/<a\b[^>]*>[\s\S]*?<\/a>/)?.[0];
    assert.ok(firstLink, "No link on " + (route || "/"));
    assert.match(firstLink, /class="skip-link"/, "The skip link must come first on " + (route || "/"));
    assert.match(firstLink, />Přeskočit na obsah<\/a>$/);
    const target = firstLink.match(/href="#([^"]+)"/)?.[1];
    assert.ok(target, "The skip link must point to an anchor");
    const main = [...html.matchAll(/<main\b[^>]*>/g)];
    assert.equal(main.length, 1, "Exactly one main landmark on " + (route || "/"));
    assert.match(main[0][0], new RegExp('\\bid="' + target + '"'), "The skip link target must be the main landmark");
    assert.match(main[0][0], /tabindex="-1"/i, "The main landmark must accept focus from the skip link");
    assert.equal(html.split('id="' + target + '"').length - 1, 1, "The target id must be unique on " + (route || "/"));
  }
  const notFound = await readFile(new URL("dist/client/404.html", root), "utf8");
  assert.match(notFound, /<a class="skip-link" href="#obsah">/);
  assert.match(notFound, /<main\b[^>]*id="obsah"/);
});

test("the skip link is hidden until it receives focus", async () => {
  const source = await readFile(new URL("app/globals.css", root), "utf8");
  assert.match(source, /\.skip-link\s*\{[^}]*transform:\s*translateY\(-200%\)/);
  assert.match(source, /\.skip-link:focus\s*\{[^}]*transform:\s*none/);
  assert.match(await builtCss(), /\.skip-link:focus\s*\{/);
});

test("reduced motion turns off smooth scrolling and shortens transitions", async () => {
  const source = await readFile(new URL("app/globals.css", root), "utf8");
  const block = source.match(/@media \(prefers-reduced-motion: reduce\)\s*\{([\s\S]*?)\n\}/)?.[1];
  assert.ok(block, "Missing prefers-reduced-motion rule");
  assert.match(block, /html\s*\{\s*scroll-behavior:\s*auto;/);
  assert.match(block, /transition-duration:\s*0\.01ms\s*!important/);
  assert.match(block, /animation-duration:\s*0\.01ms\s*!important/);
  assert.match(await builtCss(), /@media\s*\(prefers-reduced-motion:\s*reduce\)/);
});

test("accent colours used for small text reach 4.5 : 1 on the page and card backgrounds", async () => {
  const source = await readFile(new URL("app/globals.css", root), "utf8");
  const value = (name) => {
    const hex = source.match(new RegExp("--" + name + ":\\s*(#[0-9a-fA-F]{6});"))?.[1];
    assert.ok(hex, "Missing six-digit colour --" + name);
    return hex;
  };
  for (const name of ["coral", "source-book", "source-politics", "source-science", "source-organization", "muted"]) {
    for (const background of ["paper", "white"]) {
      const ratio = contrast(value(name), value(background));
      assert.ok(ratio >= 4.5, "--" + name + " on --" + background + " has contrast " + ratio.toFixed(2));
    }
  }
});

test("the brand link is named by its visible text", async () => {
  const html = await page("");
  const brand = html.match(/<a\b[^>]*class="brand"[^>]*>[\s\S]*?<\/a>/)?.[0];
  assert.ok(brand, "Missing brand link");
  assert.doesNotMatch(brand, /aria-label=/);
  assert.match(brand, /<span class="brand__mark" aria-hidden="true">K<\/span><span>Klimatologie\.eu<\/span>/);
});

test("history filters and hypothesis buttons carry no label that differs from their text", async () => {
  const history = await page("/historie");
  const controls = history.match(/id="history-filter-controls"[\s\S]*?<\/fieldset>\s*<\/div>/)?.[0] ?? history;
  for (const control of controls.matchAll(/<(?:button|input)\b[^>]*data-history-(?:branch|category|importance-option)=[^>]*>/g)) {
    assert.doesNotMatch(control[0], /aria-label=/, control[0]);
  }
  const article = await page("/mechanismy/energeticka-bilance-zeme");
  const collapse = [...article.matchAll(/<button\b[^>]*>Sbalit hypotézu[\s\S]*?<\/button>/g)];
  assert.ok(collapse.length > 0, "Missing collapse buttons");
  for (const button of collapse) assert.doesNotMatch(button[0], /aria-label=/);
});

test("region landmarks in mechanism articles have unique names", async () => {
  const directory = new URL("dist/client/mechanismy/", root);
  const entries = await readdir(directory, { withFileTypes: true });
  const slugs = entries.filter((entry) => entry.isDirectory()).map((entry) => entry.name);
  assert.ok(slugs.length >= 20);
  for (const slug of slugs) {
    const html = await page("/mechanismy/" + slug);
    const names = [...html.matchAll(/<[a-z]+\b[^>]*role="region"[^>]*>/g)].map((match) => {
      const name = match[0].match(/aria-label="([^"]*)"/)?.[1];
      assert.ok(name, "Region without a name in " + slug + ": " + match[0].slice(0, 120));
      return name;
    });
    assert.equal(new Set(names).size, names.length, "Repeated region name in " + slug + ": " + names.join(" | "));
  }
});

test("the silent temperature animation has a poster and says it has no sound", async () => {
  const html = await page("/pozorovani/gmst");
  const video = html.match(/<video\b[^>]*>/)?.[0];
  assert.ok(video, "Missing video");
  assert.match(video, /\bmuted\b/);
  assert.match(video, /aria-label="[^"]*bez zvuku"/);
  const poster = video.match(/poster="([^"]+)"/)?.[1];
  assert.ok(poster, "Missing poster");
  await readFile(new URL("dist/client" + poster, root));
});
