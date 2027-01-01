// Čtenářské cesty: délky na stránce /zacnete-tady/, řádek cesty v bloku „Kam dál“
// a redakční doplňkové vazby. Spouští se nad hotovým sestavením v dist/client
// (viz docs/DEVELOPMENT.md, oddíl 3). Stavbu stránky cest hlídá také tests/start-here.test.mjs,
// skupiny bloku „Kam dál“ tests/next-steps.test.mjs.
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { buildArticleLengths, lengthsFile, serializeArticleLengths } from "../scripts/build-article-lengths.mjs";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = process.env.NEXT_STEPS_DIST ?? join(root, "dist", "client");
const wordsPerMinute = 200;

const text = (html) => html.replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, "").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const page = (route) => readFileSync(join(dist, route, "index.html"), "utf8");
const mainOf = (html) => html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? "";

// Stejné zaokrouhlení jako `readingTime` v app/data/readingPaths.ts.
function readingTime(words) {
  const minutes = words / wordsPerMinute;
  if (minutes < 52.5) return `asi ${Math.max(5, Math.round(minutes / 5) * 5)} minut`;
  const halves = Math.round(minutes / 30);
  if (halves === 2) return "asi 1 hodina";
  return `asi ${String(halves / 2).replace(".", ",")} ${halves % 2 === 1 || halves < 10 ? "hodiny" : "hodin"}`;
}
const articleCount = (count) => `${count} ${count >= 2 && count <= 4 ? "články" : "článků"}`;
const outOf = (count) => `${[2, 3, 4, 6, 7].includes(count) ? "ze" : "z"} ${count}`;

const lengths = JSON.parse(readFileSync(lengthsFile, "utf8"));

// Cesty tak, jak je ukazuje stránka: kotva, název, řádek s délkou a kroky.
function readingPaths() {
  const main = mainOf(page("zacnete-tady"));
  const paths = [...main.matchAll(/<section[^>]*\sid="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)]
    .filter(([, , body]) => body.includes("<ol"))
    .map(([, id, body]) => ({
      id,
      title: text(body.match(/<h2[^>]*>([\s\S]*?)<\/h2>/)?.[1] ?? ""),
      meta: text(body.match(/<p[^>]*\sdata-path-meta[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ""),
      steps: [...body.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/g)].map(([, step]) => ({
        href: step.match(/<h3><a href="([^"]+)"/)?.[1] ?? "",
        title: text(step.match(/<h3>([\s\S]*?)<\/h3>/)?.[1] ?? ""),
        length: text(step.match(/<p[^>]*\sdata-step-length[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? ""),
      })),
    }));
  return { main, paths };
}

// Blok „Kam dál“ článku: řádky cest před skupinami a odkazy ve skupinách.
function nextStepsOf(route) {
  const nav = page(route).match(/<nav\b[^>]*\sdata-next-steps[\s=>][\s\S]*?<\/nav>/)?.[0] ?? "";
  const [head, ...groups] = nav.split(/(?=<div\b[^>]*\sdata-next-steps-group=)/);
  const items = [...head.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, item]) => ({
    positions: [...item.matchAll(/<p\b[^>]*\sdata-next-steps-path="([^"]+)"[^>]*>([\s\S]*?)<\/p>/g)].map(([, id, body]) => ({
      id,
      text: text(body),
      href: body.match(/<a\b[^>]*\shref="([^"]+)"/)?.[1] ?? "",
    })),
    next: item.match(/<a\b(?=[^>]*\sdata-next-steps-next)[^>]*\shref="([^"]+)"/)?.[1],
    back: item.match(/<a\b(?=[^>]*\sdata-next-steps-back)[^>]*\shref="([^"]+)"/)?.[1],
    text: text(item),
  }));
  return {
    nav,
    items,
    groups: groups.map((group) => ({
      section: group.match(/data-next-steps-group="([^"]*)"/)[1],
      label: text(group.match(/<h3\b[^>]*>([\s\S]*?)<\/h3>/)?.[1] ?? ""),
      links: [...group.matchAll(/<a\b[^>]*\shref="([^"]*)"/g)].map((link) => link[1]),
    })),
  };
}

