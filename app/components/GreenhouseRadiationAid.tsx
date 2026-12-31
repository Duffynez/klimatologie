"use client";

import { useId, useState } from "react";
import { soundingLayers, soundingSurface } from "../data/aids/greenhouseRadiation";
import { WAVELENGTH_MICROMETRES, co2Multiples, columnFromSounding, radiativeTransfer, spectralPlaces, type TransferResult, type View } from "../lib/aids/greenhouseRadiation";
import aid from "./InteractiveAid.module.css";
import styles from "./GreenhouseRadiationAid.module.css";

const topLayer = soundingLayers[soundingLayers.length - 1];
const measuredCount = soundingLayers.length;
const aidColumn = columnFromSounding(soundingSurface.temperatureC, soundingLayers);

function compute(placeIndex: number, multipleIndex: number, view: View): TransferResult {
  return radiativeTransfer({
    column: aidColumn,
    referenceOpticalDepth: spectralPlaces[placeIndex].opticalDepth,
    co2Multiple: co2Multiples[multipleIndex],
    wavelengthMicrometres: WAVELENGTH_MICROMETRES,
    view,
  });
}

function cs(value: number, digits = 0) {
  const rounded = value.toFixed(digits);
  const zero = Number(rounded) === 0;
  return (zero ? rounded.replace("-", "") : rounded.replace("-", "−")).replace(".", ",");
}

const multipleLabel = (multiple: number) => `${cs(multiple, multiple < 1 ? 1 : 0)}×`;

// Společné měřítko obou panelů.
const W = 340, H = 452;
const X0 = 40, X1 = 328;
const Y_TOP = 26, Y_ZERO = 404, KM_MAX = 38;
const y = (km: number) => Y_ZERO - (km / KM_MAX) * (Y_ZERO - Y_TOP);
const T_MIN = -80, T_MAX = 10;
const xT = (t: number) => X0 + ((t - T_MIN) / (T_MAX - T_MIN)) * (X1 - X0);
const heightTicks = [0, 5, 10, 15, 20, 25, 30, 35];
const surfaceY = y(soundingSurface.heightKm);
const sondeTopY = y(topLayer.topKm);
const coldestIndex = soundingLayers.reduce((best, layer, i) => (layer.temperatureC < soundingLayers[best].temperatureC ? i : best), 0);
const tropopauseKm = (soundingLayers[coldestIndex].bottomKm + soundingLayers[coldestIndex].topKm) / 2;
const midKm = (index: number) => (soundingLayers[index].bottomKm + soundingLayers[index].topKm) / 2;

function HeightAxis() {
  return (
    <g>
      {heightTicks.map((km) => (
        <g key={km}>
          <line x1={X0} x2={X1} y1={y(km)} y2={y(km)} className={styles.grid} />
          <text x={X0 - 6} y={y(km) + 4} textAnchor="end" className={styles.tick}>{km}</text>
        </g>
      ))}
      <text x={6} y={16} className={styles.axisLabel}>výška (km)</text>
      <rect x={X0} y={Y_TOP} width={X1 - X0} height={sondeTopY - Y_TOP} className={styles.aloft} />
      <line x1={X0} x2={X1} y1={sondeTopY} y2={sondeTopY} className={styles.aloftEdge} />
      <rect x={X0} y={surfaceY} width={X1 - X0} height={Y_ZERO + 22 - surfaceY} className={styles.ground} />
    </g>
  );
}

