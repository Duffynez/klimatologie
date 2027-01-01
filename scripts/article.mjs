// Ukáže, ze kterých souborů se článek skládá a co mu chybí k úplnému připojení na web.
//
//   pnpm article ledovce                      články, jejichž název, adresa nebo hledaná slova obsahují výraz
//   pnpm article /metody/dendrochronologie/   soubory článku a kontrola připojení
//
// Nepotřebuje sestavený web. Skončí kódem 1, když něco chybí. Nenahrazuje pnpm check.

import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { buildArticleTextLinks } from "./build-article-links.mjs";
import { buildArticleLengths } from "./build-article-lengths.mjs";
import { articleFiles, buildSearchHeadings } from "./build-search-index.mjs";
import { contextOnlyLinks } from "./context-links.mjs";
import { loadData, plain, root } from "./load-data.mjs";

const read = (path) => readFileSync(join(root, path), "utf8");
const json = (name) => JSON.parse(read("app/data/" + name + ".json"));
const short = (path) => relative(root, path).split(sep).join("/");
const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

const [{ evidenceTopics }, { measurementMethods }, { climateMechanisms }, { projections, projectionArticleSlugs }, { consequenceAreas }, { landscapeGroups }, { searchSynonyms }, { readingPaths }, { sources }] = await Promise.all(
  ["evidence", "methods", "mechanisms", "projections", "consequences", "landscape", "searchSynonyms", "readingPaths", "sources"].map(loadData));

const catalogues = {
  pozorovani: { file: "app/data/evidence.ts", items: evidenceTopics },
  metody: { file: "app/data/methods.ts", items: measurementMethods },
  mechanismy: { file: "app/data/mechanisms.ts", items: climateMechanisms },
  projekce: { file: "app/data/projections.ts", items: projections },
  dusledky: {
    file: "app/data/consequences.ts",
    items: consequenceAreas.flatMap((area) => area.groups.flatMap((group) => group.topics)).map((topic) => ({ ...topic, slug: topic.articleHref?.split("/")[2] ?? topic.id })),
  },
};
const files = articleFiles();

