import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

test("landscape shows the selected observation with a way onward below the drawing", async () => {
  const home = await readFile(new URL("dist/client/index.html", root), "utf8");
  const caption = home.match(/<figcaption[^>]*>[\s\S]*?<\/figcaption>/)?.[0];
  assert.ok(caption, "Missing landscape caption");

  assert.ok(caption.includes("Karty a značky v kresbě přepínají pozorování."), "Missing selection hint");
  const choice = caption.match(/<span[^>]*data-landscape-choice="ustup-ledovcu"[\s\S]*/)?.[0];
  assert.ok(choice, "Static HTML must show the default glacier observation");
  assert.ok(choice.includes("Horské ledovce světa") && choice.includes("−273 miliard tun"));

  const links = [...choice.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([^<]+)<\/a>/g)].map(match => [match[1], match[2]]);
  assert.deepEqual(links, [
    ["/pozorovani/ustup-ledovcu/#pozorovani", "Celé pozorování →"],
    ["#detail-pozorovani", "Jak se to měří ↓"],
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
