"use client";

import { useId, useState } from "react";
import {
  FADE_ANOMALY, FADE_DEPTH, MEASURED_ANOMALY, MEASURED_DEPTH, STUDY_SURFACE_WARMING, STUDY_YEARS,
  formatCs, fromBelowAnomaly, reachDepth, warmingAnomaly, type WarmingCourse,
} from "../lib/aids/permafrost";
import aid from "./InteractiveAid.module.css";
import styles from "./PermafrostAid.module.css";

const W = 480, H = 560, LEFT = 68, RIGHT = 464, TOP = 62, BOTTOM = 540;
const MAX_DEPTH = 200, MAX_ANOMALY = 3.5;
const xAt = (anomaly: number) => LEFT + (RIGHT - LEFT) * anomaly / MAX_ANOMALY;
const yAt = (depth: number) => TOP + (BOTTOM - TOP) * depth / MAX_DEPTH;

const courses: { id: WarmingCourse; label: string; phrase: (warming: string) => string }[] = [
  { id: "step", label: "Náhlý skok teploty", phrase: warming => `od náhlého oteplení povrchu o ${warming} °C` },
  { id: "flux", label: "Trvale větší přísun tepla", phrase: warming => `od náhlého zvýšení přísunu tepla, které povrch dosud oteplilo o ${warming} °C,` },
  { id: "linear", label: "Rovnoměrný růst teploty", phrase: warming => `od začátku rovnoměrného oteplování povrchu, které dosud dosáhlo ${warming} °C,` },
];

function yearsPhrase(years: number) {
  return years === 1 ? "Po 1 roce" : `Po ${years} letech`;
}

