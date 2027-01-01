import type { ReactNode } from "react";
import values from "../../public/media/projekce/cetnost-mimoradne-horkych-dnu/hodnoty.json";
import data from "../../public/media/projekce/cetnost-mimoradne-horkych-dnu/data.json";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/cetnost-mimoradne-horkych-dnu";
const observation = "/pozorovani/vlny-veder/";
const mechanism = "/mechanismy/mechanismy-vln-veder/";
const dataset = "DOI_10_5285_93d1b84fbb144901809eaf67b35eb5c4";
const li = "DOI_10_1175_JCLI_D_19_1013_1";
const spm = "DOI_10_1017_9781009157896_001";
const chapter = "DOI_10_1017_9781009157896_013";
const kharin = "DOI_10_1002_2018EF000813";
const wehner = "DOI_10_1016_j_wace_2020_100284";
const wehnerEvaluation = "DOI_10_1016_j_wace_2020_100283";
const kim = "DOI_10_1016_j_wace_2020_100269";
const oldenborgh = "DOI_10_1029_2021EF002271";
const seneviratne = "DOI_10_1029_2019EF001474";
const vogel2017 = "DOI_10_1002_2016GL071235";
const vogel2018 = "DOI_10_5194_esd_9_1107_2018";
const vautard = "DOI_10_1038_s41467_023_42143_3";
const estrada = "DOI_10_1038_s41598_022_27220_9";
const station = "DATA_CHMU_Klementinum_TMA";
const stationHistory = "WEB_Cesky_hydrometeorologicky_us_Historicka_stanice_Klementinum_34332b46";
const two = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const scenarioNames: Record<string, string> = {
  "SSP2-4.5": "Střední emise (SSP2-4.5)",
  "SSP3-7.0": "Vysoké emise (SSP3-7.0)",
  "SSP5-8.5": "Velmi vysoké emise (SSP5-8.5)",
};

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

