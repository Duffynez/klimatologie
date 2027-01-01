"use client";

import { useId, useMemo, useState } from "react";
import { AID_LIMITS, ALOHA_SAMPLE, ALOHA_TEST, alohaEndPCO2, compareSamples, pHSlopePerDecade } from "../lib/aids/phOceanu";
import { AidChoices, AidLayout, AidSlider } from "./AidLayout";
import aid from "./InteractiveAid.module.css";
import styles from "./OceanPhAid.module.css";

const START = ALOHA_TEST.startPCO2;
const PRESET_END = Math.round(alohaEndPCO2() / AID_LIMITS.pCO2.step) * AID_LIMITS.pCO2.step;
const ALOHA_SLOPE = pHSlopePerDecade();
const AXIS = { min: -30, max: 70, ticks: [-20, 0, 20, 40, 60] } as const;

function number(value: number, digits: number) {
  const text = Math.abs(value).toFixed(digits).replace(".", ",");
  return (value < 0 && Number(text.replace(",", ".")) !== 0 ? "−" : "") + text;
}

function signed(value: number, digits: number) {
  const text = number(value, digits);
  return value > 0 && Number(text.replace(",", ".")) !== 0 ? `+${text}` : text;
}

/** Procenta: do deseti procent na desetiny, větší změny na celá čísla. */
function percentDigits(value: number) {
  return Math.abs(value) < 9.95 ? 1 : 0;
}

type Row = { key: string; name: string; formula: string; percent: number };

function Chart({ rows, compact, label }: { rows: readonly Row[]; compact: boolean; label: string }) {
  const width = compact ? 340 : 720;
  const left = compact ? 16 : 250;
  const right = compact ? 324 : 640;
  const top = compact ? 34 : 44;
  const rowHeight = compact ? 62 : 46;
  const barHeight = compact ? 18 : 22;
  const barOffset = compact ? 28 : 12;
  const bottom = top + rows.length * rowHeight;
  const height = bottom + 30;
  const x = (percent: number) => left + (Math.max(AXIS.min, Math.min(AXIS.max, percent)) - AXIS.min) / (AXIS.max - AXIS.min) * (right - left);
  const zero = x(0);
  // Na úzké obrazovce leží název nad sloupcem, proto svislé čáry kreslíme jen ve výšce sloupců.
  const segments: readonly (readonly [number, number])[] = compact
    ? rows.map((_, index) => [top + index * rowHeight + barOffset - 4, top + index * rowHeight + barOffset + barHeight + 4] as const)
    : [[top, bottom]];

  return (
    <svg className={`${aid.chart} ${compact ? styles.chartNarrow : styles.chartWide}`} viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      <text x={left} y={compact ? 20 : 24} fontSize={compact ? 13 : 14} fontWeight="700" fill="var(--ink)">
        Změna proti výchozímu vzorku v procentech
      </text>
      {AXIS.ticks.map(tick => (
        <g key={tick}>
          {segments.map(([y1, y2]) => (
            <line key={y1} x1={x(tick)} x2={x(tick)} y1={y1} y2={y2} stroke={tick === 0 ? "var(--ink)" : "var(--line)"} strokeWidth={tick === 0 ? 1.5 : 1} />
          ))}
          <text x={x(tick)} y={bottom + 18} fontSize={compact ? 12 : 13} textAnchor="middle" fill="var(--muted)">{`${signed(tick, 0)} %`}</text>
        </g>
      ))}
      {rows.map((row, index) => {
        const y = top + index * rowHeight;
        const end = x(row.percent);
        const positive = row.percent >= 0;
        const value = `${signed(row.percent, percentDigits(row.percent))} %`;
        const barY = y + barOffset;
        return (
          <g key={row.key}>
            {compact ? (
              <>
                <text x={left} y={y + 20} fontSize="13" fill="var(--ink)"><tspan fontWeight="700">{row.name}</tspan>{` ${row.formula}`}</text>
                <text x={right} y={y + 20} fontSize="13" fontWeight="700" textAnchor="end" fill={positive ? "var(--sea-dark)" : "var(--coral)"}>{value}</text>
              </>
            ) : (
              <>
                <text x={left - 14} y={barY + 9} fontSize="15" fontWeight="700" textAnchor="end" fill="var(--ink)">{row.name}</text>
                <text x={left - 14} y={barY + 25} fontSize="13" textAnchor="end" fill="var(--muted)">{row.formula}</text>
                <text x={Math.max(end, zero) + 8} y={barY + 16} fontSize="15" fontWeight="700" fill={positive ? "var(--sea-dark)" : "var(--coral)"}>{value}</text>
              </>
            )}
            <rect x={Math.min(zero, end)} y={barY} width={Math.max(Math.abs(end - zero), 1.5)} height={barHeight} rx="2" fill={positive ? "var(--sea)" : "var(--coral)"} />
          </g>
        );
      })}
      {segments.map(([y1, y2]) => (
        <line key={y1} x1={zero} x2={zero} y1={y1} y2={y2} stroke="var(--ink)" strokeWidth="1.5" />
      ))}
    </svg>
  );
}

