// Uhlíková bilance po letech: čistý výpočet pro pomůcku v článku
// „Proč v atmosféře přibývá CO₂?“. Bez Reactu a bez importů, aby šel spustit i samostatně.
//
// Vstupem jsou roční hodnoty z globální tabulky Global Carbon Budget 2025, verze 1.1
// (DOI vydání 10.18160/GCP-2025), v miliardách tun uhlíku za rok (GtC/rok).
// Položka `fossil` je po odečtení karbonatace cementu, stejně jako v tabulce 7 studie
// Friedlingsteina a kol. 2026 (DOI 10.5194/essd-18-3211-2026) a v tabulce článku.

export type BudgetYear = {
  year: number;
  /** Fosilní paliva a průmysl po odečtení karbonatace cementu. */
  fossil: number;
  /** Emise ze změn využití půdy. */
  landUse: number;
  /** Přírůstek v atmosféře určený ze změřené koncentrace CO₂. */
  growth: number;
  /** Odhad pohlcování oceánem. */
  ocean: number;
  /** Odhad pohlcování pevninou při změnách prostředí. */
  land: number;
};

export type PeriodSummary = {
  from: number;
  to: number;
  years: number;
  fossil: number;
  landUse: number;
  /** Fosilní emise a emise ze změn využití půdy dohromady. */
  emissions: number;
  growth: number;
  /** Podíl emisí, který přibyl v atmosféře (0 až 1). */
  airborneShare: number;
  /** Emise minus přírůstek v atmosféře: tolik musely v součtu pohltit oceán a pevnina. */
  remainder: number;
  ocean: number;
  land: number;
  /** Součet oddělených odhadů pohlcování oceánem a pevninou. */
  sinks: number;
  /** Neuzavření bilance: remainder − sinks. */
  imbalance: number;
};

/**
 * Hmotnost uhlíku v atmosféře, která odpovídá změně koncentrace CO₂ o 1 ppm (GtC).
 * Tímto činitelem je přepočtený sloupec „atmospheric growth“ zdrojové tabulky:
 * každá jeho hodnota je násobkem 2,124 a přírůstku v ppm na dvě desetinná místa.
 */
export const GTC_PER_PPM = 2.124;

export function ppmToGtC(ppm: number): number {
  return ppm * GTC_PER_PPM;
}

export function gtCToPpm(gtC: number): number {
  return gtC / GTC_PER_PPM;
}

/** Roky z intervalu `from`–`to` včetně obou krajních. Pořadí mezí nerozhoduje. */
export function selectYears(rows: readonly BudgetYear[], from: number, to: number): BudgetYear[] {
  const first = Math.min(from, to);
  const last = Math.max(from, to);
  return rows.filter(row => row.year >= first && row.year <= last);
}

/** Součty za období `from`–`to` včetně obou krajních roků. */
export function periodSummary(rows: readonly BudgetYear[], from: number, to: number): PeriodSummary {
  const selected = selectYears(rows, from, to);
  if (selected.length === 0) throw new RangeError("Zvolené období neobsahuje žádný rok dat.");
  let fossil = 0, landUse = 0, growth = 0, ocean = 0, land = 0;
  for (const row of selected) {
    fossil += row.fossil;
    landUse += row.landUse;
    growth += row.growth;
    ocean += row.ocean;
    land += row.land;
  }
  const emissions = fossil + landUse;
  const remainder = emissions - growth;
  const sinks = ocean + land;
  return {
    from: selected[0].year,
    to: selected[selected.length - 1].year,
    years: selected.length,
    fossil, landUse, emissions, growth,
    airborneShare: growth / emissions,
    remainder, ocean, land, sinks,
    imbalance: remainder - sinks,
  };
}

/**
 * Stav nastřádaný od začátku roku `from`. První bod patří koncem roku `from − 1`
 * a je nulový, každý další udává součet do konce uvedeného roku.
 */
export function cumulativeSeries(rows: readonly BudgetYear[], from: number, to: number): { year: number; emissions: number; growth: number }[] {
  const selected = selectYears(rows, from, to);
  if (selected.length === 0) return [];
  const series = [{ year: selected[0].year - 1, emissions: 0, growth: 0 }];
  let emissions = 0, growth = 0;
  for (const row of selected) {
    emissions += row.fossil + row.landUse;
    growth += row.growth;
    series.push({ year: row.year, emissions, growth });
  }
  return series;
}

/** Zaokrouhlené dělení osy: hodnoty od nuly po první násobek kroku nad `max`. */
export function niceTicks(max: number, target: number = 4): number[] {
  if (!(max > 0)) return [0, 1];
  const rough = max / target;
  const power = 10 ** Math.floor(Math.log10(rough));
  const step = [1, 2, 5, 10].map(multiple => multiple * power).find(candidate => candidate >= rough) ?? 10 * power;
  const ticks: number[] = [];
  for (let index = 0; index * step < max + step - 1e-9; index += 1) ticks.push(Number((index * step).toPrecision(12)));
  return ticks;
}

/** Číslo česky: desetinná čárka a typografické mínus. */
export function formatCs(value: number, decimals: number = 0): string {
  const rounded = Number(value.toFixed(decimals));
  const text = Math.abs(rounded).toFixed(decimals).replace(".", ",");
  return (rounded < 0 ? "−" : "") + text;
}

/**
 * Počet desetinných míst pro součet za období. Roční emise známe s nejistotou
 * několika desetin miliardy tun, proto delší součty uvádíme na celé miliardy tun.
 */
export function decimalsFor(years: number): number {
  return years > 5 ? 0 : 1;
}

/** Množství ve 4. pádě se správným tvarem slova „miliarda“: 1 miliardu, 3 miliardy, 5 miliard, 5,6 miliardy. */
export function billions(value: number, decimals: number = 0): string {
  const text = formatCs(value, decimals);
  if (decimals > 0) return `${text} miliardy`;
  const whole = Math.abs(Number(value.toFixed(0)));
  return `${text} ${whole === 1 ? "miliardu" : whole >= 2 && whole <= 4 ? "miliardy" : "miliard"}`;
}
