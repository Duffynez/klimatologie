import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { stripTypeScriptTypes } from "node:module";
import test from "node:test";

const root = new URL("../", import.meta.url);
const source = await readFile(new URL("app/lib/measurement.ts", root), "utf8");
const { emptySearchEvent, eventEndpoint, eventRequestUrl, linkEvent, longestMeasuredQuery } = await import(
  "data:text/javascript;base64," + Buffer.from(stripTypeScriptTypes(source)).toString("base64")
);

test("a citation link in an article is measured by the source ID", () => {
  assert.deepEqual(linkEvent("/zdroje/#DOI_10_1029_2010GL045777", "/pozorovani/gmst/"), { name: "citace/DOI_10_1029_2010GL045777" });
  // Kotvy uvnitř knihovny zdrojů a odkaz na knihovnu bez kotvy se neměří.
  assert.equal(linkEvent("/zdroje/#DOI_10_1029_2010GL045777", "/zdroje/"), null);
  assert.equal(linkEvent("/zdroje/", "/pozorovani/gmst/"), null);
});

test("opening a study or data from a source card is measured by the card ID", () => {
  assert.deepEqual(linkEvent("https://doi.org/10.1029/2010GL045777", "/zdroje/", "DOI_10_1029_2010GL045777"), { name: "zdroj-otevren/DOI_10_1029_2010GL045777" });
  // Vnější odkaz mimo kartu zdroje se neměří.
  assert.equal(linkEvent("https://doi.org/10.1029/2010GL045777", "/pozorovani/gmst/"), null);
});

test("data files, scripts and notes are measured by their path, images and pages are not", () => {
  assert.deepEqual(linkEvent("/data/pinatubo/temperatures.csv", "/pozorovani/gmst/"), { name: "data/data/pinatubo/temperatures.csv" });
  assert.deepEqual(linkEvent("/media/enso-mechanismus/graf.py", "/mechanismy/enso/"), { name: "data/media/enso-mechanismus/graf.py" });
  assert.equal(linkEvent("/media/gmst/gistemp-stations-robinson.png", "/pozorovani/gmst/"), null);
  assert.equal(linkEvent("/metody/titrace/", "/pozorovani/gmst/"), null);
  assert.equal(linkEvent("#srovnani-dat", "/pozorovani/gmst/"), null);
  assert.equal(linkEvent("mailto:nekdo@example.org", "/"), null);
});

test("an empty search keeps only the normalized query", () => {
  assert.deepEqual(emptySearchEvent("  Tání   PERMAFROSTU ", "web"), { name: "hledani-bez-vysledku/web/tání permafrostu" });
  assert.deepEqual(emptySearchEvent("keeling", "zdroje"), { name: "hledani-bez-vysledku/zdroje/keeling" });
});

test("an empty search that is too short, too long or looks personal is not sent", () => {
  assert.equal(emptySearchEvent("co", "web"), null);
  assert.equal(emptySearchEvent("x".repeat(longestMeasuredQuery + 1), "web"), null);
  assert.equal(emptySearchEvent("jana.novakova@example.org", "web"), null);
  assert.equal(emptySearchEvent("volejte 777 123 456", "web"), null);
  // Rok ani DOI bez dlouhé řady číslic osobní údaj nejsou.
  assert.ok(emptySearchEvent("povodně 1997", "web"));
});

test("the request carries only the event name and the page path", () => {
  const url = new URL(eventRequestUrl("https://kod.goatcounter.com/count", { name: "citace/ID" }, "/pozorovani/gmst/"));
  assert.deepEqual([...url.searchParams.keys()].sort(), ["e", "p", "t"]);
  assert.equal(url.searchParams.get("p"), "citace/ID");
  assert.equal(url.searchParams.get("e"), "true");
  assert.equal(url.searchParams.get("t"), "/pozorovani/gmst/");
});

test("the sender honours opt-out signals, sends no referrer and stays off without an endpoint", async () => {
  const component = await readFile(new URL("app/components/Measurement.tsx", root), "utf8");
  assert.match(component, /doNotTrack === "1"/);
  assert.match(component, /globalPrivacyControl === true/);
  assert.match(component, /referrerPolicy = "no-referrer"/);
  assert.match(component, /if \(!event \|\| !eventEndpoint/);
  assert.doesNotMatch(component, /cookie|localStorage|sessionStorage|screen\.|userAgent/);
  assert.match(eventEndpoint, /^$|^https:\/\/[a-z0-9-]+\.goatcounter\.com\/count$/);
  const layout = await readFile(new URL("app/layout.tsx", root), "utf8");
  assert.match(layout, /<Measurement \/>/);
});
