import type { ReactNode } from "react";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";

const media = "/media/projekce/nejdestivejsi-den";
const observation = "/pozorovani/srazky-a-privalove-srazky/";
const mechanism = "/mechanismy/termodynamika-a-dynamika-srazek/";
const hauser = "DOI_10_5281_zenodo_4603427";
const warmingLevels = "DOI_10_5281_zenodo_3591806";
const atlas = "DOI_10_1038_s41597_022_01739_y";
const regions = "DOI_10_5194_essd_12_2959_2020";
const ownData = "DATA_Projekce_Nejdestivejsi_Den_2026";
const kharin = "DOI_10_1002_2018EF000813";
const li = "DOI_10_1175_JCLI_D_19_1013_1";
const sun = "DOI_10_1175_JCLI_D_19_0892_1";
const zeder = "DOI_10_1016_j_wace_2020_100266";
const westra = "DOI_10_1175_jcli_d_12_00502_1";
const myhre = "DOI_10_1038_s41598_019_52277_4";
const pfahl = "DOI_10_1038_nclimate3287";
const ogorman = "DOI_10_1073_pnas_0907610106";
const heldSoden = "DOI_10_1175_JCLI3990_1";
const gaal = "DOI_10_1155_2014_943487";
const ritzhaupt = "DOI_10_1029_2022JD037845";
const seneviratne = "DOI_10_1029_2019EF001474";
const svoboda = "DOI_10_5194_hess_21_963_2017";
const svobodaProjection = "DOI_10_1515_johh_2016_0036";
const tebaldi = "DOI_10_5194_esd_12_253_2021";

type FigureFile = { href: string; label: string };
type FigureProps = { id: string; file: string; height: number; alt: string; files?: FigureFile[]; children: ReactNode };

