"use client";

import { useId, useState } from "react";
import { co2OriginYears } from "../data/aids/co2Origin";
import { billions, cumulativeSeries, decimalsFor, formatCs, niceTicks, periodSummary } from "../lib/aids/co2Origin";
import aid from "./InteractiveAid.module.css";
import styles from "./CarbonDioxideOriginAid.module.css";

const W = 640, H = 414, LEFT = 52, TOP = 84, BOTTOM = 376;
const FIRST = co2OriginYears[0].year;
const LAST = co2OriginYears[co2OriginYears.length - 1].year;
const TABLE_FROM = 2015; // desetiletí z tabulky v článku
const ANNUAL_TICKS = [0, 4, 8, 12];
const ANNUAL_MAX = 13;

type View = "annual" | "cumulative";

function yearTicks(first: number, last: number) {
  const step = [1, 2, 5, 10, 20].find(candidate => (last - first) / candidate <= 5) ?? 20;
  const ticks: number[] = [];
  for (let year = Math.ceil(first / step) * step; year <= last; year += step) ticks.push(year);
  return ticks;
}

export function CarbonDioxideOriginAid() {
  const id = useId();
  const [from, setFrom] = useState(FIRST);
  const [to, setTo] = useState(LAST);
  const [view, setView] = useState<View>("annual");

  const summary = periodSummary(co2OriginYears, from, to);
  const decimals = decimalsFor(summary.years);
  const percent = Math.round(100 * summary.airborneShare);
  const period = from === to ? `V roce ${from}` : `V letech ${from}–${to}`;
  const perYear = (value: number) => summary.years > 1 ? ` (v průměru ${formatCs(value / summary.years, 1)} za rok)` : "";
  const imbalanceShown = Number(Math.abs(summary.imbalance).toFixed(decimals));

  const first = `${period} lidé vypustili ${billions(summary.emissions, decimals)} tun uhlíku${perYear(summary.emissions)}. `
    + `V atmosféře přibylo ${billions(summary.growth, decimals)} tun${perYear(summary.growth)}, tedy asi ${percent} %. `
    + `Zbytek, ${billions(summary.remainder, decimals)} tun, musely v součtu pohltit oceán a pevnina.`;
  const second = `Odhady pohlcování z oceánských a pevninských měření a výpočtů dávají za stejné období ${billions(summary.sinks, decimals)} tun `
    + `(oceán ${formatCs(summary.ocean, decimals)}, pevnina ${formatCs(summary.land, decimals)}). `
    + (imbalanceShown === 0 ? "Po zaokrouhlení se se zbytkem shodují."
      : `To je o ${billions(imbalanceShown, decimals)} tun ${summary.imbalance > 0 ? "méně" : "více"} než uvedený zbytek.`);
  const third = summary.years < 10
    ? "Období kratší než deset let zachycuje hlavně výkyvy mezi roky. Sucha, požáry a změny proudění v oceánu mění, kolik uhlíku oceán a pevnina pojmou, a bilance se v jednotlivých letech neuzavírá přesně."
    : null;

  const right = view === "annual" ? W - 14 : W - 76;
  const yAt = (value: number, max: number) => BOTTOM - (BOTTOM - TOP) * value / max;

  let chart;
  let description: string;
  if (view === "annual") {
    const band = (right - LEFT) / co2OriginYears.length;
    const xAt = (year: number) => LEFT + (year - FIRST) * band;
    const point = (row: { year: number; growth: number }) => `${(xAt(row.year) + band / 2).toFixed(1)},${yAt(row.growth, ANNUAL_MAX).toFixed(1)}`;
    const inside = co2OriginYears.filter(row => row.year >= from && row.year <= to);
    description = `Sloupcový graf ročních emisí uhlíku z fosilních paliv, průmyslu a změn využití půdy v letech ${FIRST}–${LAST} a čára změřeného ročního přírůstku v atmosféře. `
      + `Čára leží v každém roce pod vrcholem sloupce. Zvýrazněno je období ${from}–${to}. ${first}`;
    chart = <>
      <rect className={styles.window} x={xAt(from)} y={TOP} width={xAt(to + 1) - xAt(from)} height={BOTTOM - TOP} />
      {ANNUAL_TICKS.map(value => <g key={value}>
        <line className={value === 0 ? styles.axis : styles.grid} x1={LEFT} x2={right} y1={yAt(value, ANNUAL_MAX)} y2={yAt(value, ANNUAL_MAX)} />
        <text className={styles.tick} x={LEFT - 8} y={yAt(value, ANNUAL_MAX) + 5} textAnchor="end">{value}</text>
      </g>)}
      <text className={styles.axisTitle} x={8} y={24}>Miliardy tun uhlíku za rok</text>
      {[1960, 1980, 2000, 2020].map(year => <text key={year} className={styles.tick} x={xAt(year) + band / 2} y={BOTTOM + 26} textAnchor="middle">{year}</text>)}
      {co2OriginYears.map(row => {
        const selected = row.year >= from && row.year <= to;
        const x = xAt(row.year) + 1;
        const fossilTop = yAt(row.fossil, ANNUAL_MAX);
        const totalTop = yAt(row.fossil + row.landUse, ANNUAL_MAX);
        return <g key={row.year} className={selected ? undefined : styles.outside}>
          <rect className={styles.fossil} x={x} y={fossilTop} width={band - 2} height={BOTTOM - fossilTop} />
          <rect className={styles.landUse} x={x} y={totalTop} width={band - 2} height={fossilTop - totalTop} />
        </g>;
      })}
      {from > FIRST ? <line className={styles.windowEdge} x1={xAt(from)} x2={xAt(from)} y1={TOP} y2={BOTTOM} /> : null}
      {to < LAST ? <line className={styles.windowEdge} x1={xAt(to + 1)} x2={xAt(to + 1)} y1={TOP} y2={BOTTOM} /> : null}
      <polyline className={`${styles.growthLine} ${styles.outside}`} points={co2OriginYears.map(point).join(" ")} />
      <polyline className={styles.growthHalo} points={inside.map(point).join(" ")} />
      <polyline className={styles.growthLine} points={inside.map(point).join(" ")} />
      {inside.map(row => <circle key={row.year} className={styles.growthDot} cx={xAt(row.year) + band / 2} cy={yAt(row.growth, ANNUAL_MAX)} r={3.2} />)}
    </>;
  } else {
    const series = cumulativeSeries(co2OriginYears, from, to);
    const start = series[0].year;
    const end = series[series.length - 1];
    const ticks = niceTicks(end.emissions);
    const max = ticks[ticks.length - 1];
    const xAt = (year: number) => LEFT + (right - LEFT) * (year - start) / (to - start);
    const emitted = series.map(item => `${xAt(item.year).toFixed(1)},${yAt(item.emissions, max).toFixed(1)}`);
    const grown = series.map(item => `${xAt(item.year).toFixed(1)},${yAt(item.growth, max).toFixed(1)}`);
    const growthLabelY = yAt(end.growth, max) + 5;
    const emittedLabelY = Math.min(yAt(end.emissions, max) + 5, growthLabelY - 26);
    description = `Čárový graf uhlíku nastřádaného od začátku roku ${from} do konce roku ${to}. Přerušovaná čára ukazuje, kolik by ho ve vzduchu přibylo, kdyby v něm zůstaly všechny emise. `
      + `Plná čára ukazuje změřený přírůstek v atmosféře a leží pod ní. ${first}`;
    chart = <>
      {ticks.map(value => <g key={value}>
        <line className={value === 0 ? styles.axis : styles.grid} x1={LEFT} x2={right} y1={yAt(value, max)} y2={yAt(value, max)} />
        <text className={styles.tick} x={LEFT - 8} y={yAt(value, max) + 5} textAnchor="end">{formatCs(value, max < 5 ? 1 : 0)}</text>
      </g>)}
      <text className={styles.axisTitle} x={8} y={24}>Miliardy tun uhlíku</text>
      <text className={styles.axisTitle} x={8} y={52}>od začátku roku {from}, stav na konci roku</text>
      {yearTicks(start, to).map(year => <text key={year} className={styles.tick} x={xAt(year)} y={BOTTOM + 26} textAnchor="middle">{year}</text>)}
      <polygon className={styles.absorbed} points={[...emitted, ...grown.slice().reverse()].join(" ")} />
      <polyline className={styles.emittedLine} points={emitted.join(" ")} />
      <polyline className={`${styles.growthLine} ${styles.cumulativeGrowth}`} points={grown.join(" ")} />
      <text className={`${styles.endLabel} ${styles.endEmitted}`} x={right + 8} y={emittedLabelY}>{formatCs(end.emissions, decimals)}</text>
      <text className={`${styles.endLabel} ${styles.endGrowth}`} x={right + 8} y={growthLabelY}>{formatCs(end.growth, decimals)}</text>
    </>;
  }

  const setRange = (nextFrom: number, nextTo: number) => { setFrom(nextFrom); setTo(nextTo); };

  return <>
    <svg className={`${aid.chart} ${styles.budgetChart}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={description}>{chart}</svg>

    {view === "annual" ? <ul className={aid.legend}>
      <li><span className={`${aid.swatch} ${styles.box} ${styles.colorFossil}`} aria-hidden="true" />spodní část sloupce: fosilní paliva a průmysl</li>
      <li><span className={`${aid.swatch} ${styles.box} ${styles.colorLandUse}`} aria-hidden="true" />horní část sloupce: změny využití půdy</li>
      <li><span className={`${aid.swatch} ${styles.colorGrowth}`} aria-hidden="true" />čára s body: změřený přírůstek v atmosféře</li>
    </ul> : <ul className={aid.legend}>
      <li><span className={`${aid.swatch} ${styles.dashed} ${styles.colorFossil}`} aria-hidden="true" />přerušovaná čára: kdyby všechny emise zůstaly ve vzduchu</li>
      <li><span className={`${aid.swatch} ${styles.colorGrowth}`} aria-hidden="true" />plná čára: změřený přírůstek v atmosféře</li>
      <li><span className={`${aid.swatch} ${styles.box} ${styles.colorAbsorbed}`} aria-hidden="true" />plocha mezi čarami: pohltily oceán a pevnina</li>
    </ul>}

    <output className={aid.readout} aria-live="polite">
      <span className={styles.sentence}>{first}</span>
      <span className={styles.sentence}>{second}</span>
      {third ? <span className={styles.sentence}>{third}</span> : null}
    </output>

    <div className={aid.controls}>
      <div className={aid.control}>
        <label htmlFor={`${id}-od`}>Od roku: <span className={aid.controlValue}>{from}</span></label>
        <input id={`${id}-od`} type="range" min={FIRST} max={LAST} step={1} value={from}
          onChange={event => { const value = Number(event.target.value); setRange(value, Math.max(value, to)); }} />
      </div>
      <div className={aid.control}>
        <label htmlFor={`${id}-do`}>Do roku: <span className={aid.controlValue}>{to}</span></label>
        <input id={`${id}-do`} type="range" min={FIRST} max={LAST} step={1} value={to}
          onChange={event => { const value = Number(event.target.value); setRange(Math.min(value, from), value); }} />
      </div>
      <fieldset className={styles.group}>
        <legend>Období</legend>
        <div className={aid.buttonRow}>
          <button type="button" className={aid.button} aria-pressed={from === FIRST && to === LAST} onClick={() => setRange(FIRST, LAST)}>Celý záznam {FIRST}–{LAST}</button>
          <button type="button" className={aid.button} aria-pressed={from === TABLE_FROM && to === LAST} onClick={() => setRange(TABLE_FROM, LAST)}>Desetiletí z tabulky {TABLE_FROM}–{LAST}</button>
        </div>
      </fieldset>
      <fieldset className={styles.group}>
        <legend>Zobrazení</legend>
        <div className={aid.buttonRow}>
          <button type="button" className={aid.button} aria-pressed={view === "annual"} onClick={() => setView("annual")}>Rok po roce</button>
          <button type="button" className={aid.button} aria-pressed={view === "cumulative"} onClick={() => setView("cumulative")}>Nastřádáno za období</button>
        </div>
      </fieldset>
    </div>
  </>;
}
