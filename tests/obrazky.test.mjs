import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import test from "node:test";

// Prohlížeč obrázků, značka lupy, schémata bez vodorovného posunu, ztlumení v tmavém režimu
// a menší kopie obrázků. Popis řešení: docs/ARCHITECTURE.md, oddíly Široký obsah na telefonu
// a Zmenšené kopie obrázků.

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);
const read = (path) => readFile(new URL(path, root), "utf8");
const compact = (css) => css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};,>])\s*/g, "$1").replace(/:\s+/g, ":");

async function builtCss() {
  const directory = new URL("_next/static/css/", client);
  const files = (await readdir(directory)).filter((name) => name.endsWith(".css"));
  return compact((await Promise.all(files.map((name) => readFile(new URL(name, directory), "utf8")))).join("\n"));
}

async function articlePages() {
  const pages = [];
  for (const section of ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"]) {
    const directory = new URL(`${section}/`, client);
    for (const entry of await readdir(directory, { withFileTypes: true })) {
      if (!entry.isDirectory()) continue;
      const html = await readFile(new URL(`${entry.name}/index.html`, directory), "utf8").catch(() => null);
      if (html !== null) pages.push({ route: `/${section}/${entry.name}/`, html: html.slice(html.search(/<main\b/)) });
    }
  }
  return pages;
}

test("the image viewer is an accessible dialog opened by the shared component", async () => {
  const wide = await read("app/components/WideContent.tsx");
  assert.match(wide, /import \{ ImageLightbox[^}]*\} from "\.\/ImageLightbox";/);
  assert.match(wide, /<ImageLightbox image=\{viewed\} onClose=\{closeViewer\} \/>/);
  assert.doesNotMatch(wide, /location\.assign/, "A click must open the viewer, not the bare image file");
  for (const name of ["data-zoom-mark", "data-interactive-aid", "data-no-zoom"]) {
    assert.ok(wide.includes(name), `WideContent must handle ${name}`);
  }
  assert.match(wide, /`Zvětšit obrázek: \$\{shorten\(image\.alt\)\}`/, "The zoom mark needs an accessible name");
  assert.match(wide, /event\.metaKey \|\| event\.ctrlKey \|\| event\.shiftKey/, "Modified clicks stay with the link");

  const viewer = await read("app/components/ImageLightbox.tsx");
  assert.match(viewer, /^"use client";/);
  assert.match(viewer, /role="dialog"/);
  assert.match(viewer, /aria-modal="true"/);
  assert.match(viewer, /aria-label="Zavřít obrázek"/);
  assert.match(viewer, /event\.key === "Escape"/);
  assert.match(viewer, /event\.key === "Tab"/, "Focus must stay inside the viewer");
  assert.match(viewer, /addEventListener\("hashchange"/, "The Back button closes the viewer");
  assert.match(viewer, /history\.pushState\(window\.history\.state, "", viewerHash\)/);
  assert.match(viewer, /closeButton\.current\?\.focus/);
  assert.match(viewer, /className=\{`light-island \$\{styles\.picture\}`\}/, "The picture stays on a light card in the dark set");
  assert.match(viewer, /width: `\$\{width\}px`/, "Zoom changes the real size of the image so that vector images stay sharp");
});

test("the zoom mark is a 44 px touch target and the viewer respects reduced motion", async () => {
  const css = compact(await read("app/components/ImageLightbox.module.css"));
  assert.match(css, /\.mark\{[^}]*width:44px;[^}]*height:44px/);
  assert.match(css, /\.control\{[^}]*min-width:44px;[^}]*height:44px/);
  assert.match(css, /@media \(prefers-reduced-motion:no-preference\)\{\.viewer\{animation:/);
  assert.doesNotMatch(css.replace(/@media \(prefers-reduced-motion:no-preference\)\{[^}]*\}\}/, ""), /animation:|transition:/, "Motion only inside the no-preference query");
  assert.match(css, /@media print\{\.mark\{display:none/);
});

test("the sentence about tapping is replaced by the zoom mark", async () => {
  const css = await builtCss();
  assert.doesNotMatch(css, /Ťuknutím obrázek otevřete/);
  assert.match(css, /img\[data-zoomable\]\{[^}]*cursor:zoom-in/);
});

