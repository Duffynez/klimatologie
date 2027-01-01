// Společné rozvržení interaktivních pomůcek: legenda, graf, posuvníky, věta s výsledkem, tlačítka,
// podrobnosti, krátký popisek a rozbalovací část „Jak pomůcka počítá“.
// Test čte sestavený web v dist/client. Komponenty: app/components/InteractiveAid.tsx a AidLayout.tsx.
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../../", import.meta.url);
const page = slug => readFile(new URL(`dist/client/mechanismy/${slug}/index.html`, root), "utf8");
const media = slug => name => `/media/${slug}/${name}`;
const decode = text => text.replace(/<!--.*?-->/gs, "").replace(/<[^>]+>/g, "").replace(/&nbsp;|\u00a0/g, " ").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();

// Výchozí věta, počet posuvníků a tlačítek a soubory, které nesmějí z pomůcky zmizet.
const aids = [
  { id: "pomucka-predstih-zasoby", slug: "vnitrni-promenlivost-atmosfery-a-oceanu", sliders: 1, buttons: 4, sources: 5,
    sentence: /^V letech 1980–1999 vychází při posunu o 7 měsíců korelace 0,\d\d, nejvyšší/,
    files: ["wwv-nino3-1980-2026.csv", "korelace-s-posunem.mjs", "priprava-dat-pomucky.py"] },
  { id: "pomucka-bilance-po-letech", slug: "puvod-rustu-atmosferickeho-co2", sliders: 2, buttons: 4, sources: 2,
    sentence: /^V letech 1959–2024 lidé vypustili 532 miliard tun uhlíku a v atmosféře přibylo 232 miliard tun, tedy asi 44 %\.$/,
    files: ["bilance-1959-2024.csv", "bilance-obdobi.mjs", "podklady.txt"] },
  { id: "vyska-uniku-pomucka", slug: "radiacni-pusobeni-sklenikovych-plynu", sliders: 1, buttons: 5, sources: 4,
    sentence: /^Okraj pásma, 1× CO₂: typická výška úniku leží mezi 3,3 a 4,8 km a do vesmíru odchází 56 % toho, co by odešlo bez atmosféry\.$/,
    files: ["vrstvy-atmosfery-praha-2025-01-01.csv", "vyska-uniku-zareni.mjs", "podklady.txt"] },
  { id: "pomucka-vzorek-vody", slug: "pohlcovani-co2-oceanem-a-uhlicitanova-chemie", sliders: 2, buttons: 2, sources: 6,
    sentence: /^Když CO₂ ve vzduchu vzroste z 340 na 372 µatm, pH vody klesne z \d,\d\d na \d,\d\d, tedy o 0,0\d\d\.$/,
    files: ["aloha-povrch-1988-2007.csv", "vzorek-vody.mjs", "pyco2sys-kontrola.csv", "podklady.txt"] },
  { id: "pomucka-zpozdene-celo", slug: "hmotnostni-bilance-horskych-ledovcu", sliders: 2, buttons: 3, sources: 3,
    sentence: /^Podle modelu urazí čelo 63 % konečné změny délky asi za 22 let, z pozorování ledovců typu 1 vychází 20–30 let\.$/,
    media: "horske-ledovce-mechanismy", files: ["zpozdene-celo.csv", "zpozdene-celo.mjs", "podklady.txt"] },
  { id: "pomucka-profil-vrtu", slug: "prenos-tepla-do-pudy-a-tani-permafrostu", sliders: 2, buttons: 6, sources: 1,
    sentence: /^Po 67 letech je v hloubce 50 m odchylka asi 1,0 °C a pod 0,1 °C klesá zhruba v hloubce 155 m\.$/,
    media: "permafrost-mechanismy", files: ["profil-vrtu.csv", "profil-vrtu.mjs", "podklady.txt"] },
  { id: "pomucka-teplotni-vlna", slug: "prenos-tepla-do-pudy-a-tani-permafrostu", sliders: 1, buttons: 3, sources: 1,
    sentence: /^V hloubce 4 m zbývá z ročního výkyvu asi 37 % a maximum tam nastane asi o 58 dní později než na povrchu\.$/,
    media: "permafrost-mechanismy", files: ["vypocty.csv", "vypocty.mjs"] },
];

