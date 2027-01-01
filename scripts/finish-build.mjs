#!/usr/bin/env node
// Dokončení sestavení. Spouští se po `vinext build` (viz `pnpm build`) a nad hotovým
// statickým webem v dist/client vytvoří:
//
//   1. sitemap.xml ze všech sestavených stránek určených k indexaci,
//   2. strukturovaná data JSON-LD v hlavičce každé takové stránky. Článek dostane
//      popis typu Article s datem poslední úpravy a seznamem citovaných zdrojů, ostatní stránky
//      popis WebPage, CollectionPage nebo AboutPage a úvodní stránka popis WebSite.
//
// Vše se odvozuje ze sestaveného HTML: z kanonické adresy, titulku, popisu, odkazů
// na karty zdrojů a z karet na stránce /zdroje/. Nový článek proto nevyžaduje žádný
// ruční krok.

import { readdir, readFile, writeFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(fileURLToPath(new URL(".", import.meta.url)), "..");
const dist = join(root, "dist", "client");
const origin = "https://klimatologie.eu";
const siteName = "Klimatologie.eu";
const marker = 'data-structured-data="klimatologie"';

const sectionNames = {
  pozorovani: "Pozorování",
  metody: "Metody",
  mechanismy: "Mechanismy",
  projekce: "Projekce",
  dusledky: "Důsledky",
  historie: "Historie",
  zdroje: "Zdroje",
};

const entities = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: "\u00a0" };

function decode(text) {
  return text.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (whole, code) => {
    if (code[0] === "#") {
      const point = code[1].toLowerCase() === "x" ? parseInt(code.slice(2), 16) : parseInt(code.slice(1), 10);
      return String.fromCodePoint(point);
    }
    return entities[code.toLowerCase()] ?? whole;
  });
}

function plainText(html) {
  return decode(html.replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
}

function attribute(tag, name) {
  const match = new RegExp(`\\s${name}="([^"]*)"`, "i").exec(tag);
  return match ? decode(match[1]) : undefined;
}

function metaContent(html, key, value) {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/gi)) {
    if (attribute(tag, key) === value) return attribute(tag, "content");
  }
  return undefined;
}

async function htmlPages(dir) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!["media", "media-web", "data", "_next"].includes(entry.name)) found.push(...(await htmlPages(path)));
    } else if (entry.name === "index.html") found.push(path);
  }
  return found;
}

function pagePath(file) {
  const dir = relative(dist, join(file, "..")).split(sep).join("/");
  return dir ? `/${dir}/` : "/";
}

