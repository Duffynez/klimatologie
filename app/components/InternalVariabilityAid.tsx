"use client";

import { useId, useMemo, useState } from "react";
import {
  nino3TemperatureAnomaly,
  warmWaterFirstMonth,
  warmWaterFirstYear,
  warmWaterVolumeAnomaly,
} from "../data/aids/warmWaterLead";
import { bestLag, correlationByLag, monthIndex, plateauAround, type LagCorrelation } from "../lib/aids/warmWaterLead";
import aid from "./InteractiveAid.module.css";
import styles from "./InternalVariabilityAid.module.css";

const maxLag = 12;
const defaultLag = 7;
const lastIndex = warmWaterVolumeAnomaly.length - 1;
const index = (year: number, month: number) => monthIndex(year, month, warmWaterFirstYear, warmWaterFirstMonth);

type Period = { id: string; label: string; phrase: string; start: number; end: number; tickStep: number };

const periods: readonly Period[] = [
  { id: "studie", label: "1980–1999 (období studie)", phrase: "V letech 1980–1999", start: index(1980, 1), end: index(1999, 12), tickStep: 5 },
  { id: "desetileti", label: "2000–2010", phrase: "V letech 2000–2010", start: index(2000, 1), end: index(2010, 12), tickStep: 2 },
  { id: "nedavne", label: "2011–2026", phrase: "Od ledna 2011 do října 2026", start: index(2011, 1), end: lastIndex, tickStep: 5 },
  { id: "vse", label: "1980–2026 (celý záznam)", phrase: "V celém záznamu od ledna 1980 do října 2026", start: 0, end: lastIndex, tickStep: 10 },
];

// Svislé osy mají společnou nulu. Jednomu stupni Celsia odpovídá 1,5 × 10^14 m³,
// což je přibližně poměr obvyklého kolísání obou veličin v celém záznamu.
const temperatureMin = -3.5;
const temperatureMax = 4.5;
const volumePerDegree = 1.5;
const temperatureTicks = [-2, 0, 2, 4];
const correlationMin = -0.2;
const correlationMax = 0.8;
const correlationTicks = [0, 0.2, 0.4, 0.6, 0.8];

function czech(value: number, digits: number) {
  const text = value.toFixed(digits).replace(".", ",");
  return text.startsWith("-") ? `−${text.slice(1)}` : text;
}

function monthsWord(count: number) {
  if (count === 1) return "měsíc";
  if (count >= 2 && count <= 4) return "měsíce";
  return "měsíců";
}

function shiftPhrase(lag: number) {
  return lag === 0 ? "bez posunu" : `při posunu o ${lag} ${monthsWord(lag)}`;
}

type Layout = { width: number; height: number; left: number; right: number; top: number; bottom: number; font: number; narrow: boolean };

const wideSeries: Layout = { width: 720, height: 330, left: 44, right: 44, top: 38, bottom: 34, font: 15, narrow: false };
const narrowSeries: Layout = { width: 360, height: 300, left: 30, right: 30, top: 46, bottom: 28, font: 12.5, narrow: true };
const wideCurve: Layout = { width: 720, height: 246, left: 44, right: 20, top: 40, bottom: 50, font: 15, narrow: false };
const narrowCurve: Layout = { width: 360, height: 256, left: 34, right: 12, top: 36, bottom: 46, font: 12.5, narrow: true };