async function figure(aid) {
  const html = await page(aid.slug);
  const start = html.search(new RegExp(`<figure[^>]*\\bid="${aid.id}"`));
  assert.ok(start >= 0, `${aid.id}: pomůcka je ve statickém HTML`);
  return html.slice(start, html.indexOf("</figure>", start));
}

test("všech sedm pomůcek má stejné pořadí částí", async () => {
  for (const aid of aids) {
    const html = await figure(aid);
    const marks = ["data-aid-chart", "data-aid-sliders", "data-aid-result", "data-aid-choices", "<figcaption", "data-aid-method"];
    const places = marks.map(mark => html.indexOf(mark));
    places.forEach((place, index) => assert.ok(place > (index ? places[index - 1] : 0), `${aid.id}: ${marks[index]}`));
    // Graf i výsledek jsou čitelné bez JavaScriptu.
    assert.match(html.slice(places[0], places[1]), /<svg[^>]*role="img"[^>]*aria-label="[^"]{40,}/, aid.id);
    assert.equal((html.match(/type="range"/g) ?? []).length, aid.sliders, `${aid.id}: posuvníky`);
    assert.equal((html.match(/<button /g) ?? []).length, aid.buttons, `${aid.id}: tlačítka`);
    assert.match(html, /class="[^"]*light-island/, `${aid.id}: světlý ostrov`);
  }
});

test("výsledek je jedna věta a ohlašuje se jen ona", async () => {
  for (const aid of aids) {
    const html = await figure(aid);
    assert.equal((html.match(/aria-live=/g) ?? []).length, 1, aid.id);
    const output = html.match(/<output[^>]*aria-live="polite"[^>]*>([\s\S]*?)<\/output>/);
    const sentence = decode(output?.[1] ?? "");
    assert.match(sentence, aid.sentence, aid.id);
    assert.equal((sentence.match(/[.!?](\s|$)/g) ?? []).length, 1, `${aid.id}: ${sentence}`);
  }
});

test("popisek je krátký a výpočet, zdroje, soubory a licence jsou v rozbalovací části", async () => {
  for (const aid of aids) {
    const html = await figure(aid);
    const caption = html.slice(html.indexOf("<figcaption"));
    const [visible, method] = [caption.slice(0, caption.indexOf("<details")), caption.slice(caption.indexOf("<details"))];
    assert.ok(decode(visible).split(" ").length <= 70, `${aid.id}: popisek má nejvýš 70 slov`);
    assert.match(method, /<summary>Jak pomůcka počítá<\/summary>/, aid.id);
    assert.doesNotMatch(method, /^<details[^>]*\sopen/, aid.id);
    for (const label of ["Výpočet.", "Předpoklady a meze."]) assert.ok(method.includes(`<strong>${label}</strong>`), `${aid.id}: ${label}`);
    assert.match(method, /CC BY 4\.0/, aid.id);
    assert.ok((method.match(/href="\/zdroje\/#/g) ?? []).length >= aid.sources, `${aid.id}: citace`);
    const address = media(aid.media ?? "");
    for (const file of aid.files) assert.ok(aid.media ? method.includes(`href="${address(file)}"`) : method.includes(`/${file}"`), `${aid.id}: ${file}`);
  }
});

test("dotykové plochy pomůcek mají aspoň 44 px", async () => {
  const css = await readFile(new URL("app/components/InteractiveAid.module.css", root), "utf8");
  for (const selector of [".button {", '.control input[type="range"] {', ".method > summary {"]) {
    const start = css.indexOf(`\n${selector}`);
    assert.ok(start >= 0, selector);
    assert.match(css.slice(start, css.indexOf("}", start)), /min-height: 44px;/, selector);
  }
});
