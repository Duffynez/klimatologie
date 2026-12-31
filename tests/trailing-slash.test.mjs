// Vnitřní odkazy na stránky se píší s koncovým lomítkem (/metody/x/,
// /zdroje/#ID). Adresu bez lomítka GitHub Pages přesměruje kódem 301, což je
// zbytečný krok při každém kliknutí. První test hlídá sestavený web
// v dist/client, druhý zdrojové soubory skriptem scripts/fix-trailing-slashes.mjs.
// Viz docs/ARCHITECTURE.md, oddíl Vnitřní adresy.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";
import test from "node:test";

const root = fileURLToPath(new URL("../", import.meta.url));
const dist = join(root, "dist", "client");

// Odkazy bez lomítka, které na webu záměrně zůstávají. Klíč je adresa tak,
// jak stojí v atributu href, hodnota důvod. Seznam je prázdný; novou výjimku
// doplňte i s důvodem.
const allowedWithoutSlash = new Map([]);

function listHtmlFiles(directory) {
  const files = [];
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) files.push(...listHtmlFiles(path));
    else if (entry.name.endsWith(".html")) files.push(path);
  }
  return files;
}

function decodeAttribute(value) {
  return value
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))
    .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, "&");
}

const files = existsSync(dist) ? listHtmlFiles(dist) : [];
// Stránka je složka s index.html; její adresa bez lomítka je cesta ke složce.
const pageDirectories = new Set(
  files
    .filter((file) => file.endsWith(sep + "index.html"))
    .map((file) => "/" + relative(dist, file).split(sep).slice(0, -1).join("/"))
    .filter((path) => path !== "/"),
);

test("no internal link points to a page without the trailing slash", () => {
  assert.ok(pageDirectories.size > 100, "dist/client neobsahuje sestavený web; nejdřív spusťte pnpm build");

  const offenders = new Map(); // adresa bez lomítka -> počet výskytů
  const examples = new Map(); // adresa bez lomítka -> první stránka s výskytem
  let checked = 0;
  let total = 0;
  for (const file of files) {
    const html = readFileSync(file, "utf8");
    for (const match of html.matchAll(/\shref="([^"]*)"/g)) {
      const href = decodeAttribute(match[1]);
      if (!href.startsWith("/") || href.startsWith("//")) continue;
      checked += 1;
      let pathname;
      try {
        pathname = decodeURIComponent(href.split(/[?#]/)[0]);
      } catch {
        pathname = href.split(/[?#]/)[0];
      }
      if (pathname.endsWith("/") || !pageDirectories.has(pathname) || allowedWithoutSlash.has(href)) continue;
      total += 1;
      offenders.set(pathname, (offenders.get(pathname) ?? 0) + 1);
      if (!examples.has(pathname)) examples.set(pathname, "/" + relative(dist, file).split(sep).join("/") + ": " + href);
    }
  }

  assert.ok(checked > 1000, "Kontrola nenašla téměř žádné vnitřní odkazy; změnila se podoba sestaveného HTML?");
  const worst = [...offenders].sort((a, b) => b[1] - a[1]).slice(0, 15)
    .map(([pathname, count]) => `${count}× ${pathname} (například ${examples.get(pathname)})`);
  assert.deepEqual(
    worst,
    [],
    `Vnitřních odkazů bez koncového lomítka: ${total} na ${offenders.size} cílů. ` +
      "Spusťte node scripts/fix-trailing-slashes.mjs --write, adresy skládané v kódu opravte ručně.",
  );
});

test("the allow-list holds only links that still exist", () => {
  const html = files.map((file) => readFileSync(file, "utf8")).join("\n");
  for (const [href, reason] of allowedWithoutSlash) {
    assert.ok(reason.trim().length > 0, "Výjimka bez důvodu: " + href);
    assert.ok(html.includes(`href="${href}"`), "Výjimka se už na webu nevyskytuje, odstraňte ji: " + href);
  }
});

test("source files contain no fixable internal address without the trailing slash", () => {
  const result = spawnSync(process.execPath, [join(root, "scripts", "fix-trailing-slashes.mjs"), "--check"], { encoding: "utf8" });
  assert.equal(
    result.status,
    0,
    "Zdroje obsahují vnitřní adresy bez koncového lomítka. Spusťte node scripts/fix-trailing-slashes.mjs --write.\n" +
      result.stdout.split("\n").slice(-12).join("\n") + result.stderr,
  );
});
