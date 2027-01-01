import type { ReactNode } from "react";
import data from "../../public/media/projekce/globalni-otepleni/data.json";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/globalni-otepleni";
const observation = "/pozorovani/gmst/";
const mechanism = "/mechanismy/energeticka-bilance-zeme/";
const spm = "DOI_10_1017_9781009157896_001";
const chapter4 = "DOI_10_1017_9781009157896_006";
const forster = "DOI_10_5194_essd_18_3889_2026";
const tebaldi = "DOI_10_5194_esd_12_253_2021";
const tokarska = "DOI_10_1126_sciadv_aaz9549";
const liang = "DOI_10_1029_2019GL086757";
const ribes = "DOI_10_1126_sciadv_abc0671";
const brunner = "DOI_10_5194_esd_11_995_2020";
const lehner = "DOI_10_5194_esd_11_491_2020";
const meehl = "DOI_10_1126_sciadv_aba1981";
const arora = "DOI_10_5194_bg_17_4173_2020";
const haywood = "DOI_10_5194_cp_16_2095_2020";
const macdougall = "DOI_10_5194_bg_17_2987_2020";
const oneill = "DOI_10_5194_gmd_9_3461_2016";
const vanVuuren = "DOI_10_5194_gmd_19_2627_2026";
const smith = "DOI_10_5194_gmd_17_8569_2024";
const fairData = "DOI_10_5281_zenodo_20713982";
const ceda = "DOI_10_5285_98af2184e13e4b91893ab72f301790db";
const atlas = "DOI_10_1017_9781009157896_021";
const atlasPaper = "DOI_10_1038_s41597_022_01739_y";
const regions = "DOI_10_5194_essd_12_2959_2020";
const holtanova = "DOI_10_3389_feart_2022_1018661";
const degrees = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

type FigureFile = { href: string; label: string };
type FigureProps = { id: string; file: string; height: number; alt: string; files?: FigureFile[]; children: ReactNode };

const figureFiles: FigureFile[] = [
  { href: `${media}/data.json`, label: "data" },
  { href: `${media}/graf.py`, label: "skript" },
];

function Figure({ id, file, height, alt, files = figureFiles, children }: FigureProps) {
  return (
    <ProjectionStudyFigure id={id} src={`${media}/${file}.svg`} height={height} alt={alt} files={files}>
      {children}
    </ProjectionStudyFigure>
  );
}

function ScenarioTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>Pět scénářů, pro které projekce vznikly, a jejich hlavní předpoklad o emisích CO₂</caption>
        <thead>
          <tr><th scope="col">Název v článku</th><th scope="col">Označení</th><th scope="col">Předpokládané emise CO₂</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">velmi nízké emise</th><td>SSP1-1.9</td><td rowSpan={2}>Klesají na čistou nulu kolem roku 2050 nebo po něm. Potom lidé z ovzduší odebírají více CO₂, než do něj vypouštějí.</td></tr>
          <tr><th scope="row">nízké emise</th><td>SSP1-2.6</td></tr>
          <tr><th scope="row">střední emise</th><td>SSP2-4.5</td><td>Zůstávají do poloviny století kolem dnešní úrovně.</td></tr>
          <tr><th scope="row">vysoké emise</th><td>SSP3-7.0</td><td>Do roku 2100 se oproti dnešku zhruba zdvojnásobí.</td></tr>
          <tr><th scope="row">velmi vysoké emise</th><td>SSP5-8.5</td><td>Zhruba zdvojnásobí se už do roku 2050.</td></tr>
        </tbody>
      </table>
    </div>
  );
}

