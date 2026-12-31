import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/permafrost-a-stavby";
const survey = "DOC_Peirce_2023_Point_Lay";
const jones = "DOI_10_1088_2752_664X_adf1ac";
const jonesData = "DOI_10_18739_A2Z892H2J";
const villages = "DOI_10_3390_jmse10030422";
const permafrostMap = "DOI_10_1016_j_earscirev_2019_04_023";
const cities = "DOI_10_24057_2071_9388_2012_5_3_104_119";
const digest = "DOC_Shiklomanov_2020_RAD_261";
const satellites = "DOI_10_1080_01431161_2026_2672066";
const svalbardData = "DOI_10_5281_zenodo_18154592";
const frenchAlps = "DOC_Duvillard_EGU2019_5979";
const schilthorn = "DOI_10_5194_tc_19_4277_2025";
const people = "DOI_10_1007_s11111_020_00370_6";
const ventilation = "DOI_10_1016_j_accre_2023_03_004";
const thermosyphons = "DOC_Zarling_1990_CPC5";
const snowFence = "DOI_10_1657_Hinkel_Hurd_2006";
const codes = "DOI_10_1007_s13280_023_01866_9";
const review = "DOI_10_1038_s43017_021_00247_8";
const globalWarming = "DOI_10_1038_s41467_018_08240_4";
const boreholes = "DOI_10_1088_1748_9326_ac8ec2";
const permafrostArea = "DOI_10_1088_1748_9326_ab926f";
const hazard = "DOI_10_1038_s41467_018_07557_4";
const arcticCosts = "DOI_10_1088_1748_9326_acab18";
const russianCosts = "DOI_10_1088_1748_9326_aaf5e6";
const buildingStock = "DOI_10_1029_2026EF008578";
const buildingData = "DOI_10_5281_zenodo_19079032";
const own = "DATA_Dusledky_Permafrost_Stavby_2026";

function Figure({ id, file, height, alt, ownCalculation = false, children }: {
  id: string;
  file: string;
  height: number;
  alt: string;
  ownCalculation?: boolean;
  children: ReactNode;
}) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children} Graf sestavila Klimatologie.eu, CC BY 4.0.{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data s původem hodnot (JSON)</a>
        {ownCalculation && (
          <>
            {" · "}<a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout vlastní výpočty (JSON)</a>
            {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtů (Python)</a>
          </>
        )}
        {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
      </figcaption>
    </figure>
  );
}

function Contents() {
  return (
    <details className="method-details">
      <summary>Obsah článku</summary>
      <nav aria-label="Části článku">
        <ul>
          <li>
            <a href="#point-lay">Point Lay na Aljašce</a>
            <ul>
              <li><a href="#prohlidka-domu">Prohlídka 54 domů</a></li>
              <li><a href="#mapa-propadu">Mapa propadů</a></li>
              <li><a href="#vzdalenost-od-domu">Vzdálenost od domů</a></li>
              <li><a href="#sousedni-obce">Sousední obce</a></li>
            </ul>
          </li>
          <li><a href="#cesko">Česko</a></li>
          <li>
            <a href="#cesta">Proč se dům nakloní</a>
            <ul>
              <li><a href="#led-v-pude">Led v půdě</a></li>
              <li><a href="#piloty">Piloty v teplejší půdě</a></li>
            </ul>
          </li>
          <li>
            <a href="#dopady">Co se poškodí a koho to zasáhne</a>
            <ul>
              <li><a href="#bydleni">Bydlení</a></li>
              <li><a href="#potrubi">Voda a kanalizace</a></li>
              <li><a href="#silnice-a-letiste">Silnice a letiště</a></li>
              <li><a href="#zasazeni-lide">Zasažení lidé</a></li>
            </ul>
          </li>
          <li>
            <a href="#evropa-a-svet">Evropa a svět</a>
            <ul>
              <li><a href="#spicberky">Špicberky a další arktická sídla</a></li>
              <li><a href="#alpy">Alpy</a></li>
              <li><a href="#ruska-mesta">Ruská města</a></li>
              <li><a href="#srovnani">Srovnání záznamů</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Co rozhoduje a co stavbu ochrání</a>
            <ul>
              <li><a href="#teplo-ve-meste">Teplo a sníh ve městě</a></li>
              <li><a href="#vetrany-prostor">Vzduch pod domem</a></li>
              <li><a href="#chladici-trubky">Chladicí trubky</a></li>
              <li><a href="#udrzba">Údržba a měření</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Vývoj v čase</a></li>
          <li><a href="#prehledove-studie">Přehledové studie a jejich rozpory</a></li>
          <li>
            <a href="#podil-oteplovani">Podíl oteplování</a>
            <ul>
              <li><a href="#teplota-permafrostu">Teplota permafrostu</a></li>
              <li><a href="#vzduch-v-sidlech">Vzduch v sídlech</a></li>
              <li><a href="#konec-retezce">Chybějící krok k domům</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyhled">Výhled do poloviny století</a>
            <ul>
              <li><a href="#skody-na-budovach">Škody na budovách</a></li>
              <li><a href="#srovnani-odhadu">Srovnání odhadů</a></li>
            </ul>
          </li>
          <li><a href="#nejistoty">Nejistoty</a></li>
          <li><a href="#shrnuti">Shrnutí</a></li>
        </ul>
      </nav>
    </details>
  );
}

function RecordsTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="srovnani-podklad">
          <caption>Poškození staveb podle toho, co záznam počítá</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Co se počítá</th>
              <th scope="col">S čím se srovnává</th>
              <th scope="col">Výsledek</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Point Lay, duben 2022</th><td>domy s potížemi kvůli permafrostu</td><td>54 prohlédnutých domů ze 73</td><td>94 %, závažné potíže 74 % <SourceLink id={survey}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Čtyři obce na severu Aljašky, 2021–2022</th><td>lidé, kteří viděli poškozené domy</td><td>všichni dotázaní</td><td>66 %, v obcích 56 až 72 % <SourceLink id={villages}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Ruská města, souhrn z roku 2012</th><td>budovy s deformacemi</td><td>budovy ve městě</td><td>22 % v Tiksi, 40 % ve Vorkutě, 55 % v Dudince <SourceLink id={cities}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Longyearbyen, 2017–2024</th><td>body na stavbách, které klesají</td><td>všechny měřené body na stavbách</td><td>42 %, stabilních 28 % <SourceLink id={satellites}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Francouzské Alpy, tři desetiletí</th><td>prvky staveb s opakovanou poruchou</td><td>asi 1 000 prvků na permafrostu</td><td>24 prvků, tedy asi 2 % <SourceLink id={frenchAlps}>(zdroj)</SourceLink></td></tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Řádky počítají různé věci a podle velikosti je seřadit nelze. Rozmezí spolehlivosti žádný z těchto
        záznamů neuvádí. Klesající bod na stavbě ještě neznamená poruchu a obyvatel, který viděl poškozený dům,
        nemusí v takovém domě bydlet.
      </figcaption>
    </figure>
  );
}

function OutlookTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="odhady-podklad">
          <caption>Čtyři odhady pro polovinu století</caption>
          <thead>
            <tr>
              <th scope="col">Studie a území</th>
              <th scope="col">Co se počítá</th>
              <th scope="col">Scénář a období</th>
              <th scope="col">Výsledek a rozpětí</th>
              <th scope="col">Peníze</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Hjort 2018, celá Arktida</th><td>stavby tam, kde roztaje svrchní permafrost</td><td>střední emise (RCP4.5), 2041–2060 proti 2000–2014</td><td>69 % (48–87 %) <SourceLink id={hazard}>(zdroj)</SourceLink></td><td>nepočítá</td></tr>
            <tr><th scope="row">Streletskiy 2019, Rusko</th><td>obytné budovy, jejichž základy ztratí polovinu únosnosti</td><td>velmi vysoké emise (RCP8.5), 2050–2059 proti 2006–2015</td><td>54 % (30–95 %) <SourceLink id={russianCosts}>(zdroj)</SourceLink></td><td>21 mld. (9–51) dolarů, cenovou úroveň studie neuvádí</td></tr>
            <tr><th scope="row">Streletskiy 2023, Arktida</th><td>plocha budov nad mezí bezpečnosti</td><td>střední a velmi vysoké emise (SSP2-4.5, SSP5-8.5), 2055–2064 proti 2015–2024</td><td>11 % (10–15 %) a 17 % (14–18 %) <SourceLink id={arcticCosts}>(zdroj)</SourceLink></td><td>64 mld. (54–81) a 93 mld. (77–104), dolary roku 2020</td></tr>
            <tr><th scope="row">Manos 2026, Aljaška, Kanada a Rusko</th><td>podlahová plocha budov nad mezí bezpečnosti</td><td>stejné scénáře i období jako předchozí řádek</td><td>v průměru 15 % a 31 % <SourceLink id={own}>(vlastní výpočet)</SourceLink></td><td>76 mld. (3–260) a 261 mld. (17–379), dolary roku 2024 <SourceLink id={buildingStock}>(zdroj)</SourceLink></td></tr>
          </tbody>
        </table>
      </div>
      <figcaption id="odhady-podklad">
        Rozpětí u prvních tří řádků ukazuje rozdíly mezi výpočty podle různých modelů, u posledního 5. až 95.
        percentil 1 200 opakování. Částky mají různou cenovou úroveň a zahrnují jiné budovy, proto je mezi řádky
        porovnávat nelze. Starší scénáře RCP a novější SSP se stejným číslem se liší průběhem emisí.
      </figcaption>
    </figure>
  );
}

