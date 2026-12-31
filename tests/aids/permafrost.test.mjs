import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  ALPHA, DAY_SECONDS, STUDY_SURFACE_WARMING, STUDY_YEARS, YEAR_SECONDS,
  amplitudeRatio, dampingDepth, erfc, formatCs, fromBelowAnomaly, i2erfc, ierfc, lagSeconds, reachDepth, warmingAnomaly, waveAnomaly,
} from "../../app/lib/aids/permafrost.ts";

const media = new URL("../../public/media/permafrost-mechanismy/", import.meta.url);
const close = (actual, expected, tolerance, message) => assert.ok(Math.abs(actual - expected) <= tolerance, `${message ?? ""} ${actual} vs. ${expected}`);

test("erfc odpovídá tabulkovým hodnotám", () => {
  // Abramowitz a Stegun, tab. 7.1 (erf x), převedeno na erfc = 1 − erf.
  for (const [x, value] of [[0, 1], [0.5, 0.4795001222], [1, 0.1572992071], [1.5, 0.0338948536], [2, 0.0046777350], [2.5, 0.0004069520], [3, 0.0000220905]]) {
    close(erfc(x), value, 1e-10, `erfc(${x})`);
  }
  close(erfc(-1), 2 - 0.1572992071, 1e-10);
  // Spojitost v místě, kde se střídá řada a řetězový zlomek.
  close(erfc(2 - 1e-9), erfc(2), 1e-10);
});

test("opakované integrály erfc souhlasí s definicí", () => {
  close(ierfc(0), 1 / Math.sqrt(Math.PI), 1e-12);
  close(i2erfc(0), 0.25, 1e-12);
  // Číselná integrace: ierfc(x) = ∫ erfc, i²erfc(x) = ∫ ierfc (Simpsonovo pravidlo do x = 8).
  const integrate = (f, from) => {
    const n = 4000, h = (8 - from) / n;
    let sum = f(from) + f(8);
    for (let i = 1; i < n; i += 1) sum += f(from + i * h) * (i % 2 ? 4 : 2);
    return sum * h / 3;
  };
  for (const x of [0.3, 1, 1.4, 2.2]) {
    close(ierfc(x), integrate(erfc, x), 1e-9, `ierfc(${x})`);
    close(i2erfc(x), integrate(ierfc, x), 1e-9, `i2erfc(${x})`);
  }
});

test("tři průběhy z článku dávají asi 1 °C v 50 m a asi 0,1 °C ve 160 m", () => {
  // Článek podle Lachenbrucha a kol. 1982, s. 18–22: oteplení povrchu o 1,8 °C,
  // 67, 90 a 117 let, ve 160 m zbývá asi 0,1 °C, v 50 m naměřeno asi o 1 °C více.
  assert.deepEqual(STUDY_YEARS, { step: 67, flux: 90, linear: 117 });
  assert.equal(STUDY_SURFACE_WARMING, 1.8);
  for (const course of ["step", "flux", "linear"]) {
    const years = STUDY_YEARS[course];
    close(warmingAnomaly(course, 160, years, 1.8), 0.1, 0.015, `${course} 160 m`);
    close(warmingAnomaly(course, 50, years, 1.8), 1, 0.2, `${course} 50 m`);
    // Rovnice 18 a 20 zprávy: doby platí pro podíl odchylky ve 160 m a na povrchu 0,05.
    close(warmingAnomaly(course, 160, years, 1), 0.05, 0.003, `${course} epsilon`);
    close(reachDepth(course, years, 1.8), 160, 6, `${course} dosah`);
    assert.equal(warmingAnomaly(course, 0, years, 1.8), 1.8);
    assert.equal(warmingAnomaly(course, 50, 0, 1.8), 0);
  }
  close(warmingAnomaly("step", 50, 67, 1.8), 0.978, 0.001);
});

