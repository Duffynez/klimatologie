import type { ReactNode } from "react";
import aid from "./InteractiveAid.module.css";

/**
 * Jednotné pořadí částí uvnitř každé pomůcky: legenda, graf, posuvníky, věta s výsledkem,
 * tlačítka a podrobnosti. Posuvníky stojí těsně pod grafem a nad vším, co při změně nastavení
 * mění výšku. Při tažení se proto nehýbou a na telefonu je vidět graf, posuvník i výsledek.
 */
export function AidLayout({
  legend,
  chart,
  sliders,
  sliderIds,
  result,
  choices,
  more,
}: {
  legend: ReactNode;
  chart: ReactNode;
  sliders: ReactNode;
  sliderIds: readonly string[];
  /** Jedna věta. Jen ona se ohlašuje čtečce obrazovky. */
  result: ReactNode;
  choices?: ReactNode;
  /** Další údaje k nastavení, které čtečka po každé změně neohlašuje. */
  more?: ReactNode;
}) {
  return <>
    <ul className={aid.legend}>{legend}</ul>
    <div className={aid.stage}>
      <div data-aid-chart="">{chart}</div>
      <div className={aid.controls} data-aid-sliders="">{sliders}</div>
      <output className={aid.readout} aria-live="polite" htmlFor={sliderIds.join(" ")} data-aid-result="">{result}</output>
    </div>
    {choices ? <div className={aid.choices} data-aid-choices="">{choices}</div> : null}
    {more ? <div className={aid.more} data-aid-more="">{more}</div> : null}
  </>;
}

/** Posuvník se štítkem a zvolenou hodnotou. `valueText` čte čtečka místo holého čísla. */
export function AidSlider({
  id, label, shown, valueText, min, max, step, value, onChange, children,
}: {
  id: string;
  label: string;
  shown: ReactNode;
  valueText?: string;
  min: number;
  max: number;
  step: number;
  value: number;
  onChange: (value: number) => void;
  children?: ReactNode;
}) {
  return (
    <div className={aid.control}>
      <label htmlFor={id}>{label}: <span className={aid.controlValue}>{shown}</span></label>
      <input id={id} type="range" min={min} max={max} step={step} value={value} aria-valuetext={valueText}
        onChange={event => onChange(Number(event.target.value))} />
      {children}
    </div>
  );
}

/** Skupina tlačítek. Tlačítko s `pressed` je volba, bez něj jednorázový příkaz. */
export function AidChoices({
  legend, options,
}: {
  legend: string;
  options: readonly { key: string; label: ReactNode; pressed?: boolean; onSelect: () => void }[];
}) {
  return (
    <fieldset className={aid.group}>
      <legend>{legend}</legend>
      <div className={aid.buttonRow}>
        {options.map(option => (
          <button key={option.key} type="button" className={aid.button} aria-pressed={option.pressed} onClick={option.onSelect}>{option.label}</button>
        ))}
      </div>
    </fieldset>
  );
}
