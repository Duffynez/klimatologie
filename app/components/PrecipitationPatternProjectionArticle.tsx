import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/rozlozeni-srazek";
const observation = "/pozorovani/srazky-a-privalove-srazky/";
const mechanism = "/mechanismy/termodynamika-a-dynamika-srazek/";
const ownData = "DATA_Projekce_Rozlozeni_Srazek_2026";
const atlas = "DOI_10_1038_s41597_022_01739_y";
const rawModels = "DATA_CMIP6_Google_Cloud_Pangeo";
const regions = "DOI_10_5194_essd_12_2959_2020";
const warmingLevels = "DOI_10_5281_zenodo_3591806";
const gpcpNew = "DOI_10_5067_MEASURES_GPCP_DATA306";
const gpcpOld = "WEB_NOAA_Precipitation_GPCP_Monthly_CDR_9894ca66";
const adler = "DOI_10_3390_atmos9040138";
const guAdler = "DOI_10_1007_s00382_022_06567_9";
const knutson = "DOI_10_1175_JCLI_D_17_0672_1";
const vicente = "DOI_10_1038_s41586_024_08576_6";
const oldenborgh = "DOI_10_1088_1748_9326_8_1_014055";
const joseph = "DOI_10_1038_s41467_026_71187_4";
const heldSoden = "DOI_10_1175_JCLI3990_1";
const pendergrass = "DOI_10_1175_JCLI_D_13_00163_1";
const samset = "DOI_10_1002_2016GL068064";
const xie = "DOI_10_1038_nclimate2689";
const byrne = "DOI_10_1175_JCLI_D_15_0369_1";
const tuel = "DOI_10_1175_JCLI_D_19_0910_1";
const bintanja = "DOI_10_1038_s41598_018_34450_3";
const trancoso = "DOI_10_1038_s41467_023_44513_3";
const tebaldi = "DOI_10_5194_esd_12_253_2021";
const holtanova = "DOI_10_3389_feart_2022_1018661";
const ritzhaupt = "DOI_10_1029_2022JD037845";
const scenarios = "DOI_10_5194_gmd_9_3461_2016";
const bellomo = "DOI_10_1038_s41467_021_24015_w";
const ipccMaps = "DOI_10_5285_1b91153925dd474387bb696d59adbd15";
const lehner = "DOI_10_5194_esd_11_491_2020";

const files = {
  oblasti: ["oblasti-modely.csv", "oblasti.py"],
  mapy: ["mapy.csv.gz", "mapy.py"],
  cesko: ["cesko-modely.csv", "mapy.py"],
  trendy: ["trendy.csv", "trendy.py"],
} as const;

const dataFiles = [
  { href: `${media}/oblasti-modely.csv`, label: "Změny v oblastech podle modelů" },
  { href: `${media}/mapy.csv.gz`, label: "Hodnoty map" },
  { href: `${media}/cesko-modely.csv`, label: "Změny v okolí Česka podle modelů" },
  { href: `${media}/trendy.csv`, label: "Trendy měření a modelů" },
  { href: `${media}/oblasti.py`, label: "Výpočet změn v oblastech" },
  { href: `${media}/mapy.py`, label: "Výpočet map a hodnot pro Česko" },
  { href: `${media}/trendy.py`, label: "Výpočet trendů" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů a map" },
];

type FigureProps = { id: string; file: string; height: number; alt: string; data: keyof typeof files; children: ReactNode };

function Figure({ id, file, height, alt, data, children }: FigureProps) {
  const [table, script] = files[data];
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        { href: `${media}/${table}`, label: "data" },
        { href: `${media}/${script}`, label: "výpočet" },
        { href: `${media}/graf.py`, label: "skript" },
      ]} />
    </ArticleFigure>
  );
}

const regionRows = [
  ["Arktický oceán", "282", "+16,2", "+25,0", "+15,7 až +40,7", "+38,7", "+54,1"],
  ["Severovýchod Severní Ameriky", "575", "+9,6", "+12,4", "+7,2 až +17,6", "+18,3", "+24,1"],
  ["Severovýchodní Afrika", "659", "+6,9", "+10,4", "−4,4 až +21,5", "+18,7", "+32,6"],
  ["Rovníkový Pacifik", "1659", "+7,4", "+10,2", "+4,3 až +17,4", "+17,8", "+24,1"],
  ["Východní Sibiř", "513", "+7,3", "+9,9", "+4,9 až +17,1", "+15,3", "+19,6"],
  ["Severní Evropa", "819", "+6,1", "+7,8", "+3,2 až +14,0", "+10,7", "+14,7"],
  ["Jižní Asie", "931", "+2,7", "+4,7", "−3,4 až +17,9", "+11,2", "+19,4"],
  ["Západní a střední Evropa", "721", "+3,5", "+3,3", "−2,2 až +10,7", "+3,6", "+2,7"],
  ["Celá Země", "1067", "+1,8", "+2,5", "+1,3 až +3,7", "+4,2", "+5,8"],
  ["Východní Asie", "1339", "−2,4", "−0,6", "−5,6 až +4,4", "+2,1", "+4,0"],
  ["Východní Austrálie", "796", "−3,4", "−2,3", "−13,8 až +12,0", "−0,8", "−3,2"],
  ["Západ jižní Afriky", "837", "−3,9", "−5,5", "−14,4 až +4,8", "−7,0", "−11,2"],
  ["Sever Jižní Ameriky", "1816", "−4,7", "−6,3", "−16,3 až +4,5", "−9,1", "−13,9"],
  ["Karibik", "888", "−4,9", "−6,8", "−14,9 až +1,2", "−13,1", "−17,2"],
  ["Jihozápad Jižní Ameriky", "953", "−6,5", "−8,1", "−17,1 až −2,9", "−10,9", "−13,6"],
  ["Středomoří", "456", "−6,5", "−9,5", "−16,2 až +0,7", "−13,1", "−17,5"],
];

function RegionTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={`${styles.table} ${styles.studyTable}`}>
        <caption>Medián změny ročních srážek v procentech oproti letům 1850–1900 v modelech CMIP6. Výchozí úhrn je medián 34 modelů, nikoli měření.</caption>
        <thead>
          <tr>
            <th scope="col">Oblast</th>
            <th scope="col">Výchozí úhrn v modelech (mm za rok)</th>
            <th scope="col">1,5 °C</th>
            <th scope="col">2 °C</th>
            <th scope="col">Prostředních 90 % výpočtů při 2 °C</th>
            <th scope="col">3 °C</th>
            <th scope="col">4 °C</th>
          </tr>
        </thead>
        <tbody>
          {regionRows.map(([name, ...values]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              {values.map((value, index) => <td key={index}>{value}</td>)}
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
      <caption>Výsledky prací, které se liší územím, výchozím obdobím, scénářem nebo definicí shody</caption>
      <thead>
        <tr>
          <th scope="col">Práce a nástroj</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Veličina a území</th>
          <th scope="col">Výchozí období</th>
          <th scope="col">Podmínka a období</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Vlastní výpočet webu<small>33 modelů CMIP6, 102 výpočtů</small></th>
          <td>Růst 38 %, pokles 11 %</td>
          <td>Podíl povrchu Země, kde se na směru změny ročních srážek shodne aspoň 80 % výpočtů</td>
          <td>1850–1900</td>
          <td>Oteplení o 2 °C, všechny scénáře</td>
          <td>Podíl plochy, rozpětí se neuvádí</td>
        </tr>
        <tr>
          <th scope="row">Trancoso a kol. 2024<small>146 výpočtů modelů CMIP5 a CMIP6</small></th>
          <td>Růst 34,7 % a 54,6 %, pokles 3,3 % a 11 % obyvatel</td>
          <td>Podíl obyvatel světa v místech, kde nadpoloviční většina výpočtů ukazuje průkazný trend stejného směru</td>
          <td>Trend od roku 1980</td>
          <td>Střední a velmi vysoké emise, roky 1980–2099</td>
          <td>Podíl obyvatel, rozpětí se neuvádí</td>
        </tr>
        <tr>
          <th scope="row">Tebaldi a kol. 2021<small>33 až 39 modelů CMIP6</small></th>
          <td>+4,2 až +4,9 % a +7,3 %</td>
          <td>Roční srážky, průměr celé Země</td>
          <td>1995–2014</td>
          <td>Střední až vysoké emise a velmi vysoké emise, roky 2081–2100</td>
          <td>První údaj je rozdíl mezi průměry dvou scénářů, rozptyl modelů uvádí tabulka A4 studie</td>
        </tr>
        <tr>
          <th scope="row">Holtanová a kol. 2022<small>47 modelů CMIP5 a 57 modelů CMIP6</small></th>
          <td>Medián kolem +5 %</td>
          <td>Roční srážky, území Česka</td>
          <td>1961–1990</td>
          <td>Střední a velmi vysoké emise, roky 2070–2099</td>
          <td>Tři čtvrtiny modelů ukazují růst</td>
        </tr>
        <tr>
          <th scope="row">Ritzhaupt a Maraun 2023<small>6 souborů modelů od CMIP3 po EURO-CORDEX</small></th>
          <td>Sever Evropy vlhčí, jih sušší ve všech souborech, čísla jen v obrázcích</td>
          <td>Sezonní srážky, osm evropských oblastí</td>
          <td>Podle souboru, nejčastěji 1971–2000</td>
          <td>Velmi vysoké emise (RCP8.5, SSP5-8.5), u dvou starších souborů scénář A1B, změna na 1 °C evropského oteplení</td>
          <td>Shoda aspoň 80 % modelů na směru, u jednoho souboru 75 %</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function PrecipitationPatternProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Srážek přibude hlavně v Arktidě, na severu Evropy, Asie a Ameriky a kolem rovníku v Tichém oceánu. Ubude
          jich ve Středomoří, v Karibiku, v Chile a na jihozápadě Afriky. Když se Země oteplí o 2 °C oproti letům
          1850–1900, naroste roční úhrn nad Arktickým oceánem v mediánu klimatických modelů o 25 %, přičemž prostředních 90 % výpočtů (5. až 95. percentil) leží mezi +16 a +41 %. Ve Středomoří klesne o 9,5 %, s rozpětím −16 až +1 % <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={atlas}>(data modelů: Iturbide a kol. 2022)</SourceLink>.
        </p>
        <p>
          Jedno číslo pro celou Zemi by tento obraz zakrylo. Celosvětový úhrn vzroste při stejném oteplení jen
          asi o 2,5 %. Tento malý přírůstek se skládá z velkých změn, které mají v různých částech světa opačný směr.
          Aspoň čtyři pětiny výpočtů se shodnou na růstu na 38 % zemského povrchu a na poklesu na 11 %. Na zbylé
          polovině povrchu, kam patří i velká část tropické pevniny, se modely na směru změny neshodnou{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={rawModels}>(data modelů CMIP6)</SourceLink>.
        </p>
        <p>
          Výklad začíná u toho, kolik srážek dnes padá a co o jejich změně říkají měření. Potom vysvětlí, proč
          oteplení někde přidává a jinde ubírá, jak se mapa budoucích srážek počítá a co na ní vychází. Samostatně se
          zastaví u Česka. Závěrečné oddíly zkoušejí modely proti družicím a srážkoměrům a ukazují, kterým částem mapy
          se dá věřit víc a kterým méně.
        </p>

        <h2 id="vychozi-stav">Celosvětový úhrn se dosud změnil málo, jednotlivé oblasti výrazně</h2>
        <p>
          Na každý metr čtvereční Země spadne za rok v průměru asi 980 litrů vody. Meteorologové to vyjadřují jako
          980 milimetrů, protože jeden litr rozlitý na metr čtvereční vytvoří vrstvu vysokou jeden milimetr. Do
          úhrnu patří déšť i roztátý sníh. Hodnota pochází ze světové databáze srážek GPCP, která od roku 1979 spojuje
          srážkoměry na pevnině s družicovými odhady nad oceánem. Jak taková mapa vzniká, popisuje{" "}
          <a className="text-link" href={`${observation}#prostorove-zpracovani`}>oddíl o převodu stanic do mapy</a>.{" "}
          <SourceLink id={adler}>(Adler a kol. 2018, tabulka 1, denní průměr 2,69 mm přepočtený na rok)</SourceLink>
        </p>
        <p>
          Celosvětový průměr se za dobu družicových měření změnil jen málo, zatímco jednotlivé oblasti se měnily
          výrazně. Na mapě let 1979–2020 leží vedle sebe místa s velkým přírůstkem a místa s velkým úbytkem. Již
          dosavadní měření tak ukazují, že otázka „kde“ je u srážek důležitější než otázka „kolik celkem“{" "}
          <SourceLink id={guAdler}>(Gu a Adler 2023)</SourceLink>.
        </p>
        <p>
          Nejdelší srovnání s modely vychází ze srážkoměrů na pevnině v letech 1901–2010. Změnu, kterou nelze
          vysvětlit přirozeným kolísáním a která má stejný směr jako ve výpočtech s vlivem člověka, našli Knutson
          a Zeng na necelé třetině zkoumané plochy. Na 20 % plochy srážek přibylo, například na severu a východě
          Evropy a ve středu a na severu Spojených států. Na 9 % ubylo, například v části Středomoří, v severní
          tropické Africe a na jihozápadě Austrálie{" "}
          <SourceLink id={knutson}>(Knutson a Zeng 2018, oddíly 3 a 5)</SourceLink>.
        </p>
        <p>
          Středomoří zároveň ukazuje, jak opatrně je třeba s trendy zacházet. Rozbor více než 23 tisíc stanic
          z 27 zemí nenašel za roky 1871–2020 v oblasti jako celku dlouhodobý pokles. Srážky tam v jednotlivých
          desetiletích silně kolísají, a výsledek proto závisí na tom, kdy se začne měřit. Autoři přesto při vysokých
          emisích pokles do budoucna očekávají a dosavadní kolísání podle nich leží v rozpětí modelů{" "}
          <SourceLink id={vicente}>(Vicente-Serrano a kol. 2025)</SourceLink>.
        </p>
        <p>
          Změny v celém článku vyjadřujeme v procentech ročního úhrnu z let 1850–1900. Toto období používáme proto, že
          předchází většině oteplení způsobeného člověkem. Světová měření srážek z něj neexistují, a výchozí hodnotu
          proto bereme z výpočtu téhož modelu, jehož budoucí změnu zjišťujeme. Oblasti světa přebíráme z dělení, které
          zavedl Iturbide s kolegy a které používá šestá zpráva Mezivládního panelu pro změnu klimatu (IPCC){" "}
          <SourceLink id={regions}>(Iturbide a kol. 2020)</SourceLink>.
        </p>

        <h2 id="co-ridi">Páry přibývá všude, ale vítr ji roznáší nerovnoměrně</h2>
        <p>
          Teplejší vzduch pojme víc vodní páry. Její zásoba v ovzduší roste v modelech zhruba o 7,5 % na každý 1 °C
          oteplení, a to téměř po celé Zemi. Celkové množství srážek však tímto tempem růst nemůže. Při vzniku
          každé kapky se uvolní teplo a atmosféra ho musí vyzářit do vesmíru, jinak by se ohřívala a oblaky by se
          přestaly tvořit. Tento výdej energie roste pomaleji, a proto světový úhrn vzroste jen o necelá 2 %
          na 1 °C <SourceLink id={heldSoden}>(Held a Soden 2006, oddíly 2 a 3)</SourceLink>{" "}
          <SourceLink id={pendergrass}>(Pendergrassová a Hartmann 2014)</SourceLink>.
        </p>
        <p>
          Přebytečná pára však nezůstává tam, kde se vypařila. Vítr ji odnáší z míst, kde vzduch klesá a prší málo,
          do míst, kde se proudy sbíhají a stoupají. Když každý metr krychlový vzduchu veze víc páry, sílí tento
          přesun i při stejném větru. Suché subtropické oceány tak ztrácejí víc vody a vlhké pásy u rovníku
          a ve vyšších šířkách jí víc dostávají{" "}
          <SourceLink id={heldSoden}>(Held a Soden 2006, oddíl 5)</SourceLink>. Podrobněji tento děj vykládá{" "}
          <a className="text-link" href={`${mechanism}#proudeni`}>článek o termodynamice a dynamice srážek</a>.
        </p>
        <p>
          Zkratka „kde je vlhko, tam přibude, kde sucho, tam ubude“ platí nad oceánem, na pevnině ne. Pevnina se
          otepluje rychleji než moře a vlhkost k ní z moře nestačí přibývat stejným tempem. Relativní vlhkost nad ní
          proto klesá a přírůstek srážek se zmenšuje, i když jde o vlhkou krajinu. Mapa budoucích změn tedy
          není jen zesílená mapa dnešních srážek{" "}
          <SourceLink id={byrne}>(Byrne a O’Gorman 2015)</SourceLink>.
        </p>
        <p>
          V tropech rozhoduje hlavně to, která část oceánu se ohřeje nejvíc. Vzduch stoupá a prší tam, kde je voda
          teplejší než v okolí. Modely shodně počítají, že se rovníkový pás Tichého oceánu ohřeje víc než moře
          severně a jižně od něj, a proto se tam srážky zesílí. U ostatních tropických oblastí se modely
          v rozložení teploty moře i v proudění liší, a s tím se liší i jejich srážky{" "}
          <SourceLink id={xie}>(Xie a kol. 2015, s. 922)</SourceLink>.
        </p>
        <p>
          V Arktidě se sčítají dva přírůstky. Od jihu tam proudí vzduch s větší zásobou páry a další pára stoupá
          z moře, které dřív zakrýval led. Většina přidaných srážek má přitom padat jako déšť, protože se oteplí
          i vzduch, kterým sníh padá{" "}
          <SourceLink id={bintanja}>(Bintanja 2018)</SourceLink>.
        </p>
        <p>
          Středomoří ztrácí srážky kvůli změně proudění. V zimě, kdy tam naprší nejvíc, se nad ním v modelech zvyšuje tlak
          vzduchu, a to brání výstupu vlhkého vzduchu i tvorbě srážek. Autoři tuto změnu vysvětlují dvěma příčinami.
          Přetváří se proudění ve výšce několika kilometrů a zmenšuje se rozdíl mezi teplotou pevniny a chladnějšího
          moře. Právě proudění ve výšce modely počítají různě a z tohoto rozdílu pochází většina
          nejistoty o tom, jak velký pokles bude{" "}
          <SourceLink id={tuel}>(Tuel a Eltahir 2020)</SourceLink>.
        </p>
        <p>
          Na srážky působí i cesta, kterou se Země k danému oteplení dostane. Oxid uhličitý omezuje výdej tepla
          z atmosféry hned, ještě než se povrch ohřeje, a tím růst srážek brzdí. Drobné částice ze spalování, kterým
          se říká aerosoly, naopak stíní slunce a na každý stupeň ochlazení uberou víc srážek, než kolik jich
          na stupeň oteplení přidá oxid uhličitý. Když se ovzduší vyčistí,
          srážky se zčásti vrátí{" "}
          <SourceLink id={samset}>(Samset a kol. 2016)</SourceLink>.
        </p>

        <h2 id="vypocet">Mapa vzniká srovnáním výpočtů při stejném oteplení</h2>
        <p>
          Na začátku stojí emisní scénář, tedy předpoklad o tom, kolik skleníkových plynů a aerosolů lidstvo vypustí.
          Scénář není odhadem pravděpodobného vývoje. V článku pracujeme se čtyřmi: s nízkými emisemi (scénář SSP1-2.6),
          které rychle klesají, se středními (SSP2-4.5), které zůstávají do poloviny století kolem dnešní úrovně,
          s vysokými (SSP3-7.0), které dál rostou a zůstává při nich i hodně aerosolů, a s velmi vysokými (SSP5-8.5),
          při nichž spotřeba fosilních paliv prudce stoupá. Podrobněji je popisuje{" "}
          <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">přehled scénářů</a>.{" "}
          <SourceLink id={scenarios}>(O’Neill a kol. 2016)</SourceLink>
        </p>
        <p>
          Scénář vstupuje do globálního klimatického modelu. Model rozdělí Zemi na buňky široké zpravidla 100 až
          250 kilometrů a krok za krokem v nich počítá teplotu, vítr, výpar, oblaky a srážky. Rozložení srážek mu
          nikdo nepředepisuje, vychází z výpočtu pohybu vzduchu a vody. Bouřky a horské hřebeny jsou ovšem menší než
          buňka, a model je proto zachycuje jen zjednodušeně. Používáme výsledky mezinárodního porovnání klimatických modelů CMIP6, v němž desítky pracovišť počítají stejné scénáře{" "}
          <SourceLink id={rawModels}>(archiv modelů CMIP6)</SourceLink>.
        </p>
        <p>
          Modely se oteplují různě rychle, a kdybychom porovnali stejný kalendářní rok, míchali bychom dohromady různě
          teplé světy. V každém výpočtu proto hledáme prvních dvacet let, jejichž průměrná globální teplota je
          o 1,5, 2, 3 nebo 4 °C vyšší než v letech 1850–1900. Průměrné srážky těchto dvaceti let porovnáme s výchozím
          obdobím. Dvacetiletý průměr zároveň potlačí náhodné střídání suchých a vlhkých roků{" "}
          <SourceLink id={warmingLevels}>(Hauser, Engelbrecht a Fischer, metoda)</SourceLink>.
        </p>
        <Figure id="postup" file="vypocet" height={540} data="oblasti" alt="Šest kroků výpočtu: emisní scénář, globální klimatický model, nalezení dvacetiletí s oteplením o 2 °C, roční srážky ve výchozím a teplejším období, změna v procentech a souhrn přes modely. Příklad modelu CNRM-CM6-1 při středních emisích: srážky ve Středomoří klesnou z 615 na 555 mm za rok, tedy o 9,8 %.">
          Cesta od emisního scénáře k jednomu číslu. Příklad sleduje Středomoří v modelu CNRM-CM6-1 při středních
          emisích. Šestý krok ukazuje, z kolika takových čísel se skládá výsledek.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={atlas}>Iturbide a kol. 2022</SourceLink> (CC BY 4.0). Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Na jednom modelu to vypadá takto. Francouzský model CNRM-CM6-1 dosáhne při středních emisích oteplení
          o 2 °C v letech 2039–2058. Ve Středomoří v něm ve výchozím období padalo 615 mm za rok, v novém dvacetiletí
          555 mm. Rozdíl vydělíme výchozí hodnotou a dostaneme pokles o 9,8 %. Tento model jsme vybrali proto, že
          leží blízko mediánu{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Stejný postup jsme zopakovali pro každou dvojici modelu a scénáře, která oteplení dosáhne. Takové dvojici
          říkáme výpočet. Při oteplení o 2 °C jich je 108 z 34 modelů. Hlavním výsledkem je medián, tedy prostřední
          hodnota, od níž je polovina výpočtů vyšší a polovina nižší. Rozpětí uvádíme jako prostředních 90 %
          výpočtů. Ukazuje, jak se liší modely a jak se do výsledku promítá náhodné kolísání. Pravděpodobnost
          skutečného vývoje nevyjadřuje{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Mapy vznikly stejně, jen místo oblastí počítají každé místo na síti s krokem 1,5 stupně. K tomu bylo třeba
          stáhnout původní výstupy modelů. Úplné je měl veřejný archiv u 33 modelů, a mapa pro 2 °C proto stojí na
          102 výpočtech. U každého místa navíc zjišťujeme, kolik výpočtů ukazuje růst. Kde se na směru neshodnou
          aspoň čtyři pětiny, zůstává mapa šedá{" "}
          <SourceLink id={rawModels}>(archiv modelů CMIP6)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>

        <h2 id="vysledek">Při oteplení o 2 °C srážek na severu přibude, ve Středomoří ubude</h2>
        <p>
          Hlavní mapa skládá všechny výpočty dohromady. Zelená značí přírůstek, hnědá úbytek a tmavší odstín větší
          změnu. Pozornost si zaslouží hlavně rozložení barev: zelené pásy leží u obou pólů a na rovníku, hnědé
          mezi nimi.
        </p>
        <Figure id="graf" file="mapa-2c" height={327} data="mapy" alt="Mapa světa při oteplení o 2 °C. Aspoň 80 % výpočtů ukazuje růst ročních srážek na 38 % povrchu, hlavně v Arktidě, na severu Eurasie a Ameriky, na rovníku v Pacifiku, v severovýchodní Africe a kolem Antarktidy. Pokles ukazují na 11 % povrchu, hlavně ve Středomoří, v Karibiku, v Chile, na jihu Afriky, u jihozápadní Austrálie a nad subtropickými oceány. Na 51 % povrchu se výpočty na směru neshodnou.">
          Změna ročních srážek při oteplení o 2 °C v procentech oproti letům 1850–1900. Barva je medián 102 výpočtů
          33 modelů CMIP6. Šedě jsou místa, kde se na směru změny shodne méně než 80 % výpočtů. Rozpětí hodnot
          ukazuje další graf. Zobrazení Equal Earth zachovává poměry ploch.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={rawModels}>CMIP6</SourceLink> (licence Creative Commons podle modelu), pobřeží
          Natural Earth (volné dílo). Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Souvislý pás růstu pokrývá Arktidu, Sibiř, Skandinávii, Kanadu a Aljašku. Druhý leží na rovníku v Tichém
          oceánu a třetí obkružuje Antarktidu. Přibývá také v severovýchodní Africe a v části Arabského poloostrova.
          Pokles táhne od Středomoří přes Atlantik až do Karibiku. Na jižní polokouli ho najdeme v Chile, na jihu
          Afriky a u jihozápadní Austrálie{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Šedá barva neznamená, že se tam nic nezmění. Znamená, že část modelů počítá růst a jiná část pokles, nebo že
          změna je menší než náhodné kolísání mezi dvacetiletími. Taková místa tvoří polovinu povrchu a patří k nim
          Austrálie, velká část Amazonie i jihovýchodní Asie. Pro místní rozhodování je to důležitá zpráva: v těchto
          oblastech je třeba počítat s oběma směry{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h3 id="oblasti">Arktida získá nejvíc, Středomoří nejvíc ztratí</h3>
        <p>
          Průměry přes velké oblasti doplňují k mapě rozpětí. Následující graf ukazuje šestnáct oblastí
          od největšího růstu po největší pokles. Čím delší je čára, tím víc se výpočty rozcházejí. Když čára
          přechází přes nulu, aspoň některé výpočty ukazují opačný směr než medián.
        </p>
        <Figure id="oblasti-graf" file="oblasti" height={546} data="oblasti" alt="Medián změny ročních srážek při oteplení o 2 °C: Arktický oceán +25,0 %, severovýchod Severní Ameriky +12,4 %, severovýchodní Afrika +10,4 %, rovníkový Pacifik +10,2 %, východní Sibiř +9,9 %, severní Evropa +7,8 %, jižní Asie +4,7 %, západní a střední Evropa +3,3 %, celá Země +2,5 %, východní Asie −0,6 %, východní Austrálie −2,3 %, západ jižní Afriky −5,5 %, sever Jižní Ameriky −6,3 %, Karibik −6,8 %, jihozápad Jižní Ameriky −8,1 % a Středomoří −9,5 %.">
          Změna ročních srážek v oblastech IPCC při oteplení o 2 °C oproti letům 1850–1900. Svislá čárka je medián,
          sloupec prostřední dvě třetiny a tenká čára prostředních 90 % ze 108 výpočtů 34 modelů. Šedé jsou oblasti, kde se
          na směru shodne méně než 80 % výpočtů.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={atlas}>Iturbide a kol. 2022</SourceLink> (CC BY 4.0). Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Na severu je směr změny jistý. V Arktidě, na Sibiři, v severní Evropě i na severovýchodě Severní
          Ameriky ukázaly růst všechny výpočty bez výjimky. Stejně jednoznačný je pokles na jihozápadě Jižní Ameriky,
          tedy hlavně v Chile. Ve Středomoří se od mediánu směrem odchýlilo jen 7 výpočtů ze 108. Velikost změny je
          všude nejistější než její směr{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Jižní Asie a severovýchodní Afrika ukazují opačný případ. Medián je kladný a většina výpočtů s ním
          souhlasí, ale rozpětí sahá od mírného poklesu po růst kolem 20 %. Srážky tam řídí monzun a rozložení teploty
          moře, a tedy proudění, které modely počítají různě{" "}
          <SourceLink id={xie}>(Xie a kol. 2015)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Tabulka změn v šestnácti oblastech pro čtyři úrovně oteplení</summary>
          <RegionTable />
        </details>

        <h3 id="procenta">Velké procento nemusí být hodně vody</h3>
        <p>
          Procento vypovídá o změně vůči tomu, na co je krajina zvyklá. O množství vody samo nic neříká, protože
          stejné procento z pouště a z deštného pralesa jsou dvě velmi různé vrstvy vody. Další graf proto staví vedle
          sebe tutéž změnu v procentech a v milimetrech za rok.
        </p>
        <Figure id="procenta-graf" file="procenta-a-milimetry" height={422} data="oblasti" alt="Změna při oteplení o 2 °C v procentech a v milimetrech za rok: Arktický oceán +25 % a +71 mm, Sahara +17 % a +7 mm, rovníkový Pacifik +10 % a +177 mm, severní Evropa +8 % a +64 mm, jižní Asie +5 % a +43 mm, západní a střední Evropa +3 % a +24 mm, sever Jižní Ameriky −6 % a −123 mm, Karibik −7 % a −60 mm, Středomoří −10 % a −44 mm.">
          Tatáž změna vyjádřená v procentech a v milimetrech za rok. Tečka je medián, čára prostředních 90 % ze 108
          výpočtů při oteplení o 2 °C. Milimetry počítáme z výchozího úhrnu každého modelu.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={atlas}>Iturbide a kol. 2022</SourceLink> (CC BY 4.0). Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Sahara je na mapě tmavě zelená, a přesto zůstane velmi suchá. Její medián +17 % odpovídá jen 7 mm vody za rok. Na
          severu Jižní Ameriky naopak mírný pokles o 6 % znamená ztrátu 123 mm, tedy nejvíc ze srovnávaných oblastí.
          Ve Středomoří jde o 44 mm{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Změna srážek také není totéž co změna dostupné vody. Teplejší vzduch zvyšuje výpar, a půda proto může
          vysychat i tam, kde se roční úhrn nezmění. Tuto otázku řeší samostatná{" "}
          <a className="text-link" href="/projekce/sucho-a-pudni-vlhkost/">projekce sucha a půdní vlhkosti</a>.
          Ani jednotlivý prudký liják se neřídí ročním průměrem, jak ukazuje{" "}
          <a className="text-link" href="/projekce/nejdestivejsi-den/">projekce nejdeštivějšího dne v roce</a>.
        </p>

        <h3 id="urovne">Větší oteplení prohloubí stejný obrazec</h3>
        <p>
          Porovnání mapy pro 1,5 a 4 °C odpovídá na otázku, zda se s oteplením stěhují i místa, kde přibývá a ubývá.
          Kdyby se stěhovala, mapa pro 2 °C by o teplejším světě mnoho neřekla. V následující dvojici map proto sledujte, zda zelené a hnědé plochy zůstávají na svém místě.
        </p>
        <Figure id="urovne-mapa" file="mapa-4c" height={570} data="mapy" alt="Dvě mapy změny ročních srážek. Při oteplení o 1,5 °C jsou změny mírné a šedých míst bez shody je 57 % povrchu. Při oteplení o 4 °C leží oblasti růstu a poklesu na stejných místech, změny jsou podstatně větší a bez shody zůstává 39 % povrchu.">
          Změna ročních srážek při oteplení o 1,5 °C (113 výpočtů 33 modelů) a o 4 °C (34 výpočtů 20 modelů) oproti
          letům 1850–1900. Barvy mají v obou mapách stejný význam jako v hlavní mapě a šedá opět značí shodu na směru
          menší než 80 %.{" "}
          <FigureSource>Data <SourceLink id={rawModels}>CMIP6</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Obrazec zůstává na místě a jen sílí. Kde se výpočty při 2 °C shodly na růstu, shodnou se na něm téměř všude
          i při 4 °C, a nikde se shodný růst nezmění ve shodný pokles ani naopak. Změna se přitom zhruba
          zdvojnásobí. Ve Středomoří klesne medián z −9,5 na −17,5 %, nad Arktickým oceánem vzroste z +25
          na +54 % <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="urovne-graf" file="podil-plochy" height={300} data="mapy" alt="Podíl povrchu Země, na němž se aspoň 80 % výpočtů shodne na směru změny. Při 1,5 °C růst 33 %, neshoda 57 %, pokles 10 %. Při 2 °C růst 38 %, neshoda 51 %, pokles 11 %. Při 3 °C růst 42 %, neshoda 46 %, pokles 13 %. Při 4 °C růst 46 %, neshoda 39 %, pokles 15 %.">
          Podíl zemského povrchu, na němž se aspoň 80 % výpočtů shodne na růstu nebo poklesu ročních srážek. Mez 80 %
          vyjadřuje shodu mezi výpočty, šedá část tedy ukazuje rozsah neshody. Součty se mohou kvůli zaokrouhlení
          lišit o 1 %.{" "}
          <FigureSource>Data <SourceLink id={rawModels}>CMIP6</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          S oteplením zároveň ubývá míst bez jasné odpovědi. Příčina je jednoduchá: systematická změna roste, kdežto
          náhodné kolísání zůstává zhruba stejné, a tak změna z kolísání lépe vystoupí. Část rozdílu ovšem může
          jít na vrub toho, že oteplení o 4 °C dosáhlo jen dvacet modelů. Směr zůstává nejasný na 39 % povrchu, tedy
          i v tomto velmi teplém světě na rozsáhlých územích{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>

        <h3 id="scenare">O velikosti změn rozhodnou emise</h3>
        <p>
          Úroveň oteplení říká, jak se srážky změní, ale ne kdy. Ke konkrétním rokům výsledek váže scénář. Graf
          ukazuje poslední dvě desetiletí století ve čtyřech oblastech, z nichž tři patří mezi místa s jasným růstem
          a jedna mezi místa s jasným poklesem.
        </p>
        <Figure id="scenare-graf" file="scenare" height={518} data="oblasti" alt="Medián změny ročních srážek v letech 2081–2100 při nízkých, středních, vysokých a velmi vysokých emisích. Arktický oceán +29, +40, +52 a +66 %. Rovníkový Pacifik +13, +18, +24 a +29 %. Severní Evropa +8, +9, +15 a +17 %. Středomoří −7, −13, −20 a −23 %.">
          Změna ročních srážek v letech 2081–2100 oproti letům 1850–1900 podle scénáře. Svislá čárka je medián, sloupec
          prostřední dvě třetiny a tenká čára prostředních 90 % výpočtů. Každý scénář počítalo 26 až 31 modelů.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={atlas}>Iturbide a kol. 2022</SourceLink> (CC BY 4.0). Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Mezi nízkými a velmi vysokými emisemi leží ve Středomoří rozdíl mezi poklesem o 7 % a o 23 %. V ostatních
          oblastech se rozdíl mezi krajními scénáři pohybuje kolem dvojnásobku. Směr změny na scénáři nezávisí.
          Emise tedy nerozhodují o tom, kde srážek přibude, ale o tom, jak velká změna bude{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Určitý vliv má i cesta ke stejnému oteplení. Porovnali jsme proto tytéž modely při nízkých a velmi vysokých
          emisích ve chvíli, kdy dosáhnou 2 °C. Světový úhrn vzrostl ve všech patnácti více při nízkých emisích,
          v mediánu o 3,1 místo 2,5 %. Odpovídá to účinku aerosolů a oxidu uhličitého popsanému výše. Při nízkých
          emisích se ovzduší čistí rychle a oxidu uhličitého je méně. Podíl jednotlivých příčin náš výpočet
          neurčuje{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={samset}>(Samset a kol. 2016)</SourceLink>.
        </p>

        <h3 id="sezony">Roční úhrn skrývá rozdíl mezi zimou a létem</h3>
        <p>
          Dvě opačné sezonní změny se mohou v ročním součtu téměř zrušit. Pro zemědělství nebo zásobu sněhu přitom
          záleží právě na tom, kdy voda spadne. Další mapy proto oddělují prosinec až únor od června až srpna.
        </p>
        <Figure id="sezony-mapa" file="mapa-sezony" height={570} data="mapy" alt="Dvě mapy změny srážek při oteplení o 2 °C. V prosinci až únoru přibývá srážek na celém severu Eurasie a Ameriky včetně většiny Evropy a ubývá jich v pásu od Středomoří po subtropický Atlantik. V červnu až srpnu ubývá srážek ve Středomoří a západní Evropě, v Karibiku, na jihu Afriky a v části Brazílie a přibývá jich ve Skandinávii a na Sibiři méně než v zimě.">
          Změna srážek v prosinci až únoru a v červnu až srpnu při oteplení o 2 °C oproti stejným měsícům let
          1850–1900. Barva je medián 102 výpočtů 33 modelů, šedá značí shodu na směru menší než 80 %.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={rawModels}>CMIP6</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Severní Evropa získává téměř celý přírůstek v chladné části roku. V zimě tam medián dosahuje +15 %, v létě
          jen +1 %. Ve Středomoří srážek ubývá po celý rok, v létě v procentech víc, −16 % proti −7 % v zimě. Léto je tam
          ovšem suché už dnes, a proto větší množství vody chybí po zimě{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Hranice mezi vlhčím severem a sušším jihem se tedy během roku stěhuje. V zimě leží u Středozemního moře,
          v létě se posouvá na sever přes střední Evropu. Stejný posun našlo srovnání šesti různých souborů
          globálních i podrobnějších regionálních modelů{" "}
          <SourceLink id={ritzhaupt}>(Ritzhaupt a Maraun 2023, oddíl 3.1)</SourceLink>.
        </p>

        <h2 id="cesko">Česko leží na rozhraní vlhčího severu a suššího jihu</h2>
        <p>
          Právě tato pohyblivá hranice určuje výsledek pro Česko. Vybrali jsme z map deset buněk, které pokrývají
          české území a jeho nejbližší okolí, a spočítali změnu pro celý rok i pro čtyři roční období. V grafu stojí
          za to srovnat délku čar v zimě a v létě.
        </p>
        <Figure id="cesko-graf" file="cesko" height={370} data="cesko" alt="Medián změny srážek kolem Česka při oteplení o 2 °C: celý rok +4,6 %, zima +10,7 %, jaro +11,1 %, léto −3,7 %, podzim +2,5 %. Při oteplení o 3 °C: celý rok +4,3 %, zima +13,9 %, jaro +12,9 %, léto −8,7 %, podzim +1,9 %. V létě při 2 °C sahá prostředních 90 % výpočtů od −22,0 do +14,2 %.">
          Změna srážek v okolí Česka oproti letům 1850–1900. Svislá čárka je medián, sloupec prostřední dvě třetiny
          a tenká čára prostředních 90 % výpočtů. Při 2 °C jde o 102 a při 3 °C o 69 výpočtů 33 modelů.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={rawModels}>CMIP6</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Roční úhrn se kolem Česka změní málo. Při oteplení o 2 °C vychází medián +4,6 % a prostředních 90 % výpočtů
          leží mezi −1 a +13 %. Při 3 °C se medián téměř nezmění. Další oteplení tedy k ročnímu úhrnu nic
          výrazného nepřidává, protože rostoucí zimní a jarní přírůstek vyvažuje letní úbytek{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Zima a jaro mají směr jistý, léto ne. V zimě ukázalo při 2 °C růst 94 % výpočtů a medián činí +11 %. V létě
          je medián −4 %, ale výpočty se rozbíhají od poklesu o 22 % po růst o 14 %. Zda bude české léto na srážky chudší,
          proto z těchto modelů s jistotou říci nelze. Častěji v nich vychází pokles, a to tím víc, čím větší oteplení
          nastane{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Studie zaměřená přímo na Česko dospěla k podobnému obrazu. Holtanová s kolegy porovnala
          přes sto modelů CMIP5 a CMIP6 v letech 2070–2099 s obdobím 1961–1990. Medián ročních srážek vyšel v obou
          generacích kolem +5 % a růst ukázaly tři čtvrtiny modelů. Od listopadu do května přibývá srážek, zatímco při
          velmi vysokých emisích jich od června do září ubývá, nejvíc v srpnu{" "}
          <SourceLink id={holtanova}>(Holtanová a kol. 2022, obrázek 4B)</SourceLink>.
        </p>
        <p>
          Letní výsledek navíc závisí na druhu modelu. Regionální modely z mezinárodního srovnání EURO-CORDEX, které počítají Evropu v buňkách
          širokých asi 12 kilometrů, letní vysychání jihovýchodní Evropy na rozdíl od globálních modelů neukazují.
          Ve střední a východní Evropě se soubory modelů v létě rozcházejí nejvíc. Také světová srovnávací práce
          uvádí střední Evropu mezi místy, kde se modely na změně ročního úhrnu podstatně neshodnou{" "}
          <SourceLink id={ritzhaupt}>(Ritzhaupt a Maraun 2023, oddíl 3.1)</SourceLink>{" "}
          <SourceLink id={trancoso}>(Trancoso a kol. 2024)</SourceLink>.
        </p>

        <h2 id="srovnani-s-merenim">Skutečné srážky se místy měnily víc, než modely připouštějí</h2>
        <p>
          Modely lze vyzkoušet na letech, která už známe. Porovnali jsme proto trend ročních srážek 1983–2025 v téže
          databázi GPCP a v modelech. Trend udává, o kolik procent se srážky v průměru změnily za deset let. Vedle
          nejnovější verze databáze ukazujeme i starší zpracování, protože rozdíl mezi nimi napovídá, jak jisté je
          samo měření{" "}
          <SourceLink id={gpcpNew}>(GPCP V3.3)</SourceLink>{" "}
          <SourceLink id={gpcpOld}>(GPCP V2.3)</SourceLink>.
        </p>
        <Figure id="srovnani-graf" file="srovnani-s-merenim" height={512} data="trendy" alt="Trend ročních srážek 1983–2025 v procentech za deset let ve čtrnácti oblastech. Měření leží v rozpětí modelů například v Ruské Arktidě (+2,6), na východní Sibiři (+3,3), v severní Evropě (+0,2), v západní a střední Evropě (+0,6) a ve Středomoří (−0,4). Mimo rozpětí leží severovýchod Severní Ameriky (−2,3 proti +1,0 až +3,9), střední Afrika, jihovýchodní Asie (+2,8), východní Asie (+3,1) a jihozápad Jižní Ameriky (−5,0).">
          Trend ročních srážek v procentech průměru za deset let. Hnědé kosočtverce jsou měření, světlý pruh
          prostředních 90 % výpočtů 32 modelů CMIP6 a modrá čárka jejich medián. Modely počítají se skutečnými emisemi
          do roku 2014 a potom se středním scénářem.{" "}
          <FigureSource>Data{" "}
          <SourceLink id={gpcpNew}>GPCP V3.3</SourceLink>,{" "}
          <SourceLink id={gpcpOld}>GPCP V2.3</SourceLink> a{" "}
          <SourceLink id={rawModels}>CMIP6</SourceLink>. Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          V Evropě a na severu Asie měření do rozpětí modelů zapadá. Na východní Sibiři přibývalo srážek o 3,3 % za deset let,
          v Ruské Arktidě o 2,6 %. V západní a střední Evropě a ve Středomoří byl trend slabý a modely slabý trend
          také očekávaly. Středomoří tak modelům neodporuje, ale ani je zatím nepotvrzuje, protože očekávaná
          změna je menší než kolísání srážek mezi roky{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          V celkovém počtu oblastí modely dopadly hůř, než by měly. Ze 44 pevninských oblastí bez Antarktidy leží
          měření v rozpětí prostředních 90 % výpočtů u 31, ačkoli při správně širokém rozpětí bychom čekali kolem 40.
          Stejný směr jako medián má rovněž 31 oblastí. Se starším zpracováním GPCP vychází 27 a 30. Skutečné
          srážky se tedy v posledních čtyřech desetiletích měnily v některých částech světa víc, než modely
          připouštějí{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Největší neshody míří oběma směry. Na severovýchodě Severní Ameriky měření ukazuje pokles, zatímco všechny
          modely počítaly růst. Dokumentace databáze ovšem upozorňuje, že ve vysokých šířkách má
          méně podkladů a slabší družicové odhady, takže chyba může být na obou stranách. Na jihozápadě Jižní Ameriky srážek ubývalo výrazně rychleji než v modelech, ve
          stejném směru. Ve východní a jihovýchodní Asii naopak přibývalo víc{" "}
          <SourceLink id={gpcpNew}>(GPCP V3.3, dokumentace)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          V tropech má neshoda známou souvislost s teplotou moře. V letech 1979–2024 se tropické srážky měnily způsobem,
          který připomíná chladnou fázi jevu El Niño, zvanou La Niña. Modely naopak počítají změnu podobnou teplé
          fázi. Nový rozbor ukazuje, že v měřeních převládla změna proudění. Zda jde o dlouhodobé přirozené kolísání,
          nebo o chybu modelů, zatím není rozhodnuto. Růst srážek na rovníku v Tichém oceánu proto stojí
          na slabším základě, než by odpovídalo shodě modelů{" "}
          <SourceLink id={joseph}>(Joseph a kol. 2026)</SourceLink>.
        </p>
        <p>
          Starší projekce prošly podobnou zkouškou s podobným výsledkem. Generace CMIP5 používala skutečné emise jen
          do roku 2005 a další roky už počítala podle scénáře. V našem srovnání do jejího rozpětí padlo 30 ze 44 oblastí.
          Chybu modelů od chyby v předpokládaných emisích toto srovnání neodděluje. Práci, která by to u rozložení srážek
          udělala, jsme nenašli{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          K témuž závěru došly dvě nezávislé práce se srážkoměry. Van Oldenborgh s kolegy zjistil, že rozpětí modelů
          CMIP5 je pro srážkové trendy od roku 1950 příliš úzké. Knutson a Zeng našli shodu měření s modely zhruba na třech
          pětinách zkoumané pevniny a tam, kde srážek od roku 1901 přibylo průkazně, bylo skutečné zvlhčení většinou
          silnější než vypočtené. Rozpětí v tomto článku je proto rozumné chápat spíše jako dolní odhad nejistoty{" "}
          <SourceLink id={oldenborgh}>(van Oldenborgh a kol. 2013)</SourceLink>{" "}
          <SourceLink id={knutson}>(Knutson a Zeng 2018, oddíly 3 a 5)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Studie se shodují na obrazci, spor trvá o Středomoří</h2>
        <p>
          První zkouškou je srovnání dvou generací modelů. Generace CMIP5 je starší než CMIP6 a používala
          jiné scénáře. Stejným postupem jsme pro ni spočítali změny při oteplení o 2 °C. Pokud
          by obrazec závisel na podrobnostech modelů, měly by se výsledky obou generací rozejít.
        </p>
        <Figure id="generace-graf" file="generace-modelu" height={550} data="oblasti" alt="Medián změny ročních srážek při oteplení o 2 °C v modelech CMIP6 a CMIP5: Arktický oceán +25,0 a +22,1 %, severovýchod Severní Ameriky +12,4 a +11,7 %, rovníkový Pacifik +10,2 a +12,6 %, východní Sibiř +9,9 a +10,4 %, západní Afrika +7,9 a −2,6 %, severní Evropa +7,8 a +9,1 %, jižní Asie +4,7 a +3,3 %, západní a střední Evropa +3,3 a +2,7 %, západ jižní Afriky −5,5 a −5,8 %, Karibik −6,8 a −8,3 %, jihozápad Jižní Ameriky −8,1 a −7,7 %, Středomoří −9,5 a −9,9 %.">
          Změna ročních srážek při oteplení o 2 °C oproti předindustriálnímu období. Modře 108 výpočtů 34 modelů CMIP6,
          fialově 57 výpočtů 27 modelů CMIP5. Svislá čárka je medián, sloupec prostřední dvě třetiny a tenká čára
          prostředních 90 % výpočtů.{" "}
          <FigureSource>Data <SourceLink id={atlas}>Iturbide a kol. 2022</SourceLink> (CC BY 4.0). Graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Obě generace se shodují téměř všude. Ve Středomoří vychází −9,5 a −9,9 %, na východní Sibiři +9,9 a +10,4 %.
          Výjimkou je západní Afrika, kde novější modely počítají růst a starší mírný pokles, a Sahara, kde starší modely
          na rozdíl od novějších žádnou výraznou změnu neukazují. Směr změny srážek západoafrického
          monzunu proto za vyřešený nepovažujeme, i když se na něm modely CMIP6 mezi sebou většinou shodnou{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
        </p>
        <p>
          Shoda generací má ovšem omezenou váhu. Mnoho modelů CMIP6 vzniklo z modelů CMIP5 a sdílí s nimi části
          programu i zjednodušení. Podstatnější je, že stejné rozložení vyplývá z fyzikálních úvah o přenosu páry
          a že růst na severu Evropy a Asie a v části Severní Ameriky ukazují
          i měření. Také Tebaldi s kolegy našla při přímém srovnání obou generací velmi
          podobné mapy. Stejný obrazec mají i mapy v šesté zprávě IPCC, které vycházejí z modelů CMIP6, a naši
          mapu proto nepotvrzují nezávisle{" "}
          <SourceLink id={tebaldi}>(Tebaldi a kol. 2021, oddíl 3.1.2)</SourceLink>{" "}
          <SourceLink id={ipccMaps}>(IPCC 2021, obrázek SPM.5c)</SourceLink>{" "}
          <SourceLink id={heldSoden}>(Held a Soden 2006)</SourceLink>{" "}
          <SourceLink id={knutson}>(Knutson a Zeng 2018)</SourceLink>.
        </p>
        <p>
          Jiné studie docházejí ke stejným místům, ale k odlišným podílům. Trancoso s kolegy sledoval obyvatele místo
          plochy a žádal, aby průkazný trend ukázala aspoň polovina výpočtů. K růstu srážek tak dospěl pro většinu
          Asie, střední Afriku a vysoké zeměpisné šířky, k poklesu pro Středomoří, Karibik a jih Jižní Ameriky. Jeho podíly
          s našimi srovnávat přímo nelze, protože odpovídají na jinou otázku. Rozdíly shrnuje tabulka, kterou
          kvůli odlišným definicím nenahrazujeme společným grafem{" "}
          <SourceLink id={trancoso}>(Trancoso a kol. 2024)</SourceLink>.
        </p>
        <StudyTable />
        <p>
          Skutečný spor se vede o Středomoří. Modely počítají výrazný pokles, kdežto dlouhé záznamy stanic zatím trend
          nemají. Obě zjištění si neprotiřečí, pokud je dosavadní změna skrytá v kolísání, a právě tak je
          vykládají autoři staničního rozboru. Rozhodnout mohou další desetiletí měření a přesnější výpočet
          proudění ve výšce, na kterém velikost poklesu závisí. Pro odpověď tohoto článku z toho plyne, že pokles
          ve Středomoří je očekávání založené na modelech a fyzice, nikoli prodloužení už změřeného
          trendu{" "}
          <SourceLink id={vicente}>(Vicente-Serrano a kol. 2025)</SourceLink>{" "}
          <SourceLink id={tuel}>(Tuel a Eltahir 2020)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Největší část nejistoty pochází z modelů samotných. Po celé století u světového úhrnu převažují rozdíly mezi modely nad
          rozdíly mezi scénáři. V jednotlivých oblastech v nejbližším desetiletí téměř všude vítězí náhodné
          kolísání, a teprve později rozhodují rozdíly mezi modely. Nejspolehlivější je proto růst ve vysokých
          severních šířkách, který plyne hlavně z přibývající páry. Méně jisté jsou změny v tropech a v létě ve střední
          Evropě, kde záleží na proudění a bouřkách{" "}
          <SourceLink id={lehner}>(Lehner a kol. 2020, obrázek 4)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Emise.</strong> Úrovně oteplení nejistotu o budoucích emisích z výsledku vyjímají a přenášejí ji na
            otázku, kdy dané oteplení nastane. Úplně ji neodstraní, protože aerosoly a oxid uhličitý mění srážky
            i při stejné teplotě. Ve východní Asii vyšly u jedenácti z dvanácti modelů při 2 °C nižší srážky při vysokých emisích,
            kdy zůstává ovzduší znečištěné, než při nízkých <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Výběr a váha modelů.</strong> Každý model přispívá jedním během na scénář a model s více scénáři má
            větší váhu. Když dostane každý model jediný hlas, medián se ve sledovaných oblastech posune nejvýš o jeden procentní bod, ve Středomoří z −9,5 na −9,6 %. Některé modely jsou si blízce příbuzné, a skutečný počet
            nezávislých výpočtů je proto menší než 34{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Úroveň 4 °C.</strong> Tohoto oteplení dosáhlo do roku 2100 jen 20 modelů, hlavně těch, které na
            skleníkové plyny reagují silněji. Mapa pro 4 °C tak vychází z jiného výběru než mapa pro 2 °C{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Mez shody.</strong> Podíl šedé plochy závisí na tom, že požadujeme shodu 80 % výpočtů. Je to dohoda,
            ne vlastnost přírody. Při nižší mezi by barevných míst přibylo a jejich směr by byl méně
            spolehlivý{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Rozlišení.</strong> Buňka mapy je větší než většina pohoří a údolí. Návětrné a závětrné svahy se
            mohou měnit různě a mapa to neukáže. Pro Česko jde o průměr deseti buněk, které zasahují i za
            hranice. Rozdíl mezi Čechami a Moravou ani mezi horami a nížinou z ní vyčíst nelze{" "}
            <SourceLink id={rawModels}>(archiv modelů CMIP6)</SourceLink>.
          </p>
          <p>
            <strong>Výchozí úhrn.</strong> Modely mají vlastní průměrné srážky, které se od skutečných liší. V Česku
            globální modely úhrny v chladné polovině roku nadhodnocují. Procentní změna je na této chybě závislá
            méně než změna v milimetrech, a proto ji používáme jako hlavní údaj{" "}
            <SourceLink id={holtanova}>(Holtanová a kol. 2022, obrázek 2)</SourceLink>.
          </p>
          <p>
            <strong>Měření.</strong> Databáze GPCP stojí nad oceánem jen na družicích a ty se během let střídaly. Obě
            verze se proto v některých oblastech liší víc, než činí sám trend. Z tohoto důvodu porovnáváme jen pevninu bez
            Antarktidy. Období 43 let je navíc krátké a trend v něm může ovlivnit několik mimořádných let{" "}
            <SourceLink id={gpcpNew}>(GPCP V3.3)</SourceLink>{" "}
            <SourceLink id={adler}>(Adler a kol. 2018)</SourceLink>.
          </p>
          <p>
            <strong>Děje mimo modely.</strong> Modely CMIP6 nezahrnují přítok vody z tajících ledovců Grónska, který může zeslabit
            proudění Atlantiku. Modely, v nichž toto proudění slábne víc, posouvají tropický srážkový pás k jihu.
            Děj samotný popisuje{" "}
            <a className="text-link" href="/projekce/atlanticka-cirkulace/">projekce atlantické cirkulace</a>.{" "}
            <SourceLink id={bellomo}>(Bellomo a kol. 2021)</SourceLink>
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Z následujících souborů lze zopakovat výpočet změn v oblastech, mapy, srovnání s měřením i všechny grafy článku.</p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Při globálním oteplení o 2 °C oproti letům 1850–1900 srážek přibude hlavně v Arktidě, na severu Evropy, Asie
            a Ameriky a na rovníku v Tichém oceánu. Ubude jich ve Středomoří, v Karibiku, v Chile a na jihozápadě Afriky.
            Nad Arktickým oceánem činí medián modelů CMIP6 +25 % (prostředních 90 % výpočtů +16 až +41 %), ve Středomoří −9,5 % (−16
            až +1 %){" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
          </p>
          <p>
            Na směru změny se aspoň čtyři pětiny výpočtů shodnou na polovině zemského povrchu. Větší oteplení obrazec
            nepřesouvá, ale zesiluje: mezi 2 a 4 °C se změny zhruba zdvojnásobí. Kam až dojdou, rozhodnou emise{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>.
          </p>
          <p>
            Příčinou růstu je hlavně větší zásoba vodní páry, kterou vítr odnáší ze suchých oblastí do vlhkých. O tom,
            kde naprší méně, rozhodují změny proudění, a ty modely počítají hůř než vlhkost{" "}
            <SourceLink id={heldSoden}>(Held a Soden 2006)</SourceLink>{" "}
            <SourceLink id={tuel}>(Tuel a Eltahir 2020)</SourceLink>.
          </p>
          <p>
            Česko leží na rozhraní. Roční úhrn se při 2 °C zvýší v mediánu asi o 5 %, víc srážek přinese zima a jaro.
            Letních srážek spíše ubude, ale výpočty se na tom neshodnou{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
            <SourceLink id={holtanova}>(Holtanová a kol. 2022)</SourceLink>.
          </p>
          <p>
            Měření z let 1983–2025 leží v rozpětí modelů ve 31 ze 44 pevninských oblastí. Modely tedy vystihují hlavní
            rysy, zejména růst na severu Asie, ale skutečné místní změny umějí být větší, než připouštějí. Pokles ve Středomoří
            se v dlouhých záznamech stanic zatím neprojevil{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
            <SourceLink id={vicente}>(Vicente-Serrano a kol. 2025)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
