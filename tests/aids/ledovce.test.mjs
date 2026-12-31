import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import test from "node:test";
import {
  CASCADE_GLACIERS, E_FOLD_SHARE, EPSILON, OBSERVED,
  adjustmentTime, compareWithObserved, formatCs, oneStageShare, responseShare, roundYears, threeStageShare, yearsToShare,
} from "../../app/lib/aids/ledovce.ts";

const media = new URL("../../public/media/horske-ledovce-mechanismy/", import.meta.url);
const close = (actual, expected, tolerance, message) => assert.ok(Math.abs(actual - expected) <= tolerance, `${message ?? ""} ${actual} vs. ${expected}`);

test("doba přizpůsobení odpovídá tabulce 4 Pelta a Hedlunda", () => {
  // Pelto a Hedlund 2001, tabulka 4 rukopisu: h, b(t) a Tm2 = h / −b(t) v celých letech.
  // Tabulka uvádí celé roky, u Eastonu 11 při podílu 11,5. Proto tolerance jeden rok.
  assert.deepEqual(CASCADE_GLACIERS.map(g => [g.name, g.type, g.thickness, g.loss, g.tableYears]), [
    ["Easton", 1, 75, 6.5, 11], ["Columbia", 2, 100, 4.5, 22], ["South Cascade", 3, 80, 6, 13],
  ]);
  for (const glacier of CASCADE_GLACIERS) close(adjustmentTime(glacier.thickness, glacier.loss), glacier.tableYears, 0.6, glacier.name);
  // Jóhannesson a kol. 1989, úvod: h ~ 100–500 m a −b ~ 1–10 m/rok dávají řádově 10 až 100 let.
  assert.equal(adjustmentTime(100, 10), 10);
  assert.equal(adjustmentTime(500, 5), 100);
  assert.equal(adjustmentTime(100, -5), 20);
});

test("pozorované doby odpovídají článku a studii", () => {
  // Pelto a Hedlund 2001, abstrakt: Ts 4–16 let u 21 ledovců, Tm 20–30, 40–60 a nejméně 60–100 let.
  assert.deepEqual(OBSERVED.firstTurn, { from: 4, to: 16, glaciers: 21 });
  assert.deepEqual(OBSERVED.adjustment[1], { from: 20, to: 30, lowerBound: false });
  assert.deepEqual(OBSERVED.adjustment[2], { from: 40, to: 60, lowerBound: false });
  assert.deepEqual(OBSERVED.adjustment[3], { from: 60, to: 100, lowerBound: true });
});

test("jednostupňová odezva má po době τ za sebou 1 − 1/e", () => {
  close(oneStageShare(20, 20), E_FOLD_SHARE, 1e-12);
  close(E_FOLD_SHARE, 0.632, 0.001);
  assert.equal(oneStageShare(0, 20), 0);
  assert.equal(oneStageShare(-5, 20), 0);
  close(oneStageShare(1e4, 20), 1, 1e-12);
  // Roe a Baker 2014, oddíl 2: jednostupňový model dosáhne (1 − 1/e) v t = τ = 6,7 roku.
  close(yearsToShare("oneStage", E_FOLD_SHARE, 6.73), 6.73, 1e-9);
});

test("třístupňová odezva začíná s nulovým sklonem a doznívá k jedné", () => {
  assert.equal(EPSILON, 1 / Math.sqrt(3));
  const tau = 10;
  assert.equal(threeStageShare(0, tau), 0);
  assert.equal(threeStageShare(-3, tau), 0);
  close(threeStageShare(1e4, tau), 1, 1e-12);
  // Nulová první i druhá derivace v počátku: pro malé t roste jako x³/6, x = t/(ετ).
  for (const t of [0.01, 0.05]) {
    const x = t / (EPSILON * tau);
    close(threeStageShare(t, tau) / (x ** 3 / 6), 1, 0.02, `t = ${t}`);
  }
  close(threeStageShare(1e-3, tau) / 1e-3, 0, 1e-5);
  // Monotónní růst. V prvních čtyřech dobách τ je pomalejší než jednostupňová odezva se stejným τ.
  let previous = 0;
  for (let t = 1; t <= 150; t += 1) {
    const value = threeStageShare(t, tau);
    assert.ok(value >= previous);
    if (t <= 4 * tau) assert.ok(value > previous && value < oneStageShare(t, tau));
    previous = value;
  }
  assert.equal(responseShare("threeStage", 7, tau), threeStageShare(7, tau));
  assert.equal(responseShare("oneStage", 7, tau), oneStageShare(7, tau));
});

test("vzorec pro skok souhlasí s číselnou integrací rovnic 14a–c Roe a Bakera", () => {
  // Bezrozměrný tvar: každá veličina dělená konečnou hodnotou, τ1 = τ2 = τ3 = ετ.
  const tau = 6.73, k = 1 / (EPSILON * tau), dt = 0.001;
  const f = ([h, flux, length]) => [k * (1 - h), k * (h - flux), k * (flux - length)];
  const add = (a, b, c) => a.map((value, i) => value + c * b[i]);
  let state = [0, 0, 0];
  for (let step = 1; step <= 40000; step += 1) {
    const k1 = f(state), k2 = f(add(state, k1, dt / 2)), k3 = f(add(state, k2, dt / 2)), k4 = f(add(state, k3, dt));
    state = state.map((value, i) => value + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6);
    if (step % 2000 === 0) close(state[2], threeStageShare(step * dt, tau), 1e-9, `t = ${step * dt}`);
  }
});

