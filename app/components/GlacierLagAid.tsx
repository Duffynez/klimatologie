"use client";

import { useId, useState } from "react";
import {
  CASCADE_GLACIERS, E_FOLD_SHARE, OBSERVED, adjustmentTime, compareWithObserved, formatCs, oneStageShare, roundYears, threeStageShare, yearsToShare,
  type GlacierType,
} from "../lib/aids/ledovce";
import aid from "./InteractiveAid.module.css";
import styles from "./GlacierAid.module.css";

const W = 560, H = 480, LEFT = 58, RIGHT = 546;
const STRIP_HIGH = 40, STRIP_LOW = 66;
const TOP = 138, BOTTOM = 416;
const FIRST_YEAR = -8, LAST_YEAR = 120;
const xAt = (year: number) => LEFT + (RIGHT - LEFT) * (year - FIRST_YEAR) / (LAST_YEAR - FIRST_YEAR);
const yAt = (share: number) => BOTTOM - (BOTTOM - TOP) * share;
const point = (year: number, share: number) => `${xAt(year).toFixed(1)},${yAt(share).toFixed(1)}`;

const DEFAULT = CASCADE_GLACIERS[0];

export function GlacierLagAid() {
  const id = useId();
  const [thickness, setThickness] = useState<number>(DEFAULT.thickness);
  const [loss, setLoss] = useState<number>(DEFAULT.loss);
  const [type, setType] = useState<GlacierType>(DEFAULT.type);

  const tau = adjustmentTime(thickness, loss);
  const twoThirds = yearsToShare("threeStage", E_FOLD_SHARE, tau);
  const almostAll = yearsToShare("threeStage", 0.95, tau);
  const tauText = formatCs(roundYears(tau));
  const twoThirdsText = formatCs(roundYears(twoThirds));
  const almostAllText = formatCs(roundYears(almostAll));
  const lossText = formatCs(loss, Number.isInteger(loss) ? 0 : 1);
  const observed = OBSERVED.adjustment[type];
  const observedText = `${observed.lowerBound ? "nejméně " : ""}${observed.from}–${observed.to} let`;
  const verdict = compareWithObserved(twoThirds, type);
  const verdictText = verdict === "shorter" ? "Výpočet dává kratší dobu."
    : verdict === "longer" ? "Výpočet dává delší dobu."
    : observed.lowerBound ? "Výpočet je s touto dolní mezí slučitelný." : "Výpočet do tohoto rozpětí spadá.";

  const three: string[] = [point(FIRST_YEAR, 0)];
  const one: string[] = [point(FIRST_YEAR, 0)];
  for (let year = 0; year <= LAST_YEAR; year += 1) {
    three.push(point(year, threeStageShare(year, tau)));
    one.push(point(year, oneStageShare(year, tau)));
  }

  const y63 = yAt(E_FOLD_SHARE);
  const observedLabel = `typ ${type}: změřeno ${observedText}`;
  // Popisek vedle pruhu jen tehdy, když se vejde i při větším písmu na úzké obrazovce.
  const labelBeside = !observed.lowerBound && xAt(observed.to) + 8 + observedLabel.length * 11.5 < RIGHT;
  const first = OBSERVED.firstTurn;
  const sentence = `Tloušťka ${thickness} m dělená roční ztrátou ${lossText} m dává dobu přizpůsobení asi ${tauText} let. `
    + `Za tu dobu čelo podle třístupňového modelu urazí jen asi čtvrtinu konečné změny délky. `
    + `Na 63 % se dostane asi za ${twoThirdsText} let a na 95 % asi za ${almostAllText} let. `
    + `U ledovců typu ${type} odhadli Pelto a Hedlund z pozorování čel ${observedText}. ${verdictText}`;
  const description = `Nahoře schematicky roční bilance ledovce, která v roce 0 skokem klesne. Pod ní podíl konečné změny délky, který čelo urazilo, v letech −8 až 120. `
    + `Plná křivka třístupňového modelu se zpočátku téměř nezvedá, přerušovaná křivka nejjednoduššího odhadu roste hned. `
    + `Žlutě je vyznačeno, co se změřilo v severních Kaskádách: první obrat čela za ${first.from}–${first.to} let a doba přizpůsobení ledovců typu ${type}, ${observedText}. ${sentence}`;

  return <>
    <svg className={`${aid.chart} ${styles.lagChart}`} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={description}>
      <text className={styles.axisTitle} x={8} y={22}>Roční bilance ledovce (schematicky)</text>
      <polyline className={styles.climate} points={`${xAt(FIRST_YEAR)},${STRIP_HIGH} ${xAt(0)},${STRIP_HIGH} ${xAt(0)},${STRIP_LOW} ${xAt(LAST_YEAR)},${STRIP_LOW}`} />
      <text className={styles.label} x={xAt(0) + 10} y={STRIP_LOW - 9}>po změně podnebí trvale nižší</text>

      <text className={styles.axisTitle} x={8} y={100}>Urazená část změny délky čela (%)</text>
      <rect className={styles.firstTurn} x={xAt(first.from)} y={TOP} width={xAt(first.to) - xAt(first.from)} height={BOTTOM - TOP} />
      <line className={styles.firstTurnEdge} x1={xAt(first.from)} x2={xAt(first.from)} y1={TOP} y2={BOTTOM} />
      <line className={styles.firstTurnEdge} x1={xAt(first.to)} x2={xAt(first.to)} y1={TOP} y2={BOTTOM} />
      <text className={styles.label} x={xAt(first.from) - 2} y={TOP - 10}>změřeno: první obrat čela za {first.from}–{first.to} let</text>

      {[0, 0.25, 0.5, 0.75, 1].map(share => <g key={share}>
        <line className={share === 0 ? styles.axis : styles.grid} x1={LEFT} x2={RIGHT} y1={yAt(share)} y2={yAt(share)} />
        <text className={styles.tick} x={LEFT - 8} y={yAt(share) + 5} textAnchor="end">{share * 100}</text>
      </g>)}
      {[0, 20, 40, 60, 80, 100, 120].map(year => <g key={year}>
        <line className={styles.axis} x1={xAt(year)} x2={xAt(year)} y1={BOTTOM} y2={BOTTOM + 6} />
        <text className={styles.tick} x={xAt(year)} y={BOTTOM + 26} textAnchor={year === LAST_YEAR ? "end" : "middle"}>{year}</text>
      </g>)}
      <text className={styles.axisTitle} x={(LEFT + RIGHT) / 2} y={H - 10} textAnchor="middle">Roky od změny podnebí</text>
      <line className={styles.zeroLine} x1={xAt(0)} x2={xAt(0)} y1={TOP} y2={BOTTOM} />

      <line className={styles.shareLine} x1={LEFT} x2={RIGHT} y1={y63} y2={y63} />
      <text className={styles.label} x={RIGHT - 4} y={y63 - 8} textAnchor="end">63 %</text>

      <polyline className={styles.oneStage} points={one.join(" ")} />
      <polyline className={styles.threeStage} points={three.join(" ")} />

      <rect className={styles.measuredBar} x={xAt(observed.from)} y={y63 - 8} width={xAt(observed.to) - xAt(observed.from)} height={16} />
      {observed.lowerBound ? <g>
        <line className={styles.measuredArrow} x1={xAt(observed.to)} x2={RIGHT - 14} y1={y63} y2={y63} />
        <polygon className={styles.measuredArrowHead} points={`${RIGHT - 2},${y63} ${RIGHT - 16},${y63 - 7} ${RIGHT - 16},${y63 + 7}`} />
      </g> : null}
      {labelBeside
        ? <text className={`${styles.label} ${styles.labelStrong}`} x={xAt(observed.to) + 8} y={y63 + 5}>{observedLabel}</text>
        : <text className={`${styles.label} ${styles.labelStrong}`} x={RIGHT - 4} y={y63 + 32} textAnchor="end">{observedLabel}</text>}

      {tau <= LAST_YEAR ? <circle className={styles.oneStageDot} cx={xAt(tau)} cy={y63} r={6} /> : null}
      {twoThirds <= LAST_YEAR ? <g>
        <line className={styles.dropLine} x1={xAt(twoThirds)} x2={xAt(twoThirds)} y1={y63} y2={BOTTOM} />
        <circle className={styles.threeStageDot} cx={xAt(twoThirds)} cy={y63} r={7} />
        <text className={`${styles.label} ${styles.labelStrong}`} x={xAt(twoThirds) + 7} y={BOTTOM - 10} textAnchor={twoThirds > 100 ? "end" : "start"} dx={twoThirds > 100 ? -14 : 0}>{twoThirdsText} let</text>
      </g> : null}
    </svg>

    <ul className={aid.legend}>
      <li><span className={`${aid.swatch} ${styles.colorThree}`} aria-hidden="true" />plná čára: třístupňový model</li>
      <li><span className={`${aid.swatch} ${styles.dashed} ${styles.colorOne}`} aria-hidden="true" />přerušovaná čára: nejjednodušší odhad, čelo reaguje hned</li>
      <li><span className={styles.box} aria-hidden="true" />žlutá pole: změřeno v severních Kaskádách</li>
    </ul>

    <output className={aid.readout} aria-live="polite">{sentence}</output>

    <div className={aid.controls}>
      <fieldset className={styles.group}>
        <legend>Načíst ledovec ze severních Kaskád a měření jeho skupiny</legend>
        <div className={aid.buttonRow}>
          {CASCADE_GLACIERS.map(glacier => <button key={glacier.id} type="button" className={aid.button}
            aria-pressed={type === glacier.type && thickness === glacier.thickness && loss === glacier.loss}
            onClick={() => { setThickness(glacier.thickness); setLoss(glacier.loss); setType(glacier.type); }}>
            {glacier.name} (typ {glacier.type})
          </button>)}
        </div>
      </fieldset>
      <div className={aid.control}>
        <label htmlFor={`${id}-tloustka`}>Tloušťka ledovce: <span className={aid.controlValue}>{thickness} m</span></label>
        <input id={`${id}-tloustka`} type="range" min={50} max={400} step={5} value={thickness} onChange={event => setThickness(Number(event.target.value))} />
      </div>
      <div className={aid.control}>
        <label htmlFor={`${id}-ztrata`}>Roční ztráta ledu u čela: <span className={aid.controlValue}>{lossText} m za rok</span></label>
        <input id={`${id}-ztrata`} type="range" min={1} max={10} step={0.5} value={loss} onChange={event => setLoss(Number(event.target.value))} />
      </div>
    </div>
  </>;
}
