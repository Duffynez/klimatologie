// Čistý výpočet pomůcky „Posuňte zásobu teplé vody proti teplotě hladiny“.
// Korelace dvou měsíčních záznamů, z nichž první (zásoba) se posouvá o zvolený počet měsíců
// dopředu v čase. Postup opakuje zkoušku Meinena a McPhadena (2000), bez jejich pětiměsíčního vyhlazení.

export type LagCorrelation = {
  /** Posun v měsících: hodnota prvního záznamu se porovnává s hodnotou druhého o tolik měsíců později. */
  lag: number;
  /** Pearsonův korelační koeficient, NaN při méně než třech dvojicích nebo nulovém rozptylu. */
  r: number;
  /** Počet porovnaných dvojic měsíců. */
  pairs: number;
};

/** Pearsonův korelační koeficient dvou stejně dlouhých posloupností. */
export function pearson(xs: readonly number[], ys: readonly number[]): number {
  const n = Math.min(xs.length, ys.length);
  if (n < 3) return Number.NaN;
  let sumX = 0;
  let sumY = 0;
  for (let i = 0; i < n; i += 1) {
    sumX += xs[i];
    sumY += ys[i];
  }
  const meanX = sumX / n;
  const meanY = sumY / n;
  let sxy = 0;
  let sxx = 0;
  let syy = 0;
  for (let i = 0; i < n; i += 1) {
    const dx = xs[i] - meanX;
    const dy = ys[i] - meanY;
    sxy += dx * dy;
    sxx += dx * dx;
    syy += dy * dy;
  }
  if (sxx === 0 || syy === 0) return Number.NaN;
  return sxy / Math.sqrt(sxx * syy);
}

/**
 * Korelace `lead[t]` s `follow[t + lag]`. Do výpočtu vstupují jen dvojice, jejichž oba měsíce
 * leží v úseku `start` až `end` (indexy včetně), takže s rostoucím posunem dvojic ubývá.
 */
export function laggedCorrelation(
  lead: readonly number[],
  follow: readonly number[],
  lag: number,
  start = 0,
  end = Math.min(lead.length, follow.length) - 1,
): LagCorrelation {
  const first = Math.max(0, start);
  const last = Math.min(end, lead.length - 1, follow.length - 1);
  const xs: number[] = [];
  const ys: number[] = [];
  for (let t = first; t + lag <= last; t += 1) {
    if (t + lag < first) continue;
    xs.push(lead[t]);
    ys.push(follow[t + lag]);
  }
  return { lag, r: pearson(xs, ys), pairs: xs.length };
}

/** Korelace pro všechny celé posuny od `minLag` do `maxLag`. */
export function correlationByLag(
  lead: readonly number[],
  follow: readonly number[],
  minLag: number,
  maxLag: number,
  start?: number,
  end?: number,
): LagCorrelation[] {
  const result: LagCorrelation[] = [];
  for (let lag = minLag; lag <= maxLag; lag += 1) {
    result.push(laggedCorrelation(lead, follow, lag, start, end));
  }
  return result;
}

/** Posun s nejvyšší korelací. Při shodě vrací nejmenší z nich. */
export function bestLag(curve: readonly LagCorrelation[]): LagCorrelation {
  let best = curve[0];
  for (const point of curve) {
    if (Number.isFinite(point.r) && (!Number.isFinite(best.r) || point.r > best.r)) best = point;
  }
  return best;
}

/**
 * Souvislý rozsah posunů kolem vrcholu, v němž korelace po zaokrouhlení na dvě desetinná místa
 * zůstává nejvýše o `tolerance` pod maximem. Ukazuje, jak plochý vrchol je.
 */
export function plateauAround(curve: readonly LagCorrelation[], tolerance = 0.02): { from: number; to: number } {
  const best = bestLag(curve);
  const index = curve.indexOf(best);
  const round2 = (value: number) => Math.round(value * 100);
  const limit = round2(best.r) - Math.round(tolerance * 100);
  let from = index;
  let to = index;
  while (from > 0 && round2(curve[from - 1].r) >= limit) from -= 1;
  while (to < curve.length - 1 && round2(curve[to + 1].r) >= limit) to += 1;
  return { from: curve[from].lag, to: curve[to].lag };
}

/** Index měsíce v záznamu, který začíná v měsíci `firstMonth` (1 až 12) roku `firstYear`. */
export function monthIndex(year: number, month: number, firstYear: number, firstMonth = 1): number {
  return (year - firstYear) * 12 + (month - firstMonth);
}