test("třístupňová křivka odpovídá obrázku 7 Roe a Bakera", () => {
  // Odečteno z obr. 7 (čárkovaná černá „3-stage length“, osa t/τ): asi 0,25 v t = τ,
  // asi 0,67 v t = 2τ a asi 0,9 v t = 3τ. Tolerance odpovídá přesnosti odečtu z obrázku.
  close(threeStageShare(1, 1), 0.25, 0.03);
  close(threeStageShare(2, 1), 0.67, 0.03);
  close(threeStageShare(3, 1), 0.89, 0.03);
  // Podíl po době τ nezávisí na τ.
  for (const tau of [5, 12, 80, 400]) close(threeStageShare(tau, tau), 0.2513, 1e-4);
  // Doba na 63 % a 95 % je pevný násobek τ.
  close(yearsToShare("threeStage", E_FOLD_SHARE, 1), 1.881, 0.001);
  close(yearsToShare("threeStage", 0.95, 1), 3.635, 0.001);
  close(threeStageShare(yearsToShare("threeStage", 0.4, 37), 37), 0.4, 1e-9);
});

test("výchozí stav pomůcky a srovnání s pozorováním odpovídají textu článku", () => {
  const [easton, columbia, southCascade] = CASCADE_GLACIERS;
  const t63 = glacier => yearsToShare("threeStage", E_FOLD_SHARE, adjustmentTime(glacier.thickness, glacier.loss));
  // Easton: asi 12 let, na 63 % asi za 22 let, na 95 % asi za 42 let.
  assert.equal(roundYears(adjustmentTime(easton.thickness, easton.loss)), 12);
  assert.equal(roundYears(t63(easton)), 22);
  assert.equal(roundYears(yearsToShare("threeStage", 0.95, adjustmentTime(easton.thickness, easton.loss))), 42);
  assert.equal(compareWithObserved(t63(easton), 1), "within");
  assert.equal(roundYears(t63(columbia)), 42);
  assert.equal(compareWithObserved(t63(columbia), 2), "within");
  assert.equal(roundYears(t63(southCascade)), 25);
  assert.equal(compareWithObserved(t63(southCascade), 3), "shorter");
  // Prostý podíl h / −b je u všech tří kratší než pozorování (Pelto a Hedlund, oddíl o teoretických odhadech).
  for (const glacier of CASCADE_GLACIERS) assert.equal(compareWithObserved(adjustmentTime(glacier.thickness, glacier.loss), glacier.type), "shorter");
  assert.equal(compareWithObserved(45, 1), "longer");
  assert.equal(compareWithObserved(500, 3), "within");
});

test("zpozdene-celo.csv vzniká spuštěním skriptu a souhlasí s modulem pomůcky", async () => {
  const csv = (await readFile(new URL("zpozdene-celo.csv", media), "utf8")).trim();
  const script = fileURLToPath(new URL("zpozdene-celo.mjs", media));
  assert.equal(execFileSync(process.execPath, [script], { encoding: "utf8" }).trim(), csv);
  const rows = csv.split("\n").slice(1).map(line => line.split(","));
  assert.equal(rows.length, CASCADE_GLACIERS.length);
  rows.forEach(([name, type, h, loss, table, tau, shareAtTau, one63, three63, three95, from, to, bound], index) => {
    const glacier = CASCADE_GLACIERS[index];
    assert.deepEqual([name, Number(type), Number(h), Number(loss), Number(table)], [glacier.name, glacier.type, glacier.thickness, glacier.loss, glacier.tableYears]);
    const expected = adjustmentTime(glacier.thickness, glacier.loss);
    close(Number(tau), expected, 0.0051);
    close(Number(shareAtTau), threeStageShare(expected, expected), 0.00051);
    close(Number(one63), yearsToShare("oneStage", E_FOLD_SHARE, expected), 0.0051);
    close(Number(three63), yearsToShare("threeStage", E_FOLD_SHARE, expected), 0.0051);
    close(Number(three95), yearsToShare("threeStage", 0.95, expected), 0.0051);
    const observed = OBSERVED.adjustment[glacier.type];
    assert.deepEqual([Number(from), Number(to), bound === "ano"], [observed.from, observed.to, observed.lowerBound]);
  });
  const check = execFileSync(process.execPath, [script, "--kontrola"], { encoding: "utf8" });
  for (const [, a, b] of check.matchAll(/integrace ([\d.]+), vzorec ([\d.]+)/g)) close(Number(a), Number(b), 1e-6);
});

test("čísla se píší česky a roky se zaokrouhlují podle přesnosti modelu", () => {
  assert.equal(formatCs(6.5, 1), "6,5");
  assert.equal(formatCs(-10), "−10");
  assert.equal(roundYears(21.7), 22);
  assert.equal(roundYears(99.4), 99);
  assert.equal(roundYears(144), 140);
  assert.equal(roundYears(752.4), 750);
});
