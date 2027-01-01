import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("landscape shows the selected observation with a way onward below the drawing", async () => {
  const home = await readFile(new URL("dist/client/index.html", root), "utf8");
  const caption = home.match(/<figcaption[^>]*>[\s\S]*?<\/figcaption>/)?.[0];
  assert.ok(caption, "Missing landscape caption");

  // Pokyn stojí nad kresbou jako běžný odstavec, ne v drobném popisku pod ní.
  assert.ok(!caption.includes("Karty a značky v kresbě přepínají pozorování."), "The hint belongs above the drawing");
  const hint = home.indexOf("Karty a značky v kresbě přepínají pozorování.</p>");
  assert.ok(hint > -1 && hint < home.indexOf('id="krajina-pozorovani"'), "Missing selection hint above the drawing");
  const choice = caption.match(/<span[^>]*data-landscape-choice="ustup-ledovcu"[\s\S]*/)?.[0];
  assert.ok(choice, "Static HTML must show the default glacier observation");
  assert.ok(choice.includes("Horské ledovce světa") && choice.includes("−273 miliard tun"));

  const links = [...choice.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(match => [match[1], match[2]]);
  assert.deepEqual(links, [
    ["/pozorovani/ustup-ledovcu/", "Článek: Horské ledovce →"],
    ["#detail-pozorovani", "Ukázat nákres měření ↓"],
  ]);
  assert.ok(!caption.includes(";"), "Caption text must not use semicolons");
});

test("landscape detail is a jump target and its change is announced", async () => {
  const home = await readFile(new URL("dist/client/index.html", root), "utf8");
  assert.equal((home.match(/id="detail-pozorovani"/g) ?? []).length, 1);
  assert.match(home, /<section[^>]*id="detail-pozorovani"[^>]*tabindex="-1"/i);
  const status = home.match(/<span[^>]*role="status"[^>]*>Horské ledovce/)?.[0];
  assert.ok(status, "Status region must name the selected observation");
  assert.doesNotMatch(status, /class="sr-only"/, "Status region needs a class that really hides it");
});

test("landscape cards and pins only select, without a hidden second click", async () => {
  const component = await readFile(new URL("app/components/ObservationLandscape.tsx", root), "utf8");
  assert.doesNotMatch(component, /=== observation\.slug\) onOpenDetail/);
  assert.equal((component.match(/onClick=\{onOpenDetail\}/g) ?? []).length, 1);
  assert.match(component, /prefers-reduced-motion: reduce/);
});

test("landscape links open the article at its start and name it as the catalogue does", async () => {
  const home = await readFile(new URL("dist/client/index.html", root), "utf8");
  assert.doesNotMatch(home, /Celé pozorování|Jak se to měří ↓/);

  // Vybraná karta v kresbě nabízí odkaz na článek, protože sama jen přepíná.
  const card = home.match(/<div[^>]*data-map-card="ice"[^>]*data-active="true"[^>]*>[\s\S]*?<\/div>/)?.[0];
  assert.ok(card, "The glacier card must be selected in static HTML");
  assert.match(card, /<a[^>]*href="\/pozorovani\/ustup-ledovcu\/"[^>]*>Otevřít článek →<\/a>/);
  assert.equal((home.match(/>Otevřít článek →<\/a>/g) ?? []).length, 1, "Only the selected card links to its article");

  const detail = home.match(/<section[^>]*id="detail-pozorovani"[\s\S]*?<\/section>/)?.[0];
  assert.ok(detail);
  const links = [...detail.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(match => [match[1], match[2]]);
  assert.deepEqual(links.slice(0, 2), [
    ["/pozorovani/ustup-ledovcu/", "Článek: Horské ledovce →"],
    ["/pozorovani/ustup-ledovcu/#pozorovani", "Přejít na výsledky měření"],
  ]);

  // Název v odkazu je název článku z katalogu, i když krajina používá kratší jméno.
  const component = await readFile(new URL("app/components/ObservationLandscape.tsx", root), "utf8");
  assert.match(component, /evidenceBySlug\(observation\.slug\)\?\.title/);
  const article = await readFile(new URL("dist/client/pozorovani/ustup-ledovcu/index.html", root), "utf8");
  assert.match(article, /<h1>Horské ledovce<\/h1>/);
});

test("landscape names each group once, for cards and buttons alike", async () => {
  const home = await readFile(new URL("dist/client/index.html", root), "utf8");
  const data = await readFile(new URL("app/data/landscape.ts", root), "utf8");
  assert.doesNotMatch(data, /shortTitle/);
  const buttons = home.match(/<div[^>]*role="group"[^>]*aria-label="Oblast pozorování"[^>]*>([\s\S]*?)<\/div>/)?.[1];
  assert.ok(buttons, "Missing group buttons");
  const names = [...buttons.matchAll(/<button\b[^>]*>([^<]+)<\/button>/g)].map(match => match[1]);
  assert.deepEqual(names, ["Záření a oblaka", "Vzduch", "Led a sníh", "Počasí a příroda", "Oceán"]);
  for (const name of names) {
    assert.equal(home.split(">" + name + "</span>").length - 1, 1, "Card in the drawing must carry the same name: " + name);
  }
});
