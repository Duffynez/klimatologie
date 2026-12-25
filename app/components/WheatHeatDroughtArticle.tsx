import Link from "next/link";
import { SourceLink } from "./SourceLink";

const czechWinterWheat = [
  ["2012", "746 002", "3 234 859", "4,34"],
  ["2013", "788 422", "4 530 773", "5,75"],
  ["2014", "790 690", "5 222 695", "6,61"],
  ["2015", "778 200", "5 054 568", "6,50"],
  ["2016", "809 111", "5 315 630", "6,57"],
  ["2017", "785 499", "4 529 524", "5,77"],
  ["2018", "773 678", "4 227 344", "5,46"],
  ["2019", "814 517", "4 716 450", "5,79"],
  ["2020", "774 638", "4 799 253", "6,20"],
  ["2021", "709 537", "4 589 859", "6,47"],
  ["2022", "801 578", "4 938 549", "6,16"],
  ["2023", "778 972", "5 106 909", "6,56"],
];

export function WheatHeatDroughtArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#ruzyne">Pokus v Praze-Ruzyni</a>
                <ul>
                  <li><a href="#teplota-porostu">Teplota porostu</a></li>
                </ul>
              </li>
              <li>
                <a href="#ceska-sklizen">Česká sklizeň</a>
                <ul>
                  <li><a href="#rok-2018">Rok 2018</a></li>
                  <li><a href="#sklizne-2012-2023">Sklizně 2012 až 2023</a></li>
                  <li><a href="#sucho-od-roku-1961">Sucho a výnosy od roku 1961</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropa">Evropské sklizně</a>
                <ul>
                  <li><a href="#evropa-2018">Rok 2018</a></li>
                  <li><a href="#sucha-a-vedra-1964-2015">Sucha a vedra 1964 až 2015</a></li>
                </ul>
              </li>
              <li><a href="#kveteni-a-rust-zrna">Horko při kvetení a při růstu zrna</a></li>
              <li>
                <a href="#souhrn-pokusu">Souhrn pokusů s horkem a suchem</a>
                <ul>
                  <li><a href="#stupen-otepleni">Výnos na stupeň oteplení</a></li>
                </ul>
              </li>
              <li>
                <a href="#vliv-oteplovani">Vliv oteplování</a>
                <ul>
                  <li><a href="#evropske-vynosy">Evropské výnosy 1989 až 2009</a></li>
                  <li><a href="#kazachstan">Severní Kazachstán</a></li>
                </ul>
              </li>
              <li><a href="#vyhled">Výhled pro Evropu</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="ruzyne">Pokus v Praze-Ruzyni</h2>
        <p>
          Na pokusném poli Výzkumného ústavu rostlinné výroby v Praze-Ruzyni pěstovali Gabriela Kurešová
          a její kolegové v letech 2018 až 2021 ozimou pšenici ve třech variantách. Lišily se jen tím,
          kolik vody měly rostliny od kvetení do zralosti. Kontrolní parcely dostaly to, co napršelo.
          Nad parcely určené pro sucho najížděl při vydatnějším dešti pojízdný přístřešek s průhlednou
          střechou. Třetí skupinu parcel vědci zavlažovali hadicemi položenými mezi řádky. Odrůda, půda
          i počasí nad polem zůstaly společné. Rozdíl ve sklizni proto lze připsat vodě.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(Kurešová a kol. 2022, oddíly 2.1 až 2.3)</SourceLink>
        </p>
        <p>
          Jeden milimetr srážek znamená litr vody na metr čtvereční. V roce 2018 odvedl přístřešek
          ze suchých parcel 92 mm deště. Zavlažované parcely dostaly navíc 234 mm vody, aby vlhkost
          půdy do hloubky 90 centimetrů neklesla pod 70 % zásoby, kterou půda dokáže rostlinám
          poskytnout. Na suchých parcelách nechali vědci tuto zásobu klesnout pod 30 %. Po odkvětu
          ji kořeny postupně vyčerpaly až k hranici, za kterou už rostlina vodu z půdy nezíská.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(množství vody a vlhkost půdy, oddíl 2.2)</SourceLink>
        </p>
        <p>
          Výnos se udává v tunách zrna na hektar, tedy na plochu 100 krát 100 metrů. Vědci jej přepočítali
          ze sklizně pokusných parcel. Kontrolní variantu opakovali na čtyřech parcelách, suchou
          a zavlažovanou na dvou. Tabulka ukazuje odrůdu Rebel v roce 2018, který byl ze čtyř
          sledovaných let v Ruzyni nejsušší a nejteplejší.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(uspořádání pokusu a počasí, oddíly 2.3 a 3.1)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="ruzyne-podklady">
              <caption>Ozimá pšenice Rebel v Praze-Ruzyni v roce 2018. Tři varianty téhož polního pokusu</caption>
              <thead>
                <tr><th scope="col">Voda od kvetení</th><th scope="col">Výnos (t/ha)</th><th scope="col">Teplota porostu (°C)</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Vydatnější déšť zachycený přístřeškem</th><td>4,12</td><td>36,05</td></tr>
                <tr><th scope="row">Jen déšť</th><td>7,03</td><td>32,70</td></tr>
                <tr><th scope="row">Déšť a závlaha</th><td>8,19</td><td>26,90</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="ruzyne-podklady">
            Výnos je průměr z opakovaných parcel. Teplotu porostu změřili vědci termokamerou kolem poledne
            na začátku růstu zrn. V původních tabulkách mají varianty označení S, C a IR.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(tabulka 3 pro výnos, tabulka 4 pro teplotu porostu)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Pšenice, kterou od kvetení chránil před vydatnějším deštěm přístřešek, dala 4,12 tuny
          z hektaru. Oproti 7,03 tuny na kontrolních parcelách
          chybělo 2,91 tuny, tedy 41 %. Závlaha přidala ke kontrolnímu výnosu 1,16 tuny, přibližně 17 %.
          I pšenice odkázaná na déšť tedy v roce 2018 trpěla nedostatkem vody. Podobně dopadla druhá
          odrůda Ponticus s výnosy 3,85, 7,01 a 7,50 tuny. V průměru všech čtyř let sklidili vědci
          ze suchých parcel přibližně dvě třetiny toho, co z kontrolních.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(tabulka 3 a oddíl 3.2)</SourceLink>
        </p>

        <h3 id="teplota-porostu">Teplota porostu</h3>
        <p>
          Poslední sloupec tabulky ukazuje, že voda rozhodovala také o teplotě samotných rostlin.
          Vědci mířili termokamerou na porost z výšky asi půl metru. Měřili mezi dvanáctou
          a čtrnáctou hodinou za jasné oblohy a slabého větru. Suchý porost měl 36,05 °C, zavlažovaný
          26,90 °C. Parcely přitom ležely vedle sebe pod stejným sluncem a ve stejném vzduchu.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(postup měření v oddíle 2.4, hodnoty v tabulce 4)</SourceLink>
        </p>
        <p>
          Rozdíl devíti stupňů vysvětluje výpar. Rostlina s dostatkem vody ji odpařuje listy
          a přeměna kapalné vody v páru odebírá listům teplo. Když voda v půdě dojde, výpar zeslábne
          a list se na slunci ohřeje víc.{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#energie-a-voda">Stejný děj zesiluje vedro nad vyschlou krajinou</Link>.
          Teplota porostu je proto jiná veličina než teplota vzduchu z meteorologické stanice,
          kterou{" "}
          <Link href="/pozorovani/vlny-veder/#mereni-teploty">čidlo měří ve stínu radiačního krytu</Link>.
          Tentýž horký den znamená pro žíznivou pšenici vyšší teplotu listů a klasů než pro pšenici
          s vodou.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(teplota porostu jako ukazatel nedostatku vody, oddíl 4.2)</SourceLink>
        </p>
        <p>
          Ruzyňský pokus tedy měnil vodu a teplota rostlin se měnila s ní. Kolik ze ztráty 2,91 tuny
          způsobil nedostatek vody pro růst zrna a kolik vyšší teplota pletiv, z něj určit nelze.
          Ve čtyřletém průměru byly suché parcely teplejší než kontrolní o něco přes jeden stupeň,
          28,24 oproti 27,07 °C, a zavlažované měly 24,36 °C. Teplejší porost dával nižší výnos
          ve všech letech, souvislost však byla většinou příliš slabá, aby ji šlo odlišit od náhody.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(průměrné teploty a korelace s výnosem, oddíl 3.3)</SourceLink>
        </p>

        <h2 id="ceska-sklizen">Česká sklizeň</h2>
        <p>
          Pokus na jednom poli ukazuje, co nedostatek vody udělá se sousedními parcelami.
          Kolik zrna se sklidilo v celé zemi, zjišťuje statistika. V této části postupujeme
          od roku ruzyňského pokusu k dvanácti po sobě jdoucím sklizním a potom k rozboru
          českých výnosů od roku 1961.
        </p>

        <h3 id="rok-2018">Rok 2018</h3>
        <p>
          Český statistický úřad zveřejňuje konečné údaje o sklizni za celou zemi i podle krajů.
          V roce 2018 se ozimá pšenice sklízela z 773 678 hektarů a sklidilo se 4 227 344 tun zrna. Podíl obou čísel
          dává průměrný výnos 5,46 tuny na hektar. Celková sklizeň v tunách a výnos na hektar
          jsou dva různé údaje. Sklizeň může klesnout i proto, že zemědělci osejí menší plochu.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2018">(ČSÚ, tabulka 8, řádek Česká republika)</SourceLink>
        </p>
        <p>
          Celostátní průměr spojuje pole s různou půdou, odrůdami, hnojením i srážkami. Rozdíl mezi
          5,46 tuny v celém Česku a 7,03 tuny na ruzyňských kontrolních parcelách proto vypovídá
          hlavně o rozdílu mezi běžným polem a malou pokusnou parcelou na úrodné černozemi.
          Účinek sucha ukazuje až srovnání uvnitř pokusu, kde se parcely lišily jedinou podmínkou.
          Ze statistiky naopak poznáme, kolik zrna se v zemi skutečně sklidilo. Pokus na jednom poli
          na tuto otázku neodpoví.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2018">(celostátní výnos)</SourceLink>{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(stanoviště a půda pokusu, oddíl 2.1)</SourceLink>
        </p>

        <h3 id="sklizne-2012-2023">Sklizně 2012 až 2023</h3>
        <p>
          Zda byl rok 2018 výjimečný, ukáže srovnání s okolními lety. Český statistický
          úřad zveřejňuje sklizňovou plochu, sklizeň a výnos ozimé pšenice za každý rok
          ve stejném členění.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2023">(ČSÚ, tabulka 1, řádek Pšenice setá ozimá)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="sklizne-podklady">
              <caption>Ozimá pšenice v Česku v letech 2012 až 2023</caption>
              <thead>
                <tr><th scope="col">Rok</th><th scope="col">Plocha (ha)</th><th scope="col">Sklizeň (t)</th><th scope="col">Výnos (t/ha)</th></tr>
              </thead>
              <tbody>
                {czechWinterWheat.map(([year, area, harvest, yieldTons]) => (
                  <tr key={year}><th scope="row">{year}</th><td>{area}</td><td>{harvest}</td><td>{yieldTons}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="sklizne-podklady">
            Výnos je podíl sklizně a plochy. Pro rok 2018 vychází 4 227 344 děleno 773 678,
            tedy 5,46 tuny na hektar. Průměr dvanácti zaokrouhlených výnosů v tabulce je 6,02 tuny.{" "}
            <SourceLink id="DATA_CSU_Sklizen_2023">(původní tabulka ČSÚ)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Výnos 5,46 tuny z roku 2018 je druhý nejnižší v tabulce. Pod průměrem dvanácti
          let leží o 0,56 tuny, přibližně o 9 %. Níž skončil jen rok 2012 se 4,34 tuny.
          Nejvyšší výnos, 6,61 tuny, přinesl rok 2014. Mezi nejhorším a nejlepším rokem
          je tedy rozdíl přes dvě tuny na hektar. Tabulka sama příčiny neuvádí. Zachycuje
          výsledek počasí, odrůd, hnojení i škůdců dohromady.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2023">(sloupec hektarových výnosů)</SourceLink>
        </p>
        <p>
          Na stejné tabulce je vidět rozdíl mezi výnosem a sklizní. V roce 2021 oseli
          zemědělci ozimou pšenicí nejmenší plochu, 709 537 hektarů. Výnos 6,47 tuny patřil
          k nejvyšším, a přesto se sklidilo 4,59 milionu tun, méně než v roce 2019 s výnosem
          5,79 tuny. Kdo sleduje jen celkovou sklizeň, připsal by tento pokles počasí
          neprávem.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2023">(řádky 2019 a 2021)</SourceLink>
        </p>

        <h3 id="sucho-od-roku-1961">Sucho a výnosy od roku 1961</h3>
        <p>
          Delší období prozkoumala Vera Potopová s kolegy.
          Výnosy hlavních plodin z let 1961 až 2006, které po krajích eviduje Český statistický
          úřad, porovnali s ukazateli sucha z 56 meteorologických stanic. Výnosy dlouhodobě
          rostly. Autoři proto od každého ročního výnosu odečetli dlouhodobý
          trend a sledovali jen odchylku od něj. Za projev sucha považovali roky, kdy
          odchylka klesla pod stanovenou mez.{" "}
          <SourceLink id="DOI_10_1007_s00704_009_0148_3">(Potopová a kol. 2010, data a metody)</SourceLink>
        </p>
        <p>
          Ozimá pšenice podle této práce potřebuje nejvíc vláhy od konce dubna do poloviny
          června. Sucho v květnu a červnu se na jejích výnosech projevilo zřetelně. Sucho
          v roce 2007 se s citlivou fází plodin minulo a výnosy výrazně nesnížilo. O ztrátě tak rozhoduje i u celostátní
          sklizně načasování, stejně jako v pokusech s jednotlivými rostlinami, které popisujeme
          níže.{" "}
          <SourceLink id="DOI_10_1007_s00704_009_0148_3">(citlivá období plodin a roky sucha)</SourceLink>
        </p>

        <h2 id="evropa">Evropské sklizně</h2>
        <h3 id="evropa-2018">Rok 2018</h3>
        <p>
          Sucho a horko roku 2018 zasáhly velkou část Evropy. Damien Beillouin s kolegy
          shromáždil výnosy devíti plodin z 1 435 okresů a krajů v 17 evropských zemích,
          celkem přes 82 000 ročních údajů. Každý výnos porovnal s dlouhodobým trendem
          v téže oblasti. Za mimořádně nízký považoval výnos, který patří mezi desetinu
          nejhorších odchylek od trendu v dané oblasti.{" "}
          <SourceLink id="DOI_10_1098_rstb_2019_0510">(Beillouin a kol. 2020, data a metody)</SourceLink>
        </p>
        <p>
          V severní a východní Evropě spadlo v roce 2018 do této nejhorší desetiny téměř
          40 % ploch ozimé pšenice a ječmene. Autoři to řadí k největším souběžným neúrodám
          posledních desetiletí. V jižní Evropě naopak po deštivém jaru přes čtvrtinu ploch
          pšenice, tritikale, ovsa nebo žita dosáhlo výnosů z nejlepší desetiny. Celková
          evropská produkce obilovin proto klesla jen o 8 % proti průměru předchozích pěti
          let. Ztráty na severu a východě autoři spojují se souběhem suchého a teplého
          jara a suchého horkého léta.{" "}
          <SourceLink id="DOI_10_1098_rstb_2019_0510">(výsledky pro rok 2018 a vliv počasí)</SourceLink>
        </p>

        <h3 id="sucha-a-vedra-1964-2015">Sucha a vedra 1964 až 2015</h3>
        <p>
          Teresa Brásová s kolegy spojila roční statistiky sklizně 28 zemí Evropské unie
          od Organizace OSN pro výživu a zemědělství s mezinárodní databází katastrof.
          Pro každé sucho a každou vlnu veder z let 1964 až 2015 srovnala výnos v roce
          události s výnosy v okolních letech v téže zemi. Výnos obilovin byl v roce se suchem
          v průměru o 9 % nižší a v roce s vlnou veder o 7,3 % nižší. U pšenice vyšel
          při suchu a vedru dohromady výnos nižší o 9,6 % a produkce o 11,3 %.{" "}
          <SourceLink id="DOI_10_1088_1748_9326_abf004">(Brásová a kol. 2021, výsledky pro obiloviny a pšenici)</SourceLink>
        </p>
        <p>
          Ztráty se v čase zvětšovaly. V letech 1964 až 1990 klesla produkce obilovin
          v roce se suchem nebo vedrem v průměru o 3,6 %, v letech 1991 až 2015 o 9,8 %.
          Povodně se na výnosech obilovin průkazně neprojevily. Studie pracuje s ročními
          součty za celé státy. Sucho, které zasáhlo jen část země, se v nich rozředí
          a seznam událostí závisí na tom, co bylo do databáze katastrof nahlášeno.{" "}
          <SourceLink id="DOI_10_1088_1748_9326_abf004">(vývoj ztrát a omezení dat)</SourceLink>
        </p>

        <h2 id="kveteni-a-rust-zrna">Horko při kvetení a při růstu zrna</h2>
        <p>
          Účinek samotného horka zkoumají pokusy, v nichž vědci ohřejí jen část porostu
          a sklizeň porovnají s neohřátou částí. V australském Adelaide postavili Hasim Talukder a jeho kolegové v roce 2009 nad části
          polního porostu průhledné komory. Teplotu v nich na jediný den postupně zvýšili až na 35 °C,
          tři hodiny ji udrželi a potom nechali klesnout. Jedny parcely takto ohřáli těsně před
          kvetením, jiné sedm až deset dní po něm. U čtyř odrůd pak porovnali sklizeň s neohřátými
          parcelami. Po horku před kvetením byl výnos podle odrůdy nižší o 18 až 35 %, po horku
          na začátku růstu zrna o 19 až 30 %. Zrna byla lehčí a v části květů se zrno
          vůbec nezaložilo. Kolik vody bylo při pokusu v půdě, autoři neuvádějí.{" "}
          <SourceLink id="2010_Talukder_Horko_Kveteni">(Talukder a kol. 2010, souhrn výsledků)</SourceLink>
        </p>
        <p>
          Zrno pšenice se vyvíjí ve dvou krocích. V prvních dnech po odkvětu se v něm dělí buňky,
          teprve potom je rostlina plní škrobem. Christine Girousseová z francouzského výzkumného
          ústavu INRAE vystavila pšenici odrůdy Récital horku v každém z obou období zvlášť. Rostliny
          rostly venku v nádobách o ploše dvou metrů čtverečních pod průhledným krytem a měly dostatek
          vody. Po čtyři dny za sebou je vždy na čtyři hodiny ohřála na 38 °C.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0285218">(Girousseová 2023, uspořádání pokusu)</SourceLink>
        </p>
        <p>
          Po horku přibližně pět dní po odkvětu vzniklo v zrnu o 37 % méně buněk. Ty ale narostly
          větší a zralé zrno vážilo 40,8 miligramu oproti 42,6 miligramu u neohřátých rostlin.
          Takový rozdíl nelze odlišit od běžného kolísání mezi zrny. Po horku přibližně 23 dní
          po odkvětu, kdy se zrno plnilo, vážilo zralé zrno 36,1 miligramu, o 15 % méně. Stejné
          čtyři horké dny tedy měly různý následek podle toho, v jaké fázi zrno zastihly. Pokus
          sledoval jedinou odrůdu a zrna ze střední části klasu.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0285218">(počet buněk na obr. 5, hmotnost zrn v tabulce 1)</SourceLink>
        </p>

        <h2 id="souhrn-pokusu">Souhrn pokusů s horkem a suchem</h2>
        <p>
          Arisede Chisaka s kolegy hledal pokusy, které na stejné pšenici
          vyzkoušely všechny čtyři možnosti: běžné podmínky, samotné sucho, samotné horko a obojí
          současně. V databázích Web of Science a Scopus prošli 2 483 záznamů. Podmínky splnilo
          36 prací z let 1984 až 2023 se 141 čtveřicemi takových variant. Ruzyňský pokus samostatnou
          variantu s horkem neměl.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(Chisaka a kol. 2026, výběr studií)</SourceLink>
        </p>
        <p>
          Autoři spojili výsledky pro výnos a jeho složky, například počet zrn. Oproti běžným podmínkám
          vyšel v průměru pokles o 22 % při suchu, o 27 % při horku a o 49 % při obojím současně.
          V polních pokusech byly poklesy menší než v nádobách, 17, 22 a 38 % oproti 24, 32 a 53 %.
          Průměr tedy závisí na tom, které pokusy a ukazatele do něj vstoupí. Jednotlivé výsledky
          se navíc lišily mnohem víc, než by odpovídalo náhodě, a doba, kdy stres přišel, vysvětlila
          jen malou část těchto rozdílů.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(společné odhady a rozdíly mezi pokusy)</SourceLink>
        </p>
        <p>
          Ztráta při horku a suchu současně se v průměru blížila součtu obou samostatných ztrát.
          Při mírném stresu bývala o něco větší než součet. Když obě samostatné ztráty dohromady
          přesáhly asi 37 %, zůstávala společná ztráta pod jejich součtem. Autoři to z velké části
          připisují prosté mezi: výnos nemůže klesnout pod nulu, takže dvě velké ztráty
          se nemohou celé sečíst.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(vztah mezi součtem a společnou ztrátou)</SourceLink>
        </p>

        <h3 id="stupen-otepleni">Výnos na stupeň oteplení</h3>
        <p>
          Jiný souhrn se ptal, jak se světový výnos změní s každým stupněm globálního
          oteplení. Chuang Zhao s 28 spoluautory porovnal čtyři nezávislé postupy:
          modely plodin počítané pro celou zeměkouli, modely pro jednotlivá místa,
          statistické vztahy mezi výnosy a teplotou a polní pokusy s ohříváním porostu.
          Pro pšenici se odhady pohybovaly od 4,1 do 7,8 % ztráty na jeden stupeň. Společný
          průměr činí 6,0 % s nejistotou 2,9 procentního bodu. Pro Francii vyšlo stejných
          6,0 %.{" "}
          <SourceLink id="DOI_10_1073_pnas_1701762114">(Zhao a kol. 2017, obr. 2 a výsledky pro pšenici)</SourceLink>
        </p>
        <p>
          Tyto odhady platí pro samotnou teplotu. Nepočítají s tím, že vyšší koncentrace
          oxidu uhličitého podporuje růst rostlin, ani s novými odrůdami a posunem setí.
          Shoda čtyř různých postupů je důvodem věřit směru a přibližné velikosti účinku.
          Skutečný vývoj výnosů určí také to, co odhady záměrně vynechávají.{" "}
          <SourceLink id="DOI_10_1073_pnas_1701762114">(předpoklady odhadu)</SourceLink>
        </p>

        <h2 id="vliv-oteplovani">Vliv oteplování</h2>
        <p>
          Pokusy ukazují, co horko a sucho s pšenicí udělají. Kolik zrna chybí kvůli oteplování,
          je jiná otázka. Odpověď vyžaduje spojit výnosy s tím, jak se počasí v dané oblasti
          dlouhodobě změnilo.
        </p>

        <h3 id="evropske-vynosy">Evropské výnosy 1989 až 2009</h3>
        <p>
          Růst výnosů pšenice a ječmene se v Evropě v posledních desetiletích zpomalil.
          Frances Mooreová a David Lobell zkoumali, jakou roli v tom hrálo klima.
          Z výnosů evropských regionů za roky 1989 až 2009 odvodili, jak výnos reaguje
          na teplotu a srážky během růstu. Potom spočítali, jak se v každém regionu
          teplota a srážky za tu dobu posunuly. Trendy klimatu podle jejich výpočtu snížily
          celoevropský výnos pšenice o 2,5 % a ječmene o 3,8 %. Kukuřici a cukrové řepě
          mírně pomohly.{" "}
          <SourceLink id="DOI_10_1073_pnas_1409606112">(Mooreová a Lobell 2015, výsledky pro čtyři plodiny)</SourceLink>
        </p>
        <p>
          Klima podle autorů vysvětluje přibližně desetinu zpomalení růstu výnosů pšenice
          a ječmene. Zbytek připisují hlavně změnám zemědělské politiky a tomu, že se výnosy
          blíží hranici možností. Mezi regiony jsou velké rozdíly. V Itálii se oteplení
          spojilo s úbytkem srážek. Ztrátu tam autoři v diskusi uvádějí jako nejméně 5 %, v závěru
          jako nejméně 10 %. Ve Spojeném království
          a Irsku byl vliv malý. Studie popisuje vliv pozorovaných trendů teploty a srážek.
          Jakou jejich část způsobil člověk, sama neurčuje.{" "}
          <SourceLink id="DOI_10_1073_pnas_1409606112">(podíl klimatu a regionální rozdíly)</SourceLink>
        </p>

        <h3 id="kazachstan">Severní Kazachstán</h3>
        <p>
          Podíl oteplování způsobeného člověkem vyčíslila Paula Romanovská s kolegy pro tři
          oblasti severního Kazachstánu, kde se pěstuje jarní pšenice. Z úředních
          statistik výnosů za roky 1993 až 2019 odvodili, jak výnos v jednotlivých letech souvisel
          se šesti ukazateli počasí, většinou z období od května do září. Patřily k nim nejvyšší denní teploty, noční
          minima v době kvetení a zrání, srážky a počet patnáctidenních suchých období v první fázi růstu.{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(Romanovská a kol. 2024, data a statistický model)</SourceLink>
        </p>
        <p>
          Do tohoto vztahu pak dosadili počasí ze dvou klimatických modelů. Každý model spočítal
          padesát průběhů se skutečným vývojem skleníkových plynů a dalších lidských vlivů a padesát
          průběhů bez nich. Rozdíl mezi oběma sadami udává, o kolik by sklizeň byla vyšší v klimatu
          bez lidského vlivu. Za roky 2000 až 2019 vyšla produkce pšenice v těchto oblastech nižší
          o 6,2 % podle jednoho modelu a o 8,2 % podle druhého. Rozhodly vyšší noční teploty v době
          kvetení a zrání a silnější horko. Srážek v modelech se skutečným vývojem naopak přibylo,
          hlavně od ledna do března.{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(srovnání obou klimat, obr. 9 a 10)</SourceLink>
        </p>
        <p>
          Výsledek platí pro kazašskou jarní pšenici a pro vztah mezi počasím a výnosem, jaký tam
          panoval v uplynulých desetiletích. Statistický vztah vysvětlil při kontrole na letech,
          ze kterých nebyl odvozen, přibližně polovinu meziročního kolísání výnosu. Nezahrnuje vliv
          vyšší koncentrace oxidu uhličitého na růst rostlin. Pro českou ozimou pšenici, která kvete
          a dozrává dříve a v jiném podnebí, by bylo třeba stejný postup provést s českými výnosy
          a počasím.{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(ověření modelu a omezení studie)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled pro Evropu</h2>
        <p>
          Co čeká evropskou pšenici kolem poloviny století, počítal tým Heidi Webberové
          osmi různými modely růstu pšenice. Modely pokryly zemědělskou půdu 27 zemí
          Evropské unie v síti po 25 kilometrech. Autoři srovnali období 2040 až 2069
          s lety 1981 až 2010 při třech scénářích emisí a dnešních odrůdách. Výnos
          ozimé pšenice vyšel v průměru o 4 % vyšší, pokud modely započítaly příznivý
          účinek oxidu uhličitého na růst, a o 9 % nižší bez něj. Kukuřici vyšel pokles
          asi o 20 % v obou případech.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_06525_2">(Webberová a kol. 2018, hlavní výsledky)</SourceLink>
        </p>
        <p>
          Hlavním klimatickým omezením výnosu zůstává v těchto výpočtech sucho. V nejhorších
          letech zvyšuje ztrátu u pšenice asi o pět procentních bodů a vyšší koncentrace
          oxidu uhličitého ji nevyrovná. Modely nepočítají s chorobami ani s poléháním
          porostu a předpokládají, že zavlažovaná pole mají vody vždy dost.
          Výsledek je projekce pro průměr Evropské unie. O tom, jak dopadne pšenice
          v Česku nebo v konkrétním suchém roce, vypovídá jen omezeně.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_06525_2">(sucho, horko a omezení modelů)</SourceLink>
        </p>

        <p>
          Hlavní nejistoty se u jednotlivých kroků liší. V Ruzyni stojí výsledek na malém počtu
          parcel v jednom roce a na jednom poli. Statistiky sklizně zachycují výsledek
          všech vlivů dohromady. Souhrn pokusů spojuje velmi rozdílné podmínky.
          Kazašský odhad závisí na dvou klimatických modelech a na statistickém vztahu, který část
          kolísání výnosu nevysvětluje. Závěr o tom, že nedostatek vody po odkvětu výnos snižuje,
          se opírá hlavně o ruzyňský pokus. Souhrn pokusů dokládá účinek sucha obecně. Velikost ztráty platí vždy jen pro dané podmínky.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(počet opakování)</SourceLink>{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(rozdíly mezi pokusy)</SourceLink>{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(omezení odhadu)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Co omezuje srovnání a jak ověřit podklady</summary>
          <p>
            Pro kontrolu ruzyňských čísel otevřete v článku tabulku 3. Řádky jsou seřazené podle
            variant C, S a IR a odrůd, sloupec 2018 uvádí u odrůdy Rebel hodnoty 7,03, 4,12 a 8,19
            se směrodatnou odchylkou. Podíl 4,12 a 7,03 je 0,586, ztráta tedy činí 41 %.
            Suchá a zavlažovaná varianta měly jen dvě opakování, proto odchylka u nich popisuje
            rozdíl mezi dvěma parcelami. Souhrn článku uvádí pro čtyřletý průměr suchých parcel
            67 % kontrolního výnosu, oddíl 3.2 uvádí 68 %. V textu proto píšeme o dvou třetinách.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(tabulka 3, souhrn a oddíl 3.2)</SourceLink>
          </p>
          <p>
            Teplotu porostu měřili vědci v určenou denní dobu, takže jednotlivé odrůdy a roky
            nezastihli vždy ve stejné fázi vývoje. Hodnoty v naší tabulce pocházejí z jediného
            termínu měření. Sami autoři uvádějí, že průběžné měření po celou dobu růstu zrna
            by o porostu vypovídalo lépe.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(diskuse k měření teploty, oddíl 4.2)</SourceLink>
          </p>
          <p>
            V tabulce 8 Českého statistického úřadu najdete v řádku „Česká republika“ sklizňovou
            plochu 773 678 hektarů, výnos 5,46 tuny na hektar a sklizeň 4 227 344 tun. Vydělením
            sklizně plochou vyjde 5,464. Stejná tabulka uvádí i kraje, například Středočeský
            s výnosem 5,54 tuny na hektar.{" "}
            <SourceLink id="DATA_CSU_Sklizen_2018">(tabulka 8, pšenice ozimá podle krajů)</SourceLink>
          </p>
          <p>
            V souhrnu pokusů chyběl u části výsledků údaj o rozptylu a autoři jej museli odhadnout.
            V mnoha polních pokusech se horko navozovalo pozdějším setím. Pozdě zasetá pšenice
            ale roste také při jiné délce dne a jiném slunečním svitu, takže se účinek teploty mísí
            s dalšími vlivy. V nádobách se horko často udržovalo mnoho hodin denně, déle než
            při běžném denním chodu teploty na poli.{" "}
            <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(omezení zařazených pokusů)</SourceLink>
          </p>
          <p>
            Adelaidský pokus popisuje krátký příspěvek z konference a zachycuje jediný rok měření.{" "}
            <SourceLink id="2010_Talukder_Horko_Kveteni">(text příspěvku)</SourceLink>{" "}
            V kazašské studii má jeden z klimatických modelů podle autorů příliš vysokou citlivost
            na skleníkové plyny, takže může ztrátu nadhodnocovat. Druhý ji má při dolním okraji
            pravděpodobného rozmezí. Autoři uvádějí oba výsledky vedle sebe.{" "}
            <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(volba klimatických modelů, oddíl 4)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V Praze-Ruzyni dala v roce 2018 ozimá pšenice Rebel 7,03 tuny zrna z hektaru, když měla
            jen déšť. Na sousedních parcelách, které od kvetení chránil před vydatnějším deštěm
            přístřešek, to bylo 4,12 tuny, o 41 % méně. Se závlahou výnos vzrostl na 8,19 tuny. Suchý porost byl v poledne
            o devět stupňů teplejší než zavlažovaný, protože se neochlazoval výparem. Pokus tak
            ukazuje účinek vody. Teplota rostlin se měnila spolu s ní a její samostatný podíl
            z něj nevyčteme.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(pokus v Ruzyni, tabulky 3 a 4)</SourceLink>
          </p>
          <p>
            Samotné horko snížilo sklizeň také v pokusech, kde vědci ohřívali jen část porostu.
            V Adelaide stačil jediný den s teplotou do 35 °C kolem kvetení a výnos čtyř odrůd klesl
            o 18 až 35 %. Ve Francii zrno pšenice s dostatkem vody sneslo čtyři horké dny krátce po odkvětu bez průkazné ztráty hmotnosti, stejné horko
            při plnění zrna ji snížilo o 15 %. Souhrn 36 prací udává průměrný pokles o 22 % při suchu,
            o 27 % při horku a o 49 % při obojím. Tato čísla závisejí na zařazených pokusech
            a v polních podmínkách vycházela nižší.{" "}
            <SourceLink id="2010_Talukder_Horko_Kveteni">(horko kolem kvetení)</SourceLink>{" "}
            <SourceLink id="DOI_10_1371_journal_pone_0285218">(horko při růstu zrna)</SourceLink>{" "}
            <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(souhrn pokusů)</SourceLink>
          </p>
          <p>
            V Česku se v roce 2018 sklidilo 4,23 milionu tun ozimé pšenice při průměrném výnosu
            5,46 tuny na hektar. Byl to druhý nejnižší výnos z let 2012 až 2023 a ležel asi
            9 % pod jejich průměrem. V severní a východní Evropě patřila téhož roku téměř
            na 40 % ploch ozimé pšenice a ječmene sklizeň k nejhorší desetině. V zemích
            Evropské unie byl v letech se suchem výnos obilovin v průměru o 9 % nižší
            a ztráty se od šedesátých let zvětšily.{" "}
            <SourceLink id="DATA_CSU_Sklizen_2023">(české sklizně 2012 až 2023)</SourceLink>{" "}
            <SourceLink id="DOI_10_1098_rstb_2019_0510">(Evropa v roce 2018)</SourceLink>{" "}
            <SourceLink id="DOI_10_1088_1748_9326_abf004">(sucha a vedra v Evropské unii)</SourceLink>
          </p>
          <p>
            Jakou část českého výsledku způsobilo oteplování, zatím doložit neumíme. Trendy
            klimatu snížily evropský výnos pšenice za roky 1989 až 2009 podle jednoho odhadu
            o 2,5 %. Pro severní Kazachstán vyšla produkce pšenice za roky 2000 až 2019 vlivem
            oteplování způsobeného člověkem nižší o 6 až 8 %. Na každý stupeň globálního
            oteplení připadá podle čtyř nezávislých postupů ztráta kolem 6 % světového výnosu,
            pokud se nezapočítá účinek oxidu uhličitého a přizpůsobení pěstitelů. Projekce
            pro Evropskou unii k polovině století vycházejí od zisku 4 % po ztrátu 9 %
            právě podle toho, zda tento účinek zahrnou. Odhad pro Česko by vyžadoval spojit
            české výnosy s počasím v době kvetení a růstu zrna a porovnat skutečné klima
            s klimatem bez lidského vlivu.{" "}
            <SourceLink id="DOI_10_1073_pnas_1409606112">(evropské výnosy)</SourceLink>{" "}
            <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(severní Kazachstán)</SourceLink>{" "}
            <SourceLink id="DOI_10_1073_pnas_1701762114">(ztráta na stupeň oteplení)</SourceLink>{" "}
            <SourceLink id="DOI_10_1038_s41467_018_06525_2">(projekce)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
