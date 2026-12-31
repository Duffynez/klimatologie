import type { ReactNode } from "react";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/posun-jara-a-souhra-druhu";

const chmuFen = "DATA_CHMU_Fenologie";
const chmuMetodika = "DOC_CHMU_Fenologicka_Pozorovani_I_2023";
const chmuT = "DATA_CHMU_Denni_Teploty_Profesionalni";
const own = "DATA_Dusledky_Posun_Jara_2026";
const visser = "DOI_10_1098_rspb_2021_1337";
const visserData = "DOI_10_5061_dryad_f1vhhmgx6";
const deBilt = "DATA_NOAA_GHCND_De_Bilt_NLM00006260";
const birdsPaper = "DOI_10_1038_s41597_026_08600_6";
const birds = "DOI_10_5281_zenodo_20055371";
const heberling = "DOI_10_1111_ele_13224";
const dyje = "DOI_10_3390_atmos13060978";
const egu = "DOC_Bartosova_EGU2009_10105";
const burgess = "DOI_10_1038_s41559_018_0543_1";
const plard = "DOI_10_1371_journal_pbio_1001828";
const reed = "DOI_10_1126_science_1232870";
const both = "DOI_10_1038_nature04539";
const both2010 = "DOI_10_1098_rspb_2009_1525";
const youngflesh = "DOI_10_1073_pnas_2221961120";
const franks = "DOI_10_1111_gcb_13960";
const vandis = "DOI_10_1098_rspb_2023_0414";
const zimova = "DOI_10_1111_ele_12568";
const kudo = "DOI_10_1098_rspb_2019_0573";
const kehrberger = "DOI_10_1371_journal_pone_0218824";
const cole = "DOI_10_1038_s41558_021_01140_4";
const winder = "DOI_10_1890_04_0151";
const lee = "DOI_10_1038_s41467_022_34936_9";
const burger = "DOI_10_1111_j_1365_2656_2012_01968_x";
const hindle = "DOI_10_1007_s10841_014_9713_x";
const olliff = "DOI_10_1002_ece3_6617";
const samplonius = "DOI_10_1038_s41559_020_01357_0";
const kharouba = "DOI_10_1073_pnas_1714511115";
const halupka = "DOI_10_1073_pnas_2208389120";
const root = "DOI_10_1073_pnas_0502286102";
const christidis = "DOI_10_1088_1748_9326_ac6bb4";
const cmip = "DATA_CMIP6_Google_Cloud_Pangeo";
const simmonds = "DOI_10_1111_ele_13603";

type SpringFigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function SpringFigure({ id, file, height, alt, children }: SpringFigureProps) {
  return (
    <ProjectionStudyFigure
      id={id}
      src={`${media}/${file}.svg`}
      height={height}
      alt={alt}
      dataHref={`${media}/data.json`}
      dataLabel="převzatá data s původem (JSON)"
    >
      {children} Obrázek sestavila Klimatologie.eu. Ke stažení:{" "}
      <a className="text-link" href={`${media}/graf.py`} download>skript grafu (Python)</a>,{" "}
      <a className="text-link" href={`${media}/vypocty.json`} download>vlastní výpočty (JSON)</a> a
    </ProjectionStudyFigure>
  );
}

