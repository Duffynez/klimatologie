import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

// Strukturovaná data JSON-LD vkládá scripts/finish-build.mjs po sestavení.

const dist = fileURLToPath(new URL("../dist/client/", import.meta.url));
const origin = "https://klimatologie.eu";
const sections = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];

async function pages(dir = dist) {
  const found = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (!["media", "media-web", "data", "_next"].includes(entry.name)) found.push(...(await pages(path)));
    } else if (entry.name === "index.html") {
      const address = relative(dist, dir).split(sep).join("/");
      found.push({ path: address ? `/${address}/` : "/", html: await readFile(path, "utf8") });
    }
  }
  return found;
}

function blocks(html) {
  return [...html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)].map((match) => JSON.parse(match[1]));
}

const all = await pages();
const sitemap = await readFile(join(dist, "sitemap.xml"), "utf8");
const listed = new Set([...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].slice(origin.length)));
const sourceIds = new Set([...all.find((page) => page.path === "/zdroje/").html.matchAll(/<article class="source-card[^"]*" id="([^"]+)"/g)].map((match) => match[1]));

test("every page in the sitemap carries exactly one block of structured data", () => {
  assert.ok(listed.size > 100);
  for (const page of all) {
    const found = blocks(page.html);
    if (!listed.has(page.path)) {
      assert.equal(found.length, 0, `${page.path} není v sitemapě a nemá mít strukturovaná data`);
      continue;
    }
    assert.equal(found.length, 1, `${page.path} má mít jeden blok JSON-LD`);
    assert.equal(found[0]["@context"], "https://schema.org");
    assert.ok(Array.isArray(found[0]["@graph"]) && found[0]["@graph"].length >= 2);
  }
});

test("the home page describes the website and its search", () => {
  const [data] = blocks(all.find((page) => page.path === "/").html);
  const site = data["@graph"].find((node) => node["@type"] === "WebSite");
  assert.equal(site.url, origin + "/");
  assert.equal(site.inLanguage, "cs");
  assert.equal(site.potentialAction.target.urlTemplate, origin + "/hledat/?q={search_term_string}");
});

test("every article names its title, address, section and cited sources", () => {
  let articles = 0;
  for (const page of all) {
    const [section, slug] = page.path.split("/").filter(Boolean);
    if (!sections.includes(section) || !slug || !listed.has(page.path)) continue;
    const [data] = blocks(page.html);
    const article = data["@graph"].find((node) => node["@type"] === "Article");
    if (!article) {
      // Přehledová stránka uvnitř sekce (například výběr území projekcí) není článek.
      assert.doesNotMatch(page.html, /<meta property="og:type" content="article"\/>/, `${page.path} je článek bez popisu Article`);
      continue;
    }
    articles += 1;
    assert.equal(article.url, origin + page.path);
    assert.equal(article.mainEntityOfPage, origin + page.path);
    assert.ok(article.headline.length > 3 && !article.headline.includes("Klimatologie.eu"), page.path);
    assert.ok(article.description?.length > 20, `${page.path} nemá popis`);
    assert.equal(article.inLanguage, "cs");
    assert.ok(article.articleSection, page.path);
    // Datum poslední úpravy se přebírá z hlavičky článku.
    if (/<p class="page-lead__meta">/.test(page.html)) {
      assert.match(article.dateModified ?? "", /^20\d\d-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/, `${page.path}: datum úpravy se nepodařilo přečíst`);
    }

    // Seznam citací odpovídá odkazům na karty zdrojů v textu článku.
    const main = /<main\b[\s\S]*?<\/main>/.exec(page.html)[0];
    const cited = new Set([...main.matchAll(/href="\/zdroje\/#([^"]+)"/g)].map((match) => match[1]));
    const citations = article.citation ?? [];
    assert.equal(citations.length, cited.size, `${page.path}: počet citací neodpovídá odkazům v textu`);
    for (const citation of citations) {
      const id = citation["@id"].slice((origin + "/zdroje/#").length);
      assert.ok(cited.has(id) && sourceIds.has(id), `${page.path}: citace ${id} není v textu nebo v katalogu`);
      assert.ok(citation.name, `${page.path}: citace ${id} nemá název`);
      // DOI se uvádí tam, kde karta zdroje odkazuje na doi.org.
      if (citation.identifier) {
        assert.match(citation.sameAs, /^https:\/\/doi\.org\/10\./, `${page.path}: citace ${id} má chybný odkaz DOI`);
        assert.ok(citation.sameAs.endsWith(citation.identifier.value));
      }
    }

    const trail = data["@graph"].find((node) => node["@type"] === "BreadcrumbList");
    assert.equal(trail.itemListElement.at(-1).item, origin + page.path);
    assert.equal(trail.itemListElement[0].item, origin + "/");
  }
  assert.ok(articles >= 120, `Článků se strukturovanými daty je jen ${articles}`);
});

test("structured data cannot close its own script element", () => {
  for (const page of all) {
    for (const [, json] of page.html.matchAll(/<script type="application\/ld\+json"[^>]*>([\s\S]*?)<\/script>/g)) {
      assert.ok(!json.includes("<"), `${page.path}: JSON-LD obsahuje znak <`);
    }
  }
});
