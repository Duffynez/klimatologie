import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);

// Výchozí hodnoty z app/layout.tsx. Smí je mít jen úvodní stránka.
const defaultTitle = "Klimatologie.eu | Klima, které můžete zkoumat sami.";
const defaultDescription = "Český rozcestník k datům, metodám a původním zdrojům o klimatu.";
const titleSuffix = " | Klimatologie.eu";

async function renderedPages() {
  const files = (await readdir(client, { recursive: true }))
    .map((file) => file.replaceAll("\\", "/"))
    // Stránka 404 má vlastní pravidla a do kontroly nepatří.
    .filter((file) => (file === "index.html" || file.endsWith("/index.html")) && !file.startsWith("404/"))
    .sort();
  return Promise.all(files.map(async (file) => {
    const html = await readFile(new URL(file, client), "utf8");
    // Titulek dokumentu může stát v hlavičce i v těle stránky, grafy SVG ale mají vlastní <title> uvnitř <svg>.
    const withoutSvg = html.replace(/<svg\b[\s\S]*?<\/svg>/g, "");
    const titles = [...withoutSvg.matchAll(/<title>([^<]*)<\/title>/g)].map((match) => match[1]);
    const descriptions = [...html.matchAll(/<meta name="description" content="([^"]*)"\s*\/?>/g)].map((match) => match[1]);
    const route = "/" + file.replace(/index\.html$/, "");
    return { route, titles, descriptions };
  }));
}

test("every page except the home page has its own title and description", async () => {
  const pages = await renderedPages();
  assert.ok(pages.length > 100, "Expected the whole site in dist/client, found " + pages.length + " pages");

  const routesByTitle = new Map();
  const routesByDescription = new Map();
  for (const { route, titles, descriptions } of pages) {
    assert.equal(titles.length, 1, "Expected exactly one document title on " + route);
    assert.equal(descriptions.length, 1, "Expected exactly one meta description on " + route);
    const [title] = titles;
    const [description] = descriptions;
    assert.ok(description.trim().length >= 30, "Too short description on " + route);
    // Zásada STYLE.md, oddíl 2: středník se v katalogových popisech nepoužívá (entity jako &amp; vynecháme).
    assert.doesNotMatch(description.replace(/&[a-z0-9#]+;/gi, ""), /;/, "Semicolon in description on " + route);

    if (route === "/") {
      assert.equal(title, defaultTitle);
      assert.equal(description, defaultDescription);
    } else {
      assert.notEqual(title, defaultTitle, "Default title on " + route);
      assert.notEqual(description, defaultDescription, "Default description on " + route);
      assert.ok(title.endsWith(titleSuffix) && title.length > titleSuffix.length, "Unexpected title form on " + route + ": " + title);
      assert.ok(!title.slice(0, -titleSuffix.length).includes("|"), "Title has more than one separator on " + route + ": " + title);
    }
    routesByTitle.set(title, [...(routesByTitle.get(title) ?? []), route]);
    routesByDescription.set(description, [...(routesByDescription.get(description) ?? []), route]);
  }

  const duplicates = (map) => [...map].filter(([, routes]) => routes.length > 1).map(([text, routes]) => text + " -> " + routes.join(", "));
  assert.deepEqual(duplicates(routesByTitle), [], "Titles must be unique across the site");
  assert.deepEqual(duplicates(routesByDescription), [], "Descriptions must be unique across the site");
});

test("observation articles take their title and description from the catalogue", async () => {
  const catalogue = await readFile(new URL("app/data/evidence.ts", root), "utf8");
  const topics = [...catalogue.matchAll(/\{ slug: "([^"]+)", title: "([^"]+)",[^\n]*? summary: "([^"]+)"/g)];
  assert.ok(topics.length >= 17, "Could not read the observation catalogue");
  const escapeHtml = (text) => text.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
  for (const [, slug, title, summary] of topics) {
    const html = await readFile(new URL("pozorovani/" + slug + "/index.html", client), "utf8");
    assert.ok(html.includes("<title>" + escapeHtml(title) + titleSuffix + "</title>"), "Missing catalogue title on /pozorovani/" + slug + "/");
    assert.ok(html.includes('<meta name="description" content="' + escapeHtml(summary) + '"'), "Missing catalogue description on /pozorovani/" + slug + "/");
  }
});