export function SpringTimingArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#jaro-2018">Česko na jaře 2018</a>
                <ul>
                  <li><a href="#zaznam-a-kontrola">Záznam a ruční kontrola</a></li>
                </ul>
              </li>
              <li><a href="#luzni-les">Lužní les na Dyji od roku 1961</a></li>
              <li>
                <a href="#cesta">Podle čeho druhy poznávají jaro</a>
                <ul>
                  <li><a href="#jaro-2007">Hoge Veluwe na jaře 2007</a></li>
                </ul>
              </li>
              <li>
                <a href="#zasazene-druhy">Kdo na to doplácí</a>
                <ul>
                  <li><a href="#sykory">Mláďata sýkor</a></li>
                  <li><a href="#tazni-ptaci">Tažní ptáci</a></li>
                  <li><a href="#housenky">Housenky a dub</a></li>
                  <li><a href="#srncata">Srnčata a zajíci</a></li>
                  <li><a href="#kvety-a-opylovaci">Květy a opylovači</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropa-a-svet">Evropa a svět</a>
                <ul>
                  <li><a href="#wytham">Wytham u Oxfordu</a></li>
                  <li><a href="#lesni-byliny">Lesní byliny na třech kontinentech</a></li>
                  <li><a href="#jezero-washington">Jezero Washington</a></li>
                  <li><a href="#srovnani-vysledku">Srovnání výsledků</a></li>
                </ul>
              </li>
              <li>
                <a href="#ochrana">Co škodu zmenší</a>
                <ul>
                  <li><a href="#zdrave-duby">Zdravé duby a pestřejší potrava</a></li>
                  <li><a href="#clenita-krajina">Stráně s různým sluncem</a></li>
                </ul>
              </li>
              <li><a href="#vyvoj">Vývoj od 80. let</a></li>
              <li><a href="#prehledove-studie">Přehledové studie a rozdíly výsledků</a></li>
              <li><a href="#podil-oteplovani">Podíl oteplování</a></li>
              <li><a href="#vyhled">Výhled do konce století</a></li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          V českých lesích zbylo na jaře 2018 jarním bylinám jen devět dní na plném světle. Tolik uplynulo na 27
          sledovaných místech v průměru mezi rozkvětem sasanky hajní a olistěním buku. Průměr let 2014–2025
          činil 23 dní. Mrazivý březen zdržel sasanky, horký duben hned nato vyhnal bukové listy a druhy
          rostoucí na tomtéž místě se posunuly každý jinak.{" "}
          <SourceLink id={chmuFen}>(fenologická data ČHMÚ)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Stejně se mohou rozejít zvířata a jejich potrava a nejvíc na to doplácejí opožděná mláďata. V
          nizozemském parku Hoge Veluwe měla sýkoří hnízda, která potřebovala nejvíc housenek 15 až 20 dní po
          jejich vrcholu, asi poloviční počet potomků proti průměru téhož roku. Velikost škody závisí na tom,
          čím se který druh při načasování řídí a zda má náhradní potravu. Početnost celých druhů se většinou
          drží a sýkor koňader v Česku od roku 1982 přibylo. Oteplování způsobené člověkem podle našeho výpočtu
          přidalo v Hoge Veluwe asi dva ze sedmi dnů, o které se tam hnízdění opožďuje za housenkami. Kolik
          ptáků kvůli tomu ubylo, žádná z použitých prací nevyčíslila.{" "}
          <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
          <SourceLink id={birds}>(početnost českých ptáků)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Výklad začíná českým jarem 2018 a šedesátiletým záznamem z lužního lesa na Dyji. Potom ukáže, podle
          čeho druhy poznávají jaro, kolik mláďat nebo semen je nesoulad stojí a proč se to na počtech zvířat
          často neprojeví.
        </p>

        <h2 id="jaro-2018">Česko na jaře 2018</h2>
        <p>
          Pro byliny v listnatém lese má doba před olistěním stromů velkou cenu, protože jim potom koruny
          zastíní zemi. Sasanka hajní proto vyrůstá, kvete a ukládá zásoby hned zjara. Co zkrácení světlého
          období znamená, spočítali badatelé pro šest severoamerických bylin, u nichž změřili tvorbu cukrů při
          různém světle. V okolí amerického Concordu byl jejich jarní zisk uhlíku v polovině 19. století o 12 až
          26 % vyšší než dnes, protože se tam stromy olisťují s menším zpožděním za bylinami.{" "}
          <SourceLink id={heberling}>(Heberling a kol. 2019)</SourceLink>
        </p>
        <p>
          Jaro 2018 přineslo do Česka zimu a léto těsně za sebou. Březen měl v průměru stanic 0,5 °C, zatímco v
          letech 2014–2025 to bylo průměrně 4,3 °C. Duben naopak dosáhl 12,7 °C místo obvyklých 8,4 °C. Rozdíl
          byl znát i v jednotlivých dnech. První březnový den mrzlo kolem −10 °C, zatímco kolem 20. dubna bylo
          tepleji než v průměrném květnu. <SourceLink id={chmuT}>(denní teploty ČHMÚ)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Graf ukazuje oba děje nad sebou. Nahoře je denní teplota, dole doba od rozkvětu sasanek do olistění
          buku.
        </p>
        <SpringFigure
          id="graf-jaro-2018"
          file="jaro-2018"
          height={452}
          alt="Denní průměrná teplota v Česku od března do května. Rok 2018 začal kolem −10 °C, většinu března byl chladnější a od začátku dubna mnohem teplejší než průměr let 2014 až 2025. Sasanky v roce 2018 rozkvetly 13. dubna a buky se olistily 22. dubna, po 9 dnech. V průměru let 2014 až 2025 to bylo 6. dubna a 29. dubna, tedy po 23 dnech."
        >
          Svislá osa horní části udává průměrnou denní teplotu ve stupních Celsia na 39 profesionálních
          stanicích. Silná oranžová čára je rok 2018, tenká šedá průměr let 2014–2025. Pruhy dole začínají dnem,
          kdy rozkvetla polovina květů sasanky hajní, a končí dnem, kdy se rozvinula polovina listů buku
          lesního. Jde o průměr 27 míst v roce 2018 a o průměr dvanácti ročních hodnot. Zdroj: data ČHMÚ, CC BY
          4.0.
        </SpringFigure>
        <p>
          Opožděné sasanky rozkvetly v průměru 13. dubna, o týden později než obvykle. Buky se olistily 22.
          dubna, naopak o týden dřív. Pod duby zbylo bylinám 14 dní místo průměrných 32 a pod habry 6 dní místo
          17. Zkrácení se tedy netýkalo jediného druhu stromu.{" "}
          <SourceLink id={chmuFen}>(fenologická data ČHMÚ)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="zaznam-a-kontrola">Záznam a ruční kontrola</h3>
        <p>
          Česká data zapisují pozorovatelé, kteří pro ČHMÚ chodí celé jaro k týmž stromům a na táž místa v lese.
          U každého druhu obvykle sledují pět jedinců, nejméně tři, a zapíšou den, kdy většina z nich dosáhla
          dané fáze. Rozkvět znamená, že je polovina květů otevřená a pylí. Olistění znamená, že polovina listů
          má rozvinutou celou čepel. Každé místo má pro daný druh a rok jeden záznam, takže se žádný případ
          neopakuje. Kolik semen sasanky vytvořily a zda po jaru 2018 zeslábly, evidence neříká.{" "}
          <SourceLink id={chmuMetodika}>(metodika ČHMÚ)</SourceLink>
        </p>
        <p>
          Výpočet si čtenář může zopakovat v dvou otevřených tabulkách. V souboru Sasanka_hajni.csv najde řádek
          stanice B1SIDO31, což je Sidonie v Bílých Karpatech, rok 2018 a fázi PK50. Stojí u něj 106. den roku,
          tedy 16. duben. V souboru Buk_lesni.csv má táž stanice a rok ve fázi PL50 hodnotu 115, tedy 25. duben.
          Rozdíl je 9 dní. <SourceLink id={chmuFen}>(fenologická data ČHMÚ)</SourceLink>
        </p>
        <p>
          Stejným odečtením vznikne výsledek pro celou zemi. Průměr takových rozdílů ze všech 27 míst je 9,4
          dne, na jednotlivých místech vyšlo 1 až 22 dní. Připravené dvojice jsou v{" "}
          <a className="text-link" href={`${media}/ceska-fenologie.csv`} download>tabulce ke stažení</a>.{" "}
          <SourceLink id={chmuFen}>(fenologická data ČHMÚ)</SourceLink>
        </p>
        <p>
          Rok 2018 byl v otevřených datech výjimečný. Na 19 z 27 míst s bukem a na 23 z 26 míst s dubem bylo
          okno v roce 2018 nejkratší nebo se nejkratšímu roku vyrovnalo. Druhý nejkratší rok, 2015, měl v
          průměru pod buky dvojnásobek dní. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <SpringFigure
          id="graf-svetla-obdobi"
          file="svetla-obdobi"
          height={470}
          alt="Počet dní od rozkvětu sasanky do olistění stromu v letech 2014 až 2025. Pod buky 27, 19, 21, 30, 9, 19, 23, 28, 26, 26, 27 a 20 dní, průměr 23. Pod duby 36, 28, 34, 39, 14, 30, 32, 38, 36, 36, 33 a 28 dní, průměr 32. Nejméně v obou případech v roce 2018."
        >
          Výška sloupce je průměrný počet dní, po které sasanky kvetly před olistěním stromu. Oranžový sloupec
          je rok 2018, přerušovaná čára průměr dvanácti let. Počet míst se mezi roky mírně mění, sloupce jsou
          prosté průměry pozorování. Zdroj: fenologická data ČHMÚ, CC BY 4.0.
        </SpringFigure>
        <p>
          O délce světlého období rozhoduje pořadí tepla a chladu. Teplejší březen uspíší hlavně byliny,
          teplejší duben hlavně stromy. Ze dvanácti let nám vyšlo, že o stupeň teplejší březen prodlouží dobu
          pod buky o 1,9 ± 0,5 dne a o stupeň teplejší duben ji zkrátí o 1,7 ± 0,4 dne. Samotný průměr obou
          měsíců naopak rozdíly mezi roky téměř nevysvětluje. Jaro 2024 bylo teplé od začátku a sasanky pod buky
          měly 27 dní. Celkově teplejší jaro tedy samo o sobě zkrácení neznamená.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="luzni-les">Lužní les na Dyji od roku 1961</h2>
        <p>
          Dvanáct let nestačí k tomu, abychom poznali dlouhodobý posun. Ten ukazuje lužní les u Vranovic na
          jižní Moravě, kde se jaro zapisuje od roku 1961. Do roku 2021 se tam podle trendu uspíšilo rašení dubů
          o 11,9 dne, snášení sýkor koňader o 8,5 dne a kvetení sasanky pryskyřníkovité o 13,7 dne. Celé jaro
          tedy přichází dřív, ale odstup mezi rašením dubu a hnízděním sýkor je o několik dní jiný než v 60.
          letech. <SourceLink id={dyje}>(Bartošová a kol. 2022)</SourceLink>
        </p>
        <p>
          Výjimečná je i cesta, jakou záznam vznikl. Asi čtyři pětiny pozorování pořídil jediný člověk, biolog
          Zdeněk Bauer, a zápisy jsou díky tomu srovnatelné. Badatelé u 62 dvojic jevů prověřili, zda se doba
          jejich souběhu mění. U deseti se prodloužila, u sedmi zkrátila a u ostatních se změna neprokázala.
          Druhy se tedy v tomto lese vzdalují i sbližují.{" "}
          <SourceLink id={dyje}>(Bartošová a kol. 2022)</SourceLink>
        </p>
        <p>
          Přímé české měření housenek končí rokem 2007. Ve stejné oblasti se mezi roky 1961 a 2007 olistění dubu
          posouvalo o 1,9 dne za desetiletí, období housenek o 2,0 a snášení sýkor o 1,6 dne. V některých letech
          se tyto děje rozešly, autoři ale poškození potravního řetězce nenašli. Výsledek známe z
          jednostránkového konferenčního příspěvku, který neuvádí počty mláďat. Novější otevřené měření housenek
          a sýkor na jednom českém místě se nám najít nepodařilo.{" "}
          <SourceLink id={egu}>(Bartošová a kol. 2009)</SourceLink>
        </p>
        <p>
          Teplota se za tu dobu změnila v celé zemi. Na 20 stanicích s úplným záznamem činil průměr března a
          dubna v letech 1961–1990 celkem 4,3 °C, v letech 1996–2025 už 5,7 °C. Jak se za stejnou dobu měnila
          světlá období v lesích celého Česka, z otevřených dat určit nelze, protože začínají rokem 2014.{" "}
          <SourceLink id={chmuT}>(denní teploty ČHMÚ)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="cesta">Podle čeho druhy poznávají jaro</h2>
        <p>
          Nesoulad vzniká tím, že se každý druh řídí jiným znamením jara. Stromy a housenky urychluje teplo až
          do května. Sýkora ale musí začít hnízdit dávno předtím. Než snese vejce, vysedí je a mláďata dorostou
          do věku, kdy spořádají nejvíc housenek, uplyne od prvního vejce asi 33 dní. Datum snášky tak závisí
          hlavně na teplotách mezi polovinou března a dvacátým dubnem a o květnu pták ještě nic neví.{" "}
          <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
          Jak teplo, zimní chlad a délka dne řídí kvetení a tah, vysvětluje{" "}
          <Link href="/mechanismy/biologicke-mechanismy-fenologickych-zmen/#jak-mechanismus-funguje">článek o biologických mechanismech</Link>.
        </p>
        <p>
          S každým stupněm oteplení se proto oba děje v parku Hoge Veluwe vzdálí asi o tři dny. Vrchol housenek
          se při teplejším jaru o 1 °C posune o 6,0 ± 0,5 dne, snáška jen o 3,3 ± 0,4 dne. Oba vztahy jsme z
          otevřených dat přepočítali a vyšly téměř stejně. Podobný rozdíl našli badatelé i ve Velké Británii,
          kde na každých deset dní, o které se uspíšily housenky, připadlo u koňader jen pět dní.{" "}
          <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
          <SourceLink id={burgess}>(Burgess a kol. 2018)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Schéma spojuje tyto kroky a přidává druh, který na teplotu nereaguje téměř vůbec. Srnci se páří v létě
          a o době početí rozhoduje délka dne, kterou oteplování nemění. Termín porodů proto zůstává, i když se
          tráva zazelená dřív. Rozdvojení dole připravuje otázku dalších oddílů, totiž kdy ztráta mláďat zmenší
          celou populaci. <SourceLink id={plard}>(Plard a kol. 2014)</SourceLink>
        </p>
        <SpringFigure
          id="graf-cesta"
          file="cesta"
          height={560}
          alt="Schéma. Když se jaro oteplí o 1 °C, stromy a housenky v parku Hoge Veluwe nastupují asi o 6 dní dřív, hnízdění sýkor asi o 3 dny dřív a porody srn se nemění. Potrava pak vrcholí dřív, než je jí nejvíc třeba, a z opožděných mláďat přežije méně. Počet zvířat se drží, pokud zbylá mláďata mají méně soupeřů. Klesá, pokud chybí náhradní potrava nebo druhá snůška."
        >
          Rámečky shrnují děje, šipky jejich pořadí. Údaje o šesti a třech dnech jsou změřené v parku Hoge
          Veluwe, porody srn v lese v Champagni. Dolní dvojice ukazuje dva doložené výsledky, nikoli jejich
          pravděpodobnost. Zdroje: <SourceLink id={visser}>Visser a kol. 2021</SourceLink>,{" "}
          <SourceLink id={plard}>Plard a kol. 2014</SourceLink>,{" "}
          <SourceLink id={reed}>Reed a kol. 2013</SourceLink> a{" "}
          <SourceLink id={both}>Both a kol. 2006</SourceLink>.
        </SpringFigure>

        <h3 id="jaro-2007">Hoge Veluwe na jaře 2007</h3>
        <p>
          Největší rozdíl za 35 let měření přišel v nejteplejším jaru. Od 6. března do 14. května 2007 bylo v
          nedalekém De Biltu v průměru 11,4 °C a housenky dosáhly vrcholu už kolem 29. dubna. Samice na 92
          hnízdech snesly první vejce průměrně 14. dubna. Jejich mláďata tak potřebovala nejvíc potravy až 17.
          května, o 17,6 dne později. Průměr let 1985–2020 byl 6,1 dne.{" "}
          <SourceLink id={visserData}>(data z Hoge Veluwe)</SourceLink>{" "}
          <SourceLink id={deBilt}>(teploty De Bilt)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Množství housenek se přitom neměří na stromech. Badatelé pod duby zachycují do sítí jejich trus, z něj
          odhadnou hmotnost všech housenek a určí den, kdy byla největší. Do nesouladu vstupuje průměrná snáška
          celé populace, k níž se přičte oněch 33 dní. Kladné číslo znamená, že ptáci hnízdí později než
          potrava, záporné opak. <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>
        </p>

        <h2 id="zasazene-druhy">Kdo na to doplácí</h2>
        <p>
          Zpoždění se projeví nejdřív u mláďat a semen. U nich je také doložené nejlépe, protože je lze
          jednotlivě sečíst.
        </p>

        <h3 id="sykory">Mláďata sýkor</h3>
        <p>
          Nejhůř dopadla hnízda, která přišla o víc než dva týdny po housenkách. V datech z Hoge Veluwe jsme 3
          087 hnízd rozdělili podle toho, o kolik dní se jejich potřeba lišila od vrcholu potravy. Za úspěch
          počítáme potomka, který se do parku vrátil a sám tam zahnízdil. Hnízda opožděná o 15 až 20 dní měla
          0,51 průměrného počtu takových potomků, zatímco hnízda opožděná nejvýš o pět dní 1,28.{" "}
          <SourceLink id={visserData}>(data z Hoge Veluwe)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <SpringFigure
          id="graf-potomci-sykor"
          file="potomci-sykor"
          height={478}
          alt="Počet potomků sýkor, kteří později zahnízdili, vůči průměru roku. Mláďata napřed o 10 a víc dní 0,91, o 5 až 10 dní 1,08, do 5 dní 1,22. Pozdě do 5 dní 1,28, o 5 až 10 dní 1,14, o 10 až 15 dní 0,90, o 15 až 20 dní 0,51, o 20 až 25 dní 0,35 a o víc než 25 dní 0,05."
        >
          Každý bod je průměr hnízd s daným zpožděním nebo náskokem, vodorovná čára 95% interval. Hodnota 1
          znamená průměr všech hnízd téhož roku, takže se do srovnání nepletou úspěšné a neúspěšné roky.
          Oranžově jsou skupiny spolehlivě pod průměrem, zeleně nad ním, šedě ty, jejichž interval průměr
          obsahuje. Zdroj: data <SourceLink id={visserData}>Visser a kol. 2021</SourceLink>, CC0.
        </SpringFigure>
        <p>
          Celý tento rozdíl ale jídlu připsat nelze. Časné páry vychovaly víc potomků i v letech, kdy se
          populace s housenkami téměř potkala. Tehdy měla nejčasnější třetina hnízd 1,8krát víc potomků než
          nejpozdnější. V letech s nesouladem aspoň osm dní to bylo 2,1krát a rozpětí obou odhadů se překrývají.
          K pozdnímu hnízdění mají zřejmě blíž slabší nebo mladší páry a jejich mláďata by na tom byla hůř i při
          dostatku potravy. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Obdobný sklon našli badatelé jinde s odlišnými daty. U 41 druhů severoamerických pěvců vychovali ptáci
          nejvíc mláďat v letech, kdy hnízdili v obvyklém odstupu od olistění krajiny, a méně při odchylce na
          obě strany. Vliv byl skromný, u typického druhu vysvětloval asi 5 % rozdílů mezi roky a místy. Stejně
          malý podíl vyšel u 21 druhů ve Velké Británii.{" "}
          <SourceLink id={youngflesh}>(Youngflesh a kol. 2023)</SourceLink>{" "}
          <SourceLink id={franks}>(Franks a kol. 2018)</SourceLink>
        </p>

        <h3 id="tazni-ptaci">Tažní ptáci</h3>
        <p>
          Ptáci zimující v Africe mají na vyrovnání jara ještě méně prostoru, protože o tom, že se doma
          oteplilo, na zimovišti nevědí. Lejsek černohlavý zmizel téměř úplně z nizozemských lesů, kde housenky
          vrcholily nejdřív. Mezi roky 1987 a 2003 tam ubylo asi 90 % hnízdících ptáků, v lesích s pozdním
          vrcholem jen asi 10 %. Ve Velké Británii potřebují jeho mláďata nejvíc potravy v průměrném roce 13 dní
          po housenkách, u koňader jen dva dny. <SourceLink id={both}>(Both a kol. 2006)</SourceLink>{" "}
          <SourceLink id={burgess}>(Burgess a kol. 2018)</SourceLink>
        </p>
        <p>
          Rozhodující je přitom krátká sezóna potravy. Druhů, které zimují v Africe a hnízdí v lese s krátkým
          jarním vrcholem hmyzu, v Nizozemsku v letech 1984–2004 ubylo průměrně o 38 %. V mokřadech, kde hmyz
          vydrží déle, takových druhů naopak v průměru přibylo.{" "}
          <SourceLink id={both2010}>(Both a kol. 2010)</SourceLink>
        </p>
        <p>
          Česká čísla takový pokles neukazují. Lejska bělokrkého, který také zimuje v Africe, od roku 1982
          přibývalo v průměru o 1,2 ± 0,3 % za rok. U lejska černohlavého je změna 0,1 ± 0,7 % za rok, takže
          nelze říct, zda přibývá, nebo ubývá. Proč se české a nizozemské populace liší, žádná z použitých prací
          nezkoumala. <SourceLink id={birdsPaper}>(Vermouzek a kol. 2026)</SourceLink>{" "}
          <SourceLink id={birds}>(početnost českých ptáků)</SourceLink>
        </p>

        <h3 id="housenky">Housenky a dub</h3>
        <p>
          I housenka může přijít na jaro příliš brzy. Píďalka podzimní klade vajíčka na duby a líhnoucí se
          housenky potřebují měkké mladé listy. Když se v pokusu vylíhly čtyři dny před vyrašením dubu, ze 126
          přežily dvě. Při vylíhnutí v den rašení přežily asi dvě pětiny a o něco později tři pětiny. Na čtyřech
          nizozemských místech pak populace píďalek rostla tím rychleji, čím těsněji se líhnutí s rašením
          potkalo. <SourceLink id={vandis}>(van Dis a kol. 2023)</SourceLink>
        </p>

        <h3 id="srncata">Srnčata a zajíci</h3>
        <p>
          Srny na dřívější jaro neodpovídají téměř vůbec. V lese v Champagni se v letech 1985–2011 rodila
          srnčata stále kolem 16. května, ačkoli tamní réva kvetla každý rok průměrně o 0,6 dne dřív. Srnče
          narozené do 12. května mělo 50% naději, že se dožije osmi měsíců, srnče narozené 31. května jen 24%.
          Růst stáda se během sledování zpomalil, početnost by ale podle výpočtu dál stoupala.{" "}
          <SourceLink id={plard}>(Plard a kol. 2014)</SourceLink>
        </p>
        <p>
          Zajíci měniví narážejí na jiný druh nesouladu. Srst mění podle délky dne a na kratší zimu čekají v
          bílém. Mezi 186 zajíci s vysílačkami v Montaně přežilo v odpovídající barvě týden 96 % zvířat, bez
          sněhu a v bílém 89 %. Zatím to na jednoho zajíce vychází v průměru na necelý týden za rok.{" "}
          <SourceLink id={zimova}>(Zimova a kol. 2016)</SourceLink>
        </p>

        <h3 id="kvety-a-opylovaci">Květy a opylovači</h3>
        <p>
          Rostlina bez opylovače ztrácí semena. Na japonském ostrově Hokkaidó vykvétá dymnivka hned po roztání
          sněhu, zatímco čmeláčí královny čekají, až se půda prohřeje asi na 6 °C. V 19 sledovaných jarech
          vytvořilo semena kolem 60 % květů, když se obojí potkalo, a jen asi 30 %, když květy předběhly čmeláky
          o týden. Příčinu potvrdil pokus: ručně opylené květy vytvořily semena v 83 až 88 % případů.{" "}
          <SourceLink id={kudo}>(Kudo a Cooper 2019)</SourceLink>
        </p>
        <p>
          Podobný předstih květů ukázalo měření u Würzburgu v Německu. Na teplejších stráních vykvétal koniklec
          dřív a samice dvou druhů samotářských včel svůj výlet neuspíšily. Vliv na semena tato práce
          nezjišťovala. <SourceLink id={kehrberger}>(Kehrberger a Holzschuh 2019)</SourceLink>
        </p>
        <SpringFigure
          id="graf-ctyri-druhy"
          file="ctyri-druhy"
          height={400}
          alt="Podíl úspěšných jedinců nebo květů při dobrém a špatném načasování. Housenky píďalky podzimní 60 % a 2 %. Srnčata v Champagni 50 % a 24 %. Semena dymnivky v Japonsku 60 % a 30 %. Týdenní přežití zajíce měnivého v Montaně 96 % a 89 %."
        >
          Zelený sloupec ukazuje podíl, který uspěl při dobrém načasování, oranžový při špatném. Každá dvojice
          má vlastní měřítko úspěchu, uvedené nad sloupci. Porovnávat lze sloupce v jedné dvojici, nikoli druhy
          mezi sebou. Hodnoty jsou průměry z původních prací, u dymnivky přibližné. Rozpětí pro tyto dvojice
          studie v textu neuvádějí. Zdroje: <SourceLink id={vandis}>van Dis a kol. 2023</SourceLink>,{" "}
          <SourceLink id={plard}>Plard a kol. 2014</SourceLink>,{" "}
          <SourceLink id={kudo}>Kudo a Cooper 2019</SourceLink>,{" "}
          <SourceLink id={zimova}>Zimova a kol. 2016</SourceLink>.
        </SpringFigure>
        <p>
          U všech čtyř druhů tedy špatné načasování snížilo naději na přežití nebo na semena. Příroda ale na
          tyto ztráty odpovídá na různých místech různě a stejný druh může dopadnout docela jinak.
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <p>
          Druhy, které na sobě závisejí, se někde posunují společně a jinde každý zvlášť. Následující graf
          srovnává pět dlouhých měření ve stejných jednotkách, tedy ve dnech za desetiletí.
        </p>
        <SpringFigure
          id="graf-posuny-dvojic"
          file="posuny-dvojic"
          height={400}
          alt="Posun k dřívějšímu datu ve dnech za desetiletí. Lužní les na Dyji 1961 až 2021: rašení dubu 2,0, sýkory 1,4. Wytham 1961 až 2020: housenky 2,5, sýkory 2,7. Hoge Veluwe 1985 až 2020: housenky 4,1, sýkory 3,2. Champagne 1985 až 2011: květ révy 6, porody srn bez posunu. Jezero Washington 1977 až 2002: řasy 8, perloočky bez posunu."
        >
          Zelený bod ukazuje posun potravy nebo jevu, který ji zastupuje, modrý posun jejího spotřebitele. Čím
          delší je šedá spojnice, tím rychleji se vzdalují. Délka i začátek záznamů se liší, proto graf slouží
          ke srovnání uvnitř dvojic. U porodů srn a perlooček studie žádný časový posun nezjistily a bod leží na
          nule. Rozpětí v grafu není, pro Hoge Veluwe činí směrodatná chyba 1,2 dne u housenek a 0,9 dne u
          sýkor. Zdroje: <SourceLink id={dyje}>Bartošová a kol. 2022</SourceLink>,{" "}
          <SourceLink id={cole}>Cole a kol. 2021</SourceLink>,{" "}
          <SourceLink id={plard}>Plard a kol. 2014</SourceLink>,{" "}
          <SourceLink id={winder}>Winder a Schindler 2004</SourceLink> a vlastní výpočet z dat{" "}
          <SourceLink id={visserData}>Visser a kol. 2021</SourceLink>.
        </SpringFigure>

        <h3 id="wytham">Wytham u Oxfordu</h3>
        <p>
          Sýkory s jarem krok udržet dokážou. V lese Wytham u Oxfordu snášejí o 16 dní dřív než v roce 1961 a
          housenky se uspíšily téměř stejně. Je to tentýž druh ptáka i stejná potrava jako v Hoge Veluwe,
          výsledek je však opačný. Vztah mezi teplotou, listím a hnízděním tedy platí jen pro místo, na kterém
          se změřil. <SourceLink id={cole}>(Cole a kol. 2021)</SourceLink>
        </p>
        <p>
          O tom, kdy je v Británii nesoulad velký, rozhoduje spíš průběh roku než zeměpisná šířka. V neobvykle
          časném jaru 2011 potřebovala mláďata koňader nejvíc potravy 12 dní po jejím vrcholu, v průměrném roce
          dva dny. Mezi jihem a severem ostrova badatelé rozdíl nenašli.{" "}
          <SourceLink id={burgess}>(Burgess a kol. 2018)</SourceLink>
        </p>

        <h3 id="lesni-byliny">Lesní byliny na třech kontinentech</h3>
        <p>
          Byliny v evropských lesích jsou na tom zatím lépe než v Severní Americe. Zápisy z Concordu, které
          začal v 19. století pořizovat Henry David Thoreau, ukazují, že se tam stromy od té doby uspíšily o
          12,9 dne a byliny jen o 5,9 dne. V herbářových sbírkách z Evropy naopak obě skupiny odpovídají na
          oteplení o stupeň skoro stejně, zhruba třemi dny. Shoduje se to s českým výsledkem, podle kterého
          celkově teplejší jaro světlé období nezkracuje.{" "}
          <SourceLink id={heberling}>(Heberling a kol. 2019)</SourceLink>{" "}
          <SourceLink id={lee}>(Lee a kol. 2022)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="jezero-washington">Jezero Washington</h3>
        <p>
          Rozejít se mohou i řasy a drobní korýši ve vodě. V jezeře Washington u Seattlu se jarní rozkvět řas
          uspíšil za 25 let o 20 dní, protože se hladina dřív prohřívá. Perloočky, které se řasami živí, svůj
          vrchol neposunuly. Čím větší byl rozdíl, tím méně jich v květnu bylo. Perloočkami se živí mladé ryby,
          úbytek ryb ale studie neměřila. <SourceLink id={winder}>(Winder a Schindler 2004)</SourceLink>
        </p>

        <h3 id="srovnani-vysledku">Srovnání výsledků</h3>
        <p>
          Studie měří nesoulad každá jinak. Jedna srovnává průměrná data celé populace, jiná jednotlivá hnízda
          nebo květy. Tabulka proto uvádí, k čemu se který výsledek vztahuje.
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="srovnani-nesouladu-podklad">
              <caption>Následky nesouladu podle toho, co studie měřila</caption>
              <thead>
                <tr>
                  <th scope="col">Místo a období</th>
                  <th scope="col">Co se rozešlo</th>
                  <th scope="col">Sledovaný následek</th>
                  <th scope="col">S čím se srovnává</th>
                  <th scope="col">Výsledek</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Hoge Veluwe, sýkory 1985–2020</th><td>potřeba 15–20 dní po housenkách</td><td>potomci, kteří zahnízdili</td><td>průměr téhož roku</td><td>0,51krát (0,35–0,69) <SourceLink id={own}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Hoge Veluwe, sýkory, 38 let</th><td>průměrný nesoulad roku</td><td>růst populace</td><td>roky s menším nesouladem</td><td>vliv neprokázán (P = 0,60) <SourceLink id={reed}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Nizozemsko, lejsek černohlavý 1987–2003</th><td>časný vrchol housenek</td><td>počet hnízdících ptáků</td><td>lesy s pozdním vrcholem</td><td>asi −90 % proti asi −10 % <SourceLink id={both}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Severní Amerika, 41 druhů pěvců 2001–2018</th><td>zeleň o 25 dní dřív</td><td>mláďata na dospělého ptáka</td><td>průměrné načasování</td><td>−12 % (−20 až −4) <SourceLink id={youngflesh}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Champagne, srnčata 1985–2011</th><td>porod 31. května</td><td>přežití do 8 měsíců</td><td>porod do 12. května</td><td>24 % proti 50 % <SourceLink id={plard}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Čtyři nizozemská místa, píďalka 1994–2021</th><td>líhnutí mimo rašení dubu</td><td>růst populace</td><td>rok s líhnutím o den blíž</td><td>+3,7 ± 1,5 % na den <SourceLink id={vandis}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Hokkaidó, dymnivka 1999–2017</th><td>květy 7 dní před čmeláky</td><td>květy se semeny</td><td>roky se souhrou</td><td>asi 30 % proti 60 % <SourceLink id={kudo}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Montana, zajíc měnivý</th><td>bílá srst bez sněhu</td><td>týdenní přežití</td><td>srst v barvě okolí</td><td>89 % proti 96 % <SourceLink id={zimova}>(zdroj)</SourceLink></td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="srovnani-nesouladu-podklad">
            V závorce je u sýkor 95% interval a u severoamerických pěvců 89% interval, u píďalky následuje směrodatná
            chyba. Ostatní studie pro uvedené dvojice hodnot rozpětí v textu neuvádějí. Řádky sledují odlišné následky,
            a proto je nelze seřadit podle velikosti. Oba řádky z Hoge Veluwe vycházejí ze stejné populace.
          </figcaption>
        </figure>
        <p>
          První dva řádky vypadají jako rozpor, oba přitom platí. Nesoulad snižuje úspěch jednotlivých hnízd, a
          přesto se na počtu sýkor v dalším roce nepozná.
        </p>

        <h2 id="ochrana">Co škodu zmenší</h2>
        <p>
          Ztráta závisí na tom, jak se liší citlivost obou druhů, jak dlouho potrava trvá a čím se dá nahradit.
          Pomáhá také menší soupeření. Když z hnízd vylétne méně mladých sýkor, zbylé mají v zimě víc místa i
          potravy a přežije jich větší část. V Hoge Veluwe proto roky s velkým nesouladem na růst populace během
          38 let vliv neměly. Výpočet, který toto vyrovnání vypnul, dával mnohem prudší pokles.{" "}
          <SourceLink id={reed}>(Reed a kol. 2013)</SourceLink>
        </p>
        <p>
          Zásah, který by rozcházení druhů zmenšil, zatím nikdo před a po změřil tak, abychom to uměli doložit.
          Pokus s ochranou a bez ní jsme v otevřených studiích nenašli. Existují ale měření, která porovnávají
          místa s různými podmínkami a ukazují, co má smysl chránit.
        </p>

        <h3 id="zdrave-duby">Zdravé duby a pestřejší potrava</h3>
        <p>
          Sýkory lépe drží krok s jarem v okolí zdravých dubů. Ve Wythamu badatelé ohodnotili stav korun kolem
          hnízdních budek. U zdravých stromů se snáška od roku 1961 uspíšila asi o 20 dní, u dubů v nejhorším
          stavu asi o 15. Zdravé duby přitom nerašily jindy než nemocné a rozdíl nevysvětlila ani výška, svah
          nebo počet dubů. Rozhodoval stav stromů do 75 metrů od budky. Pokus, při kterém by se stromy ošetřily,
          chybí, a proto příčina jistá není. <SourceLink id={cole}>(Cole a kol. 2021)</SourceLink>
        </p>
        <p>
          Kde potrava nestojí hlavně na dubových housenkách, záleží na přesném načasování zřejmě méně. V devíti
          evropských oblastech tvořily housenky v dubových lesích 38 % potravy mladých lejsků a jejich podíl
          během sezóny prudce klesal. V jehličnatých a březových lesích to bylo 24 % a pokles tam badatelé
          nezjistili. Náhrada má ovšem svou cenu, protože mláďata s větším podílem housenek vylétala těžší.{" "}
          <SourceLink id={burger}>(Burger a kol. 2012)</SourceLink>
        </p>

        <h3 id="clenita-krajina">Stráně s různým sluncem</h3>
        <p>
          Členitý terén prodlužuje období květů. V anglické rezervaci Wingate kvetl na každém ze šesti různě
          orientovaných míst chrpa čekánek, hlavní zdroj nektaru pro motýla okáče bojínkového, přibližně 54 dní.
          Na celé ploše dohromady to bylo 68 dní, takže motýl vylétlý dřív našel květy aspoň někde. Na
          kalifornských loukách prodloužily protilehlé stráně kvetení během čtyř let průměrně o 7 dní. Větší
          počet motýlů ani včel tyto práce nedokládají.{" "}
          <SourceLink id={hindle}>(Hindle a kol. 2015)</SourceLink>{" "}
          <SourceLink id={olliff}>(Olliff-Yang a Ackerly 2020)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj od 80. let</h2>
        <p>
          Nesoulad v Hoge Veluwe nejprve rostl a potom se zmenšil. V letech 1985–1994 činil v průměru 3 dny, v
          letech 1995–2014 asi 8 dní a v období 2011–2020, které se s předchozím zčásti překrývá, 6 dní. Sýkory
          snášely stále dřív, ale vrchol housenek se během posledních dvaceti let posouvat přestal. Autoři to
          vysvětlují přirozeným kolísáním podnebí, kvůli kterému se období rozhodující pro housenky na čas
          neoteplovalo. <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          Dlouhodobé posuny kvetení a tahu ptáků shrnuje{" "}
          <Link href="/pozorovani/fenologicke-posuny/#pozorovani">článek o fenologických posunech</Link>.
        </p>
        <SpringFigure
          id="graf-vyvoj"
          file="vyvoj"
          height={520}
          alt="Nahoře nesoulad v Hoge Veluwe v letech 1985 až 2020, který kolísal od −12,5 dne v roce 2017 do 17,6 dne v roce 2007. Průměr 1985 až 1994 činil 3 dny, 1995 až 2014 8 dní a 2011 až 2020 6 dní. Dole index početnosti sýkory koňadry v Česku, který klesl ze 100 v roce 1982 na 70 až 80 v 90. letech a v roce 2025 dosáhl 111."
        >
          Horní sloupce ukazují, o kolik dní přišla potřeba mláďat po vrcholu housenek. Modré sloupce pod nulou
          jsou roky, kdy ptáci housenky předběhli, a pro rok 1991 data chybějí. Dolní čára sleduje početnost
          koňader v Česku vůči roku 1982, svislé úsečky jsou 95% interval odhadu. Oba záznamy pocházejí z
          různých zemí a graf příčinu změny početnosti neukazuje. Zdroje:{" "}
          <SourceLink id={visserData}>data Visser a kol. 2021</SourceLink>, CC0, a{" "}
          <SourceLink id={birds}>Vermouzek a kol. 2026</SourceLink>, CC BY 4.0.
        </SpringFigure>
        <p>
          Českých koňader od roku 1982 přibývalo v průměru o 0,7 ± 0,1 % za rok. Čísla vznikla sčítáním ptáků,
          při kterém se dobrovolníci každé jaro vracejí na stejná místa. Hromadný úbytek tohoto běžného druhu
          tedy neukazují. Jestli by jich bez rozcházení s housenkami přibylo víc, ze sčítání zjistit nelze.{" "}
          <SourceLink id={birdsPaper}>(Vermouzek a kol. 2026)</SourceLink>{" "}
          <SourceLink id={birds}>(početnost českých ptáků)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie a rozdíly výsledků</h2>
        <p>
          Celý řetěz od teploty přes nesoulad po úbytek zvířat je doložený jen výjimečně. Systematický přehled
          prošel 109 prací o suchozemských i vodních druzích. Jen u dvou druhů, sýkory koňadry a lejska
          černohlavého, našel doklady ke všem pěti krokům. Vliv na přežití nebo rozmnožování se zkoumal u
          třetiny ze 132 druhů a skupin, vliv na početnost u deseti. V polovině z těchto deseti případů se
          neprokázal. Všechny práce až na šest pocházely z Evropy a Severní Ameriky.{" "}
          <SourceLink id={samplonius}>(Samplonius a kol. 2021)</SourceLink>
        </p>
        <p>
          Průměr všech druhů tak nesoulad nepotvrzuje. Přehled 54 dvojic druhů zjistil, že se vzdálenost jejich
          sezónních dat v posledních desetiletích mění zhruba o šest dní za desetiletí. V 57 % případů se ale
          druhy sblížily a ve 43 % vzdálily. Spojit velikost změny s místním oteplením se autorům nepodařilo.{" "}
          <SourceLink id={kharouba}>(Kharouba a kol. 2018)</SourceLink>
        </p>
        <p>
          Pro ptáky vychází podobně smíšený obraz. U 201 populací z celého světa klesal v posledních
          desetiletích počet odchovaných mláďat o něco častěji, než stoupal. Hůř na tom byly tažné a velké
          druhy, malým ptákům hnízdícím vícekrát do roka se dařilo spíš lépe. Tyto přehledy se zčásti opírají o
          tytéž dlouhodobé záznamy jako jednotlivé studie v tomto článku.{" "}
          <SourceLink id={halupka}>(Halupka a kol. 2023)</SourceLink>
        </p>
        <p>
          Rozdíl mezi Hoge Veluwe, Wythamem a Dyjí lze vysvětlit místními podmínkami. Autoři z Wythamu ukazují
          na stav stromů, nizozemští na to, že se období důležité pro housenky neoteplovalo stejně jako začátek
          jara. Rozhodlo by souběžné měření housenek, listí a hnízd stejným postupem ve více zemích. Pro odpověď
          článku z toho plyne, že velikost nesouladu nelze z jednoho lesa přenášet na jiný.{" "}
          <SourceLink id={cole}>(Cole a kol. 2021)</SourceLink>{" "}
          <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <p>
          Dřívější jaro je s lidským vlivem na klima spojené pevně. Srovnání záznamů o 145 druzích rostlin a
          živočichů s klimatickým modelem ukázalo, že jejich posun dobře odpovídá výpočtu s emisemi, zatímco
          výpočet s pouhými přirozenými vlivy jej téměř nevysvětluje. U třešní v Kjótu, jejichž kvetení se
          zapisuje přes tisíc let, vyšlo, že je člověk uspíšil asi o 11 dní. Zhruba polovinu z toho způsobila
          teplejší zástavba města. <SourceLink id={root}>(Root a kol. 2005)</SourceLink>{" "}
          <SourceLink id={christidis}>(Christidis a kol. 2022)</SourceLink>
        </p>
        <p>
          Pro nesoulad v Hoge Veluwe jsme takový podíl v žádné studii nenašli, a proto jsme jej spočítali sami.
          Použili jsme 15 klimatických modelů, které roky 2001–2020 vypočítaly dvakrát: s lidským vlivem a jen
          se Sluncem a sopkami. Rozdíl jejich jarních teplot jsme vynásobili změřenými posuny na jeden stupeň.
          Podle prostředního modelu je kvůli člověku v rozhodujícím období tepleji asi o 0,8 °C.{" "}
          <SourceLink id={cmip}>(simulace CMIP6)</SourceLink>{" "}
          <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <SpringFigure
          id="graf-podil-oteplovani"
          file="podil-oteplovani"
          height={330}
          alt="Vypočtený lidský vliv v Hoge Veluwe v letech 2001 až 2020. Vrchol housenek nastává dřív o 4,2 dne, modely dávají 0,3 až 8,4. Hnízdění sýkor začíná dřív o 2,8 dne, rozpětí 0,4 až 4,7. Nesoulad se zvětšil o 2,0 dne, rozpětí −0,1 až 3,7."
        >
          Každý kroužek je výsledek jednoho klimatického modelu, svislá čára prostřední z nich. Vodorovná osa
          udává dny, o které se liší svět s lidským vlivem od světa bez něj. Všechny hodnoty jsou výpočet, žádná
          z nich není záznam. Graf se týká načasování, úbytek mláďat ani ptáků vyčíslený není. Zdroj:{" "}
          <SourceLink id={cmip}>simulace CMIP6</SourceLink> a citlivosti z práce{" "}
          <SourceLink id={visser}>Visser a kol. 2021</SourceLink>.
        </SpringFigure>
        <p>
          Bez lidského vlivu by housenky vrcholily asi o 4 dny později a sýkory by hnízdily asi o 3 dny později.
          Nesoulad by tak v průměru let 2001–2020 činil přibližně 5 dní místo naměřených 7,1. Jeden model
          vychází na nulový rozdíl a nejvyšší odhad je 3,7 dne. Výpočet předpokládá, že změřený vztah k teplotě
          platí i v chladnějším klimatu. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          V Česku lze lidský vliv vyčíslit u teploty. Stejné modely dávají pro průměr března a dubna 2001–2020
          oteplení o 0,9 °C s rozpětím 0,2 až 2,0 °C. Světlé období pod buky z toho odvodit nejde, protože
          závisí na rozdílu mezi oběma měsíci, a teplejší březen je dokonce prodlužuje. Odhad, jak oteplování
          změnilo pravděpodobnost jara jako v roce 2018, jsme nenašli.{" "}
          <SourceLink id={cmip}>(simulace CMIP6)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Doložená cesta tedy končí u načasování. Vyčíslená je teplota a posun jarních dat, chybí výpočet mláďat
          a semen v klimatu bez lidského vlivu. Tím méně lze oteplování připsat určitý úbytek ptáků nebo srn.
          Malým ptákům, kteří hnízdí vícekrát do roka, se navíc při oteplování dařilo spíš lépe a jinde se
          potrava i spotřebitel posouvají společně. <SourceLink id={halupka}>(Halupka a kol. 2023)</SourceLink>{" "}
          <SourceLink id={cole}>(Cole a kol. 2021)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          V Hoge Veluwe se bude nesoulad znovu zvětšovat, pokud oteplování nezpomalí. Při velmi vysokých emisích
          (RCP8.5) vychází pro rok 2095 průměrně 14,6 dne, což se blíží rekordnímu roku 2007. Když se oteplení
          Země zastaví na 1,5 °C, ustálí se nesoulad po polovině století kolem 8 dní. Při středních emisích
          (RCP4.5) výpočet končí rokem 2075 s hodnotou 10 dní.{" "}
          <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>
        </p>
        <SpringFigure
          id="graf-vyhled"
          file="vyhled"
          height={380}
          alt="Nesoulad v Hoge Veluwe ve dnech. Změřený průměr let 2001 až 2020 činí 7,1 dne, v roce 2007 17,6 dne. Výpočet pro rok 2095: 8,0 dne při oteplení o 1,5 °C, 8,7 dne při oteplení o 2 °C a 14,6 dne při velmi vysokých emisích. Pro rok 2075 při středních emisích 10,0 dne."
        >
          Plné body jsou měření, prázdné kroužky výpočet. Osa udává, o kolik dní přijde potřeba mláďat po
          vrcholu housenek. Interval 90 % činí nejvýš půl dne na obě strany a vejde se do kroužku. Zahrnuje jen
          kolísání počasí v jednom klimatickém modelu, skutečná nejistota je větší. Zdroj: tabulka 4 v práci{" "}
          <SourceLink id={visser}>Visser a kol. 2021</SourceLink>.
        </SpringFigure>
        <p>
          Zda by takový rozdíl sýkory zahubil, prověřil samostatný výpočet pro Wytham. Zhruba do 40. let se v
          něm sýkory s housenkami míjejí jen málo a potíže nejsou vidět. Potom potrava začne předbíhat. Při
          vysokých emisích (scénář A1FI) do roku 2100 vyhynulo 17 % vypočtených populací, při nízkých (B1) 0,5
          %. Žádná nepřežila průměrný roční nesoulad větší než 24 dní.{" "}
          <SourceLink id={simmonds}>(Simmonds a kol. 2020)</SourceLink>
        </p>
        <p>
          Oba výpočty se liší tím, zda se ptáci mohou vyvíjet. Ve Wythamu model počítá s okamžitou odpovědí na
          teplotu i s dědičnou změnou, která je ale asi desetkrát slabší a nesoulad jen zpomalí. Pro Hoge Veluwe
          zůstává vztah k teplotě stejný jako dnes. Ani jeden nepočítá s tím, že by sýkory krmily mláďata jinou
          kořistí. <SourceLink id={simmonds}>(Simmonds a kol. 2020)</SourceLink>{" "}
          <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>
        </p>
        <p>
          Pro evropské lesní byliny vychází výhled klidněji. I při velmi vysokých emisích (SSP5-8.5) se podle
          herbářových sbírek světlé období v letech 2081–2100 téměř nezmění, v Severní Americe se zkrátí.
          Výpočet vychází z průměrné jarní teploty, a proto nezachytí roky s chladným březnem a horkým dubnem.{" "}
          <SourceLink id={lee}>(Lee a kol. 2022)</SourceLink>
        </p>
        <p>
          Horší vyhlídky mají druhy, které se neposouvají vůbec. U zajíců v Montaně by podle výpočtu přibývalo
          dnů, kdy jsou bílí bez sněhu, a růst populace by se obrátil. V letech 1999–2002, kdy se tamní zajíci
          počítali, jich meziročně přibývalo o 15 %. Na konci století by jich při velmi vysokých emisích
          (RCP8.5) o 12 % ubývalo, při středních (RCP4.5) by se počet udržel. S rychlejší změnou zbarvení
          výpočet nepočítá. Projekci pro české ptáky, srnčata nebo opylovače jsme nenašli.{" "}
          <SourceLink id={zimova}>(Zimova a kol. 2016)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Nejpevnější částí odpovědi jsou jarní data rostlin a ptáků a zjištění, že se neposouvají stejně.
          Slabším místem je spojení s přežitím, protože pozdní rodiče bývají i jinak slabší. Vliv na početnost
          se ověřoval jen u několika druhů. Český záznam housenek po roce 2007 chybí. Podíl oteplování je
          vyčíslený pro teplotu a z ní odvozené datum a nejvíc v něm záleží na tom, který klimatický model
          použijeme. <SourceLink id={samplonius}>(Samplonius a kol. 2021)</SourceLink>{" "}
          <SourceLink id={egu}>(Bartošová a kol. 2009)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <strong>Krátký český záznam.</strong> Otevřená fenologická data začínají rokem 2014. Dvanáct let
            stačí k popisu roku 2018, vztah k březnové a dubnové teplotě ale stojí jen na dvanácti bodech. Počet
            míst se navíc mezi roky mění. Na 18 místech, která mají buk i sasanku ve všech letech, vychází rok
            2018 rovněž na 9,4 dne. <SourceLink id={chmuFen}>(fenologická data ČHMÚ)</SourceLink>
          </p>
          <p>
            <strong>Sasanka a buk jako zástupci.</strong> Den rozkvětu není den, kdy rostlina začne tvořit
            cukry, a polovina rozvinutých listů ještě neznamená plný stín. Délka světlého období je proto
            srovnávací údaj. Skutečné množství světla u země evidence neměří.{" "}
            <SourceLink id={chmuMetodika}>(metodika ČHMÚ)</SourceLink>
          </p>
          <p>
            <strong>Odhad vrcholu housenek.</strong> Trus pod duby zachytí hlavně druhy, které se na dubech živí
            v korunách. Autoři připouštějí, že se složení housenek mohlo změnit a metoda dnes vrchol popisuje
            méně přesně. Připočtených 33 dní vychází z průměrné velikosti snůšky, takže se skutečný nesoulad
            jednotlivých hnízd o několik dní liší. <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>
          </p>
          <p>
            <strong>Návrat potomků.</strong> Za úspěch se počítá jen mladý pták, který zahnízdil v parku. Kdo se
            odstěhoval, v datech chybí. Pokud by se časně a pozdě vylétlí ptáci stěhovali různě daleko, změnil
            by se i jejich poměr. V nejpozdnější skupině je jen 29 hnízd.{" "}
            <SourceLink id={visserData}>(data z Hoge Veluwe)</SourceLink>
          </p>
          <p>
            <strong>Souběh příčin.</strong> Časné a pozdní páry se liší věkem i kondicí. Rozdíly mezi hnízdy
            proto nadhodnocují samotný vliv potravy. Od kvality rodičů lze oddělit jen pokus, například
            odstranění sněhu nebo ruční opylení u dymnivky.{" "}
            <SourceLink id={kudo}>(Kudo a Cooper 2019)</SourceLink>
          </p>
          <p>
            <strong>Výběr studií.</strong> Dlouhá měření vznikala nejčastěji v budkách pro sýkory a lejsky v
            západní Evropě. Druhy, u nichž je nesoulad nápadný, se zkoumají ochotněji. Přehledy proto neříkají,
            jak častý je jev v přírodě jako celku.{" "}
            <SourceLink id={samplonius}>(Samplonius a kol. 2021)</SourceLink>
          </p>
          <p>
            <strong>Klima bez člověka.</strong> Patnáct modelů dává pro nesoulad −0,1 až 3,7 dne. Rozdíl vzniká
            hlavně tím, jak silně který model otepluje západní Evropu, a u modelů s několika málo běhy také
            přirozeným kolísáním. Nejistota samotných citlivostí by rozpětí ještě rozšířila, v grafu započtená
            není. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <strong>Výhled.</strong> Nizozemská projekce používá jeden klimatický model a dnešní citlivost obou
            druhů. Výpočet pro Wytham vychází ze starší generace scénářů. Změnu potravy, nemocí ani lesů žádný z
            nich neobsahuje. <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
            <SourceLink id={simmonds}>(Simmonds a kol. 2020)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V roce 2018 měly sasanky na 27 českých místech v průměru jen devět dní mezi rozkvětem a olistěním
            buku, zatímco průměr let 2014–2025 byl 23 dní. Rozhodl studený březen, po kterém přišel horký duben.
            Celkově teplejší jaro toto období v českých datech nezkracuje. V lužním lese na Dyji se za šedesát
            let uspíšily duby, byliny i sýkory, každé o jiný počet dní, škodu v potravním řetězci tam ale
            badatelé do roku 2007 nenašli. <SourceLink id={chmuFen}>(fenologická data ČHMÚ)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={dyje}>(Bartošová a kol. 2022)</SourceLink>{" "}
            <SourceLink id={egu}>(Bartošová a kol. 2009)</SourceLink>
          </p>
          <p>
            Druhy se rozcházejí, protože se řídí různými znameními: stromy a housenky teplem až do května,
            sýkory teplem do dubna a srny délkou dne. Na opožděná mláďata pak zbývá méně potravy. V Hoge Veluwe
            měla hnízda opožděná o 15 až 20 dní polovinu průměrného počtu potomků, v Champagni se pozdě narozené
            srnče dožilo osmi měsíců s poloviční nadějí a na Hokkaidu klesl na polovinu podíl květů se semeny.{" "}
            <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
            <SourceLink id={plard}>(Plard a kol. 2014)</SourceLink>{" "}
            <SourceLink id={kudo}>(Kudo a Cooper 2019)</SourceLink>
          </p>
          <p>
            Celé populace takovou ztrátu často vyrovnají, protože zbylá mláďata mají méně soupeřů. Ve Wythamu
            drží sýkory s housenkami krok a českých koňader od roku 1982 přibylo. Ohroženější jsou druhy s
            krátkou sezónou potravy a daleko zimující ptáci, například lejsek černohlavý v nizozemských lesích.
            Pomáhají zdravé duby, pestřejší potrava a stráně s různým sluncem, pokus před zásahem a po něm ale
            chybí. Úplný řetěz od teploty po početnost je doložený jen u dvou druhů.{" "}
            <SourceLink id={reed}>(Reed a kol. 2013)</SourceLink>{" "}
            <SourceLink id={cole}>(Cole a kol. 2021)</SourceLink>{" "}
            <SourceLink id={birds}>(početnost českých ptáků)</SourceLink>{" "}
            <SourceLink id={both}>(Both a kol. 2006)</SourceLink>{" "}
            <SourceLink id={hindle}>(Hindle a kol. 2015)</SourceLink>{" "}
            <SourceLink id={samplonius}>(Samplonius a kol. 2021)</SourceLink>
          </p>
          <p>
            Nesoulad v Hoge Veluwe od 80. let vzrostl a v posledním desetiletí se zmenšil. V letech 2001–2020
            činil 7 dní a lidský vliv k němu podle našeho výpočtu přidal asi 2 dny s rozpětím od nuly téměř po
            4. Do konce století by při velmi vysokých emisích dosáhl 14,6 dne, při oteplení o 1,5 °C by zůstal
            kolem 8 dní. Na české ptáky tato čísla přenést nelze. Chybí k tomu současné měření housenek, listí a
            hnízd na jednom českém místě a výpočet počtu mláďat v klimatu bez lidského vlivu.{" "}
            <SourceLink id={visser}>(Visser a kol. 2021)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
