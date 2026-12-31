// Klimatologie.eu, 2026. CC BY 4.0.
// Rovnováha uhličitanového systému ve vzorku mořské vody pro pomůcku
// „Přidejte CO₂ nad vzorek vody“. Čistý výpočet bez Reactu.
//
// Zadáno: dílčí tlak CO₂ ve vzduchu nad vodou, teplota, slanost a celková
// alkalinita. Hledáme pH, při kterém součet nábojů slabých kyselin dá právě
// zadanou alkalinitu. Postup a značení odpovídají kapitole 2 příručky
// Dickson, Sabine a Christian (2007). Číselné koeficienty jsou opsány z otevřeného
// programu PyCO2SYS 1.8.3.4 (Humphreys a kol. 2022), který u každého uvádí
// původní práci. Dne 31. 12. 2026 jsme je číslo po čísle porovnali s kapitolou 5
// téže příručky (rovnice 25, 27, 30, 37, 40, 43 a 62, tabulka 2) a s jejími
// kontrolními hodnotami. Původ jednotlivých hodnot popisuje
// public/media/okyselovani-oceanu-mechanismus/podklady.txt.

const KELVIN_OFFSET = 273.15;
/** Plynová konstanta v cm³·bar/(K·mol), hodnota použitá v PyCO2SYS (DOE 1994). */
const GAS_CONSTANT = 83.1451;
const ATMOSPHERE_BAR = 1.01325;

/** Stálé vlastnosti vzorku. Vycházejí z odběrů na stanici ALOHA v letech 1988–2007. */
export const ALOHA_SAMPLE = {
  /** Slanost, na kterou Dore a kol. (2009) přepočítávají povrchová data. Průměr odběrů je 35,05. */
  salinity: 35,
  /** Průměrná celková alkalinita přepočtená na slanost 35, µmol/kg (195 odběrů, směrodatná odchylka 4,7). */
  alkalinity: 2303,
  /** Průměrná teplota horních 30 m je 24,9 °C. */
  temperature: 25,
} as const;

/** Havajská zkouška: vstupy z Dorea a kol. (2009) a z veřejných dat. */
export const ALOHA_TEST = {
  /** Přibližný dílčí tlak CO₂ ve vlhkém vzduchu u hladiny na konci roku 1988, µatm. */
  startPCO2: 340,
  /** Růst dílčího tlaku CO₂ ve vzduchu, µatm za rok (Dore a kol. 2009, s. 12236). */
  pCO2Trend: 1.68,
  pCO2TrendStandardError: 0.03,
  /** Doba mezi prvním a posledním odběrem (31. 10. 1988 až 21. 12. 2007), roky. */
  years: 19.14,
  /** Sklony pH za desetiletí ± jedna standardní chyba (Dore a kol. 2009, s. 12236). */
  published: {
    expected: { slope: -0.016, standardError: 0.0003 },
    fromCarbonAndAlkalinity: { slope: -0.019, standardError: 0.002 },
    measuredOptically: { slope: -0.014, standardError: 0.002 },
  },
} as const;

/** Rozsahy posuvníků. Nad 500 µatm jsou konstanty K1 a K2 ověřeny hůře (Lueker a kol. 2000, tab. 4). */
export const AID_LIMITS = {
  pCO2: { min: 280, max: 560, step: 2, wellTestedMax: 500 },
  temperature: { min: 20, max: 30, step: 1 },
} as const;

export type EquilibriumConstants = {
  /** Rozpustnost CO₂, mol/(kg·atm). Weiss 1974. */
  k0: number;
  /** Poměr fugacity a dílčího tlaku CO₂ ve vzduchu při tlaku 1 atm. Weiss 1974. */
  fugacityFactor: number;
  /** První a druhá disociační konstanta kyseliny uhličité, celková stupnice pH. Lueker a kol. 2000. */
  k1: number;
  k2: number;
  /** Disociační konstanta kyseliny borité, celková stupnice pH. Dickson 1990. */
  kB: number;
  /** Iontový součin vody. Millero 1995, přibližně převedený na celkovou stupnici, viz poznámku u funkce. */
  kW: number;
  /** Celkový bor, mol/kg. Uppström 1974. */
  totalBoron: number;
};