export function GreenhouseRadiationAid() {
  const [placeIndex, setPlaceIndex] = useState(1);
  const [multipleIndex, setMultipleIndex] = useState(1);
  const [view, setView] = useState<View>("space");
  const sliderId = useId();

  const place = spectralPlaces[placeIndex];
  const multiple = co2Multiples[multipleIndex];
  const result = compute(placeIndex, multipleIndex, view);
  const reference = compute(placeIndex, 1, view);
  const isReference = multipleIndex === 1;
  const fromSpace = view === "space";

  const origin = result.typicalOrigin;
  const originIndex = origin.kind === "layer" ? origin.index : -1;
  const originAloft = originIndex >= measuredCount;
  const originKm = origin.kind === "surface" ? soundingSurface.heightKm : originAloft ? (topLayer.topKm + KM_MAX) / 2 : originIndex >= 0 ? midKm(originIndex) : 0;
  const originTemperature = origin.kind === "surface" ? soundingSurface.temperatureC : originIndex >= 0 ? aidColumn.layers[originIndex].temperatureC : 0;
  const originY = y(originKm);

  const percent = Math.round(result.relativeToSurface * 100);
  const referencePercent = Math.round(reference.relativeToSurface * 100);
  const aloftShare = result.layerShares[measuredCount];
  const measuredShares = result.layerShares.slice(0, measuredCount);
  const referenceShares = reference.layerShares.slice(0, measuredCount);

  // Měřítko pruhů: z družice připadá na vrstvu nejvýš kolem desetiny, ze země i všechno.
  const shareMax = fromSpace ? 0.12 : 1;
  const shareTicks = fromSpace ? [0, 0.05, 0.1] : [0, 0.5, 1];
  const xS = (share: number) => X0 + Math.min(share / shareMax, 1) * (X1 - X0);
  const ghostPath = soundingLayers.map((layer, i) => `${i === 0 ? "M" : "L"}${xS(referenceShares[i]).toFixed(1)} ${y(layer.bottomKm).toFixed(1)} V${y(layer.topKm).toFixed(1)}`).join(" ");

  const profilePoints = [
    `${xT(soundingSurface.temperatureC).toFixed(1)},${surfaceY.toFixed(1)}`,
    ...soundingLayers.map((layer, i) => `${xT(layer.temperatureC).toFixed(1)},${y(midKm(i)).toFixed(1)}`),
  ].join(" ");

  const originText = origin.kind === "surface"
    ? `povrch, ${cs(originTemperature)} °C`
    : originAloft ? `nad ${cs(topLayer.topKm, 1)} km` : `kolem ${cs(originKm)} km, ${cs(originTemperature)} °C`;
  const labelAbove = originY > Y_TOP + 40;
  const labelY = labelAbove ? originY - 7 : originY + 16;
  const markerOnRight = xT(originTemperature) > (X0 + X1) / 2;

  const direction = fromSpace ? "do vesmíru" : "na zem";
  const viewName = fromSpace ? "pohled z družice" : "pohled ze země";
  let originSentence: string;
  if (origin.kind === "surface") {
    originSentence = `Z povrchu pochází ${cs(result.surfaceShare * 100)} % záření, které unikne do vesmíru. Povrch má teplotu ${cs(originTemperature)} °C.`;
  } else if (originAloft) {
    originSentence = `Polovina záření, které ${fromSpace ? "unikne do vesmíru" : "dopadne na zem"}, pochází ze vzduchu nad dosahem sondy, tedy z výšky nad ${cs(topLayer.topKm, 1)} km.`;
  } else {
    const layer = soundingLayers[originIndex];
    originSentence = fromSpace
      ? `Typická výška úniku leží ve vrstvě mezi ${cs(layer.bottomKm, 1)} a ${cs(layer.topKm, 1)} km, kde má vzduch ${cs(originTemperature)} °C. Polovina záření, které unikne do vesmíru, vzniká níž a polovina výš.`
      : `Typická výška původu leží ve vrstvě mezi ${cs(layer.bottomKm, 1)} a ${cs(layer.topKm, 1)} km, kde má vzduch ${cs(originTemperature)} °C. Polovina záření, které dopadne na zem, vzniká níž a polovina výš.`;
  }
  const surfaceSentence = fromSpace && origin.kind !== "surface"
    ? ` Ze záření povrchu projde celou atmosférou ${result.columnTransmittance < 0.005 ? "méně než 1 %" : `${cs(result.columnTransmittance * 100)} %`}.`
    : "";
  const amountSentence = fromSpace
    ? `Do vesmíru odchází ${cs(percent)} % toho, co by na této vlnové délce odešlo bez atmosféry. Družice by z takového záření odvodila teplotu ${cs(result.brightnessTemperatureC)} °C.`
    : `Na zem dopadá ${cs(percent)} % toho, co na této vlnové délce vyzařuje sám povrch.`;
  let comparison: string;
  if (isReference) comparison = "To je výchozí stav, se kterým pomůcka porovnává ostatní množství CO₂.";
  else if (percent === referencePercent) comparison = `Při výchozím množství CO₂ je to také ${cs(referencePercent)} %, ${direction} tedy ${fromSpace ? "uniká" : "dopadá"} prakticky stejně.`;
  else comparison = `Při výchozím množství CO₂ je to ${cs(referencePercent)} %, ${direction} tedy teď ${fromSpace ? "uniká" : "dopadá"} ${percent < referencePercent ? "méně" : "více"} záření.`;

  const chartSummary = `${place.label}, ${multipleLabel(multiple)} CO₂, ${viewName}. ${originSentence} ${amountSentence}`;

  return (
    <>
      <div className={aid.controls}>
        <div className={aid.control} role="group" aria-label="Místo ve spektru">
          <span className={aid.controlLabel}>Místo ve spektru</span>
          <div className={aid.buttonRow}>
            {spectralPlaces.map((item, i) => (
              <button key={item.id} type="button" className={aid.button} aria-pressed={i === placeIndex} onClick={() => setPlaceIndex(i)}>{item.label}</button>
            ))}
          </div>
        </div>
        <div className={aid.control} role="group" aria-label="Směr pohledu">
          <span className={aid.controlLabel}>Směr pohledu</span>
          <div className={aid.buttonRow}>
            <button type="button" className={aid.button} aria-pressed={fromSpace} onClick={() => setView("space")}>Pohled z družice</button>
            <button type="button" className={aid.button} aria-pressed={!fromSpace} onClick={() => setView("ground")}>Pohled ze země</button>
          </div>
        </div>
        <div className={aid.control}>
          <label htmlFor={sliderId}>Množství CO₂: <span className={aid.controlValue}>{multipleLabel(multiple)} výchozího</span></label>
          <input id={sliderId} type="range" min={0} max={co2Multiples.length - 1} step={1} value={multipleIndex}
            aria-valuetext={`${multipleLabel(multiple)} výchozího množství`}
            onChange={(event) => setMultipleIndex(Number(event.target.value))} />
          <div className={styles.sliderTicks} aria-hidden="true">
            {co2Multiples.map((item) => <span key={item}>{multipleLabel(item)}</span>)}
          </div>
        </div>
      </div>

      <div className={styles.panels}>
        <svg className={aid.chart} viewBox={`0 0 ${W} ${H}`} role="img"
          aria-label={`Teplota vzduchu podle výšky nad Prahou 1. ledna 2025. U země ${cs(soundingSurface.temperatureC)} °C, s výškou klesá až na ${cs(soundingLayers[coldestIndex].temperatureC)} °C kolem ${cs(tropopauseKm)} km a nad 24 km znovu roste. Vyznačené typické místo původu záření: ${originText}.`}>
          <HeightAxis />
          <text x={X1} y={16} textAnchor="end" className={styles.panelTitle}>Teplota vzduchu</text>
          {[-80, -60, -40, -20, 0].map((t) => (
            <g key={t}>
              <line x1={xT(t)} x2={xT(t)} y1={Y_TOP} y2={surfaceY} className={styles.grid} />
              <text x={xT(t)} y={H - 6} textAnchor="middle" className={styles.tick}>{cs(t)} °C</text>
            </g>
          ))}
          <line x1={X0} x2={X1} y1={y(tropopauseKm)} y2={y(tropopauseKm)} className={styles.tropopause} />
          <text x={X1 - 6} y={y(tropopauseKm) + 15} textAnchor="end" className={styles.zone}>troposféra: výš je chladněji</text>
          <text x={X1 - 6} y={y(tropopauseKm) - 8} textAnchor="end" className={styles.zone}>stratosféra</text>
          <text x={X1 - 6} y={y(27)} textAnchor="end" className={styles.zone}>výš je tepleji</text>
          <text x={X0 + 6} y={sondeTopY - 9} className={styles.zone}>nad dosahem sondy</text>
          <text x={X0 + 6} y={Y_ZERO + 16} className={styles.groundText}>povrch {cs(soundingSurface.temperatureC)} °C</text>
          <polyline points={profilePoints} className={styles.profile} />
          <line x1={X0} x2={X1} y1={originY} y2={originY} className={styles.origin} />
          <circle cx={xT(originTemperature)} cy={originY} r={5.5} className={styles.originDot} />
          <text x={markerOnRight ? X0 + 6 : X1 - 6} y={labelY} textAnchor={markerOnRight ? "start" : "end"} className={styles.originLabel}>{originText}</text>
        </svg>

        <svg className={aid.chart} viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Podíl jednotlivých vrstev na záření, které ${fromSpace ? "unikne do vesmíru" : "dopadne na zem"}. ${chartSummary}`}>
          <HeightAxis />
          <text x={X1} y={16} textAnchor="end" className={styles.panelTitle}>{fromSpace ? "Podíl vrstvy na záření do vesmíru" : "Podíl vrstvy na záření k zemi"}</text>
          {shareTicks.map((share) => (
            <g key={share}>
              <line x1={xS(share)} x2={xS(share)} y1={sondeTopY} y2={surfaceY} className={styles.grid} />
              <text x={xS(share)} y={H - 6} textAnchor={share === 0 ? "start" : share === shareMax ? "end" : "middle"} className={styles.tick}>{cs(share * 100)} %</text>
            </g>
          ))}
          {soundingLayers.map((layer, i) => (
            <rect key={layer.bottomKm} x={X0} y={y(layer.topKm) + 1} width={Math.max(xS(measuredShares[i]) - X0, 0)} height={y(layer.bottomKm) - y(layer.topKm) - 2}
              className={i === originIndex ? styles.barOrigin : styles.bar} />
          ))}
          {!isReference && <path d={ghostPath} className={styles.ghost} />}
          <text x={X0 + 6} y={sondeTopY - 9} className={styles.zoneStrong}>vzduch nad sondou: {aloftShare < 0.005 ? "méně než 1 %" : `${cs(aloftShare * 100)} %`}</text>
          <text x={X0 + 6} y={Y_ZERO + 16} className={styles.groundText}>
            {fromSpace ? `povrch: ${result.surfaceShare < 0.005 ? "méně než 1 %" : `${cs(result.surfaceShare * 100)} %`}` : "přístroj na zemi"}
          </text>
          <line x1={X0} x2={X1} y1={originY} y2={originY} className={styles.origin} />
          <text x={X1 - 6} y={labelY} textAnchor="end" className={styles.originLabel}>{origin.kind === "surface" ? "hlavní zdroj: povrch" : fromSpace ? "typická výška úniku" : "typická výška původu"}</text>
        </svg>
      </div>

      <ul className={aid.legend}>
        <li><span className={`${aid.swatch} ${styles.swatchProfile}`} />naměřená teplota</li>
        <li><span className={`${aid.swatch} ${styles.swatchBar}`} />podíl vrstvy při zvoleném CO₂</li>
        <li><span className={`${aid.swatch} ${styles.swatchGhost}`} />čárkovaný obrys: výchozí množství (1×)</li>
        <li><span className={`${aid.swatch} ${styles.swatchOrigin}`} />čárkovaná vodorovná čára a zvýrazněný pruh: typická výška</li>
      </ul>

      <output className={aid.readout} aria-live="polite">
        <strong>{place.label}, {multipleLabel(multiple)} CO₂, {viewName}.</strong>{" "}
        {originSentence}{surfaceSentence} {amountSentence} {comparison}
      </output>
    </>
  );
}
