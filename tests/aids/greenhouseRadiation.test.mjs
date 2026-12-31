import assert from "node:assert/strict";
import { test } from "node:test";
import { readFile } from "node:fs/promises";
import {
  WAVELENGTH_MICROMETRES, brightnessTemperature, co2Multiples, columnFromSounding,
  planckRadiance, radiativeTransfer, spectralPlaces,
} from "../../app/lib/aids/greenhouseRadiation.ts";
import { soundingLayers, soundingSurface } from "../../app/data/aids/greenhouseRadiation.ts";
import { buildLayers } from "../../scripts/prepare-greenhouse-radiation-aid.mjs";
import { results as standalone } from "../../public/media/radiacni-pusobeni-sklenikovych-plynu/vyska-uniku-zareni.mjs";

const column = columnFromSounding(soundingSurface.temperatureC, soundingLayers);
const place = (id) => spectralPlaces.find((item) => item.id === id).opticalDepth;
const run = (id, co2Multiple, view, col = column) => radiativeTransfer({
  column: col, referenceOpticalDepth: place(id), co2Multiple, wavelengthMicrometres: WAVELENGTH_MICROMETRES, view,
});
const percent = (result) => Math.round(result.relativeToSurface * 100);

test("Planckova funkce a jasová teplota jsou navzájem inverzní", () => {
  for (const t of [-75, -10, 7.8]) {
    assert.ok(Math.abs(brightnessTemperature(15, planckRadiance(15, t)) - t) < 1e-9);
  }
  // Wienův posun: černé těleso o 288 K září nejvíc kolem 10 µm, víc než na 5 a 20 µm.
  assert.ok(planckRadiance(10, 15) > planckRadiance(5, 15));
  assert.ok(planckRadiance(10, 15) > planckRadiance(20, 15));
});

test("příspěvky vrstev a povrchu dávají dohromady celé záření", () => {
  for (const item of spectralPlaces) for (const multiple of co2Multiples) for (const view of ["space", "ground"]) {
    const r = run(item.id, multiple, view);
    const sum = r.surfaceContribution + r.layerContributions.reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(sum - r.radiance) <= 1e-12 * r.radiance);
    assert.ok(Math.abs(r.surfaceShare + r.layerShares.reduce((a, b) => a + b, 0) - 1) < 1e-12);
    // Propustnost sloupce odpovídá celkové optické tloušťce.
    assert.ok(Math.abs(r.columnTransmittance - Math.exp(-item.opticalDepth * multiple)) < 1e-12);
  }
});

test("při stejné teplotě všech vrstev a povrchu na množství CO₂ nezáleží", () => {
  const isothermal = { surfaceTemperatureC: -20, layers: column.layers.map((l) => ({ ...l, temperatureC: -20 })) };
  const expected = planckRadiance(WAVELENGTH_MICROMETRES, -20);
  for (const item of spectralPlaces) for (const multiple of co2Multiples) {
    const r = run(item.id, multiple, "space", isothermal);
    assert.ok(Math.abs(r.radiance / expected - 1) < 1e-12);
    assert.ok(Math.abs(r.brightnessTemperatureC + 20) < 1e-9);
  }
});

test("v průhledném okně se záření do vesmíru téměř nemění a přichází od povrchu", () => {
  const values = co2Multiples.map((m) => run("okno", m, "space"));
  for (const r of values) {
    assert.equal(r.typicalOrigin.kind, "surface");
    assert.ok(Math.abs(r.relativeToSurface - values[1].relativeToSurface) < 0.03);
  }
});

test("na okraji pásma únik do vesmíru s CO₂ klesá a typická výška stoupá", () => {
  const values = co2Multiples.map((m) => run("okraj", m, "space"));
  for (let i = 1; i < values.length; i += 1) assert.ok(values[i].radiance < values[i - 1].radiance);
  const heights = values.slice(1).map((r) => r.typicalOrigin.index);
  assert.deepEqual(heights, [...heights].sort((a, b) => a - b));
  assert.ok(heights[2] > heights[0]);
});

test("ve středu pásma od povrchu neprojde nic, a přesto únik při 2× a 4× CO₂ roste", () => {
  const values = co2Multiples.map((m) => run("stred", m, "space"));
  for (const r of values) assert.ok(r.columnTransmittance < 1e-4);
  assert.ok(values[2].radiance > values[1].radiance);
  assert.ok(values[3].radiance > values[2].radiance);
  assert.ok(values[0].radiance <= values[1].radiance);
  // Směr nezávisí na předpokladu o vzduchu nad dosahem sondy.
  for (const aloft of [-72, null]) {
    const col = columnFromSounding(soundingSurface.temperatureC, soundingLayers, aloft);
    const [, one, two, four] = co2Multiples.map((m) => run("stred", m, "space", col).radiance);
    assert.ok(two > one && four > two);
  }
});

