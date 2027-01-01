import type { ReactNode } from "react";
import data from "../../public/media/projekce/arkticke-zari/data.json";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/arkticke-zari";
const observation = "/pozorovani/ubytek-arktickeho-ledu/";
const mechanism = "/mechanismy/vznik-tani-a-pohyb-morskeho-ledu/";
const notz = "DOI_10_1029_2019GL086749";
const kim = "DOI_10_1038_s41467_023_38511_8";
const bonan = "DOI_10_1029_2021GL094309";
const partition = "DOI_10_1088_1748_9326_abe0ec";
const jahn = "DOI_10_1002_2016GL070067";
const liu = "DOI_10_1073_pnas_1219716110";
const stroeve = "DOI_10_1029_2007GL029703";
const trajectory = "DOI_10_1007_s40641_018_0113_2";
const niederdrenk = "DOI_10_1002_2017GL076159";
const screen = "DOI_10_1029_2018GL081393";
const tietsche = "DOI_10_1029_2010GL045698";
const england = "DOI_10_1029_2025GL116175";
const heuze = "DOI_10_1038_s41467_024_54508_3";
const smith = "DOI_10_1038_s41467_022_28283_y";
const oneill = "DOI_10_5194_gmd_9_3461_2016";
const ipcc = "DOI_10_1017_9781009157896_006";
const signed = (value: number) => value.toLocaleString("cs-CZ").replace("-", "−");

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

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Studie o prvním arktickém září téměř bez ledu a jejich definice</caption>
      <thead>
        <tr>
          <th scope="col">Studie</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Veličina a definice</th>
          <th scope="col">Scénář</th>
          <th scope="col">Co výsledek vyjadřuje</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Notz a tým SIMIP 2020<small>243 výpočtů modelů CMIP6</small></th>
          <td>Před rokem 2050 ve zřetelné většině výpočtů každého scénáře</td>
          <td>Plocha ledu, první rok se zářijovým průměrem pod 1 milion km²</td>
          <td>Velmi nízké, nízké, střední a velmi vysoké emise</td>
          <td>Podíl jednotlivých výpočtů. První rok pod prahem v nich sahá od několika let před současností po konec století, 21 z 243 výpočtů pod práh do roku 2100 neklesne.</td>
        </tr>
        <tr>
          <th scope="row">Kim a kol. 2023<small>10 modelů CMIP6 a tři družicová zpracování</small></th>
          <td>Po zúžení měřením podle textu 30. až 50. léta ve všech scénářích, podle obr. 4e při nízkých emisích zhruba rok 2047, 2050 nebo 2067. Bez zúžení 50. až 60. léta, při nízkých emisích vůbec.</td>
          <td>Plocha ledu, rok, kdy pod 1 milion km² klesne zářijový průměr modelů</td>
          <td>Nízké, střední, vysoké a velmi vysoké emise</td>
          <td>Desetiletí, ve kterém pod práh poprvé klesne průměr modelů přepočtený podle měření.</td>
        </tr>
        <tr>
          <th scope="row">Bonan a kol. 2021<small>29 modelů CMIP6 a měření 1979–2020</small></th>
          <td>Po zúžení měřením rok 2091, 2051 a 2046. U středních emisí 2040 až 2062, u velmi vysokých 2036 až 2056.</td>
          <td>Plocha ledu, první rok se zářijovým průměrem pod 1 milion km²</td>
          <td>Nízké, střední a velmi vysoké emise</td>
          <td>Rok, do kterého jev nastane s pravděpodobností nad 66 %. Rozpětí u velmi vysokých emisí vyjadřuje přirozené kolísání.</td>
        </tr>
        <tr>
          <th scope="row">Liu a kol. 2013<small>30 modelů starší generace CMIP5</small></th>
          <td>Při velmi vysokých emisích 2054 až 2058. Při středních emisích podle zúženého odhadu v 21. století nenastane.</td>
          <td>Rozsah ledu v září pod 1 milion km²</td>
          <td>Střední a velmi vysoké emise (RCP4.5 a RCP8.5)</td>
          <td>Dva způsoby zúžení měřením: výběr devíti modelů a vztah mezi dnešním a budoucím rozsahem.</td>
        </tr>
        <tr>
          <th scope="row">Jahn a kol. 2016<small>40 a 15 výpočtů modelu CESM</small></th>
          <td>2043 až 2058 při středních a 2032 až 2053 při velmi vysokých emisích</td>
          <td>Rozsah ledu, první rok se zářijovým průměrem pod 1 milion km²</td>
          <td>Střední a velmi vysoké emise (RCP4.5 a RCP8.5)</td>
          <td>Nejčasnější a nejpozdější výpočet jednoho modelu, tedy přirozené kolísání.</td>
        </tr>
        <tr>
          <th scope="row">Heuzé a Jahn 2024<small>366 výpočtů 11 modelů CMIP6</small></th>
          <td>Nejdříve 3 roky po stavu z roku 2023, medián výpočtů 24 let</td>
          <td>Plocha ledu, první den s plochou pod 1 milion km²</td>
          <td>Pět scénářů od velmi nízkých po velmi vysoké emise</td>
          <td>Počet let od roku, kdy mělo denní minimum v modelu naposledy hodnotu naměřenou v roce 2023.</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function ArcticSeptemberProjectionArticle() {
  const variability = data.internalVariability.rows;
  const { warming, emissions } = data.thresholdConditions;

  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Zářijová plocha arktického mořského ledu poprvé klesne pod milion km² nejspíše před polovinou století,
          a to při nízkých i při velmi vysokých emisích skleníkových plynů. Ve společném srovnání klimatických
          modelů se tak stalo před rokem 2050 ve zřetelné většině výpočtů každého ze čtyř zkoumaných scénářů.
          Výpočty, které badatelé přepočetli podle družicových měření, kladou první takové září do 30. až 50. let
          tohoto století. Pro posledních deset let měření uvádí studie z roku 2018 průměrnou zářijovou plochu
          3,3 milionu km² <SourceLink id={notz}>(Notz a tým SIMIP 2020, abstrakt a oddíl 4)</SourceLink> <SourceLink id={kim}>(Kim a kol. 2023, oddíly Results a Discussion)</SourceLink> <SourceLink id={trajectory}>(Notz a Stroeve 2018, oddíl o budoucím vývoji)</SourceLink>.
        </p>
        <p>
          Odpovědí je rozmezí několika desetiletí ze dvou důvodů. Plocha ledu přirozeně kolísá, takže stejný model
          se stejnými emisemi dává v opakovaných výpočtech roky vzdálené až 21 let. Modely se navíc liší v tom,
          kolik ledu mají dnes a jak rychle se v nich Arktida otepluje. Na emisích závisí hlavně délka období
          bez ledu. Podle jedné ze studií klesne plocha při nízkých emisích pod práh pravděpodobně jen v září a až
          koncem století, kdežto při středních emisích po roce 2080 od července do
          října <SourceLink id={jahn}>(Jahn a kol. 2016, oddíl 3.1)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíly 3 a 6)</SourceLink>.
        </p>
        <p>
          Výklad začíná tím, kolik ledu v září zbývá a proč jeho plocha závisí na vypuštěném CO₂. Potom ukazuje, jak
          se první rok pod prahem počítá, co vychází při různých emisích a při jakém oteplení k poklesu dochází.
          Závěrečné oddíly porovnávají výpočty s měřením a ukazují, ve kterém bodě se studie neshodují.
        </p>

        <h2 id="vychozi-stav">V září zbývá ledu výrazně méně než na začátku družicových měření</h2>
        <p>
          Plochu arktického mořského ledu sledují od roku 1979 družice, které zaznamenávají mikrovlnné záření
          povrchu. Z něj se pro každou buňku mapové sítě odhaduje koncentrace ledu, tedy podíl hladiny, který led
          pokrývá. Postup popisuje
          oddíl <a className="text-link" href={`${observation}#koncentrace`}>o výpočtu koncentrace ledu</a> v našem
          článku o pozorování. Z koncentrace vznikají dvě různé veličiny. Rozsah ledu sečte celou plochu všech
          buněk, ve kterých led pokrývá alespoň 15 % hladiny. Plocha ledu vynásobí koncentraci plochou buňky
          a součiny sečte, takže započítá jen tu část každé buňky, kterou led kryje. Pro posledních deset let
          měření uvádí studie z roku 2018 průměrný zářijový rozsah 4,7 milionu km² a plochu 3,3 milionu
          km² <SourceLink id={trajectory}>(Notz a Stroeve 2018, oddíly o pozorování a o budoucím vývoji)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 2.1)</SourceLink>.
        </p>
        <p>
          Projekce v tomto článku pracují s plochou ledu. Rozsah podle autorů srovnání modelů silně závisí na síti
          buněk a modely se v něm s družicovým měřením obtížně porovnávají. Všechna čísla jsou proto uvedena jako
          měsíční průměr plochy za září v milionech km². Kde starší studie počítá s rozsahem, je to výslovně
          řečeno a její výsledek se s ostatními přímo nesrovnává <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 2)</SourceLink>.
        </p>
        <p>
          Za Arktidu téměř bez ledu se považuje stav, kdy zářijová plocha klesne pod 1 milion km². Práh není
          nulový. Srovnání modelů jej označuje za běžně používaný a blíže jej nezdůvodňuje. Jedna ze studií
          k němu uvádí, že část ledu může zůstat u severních břehů Grónska a Ellesmerova ostrova. Stejný práh
          používá hodnoticí zpráva Mezivládního panelu pro změnu klimatu (IPCC) pro pojem „prakticky bez ledu“ <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 2.5)</SourceLink> <SourceLink id={ipcc}>(IPCC 2021, kapitola 4, shrnutí kapitoly)</SourceLink>.
        </p>
        <p>
          Na začátku družicových měření bylo ledu podstatně více. V letech 1979–1998 měla zářijová plocha podle
          měření okolo 6 milionů km². Průměr 3,3 milionu km² z pozdějšího desetiletí pochází z jiné studie a obě
          čísla nemusejí vycházet ze stejného zpracování družicových dat <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíly 2 a 3.1)</SourceLink> <SourceLink id={trajectory}>(Notz a Stroeve 2018, oddíl o budoucím vývoji)</SourceLink>.
        </p>
        <p>
          Úbytek neprobíhá rovnoměrně. Za roky 2005–2024 vychází trend zářijového rozsahu ve dvou družicových
          zpracováních na −0,35 a −0,29 milionu km² za desetiletí a ani jeden se na 95% hladině spolehlivosti
          průkazně neliší od nuly. Po rychlém poklesu na začátku století se tedy úbytek letního ledu zpomalil. Jak
          se z měsíčních hodnot počítá dlouhodobý trend, vysvětluje
          oddíl <a className="text-link" href={`${observation}#rozsah-a-cas`}>o měsíčních hodnotách, minimu
          a trendu</a>. Význam tohoto zpomalení pro projekce rozebírá oddíl o srovnání výpočtů
          s měřením <SourceLink id={england}>(England a kol. 2025, úvod a oddíl 3.1)</SourceLink>.
        </p>

        <h2 id="co-ridi">Plocha ledu klesá úměrně vypuštěnému CO₂</h2>
        <p>
          Letní plocha arktického ledu se v měřeních zmenšuje lineárně s globální teplotou a s tím, kolik CO₂
          lidstvo celkem vypustilo. Pro roky 1979–2014 udává srovnání modelů jako rozmezí slučitelné s měřením
          úbytek 2,73 m² zářijového ledu na tunu vypuštěného CO₂ a 4,01 milionu km² na stupeň
          globálního oteplení. Přirozené kolísání a nejistota měření rozšiřují první hodnotu o 1,37 m² a druhou
          o 1,28 milionu km² na obě strany. U hodnoty na stupeň oteplení studie tiskne jednotku m², z řádu veličiny i ze starší práce stejných autorů ale plyne km². Jedna tuna
          CO₂ tak odpovídá zhruba třem metrům čtverečním letního ledu. Proč teplejší Arktida led ztrácí, vysvětluje
          oddíl <a className="text-link" href={`${mechanism}#jak-mechanismus-funguje`}>o tom, jak v teplejší
          Arktidě ubývá ledu</a>. <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíly 2 a 3.2)</SourceLink> <SourceLink id={trajectory}>(Notz a Stroeve 2018, oddíly o dosavadním a budoucím vývoji)</SourceLink>
        </p>
        <p>
          Z tohoto vztahu plyne, proč výsledek projekce závisí na emisích. Čím více CO₂ se vypustí, tím menší plocha
          ledu v září zbude. Modelový pokus zároveň ukázal, že ztráta letního ledu je vratná. Autoři v klimatickém
          modelu k 1. červenci přeměnili všechen led severní polokoule ve vodu. Zářijový rozsah ledu se vrátil na
          úroveň výpočtu bez zásahu zpravidla do dvou let. Otevřená voda bez izolující vrstvy ledu totiž na podzim
          a v zimě vrátila přebytečné teplo ovzduší a tenký led přirůstá mnohem rychleji než silný. Výsledek pochází
          z jediného modelu <SourceLink id={tietsche}>(Tietsche a kol. 2011, abstrakt a oddíly 2, 3.1 a 4)</SourceLink>.
        </p>
        <p>
          Modely se v budoucí ploše ledu rozcházejí ze dvou příčin. První je výchozí stav, tedy to, jak se dnešní
          plocha ledu v modelu odchyluje od měření. Druhou příčinou je rychlost, jakou se v modelu otepluje
          Arktida. Jednoduchý vztah, který plochu ledu odvozuje z těchto veličin, vysvětluje 70 až 95 % rozdílů
          mezi modely. Většina rozdílů podle něj připadá na odchylky dnešního stavu. U zářijové plochy na konci
          století převažují rozdíly v oteplení Arktidy, na které připadá přes 80 % rozptylu <SourceLink id={bonan}>(Bonan a kol. 2021, abstrakt a oddíl 3)</SourceLink>.
        </p>

        <h2 id="vypocet">První rok pod prahem se hledá ve stovkách výpočtů klimatických modelů</h2>
        <p>
          Zadáním výpočtu je scénář, tedy jeden z možných průběhů emisí a změn využití půdy v 21. století. Scénáře
          vznikly v modelech integrovaného hodnocení a dostaly je všechny zúčastněné modelářské skupiny. V tomto
          článku se objevují čtyři z nich: nízké emise (SSP1-2.6), střední emise (SSP2-4.5), vysoké emise
          (SSP3-7.0) a velmi vysoké emise (SSP5-8.5). Některé studie počítají také velmi nízké emise (SSP1-1.9).
          Čím se scénáře liší, popisuje
          oddíl <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">o pěti průbězích
          oteplení</a>. Starší studie používají předchozí generaci scénářů s označením RCP. Jejich autoři
          označují RCP4.5 za střední a RCP8.5 za silné působení nebo vysoké emise. Zde se proto řadí ke středním
          a k velmi vysokým emisím <SourceLink id={oneill}>(O’Neill a kol. 2016, abstrakt)</SourceLink> <SourceLink id={jahn}>(Jahn a kol. 2016, abstrakt)</SourceLink> <SourceLink id={liu}>(Liu a kol. 2013, oddíl Discussion)</SourceLink>.
        </p>
        <p>
          Nástrojem je klimatický model. Výsledky pocházejí z mezinárodního porovnání klimatických modelů CMIP6 (Coupled Model Intercomparison
          Project, šestá fáze). Srovnání arktického ledu zahrnulo 40 modelů a pro budoucnost 243
          výpočtů <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíly 3.1 a 4)</SourceLink>.
        </p>
        <p>
          Z výstupu modelu vzniká výsledek ve třech krocích. V každé buňce se koncentrace ledu vynásobí plochou
          buňky a součin se sečte přes celou severní polokouli. Pro každý rok se vezme měsíční průměr za září.
          Nakonec se v každém výpočtu najde první rok, ve kterém tento průměr klesne pod 1 milion km². Jeden výpočet
          tak dá nejvýše jeden letopočet a soubor výpočtů dá jejich rozdělení. Některé výpočty pod práh do roku 2100
          neklesnou a žádný rok nedají. V souboru 243 výpočtů jich bylo 21. Ze všech 243 výpočtů jich například 158 kleslo pod
          práh dříve, než další emise CO₂ po roce 2019 dosáhly 1 000 miliard tun. Podle našeho přepočtu jsou to
          zhruba dvě třetiny souboru <SourceLink id={kim}>(Kim a kol. 2023, Methods)</SourceLink> <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4 a obr. 3)</SourceLink>.
        </p>
        <Figure id="schema-vypoctu" file="vypocet" height={640}
          alt="Schéma pěti kroků. Emisní scénář vstupuje do klimatického modelu, model počítá podíl ledu v buňkách, z něj vzniká zářijová plocha ledu, ta se zužuje podle měření od roku 1979 a výsledkem je první rok s plochou pod 1 milion km². Ilustrační křivka klesá s výkyvy a první rok pod prahem je na ní vyznačen bodem.">
          Cesta od zadání k výsledku. Modře orámované kroky jsou výpočet, červeně orámovaný krok do něj zapojuje
          družicová měření. Křivka v pátém kroku je ilustrační a neukazuje data. Znázorňuje, že se v každém
          výpočtu hledá první rok pod prahem.
          <FigureSource>
            Schéma Klimatologie.eu podle postupu
          studií <SourceLink id={notz}>Notz a tým SIMIP (2020)</SourceLink>, <SourceLink id={kim}>Kim a kol. (2023)</SourceLink> a <SourceLink id={bonan}>Bonan a kol. (2021)</SourceLink>.
          Vlastní schéma připravené s pomocí AI, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Protože se modely ve výchozí ploše ledu i v rychlosti úbytku liší od měření, badatelé jejich výsledky
          zužují. Používají k tomu tři postupy, které vycházejí z družicových záznamů od roku 1979:
        </p>
        <ul>
          <li>
            <strong>Výběr modelů.</strong> Do výsledku vstoupí jen modely, v jejichž opakovaných výpočtech leží
            naměřená zářijová plocha z let 2005–2014 i naměřený úbytek ledu na tunu CO₂ za roky 1979–2014. Tomuto
            výběru odpovídá 128 výpočtů <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4)</SourceLink>.
          </li>
          <li>
            <strong>Přepočet podle naměřeného úbytku.</strong> Statistický postup porovná průběh plochy ledu
            v letech 1979–2019 ve třech družicových zpracováních a v deseti modelech. Určí činitel, kterým je
            třeba odezvu modelů na skleníkové plyny vynásobit, aby odpovídala měření. Stejným činitelem se pak
            vynásobí budoucí změna průměrné plochy v modelech <SourceLink id={kim}>(Kim a kol. 2023, Methods)</SourceLink>.
          </li>
          <li>
            <strong>Jednoduchý vztah k teplotě Arktidy.</strong> Budoucí plocha se odvozuje z dnešní plochy ledu,
            z oteplení Arktidy a z úbytku ledu na stupeň tohoto oteplení. Hodnoty pocházejí z 29 modelů a postupně
            se zužují měřením z let 1979–2020. Naměřený úbytek roční průměrné plochy činí asi 0,80 milionu km² na
            stupeň oteplení Arktidy <SourceLink id={bonan}>(Bonan a kol. 2021, oddíly 1, 2 a 4.1)</SourceLink>.
          </li>
        </ul>

        <h2 id="kdy">První září pod prahem vychází před polovinou století</h2>
        <p>
          V celém souboru CMIP6 klesne zářijová plocha pod 1 milion km² před rokem 2050 ve zřetelné většině
          výpočtů, a to ve všech čtyřech scénářích od velmi nízkých po velmi vysoké emise. Totéž platí pro modely
          vybrané podle shody s měřením. Scénáře se od sebe začínají lišit až kolem roku 2040. Jednotlivé výpočty
          přitom leží daleko od sebe. První rok pod prahem v nich sahá od několika let před současností po konec
          století <SourceLink id={notz}>(Notz a tým SIMIP 2020, abstrakt a oddíl 4)</SourceLink>.
        </p>
        <p>
          Následující graf ukazuje výsledek studie, která pro každý scénář určila rok, do kterého první září pod
          prahem nastane s pravděpodobností nad 66 %. U každého scénáře stojí kosočtverec pro výpočet zúžený
          měřením a pod ním kolečko pro výpočet bez zúžení. Šedý pás v pozadí vyznačuje desetiletí, která pro
          všechny scénáře shodně uvádí druhá studie s přepočtem podle měření.
        </p>
        <Figure id="graf" file="prvni-zari" height={330}
          alt="První září s plochou ledu pod 1 milion km² nastane s pravděpodobností 66 % do roku 2046 při velmi vysokých emisích s rozpětím 2036 až 2056, do roku 2051 při středních emisích s rozpětím 2040 až 2062 a do roku 2091 při nízkých emisích. Výpočet bez zúžení měřením dává roky 2057, 2064 a dobu po roce 2100. Druhá studie klade první takové září do 30. až 50. let ve všech scénářích.">
          Rok, do kterého zářijová plocha arktického ledu poprvé klesne pod 1 milion km² s pravděpodobností nad
          66 %, podle emisních scénářů. Plný kosočtverec platí pro výpočet z 29 modelů zúžený družicovým měřením.
          Úsečka kolem něj je rozpětí, které studie uvádí. U velmi vysokých emisí vyjadřuje přirozené kolísání,
          u středních emisí je studie uvádí v abstraktu bez dalšího vysvětlení a u nízkých emisí je neuvádí.
          Prázdné kolečko o řádek níže platí pro stejný jednoduchý vztah s hodnotami z modelů bez zúžení měřením,
          šipka znamená dobu po roce 2100. Šedý pás vyznačuje 30. až 50. léta, do kterých první září pod prahem
          klade pro všechny čtyři scénáře text studie Kim a kol. Ten udává výsledek jen s přesností na desetiletí.
          Při nízkých emisích leží jedna ze tří hodnot v jejím obr. 4e až za pásem, zhruba v roce 2067.
          Barvy označují scénáře stejně jako v dalších grafech článku.
          <FigureSource>
            Graf Klimatologie.eu podle čísel z prací <SourceLink id={bonan}>Bonan a kol. (2021)</SourceLink>
          {" "}a <SourceLink id={kim}>Kim a kol. (2023)</SourceLink>, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Zúžení měřením posouvá výsledek k dřívějším rokům. Vztah k teplotě Arktidy dává pro velmi vysoké emise
          rok 2046 a pro střední emise rok 2051, v obou případech o více než deset let dříve než bez zúžení.
          Přepočet podle naměřeného úbytku klade pokles průměru modelů pod práh do 30. až 50. let, zatímco bez
          přepočtu vychází na 50. až 60. léta <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 4.1)</SourceLink> <SourceLink id={kim}>(Kim a kol. 2023, oddíl Results)</SourceLink>.
        </p>
        <p>
          Postupy se rozcházejí u nízkých emisí. Text studie s přepočtem uvádí
          stejná desetiletí jako u ostatních scénářů, tento souhrn je ale zaokrouhlený. Z jejího obr. 4e jsme pro nízké
          emise odečetli zhruba rok 2047, 2050 nebo 2067 podle toho, které ze tří družicových zpracování se použije.
          Podle vztahu k teplotě Arktidy klesne plocha pod práh až kolem roku
          2091. Tomuto rozporu se věnuje samostatný oddíl níže <SourceLink id={kim}>(Kim a kol. 2023, oddíl Results a obr. 4)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 4.1)</SourceLink>.
        </p>
        <p>
          Výsledky těchto prací nelze přímo porovnávat, protože každá hledá něco jiného. Srovnání CMIP6 hledá
          první rok pod prahem v každém jednotlivém výpočtu. Studie s přepočtem hledá rok, kdy pod práh poprvé
          klesne průměr všech modelů. Tříleté průměry plochy používá jen při odvození činitele z let 1979–2019. Studie se vztahem k teplotě Arktidy
          udává rok, do kterého jev nastane s danou pravděpodobností <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4)</SourceLink> <SourceLink id={kim}>(Kim a kol. 2023, Methods a popisek obr. 4)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 4.1)</SourceLink>.
        </p>

        <h2 id="kolisani">Stejný model se stejnými emisemi dává roky vzdálené dvě desetiletí</h2>
        <p>
          Velkou část rozptylu nezpůsobují rozdíly mezi modely ani mezi scénáři, ale přirozené kolísání. Ukazuje
          to pokus, ve kterém jeden model spočítal stejný scénář mnohokrát a výpočty se lišily jen nepatrnou
          změnou počátečního stavu. Studie pracuje s rozsahem ledu, její roky proto nelze přímo přenášet na
          plochu. Při velmi vysokých emisích (RCP8.5) vyšel první rok pod prahem
          mezi lety {variability[1].first} a {variability[1].last}. Při středních emisích (RCP4.5) to bylo
          mezi lety {variability[0].first} a {variability[0].last} <SourceLink id={jahn}>(Jahn a kol. 2016, oddíly 2 a 3.1)</SourceLink>.
        </p>
        <Figure id="graf-kolisani" file="kolisani" height={230}
          alt="V opakovaných výpočtech modelu CESM vyšel první rok se zářijovým rozsahem ledu pod 1 milion km² mezi lety 2032 a 2053 při velmi vysokých emisích ve 40 výpočtech a mezi lety 2043 a 2058 při středních emisích v 15 výpočtech.">
          Nejčasnější a nejpozdější rok prvního září s rozsahem ledu pod 1 milion km² v opakovaných výpočtech
          modelu CESM. Výpočty téhož scénáře se liší pouze nepatrnou změnou počátečního stavu, celé rozpětí je tedy
          přirozené kolísání. Graf ukazuje výpočty, nikoli měření.
          <FigureSource>
            Graf Klimatologie.eu podle čísel
          z práce <SourceLink id={jahn}>Jahn a kol. (2016)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Přirozené kolísání tedy samo posouvá první rok pod prahem zhruba o dvě desetiletí a rozdíl mezi středními
          a velmi vysokými emisemi k tomu přidává dalších nejméně pět let. Přesný rok ani desetiletí prvního léta
          bez ledu proto podle autorů nelze s předstihem desítek let předpovědět. Část kolísání souvisí s Tichým
          oceánem. Ve stejném modelu klesl jedenáctiletý průměr rozsahu ledu pod práh o sedm let dříve ve
          výpočtech, které začínaly zápornou fází dlouhodobého kolísání teplot Tichého oceánu, než ve výpočtech
          začínajících fází kladnou. Tak to uvádí abstrakt a oddíl 3.2 studie, její závěr má fáze zapsané obráceně. Autoři to vysvětlují tím, že přechod ke kladné fázi zesiluje přenos tepla a vlhkosti do Arktidy
          a omezuje přirůstání ledu. Dodávají, že se nejspíše uplatňují i další procesy <SourceLink id={jahn}>(Jahn a kol. 2016, abstrakt a oddíl 4)</SourceLink> <SourceLink id={screen}>(Screen a Deser 2019, oddíly 3.2 a 3.3)</SourceLink>.
        </p>

        <h2 id="otepleni">Pod práh klesají výpočty při oteplení mezi 0,9 a 3,2 °C</h2>
        <p>
          Protože plocha ledu sleduje teplotu, lze se místo roku ptát, při jakém oteplení a po jakém množství
          emisí zářijová plocha pod práh klesne. Následující graf ukazuje rozpětí všech výpočtů CMIP6 a rozpětí
          modelů vybraných podle shody s měřením. Horní část ukazuje, jak výběr modelů zužuje rozpětí oteplení,
          dolní část totéž pro další emise CO₂ po roce 2019.
        </p>
        <Figure id="graf-podminky" file="otepleni-a-emise" height={400}
          alt={`Z 243 výpočtů kleslo do roku 2100 pod 1 milion km² zářijové plochy ledu ${warming[0].reached}, a to při globálním oteplení ${signed(warming[0].low)} až ${signed(warming[0].high)} °C. Ze 128 výpočtů vybraných modelů jich kleslo ${warming[1].reached}, při oteplení ${signed(warming[1].low)} až ${signed(warming[1].high)} °C. Další emise CO₂ po roce 2019 u nich sahají v celém souboru od ${signed(emissions[0].low)} do více než 5 000 miliard tun, u vybraných modelů od ${signed(emissions[1].low)} do ${signed(emissions[1].high)} miliard tun. Odhad autorů studie je 200 až 1 100 miliard tun.`}>
          Globální oteplení oproti předprůmyslovému stavu každého modelu a další emise CO₂ po roce 2019, při
          kterých zářijová plocha ledu poprvé klesne pod 1 milion km². Úsečky sahají od nejnižšího po nejvyšší
          výpočet a zahrnují jen výpočty, které do roku 2100 pod práh klesly. V celém souboru jich bylo 222 z 243,
          u vybraných modelů 127 ze 128. Záporné emise znamenají, že výpočet klesl pod práh dříve,
          než bylo vypuštěno množství CO₂ odpovídající roku 2019. Šedý pás vyznačuje odhad, který autoři uvádějí. Graf
          ukazuje výpočty, nikoli měření.
          <FigureSource>
            Graf Klimatologie.eu podle čísel
          z práce <SourceLink id={notz}>Notz a tým SIMIP (2020), oddíl 4 a obr. 3</SourceLink>, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Výběr modelů podle měření zužuje rozpětí oteplení z obou stran, na 1,3 až 2,9 °C. Horní mez je podle autorů
          pravděpodobně příliš vysoká, protože v modelech CMIP6 ubývá ledu na stupeň oteplení méně než ve skutečnosti.
          Přímý odhad z měření, který autoři citují, dává 1,7 °C s nejistotou 0,4 °C na každou stranu. Rozpětí dalších emisí
          se výběrem zmenší také, jak ukazuje dolní část grafu. Autoři uvádějí jako svůj odhad, že první září pod
          prahem nastane po dalších 200 až 1 100 miliardách tun CO₂ nad úroveň roku
          2019 <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4)</SourceLink>.
        </p>
        <p>
          Do tohoto rozmezí autoři zahrnuli i starší odhad, který sklon vztahu mezi ledem a emisemi bere přímo z měření. Podle
          něj bude Severní ledový oceán v srpnu a září v průměru bez ledu nejvýše po dalších 800 miliardách tun
          CO₂. S přirozeným kolísáním, které autoři odhadli z měření i z modelových výpočtů, vychází rozmezí 500 až 1 100
          miliard tun. Překryv obou rozmezí proto není nezávislým potvrzením. Při dnešních emisích kolem 40 miliard tun ročně
          odpovídá střední hodnota podle našeho přepočtu dvaceti letům <SourceLink id={trajectory}>(Notz a Stroeve 2018, oddíl o budoucím vývoji)</SourceLink> <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4)</SourceLink>.
        </p>
        <p>
          Jiná studie se ptá, s jakou pravděpodobností klesne zářijová plocha pod práh při daném globálním
          oteplení. Sto výpočtů jednoho modelu opravila tak, aby úbytek ledu na stupeň oteplení odpovídal měření.
          Použila dvě kombinace záznamů teploty a ledu, jednu s vyšší a jednu s nižší citlivostí ledu. Autoři
          upozorňují, že nejistotu měření zvyšuje zahrnutí let před rokem 1979. Tabulka udává pravděpodobnost, že
          zářijová plocha klesne pod 1 milion km² při uvedeném globálním oteplení.
        </p>
        <table className={styles.table}>
          <caption>Pravděpodobnost září s plochou ledu pod 1 milion km² při daném globálním oteplení</caption>
          <thead>
            <tr>
              <th scope="col">Globální oteplení</th>
              <th scope="col">Vyšší naměřená citlivost ledu</th>
              <th scope="col">Nižší naměřená citlivost ledu</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">1,5 °C</th><td>asi 10 %</td><td>hluboko pod 1 %</td></tr>
            <tr><th scope="row">2 °C</th><td>více než 99 %</td><td>asi 10 %</td></tr>
          </tbody>
        </table>
        <p>
          Půl stupně oteplení navíc tedy pravděpodobnost v obou případech výrazně zvyšuje. Zároveň je vidět, že
          výsledek silně závisí na tom, kterým měřením se model opraví. Autoři proto uvádějí, že v nejistotě
          výsledku převažuje nejistota měření nad přirozeným kolísáním <SourceLink id={niederdrenk}>(Niederdrenk a Notz 2018, abstrakt a oddíly 2.1, 2.2 a 3.1)</SourceLink>.
        </p>

        <h2 id="dalsi-mesice">Při vyšších emisích se období bez ledu rozšiřuje od července do října</h2>
        <p>
          Podle studie se vztahem k teplotě Arktidy klesne plocha pod práh nejdříve v září a při pokračujícím
          oteplování následují sousední měsíce. Graf ukazuje pro velmi vysoké emise rok, do kterého plocha ledu
          v jednotlivých měsících klesne pod 1 milion km² s pravděpodobností nad 66 %. U každého měsíce stojí
          výsledek zúžený podle měření a pod ním výsledek bez zúžení.
        </p>
        <Figure id="graf-mesice" file="mesice" height={350}
          alt="Při velmi vysokých emisích klesne plocha ledu pod 1 milion km² s pravděpodobností 66 % po zúžení měřením do roku 2052 v červenci, 2050 v srpnu, 2046 v září a 2059 v říjnu. Výpočet bez zúžení dává roky 2081, 2060, 2057 a 2070.">
          Rok, do kterého měsíční plocha arktického ledu poprvé klesne pod 1 milion km² s pravděpodobností nad
          66 % při velmi vysokých emisích (SSP5-8.5). Plný kosočtverec platí pro výpočet z 29 modelů zúžený
          družicovým měřením z let 1979–2020, prázdné kolečko o řádek níže pro výpočet bez zúžení. Úsečka vyjadřuje
          přirozené kolísání, u října ji studie neuvádí.
          <FigureSource>
            Graf Klimatologie.eu podle čísel
          z práce <SourceLink id={bonan}>Bonan a kol. (2021)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při velmi vysokých emisích bude podle této studie Arktida téměř bez ledu od července do října
          pravděpodobně kolem roku 2059. Největší posun přináší zúžení měřením u července, kde výpočet bez zúžení
          dává rok 2081 a zúžený výpočet rok 2052. Studie s přepočtem podle měření dochází k podobnému obrazu. Do
          roku 2100 v ní plocha klesá pod práh v srpnu a září při středních emisích a od června do října při velmi
          vysokých emisích. Její obr. 4f přitom při středních emisích ukazuje pokles pod práh také v říjnu, zhruba
          kolem roku 2070, a podle jednoho ze tří družicových zpracování i v červenci <SourceLink id={bonan}>(Bonan a kol. 2021, oddíly 4.2 a 6)</SourceLink> <SourceLink id={kim}>(Kim a kol. 2023, oddíl Results a obr. 4)</SourceLink>.
        </p>
        <p>
          Hodnoticí zpráva IPCC shrnula výpočty CMIP6 tak, že při středních, vysokých a velmi vysokých emisích bude
          Arktida v září pravděpodobně prakticky bez ledu i v průměru let 2081–2100 a všech dostupných výpočtů.
          Pro nízké emise to shrnutí kapitoly neuvádí. Zimní led ubývá méně. Ve studii se sto výpočty jednoho
          modelu ubude v březnu při oteplení o 1,5 až 2 °C 15 až 20 % plochy ledu <SourceLink id={ipcc}>(IPCC 2021, kapitola 4, shrnutí kapitoly)</SourceLink> <SourceLink id={niederdrenk}>(Niederdrenk a Notz 2018, abstrakt)</SourceLink>.
        </p>
        <p>
          Příbuznou otázkou je, kdy plocha ledu klesne pod práh poprvé alespoň na jediný den. Ve výpočtech nastává
          první takový den ve stejném roce jako první měsíc pod prahem, nebo až o několik desetiletí dříve. Ve
          366 výpočtech jedenácti modelů nastal nejdříve tři roky poté, co měl led v modelu stav odpovídající roku
          2023. Medián všech výpočtů činil 24 let. V devíti výpočtech s nejrychlejším přechodem předcházela teplá
          zima a teplé jaro. Ve všech devíti nastal první den pod prahem při globálním oteplení o 1,5 °C nebo
          vyšším <SourceLink id={heuze}>(Heuzé a Jahn 2024, oddíly Results a Discussion)</SourceLink>.
        </p>

        <p>
          Co delší období bez ledu znamená pro lední medvědy a další živočichy, sleduje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/zvirata-bez-morskeho-ledu/">Lední medvědi a další zvířata bez mořského ledu</a>. Tento článek zůstává u samotného ledu.
        </p>

        <h2 id="cesko">Pro Česko jsme projekci dopadů nenašli a vliv na zimní proudění vychází slabý</h2>
        <p>
          Mořský led je veličina Arktidy a pro české území z ní žádná místní hodnota neplyne. Projekci, která by
          z úbytku arktického ledu odvodila změnu počasí přímo pro Česko nebo střední Evropu, jsme v otevřené
          původní literatuře nenašli. Souvisejícím tématem se zabýval společný pokus šestnácti modelů, který
          zkoumal, jak úbytek ledu ovlivní zimní proudění v mírných šířkách severní polokoule. Modely v něm dostaly
          předepsaný arktický led odpovídající globálnímu oteplení o 2 °C a jejich výsledek se porovnal s výpočtem
          s dnešním ledem. Pokus obsáhl více než 3 000 výpočtů <SourceLink id={smith}>(Smith a kol. 2022, úvod, oddíl Results a Methods)</SourceLink>.
        </p>
        <p>
          Všechny modely se shodly na směru změny a zároveň na tom, že je malá. Západní vítr v mírných šířkách
          v zimě ve všech modelech slábne. Odezva ale činí 30 % nebo méně pozorovaného meziročního kolísání Severoatlantické oscilace
          a stratosférického polárního víru. Změna zimní teploty v oblasti Eurasie, kterou studie sleduje a která leží východně od Uralu, vyšla
          v různých modelech od −0,2 do +0,4 °C. Autoři upozorňují, že modely podceňují jednu ze zpětných vazeb
          v proudění a skutečná odezva bude nejspíše při horním okraji rozpětí modelů. Střední Evropou se studie
          zvlášť nezabývá <SourceLink id={smith}>(Smith a kol. 2022, abstrakt a oddíly Results, Discussion a Methods)</SourceLink>.
        </p>

        <h2 id="srovnani-s-merenim">Modely dosavadní úbytek ledu podceňovaly</h2>
        <p>
          Projekce arktického ledu prošly zkouškou už v roce 2007. Tehdy vyšla studie, která porovnala trend
          zářijového rozsahu ledu naměřený od roku 1953 s výpočty 13 modelů připravených pro čtvrtou hodnoticí
          zprávu IPCC. Modely počítaly budoucnost podle scénáře A1B, ve kterém koncentrace CO₂ do roku 2100 stoupne
          na 720 ppm. Graf ukazuje, jak rychle led ubýval podle měření a podle průměru modelů ve třech obdobích. Obě
          veličiny jsou vyjádřeny stejně, jako úbytek rozsahu v procentech za desetiletí <SourceLink id={stroeve}>(Stroeve a kol. 2007, oddíly 2 a 3)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="trendy" height={350}
          alt="Zářijový rozsah arktického ledu podle měření ubýval o 7,8 ± 0,6 % za desetiletí v letech 1953–2006, o 9,1 ± 1,5 % v letech 1979–2006 a o 17,9 ± 5,9 % v letech 1995–2006. Průměr 13 modelů dával úbytek 2,5 ± 0,2 %, 4,3 ± 0,3 % a 6,6 ± 0,6 % za desetiletí.">
          Tempo úbytku zářijového rozsahu arktického mořského ledu ve třech obdobích. Delší sloupec znamená
          rychlejší úbytek. Plné tmavé sloupce jsou měření, která se před rokem 1979 opírají o rané družicové snímky a o letecká a lodní hlášení.
          Čárkovaně orámované sloupce jsou průměr 13 modelů z roku 2007. Úsečka nad každým sloupcem vyznačuje
          nejistotu trendu, jak ji uvádí oddíl 3 a tabulka 1 studie. Nejkratší období, dlouhé dvanáct let, má nejistotu
          největší.
          <FigureSource>
            Graf Klimatologie.eu
          podle čísel z práce <SourceLink id={stroeve}>Stroeve a kol. (2007)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Naměřený úbytek byl ve všech třech obdobích zhruba dvakrát až třikrát rychlejší než průměr modelů. Za celé
          období od roku 1953 ubýval led o 7,8 % za desetiletí, v modelech jen o 2,5 %, a naměřené hodnotě neodpovídal
          žádný jednotlivý výpočet. Autoři odhadli, že skutečná letní minima předbíhají průměr modelů přibližně
          o 30 let. Tehdejší modely přitom kladly září v podstatě bez ledu mezi rok 2050 a dobu dlouho po roce
          2100 <SourceLink id={stroeve}>(Stroeve a kol. 2007, oddíly 3 a 5)</SourceLink>.
        </p>
        <p>
          Současná generace modelů CMIP6 odpovídá měření lépe, ne však ve všem. Rozmezí úbytku ledu na tunu CO₂
          slučitelnému s měřením za roky 1979–2014 odpovídá 28 ze 40 modelů. Rozmezí úbytku na stupeň globálního
          oteplení jich odpovídá jen 11. Modely s věrohodným úbytkem ledu se totiž většinou oteplují příliš.
          Modely s věrohodným oteplením ztrácejí ledu příliš málo. Průměr modelů CMIP6 leží tomuto rozmezí blíže
          než průměr obou předchozích generací, stále však mimo ně. Autoři dodávají, že není jasné, zda jde
          o zlepšení fyziky modelů <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Stejným směrem ukazuje rozbor průběhu plochy ledu v letech 1979–2019. Činitel, kterým je třeba odezvu
          deseti modelů na skleníkové plyny vynásobit, aby odpovídala měření, vychází kromě listopadu a prosince
          větší než jedna. Modely tedy naměřený úbytek ledu v průměru podceňují. Zúžení měřením proto posouvá první
          září pod prahem k dřívějším rokům, podle studie se vztahem k teplotě Arktidy o 10 až 35
          let <SourceLink id={kim}>(Kim a kol. 2023, oddíl Results)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, abstrakt a oddíl 6)</SourceLink>.
        </p>
        <p>
          Úbytek se přitom v posledních dvaceti letech zpomalil. Stejně malý nebo menší trend za roky 2005–2024 má
          ve výpočtech modelů pravděpodobnost téměř 20 % a podle autorů není neobvyklý. Autoři připomínají dřívější
          práce, podle kterých přirozené kolísání podstatně přispělo k rychlému úbytku ledu na začátku století. Ve
          výpočtech má takové zpomalení zhruba poloviční šanci trvat dalších pět let a čtvrtinovou šanci trvat
          dalších deset let. Výpočty se zpomalením potom ztrácejí led rychleji než výpočty bez
          něj <SourceLink id={england}>(England a kol. 2025, úvod a oddíly 3.2 a 3.3)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Studie se rozcházejí v tom, kdy práh padne při nízkých emisích</h2>
        <p>
          Hlavní odpověď se opírá o tři práce se soubory modelů CMIP6 a o starší práce s předchozí generací
          modelů. Jejich výsledky nelze vynést do jednoho grafu, protože každá odpovídá na trochu jinou otázku.
          Liší se veličinou, tedy plochou nebo rozsahem ledu, a tím, zda udávají první výskyt v jednotlivém
          výpočtu, pokles průměru modelů, nebo rok s určitou pravděpodobností. Shrnuje je proto tabulka. Sloupec
          s výchozím obdobím v ní není, protože práh je daná plocha ledu a změna se nepočítá vůči žádnému období.
        </p>
        <StudyTable />
        <p>
          U středních a vyšších emisí oba postupy s měřením kladou první září pod prahem mezi 30. a 50. léta.
          Tuto shodu ale nelze brát jako nezávislé potvrzení. Všechny tři novější práce vycházejí z modelů CMIP6
          a z družicových záznamů od roku 1979. Jiným postupem je odhad, který sklon vztahu mezi ledem a emisemi
          bere z měření a dává nejvýše 800 miliard tun dalších emisí. Srovnání CMIP6 jej ale už zahrnulo do svého
          rozmezí 200 až 1 100 miliard tun <SourceLink id={notz}>(Notz a tým SIMIP 2020)</SourceLink> <SourceLink id={kim}>(Kim a kol. 2023)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021)</SourceLink> <SourceLink id={trajectory}>(Notz a Stroeve 2018)</SourceLink>.
        </p>
        <p>
          Rozpor se týká nízkých emisí. Přepočet podle naměřeného úbytku dává podle textu studie i pro ně 30. až
          50. léta, podle jejího obr. 4e zhruba roky 2047 až 2067. Vztah k teplotě Arktidy naproti tomu dává rok kolem 2091. Starší studie s rozsahem ledu při středních emisích
          v tomto století pokles pod práh podle zúženého odhadu nenašla. Přepočet násobí budoucí změnu průměru
          modelů činitelem odvozeným z let 1979–2019. Vliv přirozeného kolísání na tento činitel autoři odhadují
          z výpočtů s neměnným klimatem a uvádějí, že použité modely kolísání plochy ledu nepodceňují. Zároveň
          připomínají práce, podle kterých přirozené kolísání úbytek ledu v posledních desetiletích
          zesílilo <SourceLink id={kim}>(Kim a kol. 2023, Methods, obr. 4 a oddíl Discussion)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 4.1)</SourceLink> <SourceLink id={liu}>(Liu a kol. 2013, oddíl Methods and Results)</SourceLink>.
        </p>
        <p>
          Pro odpověď článku z toho plyne dvojí míra jistoty. Období 30. až 50. let pro první září pod prahem je
          při středních a vyšších emisích výsledkem obou postupů s měřením. Při nízkých emisích se studie
          neshodují, zda práh padne už kolem poloviny století, nebo až na jeho konci <SourceLink id={kim}>(Kim a kol. 2023, oddíl Results)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 4.1)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Spolehlivost projekce určují tři vlivy, jejichž váha se v čase mění. V nejbližším desetiletí připadá
          velká část nejistoty na přirozené kolísání, které rok prvního září pod prahem rozptyluje až o 21 let.
          Podle autorů je nelze zmenšit ani znalostí dnešního stavu ledu. Kolem poloviny století převažují rozdíly
          mezi modely. Ke konci století rozhodují emise. Nejméně jistý je výsledek pro nízké emise, kde se postupy
          zúžení rozcházejí <SourceLink id={partition}>(Bonan, Lehner a Holland 2021, abstrakt)</SourceLink> <SourceLink id={jahn}>(Jahn a kol. 2016, abstrakt a oddíl 3.1)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Přirozené kolísání.</strong> V rozkladu nejistoty projekcí zářijové plochy ledu, který
            vychází ze starší generace modelů CMIP5, připadá na přirozené kolísání až 40 až 60 % celkové nejistoty
            v nejbližším desetiletí. Jeho podíl roste s tím, jak klesá objem ledu. V jednom modelu dává rozptyl
            roku prvního září pod prahem až 21 let <SourceLink id={partition}>(Bonan, Lehner a Holland 2021, abstrakt)</SourceLink> <SourceLink id={jahn}>(Jahn a kol. 2016, oddíl 3.1)</SourceLink>.
          </p>
          <p>
            <strong>Rozdíly mezi modely.</strong> V polovině století tvoří 60 až 70 % nejistoty a na konci
            století v letních měsících 30 %. Podle jiné studie pocházejí z odchylek dnešní plochy ledu a z rozdílů
            v oteplení Arktidy. Modely s věrohodným úbytkem ledu se většinou oteplují
            příliš <SourceLink id={partition}>(Bonan, Lehner a Holland 2021, abstrakt)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 3)</SourceLink> <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 3.2)</SourceLink>.
          </p>
          <p>
            <strong>Emise.</strong> Do roku 2040 se scénáře vyvíjejí podobně. Ke konci století je scénář hlavním
            zdrojem nejistoty. Závisí na něm také délka období bez ledu <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4)</SourceLink> <SourceLink id={partition}>(Bonan, Lehner a Holland 2021, abstrakt)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 4.2)</SourceLink>.
          </p>
          <p>
            <strong>Měření použitá k zúžení.</strong> Výsledek závisí na tom, která měření se k zúžení použijí.
            Podle volby záznamů vychází pravděpodobnost září pod prahem při oteplení o 2 °C od zhruba 10 % po
            více než 99 %. Zahrnutí let před rokem 1979 nejistotu měření zvyšuje. Autoři vztahu k teplotě Arktidy
            uvádějí, že u měsíčních hodnot je méně jasné, zda naměřená citlivost ledu zůstává v čase
            stálá <SourceLink id={niederdrenk}>(Niederdrenk a Notz 2018, abstrakt a oddíl 2.1)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021, oddíl 1)</SourceLink>.
          </p>
          <p>
            <strong>Definice.</strong> Práh 1 milion km² je běžně používaná dohoda. Výsledek závisí na tom, zda se
            počítá plocha, nebo rozsah, měsíční průměr, nebo jediný den a jednotlivý rok, nebo víceletý průměr.
            První den pod prahem může přijít ve stejném roce jako první měsíc, nebo až o desetiletí
            dříve <SourceLink id={heuze}>(Heuzé a Jahn 2024, oddíl Results)</SourceLink> <SourceLink id={jahn}>(Jahn a kol. 2016, oddíl 3.1)</SourceLink> <SourceLink id={notz}>(Notz a tým SIMIP 2020, oddíl 4)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Ze souborů lze znovu nakreslit všechny grafy článku a u každého čísla dohledat práci, ze které pochází.</p>
          <FileList files={[
            { href: `${media}/data.json`, label: "data grafů s původem každé hodnoty" },
            { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
          ]} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Zářijová plocha arktického mořského ledu poprvé klesne pod 1 milion km² nejspíše před polovinou
            století. V modelech CMIP6 se tak stane před rokem 2050 ve zřetelné většině výpočtů při všech
            zkoumaných emisích. Výpočty přepočtené podle družicového měření kladou první takové září do 30. až
            50. let <SourceLink id={notz}>(Notz a tým SIMIP 2020)</SourceLink> <SourceLink id={kim}>(Kim a kol. 2023)</SourceLink>.
          </p>
          <p>
            Plocha ledu klesá úměrně vypuštěnému CO₂. Odhad se sklonem převzatým z měření dává pro srpen a září
            v průměru bez ledu nejvýše 800 miliard tun dalších emisí. Při velmi vysokých emisích nastane první
            září pod prahem s pravděpodobností 66 % do roku 2046 s rozpětím 2036 až 2056. Přirozené kolísání
            posouvá konkrétní rok až o 21 let <SourceLink id={trajectory}>(Notz a Stroeve 2018)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021)</SourceLink> <SourceLink id={jahn}>(Jahn a kol. 2016)</SourceLink>.
          </p>
          <p>
            Na emisích závisí hlavně délka období bez ledu. Při oteplení o 1,5 °C je pravděpodobnost září pod
            prahem nejvýše kolem 10 %. Při středních a vyšších emisích leží podle IPCC pod prahem pravděpodobně
            i průměr let 2081–2100. Při velmi vysokých emisích se období bez ledu rozšiřuje od července do října.
            Projekci místních dopadů pro Česko jsme nenašli a odezva zimního proudění na úbytek ledu vychází
            slabá <SourceLink id={niederdrenk}>(Niederdrenk a Notz 2018)</SourceLink> <SourceLink id={ipcc}>(IPCC 2021, kapitola 4)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021)</SourceLink> <SourceLink id={smith}>(Smith a kol. 2022)</SourceLink>.
          </p>
          <p>
            Modely dosavadní úbytek ledu podceňovaly, a zúžení měřením proto posouvá výsledek k dřívějším rokům.
            Pro střední a vyšší emise se oba postupy s měřením shodují na 30. až 50. letech. Při nízkých emisích
            se studie neshodují, zda práh padne už kolem poloviny století, nebo až na jeho
            konci <SourceLink id={stroeve}>(Stroeve a kol. 2007)</SourceLink> <SourceLink id={kim}>(Kim a kol. 2023)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2021)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
