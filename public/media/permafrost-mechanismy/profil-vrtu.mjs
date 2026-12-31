// Klimatologie.eu, 31. 12. 2026, CC BY 4.0. Spuštění: node profil-vrtu.mjs
// Podklad interaktivní pomůcky „Jak hluboko už oteplení došlo?“.
// Zjednodušený model: stejnorodý poloprostor, stálé vlastnosti, jen svislé vedení
// tepla, žádné tání ledu. Nejde o naměřený teplotní profil.
// Vstupy přebíráme z článku podle Lachenbrucha a kol. 1982, DOI 10.3133/ofr82535:
// alpha = 0.016 cm2/s (rovnice 19b), oteplení povrchu 1.8 °C a doby 67, 90 a 117 let
// pro tři průběhy oteplování (s. 19–22).
// Řešení rovnice vedení tepla, x = z / (2 sqrt(alpha t)), D = oteplení povrchu v čase t:
//   skok teploty povrchu:            dT = D erfc(x)
//   skok přísunu tepla:              dT = D sqrt(pi) ierfc(x)
//   rovnoměrný růst teploty povrchu: dT = D 4 i2erfc(x)
// ierfc(x) = exp(-x^2)/sqrt(pi) - x erfc(x)
// i2erfc(x) = ((1 + 2 x^2) erfc(x) - 2 x exp(-x^2)/sqrt(pi)) / 4
const alpha = 0.016 * 1e-4;
const year = 365.25 * 86400;
const surfaceWarming = 1.8;
const sqrtPi = Math.sqrt(Math.PI);

function erfc(x) {
  if (x < 2) {
    let term = x, sum = x;
    for (let n = 1; n < 80; n += 1) {
      term *= -x * x / n;
      sum += term / (2 * n + 1);
    }
    return 1 - 2 * sum / sqrtPi;
  }
  let fraction = x;
  for (let k = 120; k >= 1; k -= 1) fraction = x + (k / 2) / fraction;
  return Math.exp(-x * x) / (sqrtPi * fraction);
}
const ierfc = x => Math.exp(-x * x) / sqrtPi - x * erfc(x);
const i2erfc = x => 0.25 * ((1 + 2 * x * x) * erfc(x) - 2 * x * Math.exp(-x * x) / sqrtPi);
const shapes = {
  skok_teploty: erfc,
  skok_prisunu_tepla: x => sqrtPi * ierfc(x),
  rovnomerny_rust: x => 4 * i2erfc(x),
};
const studyYears = { skok_teploty: 67, skok_prisunu_tepla: 90, rovnomerny_rust: 117 };
const anomaly = (course, depth, years) => surfaceWarming * shapes[course](depth / (2 * Math.sqrt(alpha * years * year)));

const rows = [];
for (const course of Object.keys(shapes)) {
  for (const years of [...new Set([25, 50, 67, 90, 100, 117, 150])]) {
    for (const depth of [25, 50, 100, 160, 200]) {
      rows.push([course, years, years === studyYears[course] ? "ano" : "ne", depth, Number(anomaly(course, depth, years).toFixed(4))]);
    }
  }
}
console.log("prubeh,roky,doba_podle_studie,hloubka_m,odchylka_C\n" + rows.map(row => row.join(",")).join("\n"));
