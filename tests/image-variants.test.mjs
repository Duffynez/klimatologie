import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readdir, readFile, stat } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);
const run = promisify(execFile);

async function htmlFiles(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!["media", "media-web", "data", "assets"].includes(entry.name)) found.push(...(await htmlFiles(path)));
    } else if (entry.name.endsWith(".html")) found.push(path);
  }
  return found;
}

test("every raster image has an up-to-date reduced copy", async () => {
  // Kontrola porovná app/data/imageVariants.json s obrázky v public/media a public/data.
  await run(process.execPath, [fileURLToPath(new URL("scripts/build-image-variants.mjs", root)), "--check"]);
});

test("articles show reduced copies, not original raster files", async () => {
  const variants = JSON.parse(await readFile(new URL("app/data/imageVariants.json", root), "utf8"));
  const pages = await htmlFiles(fileURLToPath(client));
  assert.ok(pages.length > 100);
  let shown = 0;
  for (const page of pages) {
    const html = await readFile(page, "utf8");
    for (const [tag, src] of html.matchAll(/<img\b[^>]*?\ssrc="([^"]+)"[^>]*>/g)) {
      if (!/\.(png|jpe?g|webp)$/i.test(src) || /^https?:/.test(src)) continue;
      shown += 1;
      if (src.startsWith("/media-web/")) {
        const original = /data-full="([^"]+)"/.exec(tag)?.[1];
        assert.ok(original, `${page}: zmenšený obrázek ${src} nemá data-full s původním souborem`);
        assert.equal(variants[original]?.src, src, `${page}: ${src} neodpovídá seznamu kopií`);
        await stat(new URL("." + src, client));
        await stat(new URL("." + original, client));
      } else if (!/\.webp$/i.test(src)) {
        // Soubor uložený rovnou ve WebP kopii nepotřebuje. Původní soubor smí zůstat jen tam, kde by kopie nic neušetřila.
        assert.equal(variants[src]?.src, src, `${page}: obrázek ${src} se zobrazuje bez zmenšené kopie, použijte komponentu ArticleImage`);
      }
    }
  }
  assert.ok(shown > 100, "Sestavený web má obsahovat rastrové obrázky");
});

test("no article page loads more than 1.5 MB of raster images", async () => {
  const pages = await htmlFiles(fileURLToPath(client));
  for (const page of pages) {
    const html = await readFile(page, "utf8");
    const sources = new Set([...html.matchAll(/<img\b[^>]*?\ssrc="(\/[^"]+\.(?:png|jpe?g|webp))"/gi)].map((match) => match[1]));
    let bytes = 0;
    for (const src of sources) bytes += (await stat(new URL("." + src, client))).size;
    assert.ok(bytes <= 1_500_000, `${page}: rastrové obrázky mají ${(bytes / 1e6).toFixed(2)} MB`);
  }
});

test("the temperature animation offers Czech captions", async () => {
  const html = await readFile(new URL("pozorovani/globalni-teplota/index.html", client), "utf8").catch(() => null);
  const pagesWithVideo = [];
  for (const page of await htmlFiles(fileURLToPath(client))) {
    const text = html && page.endsWith("globalni-teplota/index.html") ? html : await readFile(page, "utf8");
    if (text.includes("<video")) pagesWithVideo.push([page, text]);
  }
  assert.ok(pagesWithVideo.length >= 1);
  for (const [page, text] of pagesWithVideo) {
    for (const [video] of text.matchAll(/<video\b[\s\S]*?<\/video>/g)) {
      const track = /<track\b[^>]*kind="captions"[^>]*>/.exec(video)?.[0];
      assert.ok(track, `${page}: video nemá titulky`);
      assert.match(track, /srcLang="cs"|srclang="cs"/i);
      const src = /src="([^"]+)"/.exec(track)[1];
      const vtt = await readFile(new URL("." + src, client), "utf8");
      assert.ok(vtt.startsWith("WEBVTT"));
      assert.ok((vtt.match(/-->/g) ?? []).length >= 1);
    }
  }
});
