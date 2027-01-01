"use client";

import { useId, useState } from "react";
import { soundingLayers, soundingSurface } from "../data/aids/greenhouseRadiation";
import { WAVELENGTH_MICROMETRES, co2Multiples, columnFromSounding, radiativeTransfer, spectralPlaces, type TransferResult, type View } from "../lib/aids/greenhouseRadiation";
import { AidChoices, AidLayout, AidSlider } from "./AidLayout";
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

// Dvě sazby: na počítači dva grafy vedle sebe, na telefonu jeden nižší obrázek se dvěma panely
// a společnou osou výšky, aby se vešel na obrazovku spolu s posuvníkem a výsledkem.
const KM_MAX = 38;
const T_MIN = -80, T_MAX = 10;
type Panel = { x0: number; x1: number; top: number; zero: number; height: number; narrow: boolean };
const widePanel: Panel = { x0: 40, x1: 328, top: 26, zero: 404, height: 452, narrow: false };
const narrowTemperature: Panel = { x0: 26, x1: 176, top: 40, zero: 300, height: 342, narrow: true };
const narrowShares: Panel = { ...narrowTemperature, x0: 186, x1: 336 };
const WIDTH = 340;
const yIn = (panel: Panel, km: number) => panel.zero - (km / KM_MAX) * (panel.zero - panel.top);
const heightTicks = [0, 5, 10, 15, 20, 25, 30, 35];
const coldestIndex = soundingLayers.reduce((best, layer, i) => (layer.temperatureC < soundingLayers[best].temperatureC ? i : best), 0);
const tropopauseKm = (soundingLayers[coldestIndex].bottomKm + soundingLayers[coldestIndex].topKm) / 2;
const midKm = (index: number) => (soundingLayers[index].bottomKm + soundingLayers[index].topKm) / 2;

function HeightAxis({ panel, labels }: { panel: Panel; labels: boolean }) {
  const { x0, x1, top, zero } = panel;
  const y = (km: number) => yIn(panel, km);
  const surfaceY = y(soundingSurface.heightKm), sondeTopY = y(topLayer.topKm);
  return (
    <g>
      {heightTicks.map((km) => (
        <g key={km}>
          <line x1={x0} x2={x1} y1={y(km)} y2={y(km)} className={styles.grid} />
          {labels ? <text x={x0 - 6} y={y(km) + 4} textAnchor="end" className={styles.tick}>{km}</text> : null}
        </g>
      ))}
      {labels ? <text x={panel.narrow ? 2 : 6} y={panel.narrow ? 33 : 16} className={styles.axisLabel}>{panel.narrow ? "km" : "výška (km)"}</text> : null}
      <rect x={x0} y={top} width={x1 - x0} height={sondeTopY - top} className={styles.aloft} />
      <line x1={x0} x2={x1} y1={sondeTopY} y2={sondeTopY} className={styles.aloftEdge} />
      <rect x={x0} y={surfaceY} width={x1 - x0} height={zero + 22 - surfaceY} className={styles.ground} />
    </g>
  );
}

type Origin = { km: number; temperature: number; text: string; name: string };

function originLabelY(panel: Panel, km: number) {
  const originY = yIn(panel, km);
  return originY > panel.top + 40 ? originY - 7 : originY + 16;
}

