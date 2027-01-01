// Odkazy mezi metodou a pozorováním, které záměrně nemají odkaz zpět. Přírodní archivy srovnávají
// dávné klima s dnešním měřením, samy ale podkladem pozorování nejsou
// (docs/OBSERVATION-METHOD-LINKS.md). Čte je tests/rendered-html.test.mjs a scripts/article.mjs.
export const contextOnlyLinks = new Set([
  "/metody/radiometricke-a-expozicni-datovani -> /pozorovani/ustup-ledovcu",
  "/metody/krapniky-a-jeskynni-sedimenty -> /pozorovani/srazky-a-privalove-srazky",
  "/metody/koralova-sclerochronologie -> /pozorovani/gmst",
  "/metody/dendrochronologie -> /pozorovani/gmst",
  "/metody/sedimentarni-jadra-a-stratigrafie -> /pozorovani/atmosfericka-koncentrace-co2",
]);
