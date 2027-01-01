import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/zbyvajici-uhlikovy-rozpocet";
const forster = "DOI_10_5194_essd_18_3889_2026";
const forsterData = "DOI_10_5281_zenodo_21494229";
const forster2025 = "DOI_10_5194_essd_17_2641_2025";
const lamboll = "DOI_10_1038_s41558_023_01848_5";
const ipcc = "DOI_10_1017_9781009157896_001";
const ipccCarbon = "DOI_10_1017_9781009157896_007";
const ipcc2018 = "DOI_10_1017_9781009157940_001";
const budget2026 = "DOI_10_5194_essd_2026_895";
const fossilData = "DOI_10_5281_zenodo_23667912";
const jones = "DOI_10_1038_s41597_023_02041_1";
const allen = "DOI_10_1038_nature08019";
const gillett = "DOI_10_1038_s41467_023_42111_x";
const macDougall = "DOI_10_5194_bg_17_2987_2020";
const arora = "DOI_10_5194_bg_17_4173_2020";
const rogelj = "DOI_10_1038_s41586_019_1368_z";
const rogeljLamboll = "DOI_10_1038_s43247_023_01168_8";
const methane = "DOI_10_5194_essd_17_1873_2025";
const nitrousOxide = "DOI_10_5194_essd_16_2543_2024";
const matthews = "DOI_10_1038_s43247_020_00064_9";
const cox = "DOI_10_1038_s41467_024_46137_7";
const schleussner = "DOI_10_1038_s41586_024_08020_9";
const steinert = "DOI_10_5194_esd_16_1711_2025";
const weber = "DOI_10_1038_s41467_026_69078_9";
const weberData = "DOI_10_5281_zenodo_17426185";
const parsonsova = "DOI_10_3390_su13042164";
const ownData = "DATA_Projekce_Uhlikovy_Rozpocet_2026";

const dataFiles = [
  { href: `${media}/data.json`, label: "Hodnoty použité v grafech a vlastní výpočty" },
  { href: `${media}/emise-a-otepleni.csv`, label: "Roční emise CO₂ a oteplení" },
  { href: `${media}/cesko-emise.csv`, label: "Roční emise Česka" },
  { href: `${media}/priprava.py`, label: "Příprava dat a vlastní výpočty" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů" },
];

type FigureProps = { id: string; file: string; height: number; alt: string; csv?: string; children: ReactNode };

function Figure({ id, file, height, alt, csv, children }: FigureProps) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        { href: `${media}/data.json`, label: "data" },
        ...(csv ? [{ href: `${media}/${csv}.csv`, label: "roční data" }] : []),
        { href: `${media}/graf.py`, label: "skript" },
      ]} />
    </ArticleFigure>
  );
}

