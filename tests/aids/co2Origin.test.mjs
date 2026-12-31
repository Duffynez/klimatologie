import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";
import { co2OriginSourceSha256, co2OriginYears } from "../../app/data/aids/co2Origin.ts";
import {
  GTC_PER_PPM, billions, cumulativeSeries, decimalsFor, formatCs, gtCToPpm, niceTicks, periodSummary, ppmToGtC, selectYears,
} from "../../app/lib/aids/co2Origin.ts";

const media = new URL("../../public/media/puvod-rustu-atmosferickeho-co2/", import.meta.url);
const close = (actual, expected, tolerance, message) => assert.ok(Math.abs(actual - expected) <= tolerance, `${message ?? ""} ${actual} vs. ${expected}`);
const parse = text => {
  const [head, ...lines] = text.trim().split("\n");
  const names = head.split(",");
  return lines.map(line => Object.fromEntries(line.split(",").map((value, index) => [names[index], value])));
};
const csv = parse(await readFile(new URL("bilance-1959-2024.csv", media), "utf8"));
const article = Object.fromEntries(parse(await readFile(new URL("podklady.csv", media), "utf8")).map(row => [row.id, Number(row.hodnota)]));

test("generovaný modul odpovídá CSV a popisu podkladů", async () => {
  assert.equal(co2OriginYears.length, 66);
  assert.equal(csv.length, 66);
  assert.equal(co2OriginYears[0].year, 1959);
  assert.equal(co2OriginYears.at(-1).year, 2024);
  co2OriginYears.forEach((row, index) => {
    const line = csv[index];
    assert.equal(row.year, Number(line.rok));
    assert.equal(row.fossil, Number(line.fosilni_po_karbonataci));
    assert.equal(row.landUse, Number(line.zmeny_vyuziti_pudy));
    assert.equal(row.growth, Number(line.prirustek_v_atmosfere));
    assert.equal(row.ocean, Number(line.pohlcovani_oceanem));
    assert.equal(row.land, Number(line.pohlcovani_pevninou));
    // Fosilní položka je po odečtení karbonatace cementu, jako v tabulce článku.
    close(row.fossil, Number(line.fosilni_bez_karbonatace) - Number(line.karbonatace_cementu), 1.01e-4, `karbonatace ${row.year}`);
    // Neuzavření bilance ze zdroje se rovná zbytku po odečtení odhadů pohlcování.
    close(row.fossil + row.landUse - row.growth - row.ocean - row.land, Number(line.neuzavreni_bilance), 3e-4, `neuzavření ${row.year}`);
  });
  const notes = await readFile(new URL("podklady.txt", media), "utf8");
  assert.match(co2OriginSourceSha256, /^[0-9a-f]{64}$/);
  assert.ok(notes.includes(co2OriginSourceSha256));
});

test("průměry 2015–2024 souhlasí s tabulkou v článku", () => {
  const decade = periodSummary(co2OriginYears, 2015, 2024);
  assert.equal(decade.years, 10);
  const mean = value => Number((value / 10).toFixed(1));
  assert.equal(mean(decade.fossil), article.gcb_fosilni); // 9,8
  assert.equal(mean(decade.landUse), article.gcb_puda); // 1,4
  assert.equal(mean(decade.growth), article.gcb_atmosfera); // 5,6
  assert.equal(mean(decade.ocean), article.gcb_ocean); // 3,2
  assert.equal(mean(decade.land), article.gcb_pevnina); // 2,4
  assert.equal(mean(decade.emissions), 11.2); // článek: „Z 11,2 miliardy tun uhlíku“
  assert.equal(Math.round(100 * decade.airborneShare), 50); // shrnutí článku: zhruba polovina
  close(decade.fossil / 10, 9.802, 0.001);
  close(decade.growth / 10, 5.573, 0.001);
  close(decade.imbalance / 10, 0.016, 0.001);
});

test("celé období dává podíl z článku a rok 2024 jeho neuzavření", () => {
  const all = periodSummary(co2OriginYears, 1959, 2024);
  assert.equal(all.years, 66);
  assert.equal(Math.round(100 * all.airborneShare), 44); // článek podle oddílu 3.9.1 studie: asi 44 %
  close(all.emissions, 531.5, 0.05);
  close(all.growth, 231.7, 0.05);
  close(all.remainder, 299.8, 0.05);
  close(all.sinks, 264.2, 0.05);
  close(all.imbalance, 35.6, 0.05);
  close(all.emissions, all.fossil + all.landUse, 1e-9);
  close(all.remainder, all.sinks + all.imbalance, 1e-9);

  const last = periodSummary(co2OriginYears, 2024, 2024);
  assert.equal(Number(last.imbalance.toFixed(1)), article.gcb_neuzavreni); // −1,7
  assert.equal(last.from, 2024);
  assert.equal(last.to, 2024);
});

