// Odkazy v řetězci Pozorování → Mechanismy → Projekce → Důsledky nad hotovým
// sestavením v dist/client. Počítají se jen odkazy uvnitř <main>, tedy
// redakční odkazy v textu článku, nikoli menu a patička.
// Spouští se po `pnpm build` (viz docs/DEVELOPMENT.md, oddíl 3).
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist", "client");
const sections = ["pozorovani", "metody", "mechanismy", "projekce", "dusledky"];

// Adresáře, které nejsou samostatným článkem. Novou výjimku doplňte i s důvodem.
const notArticles = new Map([
  ["/projekce/uzemi", "rozcestníky projekcí podle území"],
  ["/dusledky/povoden-v-krnove", "přesměrování na širší článek o povodních"],
]);

// Nejnižší dosažené počty článků, které odkazují do následující sekce.
// Po přidání dalších odkazů číslo zvyšte, při poklesu odkaz vraťte.
const minimum = {
  "pozorovani → projekce": 11,
  "metody → projekce": 14,
  "mechanismy → projekce": 14,
  "projekce → dusledky": 13,
  "dusledky → projekce": 14,
};

// Blok „Kam dál“ se skládá z katalogů a z odkazů v textu obou konců vazby, proto se
// mezi redakční odkazy článku nepočítá. Hlídá ho tests/next-steps.test.mjs.
// Výjimkou jsou Pozorování: dřívější samostatný rámeček s odkazy na projekce v nich nahradil
// právě „Kam dál“, který stojí v článku před zdroji. Počítá se proto jeho skupina Projekce.
function mainOf(html) {
  const match = html.match(/<main[\s\S]*?<\/main>/);
  return match ? match[0].replace(/<nav\b[^>]*\sdata-next-steps[\s=>][\s\S]*?<\/nav>/g, "") : "";
}

// Článek → množina článků, na které z jeho <main> vede odkaz.
const articles = new Map();
for (const section of sections) {
  const directory = join(dist, section);
  if (!existsSync(directory)) continue;
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const route = `/${section}/${entry.name}`;
    const file = join(directory, entry.name, "index.html");
    if (!entry.isDirectory() || notArticles.has(route) || !existsSync(file)) continue;
    const main = mainOf(readFileSync(file, "utf8"));
    const targets = new Set(
      [...main.matchAll(/\shref="(\/(?:pozorovani|metody|mechanismy|projekce|dusledky)\/[a-z0-9-]+)\/?(?:#[^"]*)?"/g)]
        .map((match) => match[1])
        .filter((target) => target !== route),
    );
    articles.set(route, targets);
  }
}

const sectionOf = (route) => route.split("/")[1];
const nextStepsTargets = (route) => {
  const html = readFileSync(join(dist, route, "index.html"), "utf8");
  const block = html.match(/<nav\b[^>]*\sdata-next-steps[\s=>][\s\S]*?<\/nav>/)?.[0] ?? "";
  return [...block.matchAll(/\shref="(\/(?:metody|mechanismy|projekce|dusledky)\/[a-z0-9-]+)\/?"/g)].map((match) => match[1]);
};
const inSection = (section) => [...articles.keys()].filter((route) => sectionOf(route) === section).sort();

test("sestavení obsahuje články všech sekcí řetězce", () => {
  for (const section of sections) {
    assert.ok(inSection(section).length > 0, `V dist/client chybějí články sekce ${section}. Spusťte pnpm build.`);
  }
});

for (const section of ["projekce", "dusledky"]) {
  test(`na každý článek sekce ${section} vede odkaz z textu jiného článku`, () => {
    const orphans = inSection(section).filter(
      (route) => ![...articles].some(([source, targets]) => source !== route && targets.has(route)),
    );
    assert.deepEqual(orphans, [], `Bez příchozího odkazu z jiného článku: ${orphans.join(", ")}`);
  });
}

for (const [pair, expected] of Object.entries(minimum)) {
  const [from, to] = pair.split(" → ");
  test(`počet článků s odkazem ${pair} neklesl pod ${expected}`, () => {
    const linking = inSection(from).filter((route) => {
      const targets = from === "pozorovani" ? nextStepsTargets(route) : [...articles.get(route)];
      return targets.some((target) => sectionOf(target) === to);
    });
    const missing = inSection(from).filter((route) => !linking.includes(route));
    assert.ok(
      linking.length >= expected,
      `Odkaz ${pair} má jen ${linking.length} článků, očekává se aspoň ${expected}. Bez odkazu: ${missing.join(", ")}`,
    );
  });
}
