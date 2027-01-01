// Celowebové kontroly nad hotovým sestavením v dist/client:
// vnitřní odkazy, kotvy a shoda sitemapy se sestavenými stránkami.
// Spouští se po `pnpm build` (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist", "client");
const origin = "https://klimatologie.eu";

// Sestavené stránky, které v sitemapě záměrně nejsou. Novou výjimku
// doplňte sem i s důvodem. Adresy zapisujte tak, jak je stránka dostupná:
// adresář s index.html jako "/cesta/", samostatný soubor jako "/soubor.html".
const pagesOutsideSitemap = new Map([
  ["/dusledky/povoden-v-krnove/", "přesměrování na širší článek o povodních"],
  ["/metody/titrace-a-coulometrie/", "stará adresa rozděleného článku, ukazatel na dva nástupnické články"],
  ["/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/", "stará adresa rozděleného článku, ukazatel na dva nástupnické články"],
  ["/404.html", "chybová stránka GitHub Pages"],
  ["/404/", "pomocná adresa chybové stránky"],
  ["/_not-found/", "pomocná adresa chybové stránky"],
  ["/googleb035ba2ec16f4455.html", "ověřovací soubor Google Search Console"],
]);

function listHtmlFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...listHtmlFiles(path));
    else if (entry.name.endsWith(".html")) files.push(path);
  }
  return files;
}

function routeOf(file) {
  const path = "/" + relative(dist, file).split(sep).join("/");
  return path.endsWith("/index.html") || path === "/index.html" ? path.slice(0, -"index.html".length) : path;
}

function decodeAttribute(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function decodePath(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

// Každý soubor HTML se přečte jednou; z něj se vytáhnou id a vnitřní odkazy.
const pages = new Map();
for (const file of existsSync(dist) ? listHtmlFiles(dist) : []) {
  const html = readFileSync(file, "utf8");
  const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => decodeAttribute(match[1])));
  // Kotvy pododdílů s data-generated přiděluje až prohlížeč. Shodu s nadpisy hlídá tests/obsah.test.mjs.
  const linked = html.replace(/<li data-generated=""><a\b[^>]*>/g, "<li>");
  const links = new Set([...linked.matchAll(/\s(?:href|src)="([^"]*)"/g)].map((match) => decodeAttribute(match[1])));
  pages.set(routeOf(file), { ids, links });
}

// Vrátí stránku, na kterou vede vnitřní cesta, nebo null, když cílem není
// sestavená stránka. Adresa bez koncového lomítka platí stejně jako s ním,
// protože GitHub Pages ji na adresář s index.html přesměruje.
function resolvePage(pathname) {
  if (pages.has(pathname)) return pathname;
  if (!pathname.endsWith("/") && pages.has(pathname + "/")) return pathname + "/";
  return null;
}

function isExistingFile(pathname) {
  const path = join(dist, ...pathname.split("/"));
  return path.startsWith(dist) && existsSync(path) && statSync(path).isFile();
}

test("the production build is present", () => {
  assert.ok(pages.size > 100, "dist/client neobsahuje sestavený web; nejdřív spusťte pnpm build");
  assert.ok(pages.has("/"), "Chybí úvodní stránka");
});

test("every internal link and anchor points to an existing page, file and id", () => {
  const broken = [];
  let checked = 0;
  for (const [route, { ids, links }] of pages) {
    for (const link of links) {
      let url;
      if (link.startsWith("#")) url = new URL(origin + route + link);
      else if (link.startsWith("/") && !link.startsWith("//")) url = new URL(origin + link);
      else if (link.startsWith(origin + "/") || link === origin) url = new URL(link);
      else if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(link)) continue; // vnější adresa, mailto: apod.
      else url = new URL(link, origin + route); // relativní cesta
      checked += 1;
      const pathname = decodePath(url.pathname);
      const anchor = decodePath(url.hash.slice(1));
      const target = resolvePage(pathname);
      if (target === null) {
        if (!isExistingFile(pathname)) broken.push(`${route}: ${link} (cíl neexistuje)`);
        continue;
      }
      const targetIds = target === route ? ids : pages.get(target).ids;
      if (anchor && !targetIds.has(anchor)) broken.push(`${route}: ${link} (na stránce ${target} chybí id "${anchor}")`);
    }
  }
  assert.ok(checked > 1000, "Kontrola nenašla téměř žádné vnitřní odkazy; změnila se podoba sestaveného HTML?");
  assert.deepEqual(broken.slice(0, 50), [], `Nefunkčních vnitřních odkazů: ${broken.length}`);
});

test("the sitemap matches the built pages", () => {
  // Sitemapu vytváří scripts/finish-build.mjs ze sestavených stránek. Ruční soubor v public být nesmí.
  assert.ok(!existsSync(join(root, "public", "sitemap.xml")), "public/sitemap.xml se už neudržuje ručně, soubor odstraňte");
  const source = readFileSync(join(dist, "sitemap.xml"), "utf8");
  const locations = [...source.matchAll(/<loc>([^<]*)<\/loc>/g)].map((match) => decodeAttribute(match[1].trim()));
  assert.ok(locations.length > 100, "Sitemapa je nečekaně krátká");
  assert.deepEqual(locations.filter((url, index) => locations.indexOf(url) !== index), [], "Sitemapa obsahuje duplicitní adresy");
  assert.deepEqual(
    locations.filter((url) => !url.startsWith(origin + "/") || !url.endsWith("/")),
    [],
    `Adresy v sitemapě musí začínat ${origin}/ a končit lomítkem`,
  );
  const listed = new Set(locations.map((url) => decodePath(url.slice(origin.length))));
  assert.deepEqual([...listed].filter((path) => !pages.has(path)), [], "Adresy ze sitemapy, které v sestavení nejsou");
  assert.deepEqual(
    [...listed].filter((path) => pagesOutsideSitemap.has(path)),
    [],
    "Adresy, které mají být mimo sitemapu, a přesto v ní jsou",
  );
  assert.deepEqual(
    [...pages.keys()].filter((path) => !listed.has(path) && !pagesOutsideSitemap.has(path)).sort(),
    [],
    "Sestavené stránky chybějící v sitemapě (stránka nemá vlastní kanonickou adresu; opravte ji, nebo ji uveďte v pagesOutsideSitemap)",
  );
});