function ValuesTable() {
  const rows = values.frequency10.map((row, index) => ({ frequency: row, intensity: values.intensity10[index] }));
  return (
    <details className="method-details">
      <summary>Číselné hodnoty hlavních grafů</summary>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <caption>Desetileté vedro na světové pevnině podle hranic z let 1850–1900. Rozpětí je prostředních 90 % výpočtů (5. až 95. percentil).</caption>
          <thead>
            <tr>
              <th scope="col">Globální oteplení</th>
              <th scope="col">Počet let z deseti</th>
              <th scope="col">Rozpětí</th>
              <th scope="col">Zvýšení teploty (°C)</th>
              <th scope="col">Rozpětí</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(({ frequency, intensity }) => (
              <tr key={frequency.warming}>
                <th scope="row">+{frequency.warming.toLocaleString("cs-CZ")} °C</th>
                <td>{two.format(frequency.median)}</td>
                <td>{two.format(frequency.low)}–{two.format(frequency.high)}</td>
                <td>{two.format(intensity.median)}</td>
                <td>{two.format(intensity.low)}–{two.format(intensity.high)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        V původních souborech, které jsou ke stažení před shrnutím, najdete ve sloupci <code>warming_level</code> oteplení vůči letům 1850–1900.
        Sloupce <code>50th</code>, <code>5th</code> a <code>95th</code> obsahují medián a obě meze rozpětí,
        sloupce <code>17th</code> a <code>83th</code> užší rozpětí. Soubor četnosti udává násobek původní
        četnosti. Protože výchozí četnost je jeden rok z deseti, je násobek zároveň počtem let z deseti.
      </p>
    </details>
  );
}

function TimingTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>Průměrný rok, ve kterém modely CMIP6 dosáhnou dané úrovně globálního oteplení vůči letům 1851–1900</caption>
        <thead>
          <tr>
            <th scope="col">Scénář</th>
            <th scope="col">+1,5 °C</th>
            <th scope="col">+2 °C</th>
            <th scope="col">+3 °C</th>
            <th scope="col">+4 °C</th>
          </tr>
        </thead>
        <tbody>
          {data.timing.rows.map(row => (
            <tr key={row.scenario}>
              <th scope="row">{scenarioNames[row.scenario]}</th>
              <td>{row["1.5"]}</td>
              <td>{row["2"]}</td>
              <td>{row["3"]}</td>
              <td>{row["4"]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function RegionTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>Násobek četnosti vedra vůči klimatu teplejšímu o 1 °C, mediány 26 modelů CMIP5</caption>
        <thead>
          <tr>
            <th scope="col">Oblast</th>
            <th scope="col">Dvacetileté vedro při +1,5 °C</th>
            <th scope="col">Dvacetileté vedro při +2 °C</th>
            <th scope="col">Padesátileté vedro při +2 °C</th>
          </tr>
        </thead>
        <tbody>
          {data.regions.rows.map(([region, twentyLow, twentyHigh, , fiftyHigh]) => (
            <tr key={region}>
              <th scope="row">{region}</th>
              <td>{two.format(Number(twentyLow))}</td>
              <td>{two.format(Number(twentyHigh))}</td>
              <td>{two.format(Number(fiftyHigh))}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Studie o budoucí četnosti a teplotě mimořádně horkých dnů a jejich definice</caption>
      <thead>
        <tr>
          <th scope="col">Studie</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Veličina a definice</th>
          <th scope="col">Výchozí období</th>
          <th scope="col">Scénář a cílový stav</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Li a Hauser 2021<small>data k obrázku SPM.6 zprávy IPCC, modely CMIP6</small></th>
          <td>Desetileté 5,57krát (3,77–6,03), padesátileté 13,92krát (6,89–16,59)</td>
          <td>Četnost desetiletého a padesátiletého vedra, světová pevnina</td>
          <td>Hranice i oteplení vůči letům 1850–1900</td>
          <td>Různé scénáře SSP, oteplení o 2 °C</td>
          <td>Prostředních 90 % výpočtů (5. až 95. percentil)</td>
        </tr>
        <tr>
          <th scope="row">Li a kol. 2021<small>20 modelů CMIP6</small></th>
          <td>Desetileté 3,0krát (2,6–3,6), padesátileté 5,4krát (3,8–7,1)</td>
          <td>Četnost desetiletého a padesátiletého vedra, světová pevnina</td>
          <td>Hranice z klimatu teplejšího o 1 °C než v letech 1851–1900</td>
          <td>Čtyři scénáře SSP, oteplení o 2 °C</td>
          <td>Prostředních 90 % odhadů z jednotlivých období modelů</td>
        </tr>
        <tr>
          <th scope="row">Kharin a kol. 2018<small>26 modelů starší generace CMIP5</small></th>
          <td>Dvacetileté 4,43krát, padesátileté 6,17krát</td>
          <td>Četnost dvacetiletého a padesátiletého vedra, světová pevnina</td>
          <td>Hranice z klimatu teplejšího o 1 °C než v letech 1861–1880</td>
          <td>Scénáře RCP2.6, RCP4.5 a RCP8.5 společně, oteplení o 2 °C</td>
          <td>Tabulka uvádí medián modelů. Rozpětí prostřední poloviny výpočtů (25. až 75. percentil) ukazuje jen graf ve studii.</td>
        </tr>
        <tr>
          <th scope="row">Vogel a kol. 2018<small>44 výpočtů 23 modelů CMIP5</small></th>
          <td>Zvýšení o 9,5 °C (3 až 13 °C), po zúžení měřením o 7,5 °C</td>
          <td>Teplota nejteplejšího dne roku, střední Evropa</td>
          <td>Roky 1950–1969</td>
          <td>Velmi vysoké emise (RCP8.5), roky 2081–2100</td>
          <td>Nejnižší a nejvyšší výpočet. Hodnoty 9,5 a 7,5 jsou mediány.</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function HotDayFrequencyProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Vedro, které se na daném místě v letech 1850–1900 vracelo průměrně jednou za deset let, by se při
          globálním oteplení o 2 °C vracelo ve více než polovině let. Střední odhad klimatických modelů pro světovou
          pevninu činí 5,6 roku z deseti a prostředních 90 % výpočtů leží mezi 3,8 a 6,0 roku. Oteplení se počítá vůči průměru let 1850–1900. Vedrem se
          tu rozumí teplota nejteplejšího dne roku, která tehdy na daném místě překonala místní hranici v jednom
          roce z deseti <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink> <SourceLink id={li}>(Li a kol. 2021, s. 3443–3444)</SourceLink> <SourceLink id={spm}>(IPCC 2021, obr. SPM.6)</SourceLink>.
        </p>
        <p>
          Odpovědí je rozmezí ze tří důvodů. Modely se liší v tom, jak silně se v nich při stejném globálním
          oteplení ohřívají nejteplejší dny v jednotlivých oblastech. Četnost dále závisí na tom, jak velkého
          oteplení svět dosáhne, a tedy na emisích. Při oteplení o 1,5 °C vychází 4,1 roku z deseti, při 4 °C už 9,4 roku z deseti. Záleží také na vzácnosti vedra. Čím vzácnější byla původní hranice, tím rychleji její
          překračování poměrně přibývá <SourceLink id={seneviratne}>(Seneviratne a Hauser 2020, abstrakt)</SourceLink> <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink> <SourceLink id={kharin}>(Kharin a kol. 2018, abstrakt)</SourceLink>.
        </p>
        <p>
          Výklad začíná tím, co o překračování starých teplotních hranic ukazují měření a proč se četnost
          s oteplením mění. Potom vysvětluje, jak se četnost počítá, co vychází při jednotlivých úrovních
          oteplení a kdy jich modely při různých emisích dosahují. Následuje teplota vedra, vzácnější vedra,
          rozdíly mezi oblastmi a střední Evropa. Závěrečné oddíly porovnávají výpočty s měřením a ukazují, v čem
          se studie liší.
        </p>

        <h2 id="vychozi-stav">Měření ukazují, že se staré teplotní hranice překračují častěji</h2>
        <p>
          Veličinou tohoto článku je teplota nejteplejšího dne roku. Z denních maxim teploty vzduchu se pro každý
          kalendářní rok vybere jediná hodnota, ta nejvyšší. V odborné literatuře má zkratku TXx. Jak stanice
          denní maximum zaznamenává, popisuje
          oddíl <a className="text-link" href={`${observation}#mereni-teploty`}>o měření teploty</a> v našem
          pozorování vln veder. Roční maxima ze stanic shromažďuje soubor HadEX3, který pokrývá pevninu v letech
          1901 až 2018 <SourceLink id={kim}>(Kim a kol. 2020, oddíl 2.2)</SourceLink> <SourceLink id={estrada}>(Estrada a kol. 2023, oddíl Methods, Data)</SourceLink>.
        </p>
        <p>
          Četnost vedra vyjadřuje celý článek jednou jednotkou: počtem let z deseti, ve kterých nejteplejší den
          roku překoná místní teplotní hranici. Hranicí je teplota, kterou roční maximum na daném místě překonávalo
          průměrně v jednom roce z deseti. Taková událost se zde označuje jako desetileté vedro. Projekce určují hranici pro
          roky 1850–1900 z výpočtů modelů, a to zvlášť v každém poli modelové sítě. Studie založené na měření
          používají pozdější období, například roky 1961–1990. Jejich čísla jsou proto uvedena odděleně
          a s projekcemi se přímo nesrovnávají <SourceLink id={spm}>(IPCC 2021, popisek obr. SPM.6)</SourceLink> <SourceLink id={estrada}>(Estrada a kol. 2023, popisek obr. 1)</SourceLink>.
        </p>
        <p>
          Jak taková hranice vypadá, ukazují měření Českého hydrometeorologického ústavu (ČHMÚ) z pražského Klementina. Z třiceti ročních maxim za období
          1961–1990 jsme vybrali teplotu, nad kterou ležela právě tři z nich. Vychází 34,4 °C. Dva z těchto tří
          roků přišly hned po sobě. „Jednou za deset let“ je tedy průměrná četnost a neříká, že mezi dvěma
          překročeními uplyne deset let <SourceLink id={station}>(ČHMÚ, denní maxima v Klementinu, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          V dalších třiceti letech překonal nejteplejší den roku stejnou hranici mnohem častěji. V období
          1991–2020 se to v Klementinu stalo osmnáctkrát. Výsledek platí pro jednu městskou stanici a jde
          o měření, nikoli o projekci. Vedle širší změny klimatu se v něm projevují i místní podmínky, například
          poloha uvnitř pražské zástavby <SourceLink id={station}>(ČHMÚ, vlastní výpočet ze staničních dat)</SourceLink> <SourceLink id={stationHistory}>(ČHMÚ, historie stanice)</SourceLink>.
        </p>
        <Figure id="graf-klementinum" file="klementinum" height={266}
          files={[
            { href: `${media}/klementinum.csv`, label: "data měření" },
            { href: `${media}/klementinum.py`, label: "skript" },
          ]}
          alt="Roční maxima v pražském Klementinu. Přerušovanou hranici 34,4 °C překročily tři ze třiceti let v období 1961–1990 a osmnáct ze třiceti let v období 1991–2020.">
          Jeden bod je nejvyšší denní maximum v kalendářním roce. Kosočtverce označují roky, kdy teplota překročila
          vodorovnou přerušovanou čáru. Rok s maximem přesně 34,4 °C zůstává na čáře. Graf ukazuje měření jedné
          stanice, nikoli výpočet modelu, a rozpětí proto nemá.
          <FigureSource>
            Klimatologie.eu zpracovala
          {" "}<SourceLink id={station}>denní měření ČHMÚ (CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Podobnou změnu ukazují měření na velké části pevniny. Statistická analýza souboru HadEX3 určila pro
          každé pole sítě hranici, kterou roční maximum překonávalo v letech 1961–1990 s pravděpodobností 10 %
          za rok. Potom odhadla pravděpodobnost jejího překročení v klimatu roku 2018. Ve většině Jižní a Střední
          Ameriky, v Evropě, na Blízkém východě a ve východní Asii vyšla nejméně pětkrát vyšší. Na východě Kanady,
          v Rusku nebo v jihovýchodní Asii vzrostla o méně než polovinu, nebo klesla. Studie v hlavním textu
          neuvádí rozpětí nejistoty těchto odhadů <SourceLink id={estrada}>(Estrada a kol. 2023, oddíl Results a obr. 1A)</SourceLink>.
        </p>
        <p>
          Teplota nejteplejšího dne neroste všude stejně rychle. Na stanicích v centrální části Spojených států
          pocházejí nejvyšší teploty z 30. let 20. století a v Indii se od 70. let téměř nemění. Autoři rozboru
          staničních měření z toho vyvozují, že teplota nejteplejšího dne nesleduje globální oteplení
          všude <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2022, abstrakt a oddíl 1)</SourceLink>.
        </p>
        <p>
          Nejrychleji ze všech stejně velkých oblastí světa roste teplota nejteplejšího dne v západní Evropě. Na
          každý stupeň globálního oteplení tam v letech 1950–2022 připadlo zvýšení teploty nejteplejšího letního
          dne o 3,4 °C, s rozpětím 2,4 až 4,3 °C. Rozpětí vyjadřuje dvě směrodatné chyby odhadu na každou stranu.
          Tento údaj se vrací v oddíle o srovnání výpočtů s měřením <SourceLink id={vautard}>(Vautard a kol. 2023, úvod a oddíl Methods)</SourceLink>.
        </p>
        <p>
          Pro hranice z let 1850–1900 dávají odhad dnešního stavu jen modely. Globální teplota byla v letech
          2011–2020 podle hodnocení Mezivládního panelu pro změnu klimatu (IPCC) o 1,09 °C vyšší než v letech 1850–1900. Při oteplení o 1 °C vychází
          v modelech desetileté vedro na 2,8 roku z deseti. Toto číslo je výpočet, nikoli
          měření, a slouží jako výchozí bod projekce <SourceLink id={spm}>(IPCC 2021, odst. A.1.2)</SourceLink> <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink>.
        </p>

        <h2 id="co-ridi">Četnost roste, protože se rozdělení ročních maxim posouvá k vyšším teplotám</h2>
        <p>
          Hranice vedra je pevná teplota, kdežto roční maxima se s oteplením zvyšují. Rozbor 26 klimatických modelů
          ukázal, že se rozdělení ročních maxim nad pevninou mění hlavně posunem své polohy a jeho šířka se mění
          málo. Stejný popis používá rozbor
          staničních měření: roční maxima dobře vystihuje rozdělení, které se jako celek posouvá s globální
          teplotou. Jak vyšší výchozí teplota mění průběh horkých dnů, vysvětluje
          oddíl <a className="text-link" href={`${mechanism}#teplotni-posun`}>o teplotním posunu</a> v našem
          článku o mechanismech vln veder <SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 3.1)</SourceLink> <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2022, oddíl 2)</SourceLink>.
        </p>
        <p>
          Posun ukazuje příklad jednoho pole modelové sítě, ve kterém leží Paříž. Vedro, které se tam
          v předprůmyslovém klimatu vracelo jednou za dvacet let, se při oteplení o 1 °C vrací zhruba jednou za
          pět let. Při 2 °C je to přibližně jednou za dva roky. Legenda obrázku uvádí pro 1,5 °C tři roky. Příklad používá
          vzácnější, dvacetiletou hranici a předprůmyslové období 1861–1880, takže se s hlavním výsledkem tohoto
          článku přímo nesrovnává <SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 3.1 a obr. 1)</SourceLink>.
        </p>
        <p>
          Nejteplejší dny se nad pevninou oteplují více než globální průměr. Ve srovnání 21 modelů z mezinárodního porovnání klimatických modelů CMIP6 je zvýšení
          teploty nejteplejšího dne roku v průměru přes pevninu o 10 až 20 % větší než samotné globální oteplení.
          V místech s největší změnou dosahuje zhruba dvojnásobku globálního oteplení a v žádné oblasti pevniny
          se nejteplejší den neochlazuje <SourceLink id={wehner}>(Wehner 2020, oddíl 3.1)</SourceLink>.
        </p>
        <p>
          V některých oblastech zvyšuje teplotu nejteplejších dnů také vysychání půdy. Ukázal to pokus, ve kterém
          pět modelů spočítalo roky 1951–2100 dvakrát: jednou s půdní vlhkostí, která se vyvíjela volně, a jednou
          s vlhkostí předepsanou podle let 1971–2000. Sušší letní půda odpaří méně vody, takže více energie ohřívá
          vzduch. Ve střední Evropě připadalo na tuto vazbu 75 % toho, o co se nejteplejší den roku oteplil navíc
          proti globálnímu průměru. Pokus podrobně rozebírá
          oddíl <a className="text-link" href={`${mechanism}#pokus-s-pudou`}>o pokusu s půdou</a>. <SourceLink id={vogel2017}>(Vogel a kol. 2017, oddíly 2.1 a 3.3)</SourceLink>
        </p>
        <p>
          Z těchto dějů plyne, proč výsledek závisí na emisích a proč se modely rozcházejí. Zvýšení teploty
          extrémů je přibližně úměrné globálnímu oteplení a silně nezávisí na scénáři ani na tom, jak citlivý
          je model na skleníkové plyny. Kolik emisí lidstvo vypustí, tedy rozhoduje o tom, jaké úrovně oteplení
          svět dosáhne a kdy. Modely se naopak liší v odezvě jednotlivých oblastí na stejné globální oteplení.
          Při oteplení kolem 1,5 °C je tento rozptyl u nejteplejšího dne roku často větším zdrojem nejistoty
          než rozdíly v globální citlivosti modelů. Autoři ho s odkazem na starší práce spojují s ději na
          pevnině, například s půdní vlhkostí <SourceLink id={li}>(Li a kol. 2021, abstrakt a s. 3450)</SourceLink> <SourceLink id={seneviratne}>(Seneviratne a Hauser 2020, abstrakt a oddíly 3.4 a 4)</SourceLink>.
        </p>

        <h2 id="vypocet">Četnost se počítá z nejteplejšího dne roku ve dvaceti klimatických modelech</h2>
        <p>
          Zadáním výpočtu jsou scénáře, tedy možné průběhy emisí skleníkových plynů v 21. století. Studie,
          ze které hlavní výsledek vychází, použila čtyři: nízké emise (SSP1-2.6), střední emise (SSP2-4.5),
          vysoké emise (SSP3-7.0) a velmi vysoké emise (SSP5-8.5). Počítalo s nimi dvacet klimatických
          modelů z porovnání CMIP6 (Coupled Model Intercomparison Project, šestá fáze). Ne každý model
          měl výpočty pro všechny scénáře, všechny čtyři jich mělo osm. Z každého modelu se použil jeden běh
          a údaje pokrývají roky 1851–2100. Čím se scénáře liší, popisuje
          oddíl <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">o pěti průbězích
          oteplení</a>. <SourceLink id={li}>(Li a kol. 2021, s. 3442 a obr. 1a)</SourceLink>
        </p>
        <p>
          Nástrojem je klimatický model, který pro každé pole své sítě počítá denní maximum teploty. Z každého
          roku se vezme nejvyšší hodnota. Těmito ročními maximy se v každém poli zvlášť proloží statistické
          rozdělení extrémních hodnot. Z rozdělení lze vyčíst, s jakou pravděpodobností roční maximum překoná
          danou teplotu, i teplotu, která odpovídá zvolené pravděpodobnosti. Rozdělení se odhaduje z období
          dlouhých zhruba třicet let, ve kterých se klima považuje za přibližně stálé <SourceLink id={li}>(Li a kol. 2021, s. 3443)</SourceLink>.
        </p>
        <p>
          Výsledky se neuvádějí pro letopočty, ale pro úrovně globálního oteplení. V každém běhu modelu se najde
          první období 31 let, ve kterém průměrná globální teplota překročí danou úroveň nad průměr let
          1851–1900. Modely se oteplují různě rychle, a tak stejné úrovně dosahují v různých letech. Protože se
          použijí všechny dostupné scénáře, může jeden model přispět k jedné úrovni až čtyřmi obdobími <SourceLink id={li}>(Li a kol. 2021, s. 3444)</SourceLink>.
        </p>
        <Figure id="schema-vypoctu" file="vypocet" height={650}
          alt="Schéma pěti kroků. Čtyři emisní scénáře vstupují do dvaceti klimatických modelů, všechny čtyři jich mělo osm. Z denních maxim se vybere nejteplejší den roku, pro každou úroveň globálního oteplení se najde první období 31 let, ročními maximy se proloží rozdělení a výsledkem je podíl let nad místní hranicí. Ilustrační křivky ukazují, že po posunu rozdělení k vyšším teplotám leží nad pevnou hranicí větší část let.">
          Cesta od zadání k výsledku. Křivky ve čtvrtém kroku jsou ilustrační a neukazují data. Znázorňují, že se
          rozdělení ročních maxim posouvá k vyšším teplotám, zatímco místní hranice zůstává na místě. Vybarvená
          plocha odpovídá podílu let, ve kterých nejteplejší den hranici překoná.
          <FigureSource>
            Schéma Klimatologie.eu podle
          postupu studie <SourceLink id={li}>Li a kol. (2021)</SourceLink> a popisu dat
          {" "}<SourceLink id={dataset}>Li a Hauser (2021)</SourceLink>. Vlastní schéma připravené s pomocí AI, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Zveřejněné číslo vzniká z rozdělení ve dvou krocích. Pro roky 1850–1900 se v každém poli pevniny určí
          teplota, kterou roční maximum překoná s pravděpodobností 10 % za rok. Pro teplejší klima se pak ze
          stejného pole vyčte, s jakou pravděpodobností roční maximum tuto teplotu překoná. Podíl obou
          pravděpodobností je násobek původní četnosti. Datový soubor k obrázku SPM.6 zprávy IPCC uvádí pro
          světovou pevninu medián modelů a jejich percentily <SourceLink id={dataset}>(Li a Hauser 2021, popis souborů)</SourceLink> <SourceLink id={spm}>(IPCC 2021, popisek obr. SPM.6)</SourceLink>.
        </p>
        <p>
          Jedno číslo hlavního grafu vzniká takto. Pro oteplení o 2 °C uvádí soubor medián 5,57, tedy
          5,57násobek původní četnosti. Výchozí pravděpodobnost je 10 % za rok. Vynásobením dostaneme 55,7 %,
          což odpovídá 5,6 roku z deseti. Stejně jsme přepočetli všechny hodnoty v následujícím
          oddíle <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6, vlastní přepočet)</SourceLink>.
        </p>

        <h2 id="cetnost">Při oteplení o 2 °C překoná nejteplejší den starou hranici ve většině let</h2>
        <p>
          Následující graf ukazuje odpověď na otázku z nadpisu pro pět úrovní globálního oteplení. Každý řádek
          odpovídá jedné úrovni. Bod je medián modelů. Silná úsečka zahrnuje prostřední dvě třetiny výpočtů, tenká prostředních 90 %.
          První řádek připomíná výchozí stav, tedy jeden rok z deseti.
        </p>
        <Figure id="graf" file="cetnost-vedra" height={346}
          files={[
            { href: `${media}/cetnost.json`, label: "data" },
            { href: `${media}/graf.py`, label: "skript" },
          ]}
          alt="Výchozí četnost je jeden rok z deseti. Při globálním oteplení o 1 °C vychází 2,8 roku z deseti, při 1,5 °C 4,1 roku, při 2 °C 5,6 roku, při 3 °C 8,1 roku a při 4 °C 9,4 roku z deseti. Rozpětí modelů je například při 2 °C 3,8 až 6,0 roku. Přesné hodnoty jsou v tabulce pod grafem.">
          Počet let z deseti, ve kterých nejteplejší den roku překoná místní hranici desetiletého vedra z let
          1850–1900. Hodnoty platí pro světovou pevninu a pocházejí z výpočtů modelů CMIP6, nikoli z měření. Bod
          je medián modelů, silná úsečka prostřední dvě třetiny výpočtů (17. až 83. percentil) a tenká úsečka
          prostředních 90 % výpočtů (5. až 95. percentil). Šedý bod v prvním řádku je četnost, podle které byla hranice určena.
          <FigureSource>
            Graf Klimatologie.eu z dat <SourceLink id={dataset}>Li a Hauser (2021, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <ValuesTable />
        <p>
          Každý další půlstupeň oteplení přidává více než jeden rok z deseti. Mezi oteplením o 1 °C a o 2 °C
          se medián zdvojnásobí, z 2,8 na 5,6 roku z deseti. Podle hodnocení IPCC se užší rozpětí mediánů pro pevninu nepřekrývají ani mezi sousedními úrovněmi 1 °C a 1,5 °C. Rozdíl půl stupně je tedy
          v modelech zřetelný i přes jejich rozptyl <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink> <SourceLink id={chapter}>(IPCC 2021, kapitola 11, oddíl 11.3.5 a obr. 11.6)</SourceLink>.
        </p>
        <p>
          Při vyšším oteplení se četnost blíží své horní mezi. Při 3 °C vychází 8,1 roku z deseti a při 4 °C
          9,4 roku. Více než deset let z deseti hranici překonat nemůže, a přírůstky se proto zmenšují. Teplota,
          která byla v letech 1850–1900 výjimečná, by při oteplení o 4 °C nejteplejší den roku překonával téměř
          každý rok <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink>.
        </p>
        <p>
          Číslo popisuje medián pevniny a průměrnou četnost. Na polovině pevniny je změna větší a na polovině
          menší než medián. V jednotlivém desetiletí může být překročení více nebo méně, protože teplá a chladnější
          léta nepřicházejí pravidelně. Autoři výpočtu upozorňují, že spolehlivý odhad pro jednotlivé místo
          vyžaduje mnoho opakovaných běhů téhož modelu <SourceLink id={li}>(Li a kol. 2021, s. 3444 a 3455–3456)</SourceLink>.
        </p>

        <h2 id="kdy">Kdy modely úrovní oteplení dosahují, závisí na emisích</h2>
        <p>
          Úroveň oteplení sama neříká, kdy nastane. Tabulka uvádí průměrný rok, ve kterém 24 modelů CMIP6
          dosáhne jednotlivých úrovní při třech scénářích. Oteplení o 1,5 °C vychází ve všech třech scénářích kolem roku 2030.
          U vyšších úrovní se scénáře rozcházejí <SourceLink id={wehner}>(Wehner 2020, tab. 1)</SourceLink>.
        </p>
        <TimingTable />
        <p>
          Jednotlivé modely se od průměru výrazně liší. Jeden z nich dosahuje oteplení o 1,5 °C už v letech
          2012–2013, jiný podle scénáře až v letech 2042–2055. Přechod od letopočtů k úrovním oteplení tedy
          nejistotu z citlivosti modelů neodstraňuje. Přesouvá ji z velikosti změny do času, kdy změna nastane.
          Průměr pro 4 °C při středních emisích navíc stojí jen na dvou modelech, které této úrovně
          dosáhnou <SourceLink id={wehner}>(Wehner 2020, tab. 1 a oddíl 5)</SourceLink>.
        </p>
        <p>
          Hodnocení IPCC, které vychází z více druhů podkladů, dává podobný obraz. Oteplení o 2 °C bude během
          21. století překročeno při vysokých a velmi vysokých emisích a při nízkých emisích to není
          pravděpodobné. Pro roky 2081–2100 uvádí nejlepší odhad 3,6 °C při vysokých a 4,4 °C při velmi vysokých
          emisích. Jak tyto odhady vznikly, rozebírá
          naše <a className="text-link" href="/projekce/globalni-otepleni/#graf">projekce globálního
          oteplení</a>. <SourceLink id={spm}>(IPCC 2021, oddíl B.1 a tab. SPM.1)</SourceLink> <SourceLink id={wehner}>(Wehner 2020, tab. 1)</SourceLink>
        </p>

        <h2 id="intenzita">Desetileté vedro je při oteplení o 2 °C teplejší o 2,6 °C</h2>
        <p>
          Stejnou změnu lze popsat i teplotou. Otázka pak zní, o kolik je teplejší vedro, které se vrací jednou
          za deset let. Následující graf ukazuje odpověď pro stejné úrovně oteplení jako graf četnosti. Prázdný
          kosočtverec v každém řádku vyznačuje samotné globální oteplení, aby bylo vidět, o kolik je vedro na
          pevnině předstihuje.
        </p>
        <Figure id="graf-intenzita" file="intenzita" height={324}
          files={[
            { href: `${media}/hodnoty.json`, label: "data" },
            { href: `${media}/graf.py`, label: "skript" },
          ]}
          alt="Teplota desetiletého vedra na pevnině je oproti letům 1850–1900 vyšší o 1,2 °C při globálním oteplení o 1 °C, o 1,9 °C při 1,5 °C, o 2,6 °C při 2 °C, o 3,9 °C při 3 °C a o 5,1 °C při 4 °C. Při 2 °C je rozpětí modelů 1,8 až 3,1 °C. Ve všech řádcích leží medián nad samotným globálním oteplením.">
          Zvýšení teploty desetiletého vedra oproti letům 1850–1900 na světové pevnině. Hodnoty pocházejí
          z výpočtů modelů CMIP6. Bod je medián modelů, silná úsečka prostřední dvě třetiny výpočtů a tenká prostředních 90 %. Prázdný kosočtverec ukazuje pro srovnání samotné globální oteplení.
          <FigureSource>
            Graf Klimatologie.eu z dat <SourceLink id={dataset}>Li a Hauser (2021, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Desetileté vedro se otepluje rychleji než svět jako celek. Při globálním oteplení o 2 °C je teplejší o 2,6 °C. Rozpětí, tedy prostředních 90 % výpočtů, sahá od 1,8
          do 3,1 °C <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink>.
        </p>
        <p>
          Nezávislý výpočet s jiným statistickým postupem vede ke stejnému závěru. Místo samostatného rozdělení
          pro každé období v něm poloha rozdělení závisí na koncentraci CO₂. Průměrná teplota nejteplejšího dne
          roku nad pevninou v něm roste o 10 až 20 % rychleji než globální teplota. Dvacetileté vedro se přitom
          otepluje přibližně stejně jako průměrný nejteplejší den roku. Zvýšení teploty tedy podle autorů
          nemusí být na vzácnost vedra tak citlivé jako četnost, přinejmenším u horkých extrémů <SourceLink id={wehner}>(Wehner 2020, oddíly 2 a 3.1)</SourceLink> <SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 4)</SourceLink>.
        </p>

        <h2 id="vzacnejsi">Padesátileté vedro přibývá poměrně rychleji než desetileté</h2>
        <p>
          Četnost roste tím rychleji, čím vzácnější byla původní hranice. Vedro, které se původně vracelo jednou za padesát let, vychází při oteplení o 2 °C 13,9krát častější, s rozpětím 6,9 až 16,6.
          Desetileté vedro je při stejném oteplení častější 5,6krát. Násobky ale začínají na různé výchozí
          pravděpodobnosti, a proto je následující graf převádí na pravděpodobnost za jeden
          rok <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink>.
        </p>
        <Figure id="graf-vzacnost" file="vzacnost" height={440}
          files={[
            { href: `${media}/hodnoty.json`, label: "data" },
            { href: `${media}/graf.py`, label: "skript" },
          ]}
          alt="Roční pravděpodobnost desetiletého vedra roste z výchozích 10 % na 28 % při oteplení o 1 °C, 41 % při 1,5 °C, 56 % při 2 °C, 81 % při 3 °C a 94 % při 4 °C. Padesátileté vedro roste z výchozích 2 % na 10 %, 17 %, 28 %, 55 % a 78 %.">
          Pravděpodobnost, že nejteplejší den roku překoná místní hranici desetiletého vedra (kolečka)
          a padesátiletého vedra (čtverečky) z let 1850–1900. Hodnoty platí pro světovou pevninu a pocházejí
          z výpočtů modelů CMIP6. Značka je medián modelů a úsečka prostředních 90 % výpočtů. Násobky
          četnosti z původních dat jsme vynásobili výchozí pravděpodobností 10 % a 2 % za rok.
          <FigureSource>
            Graf Klimatologie.eu z dat <SourceLink id={dataset}>Li a Hauser (2021, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Padesátileté vedro zůstává méně časté než desetileté, vzdálenost mezi nimi se ale zmenšuje. Podle našeho
          přepočtu má při oteplení o 2 °C roční pravděpodobnost 28 % místo původních 2 %. Při 4 °C je to 78 %,
          tedy většina let <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6, vlastní přepočet)</SourceLink>.
        </p>
        <p>
          Závislost na vzácnosti potvrzují dvě studie s různými generacemi modelů a různým statistickým postupem.
          Novější porovnala desetileté a padesátileté vedro, starší dvacetileté a padesátileté. Podle novější
          platí závislost téměř ve všech oblastech pevniny. Shoda dvou postupů podle autorů ukazuje, že nejde o vlastnost použité metody.
          Hodnocení IPCC uvádí s vysokou jistotou, že procentní změny četnosti jsou větší u vzácnějších
          událostí <SourceLink id={li}>(Li a kol. 2021, s. 3455)</SourceLink> <SourceLink id={kharin}>(Kharin a kol. 2018, abstrakt a oddíl 4)</SourceLink> <SourceLink id={spm}>(IPCC 2021, odst. B.2.2)</SourceLink>.
        </p>

        <h2 id="oblasti">Poměrně nejvíc přibývá veder v nízkých zeměpisných šířkách</h2>
        <p>
          Světový medián shrnuje místa s velmi odlišným podnebím. Četnost vedra roste poměrně nejvíce v nízkých
          zeměpisných šířkách, například nad tropickými oceány a na Arabském poloostrově. Teplota tam mezi
          jednotlivými roky kolísá málo, takže i menší oteplení posune roční maxima nad starou hranici. Zvýšení
          teploty samotného vedra je přitom větší ve vyšších zeměpisných šířkách <SourceLink id={li}>(Li a kol. 2021, s. 3450)</SourceLink> <SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Velikost rozdílů ukazuje studie starší generace modelů, která uvádí výsledky pro jednotlivé oblasti.
          Sleduje dvacetileté vedro a hranici určuje v klimatu teplejším o 1 °C než v letech 1861–1880. Všechny
          oblasti tedy začínají na roční pravděpodobnosti 5 %. Jde o odpověď na příbuznou otázku, jak se četnost
          změní oproti stavu blízkému dnešku. S hlavním grafem tohoto článku se její čísla přímo nesrovnávají
          {" "}<SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 2.2 a tab. 1)</SourceLink>.
        </p>
        <RegionTable />
        <Figure id="graf-oblasti" file="oblasti" height={262}
          files={[
            { href: `${media}/oblasti.json`, label: "data" },
            { href: `${media}/graf.py`, label: "skript" },
          ]}
          alt="Všechny tři oblasti začínají při oteplení o 1 °C na roční pravděpodobnosti 5 %. Při oteplení o 2 °C vychází překročení dvacetileté hranice asi na 46 % ve východní Africe, 20 % ve střední Evropě a 16 % ve východní Asii.">
          Roční pravděpodobnost, že nejteplejší den roku překoná místní dvacetiletou hranici, ve třech oblastech
          při třech úrovních globálního oteplení. Násobky z tabulky studie jsme vynásobili výchozí
          pravděpodobností 5 %. Body jsou mediány 26 modelů CMIP5, tedy výpočty, nikoli měření. Rozpětí modelů
          graf neukazuje, protože je studie pro jednotlivé oblasti číselně neuvádí.
          <FigureSource>
            Graf Klimatologie.eu podle
          čísel z <SourceLink id={kharin}>tabulky 1 studie Kharin a kol. (2018)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Ve východní Africe roste četnost dvacetiletého vedra při oteplení o 2 °C více než devětkrát, ve východní
          Asii zhruba třikrát. Podle našeho přepočtu to znamená roční pravděpodobnost asi 46 % a 16 % místo
          výchozích 5 %. Nad oceány je násobek vyšší než nad pevninou. Autoři to vysvětlují tím, že přirozené
          kolísání teploty je tam vůči změně malé <SourceLink id={kharin}>(Kharin a kol. 2018, tab. 1 a oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Tyto násobky mohou být o něco nadsazené. Autoři upozorňují, že horké extrémy se v použitých modelech
          oteplují trochu rychleji než v měření. Skutečný růst četnosti proto podle nich může být menší, než
          uvádí tabulka <SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 3.2)</SourceLink>.
        </p>

        <h2 id="cesko">Ve střední Evropě vychází při 2 °C téměř čtyřnásobná četnost dvacetiletého vedra</h2>
        <p>
          Projekci četnosti desetiletého vedra přímo pro české území jsme v otevřeně dostupné původní literatuře
          nenašli. Nejbližší údaj platí pro střední Evropu, jak ji vymezuje zvláštní zpráva IPCC o extrémech.
          Česko je její částí. Dvacetileté vedro určené v klimatu teplejším o 1 °C tam při oteplení o 2 °C vychází 3,90krát častější. Podle našeho přepočtu to odpovídá roční
          pravděpodobnosti necelých 20 % místo 5 % <SourceLink id={kharin}>(Kharin a kol. 2018, tab. 1)</SourceLink>.
        </p>
        <p>
          Pro teplotu nejteplejšího dne roku ve střední Evropě existuje samostatná projekce. Při velmi vysokých
          emisích (RCP8.5) roste ve všech použitých výpočtech modelů starší generace CMIP5. Medián zvýšení mezi
          obdobími 1950–1969 a 2081–2100 činí 9,5 °C a jednotlivé výpočty sahají od 3 do 13 °C. Výchozí období
          i scénář se liší od hlavního výsledku tohoto článku, a číslo proto stojí zvlášť ve srovnávací tabulce
          níže <SourceLink id={vogel2018}>(Vogel a kol. 2018, oddíly 2.1 a 3.1)</SourceLink>.
        </p>
        <p>
          Velký rozptyl souvisí s tím, jak modely počítají vazbu mezi srážkami, půdní vlhkostí a teplotou. Autoři
          proto vybrali výpočty, ve kterých vztah mezi letními srážkami a teplotou nejteplejšího dne v letech
          1961–1990 odpovídá měření. Medián zvýšení pak klesl z 9,5 na 7,5 °C. Velmi horké a velmi suché
          projekce jsou podle nich pro střední Evropu málo věrohodné. Při oteplení o 1,5 a 2 °C se výsledky
          před zúžením a po něm téměř neliší, výrazně se rozcházejí až při vyšším oteplení <SourceLink id={vogel2018}>(Vogel a kol. 2018, oddíl 3.4 a závěry)</SourceLink>.
        </p>
        <p>
          Hodnocení IPCC řadí Česko do oblasti západní a střední Evropy. Uvádí pro ni, že horkých extrémů podle
          měření velmi pravděpodobně přibylo a že k tomu lidský vliv pravděpodobně přispěl. Další růst jejich
          četnosti a teploty oproti předprůmyslové době označuje při oteplení o 1,5 °C za velmi pravděpodobný
          a při 4 °C za prakticky jistý. Opírá se přitom o stejné výpočty CMIP6 jako hlavní výsledek tohoto
          článku. Měření z Klementina uvedená výše jsou dosavadní vývoj jedné stanice, nikoli
          projekce <SourceLink id={chapter}>(IPCC 2021, kapitola 11, tab. 11.16, řádek WCE)</SourceLink> <SourceLink id={li}>(Li a kol. 2021)</SourceLink>.
        </p>

        <p>
          Co horké dny znamenají pro lidské zdraví, sledují mezi důsledky články{" "}
          <a className="text-link" href="/dusledky/vedra-a-zdravi/">Vedra a návštěvy pohotovostí</a> a{" "}
          <a className="text-link" href="/dusledky/umrti-v-horkych-dnech/">Úmrtí v horkých dnech</a>. Jak horko při kvetení a růstu zrna ubírá úrodu, popisuje článek{" "}
          <a className="text-link" href="/dusledky/horko-sucho-a-vynos-psenice/#cesta-k-zrnu">Horko, sucho a výnos pšenice</a>. Tento článek zůstává u samotné teploty.
        </p>

        <h2 id="srovnani-s-merenim">Modely vystihují rozložení veder, v západní Evropě ale podceňují růst teploty</h2>
        <p>
          Výpočty lze zkoušet na období, pro které existují měření. Srovnání 32 modelů CMIP6 se souborem HadEX3
          a s reanalýzami za roky 1981–2000 ukázalo, že modely dobře vystihují, kde je nejteplejší den roku
          teplejší a kde chladnější. Co je reanalýza, vysvětluje
          oddíl <a className="text-link" href={`${observation}#era5`}>o reanalýze ERA5</a>. Proti ní vycházejí modely v průměru chladnější ve vysokých severních šířkách a teplejší
          na východě Spojených států, v západní Asii a v Jižní Americe. Stejné odchylky měla předchozí generace
          modelů, v nové jsou teplé odchylky většinou slabší <SourceLink id={kim}>(Kim a kol. 2020, oddíly 2.1 a 3.1)</SourceLink>.
        </p>
        <p>
          Druhé srovnání dochází k podobnému výsledku za delší období 1961–2004. Prostorové rozložení teploty
          nejteplejšího dne roku se v modelech shoduje se souborem HadEX3 s korelací 0,8 až 0,92. U dvacetiletého
          vedra je shoda výrazně slabší, s korelací jen 0,2 až 0,4. Autoři to zčásti přičítají malé oblasti, pro
          kterou bylo možné srovnání provést, a zčásti o něco větším chybám modelů. Teplotní rozdíly mezi
          jednotlivými místy modely navíc přehánějí, proti měření jsou v nich více než dvojnásobné <SourceLink id={wehnerEvaluation}>(Wehner a kol. 2020, oddíly 2 a 3)</SourceLink>.
        </p>
        <p>
          Třetí srovnání provedli sami autoři hlavního výpočtu. Padesátileté vedro z let 1985–2014 je v jejich
          modelech proti reanalýze ERA5 v celosvětovém průměru o 0,4 °C teplejší. Místní odchylky dosahují 5 až
          10 °C, hlavně ve střední Asii, v částech Jižní Ameriky a ve vnitrozemí Antarktidy <SourceLink id={li}>(Li a kol. 2021, s. 3444 a tab. 1)</SourceLink>.
        </p>
        <p>
          Přísnější zkouškou je růst teploty v čase. V západní Evropě jej modely zřetelně podceňují. Naměřený
          růst teploty nejteplejšího letního dne tam v letech 1950–2022 překonaly jen 4 z 273 výpočtů modelů
          CMIP6. Následující graf ukazuje naměřenou hodnotu s jejím rozpětím a pod ní všechny výpočty, každý jako
          jeden čtvereček <SourceLink id={vautard}>(Vautard a kol. 2023, oddíl Results)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="zapadni-evropa" height={330}
          alt="V západní Evropě rostla teplota nejteplejšího letního dne v letech 1950–2022 o 3,4 °C na stupeň globálního oteplení, s rozpětím 2,4 až 4,3 °C. Z 273 výpočtů modelů CMIP6 má rychlejší růst než měření jen 4, zbývajících 269 pomalejší.">
          Růst teploty nejteplejšího letního dne v západní Evropě na každý stupeň globálního oteplení. Kosočtverec
          je hodnota z měření (reanalýza ERA5 a staniční soubor E-OBS), úsečka dvě směrodatné chyby odhadu na
          každou stranu. Čtverečky představují 273 výpočtů 36 modelů CMIP6. Červené mají růst rychlejší než
          měření, světlé pomalejší. Studie neuvádí číselně střední hodnotu výpočtů, a graf proto ukazuje jen
          jejich počet na obou stranách měření.
          <FigureSource>
            Graf Klimatologie.eu podle čísel
          z práce <SourceLink id={vautard}>Vautard a kol. (2023, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Rozdíl se podařilo zčásti vysvětlit změnou proudění vzduchu. Z naměřených 3,4 °C na stupeň globálního
          oteplení připadá podle autorů asi 0,8 °C na to, že do oblasti častěji proudí teplý vzduch od jihu.
          Tak velký příspěvek proudění neměl žádný ze 170 výpočtů, pro které byla potřebná data. Podobně dopadla
          zkouška na nizozemské stanici De Bilt: naměřený růst teploty nejteplejšího dne tam převýšil všech 55
          výpočtů regionálních modelů i všech 30 běhů jednoho globálního modelu. Jak proudění evropská vedra
          ovlivňuje, popisuje
          oddíl <a className="text-link" href={`${mechanism}#evropske-proudeni`}>o evropském
          proudění</a>. <SourceLink id={vautard}>(Vautard a kol. 2023, abstrakt a oddíl Results)</SourceLink> <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2022, oddíl 4)</SourceLink>
        </p>
        <p>
          Podcenění neplatí pro pevninu jako celek. Na Sahaře, na severu Skandinávie a na jihu Balkánu rostou
          teploty nejteplejšího dne v modelech většinou rychleji než v měření. V centrální a východní části
          Severní Ameriky modely nezachycují, že se tam nejteplejší dny téměř neoteplují. Jednou z příčin může
          být zavlažování, které modely starší generace neobsahují. Hodnocení IPCC shrnuje s vysokou jistotou, že
          modely vystihují průměrný stav i celkové oteplování teplotních extrémů, velikost trendů se však může
          lišit <SourceLink id={vautard}>(Vautard a kol. 2023, oddíl Results)</SourceLink> <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2022, oddíl 4)</SourceLink> <SourceLink id={chapter}>(IPCC 2021, kapitola 11, oddíl 11.3.3)</SourceLink>.
        </p>
        <p>
          Pro hlavní odpověď z toho plynou dvě věci. Světový medián se opírá o modely, které rozložení veder
          i jejich celkové oteplování zachycují. V západní Evropě je však třeba brát výsledky modelů opatrně.
          Autoři srovnání uvádějí dvě možnosti. Buď modely podceňují odezvu proudění na oteplování, a pak jsou
          projekce pro tuto oblast příliš nízké. Nebo podceňují dlouhodobé přirozené kolísání, a pak by se rozdíl
          měl časem zmenšit. Práci, která by porovnala starší zveřejněnou projekci četnosti veder s pozdějším
          měřením, jsme v otevřené literatuře nenašli <SourceLink id={vautard}>(Vautard a kol. 2023, oddíl Discussion)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Studie se liší výchozím klimatem a vzácností vedra, ve směru a řádu změny se shodují</h2>
        <p>
          Hlavní číslo tohoto článku, 5,6 roku z deseti při oteplení o 2 °C, má oporu v jediném výpočtu. Datový
          soubor pro zprávu IPCC připravili Chao Li, první autor původní studie, a Mathias Hauser z modelů stejné
          generace. Odpovídající graf v kapitole 11 zprávy je podle popisku upravený z původní studie. Druhou nezávislou práci se stejnou definicí, tedy s desetiletým vedrem a hranicí z let
          1850–1900, jsme nenašli. Ostatní studie volí jiné výchozí klima nebo jinou vzácnost vedra. Jejich
          výsledky proto shrnuje tabulka <SourceLink id={dataset}>(Li a Hauser 2021, popis souborů)</SourceLink> <SourceLink id={chapter}>(IPCC 2021, kapitola 11, popisek obr. 11.6)</SourceLink> <SourceLink id={li}>(Li a kol. 2021, s. 3444)</SourceLink>.
        </p>
        <StudyTable />
        <p>
          Na výchozím klimatu záleží víc, než by se mohlo zdát. Původní studie určuje hranici v klimatu teplejším
          o 1 °C a desetileté vedro v ní při oteplení o 2 °C vychází 3,0krát častější. V datech pro zprávu IPCC
          je hranice určena pro roky 1850–1900 a násobek při stejném oteplení činí 5,57. Obě čísla vycházejí
          z modelů CMIP6. Zda šlo o přesně stejný výběr modelů, popis dat neuvádí. Hlavní rozdíl je v tom, od
          jakého stavu se změna měří, a jedno z druhého nelze získat prostým
          dělením <SourceLink id={li}>(Li a kol. 2021, s. 3444 a 3455)</SourceLink> <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink>.
        </p>
        <p>
          Přímé srovnání nezávislých prací je možné tam, kde mají společné výchozí klima. Následující graf ukazuje
          násobek četnosti při oteplení o 2 °C vůči klimatu teplejšímu o 1 °C. Na řádcích jsou tři různě vzácná
          vedra, takže hodnoty na různých řádcích nepopisují tutéž veličinu. Srovnávat lze poslední dva řádky,
          kde obě studie počítají padesátileté vedro.
        </p>
        <Figure id="graf-studie" file="srovnani-studii" height={318}
          alt="Při oteplení o 2 °C vůči klimatu teplejšímu o 1 °C vychází desetileté vedro 3,0krát častější s rozpětím 2,6 až 3,6 podle modelů CMIP6, dvacetileté 4,4krát častější podle modelů CMIP5 a padesátileté 5,4krát častější s rozpětím 3,8 až 7,1 podle CMIP6 a 6,2krát častější podle CMIP5.">
          Násobek četnosti vedra na světové pevnině při globálním oteplení o 2 °C. Hranice vedra je ve všech
          řádcích určena v klimatu teplejším o 1 °C, které se blíží dnešnímu stavu. Kolečka jsou mediány 20
          modelů CMIP6 a úsečky prostředních 90 % odhadů. Kosočtverce jsou mediány 26 modelů starší generace
          CMIP5, pro které studie rozpětí číselně neuvádí. Všechny hodnoty jsou výpočty modelů.
          <FigureSource>
            Graf Klimatologie.eu podle čísel z prací <SourceLink id={li}>Li a kol. (2021)</SourceLink>
          {" "}a <SourceLink id={kharin}>Kharin a kol. (2018)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Obě studie se u padesátiletého vedra shodují v mezích rozpětí. Novější generace modelů dává násobek 5,4
          s rozpětím 3,8 až 7,1, starší generace 6,17. Studie se přitom liší modely i postupem. Novější prokládá
          rozdělení zvlášť každým obdobím, starší nechává polohu a šířku rozdělení plynule záviset na globální
          teplotě. Dvacetileté vedro ze starší studie leží mezi desetiletým a padesátiletým z novější, jak
          odpovídá závislosti na vzácnosti <SourceLink id={li}>(Li a kol. 2021, s. 3452 a 3455)</SourceLink> <SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 2.2 a tab. 1)</SourceLink>.
        </p>
        <p>
          Obě generace modelů dávají podobný obraz i v dalších srovnáních. Mapy změny teploty nejteplejšího dne
          roku při oteplení o 1,5, 2 a 4 °C jsou si ve starší a novější generaci velmi podobné. Jiný rozbor
          nenašel mezi generacemi významný rozdíl ani u dvacetiletého vedra. Shoda má ovšem své meze. Všechny
          tyto práce stojí na globálních klimatických modelech a odchylky nejteplejšího dne roku od měření
          mají v obou generacích velmi podobné rozložení, což podle autorů ukazuje na společné příčiny <SourceLink id={seneviratne}>(Seneviratne a Hauser 2020, oddíl 3.1)</SourceLink> <SourceLink id={wehner}>(Wehner 2020, abstrakt a oddíl 5)</SourceLink> <SourceLink id={wehnerEvaluation}>(Wehner a kol. 2020, oddíl 3)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Spolehlivost projekce určují čtyři vlivy. Směr změny a její řád jsou doložené dvěma generacemi modelů,
          dvěma statistickými postupy i měřením. Přesná hodnota závisí na rozdílech mezi modely, které při
          oteplení o 2 °C dávají 3,8 až 6,0 roku z deseti. O tom, které úrovně oteplení svět dosáhne a kdy,
          rozhodují emise. Pro jednotlivé místo a desetiletí přidává nejistotu přirozené kolísání. V oblastech,
          kde se mění proudění nebo kde hraje roli zavlažování a využití půdy, mohou modely skutečný vývoj
          podceňovat i přeceňovat <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink> <SourceLink id={vautard}>(Vautard a kol. 2023, oddíl Discussion)</SourceLink> <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2022, oddíl 6)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Rozdíly mezi modely.</strong> Prostředních 90 % výpočtů leží při oteplení o 2 °C mezi 3,77 a 6,03 roku z deseti. Modely se liší hlavně v odezvě jednotlivých oblastí na stejné
            globální oteplení. Při oteplení kolem 1,5 °C je tento rozptyl u nejteplejšího dne roku v nové generaci
            modelů ve většině oblastí větším zdrojem nejistoty než rozdíly v globální citlivosti modelů.
            Zahrnuje i přirozené kolísání mezi desetiletími. Autoři ho s odkazem na starší práce spojují
            s ději na pevnině, například s půdní vlhkostí <SourceLink id={dataset}>(Li a Hauser 2021)</SourceLink> <SourceLink id={seneviratne}>(Seneviratne a Hauser 2020, abstrakt a oddíly 3.4 a 4)</SourceLink>.
          </p>
          <p>
            <strong>Emise a čas.</strong> Výsledek je vztažen k úrovni oteplení, nikoli k roku. Nejistota
            z citlivosti modelů se tím přesouvá do doby, kdy úroveň nastane. Průměrný rok dosažení 2 °C se mezi
            středními a velmi vysokými emisemi liší o 13 let a jednotlivé modely se rozcházejí
            ještě více <SourceLink id={wehner}>(Wehner 2020, tab. 1 a oddíl 5)</SourceLink>.
          </p>
          <p>
            <strong>Přechodný a ustálený stav.</strong> Výpočty zachycují klima, které se stále otepluje. Oceán
            se ohřívá se zpožděním, takže pevnina je při dané globální teplotě teplejší, než by byla po ustálení.
            Extrémy na pevnině proto mohou vycházet o něco vyšší než v ustáleném klimatu stejné
            teploty <SourceLink id={wehner}>(Wehner 2020, oddíl 2)</SourceLink>.
          </p>
          <p>
            <strong>Přirozené kolísání a místní měřítko.</strong> Odhad změn vzácných událostí z jednoho běhu
            modelu a krátkých období je na malém území nejistý. Spolehlivé místní projekce podle autorů vyžadují
            velké soubory opakovaných běhů téhož modelu. Čísla tohoto článku jsou mediány pro celou
            pevninu <SourceLink id={li}>(Li a kol. 2021, s. 3455–3456)</SourceLink>.
          </p>
          <p>
            <strong>Proudění a chybějící děje.</strong> V západní Evropě rostou teploty nejteplejších dnů
            rychleji než v téměř všech výpočtech. Tak velký příspěvek změny proudění, jaký vychází z měření, neměl
            žádný ze 170 výpočtů, u kterých jej šlo určit. Modely
            starší generace neobsahují zavlažování, které nejteplejší dny ochlazuje. Podle autorů lze tam, kde
            chybějící děje hrají roli, stanovit pro lidský vliv na vedra jen dolní nebo horní mez <SourceLink id={vautard}>(Vautard a kol. 2023, oddíly Results a Discussion)</SourceLink> <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2022, oddíly 4 a 6)</SourceLink>.
          </p>
          <p>
            <strong>Měření použitá ke srovnání.</strong> Pořadí modelů podle shody s měřením závisí na tom,
            se kterou reanalýzou nebo staničním souborem se porovnávají. Autoři srovnání označují nejistotu
            měření za větší zdroj nejistoty než statistický odhad a podrobně ji nezkoumali. Hranice z let
            1850–1900 navíc pochází z modelů, protože celosvětový staniční soubor začíná rokem 1901 <SourceLink id={kim}>(Kim a kol. 2020, oddíl 3.3)</SourceLink> <SourceLink id={wehnerEvaluation}>(Wehner a kol. 2020, oddíly 3 a 6)</SourceLink> <SourceLink id={estrada}>(Estrada a kol. 2023, oddíl Methods, Data)</SourceLink>.
          </p>
          <p>
            <strong>Definice.</strong> Výsledek závisí na vzácnosti vedra a na období, ve kterém je hranice
            určena. Padesátileté vedro přibývá poměrně rychleji než desetileté a hranice z klimatu teplejšího
            o 1 °C dává menší násobky než hranice z let 1850–1900. Článek sleduje jediný nejteplejší den roku,
            nikoli délku vln veder <SourceLink id={kharin}>(Kharin a kol. 2018, oddíl 4)</SourceLink> <SourceLink id={li}>(Li a kol. 2021, s. 3455)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Ze souborů lze znovu nakreslit všechny grafy článku a zopakovat zpracování měření z pražského Klementina.</p>
          <FileList files={[
            { href: `${media}/data.json`, label: "čísla ze studií s původem každé hodnoty" },
            { href: `${media}/cetnost.json`, label: "data hlavního grafu s původem a licencí" },
            { href: `${media}/hodnoty.json`, label: "četnost a teplota desetiletého a padesátiletého vedra" },
            { href: `${media}/oblasti.json`, label: "původní poměry četností podle oblastí" },
            { href: `${media}/TXx_freq_change_10_year_event.csv`, label: "četnost desetiletého vedra, původní data" },
            { href: `${media}/TXx_intens_change_10_year_event.csv`, label: "teplota desetiletého vedra, původní data" },
            { href: `${media}/TXx_freq_change_50_year_event.csv`, label: "četnost padesátiletého vedra, původní data" },
            { href: `${media}/TXx_intens_change_50_year_event.csv`, label: "teplota padesátiletého vedra, původní data" },
            { href: `${media}/klementinum.csv`, label: "60 ročních maxim z Klementina s daty měření" },
            { href: `${media}/klementinum.py`, label: "skript, který zpracovává měření z Klementina" },
            { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
          ]} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Vedro, které se v letech 1850–1900 na daném místě vracelo průměrně jednou za deset let, by se při
            globálním oteplení o 2 °C vracelo v 5,6 roku z deseti, s rozpětím modelů 3,8 až 6,0. Čísla jsou mediány pro světovou pevninu z modelů
            CMIP6 <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink> <SourceLink id={li}>(Li a kol. 2021)</SourceLink>.
          </p>
          <p>
            Při oteplení o 1 °C, které se blíží dnešnímu stavu, dávají modely 2,8 roku z deseti a při 1,5 °C
            4,1 roku. Při oteplení o 4 °C by starou hranici překonával nejteplejší den téměř každý rok <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6)</SourceLink> <SourceLink id={li}>(Li a kol. 2021)</SourceLink>.
          </p>
          <p>
            Četnost roste, protože se rozdělení ročních maxim posouvá k vyšším teplotám a místní hranice zůstává
            na místě. Desetileté vedro je při oteplení o 2 °C také o 2,6 °C teplejší. Vzácnější vedra přibývají
            poměrně rychleji: padesátileté vedro má při 2 °C roční pravděpodobnost 28 % místo 2 % <SourceLink id={kharin}>(Kharin a kol. 2018)</SourceLink> <SourceLink id={dataset}>(Li a Hauser 2021)</SourceLink>.
          </p>
          <p>
            Kdy svět jednotlivých úrovní dosáhne, závisí na emisích. Oteplení o 2 °C vychází v průměru modelů na rok 2053
            při středních a 2040 při velmi vysokých emisích <SourceLink id={wehner}>(Wehner 2020, tab. 1)</SourceLink>.
          </p>
          <p>
            Poměrně nejvíc přibývá veder v nízkých zeměpisných šířkách. Projekci desetiletého vedra pro Česko
            jsme nenašli. Ve střední Evropě vychází dvacetileté vedro určené v klimatu blízkém dnešnímu při oteplení o 2 °C 3,90krát častější. Teplota nejteplejšího dne roku tam při velmi vysokých emisích vzroste do konce století podle mediánu modelů o 9,5 °C, po zúžení výpočtů podle měření o 7,5 °C <SourceLink id={li}>(Li a kol. 2021)</SourceLink> <SourceLink id={kharin}>(Kharin a kol. 2018)</SourceLink> <SourceLink id={vogel2018}>(Vogel a kol. 2018)</SourceLink>.
          </p>
          <p>
            Modely dobře vystihují rozložení veder na pevnině i jejich celkové oteplování. V západní Evropě
            však teplota nejteplejšího dne roste rychleji než v 269 z 273 výpočtů, takže tamní projekce mohou
            být příliš nízké. Hlavní číslo stojí na jediném výpočtu se stejnou definicí. Směr změny
            a její řád potvrzuje nezávislá studie starší generace modelů i měření. Závislost na vzácnosti
            potvrzuje starší generace modelů <SourceLink id={kim}>(Kim a kol. 2020)</SourceLink> <SourceLink id={chapter}>(IPCC 2021, kapitola 11, oddíl 11.3.3)</SourceLink> <SourceLink id={vautard}>(Vautard a kol. 2023)</SourceLink> <SourceLink id={kharin}>(Kharin a kol. 2018)</SourceLink> <SourceLink id={estrada}>(Estrada a kol. 2023)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