// Délka slouží jen k údaji „asi N minut“. Drobná redakční úprava textu proto soubor nezneplatní,
// test hlídá chybějící článek a rozdíl větší než `lengthTolerance` slov.
const lengthTolerance = 150;

test("verzované délky článků odpovídají článkům", () => {
  assert.ok(existsSync(lengthsFile), "Chybí app/data/articleLengths.json");
  const current = buildArticleLengths();
  assert.deepEqual(Object.keys(lengths), Object.keys(current), "app/data/articleLengths.json nemá stejné články jako web. Spusťte: node scripts/build-article-lengths.mjs");
  const stale = Object.keys(current).filter((route) => Math.abs(current[route] - lengths[route]) > lengthTolerance);
  assert.deepEqual(stale, [], "app/data/articleLengths.json je zastaralý. Spusťte: node scripts/build-article-lengths.mjs");
  assert.equal(serializeArticleLengths(lengths), readFileSync(lengthsFile, "utf8"), "app/data/articleLengths.json nemá podobu, jakou zapisuje skript");
});

test("stránka cest uvádí u cesty počet článků a dobu čtení a u kroku jeho délku", () => {
  const { paths } = readingPaths();
  assert.ok(paths.length > 0, "Na stránce /zacnete-tady/ nejsou cesty. Spusťte pnpm build.");
  for (const { id, meta, steps } of paths) {
    const words = steps.reduce((sum, { href }) => sum + lengths[href], 0);
    assert.ok(meta.startsWith(`${articleCount(steps.length)}, ${readingTime(words)} čtení.`), `${id}: řádek s délkou je „${meta}“`);
    for (const { href, length } of steps) {
      assert.ok(lengths[href] > 0, `Chybí délka článku ${href}`);
      assert.equal(length, readingTime(lengths[href]), `${id}: délka kroku ${href}`);
    }
  }
});

