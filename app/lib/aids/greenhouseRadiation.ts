// Jednovlnový přenos tepelného záření po vrstvách bez rozptylu (Schwarzschildova rovnice).
// Čistý výpočet pro pomůcku „Odkud záření uniká do vesmíru“. Bez Reactu a bez importů.
//
// Postup:
// 1. Optická tloušťka vrstvy je úměrná množství CO₂ v ní. U dobře promíchaného plynu
//    je množství úměrné rozdílu tlaku mezi spodní a horní hranicí vrstvy (hydrostatika):
//    Δτ = τ₀ · násobek CO₂ · Δp / p_povrch.
// 2. Vrstva propustí podíl exp(−Δτ) záření, které do ní vstoupí, a zbytek pohltí.
// 3. Sama vyzáří (1 − exp(−Δτ)) · B(T), kde B je Planckova funkce při teplotě vrstvy
//    (Kirchhoffův zákon: kolik vrstva pohlcuje, tolik při své teplotě vyzařuje).
// 4. Příspěvek vrstvy k záření u přístroje je její vyzařování krát propustnost všeho,
//    co leží mezi ní a přístrojem.

/** Planckova konstanta, J·s (přesná hodnota podle definice SI z roku 2019). */
export const PLANCK_H = 6.62607015e-34;
/** Rychlost světla ve vakuu, m/s (přesná hodnota podle definice SI). */
export const LIGHT_C = 299792458;
/** Boltzmannova konstanta, J/K (přesná hodnota podle definice SI z roku 2019). */
export const BOLTZMANN_K = 1.380649e-23;

const KELVIN_OFFSET = 273.15;

export type AirLayer = {
  /** Rozdíl tlaku mezi spodní a horní hranicí vrstvy, hPa. Úměrný množství plynu. */
  pressureThicknessHpa: number;
  /** Teplota vrstvy, °C. */
  temperatureC: number;
};

export type AirColumn = {
  /** Teplota vyzařujícího povrchu, °C. Povrch bereme jako černé těleso. */
  surfaceTemperatureC: number;
  /** Vrstvy seřazené odspodu nahoru. */
  layers: readonly AirLayer[];
};

export type View = "space" | "ground";

export type TransferInput = {
  column: AirColumn;
  /** Optická tloušťka celého sloupce při jednonásobku CO₂ na zvolené vlnové délce. */
  referenceOpticalDepth: number;
  /** Násobek množství CO₂ proti výchozímu stavu. */
  co2Multiple: number;
  /** Vlnová délka v mikrometrech. */
  wavelengthMicrometres: number;
  /** "space": záření, které unikne do vesmíru. "ground": záření, které dopadne na povrch. */
  view: View;
};

export type TypicalOrigin =
  | { kind: "surface" }
  | { kind: "layer"; index: number }
  | { kind: "none" };

export type TransferResult = {
  /** Záření u přístroje v jednotkách W·m⁻²·sr⁻¹·m⁻¹ (spektrální zář). */
  radiance: number;
  /** Příspěvek jednotlivých vrstev k záři, stejné pořadí jako ve vstupu. */
  layerContributions: number[];
  /** Příspěvek povrchu. Při pohledu ze země je nulový. */
  surfaceContribution: number;
  /** Podíly vrstev na celkové záři (0–1). */
  layerShares: number[];
  /** Podíl povrchu na celkové záři (0–1). */
  surfaceShare: number;
  /** Podíl záření, který projde celým sloupcem bez pohlcení (0–1). */
  columnTransmittance: number;
  /** Zář vydělená září černého tělesa o teplotě povrchu (bezrozměrná). */
  relativeToSurface: number;
  /** Jasová teplota: teplota černého tělesa, které by vydávalo stejnou zář. °C. */
  brightnessTemperatureC: number;
  /** Místo, pod kterým a nad kterým vzniká polovina záření u přístroje. */
  typicalOrigin: TypicalOrigin;
};

/** Planckova funkce: spektrální zář černého tělesa, W·m⁻²·sr⁻¹·m⁻¹. */
export function planckRadiance(wavelengthMicrometres: number, temperatureC: number): number {
  const wavelength = wavelengthMicrometres * 1e-6;
  const temperature = temperatureC + KELVIN_OFFSET;
  const exponent = (PLANCK_H * LIGHT_C) / (wavelength * BOLTZMANN_K * temperature);
  return (2 * PLANCK_H * LIGHT_C * LIGHT_C) / (wavelength ** 5 * Math.expm1(exponent));
}

/** Obrácená Planckova funkce: teplota černého tělesa (°C), které vydává danou zář. */
export function brightnessTemperature(wavelengthMicrometres: number, radiance: number): number {
  if (!(radiance > 0)) return Number.NaN;
  const wavelength = wavelengthMicrometres * 1e-6;
  const numerator = (PLANCK_H * LIGHT_C) / (wavelength * BOLTZMANN_K);
  const ratio = (2 * PLANCK_H * LIGHT_C * LIGHT_C) / (wavelength ** 5 * radiance);
  return numerator / Math.log1p(ratio) - KELVIN_OFFSET;
}