test("schemas are shown whole and stay legible on a wide window", async () => {
  const css = await builtCss();
  assert.match(
    css,
    /figure img\[data-schema\],\s*figure \[data-figure-scroll\] img\{[^}]*width:min\(100%,\s*max\(85vh\s*\*\s*var\(--image-ratio,\s*100\),\s*var\(--schema-min-width,\s*770px\)\)\);[^}]*min-width:0/,
    "The shared rule must fit schemas to the column and shrink them to the window height only while their text stays legible",
  );

  let schemas = 0;
  let wrappers = 0;
  for (const { route, html } of await articlePages()) {
    for (const [image] of html.matchAll(/<img\b[^>]*data-schema=""[^>]*>/g)) {
      schemas += 1;
      assert.match(image, /style="[^"]*--image-ratio:\s*[\d.]+/, `Schema without --image-ratio on ${route}`);
    }
    for (const [, figure] of html.matchAll(/<div\b[^>]*data-figure-scroll=""[^>]*>([\s\S]*?)<\/div>/g)) {
      wrappers += 1;
      const image = /<img\b[^>]*>/.exec(figure)?.[0] ?? "";
      assert.match(image, /style="[^"]*--image-ratio:\s*[\d.]+/, `Schema without --image-ratio on ${route}`);
    }
    for (const [wrapper] of html.matchAll(/<div\b[^>]*class="article-figure__scroll"[^>]*>/g)) {
      assert.doesNotMatch(wrapper, /data-figure-scroll/, `Plain wrapper must not get the height limit on ${route}`);
    }
  }
  assert.ok(schemas >= 40, `Expected the schemas of Mechanisms in the build, found ${schemas}`);
  assert.ok(wrappers >= 1, "Expected the wide graphs of Observations in the build");
});

test("light figures are dimmed gently in the dark set", async () => {
  const globals = (await read("app/globals.css")).replace(/\/\*[\s\S]*?\*\//g, "");
  const dark = globals.slice(globals.indexOf("@media screen and (prefers-color-scheme: dark)"));
  const rule = /\.article-figure__media:not\(video\),\s*\.article-prose img,\s*img\[data-viewer-image\]\s*\{\s*filter:\s*brightness\((0\.\d+)\);/.exec(dark);
  assert.ok(rule, "Missing the dimming rule in the dark block");
  const value = Number(rule[1]);
  assert.ok(value >= 0.8 && value < 1, "Dimming must stay gentle so that line colours and text remain readable");
});

test("wide raster images offer a smaller copy for phones", async () => {
  const variants = JSON.parse(await read("app/data/imageVariants.json"));
  const withSmall = Object.entries(variants).filter(([, entry]) => entry.small);
  assert.ok(withSmall.length >= 100, "Expected smaller copies for the wide images");
  for (const [original, entry] of withSmall) {
    assert.equal(entry.small.width, 800, `${original}: the smaller copy is 800 px wide`);
    assert.ok(entry.small.bytes < entry.bytes, `${original}: the smaller copy must be lighter`);
    await stat(new URL("public" + entry.small.src, root));
  }

  let offered = 0;
  for (const { route, html } of await articlePages()) {
    for (const [tag, src] of html.matchAll(/<img\b[^>]*?\ssrc="(\/media-web\/[^"]+)"[^>]*>/g)) {
      const original = /data-full="([^"]+)"/.exec(tag)?.[1];
      const small = variants[original]?.small;
      if (!small) {
        assert.doesNotMatch(tag, /srcset=/i, `${route}: ${src} has no smaller copy to offer`);
        continue;
      }
      offered += 1;
      const srcset = /srcset="([^"]+)"/i.exec(tag)?.[1] ?? "";
      assert.equal(srcset, `${small.src} 800w, ${src} ${variants[original].width}w`, `${route}: wrong srcset of ${src}`);
      assert.match(tag, /sizes="\(max-width: 600px\) 100vw, 1200px"/, `${route}: ${src} needs sizes`);
      assert.doesNotMatch(tag, /sizes="auto/, "sizes=auto collapses images without a fixed CSS width to 300 px");
    }
  }
  assert.ok(offered >= 100, "Articles must offer the smaller copies");
});

test("a link around a schema leads to the WebP copy when it has full size", async () => {
  const variants = JSON.parse(await read("app/data/imageVariants.json"));
  let checked = 0;
  for (const { route, html } of await articlePages()) {
    for (const [, href, src] of html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>\s*<img\b[^>]*?\ssrc="(\/media-web\/[^"]+)"/g)) {
      const original = Object.keys(variants).find((key) => variants[key].src === src);
      const entry = variants[original];
      if (href !== original && href !== src) continue;
      checked += 1;
      const expected = (entry.fullWidth ?? entry.width) <= entry.width ? src : original;
      assert.equal(href, expected, `${route}: link around ${src}`);
    }
  }
  assert.ok(checked >= 30, `Expected links around schemas, found ${checked}`);
});