export function OceanPhAid() {
  const id = useId();
  const [pCO2, setPCO2] = useState<number>(PRESET_END);
  const [temperature, setTemperature] = useState<number>(ALOHA_SAMPLE.temperature);
  const result = useMemo(() => compareSamples(START, pCO2, temperature), [pCO2, temperature]);
  const { start, end } = result;
  const presetActive = pCO2 === PRESET_END && temperature === ALOHA_SAMPLE.temperature;
  const difference = pCO2 - START;
  const more = difference > 0;

  const rows: readonly Row[] = [
    { key: "co2", name: "Rozpuštěný CO₂", formula: "CO₂*", percent: result.dissolvedCO2Percent },
    { key: "hco3", name: "Hydrogenuhličitan", formula: "HCO₃⁻", percent: result.bicarbonatePercent },
    { key: "co3", name: "Uhličitan", formula: "CO₃²⁻", percent: result.carbonatePercent },
    { key: "h", name: "Vodíkové ionty", formula: "H⁺", percent: result.hydrogenPercent },
  ];
  const percentText = (value: number) => `${number(Math.abs(value), percentDigits(value))}\u00a0%`;
  const chartLabel = difference === 0
    ? "Sloupcový graf změn složení vody. Oba vzorky jsou stejné, všechny změny jsou nulové."
    : `Sloupcový graf změn složení vody při změně CO₂ ve vzduchu z ${START} na ${pCO2} mikroatmosfér a teplotě ${temperature} °C. ` +
      rows.map(row => `${row.name}: ${signed(row.percent, percentDigits(row.percent))} %`).join(", ") + ".";

  const table = [
    { name: "Rozpuštěný CO₂", unit: "µmol/kg", a: number(start.dissolvedCO2, 1), b: number(end.dissolvedCO2, 1), change: `${signed(result.dissolvedCO2Percent, percentDigits(result.dissolvedCO2Percent))}\u00a0%` },
    { name: "Hydrogenuhličitan", unit: "µmol/kg", a: number(start.bicarbonate, 0), b: number(end.bicarbonate, 0), change: `${signed(result.bicarbonatePercent, percentDigits(result.bicarbonatePercent))}\u00a0%` },
    { name: "Uhličitan", unit: "µmol/kg", a: number(start.carbonate, 0), b: number(end.carbonate, 0), change: `${signed(result.carbonatePercent, percentDigits(result.carbonatePercent))}\u00a0%` },
    { name: "Uhlík celkem", unit: "µmol/kg", a: number(start.totalCarbon, 0), b: number(end.totalCarbon, 0), change: `${signed(result.totalCarbonPercent, percentDigits(result.totalCarbonPercent))}\u00a0%` },
    { name: "Vodíkové ionty", unit: "nmol/kg", a: number(start.hydrogen, 1), b: number(end.hydrogen, 1), change: `${signed(result.hydrogenPercent, percentDigits(result.hydrogenPercent))}\u00a0%` },
    { name: "pH", unit: "celková stupnice", a: number(start.pH, 2), b: number(end.pH, 2), change: signed(result.pHChange, 3) },
  ];

  return <AidLayout
    legend={<>
      <li><span className={`${aid.swatch} ${styles.swatchMore}`} aria-hidden="true" />sloupec vpravo od nuly: látky přibylo</li>
      <li><span className={`${aid.swatch} ${styles.swatchLess}`} aria-hidden="true" />sloupec vlevo od nuly: látky ubylo</li>
    </>}
    chart={<>
      <Chart rows={rows} compact={false} label={chartLabel} />
      <Chart rows={rows} compact label={chartLabel} />
    </>}
    sliderIds={[`${id}-co2`, `${id}-teplota`]}
    sliders={<>
      <AidSlider id={`${id}-co2`} label="CO₂ ve vzduchu nad druhým vzorkem" shown={<>{pCO2}&nbsp;µatm</>} valueText={`${pCO2} mikroatmosfér`}
        min={AID_LIMITS.pCO2.min} max={AID_LIMITS.pCO2.max} step={AID_LIMITS.pCO2.step} value={pCO2} onChange={setPCO2} />
      <AidSlider id={`${id}-teplota`} label="Teplota obou vzorků" shown={<>{temperature}&nbsp;°C</>} valueText={`${temperature} stupňů Celsia`}
        min={AID_LIMITS.temperature.min} max={AID_LIMITS.temperature.max} step={AID_LIMITS.temperature.step} value={temperature} onChange={setTemperature} />
    </>}
    result={difference === 0
      ? <>Nad oběma vzorky je stejný vzduch s {START}&nbsp;µatm CO₂, voda má proto v obou pH <strong>{number(start.pH, 2)}</strong> a stejné složení.</>
      : <>Když CO₂ ve vzduchu {more ? "vzroste" : "klesne"} z {START} na {pCO2}&nbsp;µatm, pH vody {more ? "klesne" : "vzroste"} z {number(start.pH, 2)} na {number(end.pH, 2)}, tedy o <strong>{number(Math.abs(result.pHChange), 3)}</strong>.</>}
    choices={<AidChoices legend="Připravená nastavení" options={[
      { key: "havaj", label: "Havaj 1988–2007", pressed: presetActive, onSelect: () => { setPCO2(PRESET_END); setTemperature(ALOHA_SAMPLE.temperature); } },
      { key: "nejvice", label: <>Nejvíce CO₂ ({AID_LIMITS.pCO2.max}&nbsp;µatm)</>, pressed: pCO2 === AID_LIMITS.pCO2.max, onSelect: () => setPCO2(AID_LIMITS.pCO2.max) },
    ]} />}
    more={<>
      {difference !== 0 && (
        <p className={aid.note}>
          Vodíkových iontů je o {percentText(result.hydrogenPercent)} {more ? "více" : "méně"}.
          Uhlíku ve vodě celkem {more ? "přibude" : "ubude"} o {percentText(result.totalCarbonPercent)}, uhličitanových iontů ale {more ? "ubude" : "přibude"} o {percentText(result.carbonatePercent)}.
        </p>
      )}
      {presetActive && (
        <p className={aid.note}>
          O tolik přibylo CO₂ ve vzduchu u Havaje za 19 let měření. Výpočet tak předpovídá pokles pH přibližně o {number(Math.abs(ALOHA_SLOPE), 3)} za desetiletí.
          Dore a kol. vypočítali {number(-ALOHA_TEST.published.expected.slope, 3)}&nbsp;±&nbsp;{number(ALOHA_TEST.published.expected.standardError, 4)},
          z rozborů vody jim vyšlo {number(-ALOHA_TEST.published.fromCarbonAndAlkalinity.slope, 3)}&nbsp;±&nbsp;{number(ALOHA_TEST.published.fromCarbonAndAlkalinity.standardError, 3)}{" "}
          a z optického měření {number(-ALOHA_TEST.published.measuredOptically.slope, 3)}&nbsp;±&nbsp;{number(ALOHA_TEST.published.measuredOptically.standardError, 3)}.
        </p>
      )}
      {pCO2 > AID_LIMITS.pCO2.wellTestedMax && (
        <p className={aid.note}>
          Nad {AID_LIMITS.pCO2.wellTestedMax}&nbsp;µatm jsou použité konstanty ověřené hůře. V laboratorní zkoušce se tam výpočet lišil od měření v průměru o 3,35&nbsp;%.
        </p>
      )}
      <p className={aid.note}>Výchozí vzorek má nad sebou stále {START}&nbsp;µatm CO₂.</p>
      <div className={styles.tableWrap}>
        <table className={aid.valueTable} aria-label="Složení výchozího a druhého vzorku vody">
          <thead>
            <tr>
              <th scope="col">Ve vodě</th>
              <th scope="col">Výchozí vzorek<br />{START}&nbsp;µatm</th>
              <th scope="col">Druhý vzorek<br />{pCO2}&nbsp;µatm</th>
              <th scope="col">Změna</th>
            </tr>
          </thead>
          <tbody>
            {table.map(row => (
              <tr key={row.name}>
                <th scope="row">{row.name} <span className={styles.unit}>({row.unit})</span></th>
                <td>{row.a}</td>
                <td>{row.b}</td>
                <td>{row.change}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>}
  />;
}