export function PermafrostBuildingsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          V aljašské obci Point Lay prohlédli v dubnu 2022 výzkumníci s místními pomocníky 54 ze 73 obytných domů. U 51 z nich našli potíže způsobené změnami zmrzlé půdy, většinou závažné. Domy stojí na sloupech, které drží v zemi led, a ten taje. Letecké snímky ukazují, kde se to děje nejvíc: do deseti metrů od silnic a domů se do roku 2019 propadlo 36 % povrchu, padesát až sto metrů od nich 9 %. Než obec vznikla, byl podíl na obou místech podobný a nízký. <SourceLink id={survey}>(Peirce 2023)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet z map Jones 2025)</SourceLink>
        </p>
        <p>
          Podobné poruchy mají domy, silnice, potrubí i letiště v celé Arktidě a na některých horách. Ve starších
          průzkumech ruských měst měla deformace pětina až tři pětiny budov, ve francouzských Alpách se opakovaně
          poškodila asi dvě procenta sledovaných prvků. O velikosti škody rozhoduje množství ledu v půdě a to,
          zda stavba půdu pod sebou chladí, nebo ohřívá. Lidský vliv na oteplování zmrzlé půdy je prokázaný. Kolik
          poškozených domů na něj připadá, zatím nikdo nespočítal.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>{" "}
          <SourceLink id={frenchAlps}>(Duvillard a kol. 2019)</SourceLink>{" "}
          <SourceLink id={boreholes}>(Gudmundsson a kol. 2022)</SourceLink>
        </p>
        <p>
          Začneme v Point Lay, kde se podařilo spojit prohlídku domů s mapou propadů. Potom vysvětlíme, proč se
          dům na tající půdě nakloní, a projdeme záznamy ze Špicberků, Alp a ruských měst. Druhá polovina článku
          ukazuje, co škodě prokazatelně brání, jak se poruchy vyvíjely, kde končí doložená stopa lidského vlivu a
          jaké škody hrozí v polovině století.
        </p>

        <Contents />

        <h2 id="point-lay">Point Lay na Aljašce</h2>
        <p>
          Půda, která zůstává zmrzlá nejméně dva roky po sobě, se nazývá permafrost. Každé léto z ní rozmrzne jen
          svrchní část, takzvaná aktivní vrstva, a v zimě zase zmrzne. V Point Lay na severozápadním pobřeží
          Aljašky je tato vrstva silná v průměru asi půl metru. Obec má kolem 330 obyvatel a na dnešním místě
          většina jejích domů vznikla v letech 1974 až 1985.{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>

        <h3 id="prohlidka-domu">Prohlídka 54 domů</h3>
        <p>
          Téměř žádný prohlédnutý dům nebyl v pořádku. Tři aljašská a federální výzkumná pracoviště vyslala na týden
          sedm lidí, kteří se třemi místními obcházeli domy, fotografovali je a ptali se obyvatel. Jako závažnou
          zapsali každou potíž, která ohrožuje stabilitu základů. Dobrý stav celého domu uvedlo jen 6 % majitelů
          a správců, větší opravu podle nich potřebovalo 64 % budov. <SourceLink id={survey}>(Peirce 2023)</SourceLink>
        </p>
        <Figure
          id="graf-prehled-domu"
          file="prehled-domu"
          height={478}
          alt="Z 54 prohlédnutých domů mělo 40 závažné a 11 menší potíže související s permafrostem, tři byly bez nich. Ze 48 bytů se 79 % ve větru hýbe, 77 % má vadná okna, 73 % nedovírající dveře, 60 % plíseň, 50 % praskliny, 50 % zamrzající potrubí a 25 % prasklou kanalizaci."
        >
          Čtverce ukazují počet prohlédnutých domů, dům na stabilní půdě by takovou potíž neměl a čtverec by byl
          bílý. Sloupce říkají, v jakém podílu ze 48 bytů obyvatelé danou závadu popsali. Jeden byt může mít
          několik závad, proto součet přesahuje 100 %. Jde o záznamy z prohlídky a rozhovorů, nikoli o odhad.
          Zdroj: <SourceLink id={survey}>Peirce 2023</SourceLink>, s. 16 a tabulka 8.
        </Figure>
        <p>
          Závady do sebe zapadají. Když jeden roh domu klesne víc než druhý, rám se zkřiví, dveře a okna přestanou
          dovírat a dovnitř se dostane vlhko a mráz. Ne každá položka v grafu ale musí pocházet z půdy, protože stáří domu ani odloženou opravu průzkum od pohybu základů neoddělil. Devatenáct obytných budov nikdo
          neprohlédl a zpráva neříká proč, takže podíl poškozených domů v celé obci přesně známý není.{" "}
          <SourceLink id={survey}>(Peirce 2023)</SourceLink>
        </p>

        <h3 id="mapa-propadu">Mapa propadů</h3>
        <p>
          Propadlá místa leží hlavně mezi domy. Pod Point Lay se v půdě ukrývají ledové klíny, svislé žíly ledu,
          které za tisíce let narostly v mrazových puklinách. Když vrchol klínu roztaje, povrch nad ním klesne a
          vznikne příkop nebo tůň. Benjamin Jones s kolegy je zakreslil z leteckých snímků z let 1949 a 1974, tedy
          z doby před stavbou obce, a znovu ze snímku pořízeného v srpnu 2019 s rozlišením deset centimetrů.{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>
        <Figure
          id="mapa-point-lay"
          file="mapa-point-lay"
          height={707}
          ownCalculation
          alt="Dvě mapy téhož území. V roce 1974 jsou propady drobné a rozptýlené a zabírají 1,5 hektaru. V roce 2019 zabírají 4,6 hektaru a tvoří hustou síť příkopů mezi silnicemi a domy, zatímco severně od obce zůstávají drobné."
        >
          Červeně jsou propady nad ledovými klíny, šedě silnice, štěrkové násypy a budovy, které do daného roku
          vznikly. Obě mapy mají stejné měřítko a zachycují stejné území. Východní část obce autoři na propady
          nemapovali, protože leží mimo sledovanou vyvýšeninu s největším množstvím ledu. Zdroj: data{" "}
          <SourceLink id={jonesData}>Jones 2025</SourceLink>, CC0.
        </Figure>
        <p>
          Autoři mapy porovnali vždy celé bloky domů s nezastavěnými bloky stejného tvaru. V nejstarších blocích
          postihlo tání do roku 2019 přes 60 % jejich plochy, v nezastavěných méně než 10 %. Pod některými domy
          klesl povrch téměř o dva metry a jejich sloupy drží v zemi už méně než metrem své délky.{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>

        <h3 id="vzdalenost-od-domu">Vzdálenost od domů</h3>
        <p>
          Stejný vztah vyjde i bez předem zvolených bloků. Z veřejných map jsme změřili, jak velká část povrchu se
          propadla v různé vzdálenosti od okraje silnic, násypů a budov. Postup si může čtenář zopakovat: stačí
          stáhnout obě vrstvy, kolem zástavby vytvořit pásy a v každém vydělit plochu propadů plochou pásu.{" "}
          <SourceLink id={jonesData}>(Jones 2025, data)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-vzdalenost"
          file="vzdalenost"
          height={396}
          ownCalculation
          alt="Podíl propadlé plochy v letech 1974 a 2019. Do 10 metrů od zástavby 5 a 36 %, 10 až 20 metrů 6 a 27 %, 20 až 30 metrů 8 a 19 %, 30 až 50 metrů 6 a 12 %, 50 až 100 metrů 6 a 9 %, nad 100 metrů 6 a 11 %."
        >
          Šedý sloupec ukazuje stav v roce 1974, kdy dnešní obec ještě nestála a pásy jen označují budoucí vzdálenost
          od ní. Červený sloupec ukazuje rok 2019. Silnice a budovy samotné do plochy pásů nepočítáme. Hodnoty
          pocházejí z jedné mapy a rozpětí nemají. Zdroj: vlastní výpočet z dat{" "}
          <SourceLink id={jonesData}>Jones 2025</SourceLink>, CC0.
        </Figure>
        <p>
          Dál než padesát metrů od zástavby se propadlá plocha od roku 1974 zvětšila z necelých 6 % na 9 až 11 %.
          Na této části změny se mohlo podílet oteplování, přirozený vývoj krajiny i staré narušení povrchu z doby vojenského skladu. Do deseti metrů od silnic a domů ale vzrostla víc než sedmkrát. Teplejší léta působila všude stejně, takže velký rozdíl mezi pásy musely přidat stavby a to, co se kolem nich děje se sněhem a vodou. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>

        <h3 id="sousedni-obce">Sousední obce</h3>
        <p>
          Point Lay není na severu Aljašky výjimkou. V dotazníku z přelomu let 2021 a 2022 viděly domy poškozené
          táním dvě třetiny ze 126 až 153 lidí, kteří odpověděli. Nejčastěji to uváděli v Kaktoviku (72 %), nejméně
          často právě v Point Lay (56 %). Pořadí obcí ale mnoho neznamená, protože se průzkumu účastnili
          dobrovolníci a v jedné z obcí jen dvanáct lidí. <SourceLink id={villages}>(Liew a kol. 2022)</SourceLink>
        </p>
        <p>
          Poškozené domy se většinou neopravují. Z lidí, kteří poškození viděli, jich 69 % řeklo, že žádnou opravu
          nezaznamenali. Jako nejčastější závadu popisovali prasklé stěny, jako druhou naklonění celého domu.{" "}
          <SourceLink id={villages}>(Liew a kol. 2022)</SourceLink>
        </p>

        <h2 id="cesko">Česko</h2>
        <p>
          Český případ v článku chybí, protože u nás žádná obec na permafrostu nestojí. Mapa severní polokoule
          s krokem jednoho kilometru spojila družicové měření teploty povrchu s údaji o sněhu a rostlinách. V
          Karpatech podle ní permafrost začíná až kolem 2 000 metrů nad mořem, v Tatrách měření zachytila
          ojedinělé skvrny od 1 900 metrů. Sněžka měří 1 603 metrů. Otevřenou studii o škodách na českých
          stavbách kvůli tání permafrostu jsme nenašli. <SourceLink id={permafrostMap}>(Obu a kol. 2019)</SourceLink>
        </p>
        <p>
          Podíly poškozených domů z Arktidy proto na Česko přenést nelze. Tání permafrostu se nás týká nepřímo,
          například přes{" "}
          <Link className="text-link" href="/projekce/permafrost-a-uhlik/">uhlík, který se z rozmrzající půdy uvolňuje</Link>.
          Pro stavby musíme následky i ochranu sledovat tam, kde půda pod domy opravdu taje.
        </p>

        <h2 id="cesta">Proč se dům nakloní</h2>
        <p>
          Zmrzlá půda je pevná, protože její zrna drží pohromadě led. Dům na ní může stát desítky let, dokud se neohřeje. Stavba
          pak ztrácí oporu dvěma způsoby: povrch pod ní klesá a sloupy v teplejší půdě méně drží.
        </p>
        <Figure
          id="schema-cesta"
          file="cesta"
          height={560}
          alt="Dva řezy půdou. Vlevo proudí pod domem na sloupech studený vzduch a půda zůstává zmrzlá. Vpravo leží u domu závěj a pod ním stojí voda, hranice rozmrzání klesla, led roztál a dům se naklání. Kroky: půda se ohřeje, léto ji rozmrazí hlouběji, voda odteče a povrch klesne, piloty ztratí oporu."
        >
          Hnědá barva označuje půdu, která v létě rozmrzá, světle modrá půdu trvale zmrzlou a tmavě modrá ledové
          klíny. Schéma ukazuje postup poruchy, skutečné rozměry nezachycuje. Podklad:{" "}
          <SourceLink id={jones}>Jones a kol. 2025</SourceLink> a{" "}
          <SourceLink id={cities}>Grebenets a kol. 2012</SourceLink>.
        </Figure>

        <h3 id="led-v-pude">Led v půdě</h3>
        <p>
          O hloubce poklesu rozhoduje led, kterého je víc, než kolik by se vešlo do mezer mezi zrny půdy. Když
          roztaje, voda odteče a půda si sedne. Ve vrtech na vyvýšenině v Point Lay takový přebytečný led tvořil
          v průměru 40 % objemu, a to bez ledových klínů. Metr takové půdy se po roztání sníží asi o 40
          centimetrů. Na skále nebo na suchém štěrku by se při stejném oteplení nestalo téměř nic.{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>
        <p>
          Vrcholy klínů přitom leží v Point Lay jen asi 63 centimetrů pod povrchem, těsně pod vrstvou, která běžně
          každé léto rozmrzá. Stačí pár teplejších let nebo odstranění rostlin a tání na led dosáhne. V příkopu se
          pak drží voda a v zimě sníh a obojí půdu ohřívá dál. Podrobněji tento sled popisuje článek{" "}
          <Link className="text-link" href="/mechanismy/prenos-tepla-do-pudy-a-tani-permafrostu/#jak-mechanismus-funguje">jak teplo proniká do zmrzlé půdy</Link>.{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>{" "}
          Měření teploty půdy pod sněhovými závějemi popisuje{" "}
          <Link className="text-link" href="/pozorovani/snehova-pokryvka-a-permafrost/#snih-a-teplota-pudy">článek o sněhu a permafrostu</Link>.
        </p>
        <p>
          Že samotný sníh dokáže půdu rozmrazit, potvrdilo měření na jiném místě. U města Barrow, dnešního
          Utqiaġviku, vznikla dlouhá sněhová zábrana a za ní se tvořily závěje. Za čtyři roky půda podél dvou ze
          tří sledovaných profilů klesla v průměru o 4 a 6 centimetrů a přibyly tůně. Žádný vytápěný dům tam
          přitom nestál. <SourceLink id={snowFence}>(Hinkel a Hurd 2006)</SourceLink>
        </p>

        <h3 id="piloty">Piloty v teplejší půdě</h3>
        <p>
          Dům může oporu ztratit i tam, kde půda ještě neroztála. Stavby na permafrostu většinou stojí na
          pilotách, tedy na dlouhých sloupech, které v půdě přimrznou. Síla tohoto spojení závisí na teplotě. Čím
          víc se půda blíží nule, tím menší zatížení pilota unese, i když je kolem ní stále led. Na tomto
          principu stojí přes tři čtvrtiny budov v ruské oblasti permafrostu.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>{" "}
          <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>
        </p>
        <p>
          Samotné oteplení vzduchu už tuto oporu oslabilo. V severní části západní Sibiře by podle výpočtu
          typická pilota v podnebí let 1990–2010 unesla v průměru o 17 % méně než v podnebí let 1960–1990, místy
          až o 45 % méně. V Norilsku vyšel úbytek proti roku 1970 jen 5 až 10 %. Ruské stavby mají přitom menší
          rezervu. Navrhovaly se tak, aby unesly 1,6násobek potřebného zatížení, v Severní Americe dvoj- až
          trojnásobek. <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h2 id="dopady">Co se poškodí a koho to zasáhne</h2>
        <p>
          Pohyb půdy se projeví na všem, co je do ní zapuštěné nebo na ní leží. Jednotlivé stavby na něj ale
          reagují různě. Dům se křiví, trubka praská a vozovka se vlní.
        </p>

        <h3 id="bydleni">Bydlení</h3>
        <p>
          Největší tíhu nesou lidé, kteří se nemají kam přestěhovat. V Point Lay připadal v polovině zkoumaných domů víc než jeden člověk na místnost, takže k příbuzným není kam odejít. Domy, které původně stály necelý metr nad zemí, mají pod sebou tolik prázdného místa jako další patro. Při silném větru se kývají a někteří obyvatelé ho raději přečkají ve škole.{" "}
          <SourceLink id={survey}>(Peirce 2023)</SourceLink>{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>
        <p>
          Velké domy jsou zranitelnější než malé dřevěné. V ruských městech stojí na permafrostu pěti- až
          dvanáctipodlažní budovy z betonových dílců, zatímco na Aljašce a v Kanadě převládají malé dřevěné domy. Těžká stavba potřebuje víc opory, kterou jí teplejší půda nedá. V Norilsku zbourali asi padesát pěti- a devítipodlažních domů. Jeden z nich vydržel
          jen 21 let. <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h3 id="potrubi">Voda a kanalizace</h3>
        <p>
          Poškozené potrubí lidem vzalo tekoucí vodu a zároveň zhoršuje samotné tání. V Point Lay nemělo v roce
          2022 přístup k pitné tekoucí vodě 36 % obydlených bytů a ve 39 ze 47 se používalo suché vědro místo
          splachovacího záchodu. Teplá voda z prasklých trubek přitom půdu rozmrazuje dál. Pod obecní nádrží
          na milion galonů vody, tedy asi 3 800 metrů krychlových, povolil základ a její dno prasklo.{" "}
          <SourceLink id={survey}>(Peirce 2023)</SourceLink>{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>
        <p>
          V ruských městech vedou teplovody a kanalizaci podzemní kanály čtyři až šest metrů hluboko. V těch je
          po celý rok průměrně nad nulou a kolem nich vznikají pásy rozmrzlé půdy. Kde potrubí vedlo nad zemí,
          například v Jamburgu, se tomu města vyhnula. Následky poruch mohou sahat daleko za obec. V roce 2020
          se u Norilska zřítila nádrž, jejíž piloty podle Nikolaje Šiklomanova ztratily únosnost, a do řek uniklo
          21 000 tun nafty. Jaký díl na tom mělo oteplení, jeho text neurčuje.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>{" "}
          <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>
        </p>

        <h3 id="silnice-a-letiste">Silnice a letiště</h3>
        <p>
          Tmavý asfalt půdu ohřívá víc než světlý povrch a dráha se nad tajícím místem propadne. Západní konec dráhy v grónském Kangerlussuaqu leží až o 0,7 metru níž než v roce 1984, kdy byla
          dokončena. Východní část přitom drží. Liší se hlavně půda: na východě leží říční usazeniny, na západě jemné mořské, protkané rýhami s rašelinou.{" "}
          <SourceLink id={satellites}>(Tanguy a kol. 2026)</SourceLink>
        </p>
        <p>
          U silnic a železnic škoda roste s délkou, protože jediná trať překročí mnoho druhů půdy. Na železnici do Vorkuty se pokles zemního tělesa zvětšil z 10 až 15 centimetrů v polovině 70. let na půl metru v polovině 90. let. Půda pod ní se mezitím oteplila asi o tři až čtyři stupně a přiblížila se nule.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h3 id="zasazeni-lide">Zasažení lidé</h3>
        <p>
          V oblasti arktického permafrostu žilo v roce 2017 asi 4,9 milionu lidí ve 1 162 sídlech. Většinou jde o
          malé obce, ze 123 sídel s více než pěti tisíci obyvateli jich 85 % leží v Rusku. Opravy tam leží na samotných obyvatelích. V Point Lay se o 85 % domů stará někdo z domácnosti.{" "}
          <SourceLink id={people}>(Ramage a kol. 2021)</SourceLink>{" "}
          <SourceLink id={survey}>(Peirce 2023)</SourceLink>
        </p>
        <p>
          Úmrtí jsou vzácná, protože se dům obvykle deformuje pomalu a lidé se stihnou vystěhovat. Norilsk však
          zažil v roce 1976 zřícení restaurace, při kterém zemřelo 12 lidí a 30 bylo zraněno. Pozdější rozbory je
          přičítají špatnému provedení stavby a rozpadu betonu v půdě, která střídavě mrzne a taje. Celkový počet
          obětí takových nehod žádná z použitých prací neuvádí.{" "}
          <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <p>
          Záznamy z jiných míst ukazují, že stejně teplejší vzduch poškozuje stavby různě podle půdy a podle toho,
          jak se o ně lidé starají.
        </p>

        <h3 id="spicberky">Špicberky a další arktická sídla</h3>
        <p>
          V Longyearbyenu, největší obci norských Špicberků, klesají asi dvě pětiny měřených míst na stavbách.
          Vyplývá to z radarových družic, které při opakovaných přeletech poznají změnu výšky o několik milimetrů
          za rok. Druhý výzkumný tým zařadil ke každé z 1 028 budov třídu pohybu půdy a mimo nejnižší třídu jich
          vyšlo 41 %. Oba výsledky se shodují, i když vycházejí ze stejných družic a pohyb posuzují jinak.{" "}
          <SourceLink id={satellites}>(Tanguy a kol. 2026)</SourceLink>{" "}
          <SourceLink id={svalbardData}>(Nicu a kol. 2026, data)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-sidla"
          file="sidla"
          height={432}
          alt="Podíl klesajících bodů na stavbách: Paulatuk 74 %, Bovaněnkovo 63 %, Inuvik 47 %, Longyearbyen 42 %, Kangerlussuaq 24 %, Tuktoyaktuk 21 % a Aklavik 18 %. Stabilních je 23, 9, 34, 28, 47, 48 a 71 %."
        >
          Každý řádek tvoří všechny měřené body na stavbách v jednom sídle. Červený díl klesá rychleji, než činí
          nejistota měření, šedý se v jejích mezích nehýbe. Světlý díl tvoří body, které stoupají nebo je nelze
          jednoznačně zařadit. Jde o měření z let 2016 až 2024, v některých sídlech začíná později. Zdroj:{" "}
          <SourceLink id={satellites}>Tanguy a kol. 2026</SourceLink>, tabulka 4.
        </Figure>
        <p>
          Nejvyšší podíl klesajících míst má kanadský Paulatuk a ruské plynové pole Bovaněnkovo, které stojí na mořských usazeninách s velkým množstvím ledu. V Bovaněnkovu klesají některé budovy až o 62 milimetrů za rok. Rozdíly jsou velké i na krátkou vzdálenost. Aklavik a Inuvik leží ve stejné deltě řeky Mackenzie, a přesto se v prvním hýbe
          jen necelá pětina bodů a ve druhém skoro polovina.{" "}
          <SourceLink id={satellites}>(Tanguy a kol. 2026)</SourceLink>
        </p>
        <p>
          Pomalý průměr může zakrýt náhlou škodu. Kostel v Longyearbyenu prudce poklesl na konci léta 2020, kdy
          Špicberky zasáhla výjimečná vlna veder, a okolní budovy se pak musely zpevnit. Dlouhodobý průměr v místě
          kostela přitom činil jen asi −4 milimetry za rok. Časová shoda s vedrem ukazuje na pravděpodobnou
          příčinu, podíl člověka na tomto poklesu ale autoři nepočítali.{" "}
          <SourceLink id={satellites}>(Tanguy a kol. 2026)</SourceLink>
        </p>

        <h3 id="alpy">Alpy</h3>
        <p>
          V Alpách je zatím poškozených staveb málo. Půda tam obsahuje méně ledu a na stavbu i údržbu jde víc peněz.
          Francouzští badatelé prošli asi tisíc sloupů, stanic lanovek a dalších prvků, které podle modelu leží na
          permafrostu. Opakované poruchy za tři desetiletí našli u 24 z nich, nejčastěji v suti s ledem a v nižších
          polohách, kde permafrost ubývá nejrychleji. Celkem se týkaly dvanácti zařízení.{" "}
          <SourceLink id={frenchAlps}>(Duvillard a kol. 2019)</SourceLink>{" "}
          <SourceLink id={review}>(Hjort a kol. 2022)</SourceLink>
        </p>
        <p>
          Půda pod alpskými stavbami se ale mění rychle. Ve vrtu na švýcarském Schilthornu ve výšce 2 923 metrů
          rozmrzaly před rokem 2008 v létě čtyři až pět metrů horniny. Po horkém létě 2022 to bylo třináct metrů a
          podle výpočtu se tím blíží hranice, od které vrstva přes zimu znovu celá nepromrzne. Autoři to považují za ohrožení sloupů a budov tamní lanovky, žádnou konkrétní škodu ale nepopisují.{" "}
          <SourceLink id={schilthorn}>(Sharaborova a kol. 2025)</SourceLink>
        </p>

        <h3 id="ruska-mesta">Ruská města</h3>
        <p>
          Nejvyšší podíly poškozených budov pocházejí z ruské Arktidy. V souhrnu starších průzkumů měla
          deformace zhruba polovina budov v Pevku a Dudince, tři pětiny v Igarce, Diksonu a Chatanze a téměř
          všechny domy v malých sídlech na Tajmyru. V přístavu Tiksi to byla jen necelá čtvrtina. Průzkumy
          vznikly do roku 2007 a neříkají, zda šlo o vlasové praskliny, nebo o dům před zřícením.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h3 id="srovnani">Srovnání záznamů</h3>
        <p>
          Každý průzkum chápe poškození jinak a žádná společná evidence neexistuje. Tabulka proto ukazuje, co
          který záznam počítá a vůči jakému celku.
        </p>
        <RecordsTable />
        <p>
          Záznamy se shodují v tom, že na půdě s velkým množstvím ledu je porucha běžná a na skále vzácná.
          Na otázku, kolik poškozených domů je v celé Arktidě, z nich odpovědět nelze.
        </p>

        <h2 id="ochrana">Co rozhoduje a co stavbu ochrání</h2>
        <p>
          Dva domy na stejné půdě a ve stejném podnebí mohou dopadnout opačně. Rozhoduje, kolik tepla se pod ně
          dostane a zda ho zima dokáže odvést.
        </p>

        <h3 id="teplo-ve-meste">Teplo a sníh ve městě</h3>
        <p>
          Město dokáže půdu ohřát víc než desítky let oteplování. V Norilsku se to ukázalo, když badatelé porovnali teplotu povrchu na různých plochách. Mezi dvorem, kam se sváží sníh, a dvorem bez hromad je rozdíl 2,5 °C, protože závěj funguje jako
          peřina a brání zimnímu mrazu proniknout dolů. Podlaha vytápěné budovy ležící přímo na zemi půdu rozmrazí
          vždy. <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>
        <Figure
          id="graf-norilsk-povrch"
          file="norilsk-povrch"
          height={396}
          alt="Průměrná teplota povrchu půdy v Norilsku: větraný dům bez závad −3,5 °C, dvory bez hromad sněhu −3,0 °C, větraný dům s poruchami −2,5 °C, dvory se svezeným sněhem −0,5 °C, kanály s teplým potrubím 3,0 °C a vytápěná podlaha na zemi 7,5 °C."
        >
          Bod je průměr za všechny plochy daného typu, úsečka rozmezí mezi nimi. Modře jsou plochy, kde půda
          zůstává spolehlivě zmrzlá, červeně plochy blízko nuly a nad ní. U dvorů se sněhem leží průměr mimo
          uvedené rozmezí už v původní tabulce, jde zřejmě o chybu v tisku. Zdroj:{" "}
          <SourceLink id={cities}>Grebenets a kol. 2012</SourceLink>, tabulka 2.
        </Figure>
        <p>
          Dům na pilotách s volným prostorem pod podlahou je na grafu nejchladnější, a to přesto, že se v něm
          topí. Jakmile tam ale teče z prasklé trubky nebo někdo zazdí větrací otvory, výhoda se zmenší a místy
          půda taje. V Dudince mělo takové závady asi 85 % prohlédnutých budov. Vysoký podíl deformovaných
          budov v ruských městech tak z velké části vypovídá o údržbě.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h3 id="vetrany-prostor">Vzduch pod domem</h3>
        <p>
          Volný prostor pod podlahou dokáže půdu ochladit pod úroveň okolní krajiny. Na Tibetské náhorní plošině
          postavili vědci budovu na 28 betonových pilotách s mezerou 1,3 metru a čtyři roky měřili teplotu pod
          ní i ve volném terénu. Ve čtvrtém roce rozmrzala půda pod domem do hloubky 1,2 metru, vedle do 3,7
          metru. <SourceLink id={ventilation}>(Hou a kol. 2023)</SourceLink>
        </p>
        <Figure
          id="graf-ochrana"
          file="ochrana"
          height={400}
          alt="Hloubka letního rozmrznutí. V Pej-lu-che v Tibetu 3,7 metru ve volné půdě a 1,2 metru pod domem se vzduchovou mezerou. V Prudhoe Bay na Aljašce 4,0 metru pod halou před opravou v roce 1983 a nejvýš 1,4 metru po instalaci chladicích trubek."
        >
          Sloupce míří dolů jako hloubka v zemi, menší je lepší. V Tibetu se srovnávají dvě místa ve stejném roce,
          na Aljašce tatáž hala před opravou a po ní. Jde o měření na dvou stavbách, rozpětí k nim autoři
          neuvádějí. Zdroje: <SourceLink id={ventilation}>Hou a kol. 2023</SourceLink> a{" "}
          <SourceLink id={thermosyphons}>Zarling a kol. 1990</SourceLink>.
        </Figure>
        <p>
          Hlavní příčinou byl stín. Půda pod domem nedostává slunce, zatímco okolní povrch se v létě rozpaluje.
          Proto mezera chladila hlavně od března do října a v zimě půdu naopak trochu izolovala. Stavba stojí na
          jednom místě s poměrně teplým permafrostem, kolem −0,5 °C, a pokus netrval tak dlouho, aby ukázal
          chování po desítkách let. <SourceLink id={ventilation}>(Hou a kol. 2023)</SourceLink>
        </p>

        <h3 id="chladici-trubky">Chladicí trubky</h3>
        <p>
          Už poškozenou stavbu lze zachránit tím, že se půda pod ní znovu zmrazí. Slouží k tomu uzavřená trubka s
          plynem, který se dole odpaří, nahoře v zimním mrazu zkapalní a tím odvádí teplo ze země bez elektřiny.
          V aljašském Prudhoe Bay stála od roku 1976 hala, jejíž podlaha místy klesla až o 0,6 metru. Po instalaci
          22 takových trubek v roce 1983 se během dalších šesti let už nepohnula.{" "}
          <SourceLink id={thermosyphons}>(Zarling a kol. 1990)</SourceLink>
        </p>
        <p>
          Mezi oběma stavy se ale změnilo víc věcí. Dělníci současně vyměnili zničenou izolaci a štěrk pod
          podlahou, účinek samotných trubek proto oddělit nelze. Chladicí zařízení také může selhat. Ze 18 staveb
          téhož dodavatele měly tři zjistitelné potíže, u jedné klesla štěrková podlaha skoro o metr, protože
          izolace nasákla vodou. <SourceLink id={thermosyphons}>(Zarling a kol. 1990)</SourceLink>
        </p>

        <h3 id="udrzba">Údržba a měření</h3>
        <p>
          Půdu udržuje chladnější i běžná údržba, hlavně odvoz sněhu od domů, odvodnění a potrubí vedené nad zemí. V Norilsku je povrch pravidelně čištěný od sněhu v průměru o 2 °C chladnější
          než místo, kam se sníh sváží. V Point Lay obyvatelé kolem domů navážejí štěrk, někde ale pokles
          nezastavil. Porovnání domů se štěrkem a bez něj, které by účinek vyčíslilo, chybí.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>
        <p>
          Ochrana závisí i na tom, zda někdo teplotu pod domem sleduje. Srovnání stavebních předpisů v Rusku, na
          Aljašce a v Kanadě zjistilo, že obcím takové měření obvykle chybí a že návrh stavby s budoucím oteplením
          často nepočítá. Obyvatelé pak tání pod domem poznají až podle prasklin.{" "}
          <SourceLink id={codes}>(Landers a Streletskiy 2023)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v čase</h2>
        <p>
          Poškozených staveb v dlouhodobě sledovaných městech přibylo. Ukazuje to měření teploty pod obytnými domy v Norilsku. V roce 1989 permafrost ustupoval pod 39 budovami, v roce 2000 už pod 393. Podíl staveb v
          kritickém stavu pak podle téhož autora stoupl z desetiny v první dekádě století na více než 30 % v
          polovině druhé dekády. <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>
        </p>
        <Figure
          id="graf-norilsk-vyvoj"
          file="norilsk-vyvoj"
          height={330}
          alt="Počet budov v Norilsku, pod nimiž podle měření teploty ustupoval permafrost: 39 v roce 1989, 145 v roce 1995 a 393 v roce 2000."
        >
          Každý sloupec je počet budov, pod kterými měření teploty ukázalo ústup permafrostu. Zdroj neříká, kolik
          budov se v jednotlivých letech měřilo, a proto z grafu nelze odečíst podíl všech domů. Jde o záznam,
          nikoli o odhad vlivu oteplování. Zdroj: <SourceLink id={digest}>Shiklomanov 2020</SourceLink>, s. 9.
        </Figure>
        <p>
          Jen oteplením takový růst vysvětlit nelze. Většina panelových domů se stavěla od 60. do 80. let na dobu
          nejvýš třiceti let, takže na přelomu století dosluhovala. Po rozpadu Sovětského svazu města zanedbala
          opravy, úklid sněhu i měření půdy. Novější práce také nemusí používat stejnou hranici mezi drobnou
          prasklinou a kritickým stavem. Kolik poruch přibylo kvůli kterému z těchto vlivů, zdroj nerozděluje.{" "}
          <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>
        </p>
        <p>
          Spolehlivější je vývoj půdy, protože se měří stále stejně. Mezi roky 2007 a 2016 se permafrost ve
          světovém souboru vrtů oteplil v průměru o 0,29 ± 0,12 °C. V Point Lay vzrostla propadlá plocha za 25
          let před stavbou obce o necelý hektar, za dalších 45 let o tři hektary. Ohrožené půdy tedy přibývá, její
          převod na počet poškozených domů však známe jen v jednotlivých městech.{" "}
          <SourceLink id={globalWarming}>(Biskaborn a kol. 2019)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie a jejich rozpory</h2>
        <p>
          Nejširší přehled škod vyšel v roce 2022 a dospěl k závěru, že poškozených je od 10 do 80 % budov v
          ruských městech na permafrostu a až 30 % silničních náspů na Tibetské plošině. Autoři neuvádějí, podle jakých pravidel práce vybírali ani kolik jich zařadili, takže přehled není systematický. Metaanalýzu poškození jsme nenašli.{" "}
          <SourceLink id={review}>(Hjort a kol. 2022)</SourceLink>
        </p>
        <p>
          Pro totéž město se čísla rozcházejí. Přehled uvádí ve Vorkutě 80 % budov s deformacemi, starší souhrn
          Grebenetse a kolegů asi 40 %. V Norilsku má přehled desetiprocentní podíl z přelomu století, další práce
          třicetiprocentní z pozdější doby. Autoři rozdíl nevysvětlují. Pravděpodobně jde o jiný rok průzkumu a
          jinou hranici toho, co se počítá jako deformace. Rozhodla by opakovaná prohlídka stejných domů podle
          stejného formuláře. <SourceLink id={review}>(Hjort a kol. 2022)</SourceLink>{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>{" "}
          <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>
        </p>
        <p>
          Pro odpověď článku z toho plyne, že poškození desítek procent budov v některých městech je doložené,
          přesný podíl nikoli. Na příčině se naproti tomu shodují práce, které na sobě nezávisejí. Mapa v Point Lay
          i měření teploty v Norilsku ukazují, že se půda nejvíc ohřívá u staveb, sněhu a potrubí.{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <p>
          Cesta od lidských emisí k nakloněnému domu má několik kroků: teplejší vzduch, teplejší permafrost, slabší
          opora a porucha. U prvních dvou je lidský vliv doložený. Na dalších dvou se podílí i samotné město a údržba.
        </p>

        <h3 id="teplota-permafrostu">Teplota permafrostu</h3>
        <p>
          Oteplování permafrostu nelze bez člověka vysvětlit. V patnácti vrtech s měřením mezi roky 1978 a 2014
          stoupala teplota v průměru asi o 0,4 °C za desetiletí. Vědci tento trend porovnali se stovkami výpočtů
          klimatických modelů. V těch, které obsahují jen Slunce a sopky, kolísají trendy kolem nuly. Odpovídající
          oteplení dávají pouze výpočty s lidskými emisemi. V jednotlivých vrtech je důkaz slabší, pevný byl u
          šesti z nich. <SourceLink id={boreholes}>(Gudmundsson a kol. 2022)</SourceLink>
        </p>
        <p>
          Lidský vliv je patrný i na ploše. Oblast s permafrostem blízko povrchu se na severní polokouli mezi roky
          1921 a 2005 zmenšovala asi o 0,18 milionu kilometrů čtverečních za desetiletí. Skleníkové plyny samy
          vysvětlují úbytek 0,21 milionu s rozpětím 0,13 až 0,30, tedy celou pozorovanou změnu. Vliv Slunce a
          sopek se v ní prokázat nepodařilo. Plochu přitom autoři odvodili z teploty vzduchu a sněhu, přímo se v
          takovém rozsahu neměří. <SourceLink id={permafrostArea}>(Guo a kol. 2020)</SourceLink>
        </p>

        <h3 id="vzduch-v-sidlech">Vzduch v sídlech</h3>
        <p>
          Pro místa z tohoto článku jsme spočítali, o kolik lidský vliv zvýšil teplotu vzduchu. Použili jsme
          patnáct klimatických modelů, které mají výpočet skutečného klimatu i klimatu, v němž se od 19. století
          mění jen Slunce a sopky. Rozdíl obou výpočtů v letech 2011–2020 ukazuje podíl člověka.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-vliv-cloveka"
          file="vliv-cloveka"
          height={350}
          ownCalculation
          alt="Oteplení vzduchu připadající na lidský vliv v letech 2011 až 2020: Point Lay 2,9 °C s rozmezím 2,1 až 4,4, Longyearbyen 2,4 °C s rozmezím 1,5 až 5,5, Norilsk 2,1 °C s rozmezím 1,4 až 3,4 a Jakutsk 2,0 °C s rozmezím 1,5 až 3,0."
        >
          Kroužek je střední hodnota patnácti modelů, čárkovaná úsečka obsahuje osm z deseti výsledků. Nula
          znamená klima bez lidského vlivu. Jde o výpočet pro vzduch, škody na stavbách v něm vyčíslené nejsou.
          Zdroj: vlastní výpočet z veřejného archivu modelů CMIP6. Roční hodnoty nabízí{" "}
          <a className="text-link" href={`${media}/modely-vliv-cloveka.csv`} download>tabulka modelů (CSV)</a> a
          postup <a className="text-link" href={`${media}/modely.py`} download>skript (Python)</a>.
        </Figure>
        <p>
          V Point Lay přidal lidský vliv téměř tři stupně k průměrné roční teplotě. Pro tání je důležitější léto.
          Vyjadřuje ho součet kladných teplot, do kterého každý den přispěje tolika stupni, o kolik je nad nulou.
          Bez člověka by v modelech činil 435, s ním činí 602. Léto tak má k rozmrazování půdy skoro o dvě pětiny víc tepla. O kolik přesně, v tom se modely liší. Osm z deseti dává přírůstek mezi 114 a 276, všechny ale ukazují stejným směrem.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="konec-retezce">Chybějící krok k domům</h3>
        <p>
          Doložená cesta končí u půdy. Studii, která by porovnala počet poškozených domů se stavem v klimatu bez
          lidského vlivu, jsme nenašli. V Point Lay by takový výpočet musel oddělit teplejší léta od závějí, tůní a
          prasklých trubek. Autoři mapy výslovně píší, že škody způsobila souhra oteplování a zástavby.{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>
        <p>
          Jediný číselný odhad podílu podnebí pochází z Ruska. Podle něj mohla za změnami klimatu, se kterými
          projekt nepočítal, stát asi čtvrtina deformací. Grebenets a kolegové jej přebírají z práce Jakova Kronika
          z roku 2001, její úplný text jsme v otevřené podobě nenašli. Nevíme proto, jak vznikl, a závěr článku o
          něj neopíráme. Odhad navíc mluví o změně podnebí jako celku, nikoli o části způsobené člověkem.{" "}
          <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled do poloviny století</h2>
        <p>
          Do poloviny století se půda pod velkou částí arktických staveb dál oteplí. V oblasti, kde má do let 2041–2060 roztát svrchní permafrost, dnes leží asi
          69 % silnic, potrubí a dalších staveb, podle výpočtu s rozpětím 48 až 87 %. Žije tam 3,6 milionu lidí.
          Vysoké riziko poklesu nebo ztráty únosnosti hrozí třetině staveb. Vše platí pro střední emise (RCP4.5). <SourceLink id={hazard}>(Hjort a kol. 2018)</SourceLink>
        </p>
        <p>
          Při nízkých (RCP2.6) i velmi vysokých emisích (RCP8.5) vyšel ve stejné studii do roku 2050 počet staveb s vysokým rizikem téměř stejný. Snížení emisí by se na něm projevilo hlavně později. Stavba v ohrožené oblasti ještě nemusí spadnout.
          Výpočet hodnotí půdu a dnešní polohu staveb, chladicí trubky ani větrané podlahy nezapočítává.{" "}
          <SourceLink id={hazard}>(Hjort a kol. 2018)</SourceLink>
        </p>

        <h3 id="skody-na-budovach">Škody na budovách</h3>
        <p>
          Samotné budovy by podle nejnovějšího výpočtu mohly utrpět škodu desítek až stovek miliard dolarů. Autoři
          z družicových snímků vyhledali budovy na Aljašce, v Kanadě a v Rusku a u každé spočítali, zda se
          únosnost pilot mezi roky 2015–2024 a 2055–2064 sníží pod mez bezpečnosti. Takovou budovu ocenili cenou
          nové. Při středních emisích (SSP2-4.5) vychází střední hodnota 76 miliard, při velmi vysokých (SSP5-8.5)
          261 miliard dolarů v cenách roku 2024.{" "}
          <SourceLink id={buildingStock}>(Manos a kol. 2026)</SourceLink>
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={420}
          ownCalculation
          alt="Odhad škod na budovách do let 2055 až 2064 v miliardách dolarů roku 2024. Střední emise: celkem 76 s rozmezím 3 až 260, Rusko 69, Aljaška a Kanada pod 1. Velmi vysoké emise: celkem 261 s rozmezím 17 až 379, Rusko 205, Aljaška 22 a Kanada 17."
        >
          Kroužek je střední hodnota, čárkovaná úsečka obsahuje devět z deseti opakování výpočtu. Modře jsou střední
          emise, červeně velmi vysoké. Součet středních hodnot jednotlivých zemí se od hodnoty „Celkem“ mírně liší,
          protože střední hodnoty nelze sčítat. Dolary jsou přepočtené podle kupní síly. Zdroj: vlastní souhrn
          výsledků <SourceLink id={buildingData}>Manos a kol. 2026, data</SourceLink>, CC BY 4.0.
        </Figure>
        <p>
          Rozpětí je obrovské, při středních emisích od 3 do 260 miliard. Největší díl vzniká tím, jak rychle který
          klimatický model Arktidu otepluje. Čtyři použité modely dávají při středních emisích průměrnou škodu od 48
          do 145 miliard. Další rozdíly plynou z toho, s jakou rezervou se stavělo a kolik budov skutečně stojí na
          permafrostu. <SourceLink id={buildingData}>(Manos a kol. 2026, data)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Na emisích přitom v tomto výpočtu záleží víc než v předchozí studii. Hodnotí totiž únosnost pod každou budovou zvlášť, sleduje pozdější desetiletí a škodu započítá až po překročení meze. Nejvíc se to projeví v Severní Americe. Zatímco při středních emisích zůstává střední
          hodnota škod na Aljašce i v Kanadě pod jednou miliardou dolarů, při velmi vysokých stoupá na desítky
          miliard. Rusko nese v obou scénářích největší část, protože má na permafrostu nejvíc velkých budov.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="srovnani-odhadu">Srovnání odhadů</h3>
        <p>
          Starší práce dospěly k jiným číslům hlavně proto, že znaly méně budov a hodnotily je podle jiného
          pravidla. Tabulka je staví vedle sebe s jejich předpoklady.
        </p>
        <OutlookTable />
        <p>
          Žádný z odhadů nepočítá s tím, že by lidé domy průběžně chránili nebo opravovali. S větranými podlahami a
          odklízeným sněhem by škoda byla menší. Naopak pokles nad ledovými klíny poslední výpočet budov přímo
          nezahrnuje, ačkoli v Point Lay právě ten domy poškodil. Výsledky tedy ukazují velikost ohrožení, účet za
          skutečné opravy z nich odečíst nelze.{" "}
          <SourceLink id={arcticCosts}>(Streletskiy a kol. 2023)</SourceLink>{" "}
          <SourceLink id={buildingData}>(Manos a kol. 2026, data)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Spolehlivě víme, že permafrost taje, že se tím hroutí opora staveb a že stavba, sníh a voda tání u domu
          zesilují. Slabší je evidence samotných škod. Tvoří ji jednotlivé prohlídky a souhrny s různou definicí a
          většinou bez údaje o tom, kolik nepoškozených domů se posuzovalo. Podíl změny klimatu na počtu
          poškozených domů vyčíslený není. <SourceLink id={review}>(Hjort a kol. 2022)</SourceLink>{" "}
          <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <strong>Prohlídka v Point Lay.</strong> Potíže posuzovali odborníci, část údajů ale pochází od obyvatel.
            Majitel poškozeného domu mohl být k prohlídce ochotnější. I kdyby všech 19 neprohlédnutých budov
            bylo v pořádku, potíže by mělo 51 ze 73, tedy 70 %.{" "}
            <SourceLink id={survey}>(Peirce 2023)</SourceLink>
          </p>
          <p>
            <strong>Podíl propadlé plochy.</strong> Studie uvádí propady jako část plochy s ledovými klíny a pro
            celé území má v roce 2019 hodnotu 22 %. My dělíme veškerou plochou v obalu mapovaných propadů a vychází
            17 %. Hranice území jsme určili sami rozšířením propadů o 30 metrů, protože ji data neobsahují. Na
            pořadí pásů podle vzdálenosti to vliv nemá.{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
          </p>
          <p>
            <strong>Místo pro stavbu.</strong> Domy se nestavěly náhodně. Kdyby pod obcí bylo víc ledu než v okolí,
            rozdíl podle vzdálenosti by zčásti vznikl i bez staveb. V roce 1974 ale byly propady v budoucích pásech
            podobně časté a vrty našly mnoho ledu na celé vyvýšenině.{" "}
            <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>
          </p>
          <p>
            <strong>Družicové měření.</strong> Radar sleduje jen místa, která odrážejí signál stále stejně, a po
            sněhu nebo náhlém pohybu bod ztrácí. Několik milimetrů za rok může patřit i sedání nového násypu. Podíl
            klesajících bodů proto není podíl poškozených domů. <SourceLink id={satellites}>(Tanguy a kol. 2026)</SourceLink>
          </p>
          <p>
            <strong>Ruské údaje.</strong> Podíly deformovaných budov přebírá práce z roku 2012 ze starších
            průzkumů, které v otevřené podobě nejsou. Počty norilských budov uvádí autor ve stručném rozboru bez
            popisu měření. Obojí vyjadřuje velikost jevu, na jednotky procent se spolehnout nelze.{" "}
            <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>{" "}
            <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>
          </p>
          <p>
            <strong>Ochrana.</strong> Tibetský dům i hala v Prudhoe Bay jsou jednotlivé stavby, které navrhovali
            odborníci. V obci bez pravidelné údržby může být účinek menší.  <SourceLink id={ventilation}>(Hou a kol. 2023)</SourceLink>{" "}
            <SourceLink id={thermosyphons}>(Zarling a kol. 1990)</SourceLink>
          </p>
          <p>
            <strong>Klima bez člověka.</strong> Modelové pole je mnohem větší než obec a pobřeží zachycuje hrubě.
            U tří z patnácti modelů končí výpočet bez lidského vlivu dřív než v roce 2020. Letní součet teplot
            počítáme z měsíčních průměrů, takže nezachytí teplé dny v jinak mrazivém měsíci.{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <strong>Výhled.</strong> Podíly plochy a rozdělení škod na země jsme spočítali z veřejných výstupů modelu.
            Studie používá jen čtyři klimatické modely a dnešní budovy. Nové domy, opuštěné obce ani budoucí ceny
            neobsahuje. <SourceLink id={buildingData}>(Manos a kol. 2026, data)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V Point Lay mělo v dubnu 2022 potíže kvůli změnám zmrzlé půdy 51 z 54 prohlédnutých domů. Do deseti
            metrů od silnic a domů se do roku 2019 propadlo 36 % povrchu, padesát až sto metrů od nich 9 %, zatímco
            před stavbou obce byl podíl všude podobný. Pod obcí taje led, který tvoří velkou část půdy, a domy,
            závěje, voda a prasklé potrubí mu dodávají teplo navíc.{" "}
            <SourceLink id={survey}>(Peirce 2023)</SourceLink>{" "}
            <SourceLink id={jones}>(Jones a kol. 2025)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Stejný vztah potvrzují měření z Norilska, kde je půda pod hromadou sněhu o 2,5 °C teplejší než na
            uklizeném dvoře. V ruských městech měla deformace pětina až tři pětiny budov, v Longyearbyenu klesají dvě
            pětiny měřených bodů na stavbách. V Alpách s méně ledovou půdou se opakovaně poškodila asi dvě procenta
            sledovaných prvků. Potíže se netýkají jen domů, praská i vodovod, silnice a letištní dráhy.{" "}
            <SourceLink id={cities}>(Grebenets a kol. 2012)</SourceLink>{" "}
            <SourceLink id={satellites}>(Tanguy a kol. 2026)</SourceLink>{" "}
            <SourceLink id={frenchAlps}>(Duvillard a kol. 2019)</SourceLink>
          </p>
          <p>
            Stavbu lze ochránit. Pod tibetským domem s volným prostorem pod podlahou rozmrzala půda do 1,2 metru místo
            3,7 metru a klesající hala v Prudhoe Bay se po instalaci chladicích trubek a nové izolace zastavila.
            Poškozených budov v Norilsku přesto od roku 1989 výrazně přibylo. Podílelo se na tom stárnutí domů a
            zanedbaná údržba, jejich díl nikdo neoddělil.{" "}
            <SourceLink id={ventilation}>(Hou a kol. 2023)</SourceLink>{" "}
            <SourceLink id={thermosyphons}>(Zarling a kol. 1990)</SourceLink>{" "}
            <SourceLink id={digest}>(Shiklomanov 2020)</SourceLink>
          </p>
          <p>
            Oteplování permafrostu ve vrtech bez lidských emisí vysvětlit nelze a vzduch v Point Lay je kvůli nim
            v průměru o necelé tři stupně teplejší. Do poloviny století mohou škody na arktických budovách
            dosáhnout při středních emisích 76 a při velmi vysokých 261 miliard dolarů, obě čísla mají rozpětí stovek
            miliard. Česka se tyto škody přímo netýkají. K odpovědi, kolik domů poškodil člověkem změněný klimat,
            chybí opakované prohlídky týchž budov a výpočet, který oteplení oddělí od tepla ze staveb.{" "}
            <SourceLink id={boreholes}>(Gudmundsson a kol. 2022)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={buildingStock}>(Manos a kol. 2026)</SourceLink>{" "}
            <SourceLink id={permafrostMap}>(Obu a kol. 2019)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