test("v žádném roce nepřibylo v atmosféře víc, než lidé vypustili", () => {
  let lowest = Infinity, highest = 0;
  for (const row of co2OriginYears) {
    assert.ok(row.growth < row.fossil, `${row.year}: přírůstek je menší než samotné fosilní emise`);
    const share = row.growth / (row.fossil + row.landUse);
    lowest = Math.min(lowest, share);
    highest = Math.max(highest, share);
  }
  // Výklad v článku: podíl kolísá zhruba od pětiny do tří čtvrtin.
  close(lowest, 0.2, 0.01);
  close(highest, 0.75, 0.01);
});

test("přírůstek je přepočtený z ppm činitelem 2,124 GtC na ppm", () => {
  assert.equal(GTC_PER_PPM, 2.124);
  close(ppmToGtC(1), 2.124, 1e-12);
  close(gtCToPpm(ppmToGtC(3.73)), 3.73, 1e-12);
  // Každý roční přírůstek ve zdroji je násobkem 2,124 a setin ppm.
  for (const row of co2OriginYears) {
    const ppm = gtCToPpm(row.growth);
    close(ppm, Number(ppm.toFixed(2)), 6e-5, `${row.year}`);
  }
  close(gtCToPpm(co2OriginYears.at(-1).growth), 3.73, 1e-4);
});

test("výběr období a nastřádané hodnoty", () => {
  assert.deepEqual(selectYears(co2OriginYears, 2000, 1998).map(row => row.year), [1998, 1999, 2000]);
  assert.throws(() => periodSummary(co2OriginYears, 1900, 1950), RangeError);
  const series = cumulativeSeries(co2OriginYears, 2015, 2024);
  assert.equal(series.length, 11);
  assert.deepEqual(series[0], { year: 2014, emissions: 0, growth: 0 });
  const decade = periodSummary(co2OriginYears, 2015, 2024);
  close(series.at(-1).emissions, decade.emissions, 1e-9);
  close(series.at(-1).growth, decade.growth, 1e-9);
  for (let index = 1; index < series.length; index += 1) {
    assert.ok(series[index].growth < series[index].emissions);
    assert.ok(series[index].emissions > series[index - 1].emissions);
  }
  assert.deepEqual(cumulativeSeries(co2OriginYears, 1900, 1950), []);
});

test("spustitelný podklad dává stejné součty", () => {
  const output = execFileSync(process.execPath, [fileURLToPath(new URL("bilance-obdobi.mjs", media))], { encoding: "utf8" });
  const rows = parse(output);
  assert.deepEqual(rows.map(row => row.obdobi), ["1959-2024", "2015-2024"]);
  for (const row of rows) {
    const [from, to] = row.obdobi.split("-").map(Number);
    const summary = periodSummary(co2OriginYears, from, to);
    close(Number(row.emise), summary.emissions, 6e-4);
    close(Number(row.prirustek), summary.growth, 6e-4);
    close(Number(row.podil_v_atmosfere), summary.airborneShare, 6e-4);
    close(Number(row.zbytek), summary.remainder, 6e-4);
    close(Number(row.odhady_pohlcovani), summary.sinks, 6e-4);
    close(Number(row.neuzavreni), summary.imbalance, 6e-4);
  }
});

test("osa, zaokrouhlení a česká čísla", () => {
  assert.deepEqual(niceTicks(531.5), [0, 200, 400, 600]);
  assert.deepEqual(niceTicks(111.7), [0, 50, 100, 150]);
  assert.deepEqual(niceTicks(11.56), [0, 5, 10, 15]);
  assert.deepEqual(niceTicks(4.4), [0, 2, 4, 6]);
  assert.equal(decimalsFor(1), 1);
  assert.equal(decimalsFor(5), 1);
  assert.equal(decimalsFor(10), 0);
  assert.equal(formatCs(-1.69, 1), "−1,7");
  assert.equal(formatCs(531.5), "532");
  assert.equal(billions(531.5), "532 miliard");
  assert.equal(billions(3.2), "3 miliardy");
  assert.equal(billions(1.2), "1 miliardu");
  assert.equal(billions(11.56, 1), "11,6 miliardy");
});
