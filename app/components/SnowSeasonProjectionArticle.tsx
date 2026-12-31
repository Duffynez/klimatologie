import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/snih-v-ceskych-horach";
const observation = "/pozorovani/snehova-pokryvka-a-permafrost";
const mechanism = "/mechanismy/vznik-a-zanik-snehove-pokryvky-na-sousi";
const jenicek = "DOI_10_1016_j_ejrh_2021_100899";
const own = "DATA_Projekce_Snehova_Sezona_2026";
const stations = "DOI_10_5281_zenodo_5109574";
const nedelcev = "DOC_Nedelcev_2026_Disertace";
const urban = "DOI_10_1007_s00704_019_02770_7";
const klein = "DOI_10_1007_s10584_016_1806_y";
const matiu2021 = "DOI_10_5194_tc_15_1343_2021";
const matiu2020 = "DOI_10_3390_atmos11010046";
const matiuHanzer = "DOI_10_5194_hess_26_3037_2022";
const snowDays = "DOI_10_5281_zenodo_6489002";
const crocusData = "DOI_10_5281_zenodo_15190216";
const morin = "DOI_10_1016_j_cliser_2021_100215";
const monteiro = "DOI_10_5194_tc_17_3617_2023";
const marty = "DOI_10_5194_tc_11_517_2017";
const jennings = "DOI_10_1038_s41467_018_03629_7";
const stillinger = "DOI_10_5194_tc_17_567_2023";

type FigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode; ownCalculation?: boolean };

function Figure({ id, file, height, alt, children, ownCalculation }: FigureProps) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children}{" "}
        {ownCalculation && (
          <>
            <a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout výsledky vlastních výpočtů (JSON)</a>
            {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtů (Python)</a>
            {" · "}
          </>
        )}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data převzatá ze studií (JSON)</a>
        {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
      </figcaption>
    </figure>
  );
}

function StudyTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={`${styles.table} ${styles.studyTable}`}>
        <caption>Projekce délky sněhové pokrývky podle definice a výchozího období</caption>
        <thead>
          <tr>
            <th scope="col">Studie a území</th>
            <th scope="col">Veličina</th>
            <th scope="col">Výchozí období</th>
            <th scope="col">Scénář a cílové období</th>
            <th scope="col">Výsledek</th>
            <th scope="col">Co vyjadřuje rozpětí</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Jeníček a kol. 2021<small>59 povodí v Česku, průměrná výška 790 m</small></th>
            <td>Dny, kdy je ve sněhu víc než 5 mm vody</td>
            <td>1980–2005, 131 dní</td>
            <td>Nízké a velmi vysoké emise, 2070–2099</td>
            <td>−22 a −82 dní</td>
            <td>Dva krajní výpočty ze 17 dávají −11 a −92 dní, rozpětí pro jednotlivé scénáře text neuvádí</td>
          </tr>
          <tr>
            <th scope="row">Vlastní výpočet<small>vrchoviny jižně od české hranice, 600–1 000 m</small></th>
            <td>Dny, kdy družice vidí sníh</td>
            <td>2001–2020, 63 dní</td>
            <td>Nízké a velmi vysoké emise, 2071–2100</td>
            <td>−14 a −47 dní</td>
            <td>Nejnižší a nejvyšší výpočet, −29 až −4 dní ze 4 a −57 až −31 dní z 23</td>
          </tr>
          <tr>
            <th scope="row">Matiu a Hanzer 2022<small>celé Alpy, 800–1 000 m</small></th>
            <td>Dny, kdy družice vidí sníh</td>
            <td>2001–2020</td>
            <td>Nízké a velmi vysoké emise, 2071–2100</td>
            <td>−9 a −26 dní</td>
            <td>Rozdíly mezi výpočty, −17 až −3 a −33 až −19 dní</td>
          </tr>
          <tr>
            <th scope="row">Marty a kol. 2017<small>dvě oblasti švýcarských Alp, 1 500 m</small></th>
            <td>Souvislá pokrývka od 1 cm sněhu</td>
            <td>1999–2012</td>
            <td>Vysoké emise podle staršího scénáře A2, kolem roku 2085</td>
            <td>Začátek o 5 týdnů později, konec o 11 týdnů dřív</td>
            <td>Průměr 20 výpočtů, rozpětí uvádí studie v obrázcích</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function SnowSeasonProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          V horských povodích Česka ubude do let 2070–2099 při nízkých emisích v průměru 22 dní se sněhem za rok
          a při velmi vysokých emisích 82 dní, vždy oproti letům 1980–2005. Výchozích 131 dní se tak zkrátí zhruba
          o šestinu, nebo o více než tři pětiny. Výpočet nejbohatší na sníh dává úbytek 11 dní, nejchudší 92 dní.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1 a tabulka 4)</SourceLink>
        </p>
        <p>
          Rozhoduje o tom oteplení, tedy budoucí emise. Zimní teploty v českých horách se drží blízko bodu tání, a proto na několika
          stupních záleží víc než ve vysokých Alpách. Sezona se zkracuje na obou koncích. Při velmi vysokých
          emisích se navíc začne přerušovat i uprostřed zimy.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíly 3.1 a 4.1)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Na úvodní čísla se podíváme ze tří stran. Měření na hranici Šumavy ukážou, že zkracování už probíhá.
          Pak vysvětlíme, jak se z emisí počítají dny se sněhem, a výsledek porovnáme s druhým, odlišně sestaveným výpočtem
          pro vrchoviny těsně za českou hranicí. Nakonec prověříme, jak dobře modely vystihují zimy, které už proběhly.
        </p>

        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#vychozi-stav">Sněhová sezona se zkracuje už dnes</a></li>
              <li><a href="#co-ridi">O délce sezony rozhoduje teplota kolem nuly</a></li>
              <li><a href="#vypocet">Jak se počítají budoucí dny se sněhem</a></li>
              <li><a href="#vysledek">V českých horách ubude 22 až 82 dní</a></li>
              <li><a href="#konce-sezony">Sníh zmizí dřív a zima se přeruší</a></li>
              <li><a href="#vyska">Výš v horách ubude víc dní, ale menší podíl</a></li>
              <li><a href="#prubeh">Scénáře se rozejdou v druhé polovině století</a></li>
              <li><a href="#cesko">Co výpočty říkají o jednotlivých českých horách</a></li>
              <li><a href="#srovnani-s-merenim">Jak modely vystihují minulé zimy</a></li>
              <li><a href="#rozdily-studii">Počty dní se liší, podíl úbytku je podobný</a></li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="vychozi-stav">Sněhová sezona se zkracuje už dnes</h2>
        <p>
          Délku sezony měříme počtem dní, kdy na zemi leží sníh. Na meteorologické stanici ho každé ráno odečte
          pozorovatel nebo přístroj jako výšku pokrývky. Den se počítá, když sníh dosáhne aspoň 1 cm. Tak vzniká
          údaj, který lze srovnávat od zimy k zimě po celá desetiletí. Jak se sleduje plocha, trvání a množství sněhu, popisuje{" "}
          <Link className="text-link" href={`${observation}/#vlastnosti-snehu`}>článek o sněhové pokrývce</Link>.{" "}
          <SourceLink id={matiu2021}>(Matiu a kol. 2021, oddíl 2)</SourceLink>
        </p>
        <p>
          Na bavorské straně Šumavy dní se sněhem ubývá. Německá meteorologická služba tam zveřejňuje denní
          měření, z nichž jsme vybrali všech pět stanic nad 800 m s dostatečně úplným záznamem. Jedna z nich, Finsterau,
          leží proti Kvildě. V grafu sledujte dvě čárkované úsečky, které ukazují průměr dřívějších a pozdějších zim.{" "}
          <SourceLink id={stations}>(data stanic)</SourceLink>
        </p>
        <Figure id="mereni" file="mereni" height={380} ownCalculation alt="Čárový graf počtu dní se sněhem na pěti stanicích v zimách 1962 až 2018. Průměr klesl ze 143 dní v zimách 1962–1990 na 126 dní v zimách 1991–2018, jednotlivé zimy kolísají zhruba mezi 70 a 180 dny">
          Měřený počet dní se sněhem alespoň 1 cm. Tmavá čára je průměr stanic Bischofsreut, Finsterau, Philippsreut,
          Duschlberg a Klingenbrunn, šedý pás ukazuje nejnižší a nejvyšší stanici v každé zimě. Čárkované úsečky
          jsou průměry obou období. Každá stanice má nejméně 45 úplných zim. Zima je označena rokem, ve kterém končí. Graf sestavila Klimatologie.eu, zdroj dat: Deutscher
          Wetterdienst v souboru <SourceLink id={stations}>Matiu a kol. 2021 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Mezi oběma obdobími klesl průměr ze 143 na 126 dní. Za deset let ubývalo 5,8 dne, přičemž 95% interval
          spolehlivosti sahá od 2,4 do 9,7 dne. Takový pokles by při pouhém náhodném střídání zim vznikl velmi vzácně.
          Jednotlivá zima se přesto může od průměru lišit o desítky dní, a proto o změně vypovídají až desetiletí
          měření. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Sníh přitom mizí dřív hlavně na jaře. Poslední den nejdelšího souvislého období se sněhem se na těchto
          stanicích posouvá o 3 až 5,5 dne za desetiletí k začátku roku a na čtyřech z pěti je posun
          statisticky průkazný. Pozdější začátek je průkazný jen na jedné. Stejný rozdíl mezi podzimem a jarem
          našla měření ve švýcarských Alpách.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={klein}>(Klein a kol. 2016, tabulka 1)</SourceLink>
        </p>
        <p>
          Podobný obraz dávají i česká povodí. Ondřej Nedělčev a Michal Jeníček spočítali sníh ve 40 horských
          povodích z měřených teplot a srážek let 1965 až 2014. Období se sněhem se v nich zkracovalo až
          o 6,8 dne za desetiletí, nejvíc kolem 800 m. Příčinou bylo hlavně dřívější odtávání, začátek
          sezony se průkazně neměnil.{" "}
          <SourceLink id={nedelcev}>(Nedělčev 2026, oddíly 5.1 a 6.1)</SourceLink>
        </p>
        <p>
          Všude ale trend průkazný není. V Jizerských horách, v Krkonoších a jejich okolí ubývalo mezi zimami 1961/62
          a 2015/16 dní se sněhem na většině z 17 stanic, z osmi českých však byl pokles průkazný jen na jedné. Na
          nejvyšších vrcholech se počet dní se sněhem neměnil nebo mírně rostl. Nejspíš
          tam zůstává v zimě dost chladno na to, aby dosavadní oteplení sníh neohrozilo. <SourceLink id={urban}>(Urban a kol. 2019, oddíly 3.1 a 4)</SourceLink>
        </p>
        <p>
          Budoucí změny vyjadřujeme v celém článku ve dnech za rok. České projekce je porovnávají s lety 1980–2005.
          Na šumavské hranici připadalo na tyto zimy v průměru 134 dní se sněhem, a modelová hodnota 131 dní
          pro česká povodí je tedy blízko tomu, co lidé v podobné výšce skutečně zažívali. Definice obou čísel
          se mírně liší, jak vysvětlíme u výpočtu.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, tabulka 4)</SourceLink>
        </p>

        <h2 id="co-ridi">O délce sezony rozhoduje teplota kolem nuly</h2>
        <p>
          Sníh na zemi zůstává, dokud ho za zimu napadne víc, než roztaje. Oteplení mění obě strany tohoto účtu. Část srážek,
          které dřív padaly jako sníh, spadne jako déšť. Sníh, který už leží, zároveň dostává víc tepla a taje
          i během zimy. Podrobný výklad obou dějů nabízí{" "}
          <Link className="text-link" href={`${mechanism}/#teplota-a-tani`}>článek o vzniku a zániku sněhové pokrývky</Link>.
        </p>
        <p>
          Hranice mezi sněžením a deštěm leží jen kousek nad nulou. Z milionů hlášení pozemních stanic severní polokoule vychází, že při teplotě
          vzduchu 1 °C sněží stejně často, jako prší. Na většině míst se tato hranice pohybuje mezi −0,4 a 2,4 °C, v suchém vzduchu
          bývá vyšší. Kde se zimní teploty drží těsně pod touto hranicí, změní oteplení o pár stupňů velkou část
          sněžení v déšť. <SourceLink id={jennings}>(Jennings a kol. 2018, abstrakt)</SourceLink>
        </p>
        <p>
          České hory v této citlivé poloze leží. V povodích, pro která existuje projekce, je průměrná teplota chladné
          části roku asi −0,8 °C. Ve výpočtu nejchudším na sníh vystoupí ke konci století na 3,5 °C. Podíl sněhu
          na ročních srážkách tam klesne z 19 na 5 %. Srážek přitom v zimě ubývat nemusí, jen jich většina spadne jako déšť.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, tabulka 4)</SourceLink>
        </p>
        <p>
          Oteplení zkracuje jaro víc než podzim. Na začátku zimy stačí k zahájení sezony několik chladných dní
          se srážkami. Na jaře mizí zásoba nashromážděná za celou zimu, a když je menší a tání začne dřív, oba
          vlivy se sečtou. Na švýcarských stanicích proto sníh mezi lety 1970 a 2015 zmizel o 26 dní dřív, zatímco začátek
          sezony se opozdil o 12 dní.{" "}
          <SourceLink id={klein}>(Klein a kol. 2016, abstrakt a tabulka 1)</SourceLink>
        </p>

        <h2 id="vypocet">Jak se počítají budoucí dny se sněhem</h2>
        <p>
          Výpočet začíná předpokladem o emisích. Česká studie použila tři scénáře: nízké emise (RCP2.6), střední emise (RCP4.5)
          a velmi vysoké emise (RCP8.5). Scénář popisuje, kolik skleníkových plynů bude v ovzduší. Neříká, jak
          pravděpodobný takový vývoj je. Česká povodí se do konce století oteplí přibližně o 1 °C
          při nízkých emisích a o 3,7 °C při velmi vysokých.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíly 2.3 a 3.1)</SourceLink>
        </p>
        <p>
          Budoucí počasí dodávají klimatické modely ve dvou stupních. Globální model spočítá vývoj celé planety v hrubé síti.
          Regionální model převezme jeho výsledky na okrajích Evropy a uvnitř počítá podrobněji, takže lépe vystihne
          pohoří. Každé takové dvojici budeme říkat výpočet. Autoři jich ze srovnávacího projektu EURO-CORDEX
          vzali 17. Deset patří ke středním emisím, šest k velmi vysokým a pro nízké emise mají jediný.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, tabulka 2)</SourceLink>
        </p>
        <p>
          Surový výstup klimatického modelu se od místních měření soustavně odchyluje. Model může být například v zimě trvale o stupeň
          chladnější než skutečnost, a kolem bodu mrazu by to počet dní se sněhem výrazně zkreslilo. Autoři proto teploty
          a srážky upravili tak, aby v minulosti odpovídaly stanicím Českého hydrometeorologického ústavu. Stejnou
          úpravu pak použili i na budoucí roky. <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 2.3)</SourceLink>
        </p>
        <Figure id="postup" file="vypocet" height={620} alt="Pět kroků: emisní scénář, 17 dvojic klimatických modelů, oprava podle stanic, denní sněhový účet v povodí a počet dní se sněhem. Příklad výpočtu nejchudšího na sníh: ze 131 dní zbude 39, ubude tedy 92 dní">
          Cesta od emisí k počtu ztracených dní. Sloupce v posledním rámečku ukazují jediný výpočet, ten nejchudší
          na sníh. Schéma sestavila Klimatologie.eu podle oddílu 2 a tabulek 2 až 4 studie{" "}
          <SourceLink id={jenicek}>Jeníček a kol. 2021</SourceLink>.
        </Figure>
        <p>
          Sníh nakonec počítá hydrologický model HBV-light. Každé povodí rozdělí na výškové pásy po 100 m a v každém vede denní
          účet. Pod prahovou teplotou srážky přidá do sněhové zásoby. Nad ní nechá sníh tát tím rychleji, čím je tepleji.
          Prahové teploty a rychlost tání autoři nastavili podle měřené zásoby sněhu a průtoku řek z let 1980 až 1997 a vyzkoušeli
          na letech 1998 až 2014. <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 2.2)</SourceLink>
        </p>
        <p>
          Den se sněhem je ve studii takový, kdy je v pokrývce víc než 5 mm vody. Tomu odpovídá několik
          centimetrů sněhu, podle jeho hustoty. Počet takových dní se zprůměruje za povodí a za třicetiletí a porovná
          s výchozím obdobím. Ve výpočtu nejchudším na sníh zbude ze 131 dní jen 39, sezona se tedy
          zkrátí o 92 dní.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, tabulky 3 a 4)</SourceLink>
        </p>
        <p>
          Druhý postup obchází hydrologický model. Regionální klimatické modely totiž samy počítají, jak velká část krajiny
          je pod sněhem. Michael Matiu a Florian Hanzer tyto údaje pro Alpy a okolí opravili podle družicových snímků
          z let 2001 až 2020 a převedli do podrobné sítě. Výsledné mapy zveřejnili. Sahají až těsně k české
          hranici a my jsme z nich vybrali vrchoviny ve výšce 600 až 1 000 m od Bavorského lesa
          po rakouské podhůří Novohradských hor.{" "}
          <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíly 2 a 3)</SourceLink>{" "}
          <SourceLink id={snowDays}>(data map)</SourceLink>
        </p>
        <p>
          Oba postupy mají jiný výchozí počet dní. Družice v těchto vrchovinách zachytila v průměru jen 65 dní se
          sněhem za rok, zatímco stanice na horním okraji stejné oblasti měřily kolem 120. Vybraná plocha je v průměru níž,
          období 2001–2020 bylo teplejší a senzor navíc sníh pod hustými korunami stromů často nevidí. Čísla
          z družicového postupu proto čteme jako změnu vůči jejich vlastnímu výchozímu stavu.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={stillinger}>(Stillinger a kol. 2023, oddíly 5.2 a 6.3)</SourceLink>
        </p>

        <h2 id="vysledek">V českých horách ubude 22 až 82 dní</h2>
        <p>
          Rozdíl mezi scénáři je velký. Při nízkých emisích zbude v českých horských povodích na konci století
          přibližně 109 dní se sněhem ze 131, při velmi vysokých asi 49. V prvním případě se sezona zkrátí zhruba o tři týdny,
          ve druhém o necelé tři měsíce. <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1 a tabulka 4)</SourceLink>
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={500} ownCalculation alt="Dva panely. Horská povodí v Česku: −22 dní při nízkých a −82 dní při velmi vysokých emisích, krajní výpočty −11 a −92 dní. Vrchoviny jižně od české hranice: −14 dní s rozpětím −29 až −4 při nízkých a −47 dní s rozpětím −57 až −31 při velmi vysokých emisích">
          Úbytek dní se sněhem do konce století. Panel A: průměr 59 českých povodí a všech výpočtů daného scénáře, šedá
          čára spojuje výpočet nejbohatší a nejchudší na sníh ze všech 17. Panel B: průměr ploch v 600 až 1 000 m, tenká čára spojuje
          nejnižší a nejvyšší výpočet. Délky sloupců mezi panely nesrovnávejte, protože se liší výchozím obdobím i
          definicí dne se sněhem. Graf sestavila Klimatologie.eu z čísel studie{" "}
          <SourceLink id={jenicek}>Jeníček a kol. 2021 (oddíl 3.1, tabulka 4)</SourceLink> a z dat{" "}
          <SourceLink id={snowDays}>Matiu a Hanzer 2022 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Výsledek pro střední emise studie číslem neuvádí a ukazuje ho jen v obrázku. Na všech výpočtech dohromady,
          z nichž většina patří právě ke středním emisím, se sezona zkrátí v průměru o 40 až 60 dní. Výpočet
          nejbohatší na sníh, který dává jen 11 ztracených dní, patří také k tomuto scénáři. I se stejnými emisemi se
          tedy modely mohou výrazně rozejít, protože každý jinak odhaduje místní oteplení a srážky.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 5 a tabulka 4)</SourceLink>
        </p>
        <p>
          Podle družicového postupu ubude ve vrchovinách za hranicí 14 dní při nízkých a 47 dní při velmi vysokých
          emisích. Je to méně než v české studii, protože se začíná z kratší sezony. Na směru změny se
          shoduje všech 27 výpočtů. Při velmi vysokých emisích zbude z dnešních 63 modelových dní v průměru 16.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Úbytek dní přibližně sleduje místní oteplení. V české studii vychází v obou scénářích asi 22 ztracených dní na každý
          stupeň, o který se povodí oteplí. Tento podíl jsme spočítali ze dvou zveřejněných průměrů, takže slouží jen jako
          měřítko, ne jako obecný zákon. Na každou desetinu stupně podle něj připadají asi dva dny.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1)</SourceLink>
        </p>

        <h2 id="konce-sezony">Sníh zmizí dřív a zima se přeruší</h2>
        <p>
          Jarní konec sezony se posune víc než její začátek. Sníh v českých povodích roztaje do konce století v průměru o 17 dní dřív při nízkých
          emisích a o 38 dní dřív při velmi vysokých. Autoři z toho vyvozují, že sezonu zkracuje především dřívější
          odtávání. Největší posun čekají nejvyšší povodí, kde sníh zmizí asi o čtyři týdny dřív.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Dřívější tání ale celý úbytek nevysvětlí. Při nízkých emisích připadá na jaro 17 z 22 ztracených dní. Při
          velmi vysokých je to jen 38 z 82, takže 44 dní musí zmizet jinde. Část chybí na podzim a část uprostřed
          zimy, kdy holá země střídá sníh. Kolik dní připadá na které období, studie nerozepisuje.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Odpověď nabízejí měsíční údaje z regionálních modelů. Pro vrchoviny za hranicí jsme z nich sečetli, kolik
          dní se sněhem má dnes a na konci století každý měsíc. V grafu porovnejte vždy šedý sloupec s barevnými
          vedle něj. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure id="mesice" file="mesice" height={420} ownCalculation alt="Sloupcový graf dní se sněhem v měsících říjen až duben. Leden má dnes asi 20 dní, při nízkých emisích 16 a při velmi vysokých 7. Únor 17, 14 a 6 dní, prosinec 13, 11 a 4 dny, březen 10, 7 a 3 dny">
          Průměrný počet dní se sněhem v jednotlivých měsících. Šedé sloupce platí pro roky 2001–2020, barevné pro 2071–2100.
          Svislé čáry spojují nejnižší a nejvyšší výpočet, u nízkých emisí ze 4, u velmi vysokých z 23. Výpočet vychází z hrubší
          sítě modelů, a roční součet se proto od předchozího grafu liší asi o tři dny. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={snowDays}>Matiu a Hanzer 2022 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Při velmi vysokých emisích zmizí nejvíc dní uprostřed zimy. Leden přijde v průměru o 13 dní se sněhem
          a únor o 11, březen o 7. V lednu tak zbude přibližně týden sněhu místo dnešních téměř tří. Zima
          se tedy zkracuje od krajů a zároveň se rozpadá na kratší období se sněhem.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Tento rozpad vysvětluje i rozdíl v české studii. Dokud souvislá zásoba vydrží do jara, ubývá hlavně
          jarních dní. Jakmile je zima příliš teplá na to, aby se zásoba vytvořila, chybějí dny po celou sezonu. Sezona
          pak přestane být jedním souvislým obdobím od prvního do posledního sněhu. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1)</SourceLink>
        </p>

        <h2 id="vyska">Výš v horách ubude víc dní, ale menší podíl</h2>
        <p>
          Nadmořská výška účinek oteplení mění dvojím způsobem. Výš leží sníh déle, takže může
          ubýt víc dní. Zároveň tam zůstává chladněji, a proto větší část sezony přetrvá. Česká povodí pokrývají jen úzký rozsah výšek, proto jsme oba účinky sledovali v severovýchodních
          Alpách, nejbližších vysokých horách, které mapy zahrnují.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure id="podle-vysky" file="vyska" height={480} ownCalculation alt="Dny se sněhem v šesti výškových pásmech severovýchodních Alp. Mezi 600 a 800 m klesnou při velmi vysokých emisích z 54 na 21, tedy o 61 %, mezi 1 600 a 1 800 m ze 167 na 92, tedy o 45 %. Při nízkých emisích klesnou o 14 až 21 %">
          Počet dní se sněhem v severovýchodních Alpách podle nadmořské výšky. Svislá tmavá čárka je průměr let 2001–2020,
          body průměry let 2071–2100 a vodorovné čáry rozpětí výpočtů. Vpravo je změna v procentech. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={snowDays}>Matiu a Hanzer 2022 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Při velmi vysokých emisích ztratí nejnižší pásmo kolem 700 m asi 33 dní, pásmo kolem 1 700 m přes 70 dní.
          Dole to však znamená zánik tří pětin sezony, nahoře necelé poloviny. Pod 1 000 m zbude na konci
          století méně než měsíc se sněhem, kolem 1 700 m stále asi tři měsíce.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Hranice spolehlivého sněhu se tak posune vzhůru. Při velmi vysokých emisích bude mít pásmo mezi 1 400 a 1 600 m
          zhruba stejně dlouhou sezonu, jakou má dnes pásmo o 400 m níž. České hory této výšky
          dosahují jen na nejvyšších hřebenech Krkonoš, Jeseníků a Králického Sněžníku. Všechny české horské obce leží níž,
          tedy tam, kde výpočet ukazuje větší podíl ztracené sezony.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="prubeh">Scénáře se rozejdou v druhé polovině století</h2>
        <p>
          Do poloviny století se sezona zkrátí při nízkých i při velmi vysokých emisích. Rozdíl mezi scénáři potom roste, protože
          při nízkých emisích se oteplování téměř zastaví, zatímco při velmi vysokých pokračuje. Průběh teploty rozebírá{" "}
          <Link className="text-link" href="/projekce/globalni-otepleni/">projekce globálního oteplení</Link>. Panel A ukazuje dny se
          sněhem ve vrchovinách za hranicí ve dvou obdobích. Panel B sleduje spojitě největší zásobu vody ve sněhu
          v českých pohořích, kterou počítá sněhový model Crocus.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure id="casovy-prubeh" file="prubeh" height={620} ownCalculation alt="Panel A: dny se sněhem klesnou ze 63 v letech 2001–2020 na 46 při nízkých a 33 při velmi vysokých emisích v letech 2041–2070 a na 48 a 16 v letech 2071–2100. Panel B: největší zásoba sněhu v českých pohořích klesne do konce století přibližně na 84 % při nízkých, 65 % při středních a 31 % při velmi vysokých emisích">
          Průběh úbytku sněhu. Panel A: počet dní se sněhem ve výšce 600 až 1 000 m jižně od české hranice. Panel B: největší
          zimní zásoba vody ve sněhu v 53 bodech českých pohoří ve výšce 600 až 1 200 m, průměr vždy 21 po sobě jdoucích zim, sto procent odpovídá průměru zim
          1981–2005. Průběh pro nízké emise stojí jen na dvou výpočtech, a proto u něj pás nekreslíme. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={snowDays}>Matiu a Hanzer 2022</SourceLink> a <SourceLink id={crocusData}>Evin a kol. 2025</SourceLink> (oboje CC BY 4.0).
        </Figure>
        <p>
          Při nízkých emisích se úbytek po polovině století zastaví. V letech 2041–2070 chybí ve vrchovinách za hranicí
          16 dní, na konci století 14, což je v mezích kolísání totéž. Při velmi vysokých emisích se ztráta naopak prohloubí ze 30 na
          47 dní. Emise nadcházejících desetiletí tedy rozhodují hlavně o zimách na konci století.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          V polovině století se výsledky obou scénářů ještě překrývají. Výpočet s nejmenším úbytkem při velmi
          vysokých emisích ztrácí 13 dní, výpočet s největším úbytkem při nízkých 24 dní. Rozdíly mezi modely a přirozené
          kolísání zim jsou v té době srovnatelně velké jako vliv emisí. Na konci století už se rozpětí nepřekrývají.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="cesko">Co výpočty říkají o jednotlivých českých horách</h2>
        <p>
          Zveřejněná projekce dní se sněhem platí pro průměr 59 povodí ve většině českých pohoří. Leží
          v průměrné výšce od 491 do 1 297 m a studie čísla pro jednotlivá pohoří v textu neuvádí. Pro konkrétní
          místo proto průměr slouží jako vodítko: nízko položené povodí ztratí větší podíl sezony, vysoko
          položené víc dní na jaře. <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíly 2.1 a 3.1, tabulka 1)</SourceLink>
        </p>
        <p>
          Vlastní výpočet ze sněhového modelu Crocus dává pro česká pohoří podobný obraz. Model popisuje sníh po
          vrstvách a počítá, kolik energie dostává ze slunce, vzduchu a půdy. Z veřejných dat jsme vybrali 53 bodů v devíti
          pohraničních krajích. Data obsahují největší zásobu vody ve sněhu za zimu, délku sezony v nich
          nenajdeme. Porovnali jsme průměr let 2070–2099 se zimami 1981–2005.{" "}
          <SourceLink id={morin}>(Morin a kol. 2021, oddíl 2)</SourceLink>{" "}
          <SourceLink id={crocusData}>(data Evin a kol. 2025)</SourceLink>
        </p>
        <p>
          Zásoba sněhu klesne v průměru o 16 % při nízkých, o 34 % při středních a o 67 % při velmi
          vysokých emisích. S výškou se podíl mění jen mírně. Při velmi vysokých emisích ztrácejí
          nejnižší polohy asi 71 % zásoby a nejvyšší asi 63 %.
          Ani hřebeny českých hor tedy úbytku neuniknou.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Menší zásoba a kratší sezona spolu souvisejí, protože méně sněhu na jaře roztaje dřív. Co úbytek zásoby
          znamená pro vodu v řekách, rozebírá{" "}
          <Link className="text-link" href="/projekce/letni-prutok/">projekce letního průtoku</Link>. Novější generaci
          klimatických modelů, označovanou CMIP6, zatím žádná otevřeně dostupná studie délky sněhové sezony v českých
          horách nevyužila. Alespoň jsme takovou práci při rešerši nenašli.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíly 3.1 a 3.2)</SourceLink>
        </p>

        <p>
          Jak zimní sníh zásobuje řeky v létě, sleduje mezi důsledky článek{" "}
          <Link className="text-link" href="/dusledky/snih-a-letni-prutoky/#cesta">Zimní sníh a letní průtoky řek</Link>. Tento článek zůstává u počtu dní se sněhem.
        </p>

        <h2 id="srovnani-s-merenim">Jak modely vystihují minulé zimy</h2>
        <p>
          Projekci lze zkoušet na zimách, které už proběhly. První otázka zní, zda model sněhu poháněný skutečným počasím
          vypočte takový sníh, jaký stanice naměřily. Pro Šumavu jsme takovou zkoušku udělali sami. Vzali jsme tři stanice
          na bavorské straně a výpočet modelu Crocus pro stejný okres a výšku. Srovnávali jsme největší výšku sněhu v každé zimě,
          protože tu obsahují obě sady dat.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure id="srovnani" file="srovnani-s-merenim" height={560} ownCalculation alt="Panel A: největší výška sněhu v zimách 1962 až 2015, měření má průměr 109 cm, model 73 cm, obě čáry kolísají společně. Panel B: trend 1971–2015 je v měření −7,6 cm za desetiletí, v modelu se skutečným počasím −6,9 cm a v osmi výpočtech s klimatickými modely od −7,7 do +2,4 cm">
          Měřená a vypočtená největší výška sněhu za zimu na hranici Šumavy. Plná čára a plný bod patří měření na stanicích Bischofsreut,
          Finsterau a Philippsreut, čárkovaná čára a dutý bod modelu Crocus poháněnému rekonstrukcí skutečného počasí. Modré body ukazují
          výpočty, v nichž počasí dodaly klimatické modely. Zimy s neúplným měřením chybějí. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={stations}>Matiu a kol. 2021</SourceLink> (měření: Deutscher Wetterdienst) a{" "}
          <SourceLink id={crocusData}>Evin a kol. 2025</SourceLink> (oboje CC BY 4.0).
        </Figure>
        <p>
          Model spolehlivě pozná bohatou zimu od chudé. Obě čáry stoupají a klesají společně, korelace mezi nimi je 0,86,
          přičemž hodnota 1 by znamenala dokonalý souběh. Sněhu má ale model méně, v průměru 73 cm proti naměřeným 109.
          Projekce proto uvádíme jako změnu vůči minulosti téhož modelu, kde se stálá odchylka z velké části
          odečte. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Dlouhodobou změnu výšky sněhu model také zachytil podobně. V zimách 1971–2015 klesala v měření o 7,6 cm za desetiletí,
          v modelu o 6,9 cm. Interval obou trendů ovšem zahrnuje i nulu, protože výška sněhu kolísá mezi zimami víc
          než počet dní. Shoda proto podporuje směr, velikost změny s jistotou neověřuje.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Klimatické modely mají horší výchozí pozici, protože nevědí, která zima byla skutečně studená. V osmi výpočtech
          vyšly trendy za stejné zimy od poklesu o 7,7 cm po růst o 2,4 cm za desetiletí. Rozptyl
          ukazuje, jak silně může několik desetiletí ovlivnit náhoda. Jeden výpočet proto budoucnost nevystihne a potřebujeme jich mnoho.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Přímo délku sezony prověřila měření v Alpách. Nejdelší souvislé období se sněhem se tam v nízkých a středních
          polohách zkracovalo mezi lety 1968 a 2017 asi o 7 dní za desetiletí. Sněhové modely poháněné rekonstrukcemi počasí
          tento trend vystihly. Celkovou délku sezony však oproti družicím nadhodnocovaly, protože v nich sníh na jaře taje příliš pozdě.
          Samotná rekonstrukce ERA5 navíc zkracování přehnala více než dvojnásobně.{" "}
          <SourceLink id={monteiro}>(Monteiro a Morin 2023, oddíly 3.2 a 3.3.3)</SourceLink>
        </p>
        <p>
          Sníh v samotných regionálních klimatických modelech potřebuje opravu. Srovnání s družicí ukázalo, že průběh roku
          vystihují dobře, jednotlivé modely však mají sněhu trvale příliš, nebo málo. Pod 1 000 m za to může hlavně chybná
          teplota. Proto autoři map, ze kterých čerpáme, výstupy nejprve opravili podle družicových snímků a dva modely
          s nevěrohodným sněhem z průměrů vyřadili.{" "}
          <SourceLink id={matiu2020}>(Matiu a kol. 2020, výsledky)</SourceLink>{" "}
          <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíl 2.3)</SourceLink>
        </p>
        <p>
          Pro hlavní odpověď z toho plyne, že směru a pořadí scénářů lze věřit víc než přesnému počtu dní. Česká studie svůj model
          nastavila i ověřila podle měřené zásoby sněhu, shodu však uvádí jen v příloze. Práce, která by porovnala měřený úbytek
          dní se sněhem v českých horách s klimatickými modely za stejné roky, zatím chybí.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 2.2)</SourceLink>
        </p>

        <h2 id="rozdily-studii">Počty dní se liší, podíl úbytku je podobný</h2>
        <p>
          Různé práce udávají pro podobnou výšku velmi odlišné počty ztracených dní. Při velmi vysokých emisích je to v českých povodích
          82 dní, ve vrchovinách za hranicí 47 a v průměru celých Alp ve výšce 800 až 1 000 m jen 26. Rozdíl vypadá jako
          rozpor. Tabulka však ukazuje, že se práce liší definicí dne se sněhem, výchozím obdobím nebo územím.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1)</SourceLink>{" "}
          <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíl 4.3)</SourceLink>
        </p>
        <StudyTable />
        <p>
          Největší vliv má výchozí stav. Česká studie začíná v chladnějších letech 1980–2005 a zahrnuje tedy i oteplení, které mezitím
          nastalo. Družicové mapy začínají až v letech 2001–2020, kdy už byla část sezony pryč. Kde sníh vydrží
          jen dva měsíce, nemůže ubýt 82 dní. Smysluplnější je proto porovnat, jaký podíl výchozí sezony zmizí.
        </p>
        <Figure id="srovnani-studii" file="srovnani-studii" height={520} ownCalculation alt="Panel A, dny se sněhem při nízkých a velmi vysokých emisích: horská povodí v Česku −17 a −63 %, vrchoviny u hranice −23 a −75 %, celé Alpy v 800 až 1 000 m −22 a −64 %. Panel B, největší zásoba vody ve sněhu: česká povodí −29 a −68 %, česká pohoří v modelu Crocus −16, −34 a −67 % při nízkých, středních a velmi vysokých emisích">
          Úbytek do konce století jako podíl výchozího stavu téže práce. V panelu A se práce liší definicí dne se sněhem
          i výchozím obdobím, a proto porovnávejte jen řádovou velikost podílu. V panelu B jde o stejnou veličinu v téměř shodných obdobích.
          Podíly pro česká povodí v panelu A jsme spočítali ze zveřejněných dní dělením 131. Graf sestavila
          Klimatologie.eu z čísel prací <SourceLink id={jenicek}>Jeníček a kol. 2021</SourceLink>,{" "}
          <SourceLink id={matiuHanzer}>Matiu a Hanzer 2022 (CC BY 4.0)</SourceLink> a z dat{" "}
          <SourceLink id={crocusData}>Evin a kol. 2025 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          V podílech se postupy sbližují. Při velmi vysokých emisích zmizí podle všech tří prací 63 až 75 % dní se sněhem, při nízkých
          17 až 23 %. Také největší zásoba vody ve sněhu vychází při velmi vysokých emisích téměř stejně ve dvou odlišných
          sněhových modelech, z nichž jeden počítá tání z teploty a druhý z toků energie.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíl 4.3)</SourceLink>
        </p>
        <p>
          Shoda má omezenou váhu, protože všechny tři postupy čerpají z regionálních modelů projektu EURO-CORDEX. Kdyby tyto
          modely společně podcenily oteplení evropských zim, chybovaly by všechny stejným směrem. Nezávislé jsou naopak ve způsobu výpočtu
          sněhu a v měřeních, podle kterých byly opraveny. Shoda tedy potvrzuje převod oteplení na sníh, nikoli
          samotné oteplení.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 2)</SourceLink>{" "}
          <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíly 2 a 3)</SourceLink>
        </p>
        <p>
          Jiné modely i jiný scénář použila švýcarská studie z roku 2017 a dospěla ke stejnému obrazu. Ve výšce 1 500 m
          podle ní sníh koncem století napadne o 5 týdnů později a zmizí o 11 týdnů dřív. Větší posun tedy i zde připadá na jaro.{" "}
          <SourceLink id={marty}>(Marty a kol. 2017, oddíl 3)</SourceLink>
        </p>
        <p>
          Snížení emisí podle této práce více než polovinu ztráty odvrátí: při udržení globálního oteplení pod 2 °C by výšky sněhu ubylo asi 30 %, bez něj 70 %. Také zde tedy o budoucích
          zimách rozhodují hlavně emise, stejně jako v české studii a ve výpočtech pro vrchoviny u hranice. <SourceLink id={marty}>(Marty a kol. 2017, abstrakt a oddíl 3)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Nejjistější je směr. Sezona se zkracuje v měření i ve všech výpočtech budoucnosti a příčina je dobře známá.
          O velikosti změny na konci století rozhodují hlavně emise a rozdíly mezi klimatickými modely.
          Výsledek pro nízké emise stojí v české studii na jediném výpočtu a v našich výpočtech na dvou až čtyřech, a proto jeho rozpětí
          neznáme spolehlivě. Modely sněhu navíc zjednodušují les, v němž se velká část českého horského sněhu nachází.{" "}
          <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 4.4 a tabulka 2)</SourceLink>{" "}
          <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíly 4.3 a 4.4)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <strong>Emise a klimatické modely.</strong> Autoři české studie připisují největší část nejistoty globálním a regionálním
            modelům a volbě scénáře. Změna srážek se mezi výpočty a povodími pohybuje od −12 do +28 %. Víc zimních srážek může
            v nejchladnějších polohách úbytek sněhu zmírnit. Průměry scénářů navíc vycházejí z různých sad modelů, takže rozdíl mezi
            nízkými a velmi vysokými emisemi zčásti odráží i výběr modelů.{" "}
            <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 4.4 a tabulka 2)</SourceLink>
          </p>
          <p>
            <strong>Malý počet výpočtů pro nízké emise.</strong> Autoři družicového postupu upozorňují, že jejich čtyři výpočty rozptyl
            možných výsledků nejspíš podhodnocují. V modelu Crocus jsou pro nízké emise dokonce jen dva.
            Rozpětí v našich grafech je vždy rozdíl mezi nejnižším a nejvyšším výpočtem, nikoli interval pravděpodobnosti.{" "}
            <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíl 4.3)</SourceLink>
          </p>
          <p>
            <strong>Zjednodušené tání.</strong> HBV-light počítá tání jen z teploty. Jeho nastavení odpovídá podmínkám let 1980
            až 1997 a výpočet předpokládá, že bude platit i v podstatně teplejších zimách. Tento předpoklad nelze na dosavadních měřeních
            ověřit v plném rozsahu. Podporuje ho shoda s modelem Crocus, který tání počítá z energie.{" "}
            <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 2.2)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <strong>Les a družice.</strong> Družice pod hustými korunami sníh často přehlédne. Mapy opravené podle ní proto mohou
            mít v lesnatých pohraničních horách příliš krátkou výchozí sezonu. Relativní změnu to ovlivní méně než počet dní. Autoři map také předpokládají, že se
            krajinný pokryv do konce století nezmění. Rozpad smrkových lesů tedy v projekcích není.{" "}
            <SourceLink id={stillinger}>(Stillinger a kol. 2023, oddíly 5.2 a 6.3)</SourceLink>{" "}
            <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíly 4.3 a 4.4)</SourceLink>
          </p>
          <p>
            <strong>Území družicového výpočtu.</strong> Mapy končí na 48,6° severní šířky a české území téměř nezahrnují. Vybraných
            2 000 km² leží v Bavorsku a Rakousku. Na severní Čechy a Moravu, kde je zima o něco jiná,
            výsledek přímo přenést nelze. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <strong>Model Crocus.</strong> Autoři datového souboru uvádějí, že jeho sníh nebyl po Evropě formálně a podrobně ověřen.
            Naše zkouška na třech stanicích ukázala dobré rozlišení zim, ale podhodnocenou výšku sněhu. Pro ostatní česká pohoří
            jsme takovou zkoušku neprovedli.{" "}
            <SourceLink id={morin}>(Morin a kol. 2021, oddíl 4)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <strong>Měřené trendy.</strong> Trend stanic jsme určili jako prostřední hodnotu sklonů mezi všemi dvojicemi zim,
            takže ho neovlivní jedna výjimečná zima. Průkaznost jsme posuzovali testem Mannovým–Kendallovým na hladině 5 %.
            Výběr pěti stanic popisuje hranici Šumavy, nikoli celé Česko. Přes 800 alpských stanic však
            ukazuje stejný směr, trvání sněhu se na nich zkracovalo o 5,6 % za desetiletí.{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={matiu2021}>(Matiu a kol. 2021, abstrakt)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Sněhová sezona v horských povodích Česka se do let 2070–2099 zkrátí oproti letům 1980–2005 v průměru o 22 dní při
            nízkých a o 82 dní při velmi vysokých emisích. Krajní výpočty dávají 11 a 92 dní z výchozích 131.{" "}
            <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1 a tabulka 4)</SourceLink>
          </p>
          <p>
            Rozhoduje teplota kolem bodu tání, která mění sněžení v déšť a urychluje tání. Sníh mizí hlavně dřív na jaře.
            Při velmi vysokých emisích se sezona přerušuje i v lednu a únoru. Níž položená místa ztratí větší podíl sezony,
            vyšší víc dní.{" "}
            <SourceLink id={jenicek}>(Jeníček a kol. 2021, oddíl 3.1)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Zkracování už probíhá. Na pěti stanicích u šumavské hranice ubývalo v zimách 1962–2018 asi 6 dní se sněhem za
            desetiletí. Do poloviny století bude úbytek pokračovat v obou scénářích, potom se při nízkých emisích
            zastaví a při velmi vysokých prohloubí. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Směru změny a rozdílu mezi scénáři lze věřit. Jiný postup dává pro vrchoviny za hranicí i pro Alpy podobný
            podíl ztracených dní, sdílí však stejnou skupinu klimatických modelů. Sněhový model na Šumavě dobře rozlišil bohaté a chudé zimy, ale
            sněhu měl méně než stanice. Přesný počet dní je proto méně jistý, zejména pro nízké emise, které stojí na jediném až čtyřech výpočtech.{" "}
            <SourceLink id={matiuHanzer}>(Matiu a Hanzer 2022, oddíl 4.3)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
