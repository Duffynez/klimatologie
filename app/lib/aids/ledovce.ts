// Výpočet pro pomůcku „Zpožděné čelo“ v článku o horských ledovcích.
// Čisté funkce bez Reactu. Zdroje vztahů:
// - Jóhannesson, Raymond a Waddington 1989, DOI 10.3189/S002214300000928X, rovnice 1b:
//   T_M ~ h / [−b(l)], h je měřítko tloušťky ledovce (v odvození největší tloušťka),
//   b(l) záporná roční bilance u čela. T_M autoři definují jako časovou konstantu
//   exponenciálního přibližování k novému ustálenému stavu po skokové změně podnebí.
// - Roe a Baker 2014, DOI 10.3189/2014JoG14J016, rovnice 14–16: třístupňový lineární model
//   (d/dt + 1/(ετ))³ L′ = konst., ε = 1/√3, τ = −H/b_term. Odezva na skok z klidu je
//   L′(t)/L′(∞) = 1 − e^(−x) (1 + x + x²/2), x = t/(ετ). Rovnici 16 jsme pro skok vyřešili sami,
//   test ji porovnává s číselnou integrací rovnic 14a–c a s obrázkem 7 studie.
// - Pelto a Hedlund 2001, DOI 10.3189/172756501781832098: pozorované doby a tabulka 4.

/** ε z třístupňového modelu Roe a Bakera (2014), oddíl 3.1. */
export const EPSILON = 1 / Math.sqrt(3);

/** Podíl 1 − 1/e, kterého exponenciální odezva dosáhne za jednu časovou konstantu. */
export const E_FOLD_SHARE = 1 - 1 / Math.E;

export type ResponseModel = "oneStage" | "threeStage";
export type GlacierType = 1 | 2 | 3;

/** Doba přizpůsobení τ = H / |b| v letech (Jóhannesson a kol. 1989, rovnice 1b). */
export function adjustmentTime(thicknessMetres: number, terminusLossMetresPerYear: number): number {
  return thicknessMetres / Math.abs(terminusLossMetresPerYear);
}

/** Jednostupňová odezva: podíl konečné změny po čase t, časová konstanta τ. */
export function oneStageShare(years: number, tau: number): number {
  if (years <= 0) return 0;
  return 1 - Math.exp(-years / tau);
}

/** Třístupňová odezva délky na skokovou změnu (Roe a Baker 2014, rovnice 16). */
export function threeStageShare(years: number, tau: number): number {
  if (years <= 0) return 0;
  const x = years / (EPSILON * tau);
  return 1 - Math.exp(-x) * (1 + x + x * x / 2);
}

export function responseShare(model: ResponseModel, years: number, tau: number): number {
  return model === "oneStage" ? oneStageShare(years, tau) : threeStageShare(years, tau);
}

/** Čas v letech, za který odezva dosáhne zadaného podílu (0 < podíl < 1). Půlení intervalu. */
export function yearsToShare(model: ResponseModel, share: number, tau: number): number {
  if (model === "oneStage") return -tau * Math.log(1 - share);
  let low = 0, high = tau;
  while (threeStageShare(high, tau) < share) high *= 2;
  for (let step = 0; step < 60; step += 1) {
    const middle = (low + high) / 2;
    if (threeStageShare(middle, tau) < share) low = middle; else high = middle;
  }
  return (low + high) / 2;
}

/**
 * Pozorované doby ze severních Kaskád (Pelto a Hedlund 2001, abstrakt a oddíly o typech).
 * firstTurn: první zřetelný obrat čela u 21 ledovců. adjustment: odhad doby přizpůsobení T_m
 * podle typu ledovce. U typu 3 jde o dolní mez („a minimum of 60–100 years“).
 */
export const OBSERVED = {
  firstTurn: { from: 4, to: 16, glaciers: 21 },
  adjustment: {
    1: { from: 20, to: 30, lowerBound: false },
    2: { from: 40, to: 60, lowerBound: false },
    3: { from: 60, to: 100, lowerBound: true },
  },
} as const;

/**
 * Tři ledovce z tabulky 4 Pelta a Hedlunda (autorský rukopis): tloušťka h u čela (m),
 * roční bilance u čela b(t) (m/rok, zde jako kladná ztráta) a T_m podle rovnice 2 studie.
 * Jsou to ledovce, jejichž čela ukazuje obrázek 6 studie jako příklady tří typů.
 */
export const CASCADE_GLACIERS: readonly { id: string; name: string; type: GlacierType; thickness: number; loss: number; tableYears: number }[] = [
  { id: "easton", name: "Easton", type: 1, thickness: 75, loss: 6.5, tableYears: 11 },
  { id: "columbia", name: "Columbia", type: 2, thickness: 100, loss: 4.5, tableYears: 22 },
  { id: "south-cascade", name: "South Cascade", type: 3, thickness: 80, loss: 6, tableYears: 13 },
];

export type Verdict = "shorter" | "within" | "longer";

/** Porovná vypočtenou dobu s pozorovaným rozpětím pro daný typ ledovce. */
export function compareWithObserved(years: number, type: GlacierType): Verdict {
  const range = OBSERVED.adjustment[type];
  const rounded = Math.round(years);
  if (rounded < range.from) return "shorter";
  if (range.lowerBound || rounded <= range.to) return "within";
  return "longer";
}

/** Roky zaokrouhlené podle toho, co model unese: do 100 let na celé roky, dál na desítky. */
export function roundYears(years: number): number {
  return years < 100 ? Math.round(years) : Math.round(years / 10) * 10;
}

/** Číslo česky: desetinná čárka a typografické mínus. */
export function formatCs(value: number, decimals: number = 0): string {
  const rounded = Number(value.toFixed(decimals));
  const text = Math.abs(rounded).toFixed(decimals).replace(".", ",");
  return (rounded < 0 ? "−" : "") + text;
}