function TemperaturePanel({ panel, origin }: { panel: Panel; origin: Origin }) {
  const { x0, x1, top, zero, height, narrow } = panel;
  const y = (km: number) => yIn(panel, km);
  const xT = (t: number) => x0 + ((t - T_MIN) / (T_MAX - T_MIN)) * (x1 - x0);
  const profile = [
    `${xT(soundingSurface.temperatureC).toFixed(1)},${y(soundingSurface.heightKm).toFixed(1)}`,
    ...soundingLayers.map((layer, i) => `${xT(layer.temperatureC).toFixed(1)},${y(midKm(i)).toFixed(1)}`),
  ].join(" ");
  const markerOnRight = xT(origin.temperature) > (x0 + x1) / 2;
  const inset = narrow ? 4 : 6;
  // Názvy pásem ustoupí popisku typické výšky, když by se překrývaly.
  const troposphere = origin.km > 5 && origin.km < tropopauseKm + 1
    ? { x: x0 + inset, y: y(4), anchor: "start" as const }
    : { x: x1 - inset, y: y(tropopauseKm) + 14, anchor: "end" as const };
  const stratosphereY = Math.abs(origin.km - tropopauseKm - 1.5) < 3 ? y(21) : y(tropopauseKm) - 8;
  return (
    <g>
      <HeightAxis panel={panel} labels />
      <text x={x1} y={16} textAnchor="end" className={styles.panelTitle}>Teplota vzduchu</text>
      {(narrow ? [-80, -40, 0] : [-80, -60, -40, -20, 0]).map((t) => (
        <g key={t}>
          <line x1={xT(t)} x2={xT(t)} y1={top} y2={y(soundingSurface.heightKm)} className={styles.grid} />
          <text x={xT(t)} y={height - 6} textAnchor={narrow && t === T_MIN ? "start" : "middle"} className={styles.tick}>{cs(t)} °C</text>
        </g>
      ))}
      <line x1={x0} x2={x1} y1={y(tropopauseKm)} y2={y(tropopauseKm)} className={styles.tropopause} />
      {narrow ? <>
        <text x={troposphere.x} y={troposphere.y} textAnchor={troposphere.anchor} className={styles.zone}>troposféra:</text>
        <text x={troposphere.x} y={troposphere.y + 13} textAnchor={troposphere.anchor} className={styles.zone}>výš je chladněji</text>
      </> : <text x={x1 - inset} y={y(tropopauseKm) + 15} textAnchor="end" className={styles.zone}>troposféra: výš je chladněji</text>}
      <text x={x1 - inset} y={stratosphereY} textAnchor="end" className={styles.zone}>stratosféra</text>
      <text x={x1 - inset} y={y(27)} textAnchor="end" className={styles.zone}>výš je tepleji</text>
      <text x={x0 + inset} y={y(topLayer.topKm) - (narrow ? 7 : 9)} className={styles.zone}>nad dosahem sondy</text>
      <text x={x0 + inset} y={zero + 16} className={styles.groundText}>povrch {cs(soundingSurface.temperatureC)} °C</text>
      <polyline points={profile} className={styles.profile} />
      <line x1={x0} x2={x1} y1={y(origin.km)} y2={y(origin.km)} className={styles.origin} />
      <circle cx={xT(origin.temperature)} cy={y(origin.km)} r={5.5} className={styles.originDot} />
      <text x={markerOnRight ? x0 + inset : x1 - inset} y={originLabelY(panel, origin.km)} textAnchor={markerOnRight ? "start" : "end"} className={styles.originLabel}>{origin.text}</text>
    </g>
  );
}

