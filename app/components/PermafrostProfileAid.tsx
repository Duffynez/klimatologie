"use client";

import { useId, useState } from "react";
import {
  FADE_ANOMALY, FADE_DEPTH, MEASURED_ANOMALY, MEASURED_DEPTH, STUDY_SURFACE_WARMING, STUDY_YEARS,
  formatCs, fromBelowAnomaly, reachDepth, warmingAnomaly, type WarmingCourse,
} from "../lib/aids/permafrost";
import { AidChoices, AidLayout, AidSlider } from "./AidLayout";
import aid from "./InteractiveAid.module.css";
import styles from "./PermafrostAid.module.css";

const W = 480, H = 560, LEFT = 68, RIGHT = 464, TOP = 62, BOTTOM = 540;
const MAX_DEPTH = 200, MAX_ANOMALY = 3.5;
const xAt = (anomaly: number) => LEFT + (RIGHT - LEFT) * anomaly / MAX_ANOMALY;
const yAt = (depth: number) => TOP + (BOTTOM - TOP) * depth / MAX_DEPTH;

const courses: { id: WarmingCourse; label: string; phrase: (warming: string) => string }[] = [
  { id: "step", label: "Náhlý skok teploty", phrase: warming => `od náhlého oteplení povrchu o ${warming} °C` },
  { id: "flux", label: "Trvale větší přísun tepla", phrase: warming => `od náhlého zvýšení přísunu tepla, které povrch dosud oteplilo o ${warming} °C` },
  { id: "linear", label: "Rovnoměrný růst teploty", phrase: warming => `od začátku rovnoměrného oteplování povrchu, které dosud dosáhlo ${warming} °C` },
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
  let detail: string | null = null;
  if (fromBelow) {
    sentence = `Teplo zdola by ve ${FADE_DEPTH} m dalo odchylku zhruba ${formatCs(fromBelowAnomaly(FADE_DEPTH))} °C, vrty tam ale ukázaly odchylku sotva patrnou.`;
    detail = `Kdyby teplo přicházelo zdola a v hloubce ${MEASURED_DEPTH} m dalo stejnou odchylku asi ${formatCs(MEASURED_ANOMALY)} °C, jakou ukázaly vrty, bylo by s hloubkou stále tepleji.`;
  } else if (years === 0) {
    sentence = "Na samém začátku je teplejší jen povrch a do hloubky se oteplení ještě nedostalo.";
  } else {
    const first = `${yearsPhrase(years)} je v hloubce ${MEASURED_DEPTH} m odchylka ${at50 < 0.05 ? "menší než 0,1" : `asi ${formatCs(at50, 1)}`} °C`;
    const second = reach > MAX_DEPTH
      ? `pod ${formatCs(FADE_ANOMALY, 1)} °C neklesne ani ve ${MAX_DEPTH} m, kde graf končí.`
      : reachRounded === 0
        ? `pod ${formatCs(FADE_ANOMALY, 1)} °C klesá už těsně pod povrchem.`
        : `pod ${formatCs(FADE_ANOMALY, 1)} °C klesá zhruba v hloubce ${reachRounded} m.`;
    sentence = `${first} a ${second}`;
    detail = `Doba se počítá ${selected.phrase(warmingText)}.`;
  }

  const description = fromBelow
    ? `Svislý řez podložím do hloubky ${MAX_DEPTH} m. Přerušovaná čára pro teplo zdola ukazuje odchylku teploty, která s hloubkou roste. Plná křivka pro teplo shora s hloubkou slábne. ${sentence}`
    : `Svislý řez podložím do hloubky ${MAX_DEPTH} m. Křivka ukazuje, o kolik je v které hloubce tepleji než před oteplením povrchu. U povrchu je odchylka ${warmingText} °C a s hloubkou slábne. ${sentence}${detail ? ` ${detail}` : ""}`;

  const chart = (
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
  );

  return <AidLayout
    legend={<>
      <li><span className={`${aid.swatch} ${styles.colorAbove}`} aria-hidden="true" />plná čára: výpočet pro teplo shora</li>
      {fromBelow ? <li><span className={`${aid.swatch} ${styles.dashed} ${styles.colorBelow}`} aria-hidden="true" />přerušovaná čára: teplo zdola, jen tvar</li> : null}
      <li><span className={styles.ring} aria-hidden="true" />kroužky: co ukázaly vrty</li>
    </>}
    chart={chart}
    sliderIds={[`${id}-roky`, `${id}-otepleni`]}
    sliders={<>
      <AidSlider id={`${id}-roky`} label="Roky od začátku oteplování" shown={years} min={0} max={150} step={1} value={years} onChange={setYears} />
      <AidSlider id={`${id}-otepleni`} label="Oteplení povrchu" shown={`${warmingText} °C`} valueText={`${warmingText} °C`} min={0.5} max={3} step={0.1} value={warming} onChange={setWarming} />
    </>}
    result={sentence}
    choices={<>
      <AidChoices legend="Odkud teplo přišlo" options={[
        { key: "shora", label: "Shora, od povrchu", pressed: !fromBelow, onSelect: () => setFromBelow(false) },
        { key: "zdola", label: "Zdola, z hloubky", pressed: fromBelow, onSelect: () => setFromBelow(true) },
      ]} />
      <AidChoices legend="Jak oteplování povrchu probíhalo"
        options={courses.map(item => ({ key: item.id, label: item.label, pressed: course === item.id, onSelect: () => setCourse(item.id) }))} />
      <AidChoices legend="Hodnoty ze studie" options={[
        { key: "studie", label: `Nastavit dobu podle studie: ${studyYears} let`, onSelect: () => { setYears(studyYears); setWarming(STUDY_SURFACE_WARMING); } },
      ]} />
    </>}
    more={detail ? <p className={aid.note}>{detail}</p> : null}
  />;
}
