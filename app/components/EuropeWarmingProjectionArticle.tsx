import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import estimate from "../../public/media/projekce/otepleni-evropy/odhad.json";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/otepleni-evropy";
const observation = "/pozorovani/gmst/";
const globalArticle = "/projekce/globalni-otepleni/";
const ownData = "DATA_Projekce_Otepleni_Evropy_2026";
const berkeley = "DATA_Berkeley_Earth_LatLong1";
const berkeleyMethod = "DOI_10_5194_essd_12_3469_2020";
const cmip6 = "DATA_CMIP6_Google_Cloud";
const chapter4 = "DOI_10_1017_9781009157896_006";
const spm = "DOI_10_1017_9781009157896_001";
const spmData = "DOI_10_5285_98af2184e13e4b91893ab72f301790db";
const atlas = "DOI_10_1017_9781009157896_021";
const atlasPaper = "DOI_10_1038_s41597_022_01739_y";
const regions = "DOI_10_5194_essd_12_2959_2020";
const oneill = "DOI_10_5194_gmd_9_3461_2016";
const byrne = "DOI_10_1073_pnas_1722312115";
const vogel = "DOI_10_1002_2016GL071235";
const kuma = "DOI_10_5281_zenodo_25012784";
const kalisoras = "DOI_10_5194_acp_26_9413_2026";
const schumacher = "DOI_10_1038_s43247_024_01332_8";
const boe = "DOI_10_1088_1748_9326_ab8a89";
const oldenborgh = "DOI_10_5194_cp_5_1_2009";
const ribes = "DOI_10_5194_esd_13_1397_2022";
const qasmi = "DOI_10_1126_sciadv_abo6872";
const brunner = "DOI_10_1175_JCLI_D_19_0953_1";
const palmer = "DOI_10_5194_esd_14_457_2023";
const schwingshackl = "DOI_10_1088_1748_9326_ab4949";
const holtanova = "DOI_10_3389_feart_2022_1018661";
const meitner = "DOI_10_3390_atmos14091442";
const westen = "DOI_10_1126_sciadv_adk1189";
const bellomo = "DOI_10_1038_s41467_021_24015_w";
const naturalEarth = "DATA_Natural_Earth_Countries";

const degrees = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const scenarios = [
  ["SSP1-2.6", "nízké emise"], ["SSP2-4.5", "střední emise"],
  ["SSP3-7.0", "vysoké emise"], ["SSP5-8.5", "velmi vysoké emise"],
] as const;
const tableRows = [
  ["evropa", "rok", "2041-2060", "Evropa, polovina století"], ["evropa", "rok", "2081-2100", "Evropa, konec století"],
  ["evropa", "zima", "2081-2100", "Evropa, zima"], ["evropa", "léto", "2081-2100", "Evropa, léto"],
  ["cesko", "rok", "2041-2060", "Česko, polovina století"], ["cesko", "rok", "2081-2100", "Česko, konec století"],
] as const;
const warming = estimate.warming as Record<string, number[]>;

const dataFiles = [
  { href: `${media}/odhad.json`, label: "Výsledky výpočtu: odhady, poměry a naměřené oteplení" },
  { href: `${media}/modely-obdobi.csv`, label: "Hodnoty jednotlivých modelů za sledovaná období" },
  { href: `${media}/mapa.csv`, label: "Hodnoty mapy s rozpětím" },
  { href: `${media}/oblasti.csv`, label: "Hodnoty a trendy jednotlivých výpočtů v evropských oblastech" },
  { href: `${media}/mereni.csv`, label: "Naměřené roční hodnoty" },
  { href: `${media}/modely.py`, label: "Zpracování modelů CMIP6 a mapy" },
  { href: `${media}/oblasti.py`, label: "Výběr a zpracování oblastí" },
  { href: `${media}/mereni.py`, label: "Zpracování měření" },
  { href: `${media}/vypocet.py`, label: "Výpočet odhadu" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů" },
];

type FigureProps = { id: string; file: string; height: number; alt: string; extra?: [file: string, label: string]; children: ReactNode };

function Figure({ id, file, height, alt, extra, children }: FigureProps) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        { href: `${media}/odhad.json`, label: "data" },
        ...(extra ? [{ href: `${media}/${extra[0]}`, label: extra[1] }] : []),
        { href: `${media}/graf.py`, label: "skript" },
      ]} />
    </ArticleFigure>
  );
}

function Estimate({ id }: { id: string }) {
  const [middle, low, high] = warming[id];
  return <td>{degrees.format(middle)}<small>({degrees.format(low)}–{degrees.format(high)})</small></td>;
}