function SharesPanel({ panel, origin, originIndex, fromSpace, shares, reference, aloftShare, surfaceShare }: {
  panel: Panel; origin: Origin; originIndex: number; fromSpace: boolean;
  shares: readonly number[]; reference: readonly number[] | null; aloftShare: number; surfaceShare: number;
}) {
  const { x0, x1, zero, height, narrow } = panel;
  const y = (km: number) => yIn(panel, km);
  // Měřítko pruhů: z družice připadá na vrstvu nejvýš kolem desetiny, ze země i všechno.
  const shareMax = fromSpace ? 0.12 : 1;
  const shareTicks = fromSpace ? [0, 0.05, 0.1] : [0, 0.5, 1];
  const xS = (share: number) => x0 + Math.min(share / shareMax, 1) * (x1 - x0);
  const inset = narrow ? 4 : 6;
  const atMost = (share: number) => share < 0.005 ? "méně než 1 %" : `${cs(share * 100)} %`;
  return (
    <g>
      <HeightAxis panel={panel} labels={!narrow} />
      {narrow ? <>
        <text x={x1} y={16} textAnchor="end" className={styles.panelTitle}>Podíl vrstvy na</text>
        <text x={x1} y={32} textAnchor="end" className={styles.panelTitle}>{fromSpace ? "záření do vesmíru" : "záření k zemi"}</text>
      </> : <text x={x1} y={16} textAnchor="end" className={styles.panelTitle}>{fromSpace ? "Podíl vrstvy na záření do vesmíru" : "Podíl vrstvy na záření k zemi"}</text>}
      {shareTicks.map((share) => (
        <g key={share}>
          <line x1={xS(share)} x2={xS(share)} y1={y(topLayer.topKm)} y2={y(soundingSurface.heightKm)} className={styles.grid} />
          <text x={xS(share)} y={height - 6} textAnchor={share === 0 ? "start" : share === shareMax ? "end" : "middle"} className={styles.tick}>{cs(share * 100)} %</text>
        </g>
      ))}
      {soundingLayers.map((layer, i) => (
        <rect key={layer.bottomKm} x={x0} y={y(layer.topKm) + 1} width={Math.max(xS(shares[i]) - x0, 0)} height={y(layer.bottomKm) - y(layer.topKm) - 2}
          className={i === originIndex ? styles.barOrigin : styles.bar} />
      ))}
      {reference ? <path className={styles.ghost}
        d={soundingLayers.map((layer, i) => `${i === 0 ? "M" : "L"}${xS(reference[i]).toFixed(1)} ${y(layer.bottomKm).toFixed(1)} V${y(layer.topKm).toFixed(1)}`).join(" ")} /> : null}
      <text x={x0 + inset} y={y(topLayer.topKm) - (narrow ? 7 : 9)} className={styles.zoneStrong}>{narrow ? "nad sondou" : "vzduch nad sondou"}: {atMost(aloftShare)}</text>
      <text x={x0 + inset} y={zero + 16} className={styles.groundText}>{fromSpace ? `povrch: ${atMost(surfaceShare)}` : "přístroj na zemi"}</text>
      <line x1={x0} x2={x1} y1={y(origin.km)} y2={y(origin.km)} className={styles.origin} />
      <text x={x1 - inset} y={originLabelY(panel, origin.km)} textAnchor="end" className={styles.originLabel}>{origin.name}</text>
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

  const percent = Math.round(result.relativeToSurface * 100);
  const referencePercent = Math.round(reference.relativeToSurface * 100);
  const aloftShare = result.layerShares[measuredCount];
  const measuredShares = result.layerShares.slice(0, measuredCount);
  const referenceShares = reference.layerShares.slice(0, measuredCount);

  const originText = origin.kind === "surface"
    ? `povrch, ${cs(originTemperature)} °C`
    : originAloft ? `nad ${cs(topLayer.topKm, 1)} km` : `kolem ${cs(originKm)} km, ${cs(originTemperature)} °C`;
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

  // Hlavní věta: typická výška a množství záření, mimo výchozí stav i hodnota pro srovnání.
  const originShort = origin.kind === "surface" ? "záření uniká hlavně z povrchu"
    : `typická výška ${fromSpace ? "úniku" : "původu"} leží ${originAloft ? `nad ${cs(topLayer.topKm, 1)} km` : `mezi ${cs(soundingLayers[originIndex].bottomKm, 1)} a ${cs(soundingLayers[originIndex].topKm, 1)} km`}`;
  const sentence = `${place.label}, ${multipleLabel(multiple)} CO₂: ${originShort} a ${direction} ${fromSpace ? "odchází" : "dopadá"} ${cs(percent)} % `
    + (fromSpace ? "toho, co by odešlo bez atmosféry" : "toho, co vyzařuje sám povrch")
    + (isReference ? "." : ` (při 1× CO₂ ${cs(referencePercent)} %).`);

  const chartSummary = `${place.label}, ${multipleLabel(multiple)} CO₂, ${viewName}. ${originSentence} ${amountSentence}`;
  const temperatureLabel = `Teplota vzduchu podle výšky nad Prahou 1. ledna 2025. U země ${cs(soundingSurface.temperatureC)} °C, s výškou klesá až na ${cs(soundingLayers[coldestIndex].temperatureC)} °C kolem ${cs(tropopauseKm)} km a nad 24 km znovu roste. Vyznačené typické místo původu záření: ${originText}.`;
  const sharesLabel = `Podíl jednotlivých vrstev na záření, které ${fromSpace ? "unikne do vesmíru" : "dopadne na zem"}. ${chartSummary}`;
  const marked: Origin = {
    km: originKm, temperature: originTemperature, text: originText,
    name: origin.kind === "surface" ? "hlavní zdroj: povrch" : fromSpace ? "typická výška úniku" : "typická výška původu",
  };
  const shares = { origin: marked, originIndex, fromSpace, shares: measuredShares, reference: isReference ? null : referenceShares, aloftShare, surfaceShare: result.surfaceShare };

  return <AidLayout
    legend={<>
      <li><span className={`${aid.swatch} ${styles.swatchProfile}`} aria-hidden="true" />naměřená teplota</li>
      <li><span className={`${aid.swatch} ${styles.swatchBar}`} aria-hidden="true" />podíl vrstvy při zvoleném CO₂</li>
      <li><span className={`${aid.swatch} ${styles.swatchGhost}`} aria-hidden="true" />čárkovaný obrys: výchozí množství (1×)</li>
      <li><span className={`${aid.swatch} ${styles.swatchOrigin}`} aria-hidden="true" />čárkovaná vodorovná čára a zvýrazněný pruh: typická výška</li>
    </>}
    chart={<>
      <div className={styles.panels}>
        <svg className={aid.chart} viewBox={`0 0 ${WIDTH} ${widePanel.height}`} role="img" aria-label={temperatureLabel}><TemperaturePanel panel={widePanel} origin={marked} /></svg>
        <svg className={aid.chart} viewBox={`0 0 ${WIDTH} ${widePanel.height}`} role="img" aria-label={sharesLabel}><SharesPanel panel={widePanel} {...shares} /></svg>
      </div>
      <svg className={`${aid.chart} ${styles.narrow}`} viewBox={`0 0 ${WIDTH} ${narrowTemperature.height}`} role="img" aria-label={`Levý panel: ${temperatureLabel} Pravý panel: ${sharesLabel}`}>
        <TemperaturePanel panel={narrowTemperature} origin={marked} />
        <SharesPanel panel={narrowShares} {...shares} />
      </svg>
    </>}
    sliderIds={[sliderId]}
    sliders={(
      <AidSlider id={sliderId} label="Množství CO₂" shown={`${multipleLabel(multiple)} výchozího`} valueText={`${multipleLabel(multiple)} výchozího množství`}
        min={0} max={co2Multiples.length - 1} step={1} value={multipleIndex} onChange={setMultipleIndex}>
        <div className={styles.sliderTicks} aria-hidden="true">
          {co2Multiples.map((item) => <span key={item}>{multipleLabel(item)}</span>)}
        </div>
      </AidSlider>
    )}
    result={sentence}
    choices={<>
      <AidChoices legend="Místo ve spektru" options={spectralPlaces.map((item, i) => ({ key: item.id, label: item.label, pressed: i === placeIndex, onSelect: () => setPlaceIndex(i) }))} />
      <AidChoices legend="Směr pohledu" options={[
        { key: "druzice", label: "Pohled z družice", pressed: fromSpace, onSelect: () => setView("space") },
        { key: "zeme", label: "Pohled ze země", pressed: !fromSpace, onSelect: () => setView("ground") },
      ]} />
    </>}
    more={<p className={aid.note}>{originSentence}{surfaceSentence} {amountSentence} {comparison}</p>}
  />;
}
