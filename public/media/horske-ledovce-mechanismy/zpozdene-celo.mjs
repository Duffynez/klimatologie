// Klimatologie.eu, 31. 12. 2026, CC BY 4.0. Spuštění: node zpozdene-celo.mjs
// Podklad interaktivní pomůcky „Za jak dlouho čelo dožene změnu podnebí?“.
// Zjednodušený model odezvy čela na jednu skokovou změnu podnebí. Nejde o měření.
//
// Doba přizpůsobení (Jóhannesson a kol. 1989, DOI 10.3189/S002214300000928X, rovnice 1b):
//   tau = h / (-b), h je měřítko tloušťky ledovce (m), b záporná roční bilance u čela (m/rok).
// Jednostupňová odezva (exponenciální přibližování s časovou konstantou tau):
//   podil(t) = 1 - exp(-t / tau)
// Třístupňový model (Roe a Baker 2014, DOI 10.3189/2014JoG14J016, rovnice 14a-c a 16, eps = 1/sqrt(3)):
//   dh/dt + h/(eps tau) = b',  dF/dt + F/(eps tau) ~ h,  dL/dt + L/(eps tau) ~ F
//   Pro skok z ustáleného stavu má délka řešení
//   podil(t) = 1 - exp(-x) (1 + x + x^2/2),  x = t / (eps tau)
// Vstupy tří ledovců: Pelto a Hedlund 2001, DOI 10.3189/172756501781832098, tabulka 4
// autorského rukopisu (h, b(t), Tm2) a pozorovaná doba přizpůsobení podle typu ledovce.
// Volba --kontrola místo tabulky porovná vzorec s číselnou integrací rovnic 14a-c.
const eps = 1 / Math.sqrt(3);
const eFold = 1 - 1 / Math.E;
const glaciers = [
  // název, typ, h (m), -b(t) (m/rok), Tm2 z tabulky 4 (roky), pozorováno od, do (roky), dolní mez
  ["Easton", 1, 75, 6.5, 11, 20, 30, "ne"],
  ["Columbia", 2, 100, 4.5, 22, 40, 60, "ne"],
  ["South Cascade", 3, 80, 6, 13, 60, 100, "ano"],
];

function threeStage(t, tau) {
  const x = t / (eps * tau);
  return 1 - Math.exp(-x) * (1 + x + x * x / 2);
}
function yearsToShare(share, tau) {
  let low = 0, high = tau;
  while (threeStage(high, tau) < share) high *= 2;
  for (let step = 0; step < 60; step += 1) {
    const middle = (low + high) / 2;
    if (threeStage(middle, tau) < share) low = middle; else high = middle;
  }
  return (low + high) / 2;
}

if (process.argv.includes("--kontrola")) {
  // Rovnice 14a-c v bezrozměrném tvaru (každá veličina dělená svou konečnou hodnotou),
  // integrované metodou Runge–Kutta 4. řádu s krokem 0,001 roku pro tau = 10 let.
  const tau = 10, k = 1 / (eps * tau), dt = 0.001;
  const f = ([h, flux, length]) => [k * (1 - h), k * (h - flux), k * (flux - length)];
  const add = (a, b, c) => a.map((value, i) => value + c * b[i]);
  let state = [0, 0, 0];
  for (let step = 1; step <= 60000; step += 1) {
    const k1 = f(state), k2 = f(add(state, k1, dt / 2)), k3 = f(add(state, k2, dt / 2)), k4 = f(add(state, k3, dt));
    state = state.map((value, i) => value + dt * (k1[i] + 2 * k2[i] + 2 * k3[i] + k4[i]) / 6);
    if (step % 10000 === 0) console.log(`t = ${step * dt} let: integrace ${state[2].toFixed(6)}, vzorec ${threeStage(step * dt, tau).toFixed(6)}`);
  }
} else {
  console.log("ledovec,typ,tloustka_m,rocni_ztrata_u_cela_m_za_rok,tm2_tabulka_4_let,doba_prizpusobeni_let,podil_po_dobe_prizpusobeni_tristupnovy,roky_na_63_procent_jednostupnovy,roky_na_63_procent_tristupnovy,roky_na_95_procent_tristupnovy,pozorovano_od_let,pozorovano_do_let,pozorovani_je_dolni_mez");
  for (const [name, type, h, loss, table, from, to, bound] of glaciers) {
    const tau = h / loss;
    console.log([name, type, h, loss, table, tau.toFixed(2), threeStage(tau, tau).toFixed(3), (-tau * Math.log(1 - eFold)).toFixed(2), yearsToShare(eFold, tau).toFixed(2), yearsToShare(0.95, tau).toFixed(2), from, to, bound].join(","));
  }
}
