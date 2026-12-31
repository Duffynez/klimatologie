import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import {
  AID_LIMITS, ALOHA_SAMPLE, ALOHA_TEST, alohaEndPCO2, compareSamples, equilibriumConstants,
  hydrogenPercentChange, pHSlopePerDecade, solveSeawater,
} from "../../app/lib/aids/phOceanu.ts";

const media = new URL("../../public/media/okyselovani-oceanu-mechanismus/", import.meta.url);
const readCsv = name => {
  const [header, ...lines] = readFileSync(new URL(name, media), "utf8").trim().split(/\r?\n/);
  const names = header.split(",");
  return lines.map(line => Object.fromEntries(line.split(",").map((cell, index) => [names[index], cell])));
};
const relative = (actual, expected) => Math.abs(actual / expected - 1);
const mean = values => values.reduce((sum, value) => sum + value, 0) / values.length;

function regression(points) {
  const mx = mean(points.map(([x]) => x));
  const my = mean(points.map(([, y]) => y));
  const sxx = points.reduce((sum, [x]) => sum + (x - mx) ** 2, 0);
  const slope = points.reduce((sum, [x, y]) => sum + (x - mx) * (y - my), 0) / sxx;
  const residual = points.reduce((sum, [x, y]) => sum + (y - my - slope * (x - mx)) ** 2, 0);
  return { slope, standardError: Math.sqrt(residual / (points.length - 2) / sxx) };
}

const reference = readCsv("pyco2sys-kontrola.csv").map(row => Object.fromEntries(Object.entries(row).map(([key, value]) => [key, Number(value)])));

test("rovnovážné konstanty souhlasí s PyCO2SYS (Weiss 1974, Lueker 2000, Dickson 1990, Uppström 1974)", () => {
  for (const row of reference) {
    const k = equilibriumConstants(row.temperature, row.salinity);
    assert.ok(relative(k.k0, row.k_CO2) < 1e-6, "K0");
    assert.ok(relative(k.k1, row.k_carbonic_1) < 1e-6, "K1");
    assert.ok(relative(k.k2, row.k_carbonic_2) < 1e-6, "K2");
    assert.ok(relative(k.kB, row.k_borate) < 1e-6, "KB");
    assert.ok(relative(k.fugacityFactor, row.fugacity_factor) < 1e-6, "fugacita");
    assert.ok(relative(k.totalBoron * 1e6, row.total_borate) < 1e-6, "celkový bor");
    // KW převádíme na celkovou stupnici přibližně (−0,015 podle příručky Dicksona a kol. 2007), PyCO2SYS přesně.
    assert.ok(relative(k.kW, row.k_water) < 0.01, "KW");
  }
});

test("konstanty při S = 35 a 25 °C dávají kontrolní hodnoty příručky Dicksona a kol. 2007, kap. 5", () => {
  const k = equilibriumConstants(25, 35);
  // Rovnice 30 (Weiss 1974): ln K0 = −3,5617.
  assert.equal(Math.log(k.k0).toFixed(4), "-3.5617");
  // Rovnice 40 a 43 (Lueker a kol. 2000): log10 K1 = −5,8472, log10 K2 = −8,9660.
  assert.equal(Math.log10(k.k1).toFixed(4), "-5.8472");
  assert.equal(Math.log10(k.k2).toFixed(4), "-8.9660");
  // Rovnice 37 (Dickson 1990): ln KB = −19,7964.
  assert.equal(Math.log(k.kB).toFixed(4), "-19.7964");
  // Rovnice 62 (Millero 1995, stálý člen snížený o 0,015): ln KW = −30,434.
  assert.equal(Math.log(k.kW).toFixed(3), "-30.434");
  // Tabulka 2 (Uppström 1974): celkový bor 0,000416 mol/kg při slanosti 35.
  assert.equal(k.totalBoron.toFixed(6), "0.000416");
});

test("oprava na fugacitu: viriálové koeficienty dávají kontrolní hodnoty příručky (rovnice 25 a 27)", () => {
  // Příručka: B(CO2, 298,15 K) = −123,2 cm³/mol, δ(CO2–vzduch) = 22,5 cm³/mol.
  const t = 298.15;
  const expected = Math.exp((-123.2 + 2 * 22.5) * 1.01325 / (83.1451 * t));
  // Kontrolní hodnoty jsou zaokrouhlené na desetinu cm³/mol, proto volnější mez.
  assert.ok(relative(equilibriumConstants(25, 35).fugacityFactor, expected) < 1e-5);
});

test("celý výpočet souhlasí s PyCO2SYS na 0,0001 pH a 0,1 µmol/kg", () => {
  for (const row of reference) {
    const state = solveSeawater({ pCO2: row.pco2, temperature: row.temperature, salinity: row.salinity, alkalinity: row.alkalinity });
    assert.ok(Math.abs(state.pH - row.pH_total) < 0.0001, `pH ${state.pH} proti ${row.pH_total}`);
    assert.ok(Math.abs(state.dissolvedCO2 - row.aqueous_CO2) < 0.01);
    assert.ok(Math.abs(state.bicarbonate - row.bicarbonate) < 0.1);
    assert.ok(Math.abs(state.carbonate - row.carbonate) < 0.1);
    assert.ok(Math.abs(state.totalCarbon - row.dic) < 0.1);
  }
});

