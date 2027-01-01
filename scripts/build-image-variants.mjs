#!/usr/bin/env node
// Vytváří zmenšené kopie rastrových obrázků ve formátu WebP pro zobrazení v článcích.
//
// Původní soubory v public/media a public/data zůstávají beze změny. Slouží jako doklad
// původu (kontrolní součty, licence) a jako cíl odkazů „Otevřít v plné velikosti“.
// Kopie se ukládají do public/media-web/ pod stejnou cestou s příponou .webp a jejich
// seznam do app/data/imageVariants.json. Komponenta ArticleImage podle seznamu zobrazí
// kopii místo originálu.
//
//   node scripts/build-image-variants.mjs          vytvoří chybějící a zastaralé kopie
//   node scripts/build-image-variants.mjs --check  jen ověří, že seznam odpovídá souborům
//
// Kontrola nepotřebuje knihovnu sharp ani sestavený web.

import { createHash } from "node:crypto";
import { mkdir, readdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const publicDir = join(root, "public");
const sourceDirs = ["media", "data"];
const variantDir = "media-web";
const manifestPath = join(root, "app", "data", "imageVariants.json");

// Články zobrazují obrázek nejvýš 770 px široký. Dvojnásobek stačí i hustým displejům.
export const maxWidth = 1600;
const rasterExtensions = new Set([".png", ".jpg", ".jpeg"]);
// Kopie se použije, jen když ušetří aspoň desetinu velikosti.
const minimumSaving = 0.9;

async function walk(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...(await walk(path)));
    else if (rasterExtensions.has(extname(entry.name).toLowerCase())) found.push(path);
  }
  return found;
}

function publicUrl(path) {
  return "/" + relative(publicDir, path).split(sep).join("/");
}

function variantUrl(url) {
  return "/" + variantDir + url.replace(/\.[^.\/]+$/, ".webp");
}

async function sourceFiles() {
  const files = [];
  for (const dir of sourceDirs) files.push(...(await walk(join(publicDir, dir))));
  files.sort();
  const taken = new Map();
  for (const file of files) {
    const target = variantUrl(publicUrl(file));
    if (taken.has(target)) {
      throw new Error(`Dva obrázky by měly stejnou kopii ${target}: ${taken.get(target)} a ${publicUrl(file)}`);
    }
    taken.set(target, publicUrl(file));
  }
  return files;
}

function hash(bytes) {
  return createHash("sha256").update(bytes).digest("hex").slice(0, 16);
}

async function readManifest() {
  try {
    return JSON.parse(await readFile(manifestPath, "utf8"));
  } catch {
    return {};
  }
}

async function exists(path) {
  return stat(path).then(() => true, () => false);
}

async function check() {
  const manifest = await readManifest();
  const problems = [];
  const seen = new Set();
  for (const file of await sourceFiles()) {
    const url = publicUrl(file);
    seen.add(url);
    const entry = manifest[url];
    if (!entry) {
      problems.push(`chybí záznam pro ${url}`);
      continue;
    }
    if (entry.source !== hash(await readFile(file))) problems.push(`obrázek ${url} se změnil`);
    if (entry.src !== url && !(await exists(join(publicDir, entry.src)))) {
      problems.push(`chybí kopie ${entry.src}`);
    }
  }
  for (const url of Object.keys(manifest)) {
    if (!seen.has(url)) problems.push(`záznam ${url} nemá obrázek`);
  }
  if (problems.length) {
    console.error("Seznam zmenšených obrázků neodpovídá souborům:");
    for (const problem of problems) console.error("  " + problem);
    console.error("Spusťte node scripts/build-image-variants.mjs a změny přidejte do commitu.");
    process.exit(1);
  }
  console.log(`Zmenšené obrázky odpovídají (${seen.size} souborů).`);
}

async function build() {
  const { default: sharp } = await import("sharp");
  const previous = await readManifest();
  const manifest = {};
  let made = 0;
  let before = 0;
  let after = 0;

  for (const file of await sourceFiles()) {
    const url = publicUrl(file);
    const bytes = await readFile(file);
    const source = hash(bytes);
    const target = variantUrl(url);
    const targetPath = join(publicDir, target);
    const old = previous[url];
    before += bytes.length;

    if (old && old.source === source && (old.src === url || (await exists(join(publicDir, old.src))))) {
      manifest[url] = old;
      after += old.bytes;
      continue;
    }

    const image = sharp(bytes, { limitInputPixels: false }).rotate();
    const meta = await image.metadata();
    const resized = meta.width > maxWidth ? image.resize({ width: maxWidth }) : image;
    const isPhoto = extname(file).toLowerCase() !== ".png";
    // Fotografie snesou silnější kompresi. Grafy a mapy v PNG mají ostré hrany a drobný
    // text, proto dostanou vyšší kvalitu a přesný převod barev.
    const options = isPhoto
      ? { quality: 80, effort: 6 }
      : { quality: 90, effort: 6, smartSubsample: true };
    const { data, info } = await resized.webp(options).toBuffer({ resolveWithObject: true });

    if (data.length < bytes.length * minimumSaving) {
      await mkdir(dirname(targetPath), { recursive: true });
      await writeFile(targetPath, data);
      manifest[url] = { src: target, width: info.width, height: info.height, fullWidth: meta.width, bytes: data.length, source };
      after += data.length;
    } else {
      await rm(targetPath, { force: true });
      const { width, height } = meta;
      manifest[url] = { src: url, width, height, bytes: bytes.length, source };
      after += bytes.length;
    }
    made += 1;
  }

  // Kopie bez původního obrázku odstraníme.
  const wanted = new Set(Object.values(manifest).map((entry) => entry.src));
  const variantRoot = join(publicDir, variantDir);
  if (await exists(variantRoot)) {
    const all = await readdir(variantRoot, { recursive: true, withFileTypes: true });
    for (const entry of all) {
      if (!entry.isFile()) continue;
      const path = join(entry.parentPath, entry.name);
      if (!wanted.has(publicUrl(path))) await rm(path);
    }
  }

  await writeFile(manifestPath, JSON.stringify(manifest, null, 2) + "\n");
  const mb = (value) => (value / 1e6).toFixed(1).replace(".", ",") + " MB";
  console.log(`Obrázků: ${Object.keys(manifest).length}, nově převedeno: ${made}.`);
  console.log(`Originály ${mb(before)}, zobrazované kopie ${mb(after)}.`);
}

if (process.argv.includes("--check")) await check();
else await build();