export function PermafrostProfileAid() {
  const id = useId();
  const [years, setYears] = useState(STUDY_YEARS.step);
  const [warming, setWarming] = useState(STUDY_SURFACE_WARMING);
  const [course, setCourse] = useState<WarmingCourse>("step");
  const [fromBelow, setFromBelow] = useState(false);

  const points: string[] = [];
  for (let depth = 0; depth <= MAX_DEPTH; depth += 2) {
    points.push(`${xAt(warmingAnomaly(course, depth, years, warming)).toFixed(1)},${yAt(depth).toFixed(1)}`);
  }
  const at50 = warmingAnomaly(course, MEASURED_DEPTH, years, warming);
  const reach = reachDepth(course, years, warming);
  const reachRounded = Math.round(reach / 5) * 5;
  const reachVisible = years > 0 && reach <= MAX_DEPTH;
  const belowEnd = Math.min(MAX_DEPTH, MAX_ANOMALY * MEASURED_DEPTH / MEASURED_ANOMALY);
  const warmingText = formatCs(warming, 1);
  const selected = courses.find(item => item.id === course) ?? courses[0];
  const studyYears = STUDY_YEARS[course];

  let sentence: string;
  if (fromBelow) {
    sentence = `Kdyby teplo přicházelo zdola a v hloubce ${MEASURED_DEPTH} m dalo stejnou odchylku asi ${formatCs(MEASURED_ANOMALY)} °C, jakou ukázaly vrty, bylo by s hloubkou stále tepleji. Ve ${FADE_DEPTH} m by odchylka byla zhruba ${formatCs(fromBelowAnomaly(FADE_DEPTH))} °C. Vrty tam ale ukázaly odchylku sotva patrnou.`;
  } else if (years === 0) {
    sentence = "Na samém začátku je teplejší jen povrch. Do hloubky se oteplení ještě nedostalo.";
  } else {
    const first = at50 < 0.05
      ? `${yearsPhrase(years)} ${selected.phrase(warmingText)} je odchylka v hloubce ${MEASURED_DEPTH} m menší než 0,1 °C.`
      : `${yearsPhrase(years)} ${selected.phrase(warmingText)} vychází v hloubce ${MEASURED_DEPTH} m odchylka asi ${formatCs(at50, 1)} °C.`;
    const second = reach > MAX_DEPTH
      ? `Pod ${formatCs(FADE_ANOMALY, 1)} °C neklesne ani ve ${MAX_DEPTH} m, kde graf končí.`
      : reachRounded === 0
        ? `Pod ${formatCs(FADE_ANOMALY, 1)} °C klesá už těsně pod povrchem.`
        : `Pod ${formatCs(FADE_ANOMALY, 1)} °C klesá zhruba v hloubce ${reachRounded} m.`;
    sentence = `${first} ${second}`;
  }

  const description = fromBelow
    ? `Svislý řez podložím do hloubky ${MAX_DEPTH} m. Přerušovaná čára pro teplo zdola ukazuje odchylku teploty, která s hloubkou roste. Plná křivka pro teplo shora s hloubkou slábne. ${sentence}`
    : `Svislý řez podložím do hloubky ${MAX_DEPTH} m. Křivka ukazuje, o kolik je v které hloubce tepleji než před oteplením povrchu. U povrchu je odchylka ${warmingText} °C a s hloubkou slábne. ${sentence}`;

  return <>
    <svg className={`${aid.chart} ${styles.profileChart}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={description}>
      <text className={styles.axisTitle} x={LEFT} y={20}>O kolik je tepleji než původně</text>
      {[0, 1, 2, 3].map(value => <g key={value}>
        <line className={styles.grid} x1={xAt(value)} x2={xAt(value)} y1={TOP} y2={BOTTOM} />
        <text className={styles.tick} x={xAt(value)} y={TOP - 10} textAnchor="middle">{value === 0 ? "0" : `+${value} °C`}</text>
      </g>)}
      {[0, 50, 100, 150, 200].map(depth => <g key={depth}>
        <line className={styles.grid} x1={LEFT} x2={RIGHT} y1={yAt(depth)} y2={yAt(depth)} />
        <text className={styles.tick} x={LEFT - 8} y={yAt(depth) + (depth === 0 ? 11 : depth === MAX_DEPTH ? 0 : 5)} textAnchor="end">{depth === 0 ? "povrch" : `${depth} m`}</text>
      </g>)}
      <line className={styles.axis} x1={LEFT} x2={RIGHT} y1={TOP} y2={TOP} />
      <line className={styles.axis} x1={LEFT} x2={LEFT} y1={TOP} y2={BOTTOM} />

      {reachVisible && !fromBelow ? <g>
        <line className={styles.reach} x1={RIGHT - 70} x2={RIGHT} y1={yAt(reach)} y2={yAt(reach)} />
        <text className={styles.label} x={RIGHT - 4} y={yAt(reach) + (reach > 185 ? -9 : 22)} textAnchor="end">zde {formatCs(FADE_ANOMALY, 1)} °C</text>
      </g> : null}

      <polyline className={`${styles.fromAbove} ${fromBelow ? styles.fromAboveQuiet : ""}`} points={points.join(" ")} />
      {fromBelow ? <>
        <line className={styles.fromBelow} x1={xAt(0)} y1={yAt(0)} x2={xAt(fromBelowAnomaly(belowEnd))} y2={yAt(belowEnd)} />
        <text className={`${styles.label} ${styles.labelStrong}`} x={xAt(2.2) + 14} y={yAt(104)}>teplo zdola</text>
      </> : null}

      <circle className={styles.measured} cx={xAt(MEASURED_ANOMALY)} cy={yAt(MEASURED_DEPTH)} r={7} />
      <text className={styles.label} x={xAt(MEASURED_ANOMALY) + 14} y={yAt(MEASURED_DEPTH) + 5}>vrty: v {MEASURED_DEPTH} m asi +1 °C</text>
      <circle className={styles.measured} cx={xAt(FADE_ANOMALY)} cy={yAt(FADE_DEPTH)} r={7} />
      <text className={styles.label} x={xAt(FADE_ANOMALY) + 14} y={yAt(FADE_DEPTH) + 5}>vrty: kolem {FADE_DEPTH} m sotva patrná</text>
    </svg>

    <ul className={aid.legend}>
      <li><span className={`${aid.swatch} ${styles.colorAbove}`} aria-hidden="true" />plná čára: výpočet pro teplo shora</li>
      {fromBelow ? <li><span className={`${aid.swatch} ${styles.dashed} ${styles.colorBelow}`} aria-hidden="true" />přerušovaná čára: teplo zdola, jen tvar</li> : null}
      <li><span className={styles.ring} aria-hidden="true" />kroužky: co ukázaly vrty</li>
    </ul>

    <output className={aid.readout} aria-live="polite">{sentence}</output>

    <div className={aid.controls}>
      <div className={aid.control}>
        <label htmlFor={`${id}-roky`}>Roky od začátku oteplování: <span className={aid.controlValue}>{years}</span></label>
        <input id={`${id}-roky`} type="range" min={0} max={150} step={1} value={years} onChange={event => setYears(Number(event.target.value))} />
      </div>
      <div className={aid.control}>
        <label htmlFor={`${id}-otepleni`}>Oteplení povrchu: <span className={aid.controlValue}>{warmingText} °C</span></label>
        <input id={`${id}-otepleni`} type="range" min={0.5} max={3} step={0.1} value={warming} onChange={event => setWarming(Number(event.target.value))} />
      </div>
    </div>
    <fieldset className={styles.group}>
      <legend>Jak oteplování povrchu probíhalo</legend>
      <div className={aid.buttonRow}>
        {courses.map(item => <button key={item.id} type="button" className={aid.button} aria-pressed={course === item.id} onClick={() => setCourse(item.id)}>{item.label}</button>)}
      </div>
    </fieldset>
    <div className={aid.buttonRow}>
      <button type="button" className={aid.button} onClick={() => { setYears(studyYears); setWarming(STUDY_SURFACE_WARMING); }}>Nastavit dobu podle studie: {studyYears} let</button>
    </div>
    <fieldset className={styles.group}>
      <legend>Odkud teplo přišlo</legend>
      <div className={aid.buttonRow}>
        <button type="button" className={aid.button} aria-pressed={!fromBelow} onClick={() => setFromBelow(false)}>Shora, od povrchu</button>
        <button type="button" className={aid.button} aria-pressed={fromBelow} onClick={() => setFromBelow(true)}>Zdola, z hloubky</button>
      </div>
    </fieldset>
  </>;
}