test("vlastnosti vzorku odpovídají průměrům odběrů ALOHA 1988–2007", () => {
  const rows = readCsv("aloha-povrch-1988-2007.csv");
  const numbers = name => rows.filter(row => row[name] !== "").map(row => Number(row[name]));
  assert.equal(rows[0].date, "1988-10-31");
  assert.equal(rows.at(-1).date, "2007-12-21");
  assert.ok(Math.abs(mean(numbers("alkalinity_at_salinity_35_umol_kg")) - ALOHA_SAMPLE.alkalinity) < 0.5);
  assert.ok(Math.abs(mean(numbers("salinity")) - ALOHA_SAMPLE.salinity) < 0.1);
  assert.ok(Math.abs(mean(numbers("temperature_c")) - ALOHA_SAMPLE.temperature) < 0.2);
  const years = (Date.parse(rows.at(-1).date) - Date.parse(rows[0].date)) / (365.25 * 86400e3);
  assert.ok(Math.abs(years - ALOHA_TEST.years) < 0.01);
});

test("uložené odběry dávají sklony pH publikované v Dore a kol. 2009", () => {
  const rows = readCsv("aloha-povrch-1988-2007.csv");
  const fit = name => regression(rows.filter(row => row[name] !== "").map(row => [Date.parse(row.date) / (365.25 * 86400e3), Number(row[name])]));
  const calculated = fit("ph_calculated_in_situ");
  const measured = fit("ph_measured_in_situ");
  assert.equal(calculated.slope.toFixed(4), "-0.0019");
  assert.equal(calculated.standardError.toFixed(4), "0.0002");
  // Dnešní verze souboru dává −0,00135 za rok, publikovaná hodnota je −0,0014.
  assert.ok(Math.abs(measured.slope - -0.0014) < 0.0001);
  assert.equal(measured.standardError.toFixed(4), "0.0002");
  assert.equal(ALOHA_TEST.published.fromCarbonAndAlkalinity.slope, -0.019);
  assert.equal(ALOHA_TEST.published.measuredOptically.slope, -0.014);
});

test("havajská předpověď: sklon pH vyjde jako v Dore a kol. 2009 (−0,016 za desetiletí)", () => {
  assert.equal(Math.round(alohaEndPCO2()), 372);
  const slope = pHSlopePerDecade();
  assert.equal(slope.toFixed(3), "-0.016");
  assert.ok(Math.abs(slope - ALOHA_TEST.published.expected.slope) < 0.001);
  // Citlivost na volbu počátečního CO₂, teploty a na nejistotu publikovaného růstu CO₂.
  const variants = [
    pHSlopePerDecade(330), pHSlopePerDecade(350),
    pHSlopePerDecade(340, 1.68, ALOHA_TEST.years, 20), pHSlopePerDecade(340, 1.68, ALOHA_TEST.years, 30),
    pHSlopePerDecade(340, 1.65), pHSlopePerDecade(340, 1.71),
  ];
  for (const variant of variants) assert.ok(variant < -0.0159 && variant > -0.0170, `sklon ${variant}`);
});

test("výchozí stav pomůcky: uhlíku přibude, uhličitanu ubude, pH klesne", () => {
  const result = compareSamples(ALOHA_TEST.startPCO2, 372);
  assert.equal(result.start.pH.toFixed(2), "8.10");
  assert.equal(result.end.pH.toFixed(2), "8.07");
  assert.equal(result.pHChange.toFixed(3), "-0.031");
  assert.equal(result.hydrogenPercent.toFixed(1), "7.5");
  assert.equal(result.carbonatePercent.toFixed(1), "-5.3");
  assert.equal(result.bicarbonatePercent.toFixed(1), "1.8");
  assert.equal(result.dissolvedCO2Percent.toFixed(1), "9.4");
  assert.ok(result.totalCarbonPercent > 0.9 && result.totalCarbonPercent < 1.1);
});

test("tlumení: zdvojnásobení CO₂ nezdvojnásobí vodíkové ionty, ale pH přesto klesne", () => {
  const result = compareSamples(AID_LIMITS.pCO2.min, AID_LIMITS.pCO2.max);
  assert.ok(Math.abs(result.dissolvedCO2Percent - 100) < 1e-9);
  assert.ok(result.hydrogenPercent > 60 && result.hydrogenPercent < 90);
  assert.ok(result.pHChange < -0.2);
  assert.ok(result.carbonatePercent < -30);
});

test("přepočet pH na vodíkové ionty odpovídá příkladu v článku (8,2 → 8,1 je asi 26 %)", () => {
  assert.equal(hydrogenPercentChange(8.2, 8.1).toFixed(0), "26");
});

test("veřejná kopie výpočtu dává stejné výsledky jako modul webu", async () => {
  const copy = await import(new URL("vzorek-vody.mjs", media).href);
  assert.deepEqual(copy.compareSamples(340, 372, 25), compareSamples(340, 372, 25));
  assert.equal(copy.pHSlopePerDecade(), pHSlopePerDecade());
});