const argument = process.argv.slice(2).join(" ").trim();
if (!argument) {
  console.error("Napište adresu nebo hledaný výraz. Příklad: pnpm article /metody/dendrochronologie/");
  process.exit(1);
}
const address = argument.replace(/^https?:\/\/[^/]+/, "").match(/^\/?(pozorovani|metody|mechanismy|projekce|dusledky)\/([a-z0-9-]+)\/?(?:[#?].*)?$/);

if (!address) {
  const words = plain(argument).split(/\s+/);
  let count = 0;
  for (const [section, { items }] of Object.entries(catalogues)) {
    for (const item of items) {
      const href = `/${section}/${item.slug}/`;
      const text = plain([href, item.title, ...(searchSynonyms[href] ?? [])].join(" "));
      if (!words.every((word) => text.includes(word))) continue;
      count += 1;
      console.log(`${href} | ${item.title} | ${files.has(href) ? short(files.get(href)) : "bez článku"}`);
    }
  }
  if (!count) console.log("Žádný článek neodpovídá. Zkuste kratší tvar slova.");
  process.exit(0);
}

const [, section, slug] = address;
const href = `/${section}/${slug}/`;
const catalogue = catalogues[section];
const item = catalogue.items.find((entry) => entry.slug === slug);
const component = files.get(href);
const route = section === "dusledky" ? `app/dusledky/${slug}/page.tsx` : `app/${section}/[slug]/page.tsx`;
const lineOf = (path, text) => {
  const index = existsSync(join(root, path)) ? read(path).split("\n").findIndex((line) => line.includes(text)) : -1;
  return index < 0 ? path : path + ":" + (index + 1);
};

console.log(href + (item ? " – " + item.title : ""));
let missing = 0;
const check = (done, text, fix) => {
  if (!done) missing += 1;
  console.log((done ? "✓ " : "✗ ") + text + (done || !fix ? "" : "\n    → " + fix));
};

check(item, "katalog: " + lineOf(catalogue.file, item?.id ? `id: "${item.id}"` : `slug: "${slug}"`), "přidejte položku do " + catalogue.file);
check(component, "článek: " + (component ? short(component) : "není připojený"), "vytvořte app/components/<Nazev>Article.tsx a připojte ho v " + route);
check(existsSync(join(root, route)), "stránka s hlavičkou a datem: " + lineOf(route, `"${slug}"`));
if (section === "dusledky") {
  check(item?.articleHref === href, "katalog má articleHref", `zapište articleHref: "${href}"`);
  const layout = `app/dusledky/${slug}/layout.tsx`;
  check(existsSync(join(root, layout)) && read(layout).includes(`"${href}"`), "rozvržení s obsahem článku: " + layout, "založte ho podle sousedního článku");
}
if (section === "projekce") check(projectionArticleSlugs.has(slug), "slug je v projectionArticleSlugs", "doplňte ho na konec app/data/projections.ts");
if (section === "pozorovani") {
  const topic = landscapeGroups.flatMap((group) => group.observations).find((entry) => entry.slug === slug);
  const drawn = topic && read("public/media/krajina-pozorovani/krajina.svg").includes(`id="ko-a-${topic.drawing}"`) && read("public/media/krajina-pozorovani/mereni.svg").includes(`id="ko-f-${topic.drawing}"`);
  check(topic && drawn && topic.annotations.length === 2, "místo v krajině na úvodní stránce", "záznam v app/data/landscape.ts se dvěma popisky a kresby ko-a-<drawing> v krajina.svg a ko-f-<drawing> v mereni.svg");
}
check(searchSynonyms[href], "slova čtenářů: " + lineOf("app/data/searchSynonyms.ts", `"${href}"`), "doplňte 3 až 8 výrazů");

if (component) {
  const source = readFileSync(component, "utf8");
  const routeText = existsSync(join(root, route)) ? read(route) : "";
  const branch = section === "dusledky" || section === "projekce" ? routeText : routeText.slice(routeText.indexOf(`slug === "${slug}"`)).split("\n  if (slug ===")[0];
  check(branch.includes("<NextSteps") && (section !== "pozorovani" || source.includes("{beforeSources}")), "blok Kam dál", "docs/CONTENT-WORKFLOW.md, oddíl Blok „Kam dál“ u nového článku");
  check(!/<h2(?![^>]*\bid=)[^>]*>/.test(source), "každý nadpis h2 má id");

  const stale = [
    ["searchHeadings", buildSearchHeadings()],
    ["articleTextLinks", buildArticleTextLinks()],
  ].filter(([name, expected]) => !same(json(name)[href], expected[href])).map(([name]) => name + ".json");
  if (Math.abs((json("articleLengths")[href] ?? 0) - (buildArticleLengths()[href] ?? 0)) > 150) stale.push("articleLengths.json");
  const publicFiles = [...new Set([...source.matchAll(/["'`](\/(?:media|data)\/[^"'`#?${}\s]+\.\w+)["'`]/g)].map((match) => match[1]))];
  const sizes = json("fileSizes");
  if (publicFiles.some((path) => existsSync(join(root, "public", path)) && !/\.(svg|png|jpe?g|webp)$/i.test(path) && !(path in sizes))) stale.push("fileSizes.json");
  check(!stale.length, "odvozené soubory jsou aktuální" + (stale.length ? ": " + stale.join(", ") : ""), "spusťte pnpm generate");
  const lost = publicFiles.filter((path) => !existsSync(join(root, "public", path)));
  check(!lost.length, "soubory z public existují" + (lost.length ? ", chybí " + lost.join(", ") : ` (${publicFiles.length})`));

  const known = new Set(sources.map((entry) => entry.id));
  // ID bývá přímo v SourceLink, nebo v konstantě na začátku článku.
  const cited = [...new Set([
    ...[...source.matchAll(/<SourceLink\b[^>]*?\bid="([^"]+)"/g)].map((match) => match[1]),
    ...[...source.matchAll(/"([^"\s]+)"/g)].map((match) => match[1]).filter((id) => known.has(id) || /^(DOI_10_|DATA_|DOC_|WEB_)/.test(id)),
  ])];
  const unknown = cited.filter((id) => !known.has(id));
  check(!unknown.length, `citované zdroje jsou v katalogu (${cited.length})` + (unknown.length ? ", chybí " + unknown.join(", ") : ""), "docs/SOURCES-AND-ARCHIVE.md");

  const links = buildArticleTextLinks();
  const incoming = Object.keys(links).filter((from) => links[from].includes(href));
  if (section === "projekce" || section === "dusledky") check(incoming.length, `odkaz z textu jiného článku (${incoming.length})`, "odkažte na článek tam, kde na něj výklad navazuje");
  if (section === "pozorovani" || section === "metody") {
    const opposite = section === "pozorovani" ? "/metody/" : "/pozorovani/";
    const pair = (from, to) => from.slice(0, -1) + " -> " + to.slice(0, -1);
    const oneWay = [
      ...(links[href] ?? []).filter((to) => to.startsWith(opposite) && files.has(to) && !links[to]?.includes(href) && !contextOnlyLinks.has(pair(href, to))),
      ...incoming.filter((from) => from.startsWith(opposite) && !links[href]?.includes(from) && !contextOnlyLinks.has(pair(from, href))),
    ];
    check(!oneWay.length, "odkazy mezi metodou a pozorováním vedou oběma směry" + (oneWay.length ? ", jednosměrně: " + oneWay.join(", ") : ""), "doplňte odkaz na konkrétní oddíl i do druhého článku");
  }

  // Článek zapisuje celé cesty, nebo složku v konstantě a k ní jména souborů.
  const folders = [...new Set([...source.matchAll(/["'`](\/(?:media|data)\/[^"'`#?$\s]+)/g)]
    .map((match) => "public" + (/\.\w+$/.test(match[1]) ? match[1].slice(0, match[1].lastIndexOf("/") + 1) : match[1].replace(/\/?$/, "/")))
    .filter((path) => existsSync(join(root, path))))];
  const tests = readdirSync(join(root, "tests")).filter((name) => name.endsWith(".mjs")).map((name) => lineOf("tests/" + name, slug)).filter((place) => /:\d+$/.test(place));
  const paths = readingPaths.filter((path) => path.steps.some((step) => step.section === section && step.slug === slug)).map((path) => path.id);
  console.log("Média: " + (folders.join(", ") || "žádná"));
  console.log("Testy: " + (tests.join(", ") || "žádný vlastní test, založte tests/" + slug + ".test.mjs"));
  console.log("Odkazují sem: " + (incoming.join(", ") || "nikdo"));
  if (paths.length) console.log("Čtenářské cesty: " + paths.join(", "));
}
if (missing) {
  console.log("Chybí: " + missing);
  process.exitCode = 1;
}
