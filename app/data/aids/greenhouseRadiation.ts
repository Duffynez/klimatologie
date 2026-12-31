// GENEROVÁNO skriptem scripts/prepare-greenhouse-radiation-aid.mjs. Neupravujte ručně.
// Zdroj: ČHMÚ, radiosondážní výstup Praha-Libuš 1. ledna 2025 (start 11:15:10 UTC), CC BY 4.0.
// Vrstvy po 1 500 geopotenciálních metrech od místa vypuštění, teplota je průměr záznamů ve vrstvě.

export type SoundingLayer = {
  /** Spodní hranice, geopotenciální km nad mořem. */
  bottomKm: number;
  /** Horní hranice, geopotenciální km nad mořem. */
  topKm: number;
  /** Naměřený tlak na spodní hranici, hPa. */
  bottomHpa: number;
  /** Naměřený tlak na horní hranici, hPa. */
  topHpa: number;
  /** Průměr naměřených teplot ve vrstvě, °C. */
  temperatureC: number;
};

/** První záznam výstupu: místo vypuštění sondy. */
export const soundingSurface = { heightKm: 0.3041, pressureHpa: 984.28, temperatureC: 7.8 } as const;

export const soundingLayers: readonly SoundingLayer[] = [
  { bottomKm: 0.3041, topKm: 1.8041, bottomHpa: 984.28, topHpa: 818.43, temperatureC: 4.6 },
  { bottomKm: 1.8041, topKm: 3.3041, bottomHpa: 818.43, topHpa: 678.38, temperatureC: 0.5 },
  { bottomKm: 3.3041, topKm: 4.8041, bottomHpa: 678.38, topHpa: 558.73, temperatureC: -9.8 },
  { bottomKm: 4.8041, topKm: 6.3041, bottomHpa: 558.73, topHpa: 456.55, temperatureC: -18.9 },
  { bottomKm: 6.3041, topKm: 7.8041, bottomHpa: 456.55, topHpa: 370.29, temperatureC: -28.8 },
  { bottomKm: 7.8041, topKm: 9.3041, bottomHpa: 370.29, topHpa: 296.97, temperatureC: -40.2 },
  { bottomKm: 9.3041, topKm: 10.8041, bottomHpa: 296.97, topHpa: 235.11, temperatureC: -53.8 },
  { bottomKm: 10.8041, topKm: 12.3041, bottomHpa: 235.11, topHpa: 183.42, temperatureC: -66.9 },
  { bottomKm: 12.3041, topKm: 13.8041, bottomHpa: 183.42, topHpa: 141.57, temperatureC: -75.7 },
  { bottomKm: 13.8041, topKm: 15.3041, bottomHpa: 141.57, topHpa: 109.53, temperatureC: -72.8 },
  { bottomKm: 15.3041, topKm: 16.8041, bottomHpa: 109.53, topHpa: 84.94, temperatureC: -71.5 },
  { bottomKm: 16.8041, topKm: 18.3041, bottomHpa: 84.94, topHpa: 65.93, temperatureC: -71.5 },
  { bottomKm: 18.3041, topKm: 19.8041, bottomHpa: 65.93, topHpa: 51.16, temperatureC: -70.6 },
  { bottomKm: 19.8041, topKm: 21.3041, bottomHpa: 51.16, topHpa: 39.64, temperatureC: -72.5 },
  { bottomKm: 21.3041, topKm: 22.8041, bottomHpa: 39.64, topHpa: 30.70, temperatureC: -72.7 },
  { bottomKm: 22.8041, topKm: 24.3041, bottomHpa: 30.70, topHpa: 23.82, temperatureC: -71.1 },
  { bottomKm: 24.3041, topKm: 25.8041, bottomHpa: 23.82, topHpa: 18.56, temperatureC: -68.1 },
  { bottomKm: 25.8041, topKm: 27.3041, bottomHpa: 18.56, topHpa: 14.57, temperatureC: -61.9 },
  { bottomKm: 27.3041, topKm: 28.8041, bottomHpa: 14.57, topHpa: 11.46, temperatureC: -59.8 },
  { bottomKm: 28.8041, topKm: 30.3041, bottomHpa: 11.46, topHpa: 9.03, temperatureC: -56.6 },
  { bottomKm: 30.3041, topKm: 31.8041, bottomHpa: 9.03, topHpa: 7.16, temperatureC: -51.7 },
  { bottomKm: 31.8041, topKm: 33.3041, bottomHpa: 7.16, topHpa: 5.71, temperatureC: -49.6 },
  { bottomKm: 33.3041, topKm: 34.8041, bottomHpa: 5.71, topHpa: 4.60, temperatureC: -38.0 },
];