function AssessedTable() {
  const periods = Object.entries(data.assessed.periods) as [string, Record<string, number[]>][];
  return (
    <details className="method-details">
      <summary>Tabulka odhadů pro tři období a pět scénářů</summary>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <caption>Oteplení ve °C oproti průměru let 1850–1900. V závorce je velmi pravděpodobné rozpětí.</caption>
          <thead>
            <tr><th scope="col">Emise</th>{periods.map(([period]) => <th key={period} scope="col">{period.replace("-", "–")}</th>)}</tr>
          </thead>
          <tbody>
            {Object.entries(data.scenarios).map(([id, name]) => (
              <tr key={id}>
                <th scope="row">{name}<small>{id}</small></th>
                {periods.map(([period, values]) => (
                  <td key={period}>{degrees.format(values[id][0])}<small>({degrees.format(values[id][1])}–{degrees.format(values[id][2])})</small></td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Hodnoty jsou dvacetileté průměry. Tabulka přepisuje tabulku SPM.1 zprávy IPCC, stejná čísla uvádí tabulka
        4.5 její čtvrté kapitoly <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, tab. 4.5)</SourceLink>.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Odhady oteplení v letech 2081–2100 při velmi vysokých emisích (SSP5-8.5), jak je studie zveřejnily</caption>
      <thead>
        <tr>
          <th scope="col">Studie</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Postup</th>
          <th scope="col">Výchozí období</th>
          <th scope="col">Co rozpětí vyjadřuje</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Tebaldi a kol. 2021<small>39 modelů CMIP6</small></th>
          <td>3,99 °C (2,40 až 5,57)</td>
          <td>Průměr modelů bez zúžení, jeden běh každého modelu</td>
          <td>1995–2014</td>
          <td>Prostředních 90 % výpočtů (5. až 95. percentil), spočtených jako 1,64násobek směrodatné odchylky mezi modely</td>
        </tr>
        <tr>
          <th scope="row">Liang a kol. 2020<small>30 modelů CMIP6</small></th>
          <td>3,82 °C (2,72 až 4,77), bez vážení 3,90 °C (2,48 až 5,34)</td>
          <td>Modely vážené podle shody s naměřeným trendem 1970–2014 a podle vzájemné podobnosti</td>
          <td>1995–2014</td>
          <td>Prostředních 90 % váženého souboru (5. až 95. percentil)</td>
        </tr>
        <tr>
          <th scope="row">Tokarska a kol. 2020<small>modely CMIP6 se scénáři</small></th>
          <td>2,26 až 4,60 °C, medián o 14 % nižší než bez zúžení</td>
          <td>Vztah mezi trendem 1981–2017 a budoucím oteplením, do kterého se dosadí naměřený trend</td>
          <td>1995–2014</td>
          <td>Prostředních 90 % odhadů (5. až 95. percentil)</td>
        </tr>
        <tr>
          <th scope="row">Brunner a kol. 2020<small>33 modelů CMIP6, 129 běhů</small></th>
          <td>3,7 °C (3,1 až 4,6), bez vážení průměr 4,1 °C</td>
          <td>Modely vážené podle pěti ukazatelů shody s měřením 1980–2014 a podle nezávislosti</td>
          <td>1995–2014</td>
          <td>Prostřední dvě třetiny výpočtů (66 %), pravděpodobné rozpětí</td>
        </tr>
        <tr>
          <th scope="row">Ribes a kol. 2021<small>22 modelů CMIP6</small></th>
          <td>Pro rok 2100: 4,9 ± 1,1 °C, bez zúžení 5,4 ± 1,9 °C</td>
          <td>Celý naměřený průběh teploty 1850–2019 zužuje rozdělení odezvy modelů</td>
          <td>1850–1900</td>
          <td>Za znaménkem ± je vzdálenost k mezím prostředních 90 % (5. až 95. percentil) odezvy na vnější vlivy, bez přirozeného kolísání</td>
        </tr>
        <tr>
          <th scope="row">IPCC 2021<small>hodnocení z více postupů</small></th>
          <td>4,4 °C (3,3 až 5,7), proti letům 1995–2014 3,5 °C (2,4 až 4,8)</td>
          <td>Průměr tří zúžených výsledků a výpočtu z citlivosti klimatu</td>
          <td>1850–1900</td>
          <td>Pravděpodobnost nejméně 90 % (5. až 95. percentil), velmi pravděpodobné rozpětí</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function GlobalWarmingProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odhad" className="article-prose__intro">
          V průměru let 2081–2100 vychází globální teplota u povrchu Země vyšší než v letech 1850–1900
          o 1,8 °C při nízkých emisích skleníkových plynů, o 2,7 °C při středních a o 4,4 °C při velmi vysokých.
          Tak výsledky klimatických modelů zúžené měřením souhrnně vyhodnotila šestá hodnoticí zpráva
          Mezivládního panelu pro změnu klimatu (IPCC) <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4 a tab. 4.5)</SourceLink>.
        </p>
        <p>
          U středních emisí leží výsledek s pravděpodobností nejméně 90 % mezi 2,1 a 3,5 °C. Takovým mezím říká
          zpráva velmi pravděpodobné rozpětí a v článku je dál označujeme krátce jako rozpětí. Kolem poloviny století jsou
          rozdíly mezi scénáři menší. V průměru let 2041–2060 vychází při nízkých emisích 1,7 °C a při velmi
          vysokých 2,4 °C <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink>.
        </p>
        <p>
          Odpovědí je rozmezí ze dvou důvodů. Budoucí emise nikdo nezná, a proto se počítá několik možných vývojů
          vedle sebe. A i při stejných emisích dávají klimatické modely různé teploty, protože se liší v tom, jak
          silně v nich Země na skleníkové plyny reaguje. Část oteplení přitom už zachytily teploměry. Průměr let
          2016–2025 byl podle měření o 1,26 °C vyšší než průměr let 1850–1900 <SourceLink id={forster}>(Forster a kol. 2026, oddíl 7)</SourceLink>.
        </p>
        <p>
          Výklad začíná tím, co už je naměřeno a co budoucí teplotu řídí. Potom ukazuje, jak se projekce počítá, co
          vychází pro jednotlivé scénáře a období a co z toho plyne pro střední Evropu. Závěrečné oddíly porovnávají
          modely s měřením, staví vedle sebe výsledky jednotlivých studií a shrnují, nakolik se na odpověď dá
          spolehnout.
        </p>

        <h2 id="vychozi-stav">Země je už o 1,26 °C teplejší než v letech 1850–1900</h2>
        <p>
          Globální teplota u povrchu se určuje z měření teploty vzduchu nad pevninou a teploty vody při hladině
          oceánů. Jak z jednotlivých stanic, lodí a bójí vzniká jedno číslo pro celou planetu, vysvětluje
          oddíl <a className="text-link" href={`${observation}#globalni-vypocet`}>o výpočtu globálního
          průměru</a> v našem článku o pozorování. V průměru let 2016–2025 byla tato teplota o 1,26 °C vyšší
          než v letech 1850–1900. Téměř celou tuto změnu, 1,24 °C, způsobil podle téže práce člověk <SourceLink id={forster}>(Forster a kol. 2026, oddíly 7 a 8, tab. 6)</SourceLink>.
        </p>
        <p>
          Jednotlivé roky se od desetiletého průměru znatelně liší. Rok 2024 byl oproti letům 1850–1900 teplejší
          o 1,51 °C a rok 2025 o 1,39 °C. Přirozené kolísání klimatu podle zprávy IPCC vychyluje teplotu jednoho
          roku zhruba o čtvrt stupně na obě strany <SourceLink id={forster}>(Forster a kol. 2026, oddíl 7)</SourceLink> <SourceLink id={spm}>(IPCC 2021, B.1.4 a pozn. 29)</SourceLink>.
        </p>
        <p>
          Odpovídají tomu velké soubory výpočtů, ve kterých týž model
          počítá stejné období mnohokrát s nepatrně odlišným začátkem. Teploty jednoho roku v nich zaujímají pásmo
          široké přibližně 0,4 až 0,6 °C. Projekce se proto uvádějí jako průměry za dvacet let, ve
          kterých se teplejší a chladnější roky navzájem vyrovnají. Jeden rok nad určitou hranicí tak ještě
          neznamená, že této úrovně oteplení dosáhl dlouhodobý průměr <SourceLink id={forster}>(Forster a kol. 2026, oddíl 7)</SourceLink> <SourceLink id={spm}>(IPCC 2021, B.1.4 a pozn. 29)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, rámeček 4.1)</SourceLink>.
        </p>
        <p>
          Všechna čísla v tomto článku jsou ve stupních Celsia a vyjadřují změnu oproti průměru let 1850–1900.
          Je to nejstarší období, ze kterého existují dostatečně úplná měření z celého světa, a zpráva IPCC je
          používá jako přiblížení stavu před průmyslovou érou. Modely počítají teplotu vzduchu u povrchu také nad
          oceánem, kdežto měření tam používají teplotu vody. Změny obou veličin se podle hodnocení IPCC liší
          nejvýše o desetinu a zpráva je uvádí pod společným názvem globální povrchová
          teplota <SourceLink id={spm}>(IPCC 2021, pozn. 8 a 9)</SourceLink>.
        </p>
        <p>
          Oteplování v posledních letech nezpomaluje. Desetiletí 2016–2025 bylo o 0,32 °C teplejší než desetiletí
          před ním. Oteplení způsobené člověkem rostlo v témže období tempem 0,27 °C za deset
          let <SourceLink id={forster}>(Forster a kol. 2026, oddíly 7 a 8, tab. 7)</SourceLink>.
        </p>

        <h2 id="co-ridi">Oteplení určuje součet vypuštěného CO₂ a citlivost klimatu</h2>
        <p>
          Teplota roste přibližně úměrně tomu, kolik oxidu uhličitého (CO₂) lidstvo celkem vypustilo. Zpráva IPCC
          tento vztah hodnotí jako téměř lineární. Každých tisíc miliard tun CO₂ podle ní zvýší globální teplotu
          nejspíše o 0,45 °C, s pravděpodobným rozpětím 0,27 až 0,63 °C <SourceLink id={spm}>(IPCC 2021, D.1.1)</SourceLink>.
        </p>
        <p>
          Podobně to vychází přímo v modelech, které
          počítají i koloběh uhlíku. Průměr jedenácti z nich odpovídá po našem přepočtu z uhlíku na CO₂ zhruba
          0,48 °C. Proč vyšší koncentrace CO₂ povrch
          otepluje, vysvětluje oddíl <a className="text-link" href={`${mechanism}#lidske-pusobeni-princip`}>o lidském
          působení na energetickou bilanci Země</a>. <SourceLink id={spm}>(IPCC 2021, D.1.1)</SourceLink> <SourceLink id={arora}>(Arora a kol. 2020, oddíl 4.5 a tab. 4)</SourceLink>
        </p>
        <p>
          Záleží na součtu emisí, protože teplota po jejich zastavení zůstává zhruba tam, kam vystoupila. Ukázal
          to pokus, ve kterém osmnáct modelů nechalo růst koncentraci CO₂ a potom emise naráz zastavilo. Po
          padesáti letech se teplota v jednotlivých modelech lišila od hodnoty při zastavení o −0,36 až +0,29 °C
          a prostřední model dával −0,05 °C. Oceán a pevnina totiž dál odebírají CO₂ z ovzduší, což povrch
          ochlazuje, a oceán zároveň pojímá stále méně tepla, což jej otepluje. Oba vlivy se přibližně vyrovnají.
          Dokud emise CO₂ neklesnou na nulu, jejich součet roste a teplota s ním. Příbuzné otázce se věnuje
          projekce <a className="text-link" href="/projekce/teplota-po-zastaveni-emisi-co2/">teploty po zastavení
          emisí CO₂</a>. <SourceLink id={macdougall}>(MacDougall a kol. 2020, abstrakt a tab. 5)</SourceLink> <SourceLink id={spm}>(IPCC 2021, D.1)</SourceLink>
        </p>
        <p>
          Jak silně Země na dané množství skleníkových plynů zareaguje, popisují dvě veličiny. Rovnovážná citlivost
          klimatu říká, o kolik by se povrch nakonec oteplil, kdyby se koncentrace CO₂ zdvojnásobila a klima se
          ustálilo. Přechodná odezva klimatu udává oteplení v okamžiku zdvojnásobení, pokud koncentrace
          postupně roste. V 37 modelech nynější generace vychází rovnovážná citlivost od 1,8 do 5,6 °C
          a přechodná odezva od 1,3 do 3,0 °C <SourceLink id={meehl}>(Meehl a kol. 2020, úvod a tab. 2)</SourceLink>.
        </p>
        <p>
          Tak široké rozpětí citlivosti je největší ze všech generací modelů od 90. let. Autoři srovnání
          nenašli jedinou vlastnost, které by je šlo přičíst. Nejspíše k němu přispívá to, jak modely počítají
          oblaka a jejich vzájemné působení s aerosoly, tedy s drobnými částicemi ve vzduchu. Když při oteplení
          ubývá nízké oblačnosti mimo tropy, odráží Země méně slunečního světla a oteplení zesiluje. Autoři
          zároveň upozorňují, že rozpětí výsledků modelů nelze číst jako odhad nejistoty. Může být příliš široké
          kvůli nerealistickým modelům i příliš úzké, pokud všem modelům chybí stejný
          děj <SourceLink id={meehl}>(Meehl a kol. 2020, oddíly Results a Discussion)</SourceLink>.
        </p>
        <p>
          Výsledek projekce tedy závisí na dvou věcech. Scénář určuje, kolik skleníkových plynů se do ovzduší
          dostane, a citlivost modelu určuje, jak silně na ně teplota odpoví. První vede k rozdílům mezi scénáři,
          druhá k rozpětí uvnitř každého z nich.
        </p>

        <h2 id="pet-scenaru">Výpočet začíná pěti scénáři budoucích emisí</h2>
        <p>
          Zadáním výpočtu je scénář, tedy jeden možný vývoj emisí skleníkových plynů, znečištění ovzduší a využití
          půdy od roku 2015 do roku 2100. Scénáře sestavily týmy, které pracují s modely propojujícími
          hospodářství, energetiku a využití půdy. Výsledné emise sjednotily s historickými daty a předaly je
          všem skupinám, které provozují klimatické modely. Každý scénář vychází z jednoho z pěti příběhů
          o vývoji společnosti, které se označují zkratkou SSP (Shared Socioeconomic
          Pathways) <SourceLink id={oneill}>(O’Neill a kol. 2016, abstrakt a oddíly 2.3 a 3)</SourceLink>.
        </p>
        <p>
          Označení scénáře má dvě části. V názvu SSP2-4.5 znamená dvojka druhý z pěti příběhů a číslo 4.5
          přibližnou velikost radiačního působení v roce 2100. Radiační působení udává, o kolik wattů na metr
          čtvereční se vlivem změněného složení ovzduší změnil tok energie mezi Zemí a vesmírem. Čím je vyšší,
          tím víc energie Země zadržuje. Tabulka uvádí pět scénářů, pro které existují souhrnně vyhodnocené
          projekce, a názvy, pod kterými je v článku používáme <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1 a pozn. 22)</SourceLink> <SourceLink id={oneill}>(O’Neill a kol. 2016, oddíl 2.3)</SourceLink>.
        </p>
        <ScenarioTable />
        <p>
          Scénář je předpoklad, nikoli odhad toho, co nastane. Zpráva IPCC výslovně uvádí, že proveditelnost ani
          pravděpodobnost jednotlivých scénářů nehodnotí. Ani studie, která rozebírá zdroje nejistoty projekcí,
          scénářům pravděpodobnosti nepřiřazuje a dodává, že to neznamená, že jsou všechny stejně pravděpodobné.
          Každé číslo v tomto článku proto platí za podmínky, že se emise budou vyvíjet podle uvedeného
          scénáře <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1)</SourceLink> <SourceLink id={lehner}>(Lehner a kol. 2020, oddíly 1 a 2)</SourceLink>.
        </p>

        <h2 id="vypocet">Modely počítají teplotu a měření jejich rozpětí zužuje</h2>
        <p>
          Nástrojem výpočtu jsou klimatické modely zapojené do mezinárodního porovnání klimatických modelů CMIP6 (Coupled Model
          Intercomparison Project, šestá fáze). Všechny skupiny dostaly pro daný scénář stejný předepsaný vývoj
          koncentrací skleníkových plynů, aerosolů a využití půdy. Teplotu vzduchu, oceánu a pevniny pak každý
          model počítá sám. Čtyři hlavní scénáře spočítalo 33 až 39 modelů, velmi nízké emise jen 13. Srovnání
          bere z každého modelu jeden běh <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, oddíly 2 a 3.1)</SourceLink>.
        </p>
        <p>
          Ze surového výstupu vzniká číslo ve třech krocích. Z měsíčních hodnot teploty vzduchu u povrchu se
          spočítá průměr pro celou planetu. Od něj se odečte průměr téhož modelu za roky 1995–2014, což je
          posledních dvacet let, které modely počítaly podle skutečného vývoje ovzduší. Nakonec se výsledky
          modelů zprůměrují a určí se jejich rozpětí <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, oddíl 3.1)</SourceLink>.
        </p>
        <p>
          Rozpětí studie udává mezemi, pod kterými a nad kterými zůstává vždy dvacetina výsledků. Těmto mezím se
          říká pátý a devadesátý pátý percentil a leží mezi nimi prostředních 90 % výpočtů. Při středních emisích tak pro roky 2081–2100 vychází průměr modelů 2,14 °C
          s rozpětím 1,27 až 3,00 °C nad uvedeným výchozím průměrem <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, oddíl 3.1 a tab. A3)</SourceLink>.
        </p>
        <p>
          Toto rozpětí zpráva IPCC nepřevzala, protože část modelů se otepluje rychleji, než odpovídá měřením.
          Poprvé proto sestavila odhad ze dvou větví. První tvoří tři studie, které výsledky modelů zužují podle
          naměřeného oteplování. Jejich střední hodnoty a meze zpráva zprůměrovala <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4 a rámeček 4.1)</SourceLink>.
        </p>
        <p>
          Druhou větev tvoří jednoduchý
          model energetické bilance Země, který teplotu počítá z citlivosti klimatu určené z více druhů důkazů.
          Zpráva v něm použila rovnovážnou citlivost 3 °C s mezemi 2 a 5 °C a přechodnou odezvu 1,8 °C. Obě
          větve mají ve výsledku poloviční váhu <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4 a rámeček 4.1)</SourceLink> <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1)</SourceLink>.
        </p>
        <p>
          Posledním krokem je převod na výchozí období 1850–1900. K hodnotě vztažené k letům 1995–2014 se přičte
          naměřené oteplení mezi oběma obdobími, které činí 0,85 °C. Do výsledného rozpětí vstupuje také nejistota
          tohoto měření a přirozené kolísání dvacetiletých průměrů. Schéma ukazuje celý postup na středních
          emisích a na letech 2081–2100. Modře orámované kroky jsou výpočet, červeně orámované kroky do něj
          zapojují měření <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4)</SourceLink>.
        </p>
        <Figure id="schema-vypoctu" file="vypocet" height={600}
          alt="Schéma pěti kroků pro scénář středních emisí. Modely CMIP6 dávají pro roky 2081–2100 oteplení 2,0 °C s rozpětím 1,4 až 3,0 °C proti letům 1995–2014. Po zúžení měřením a citlivostí klimatu vychází 1,8 °C s rozpětím 1,2 až 2,6 °C. Po přičtení naměřených 0,85 °C je výsledkem 2,7 °C s rozpětím 2,1 až 3,5 °C oproti letům 1850–1900.">
          Cesta od zadání k výsledku pro střední emise (SSP2-4.5) a roky 2081–2100. Druhý krok uvádí průměr
          a rozpětí prostředních 90 % výpočtů modelů CMIP6 tak, jak je uvádí zpráva IPCC. Od čísel studie v textu se liší
          zaokrouhlením a výběrem modelů. Součet 1,8 a 0,85 °C dává po zaokrouhlení 2,7 °C.
          <FigureSource>
            Schéma Klimatologie.eu
          podle <SourceLink id={chapter4}>kapitoly 4 zprávy IPCC (2021), tabulek 4.2 a 4.5 a oddílu 4.3.4</SourceLink>.
          Vlastní schéma připravené s pomocí AI, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Výsledné rozpětí označuje zpráva jako velmi pravděpodobné. V jejím názvosloví to znamená, že skutečná
          hodnota v něm při daném scénáři leží s pravděpodobností nejméně 90 %. Předchozí zpráva IPCC
          označovala stejně široké rozpětí modelů jen jako pravděpodobné, což v témže názvosloví znamená nejméně
          66 %. Vyšší stupeň jistoty platí pro globální teplotu, u které se hodnocení opírá i o měření <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4 a rámeček 4.1)</SourceLink> <SourceLink id={spm}>(IPCC 2021, pozn. 4)</SourceLink>.
        </p>

        <p>
          Jak se hodnocené rozpětí liší od samotných modelů, ukazuje náš výpočet z dat Atlasu IPCC. Pro každý
          model jsme stejným postupem jako výše určili oteplení v letech 2081–2100, tentokrát přímo oproti jeho
          vlastnímu průměru let 1850–1900. V grafu je každý model jedním bodem a pod body leží rozpětí, ke kterému
          došla zpráva IPCC.
        </p>
        <Figure id="graf-modely" file="modely" height={380}
          files={[
            { href: `${media}/data.json`, label: "data" },
            { href: `${media}/atlas-modely.csv`, label: "hodnoty modelů" },
            { href: `${media}/atlas.py`, label: "skript výpočtu" },
            { href: `${media}/graf.py`, label: "skript grafu" },
          ]}
          alt="Oteplení v letech 2081–2100 oproti letům 1850–1900 v jednotlivých modelech CMIP6. Při středních emisích leží 32 modelů mezi 2,1 a 4,2 °C, hodnocené rozpětí je 2,1 až 3,5 °C. Při velmi vysokých emisích leží 31 modelů mezi 3,6 a 7,0 °C, hodnocené rozpětí je 3,3 až 5,7 °C.">
          Oteplení v letech 2081–2100 oproti průměru let 1850–1900 ve čtyřech scénářích. Každý bod je jeden běh
          jednoho modelu CMIP6, vlevo je počet modelů. Kosočtverec s úsečkou o řádek níže je nejlepší odhad
          a velmi pravděpodobné rozpětí podle zprávy IPCC. Body jsou výpočty bez zúžení měřením.
          <FigureSource>
            Výpočet a graf
          Klimatologie.eu z měsíčních dat v <SourceLink id={atlas}>Atlasu IPCC (CC BY 4.0)</SourceLink>, hodnocení
          podle <SourceLink id={spm}>tabulky SPM.1 zprávy IPCC (2021)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při středních emisích leží 32 modelů mezi 2,1 a 4,2 °C a osm z nich dává víc než horní mez hodnoceného
          rozpětí 3,5 °C. Pod dolní mezí leží jediný. Podobně to vychází v ostatních scénářích. Zúžení tedy
          hlavně odřezává nejteplejší modely. Proč je to oprávněné, ukazuje oddíl o srovnání modelů
          s měřením <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet z 32 modelů)</SourceLink> <SourceLink id={atlasPaper}>(Iturbide a kol. 2022)</SourceLink>.
        </p>

        <h2 id="co-vychazi">Na konci století vychází podle emisí 1,4 až 4,4 °C</h2>
        <p>
          Následující graf ukazuje hlavní výsledek. U každého scénáře stojí kosočtverec pro průměr let 2081–2100
          a pod ním kolečko pro průměr let 2041–2060. Úsečky vyznačují rozpětí. Svislá
          přerušovaná čára připomíná, kolik se už oteplilo podle měření.
        </p>
        <Figure id="graf" file="odhad" height={400}
          alt="Oteplení v letech 2081–2100 oproti letům 1850–1900: 1,4 °C při velmi nízkých emisích s rozpětím 1,0 až 1,8, 1,8 °C při nízkých s rozpětím 1,3 až 2,4, 2,7 °C při středních s rozpětím 2,1 až 3,5, 3,6 °C při vysokých s rozpětím 2,8 až 4,6 a 4,4 °C při velmi vysokých s rozpětím 3,3 až 5,7. V letech 2041–2060 vychází 1,6, 1,7, 2,0, 2,1 a 2,4 °C. Naměřené oteplení v letech 2016–2025 je 1,26 °C.">
          Oteplení oproti průměru let 1850–1900 podle pěti scénářů. Plný kosočtverec je nejlepší odhad pro roky
          2081–2100, prázdné kolečko pro roky 2041–2060. Úsečky ukazují velmi pravděpodobné rozpětí, ve
          kterém výsledek při daném scénáři leží s pravděpodobností nejméně 90 %. Kosočtverce a kolečka jsou výpočet zúžený měřením,
          přerušovaná čára je měření za roky 2016–2025. Barvy označují scénáře stejně jako v dalších grafech
          článku.
          <FigureSource>
            Graf Klimatologie.eu podle <SourceLink id={spm}>tabulky SPM.1 zprávy IPCC (2021)</SourceLink>
          {" "}a <SourceLink id={forster}>Forstera a kol. (2026, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Rozdíl mezi scénáři je na konci století větší než rozpětí uvnitř kteréhokoli z nich. Při velmi nízkých
          emisích vychází 1,4 °C a při velmi vysokých 4,4 °C, tedy o tři stupně víc. Rozpětí nízkých a velmi
          vysokých emisí se vůbec nepřekrývají. Zpráva IPCC k tomu uvádí, že teplota trvale o 2,5 °C nebo více
          nad úrovní let 1850–1900 byla na Zemi naposledy před více než třemi miliony let. Tomuto závěru
          přisuzuje střední míru jistoty <SourceLink id={spm}>(IPCC 2021, B.1.1 a tab. SPM.1)</SourceLink>.
        </p>
        <p>
          Jak teplé tehdy bylo, počítalo společné srovnání klimatických modelů pro část pliocénu před 3,3 až
          3,0 milionu let. Koncentrace CO₂ se tehdy blížila 400 částicím na milion. V průměru modelů byl vzduch
          u povrchu Země o 3,2 °C teplejší než před průmyslovou érou, jednotlivé modely dávají 1,7 až
          5,2 °C <SourceLink id={haywood}>(Haywood a kol. 2020, abstrakt a oddíl 1.1)</SourceLink>.
        </p>
        <p>
          Kolem poloviny století je obraz jiný. Odhady pro roky 2041–2060 leží mezi 1,6 a 2,4 °C a rozpětí
          sousedních scénářů se z velké části překrývají. Při nízkých emisích se teplota mezi polovinou a koncem
          století téměř nemění, vychází 1,7 a 1,8 °C. Při středních emisích za tu dobu přibude sedm desetin
          stupně a při velmi vysokých dva stupně. Všechny hodnoty obsahuje rozbalovací tabulka <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink>.
        </p>
        <AssessedTable />

        <h2 id="prubeh">Do roku 2040 se scénáře téměř neliší, potom se rozcházejí</h2>
        <p>
          V nejbližších dvaceti letech na volbě scénáře záleží málo. Pro průměr let 2021–2040 vychází ve čtyřech
          scénářích 1,5 °C a při velmi vysokých emisích 1,6 °C, pokaždé s rozpětím zhruba tří desetin stupně na
          obě strany. Graf ukazuje, jak se střední odhady v dalších desetiletích rozcházejí. Světlé pásy vyznačují
          rozpětí u nízkých a u velmi vysokých emisí <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink>.
        </p>
        <Figure id="graf-prubeh" file="prubeh" height={380}
          files={[
            { href: `${media}/prubeh-ipcc.csv`, label: "data křivek" },
            { href: `${media}/graf.py`, label: "skript" },
          ]}
          alt="Pět křivek oteplení od roku 2015 do roku 2099. Kolem roku 2030 leží všechny blízko 1,5 °C. Poslední bod má hodnotu 1,4 °C při velmi nízkých emisích, 1,7 °C při nízkých, 2,7 °C při středních, 3,9 °C při vysokých a 4,7 °C při velmi vysokých.">
          Průběh oteplení oproti průměru let 1850–1900 v pěti scénářích. Každá čára spojuje střední hodnoty, které datový soubor
          uvádí k jednotlivým rokům od 2015 do 2099. Světlé pásy ukazují rozpětí
          od 5. do 95. percentilu, tedy prostředních 90 % odhadů, u nízkých
          a u velmi vysokých emisí, meze ostatních scénářů jsou v datech ke stažení. Celý graf je výpočet,
          měření neobsahuje. Čísla u pravého okraje platí pro poslední bod křivky, a proto se liší od průměrů
          za roky 2081–2100.
          <FigureSource>
            Graf Klimatologie.eu podle <SourceLink id={ceda}>dat zprávy IPCC k obrázku
          SPM.8a (Fyfe a kol. 2021)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Kdy se dva scénáře od sebe oddělí, spočítalo srovnání modelů CMIP6 z průměrů modelů bez zúžení měřením.
          Za oddělení považuje rok, od kterého se dva scénáře trvale liší alespoň o desetinu stupně. Velmi vysoké
          emise se od nižších scénářů oddělují mezi lety 2027 a 2034. Střední emise se od nízkých oddělují v roce
          2039 a nízké od velmi nízkých až v roce 2042 <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, oddíl 3.1 a tab. A5)</SourceLink>.
        </p>
        <p>
          Z průběhu plyne také to, kdy dlouhodobý průměr překročí hranice 1,5 a 2 °C. Nižší z nich překročí průměr let 2021–2040 při velmi vysokých emisích velmi pravděpodobně
          a při středních a vysokých emisích pravděpodobně. Při velmi nízkých emisích se teplota ke konci století
          spíše vrátí pod 1,5 °C, a to po dočasném překročení nejvýše o desetinu stupně. Vyšší hranice by během
          století padla při vysokých a velmi vysokých emisích. Při středních emisích je její překročení krajně
          pravděpodobné, při nízkých nepravděpodobné <SourceLink id={spm}>(IPCC 2021, B.1.2 a B.1.3)</SourceLink>.
        </p>

        <h2 id="nove-drahy">Nová sada scénářů má horní okraj níž</h2>
        <p>
          Pro příští kolo srovnání modelů, označované CMIP7, vzniklo v roce 2026 sedm nových emisních drah.
          Jejich autoři považují emise scénáře velmi vysokých emisí (SSP5-8.5) už za nevěrohodné. Zdůvodňují to
          cenami obnovitelných zdrojů, nástupem klimatické politiky a nedávným vývojem emisí. Nejvyšší nová dráha
          má proto vést k menšímu radiačnímu působení. Na opačném konci jsou podle autorů mnohé nízké dráhy
          předchozí sady v rozporu se skutečným vývojem emisí v tomto desetiletí. Autoři drahám nepřisuzují
          pravděpodobnost a žádají jen, aby byly věrohodné <SourceLink id={vanVuuren}>(van Vuuren a kol. 2026, oddíly 2 a 3)</SourceLink>.
        </p>
        <p>
          Souhrnné výsledky velkých klimatických modelů pro nové dráhy jsme při poslední úpravě článku nenašli.
          K dispozici je předběžný výpočet jednoduchým modelem
          FaIR, který počítá jedinou teplotu pro celou planetu z emisí, koncentrací plynů a toku energie. Autoři
          z něj uvádějí, že teploty v roce 2100 sahají zhruba od 1,5 do téměř 3,5 °C nad úroveň let 1850–1900,
          a zdůrazňují, že konečné teploty určí až velké modely <SourceLink id={vanVuuren}>(van Vuuren a kol. 2026, oddíl 2.3)</SourceLink>.
        </p>
        <p>
          Model FaIR se nepočítá jednou, ale s mnoha kombinacemi parametrů. Soubor 841 nastavení vznikl výběrem
          z 1,6 milionu kombinací. Zůstala v něm nastavení, která vystihují naměřený průběh teploty a odpovídají
          hodnocené citlivosti klimatu, příjmu energie Zemí, působení aerosolů a koncentraci
          CO₂ <SourceLink id={smith}>(Smith a kol. 2024, oddíl 3 a tab. 6)</SourceLink>.
        </p>
        <Figure id="graf-cmip7" file="cmip7" height={380}
          files={[
            { href: `${media}/scenare-cmip7.json`, label: "data drah" },
            { href: `${media}/prubehy.py`, label: "skript výpočtu" },
            { href: `${media}/graf.py`, label: "skript grafu" },
          ]}
          alt="Sedm drah v modelu FaIR od roku 2025 do roku 2100. V roce 2100 vychází medián 3,5 °C na vysoké dráze, 3,0 °C na střední, 2,9 °C na vysoké dráze s pozdním obratem, 2,3 °C na střední dráze s poklesem, 1,9 °C na nízké, 1,7 °C na nízké dráze se zápornými emisemi a 1,6 °C na velmi nízké.">
          Oteplení oproti průměru let 1850–1900 na sedmi drahách připravených pro CMIP7. Každá čára spojuje
          mediány 841 nastavení modelu FaIR, čárkované čáry patří drahám, na kterých emise klesají později.
          Světlé pásy ukazují prostředních 90 % nastavení (5. až 95. percentil) u velmi nízké a u vysoké dráhy. Celý
          graf je výpočet. Čísla vpravo platí pro rok 2100, nikoli pro dvacetiletý průměr, a dráhy se liší od
          pěti scénářů z předchozích grafů.
          <FigureSource>
            Výpočet a graf Klimatologie.eu
          z <SourceLink id={fairData}>výstupů modelu FaIR zveřejněných k návrhu drah (Sanderson a kol. 2026, vydání 1.1.1)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Ze zveřejněných výstupů jsme pro každou dráhu spočítali medián a rozpětí všech nastavení. Na nejvyšší
          dráze vychází v roce 2100 medián 3,5 °C s rozpětím 2,5 až 4,7 °C. Autoři u dat upozorňují, že jsou jen
          orientační a slouží k ilustraci. Pro výzkum odkazují na konečné podoby drah <SourceLink id={fairData}>(Sanderson a kol. 2026, vlastní výpočet z 841 nastavení)</SourceLink>.
        </p>
        <p>
          Na dráze, která sleduje vysoké emise a ve druhé polovině století je prudce sníží, vrcholí medián kolem roku 2082
          na 3,0 °C a do konce století klesne na 2,9 °C. Na nejnižší dráze dosahuje medián vrcholu 1,8 °C
          kolem poloviny století. Tato čísla nelze přímo srovnávat s tabulkou IPCC, protože pocházejí z jiného
          nástroje a platí pro jediný rok <SourceLink id={fairData}>(Sanderson a kol. 2026, vlastní výpočet z 841 nastavení)</SourceLink>.
        </p>

        <h2 id="cesko">Střední Evropa se v modelech otepluje asi o třetinu víc než svět</h2>
        <p>
          Globální průměr zahrnuje oceány, které se oteplují pomaleji než pevnina. V letech 2016–2025 byla
          pevnina oproti výchozímu období teplejší o 1,81 °C a hladina oceánů o 1,03 °C. Podobný rozdíl dávají
          modely pro budoucnost. Při středních emisích vychází pro konec století nad pevninou oteplení 2,85 °C
          proti letům 1995–2014, tedy asi o třetinu větší než globální průměr týchž modelů bez zúžení
          měřením <SourceLink id={forster}>(Forster a kol. 2026, oddíl 7)</SourceLink> <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, tab. A3)</SourceLink>.
        </p>
        <p>
          Změny teploty přímo pro Česko porovnala v modelech CMIP5 a CMIP6 česká studie. Oteplení v ní vyšlo ve všech
          měsících, ve většině případů větší v létě a na podzim než v zimě a na jaře <SourceLink id={holtanova}>(Holtanová a kol. 2022, oddíl výsledků a obr. 4)</SourceLink>. Odhad
          pro Česko oproti letům 1850–1900 uvádí naše <a className="text-link" href="/projekce/otepleni-evropy/#cesko">projekce oteplení
          Evropy</a>. Zde ukazujeme, co dávají samotné modely CMIP6 pro oblast západní a střední Evropy, do které
          Česko patří. Oblast patří mezi referenční oblasti pracovní skupiny I IPCC
          a Atlas IPCC pro ni zveřejňuje měsíční teploty jednotlivých modelů. Použili jsme jeden běh
          každého modelu a stejný postup jako u globální teploty. Evropským oblastem se podrobněji věnuje
          projekce <a className="text-link" href="/projekce/otepleni-evropy/">oteplení
          Evropy</a>. <SourceLink id={regions}>(Iturbide a kol. 2020, oddíl 3)</SourceLink> <SourceLink id={atlasPaper}>(Iturbide a kol. 2022)</SourceLink> <SourceLink id={atlas}>(Atlas IPCC, data CMIP6)</SourceLink>
        </p>
        <Figure id="graf-evropa" file="evropa" height={380}
          files={[
            { href: `${media}/atlas-modely.csv`, label: "hodnoty modelů" },
            { href: `${media}/atlas.py`, label: "skript výpočtu" },
            { href: `${media}/graf.py`, label: "skript grafu" },
          ]}
          alt="Oteplení v letech 2081–2100 oproti letům 1850–1900 v modelech CMIP6. Medián pro západní a střední Evropu je 2,3 °C při nízkých emisích, 3,4 °C při středních, 4,8 °C při vysokých a 6,1 °C při velmi vysokých. Medián pro celý svět v týchž modelech je 2,0, 3,0, 4,0 a 4,7 °C.">
          Oteplení v letech 2081–2100 oproti průměru let 1850–1900 v modelech CMIP6. Kosočtverec je medián modelů
          pro západní a střední Evropu, kolečko o řádek níže medián týchž modelů pro celý svět. Úsečky sahají od
          nejnižšího po nejvyšší model. Vlevo je počet modelů, z každého vstupuje jeden běh. Graf ukazuje výpočty
          bez zúžení měřením.
          <FigureSource>
            Výpočet a graf Klimatologie.eu z měsíčních dat
          v <SourceLink id={atlas}>Atlasu IPCC (CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při středních emisích vychází pro západní a střední Evropu medián modelů na 3,4 °C, zatímco pro celý
          svět dávají tytéž modely 3,0 °C. Poměr oteplení
          oblasti k oteplení světa má ve všech čtyřech scénářích medián kolem 1,3. Výsledek má dvě omezení. Oblast
          je mnohem větší než Česko a zahrnuje i pobřeží Atlantiku. A jde o modely bez zúžení měřením, které pro
          svět dávají vyšší oteplení než hodnocení IPCC, tedy 3,0 místo 2,7 °C <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet z 28 až 32 modelů)</SourceLink> <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink>.
        </p>

        <h2 id="srovnani-s-merenim">Část modelů se v posledních desetiletích oteplovala rychleji než Země</h2>
        <p>
          Projekci lze zkoušet na období, které už známe z měření. Vhodná jsou desetiletí po roce 1980. Od té doby
          se ochlazující vliv aerosolů měnil jen málo, takže tempo oteplování určovaly hlavně skleníkové plyny,
          stejně jako v budoucnosti. V letech 1981–2017 se Země podle průměru dvou zpracování měření oteplovala
          přibližně o 0,19 °C za desetiletí <SourceLink id={tokarska}>(Tokarska a kol. 2020, oddíl Results a Materials and Methods)</SourceLink>.
        </p>
        <p>
          Stejné tempo jsme spočítali ve 32 modelech, pro které jsme výše určili oteplení na konci století. Graf
          vynáší pro každý model tempo oteplování v letech 1981–2017 na vodorovné ose a oteplení v letech
          2081–2100 při středních emisích na svislé ose. Svislá přerušovaná čára je naměřené tempo. Šedý pás kolem
          ní má šířku dvou směrodatných odchylek na každou stranu. Směrodatná odchylka zde vyjadřuje, o kolik se
          trend za takto dlouhé období běžně liší jen vlivem přirozeného kolísání, a studie ji odhaduje na
          0,035 °C za desetiletí <SourceLink id={tokarska}>(Tokarska a kol. 2020, oddíl Materials and Methods)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="trend" height={380}
          files={[
            { href: `${media}/data.json`, label: "data" },
            { href: `${media}/modely-ssp245.csv`, label: "hodnoty modelů" },
            { href: `${media}/graf.py`, label: "skript" },
          ]}
          alt="Bodový graf 32 modelů. Tempo oteplování v letech 1981–2017 sahá v modelech od 0,16 do 0,42 °C za desetiletí, naměřené tempo je 0,19 °C za desetiletí. Modely s rychlejším oteplováním v tomto období dávají většinou vyšší oteplení v letech 2081–2100, které sahá od 2,1 do 4,2 °C.">
          Tempo oteplování v letech 1981–2017 a oteplení v letech 2081–2100 při středních emisích (SSP2-4.5)
          oproti průměru let 1850–1900. Každý bod je jeden běh jednoho modelu CMIP6. Přerušovaná čára je měření,
          šedý pás jeho okolí o šířce dvou směrodatných odchylek přirozeného kolísání. Body jsou výpočet. Modely
          počítají teplotu vzduchu nad pevninou i oceánem, kdežto měření spojují teplotu vzduchu nad pevninou
          s teplotou vody. Studie tento rozdíl u trendu vyčísluje na 0,014 °C za desetiletí.
          <FigureSource>
            Výpočet a graf
          Klimatologie.eu z dat <SourceLink id={atlas}>Atlasu IPCC (CC BY 4.0)</SourceLink>, naměřené tempo
          podle <SourceLink id={tokarska}>Tokarské a kol. (2020)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          V našem výpočtu se modely oteplovaly tempem od 0,16 do 0,42 °C za desetiletí s mediánem 0,25 °C.
          Třináct z 32 modelů leží nad horním okrajem šedého pásu a žádný pod dolním. Když k naměřenému tempu
          přičteme opravu na rozdílný způsob určení teploty, kterou uvádí popisek grafu, zůstává nad pásem
          dvanáct modelů <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet z 32 modelů)</SourceLink> <SourceLink id={tokarska}>(Tokarska a kol. 2020, oddíl Materials and Methods)</SourceLink>.
        </p>
        <p>
          Rychlejší modely zároveň
          většinou dávají vyšší oteplení na konci století. Korelační koeficient, který měří těsnost takového
          vztahu, vychází 0,59. Hodnota 1 by znamenala, že body leží přesně na přímce, hodnota 0 žádný vztah. Počítali jsme s jediným během každého modelu, ve
          kterém se na trendu podílí i přirozené kolísání <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet z 32 modelů)</SourceLink>.
        </p>
        <p>
          Studie, které pracují s průměry více běhů každého modelu, nacházejí vztah těsnější. Pro velmi vysoké
          emise a konec století udává jedna z nich korelaci 0,86. Sedm z deseti modelů s rovnovážnou citlivostí
          nad 4,5 °C má podle ní nedávné oteplování mimo pás dvou směrodatných odchylek kolem měření. Jiná studie
          zjistila, že tři modely se v letech 1970–2014 oteplovaly průkazně rychleji než měření. Modely
          s největším budoucím oteplením tedy zpravidla nejhůře vystihují dosavadní
          trend <SourceLink id={tokarska}>(Tokarska a kol. 2020, oddíl Results)</SourceLink> <SourceLink id={liang}>(Liang a kol. 2020, oddíl 3)</SourceLink> <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, oddíl 3.1)</SourceLink>.
        </p>
        <p>
          Na tomto vztahu stojí zúžení rozpětí. Když se do něj dosadí naměřené tempo, vyjde oteplení, které je
          s měřením slučitelné. Medián pro velmi vysoké emise a konec století tím klesá o 14 % oproti modelům bez
          zúžení. Pro hlavní odpověď z toho plyne, že horní část rozpětí samotných modelů je méně věrohodná než
          jeho střed. Souhrnný obraz přitom není špatný. Průměr modelů CMIP6 se podle zprávy IPCC po většinu
          období měření neliší od naměřené teploty o více než 0,2 °C <SourceLink id={tokarska}>(Tokarska a kol. 2020, oddíl Discussion)</SourceLink> <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1)</SourceLink>.
        </p>
        <p>
          Samotný postup zúžení autoři zkoušeli na modelech. Jeden model prohlásili za skutečnost, z jeho
          minulosti zúžili ostatní a výsledek porovnali s jeho budoucností. V jedné studii takto zúžené rozpětí
          pro konec století vyšlo o čtvrtinu užší a přitom zůstalo spolehlivé. V jiné obsahoval interval, který
          má pokrýt 90 % případů, skutečnou hodnotu v 86 až 91 % případů <SourceLink id={liang}>(Liang a kol. 2020, oddíly 2 až 4)</SourceLink> <SourceLink id={ribes}>(Ribes a kol. 2021, oddíl Results)</SourceLink>. Zkouška
          ale probíhá jen uvnitř souboru modelů. Předpoklad, že model s věrnou minulostí má věrnou i budoucnost,
          proto pro skutečnou Zemi nedokazuje.
        </p>

        <h2 id="rozdily-studii">Studie se shodují na nižším horním okraji a liší se v dolním</h2>
        <p>
          Hlavní čísla se opírají o několik původních prací, které modely CMIP6 zužují různými postupy. Graf je
          staví vedle sebe pro nízké a pro velmi vysoké emise. Tenké úsečky s kolečkem patří modelům bez zúžení,
          silné úsečky s kosočtvercem výsledkům po zúžení měřením. Dole je pro srovnání hodnocení IPCC. Studie
          udávají změnu proti letům 1995–2014, a proto jsme k jejich hodnotám přičetli naměřených 0,85 °C.
        </p>
        <Figure id="graf-studie" file="studie" height={440}
          alt="Oteplení v letech 2081–2100 oproti letům 1850–1900 podle studií. Při velmi vysokých emisích dávají modely bez zúžení rozpětí 3,3 až 6,4 °C, vážené modely 3,6 až 5,6 °C, zúžení naměřeným trendem 3,1 až 5,5 °C a hodnocení IPCC 4,4 °C s rozpětím 3,3 až 5,7 °C. Při nízkých emisích dávají modely bez zúžení 1,3 až 2,9 °C, vážené modely 1,4 až 2,5 °C a hodnocení IPCC 1,8 °C s rozpětím 1,3 až 2,4 °C.">
          Oteplení v letech 2081–2100 oproti průměru let 1850–1900 podle jednotlivých studií. Všechny úsečky
          ukazují prostředních 90 % výsledků, tedy rozpětí mezi 5. a 95. percentilem. Hodnoty studií jsme převedli z výchozího období 1995–2014
          přičtením 0,85 °C. Jejich rozpětí proto na rozdíl od hodnocení IPCC nezahrnují nejistotu dosavadního
          oteplení. U zúžení naměřeným trendem studie v textu udává jen meze. Všechny hodnoty jsou výpočty.
          <FigureSource>
            Graf
          Klimatologie.eu podle čísel z prací <SourceLink id={tebaldi}>Tebaldi a kol. (2021, CC BY 4.0)</SourceLink>,
          {" "}<SourceLink id={liang}>Liang a kol. (2020)</SourceLink>, <SourceLink id={tokarska}>Tokarska a kol. (2020)</SourceLink>
          {" "}a <SourceLink id={spm}>tabulky SPM.1 zprávy IPCC (2021)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Všechny postupy snižují horní okraj rozpětí. Při velmi vysokých emisích klesá horní mez (95. percentil) vážením
          modelů z 5,34 na 4,77 °C nad průměrem let 1995–2014, zatímco dolní mez stoupá méně, z 2,48 na
          2,72 °C. Další dvě
          studie nelze do grafu vynést, protože udávají jiný druh rozpětí nebo hodnotu pro jediný rok. Uvádí je
          proto tabulka, ve které jsou výsledky tak, jak je studie zveřejnily <SourceLink id={liang}>(Liang a kol. 2020, oddíly 3 a 4)</SourceLink>.
        </p>
        <StudyTable />
        <p>
          Shodu těchto prací nelze brát jako nezávislé potvrzení. Všechny vycházejí z modelů CMIP6 a z naměřeného
          průběhu globální teploty. Liší se výběrem modelů, zpracováním měření a způsobem zúžení. Jedna používá
          trend od roku 1970, druhá od roku 1981, třetí celý záznam od roku 1850 a čtvrtá vedle trendu teploty
          také rozložení teploty a tlaku vzduchu na mapě. Odlišným postupem je druhá větev hodnocení IPCC, která
          vychází z citlivosti klimatu určené z více druhů důkazů <SourceLink id={chapter4}>(Lee a kol. 2021, rámeček 4.1 a oddíl 4.3.4)</SourceLink> <SourceLink id={brunner}>(Brunner a kol. 2020, oddíl 2)</SourceLink>.
        </p>
        <p>
          Studie se rozcházejí v dolním okraji. Práce, která používá celý záznam od roku 1850, vylučuje
          nejen nejcitlivější, ale i nejméně citlivé modely. Pro přechodnou odezvu klimatu udává rozpětí 1,33 až
          2,36 °C, kdežto zúžení trendem z posledních desetiletí dává 0,90 až 2,27 °C. Autoři to vysvětlují
          domněnkou, že delší záznam pomáhá vyloučit nízké hodnoty. Sami přitom uvádějí, že jejich výchozí
          rozdělení nemusí pokrývat celou nejistotu, protože vychází z malého počtu modelů, které nejsou navzájem
          nezávislé <SourceLink id={ribes}>(Ribes a kol. 2021, oddíl Discussion)</SourceLink>.
        </p>
        <p>
          Druhý rozdíl se týká síly zúžení. Postup s pěti ukazateli zužuje pravděpodobné rozpětí pro velmi
          vysoké emise na konci století jen o 13 %. Jeho autoři záměrně nespoléhají na samotný trend, protože
          ten nejvíc podléhá přirozenému kolísání. Pro odpověď článku z toho plyne dvojí míra jistoty. Že nejvyšší
          hodnoty modelů jsou málo věrohodné, vychází ze všech postupů. Kde přesně leží dolní okraj, závisí na
          zvoleném postupu. Hodnocení IPCC proto tři zúžené výsledky zprůměrovalo <SourceLink id={brunner}>(Brunner a kol. 2020, abstrakt a oddíl 2)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Spolehlivost projekce určují tři vlivy, jejichž váha se v čase mění. V nejbližších letech se na
          desetiletých průměrech nejvíc projevuje přirozené kolísání. V první polovině století převažují rozdíly
          mezi modely a zhruba od poloviny století rozhoduje scénář emisí. V modelech CMIP6, o které se článek
          opírá, převáží scénář později, podle našeho odečtu z grafu studie až kolem roku 2065. Rozpětí u jednoho scénáře určuje hlavně
          nejistota citlivosti klimatu. Hodnocení navíc předpokládá, že v tomto století nenastane velká sopečná
          erupce. Alespoň jednu takovou erupci přitom zpráva IPCC pokládá za pravděpodobnou. Povrch by na několik
          let ochladila. Oteplení nad horní mezí velmi pravděpodobného rozpětí je podle zprávy IPCC krajně
          nepravděpodobné, nelze je však vyloučit <SourceLink id={lehner}>(Lehner a kol. 2020, oddíl 3.1 a obr. 1i)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, shrnutí kapitoly)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Emise.</strong> Scénáře nemají přiřazenou pravděpodobnost a rozdíl mezi nimi je na konci
            století největším zdrojem rozptylu. Autoři nové sady drah považují emise scénáře velmi vysokých emisí
            za nevěrohodné. Hodnotu 4,4 °C je proto třeba číst jako výsledek za podmínky, nikoli jako očekávaný
            vývoj <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1)</SourceLink> <SourceLink id={vanVuuren}>(van Vuuren a kol. 2026, oddíl 2)</SourceLink>.
          </p>
          <p>
            <strong>Rozdíly mezi modely.</strong> V mapách desetileté teploty připadá na rozdíly mezi modely
            CMIP6 v průměru 65 % celkové nejistoty ve čtvrtém desetiletí po výchozím období 1995–2014
            a 45 % v osmém desetiletí. Na scénář připadá v týchž desetiletích 26 a 54 %. Podíly platí pro průměr
            z jednotlivých míst na Zemi <SourceLink id={lehner}>(Lehner a kol. 2020, oddíl 3.2)</SourceLink>.
          </p>
          <p>
            <strong>Přirozené kolísání.</strong> Teplotu jednoho roku vychyluje zhruba o 0,25 °C na obě strany.
            U dvacetiletého průměru je celé rozpětí široké jen asi 0,15 °C. Projekce proto neříká, jak teplý bude konkrétní
            rok <SourceLink id={spm}>(IPCC 2021, pozn. 29)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4)</SourceLink>.
          </p>
          <p>
            <strong>Zúžení měřením.</strong> Postupy předpokládají, že model s věrnou minulostí má věrnou
            i budoucnost. Autoři jedné ze studií upozorňují, že nejistotu historických emisí aerosolů soubory modelů
            nepokrývají. Naměřený trend
            je navíc jen jednou z možných veličin. Autoři jmenují jako další obsah tepla
            v oceánu <SourceLink id={tokarska}>(Tokarska a kol. 2020, oddíl Discussion)</SourceLink> <SourceLink id={ribes}>(Ribes a kol. 2021, oddíl Discussion)</SourceLink> <SourceLink id={liang}>(Liang a kol. 2020, oddíl 4)</SourceLink>.
          </p>
          <p>
            <strong>Výchozí období.</strong> Naměřené oteplení mezi obdobími 1850–1900 a 1995–2014 činí 0,85 °C
            s rozpětím 0,67 až 0,98 °C. Tato nejistota vstupuje do hodnocení IPCC. V našem převodu výsledků
            jednotlivých studií zahrnuta není <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4)</SourceLink>.
          </p>
          <p>
            <strong>Koloběh uhlíku.</strong> Modely dostaly předepsané koncentrace CO₂, takže samy nepočítaly,
            kolik vypuštěného uhlíku pojme oceán a pevnina. Zpráva IPCC podle výpočtů pro velmi vysoké emise hodnotí
            nejistotu koloběhu uhlíku jako příliš malou na to, aby odhad změnila. Výpočet modelem FaIR, který vychází z emisí, dává při nízkých
            scénářích širší rozpětí než hodnocení IPCC a jeho autoři to přičítají mimo jiné právě nejistotě
            koloběhu uhlíku <SourceLink id={chapter4}>(Lee a kol. 2021, shrnutí kapitoly)</SourceLink> <SourceLink id={smith}>(Smith a kol. 2024, oddíl 4)</SourceLink>.
          </p>
          <p>
            <strong>Vlastní výpočty.</strong> Výpočty pro střední Evropu a pro tempo oteplování vycházejí
            z jednoho běhu 28 až 32 modelů bez zúžení měřením. Rozpětí mezi nejnižším a nejvyšším modelem není
            pravděpodobnostní interval <SourceLink id={atlas}>(Atlas IPCC, data CMIP6)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Ze souborů lze znovu nakreslit všechny grafy článku a zopakovat naše výpočty z dat Atlasu IPCC a modelu FaIR.</p>
          <FileList files={[
            { href: `${media}/data.json`, label: "čísla ze studií s původem každé hodnoty" },
            { href: `${media}/prubeh-ipcc.csv`, label: "pět křivek oteplení včetně mezí rozpětí" },
            { href: `${media}/atlas-modely.csv`, label: "oteplení v jednotlivých modelech" },
            { href: `${media}/modely-ssp245.csv`, label: "roční teploty 32 modelů při středních emisích" },
            { href: `${media}/scenare-cmip7.json`, label: "roční hodnoty sedmi nových drah" },
            { href: `${media}/atlas.py`, label: "skript, který počítá oteplení v jednotlivých modelech" },
            { href: `${media}/prubehy.py`, label: "skript, který připravuje průběhy v čase" },
            { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
          ]} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V průměru let 2081–2100 vychází globální teplota oproti letům 1850–1900 vyšší o 1,8 °C při nízkých
            emisích, o 2,7 °C při středních a o 4,4 °C při velmi vysokých <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink>.
          </p>
          <p>
            U středních emisí leží výsledek s pravděpodobností nejméně 90 % mezi 2,1 a 3,5 °C. V letech 2041–2060 vychází při
            nízkých emisích 1,7 °C a při velmi vysokých 2,4 °C <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink>.
          </p>
          <p>
            Podle měření se do let 2016–2025 oteplilo o 1,26 °C <SourceLink id={forster}>(Forster a kol. 2026)</SourceLink>. Teplota roste se součtem vypuštěného CO₂ a po zastavení emisí zůstává v modelech zhruba na dosažené
            úrovni. Rozpětí u jednoho scénáře plyne hlavně z toho, že se modely liší citlivostí klimatu. Do roku
            2040 se scénáře téměř neliší, ve druhé polovině století o výsledku stále víc rozhoduje vývoj emisí. Scénářům
            přitom nikdo nepřisuzuje pravděpodobnost <SourceLink id={macdougall}>(MacDougall a kol. 2020)</SourceLink> <SourceLink id={meehl}>(Meehl a kol. 2020)</SourceLink> <SourceLink id={lehner}>(Lehner a kol. 2020)</SourceLink>.
          </p>
          <p>
            Nová sada emisních drah má horní okraj níž. Na její nejvyšší dráze dává předběžný výpočet jednoduchým
            modelem pro rok 2100 medián 3,5 °C. Západní a střední Evropa se v modelech bez zúžení měřením
            otepluje asi o třetinu víc než svět. Projekci pro samotné Česko jsme v otevřeném plném textu
            neověřili <SourceLink id={vanVuuren}>(van Vuuren a kol. 2026)</SourceLink> <SourceLink id={fairData}>(Sanderson a kol. 2026)</SourceLink> <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet)</SourceLink>.
          </p>
          <p>
            Část modelů se v letech 1981–2017 oteplovala rychleji než Země a právě tyto modely dávají nejvyšší
            budoucí teploty. Zúžení měřením proto snižuje horní okraj rozpětí a všechny porovnané studie se na
            tom shodují. V dolním okraji se liší. Na odpověď se dá spolehnout v tom, že při daném scénáři leží
            výsledek v uvedeném rozpětí s pravděpodobností nejméně 90 %. Který scénář nastane, projekce
            neříká <SourceLink id={tokarska}>(Tokarska a kol. 2020)</SourceLink> <SourceLink id={liang}>(Liang a kol. 2020)</SourceLink> <SourceLink id={ribes}>(Ribes a kol. 2021)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