function SeriesChart({ layout, period, lag, label, clipId }: { layout: Layout; period: Period; lag: number; label: string; clipId: string }) {
  const { width, height, left, right, top, bottom, font, narrow } = layout;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const span = period.end - period.start;
  const x = (i: number) => left + (plotWidth * (i - period.start)) / span;
  const y = (degrees: number) => top + (plotHeight * (temperatureMax - degrees)) / (temperatureMax - temperatureMin);
  const zeroY = y(0);

  let temperaturePath = "";
  let volumePath = "";
  for (let i = period.start; i <= period.end; i += 1) {
    temperaturePath += `${i === period.start ? "M" : "L"}${x(i).toFixed(1)} ${y(nino3TemperatureAnomaly[i]).toFixed(1)}`;
    volumePath += `${i === period.start ? "M" : "L"}${x(i + lag).toFixed(1)} ${y(warmWaterVolumeAnomaly[i] / volumePerDegree).toFixed(1)}`;
  }
  const areaPath = `${volumePath}L${x(period.end + lag).toFixed(1)} ${zeroY.toFixed(1)}L${x(period.start + lag).toFixed(1)} ${zeroY.toFixed(1)}Z`;

  const firstYear = warmWaterFirstYear + Math.floor(period.start / 12);
  const lastYear = warmWaterFirstYear + Math.floor(period.end / 12);
  const step = narrow && period.tickStep === 2 ? 5 : period.tickStep;
  const years: number[] = [];
  for (let year = Math.ceil(firstYear / step) * step; year <= lastYear; year += step) years.push(year);

  return (
    <svg className={`${aid.chart} ${narrow ? styles.narrow : styles.wide}`} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} fontSize={font}>
      <defs>
        <clipPath id={clipId}><rect x={left} y={top} width={plotWidth} height={plotHeight} /></clipPath>
      </defs>
      {temperatureTicks.map((tick) => (
        <g key={tick}>
          <line className={tick === 0 ? styles.zero : styles.grid} x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} />
          <text className={styles.tick} x={left - 6} y={y(tick) + font * 0.35} textAnchor="end">{czech(tick, 0)}</text>
          <text className={styles.tick} x={width - right + 6} y={y(tick) + font * 0.35}>{czech(tick * volumePerDegree, 0)}</text>
        </g>
      ))}
      {years.map((year) => (
        <g key={year}>
          <line className={styles.grid} x1={x(index(year, 1))} x2={x(index(year, 1))} y1={top} y2={height - bottom + 5} />
          <text className={styles.tick} x={x(index(year, 1))} y={height - bottom + font + 7} textAnchor={x(index(year, 1)) < left + 20 ? "start" : "middle"}>{year}</text>
        </g>
      ))}
      {narrow ? (
        <>
          <text className={styles.axisTemperature} x={4} y={font + 2}>teplota hladiny</text>
          <text className={styles.axisTemperature} x={4} y={font * 2 + 6}>(°C)</text>
          <text className={styles.axisVolume} x={width - 4} y={font + 2} textAnchor="end">zásoba teplé vody</text>
          <text className={styles.axisVolume} x={width - 4} y={font * 2 + 6} textAnchor="end">(10¹⁴ m³)</text>
        </>
      ) : (
        <>
          <text className={styles.axisTemperature} x={6} y={font + 6}>odchylka teploty hladiny (°C)</text>
          <text className={styles.axisVolume} x={width - 6} y={font + 6} textAnchor="end">odchylka zásoby teplé vody (10¹⁴ m³)</text>
        </>
      )}
      <g clipPath={`url(#${clipId})`}>
        <path className={styles.volumeArea} d={areaPath} />
        <path className={styles.volumeLine} d={volumePath} />
        <path className={styles.temperature} d={temperaturePath} />
      </g>
    </svg>
  );
}

function CurveChart({ layout, curve, lag, best, label }: { layout: Layout; curve: readonly LagCorrelation[]; lag: number; best: LagCorrelation; label: string }) {
  const { width, height, left, right, top, bottom, font, narrow } = layout;
  const plotWidth = width - left - right;
  const plotHeight = height - top - bottom;
  const x = (months: number) => left + 14 + ((plotWidth - 28) * months) / maxLag;
  const y = (r: number) => top + (plotHeight * (correlationMax - r)) / (correlationMax - correlationMin);
  const current = curve[lag];
  const anchor = (months: number) => (months <= 1 ? "start" : months >= maxLag - 1 ? "end" : "middle");
  const nudge = (months: number) => (months <= 1 ? -8 : months >= maxLag - 1 ? 8 : 0);
  const same = best.lag === lag;

  return (
    <svg className={`${aid.chart} ${narrow ? styles.narrow : styles.wide}`} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label} fontSize={font}>
      {correlationTicks.map((tick) => (
        <g key={tick}>
          <line className={tick === 0 ? styles.zero : styles.grid} x1={left} x2={width - right} y1={y(tick)} y2={y(tick)} />
          <text className={styles.tick} x={left - 6} y={y(tick) + font * 0.35} textAnchor="end">{czech(tick, 1)}</text>
        </g>
      ))}
      {curve.map((point) => (
        (!narrow || point.lag % 2 === 0) && <text key={point.lag} className={styles.tick} x={x(point.lag)} y={height - bottom + font + 6} textAnchor="middle">{point.lag}</text>
      ))}
      <text className={styles.tick} x={left + plotWidth / 2} y={height - 8} textAnchor="middle">o kolik měsíců je zásoba posunutá později</text>
      <text className={styles.tick} x={4} y={font + 4}>korelace</text>
      <line className={styles.currentGuide} x1={x(lag)} x2={x(lag)} y1={y(current.r)} y2={height - bottom} />
      <path className={styles.curve} d={curve.map((point, i) => `${i === 0 ? "M" : "L"}${x(point.lag).toFixed(1)} ${y(point.r).toFixed(1)}`).join("")} />
      {curve.map((point) => <circle key={point.lag} className={styles.dot} cx={x(point.lag)} cy={y(point.r)} r={narrow ? 3 : 3.5} />)}
      <circle className={styles.bestRing} cx={x(best.lag)} cy={y(best.r)} r={narrow ? 10 : 11} />
      {!same && (
        <>
          <line className={styles.bestLeader} x1={x(best.lag)} x2={x(best.lag)} y1={top - 4} y2={y(best.r) - (narrow ? 10 : 11)} />
          <text className={styles.bestLabel} x={Math.min(Math.max(x(best.lag), left + (narrow ? 78 : 76)), width - right - (narrow ? 44 : 56))} y={top - 9} textAnchor="middle">nejvyšší {czech(best.r, 2)}</text>
        </>
      )}
      <circle className={styles.current} cx={x(lag)} cy={y(current.r)} r={narrow ? 6 : 7} />
      <text className={styles.currentLabel} x={x(lag) + nudge(lag)} y={y(current.r) - (narrow ? 15 : 17)} textAnchor={anchor(lag)}>
        {same ? `${czech(current.r, 2)}, nejvyšší` : czech(current.r, 2)}
      </text>
    </svg>
  );
}