test("k zemi na okraji pásma s CO₂ dopadá víc záření z nižších vrstev", () => {
  const values = co2Multiples.map((m) => run("okraj", m, "ground"));
  for (let i = 1; i < values.length; i += 1) {
    assert.ok(values[i].radiance > values[i - 1].radiance);
    assert.ok(values[i].typicalOrigin.index <= values[i - 1].typicalOrigin.index);
    assert.equal(values[i].surfaceContribution, 0);
  }
});

test("výchozí stav a příklady odpovídají číslům v textu článku", () => {
  const base = run("okraj", 1, "space");
  assert.equal(Math.round(base.columnTransmittance * 100), 14);
  assert.deepEqual(base.typicalOrigin, { kind: "layer", index: 2 });
  assert.equal(soundingLayers[2].bottomKm.toFixed(1), "3.3");
  assert.equal(soundingLayers[2].topKm.toFixed(1), "4.8");
  assert.equal(Math.round(soundingLayers[2].temperatureC), -10);
  assert.equal(percent(base), 56);
  assert.equal(Math.round(base.brightnessTemperatureC), -32);
  const doubled = run("okraj", 2, "space");
  assert.equal(doubled.typicalOrigin.index, 5);
  assert.equal(soundingLayers[5].bottomKm.toFixed(1), "7.8");
  assert.equal(soundingLayers[5].topKm.toFixed(1), "9.3");
  assert.equal(Math.round(soundingLayers[5].temperatureC), -40);
  assert.equal(percent(doubled), 40);
  assert.deepEqual(co2Multiples.map((m) => percent(run("stred", m, "space"))), [30, 30, 34, 39]);
  assert.deepEqual(co2Multiples.map((m) => percent(run("okraj", m, "ground"))), [45, 67, 85, 93]);
  // Popisek: vzduch nad sondou tvoří asi 0,5 % hmotnosti atmosféry a má −38 °C.
  const top = soundingLayers.at(-1);
  assert.equal((100 * top.topHpa / soundingSurface.pressureHpa).toFixed(1), "0.5");
  assert.equal(top.temperatureC, -38);
  assert.equal(soundingSurface.temperatureC, 7.8);
});

test("vrstvy odpovídají původnímu souboru ČHMÚ a příkladu v článku o radiosondáži", async () => {
  const text = await readFile(new URL("../../public/data/methods/radiosounding/25010112_Praha_ascent_111510.csv", import.meta.url), "utf8");
  const rows = text.split(/[\r\n]+/).filter((line) => line.trim()).slice(1).map((line) => {
    const cells = line.split(",").map(Number);
    return { heightGpm: cells[2], pressureHpa: cells[3], temperatureC: cells[4] };
  });
  assert.equal(rows.length, 5059);
  const built = buildLayers(rows);
  assert.equal(built.layers.length, soundingLayers.length);
  built.layers.forEach((layer, i) => {
    assert.equal(layer.meanTemperatureC, soundingLayers[i].temperatureC);
    assert.equal(layer.bottomHpa, soundingLayers[i].bottomHpa);
    assert.equal(layer.topHpa, soundingLayers[i].topHpa);
  });
  assert.equal(soundingSurface.pressureHpa, 984.28);
  // Vrstvy na sebe navazují, tlak s výškou klesá a nejchladnější vrstva leží kolem 13 km.
  soundingLayers.forEach((layer, i) => {
    assert.ok(layer.topHpa < layer.bottomHpa);
    if (i > 0) assert.equal(layer.bottomHpa, soundingLayers[i - 1].topHpa);
  });
  const coldest = soundingLayers.reduce((a, b) => (b.temperatureC < a.temperatureC ? b : a));
  assert.equal(coldest.bottomKm.toFixed(1), "12.3");
});

test("samostatný zveřejněný skript dává stejné výsledky jako výpočet webu", () => {
  assert.equal(standalone.length, 24);
  for (const row of standalone) {
    const item = spectralPlaces.find((p) => p.label.toLowerCase() === row.misto);
    assert.ok(item, row.misto);
    const r = run(item.id, row.nasobekCO2, row.pohled === "z družice" ? "space" : "ground");
    assert.ok(Math.abs(row.percent - 100 * r.relativeToSurface) < 1e-9);
    assert.ok(Math.abs(row.brightnessC - r.brightnessTemperatureC) < 1e-9);
  }
});