/** Karty zdrojů ze stránky /zdroje/ jako záznamy schema.org. */
function readSources(html) {
  const sources = new Map();
  for (const [card, category, id] of html.matchAll(/<article class="source-card source-card--([a-z]+)" id="([^"]+)">[\s\S]*?<\/article>/g)) {
    const name = plainText(/<h2>([\s\S]*?)<\/h2>/.exec(card)?.[1] ?? "");
    if (!name) continue;
    const author = plainText(/<p class="source-card__author">([\s\S]*?)<\/p>/.exec(card)?.[1] ?? "");
    const publication = plainText(/<p class="source-card__publication">([\s\S]*?)<\/p>/.exec(card)?.[1] ?? "");
    const year = /<time dateTime="(\d{4})"/i.exec(card)?.[1];
    const links = [...card.matchAll(/<a href="(https?:[^"]+)"/g)].map((match) => decode(match[1]));
    const doiLink = links.find((link) => /^https?:\/\/(dx\.)?doi\.org\//.test(link));
    const record = {
      "@type": category === "science" ? "ScholarlyArticle" : category === "book" ? "Book" : "CreativeWork",
      "@id": `${origin}/zdroje/#${id}`,
      name,
    };
    if (author) record.author = author;
    if (year) record.datePublished = year;
    if (publication) record.description = publication;
    if (doiLink) {
      record.identifier = { "@type": "PropertyValue", propertyID: "DOI", value: doiLink.replace(/^https?:\/\/(dx\.)?doi\.org\//, "") };
      record.sameAs = doiLink;
    }
    const url = doiLink ?? links[0];
    if (url) record.url = url;
    sources.set(id, record);
  }
  return sources;
}

const months = ["ledna", "února", "března", "dubna", "května", "června", "července", "srpna", "září", "října", "listopadu", "prosince"];

/** Datum poslední úpravy z hlavičky článku, ve tvaru RRRR-MM-DD. */
function modifiedDate(html) {
  const meta = /<p class="page-lead__meta">([\s\S]*?)<\/p>/.exec(html)?.[1];
  if (!meta) return undefined;
  const machine = /<time dateTime="(\d{4}-\d{2}-\d{2})"/i.exec(meta)?.[1];
  if (machine) return machine;
  const written = /^(\d{1,2})\. (\S+) (\d{4})$/.exec(plainText(meta));
  const month = written ? months.indexOf(written[2]) + 1 : 0;
  if (!month) return undefined;
  return `${written[3]}-${String(month).padStart(2, "0")}-${written[1].padStart(2, "0")}`;
}

const publisher = { "@type": "Organization", "@id": `${origin}/#organization`, name: siteName, url: `${origin}/` };
const website = { "@type": "WebSite", "@id": `${origin}/#website`, name: siteName, url: `${origin}/`, inLanguage: "cs" };

function breadcrumbs(path, title) {
  const parts = path.split("/").filter(Boolean);
  if (!parts.length) return undefined;
  const items = [{ name: "Úvod", item: `${origin}/` }];
  if (parts.length > 1 && sectionNames[parts[0]]) items.push({ name: sectionNames[parts[0]], item: `${origin}/${parts[0]}/` });
  items.push({ name: title, item: origin + path });
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((entry, index) => ({ "@type": "ListItem", position: index + 1, ...entry })),
  };
}

function structuredData(page, sources) {
  const url = origin + page.path;
  const graph = [];
  const image = metaContent(page.html, "property", "og:image");
  const common = {
    url,
    name: page.title,
    ...(page.description ? { description: page.description } : {}),
    inLanguage: "cs",
    isPartOf: { "@id": website["@id"] },
    publisher: { "@id": publisher["@id"] },
  };

  if (page.path === "/") {
    graph.push({
      ...website,
      ...(page.description ? { description: page.description } : {}),
      publisher: { "@id": publisher["@id"] },
      potentialAction: {
        "@type": "SearchAction",
        target: { "@type": "EntryPoint", urlTemplate: `${origin}/hledat/?q={search_term_string}` },
        "query-input": "required name=search_term_string",
      },
    });
    graph.push(publisher);
    return graph;
  }

  graph.push(website, publisher);
  if (page.type === "article") {
    const main = /<main\b[\s\S]*?<\/main>/.exec(page.html)?.[0] ?? "";
    const cited = [];
    for (const [, id] of main.matchAll(/href="\/zdroje\/#([^"]+)"/g)) {
      const key = decode(id);
      if (sources.has(key) && !cited.includes(key)) cited.push(key);
    }
    const section = sectionNames[page.path.split("/")[1]];
    graph.push({
      "@type": "Article",
      "@id": `${url}#article`,
      headline: page.title,
      ...common,
      mainEntityOfPage: url,
      author: { "@id": publisher["@id"] },
      ...(image ? { image } : {}),
      ...(modifiedDate(page.html) ? { dateModified: modifiedDate(page.html) } : {}),
      ...(section ? { articleSection: section } : {}),
      ...(cited.length ? { citation: cited.map((id) => sources.get(id)) } : {}),
    });
  } else {
    graph.push({ "@type": page.path === "/o-projektu/" ? "AboutPage" : page.path === "/zdroje/" || page.path.split("/").filter(Boolean).length === 1 ? "CollectionPage" : "WebPage", "@id": `${url}#webpage`, ...common });
  }
  const trail = breadcrumbs(page.path, page.title);
  if (trail) graph.push(trail);
  return graph;
}

function serialize(graph) {
  // Znak < se zapisuje jako \u003c, aby text uvnitř <script> nemohl značku ukončit.
  const json = JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
  return `<script type="application/ld+json" ${marker}>${json}</script>`;
}

const pages = [];
for (const file of await htmlPages(dist)) {
  const html = await readFile(file, "utf8");
  const path = pagePath(file);
  const canonical = attribute(/<link\b[^>]*rel="canonical"[^>]*>/i.exec(html)?.[0] ?? "", "href");
  const noindex = /noindex/i.test(metaContent(html, "name", "robots") ?? "");
  const redirect = /<meta\b[^>]*http-equiv="refresh"/i.test(html);
  // Do mapy webu patří jen stránka, která je sama svou kanonickou adresou.
  if (noindex || redirect || canonical !== origin + path) continue;
  const fullTitle = plainText(/<title>([\s\S]*?)<\/title>/i.exec(html)?.[1] ?? "");
  pages.push({
    file,
    path,
    html,
    title: metaContent(html, "property", "og:title") ?? fullTitle,
    description: metaContent(html, "name", "description"),
    type: metaContent(html, "property", "og:type"),
  });
}
pages.sort((a, b) => (a.path < b.path ? -1 : a.path > b.path ? 1 : 0));
if (!pages.length) throw new Error("V dist/client není žádná stránka k indexaci. Proběhlo sestavení?");

const sourcesPage = pages.find((page) => page.path === "/zdroje/");
const sources = sourcesPage ? readSources(sourcesPage.html) : new Map();

let articles = 0;
for (const page of pages) {
  const block = serialize(structuredData(page, sources));
  const clean = page.html.replace(new RegExp(`<script type="application/ld\\+json" ${marker}>[\\s\\S]*?</script>`, "g"), "");
  if (!clean.includes("</head>")) throw new Error(`Stránka ${page.path} nemá hlavičku`);
  await writeFile(page.file, clean.replace("</head>", `${block}</head>`));
  if (page.type === "article") articles += 1;
}

const sitemap = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...pages.map((page) => `  <url><loc>${origin}${page.path}</loc></url>`),
  "</urlset>",
  "",
].join("\n");
await writeFile(join(dist, "sitemap.xml"), sitemap);

console.log(`Mapa webu: ${pages.length} adres. Strukturovaná data: ${pages.length} stránek, z toho ${articles} článků, ${sources.size} zdrojů v katalogu.`);