export function InternalVariabilityAid() {
  const [periodId, setPeriodId] = useState(periods[0].id);
  const [lag, setLag] = useState(defaultLag);
  const sliderId = useId();
  const clipBase = useId().replace(/[^a-zA-Z0-9]/g, "");
  const period = periods.find((item) => item.id === periodId) ?? periods[0];

  const curve = useMemo(
    () => correlationByLag(warmWaterVolumeAnomaly, nino3TemperatureAnomaly, 0, maxLag, period.start, period.end),
    [period],
  );
  const best = bestLag(curve);
  const plateau = plateauAround(curve);
  const current = curve[lag];
  const shiftText = lag === 0 ? "bez posunu" : `o ${lag} ${monthsWord(lag)} později`;
  const plateauText = plateau.from === plateau.to
    ? `o ${plateau.to} ${monthsWord(plateau.to)}`
    : `o ${plateau.from} až ${plateau.to} ${monthsWord(plateau.to)}`;

  const seriesLabel = `Graf pro období ${period.label}. Plná čára ukazuje odchylku teploty hladiny v oblasti Niño3 ve stupních Celsia, vybarvená plocha odchylku zásoby teplé vody v rovníkovém Pacifiku v jednotkách 10 na čtrnáctou krychlového metru, zakreslenou ${shiftText}. Korelace obou průběhů je ${czech(current.r, 2)}.`;
  const curveLabel = `Graf korelace zásoby teplé vody s teplotou hladiny pro posuny 0 až ${maxLag} měsíců v období ${period.label}. Zvolený posun ${lag} ${monthsWord(lag)} dává korelaci ${czech(current.r, 2)}. Nejvyšší korelace ${czech(best.r, 2)} vychází ${shiftPhrase(best.lag)}.`;

  return (
    <>
      <div role="group" aria-labelledby={`${sliderId}-obdobi`}>
        <p className={styles.periodLabel} id={`${sliderId}-obdobi`}>Období</p>
        <div className={aid.buttonRow}>
          {periods.map((item) => (
            <button key={item.id} type="button" className={aid.button} aria-pressed={item.id === period.id} onClick={() => setPeriodId(item.id)}>
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <div>
        <SeriesChart layout={wideSeries} period={period} lag={lag} label={seriesLabel} clipId={`${clipBase}-siroky`} />
        <SeriesChart layout={narrowSeries} period={period} lag={lag} label={seriesLabel} clipId={`${clipBase}-uzky`} />
      </div>
      <ul className={aid.legend}>
        <li><span className={`${aid.swatch} ${styles.lineSwatch}`} aria-hidden="true" />plná čára: teplota hladiny v oblasti Niño3, levá osa</li>
        <li><span className={styles.areaSwatch} aria-hidden="true" />vybarvená plocha: zásoba teplé vody zakreslená {shiftText}, pravá osa</li>
      </ul>

      <div className={aid.controls}>
        <div className={aid.control}>
          <label htmlFor={sliderId}>
            Posun zásoby teplé vody: <span className={aid.controlValue}>{shiftText}</span>
          </label>
          <input
            id={sliderId}
            type="range"
            min={0}
            max={maxLag}
            step={1}
            value={lag}
            aria-valuetext={`${lag} ${monthsWord(lag)}`}
            onChange={(event) => setLag(Number(event.target.value))}
          />
        </div>
      </div>

      <output className={aid.readout} aria-live="polite" htmlFor={sliderId}>
        {period.phrase} vychází {shiftPhrase(lag)} korelace <strong>{czech(current.r, 2)}</strong>.{" "}
        {best.lag === lag
          ? "Mezi posuny 0 až 12 měsíců je to nejvyšší hodnota."
          : <>Nejvyšší korelace, <strong>{czech(best.r, 2)}</strong>, vychází {shiftPhrase(best.lag)}.</>}{" "}
        {plateau.from !== plateau.to && <>Vrchol je plochý, při posunu {plateauText} se korelace liší nejvýše o 0,02.{" "}</>}
        {best.lag > 0
          ? <>Zásoba teplé vody se v tomto období měnila přibližně {plateauText} dřív než teplota hladiny.</>
          : <>V tomto období se zásoba teplé vody a teplota hladiny měnily nejčastěji současně.</>}
      </output>

      <div>
        <p className={styles.chartTitle}>Korelace podle posunu</p>
        <CurveChart layout={wideCurve} curve={curve} lag={lag} best={best} label={curveLabel} />
        <CurveChart layout={narrowCurve} curve={curve} lag={lag} best={best} label={curveLabel} />
      </div>
      <p className={aid.note}>
        Výpočet při tomto posunu porovnává {current.pairs} dvojic měsíců. Vyplněný bod označuje zvolený posun, kroužek posun s nejvyšší korelací.
      </p>
    </>
  );
}