/** Optické tloušťky jednotlivých vrstev při daném násobku CO₂. */
export function layerOpticalDepths(column: AirColumn, referenceOpticalDepth: number, co2Multiple: number): number[] {
  const totalPressure = column.layers.reduce((sum, layer) => sum + layer.pressureThicknessHpa, 0);
  return column.layers.map((layer) => referenceOpticalDepth * co2Multiple * layer.pressureThicknessHpa / totalPressure);
}

export function radiativeTransfer(input: TransferInput): TransferResult {
  const { column, referenceOpticalDepth, co2Multiple, wavelengthMicrometres, view } = input;
  const depths = layerOpticalDepths(column, referenceOpticalDepth, co2Multiple);
  const count = depths.length;
  const layerContributions = new Array<number>(count).fill(0);

  // Propustnost vzduchu mezi vrstvou a přístrojem. Z družice počítáme shora dolů,
  // ze země zdola nahoru.
  let pathTransmittance = 1;
  const order = view === "space"
    ? Array.from({ length: count }, (_, i) => count - 1 - i)
    : Array.from({ length: count }, (_, i) => i);
  for (const index of order) {
    const layerTransmittance = Math.exp(-depths[index]);
    const emitted = (1 - layerTransmittance) * planckRadiance(wavelengthMicrometres, column.layers[index].temperatureC);
    layerContributions[index] = emitted * pathTransmittance;
    pathTransmittance *= layerTransmittance;
  }
  const columnTransmittance = pathTransmittance;
  const surfaceRadiance = planckRadiance(wavelengthMicrometres, column.surfaceTemperatureC);
  // Shora k atmosféře na těchto vlnových délkách nic podstatného nepřichází,
  // proto při pohledu ze země žádný zdroj za sloupcem není.
  const surfaceContribution = view === "space" ? surfaceRadiance * columnTransmittance : 0;
  const radiance = surfaceContribution + layerContributions.reduce((sum, value) => sum + value, 0);

  const layerShares = layerContributions.map((value) => (radiance > 0 ? value / radiance : 0));
  const surfaceShare = radiance > 0 ? surfaceContribution / radiance : 0;

  // Typické místo původu: jdeme odspodu a hledáme, kde součet příspěvků přesáhne polovinu.
  let typicalOrigin: TypicalOrigin = { kind: "none" };
  if (radiance > 0) {
    let cumulative = surfaceShare;
    if (cumulative >= 0.5) {
      typicalOrigin = { kind: "surface" };
    } else {
      for (let index = 0; index < count; index += 1) {
        cumulative += layerShares[index];
        if (cumulative >= 0.5 || index === count - 1) {
          typicalOrigin = { kind: "layer", index };
          break;
        }
      }
    }
  }

  return {
    radiance,
    layerContributions,
    surfaceContribution,
    layerShares,
    surfaceShare,
    columnTransmittance,
    relativeToSurface: radiance / surfaceRadiance,
    brightnessTemperatureC: brightnessTemperature(wavelengthMicrometres, radiance),
    typicalOrigin,
  };
}

// Nastavení pomůcky v článku.

/**
 * Tři ilustrační síly pohlcování: optická tloušťka celého sloupce při výchozím množství CO₂.
 * Nejsou odečtené z měřeného spektra. Zastupují průhledné místo spektra, okraj pásma a jeho střed.
 */
export const spectralPlaces = [
  { id: "okno", label: "Průhledné okno", opticalDepth: 0.02 },
  { id: "okraj", label: "Okraj pásma", opticalDepth: 2 },
  { id: "stred", label: "Střed pásma", opticalDepth: 20 },
] as const;

/** Násobky výchozího množství CO₂, které nabízí posuvník. */
export const co2Multiples = [0.5, 1, 2, 4] as const;

/** Vlnová délka, pro kterou počítáme Planckovu funkci: střed pásma CO₂ kolem 15 µm. */
export const WAVELENGTH_MICROMETRES = 15;

export type MeasuredLayer = { bottomHpa: number; topHpa: number; temperatureC: number };

/**
 * Sloupec vzduchu ze změřených vrstev. Nad nejvyšší změřenou vrstvu přidá jednu vrstvu
 * pro zbytek atmosféry (tlak od horní hranice měření k nule). Její teplotu sonda nezměřila,
 * přebíráme teplotu nejvyšší změřené vrstvy, pokud volající neurčí jinou.
 * S hodnotou null se vzduch nad měřením vynechá.
 */
export function columnFromSounding(
  surfaceTemperatureC: number,
  layers: readonly MeasuredLayer[],
  aloftTemperatureC: number | null = layers[layers.length - 1].temperatureC,
): AirColumn {
  const measured = layers.map((layer) => ({ pressureThicknessHpa: layer.bottomHpa - layer.topHpa, temperatureC: layer.temperatureC }));
  if (aloftTemperatureC === null) return { surfaceTemperatureC, layers: measured };
  return {
    surfaceTemperatureC,
    layers: [...measured, { pressureThicknessHpa: layers[layers.length - 1].topHpa, temperatureC: aloftTemperatureC }],
  };
}