/**
 * Rovnovážné konstanty pro danou teplotu (°C) a slanost při tlaku jedné atmosféry.
 * Jednotky: mol na kilogram mořské vody.
 *
 * Iontový součin vody podle Millera (1995) je v původní práci vyjádřen na stupnici
 * mořské vody. Na celkovou stupnici ho převádíme přibližně stejně jako příručka
 * Dicksona a kol. (2007, kap. 5, rovnice 62 a poznámka 5): od stálého členu
 * 148,9802 odečítáme 0,015. Přesný převod by vyžadoval rovnováhy síranů a fluoridů.
 * Od PyCO2SYS, který převádí přesně, se KW liší nejvýše o 0,9 % a pH o méně než 0,0001.
 */
export function equilibriumConstants(temperatureC: number, salinity: number): EquilibriumConstants {
  const t = temperatureC + KELVIN_OFFSET;
  const t100 = t / 100;
  const s = salinity;
  const sqrtS = Math.sqrt(s);
  const lnT = Math.log(t);

  const lnK0 = -60.2409 + 93.4517 / t100 + 23.3585 * Math.log(t100)
    + s * (0.023517 - 0.023656 * t100 + 0.0047036 * t100 ** 2);

  const delta = 57.7 - 0.118 * t;
  const virial = -1636.75 + 12.0408 * t - 0.0327957 * t ** 2 + 3.16528e-5 * t ** 3;
  const fugacityFactor = Math.exp((virial + 2 * delta) * ATMOSPHERE_BAR / (GAS_CONSTANT * t));

  const pK1 = 3633.86 / t - 61.2172 + 9.6777 * lnT - 0.011555 * s + 0.0001152 * s ** 2;
  const pK2 = 471.78 / t + 25.929 - 3.16967 * lnT - 0.01781 * s + 0.0001122 * s ** 2;

  const lnKB = (-8966.9 - 2890.53 * sqrtS - 77.942 * s + 1.728 * sqrtS * s - 0.0996 * s ** 2) / t
    + 148.0248 + 137.1942 * sqrtS + 1.62142 * s
    + (-24.4344 - 25.085 * sqrtS - 0.2474 * s) * lnT
    + 0.053105 * sqrtS * t;

  const lnKW = 148.9652 - 13847.26 / t - 23.6521 * lnT
    + (-5.977 + 118.67 / t + 1.0495 * lnT) * sqrtS - 0.01615 * s;

  return {
    k0: Math.exp(lnK0),
    fugacityFactor,
    k1: 10 ** -pK1,
    k2: 10 ** -pK2,
    kB: Math.exp(lnKB),
    kW: Math.exp(lnKW),
    totalBoron: 0.0004157 * s / 35,
  };
}

export type SeawaterInput = {
  /** Dílčí tlak CO₂ ve vzduchu nad vodou, µatm. */
  pCO2: number;
  /** Teplota vody, °C. */
  temperature?: number;
  salinity?: number;
  /** Celková alkalinita, µmol/kg. */
  alkalinity?: number;
};

export type SeawaterState = {
  pCO2: number;
  temperature: number;
  salinity: number;
  alkalinity: number;
  /** pH na celkové stupnici. */
  pH: number;
  /** Koncentrace vodíkových iontů na celkové stupnici, nmol/kg. */
  hydrogen: number;
  /** Rozpuštěný CO₂ včetně kyseliny uhličité, µmol/kg. */
  dissolvedCO2: number;
  /** Hydrogenuhličitan, µmol/kg. */
  bicarbonate: number;
  /** Uhličitan, µmol/kg. */
  carbonate: number;
  /** Celkový rozpuštěný anorganický uhlík, µmol/kg. */
  totalCarbon: number;
};

/**
 * Složení vody, která je v rovnováze se vzduchem o zadaném dílčím tlaku CO₂.
 * Alkalinita = [HCO₃⁻] + 2[CO₃²⁻] + [B(OH)₄⁻] + [OH⁻] − [H⁺].
 * Fosforečnany a křemičitany zanedbáváme.
 */
