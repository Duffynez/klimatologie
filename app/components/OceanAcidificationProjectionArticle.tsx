import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/okyselovani-oceanu";
const observation = "/pozorovani/acidifikace-oceanu/";
const mechanism = "/mechanismy/pohlcovani-co2-oceanem-a-uhlicitanova-chemie/";
const ownData = "DATA_Projekce_pH_Oceanu_2026";
const cmip6 = "DATA_CMIP6_Google_Cloud";
const kwiatkowski = "DOI_10_5194_bg_17_3439_2020";
const jiang = "DOI_10_1029_2022MS003563";
const bopp = "DOI_10_5194_bg_10_6225_2013";
const mcneil = "DOI_10_1186_1750_0680_1_2";
const cao = "DOI_10_1029_2006GL028605";
const frolicher = "DOI_10_1002_2015GB005338";
const friedlingstein = "DOI_10_1175_JCLI_D_12_00579_1";
const meinshausen = "DOI_10_5194_gmd_13_3571_2020";
const oneill = "DOI_10_5194_gmd_9_3461_2016";
const spm = "DOI_10_1017_9781009157896_001";
const chapter4 = "DOI_10_1017_9781009157896_006";
const terhaar = "DOI_10_5194_bg_18_2221_2021";
const kobayashi = "DOI_10_5194_bg_23_7807_2026";
const gustafsson = "DOI_10_1038_s41598_023_43596_8";
const reale = "DOI_10_5194_bg_19_4035_2022";
const bates = "DOI_10_5670_oceanog_2014_16";
const lauvset = "DOI_10_5194_bg_12_1285_2015";
const ma = "DOI_10_1029_2023gb007765";
const chau = "DOI_10_5194_essd_16_121_2024";
const copernicus = "DOI_10_48670_moi_00224";
const pyco2sys = "DOI_10_5194_gmd_15_15_2022";
const dickson = "WEB_NOAA_Dickson_et_al_2007_prirucka_standardnich_mericic_9661bd2a";
const noaa = "WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f";

const dataFiles = [
  { href: `${media}/data.json`, label: "Hodnoty převzaté ze studií s uvedením místa v práci" },
  { href: `${media}/ph-modely.csv`, label: "Roční průměrné pH v jednotlivých modelech" },
  { href: `${media}/co2-scenare.csv`, label: "Koncentrace CO₂ ve scénářích" },
  { href: `${media}/mapa.csv`, label: "Hodnoty mapy" },
  { href: `${media}/oblasti.csv`, label: "Výsledky pro pásma zeměpisné šířky a evropská moře" },
  { href: `${media}/rekonstrukce-copernicus.csv`, label: "Odečtené hodnoty rekonstrukce z měření" },
  { href: `${media}/stanice-modely.csv`, label: "Trendy modelů v místech stanic" },
  { href: `${media}/kolisani-ipsl.csv`, label: "Kolísání mezi 11 výpočty modelu IPSL-CM6A-LR" },
  { href: `${media}/vstupy-cmip6.csv`, label: "Adresy vstupních polí CMIP6" },
  { href: `${media}/vypocet_ph.py`, label: "Výpočet průměrů a změn pH" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů" },
];

type FigureProps = { id: string; file: string; height: number; alt: string; data?: string; children: ReactNode };

function Figure({ id, file, height, alt, data = "ph-modely.csv", children }: FigureProps) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        { href: `${media}/${data}`, label: "data" },
        { href: `${media}/graf.py`, label: "skript" },
      ]} />
    </ArticleFigure>
  );
}

function ResultTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>Povrch světového oceánu v letech 2080–2099. Změna pH je vůči letům 1870–1899, rozpětí sahá od nejnižšího k nejvyššímu modelu</caption>
        <thead>
          <tr>
            <th scope="col">Scénář</th>
            <th scope="col">CO₂ ve vzduchu</th>
            <th scope="col">Změna pH</th>
            <th scope="col">Rozpětí modelů</th>
            <th scope="col">Průměrné pH</th>
            <th scope="col">Vodíkové ionty proti výchozímu stavu</th>
          </tr>
        </thead>
        <tbody>
          <tr><th scope="row">velmi nízké emise<small>SSP1-1.9, 3 modely</small></th><td>406 ppm</td><td>−0,12</td><td>−0,121 až −0,117</td><td>8,03</td><td>1,3krát více</td></tr>
          <tr><th scope="row">nízké emise<small>SSP1-2.6, 14 modelů</small></th><td>457 ppm</td><td>−0,16</td><td>−0,164 až −0,158</td><td>7,99</td><td>1,5krát více</td></tr>
          <tr><th scope="row">střední emise<small>SSP2-4.5, 14 modelů</small></th><td>596 ppm</td><td>−0,26</td><td>−0,259 až −0,251</td><td>7,89</td><td>1,8krát více</td></tr>
          <tr><th scope="row">vysoké emise<small>SSP3-7.0, 14 modelů</small></th><td>785 ppm</td><td>−0,36</td><td>−0,361 až −0,349</td><td>7,79</td><td>2,3krát více</td></tr>
          <tr><th scope="row">velmi vysoké emise<small>SSP5-8.5, 14 modelů</small></th><td>992 ppm</td><td>−0,44</td><td>−0,451 až −0,435</td><td>7,71</td><td>2,8krát více</td></tr>
        </tbody>
      </table>
    </div>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Projekce průměrného pH u hladiny světového oceánu v původních pracích, v podobě, v jaké je autoři zveřejnili</caption>
      <thead>
        <tr>
          <th scope="col">Práce a nástroj</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Výchozí období</th>
          <th scope="col">Scénář</th>
          <th scope="col">Cílové období</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"><SourceLink id={kwiatkowski}>Kwiatkowski a kol. 2020</SourceLink><small>až 13 modelů CMIP6</small></th>
          <td>−0,16, −0,26, −0,35 a −0,44</td>
          <td>1870–1899</td>
          <td>nízké, střední, vysoké a velmi vysoké emise</td>
          <td>2080–2099</td>
          <td>Směrodatná odchylka mezi modely 0,002 až 0,005</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={kwiatkowski}>Kwiatkowski a kol. 2020</SourceLink><small>až 10 modelů CMIP5</small></th>
          <td>−0,14, −0,21 a −0,38</td>
          <td>1870–1899</td>
          <td>nízké, střední a velmi vysoké emise (RCP2.6, RCP4.5, RCP8.5)</td>
          <td>2080–2099</td>
          <td>Směrodatná odchylka mezi modely 0,001 až 0,005</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={bopp}>Bopp a kol. 2013</SourceLink><small>10 modelů CMIP5</small></th>
          <td>−0,07 a −0,33</td>
          <td>90. léta 20. století</td>
          <td>nízké a velmi vysoké emise (RCP2.6, RCP8.5)</td>
          <td>90. léta 21. století</td>
          <td>Směrodatná odchylka mezi modely 0,001 a 0,003</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={jiang}>Jiang a kol. 2023</SourceLink><small>14 modelů CMIP6 posunutých podle měření</small></th>
          <td>−0,01 a −0,39</td>
          <td>rok 2010</td>
          <td>velmi nízké a velmi vysoké emise</td>
          <td>rok 2100</td>
          <td>Medián modelů, rozpětí u těchto čísel práce v textu neuvádí</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={cao}>Cao a kol. 2007</SourceLink><small>zjednodušený model ISAM-2.5D</small></th>
          <td>−0,30 až −0,31</td>
          <td>rok 1765</td>
          <td>WRE1000, ustálení CO₂ na 1 000 ppm až po roce 2100</td>
          <td>rok 2100</td>
          <td>Tři citlivosti klimatu, od nulového oteplení po 4,5 °C při zdvojnásobení CO₂</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={mcneil}>McNeil a Matear 2006</SourceLink><small>jeden klimatický model s koloběhem uhlíku</small></th>
          <td>8,17 klesne asi na 7,91, tedy o 0,26</td>
          <td>rok 1880</td>
          <td>IS92a, starší scénář s růstem emisí po celé století</td>
          <td>rok 2100</td>
          <td>Jeden výpočet, rozpětí nemá</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function OceanAcidificationProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Průměrné pH vody u hladiny světového oceánu bude v letech 2080–2099 oproti letům 1870–1899 nižší o 0,16 při
          nízkých emisích CO₂, o 0,26 při středních a o 0,44 při velmi vysokých. Klimatické modely se u žádného
          z těchto scénářů neliší o víc než 0,02. Čím nižší pH, tím je voda kyselejší{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, tab. 4)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu ze 14 modelů)</SourceLink>.
        </p>
        <p>
          Změna v setinách a desetinách vypadá nepatrně, protože pH je logaritmická stupnice. Kyselost vody určují
          vodíkové ionty. Pokles o 0,16 znamená, že jich je v litru vody o 45 % víc, a při poklesu o 0,44 je jich 2,8krát více{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Část změny už nastala. V letech 2015–2024 bylo pH v modelech o 0,11 nižší
          než na konci 19. století{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Odpověď není jediné číslo, protože závisí na tom, kolik CO₂ lidé ještě vypustí. Na rozdíl od projekcí
          teploty nebo srážek tu na výběru modelu téměř nezáleží. Výklad ukáže proč. Začíná měřením, pokračuje
          chemií vody a postupem výpočtu a potom sleduje výsledek podle emisí, v čase a na mapě. Nakonec
          porovnává modely s měřením a hledá, co jejich nápadná shoda zakrývá.
        </p>

        <h2 id="vychozi-stav">Průměrné pH oceánu klesá, mezi lety 1985 a 2021 z 8,11 na 8,05</h2>
        <p>
          Stupnice pH vyjadřuje, kolik je ve vodě vodíkových iontů, tedy částic, které dělají roztok kyselým. Je
          postavená tak, že pokles o celou jednotku znamená desetkrát více iontů. Pokles o 0,1 odpovídá růstu
          asi o 26 %. Mořská voda u hladiny má pH kolem 8 a zůstává zásaditá ve všech projekcích
          tohoto článku. Slovo okyselování proto popisuje směr změny. Jak se pH mořské vody definuje a proč se
          u něj uvádí teplota, vykládá{" "}
          <a className="text-link" href={`${observation}#stupnice-a-teplota`}>oddíl o stupnici pH</a>.{" "}
          <SourceLink id={dickson}>(Dickson a kol. 2007, postup SOP 6a)</SourceLink>
        </p>
        <p>
          Celosvětový průměr neměří žádný přístroj. Lodě měří na svých trasách množství CO₂ rozpuštěného v povrchové
          vodě a statistický postup z těchto bodů dopočítá mapu celého oceánu. Podle takové rekonstrukce klesl
          průměr z 8,11 v roce 1985 na 8,05 v roce 2021. Tempo činilo 0,017 za desetiletí s nejistotou 0,004.
          Vznik map popisuje{" "}
          <a className="text-link" href={`${observation}#prostorove-zpracovani`}>článek o měření acidifikace</a>.{" "}
          <SourceLink id={chau}>(Chau a kol. 2024)</SourceLink>
        </p>
        <p>
          Stejný směr ukazují i rozbory vody odebrané přímo na místě. Sedm oceánských stanic, na kterých se vzorky
          odebírají od 80. a 90. let, leží v subarktických mořích, v subtropech i u Nového Zélandu. Hodnota pH se
          na nich většinou dopočítává z obsahu uhlíku ve vzorku a z jeho schopnosti neutralizovat kyselinu. Na každé z nich pH
          kleslo, nejpomaleji o 0,013 a nejrychleji o 0,026 za desetiletí. Výsledek tak nestojí jen na
          statistickém dopočtu map <SourceLink id={bates}>(Bates a kol. 2014, tab. 2)</SourceLink>.
        </p>
        <p>
          Soustavná měření, ze kterých by šel sestavit celosvětový průměr, pro dobu před 80. lety chybějí. Dřívější
          stav se proto odhaduje
          z modelů, jejichž výsledky se posunou tak, aby pro nedávné roky souhlasily s měřením. Takový odhad říká,
          že průměrné pH kleslo mezi lety 1750 a 2010 z 8,19 na 8,07. Podle našeho výpočtu připadá víc než polovina tohoto poklesu na 20. století{" "}
          <SourceLink id={jiang}>(Jiang a kol. 2023, oddíl 3.3.3)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Všechny změny v tomto článku vyjadřujeme jako rozdíl pH proti průměru let 1870–1899. Toto období zvolila
          hlavní srovnávací studie, ze které vycházíme. Kdybychom vzali roky 1850–1900, na které se obvykle
          vztahuje globální oteplení, změnily by se výsledky jen o 0,002. Budoucí stav popisuje dvacetiletý průměr
          2080–2099, aby výsledek neurčoval jediný rok{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, oddíl 2)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="co-ridi">O pH u hladiny rozhoduje CO₂ ve vzduchu</h2>
        <p>
          Oxid uhličitý se v mořské vodě rozpouští a reaguje s ní. Vzniká kyselina uhličitá, ta se rozpadá
          a uvolňuje vodíkové ionty. Část z nich zachytí uhličitanové ionty, které jsou ve vodě přirozeně
          přítomné, zbytek pH sníží. Více CO₂ ve vzduchu proto znamená více CO₂ ve vodě a nižší pH. Krok za krokem
          tuto reakci rozebírá{" "}
          <a className="text-link" href={`${mechanism}#chemie`}>článek o uhličitanové chemii</a>.{" "}
          <SourceLink id={pyco2sys}>(Humphreys a kol. 2022)</SourceLink>
        </p>
        <p>
          Svrchní vrstva oceánu se s ovzduším vyrovnává rychle. V celosvětovém průměru to trvá asi osm měsíců.
          Hladina tedy koncentraci CO₂ ve vzduchu následuje téměř bez zpoždění, zatímco do hlubin se uhlík dostává
          staletí. Projekce pH u hladiny je proto z velké části projekcí toho, kolik CO₂ bude v ovzduší. Na chování
          mořských proudů a ekosystémů závisí mnohem méně{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, oddíl 3.2)</SourceLink>{" "}
          <SourceLink id={kobayashi}>(Kobayashi a kol. 2026, oddíl 3.1.1)</SourceLink>.
        </p>
        <p>
          Tento vztah lze ukázat bez klimatického modelu. Vzali jsme průměrnou povrchovou vodu a chemickým výpočtem
          zjistili, jaké pH by měla v rovnováze se vzduchem při různé koncentraci CO₂. Koncentraci udáváme
          v ppm, tedy v počtu molekul CO₂ na milion molekul vzduchu. V následujícím grafu tento výpočet tvoří
          čárkovaná křivka. Barevné body jsou výsledky klimatických modelů pro jednotlivá pětiletí. Sledujte, zda
          body různých barev leží na téže křivce <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="co2-graf" file="co2-a-ph" height={430} data="co2-scenare.csv" alt="Změna pH proti koncentraci CO₂ ve vzduchu. Body čtyř scénářů leží na společné křivce. Při 457 ppm je pH o 0,16 nižší než v letech 1870–1899, při 596 ppm o 0,26 a při 992 ppm o 0,44. Křivka chemického výpočtu bez klimatického modelu leží jen o málo níž.">
          Každý barevný bod je průměr 14 modelů za pět let mezi roky 2015 a 2099, šedé body jsou desetiletí
          1850–2009. Čárkovaná křivka je chemický výpočet pro vodu o teplotě 18 °C, slanosti 34,7 a alkalinitě
          2 270 µmol/kg podle práce <SourceLink id={mcneil}>McNeil a Matear 2006</SourceLink>. Alkalinita udává,
          kolik kyseliny dokáže voda zneutralizovat.{" "}
          <FigureSource>Výpočet v programu{" "}
          <SourceLink id={pyco2sys}>PyCO2SYS</SourceLink>, koncentrace{" "}
          <SourceLink id={meinshausen}>Meinshausen a kol. 2020 (CC BY 4.0)</SourceLink>, modely{" "}
          <SourceLink id={cmip6}>CMIP6</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Body všech scénářů splývají v jednu křivku. Při stejné koncentraci CO₂ vyjde stejné pH bez ohledu na to,
          jakou cestou k ní emise vedly. Pokles v modelech je přitom nejvýš o 4 % menší, než odpovídá úplné
          rovnováze. Hladina tedy za ovzduším zaostává jen nepatrně. Část tohoto rozdílu může pocházet i z toho, že
          chemický výpočet nahrazuje celý oceán jednou průměrnou vodou{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Křivka se směrem doprava zplošťuje. Růst ze 400 na 500 ppm sníží pH o 0,08, růst z 900 na 1 000 ppm jen
          o 0,04. Neznamená to, že by se oceán změně lépe bránil. Vodíkových iontů přibude v obou případech
          téměř stejně, ale ve druhém se přidávají k většímu množství. Logaritmická stupnice pak tentýž přírůstek ukáže
          jako menší krok <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Zbývá vliv samotného oteplení. Teplejší voda má při stejném složení nižší pH. Zároveň se v ní rozpustí
          méně CO₂, a to pH zvyšuje. Pokusy, ve kterých vědci spočítali budoucnost jednou s oteplením a jednou
          bez něj, ukázaly, že se oba vlivy u hladiny téměř vyruší. Projekce pH tak jen málo závisí na tom, o kolik se
          klima při daném množství CO₂ oteplí, a právě v tom se klimatické modely mezi sebou znatelně liší{" "}
          <SourceLink id={mcneil}>(McNeil a Matear 2006)</SourceLink>{" "}
          <SourceLink id={cao}>(Cao a kol. 2007, tab. 1)</SourceLink>.
        </p>

        <h2 id="vypocet">Modely dostanou koncentraci CO₂ a spočítají z ní pH</h2>
        <p>
          Zadáním je emisní scénář, tedy jeden možný vývoj emisí do roku 2100. Článek pracuje s pěti scénáři z mezinárodního porovnání klimatických modelů CMIP6. Při velmi nízkých emisích (scénář SSP1-1.9) a nízkých emisích (scénář SSP1-2.6) klesnou
          emise CO₂ kolem poloviny století nebo po ní na čistou nulu a potom lidé z ovzduší víc CO₂ odebírají, než vypouštějí. Střední
          emise (SSP2-4.5) zůstávají do poloviny století kolem dnešní úrovně. Vysoké emise (SSP3-7.0) se zdvojnásobí
          do roku 2100 a velmi vysoké (SSP5-8.5) už do roku 2050{" "}
          <SourceLink id={oneill}>(O’Neill a kol. 2016)</SourceLink>{" "}
          <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1)</SourceLink>.
        </p>
        <p>
          Scénář je předpoklad a jeho autoři mu žádnou pravděpodobnost nepřisuzují. Jak scénáře vznikly
          a co znamená jejich označení, vysvětluje{" "}
          <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">projekce globálního oteplení</a>.
          Pro pH je podstatný hned následující krok, převod emisí na koncentraci{" "}
          <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1)</SourceLink>.
        </p>
        <p>
          Koncentraci CO₂ spočítal pro každý scénář jednoduchý model MAGICC7, který sleduje, kolik uhlíku pohltí
          souš a oceán. Výsledný průběh dostaly všechny složité modely předepsaný. Při nízkých emisích dosáhne
          koncentrace v roce 2100 hodnoty 446 ppm, při velmi vysokých 1 135 ppm. V roce 2024 ukázala měření v celosvětovém
          průměru 423 ppm <SourceLink id={meinshausen}>(Meinshausen a kol. 2020)</SourceLink>{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, oddíl 3.2)</SourceLink>{" "}
          <SourceLink id={noaa}>(NOAA GML)</SourceLink>.
        </p>
        <p>
          Potom nastupuje model Země. Rozdělí oceán na buňky a v každé z nich počítá proudění, teplotu, výměnu CO₂
          s ovzduším, růst planktonu a klesání jeho zbytků do hloubky. Z obsahu uhlíku, alkalinity, teploty
          a slanosti nakonec chemickými rovnicemi určí pH. Všechny týmy při tom použily stejné doporučené
          chemické konstanty <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, oddíly 2 a 3.2)</SourceLink>.
        </p>
        <Figure id="postup" file="vypocet" height={690} alt="Šest kroků od emisního scénáře k číslu projekce: scénář, přepočet na koncentraci CO₂ společný všem modelům, model Země s chemií oceánu, průměr světového oceánu, rozdíl dvou období a souhrn přes modely. Příklad modelu IPSL-CM6A-LR při středních emisích: 8,140 v letech 1870–1899, 7,886 v letech 2080–2099, rozdíl −0,254. Čtrnáct modelů dává −0,259 až −0,251.">
          Cesta od emisního scénáře k jednomu číslu projekce. Hnědý rámeček je krok, který mají všechny modely
          společný. Příklad sleduje model IPSL-CM6A-LR při středních emisích.{" "}
          <FigureSource>Schéma sestavila Klimatologie.eu
          z dat <SourceLink id={cmip6}>CMIP6</SourceLink> a{" "}
          <SourceLink id={meinshausen}>Meinshausen a kol. 2020 (CC BY 4.0)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Na jednom modelu vypadá výpočet takto. Francouzský model IPSL-CM6A-LR má při středních emisích průměrné
          pH hladiny 8,140 v letech 1870–1899 a 7,886 v letech 2080–2099. Rozdíl je −0,254. Průměr přes
          celý oceán přitom každé buňce přiděluje váhu podle její plochy, aby malé buňky u pólů neměly
          stejný vliv jako velké u rovníku <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Odečtením dvou období z téhož modelu odpadne odchylka jeho výchozího stavu. Jednotlivé modely totiž začínají
          na různých hodnotách, od 8,13 do 8,17, protože mají mírně odlišné složení vody. Změna je proto
          spolehlivější než samotné pH. Stejný postup jsme zopakovali pro 14 modelů, které potřebná data zveřejnily (jejich seznam je v rozbalovací části s daty před Shrnutím), a z výsledků spočítali průměr a rozpětí{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={cmip6}>(data CMIP6)</SourceLink>.
        </p>
        <h2 id="vysledek">Rozdíl mezi scénáři je mnohem větší než rozdíl mezi modely</h2>
        <p>
          Následující graf je odpovědí na otázku z nadpisu. Pro každý scénář ukazuje, o kolik je pH na konci
          století nižší než v letech 1870–1899. Barevný pruh sahá od nejnižšího k nejvyššímu modelu. Čárkovaná svislá čára
          vyznačuje pokles, který v modelech nastal už v letech 2015–2024. Porovnejte šířku pruhů s jejich
          vzájemnou vzdáleností.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={430} alt="Změna průměrného pH hladiny světového oceánu v letech 2080–2099 oproti 1870–1899: velmi nízké emise −0,12, nízké −0,16, střední −0,26, vysoké −0,36 a velmi vysoké −0,44. Rozpětí modelů je u každého scénáře užší než 0,02. V letech 2015–2024 byl pokles v modelech 0,11.">
          Změna průměrného pH u hladiny světového oceánu. Pruh vyznačuje nejnižší a nejvyšší ze 14 modelů, u velmi
          nízkých emisí ze tří. Kroužky jsou průměry, které nezávisle na nás publikovali{" "}
          <SourceLink id={kwiatkowski}>Kwiatkowski a kol. 2020 (CC BY 4.0), tab. 4</SourceLink>.{" "}
          <FigureSource>Graf sestavila
          Klimatologie.eu z dat <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Mezi nízkými a velmi vysokými emisemi je rozdíl 0,28. Nejširší pruh modelů přitom měří jen 0,016. Volba
          scénáře tedy mění výsledek sedmnáctkrát víc než volba modelu. Také studie, která nejistotu
          projekcí oceánu rozložila na jednotlivé zdroje, připsala u povrchového pH na konci století volbě
          scénáře přes 98 % celkové nejistoty{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={frolicher}>(Frölicher a kol. 2016, oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Co tato čísla znamenají pro samotnou vodu, shrnuje tabulka. Poslední sloupec převádí změnu pH na množství
          vodíkových iontů. Při středních emisích jich je 1,8krát více než na konci 19. století, protože 10
          umocněno na 0,26 je 1,8. Ani při velmi vysokých emisích pH neklesne pod 7, voda tedy zůstane zásaditá.
        </p>
        <ResultTable />
        <p>
          Tabulka vychází z našeho výpočtu a souhlasí se zveřejněnými výsledky. Srovnávací studie dostala
          z podobného souboru modelů pro nízké, střední a velmi vysoké emise stejné zaokrouhlené hodnoty, u vysokých
          se liší o setinu. Velmi nízké emise studie do srovnání nezařadila a my pro ně máme jen tři modely.
          Tento výsledek je proto podložen slaběji než ostatní{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, tab. 4)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="prubeh">Pokles do konce století zastaví jen nízké emise</h2>
        <p>
          Dvacetiletý průměr na konci století neříká, kdy se cesty rozejdou ani zda pH ještě klesá. To ukazuje
          časový průběh. Od roku 1850 do roku 2014 modely počítaly s koncentrací CO₂, která byla změřena
          ve vzduchu nebo zjištěna ze starého ledu. Od roku 2015 se dělí na pět scénářů{" "}
          <SourceLink id={meinshausen}>(Meinshausen a kol. 2020)</SourceLink>.
        </p>
        <Figure id="prubeh-graf" file="prubeh" height={450} alt="Vývoj průměrného pH hladiny v modelech od roku 1850. Do roku 2014 klesne o 0,10. V roce 2100 je pokles 0,11 při velmi nízkých emisích, 0,15 při nízkých, 0,26 při středních, 0,40 při vysokých a 0,50 při velmi vysokých. Při velmi nízkých a nízkých emisích pH ke konci století mírně roste.">
          Průměrné pH u hladiny jako změna oproti letům 1870–1899. Čára je průměr modelů, úzký pás kolem ní sahá od
          nejnižšího k nejvyššímu z nich. Svislá čára odděluje výpočet s naměřenou koncentrací CO₂ a scénáře. Celá
          křivka je výpočet, měření ukazuje až{" "}
          <a className="text-link" href="#mereni-graf">graf níže</a>.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          V příštích deseti letech na scénáři téměř nezáleží. V průměru let 2025–2034 se krajní scénáře liší jen
          o 0,01. Kolem poloviny století je mezi nimi už 0,09, tedy skoro tolik, kolik pH kleslo od 19. století
          do roku 2010. Rozhodnutí o emisích se tak na kyselosti hladiny projeví s odstupem let, potom ale
          rozdíl rychle roste <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Při velmi nízkých emisích dosáhne pH nejnižší hodnoty kolem roku 2047, při nízkých kolem roku 2067. Potom
          mírně stoupá, protože oceán a souš odebírají z ovzduší víc CO₂, než do něj lidé přidávají, a koncentrace
          klesá. Stejně vývoj hodnotí i zpráva Mezivládního panelu pro změnu klimatu (IPCC), podle které pH při těchto dvou scénářích klesá zhruba do roku 2070
          a pak se nepatrně zvedá <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={chapter4}>(IPCC 2021, kapitola 4, shrnutí)</SourceLink>.
        </p>
        <p>
          Při středních emisích se pokles ke konci století zpomalí, ale nezastaví. Při velmi vysokých klesá pH
          na konci století o 0,055 za desetiletí. To je třikrát rychleji než v posledních čtyřiceti letech,
          přestože při vysoké koncentraci sníží každé další ppm pH méně než dnes{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="oblasti">Nejvíc se změní Arktida, nejméně tropy</h2>
        <p>
          Koncentrace CO₂ ve vzduchu je po celé Zemi skoro stejná, a pH proto klesá v každé části oceánu. Rychlost
          se ale liší podle teploty, slanosti a mořského ledu. Mapa ukazuje, o kolik se pH změní při
          středních emisích. Tmavší červená znamená větší pokles, světle zelená nejmenší{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, oddíl 3.3)</SourceLink>.
        </p>
        <Figure id="mapa" file="mapa" height={360} data="mapa.csv" alt="Mapa změny pH hladiny při středních emisích v letech 2080–2099 oproti 1870–1899. Pokles je všude. Ve většině oceánu činí 0,20 až 0,30, v Severním ledovém oceánu a kolem Grónska přesahuje 0,30 a místy 0,35, nejmenší je v tropickém východním Pacifiku.">
          Medián 14 modelů v polích o velikosti 2 stupně zeměpisné šířky a délky, střední emise (SSP2-4.5), roky
          2080–2099 oproti 1870–1899. Medián je prostřední hodnota, pod kterou leží polovina modelů. Jejich rozpětí
          podle oblastí ukazuje další graf.{" "}
          <FigureSource>Mapu sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Na 94 % plochy oceánu leží pokles při středních emisích mezi 0,2 a 0,3. Průměr celého světa je tedy
          pro většinu míst rozumným vodítkem. Výrazně se odlišuje sever. V moři kolem Grónska a v Severním
          ledovém oceánu přesahuje pokles 0,3. Nejméně se mění hladina v tropickém Pacifiku u amerického pobřeží{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="oblasti-graf" file="oblasti" height={470} data="oblasti.csv" alt="Změna pH podle zeměpisné šířky v letech 2080–2099. Arktida nad 70 stupňů severní šířky: nízké emise −0,23, střední −0,34, velmi vysoké −0,55. Tropy: −0,15, −0,23 a −0,41. Ostatní pásma leží mezi nimi. Rozpětí modelů je v Arktidě asi 0,10 při velmi vysokých emisích, v tropech 0,02.">
          Změna průměrného pH u hladiny v šesti pásmech zeměpisné šířky. Barevný pruh sahá od nejnižšího
          k nejvyššímu ze 14 modelů, číslo je jejich průměr. Čím je pruh delší, tím víc se modely rozcházejí.{" "}
          <FigureSource>Graf
          sestavila Klimatologie.eu z dat <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          V Arktidě je pokles zhruba o třetinu větší než v průměru světa. Mořský led dnes velkou část hladiny
          přikrývá a brání výměně CO₂ se vzduchem. Kde led zmizí, začne voda CO₂ přijímat naplno. Tající led
          a přítok z řek navíc vodu ředí a snižují její schopnost kyselinu neutralizovat{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, oddíl 3.3)</SourceLink>{" "}
          <SourceLink id={terhaar}>(Terhaar a kol. 2021, oddíly 3.2.1 a 4.2.2)</SourceLink>.
        </p>
        <p>
          Modely se v Arktidě také nejméně shodnou, protože svrchní vrstva vody je v každém z nich jinak slaná a s tím se liší i příjem uhlíku a další ředění.
          Při velmi vysokých emisích se krajní výsledky liší o 0,10, tedy šestkrát víc než ve světovém průměru.
          Samostatná studie Severního ledového oceánu ukázala, že změna neskončí u hladiny. Průměrné pH
          svrchního kilometru by podle ní z 8,06 v roce 2002 kleslo do roku 2100 na 7,88 při nízkých a na 7,61 při
          velmi vysokých emisích <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={terhaar}>(Terhaar a kol. 2021)</SourceLink>.
        </p>

        <h2 id="po-roce-2100">Po roce 2100 se pH zvedá jen tam, kde ubývá CO₂</h2>
        <p>
          Konec století není konec změny. Několik modelů počítalo dál, až do roku 2300. Potřebovaly k tomu
          předpoklad o emisích, které by nastaly po roce 2100. Při velmi vysokých emisích autoři zvolili
          postupný pokles emisí na nulu do roku 2250. Přidali také scénář překročení (SSP5-3.4-OS). V něm emise rostou
          do roku 2040 stejně jako při velmi vysokých, potom rychle klesnou a lidé začnou CO₂ z ovzduší
          odčerpávat <SourceLink id={meinshausen}>(Meinshausen a kol. 2020, oddíl 2.3)</SourceLink>{" "}
          <SourceLink id={oneill}>(O’Neill a kol. 2016)</SourceLink>.
        </p>
        <Figure id="po-2100-graf" file="po-roce-2100" height={440} alt="Vývoj pH do roku 2300 v modelu CESM2-WACCM. Při velmi vysokých emisích pokles 0,50 v roce 2100 a 0,77 kolem roku 2290. Při nízkých emisích 0,16 v roce 2100 a 0,12 kolem roku 2290. Scénář překročení dosáhne nejnižší hodnoty −0,24 v roce 2064 a kolem roku 2150 se vrátí k nízkým emisím. Druhý model IPSL-CM6A-LR dává pro překročení téměř stejnou křivku.">
          Průměrné pH u hladiny jako změna oproti letům 1870–1899. Plné čáry počítal model CESM2-WACCM, čárkovanou
          IPSL-CM6A-LR. Každá čára je jediný výpočet, a proto graf rozpětí mezi modely ukázat nemůže. Svislá čára
          vyznačuje rok 2100.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu z dat <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Při velmi vysokých emisích se pokles v použitém modelu zastaví až ve 23. století. V letech 2280–2299
          je pH o 0,77 nižší než na konci 19. století a vodíkových iontů je ve vodě šestkrát více. Koncentrace CO₂
          přitom v tomto scénáři přesáhne 2 000 ppm{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu, jeden model)</SourceLink>.
        </p>
        <p>
          Scénář překročení ukazuje, že změna u hladiny je zčásti vratná. Pokles dosáhne 0,24 kolem roku 2064, pak se
          s ubývajícím CO₂ zmenšuje a kolem roku 2150 se křivka připojí k nízkým emisím{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu, dva modely)</SourceLink>.
        </p>
        <p>
          Do výchozího stavu se však pH nevrátí ani v jednom z těchto dvou scénářů. Kolem roku 2290 zůstává pH o 0,12 nižší než v 19. století, protože v ovzduší zůstává
          asi 400 ppm CO₂ <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu, dva modely)</SourceLink>.
        </p>
        <p>
          Hluboký oceán se tak rychle neobrátí. Uhlík přijatý hladinou klesá do hloubky ještě dlouho poté, co se
          hladina začne zotavovat. Výpočet jednoho modelu do roku 2500 ukázal, že pod jedním kilometrem přibývá
          rozpuštěného uhlíku po celou dobu ve všech scénářích. U mořského dna modely CMIP6 čekají do konce
          tohoto století pokles pH jen o 0,02 až 0,03. Návrat hladiny tedy neznamená návrat celého oceánu{" "}
          <SourceLink id={kobayashi}>(Kobayashi a kol. 2026, oddíly 3.1.1 a 3.2.6)</SourceLink>{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, tab. 5)</SourceLink>.
        </p>

        <h2 id="cesko">Česko moře nemá, Severní moře se změní víc než světový průměr</h2>
        <p>
          Česko moře nemá, a projekce pH mořské vody pro jeho území proto neexistuje. Nejblíž leží Severní moře,
          Baltské moře a Jadran, severní výběžek Středozemního moře. Světové modely zachycují dvě z těchto oblastí alespoň v hrubých
          rysech. Pro Severní a Středozemní moře jsme z nich spočítali stejnou změnu jako pro celý oceán.
        </p>
        <Figure id="evropa-graf" file="evropska-more" height={330} data="oblasti.csv" alt="Změna pH hladiny v letech 2080–2099 oproti 1870–1899. Severní moře: nízké emise −0,20, střední −0,31, velmi vysoké −0,52. Středozemní moře: −0,16, −0,25 a −0,43. Světový oceán: −0,16, −0,26 a −0,44. Rozpětí modelů je v obou mořích několikrát širší než ve světovém průměru.">
          Změna pH u hladiny v Severním a Středozemním moři ve srovnání se světovým průměrem. Pruh sahá od nejnižšího
          k nejvyššímu ze 14 světových modelů, číslo je jejich průměr.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Severní moře se mění víc než světový průměr. Při středních emisích v něm pH klesne o 0,31, při velmi
          vysokých o 0,52. Krajní modely se přitom liší o 0,07, protože mělké moře o velikosti několika buněk popisují jen
          zhruba. Přítok řek a hnojení z povodí do nich vstupují zjednodušeně, a pro jednotlivý záliv proto výsledek
          neplatí <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Pro Baltské moře světové modely použít nelze. Jejich výsledky se při velmi vysokých emisích liší více než
          desetinásobně. Podrobnější model určený přímo pro Balt počítá, že by průměrné pH hladiny kleslo do roku 2100
          přibližně na 8,0 při středních emisích a na 7,7 až 7,8 při velmi vysokých. Autoři v něm oddělili
          vliv CO₂ a živin z povodí. Živiny mění hlavně výkyvy během roku, dlouhodobý průměr určuje CO₂ ze vzduchu{" "}
          <SourceLink id={gustafsson}>(Gustafsson a kol. 2023)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Středozemní moře se podle světových modelů mění podobně jako celý oceán. Podrobný regionální model počítal
          svrchních sto metrů vody mezi obdobími 2005–2020 a 2080–2099. Pokles v něm činí přibližně 0,1 při středních
          a 0,25 při velmi vysokých emisích a v Jadranu patří k největším. Světové modely dávají za stejnou dobu
          přímo u hladiny víc, zhruba 0,15 a 0,33. K rozdílu přispívá nižší koncentrace CO₂ ve starších scénářích
          RCP, které regionální studie použila <SourceLink id={reale}>(Reale a kol. 2022, oddíl 3.5)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Jak nižší pH působí na živočichy se schránkami, sleduje část{" "}
          <a className="text-link" href="/dusledky/okyselovani-more-a-schranky/">Okyselování moře a život se schránkami</a>{" "}
          mezi důsledky. Tento článek zůstává u samotné vody.
        </p>

        <h2 id="srovnani-s-merenim">V modelech i v měření klesá pH téměř stejně rychle</h2>
        <p>
          Projekci lze zkoušet na letech, která už uplynula. Porovnali jsme 14 modelů s rekonstrukcí evropské služby Copernicus, která vychází z lodních měření CO₂ ve vodě. Modely tato měření nepoužívají, jde tedy o dva
          oddělené postupy. Oběma jsme odečetli průměr let 1985–1994, aby graf ukazoval jen změnu{" "}
          <SourceLink id={copernicus}>(Copernicus Marine Service)</SourceLink>{" "}
          <SourceLink id={chau}>(Chau a kol. 2024)</SourceLink>.
        </p>
        <Figure id="mereni-graf" file="srovnani-s-merenim" height={420} data="rekonstrukce-copernicus.csv" alt="Změna průměrného pH hladiny v letech 1985–2024 oproti průměru 1985–1994. Kroužky rekonstrukce z měření klesají o 0,017 za desetiletí a v roce 2024 dosahují −0,060. Pás 14 modelů klesá o 0,018 za desetiletí a v roce 2024 dosahuje −0,065.">
          Kroužky jsou roční průměry rekonstrukce z měření, modrá čára je průměr modelů a pás kolem ní jejich
          rozpětí. Hodnoty rekonstrukce jsme odečetli z{" "}
          <SourceLink id={copernicus}>grafu Copernicus Marine Service</SourceLink> s přesností 0,0003. Nejistota jednoho
          ročního průměru je asi 0,014, tedy větší než vzdálenost obou křivek.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu
          z těchto hodnot a dat <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Modely i rekonstrukce klesají téměř stejně rychle. Za roky 1985–2024 vychází tempo 0,018 za
          desetiletí v modelech a 0,017 v rekonstrukci. Rozdíl je menší než nejistota měřeného tempa, která
          činí 0,004. Modely tedy dosavadní změnu zachycují v mezích toho, co měření rozliší{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={chau}>(Chau a kol. 2024)</SourceLink>.
        </p>
        <p>
          Ke stejnému závěru vedou i další dvě rekonstrukce. První zjistila pro roky 1991–2011 pokles 0,018 za desetiletí
          a modely za stejné roky dávají 0,017. Druhá uvádí pro roky 1982–2021 0,0166, modely 0,0173. Ve dvou ze tří srovnání tedy klesají
          modely o málo rychleji a v jednom o málo pomaleji. Všechny rozdíly leží v mezích nejistoty měření.
          Shodu za první z těchto období konstatovali i autoři srovnávací studie{" "}
          <SourceLink id={lauvset}>(Lauvset a kol. 2015)</SourceLink>{" "}
          <SourceLink id={ma}>(Ma a kol. 2023, tab. 1)</SourceLink>{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, tab. 3)</SourceLink>.
        </p>
        <h3 id="predpoklad-o-co2">Část rozdílu vzniká v zadání, ne v modelu</h3>
        <p>
          Od roku 2015 se modely od rekonstrukce vzdalují rychleji. Z grafu není poznat, zda chybují modely, nebo
          jejich zadání, protože od tohoto roku už nepočítají s naměřenou koncentrací CO₂, ale se scénářem.
          Obojí jde oddělit. Scénář středních emisí předpokládal pro rok 2024 koncentraci 426,1 ppm. Stanice, které spravuje americký úřad pro oceán a atmosféru NOAA, ve skutečnosti naměřily v celosvětovém průměru jen 422,8 ppm{" "}
          <SourceLink id={meinshausen}>(Meinshausen a kol. 2020)</SourceLink>{" "}
          <SourceLink id={noaa}>(NOAA GML)</SourceLink>.
        </p>
        <p>
          Přebytek 3,3 ppm sám sníží pH podle chemického výpočtu o 0,003. Zhruba o tolik klesly modely mezi roky
          2015 a 2024 víc než rekonstrukce. Odchylku v posledním desetiletí tedy dokáže vysvětlit nadsazená
          koncentrace ve scénáři. Je to náš odhad z devíti let dat, a nemůže proto vyloučit, že se na ní podílí
          i jiný vliv <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <h3 id="stanice">Na jednotlivých stanicích je shoda nejlepší v subtropech</h3>
        <p>
          Přísnější zkouškou než světový průměr jsou jednotlivá místa. Pro sedm stanic jsme v každém modelu
          našli nejbližší buňku a spočítali trend od začátku měření do roku 2012. Konec jsme zvolili podle doby,
          kdy byly trendy stanic zveřejněny <SourceLink id={bates}>(Bates a kol. 2014, tab. 2)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="stanice-graf" file="stanice" height={500} data="stanice-modely.csv" alt="Trend pH za desetiletí v měření a v průměru modelů: Islandské moře −0,014 a −0,024, Irmingerovo moře −0,026 a −0,017, Bermudy −0,017 a −0,016, Kanárské ostrovy −0,018 a −0,017, Havaj −0,016 a −0,018, Karibik −0,025 a −0,016, Nový Zéland −0,013 a −0,018.">
          Kroužek je trend změřený na stanici, hnědá čára dvě standardní chyby na obě strany, tedy rozmezí, ve kterém
          skutečný trend leží s pravděpodobností asi 95 %. Modrý pruh sahá od nejnižšího k nejvyššímu ze 14 modelů.{" "}
          <FigureSource>Měření <SourceLink id={bates}>Bates a kol. 2014, tab. 2</SourceLink>, modely{" "}
          <SourceLink id={cmip6}>CMIP6</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Nejlépe modely souhlasí v subtropech. U Bermud, Kanárských ostrovů a Havaje se průměr modelů od měření liší
          nejvýš o 0,002 za desetiletí. V severním
          Atlantiku je shoda horší. V Islandském moři klesají modely rychleji než měření, v sousedním Irmingerově moři
          naopak pomaleji. Podle autorů měření tam o pH rozhoduje také hluboké zimní promíchávání, které se rok od roku mění{" "}
          <SourceLink id={bates}>(Bates a kol. 2014)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Pro hlavní odpověď z toho plyne dvojí. Světový průměr modely v minulosti spočítaly správně v mezích
          nejistoty, a proto jim lze věřit i pro stejnou veličinu v budoucnu, pokud se naplní předepsaná
          koncentrace CO₂. Pro konkrétní místo, zvlášť na severu, je třeba počítat s větší chybou.
        </p>

        <h2 id="rozdily-studii">Výsledky studií se liší hlavně podle předpokládané koncentrace CO₂</h2>
        <p>
          Starší generace modelů, označovaná CMIP5, dávala pro velmi vysoké emise pokles 0,38, novější CMIP6 dává 0,44. Rozdíl vzniká v zadání. Starší scénář RCP8.5 počítal pro rok 2100 s 936 ppm CO₂, novější SSP5-8.5
          s 1 135 ppm, přestože oba nesou na konci století stejné označení radiačního působení. Větší pokles odpovídá větší
          koncentraci <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, oddíl 3.2 a tab. 4)</SourceLink>.
        </p>
        <Figure id="studie-graf" file="srovnani-studii" height={430} alt="Pokles pH v letech 2080–2099 oproti 1870–1899 podle čtyř postupů. Nízké emise: náš výpočet −0,16, CMIP6 −0,16, CMIP5 −0,14, rovnováha se vzduchem −0,16. Střední emise: −0,26, −0,26, −0,21 a −0,26. Velmi vysoké emise: −0,44, −0,44, −0,38 a −0,46.">
          Změna pH ve stejném období a vůči stejnému výchozímu stavu podle čtyř postupů. Bod je průměr modelů, čára dvě
          směrodatné odchylky mezi modely na obě strany. Směrodatná odchylka udává, jak daleko od průměru
          modely obvykle leží, a tady je tak malá, že čára často zmizí pod bodem. Hodnoty CMIP5 a CMIP6 pocházejí z práce{" "}
          <SourceLink id={kwiatkowski}>Kwiatkowski a kol. 2020 (CC BY 4.0), tab. 4</SourceLink>. Kroužek je chemický
          výpočet v programu <SourceLink id={pyco2sys}>PyCO2SYS</SourceLink>.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Shoda souborů CMIP5 a CMIP6 má omezenou váhu, protože na nich pracovaly z velké části tytéž týmy se stejnými
          chemickými rovnicemi. Cennější je shoda s pracemi, které vznikly mimo tato srovnání. Ty ale použily jiné
          scénáře a jiná výchozí léta, a do společného grafu proto nepatří. Uvádí je tabulka.
        </p>
        <StudyTable />
        <p>
          Skutečný rozpor tabulka ukazuje na posledním řádku. V modelu z roku 2006 zůstala hladina za ovzduším
          znatelně pozadu. Pokles do roku 2100 vyšel 0,26, zatímco úplná rovnováha se vzduchem by podle týchž autorů
          znamenala asi 0,35. Novější modely se rovnováze blíží mnohem víc, na několik procent{" "}
          <SourceLink id={mcneil}>(McNeil a Matear 2006, obr. 2)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Měření zatím nerozhodla s konečnou platností. Kdyby hladina od roku 1985 držela s ovzduším přesný krok,
          pH by podle chemického výpočtu klesalo o 0,019 za desetiletí. Modely CMIP6 dávají 0,018 a rekonstrukce
          0,017 s nejistotou 0,004. Do tohoto rozmezí se vejde malé i větší zpoždění. Přesnější měřený trend by
          ukázal, zda dnešní modely pokles o málo nenadhodnocují{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={chau}>(Chau a kol. 2024)</SourceLink>.
        </p>

        <h3 id="emise-a-koncentrace">Shoda modelů skrývá nejistotu koloběhu uhlíku</h3>
        <p>
          Nejdůležitější výhrada k úzkým pruhům v hlavním grafu je v zadání. Všechny modely dostaly stejnou
          koncentraci CO₂. Otázka z nadpisu se ale ptá na emise. Kolik CO₂ z nich v ovzduší zůstane, závisí na
          tom, kolik ho pohltí lesy, půda a oceán, a v tom se modely liší. Sedm
          modelů proto zveřejnilo pro velmi vysoké emise i druhý výpočet. Dostaly v něm emise a koncentraci si určily samy{" "}
          <SourceLink id={cmip6}>(CMIP6, pokus esm-ssp585)</SourceLink>.
        </p>
        <Figure id="emise-graf" file="emise-a-koncentrace" height={330} alt="Změna pH v sedmi modelech při velmi vysokých emisích. S předepsanou koncentrací CO₂ leží výsledky mezi −0,451 a −0,435, rozdíl krajních modelů je 0,016. S předepsanými emisemi leží mezi −0,462 a −0,386, rozdíl je 0,076.">
          Každý bod je jeden model, čára spojuje jeho dva výpočty. Nahoře všem modelům předepsali koncentraci CO₂,
          dole jim předepsali emise. Změna pH v letech 2080–2099 oproti 1870–1899, velmi vysoké emise. Vodorovná osa
          nezačíná nulou.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu z dat <SourceLink id={cmip6}>CMIP6</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Jakmile si modely koncentraci počítají samy, rozdíl mezi krajními z nich vzroste z 0,016 na 0,076, tedy
          téměř pětkrát. Potvrzuje to i starší pokus s jedenácti modely. Při stejných velmi vysokých emisích v něm
          koncentrace CO₂ v roce 2100 vyšla od 794 do 1 149 ppm{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu, sedm modelů)</SourceLink>{" "}
          <SourceLink id={friedlingstein}>(Friedlingstein a kol. 2014, tab. 3)</SourceLink>.
        </p>
        <p>
          Na odpovědi to mění šířku rozpětí, nikoli pořadí scénářů. I krajní výsledek s předepsanými emisemi,
          pokles o 0,39, je mnohem větší než pokles při středních emisích. Jak velká část CO₂ z emisí v ovzduší zůstává, rozebírá{" "}
          <a className="text-link" href="/projekce/podil-co2-v-atmosfere/">projekce podílu CO₂ v atmosféře</a>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Největší neznámou jsou budoucí emise. Druhou je koloběh uhlíku, který určí, kolik CO₂ z nich zůstane
          v ovzduší. Pokud koncentraci známe, je pokles průměrného pH hladiny jednou z nejlépe určených veličin klimatických
          projekcí, protože ho řídí dobře změřená chemie. Méně jistý je výsledek pro Arktidu, pobřeží a malá moře{" "}
          <SourceLink id={frolicher}>(Frölicher a kol. 2016)</SourceLink>{" "}
          <SourceLink id={friedlingstein}>(Friedlingstein a kol. 2014)</SourceLink>{" "}
          <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Budoucí emise.</strong> Rozdíl mezi nízkými a velmi vysokými emisemi činí 0,28 pH. Scénáře nemají
            přiřazenou pravděpodobnost, a proto nelze říct, která hodnota je nejpravděpodobnější. Do roku 2034 na
            volbě scénáře téměř nezáleží <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={spm}>(IPCC 2021, rámeček SPM.1)</SourceLink>.
          </p>
          <p>
            <strong>Koloběh uhlíku.</strong> Hlavní graf předpokládá jeden převod emisí na koncentraci. Sedm modelů
            s předepsanými emisemi ukazuje rozpětí 0,076 pro velmi vysoké emise. Pro nižší scénáře takový soubor
            v použitém archivu není, a jejich rozpětí proto uvádíme užší, než jaké by odpovídalo otázce na emise{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={friedlingstein}>(Friedlingstein a kol. 2014)</SourceLink>.
          </p>
          <p>
            <strong>Společné části modelů.</strong> Čtrnáct modelů neznamená čtrnáct nezávislých odhadů. Dvojice
            CESM2, MPI a NorESM2 se liší hlavně rozlišením nebo popisem atmosféry a modely CNRM a IPSL používají
            příbuzný popis mořské biologie. Všechny mají stejné chemické konstanty. Chyba, kterou sdílejí, se
            v rozpětí neukáže. Zachytit ji může jen srovnání s měřením{" "}
            <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020, tab. 1 a oddíl 3.2)</SourceLink>.
          </p>
          <p>
            <strong>Přirozené kolísání.</strong> Z každého modelu používáme jeden výpočet. Kolik tím do výsledku
            vnáší náhoda, jsme ověřili na 11 výpočtech modelu IPSL-CM6A-LR pro střední emise, které se liší jen
            počátečním stavem. Průměr let 2080–2099 se mezi nimi liší nejvýš
            o 0,002. Pro světový průměr je tedy
            kolísání zanedbatelné, na jednotlivé stanici ne <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Pobřeží a malá moře.</strong> Buňky světových modelů měří desítky kilometrů až sto kilometrů.
            Ústí řek, znečištění živinami ani výstup hluboké vody u pobřeží v nich nejsou podrobně popsané. Hodnoty pro
            Severní a Středozemní moře jsou proto orientační a výsledek pro Balt z nich vůbec neuvádíme{" "}
            <SourceLink id={gustafsson}>(Gustafsson a kol. 2023)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Měření.</strong> Rekonstrukce pH vychází hlavně z měření CO₂ v povrchové vodě a z odhadu alkalinity.
            Přímých měření pH je málo. Tempo poklesu má nejistotu 0,004 za desetiletí, tedy asi čtvrtinu hodnoty.
            Hodnoty pro graf jsme odečetli z obrázku. Odečet pro rok 2021 se od zveřejněného čísla liší o méně
            než 0,001 <SourceLink id={chau}>(Chau a kol. 2024)</SourceLink>{" "}
            <SourceLink id={copernicus}>(Copernicus Marine Service)</SourceLink>.
          </p>
          <p>
            <strong>Vývoj po roce 2100.</strong> Stojí na jednom modelu, u scénáře překročení na dvou. Oba dávají téměř stejný
            průběh, ale větší soubor by mohl ukázat širší rozpětí{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>
            Z následujících souborů lze zopakovat výpočet změny pH i všechny grafy článku.
          </p>
          <FileList files={dataFiles} />
          <p>
            Soubor tvoří modely CESM2, CESM2-WACCM, CMCC-ESM2, CNRM-ESM2-1, CanESM5, CanESM5-CanOE, GFDL-ESM4,
            IPSL-CM6A-LR, MIROC-ES2L, MPI-ESM1-2-HR, MPI-ESM1-2-LR, NorESM2-LM, NorESM2-MM a UKESM1-0-LL. Z každého
            bereme jeden výpočet na scénář. Velmi nízké emise zveřejnily v použitém archivu jen CNRM-ESM2-1,
            GFDL-ESM4 a IPSL-CM6A-LR <SourceLink id={cmip6}>(data CMIP6)</SourceLink>.
          </p>
          <p>
            Čteme měsíční pH, u scénáře překročení roční, na celkové stupnici v nejsvrchnější vrstvě modelu, spočítáme roční průměr každé buňky
            a z buněk průměr vážený plochou. Průměrování přes koncentraci vodíkových iontů místo přes pH změní
            výsledek nejvýš o 0,0005. Adresy všech 93 datových polí i vlastní program jsou v seznamu souborů{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
          </p>
          <p>
            Pokus s předepsanými emisemi používá sedm modelů. Šest z nich patří do hlavního souboru, sedmý je
            MRI-ESM2-0, který má v archivu pH jen pro velmi vysoké emise{" "}
            <SourceLink id={cmip6}>(data CMIP6)</SourceLink>.
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Průměrné pH u hladiny oceánu bude v letech 2080–2099 oproti letům 1870–1899 nižší o 0,16 při nízkých
            emisích CO₂, o 0,26 při středních a o 0,44 při velmi vysokých. Modely se při stejné koncentraci CO₂ liší nejvýš o 0,02{" "}
            <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
          </p>
          <p>
            Vodíkových iontů, které určují kyselost, bude ve vodě podle scénáře asi 1,5krát, 1,8krát a 2,8krát více.
            Hladina se s ovzduším vyrovnává během měsíců, a proto její pH určuje hlavně koncentrace CO₂ ve vzduchu.
            Při nízkých emisích pokles skončí kolem roku 2067 a pH pak mírně stoupá. Při vysokých a velmi vysokých
            klesá dál i na konci století. Nejvíc se mění Arktida, nejméně tropy. Severní moře se mění víc než světový průměr{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
            <SourceLink id={kwiatkowski}>(Kwiatkowski a kol. 2020)</SourceLink>.
          </p>
          <p>
            V letech 1985–2024 klesalo pH v modelech o 0,018 za desetiletí a v rekonstrukci z měření o 0,017. Shodují
            se v mezích nejistoty. Hlavní nejistota proto není v chemii oceánu, ale v budoucích emisích a v tom,
            kolik CO₂ z nich zůstane v ovzduší. Když si modely koncentraci počítají samy, jejich
            rozpětí při velmi vysokých emisích vzroste na 0,08{" "}
            <SourceLink id={chau}>(Chau a kol. 2024)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
          </p>
          <p>
            Po roce 2100 rozhoduje, zda CO₂ v ovzduší přibývá, nebo ubývá. Hladina se dokáže zčásti zotavit během
            desetiletí. Na stav z 19. století se však v žádném výpočtu do roku 2300 nevrátila a v hlubokém oceánu
            přibývá uhlíku dál <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
            <SourceLink id={kobayashi}>(Kobayashi a kol. 2026)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