function BudgetTable() {
  const rows = [
    ["1,5 °C", "340", "210", "130", "80", "30"],
    ["1,6 °C", "630", "430", "320", "240", "170"],
    ["1,7 °C", "930", "650", "500", "390", "300"],
    ["1,8 °C", "1 220", "870", "680", "550", "430"],
    ["1,9 °C", "1 510", "1 090", "860", "700", "560"],
    ["2 °C", "1 800", "1 310", "1 050", "860", "690"],
  ];
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>Miliardy tun CO₂ od začátku roku 2026 podle pravděpodobnosti, že oteplení zůstane pod hranicí</caption>
        <thead>
          <tr>{["Hranice", "17 %", "33 %", "50 %", "67 %", "83 %"].map(head => <th key={head} scope="col">{head}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map(([limit, ...values]) => (
            <tr key={limit}>
              <th scope="row">{limit}</th>
              {values.map(value => <td key={value}>{value}</td>)}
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
      <caption>Rozpočet pro 1,5 °C a 2 °C v miliardách tun CO₂, vždy s poloviční pravděpodobností a s oteplením proti letům 1850–1900</caption>
      <thead>
        <tr>
          <th scope="col">Práce a postup</th>
          <th scope="col">Přepočteno na začátek roku 2026</th>
          <th scope="col">Zveřejněno pro 1,5 °C a 2 °C</th>
          <th scope="col">Začátek rozpočtu</th>
          <th scope="col">Předpoklad o jiných látkách než CO₂</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Forster a kol. 2026<small>výpočet po krocích, oteplení do roku 2025</small></th>
          <td>beze změny</td>
          <td>130 (30–340) a 1 050 (690–1 800)</td>
          <td>2026</td>
          <td>Scénáře, v nichž emise CO₂ klesnou na nulu</td>
          <td>Pravděpodobnost 83 až 17 %, jen nejistota vztahu CO₂ a oteplení</td>
        </tr>
        <tr>
          <th scope="row">Friedlingstein a kol. 2026<small>předběžná práce před recenzí</small></th>
          <td>190 a 1 080</td>
          <td>150 a 1 035</td>
          <td>2027</td>
          <td>Postup výpočtu se nám nepodařilo ověřit</td>
          <td>Rozpětí neuvádí</td>
        </tr>
        <tr>
          <th scope="row">Lamboll a kol. 2023<small>výpočet po krocích, oteplení do roku 2022</small></th>
          <td>120 (−330 až 700) a 1 090 (470–2 110)</td>
          <td>250 (−200 až 830) a 1 220 (600–2 240)</td>
          <td>2023</td>
          <td>Scénáře, v nichž emise CO₂ klesnou na nulu</td>
          <td>Pravděpodobnost 83 až 17 %, navíc nejistota po zastavení emisí a jiných látek</td>
        </tr>
        <tr>
          <th scope="row">Matthews a kol. 2021<small>sklon odvozený z pozorování</small></th>
          <td>190 (−20 až 420)</td>
          <td>440 (230–670), hranici 2 °C neuvádíme</td>
          <td>2020</td>
          <td>Podíl jiných látek na oteplení odvozený z minulosti a scénářů</td>
          <td>Pravděpodobnost 67 až 33 %</td>
        </tr>
        <tr>
          <th scope="row">Cox a kol. 2024<small>devět modelů CMIP6 zúžených měřením</small></th>
          <td>430 (0–860) a 1 290 (690–1 890)</td>
          <td>680 (250–1 110) a 1 550 (950–2 150)</td>
          <td>2020</td>
          <td>Čtyři scénáře od nízkých (SSP1-2.6) po velmi vysoké emise (SSP5-8.5)</td>
          <td>Rozpětí s pravděpodobností 66 %</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function CarbonBudgetProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Aby oteplení oproti letům 1850–1900 zůstalo s poloviční pravděpodobností pod 1,5 °C, může lidstvo od začátku
          roku 2026 vypustit už jen asi 130 miliard tun CO₂, s rozpětím 30 až 340. Pro hranici 2 °C je to asi
          1 050 miliard tun, s rozpětím 690 až 1 800. Dolní mez platí pro toho, kdo chce hranici dodržet s velkou jistotou 83 %, horní mez
          pro jistotu pouhých 17 %. Odhad počítá s tím, že zároveň výrazně klesnou emise metanu a dalších látek <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9, tabulka 8)</SourceLink>.
        </p>
        <p>
          Lidstvo teď vypouští asi 43 miliard tun CO₂ ročně. Tímto tempem se množství pro 1,5 °C vyčerpá zhruba
          za tři roky a množství pro 2 °C za čtyřiadvacet let. První z těch tří let právě skončil a emise v něm podle předběžného odhadu neklesly. Na začátku roku 2027 tak pro 1,5 °C zbývá podle našeho odečtu necelých 90 miliard tun{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíly 2 a 9)</SourceLink>{" "}
          <SourceLink id={budget2026}>(Friedlingstein a kol. 2026, předběžná práce před recenzí)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Tomuto množství se říká zbývající uhlíkový rozpočet. Funguje podobně jako zbytek peněz na účtu, ze kterého se zatím jen vybírá a jehož zůstatek neznáme přesně. Závisí na tom, jak silně CO₂ otepluje, jak se vyvinou emise
          ostatních látek a jak velkou jistotu požadujeme. Výklad proto začíná tím, co už je vypuštěno a naměřeno.
          Pak ukáže, jak se zůstatek počítá, jak obstály starší odhady a v čem se studie rozcházejí.
        </p>

        <h2 id="vychozi-stav">Lidé už vypustili asi 2 790 miliard tun CO₂</h2>
        <p>
          Za roky 1850–2025 lidé vypustili asi 2 790 miliard tun CO₂. Téměř polovina z toho, 46 %, připadá na dobu
          po roce 1990. Větší část vznikla spalováním uhlí, ropy a plynu a výrobou cementu. Zbytek uvolnilo
          odlesňování a jiné změny ve využití půdy. Součty jsme spočítali z veřejných ročních dat, jejich nejistota
          činí asi 200 miliard tun{" "}
          <SourceLink id={fossilData}>(Andrew a Peters 2026, fosilní emise)</SourceLink>{" "}
          <SourceLink id={jones}>(Jones a kol. 2023, využití půdy)</SourceLink>{" "}
          <SourceLink id={budget2026}>(Friedlingstein a kol. 2026, nejistota součtu)</SourceLink>.
        </p>
        <p>
          Emise z paliv se počítají z evidence. Státy sledují, kolik uhlí, ropy a plynu se spálilo, a z obsahu
          uhlíku v palivu plyne množství CO₂. Tato část je známá s nejistotou zhruba 5 až 10 %. Emise z půdy se
          počítají z map lesů a polí a z množství uhlíku v dřevě a půdě. Jejich nejistota je mnohem větší, za rok 2024 činí
          3,2 z celkových 4,6 miliardy tun{" "}
          <SourceLink id={jones}>(Jones a kol. 2023, metody)</SourceLink>{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 2)</SourceLink>.
        </p>
        <Figure id="emise" file="vypusteno" height={470} csv="emise-a-otepleni" alt="Horní graf: roční emise CO₂ rostou z 3 miliard tun v roce 1850 na 43 miliard tun v roce 2025, většinu dnes tvoří fosilní paliva. Dolní pás: vypuštěno 2 790 miliard tun s nejistotou 200, do 1,5 °C zbývá 130, do 2 °C 1 050 miliard tun.">
          Roční emise z evidence paliv a z výpočtů využití půdy. Dolní pás porovnává jejich součet s tím, co od začátku
          roku 2026 zbývá. Úsečka ukazuje nejistotu dosavadního součtu, která je větší než celý rozpočet pro 1,5 °C.
          Rozpětí samotných rozpočtů je v <a href="#graf">hlavním grafu</a>.{" "}
          <FigureSource>Data:{" "}
          <SourceLink id={fossilData}>Andrew a Peters 2026</SourceLink>,{" "}
          <SourceLink id={jones}>Jones a kol. 2023</SourceLink> a{" "}
          <SourceLink id={forster}>Forster a kol. 2026</SourceLink> (vše CC BY 4.0). Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Teplota Země mezitím stoupla. V letech 2016–2025 byla v průměru o 1,26 °C vyšší než v letech 1850–1900,
          skutečná hodnota leží s pravděpodobností 90 % v rozpětí 1,13 až 1,36 °C. Jak se z tisíců teploměrů na pevnině a v oceánu skládá jedno číslo,
          popisuje <a className="text-link" href="/pozorovani/gmst/#globalni-vypocet">článek o globální teplotě</a>.{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 7, tabulka 6)</SourceLink>
        </p>
        <p>
          Pro rozpočet je důležitá ta část oteplení, kterou způsobil člověk. Jednotlivé roky totiž kolísají
          i přirozeně, například vlivem jevu El Niño v Tichomoří. Statistické postupy proto porovnávají měřený průběh s tím,
          jak by na teplotu působily lidské a přírodní vlivy zvlášť. Lidský podíl vychází 1,24 °C v průměru let
          2016–2025 a 1,37 °C v samotném roce 2025{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 8)</SourceLink>.
        </p>
        <p>
          Celý článek uvádí množství v miliardách tun CO₂, oteplení oproti průměru let 1850–1900 a rozpočet
          od začátku roku 2026. Některé studie počítají v tunách uhlíku. Jedna tuna uhlíku odpovídá 3,66 tuny CO₂,
          protože molekula obsahuje také dva atomy kyslíku. Jejich výsledky jsme převedli.
        </p>

        <h2 id="co-ridi">Oteplení roste téměř úměrně celkovému množství CO₂</h2>
        <p>
          O oteplení rozhoduje součet všech dosavadních emisí CO₂, nikoli to, kdy přesně k nim došlo. Velká část
          vypuštěného CO₂ totiž v ovzduší zůstává po staletí a zadržuje teplo. Vztah popsala už práce z roku 2009.
          Modely v ní ukázaly, že nejvyšší dosažené oteplení závisí na celkovém množství vypuštěného uhlíku
          a jen málo na tom, jak byly emise rozložené v čase{" "}
          <SourceLink id={allen}>(Allen a kol. 2009)</SourceLink>. Kudy se uhlík mezi ovzduším, souší a oceánem
          pohybuje, vykládá{" "}
          <a className="text-link" href="/mechanismy/puvod-rustu-atmosferickeho-co2/#mechanismus">článek o původu růstu CO₂</a>.
        </p>
        <p>
          Vztah je přibližně přímá úměra. Na každých 1 000 miliard tun CO₂ připadá podle nejlepšího odhadu 0,45 °C oteplení.
          Odborně se tomuto sklonu říká přechodná klimatická odezva na kumulativní emise, anglickou zkratkou TCRE.
          Skutečná hodnota s 66% pravděpodobností leží mezi 0,27 a 0,63 °C. Právě toto rozpětí nejvíc rozšiřuje
          odhad rozpočtu. Sklon hodnotila zpráva Mezivládního panelu pro změnu klimatu (IPCC) z modelů i z pozorování{" "}
          <SourceLink id={ipcc}>(IPCC 2021, oddíl D.1.1)</SourceLink>{" "}
          <SourceLink id={arora}>(Arora a kol. 2020, modely CMIP6)</SourceLink>{" "}
          <SourceLink id={matthews}>(Matthews a kol. 2021, odhad z pozorování)</SourceLink>.
        </p>
        <p>
          Přímá úměra vzniká tím, že se dva opačné vlivy téměř vyrovnají. Když už je CO₂ ve vzduchu hodně, každá další
          tuna v něm zadrží o něco méně tepla navíc. Zároveň ale oceán a rostliny z dalších emisí pohltí menší
          díl, a tak jich ve vzduchu víc zůstane. Podle rozboru pěti klimatických modelů z mezinárodního porovnání CMIP6 k tomu přispívá i postupné ohřívání oceánu
          a v některých modelech příjem uhlíku na souši. Jediné jednoduché vysvětlení, které by platilo pro všechny modely,
          zatím není{" "}
          <SourceLink id={gillett}>(Gillett 2023, úvod a diskuse)</SourceLink>.
        </p>
        <p>
          Rozpočet má smysl jen proto, že oteplování téměř ustane, jakmile emise CO₂ klesnou na nulu. Modely, ve kterých badatelé
          emise naráz zastavili, daly za dalších padesát let průměrnou změnu teploty −0,07 °C. Jednotlivé modely se
          pohybovaly mezi −0,36 a +0,29 °C. Oceán se sice dál prohřívá, ale zároveň pohlcuje CO₂ ze vzduchu
          a oba vlivy se přibližně vyruší{" "}
          <SourceLink id={macDougall}>(MacDougall a kol. 2020)</SourceLink>. Podrobněji se tomu věnuje{" "}
          <a className="text-link" href="/projekce/teplota-po-zastaveni-emisi-co2/">projekce teploty po zastavení emisí</a>.
        </p>
        <p>
          Teplotu mění i další látky. Metan a oxid dusný otepluje podobně jako CO₂. Drobné částice síranů, které
          vznikají při spalování uhlí a ropy, naopak odrážejí sluneční světlo a Zemi chladí. Když se ovzduší
          čistí, jejich chladivý účinek slábne a část skrytého oteplení se projeví. Rozpočet pro CO₂ proto nelze určit bez předpokladu
          o těchto látkách{" "}
          <SourceLink id={rogeljLamboll}>(Rogelj a Lamboll 2024)</SourceLink>. Jak částice působí na oblaka, popisuje{" "}
          <a className="text-link" href="/mechanismy/prumyslove-aerosoly-a-oblaka/#klimaticky-ucinek">článek o průmyslových aerosolech</a>.
        </p>

        <h2 id="vypocet">Výpočet postupuje od zbývajícího oteplení k tunám CO₂</h2>
        <p>
          Výpočet postupuje od teploty k tunám. Nezačíná odečtením vypuštěného CO₂ od nějakého celkového množství,
          protože nejistota dosavadního součtu by byla větší než hledaný výsledek. Začíná tím, kolik oteplení
          do hranice ještě chybí. Tento postup navrhla práce z roku 2019, která rozdělila rozpočet na pět složek.
          Každou lze zpřesňovat zvlášť podle toho, co je nově změřeno{" "}
          <SourceLink id={rogelj}>(Rogelj a kol. 2019)</SourceLink>.
        </p>
        <Figure id="postup" file="vypocet" height={590} alt="Pět kroků pro hranici 1,5 °C: do hranice chybí 0,26 °C, jiné látky než CO₂ zaberou 0,10 °C, zbylých 0,16 °C odpovídá asi 360 miliardám tun CO₂, po odečtení 213 miliard tun vypuštěných od středu období a 7 miliard tun na odezvy půdy zbývá přibližně 130 miliard tun.">
          Vznik jednoho čísla, rozpočtu pro 1,5 °C s poloviční pravděpodobností. Hnědočervené rámečky označují kroky
          založené na měření a evidenci, zelené kroky výpočet modelů a scénářů. Autoři počítají s nezaokrouhlenými
          hodnotami, součet uvedených kroků proto dává 136 místo 130 miliard tun.{" "}
          <FigureSource>Podle{" "}
          <SourceLink id={forster}>Forster a kol. 2026, oddíl 9 (CC BY 4.0)</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          První krok určí zbývající oteplení. Od hranice 1,5 °C se odečte 1,24 °C, které způsobil člověk v průměru
          let 2016–2025. Zbude 0,26 °C. Použije se desetiletý průměr, protože jediný rok může být
          náhodou teplejší nebo chladnější{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>.
        </p>
        <p>
          Druhý krok vyhradí část oteplení ostatním látkám. Badatelé použijí soubor scénářů, ve kterých emise
          CO₂ klesnou na nulu. Zjednodušený klimatický model v nich spočítá, kolik mezitím přidá metan, oxid dusný
          a úbytek chladivých částic. Prostřední hodnota scénářů pro hranici 1,5 °C je 0,10 °C. Na samotný CO₂ tak zbývá
          0,16 °C{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>{" "}
          <SourceLink id={lamboll}>(Lamboll a kol. 2023)</SourceLink>.
        </p>
        <p>
          Třetí krok převede teplotu na tuny. Zbylých 0,16 °C se vydělí sklonem 0,45 °C na 1 000 miliard tun
          a vyjde asi 360 miliard tun. Se strmějším sklonem 0,63 °C by to bylo jen asi 250 miliard tun. Na tomto kroku
          vzniká pravděpodobnost uváděná u rozpočtu. Poloviční pravděpodobnost znamená, že skutečný sklon
          je stejně pravděpodobně nižší jako vyšší než použitá střední hodnota{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet pro strmější sklon)</SourceLink>.
        </p>
        <p>
          Poslední odečet posune začátek rozpočtu do současnosti. Průměr let 2016–2025 odpovídá přibližně středu tohoto
          období, a od té doby lidé vypustili dalších 213 miliard tun CO₂. Dalších 7 miliard tun se vyhradí na uhlík, který uvolní
          tající permafrost a jiné odezvy přírody. Po zaokrouhlení zbude 130 miliard tun{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>.
        </p>

        <h2 id="vysledek">Pro 1,5 °C zbývají tři roky dnešních emisí, pro 2&nbsp;°C čtyřiadvacet</h2>
        <p>
          Hlavní graf ukazuje rozpočet pro šest hranic oteplení. V každém řádku je vidět střední odhad a to, jak se
          množství zmenší, když požadujeme větší jistotu. Spodní osa převádí tuny na roky při dnešních emisích.
          Sledovat stojí za to dvě věci: jak blízko nule začíná rozpětí pro 1,5 °C a jak se sousední řádky překrývají.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={420} alt="Rozpočet od začátku roku 2026 s poloviční pravděpodobností: 1,5 °C 130, 1,6 °C 320, 1,7 °C 500, 1,8 °C 680, 1,9 °C 860 a 2 °C 1 050 miliard tun CO₂. Rozpětí pravděpodobnosti 83 až 17 % je u 1,5 °C 30 až 340 a u 2 °C 690 až 1 800 miliard tun.">
          Zbývající rozpočet pro oteplení oproti letům 1850–1900. Bílá čárka platí pro pravděpodobnost 50 %. Levý okraj
          sloupce odpovídá pravděpodobnosti 83 %, že oteplení hranici nepřekročí, pravý okraj pravděpodobnosti 17 %. Tenká
          čára sahá od 90 do 10 %. Rozpětí obsahuje jen nejistotu sklonu TCRE.{" "}
          <FigureSource>Čísla podle{" "}
          <SourceLink id={forster}>Forster a kol. 2026, tabulka 8 (CC BY 4.0)</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Rozpočet pro 1,5 °C je téměř vyčerpaný. Při dnešních asi 43 miliardách tun ročně vydrží 130 miliard tun
          přibližně tři roky, tedy zhruba do začátku roku 2029. S pravděpodobností 83 % zbývá 30 miliard tun,
          méně než emise za jediný rok{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní převod na roky)</SourceLink>.
        </p>
        <p>
          K podobnému roku vede i jednoduchá kontrola z teploty. Oteplení způsobené člověkem dosáhlo v roce 2025
          hodnoty 1,37 °C a roste tempem 0,27 °C za desetiletí. Kdyby se tempo nezměnilo, dosáhne 1,5 °C podle našeho výpočtu
          kolem roku 2030. Tato úvaha nepoužívá sklon TCRE ani scénáře, opírá se však o tentýž odhad dosavadního lidského
          vlivu{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 8)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Hranice 2 °C dává víc času, ale ne neomezeně. Rozpočet 1 050 miliard tun odpovídá čtyřiadvaceti rokům
          dnešních emisí, při pravděpodobnosti 83 % šestnácti rokům. Mezi oběma hranicemi přidá každá desetina stupně
          rozpočtu zhruba 180 miliard tun, tedy asi čtyři roky emisí. I malý rozdíl v cíli tak znamená velký rozdíl
          v množství CO₂{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, tabulka 8)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní převod na roky)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Čísla hlavního grafu</summary>
          <BudgetTable />
          <p><SourceLink id={forster}>(Forster a kol. 2026, tabulka 8)</SourceLink></p>
        </details>

        <h3 id="drahy">Pro 1,5 °C by emise musely klesnout na nulu do začátku roku 2032</h3>
        <p>
          Rozpočet lze vyčerpat rychle při stálých emisích, nebo pomaleji při klesajících. Když emise od roku 2026 klesají každý rok o stejný díl,
          vypustí se do dosažení nuly přesně polovina toho, co by se za tutéž dobu vypustilo při stálých emisích. Doba
          do nuly je proto dvojnásobkem počtu let z předchozího oddílu. V grafu je rozpočet plochou trojúhelníku pod čarou{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="pokles" file="drahy" height={400} csv="emise-a-otepleni" alt="Skutečné emise rostou z 29 miliard tun v roce 1990 na 43 v roce 2025. Rovnoměrný pokles, který dodrží rozpočet s poloviční pravděpodobností, by skončil na nule na začátku roku 2032 pro 1,5 °C a v roce 2074 pro 2 °C. S pravděpodobností 83 % v letech 2027 a 2058.">
          Tmavá čára jsou skutečné emise, barevné čáry vypočtený rovnoměrný pokles od začátku roku 2026. Plná čára
          dodrží rozpočet s pravděpodobností 50 %, čárkovaná s pravděpodobností 83 %.{" "}
          <FigureSource>Vlastní výpočet z rozpočtů{" "}
          <SourceLink id={forster}>Forster a kol. 2026</SourceLink> a z emisí{" "}
          <SourceLink id={fossilData}>Andrew a Peters 2026</SourceLink> a{" "}
          <SourceLink id={jones}>Jones a kol. 2023</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Pro 1,5 °C by emise CO₂ musely klesnout na nulu do začátku roku 2032. Každý rok by přitom ubyla
          přibližně šestina dnešního množství. Pro 2 °C s poloviční pravděpodobností vychází nula kolem roku 2074,
          s pravděpodobností 83 % už kolem roku 2058. Nulou se tu rozumí čisté emise, tedy to, co zbude po odečtení CO₂,
          který lidé z ovzduší záměrně odstraní{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Skutečnost se zatím od těchto čar vzdaluje. Celkové emise v roce 2026 podle předběžného odhadu
          stouply na 43,3 miliardy tun, místo aby začaly klesat. Odklad přitom čáru zkracuje z obou stran. Pokles začne
          o rok později a musí skončit o rok dříve, protože se mezitím utratila část rozpočtu{" "}
          <SourceLink id={budget2026}>(Friedlingstein a kol. 2026, předběžná práce před recenzí)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h3 id="ostatni-plyny">Rozpočet počítá s poklesem metanu</h3>
        <p>
          Podmínka z úvodu článku je přísná. Rozpočet pro 1,5 °C předpokládá, že mezi roky 2020 a 2050 klesnou
          světové emise metanu zhruba o polovinu a emise oxidu dusného asi o pětinu. Lidské emise metanu pocházejí nejvíc
          ze zemědělství a odpadů, menší díl z těžby a spalování paliv. U oxidu dusného je hlavním zdrojem také zemědělství.
          Rozpočet pro CO₂ tak nepřímo závisí i na tom, jak se změní produkce potravin{" "}
          <SourceLink id={rogeljLamboll}>(Rogelj a Lamboll 2024)</SourceLink>{" "}
          <SourceLink id={methane}>(Saunois a kol. 2025)</SourceLink>{" "}
          <SourceLink id={nitrousOxide}>(Tian a kol. 2024)</SourceLink>.
        </p>
        <Figure id="metan" file="ostatni-plyny" height={450} alt="Předpokládaný pokles metanu 2020–2050: 51 % pro 1,5 °C, 44 % pro 1,7 °C a 34 % pro 2 °C. Oxid dusný: 22, 18 a 11 %. Kdyby metan neklesl, rozpočet by se zmenšil o 431, 370 a 280 miliard tun CO₂.">
          Nahoře pokles emisí, který je v rozpočtech už započítaný. Kosočtverec je medián scénářů, úsečka jejich rozpětí. Dole
          zmenšení rozpočtu, kdyby emise metanu zůstaly na úrovni roku 2020. Čárkovaná čára ukazuje celý
          dnešní rozpočet pro 1,5 °C.{" "}
          <FigureSource>Čísla podle{" "}
          <SourceLink id={rogeljLamboll}>Rogelj a Lamboll 2024 (CC BY 4.0)</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Bez poklesu metanu by rozpočet pro 1,5 °C byl už překročený. Zmenšil by se o 431 miliard tun CO₂,
          tedy o víc než trojnásobek toho, co zbývá. U hranice 2 °C by ubylo 280 miliard tun, přibližně čtvrtina
          rozpočtu. Autoři převedli účinek metanu na množství CO₂, které by oteplilo stejně{" "}
          <SourceLink id={rogeljLamboll}>(Rogelj a Lamboll 2024)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní porovnání s rozpočtem od roku 2026)</SourceLink>.
        </p>
        <p>
          Opačným směrem míří čistší vzduch. Tytéž scénáře počítají s tím, že emise oxidu siřičitého, ze kterého vznikají
          chladivé částice, klesnou pro 1,5 °C zhruba o tři čtvrtiny. Tím část rozpočtu ubude. Podle toho, jak rychle se ostatní emise skutečně sníží, může být rozpočet přibližně o 200 miliard tun větší
          nebo menší{" "}
          <SourceLink id={rogeljLamboll}>(Rogelj a Lamboll 2024)</SourceLink>{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>.
        </p>

        <h2 id="prekroceni">Po vyčerpání rozpočtu oteplení dál roste s každou tunou</h2>
        <p>
          Vyčerpaný rozpočet neznamená náhlý zlom. Oteplení bude dál růst úměrně dalším emisím, přibližně o desetinu stupně
          na každých 220 miliard tun CO₂. To je asi pět let dnešních emisí. Každá nevypuštěná tuna proto další oteplení zmenšuje i po překročení hranice{" "}
          <SourceLink id={budget2026}>(Friedlingstein a kol. 2026, předběžná práce před recenzí)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet ze sklonu TCRE)</SourceLink>.
        </p>
        <p>
          Teplota by po zastavení emisí sama výrazně neklesla. Kdo by ji chtěl vrátit pod hranici, musel by CO₂
          z ovzduší odstraňovat, například výsadbou lesů nebo technickým zachytáváním a ukládáním pod zem. Studie, která takové
          vývoje počítala, zjistila, že na návrat k 1,5 °C do roku 2100 může být potřeba odstranit 0 až 400 miliard
          tun CO₂. Je to prostřední polovina výpočtů a široké rozpětí vzniká tím, že přesně neznáme, jak silně Země na CO₂ reaguje{" "}
          <SourceLink id={macDougall}>(MacDougall a kol. 2020)</SourceLink>{" "}
          <SourceLink id={schleussner}>(Schleussner a kol. 2024, obrázek 2)</SourceLink>.
        </p>
        <Figure id="odstraneni" file="odstraneni" height={270} alt="Ke snížení teploty o 0,1 °C je potřeba odstranit asi 220 miliard tun CO₂, rozpětí 160 až 370. Návrat na 1,5 °C do roku 2100 vyžaduje v prostřední polovině výpočtů 0 až 400 miliard tun. Dnešní roční emise jsou 43 miliard tun.">
          Horní řádek je vlastní výpočet: 0,1 °C dělená sklonem 0,45 °C na 1 000 miliard tun, úsečka platí pro sklon
          0,63 až 0,27 °C. Předpokládá, že Země na odstranění reaguje stejně silně jako na emise.{" "}
          <FigureSource>Dolní řádek podle{" "}
          <SourceLink id={schleussner}>Schleussner a kol. 2024 (CC BY 4.0)</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Technické odstraňování má k takovým objemům daleko. Postupy mimo výsadbu lesů dnes odstraní asi dva miliony tun CO₂ ročně,
          zhruba dvacetitisícinu světových emisí. Podle téže studie by se do poloviny století musely rozrůst více než
          tisíckrát. Autoři navíc upozorňují, že odezva klimatu na odstraňování CO₂ je prozkoumaná málo.
          Návrat teploty by také nevrátil všechny změny, například vzestup hladiny moře{" "}
          <SourceLink id={schleussner}>(Schleussner a kol. 2024)</SourceLink>.
        </p>

        <h2 id="cesko">Český díl závisí na tom, jaké dělení považujeme za spravedlivé</h2>
        <p>
          Fyzika určuje jen rozpočet pro celou Zemi. Na jeho rozdělení mezi státy žádný přírodní zákon není
          a výsledek závisí na tom, co považujeme za spravedlivé. Nejjednodušší pravidlo dá každému člověku
          stejný díl. Ze 130 miliard tun by na jednoho obyvatele Země připadlo asi 16 tun CO₂. V Česku se spalováním paliv
          a výrobou cementu vypustí 7,4 tuny na osobu za rok. Český díl by tedy vystačil přibližně na dva roky{" "}
          <SourceLink id={fossilData}>(Andrew a Peters 2026, emise a počet obyvatel)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Podrobnější výpočet pro jednotlivé státy zveřejnili badatelé z univerzity ETH v Curychu. Nejprve světový rozpočet
          upravili, aby odpovídal způsobu, jakým státy samy vykazují emise. Státy si totiž započítávají
          i uhlík, který jejich lesy pohltí díky vyššímu obsahu CO₂ ve vzduchu, zatímco klimatické modely ho považují za přirozený.
          Druhá úprava odečetla mezinárodní leteckou a lodní dopravu, která se žádnému státu nepřipisuje.
          Rozpočet pro 1,5 °C se tím v roce 2024 zmenšil zhruba na polovinu, z 206 na 109 miliard tun{" "}
          <SourceLink id={weber}>(Weber, Brunner a Knutti 2026)</SourceLink>.
        </p>
        <Figure id="cesky-podil" file="cesko" height={330} csv="cesko-emise" alt="Stejný díl na obyvatele dával Česku od začátku roku 2023 191 milionů tun CO₂ pro 1,5 °C a 993 milionů tun pro 2 °C. Pět postupů, které započítávají emise od roku 1990, dává −2 436 až −1 498 a −1 509 až −571 milionů tun. Skutečné fosilní emise 2023–2025 byly 238 milionů tun.">
          Český podíl v milionech tun CO₂ od začátku roku 2023. Sloupec platí pro stejný díl na obyvatele, tečky pro pět postupů,
          které započítávají i emise od roku 1990, jeden z nich také hospodářskou sílu. Hranice 1,5 °C je počítaná s pravděpodobností 50 %,
          hranice 2 °C s pravděpodobností 66 %. Čárkovaná čára jsou skutečné fosilní emise.{" "}
          <FigureSource>Rozpočty podle{" "}
          <SourceLink id={weberData}>Weber a kol., datový soubor (CC BY 4.0)</SourceLink>, emise podle{" "}
          <SourceLink id={fossilData}>Andrew a Peters 2026 (CC BY 4.0)</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Při stejném dílu na obyvatele Česko svůj rozpočet pro 1,5 °C vyčerpalo během roku 2025. Na začátku roku 2023 mu zbývalo 191 milionů tun CO₂.
          Za následující tři roky vypustilo 238 milionů tun jen z paliv a cementu. Pro hranici 2 °C
          s pravděpodobností 66 % po odečtení zbývá asi 750 milionů tun, necelých deset let dnešních českých
          emisí{" "}
          <SourceLink id={weberData}>(Weber a kol., datový soubor pro Česko)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní odečet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Jiný obraz dá pravidlo, které započítá minulost. České emise z paliv a cementu vrcholily v roce 1978
          a do roku 2025 klesly o 58 %. Když se odpovědnost počítá od roku 1990, překročilo Česko svůj podíl
          pro obě hranice, a to ve všech pěti postupech. Podobně dopadla starší česká práce. Podle ní se český rozpočet
          pro 2 °C, upravený podle minulých emisí a hospodářské síly, vyčerpal už v roce 2018{" "}
          <SourceLink id={fossilData}>(Andrew a Peters 2026)</SourceLink>{" "}
          <SourceLink id={weberData}>(Weber a kol., datový soubor pro Česko)</SourceLink>{" "}
          <SourceLink id={parsonsova}>(Parsonsova a Machar 2021)</SourceLink>.
        </p>
        <p>
          Záporné číslo je výsledkem zvoleného pravidla, nikoli měřením. Říká, že Česko už při tomto dělení vypustilo víc,
          než na ně připadalo. Volba roku 1990 je podle samotných autorů hodnotový úsudek a dřívější začátek by dluh zvětšil. Co celosvětové oteplení o 1,5 nebo
          2 °C znamená pro počasí ve střední Evropě, ukazují projekce{" "}
          <a className="text-link" href="/projekce/cetnost-mimoradne-horkych-dnu/">mimořádně horkých dnů</a> a{" "}
          <a className="text-link" href="/projekce/nejdestivejsi-den/">nejdeštivějšího dne roku</a>.{" "}
          <SourceLink id={weber}>(Weber, Brunner a Knutti 2026, diskuse)</SourceLink>
        </p>

        <h2 id="srovnani-s-merenim">Měření přímé úměře odpovídá, modely většinou oteplují víc</h2>
        <p>
          Přímou úměru, na které rozpočet stojí, lze zkontrolovat na uplynulých desetiletích. Na vodorovnou osu
          vyneseme součet vypuštěného CO₂ a na svislou naměřenou teplotu. Kdyby úměra neplatila, body by se od přímky postupně odchylovaly.
          Za roky 1950–2025 přímka vysvětluje 92 % rozdílů mezi jednotlivými roky. Zbytek tvoří přirozené kolísání
          a vliv jiných látek. Souběh dvou rostoucích veličin sám příčinu neprokazuje. Tu dokládají měření toku energie,
          která vykládá{" "}
          <a className="text-link" href="/mechanismy/energeticka-bilance-zeme/#lidske-pusobeni-princip">článek o energetické bilanci Země</a>.{" "}
          <SourceLink id={forsterData}>(Forster a kol. 2026, datový soubor teplot)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet ze 76 ročních hodnot)</SourceLink>
        </p>
        <Figure id="mereni" file="srovnani-s-merenim" height={560} csv="emise-a-otepleni" alt="Horní graf: oteplení roste téměř přímo s vypuštěným CO₂ až k 2 790 miliardám tun a 1,37 °C v roce 2025. Dolní graf: na 1 °C oteplení připadá podle měření 2 030 ± 300, podle devíti modelů při 2 °C 1 670 ± 450 a po zúžení měřením 1 920 ± 310 miliard tun CO₂.">
          Horní část ukazuje jen měření: šedé body jsou jednotlivé roky 1850–2025, tmavá čára podíl způsobený člověkem.
          Dolní část udává, kolik CO₂ připadá na každý stupeň oteplení podle měření, podle modelů a podle modelů zúžených měřením.
          Větší číslo znamená větší rozpočet.{" "}
          <FigureSource>Data: <SourceLink id={forsterData}>teploty (CC BY 4.0)</SourceLink>,{" "}
          <SourceLink id={fossilData}>fosilní emise (CC BY 4.0)</SourceLink>,{" "}
          <SourceLink id={jones}>využití půdy (CC BY 4.0)</SourceLink> a{" "}
          <SourceLink id={cox}>Cox a kol. 2024 (CC BY 4.0)</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Sklon v horním grafu je strmější než hodnota, se kterou počítá rozpočet. Od roku 1950 připadá na každých
          1 000 miliard tun CO₂ 0,57 °C oteplení místo 0,45 °C. Důvodem je, že měřená teplota obsahuje
          i účinek metanu a dalších látek, zatímco sklon TCRE platí jen pro CO₂. Proto výpočet ostatní
          látky odečítá zvlášť{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={rogelj}>(Rogelj a kol. 2019)</SourceLink>.
        </p>
        <p>
          Klimatické modely většinou Zemi na danou tunu CO₂ oteplují víc, než ukazuje měření. Porovnání devíti
          modelů CMIP6 zjistilo, že do let 2011–2020 připadalo ve skutečnosti na jeden stupeň asi 2 030 miliard tun CO₂.
          Modely, které v minulosti počítaly podobně jako měření, dávají i pro budoucnost větší rozpočet. Tento vztah
          autoři využili ke zúžení. Rozpočet pro 2 °C se tím proti prostému průměru modelů zvětšil o 15 %. Samotné modely by tedy
          rozpočet podhodnotily. Hlavní odhad tuto chybu omezuje tím, že vychází z naměřeného oteplení{" "}
          <SourceLink id={cox}>(Cox a kol. 2024)</SourceLink>.
        </p>
        <h3 id="starsi-odhady">Starší odhady IPCC vycházejí po odečtení emisí vyšší než dnešní</h3>
        <p>
          Druhá zkouška porovnává staré odhady s dnešním. Od každého jsme odečetli CO₂, který se od té doby
          opravdu vypustil. Kdyby se poznání nezměnilo, zůstatek by se rovnal dnešnímu odhadu. Zpráva IPCC z roku 2018
          uváděla pro 1,5 °C 580 miliard tun a po odečtu z nich zbývá 244. Dnešní odhad je 130 miliard tun{" "}
          <SourceLink id={ipcc2018}>(IPCC 2018, tabulka 2.2)</SourceLink>{" "}
          <SourceLink id={forsterData}>(roční emise, Forster a kol. 2026)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní odečet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="revize" file="starsi-odhady" height={430} alt="Odhad IPCC z roku 2018 klesá po odečtení emisí z 580 na 244, odhad IPCC z roku 2021 z 500 na 247, odhad Lambolla z roku 2023 z 250 na 121 miliard tun CO₂ na začátku roku 2026. Nejnovější odhad je 130 s rozpětím 30 až 340.">
          Kosočtverec je zveřejněný rozpočet pro 1,5 °C od začátku daného roku, čárkovaná čára jeho zůstatek po odečtení
          skutečných emisí. Svislá úsečka je rozpětí odhadu.{" "}
          <FigureSource>Čísla podle{" "}
          <SourceLink id={ipcc2018}>IPCC 2018</SourceLink>, <SourceLink id={ipcc}>IPCC 2021, tabulka SPM.2</SourceLink>,{" "}
          <SourceLink id={lamboll}>Lamboll a kol. 2023</SourceLink> a{" "}
          <SourceLink id={forster}>Forster a kol. 2026</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Z obou zpráv IPCC tak po odečtu zbývá asi o 115 miliard tun víc než podle dnešního odhadu. Většinu rozdílu
          proti zprávě z roku 2021 vysvětluje lepší poznání ostatních látek. Novější výpočty přisuzují chladivým částicím silnější
          účinek, a jejich úbytek proto odkryje víc oteplení. Tato změna zmenšila rozpočet asi o 100 miliard tun.
          Několik dalších desítek miliard tun ubralo vyšší naměřené oteplení{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>{" "}
          <SourceLink id={lamboll}>(Lamboll a kol. 2023)</SourceLink>.
        </p>
        <p>
          Odhady se mohou posunout i opačně. Vydání téhož přehledu z předchozího roku uvádělo pro 1,5 °C rovněž
          130 miliard tun, ale od začátku roku 2025. Za ten rok se vypustilo 43 miliard tun, a přesto číslo zůstalo stejné. Úprava
          vstupů tedy celoroční emise vyrovnala. Meziroční posun o několik desítek miliard tun proto o skutečném vývoji
          mnoho neříká. Za delší dobu už převažují emise. Od roku 2020 se rozpočet zmenšil asi o 370 miliard tun a dvě třetiny z toho
          tvoří skutečně vypuštěný CO₂{" "}
          <SourceLink id={forster2025}>(Forster a kol. 2025, tabulka 8)</SourceLink>{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, tabulka 8)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Pro 2 °C se studie liší méně než pro 1,5 °C</h2>
        <p>
          Pět prací dává pro 1,5 °C střední odhady od 120 do 430 miliard tun CO₂. Aby šly porovnat, přepočítali
          jsme je na začátek roku 2026 odečtením skutečných emisí. Pro 2 °C je rozdíl v poměru k rozpočtu mnohem menší,
          od 1 050 do 1 290 miliard tun. Rozpětí všech prací se navzájem překrývají{" "}
          <SourceLink id={ownData}>(vlastní přepočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="studie" file="srovnani-studii" height={500} alt="Přepočet na začátek roku 2026. Pro 1,5 °C: Forster 130 (30 až 340), Friedlingstein 190, Lamboll 120 (−330 až 700), Matthews 190 (−20 až 420), Cox 430 (0 až 860). Pro 2 °C: Forster 1 050 (690 až 1 800), Friedlingstein 1 080, Lamboll 1 090 (470 až 2 110), Cox 1 290 (690 až 1 890) miliard tun CO₂.">
          Střední odhady s poloviční pravděpodobností a jejich rozpětí. Záporná hodnota znamená, že už vypuštěný CO₂ na překročení
          hranice stačí. Úsečky vyjadřují různé druhy nejistoty, které rozepisuje tabulka. Kroužek
          označuje práci před recenzí.{" "}
          <FigureSource>Původní čísla:{" "}
          <SourceLink id={forster}>Forster a kol. 2026</SourceLink>,{" "}
          <SourceLink id={budget2026}>Friedlingstein a kol. 2026</SourceLink>,{" "}
          <SourceLink id={lamboll}>Lamboll a kol. 2023</SourceLink>,{" "}
          <SourceLink id={matthews}>Matthews a kol. 2021</SourceLink> a <SourceLink id={cox}>Cox a kol. 2024</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <StudyTable />
        <p>
          Shoda prací Forstera a Lambolla má omezenou váhu. Počítají stejným postupem po krocích a používají stejný
          sklon TCRE ze zprávy IPCC i podobné scénáře. Větší význam má shoda s prací, která sklon odvodila
          z naměřeného oteplení a emisí. Vyšlo jí 0,44 °C na 1 000 miliard tun, téměř totéž jako IPCC,
          a rozpočet 190 miliard tun{" "}
          <SourceLink id={lamboll}>(Lamboll a kol. 2023)</SourceLink>{" "}
          <SourceLink id={matthews}>(Matthews a kol. 2021)</SourceLink>.
        </p>
        <p>
          Nejvíc se liší výsledek modelů zúžených měřením. Tato práce nepřebírá sklon TCRE ani neodečítá ostatní
          látky zvlášť. Celý vztah mezi emisemi a teplotou bere přímo z modelů a opravuje ho podle měření
          do roku 2020. Zahrnuje i scénáře, ve kterých emise neklesají. Do výpočtu také nevstoupilo
          výrazné oteplení posledních let, kvůli kterému novější odhady rozpočet snížily{" "}
          <SourceLink id={cox}>(Cox a kol. 2024)</SourceLink>{" "}
          <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>.
        </p>
        <p>
          Rozdíl 300 miliard tun vypadá velký, protože zbývající rozpočet pro 1,5 °C je malý. Proti 2 790 miliardám tun,
          které už jsou vypuštěné, jde jen asi o desetinu. Rozhodnout ho může delší měření oteplení a přesnější určení
          účinku částic v ovzduší. Pro odpověď článku z toho plyne toto: ani nejvyšší střední odhad nedává
          pro 1,5 °C víc než deset let dnešních emisí{" "}
          <SourceLink id={cox}>(Cox a kol. 2024)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Že oteplení roste s celkovým množstvím CO₂, ukazují modely i měření shodně. Plyne z toho, že k zastavení
          oteplování musí čisté emise klesnout na nulu. Méně jistá je přesná velikost zůstatku. Nejvíc ji ovlivňuje sklon TCRE, potom budoucí emise
          ostatních látek a chování teploty po zastavení emisí. Uhlík z permafrostu a dalších zásob v přírodě
          výpočty zahrnují jen zjednodušeně. Jeho silnější uvolňování by rozpočet zmenšilo{" "}
          <SourceLink id={lamboll}>(Lamboll a kol. 2023)</SourceLink>{" "}
          <SourceLink id={ipccCarbon}>(IPCC 2021, kapitola 5, tabulka 5.8)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Vztah CO₂ a oteplení.</strong> Sklon TCRE leží s 66% pravděpodobností mezi 0,27 a 0,63 °C
            na 1 000 miliard tun CO₂. Jen tato nejistota rozšiřuje rozpočet pro 1,5 °C na 30 až 340 miliard tun. V jedenácti
            modelech CMIP6 je průměrný sklon 0,48 °C a jednotlivé modely se od něj obvykle liší asi o 0,10 °C, po převodu z tun uhlíku{" "}
            <SourceLink id={forster}>(Forster a kol. 2026)</SourceLink>{" "}
            <SourceLink id={arora}>(Arora a kol. 2020)</SourceLink>.
          </p>
          <p>
            <strong>Oteplení po zastavení emisí.</strong> Hlavní odhad předpokládá, že se teplota po dosažení nulových emisí CO₂
            nezmění. Když se započítá nejistota z modelů, směrodatná odchylka 0,19 °C, rozšíří se
            rozpětí pro 1,5 °C na −217 až 720 miliard tun. Střed se posune na 188 miliard tun. Pro 2 °C
            vychází 577 až 2 015 miliard tun{" "}
            <SourceLink id={forsterData}>(Forster a kol. 2026, datový soubor)</SourceLink>{" "}
            <SourceLink id={macDougall}>(MacDougall a kol. 2020)</SourceLink>.
          </p>
          <p>
            <strong>Dosavadní oteplení.</strong> Kdyby se místo lidského podílu 1,24 °C použilo celé naměřené oteplení
            1,26 °C, klesl by rozpočet pro 1,5 °C na 98 miliard tun. Dvě setiny stupně tedy změní výsledek
            o čtvrtinu{" "}
            <SourceLink id={forsterData}>(Forster a kol. 2026, datový soubor)</SourceLink>.
          </p>
          <p>
            <strong>Ostatní látky.</strong> Různě rychlý pokles metanu, oxidu dusného a částic mění rozpočet
            přibližně o 200 miliard tun na obě strany. Účinek částic na oblaka patří k nejméně jistým vstupům
            a jeho nové vyhodnocení změnilo odhady nejvíc{" "}
            <SourceLink id={forster}>(Forster a kol. 2026, oddíl 9)</SourceLink>{" "}
            <SourceLink id={lamboll}>(Lamboll a kol. 2023)</SourceLink>.
          </p>
          <p>
            <strong>Odezvy přírody.</strong> Tající permafrost uvolňuje CO₂ a metan. Jeho započtení
            v modelové studii zvýšilo sklon TCRE asi o 4 %. Náhlé rozpady půdy, požáry a vysychání rašelin většina výpočtů neobsahuje{" "}
            <SourceLink id={steinert}>(Steinert a Sanderson 2025)</SourceLink>{" "}
            <SourceLink id={schleussner}>(Schleussner a kol. 2024)</SourceLink>. Podrobnosti uvádí{" "}
            <a className="text-link" href="/projekce/permafrost-a-uhlik/">projekce uhlíku z permafrostu</a>.
          </p>
          <p>
            <strong>Dosavadní emise.</strong> Zpráva IPCC z roku 2021 uváděla za roky 1850–2019 emise 2 390 miliard
            tun, dnešní data dávají asi 2 540. Příčinou je hlavně přepočtené využití půdy. Rozpočet se počítá
            od současného oteplení, a tak na tuto opravu téměř nereaguje. Přepočet starších studií na rok 2026 používá jen
            emise od roku 2018, jejichž nejistota činí asi desetinu{" "}
            <SourceLink id={ipcc}>(IPCC 2021, tabulka SPM.2)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní součet)</SourceLink>.
          </p>
          <p>
            <strong>Podíl Česka.</strong> Rozdíly mezi pravidly dělení jsou větší než všechny fyzikální nejistoty.
            Do českých emisí jsme započítali jen paliva a cement. Uhlík, který uvolnily nebo pohltily české lesy, ve srovnání chybí{" "}
            <SourceLink id={weberData}>(Weber a kol., datový soubor pro Česko)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní porovnání)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Z následujících souborů lze zopakovat součty emisí, přepočty rozpočtu i všechny grafy článku.</p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Od začátku roku 2026 zbývalo pro hranici 1,5 °C s poloviční pravděpodobností asi 130 miliard tun CO₂
            a pro hranici 2 °C asi 1 050 miliard tun, vše oproti letům 1850–1900. S pravděpodobností 83 % to je jen 30
            a 690 miliard tun{" "}
            <SourceLink id={forster}>(Forster a kol. 2026, tabulka 8)</SourceLink>.
          </p>
          <p>
            Při dnešních asi 43 miliardách tun ročně se první množství vyčerpá zhruba za tři roky a druhé
            za čtyřiadvacet let. Kdyby emise klesaly rovnoměrně, musely by dosáhnout nuly na začátku roku 2032, nebo
            kolem roku 2074. Odhad přitom předpokládá, že do poloviny století výrazně klesne i metan{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
            <SourceLink id={rogeljLamboll}>(Rogelj a Lamboll 2024)</SourceLink>.
          </p>
          <p>
            Rozpočet existuje proto, že oteplení roste téměř úměrně součtu emisí CO₂ a po jejich zastavení se
            přibližně ustálí. Po vyčerpání rozpočtu přidá každých dalších 220 miliard tun asi desetinu stupně. Návrat zpět by vyžadoval
            odstraňovat CO₂ v objemech, na které dnešní technika nestačí{" "}
            <SourceLink id={allen}>(Allen a kol. 2009)</SourceLink>{" "}
            <SourceLink id={macDougall}>(MacDougall a kol. 2020)</SourceLink>{" "}
            <SourceLink id={schleussner}>(Schleussner a kol. 2024)</SourceLink>.
          </p>
          <p>
            Při stejném dílu na každého obyvatele Země Česko svou část pro 1,5 °C už vyčerpalo. Pravidla, která
            započítávají emise od roku 1990, ukazují překročení i pro 2 °C{" "}
            <SourceLink id={weberData}>(Weber a kol., datový soubor pro Česko)</SourceLink>.
          </p>
          <p>
            Naměřené oteplení od roku 1950 přímé úměře odpovídá. Přesná velikost rozpočtu je méně jistá. Starší odhady IPCC
            byly po odečtení emisí asi o 115 miliard tun vyšší než dnešní a modely zúžené měřením dávají pro 1,5 °C
            kolem 430 miliard tun. Závěr o hranici 1,5 °C to nemění: i podle nejvyššího středního odhadu na ni zbývá nejvýš deset let dnešních emisí{" "}
            <SourceLink id={forsterData}>(Forster a kol. 2026, datový soubor)</SourceLink>{" "}
            <SourceLink id={cox}>(Cox a kol. 2024)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
