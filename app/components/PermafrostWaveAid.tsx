"use client";

import { useId, useState } from "react";
import { DAY_SECONDS, YEAR_SECONDS, amplitudeRatio, formatCs, lagSeconds, waveAnomaly } from "../lib/aids/permafrost";
import aid from "./InteractiveAid.module.css";
import styles from "./PermafrostAid.module.css";

const W = 520, H = 372, LEFT = 56, RIGHT = 506, TOP = 76, BOTTOM = 316;
const AMPLITUDE = 10; // °C, výkyv povrchu z příkladu v článku
const xAt = (share: number) => LEFT + (RIGHT - LEFT) * share;
const yAt = (anomaly: number) => (TOP + BOTTOM) / 2 - (BOTTOM - TOP) / 2 * anomaly / AMPLITUDE;

type PeriodId = "day" | "tenDays" | "year";
const periods: { id: PeriodId; label: string; seconds: number; name: string; ticks: string[]; axis: string }[] = [
  { id: "day", label: "Den", seconds: DAY_SECONDS, name: "denního", ticks: ["0", "6", "12", "18", "24"], axis: "hodiny" },
  { id: "tenDays", label: "10 dní", seconds: 10 * DAY_SECONDS, name: "desetidenního", ticks: ["0", "2,5", "5", "7,5", "10"], axis: "dny" },
  { id: "year", label: "Rok", seconds: YEAR_SECONDS, name: "ročního", ticks: ["0", "91", "183", "274", "365"], axis: "dny" },
];

function lagText(period: PeriodId, seconds: number) {
  if (period === "day") {
    const hours = Math.round(seconds / 3600);
    return `${hours} ${hours === 1 ? "hodinu" : hours >= 2 && hours <= 4 ? "hodiny" : "hodin"}`;
  }
  if (period === "tenDays") return `${formatCs(seconds / DAY_SECONDS, 1)} dne`;
  const days = Math.round(seconds / DAY_SECONDS);
  return `${days} ${days === 1 ? "den" : days >= 2 && days <= 4 ? "dny" : "dní"}`;
}