const figureFiles: FigureFile[] = [
  { href: `${media}/rx1day-modely.csv`, label: "data modelů" },
  { href: `${media}/data.json`, label: "převzaté hodnoty" },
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
      <caption>Výsledky prací, které počítají jinou veličinu, jiné území nebo vůči jinému výchozímu stavu</caption>
      <thead>
        <tr>
          <th scope="col">Práce a nástroj</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Veličina a území</th>
          <th scope="col">Výchozí stav</th>
          <th scope="col">Podmínka</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Hauser, data kapitoly 11 IPCC<small>35 modelů CMIP6, vlastní souhrn webu</small></th>
          <td>+9,5 % a +18,4 %</td>
          <td>Nejvyšší denní úhrn roku, průměr přes západní a střední Evropu</td>
          <td>1850–1900</td>
          <td>Oteplení o 2 °C a o 4 °C</td>
          <td>Prostředních 90 % výpočtů: +3,9 až +14,6 % a +5,2 až +25,7 %</td>
        </tr>
        <tr>
          <th scope="row">Kharin a kol. 2018<small>26 modelů CMIP5</small></th>
          <td>1,18krát a 1,37krát častěji</td>
          <td>Četnost dne, který přichází jednou za 20 let, střední Evropa podle starších oblastí SREX</td>
          <td>Svět teplejší o 1 °C</td>
          <td>Oteplení o 1,5 °C a o 2 °C</td>
          <td>Tabulka uvádí jen medián modelů</td>
        </tr>
        <tr>
          <th scope="row">Li a kol. 2021<small>20 modelů CMIP6</small></th>
          <td>+7,2 % a +22,8 %, 1,6krát a 3,1krát častěji</td>
          <td>Vydatnost a četnost dne, který přichází jednou za 50 let, pevnina celého světa</td>
          <td>Svět teplejší o 1 °C</td>
          <td>Oteplení o 2 °C a o 4 °C</td>
          <td>Prostředních 90 % modelových odhadů</td>
        </tr>
        <tr>
          <th scope="row">Gaál a kol. 2014<small>12 regionálních modelů ENSEMBLES</small></th>
          <td>+9,8 %</td>
          <td>Průměrné zimní maximum denního úhrnu, Karpatská kotlina</td>
          <td>1961–1990</td>
          <td>Scénář A1B, roky 2070–2099</td>
          <td>Prostřední polovina modelů, mezi dolním a horním kvartilem: +4,1 až +15,1 %</td>
        </tr>
        <tr>
          <th scope="row">Svoboda a kol. 2016<small>30 výpočtů regionálních modelů ENSEMBLES a EURO-CORDEX</small></th>
          <td>Růst alespoň o 10 % ve více než třetině výpočtů</td>
          <td>Úhrn jednoho vydatného deště od května do září, Česko</td>
          <td>1981–2000</td>
          <td>Scénáře A1B, RCP2.6, RCP4.5 a RCP8.5, roky 2070–2099</td>
          <td>Podíl výpočtů, další hodnoty jsou jen v obrázcích</td>
        </tr>
        <tr>
          <th scope="row">Ritzhaupt a Maraun 2023<small>6 souborů modelů od CMIP3 po EURO-CORDEX</small></th>
          <td>Soubory se shodují ve velkém rozložení změn, čísla jen v obrázcích</td>
          <td>Dvacetiletá sezonní hodnota denního úhrnu, osm evropských oblastí</td>
          <td>Podle souboru, nejčastěji 1971–2000</td>
          <td>Velmi vysoké emise (RCP8.5, SSP5-8.5), u souborů CMIP3 a ENSEMBLES scénář A1B, změna na 1 °C evropského oteplení</td>
          <td>Shoda alespoň 80 % modelů ve směru změny, u souboru HighresMIP 75 %</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function HeaviestDayProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Když se Země oteplí o 2 °C oproti letům 1850–1900, přinese nejdeštivější den roku v západní a střední
          Evropě včetně Česka v mediánu klimatických modelů o 9,5 % víc vody. Prostředních 90 % výpočtů leží
          mezi +3,9 a +14,6 %. Jde o výsledek globálních modelů z mezinárodního porovnání CMIP6 zprůměrovaný přes celou oblast, nikoli
          o předpověď pro jednu obec <SourceLink id={hauser}>(Hauser, cmip_indices_regional, tabulka Rx1day)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní souhrn Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          S každým dalším stupněm oteplení přibývá zhruba dalších pět procent. Při oteplení o 1,5 °C vychází medián
          +7,5 %, při 4 °C +18,4 %. Průměrné roční srážky v téže oblasti a v týchž výpočtech přitom rostou jen
          o 3 až 4,5 %. Rok tedy nemusí být o mnoho deštivější, ale jeho nejdeštivější den ano{" "}
          <SourceLink id={hauser}>(Hauser, cmip_indices_regional)</SourceLink>{" "}
          <SourceLink id={atlas}>(vlastní výpočet z Atlasu IPCC, Iturbide a kol. 2022)</SourceLink>.
        </p>
        <p>
          Odpověď není jediné číslo, protože závisí na tom, o kolik se Země oteplí, a protože se modely liší
          v tom, jak se změní proudění vzduchu nad Evropou. Výklad proto vede od toho, co ukazují srážkoměry, přes
          fyzikální důvod změny a postup výpočtu k výsledkům podle oteplení, scénáře, četnosti a oblasti. Na konci
          výsledky porovnáváme s měřením a s jinými studiemi. Na stanicích rostl nejdeštivější den zatím spíše
          rychleji, než odpovídá mediánu modelů{" "}
          <SourceLink id={zeder}>(Zeder a Fischer 2020, oddíl 4.2)</SourceLink>{" "}
          <SourceLink id={myhre}>(Myhre a kol. 2019)</SourceLink>.
        </p>

        <h2 id="vychozi-stav">Na většině stanic nejdeštivější den roku zesílil</h2>
        <p>
          Nejdeštivější den roku je den, kdy srážkoměr na daném místě za 24 hodin zachytil nejvíc vody. Z denních
          záznamů se pro každý rok vybere jediná nejvyšší hodnota v milimetrech. Milimetr srážek znamená jeden litr
          vody na metr čtvereční. Klimatologové tento ukazatel označují zkratkou Rx1day. Jak se z denních měření
          sestavuje, popisuje <a className="text-link" href={`${observation}#ukazatele`}>oddíl o srážkových ukazatelích</a>{" "}
          v článku o měření srážek <SourceLink id="DOI_10_1029_2019jd032263">(Dunn a kol. 2020)</SourceLink>.
        </p>
        <p>
          Na většině stanic, které mají dlouhý záznam, nejdeštivější den roku postupně přinášel víc vody. Ve střední
          Evropě to ukázal rozbor 940 stanic v Německu, Švýcarsku, Rakousku a Nizozemsku, které měřily alespoň
          80 let v období 1901–2013. Rostoucí trend mělo 65,9 % stanic. Statisticky průkazný růst se objevil
          na 13,5 % stanic, tedy zhruba devětkrát častěji než průkazný pokles{" "}
          <SourceLink id={zeder}>(Zeder a Fischer 2020, oddíly 2.1 a 4.1)</SourceLink>.
        </p>
        <p>
          Evropská síť stanic jako celek ukazuje totéž. V letech 1950–2018 rostl nejdeštivější den roku zhruba
          na 70 % z 3 510 evropských stanic a průkazně na 10,6 % z nich. Evropa má ze všech kontinentů nejhustší
          síť a také nejvyšší podíl stanic s růstem. Ve světovém souboru stanic převládal růst
          na 64 % míst <SourceLink id={sun}>(Sun a kol. 2021, oddíl 3a)</SourceLink>{" "}
          <SourceLink id={westra}>(Westra a kol. 2013)</SourceLink>.
        </p>
        <p>
          Trend na jedné stanici je krátký a rozkolísaný, protože nejdeštivější den roku závisí na tom, kudy právě
          přešla bouřka nebo tlaková níže. Autoři měřených souborů proto zjišťují také citlivost. Ta říká, o kolik
          procent se nejdeštivější den v průměru změnil na každý 1 °C, o který se mezitím oteplila Země. Ve střední
          Evropě vychází 6,2 % na 1 °C oteplení severní polokoule. V Evropě jako celku se prostřední hodnota
          stanic blíží 7 % na 1 °C globálního oteplení{" "}
          <SourceLink id={zeder}>(Zeder a Fischer 2020, oddíl 4.2)</SourceLink>{" "}
          <SourceLink id={sun}>(Sun a kol. 2021, oddíl 3a(3))</SourceLink>.
        </p>
        <p>
          Celý článek vyjadřuje změny v procentech hodnoty, kterou nejdeštivější den měl v letech 1850–1900.
          Procenta dovolují porovnat místa s velmi rozdílným množstvím srážek, například horské hřebeny a nížiny.
          Oblastí rozumíme západní a střední Evropu (WCE) v rozdělení, které používá šestá hodnoticí zpráva
          Mezivládního panelu pro změnu klimatu (IPCC). Sahá od Atlantiku po 40. poledník a od 45. rovnoběžky na sever. Česko leží celé uvnitř ní{" "}
          <SourceLink id={regions}>(Iturbide a kol. 2020)</SourceLink>. Výsledky, které jiné práce počítají jinak,
          shrnuje <a href="#rozdily-studii">srovnávací tabulka</a>.
        </p>

        <h2 id="co-ridi">Teplejší vzduch nese víc páry, proudění rozhoduje, kde zaprší</h2>
        <p>
          Nejvíc vody spadne tam, kde vlhký vzduch rychle stoupá, chladne a pára v něm kondenzuje. Teplejší vzduch
          může při stejné relativní vlhkosti obsahovat víc páry. Tlak nasycené páry roste s teplotou zhruba
          o 7 % na 1 °C. Tento vztah se nazývá Clausiův–Clapeyronův a podrobně ho vykládá{" "}
          <a className="text-link" href={`${mechanism}#vodni-para`}>článek o termodynamice a dynamice srážek</a>.{" "}
          <SourceLink id={heldSoden}>(Held a Soden 2006, oddíly 1 a 2)</SourceLink>
        </p>
        <p>
          Kdyby se nad Evropou změnila jen teplota a proudění zůstalo stejné, rostly by nejsilnější srážky všude
          podobně rychle. Tuto složku změny vědci nazývají termodynamickou. V modelech starší generace CMIP5 vychází většinou mezi 4 a 8 %
          na 1 °C globálního oteplení a po zeměkouli je rozložena poměrně rovnoměrně. Mimo tropy rostou nejsilnější
          denní srážky o něco pomaleji než zásoba páry, protože záleží i na tom, jak se vystupující vzduch ochladí{" "}
          <SourceLink id={pfahl}>(Pfahl a kol. 2017, obr. 3a)</SourceLink>{" "}
          <SourceLink id={ogorman}>(O’Gorman a Schneider 2009, obrázky 2 a 3)</SourceLink>.
        </p>
        <p>
          Druhou, dynamickou složku tvoří změna proudění. Když vzduch při lijácích stoupá pomaleji, zkondenzuje
          za den méně vody, i když nese víc páry. V modelech slábne výstupný pohyb ve Středomoří, a proto tam
          nejdeštivější den roste méně. V nejdeštivějším letním dni se výstup oslabuje hlavně nad Evropou
          a Severní Amerikou. Právě změny proudění jsou podle autorů hlavním zdrojem rozdílů mezi modely{" "}
          <SourceLink id={pfahl}>(Pfahl a kol. 2017, obr. 3b a závěry)</SourceLink>. Jak proudění rozhoduje
          o místním úhrnu, ukazuje <a className="text-link" href={`${mechanism}#proudeni`}>oddíl o proudění</a>.
        </p>
        <p>
          Průměrné srážky za rok omezuje jiný děj. Při kondenzaci se uvolňuje teplo a atmosféra ho musí vyzářit.
          Proto celosvětový průměr srážek v modelech roste jen o necelá 2 % na 1 °C, zatímco zásoba páry roste
          o 7,5 %. O jednotlivém lijáku rozhoduje hlavně to, kolik páry zkondenzuje ve vystupujícím vzduchu. Proto
          může nejdeštivější den zesílit, i když roční úhrn roste málo{" "}
          <SourceLink id={heldSoden}>(Held a Soden 2006, obrázek 2)</SourceLink>{" "}
          <SourceLink id={ogorman}>(O’Gorman a Schneider 2009)</SourceLink>.
        </p>

        <h2 id="vypocet">Výsledky se řadí podle oteplení, ne podle kalendářních let</h2>
        <p>
          Výpočet začíná emisním scénářem. Scénář je předpoklad o tom, kolik skleníkových plynů a aerosolů lidstvo
          vypustí do roku 2100, nikoli odhad pravděpodobného vývoje. Modely srovnávacího projektu CMIP6 počítaly
          pět scénářů: velmi nízké emise (SSP1-1.9), nízké emise (SSP1-2.6), střední emise (SSP2-4.5), vysoké
          emise (SSP3-7.0) a velmi vysoké emise (SSP5-8.5). Scénáře se liší tím, jak rychle se emise sníží, nebo
          jak dlouho porostou <SourceLink id={hauser}>(Hauser, cmip_indices_regional, metoda)</SourceLink>.
        </p>
        <p>
          Globální klimatický model počítá počasí na celé Zemi den po dni v síti buněk. Z denních srážek se
          v každé buňce pro každý rok vybere nejvyšší hodnota. Hodnoty buněk se pak zprůměrují přes celou oblast
          západní a střední Evropy. Vznikne tak jedno číslo za rok, které popisuje typický nejdeštivější den
          v oblasti. Není to největší liják, který v oblasti v daném roce spadl, protože ten zasáhne jen malé území{" "}
          <SourceLink id={hauser}>(Hauser, cmip_indices_regional, metoda, kroky 1 a 2)</SourceLink>.
        </p>
        <Figure id="postup" file="vypocet" height={700} alt="Šest kroků: emisní scénář, globální klimatický model, výběr nejdeštivějšího dne v každé buňce a průměr přes oblast, nalezení dvacetiletí s oteplením o 2 °C, změna v procentech oproti 1850–1900 a souhrn přes modely. Příklad modelu MPI-ESM1-2-LR při středních emisích: nejdeštivější den +8,95 %, průměrné roční srážky +1,45 %.">
          Cesta od emisního scénáře k jednomu číslu projekce. Příklad sleduje model MPI-ESM1-2-LR při středních
          emisích. Roky, kdy model dosáhne oteplení o 2 °C, jsme přepočítali z teploty v Atlasu IPCC, stejně jako
          změnu průměrných srážek.
          <FigureSource>
            Schéma sestavila Klimatologie.eu podle metody souborů{" "}
          <SourceLink id={hauser}>cmip_indices_regional</SourceLink> a{" "}
          <SourceLink id={warmingLevels}>cmip_warming_levels</SourceLink> (CC BY-SA 4.0).
          </FigureSource>
        </Figure>
        <p>
          Výsledky se neřadí podle kalendářních let, ale podle globálního oteplení. Pro každý model se najde
          prvních 20 let, jejichž průměrná teplota Země je o 1,5, 2, 3 nebo 4 °C vyšší než v letech 1850–1900.
          Průměr nejdeštivějšího dne v těchto letech se porovná s průměrem výchozího období a vyjádří v procentech.
          Úroveň oteplení tak odstraní rozdíl mezi modely, které se oteplují rychleji, a modely, které se oteplují
          pomaleji <SourceLink id={warmingLevels}>(Hauser, Engelbrecht a Fischer, cmip_warming_levels, metoda)</SourceLink>.
        </p>
        <p>
          Na jednom modelu to vypadá takto. Model MPI-ESM1-2-LR při středních emisích dosáhne oteplení o 2 °C
          podle našeho přepočtu kolem let 2048–2067. Nejdeštivější den v západní a střední Evropě je v tomto
          dvacetiletí o 8,95 % vydatnější než ve výchozím období. Průměrné roční srážky se v témže modelu a období
          zvýšily jen o 1,45 % <SourceLink id={hauser}>(Hauser, cmip_indices_regional, výsledky modelů)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Stejný postup se zopakuje pro každý model a každý scénář, který danou úroveň oteplení dosáhne. Při
          oteplení o 2 °C tak vznikne 112 čísel z 35 modelů. Jejich prostřední hodnota, medián, je hlavním
          výsledkem. Rozpětí od 5. do 95. percentilu říká, mezi kterými hodnotami leží prostředních 90 % výpočtů.
          Vyjadřuje rozdíly mezi modely a scénáři a náhodné kolísání počasí, nikoli pravděpodobnost budoucího
          vývoje. Každý model přispívá jediným během, a modely s více scénáři proto mají v souhrnu větší váhu{" "}
          <SourceLink id={ownData}>(vlastní souhrn Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Kdy která úroveň nastane, závisí na scénáři. V modelech, které oteplení o 2 °C dosáhnou, leží střed
          takového dvacetiletí v mediánu kolem roku 2040 při velmi vysokých emisích a kolem roku 2050 při
          středních. Při nízkých emisích ho dosáhne jen 16 z 28 modelů. Roky jsme odvodili z měsíčních teplot
          Atlasu IPCC stejným postupem, jaký popisuje soubor cmip_warming_levels{" "}
          <SourceLink id={atlas}>(Iturbide a kol. 2022)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="vysledek">Každý stupeň oteplení přidá zhruba pět procent</h2>
        <p>
          Hlavní graf ukazuje výsledek pro čtyři úrovně oteplení. Každá tečka je jeden model při jednom scénáři.
          Sloupec pokrývá prostředních dvě třetiny výpočtů, tenká čára prostředních 90 %. V grafu stojí za to
          sledovat dvě věci: zda se sloupce s oteplením posouvají doprava a zda tenké čáry sahají pod nulu.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={440} alt="Změna nejdeštivějšího dne roku v západní a střední Evropě oproti 1850–1900: při oteplení o 1,5 °C medián +7,5 %, při 2 °C +9,5 %, při 3 °C +13,8 % a při 4 °C +18,4 %. Prostředních 90 % výpočtů při 2 °C od +3,9 do +14,6 %, při 4 °C od +5,2 do +25,7 %.">
          Změna nejvyššího denního úhrnu roku, průměr přes západní a střední Evropu, oproti letům 1850–1900.
          Bílá čárka je medián všech dvojic model a scénář. Sloupec vymezuje prostřední dvě třetiny výpočtů
          (17. až 83. percentil), tenká čára prostředních 90 % (5. až 95. percentil). Šedé tečky jsou jednotlivé výpočty. Úrovně 1,5, 2 a 3 °C dosáhlo 35 modelů, úrovně 4 °C jen
          22, protože ji většina modelů dosáhne jen při vysokých nebo velmi vysokých emisích.
          <FigureSource>
            Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={hauser}>Hauser, cmip_indices_regional (CC BY-SA 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Medián roste s oteplením téměř přímočaře. Při 1,5 °C je nejdeštivější den vydatnější o 7,5 %, při 3 °C
          o 13,8 % a při 4 °C o 18,4 %. Na jeden stupeň globálního oteplení tak připadá v mediánu 4,8 %. To je méně,
          než kolik roste zásoba páry{" "}
          <SourceLink id={hauser}>(Hauser, cmip_indices_regional)</SourceLink>.
        </p>
        <p>
          Takové tempo odpovídá tomu, co by způsobilo samo oteplení bez změny proudění. Termodynamická složka
          vychází v modelech CMIP5 většinou mezi 4 a 8 % na 1 °C a na pevnině středních a vyšších severních šířek
          vystihuje velkou část změny. U nejdeštivějšího letního dne růst nad Evropou tlumí slabší výstup
          vzduchu{" "}
          <SourceLink id={pfahl}>(Pfahl a kol. 2017, s. 3 a 4)</SourceLink>.
        </p>
        <p>
          Směr změny je jistější než její velikost. Při oteplení o 2 °C vychází růst ve všech 112 výpočtech,
          nejmenší z nich je jen nepatrně nad nulou. Při 1,5 °C ukázal pokles jediný výpočet. Velikost změny se
          však mezi modely liší téměř čtyřnásobně. Rozdíly vznikají hlavně v tom, jak modely mění proudění,
          a tedy v dynamické složce <SourceLink id={hauser}>(Hauser, cmip_indices_regional, výsledky modelů)</SourceLink>{" "}
          <SourceLink id={pfahl}>(Pfahl a kol. 2017, závěry)</SourceLink>.
        </p>

        <h3 id="scenare">Na scénáři záleží přes to, o kolik se Země oteplí</h3>
        <p>
          Graf podle úrovní oteplení slučuje výpočty z různých scénářů. To je oprávněné, jen pokud změna
          nejdeštivějšího dne závisí hlavně na dosaženém oteplení, a ne na tom, jakou cestou k němu Země došla.
          Následující graf to ověřuje na oteplení o 2 °C, kterého dosáhly modely ve všech pěti scénářích.
        </p>
        <Figure id="scenare-graf" file="scenare" height={380} alt="Změna nejdeštivějšího dne při oteplení o 2 °C podle scénáře: velmi nízké emise +9,9 % (4 modely), nízké +10,0 % (16), střední +9,4 % (31), vysoké +9,3 % (27) a velmi vysoké +9,6 % (34).">
          Změna nejvyššího denního úhrnu roku v západní a střední Evropě při oteplení o 2 °C, rozdělená podle
          scénáře. Tečky jsou jednotlivé modely, sloupec a čára jako v hlavním grafu. U velmi nízkých emisí
          dosáhly 2 °C jen čtyři modely.
          <FigureSource>
            Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={hauser}>Hauser, cmip_indices_regional (CC BY-SA 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Mediány pěti scénářů se liší nejvýš o 0,7 procentního bodu, od 9,3 do 10,0 %. Rozpětí mezi modely
          uvnitř jednoho scénáře je přitom víc než desetkrát větší. Volba emisní cesty tedy mění nejdeštivější den
          především tím, jak velkého oteplení Země dosáhne a kdy{" "}
          <SourceLink id={ownData}>(vlastní souhrn Klimatologie.eu z dat Hauser, cmip_indices_regional)</SourceLink>.
        </p>
        <p>
          Jaké oteplení přinese který scénář do konce století, vykládá{" "}
          <a className="text-link" href="/projekce/globalni-otepleni/">projekce globálního oteplení</a>.
          Při středních emisích vychází pro roky 2081–2100 oteplení o 2,7 °C. Tento odhad IPCC už bere ohled na
          měření, samotné modely CMIP6 dávají v průměru asi 3,0 °C. Nejdeštivější den by pak v západní
          a střední Evropě ležel mezi výsledky pro 2 a 3 °C, tedy zhruba o 9 až 14 % nad výchozím stavem{" "}
          <SourceLink id="DOI_10_1017_9781009157896_001">(IPCC 2021, tab. SPM.1)</SourceLink>{" "}
          <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, oddíl 3.1 a tab. A3)</SourceLink>{" "}
          <SourceLink id={hauser}>(Hauser, cmip_indices_regional)</SourceLink>.
        </p>

        <h3 id="prumer-a-extrem">Průměrný úhrn roste málo, nejdeštivější den víc</h3>
        <p>
          Nejhůř se představuje, že nejdeštivější den může zesílit, i když za celý rok naprší skoro stejně.
          Abychom to ukázali na stejných modelech, spočítali jsme z Atlasu IPCC změnu průměrných ročních srážek
          nad pevninou západní a střední Evropy ve stejných dvacetiletích. V Atlasu jsou data 31 z 35 modelů{" "}
          <SourceLink id={atlas}>(Iturbide a kol. 2022)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="prumer-graf" file="prumer-a-extrem" height={460}
          files={[
            { href: `${media}/srazky-prumer.csv`, label: "data průměrných srážek" },
            { href: `${media}/rx1day-modely.csv`, label: "data nejdeštivějšího dne" },
            { href: `${media}/atlas_srazky.py`, label: "skript výpočtu" },
            { href: `${media}/graf.py`, label: "skript grafu" },
          ]}
          alt="Změna průměrných ročních srážek a nejdeštivějšího dne v západní a střední Evropě ve stejných výpočtech: při oteplení o 1,5 °C +3,5 % a +7,4 %, při 2 °C +3,4 % a +9,5 %, při 3 °C +4,4 % a +13,8 %, při 4 °C +4,4 % a +17,6 %. Průměrný úhrn v části výpočtů klesá, nejdeštivější den roste při oteplení o 2 °C a víc ve všech, při 1,5 °C ve všech kromě jednoho.">
          Šedě změna průměrných ročních srážek nad pevninou oblasti, modře změna nejdeštivějšího dne, obojí
          oproti 1850–1900 a ve stejných dvojicích model a scénář. Medián nejdeštivějšího dne se proto mírně liší
          od hlavního grafu, kde jsou i modely bez dat v Atlasu.
          <FigureSource>
            Průměrné srážky spočítala Klimatologie.eu
          z měsíčních dat <SourceLink id={atlas}>Atlasu IPCC (CC BY 4.0)</SourceLink>, nejdeštivější den pochází
          z dat <SourceLink id={hauser}>Hauser, cmip_indices_regional (CC BY-SA 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Průměrné roční srážky rostou v mediánu o 3 až 4,5 % a s dalším oteplením přibývají jen pomalu. Při 2 °C
          ubývá průměrných srážek v 15 z 96 výpočtů. Nejdeštivější den přitom roste ve všech a v 94 z 96 výpočtů
          rychleji než průměr. Rozdíl obou křivek je důsledkem dvou dějů z předchozího oddílu: průměr omezuje
          energie, liják zásoba páry <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={heldSoden}>(Held a Soden 2006)</SourceLink>.
        </p>

        <h3 id="cetnost">Vzácně vydatné dny přicházejí častěji</h3>
        <p>
          Zatím šlo o vydatnost běžného nejdeštivějšího dne. Pro povodně a eroze jsou ale důležité dny, které přijdou
          jednou za 20 nebo 50 let. U nich se změna dá popsat také četností. Zvětší-li se vydatnost všech
          nejdeštivějších dnů o několik procent, překročí dřívější vzácnou hranici mnohem víc let než dřív.
          Proto roste četnost rychleji než vydatnost{" "}
          <SourceLink id={li}>(Li a kol. 2021, oddíly 3b a 3d)</SourceLink>.
        </p>
        <Figure id="cetnost-graf" file="cetnost" height={520} alt="Panel A: den, který ve světě teplejším o 1 °C přicházel jednou za 20 let, by ve střední Evropě přicházel 1,18krát častěji při oteplení o 1,5 °C a 1,37krát častěji při 2 °C. Panel B: na pevnině celého světa by den, který přicházel jednou za 50 let, byl 1,3krát, 1,6krát a 3,1krát častější při 1,5, 2 a 4 °C a vydatnější o 3,7, 7,2 a 22,8 %.">
          Kolikrát častěji by přicházel vzácně vydatný den než ve světě teplejším o 1 °C než v předprůmyslové
          době. Panel A: mediány 26 modelů CMIP5 pro dvacetiletý den v oblastech SREX. Panel B: medián a prostředních 90 % odhadů
          20 modelů CMIP6 pro padesátiletý den na pevnině celého světa.
          <FigureSource>
            Graf sestavila Klimatologie.eu z tabulky 1c studie <SourceLink id={kharin}>Kharin a kol. 2018</SourceLink>{" "}
            a z oddílů 3b a 3d studie <SourceLink id={li}>Li a kol. 2021</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Ve střední Evropě by den, který ve světě teplejším o 1 °C přichází jednou za 20 let, přicházel při
          oteplení o 2 °C 1,37krát častěji. To vychází z mediánu 26 modelů starší generace CMIP5 a téměř přesně
          odpovídá pevnině celého světa. Severní Evropa vychází o něco výš, Středomoří níž{" "}
          <SourceLink id={kharin}>(Kharin a kol. 2018, tabulka 1c)</SourceLink>.
        </p>
        <p>
          Novější modely CMIP6 ukazují pro pevninu celého světa, jak rozdíl mezi vydatností a četností roste
          se vzácností dne. Den, který přicházel jednou za 50 let, by byl při oteplení o 4 °C vydatnější o 22,8 %,
          ale přicházel by 3,1krát častěji. Obě čísla se vztahují ke světu teplejšímu o 1 °C. Pro střední Evropu
          zvlášť tato studie čísla neuvádí{" "}
          <SourceLink id={li}>(Li a kol. 2021, oddíly 3b a 3d, obr. 10)</SourceLink>.
        </p>
        <p>
          Měření ukazují totéž. Studie evropských, amerických, japonských a australských srážkových map zjistila,
          že četnost dnů nad 99. percentilem rostla s oteplením mnohem rychleji než jejich vydatnost a že nárůst
          je tím větší, čím vzácnější den sledujeme. V Evropě a Japonsku byly změny zhruba dvakrát větší než
          v USA a Austrálii <SourceLink id={myhre}>(Myhre a kol. 2019, výsledky, obr. 3 a 7)</SourceLink>.
        </p>

        <h3 id="oblasti">Na sever víc, ke Středomoří méně</h3>
        <p>
          Česko leží uprostřed evropského přechodu. Na severu nejdeštivější den roste rychleji, na jihu pomaleji,
          protože ve Středomoří slábne výstupný pohyb vzduchu. Graf porovnává západní a střední Evropu se
          sousedními oblastmi a s pevninou celého světa{" "}
          <SourceLink id={pfahl}>(Pfahl a kol. 2017, obr. 3b)</SourceLink>.
        </p>
        <Figure id="oblasti-graf" file="oblasti" height={470} alt="Změna nejdeštivějšího dne roku oproti 1850–1900 při oteplení o 2 a 4 °C: severní Evropa +11,6 a +23,2 %, západní a střední Evropa +9,5 a +18,4 %, východní Evropa +8,8 a +18,9 %, Středomoří +4,4 a +8,9 %, pevnina celého světa +11,4 a +26,6 %.">
          Změna nejvyššího denního úhrnu roku oproti letům 1850–1900 při oteplení o 2 °C (světlejší) a o 4 °C
          (tmavší) v referenčních oblastech IPCC. Východní Evropa leží východně od 40. poledníku. Medián, sloupec
          a čára jako v hlavním grafu.
          <FigureSource>
            Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={hauser}>Hauser, cmip_indices_regional (CC BY-SA 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při oteplení o 2 °C vychází severní Evropa na +11,6 %, západní a střední Evropa na +9,5 % a Středomoří
          jen na +4,4 %. Ve Středomoří část výpočtů ukazuje i pokles. Západní a střední Evropa leží pod průměrem
          pevniny celého světa, ale její rozpětí se se severní Evropou z velké části překrývá. Oblast, ve které
          leží Česko, tak patří k územím, kde se modely shodují na růstu{" "}
          <SourceLink id={hauser}>(Hauser, cmip_indices_regional)</SourceLink>.
        </p>
        <p>
          Výsledek se liší také podle ročního období. Na stanicích střední Evropy rostl s oteplením nejrychleji
          nejdeštivější zimní den, zhruba o 17 % na 1 °C oteplení severní polokoule. V Rakousku ale zimní maxima
          s oteplením klesala <SourceLink id={zeder}>(Zeder a Fischer 2020, tabulka 1 a oddíly 4.2 a 4.3)</SourceLink>.
        </p>
        <p>
          U letních maxim vyšel vůči místní letní
          teplotě u velké části skupin stanic záporný vztah. V modelech slábne výstup vzduchu v létě nad Evropou. Regionální modely
          pro Karpatskou kotlinu, která zahrnuje i nejvýchodnější část Česka, počítají se zesílením zimních
          denních maxim zhruba o desetinu{" "}
          <SourceLink id={zeder}>(Zeder a Fischer 2020, tabulka 1 a oddíly 4.2 a 4.3)</SourceLink>{" "}
          <SourceLink id={pfahl}>(Pfahl a kol. 2017)</SourceLink>{" "}
          <SourceLink id={gaal}>(Gaál a kol. 2014, tabulka 4)</SourceLink>.
        </p>

        <h2 id="cesko">Pro Česko platí středoevropský průměr, samostatná projekce chybí</h2>
        <p>
          Česko tvoří malou část oblasti západní a střední Evropy. Globální modely mají buňky tak velké, že české
          území pokrývá jen několik z nich, a nerozliší proto hory od nížin. Hlavní čísla článku tedy popisují
          středoevropský průměr, do kterého Česko patří, nikoli rozdíl mezi Krkonošemi a jižní Moravou{" "}
          <SourceLink id={hauser}>(Hauser, cmip_indices_regional, metoda)</SourceLink>.
        </p>
        <p>
          Otevřeně dostupnou projekci nejdeštivějšího dne roku vypočtenou přímo pro české území jsme nenašli.
          Práce o letních a zimních jednodenních extrémech v Česku existují a počítají s jejich růstem. Jejich
          plný text ale není volně dostupný, a čísla z nich proto neuvádíme{" "}
          <SourceLink id={svobodaProjection}>(Svoboda a kol. 2016, přehled v úvodu)</SourceLink>.
        </p>
        <p>
          Nejbližší otevřená česká projekce sleduje vydatné deště od května do září ve 30 výpočtech regionálních
          modelů. Koncem století jich v modelech většinou ubývá, jednotlivý déšť je však prudší a většinou přinese
          víc vody. Více než třetina výpočtů dává úhrn jednoho deště alespoň o desetinu vyšší než v letech
          1981–2000. Takový déšť může trvat kratší i delší dobu než jeden den, a s hlavním číslem článku se proto
          výsledek přímo nesrovnává{" "}
          <SourceLink id={svobodaProjection}>(Svoboda a kol. 2016, metody a shrnutí)</SourceLink>.
        </p>
        <p>
          Regionální modely mají při výpočtu českých dešťů známé slabiny. Srovnání s měřením za roky 1981–2000
          ukázalo, že úhrn vydatného deště odpovídá plošnému průměru měření poměrně dobře, jeho prudkost ale modely výrazně
          podceňují. Pro samotný denní úhrn je nejbližší regionální projekcí zmíněná studie Karpatské kotliny,
          jejíž okraj zasahuje na východ Česka{" "}
          <SourceLink id={svoboda}>(Svoboda a kol. 2017, abstrakt)</SourceLink>{" "}
          <SourceLink id={gaal}>(Gaál a kol. 2014, oddíl 2.1)</SourceLink>.
        </p>
        <p>
          Pro představu lze procenta převést na milimetry. Pokud by na nějakém místě nejdeštivější den roku
          v letech 1850–1900 přinášel průměrně 40 mm, odpovídal by růst o 9,5 % zhruba 44 mm. Hodnota 40 mm je
          ilustrační, nikoli měření konkrétní stanice. Převod platí jen tehdy, když se místo mění stejně jako
          průměr oblasti, což u jednotlivé stanice nemusí platit{" "}
          <SourceLink id={ownData}>(vlastní přepočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Střední Evropa má hustou síť stanic s dlouhými záznamy, takže se zde projekce dá dobře
          kontrolovat měřením. Rozbor stanic, který jsme uvedli na začátku, zahrnuje Německo a Rakousko, tedy
          sousedy Česka. V celém souboru čtyř zemí růst nejdeštivějšího dne převažoval stejně jako v modelech.
          Ve východních Alpách ale značná část stanic ukázala pokles a pro samotné Rakousko není vztah ročních
          maxim k oteplení průkazný{" "}
          <SourceLink id={zeder}>(Zeder a Fischer 2020, oddíly 2.1, 4.1 a 4.2)</SourceLink>.
        </p>

        <p>
          Jak se z vydatného deště stává povodeň a škoda, sleduje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/povodne/#cesta">Povodně a jejich následky</a>. Tento článek zůstává u samotných srážek.
        </p>

        <h2 id="srovnani-s-merenim">Na stanicích rostl nejdeštivější den spíš rychleji než v mediánu modelů</h2>
        <p>
          Projekci lze zkoušet tak, že porovnáme rychlost změny v modelech s rychlostí, kterou zaznamenaly
          srážkoměry. Obojí vyjádříme jako citlivost, tedy procento změny nejdeštivějšího dne na 1 °C globálního
          oteplení. U modelů jsme vydělili změnu při oteplení o 2 °C dvěma. U měření pocházejí odhady z publikovaných
          studií, které porovnávají roční maxima stanic s průběhem teploty Země nebo severní polokoule.
        </p>
        <Figure id="srovnani-graf" file="srovnani-s-merenim" height={440} alt="Citlivost nejdeštivějšího dne na 1 °C oteplení: modely CMIP6 pro západní a střední Evropu medián 4,8 %, prostředních 90 % od 2,0 do 7,3 %. Stanice střední Evropy 6,2 %, stanice Evropy přibližně 7 %, stanice celého světa 6,6 % (5,1 až 8,2 %) a podle starší studie 5,9 až 7,7 %.">
          Citlivost nejvyššího denního úhrnu roku na globální oteplení v procentech na 1 °C. Modře 112 výpočtů
          modelů CMIP6 pro západní a střední Evropu při oteplení o 2 °C. Hnědě měření. Údaj
          pro střední Evropu se vztahuje k teplotě severní polokoule a nemá interval. Údaj pro Evropu je jen přibližný,
          údaj pro svět má interval spolehlivosti 5 až 95 %. U starší studie ukazuje úsečka rozdíl variant výpočtu. Svislá čárkovaná čára značí růst tlaku nasycené páry o 7 % na 1 °C.
          <FigureSource>
            Graf sestavila Klimatologie.eu z dat <SourceLink id={hauser}>Hauser, cmip_indices_regional (CC BY-SA 4.0)</SourceLink>{" "}
            a ze studií <SourceLink id={zeder}>Zeder a Fischer 2020</SourceLink> (oddíl 4.2),{" "}
            <SourceLink id={sun}>Sun a kol. 2021</SourceLink> (oddíl 3a) a{" "}
            <SourceLink id={westra}>Westra a kol. 2013</SourceLink> (tabulka 1).
          </FigureSource>
        </Figure>
        <p>
          Modely dávají v mediánu 4,8 % na 1 °C, prostředních 90 % výpočtů leží mezi 2,0 a 7,3 %{" "}
          <SourceLink id={ownData}>(vlastní souhrn Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Stanice střední Evropy ukázaly za léta 1901–2013 citlivost 6,2 % a stanice celé Evropy za léta 1950–2018
          kolem 7 %. Měřená citlivost tedy leží v horní části rozpětí modelů a nad jejich mediánem{" "}
          <SourceLink id={zeder}>(Zeder a Fischer 2020)</SourceLink>{" "}
          <SourceLink id={sun}>(Sun a kol. 2021)</SourceLink>.
        </p>
        <p>
          Stejný směr našla nezávislá studie srážkových map. V Evropě rostla četnost i vydatnost nejsilnějších
          srážek s oteplením rychleji než v modelech CMIP5. Jen část modelů se měřenému nárůstu přiblížila. Pokud je měřená citlivost skutečná, projekce v tomto článku změnu spíše
          podceňují než přeceňují <SourceLink id={myhre}>(Myhre a kol. 2019, výsledky a doplňkový obr. S3)</SourceLink>.
        </p>
        <p>
          Srovnání má ale meze, které závěr oslabují. Stanice měří bod, model průměr buňky a celé oblasti.
          Měřený trend zahrnuje i náhodné kolísání počasí, takže i citlivost odhadnutá ze sta let záznamu má
          velkou nejistotu. Vůči místní teplotě ve střední Evropě vyšla citlivost ročního maxima
          statisticky neprůkazná a průkazná byla jen v zimě. Měření tedy obecný růst potvrzují, ale přesnou
          rychlost zatím neurčí <SourceLink id={zeder}>(Zeder a Fischer 2020, abstrakt a oddíl 4.3)</SourceLink>.
        </p>
        <p>
          Modely lze kontrolovat také podle toho, zda vůbec správně počítají velikost nejdeštivějšího dne
          v dnešním klimatu. Medián dvaceti modelů CMIP6 dává nad pevninou asi o pětinu vyšší hodnoty než
          reanalýza ERA5, tedy výpočet minulého počasí opřený o měření. Mimo tropy se padesátiletá hodnota
          mediánu modelů pohybuje místo od místa mezi 80 a 170 % hodnot ERA5. Proto článek neuvádí milimetry
          z modelů, ale změnu v procentech vůči hodnotě téhož modelu{" "}
          <SourceLink id={li}>(Li a kol. 2021, oddíl 3a a tabulka 1)</SourceLink>.
        </p>
        <p>
          Druhý typ kontroly, srovnání starší projekce s pozdějším vývojem, pro nejdeštivější den ve střední
          Evropě v otevřeně dostupné literatuře nemáme. Chybí práce, která by oddělila chybu tehdejších modelů
          od rozdílu mezi předpokládanými a skutečnými emisemi.
        </p>

        <h2 id="rozdily-studii">Studie se shodují na růstu, počítají ale různé veličiny</h2>
        <p>
          Hlavní číslo článku pochází ze souboru modelů CMIP6. Druhou oporou je starší generace globálních modelů
          CMIP5, ve které vychází pro střední Evropu podobný růst četnosti jako pro pevninu celého světa. Srovnání
          obou generací ukázalo, že se v odezvě nejdeštivějšího dne na oteplení liší málo, s výjimkou západní
          Afriky a Sahelu <SourceLink id={kharin}>(Kharin a kol. 2018, tabulka 1c)</SourceLink>{" "}
          <SourceLink id={seneviratne}>(Seneviratne a Hauser 2020, oddíl 3.1)</SourceLink>.
        </p>
        <p>
          Regionální modely počítají Evropu podrobněji a mohou lépe zachytit hory. Porovnání šesti souborů modelů
          od generace CMIP3 po regionální EURO-CORDEX zjistilo, že se všechny shodují ve velkém rozložení změn
          průměrných i extrémních denních srážek. Velikost změny se mezi soubory liší. Studie však čísla pro
          jednotlivé oblasti uvádí jen v obrázcích{" "}
          <SourceLink id={ritzhaupt}>(Ritzhaupt a Maraun 2023, oddíly 3.2 a 4)</SourceLink>.
        </p>
        <p>
          Výsledky prací se nedají vynést do jednoho grafu, protože každá počítá trochu jinou veličinu. Jedna sleduje
          průměr oblasti, jiná četnost vzácného dne, další jen zimní maxima, a liší se i výchozí stav a scénář.
          Proto je stavíme vedle sebe v tabulce.
        </p>
        <StudyTable />
        <p>
          Nezávislost těchto opor je omezená. Generace CMIP5 a CMIP6 sdílejí část modelů a postupů, takže jejich
          shoda nepotvrzuje fyziku tak silně jako shoda s měřením. Regionální modely přebírají okrajové podmínky
          z globálních modelů. Nezávislou kontrolou jsou staniční měření, a ta ukazují spíše rychlejší růst, než
          jaký počítá medián modelů <SourceLink id={ritzhaupt}>(Ritzhaupt a Maraun 2023)</SourceLink>{" "}
          <SourceLink id={zeder}>(Zeder a Fischer 2020)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Že nejdeštivější den ve střední Evropě zesílí, vychází při oteplení o 2 °C a víc ve všech modelech a souhlasí s fyzikou i s měřením.
          Velikost změny se mezi modely liší téměř čtyřnásobně. Nejvíc ji ovlivňuje to, jak modely mění proudění.
          Modely počítají bouřky zjednodušeně a krátké lijáky nepopisují. Měření naznačují,
          že skutečný růst může být rychlejší než medián modelů{" "}
          <SourceLink id={pfahl}>(Pfahl a kol. 2017)</SourceLink>{" "}
          <SourceLink id={myhre}>(Myhre a kol. 2019)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Rozdíly mezi modely.</strong> Při oteplení o 2 °C leží prostředních 90 % výpočtů mezi +3,9
            a +14,6 %. Rozpětí obsahuje rozdíly v proudění mezi modely i náhodné kolísání během dvaceti let. Jediný
            běh na model nedovoluje obě části oddělit. Termodynamická složka je mezi modely shodnější než dynamická{" "}
            <SourceLink id={pfahl}>(Pfahl a kol. 2017)</SourceLink>.
          </p>
          <p>
            <strong>Soubor modelů.</strong> Medián zahrnuje všechny dostupné modely bez výběru a vážení. Modely
            s více scénáři mají větší váhu a některé modely jsou si blízce příbuzné. Medián přes modely, kde každý
            model dostal jen průměr svých scénářů, vychází při 2 °C 9,3 %, tedy téměř stejně{" "}
            <SourceLink id={hauser}>(Hauser, cmip_indices_regional, upozornění)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Rozlišení.</strong> Globální modely počítají přívalové bouřky zjednodušeně, protože bouřka je
            menší než buňka modelu. Průměr přes buňku tlumí extrémy, ale procentní změna je na tom méně závislá.
            Hodinové a lokální lijáky, které způsobují bleskové povodně, tento článek nepopisuje{" "}
            <SourceLink id={ogorman}>(O’Gorman a Schneider 2009)</SourceLink>{" "}
            <SourceLink id={svoboda}>(Svoboda a kol. 2017)</SourceLink>.
          </p>
          <p>
            <strong>Úroveň oteplení.</strong> Výsledek pro 4 °C stojí jen na 22 modelech. Většina z nich tak
            velkého oteplení dosáhne jen při vysokých nebo velmi vysokých emisích, dva i při středních. Roky dosažení úrovní jsme přepočítali z teploty v Atlasu IPCC.
            Proti souboru cmip_warming_levels se mohou o několik let lišit, na procentní změnu to vliv nemá{" "}
            <SourceLink id={warmingLevels}>(cmip_warming_levels)</SourceLink>{" "}
            <SourceLink id={atlas}>(Iturbide a kol. 2022)</SourceLink>.
          </p>
          <p>
            <strong>Měření.</strong> Měřená citlivost závisí na volbě teplotní řady, období a statistického postupu.
            Starší světová studie dostala podle varianty výpočtu 5,9 až 7,7 % na 1 °C. Středoevropský odhad interval
            neuvádí. Krátké a rozkolísané řady ztěžují oddělení trendu od náhody{" "}
            <SourceLink id={westra}>(Westra a kol. 2013, tabulka 1)</SourceLink>{" "}
            <SourceLink id={zeder}>(Zeder a Fischer 2020, oddíl 3.4)</SourceLink>.
          </p>
          <p>
            <strong>Území.</strong> Oblast západní a střední Evropy sahá od Francie po Ukrajinu. Česko v ní tvoří
            malou část a otevřeně dostupnou projekci nejdeštivějšího dne přímo pro české území jsme nenašli. Hory mohou mít jinou změnu než průměr oblasti{" "}
            <SourceLink id={regions}>(Iturbide a kol. 2020)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Ze souborů lze znovu nakreslit všechny grafy článku a zopakovat náš výpočet průměrných srážek.</p>
          <FileList files={[
            { href: `${media}/rx1day-modely.csv`, label: "změna nejdeštivějšího dne v jednotlivých modelech" },
            { href: `${media}/srazky-prumer.csv`, label: "změna průměrných srážek v jednotlivých modelech" },
            { href: `${media}/data.json`, label: "převzaté hodnoty s původem" },
            { href: `${media}/atlas_srazky.py`, label: "skript, který počítá průměrné srážky" },
            { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
          ]} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Při globálním oteplení o 2 °C oproti letům 1850–1900 přinese nejdeštivější den roku v západní
            a střední Evropě, kam patří i Česko, v mediánu 35 modelů CMIP6 o 9,5 % víc vody, prostředních 90 %
            výpočtů leží mezi +3,9 a +14,6 %{" "}
            <SourceLink id={hauser}>(Hauser, cmip_indices_regional)</SourceLink>.
          </p>
          <p>
            Při oteplení o 1,5 °C to je 7,5 %, při 4 °C 18,4 %. Na scénáři záleží hlavně přes to, jakého
            oteplení Země dosáhne a kdy. Výsledek je průměrem velké oblasti, ne předpovědí pro jedno místo{" "}
            <SourceLink id={hauser}>(Hauser, cmip_indices_regional)</SourceLink>.
          </p>
          <p>
            Průměrné roční srážky rostou ve stejných výpočtech jen o 3 až 4,5 %. Teplejší vzduch nese víc páry,
            a liják proto sílí rychleji než roční úhrn, který omezuje energie. Vzácně vydatné dny přicházejí
            častěji: dvacetiletý den by ve střední Evropě při 2 °C přicházel 1,37krát častěji než při 1 °C.
            Na sever od Česka je růst větší, ve Středomoří menší{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
            <SourceLink id={kharin}>(Kharin a kol. 2018)</SourceLink>.
          </p>
          <p>
            Srážkoměry ve střední Evropě zaznamenaly růst nejdeštivějšího dne na dvou třetinách stanic a citlivost
            kolem 6 až 7 % na 1 °C, tedy nad mediánem modelů. Směr změny je proto spolehlivý. Velikost je nejistá
            hlavně kvůli proudění a podle měření může být spíše větší než menší. Otevřeně dostupnou projekci
            nejdeštivějšího dne přímo pro české území jsme nenašli{" "}
            <SourceLink id={zeder}>(Zeder a Fischer 2020)</SourceLink>{" "}
            <SourceLink id={sun}>(Sun a kol. 2021)</SourceLink>{" "}
            <SourceLink id={myhre}>(Myhre a kol. 2019)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
