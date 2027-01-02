import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import data from "../../public/media/projekce/podil-co2-v-atmosfere/data.json";
import calculation from "../../public/media/projekce/podil-co2-v-atmosfere/podil.json";
import { StudyCardsTable } from "./StudyCardsTable";
import { Equation, InlineMath } from "./Equation";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/podil-co2-v-atmosfere";
const observation = "/pozorovani/atmosfericka-koncentrace-co2/";
const mechanism = "/mechanismy/puvod-rustu-atmosferickeho-co2/";
const own = "DATA_Projekce_Podil_CO2_2026";
const deMora = "DOI_10_5194_esd_14_1295_2023";
const arora = "DOI_10_5194_bg_17_4173_2020";
const liddicoat = "DOI_10_1175_JCLI_D_19_0991_1";
const jones = "DOI_10_1175_JCLI_D_12_00554_1";
const friedlingstein14 = "DOI_10_1175_JCLI_D_12_00579_1";
const hoffman = "DOI_10_1002_2013JG002381";
const hajima = "DOI_10_5194_bg_22_1447_2025";
const terhaar = "DOI_10_5194_bg_19_4431_2022";
const meinshausen20 = "DOI_10_5194_gmd_13_3571_2020";
const meinshausen11 = "DOI_10_1007_s10584_011_0156_z";
const oneill = "DOI_10_5194_gmd_9_3461_2016";
const varney = "DOI_10_5194_esd_17_913_2026";
const koven = "DOI_10_5194_esd_13_885_2022";
const joos = "DOI_10_5194_acp_13_2793_2013";
const cienciala = "DOI_10_1186_s13021_023_00246_w";
const bennett = "DOI_10_1029_2023JG007760";
const retraction = "DOI_10_1038_s41586_023_06605_4";
const bennedsen = "DOI_10_1038_s41586_023_05871_6";
const raupach = "DOI_10_5194_bg_11_3453_2014";
const budget26 = "DOI_10_5194_essd_2026_895";
const budget25 = "DOI_10_5194_essd_18_3211_2026";
const owid = "DATA_OWID_CO2";
const noaa = "DOI_10_15138_9n0h_zh07";
const rcmip = "DATA_RCMIP_5_1_0";
const pangeo = "DATA_CMIP6_Google_Cloud";
const esgf = "DATA_CMIP6_ESGF_AWS";
const ipcc = "DOI_10_1017_9781009157896_001";
const number = (value: number, digits = 0) =>
  value.toLocaleString("cs-CZ", { minimumFractionDigits: digits, maximumFractionDigits: digits, useGrouping: false }).replace("-", "−");

const dataFiles = [
  { href: `${media}/data.json`, label: "Hodnoty převzaté ze studií" },
  { href: `${media}/podil.json`, label: "Výsledky vlastního výpočtu" },
  { href: `${media}/modely-rocne.csv`, label: "Roční tok uhlíku na souš a do oceánu v modelech" },
  { href: `${media}/scenare.csv`, label: "Emise a koncentrace scénářů" },
  { href: `${media}/mereni.csv`, label: "Emise a koncentrace podle měření" },
  { href: `${media}/modely.py`, label: "Stažení a sečtení výstupů modelů" },
  { href: `${media}/vstupy.py`, label: "Příprava emisí a koncentrací" },
  { href: `${media}/podil.py`, label: "Výpočet podílu CO₂ v ovzduší" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů" },
];

type FigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function Figure({ id, file, height, alt, children }: FigureProps) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        { href: `${media}/data.json`, label: "převzatá data" },
        { href: `${media}/podil.json`, label: "vlastní výpočet" },
        { href: `${media}/graf.py`, label: "skript grafu" },
      ]} />
    </ArticleFigure>
  );
}

const scenarioKeys = [
  { code: "SSP1-1.9", key: undefined },
  { code: "SSP1-2.6", key: "ssp126" },
  { code: "SSP2-4.5", key: "ssp245" },
  { code: "SSP3-7.0", key: "ssp370" },
  { code: "SSP5-8.5", key: "ssp585" },
] as const;