export function PermafrostWaveAid() {
  const id = useId();
  const [depth, setDepth] = useState(4);
  const [periodId, setPeriodId] = useState<PeriodId>("year");
  const period = periods.find(item => item.id === periodId) ?? periods[2];
  const P = period.seconds;

  const ratio = amplitudeRatio(depth, P);
  const lag = lagSeconds(depth, P);
  const percent = Math.round(100 * ratio);
  const negligible = ratio < 0.01;
  const depthText = `${formatCs(depth, Number.isInteger(depth) ? 0 : Number.isInteger(depth * 2) ? 1 : 2)} m`;
  const lagLabel = lagText(periodId, lag);
  const lagRounded = periodId === "day" ? Math.round(lag / 3600) : periodId === "tenDays" ? Number((lag / DAY_SECONDS).toFixed(1)) : Math.round(lag / DAY_SECONDS);

  const surface: string[] = [];
  const deep: string[] = [];
  for (let step = 0; step <= 120; step += 1) {
    const share = step / 120;
    surface.push(`${xAt(share).toFixed(1)},${yAt(waveAnomaly(0, share * P, P, AMPLITUDE)).toFixed(1)}`);
    deep.push(`${xAt(share).toFixed(1)},${yAt(waveAnomaly(depth, share * P, P, AMPLITUDE)).toFixed(1)}`);
  }
  const surfacePeakX = xAt(0.25);
  const deepPeakX = xAt(0.25 + lag / P);
  const deepPeakY = yAt(AMPLITUDE * ratio);
  const showLag = !negligible && lagRounded > 0;

  let sentence: string;
  if (depth === 0) {
    sentence = `Na povrchu je výkyv celý, ${AMPLITUDE} °C nad průměr, a nic se nezpožďuje.`;
  } else if (negligible) {
    sentence = `V hloubce ${depthText} zbývá z ${period.name} výkyvu méně než 1 %. Kolísání s touto periodou tam už prakticky není znát.`;
  } else {
    sentence = `V hloubce ${depthText} zbývá z ${period.name} výkyvu asi ${percent} %. Když povrch vystoupí o ${AMPLITUDE} °C nad průměr, v této hloubce teplota vystoupí jen o ${formatCs(AMPLITUDE * ratio, 1)} °C`
      + (lagRounded > 0 ? ` a maxima dosáhne asi o ${lagLabel} později.` : ".");
  }
  const description = `Průběh teploty během jedné periody. Přerušovaná křivka ukazuje povrch s výkyvem ${AMPLITUDE} °C kolem průměru, plná křivka hloubku ${depthText}. ${sentence}`;

  return <>
    <svg className={`${aid.chart} ${styles.waveChart}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={description}>
      {[-10, -5, 0, 5, 10].map(value => <g key={value}>
        <line className={value === 0 ? styles.axis : styles.grid} x1={LEFT} x2={RIGHT} y1={yAt(value)} y2={yAt(value)} />
        <text className={styles.tick} x={LEFT - 8} y={yAt(value) + 5} textAnchor="end">{value > 0 ? `+${value}` : formatCs(value)}</text>
      </g>)}
      <text className={styles.axisTitle} x={8} y={20}>Odchylka od průměru (°C)</text>
      {period.ticks.map((tick, index) => <g key={tick}>
        <line className={styles.grid} x1={xAt(index / 4)} x2={xAt(index / 4)} y1={TOP} y2={BOTTOM} />
        <text className={styles.tick} x={xAt(index / 4)} y={BOTTOM + 22} textAnchor={index === 4 ? "end" : "middle"}>{tick}</text>
      </g>)}
      <text className={styles.axisTitle} x={(LEFT + RIGHT) / 2} y={H - 8} textAnchor="middle">Čas během jedné periody ({period.axis})</text>

      <polyline className={styles.surfaceWave} points={surface.join(" ")} />
      <polyline className={styles.depthWave} points={deep.join(" ")} />
      {showLag ? <g>
        <line className={styles.peakLine} x1={surfacePeakX} x2={surfacePeakX} y1={TOP - 16} y2={yAt(AMPLITUDE)} />
        <line className={styles.peakLine} x1={deepPeakX} x2={deepPeakX} y1={TOP - 16} y2={deepPeakY} />
        <line className={styles.lagLine} x1={surfacePeakX} x2={deepPeakX} y1={TOP - 16} y2={TOP - 16} />
        <text className={styles.label} x={Math.min(Math.max((surfacePeakX + deepPeakX) / 2, surfacePeakX + 20), RIGHT - 85)} y={TOP - 25} textAnchor="middle">o {lagLabel} později</text>
      </g> : null}
      <circle className={styles.surfaceDot} cx={surfacePeakX} cy={yAt(AMPLITUDE)} r={6} />
      {negligible ? null : <circle className={styles.depthDot} cx={deepPeakX} cy={deepPeakY} r={6} />}
    </svg>

    <ul className={aid.legend}>
      <li><span className={`${aid.swatch} ${styles.dashed} ${styles.colorAbove}`} aria-hidden="true" />přerušovaná čára: povrch</li>
      <li><span className={`${aid.swatch} ${styles.colorBelow}`} aria-hidden="true" />plná čára: hloubka {depthText}</li>
    </ul>

    <output className={aid.readout} aria-live="polite">{sentence}</output>

    <div className={aid.controls}>
      <div className={aid.control}>
        <label htmlFor={`${id}-hloubka`}>Hloubka: <span className={aid.controlValue}>{depthText}</span></label>
        <input id={`${id}-hloubka`} type="range" min={0} max={12} step={0.25} value={depth} onChange={event => setDepth(Number(event.target.value))} />
      </div>
      <fieldset className={styles.group}>
        <legend>Jak dlouho trvá jeden výkyv</legend>
        <div className={aid.buttonRow}>
          {periods.map(item => <button key={item.id} type="button" className={aid.button} aria-pressed={periodId === item.id} onClick={() => setPeriodId(item.id)}>{item.label}</button>)}
        </div>
      </fieldset>
    </div>
  </>;
}
