// Obsah článku: pododdíly z nadpisů h3 včetně odvozených kotev, položky Shrnutí a Kam dál,
// sbalení dlouhého obsahu a plovoucí tlačítko „Obsah“ pro telefon a tablet.
// Test čte sestavený web v dist/client. Komponenty: app/components/ArticleContents.tsx,
// ArticleContentsList.tsx, ArticleContentsRail.tsx, ArticleContentsSheet.tsx, articleHeadingIds.ts.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";

const root = new URL("../", import.meta.url);
const client = new URL("dist/client/", root);
const sections = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];
// Stejná mez jako openPartsLimit v ArticleContents.tsx.
const openPartsLimit = 16;

const pages = [];
for (const section of sections) {
  for (const entry of readdirSync(new URL(section + "/", client), { withFileTypes: true })) {
    const file = new URL(section + "/" + entry.name + "/index.html", client);
    if (!entry.isDirectory() || !existsSync(file)) continue;
    const html = readFileSync(file, "utf8");
    if (/<article class="article-layout"/.test(html)) pages.push({ address: "/" + section + "/" + entry.name + "/", html });
  }
}

const decode = (text) => text.replace(/&quot;/g, '"').replace(/&#x27;|&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;|&#160;/g, " ").replace(/&amp;/g, "&");
const plain = (markup) => decode(markup.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const collapsedContents = (html) => html.match(/<details class="method-details[^"]*"><summary>Obsah článku<\/summary><nav aria-label="Části článku">([\s\S]*?)<\/nav><\/details>/)?.[1] ?? "";
const sideContents = (html) => html.match(/<nav\b[^>]*aria-label="Obsah článku"[^>]*>([\s\S]*?)<\/nav>/)?.[1] ?? "";
const links = (part) => [...part.matchAll(/<a\b[^>]*\bhref="#([^"]+)"[^>]*\bdata-contents-level="([23])"/g)].map((match) => ({ anchor: match[1], level: Number(match[2]) }));
const generatedLinks = (part) => [...part.matchAll(/<li data-generated=""><a\b[^>]*\bhref="#([^"]+)"/g)].map((match) => match[1]);
const headingPlan = (html) => JSON.parse(decode(html.match(/\bdata-heading-ids="([^"]*)"/)?.[1] ?? "{}"));

// Nadpisy těla článku v pořadí stránky: [úroveň, id nebo "", text].
// Blok Kam dál, který v Pozorování stojí uvnitř článku, zastupuje jen jeho nadpis h2.
function articleHeadings(html) {
  const start = html.indexOf('<article class="article-layout"');
  const body = html.slice(start, html.indexOf("</article>", start))
    .replace(/<nav\b[^>]*\sdata-next-steps[\s=>][\s\S]*?<\/nav>/g, '<h2 id="kam-dal">Kam dál</h2>');
  return [...body.matchAll(/<h([23])\b([^>]*)>([\s\S]*?)<\/h\1>/g)].map((match) => [Number(match[1]), match[2].match(/\bid="([^"]*)"/)?.[1] ?? "", plain(match[3])]);
}

// Stejný převod textu na kotvu jako headingAnchor v articleHeadingIds.ts, bez čísla za shodným názvem.
function slug(text) {
  const value = text.normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  if (value.length <= 56) return value || "cast";
  const cut = value.lastIndexOf("-", 56);
  return value.slice(0, cut > 0 ? cut : 56);
}

test("every h3 of an article section is listed in the contents", () => {
  const wrong = [];
  for (const { address, html } of pages) {
    const expected = [];
    const plan = headingPlan(html);
    const generated = Object.entries(plan).flatMap(([section, anchors]) => anchors.map((anchor) => [section, anchor]));
    let section = "";
    let position = 0;
    for (const [level, id, text] of articleHeadings(html)) {
      if (level === 2) {
        section = id;
        expected.push(id);
      } else if (section) {
        if (id) {
          expected.push(id);
          continue;
        }
        // Nadpis bez id: další kotva z plánu patří jemu a je odvozená z jeho textu.
        const [plannedSection, anchor] = generated[position++] ?? [];
        expected.push(anchor ?? "(missing anchor for " + text + ")");
        if (plannedSection !== section) wrong.push(address + " (" + anchor + " is planned for section " + plannedSection + ", the heading stands in " + section + ")");
        const base = section + "-" + slug(text);
        if (anchor !== base && !new RegExp("^" + base + "-\\d+$").test(anchor ?? "")) wrong.push(address + " (" + anchor + " does not come from the heading " + text + ")");
      }
    }
    if (position !== generated.length) wrong.push(address + " (plan has " + generated.length + " anchors, the article has " + position + " h3 without id)");
    // Za oddíly článku stojí jen oddíly, které přidává stránka.
    const listed = links(collapsedContents(html)).map((link) => link.anchor);
    if (listed.slice(0, expected.length).join() !== expected.join()) wrong.push(address + " (contents: " + listed.join() + "; headings: " + expected.join() + ")");
    if (links(sideContents(html)).map((link) => link.anchor).join() !== listed.join()) wrong.push(address + " (side column differs)");
    if (generatedLinks(collapsedContents(html)).join() !== generated.map(([, anchor]) => anchor).join()) wrong.push(address + " (generated links differ from data-heading-ids)");
  }
  assert.deepEqual(wrong, [], "Run node scripts/build-search-index.mjs after changing headings");
});

test("derived anchors are unique and do not repeat an id of the page", () => {
  const wrong = [];
  let total = 0;
  for (const { address, html } of pages) {
    const ids = new Set([...html.matchAll(/\sid="([^"]*)"/g)].map((match) => match[1]));
    const seen = new Set();
    for (const anchor of Object.values(headingPlan(html)).flat()) {
      total++;
      if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(anchor)) wrong.push(address + "#" + anchor + " (unexpected characters)");
      if (ids.has(anchor) || seen.has(anchor)) wrong.push(address + "#" + anchor + " (repeated)");
      seen.add(anchor);
    }
  }
  assert.deepEqual(wrong, []);
  assert.ok(total > 0, "No article has an h3 without id. Remove the derived anchors if that is intended.");
});

test("the contents place Kam dál as on the page and mark the summary", () => {
  const wrong = [];
  for (const { address, html } of pages) {
    for (const part of [collapsedContents(html), sideContents(html)]) {
      const sectionLinks = links(part).filter((link) => link.level === 2);
      const entry = links(part).find((link) => link.anchor === "kam-dal");
      // Pozorování mají blok těsně před oddílem Zdroje a data, ostatní sekce na konci.
      const expected = address.startsWith("/pozorovani/") ? sectionLinks.at(-2) : links(part).at(-1);
      if (/\sid="kam-dal"/.test(html) && (expected?.anchor !== "kam-dal" || expected.level !== 2)) wrong.push(address + " (Kam dál is at a wrong place)");
      if (address.startsWith("/pozorovani/") && sectionLinks.at(-1)?.anchor !== "prameny") wrong.push(address + " (Zdroje a data is not the last entry)");
      if (!/\sid="kam-dal"/.test(html) && entry) wrong.push(address + " (entry Kam dál without the block)");
      if (/<h2\b[^>]*\bid="shrnuti"/.test(html) && !/<li data-kind="summary"[^>]*><a href="#shrnuti"/.test(part)) wrong.push(address + " (summary entry is not marked)");
      if (!/<li data-kind="next"[^>]*><a href="#kam-dal"/.test(part) && entry) wrong.push(address + " (Kam dál entry is not marked)");
    }
  }
  assert.deepEqual(wrong, []);
});

test("a long contents list shows subsections on request only", () => {
  const wrong = [];
  for (const { address, html } of pages) {
    const part = collapsedContents(html);
    const nested = (part.match(/<details\b[^>]*>/g) ?? []);
    const open = nested.filter((tag) => /\bopen=""/.test(tag)).length;
    const long = links(part).length > openPartsLimit;
    if (long ? open !== 0 : open !== nested.length) wrong.push(address + " (" + links(part).length + " entries, " + open + " of " + nested.length + " subsection lists open)");
    // Každý seznam pododdílů má pojmenovaný přepínač.
    if ((part.match(/<summary><span class="[^"]*">Pododdíly oddílu /g) ?? []).length !== nested.length) wrong.push(address + " (subsection toggle without a name)");
  }
  assert.deepEqual(wrong, []);
});

test("every article has one floating contents button with a dialog", () => {
  const wrong = [];
  for (const { address, html } of pages) {
    const buttons = html.match(/<button\b[^>]*\bdata-contents-button=""[^>]*>/g) ?? [];
    if (buttons.length !== 1) {
      wrong.push(address + " (" + buttons.length + " buttons)");
      continue;
    }
    const [button] = buttons;
    const controls = button.match(/\baria-controls="([^"]+)"/)?.[1];
    if (!/\baria-haspopup="dialog"/.test(button) || !/\baria-expanded="false"/.test(button) || !/\btype="button"/.test(button)) wrong.push(address + " (button attributes)");
    const dialog = (html.match(/<dialog\b[^>]*>/g) ?? []).find((tag) => controls && tag.includes('id="' + controls + '"'));
    const label = dialog?.match(/\baria-labelledby="([^"]+)"/)?.[1];
    if (!dialog || !label || !html.includes('id="' + label + '"')) wrong.push(address + " (dialog without a label)");
    if (!html.includes('aria-label="Zavřít obsah"')) wrong.push(address + " (dialog without the close button)");
  }
  assert.deepEqual(wrong, []);
});

test("the floating button is sized for touch and the panel respects reduced motion", () => {
  const source = readFileSync(new URL("app/components/ArticleContents.module.css", root), "utf8");
  const rule = (selector) => source.match(new RegExp("\\n\\s*" + selector.replace(".", "\\.") + " \\{([^}]*)\\}"))?.[1] ?? "";
  const button = [...source.matchAll(/\.sheetButton \{([^}]*)\}/g)].map((match) => match[1]).join("\n");
  assert.match(button, /min-width:\s*44px/);
  assert.match(button, /min-height:\s*44px/);
  assert.match(button, /env\(safe-area-inset-bottom\)/);
  assert.match(rule(".sheetClose"), /width:\s*44px;[\s\S]*height:\s*44px/);
  // Pohyb panelu i tlačítka je jen uvnitř podmínky no-preference.
  const outside = source.replace(/@media \(prefers-reduced-motion: no-preference\) \{[\s\S]*?\n\}\n/, "");
  assert.notEqual(outside, source, "Missing the prefers-reduced-motion: no-preference block");
  assert.doesNotMatch(outside.replace(/\.rail \{[^}]*\}/g, ""), /\.sheet[A-Za-z]*[^{]*\{[^}]*(transition|animation):/);
  // Odvozené kotvy přiděluje skript, bez něj se jejich odkazy nezobrazí.
  assert.match(source, /@media \(scripting: none\) \{\s*\.list li\[data-generated\]/);
  assert.match(source, /@media print \{[^}]*\.sheetButton/);
});
