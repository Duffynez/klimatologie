import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
import {
  bestLag,
  correlationByLag,
  laggedCorrelation,
  monthIndex,
  pearson,
  plateauAround,
} from "../../app/lib/aids/warmWaterLead.ts";
import {
  nino3TemperatureAnomaly,
  warmWaterFirstMonth,
  warmWaterFirstYear,
  warmWaterVolumeAnomaly,
} from "../../app/data/aids/warmWaterLead.ts";

const root = new URL("../../", import.meta.url);
const index = (year, month) => monthIndex(year, month, warmWaterFirstYear, warmWaterFirstMonth);
const curve = (fromYear, toYear, toMonth = 12) =>
  correlationByLag(warmWaterVolumeAnomaly, nino3TemperatureAnomaly, 0, 12, index(fromYear, 1), index(toYear, toMonth));

test("Pearsonova korelace na ručně spočteném příkladu", () => {
  assert.equal(pearson([1, 2, 3, 4], [2, 4, 6, 8]), 1);
  assert.equal(pearson([1, 2, 3, 4], [8, 6, 4, 2]), -1);
  // x = 1,2,3,4,5 a y = 2,1,4,3,5: kovariance 8, rozptyly 10 a 10, tedy r = 0,8.
  assert.ok(Math.abs(pearson([1, 2, 3, 4, 5], [2, 1, 4, 3, 5]) - 0.8) < 1e-12);
  assert.ok(Number.isNaN(pearson([1, 1, 1], [1, 2, 3])));
  assert.ok(Number.isNaN(pearson([1, 2], [1, 2])));
});

test("posunutá kopie záznamu má korelaci 1 právě při svém zpoždění", () => {
  const lead = [0, 1, 0, -1, 0, 2, 0, -2, 1, 3, -1, 0, 1, -3, 2, 0, 0, 1, -1, 2];
  const delay = 3;
  const follow = lead.map((_, i) => (i >= delay ? lead[i - delay] : 0));
  const at = laggedCorrelation(lead, follow, delay);
  assert.ok(Math.abs(at.r - 1) < 1e-12);
  assert.equal(at.pairs, lead.length - delay);
  const all = correlationByLag(lead, follow, 0, 6);
  assert.equal(bestLag(all).lag, delay);
  assert.ok(all.filter((point) => point.lag !== delay).every((point) => point.r < 0.9));
  assert.deepEqual(plateauAround(all), { from: delay, to: delay });
});

test("do výpočtu vstupují jen dvojice uvnitř zvoleného úseku", () => {
  const lead = [5, 1, 2, 3, 4, 9];
  const follow = [7, 0, 1, 2, 3, 4];
  // Úsek 1 až 4, posun 1: dvojice (1,1), (2,2), (3,3).
  const result = laggedCorrelation(lead, follow, 1, 1, 4);
  assert.equal(result.pairs, 3);
  assert.ok(Math.abs(result.r - 1) < 1e-12);
});

test("generovaný modul odpovídá zveřejněnému CSV", async () => {
  const csv = (await readFile(new URL("public/media/enso-mechanismus/wwv-nino3-1980-2026.csv", root), "utf8")).trim().split("\n");
  assert.equal(csv[0], "month,wwv_anomaly_1e14_m3,nino3_sst_c,nino3_anomaly_c");
  const rows = csv.slice(1).map((line) => line.split(","));
  assert.equal(rows.length, warmWaterVolumeAnomaly.length);
  assert.equal(rows.length, nino3TemperatureAnomaly.length);
  assert.equal(rows[0][0], "1980-01");
  assert.equal(rows.at(-1)[0], "2026-10");
  rows.forEach((row, i) => {
    assert.equal(Number(row[1]), warmWaterVolumeAnomaly[i]);
    assert.equal(Number(row[3]), nino3TemperatureAnomaly[i]);
  });
});

test("v období studie 1980–1999 zásoba předchází teplotě hladiny o řadu měsíců", () => {
  const points = curve(1980, 1999);
  const best = bestLag(points);
  // Meinen a McPhaden (2000) uvádějí z rozboru BMRC a vyhlazených hodnot 7 měsíců a korelaci 0,70.
  // Veřejná řada GODAS a nevyhlazené měsíční hodnoty dávají stejný posun a o něco nižší korelaci.
  assert.equal(best.lag, 7);
  assert.equal(best.r.toFixed(2), "0.60");
  assert.equal(best.pairs, 240 - 7);
  assert.ok(best.lag > 0 && best.r > points[0].r + 0.4, "posun musí shodu výrazně zlepšit");
  assert.equal(points[0].r.toFixed(2), "0.09");
  const plateau = plateauAround(points);
  assert.deepEqual(plateau, { from: 6, to: 9 });
});

test("po roce 2000 je předstih kratší, jak popsal McPhaden (2012)", () => {
  const early = bestLag(curve(1980, 1999));
  const decade = bestLag(curve(2000, 2010));
  assert.ok(decade.lag >= 2 && decade.lag <= 3, `vrchol 2000–2010 při ${decade.lag} měsících`);
  assert.equal(decade.r.toFixed(2), "0.67");
  assert.ok(decade.lag < early.lag);
  const recent = bestLag(curve(2011, 2026, 10));
  assert.equal(recent.lag, 4);
  assert.equal(recent.r.toFixed(2), "0.44");
  const whole = bestLag(curve(1980, 2026, 10));
  assert.equal(whole.lag, 5);
  assert.equal(whole.r.toFixed(2), "0.48");
});

test("připravený záznam odpovídá původním souborům NOAA", async () => {
  // Hodnoty opsané 31. prosince 2026 ze souboru wwv.dat (NOAA PMEL, sloupec odchylek v m³)
  // a z tabulky ersst5.nino.mth.91-20.ascii (NOAA CPC, sloupec NINO3 ve °C).
  const pmelAnomaly = { "2026-09": 0.3160452e15, "2026-10": 0.2841e15 };
  for (const [month, value] of Object.entries(pmelAnomaly)) {
    const [year, m] = month.split("-").map(Number);
    assert.equal(warmWaterVolumeAnomaly[index(year, m)], Math.round(value / 1e12) / 100);
  }
  const csv = (await readFile(new URL("public/media/enso-mechanismus/wwv-nino3-1980-2026.csv", root), "utf8")).trim().split("\n");
  const temperature = new Map(csv.slice(1).map((line) => [line.split(",")[0], Number(line.split(",")[2])]));
  const cpcNino3 = { "2026-01": 25.02, "2026-02": 26.31, "2026-03": 27.41, "2026-04": 28.01, "2026-05": 28.41 };
  for (const [month, value] of Object.entries(cpcNino3)) {
    assert.ok(Math.abs(temperature.get(month) - value) <= 0.02, `${month}: ${temperature.get(month)} proti ${value}`);
  }
  const podklady = await readFile(new URL("public/media/enso-mechanismus/podklady.txt", root), "utf8");
  assert.match(podklady, /https:\/\/www\.pmel\.noaa\.gov\/tao\/wwv\/data\/wwv\.dat/);
  assert.match(podklady, /e2955bb586667508b3db9a56d4527263dea29c04fea57a58f3c926da3a61cf19/);
});

test("kontrola plošného průměru: Niño3 za El Niño 1997–1998", () => {
  const peak = Math.max(...nino3TemperatureAnomaly.slice(index(1997, 1), index(1998, 12) + 1));
  assert.ok(peak > 3 && peak < 4, `vrchol ${peak} °C`);
  assert.equal(nino3TemperatureAnomaly.indexOf(peak) >= index(1997, 10), true);
});
