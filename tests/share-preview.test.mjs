import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);

const origin = "https://klimatologie.eu";
const titleSuffix = " | Klimatologie.eu";
const shareImage = origin + "/og.jpg";

// Přesměrovací stránky: kanonická adresa míří na cílový článek, ne na vlastní cestu.
// Staré adresy rozdělených článků míří na rozcestník své sekce.
const canonicalOverrides = new Map([
  ["/dusledky/povoden-v-krnove/", "/dusledky/povodne/"],
  ["/metody/titrace-a-coulometrie/", "/metody/"],
  ["/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/", "/mechanismy/"],
]);

// Úvod, stránky první úrovně (rozcestníky sekcí, Historie, Zdroje a další přehledy), územní výběry projekcí
// a dva sloučené přehledy mají og:type website. Všechny ostatní stránky jsou články s og:type article.
const websiteRoutes = /^\/(?:[^/]+\/)?$|^\/projekce\/uzemi\/[^/]+\/$|^\/metody\/titrace-a-coulometrie\/$|^\/mechanismy\/energeticka-bilance-snehu-a-morskeho-ledu\/$/;

function decode(text) {
  return text
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([a-zA-Z:-]+)="([^"]*)"/g)].map((match) => [match[1], decode(match[2])]));
}

function sharePreview(html) {
  // Titulek dokumentu může stát v hlavičce i v těle stránky, grafy SVG ale mají vlastní <title> uvnitř <svg>.
  const withoutSvg = html.replace(/<svg\b[\s\S]*?<\/svg>/g, "");
  const titles = [...withoutSvg.matchAll(/<title>([^<]*)<\/title>/g)].map((match) => decode(match[1]));
  const meta = new Map();
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/g)) {
    const { name, property, content } = attributes(tag);
    const key = property ?? name;
    if (key && content !== undefined) meta.set(key, [...(meta.get(key) ?? []), content]);
  }
  const canonicals = [...html.matchAll(/<link\b[^>]*>/g)]
    .map(([tag]) => attributes(tag))
    .filter(({ rel }) => rel === "canonical")
    .map(({ href }) => href);
  return { titles, meta, canonicals };
}

async function renderedPages() {
  const files = (await readdir(client, { recursive: true }))
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => file === "index.html" || file.endsWith("/index.html"))
    .sort();
  return Promise.all(files.map(async (file) => ({
    route: "/" + file.replace(/index\.html$/, ""),
    ...sharePreview(await readFile(new URL(file, client), "utf8")),
  })));
}

function single(values, label, route) {
  assert.equal(values?.length ?? 0, 1, "Expected exactly one " + label + " on " + route);
  return values[0];
}

test("every page has a canonical address and a share preview matching its own title and description", async () => {
  const pages = (await renderedPages()).filter(({ route }) => route !== "/404/");
  assert.ok(pages.length > 100, "Expected the whole site in dist/client, found " + pages.length + " pages");

  for (const { route, titles, meta, canonicals } of pages) {
    const title = single(titles, "document title", route);
    const description = single(meta.get("description"), "meta description", route);
    const canonical = single(canonicals, "canonical link", route);
    const expectedCanonical = origin + (canonicalOverrides.get(route) ?? route);

    assert.equal(canonical, expectedCanonical, "Canonical address on " + route);
    assert.equal(single(meta.get("og:url"), "og:url", route), canonical, "og:url must equal the canonical address on " + route);

    // Náhled nese titulek stránky bez přípony webu, název webu je v og:site_name. Úvodní stránka příponu nemá.
    const ownTitle = route === "/" ? title : title.slice(0, -titleSuffix.length);
    if (route !== "/") assert.ok(title.endsWith(titleSuffix), "Unexpected title form on " + route + ": " + title);
    assert.equal(single(meta.get("og:title"), "og:title", route), ownTitle, "og:title on " + route);
    assert.equal(single(meta.get("og:description"), "og:description", route), description, "og:description on " + route);
    assert.equal(single(meta.get("twitter:title"), "twitter:title", route), ownTitle, "twitter:title on " + route);
    assert.equal(single(meta.get("twitter:description"), "twitter:description", route), description, "twitter:description on " + route);
    assert.equal(single(meta.get("twitter:card"), "twitter:card", route), "summary_large_image", "twitter:card on " + route);
    assert.equal(single(meta.get("og:site_name"), "og:site_name", route), "Klimatologie.eu", "og:site_name on " + route);
    assert.equal(
      single(meta.get("og:type"), "og:type", route),
      websiteRoutes.test(route) ? "website" : "article",
      "og:type on " + route,
    );

    const image = single(meta.get("og:image"), "og:image", route);
    assert.ok(image.startsWith(origin + "/"), "og:image must be an absolute address on this site on " + route + ": " + image);
    assert.equal(single(meta.get("twitter:image"), "twitter:image", route), image, "twitter:image on " + route);
  }
});

test("the default share image exists and has the 1200 × 630 px large-card format", async () => {
  const home = sharePreview(await readFile(new URL("index.html", client), "utf8"));
  assert.deepEqual(home.meta.get("og:image"), [shareImage]);
  assert.deepEqual(home.meta.get("og:image:width"), ["1200"]);
  assert.deepEqual(home.meta.get("og:image:height"), ["630"]);

  const bytes = await readFile(new URL("og.jpg", client));
  assert.ok(bytes.length < 250_000, "Share image is too large: " + bytes.length + " bytes");
  // Rozměry čteme ze záhlaví JPEG (segment SOF0 nebo SOF2).
  let offset = 2;
  let size;
  while (offset < bytes.length) {
    const marker = bytes[offset + 1];
    const length = bytes.readUInt16BE(offset + 2);
    if (marker === 0xc0 || marker === 0xc2) {
      size = { height: bytes.readUInt16BE(offset + 5), width: bytes.readUInt16BE(offset + 7) };
      break;
    }
    offset += 2 + length;
  }
  assert.deepEqual(size, { width: 1200, height: 630 });
});

test("the 404 page does not claim the canonical address or og:url of another page", async () => {
  const notFound = sharePreview(await readFile(new URL("404.html", client), "utf8"));
  assert.deepEqual(notFound.canonicals, []);
  assert.equal(notFound.meta.get("og:url"), undefined);
  assert.match((notFound.meta.get("robots") ?? []).join(","), /noindex/);
});