function ScenarioTable() {
  const assumptions = {
    "SSP1-1.9": "Emise klesnou k nule kolem poloviny století, potom se CO₂ z ovzduší odebírá.",
    "SSP1-2.6": "Emise klesnou k nule ve druhé polovině století.",
    "SSP2-4.5": "Emise zůstanou do poloviny století zhruba na dnešní úrovni a potom klesají.",
    "SSP3-7.0": "Emise po celé století rostou, do roku 2100 přibližně na dvojnásobek.",
    "SSP5-8.5": "Emise do roku 2100 vzrostou více než trojnásobně.",
  };
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>Pět scénářů, celkové emise CO₂ za roky 1850–2100 a předepsaná koncentrace CO₂ v roce 2100</caption>
        <thead>
          <tr>
            <th scope="col">Scénář a předpoklad</th>
            <th scope="col">Emise, mld. tun uhlíku</th>
            <th scope="col">CO₂ v roce 2100, ppm</th>
          </tr>
        </thead>
        <tbody>
          {scenarioKeys.map(({ code }) => (
            <tr key={code}>
              <th scope="row">{data.scenarioNames[code]} ({code})<small>{assumptions[code]}</small></th>
              <td>{number(calculation.zadaniMAGICC[code].emiseGtC)}</td>
              <td>{number(calculation.zadaniMAGICC[code].co2_2100)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function ValuesTable() {
  return (
    <details className="method-details">
      <summary>Číselné hodnoty grafů podle scénáře</summary>
      <table className={styles.table}>
        <caption>Podíl emisí CO₂, který zůstane v ovzduší, v procentech</caption>
        <thead>
          <tr>
            <th scope="col">Scénář</th>
            <th scope="col">1850–2100, 13 modelů</th>
            <th scope="col">1850–2100, náš výpočet</th>
            <th scope="col">2015–2100, náš výpočet</th>
          </tr>
        </thead>
        <tbody>
          {scenarioKeys.map(({ code, key }) => {
            const summary = key && calculation.scenare[key].souhrn;
            const whole = summary && summary["1850-2100"].ovzdusi;
            const future = summary && summary["2015-2100"].ovzdusi;
            return (
              <tr key={code}>
                <th scope="row">{data.scenarioNames[code]}<small>{code}</small></th>
                <td>{number(data.allocation2100.rows.find(row => row.scenario === code)!.atmosphere, 1)}</td>
                <td>{whole ? <>{number(whole.mean, 1)} ± {number(whole.sd, 1)}<small>{number(whole.min, 1)} až {number(whole.max, 1)}</small></> : "nepočítáme"}</td>
                <td>{future ? <>{number(future.mean, 1)} ± {number(future.sd, 1)}<small>{number(future.min, 1)} až {number(future.max, 1)}</small></> : "nepočítáme"}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <p>
        Za znaménkem ± je jedna směrodatná odchylka mezi modely, na druhém řádku nejnižší a nejvyšší model. Náš
        výpočet má sedm modelů, u vysokých emisí šest, protože jeden model tok uhlíku do oceánu pro tento scénář
        nezveřejnil. Velmi nízké emise jsme nepočítali <SourceLink id={deMora}>(de Mora a kol. 2023, obr. 2)</SourceLink> <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Odhady podílu CO₂ v ovzduší do roku 2100 a jejich definice</caption>
      <thead>
        <tr>
          <th scope="col">Práce a postup</th>
          <th scope="col">Podíl v ovzduší</th>
          <th scope="col">Které emise počítá</th>
          <th scope="col">Období</th>
          <th scope="col">Scénáře</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">de Mora a kol. 2023<small>až 13 modelů Země z CMIP6</small></th>
          <td>30, 35, 47, 56 a 63 %</td>
          <td>Fosilní paliva i využití půdy</td>
          <td>1850–2100</td>
          <td>Velmi nízké až velmi vysoké emise (SSP1-1.9 až SSP5-8.5)</td>
          <td>Průměr modelů, rozpětí neuvádí</td>
        </tr>
        <tr>
          <th scope="row">Výpočet Klimatologie.eu<small>7 modelů Země z CMIP6</small></th>
          <td>36 ± 2, 48 ± 2, 58 ± 3 a 64 ± 3 %</td>
          <td>Fosilní paliva i využití půdy</td>
          <td>1850–2100</td>
          <td>Nízké až velmi vysoké emise (SSP1-2.6 až SSP5-8.5)</td>
          <td>Číslo za ± je jedna směrodatná odchylka</td>
        </tr>
        <tr>
          <th scope="row">Meinshausen a kol. 2020<small>zjednodušený model MAGICC, podíl jsme dopočítali</small></th>
          <td>33, 38, 49, 60 a 66 %</td>
          <td>Fosilní paliva i využití půdy</td>
          <td>1850–2100</td>
          <td>Velmi nízké až velmi vysoké emise (SSP1-1.9 až SSP5-8.5)</td>
          <td>Jediný výpočet bez rozpětí</td>
        </tr>
        <tr>
          <th scope="row">Jones a kol. 2013<small>modely Země z CMIP5</small></th>
          <td>30, 42, 57 a 69 %</td>
          <td>Pouze fosilní paliva</td>
          <td>2006–2100</td>
          <td>Nízké až velmi vysoké emise (RCP2.6, RCP4.5, RCP6.0 a RCP8.5)</td>
          <td>Průměr, jednotlivé modely napříč scénáři 18 až 82 %</td>
        </tr>
        <tr>
          <th scope="row">Liddicoat a kol. 2021<small>9 modelů Země z CMIP6</small></th>
          <td>Při nízkých emisích po roce 2050 klesá o 11 bodů</td>
          <td>Pouze fosilní paliva</td>
          <td>1850–2100</td>
          <td>Velmi nízké až velmi vysoké emise (SSP1-1.9 až SSP5-8.5)</td>
          <td>Mezi modely obvykle 15 až 20 bodů</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function AirborneFractionProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Z oxidu uhličitého, který lidstvo vypustí mezi lety 1850 a 2100, bude v roce 2100 v ovzduší zbývat
          asi 35 % při nízkých emisích, 47 % při středních a 63 % při velmi vysokých. Zbytek přijme oceán
          a souš. Výsledky jednotlivých klimatických modelů se od těchto hodnot liší nejvýše o šest procentních
          bodů. Čím víc CO₂ lidé vypustí, tím větší část ho v ovzduší zůstane <SourceLink id={deMora}>(de Mora a kol. 2023, obr. 2 a oddíl 3.2)</SourceLink> <SourceLink id={own}>(rozpětí: vlastní výpočet Klimatologie.eu ze sedmi modelů)</SourceLink>.
        </p>
        <p>
          Odpověď není jedno číslo, protože závisí na tom, jak rychle budou emise růst nebo klesat. Oceán
          a rostliny přijímají uhlík vlastním tempem. Když emise rostou, pohlcování za nimi zaostává. Když
          klesají, má čas je dohánět. Článek nejprve ukáže, jaký podíl zůstává v ovzduší podle měření. Potom
          vysvětlí, co jej řídí, jak jej modely počítají, co vychází do roku 2100 a po něm a jak výpočty obstály
          proti skutečnosti.
        </p>
        <p>
          Velikost podílu přibližuje poslední změřené desetiletí. V letech 2016–2025 lidé vypouštěli průměrně
          11,5 miliardy tun uhlíku ročně. V ovzduší z nich přibývalo 5,4 miliardy tun, tedy 47 %. Víc než
          polovinu emisí odebrala příroda <SourceLink id={owid}>(emise podle Global Carbon Budget 2026)</SourceLink> <SourceLink id={noaa}>(koncentrace podle NOAA)</SourceLink> <SourceLink id={own}>(vlastní výpočet)</SourceLink>.
        </p>

        <Figure id="graf" file="hlavni-vysledek" height={370}
          alt="Podíl emisí CO₂ z let 1850–2100, který v roce 2100 zůstane v ovzduší: 30 % při velmi nízkých emisích, 35 % při nízkých, 47 % při středních, 56 % při vysokých a 63 % při velmi vysokých. Rozpětí modelů je 34 až 41 %, 46 až 53 %, 53 až 63 % a 58 až 68 %.">
          Kosočtverec a číslo udávají průměr až třinácti modelů podle <SourceLink id={deMora}>de Mory a kol. (2023, obr. 2, CC BY 4.0)</SourceLink>. Úsečka
          vede od nejnižšího k nejvyššímu výsledku ve výpočtu Klimatologie.eu, který zahrnuje sedm modelů,
          u vysokých emisí šest. Pro velmi nízké emise rozpětí nemáme. Celek tvoří všechny emise CO₂ z fosilních paliv, výroby cementu
          a využití půdy.{" "}
          <FigureSource>Graf Klimatologie.eu, CC BY-SA 4.0.</FigureSource>
        </Figure>

        <h2 id="mereni">V ovzduší zatím zůstává necelá polovina ročních emisí</h2>
        <p>
          Podíl CO₂ v ovzduší se zjišťuje ze dvou údajů. Prvním je přírůstek koncentrace, který měří stanice po celém světě. Používáme řadu amerického úřadu pro oceán a atmosféru NOAA. Koncentrace se uvádí v jednotkách ppm. Jedna ppm znamená jednu molekulu CO₂
          na milion molekul suchého vzduchu a v celém ovzduší odpovídá 2,124 miliardy tun uhlíku. Druhým údajem
          jsou emise. Vznikají spalováním fosilních paliv, výrobou cementu a kácením lesů nebo jinou změnou
          využití půdy. Měření koncentrace vysvětluje <a className="text-link" href={`${observation}#pozorovani`}>článek o CO₂ v ovzduší</a>. <SourceLink id={budget26}>(Friedlingstein a kol. 2026, Global Carbon Budget 2026, převod jednotek, předběžná verze)</SourceLink>
        </p>
        <p>
          Celý článek počítá hmotnost uhlíku, nikoli hmotnost CO₂. Uhlík totiž při cestě z paliva do vzduchu,
          vody a dřeva mění sloučeninu, jeho množství se ale nemění. Jedna tuna uhlíku odpovídá asi 3,66 tuny
          CO₂. Na podílu v procentech tato volba nic nemění.
        </p>
        <Figure id="graf-mereni" file="mereni" height={370}
          alt="Podíl ročních emisí CO₂, který zůstal v ovzduší v letech 1959 až 2025. Desetileté průměry jsou 36, 44, 47, 38, 42 a 45 %, za roky 2016–2025 47 %. Jednotlivé roky se pohybují od 19 % v roce 1992 do 76 % v roce 1987.">
          Naměřený podíl emisí, který zůstal v ovzduší. Světlé body jsou jednotlivé roky, vodorovné čáry
          desetileté průměry. Svislé úsečky udávají jednu směrodatnou odchylku danou nejistotou emisí. Červeně je
          posledních deset let, které se s předchozím obdobím zčásti překrývají.{" "}
          <FigureSource>Vlastní výpočet Klimatologie.eu
          z emisí <SourceLink id={owid}>Global Carbon Budget 2026 (převzetí Our World in Data, CC BY 4.0)</SourceLink> a
          z koncentrace <SourceLink id={noaa}>NOAA GML</SourceLink>.</FigureSource>
        </Figure>
        <p>
          V jednotlivých letech podíl silně kolísá. V roce 1992 zůstala v ovzduší pětina emisí, v roce 1987 tři
          čtvrtiny. Emise se přitom z roku na rok tolik nemění. Kolísá hlavně to, kolik uhlíku přijme souš, a
          s ní i přírůstek CO₂. Rozhodují o tom teplé a suché roky s jevem El Niño a velké sopečné výbuchy, po
          nichž se Země na čas ochladí. Když se vliv El Niña a sopek odečte, kolísání se zmenší. Proto
          o dlouhodobém podílu vypovídají až průměry za deset a více let <SourceLink id={bennett}>(Bennett a kol. 2024)</SourceLink> <SourceLink id={raupach}>(Raupach a kol. 2014)</SourceLink>.
        </p>
        <p>
          Za celou dobu přímých měření, tedy za roky 1959–2025, zůstalo v ovzduší 43 ± 4 % emisí. Číslo za ± je jedna směrodatná odchylka daná nejistotou emisí. Emise mezitím
          vzrostly více než dvojnásobně a příroda držela krok, takže se podíl výrazně
          nezměnil <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Pro projekce je důležitý ještě jeden údaj. Když sečteme všechny emise od roku 1850, zbývalo z nich v roce 2025
          v ovzduší 39,6 %. Právě takto nasčítaný podíl uvádí odpověď v úvodu a budeme jej
          sledovat dál <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="priciny">Podíl řídí tempo emisí a síla pohlcování</h2>
        <p>
          Oceán a souš nereagují na letošní emise. Reagují na to, o kolik je CO₂ ve vzduchu víc než před
          průmyslovou revolucí. Vyšší koncentrace vtlačuje CO₂ do povrchové vody a zrychluje fotosyntézu, při níž
          rostliny z CO₂ tvoří své tělo. Obě cesty podrobně vykládá <a className="text-link" href={`${mechanism}#mechanismus`}>článek o původu růstu CO₂</a>. Pohlcování
          je tedy odpovědí na nahromaděný přebytek z celé minulosti. Emise jsou naproti tomu věcí jednoho roku
          a mohou se změnit rychle <SourceLink id={raupach}>(Raupach a kol. 2014, oddíl 2)</SourceLink>.
        </p>
        <p>
          Z toho plyne, proč se podíl tak dlouho držel poblízku stejné hodnoty. Emise po většinu doby rostly
          přibližně o stejné procento za rok. Nahromaděný přebytek pak roste stejným tempem a pohlcování také.
          Poměr mezi nimi zůstává stálý. Stačí, aby růst emisí zpomalil, a rovnováha se poruší. Přebytek v ovzduší
          dál žene uhlík do oceánu a na souš, nových emisí je ale méně a jejich větší část se stihne
          pohltit <SourceLink id={raupach}>(Raupach a kol. 2014, oddíly 1 a 2.2)</SourceLink>.
        </p>
        <p>
          Jak pomalé pohlcování je, ukazuje pokus s jednorázovým přísunem. Patnáct modelů dostalo do ovzduší
          najednou 100 miliard tun uhlíku a badatelé sledovali, kolik z nich zbývá. Nejdřív se uhlík rozpouští
          v povrchové vodě a ukládá v rostlinách. Potom rozhoduje míchání povrchové vody s hlubinou, které trvá
          staletí. Přibližně čtvrtina přísunu proto v ovzduší zůstává ještě po tisíci letech <SourceLink id={joos}>(Joos a kol. 2013, abstrakt a oddíl 4)</SourceLink>.
        </p>
        <Figure id="graf-puls" file="jednorazovy-prisun" height={290}
          alt="Z jednorázově vypuštěných 100 miliard tun uhlíku zbývá v ovzduší po 20 letech 60 ± 14 %, po 100 letech 41 ± 13 % a po 1000 letech 25 ± 9 %.">
          Část jednorázově vypuštěného CO₂, která po dané době zbývá v ovzduší. Kosočtverec je průměr patnácti
          modelů, úsečka dvě směrodatné odchylky na každou stranu. Výpočet platí pro dnešní podnebí
          s koncentrací 389 ppm.{" "}
          <FigureSource>Graf Klimatologie.eu podle <SourceLink id={joos}>Joose a kol. (2013, CC BY 3.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Druhým vlivem je slábnoucí ochota oceánu a souše uhlík přijímat. Mořská voda, která už CO₂ pohltila,
          dokáže z dalšího přídavku přijmout menší díl. Oteplování navíc snižuje rozpustnost CO₂ a zrychluje
          rozklad odumřelých zbytků v půdě. V pokusu, kde koncentrace rostla o jedno procento za rok, uložila souš
          na každou ppm navíc průměrně 0,97 miliardy tun uhlíku a oceán 0,79. Každý stupeň oteplení jim naopak
          ubral 45 a 17 miliard tun <SourceLink id={arora}>(Arora a kol. 2020, abstrakt)</SourceLink>.
        </p>
        <p>
          Oba vlivy působí při vysokých emisích stejným směrem. Emise předbíhají pohlcování a teplejší Země
          s nasycenější vodou přijímá menší díl. Při klesajících emisích se situace obrací. Projekce musí
          spočítat, jak silné oba vlivy budou, a to nejde odhadnout z minulosti, v níž emise téměř
          stále rostly.
        </p>

        <h2 id="vypocet">Modely dostanou koncentraci CO₂ a spočítají, kolik uhlíku zmizí</h2>
        <p>
          Zadání tvoří scénáře. Scénář popisuje, kolik skleníkových plynů lidé vypustí a jak budou využívat půdu.
          Jde o předpoklad pro výpočet a jeho autoři mu nepřisuzují pravděpodobnost. Označení SSP pochází
          z anglického názvu pro popis společenského vývoje. Číslo na konci udává přibližné zesílení ohřevu Země
          v roce 2100 ve wattech na metr čtvereční. Podrobněji scénáře popisuje <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">projekce globálního oteplení</a>. <SourceLink id={oneill}>(O’Neill a kol. 2016, oddíl 3)</SourceLink>
        </p>
        <ScenarioTable />
        <p>
          Koncentrace v tabulce spočítal z emisí zjednodušený model MAGICC, jehož autoři nastavili reakci oceánu a souše tak, aby odpovídala složitějším modelům. Podrobné modely Země pak většinou dostanou předepsanou už tuto
          koncentraci. Je to praktické, protože všechny pracují se stejným vzduchem a jejich oteplení lze
          porovnat <SourceLink id={meinshausen20}>(Meinshausen a kol. 2020, oddíl 2)</SourceLink> <SourceLink id={rcmip}>(emise a koncentrace scénářů, soubor RCMIP)</SourceLink>.
        </p>
        <p>
          Model Země je počítačový výpočet proudění vzduchu a vody, doplněný o růst rostlin, rozklad v půdě a
          chemii oceánu. V každém kroku zjistí, kolik uhlíku přejde ze vzduchu do vody a kolik uloží souš. Výsledek
          se porovná s kontrolním výpočtem, v němž zůstává CO₂ na úrovni před průmyslovou revolucí. Pokud oceán v modelu i tam uhlík přijímá nebo vydává, ještě se neustálil. Tento zbytkový tok se od výsledku odečte. V našem výpočtu jej odečítáme u oceánu i u souše <SourceLink id={liddicoat}>(Liddicoat a kol. 2021, oddíly 2a a 3b)</SourceLink>.
        </p>
        <p>
          Zbývá poslední krok. Uhlík nemůže zmizet, a proto se celkové emise rovnají tomu, co přibylo ve vzduchu,
          v oceánu a na souši. U souše se k čisté změně zásob připočte ještě uhlík, který z ní uvolnilo kácení
          a jiná změna využití půdy. Podíl v ovzduší <InlineMath tex="A" /> je pak přírůstek ve vzduchu dělený
          celým součtem:
        </p>
        <Equation label="Podíl CO₂ v ovzduší" tex={String.raw`A=\frac{\Delta C_{\text{ovzduší}}}{\Delta C_{\text{ovzduší}}+\Delta C_{\text{oceán}}+\Delta C_{\text{souš}}}`} />
        <p>
          Symbol <InlineMath tex={String.raw`\Delta C`} /> označuje, kolik uhlíku přibylo od roku 1850, v miliardách
          tun. Příkladem je německý model MPI-ESM1-2-LR při středních emisích. Koncentrace podle zadání stoupne
          z 284 na 603 ppm, což je 676 miliard tun uhlíku. Oceán v modelu přijme 394 a souš 321 miliard tun.
          V ovzduší tak zůstane 676 dílů z 1391, tedy 48,6 % <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="graf-vypocet" file="vypocet" height={420}
          alt="Schéma výpočtu ve čtyřech krocích: scénář předepíše koncentraci CO₂, souš a oceán v modelu na ni reagují, sečte se uhlík v ovzduší, na souši a v oceánu a přírůstek v ovzduší se vydělí celým součtem. Příklad: 676 děleno součtem 676, 394 a 321 je 49 %.">
          Nahoře čtyři kroky výpočtu, dole příklad jednoho modelu při středních emisích. Délka barevného pruhu
          odpovídá množství uhlíku v miliardách tun. Čára pod výpočtem udává rozpětí všech sedmi modelů.{" "}
          <FigureSource>Graf
          Klimatologie.eu z výstupů modelu <SourceLink id={pangeo}>v archivu CMIP6</SourceLink> a
          ze zadání <SourceLink id={rcmip}>RCMIP (CC BY-SA 4.0)</SourceLink>. Graf má licenci CC BY-SA 4.0.</FigureSource>
        </Figure>
        <p>
          Takto postupovali de Mora a kol. s výstupy mezinárodního porovnání klimatických modelů CMIP6. Pro velmi nízké emise měli
          šest modelů, pro nízké jedenáct a pro střední třináct. Každému modelu dali stejnou váhu. Rozpětí
          podílu v roce 2100 ale číselně neuvedli. Proto jsme podle stejné rovnice spočítali podíl ještě jednou
          přímo z veřejných výstupů sedmi modelů <SourceLink id={deMora}>(de Mora a kol. 2023, oddíl 2)</SourceLink> <SourceLink id={pangeo}>(výstupy modelů, archiv Pangeo)</SourceLink> <SourceLink id={esgf}>(výstupy modelů, archiv ESGF)</SourceLink>.
        </p>

        <h2 id="vysledek">Při vysokých emisích přijmou oceán a souš víc uhlíku, ale menší díl</h2>
        <p>
          Oceán a souš při velmi vysokých emisích nepřestanou pohlcovat. Naopak přijmou nejvíc ze všech
          scénářů. Podle našeho výpočtu uloží mezi lety 1850 a 2100 dohromady asi 1020 miliard tun uhlíku, zatímco
          při nízkých emisích asi 600. Emise jsou však při velmi vysokém scénáři třikrát větší. Pohlcování
          nevzroste třikrát, a proto se jeho díl zmenší <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Stejný závěr přináší i hodnocení Mezivládního panelu pro změnu klimatu (IPCC), který posuzuje klimatický výzkum. Při vyšších
          emisích přijmou souš a oceán větší množství CO₂, ale menší část emisí. Obrázek ve zprávě má podle
          de Mory a kol. velmi podobné rozdělení jako jejich výpočet. Obě práce ovšem vycházejí
          z modelů CMIP6, takže jejich shoda potvrzuje hlavně správnost postupu <SourceLink id={ipcc}>(IPCC 2021, oddíl B.4.1 a obr. SPM.7)</SourceLink> <SourceLink id={deMora}>(de Mora a kol. 2023, oddíl 3.2)</SourceLink>.
        </p>
        <Figure id="graf-souse-ocean" file="souse-a-ocean" height={420}
          alt="Podíl emisí z let 1850–2100, který přijme oceán: 35 % při velmi nízkých, 32 % při nízkých, 28 % při středních, 22 % při vysokých a 20 % při velmi vysokých emisích. Souš: 35, 33, 25, 22 a 17 %. Rozpětí mezi modely je na souši širší.">
          Díl emisí, který přijme oceán (kroužek) a souš (kosočtverec), v průměru až třinácti modelů
          podle <SourceLink id={deMora}>de Mory a kol. (2023, obr. 2, CC BY 4.0)</SourceLink>. Úsečky vedou od nejnižšího
          k nejvyššímu výsledku ve výpočtu Klimatologie.eu ze sedmi modelů, u vysokých emisí ze šesti. Čím delší
          úsečka, tím víc se modely rozcházejí.{" "}
          <FigureSource>Graf Klimatologie.eu, CC BY-SA 4.0.</FigureSource>
        </Figure>
        <p>
          Graf prozrazuje také původ rozdílů mezi modely. O oceánu se shodnou lépe než o souši. Při středních
          emisích se jejich odhady pohlcování v oceánu liší s odchylkou 22 miliard tun, na souši 81 miliard. Oceán
          se řídí známou chemií a mícháním vody. Na souši rozhoduje, zda rostliny dostanou dost dusíku a vody,
          jak rychle se rozkládá půda a co se stane s lesy <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink> <SourceLink id={arora}>(Arora a kol. 2020, abstrakt)</SourceLink>.
        </p>

        <h2 id="prubeh">Podíl se podle emisí rozejde až ve druhé polovině století</h2>
        <p>
          Do poloviny století se scénáře liší málo. V roce 2050 vychází nasčítaný podíl 44 % při nízkých emisích
          a 52 % při velmi vysokých. Důvodem je společná minulost. Všechny scénáře do roku 2014 sdílejí stejné
          emise a ty tvoří v polovině století ještě velkou část součtu. Teprve potom převáží rozdíl mezi klesajícími
          a rostoucími emisemi <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="graf-prubeh" file="prubeh" height={400}
          alt="Podíl z emisí nasčítaných od roku 1850. Měření: 31 % v roce 1960 a 39,6 % v roce 2025. Modely: 46 % v roce 2020. Do roku 2100 klesá podíl při nízkých emisích na 36 %, při středních je 48 %, při vysokých 58 % a při velmi vysokých 64 %.">
          Podíl, který z emisí od roku 1850 zbývá v ovzduší v daném roce. Plná čára je měření, čárkované čáry
          průměr sedmi modelů, u vysokých emisí šesti. Šedé pásmo a úsečky vpravo vedou od nejnižšího
          k nejvyššímu modelu. Proč leží modely nad měřením, vysvětluje oddíl o srovnání.{" "}
          <FigureSource>Vlastní výpočet
          Klimatologie.eu z výstupů <SourceLink id={pangeo}>CMIP6</SourceLink>, zadání <SourceLink id={rcmip}>RCMIP (CC BY-SA 4.0)</SourceLink>,
          emisí <SourceLink id={owid}>Global Carbon Budget 2026</SourceLink> a koncentrace <SourceLink id={noaa}>NOAA GML</SourceLink>. Graf má licenci CC BY-SA 4.0.</FigureSource>
        </Figure>
        <p>
          Každý scénář má jiný tvar křivky. Při nízkých emisích podíl vyvrcholí kolem roku 2030 a potom klesá,
          protože příroda dál odčerpává dřívější přebytek. Přispívá k tomu i odebírání CO₂ z ovzduší, které
          tento scénář předpokládá ke konci století a které se v součtu počítá jako záporná emise. Při středních
          emisích se podíl drží zhruba na stejné hodnotě. Při velmi vysokých roste stále, a to až do konce století  <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink> <SourceLink id={liddicoat}>(Liddicoat a kol. 2021, oddíl 3b)</SourceLink>.
        </p>
        <p>
          Na cestě záleží i tehdy, když svět dojde ke stejnému oteplení. Při překročení oteplení o 2 °C zbývá
          v ovzduší 42 % emisí ve scénáři nízkých emisí a 47 % ve scénáři velmi vysokých. Pomalejší cesta ke
          stejné teplotě poskytla oceánu a souši víc času <SourceLink id={deMora}>(de Mora a kol. 2023, oddíl 3)</SourceLink>.
        </p>

        <h2 id="budouci-emise">Z budoucích emisí zbude čtvrtina, nebo více než dvě třetiny</h2>
        <p>
          Minulé emise už nikdo nezmění. Užitečné je proto spočítat podíl znovu jen pro emise od roku 2015, kterým
          scénáře začínají. Rozdíly se tím výrazně zvětší. Při nízkých emisích zbude v ovzduší na konci století
          množství odpovídající 26 % budoucích emisí, při středních 50 % a při velmi vysokých 69 % <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="graf-budouci" file="budouci-emise" height={330}
          alt="Podíl emisí z let 2015–2100, který zůstane v ovzduší: 26 % při nízkých emisích (modely 22 až 33 %), 50 % při středních (45 až 58 %), 61 % při vysokých (56 až 65 %) a 69 % při velmi vysokých (61 až 75 %).">
          Přírůstek CO₂ v ovzduší za roky 2015–2100 vyjádřený jako podíl emisí ze stejného období. Kosočtverec je
          průměr sedmi modelů, u vysokých emisí šesti, úsečka vede od nejnižšího k nejvyššímu modelu.{" "}
          <FigureSource>Vlastní
          výpočet Klimatologie.eu z výstupů <SourceLink id={pangeo}>CMIP6</SourceLink> a
          zadání <SourceLink id={rcmip}>RCMIP (CC BY-SA 4.0)</SourceLink>. Graf má licenci CC BY-SA 4.0.</FigureSource>
        </Figure>
        <p>
          Nízkou hodnotu při nízkých emisích je třeba správně číst. Oceán a souš v té době odčerpávají také
          CO₂, který lidé vypustili dříve. Výpočet nedokáže odlišit molekuly z roku 1980 od molekul z roku 2040
          a ani to nepotřebuje. Říká, o kolik se změní celkové množství CO₂ v ovzduší na každou vypuštěnou
          tunu.
        </p>
        <p>
          Podíl tak zesiluje rozdíl mezi scénáři. Velmi vysokému scénáři odpovídají v modelech v letech 2015–2100
          asi 5,6krát větší emise než nízkému. Přírůstek CO₂ v ovzduší je však větší asi patnáctkrát. Ve vysokém scénáři se totiž sčítá
          větší množství emisí s větším dílem, který v ovzduší zůstane <SourceLink id={rcmip}>(emise a koncentrace scénářů, soubor RCMIP)</SourceLink> <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="po-roce-2100">Po roce 2100 může souš uhlík začít vracet</h2>
        <p>
          Souš nemusí uhlík přijímat napořád. Jakmile koncentrace přestane rychle stoupat, zesílení růstu
          rostlin se zastaví. Teplá půda ale dál rozkládá odumřelé zbytky. Pět modelů Země a jeden zjednodušený
          model počítaly velmi vysoké emise až do roku 2300. Ve všech se souš mezi lety 2100 a 2220 změnila
          z příjemce uhlíku na jeho zdroj. Oceán přijímal dál, ve 23. století však už
          pomaleji <SourceLink id={koven}>(Koven a kol. 2022, oddíl 3 a tabulka B1)</SourceLink>.
        </p>
        <Figure id="graf-po-2100" file="po-roce-2100" height={430}
          alt="Příjem uhlíku v miliardách tun. Velmi vysoké emise: oceán 392, 445 a 266 v letech 2015–2100, 2100–2200 a 2200–2300, souš 264, −29 a −178. Prudký obrat se zápornými emisemi: oceán 226, −2 a 32, souš 146, −60 a −7.">
          Kolik uhlíku přijme oceán (kroužek) a souš (kosočtverec) ve třech obdobích. Hodnoty vlevo od nuly
          znamenají, že uhlík uvolňují. Značka je průměr šesti modelů, úsečka jedna směrodatná odchylka. Scénář
          prudkého obratu (SSP5-3.4-over) sleduje do roku 2040 velmi vysoké emise, potom je rychle sníží a CO₂
          z ovzduší odebírá.{" "}
          <FigureSource>Graf Klimatologie.eu podle <SourceLink id={koven}>Kovena a kol. (2022, tabulka B1, CC BY 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Opačný případ nastane, když lidé začnou CO₂ z ovzduší odebírat. Koncentrace klesá a oceán se souší
          vracejí část uhlíku zpět. Ve scénáři s prudkým obratem uvolnila souš ve 22. století v průměru 60 miliard tun se směrodatnou odchylkou ±48 miliard mezi modely a oceán nepřijal téměř nic. Pojem podílu v ovzduší tu přestává dávat dobrý smysl, protože celkové
          emise klesají. Důležitý je však důsledek: část odebraného CO₂ příroda nahradí
          ze svých zásob <SourceLink id={koven}>(Koven a kol. 2022, tabulka B1)</SourceLink>.
        </p>
        <p>
          Většina těchto modelů přitom neobsahuje uhlík z trvale zmrzlé půdy, permafrostu. Novější výpočet, který
          jej zahrnul, ukazuje, že vysoké severní oblasti se mohou stát zdrojem uhlíku už při oteplení pod 2 °C.
          Zahrnutí permafrostu zvýšilo pravděpodobnost takového obratu při 2 °C o více než polovinu. Podrobně se
          tomu věnuje <a className="text-link" href="/projekce/permafrost-a-uhlik/">projekce uhlíku z permafrostu</a>. <SourceLink id={varney}>(Varney a kol. 2026, abstrakt)</SourceLink>
        </p>

        <h2 id="cesko">Pro Česko platí světový podíl, nejisté je chování lesů</h2>
        <p>
          Vlastní český podíl CO₂ v ovzduší neexistuje. Vzduch se během měsíců až let promíchá po celé Zemi, a
          z tuny CO₂ vypuštěné v Česku proto v ovzduší zůstává stejný díl jako z tuny vypuštěné kdekoli jinde.
          Česko v roce 2025 vypustilo z fosilních paliv a výroby cementu 78 milionů tun CO₂, tedy
          0,2 % světových emisí <SourceLink id={owid}>(Global Carbon Budget 2026, převzetí Our World in Data)</SourceLink>.
        </p>
        <p>
          Česká krajina je zato součástí souše, která uhlík přijímá, nebo vydává. Od roku 1990 lesy v Česku
          vyrovnávaly přibližně 6 % emisí. Kůrovcová kalamita po suchých letech to obrátila. V letech 2018–2021
          uvolňovaly podle národní inventury v přepočtu 9,3 milionu tun CO₂ za rok. Model lesního hospodářství,
          nastavený podle českých dat, spočítal pro stejné roky 8,4 milionu tun <SourceLink id={cienciala}>(Cienciala a Melichar 2024, úvod a oddíl o celkové bilanci)</SourceLink>.
        </p>
        <Figure id="graf-cesko" file="ceske-lesy" height={350}
          alt="Roční bilance českých lesů v milionech tun CO₂. V letech 2018–2021 uvolňovaly 9,3 podle inventury a 8,4 podle modelu. V projekcích pohlcují přibližně 1 při rychlém ústupu kalamity, 3,5 při ústupu do roku 2030 a 4 při šíření do roku 2030.">
          Roční bilance českých lesů v přepočtu na miliony tun CO₂. Vpravo od nuly lesy CO₂ uvolňují, vlevo
          jej pohlcují. První dva řádky porovnávají inventuru s modelem, další tři ukazují ustálenou hodnotu projekce do
          roku 2070 pro tři průběhy kůrovcové kalamity. Autoři nejistotu výsledků nevyčíslili, proto zde chybějí
          úsečky.{" "}
          <FigureSource>Graf Klimatologie.eu podle <SourceLink id={cienciala}>Cienciala a Melichara (2024, CC BY 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Projekce do roku 2070 vrací české lesy mezi příjemce uhlíku. Podle průběhu kalamity by po jejím odeznění
          ukládaly jeden až čtyři miliony tun CO₂ ročně, tedy nejvýše dvacetinu dnešních českých emisí. Větší
          hodnoty patří pesimističtějším průběhům, protože autoři v nich předpokládají nižší těžbu. Kdyby se
          kalamita každých deset let opakovala, lesy by pokaždé na čas znovu uhlík uvolňovaly. Vliv samotné změny
          klimatu na růst stromů výpočet neobsahuje <SourceLink id={cienciala}>(Cienciala a Melichar 2024, tabulka 4 a oddíl o celkové bilanci)</SourceLink>.
        </p>
        <p>
          Český příklad ukazuje, proč je souš nejslabším místem světové projekce. Uhlík ukládaný desítky let se
          může za několik let vrátit do ovzduší.
        </p>

        <h2 id="srovnani">Modely nechávají v ovzduší o něco víc CO₂, než ukazuje měření</h2>
        <h3 id="modely-a-mereni">Modely za roky 1850–2014 pohlcování spíše podcenily</h3>
        <p>
          Modely Země začínají v roce 1850, a jejich výpočet minulosti lze proto zkontrolovat. Měřítkem je světová
          uhlíková bilance Global Carbon Budget, která spojuje měření v oceánu, v ovzduší a údaje o palivech.
          Modely podle ní pohlcování spíše podceňují. Souš v nich přijala průměrně 148 miliard tun uhlíku, zatímco bilance uvádí 180. U oceánu vychází 137 proti 150. Rozpětí v grafu se překrývají, oba rozdíly však míří stejným směrem <SourceLink id={hajima}>(Hajima a kol. 2025, oddíl 3.1.1)</SourceLink>.
        </p>
        <Figure id="graf-srovnani" file="srovnani-s-merenim" height={350}
          alt="Uhlík přijatý v letech 1850–2014: souš v modelech 148 ± 31 a v bilanci 180 ± 40 miliard tun, oceán v modelech 137 ± 11 a v bilanci 150 ± 30. Koncentrace CO₂ v roce 2014: modely 405 ± 14 ppm, měření 397,6 ppm.">
          Nahoře uhlík, který přijala souš a oceán za roky 1850–2014. Dole koncentrace CO₂ v roce 2014 u modelů,
          které dostaly jen emise a koncentraci počítaly samy. Čárkované úsečky s kosočtvercem jsou průměry modelů
          CMIP6, plné s kroužkem bilance Global Carbon Budget 2021 a měření. Úsečky udávají jednu směrodatnou
          odchylku.{" "}
          <FigureSource>Graf Klimatologie.eu podle <SourceLink id={hajima}>Hajimy a kol. (2025, CC BY 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Přísnější zkouškou je výpočet, v němž modely koncentraci nedostanou. Vstoupí do nich jen emise a obsah
          CO₂ v ovzduší si musí spočítat samy. Pro rok 2014 jim vyšlo průměrně 405 ppm, skutečnost
          byla 397,6 ppm. Rozdíl odpovídá asi patnáctině přírůstku od začátku průmyslové éry. I tento
          výsledek znamená, že modely nechaly v ovzduší o něco víc CO₂ než příroda <SourceLink id={hajima}>(Hajima a kol. 2025, oddíl 3.1.1)</SourceLink>.
        </p>
        <p>
          Stejná odchylka se objevila už u předchozí generace modelů. Patnáct modelů CMIP5 mělo pro současnost CO₂
          většinou příliš mnoho a jejich chyba se do budoucna zvětšovala. Když badatelé využili vztah mezi dnešní
          a budoucí odchylkou a model opravili podle měření, klesl odhad koncentrace pro rok 2100 při velmi vysokých emisích
          o 32 ppm na 947 ppm s nejistotou ±35 ppm <SourceLink id={hoffman}>(Hoffman a kol. 2014, abstrakt)</SourceLink>.
        </p>
        <p>
          Jak velký posun to znamená pro podíl v ovzduší, jsme odhadli dvěma úpravami. Nejprve jsme použili zúžený
          odhad pohlcování v oceánu, který Terhaar a kol. opřeli o změřenou slanost, proudění a chemii vody. Oceán
          v něm přijímá asi o desetinu víc než v průměru modelů. Podíl v ovzduší se tím sníží jen asi o jeden bod <SourceLink id={terhaar}>(Terhaar a kol. 2022, tabulka 1)</SourceLink> <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Potom jsme v součtu nahradili minulé emise podle modelů emisemi podle uhlíkové bilance. Podíl klesl o dva až tři body, při středních emisích ze 48 na 45 % <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Druhá úprava vysvětluje také mezeru mezi čárami v grafu průběhu. Bilance počítá s většími emisemi
          z kácení a využití půdy, než jaké vycházejí v modelech. Z většího celku pak stejný přírůstek
          v ovzduší tvoří menší díl. Emise z využití půdy patří k nejhůře měřitelným položkám, a část rozdílu
          proto může ležet na straně bilance <SourceLink id={hajima}>(Hajima a kol. 2025, oddíl 3.1.1)</SourceLink>.
        </p>

        <h3 id="starsi-projekce">Scénáře z roku 2011 čekaly vyšší podíl, než přinesla skutečnost</h3>
        <p>
          Druhou zkouškou je projekce, kterou mezitím dohnala skutečnost. V roce 2011 vyšla předchozí generace
          scénářů s označením RCP. Jejich autoři převedli emise na koncentraci starší verzí modelu
          MAGICC. Dnes máme k dispozici dvacet let, během nichž lze srovnat předpokládané emise i podíl, který
          z nich měl v ovzduší zůstat. Dělením na tyto dvě části oddělíme chybu v odhadu emisí od chyby
          modelu <SourceLink id={meinshausen11}>(Meinshausen a kol. 2011)</SourceLink> <SourceLink id={rcmip}>(emise a koncentrace scénářů, soubor RCMIP)</SourceLink>.
        </p>
        <Figure id="graf-starsi" file="starsi-projekce" height={350}
          alt="Roky 2006–2025. Emise ve scénářích RCP2.6, RCP4.5, RCP6.0 a RCP8.5: 197, 198, 187 a 227 miliard tun uhlíku, skutečnost 223 ± 17. Podíl v ovzduší: 47, 47, 46 a 49 %, skutečnost 44,5 ± 3,4 %.">
          Vlevo emise CO₂ za roky 2006–2025, vpravo podíl, který z nich zůstal v ovzduší. Kosočtverce jsou
          scénáře zveřejněné v roce 2011, každý má jediný výpočet bez rozpětí. Kroužek je skutečnost s jednou
          směrodatnou odchylkou, která vyjadřuje nejistotu emisí.{" "}
          <FigureSource>Vlastní výpočet Klimatologie.eu
          ze souboru <SourceLink id={rcmip}>RCMIP (CC BY-SA 4.0)</SourceLink>, emisí <SourceLink id={owid}>Global Carbon Budget 2026</SourceLink> a
          koncentrace <SourceLink id={noaa}>NOAA GML</SourceLink>. Graf má licenci CC BY-SA 4.0.</FigureSource>
        </Figure>
        <p>
          Skutečné emise se nejvíc přiblížily scénáři velmi vysokých emisí (RCP8.5). Podíl v ovzduší však vyšel nižší, 44,5 % se směrodatnou odchylkou ±3,4 bodu místo 49 %. Koncentrace proto vzrostla o 47 ppm, zatímco
          scénář čekal 53 ppm. Hodnoty ostatních scénářů leží v mezích nejistoty měření. Převod emisí na koncentraci
          tedy obstál přibližně a tam, kde se odchýlil, nechával v ovzduší příliš mnoho CO₂ <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Podobně dopadá novější generace scénářů SSP v prvních jedenácti letech, tedy v letech 2015–2025. Počítala
          s podílem kolem 55 %, změřeno bylo 48 % s odchylkou ±4 body. Tak krátké období ještě silně ovlivňuje přirozené
          kolísání, výsledek se však odchyluje stejně <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Všechny uvedené zkoušky míří stejným směrem a podíl uvedený v úvodu je podle nich spíše horní odhad. Oprava podle měření by jej posunula o několik bodů dolů. Pořadí scénářů ani rozdíl mezi
          nimi nemění <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="studie">Odhady se shodnou na pořadí scénářů, liší se v definici a v pohlcování souše</h2>
        <p>
          Hlavní výsledek jsme porovnali se dvěma dalšími postupy, které používají stejnou definici. Náš výpočet ze
          sedmi modelů se od průměru třinácti modelů liší nejvýše o dva body. Zjednodušený model MAGICC, který
          vychází z emisí a koncentraci počítá sám, dává o dva až čtyři body víc. Ve všech třech případech
          podíl s emisemi roste <SourceLink id={deMora}>(de Mora a kol. 2023, obr. 2)</SourceLink> <SourceLink id={meinshausen20}>(Meinshausen a kol. 2020)</SourceLink>.
        </p>
        <Figure id="graf-studie" file="srovnani-studii" height={420}
          alt="Podíl v ovzduší v roce 2100 podle tří odhadů. Třináct modelů: 30, 35, 47, 56 a 63 %. Sedm modelů v našem výpočtu: 36, 48, 58 a 64 % bez velmi nízkých emisí. Model MAGICC: 33, 38, 49, 60 a 66 %.">
          Tři odhady stejné veličiny pro stejné scénáře. Kosočtverec je průměr modelů
          podle <SourceLink id={deMora}>de Mory a kol. (2023, CC BY 4.0)</SourceLink>, kroužek s úsečkou průměr a rozpětí nejnižšího a nejvyššího modelu v našem výpočtu,
          prázdný čtverec model MAGICC podle <SourceLink id={meinshausen20}>Meinshausena a kol. (2020)</SourceLink> a <SourceLink id={rcmip}>souboru RCMIP</SourceLink>. Pro
          velmi nízké emise vlastní výpočet nemáme.{" "}
          <FigureSource>Graf Klimatologie.eu, CC BY-SA 4.0.</FigureSource>
        </Figure>
        <p>
          Shoda tří odhadů má omezenou váhu. Našich sedm modelů patří do stejného srovnání CMIP6 jako třináct modelů
          de Mory a kol. a některé jejich části mají společný původ. Model MAGICC má jinou stavbu, jeho reakci oceánu a souše
          ale autoři nastavili podle podobných modelů. Pro velmi nízké emise máme jen de Moru a kol. a MAGICC.
          Nezávislou oporou je tak hlavně srovnání s měřením z předchozího oddílu <SourceLink id={deMora}>(de Mora a kol. 2023, oddíl 4)</SourceLink> <SourceLink id={meinshausen20}>(Meinshausen a kol. 2020, oddíl 2)</SourceLink>.
        </p>
        <p>
          Jiné studie uvádějí na první pohled odlišná čísla, protože počítají podíl z jiného celku. Část prací
          dělí přírůstek v ovzduší pouze emisemi z fosilních paliv a kácení lesů do nich nezahrnuje. Některé
          začínají až rokem 2006. Taková čísla nelze klást vedle našich jako stejnou veličinu, a proto je
          uvádí jen následující tabulka.
        </p>
        <StudyTable />
        <p>
          Dvě zjištění z těchto prací platí bez ohledu na definici. Všechny modely předchozí generace CMIP5 řadí scénáře stejně, tedy podle velikosti emisí. A všechny soubory se nejvíc rozcházejí na souši <SourceLink id={jones}>(Jones a kol. 2013, oddíl 3d)</SourceLink>.
        </p>
        <p>
          Jedenáct starších modelů dostalo shodné velmi vysoké emise a v roce 2100 jim vyšlo 794 až 1149 ppm CO₂. Příčinou byla hlavně rozdílná odezva souše. V novější generaci mají modely, které počítají s nedostatkem dusíku pro růst rostlin, tuto odezvu slabší než ostatní <SourceLink id={jones}>(Jones a kol. 2013, oddíl 3d)</SourceLink> <SourceLink id={friedlingstein14}>(Friedlingstein a kol. 2014, abstrakt)</SourceLink> <SourceLink id={arora}>(Arora a kol. 2020, abstrakt)</SourceLink>.
        </p>
        <p>
          Spor se vede i o to, zda se podíl měnil už dosud. Studie z roku 2022 v časopise Nature tvrdila, že podle
          nových údajů o kácení klesá. Jiný tým ukázal, že její statistický postup takový závěr nedovoluje, a autoři
          práci v roce 2023 stáhli. Důkazy pro růst i pokles označil tento tým za smíšené. Další studie prošla 21 odhadů emisí
          z využití půdy a u dvaceti z nich trend od nuly neodlišila. Rozhodnout by mohlo přesnější
          měření emisí z kácení <SourceLink id={retraction}>(oznámení o stažení článku, Nature 2023)</SourceLink> <SourceLink id={bennedsen}>(Bennedsen a kol. 2023)</SourceLink> <SourceLink id={bennett}>(Bennett a kol. 2024, abstrakt)</SourceLink>.
        </p>
        <p>
          Pro budoucnost má tento spor omezený význam. Stálý podíl v minulosti odpovídá období, kdy emise rostly
          přibližně stejným tempem. Zmíněná stálost proto neříká, že podíl zůstane stejný i při jiném vývoji
          emisí <SourceLink id={raupach}>(Raupach a kol. 2014, oddíl 5.2)</SourceLink>.
        </p>

        <ValuesTable />

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          O podílu na konci století nejvíc rozhodují budoucí emise. Mezi nízkými a velmi vysokými je rozdíl
          téměř třicet bodů, mezi modely při stejném scénáři nejvýše deset. Z nejistoty modelů připadá většina na
          souši. Srovnání s měřením ukazuje, že modely pohlcování v minulosti spíše podcenily, a podíl tak může být
          o několik bodů nižší. Opačným směrem míří uhlík z tajícího permafrostu, který většina modelů
          neobsahuje <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink> <SourceLink id={hajima}>(Hajima a kol. 2025)</SourceLink> <SourceLink id={varney}>(Varney a kol. 2026)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Co znamenají rozpětí.</strong> Úsečky u hlavního výsledku vedou od nejnižšího k nejvyššímu ze
            sedmi modelů. Nejde o interval pravděpodobnosti. Modely nevznikly jako náhodný výběr a skutečnost může
            ležet i mimo jejich rozpětí. Každý model zastupuje jeden běh. U součtu za 250 let se ale přirozené
            kolísání jednotlivých let z velké části vyrovná.
          </p>
          <p>
            <strong>Emise z využití půdy.</strong> Uhlík uvolněný kácením modely samostatně nevykazují. My i de Mora
            a kol. jsme proto použili jednu hodnotu pro všechny modely. Skutečné rozdíly mezi modely tak mohou být
            větší. Bilance uvádí tyto emise v posledním desetiletí jako 1,3 miliardy tun uhlíku za rok s nejistotou ±0,7 miliardy, tedy poloviny hodnoty <SourceLink id={deMora}>(de Mora a kol. 2023, oddíl 4)</SourceLink> <SourceLink id={budget26}>(Global Carbon Budget 2026, předběžná verze)</SourceLink>.
          </p>
          <p>
            <strong>Předepsaná koncentrace.</strong> Při stejné koncentraci se nejistota pohlcování projeví
            v součtu emisí, nikoli v obsahu CO₂ v ovzduší. Kdyby modely dostaly stejné emise, lišila by se
            koncentrace a s ní i oteplení. Vznikla by zpětná vazba, kterou tento způsob výpočtu
            vypouští <SourceLink id={hajima}>(Hajima a kol. 2025, abstrakt)</SourceLink>.
          </p>
          <p>
            <strong>Permafrost.</strong> Model MAGICC připočítává do roku 2100 od 25 miliard tun uhlíku z permafrostu při velmi nízkých emisích do 88 miliard při velmi vysokých. Druhé číslo odpovídá asi 3 % celkových emisí tohoto scénáře. Většina podrobných modelů CMIP6 tento
            zdroj nemá, a jejich podíl v ovzduší je proto spíše podhodnocený <SourceLink id={meinshausen20}>(Meinshausen a kol. 2020, oddíl 2.4.4)</SourceLink>.
          </p>
          <p>
            <strong>Citlivost souše na klima.</strong> V posledním desetiletí zmenšily změna klimatu a jeho kolísání pohlcování souše
            přibližně o pětinu. Předchozí vydání bilance uvádělo pro roky 2015–2024 čtvrtinu. Rozdíl mezi dvěma po
            sobě jdoucími vydáními ukazuje, jak nejistý tento údaj je <SourceLink id={budget26}>(Global Carbon Budget 2026, předběžná verze)</SourceLink> <SourceLink id={budget25}>(Global Carbon Budget 2025)</SourceLink>.
          </p>
          <p>
            <strong>Oceán.</strong> Modely podceňují přenos uhlíku z povrchu do hlubin hlavně v Jižním oceánu.
            Zúžení podle měření zvýšilo jejich pohlcování o 9 až 11 % a zmenšilo rozptyl mezi modely. Na podíl
            v ovzduší má tato oprava malý vliv <SourceLink id={terhaar}>(Terhaar a kol. 2022, abstrakt)</SourceLink>.
          </p>
          <p>
            <strong>Nejistota měření.</strong> Koncentrace CO₂ se měří velmi přesně. Nejistotu měřeného podílu určují
            emise. Pro fosilní paliva počítáme s odchylkou 5 % a pro využití půdy s 0,7 miliardy tun uhlíku za rok.
            Předpokládáme přitom, že chyba míří ve všech letech stejným směrem, a uvedená nejistota je proto spíše
            opatrná <SourceLink id={budget26}>(Global Carbon Budget 2026, předběžná verze)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Z následujících souborů lze zopakovat vlastní výpočet podílu i všechny grafy článku.</p>
          <p>
            Použili jsme modely ACCESS-ESM1-5, CanESM5, CESM2, GFDL-ESM4, IPSL-CM6A-LR, MPI-ESM1-2-LR a NorESM2-LM,
            každý s jedním během. Skript modely.py stáhne
            měsíční tok uhlíku na souš a do oceánu z veřejných archivů a sečte jej za celou Zemi a rok do
            souboru modely-rocne.csv. U modelu CESM2
            pochází souš a oceán ze dvou různých běhů, protože jeden běh obojí nenabízel <SourceLink id={pangeo}>(archiv Pangeo)</SourceLink> <SourceLink id={esgf}>(archiv ESGF)</SourceLink>.
          </p>
          <p>
            Skript vstupy.py připraví
            soubory scenare.csv a mereni.csv s
            emisemi a koncentrací. Skript podil.py odečte
            průměr kontrolního výpočtu, k příjmu souše přičte emise z využití půdy a spočítá podíly. Bez odečtení
            kontrolního výpočtu se průměr žádného scénáře nezmění o víc než 0,2 bodu. Emise z využití půdy bereme
            pro všechny modely stejné <SourceLink id={rcmip}>(soubor RCMIP)</SourceLink> <SourceLink id={own}>(skripty a data Klimatologie.eu)</SourceLink>.
          </p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Z CO₂ vypuštěného mezi lety 1850 a 2100 zůstane v roce 2100 v ovzduší asi 35 % při nízkých emisích, 47 %
            při středních a 63 % při velmi vysokých. Výsledky jednotlivých modelů se od těchto hodnot liší nejvýše
            o šest bodů. Z emisí po roce 2014 zbude 26, 50 a 69 % <SourceLink id={deMora}>(de Mora a kol. 2023)</SourceLink> <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
          </p>
          <p>
            Podíl řídí tempo emisí a síla pohlcování. Oceán a souš reagují na přebytek CO₂ nahromaděný v minulosti.
            Rostoucím emisím nestačí, klesající dohánějí. Teplejší voda a půda navíc přijímají menší díl. Příroda
            tak při velmi vysokých emisích uloží nejvíc uhlíku, a přesto ho v ovzduší nejvíc
            zůstane <SourceLink id={raupach}>(Raupach a kol. 2014)</SourceLink> <SourceLink id={arora}>(Arora a kol. 2020)</SourceLink>.
          </p>
          <p>
            Podle měření zůstalo v ovzduší 43 % emisí z let 1959–2025 se směrodatnou odchylkou ±4 body. Modely i starší scénáře nechávaly
            v ovzduší o něco víc CO₂ než skutečnost, takže hlavní výsledek je spíše horní odhad. Oprava
            podle měření by jej snížila přibližně o jeden až tři body. Uhlík z permafrostu, který většina modelů neobsahuje, by jej
            naopak zvýšil <SourceLink id={hajima}>(Hajima a kol. 2025)</SourceLink> <SourceLink id={own}>(vlastní výpočet Klimatologie.eu)</SourceLink> <SourceLink id={meinshausen20}>(Meinshausen a kol. 2020)</SourceLink>.
          </p>
          <p>
            Po roce 2100 se při velmi vysokých emisích souš v modelech mění na zdroj uhlíku. Pro Česko platí stejný
            podíl jako pro celý svět, protože se CO₂ v ovzduší promíchá. České lesy v letech 2018–2021 uhlík
            uvolňovaly a podle projekce jej mají znovu ukládat, pokud se kůrovcová kalamita
            nebude opakovat. Pořadí scénářů je dobře podložené. Nejméně jistý je příspěvek souše <SourceLink id={koven}>(Koven a kol. 2022)</SourceLink> <SourceLink id={cienciala}>(Cienciala a Melichar 2024)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