test("přehled cest stojí před první cestou a uvádí každou cestu s délkou", () => {
  const { main, paths } = readingPaths();
  const overview = main.match(/<nav\b[^>]*aria-label="Přehled cest"[^>]*>([\s\S]*?)<\/nav>/);
  assert.ok(overview, "Chybí přehled cest");
  assert.ok(overview.index < main.indexOf(`id="${paths[0].id}"`), "Přehled má stát před první cestou");
  const rows = [...overview[1].matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)].map(([, row]) => ({ href: row.match(/href="([^"]+)"/)?.[1], text: text(row) }));
  assert.deepEqual(rows.map(({ href }) => href), paths.map(({ id }) => `#${id}`));
  for (const [index, row] of rows.entries()) {
    assert.ok(row.text.startsWith(paths[index].title), `Přehled: ${row.text}`);
    assert.match(row.text, /\d+ článk(y|ů), asi /, `Přehled bez délky: ${row.text}`);
  }
});

test("první cesta je krátká a nezačíná metodou, cesty od metody to říkají", () => {
  const { paths } = readingPaths();
  const [first, ...rest] = paths;
  assert.equal(first.id, "nejkratsi");
  assert.ok(first.steps.length >= 3 && first.steps.length <= 4, "Nejkratší cesta má mít tři až čtyři kroky");
  // Kroky jdou po sekcích pozorování, mechanismus, projekce, důsledek, každá nejvýš jednou.
  const order = ["pozorovani", "mechanismy", "projekce", "dusledky"];
  const sections = first.steps.map(({ href }) => order.indexOf(href.split("/")[1]));
  assert.equal(sections[0], 0, "Nejkratší cesta má začínat pozorováním");
  assert.equal(sections.at(-1), order.length - 1, "Nejkratší cesta má končit důsledkem");
  assert.ok(sections.every((section, index) => section >= 0 && (index === 0 || section > sections[index - 1])), "Nejkratší cesta má držet pořadí sekcí");
  assert.doesNotMatch(first.meta, /Začíná měřením/);
  for (const { id, meta, steps } of rest) {
    const methods = steps.findIndex(({ href }) => !href.startsWith("/metody/"));
    assert.ok(methods >= 1, `${id}: dlouhá cesta má začínat metodou`);
    assert.match(meta, /Začíná měřením: /, `${id}: chybí upozornění, že cesta začíná měřením`);
  }
});

test("každý krok cesty ukazuje v bloku Kam dál cestu, pořadí a další krok", () => {
  const { paths } = readingPaths();
  for (const { id, title, steps } of paths) {
    for (const [index, step] of steps.entries()) {
      const { nav, items } = nextStepsOf(step.href);
      const item = items.find(({ positions }) => positions.some((position) => position.id === id));
      assert.ok(item, `${step.href}: blok neuvádí cestu ${id}`);
      const position = item.positions.find((entry) => entry.id === id);
      assert.equal(position.href, `/zacnete-tady/#${id}`, `${step.href}: odkaz na cestu`);
      assert.ok(position.text.includes(title), `${step.href}: chybí název cesty`);
      assert.ok(position.text.endsWith(`, krok ${index + 1} ${outOf(steps.length)}.`), `${step.href}: pořadí kroku je „${position.text}“`);

      const next = steps[index + 1];
      if (next) {
        assert.equal(item.next, next.href, `${step.href}: další krok cesty ${id}`);
        assert.ok(item.text.includes(`Další krok: ${next.title}`), `${step.href}: chybí název dalšího kroku`);
      } else {
        assert.equal(item.back, "/zacnete-tady/", `${step.href}: poslední krok má vést zpět na cesty`);
        assert.match(item.text, /Poslední krok (cesty|těchto cest)\./, `${step.href}: chybí označení posledního kroku`);
      }
      // Řádek cesty je první věc v bloku, před skupinami odkazů.
      assert.ok(nav.indexOf("data-next-steps-path=") < nav.indexOf("data-next-steps-group="), `${step.href}: cesta má stát před skupinami`);
    }
  }
});

test("článek mimo cesty řádek cesty nemá", () => {
  const { paths } = readingPaths();
  const inPaths = new Set(paths.flatMap(({ steps }) => steps.map(({ href }) => href)));
  for (const route of ["/metody/titrace/", "/pozorovani/vlny-veder/", "/dusledky/povodne/"]) {
    assert.ok(!inPaths.has(route), `${route} je krokem cesty, vyberte pro test jiný článek`);
    const { nav, items } = nextStepsOf(route);
    assert.ok(nav, `${route}: chybí blok Kam dál`);
    assert.deepEqual(items, [], `${route}: blok uvádí cestu`);
  }
});

test("redakční doplňkové vazby se zobrazí u obou konců", () => {
  const pairs = [
    ["/dusledky/jarni-mraz-v-sadech/", "/dusledky/posun-jara-a-souhra-druhu/"],
    ["/dusledky/jarni-mraz-v-sadech/", "/dusledky/horko-sucho-a-vynos-psenice/"],
    ["/dusledky/horko-sucho-a-vynos-psenice/", "/dusledky/sucho-a-voda-ve-studnich/"],
    ["/dusledky/zvirata-bez-morskeho-ledu/", "/dusledky/permafrost-a-stavby/"],
  ];
  const linksOf = (route) => nextStepsOf(route).groups.flatMap(({ links }) => links);
  for (const [a, b] of pairs) {
    assert.ok(linksOf(a).includes(b), `${a} nenabízí ${b}`);
    assert.ok(linksOf(b).includes(a), `${b} nenabízí ${a}`);
  }
});

test("metoda nabízí pozorování pod názvem sekce, ne pod štítkem „Co se změnilo“", () => {
  const { groups } = nextStepsOf("/metody/titrace/");
  const observation = groups.find(({ section }) => section === "pozorovani");
  assert.equal(observation?.label, "Pozorování: co se změnilo?");
  assert.ok(groups.every(({ label }) => label !== "Co se změnilo"));
});