export function solveSeawater(input: SeawaterInput): SeawaterState {
  const temperature = input.temperature ?? ALOHA_SAMPLE.temperature;
  const salinity = input.salinity ?? ALOHA_SAMPLE.salinity;
  const alkalinity = input.alkalinity ?? ALOHA_SAMPLE.alkalinity;
  const k = equilibriumConstants(temperature, salinity);
  const co2 = k.k0 * k.fugacityFactor * input.pCO2 * 1e-6;
  const target = alkalinity * 1e-6;

  const alkalinityAt = (h: number) =>
    k.k1 * co2 / h + 2 * k.k1 * k.k2 * co2 / (h * h)
    + k.totalBoron * k.kB / (k.kB + h) + k.kW / h - h;

  // Alkalinita s rostoucím pH jen roste, takže stačí půlení intervalu.
  let low = 4;
  let high = 12;
  for (let i = 0; i < 60; i += 1) {
    const middle = (low + high) / 2;
    if (alkalinityAt(10 ** -middle) < target) low = middle;
    else high = middle;
  }
  const pH = (low + high) / 2;
  const h = 10 ** -pH;
  const bicarbonate = k.k1 * co2 / h;
  const carbonate = k.k2 * bicarbonate / h;

  return {
    pCO2: input.pCO2,
    temperature,
    salinity,
    alkalinity,
    pH,
    hydrogen: h * 1e9,
    dissolvedCO2: co2 * 1e6,
    bicarbonate: bicarbonate * 1e6,
    carbonate: carbonate * 1e6,
    totalCarbon: (co2 + bicarbonate + carbonate) * 1e6,
  };
}

/** Změna v procentech proti výchozí hodnotě. */
export function percentChange(start: number, end: number): number {
  return (end / start - 1) * 100;
}

/** O kolik procent vzroste koncentrace vodíkových iontů při změně pH. */
export function hydrogenPercentChange(startPH: number, endPH: number): number {
  return (10 ** (startPH - endPH) - 1) * 100;
}

export type Comparison = {
  start: SeawaterState;
  end: SeawaterState;
  pHChange: number;
  hydrogenPercent: number;
  dissolvedCO2Percent: number;
  bicarbonatePercent: number;
  carbonatePercent: number;
  totalCarbonPercent: number;
};

/** Dva vzorky téže vody při stejné teplotě: výchozí a s jiným CO₂ ve vzduchu. */
export function compareSamples(startPCO2: number, endPCO2: number, temperature: number = ALOHA_SAMPLE.temperature): Comparison {
  const start = solveSeawater({ pCO2: startPCO2, temperature });
  const end = solveSeawater({ pCO2: endPCO2, temperature });
  return {
    start,
    end,
    pHChange: end.pH - start.pH,
    hydrogenPercent: hydrogenPercentChange(start.pH, end.pH),
    dissolvedCO2Percent: percentChange(start.dissolvedCO2, end.dissolvedCO2),
    bicarbonatePercent: percentChange(start.bicarbonate, end.bicarbonate),
    carbonatePercent: percentChange(start.carbonate, end.carbonate),
    totalCarbonPercent: percentChange(start.totalCarbon, end.totalCarbon),
  };
}

/** Koncový dílčí tlak CO₂ havajské zkoušky: počátek plus publikovaný roční růst krát délka záznamu. */
export function alohaEndPCO2(): number {
  return ALOHA_TEST.startPCO2 + ALOHA_TEST.pCO2Trend * ALOHA_TEST.years;
}

/**
 * Sklon pH za desetiletí pro vodu, která se udržuje v rovnováze se vzduchem,
 * v němž CO₂ roste stálým tempem (µatm za rok).
 */
export function pHSlopePerDecade(
  startPCO2: number = ALOHA_TEST.startPCO2,
  trend: number = ALOHA_TEST.pCO2Trend,
  years: number = ALOHA_TEST.years,
  temperature: number = ALOHA_SAMPLE.temperature,
): number {
  const { pHChange } = compareSamples(startPCO2, startPCO2 + trend * years, temperature);
  return pHChange / years * 10;
}
