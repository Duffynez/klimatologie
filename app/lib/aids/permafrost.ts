// Vedení tepla ve stejnorodém poloprostoru: čistý výpočet pro pomůcky v článku
// „Proč rozmrzá permafrost?“. Bez Reactu a bez importů, aby šel spustit i samostatně.
//
// Parametry přebíráme z článku, který je cituje podle Lachenbrucha a kol. 1982
// (DOI 10.3133/ofr82535): teplotní vodivost 0,016 cm²/s (rovnice 19b), oteplení
// povrchu o 1,8 °C a doby 67, 90 a 117 let pro tři průběhy oteplování (s. 19–22).
// Tvary řešení odpovídají rovnicím 14b–d téže zprávy (s. 20), porovnáno s plným textem.

export const ALPHA = 0.016 * 1e-4; // m²/s
export const YEAR_SECONDS = 365.25 * 86400;
export const DAY_SECONDS = 86400;

export type WarmingCourse = "step" | "flux" | "linear";

/** Doby v letech, které pro jednotlivé průběhy uvádí článek podle studie. */
export const STUDY_YEARS: Record<WarmingCourse, number> = { step: 67, flux: 90, linear: 117 };
export const STUDY_SURFACE_WARMING = 1.8; // °C
export const MEASURED_DEPTH = 50; // m, kde vrty ukazovaly odchylku asi 1 °C
export const MEASURED_ANOMALY = 1; // °C
export const FADE_DEPTH = 160; // m, kde byla odchylka sotva patrná
export const FADE_ANOMALY = 0.1; // °C, práh použitý ve výpočtu

const SQRT_PI = Math.sqrt(Math.PI);

/** Doplňková chybová funkce erfc(x) = 1 − erf(x). */
export function erfc(x: number): number {
  if (x < 0) return 2 - erfc(-x);
  if (x < 2) {
    // Mocninná řada pro erf.
    let term = x;
    let sum = x;
    for (let n = 1; n < 80; n += 1) {
      term *= -x * x / n;
      const add = term / (2 * n + 1);
      sum += add;
      if (Math.abs(add) < 1e-17) break;
    }
    return 1 - 2 * sum / SQRT_PI;
  }
  // Řetězový zlomek pro větší x, vyčíslený odzadu.
  let fraction = x;
  for (let k = 120; k >= 1; k -= 1) fraction = x + (k / 2) / fraction;
  return Math.exp(-x * x) / (SQRT_PI * fraction);
}

/** První opakovaný integrál: ierfc(x) = ∫ₓ^∞ erfc(u) du. */
export function ierfc(x: number): number {
  return Math.exp(-x * x) / SQRT_PI - x * erfc(x);
}

/** Druhý opakovaný integrál: i²erfc(x) = ∫ₓ^∞ ierfc(u) du. */
export function i2erfc(x: number): number {
  return 0.25 * ((1 + 2 * x * x) * erfc(x) - 2 * x * Math.exp(-x * x) / SQRT_PI);
}

/**
 * Odchylka teploty (°C) v hloubce `depth` (m) po `years` letech od začátku oteplování.
 * `surfaceWarming` je oteplení povrchu dosažené k danému okamžiku.
 * - step: teplota povrchu skokem vzrostla a dál se nemění,
 * - flux: skokem a natrvalo vzrostl přísun tepla, povrch se otepluje s odmocninou času,
 * - linear: teplota povrchu roste rovnoměrně.
 */
export function warmingAnomaly(course: WarmingCourse, depth: number, years: number, surfaceWarming: number, alpha: number = ALPHA): number {
  if (depth <= 0) return surfaceWarming;
  if (years <= 0) return 0;
  const x = depth / (2 * Math.sqrt(alpha * years * YEAR_SECONDS));
  if (course === "step") return surfaceWarming * erfc(x);
  if (course === "flux") return surfaceWarming * SQRT_PI * ierfc(x);
  return surfaceWarming * 4 * i2erfc(x);
}

/** Hloubka (m), ve které odchylka klesne na `threshold` °C. Nula, pokud práh nepřekročí ani povrch. */
export function reachDepth(course: WarmingCourse, years: number, surfaceWarming: number, threshold: number = FADE_ANOMALY, alpha: number = ALPHA): number {
  if (years <= 0 || surfaceWarming <= threshold) return 0;
  let low = 0;
  let high = 20 * Math.sqrt(alpha * years * YEAR_SECONDS);
  for (let i = 0; i < 60; i += 1) {
    const middle = (low + high) / 2;
    if (warmingAnomaly(course, middle, years, surfaceWarming, alpha) > threshold) low = middle;
    else high = middle;
  }
  return (low + high) / 2;
}

/**
 * Ustálený profil při větším přísunu tepla zdola a nezměněné teplotě povrchu:
 * odchylka roste úměrně hloubce. Sklon volíme tak, aby v hloubce `anchorDepth`
 * dávala odchylku `anchorAnomaly`. Slouží jen ke kvalitativnímu srovnání tvaru.
 */
export function fromBelowAnomaly(depth: number, anchorDepth: number = MEASURED_DEPTH, anchorAnomaly: number = MEASURED_ANOMALY): number {
  return anchorAnomaly * depth / anchorDepth;
}

/** Hloubka (m), ve které pravidelný výkyv s periodou `period` (s) zeslábne na 1/e. */
export function dampingDepth(period: number, alpha: number = ALPHA): number {
  return Math.sqrt(alpha * period / Math.PI);
}

/** Podíl povrchového výkyvu, který zbývá v hloubce `depth` (m). */
export function amplitudeRatio(depth: number, period: number, alpha: number = ALPHA): number {
  return Math.exp(-depth / dampingDepth(period, alpha));
}

/** Zpoždění maxima (s) v hloubce `depth` (m) proti povrchu. */
export function lagSeconds(depth: number, period: number, alpha: number = ALPHA): number {
  return period * depth / (2 * Math.PI * dampingDepth(period, alpha));
}

/**
 * Odchylka teploty od průměru v hloubce `depth` a čase `time` (s) při sinusovém
 * výkyvu povrchu s amplitudou `amplitude`. Maximum na povrchu nastává v čase period/4.
 */
export function waveAnomaly(depth: number, time: number, period: number, amplitude: number, alpha: number = ALPHA): number {
  const d = dampingDepth(period, alpha);
  return amplitude * Math.exp(-depth / d) * Math.sin(2 * Math.PI * time / period - depth / d);
}

/** Číslo česky: desetinná čárka a typografické mínus. */
export function formatCs(value: number, decimals: number = 0): string {
  const rounded = Number(value.toFixed(decimals));
  const text = Math.abs(rounded).toFixed(decimals).replace(".", ",");
  return (rounded < 0 ? "−" : "") + text;
}