test("dosah roste s odmocninou času a odchylka s hloubkou slábne", () => {
  for (const course of ["step", "flux", "linear"]) {
    close(reachDepth(course, 100, 1.8) / reachDepth(course, 25, 1.8), 2, 1e-6, course);
    let previous = Infinity;
    for (let depth = 0; depth <= 200; depth += 10) {
      const value = warmingAnomaly(course, depth, 80, 1.8);
      assert.ok(value < previous || depth === 0);
      previous = value;
    }
  }
  assert.equal(reachDepth("step", 0, 1.8), 0);
});

test("teplo zdola dává odchylku rostoucí s hloubkou", () => {
  assert.equal(fromBelowAnomaly(0), 0);
  assert.equal(fromBelowAnomaly(50), 1);
  close(fromBelowAnomaly(160), 3.2, 1e-12);
});

test("roční vlna souhlasí s vypocty.csv", async () => {
  const csv = await readFile(new URL("vypocty.csv", media), "utf8");
  const values = Object.fromEntries(csv.trim().split("\n").slice(1).map(line => line.split(",")).map(([, name, value]) => [name, Number(value)]));
  close(ALPHA, values.teplotni_vodivost, 1e-15);
  assert.equal(YEAR_SECONDS, values.perioda);
  close(dampingDepth(YEAR_SECONDS), values.hloubka_e_nasobneho_utlumu, 1e-7);
  for (const depth of [0, 4, 8]) {
    close(amplitudeRatio(depth, YEAR_SECONDS), values[`pomer_amplitud_v_${depth}_m`], 1e-9);
    close(lagSeconds(depth, YEAR_SECONDS) / DAY_SECONDS, values[`zpozdeni_v_${depth}_m`], 1e-5);
  }
  // Hodnoty v textu článku: 4 m → 37 % a 58 dní.
  assert.equal(Math.round(100 * amplitudeRatio(4, YEAR_SECONDS)), 37);
  assert.equal(Math.round(lagSeconds(4, YEAR_SECONDS) / DAY_SECONDS), 58);
  // Maximum v hloubce nastává o vypočtené zpoždění později a má vypočtenou velikost.
  const peak = YEAR_SECONDS / 4 + lagSeconds(4, YEAR_SECONDS);
  close(waveAnomaly(4, peak, YEAR_SECONDS, 10), 10 * amplitudeRatio(4, YEAR_SECONDS), 1e-9);
  assert.ok(waveAnomaly(4, peak - DAY_SECONDS, YEAR_SECONDS, 10) < waveAnomaly(4, peak, YEAR_SECONDS, 10));
  assert.ok(waveAnomaly(4, peak + DAY_SECONDS, YEAR_SECONDS, 10) < waveAnomaly(4, peak, YEAR_SECONDS, 10));
});

test("profil-vrtu.csv vzniká spuštěním skriptu a souhlasí s modulem pomůcky", async () => {
  const csv = (await readFile(new URL("profil-vrtu.csv", media), "utf8")).trim();
  const output = execFileSync(process.execPath, [fileURLToPath(new URL("profil-vrtu.mjs", media))], { encoding: "utf8" }).trim();
  assert.equal(output, csv);
  const courses = { skok_teploty: "step", skok_prisunu_tepla: "flux", rovnomerny_rust: "linear" };
  const rows = csv.split("\n").slice(1).map(line => line.split(","));
  assert.equal(rows.length, 105);
  for (const [course, years, study, depth, value] of rows) {
    close(warmingAnomaly(courses[course], Number(depth), Number(years), 1.8), Number(value), 5.1e-5, `${course} ${years} ${depth}`);
    assert.equal(study === "ano", STUDY_YEARS[courses[course]] === Number(years));
  }
});

test("čísla se píší česky", () => {
  assert.equal(formatCs(1.84, 1), "1,8");
  assert.equal(formatCs(-3.7, 1), "−3,7");
  assert.equal(formatCs(-0.04, 1), "0,0");
  assert.equal(formatCs(58.4), "58");
});