function EstimateTable() {
  return (
    <details className="method-details">
      <summary>Tabulka odhadů pro Evropu a Česko</summary>
      <div className={styles.tableScroll}>
        <table className={`${styles.table} ${styles.studyTable}`}>
          <caption>Oteplení ve °C oproti průměru let 1850–1900. V závorce je prostředních 90 % výpočtů.</caption>
          <thead>
            <tr>
              <th scope="col">Oblast a období</th>
              {scenarios.map(([id, name]) => <th key={id} scope="col">{name}<small>{id}</small></th>)}
            </tr>
          </thead>
          <tbody>
            {tableRows.map(([area, season, period, label]) => (
              <tr key={label}>
                <th scope="row">{label}<small>{period.replace("-", "–")}</small></th>
                {scenarios.map(([id]) => <Estimate key={id} id={`${area} ${season} ${id} ${period}`} />)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        Zima je průměr prosince, ledna a února, léto průměr června, července a srpna. Všechny hodnoty jsou
        dvacetileté průměry <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Odhady oteplení Evropy a jejích částí, jak je studie zveřejnily</caption>
      <thead>
        <tr>
          <th scope="col">Studie</th>
          <th scope="col">Výsledek</th><th scope="col">Postup</th><th scope="col">Oblast a období</th><th scope="col">Co rozpětí vyjadřuje</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Ribes a kol. 2022<small>27 modelů CMIP6</small></th>
          <td>Střední emise 3,8 °C (2,9 až 4,8), velmi vysoké 6,7 °C (5,2 až 8,2)</td>
          <td>Modely zúžené naměřenou teplotou světa i Francie</td>
          <td>Francie, rok 2100 proti letům 1900–1930</td>
          <td>Prostředních 90 % (5. až 95. percentil) odezvy na vnější vlivy, bez přirozeného kolísání</td>
        </tr>
        <tr>
          <th scope="row">Brunner a kol. 2020<small>osm postupů zúžení</small></th>
          <td>Střední Evropa 2,2 až 2,4 °C, Středomoří 2,4 až 2,8 °C, severní Evropa 1,6 až 2,3 °C</td>
          <td>Modely vážené nebo vybírané podle shody s měřením</td>
          <td>Léto 2041–2060 proti letům 1995–2014, velmi vysoké emise</td>
          <td>Rozdíl mezi středními hodnotami jednotlivých postupů</td>
        </tr>
        <tr>
          <th scope="row">Kuma a kol. 2026<small>preprint, 16 výpočtů</small></th>
          <td>Britské ostrovy 1 až 2 °C, střední Evropa a Balkán 4 až 5 °C, východní Evropa a Skandinávie 5 až 6 °C</td>
          <td>Jeden podrobný regionální model řízený šesti modely CMIP6</td>
          <td>Zima 2071–2100 proti letům 1991–2020, vysoké emise</td>
          <td>Rozdíly mezi místy uvnitř oblasti, nikoli nejistota</td>
        </tr>
        <tr>
          <th scope="row">Naše spojení měření a modelů<small>31 modelů CMIP6</small></th>
          <td>Střední emise 3,7 °C (2,8 až 4,9), velmi vysoké 5,9 °C (4,4 až 7,8)</td>
          <td>Globální oteplení podle IPCC krát poměr Evropy ku světu, k tomu naměřené oteplení</td>
          <td>Evropská pevnina, 2081–2100 proti letům 1850–1900</td>
          <td>Prostředních 90 % výpočtů</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function EuropeWarmingProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Při středních emisích skleníkových plynů vychází evropská pevnina v průměru let 2081–2100 o 3,7 °C teplejší
          než v letech 1850–1900. Prostředních 90 % výpočtů (5. až 95. percentil) leží mezi 2,8 a 4,9 °C. Při nízkých emisích vychází
          2,6 °C a při velmi vysokých 5,9 °C <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Čísla jsme spočítali z naměřeného oteplení Evropy, z hodnocení
          globálního oteplení a z poměru, ve kterém se Evropa a svět oteplují v 31 klimatických
          modelech <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, tab. 4.5)</SourceLink>.
        </p>
        <p>
          Evropa se tak při středních emisích oteplí zhruba o stupeň víc než celý svět, pro který vychází 2,7 °C.
          Velkou část této změny už zachytily teploměry. V průměru let 2015–2024 byla evropská pevnina teplejší
          o 2,2 °C <SourceLink id={spm}>(IPCC 2021, tab. SPM.1)</SourceLink> <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Podobně velké oteplení vychází i jiným postupem. Francouzští klimatologové zúžili výsledky modelů pro svou
          zemi podle měření světa i Francie. Pro rok 2100 při středních emisích uvádějí 3,8 °C s rozpětím 2,9 až
          4,8 °C oproti letům 1900–1930 <SourceLink id={ribes}>(Ribes a kol. 2022, abstrakt a oddíl 4.1)</SourceLink>.
        </p>
        <p>
          Výklad začíná tím, co už se v Evropě naměřilo a co její teplotu řídí. Potom ukazuje výpočet a jeho výsledky
          podle emisí, období, místa a části roku. Samostatný oddíl patří Česku. Závěr porovnává modely s měřením
          a vysvětluje, proč se studie rozcházejí.
        </p>

        <h2 id="vychozi-stav">Evropská pevnina je už o 2,2 °C teplejší než v letech 1850–1900</h2>
        <p>
          Teplotu vzduchu měří meteorologické stanice ve výšce kolem dvou metrů nad zemí. Jejich údaje se očistí od
          vlivu stěhování stanic a výměny přístrojů a přepočtou se do pravidelné sítě. Postup popisuje
          oddíl <a className="text-link" href={`${observation}#mereni-vzduchu`}>o měření teploty vzduchu</a> v našem
          článku o pozorování. Pro Evropu jsme použili měsíční síť organizace Berkeley Earth s krokem jednoho stupně
          zeměpisné šířky a délky <SourceLink id={berkeleyMethod}>(Rohde a Hausfather 2020)</SourceLink> <SourceLink id={berkeley}>(Berkeley Earth, měsíční síť)</SourceLink>.
        </p>
        <p>
          Evropou se v tomto článku rozumí pevnina mezi 25° západní a 40° východní délky a mezi 34° a 72° severní
          šířky. Oblast sahá od Islandu po Moskvu a zahrnuje také část Turecka a severní pobřeží Afriky. Průměr je
          vážený plochou, takže výsledek nezávisí na tom, kde je stanic víc.
        </p>
        <p>
          V průměru let 2015–2024 byla tato pevnina o 2,2 °C teplejší než v letech 1850–1900. Celý svět včetně oceánů
          se podle stejného zpracování za tutéž dobu oteplil o 1,3 °C. Nejteplejším rokem Evropy do konce roku 2024,
          kterým použitý soubor končí, byl právě rok 2024 s odchylkou 2,9 °C <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Od roku 1980 do roku 2024 se evropská pevnina oteplovala průměrně o 0,46 °C za desetiletí, svět o 0,20 °C <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Tempo v zimě a v létě bylo přitom téměř stejné. Oproti 19. století se víc oteplily zimy, v posledním
          desetiletí o 2,8 °C, zatímco léta o 2,0 °C <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Všechna čísla o oteplení v tomto článku jsou ve stupních Celsia a vyjadřují změnu oproti průměru let
          1850–1900, pokud u nich není výslovně uvedeno jiné období. V 19. století měřilo méně stanic, a proto je
          výchozí průměr méně jistý než dnešní hodnoty. Berkeley Earth uvádí pro dvacetiletý průměr Evropy kolem roku
          1875 nejistotu 0,2 °C, pro průměr kolem roku 2004 jen 0,04 °C. Nejistotu výchozího období proto náš výpočet
          zahrnuje <SourceLink id={berkeley}>(Berkeley Earth, soubor pro Evropu)</SourceLink>.
        </p>

        <h2 id="co-ridi">Evropu ohřívají skleníkové plyny a místní vlivy oteplení zesilují</h2>
        <p>
          O konečné teplotě rozhoduje především to, o kolik se oteplí celý svět. To závisí na množství vypuštěných
          skleníkových plynů a na citlivosti klimatu, jak vysvětluje
          projekce <a className="text-link" href={`${globalArticle}#co-ridi`}>globálního oteplení</a>. Evropa se
          od světového průměru liší několika vlastnostmi, které její oteplení mění.
        </p>
        <p>
          První z nich je, že jde o pevninu. Nad oceánem spotřebuje část přijaté energie odpar vody. Nad pevninou je
          vody k odpařování méně, vzduch je sušší a při stejném zásahu do klimatu se povrch oteplí víc. V měření
          z let 1979–2016 se pevnina oteplovala o 42 % rychleji než oceán. Tento výsledek platí pro pás mezi 40°
          jižní a 40° severní šířky, takže většinu Evropy přímo nezahrnuje <SourceLink id={byrne}>(Byrne a O’Gorman 2018, abstrakt)</SourceLink>.
        </p>
        <p>
          Na severu a východě Evropy přispívá v zimě sníh. Když ho ubude, tmavší povrch pohltí víc slunečního záření
          a vzduch se ohřeje dál. Děj rozebírá článek o <a className="text-link" href="/mechanismy/odrazivost-snehu-a-ledu-jako-zpetna-vazba/">odrazivosti
          sněhu a ledu</a>. Autoři podrobných výpočtů pro Evropu uvádějí úbytek sněhu a rychlé oteplování Arktidy
          jako možná vysvětlení, proč se severovýchod v zimě otepluje nejvíc. Jejich podíl
          nevyčíslují <SourceLink id={kuma}>(Kuma a kol. 2026, preprint, oddíl 4.1)</SourceLink>.
        </p>
        <p>
          V létě oteplení zesiluje vyschlá půda. Suchá půda odpaří méně vody a větší část slunečního tepla ohřeje
          vzduch. V pokusu s pěti modely připadlo na tuto vazbu ve střední Evropě 75 % toho, o co se nejteplejší den
          roku oteplil víc než svět. Pokus popisuje
          oddíl <a className="text-link" href="/mechanismy/mechanismy-vln-veder/#pokus-s-pudou">o pokusu s půdou</a>. Výsledek
          platí pro nejteplejší den, nikoli pro průměr celého léta <SourceLink id={vogel}>(Vogel a kol. 2017, oddíl 3.3)</SourceLink>.
        </p>
        <p>
          Evropa se navíc oteplila i díky čistšímu vzduchu. Drobné částice z průmyslu a dopravy, takzvané aerosoly,
          odrážejí sluneční záření a povrch ochlazují. Od 80. let jich nad Evropou výrazně ubylo a dříve zakryté
          oteplení se projevilo. Ve středomořské oblasti připadla na úbytek aerosolů přibližně polovina oteplení mezi
          70. lety 20. století a desetiletím 2005–2014, v osmi modelech 0,66 z 1,34 °C. Jak částice sluneční záření
          odrážejí, vysvětluje článek o <a className="text-link" href="/mechanismy/prumyslove-aerosoly-a-oblaka/#rozptyl-svetla">průmyslových
          aerosolech</a>. <SourceLink id={kalisoras}>(Kalisoras a kol. 2026, oddíl 3.5 a tab. 7)</SourceLink>
        </p>
        <p>
          Posledním vlivem je proudění vzduchu. V západní polovině západní a střední Evropy se léta mezi roky 1980
          a 2022 oteplila o 2,3 °C. Asi 0,7 °C z toho připadá na změny proudění. Zda
          tuto změnu způsobily skleníkové plyny, nebo přirozené kolísání, studie
          nerozhodla <SourceLink id={schumacher}>(Schumacher a kol. 2024, oddíly Results a Discussion)</SourceLink>.
        </p>
        <p>
          Pro budoucnost je důležité, že úbytek aerosolů je z velké části jednorázový. Vzduch, který už je čistší,
          nemůže dalším čištěním uvolnit stejně velké oteplení znovu. Skleníkové plyny naproti tomu povrch ohřívají
          tím víc, čím víc jich přibývá.
        </p>

        <h2 id="vypocet">Odhad spojuje měření s poměrem Evropy ku světu v modelech</h2>
        <p>
          Zadáním výpočtu jsou čtyři scénáře emisí od nízkých po velmi vysoké. Každý předepisuje vývoj skleníkových
          plynů, aerosolů a využití půdy do roku 2100. V tabulkách a datech mají scénáře označení SSP1-2.6 (nízké emise),
          SSP2-4.5 (střední), SSP3-7.0 (vysoké) a SSP5-8.5 (velmi vysoké). Scénář je předpoklad a jeho pravděpodobnost se neudává. Podrobně
          scénáře představuje oddíl <a className="text-link" href={`${globalArticle}#pet-scenaru`}>o pěti
          scénářích</a> v článku o globálním oteplení <SourceLink id={oneill}>(O’Neill a kol. 2016, abstrakt a oddíl 3)</SourceLink>.
        </p>
        <p>
          Teplotu pro tyto scénáře spočítaly globální modely v mezinárodním porovnání klimatických modelů CMIP6. Stáhli jsme
          měsíční teplotu vzduchu u povrchu ze 31 modelů, z každého jeden výpočet. V síti každého modelu jsme vybrali
          evropskou pevninu a spočítali její průměr. Totéž jsme udělali pro celou planetu. Nízké emise počítalo 30
          a vysoké 27 z těchto modelů <SourceLink id={cmip6}>(CMIP6, veřejná kopie archivu)</SourceLink>.
        </p>
        <p>
          Surové teploty modelů jsme nepoužili přímo, protože mnohé z nich oteplují celý svět rychleji, než odpovídá
          měření. V letech 1980–2024 má prostřední model tempo 0,25 °C za desetiletí, naměřeno bylo 0,20 °C. Zpráva Mezivládního panelu pro změnu klimatu (IPCC) proto globální výsledky modelů zúžila podle měření a podle citlivosti klimatu určené z více druhů
          důkazů. Z modelů jsme převzali jen to, kolikrát víc než svět se v nich oteplí
          Evropa <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet z 31 modelů)</SourceLink> <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4)</SourceLink>.
        </p>
        <p>
          Výpočet má tři vstupy. Prvním je další oteplení světa od let 1995–2014 podle hodnocení IPCC, při středních
          emisích 1,8 °C. Druhým je poměr Evropy ku světu, jehož prostřední hodnota je 1,27. Třetím je oteplení, které
          v Evropě proběhlo už do let 1995–2014. To činí podle měření 1,39 °C. Vynásobením prvních dvou čísel
          a přičtením třetího vyjde 3,7 °C <SourceLink id={spmData}>(Fyfe a kol. 2021, data k obr. SPM.8)</SourceLink> <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <Figure id="schema-vypoctu" file="vypocet" height={494}
          alt="Schéma výpočtu pro střední emise. Další globální oteplení 1,8 °C s rozpětím 1,2 až 2,6 °C se násobí poměrem Evropy ku světu 1,27 s rozpětím 0,85 až 1,62. K výsledku se přičte naměřené oteplení 1,39 °C. Vychází 3,7 °C s rozpětím 2,8 až 4,9 °C.">
          Z čeho se skládá odhad pro střední emise a roky 2081–2100. Modře orámované kroky pocházejí z modelů, červeně
          orámovaný krok z měření. První číslo je střední odhad, v závorce je rozpětí, tedy prostředních 90 % výpočtů.{" "}
          <FigureSource>Schéma Klimatologie.eu podle <SourceLink id={spmData}>dat k obrázku SPM.8 zprávy IPCC (2021)</SourceLink>,
          {" "}<SourceLink id={cmip6}>výstupů modelů CMIP6</SourceLink> a <SourceLink id={berkeley}>měření Berkeley
          Earth</SourceLink>. Vlastní schéma připravené s pomocí AI, CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          Prostředních 90 % výpočtů jsme získali z dvou set tisíc náhodných výběrů. Pokaždé se vylosovalo globální oteplení z rozpětí
          IPCC, poměr z jednoho z modelů a chyba měření výchozího období. Pátý percentil je hodnota, pod kterou skončilo
          pět výsledků ze sta. Devadesátý pátý percentil je hodnota, nad kterou jich skončilo také pět.
          Pravděpodobnost, že skutečná teplota do rozpětí spadne, to přesně neudává. Všem modelům totiž může chybět
          stejný děj.
        </p>
        <p>
          Výběr předpokládá, že poměr nezávisí na tom, jak moc se v modelu otepluje svět. Ověřili jsme to. Korelační
          koeficient mezi oběma veličinami leží podle scénáře mezi −0,32 a −0,08, vztah je tedy slabý. Hodnota −1 nebo
          1 by znamenala přesnou závislost, nula žádnou. Pátý scénář s velmi nízkými emisemi neuvádíme. Má ho jen
          jedenáct z použitých modelů a svět se v něm oteplí tak málo, že poměr vychází v jednotlivých modelech od 0,4
          do 4,0 <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>

        <h2 id="co-vychazi">Na konci století vychází podle emisí 2,6 až 5,9 °C</h2>
        <p>
          Graf ukazuje výsledek pro čtyři scénáře. Kosočtverec patří průměru let 2081–2100, kolečko pod ním průměru
          let 2041–2060. Svislá přerušovaná čára připomíná, kolik se už naměřilo.
        </p>
        <Figure id="graf" file="odhad" height={384}
          extra={["modely-obdobi.csv", "data modelů"]}
          alt="Oteplení evropské pevniny v letech 2081–2100 oproti letům 1850–1900: 2,6 °C při nízkých emisích s rozpětím 1,9 až 3,7, 3,7 °C při středních s rozpětím 2,8 až 4,9, 5,0 °C při vysokých s rozpětím 3,8 až 6,4 a 5,9 °C při velmi vysokých s rozpětím 4,4 až 7,8. V letech 2041–2060 vychází 2,5, 2,9, 3,1 a 3,5 °C. Naměřené oteplení v letech 2015–2024 je 2,2 °C.">
          Oteplení evropské pevniny oproti průměru let 1850–1900. Plný kosočtverec je medián výpočtu pro roky
          2081–2100, prázdné kolečko pro roky 2041–2060. Medián je prostřední hodnota, nad kterou i pod kterou leží
          polovina výsledků. Úsečky ukazují prostředních 90 % výpočtů při daném scénáři. Přerušovaná čára je měření, vše ostatní
          výpočet.{" "}
          <FigureSource>Výpočet a graf Klimatologie.eu z <SourceLink id={cmip6}>výstupů CMIP6</SourceLink>,
          {" "}<SourceLink id={spmData}>dat IPCC (CC BY 4.0)</SourceLink> a <SourceLink id={berkeley}>měření Berkeley
          Earth (CC BY-NC 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Mezi nízkými a velmi vysokými emisemi je na konci století rozdíl více než tří stupňů. Rozpětí těchto dvou
          scénářů se nepřekrývají. Při nízkých emisích zůstává oteplení nejblíže dnešku, protože nad naměřených 2,2 °C
          přibudou asi čtyři desetiny. Při velmi vysokých emisích by se Evropa proti dnešku oteplila ještě o víc než
          tři a půl stupně <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Rozpětí uvnitř jednoho scénáře vzniká ze dvou zdrojů podobné velikosti. Není jisté, o kolik se při daných
          emisích oteplí svět, a modely se neshodují ani v tom, kolikrát víc se oteplí Evropa. Při středních emisích
          leží poměr u prostředních 90 % modelů mezi 0,85 a 1,62. Tři modely tedy počítají, že se Evropa bude dál
          oteplovat o něco pomaleji než svět <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet z 31 modelů)</SourceLink>.
        </p>
        <EstimateTable />

        <h2 id="prubeh">Kolem poloviny století se scénáře liší asi o jeden stupeň</h2>
        <p>
          V průměru let 2041–2060 vychází při nízkých emisích 2,5 °C a při velmi vysokých 3,5 °C. Rozpětí všech čtyř
          scénářů se do velké míry kryjí. Při nízkých emisích se teplota ve druhé polovině století téměř nemění.
          Při středních přibude ještě asi osm desetin stupně a při velmi vysokých přes dva
          stupně <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <Figure id="graf-prubeh" file="prubeh" height={400}
          extra={["mereni.csv", "data měření"]}
          alt="Naměřená odchylka evropské pevniny kolísá v letech 1950 až 1985 kolem 0,5 °C a potom roste na 2,2 °C v desetiletí 2015–2024. Výpočet od roku 2016 se do roku 2040 podle scénářů liší málo. Ke konci století vychází přibližně 2,6 °C při nízkých, 3,8 °C při středních, 5,3 °C při vysokých a 6,4 °C při velmi vysokých emisích.">
          Oteplení evropské pevniny oproti průměru let 1850–1900. Plné čáry jsou měření, silná udává průměr daného roku
          a devíti předchozích. Přerušované čáry jsou mediány výpočtu pro čtyři scénáře a světlé pásy prostředních 90 % výpočtů u nízkých a velmi vysokých emisí. Výpočet ukazuje vyrovnaný průběh, skutečné roky budou kolem něj
          kolísat. Poslední bod patří roku 2097, a proto leží u rostoucích scénářů výš než průměr let 2081–2100.{" "}
          <FigureSource>Výpočet
          a graf Klimatologie.eu z <SourceLink id={spmData}>dat IPCC (CC BY 4.0)</SourceLink>, <SourceLink id={cmip6}>výstupů
          CMIP6</SourceLink> a <SourceLink id={berkeley}>měření Berkeley Earth (CC BY-NC 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Měření se od výpočtu na jeho začátku mírně odchyluje. Pro rok 2019 dává výpočet 1,8 °C, kdežto naměřený
          průměr let 2015–2024 je 2,2 °C. Poslední desetiletí tedy bylo v Evropě teplejší, než odpovídá prostřednímu
          modelu. Leží při horním okraji rozpětí nebo těsně nad ním. Co z toho plyne pro spolehlivost, rozebírá
          oddíl o srovnání s měřením <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Jednotlivé roky se budou od čáry dál lišit. V letech 1850–1900 se roční průměry evropské pevniny odchylovaly
          od svého průměru typicky o 0,4 °C. I při pokračujícím oteplování proto po rekordním roce může přijít několik chladnějších. O dlouhodobé
          změně vypovídá až průměr delšího období <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink>.
        </p>

        <h2 id="kde">Nejvíc se oteplí severovýchod, nejméně Britské ostrovy</h2>
        <p>
          Uvnitř Evropy se oteplení liší víc než dvojnásobně. Mapa ukazuje, o kolik se dané místo oteplí, když se svět
          oteplí o 1 °C. Hodnota 1,5 tedy znamená, že při dalším globálním oteplení o dva stupně se místo oteplí
          o tři. Takové vyjádření lze použít pro každý scénář. Počítali jsme je ze změny mezi roky 1995–2014
          a 2081–2100 při středních emisích.
        </p>
        <Figure id="mapa" file="mapa" height={478}
          extra={["mapa.csv", "data mapy"]}
          alt="Tři mapy Evropy. V celoročním průměru se nejvíc otepluje severovýchod Evropy, přes 1,6 °C na stupeň globálního oteplení, a nejméně Britské ostrovy, méně než 1 °C. V zimě je rozdíl mezi severovýchodem a západem ještě větší. V létě se nejvíc otepluje vnitrozemí Španělska, Balkán a Turecko, přes 1,6 °C. Česko má v celoročním průměru asi 1,2 °C, v zimě 1,1 °C a v létě 1,4 °C.">
          Oteplení pevniny na 1 °C dalšího globálního oteplení, medián 31 modelů CMIP6 při středních emisích. Tmavší
          barva znamená větší oteplení, silná čára hranici Česka. Pole mají velikost jednoho stupně, většina modelů
          však počítá v síti hrubší, takže mapa nevystihuje jednotlivá pohoří ani města. Celá mapa je výpočet.{" "}
          <FigureSource>Klimatologie.eu z <SourceLink id={cmip6}>výstupů CMIP6</SourceLink>, obrysy
          států <SourceLink id={naturalEarth}>Natural Earth (volné dílo)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          V severozápadním Rusku a v Laponsku vychází 1,7 °C na každý stupeň globálního oteplení. V Británii je to
          0,8 °C, protože její teplotu tlumí okolní oceán. Ve většině střední Evropy leží hodnoty mezi 1,0
          a 1,4 °C. Asi na 7 % vyznačené pevniny vychází v ročním průměru oteplení menší než
          světové <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet z 31 modelů)</SourceLink>.
        </p>
        <p>
          Rozdíl mezi západem a východem potvrzují podrobnější výpočty. Regionální model s krokem 12 kilometrů, řízený
          šesti modely CMIP6, dává při vysokých emisích pro zimy na konci století nad Britskými ostrovy oteplení 1 až
          2 °C oproti letům 1991–2020. Nad východní Evropou a Skandinávií vychází 5 až 6 °C. Práce zatím neprošla
          recenzním řízením <SourceLink id={kuma}>(Kuma a kol. 2026, preprint, oddíl 4.1)</SourceLink>.
        </p>

        <h2 id="rocni-doby">Na severu a východě se nejvíc oteplí zima, ve Středomoří léto</h2>
        <p>
          Roční průměr skrývá opačné chování severu a jihu. Pro srovnání jsme použili čtyři oblasti, do kterých Evropu
          dělí pracovní skupina I IPCC. Severní oblast zahrnuje Skandinávii, většinu Britských ostrovů a severozápad Ruska, západní
          a střední sahá od Francie po západní Rusko. Středomořská oblast obsahuje i pevninu severní Afriky.
          Východní oblast leží mezi 40° a 60° východní délky, tedy až za hranicí, kterou jinde v článku používáme pro
          Evropu <SourceLink id={regions}>(Iturbide a kol. 2020, oddíl 3)</SourceLink>.
        </p>
        <p>
          Výpočet je stejný jako pro celou Evropu, poměry pocházejí z 34 modelů v datech Atlasu
          IPCC <SourceLink id={atlasPaper}>(Iturbide a kol. 2022)</SourceLink>.
        </p>
        <Figure id="graf-oblasti" file="oblasti" height={390}
          extra={["oblasti.csv", "data modelů"]}
          alt="Oteplení v letech 2081–2100 při středních emisích. Severní Evropa: zima 4,1 °C, léto 3,2 °C. Východní Evropa: zima 5,5 °C, léto 3,8 °C. Západní a střední Evropa: zima 4,0 °C, léto 3,7 °C. Středomoří: zima 3,1 °C, léto 4,3 °C. Naměřené zimní oteplení v letech 2015–2024 je ve stejném pořadí 2,7, 3,7, 3,5 a 2,0 °C, letní 1,6, 1,5, 2,1 a 2,2 °C.">
          Zimní a letní oteplení čtyř evropských oblastí oproti průměru let 1850–1900 v téže části roku. Kolečka
          a čtverce jsou mediány výpočtu pro roky 2081–2100 při středních emisích, úsečky prostředních 90 % výpočtů. Krátké svislé
          čáry jsou měření za roky 2015–2024.{" "}
          <FigureSource>Výpočet a graf Klimatologie.eu
          z <SourceLink id={atlas}>dat Atlasu IPCC (CC BY 4.0)</SourceLink>, <SourceLink id={spmData}>dat k obrázku SPM.8</SourceLink>
          {" "}a <SourceLink id={berkeley}>měření Berkeley Earth (CC BY-NC 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Ve východní Evropě vychází při středních emisích zimní oteplení 5,5 °C a letní 3,8 °C. Ve Středomoří je
          pořadí opačné, 3,1 °C v zimě a 4,3 °C v létě. Na jihu se na tom modely shodují. Ve všech 34 se středomořské
          léto oteplí víc než zima <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet z 34 modelů)</SourceLink>.
        </p>
        <p>
          V západní a střední Evropě je výsledek nerozhodný. Zima se proti dnešku oteplí víc než léto v 16 z 34 modelů,
          ve zbývajících je to naopak. Převahu jedné roční doby proto pro tuto oblast z modelů odvodit nelze.
          Naměřené zimní oteplení je tu přitom vysoké už dnes, v letech 2015–2024 dosáhlo 3,5 °C. K tomu, co
          to pro výpočet znamená, se vrací oddíl o Česku <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet z 34 modelů)</SourceLink> <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink>.
        </p>

        <h2 id="amoc">Zhroucení atlantického proudění by oteplení severozápadu zmírnilo</h2>
        <p>
          Teplotu Evropy ovlivňuje také proudění v Atlantiku, které k severu přenáší teplo. Modely počítají, že s oteplováním zeslábne. Toto zeslabení je
          v uvedených číslech už obsaženo, protože ho každý z modelů počítá sám. Mezi modely se ale liší. V deseti modelech s největším
          zeslabením se hladina severního Atlantiku mezi 50° a 70° severní šířky oteplila o 0,41 °C na stupeň
          globálního oteplení, v deseti s nejmenším o 1,32 °C <SourceLink id={bellomo}>(Bellomo a kol. 2021, tab. 1)</SourceLink>.
        </p>
        <p>
          Úplné zhroucení proudění v našich číslech zahrnuto není. V pokusu s jedním modelem se při něm severozápadní
          Evropa ochlazovala o více než 1 °C za desetiletí. Pokus ale probíhal bez současného globálního oteplení, takže ukazuje
          směr a možnou rychlost změny, nikoli výslednou teplotu Evropy. Jak pravděpodobné takové zhroucení je,
          rozebírá projekce <a className="text-link" href="/projekce/atlanticka-cirkulace/">atlantické
          cirkulace</a>. <SourceLink id={westen}>(van Westen a kol. 2024, oddíl Results)</SourceLink>
        </p>

        <h2 id="cesko">Česko se při středních emisích oteplí asi o 3,6 °C</h2>
        <p>
          Pro území Česka vychází na konci století téměř totéž co pro celou Evropu. Při středních emisích je to
          3,6 °C s rozpětím 2,7 až 4,8 °C, při nízkých 2,6 °C a při velmi vysokých 5,7 °C <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet z 27 až 31 modelů)</SourceLink>.
        </p>
        <p>
          Počítali jsme s výřezem
          mezi 48,25° a 51,25° severní šířky a mezi 11,85° a 19,15° východní délky, který Česko obklopuje a který
          použila i česká studie citovaná níže. Globální modely mají v takovém výřezu jen několik polí. Čísla proto
          platí pro území jako celek, nikoli pro jednotlivé kraje nebo hory <SourceLink id={holtanova}>(Holtanová a kol. 2022, oddíl metod)</SourceLink>.
        </p>
        <Figure id="graf-cesko" file="cesko" height={384}
          extra={["modely-obdobi.csv", "data modelů"]}
          alt="Oteplení Česka v letech 2081–2100 oproti letům 1850–1900. Nízké emise: rok 2,6 °C, zima 2,8 °C, léto 2,5 °C. Střední emise: rok 3,6 °C, zima 3,6 °C, léto 3,7 °C. Vysoké emise: rok 4,8 °C, zima 4,9 °C, léto 5,2 °C. Velmi vysoké emise: rok 5,7 °C, zima 5,7 °C, léto 6,6 °C. Naměřené roční oteplení v letech 2015–2024 je 2,5 °C.">
          Oteplení výřezu s územím Česka v letech 2081–2100 oproti průměru let 1850–1900. Kosočtverce patří celému
          roku, kolečka zimě a čtverce létu, úsečky ukazují prostředních 90 % výpočtů. Přerušovaná čára je naměřený
          celoroční průměr let 2015–2024.{" "}
          <FigureSource>Výpočet a graf Klimatologie.eu z <SourceLink id={cmip6}>výstupů CMIP6</SourceLink>,
          {" "}<SourceLink id={spmData}>dat IPCC (CC BY 4.0)</SourceLink> a <SourceLink id={berkeley}>měření Berkeley
          Earth (CC BY-NC 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Velkou část této změny už máme za sebou. V letech 2015–2024 byl výřez s Českem o 2,5 °C teplejší než v letech
          1850–1900. Při nízkých emisích by se tedy průměrná teplota do konce století od posledního desetiletí téměř
          nezměnila. Při středních by přibyl zhruba stupeň, při velmi vysokých víc než tři <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          České zimy se podle měření oteplily ještě výrazněji. Proti letům 1850–1900 byly v posledním desetiletí
          teplejší o 3,3 °C, zatímco výpočet pro konec století dává při středních emisích jen o málo víc, 3,6 °C.
          Z toho neplyne, že se zimy oteplovat přestanou. Zimní teplota u nás silně kolísá podle toho, odkud vzduch
          proudí, a jedno desetiletí může ležet nad dlouhodobým průběhem. Druhou možností je, že modely zimní oteplení
          podceňují. V takovém případě by byl náš zimní odhad příliš
          nízký <SourceLink id={berkeley}>(Berkeley Earth, vlastní výpočet)</SourceLink> <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Rozdělení oteplení během roku podrobně zkoumala studie z Univerzity Karlovy. Porovnala starší soubor modelů
          CMIP5 s novějším CMIP6 pro roky 2070–2099 proti letům 1961–1990. Oteplení vyšlo ve všech měsících a většinou
          bylo větší v létě a na podzim než v zimě a na jaře. Novější modely dávaly větší oteplení než
          starší <SourceLink id={holtanova}>(Holtanová a kol. 2022, oddíl výsledků a obr. 4)</SourceLink>.
        </p>
        <p>
          Náš výpočet s tímto pořadím souhlasí. Od let 1995–2014 do konce století se české léto oteplí víc než zima ve
          21 z 31 modelů při středních emisích a ve 27 z 31 při velmi vysokých. Graf tento rozdíl při nízkých a středních
          emisích téměř neukazuje, protože udává celé oteplení od 19. století, ke kterému zimy dosud přispěly
          víc <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Pro podrobnější údaje se používají regionální modely. Čeští klimatologové prověřili 19 výpočtů ze souboru evropských regionálních modelů EURO-CORDEX a dvanáct z nich označili za vhodné pro naše území. Při velmi vysokých emisích v nich průměrná
          teplota Česka mezi obdobími 2021–2040 a 2041–2060 stoupne z 9,0 na 9,7 °C. Závěr století jejich tabulka
          neuvádí. Kde mají regionální modely slabinu, ukazují následující dva
          oddíly <SourceLink id={meitner}>(Meitner a kol. 2023, tab. 3)</SourceLink>.
        </p>
        <p>
          Článek o <a className="text-link" href={`${globalArticle}#cesko`}>globálním oteplení</a> uvádí pro
          západní a střední Evropu při středních emisích 3,4 °C, zatímco zde pro tutéž oblast vychází 3,8 °C. Starší
          číslo vzniklo přímo z modelů, které dosavadní evropské oteplení podhodnocují. Zde je tato část nahrazena
          měřením <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet)</SourceLink>.
        </p>

        <p>
          Jak teplota určuje spotřebu energie na vytápění a chlazení, sleduje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/vytapeni-a-chlazeni-domu/">Vytápění a chlazení domů</a>. Tento článek zůstává u samotné teploty.
        </p>

        <h2 id="srovnani-s-merenim">Globální modely tempo Evropy vystihují, regionální zaostávají</h2>
        <p>
          Spolehlivost modelů lze zkoušet na letech 1980–2024. Pro každý výpočet jsme určili průměrné tempo oteplování
          a porovnali je s měřením. Graf obsahuje svět, Evropu a oblast západní a střední Evropy, pro kterou jsou
          k dispozici i regionální modely.
        </p>
        <Figure id="graf-mereni" file="mereni" height={400}
          extra={["oblasti.csv", "data modelů"]}
          alt="Tempo oteplování v letech 1980–2024 ve stupních za desetiletí. Svět: měření 0,20, medián modelů CMIP6 0,25. Evropa: měření 0,46, modely 0,44. Západní a střední Evropa v zimě: měření 0,59, CMIP6 0,49, CMIP5 0,38, EURO-CORDEX 0,34. V létě: měření 0,58, CMIP6 0,58, CMIP5 0,47, EURO-CORDEX 0,28.">
          Lineární tempo oteplování v letech 1980–2024. Silné svislé čáry jsou měření, kolečka mediány modelů a úsečky prostředních 90 % jednotlivých výpočtů. U CMIP6 jde o střední emise, u CMIP5 a EURO-CORDEX o velmi vysoké, na
          tempo do roku 2024 má volba scénáře malý vliv.{" "}
          <FigureSource>Výpočet a graf Klimatologie.eu
          z <SourceLink id={berkeley}>měření Berkeley Earth (CC BY-NC 4.0)</SourceLink>, <SourceLink id={cmip6}>výstupů
          CMIP6</SourceLink> a <SourceLink id={atlas}>dat Atlasu IPCC (CC BY 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Prostřední model CMIP6 otepluje Evropu o 0,44 °C za desetiletí, tedy skoro přesně podle naměřených 0,46 °C.
          Shoda je však zčásti náhodná. Tytéž modely totiž oteplují celý svět rychleji, než ukazuje měření, a Evropu
          zase vůči světu pomaleji. Obě chyby se v absolutní teplotě Evropy
          vyrovnávají <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet z 31 modelů)</SourceLink>.
        </p>
        <p>
          Měřeno poměrem se rozdíl ukáže zřetelně. Evropská pevnina se od roku 1980 oteplovala 2,3krát rychleji než
          svět. V prostředním modelu je tento poměr 1,7 a naměřené hodnoty dosahují jen dva modely z 31. Na podobnou
          slabinu upozornila už studie z roku 2009. Trend nizozemské stanice De Bilt byl v ní 2,2krát větší než globální
          a autoři z rozdílu usoudili, že tehdejší projekce pro západní Evropu jsou pravděpodobně příliš
          nízké <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink> <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2009, abstrakt a oddíl 4)</SourceLink>.
        </p>
        <p>
          Nabízí se otázka, proč pro budoucnost nepoužít přímo naměřený poměr 2,3. Při středních emisích by pak vyšlo
          5,5 °C. Takové prodloužení by předpokládalo, že všechny dosavadní příčiny budou působit dál stejnou silou.
          Úbytek aerosolů, který k rychlému oteplení přispěl, se ale ve stejném rozsahu opakovat nemůže. V samotných
          modelech navíc minulý poměr o budoucím téměř nic neříká. Jejich korelační koeficient je
          0,20 <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet z 31 modelů)</SourceLink>.
        </p>
        <p>
          Vyzkoušeli jsme proto mírnější úpravu. Místo let 1995–2014 jsme vyšli z naměřeného desetiletí 2015–2024
          a poměrem z modelů násobili jen zbývající oteplení světa. Pro střední emise vyjde 4,0 místo 3,7 °C a pro velmi
          vysoké 6,2 místo 5,9 °C. O tyto tři desetiny může být náš hlavní odhad nízký, pokud nedávné rychlé
          oteplení Evropy nebylo zčásti přirozeným výkyvem <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Regionální modely ze souboru EURO-CORDEX v této zkoušce obstály hůř. Léto v západní a střední Evropě se
          oteplovalo o 0,58 °C za desetiletí, jejich medián je 0,28 °C. Naměřeného tempa dosáhly tři výpočty z 50. Příčiny
          pojmenovaly studie, kterým se věnuje další oddíl <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet z 50 výpočtů)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Regionální modely dávají menší oteplení kvůli výběru a chybějícím vlivům</h2>
        <p>
          Pro podrobné projekce evropských zemí slouží soubor EURO-CORDEX. Tvoří ho regionální modely,
          které počítají jen Evropu v jemné síti a na okrajích přebírají počasí z globálního modelu. Graf porovnává jejich
          výsledek s globálními modely pro západní a střední Evropu při velmi vysokých emisích. Srovnáváme změnu od let
          1995–2014, takže do čísel nevstupuje měření.
        </p>
        <Figure id="graf-studie" file="studie" height={400}
          extra={["oblasti.csv", "data modelů"]}
          alt="Oteplení západní a střední Evropy mezi roky 1995–2014 a 2081–2100 při velmi vysokých emisích. V ročním průměru dávají modely CMIP6 5,2 °C, CMIP5 4,7 °C, vybrané modely CMIP5, které řídí regionální výpočty, 3,9 °C a EURO-CORDEX 4,0 °C. V létě je to 6,0, 5,1, 4,9 a 4,1 °C.">
          Oteplení západní a střední Evropy mezi roky 1995–2014 a 2081–2100 při velmi vysokých emisích. Kolečka jsou
          mediány globálních modelů, kosočtverce regionálních, úsečky prostředních 90 % výpočtů. Vybrané CMIP5 jsou ty
          globální modely, ze kterých EURO-CORDEX přebírá počasí na okrajích. Všechny hodnoty jsou výpočty bez zúžení
          měřením.{" "}
          <FigureSource>Výpočet a graf Klimatologie.eu z <SourceLink id={atlas}>dat Atlasu IPCC (CC BY 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          V celoročním průměru je rozdíl dán výběrem. Regionální modely dávají 4,0 °C a globální modely, které je řídí,
          3,9 °C. Celý soubor CMIP5, ze kterého byly vybrány, má přitom 4,7 °C a novější CMIP6 ještě víc. Do
          regionálních výpočtů tedy vstoupily globální modely s menším oteplením
          Evropy <SourceLink id={atlas}>(Atlas IPCC, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          V létě výběr nestačí. Regionální modely se oteplují o 4,1 °C, i když je řídí globální modely se 4,9 °C.
          Většina regionálních modelů totiž počítá se stálým množstvím aerosolů, jako by se vzduch nad Evropou nečistil <SourceLink id={schumacher}>(Schumacher a kol. 2024, oddíl Results)</SourceLink>.
        </p>
        <p>
          V západní polovině oblasti regionální modely kvůli stálým aerosolům a kvůli slabším změnám proudění podhodnocují letní oteplení z let
          1980–2022 asi o 1 °C z naměřených 2,3 °C. Při velmi vysokých emisích by samotná chyba kvůli aerosolům mohla
          do roku 2100 vzrůst na 1,5 °C <SourceLink id={schumacher}>(Schumacher a kol. 2024, oddíl Results)</SourceLink>.
        </p>
        <p>
          Druhým chybějícím vlivem jsou rostliny. Ve vzduchu bohatším na CO₂ přivírají průduchy a odpaří méně vody, takže
          povrch se víc ohřeje. Regionální modely tohoto souboru ji zpravidla nepočítají. Když ji autoři jedné studie do svého modelu
          doplnili, vyšlo evropské léto na konci století při velmi vysokých emisích o 0,38 °C teplejší. Roční průměr se zvýšil
          o 0,15 °C <SourceLink id={schwingshackl}>(Schwingshackl a kol. 2019, oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Hlavní odhad jsme proto opřeli o globální modely. Regionální modely tím neztrácejí význam pro rozdíly mezi horami
          a nížinami nebo pro místní srážky. K podobnému závěru o letním oteplení dospěla i francouzská studie, podle které
          leží střední odhad souboru EURO-CORDEX mimo rozpětí zúžené měřením <SourceLink id={ribes}>(Ribes a kol. 2022, oddíl 4.3)</SourceLink>.
        </p>
        <p>
          Studie se liší také v tom, co s výsledky modelů udělá zúžení měřením. Pokud se použije jen naměřená globální
          teplota, odhad pro Evropu při globálním oteplení o 2 °C klesne o 0,2 °C. Když se přidá i místní měření, stoupne naopak
          o 0,3 °C. Oba údaje pocházejí z jedné práce s 27 modely. Ukazuje to, proč nestačí Evropu
          odvozovat jen ze světového průměru <SourceLink id={qasmi}>(Qasmi a Ribes 2022, obr. 4)</SourceLink>.
        </p>
        <p>
          Osm různých postupů zúžení srovnala další práce pro léta 2041–2060. Ve střední Evropě se jejich střední
          hodnoty lišily o dvě desetiny stupně, v severní o sedm desetin. Jiní autoři
          zjistili, že modely, které evropské klima vystihují nejlépe, patří častěji k těm s vysokou citlivostí. To je
          v napětí s globálním měřením, podle kterého jsou nejcitlivější modely málo
          věrohodné <SourceLink id={brunner}>(Brunner a kol. 2020, abstrakt a oddíl výsledků)</SourceLink> <SourceLink id={palmer}>(Palmer a kol. 2023, oddíl 4.2)</SourceLink>.
        </p>
        <StudyTable />
        <p>
          Hodnoty v tabulce nelze odečítat jednu od druhé, protože mají různá výchozí období, oblasti a scénáře.
          Francouzský odhad a náš výsledek také nejsou nezávislé. Oba vycházejí z modelů CMIP6 a z podobných měření,
          liší se způsobem, kterým je spojují.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Nejpevněji je podložen směr a řád změny. Evropa se už oteplila o více než dva stupně a při všech čtyřech
          scénářích vychází její další oteplení. O tom, zda na konci století půjde o tři, nebo o šest stupňů, rozhodují
          především emise. Při daných emisích je největší neznámou citlivost klimatu a to, nakolik se bude Evropa dál
          oteplovat rychleji než svět. Nejméně jisté jsou rozdíly mezi zimou a létem a hodnoty pro malá území.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Emise.</strong> Scénáře nemají přiřazenou pravděpodobnost. Rozdíl mezi nízkými a velmi vysokými emisemi
            činí na konci století 3,3 °C a převyšuje rozpětí uvnitř nízkých, středních i vysokých emisí <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Oteplení světa.</strong> Rozpětí přebíráme z hodnocení IPCC, které je zúžené měřením. Zahrnuje nejistotu
            citlivosti klimatu, nezahrnuje však velkou sopečnou erupci, která by povrch na několik let
            ochladila <SourceLink id={chapter4}>(Lee a kol. 2021, oddíl 4.3.4 a shrnutí kapitoly)</SourceLink>.
          </p>
          <p>
            <strong>Poměr Evropy ku světu.</strong> Modely ho za posledních 45 let podhodnotily. Pokud příčina působí i dál,
            jsou naše střední odhady nízké. Podle zkoušky s výchozím desetiletím 2015–2024 by šlo zhruba o 0,3 °C. Každý
            model navíc vstupuje jediným výpočtem, takže rozpětí poměru obsahuje i přirozené
            kolísání <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Aerosoly a proudění.</strong> Podíl čistšího vzduchu na dosavadním oteplení je doložen pro Středomoří
            a pro západ střední Evropy, nikoli pro celou Evropu. U letního proudění není rozhodnuto, zda jde o následek
            skleníkových plynů. Podle jedné studie se modely pro západní Evropu v letech 1951–2014 rozcházejí s měřením
            hlavně kvůli němu. Vlivem proudění se v nich léta oteplila asi o 0,9 °C méně, než ukazuje
            měření <SourceLink id={kalisoras}>(Kalisoras a kol. 2026)</SourceLink> <SourceLink id={schumacher}>(Schumacher a kol. 2024)</SourceLink> <SourceLink id={boe}>(Boé a kol. 2020)</SourceLink>.
          </p>
          <p>
            <strong>Výchozí období.</strong> Nejistota evropského průměru z 19. století se do výsledku přičítá stejně ve
            všech scénářích. Do rozpětí jsme ji zahrnuli jako směrodatnou odchylku 0,11 °C, tedy zhruba polovinu
            nejistoty, kterou Berkeley Earth uvádí na úrovni 95 % <SourceLink id={berkeley}>(Berkeley Earth, soubor pro Evropu)</SourceLink>.
          </p>
          <p>
            <strong>Vymezení Evropy.</strong> Poměr i naměřené oteplení závisí na hranicích oblasti. Jiné vymezení, například
            bez severní Afriky a Turecka, by čísla mírně posunulo. Pro srovnání proto uvádíme i čtyři menší oblasti.
          </p>
          <p>
            <strong>Atlantské proudění.</strong> Zhroucení cirkulace výpočet nezahrnuje. Šlo by o změnu, která by
            severozápadní Evropu ochlazovala a výsledek pro ni by podstatně změnila <SourceLink id={westen}>(van Westen a kol. 2024)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Z následujících souborů lze zopakovat odhad oteplení Evropy a Česka i všechny grafy článku.</p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Do let 2081–2100 se evropská pevnina oproti letům 1850–1900 oteplí podle výpočtu o 2,6 °C při nízkých
            emisích, o 3,7 °C při středních a o 5,9 °C při velmi vysokých. U středních emisí leží prostředních 90 % výpočtů mezi 2,8 a 4,9 °C. Přibližně 2,2 °C už zachytilo měření <SourceLink id={ownData}>(Klimatologie.eu 2026, vlastní výpočet)</SourceLink>.
          </p>
          <p>
            Nejvíc se oteplí severovýchod, hlavně v zimě. Ve Středomoří se nejvíc oteplí léto. Česko vychází blízko
            evropského průměru, při středních emisích na 3,6 °C.
          </p>
          <p>
            Dosavadní tempo Evropy bylo vyšší, než modely vůči světu počítají. Zčásti je zrychlil úbytek znečištění
            ovzduší, který se ve stejné míře opakovat nemůže. Pokud však modely vynechávají i trvalou příčinu, může být
            náš odhad asi o tři desetiny stupně nízký.
          </p>
        </div>
      </div>
    </article>
  );
}
