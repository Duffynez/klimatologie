import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/horko-sucho-a-vynos-psenice";

const own = "DATA_Dusledky_Psenice_2026";
const ruzyne = "DOI_10_3390_agronomy12122941";
const domaninek = "DOI_10_3390_agriculture13071315";
const csuHistory = "DATA_CSU_Zemedelstvi_1918_2024";
const eurostat = "DATA_Eurostat_Vynosy_Obilovin";
const csu2018 = "DATA_CSU_Sklizen_2018";
const csu2023 = "DATA_CSU_Sklizen_2023";
const csu2026 = "DATA_CSU_Odhad_Sklizne_2026";
const chmuT = "DATA_CHMU_Denni_Teploty_Profesionalni";
const chmuP = "DATA_CHMU_Denni_Srazky";
const potop = "DOI_10_1007_s00704_009_0148_3";
const riedesel23 = "DOI_10_1371_journal_pone_0288202";
const riedesel24 = "DOI_10_1088_1748_9326_ad24d0";
const talukder = "2010_Talukder_Horko_Kveteni";
const girousse = "DOI_10_1371_journal_pone_0285218";
const chisaka = "DOI_10_1016_j_agrformet_2026_111189";
const beillouin = "DOI_10_1098_rstb_2019_0510";
const bras = "DOI_10_1088_1748_9326_abf004";
const benari = "DOI_10_1038_s41467_018_04087_x";
const tack = "DOI_10_1088_1748_9326_aa8d27";
const rezaei = "DOI_10_1088_1748_9326_10_2_024012";
const zhao = "DOI_10_1073_pnas_1701762114";
const moore = "DOI_10_1073_pnas_1409606112";
const nagpal = "DOI_10_1088_2752_5295_ae541a";
const kazakhstan = "DOI_10_1088_2752_5295_ad53f7";
const russia = "DOI_10_1088_1748_9326_aec17c";
const cmip = "DATA_CMIP6_Google_Cloud_Pangeo";
const webber = "DOI_10_1038_s41467_018_06525_2";
const trnka = "DOI_10_1126_sciadv_aau2406";
const pohankova = "DOI_10_1016_j_eja_2024_127456";

type WheatFigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function WheatFigure({ id, file, height, alt, children }: WheatFigureProps) {
  return (
    <ProjectionStudyFigure id={id} src={`${media}/${file}.svg`} height={height} alt={alt}
      dataHref={`${media}/data.json`} dataLabel="převzatá data s původem (JSON)">
      {children} Obrázek sestavila Klimatologie.eu, licence CC BY 4.0. Ke stažení:{" "}
      <a className="text-link" href={`${media}/graf.py`} download>skript grafu (Python)</a>,{" "}
      <a className="text-link" href={`${media}/vypocty.json`} download>vlastní výpočty (JSON)</a> a
    </ProjectionStudyFigure>
  );
}

export function WheatHeatDroughtArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#ruzyne">Sucho 2018 v Praze-Ruzyni</a>
                <ul>
                  <li><a href="#pocasi-2018">Jaro a léto 2018</a></li>
                  <li><a href="#tri-varianty">Tři skupiny parcel</a></li>
                  <li><a href="#teplota-porostu">Teplota porostu</a></li>
                </ul>
              </li>
              <li>
                <a href="#ceska-sklizen">Česká sklizeň</a>
                <ul>
                  <li><a href="#rok-2018">Rok 2018 na běžných polích</a></li>
                  <li><a href="#sklizne-1961-2026">Výnosy 1961 až 2026</a></li>
                  <li><a href="#sucho-od-roku-1961">Teplý a suchý květen s červnem</a></li>
                  <li><a href="#rok-2026">Rok 2026</a></li>
                </ul>
              </li>
              <li>
                <a href="#cesta-k-zrnu">Jak počasí ubírá zrno</a>
                <ul>
                  <li><a href="#kveteni-a-rust-zrna">Horko při kvetení a při růstu zrna</a></li>
                  <li><a href="#souhrn-pokusu">Horko a sucho současně</a></li>
                </ul>
              </li>
              <li>
                <a href="#puda-a-kraje">Rozdíly mezi poli a kraji</a>
              </li>
              <li>
                <a href="#evropa">Evropa a další země</a>
                <ul>
                  <li><a href="#evropa-2018">Evropský rok 2018</a></li>
                  <li><a href="#sucha-a-vedra-1964-2015">Sucha a vedra 1964 až 2015</a></li>
                  <li><a href="#francie-2016">Neúroda po dešti ve Francii 2016</a></li>
                </ul>
              </li>
              <li>
                <a href="#ochrana">Co ztrátu zmenší</a>
                <ul>
                  <li><a href="#zavlaha">Závlaha</a></li>
                  <li><a href="#odrudy">Odrůdy a dřívější kvetení</a></li>
                </ul>
              </li>
              <li><a href="#vyvoj">Vývoj od roku 1961</a></li>
              <li>
                <a href="#srovnani-studii">Srovnání studií</a>
                <ul>
                  <li><a href="#stupen-otepleni">Výnos na stupeň oteplení</a></li>
                </ul>
              </li>
              <li>
                <a href="#vliv-oteplovani">Podíl změny klimatu</a>
                <ul>
                  <li><a href="#cesky-podil">Česko</a></li>
                  <li><a href="#nemecko">Německo 2018 až 2020</a></li>
                  <li><a href="#kazachstan">Kazachstán a Rusko</a></li>
                  <li><a href="#evropske-vynosy">Evropské výnosy 1989 až 2009</a></li>
                </ul>
              </li>
              <li><a href="#vyhled">Výhled</a></li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          V roce 2018 pěstovali vědci v Praze-Ruzyni ozimou pšenici na sousedních parcelách, které se
          lišily jen množstvím vody od kvetení do zralosti. Kde nad porost při vydatnějším dešti najížděla
          střecha, sklidili 4,12 tuny zrna z hektaru. Vedle, kde pršelo bez omezení, to bylo 7,03 tuny.
          Sucho tak vzalo 41 % výnosu. <SourceLink id={ruzyne}>(Kurešová a kol. 2022, tabulka 3)</SourceLink>
        </p>
        <p>
          Celé Česko tak velkou část výnosu nejméně od roku 1961 neztratilo. V roce 2018 byl výnos pšenice asi
          o 12 % nižší než v průměru předchozích pěti let, v nejhorším roce 2012 o 19 %. Běžná pole mají v půdě zásobu vody a sucho málokdy zasáhne celou zemi stejně. Nejvíc zrna chybí po letech, kdy jsou květen a
          červen teplé a zároveň suché, protože pšenice tehdy kvete a zakládá zrno. V takových letech
          chybělo v průměru 9 % výnosu. Podíl změny klimatu na českých ztrátách zatím nikdo nevyčíslil. V
          sousedním Německu ubrala ozimé pšenici v letech 2018–2020 podle studie z roku 2026 necelé půl
          procenta, v severním Kazachstánu jarní pšenici 6 až 8 %.{" "}
          <SourceLink id={own}>(vlastní výpočet z výnosů ČSÚ a dat ČHMÚ)</SourceLink>{" "}
          <SourceLink id={nagpal}>(Nagpalová a kol. 2026)</SourceLink>{" "}
          <SourceLink id={kazakhstan}>(Romanovská a kol. 2024)</SourceLink>
        </p>
        <p>
          Začneme na ruzyňském poli, kde je účinek vody vidět nejčistěji. Potom porovnáme 65 českých sklizní
          s počasím, projdeme cestu od suché půdy k drobnému zrnu a ukážeme, co ztrátu zmenšuje. Nakonec
          oddělíme, co z toho lze připsat změně klimatu a co se čeká dál.
        </p>

        <h2 id="ruzyne">Sucho 2018 v Praze-Ruzyni</h2>
        <h3 id="pocasi-2018">Jaro a léto 2018</h3>
        <p>
          Vegetace se v roce 2018 rozběhla v mimořádném teple. Duben měl na stanici Praha-Ruzyně průměrně
          13,0 °C, zatímco v letech 1991–2020 to bývalo 9,1 °C. Kolik vody pšenici chybělo, ukáže až
          srovnání deště s výparem. Od srážek proto odečteme takzvaný možný výpar, tedy množství vody, které
          by se při daném teple a slunci vypařilo z dobře zásobeného porostu. Jeden milimetr znamená litr
          vody na metr čtvereční. Do konce května dosáhl schodek od začátku března 183 mm, obvykle bývá
          123 mm. <SourceLink id={chmuT}>(ČHMÚ, denní teploty)</SourceLink>{" "}
          <SourceLink id={chmuP}>(ČHMÚ, denní srážky)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Graf klade počasí a sklizeň pod sebe. V horních dvou částech sledujte, kdy se oranžová čára roku
          2018 vzdaluje od šedého průměru. Béžový pás vyznačuje dobu, kdy ozimá pšenice podle českého
          rozboru výnosů potřebuje nejvíc vláhy, tedy konec dubna až polovinu června. Dolní část ukazuje, co
          se z tří různě zásobených skupin parcel nakonec sklidilo.{" "}
          <SourceLink id={potop}>(Potopová a kol. 2010, citlivá období plodin)</SourceLink>
        </p>
        <WheatFigure id="ruzyne-2018" file="ruzyne-2018" height={690}
          alt="Praha-Ruzyně od března do července 2018. Duben měl 13,0 °C proti obvyklým 9,1 °C. Srážky minus možný výpar klesly do konce května na −183 mm, obvykle na −123 mm, po deštích 9. a 11. června se vrátily k obvyklé hodnotě a do konce července klesly na −361 mm, obvykle na −252 mm. Výnos odrůdy Rebel: déšť zachycený 4,12, jen déšť 7,03, déšť a závlaha 8,19 tuny na hektar.">
          Nahoře teplota vzduchu vyhlazená přes sedm dní, uprostřed součet srážek minus možný výpar od
          1. března, obojí ze stanice Praha-Ruzyně. Oranžová silná čára je rok 2018, tenká šedá průměr let
          1991–2020. Dole výnos odrůdy Rebel z polního pokusu v tunách na hektar.{" "}
          <SourceLink id={chmuT}>(ČHMÚ)</SourceLink>{" "}
          <SourceLink id={ruzyne}>(Kurešová a kol. 2022, tabulka 3)</SourceLink>
        </WheatFigure>
        <p>
          Prudký zlom oranžové čáry v červnu patří několika lijákům. Stanice jich nejvíc naměřila 9. a
          11. června, dohromady přes 65 mm. Schodek se tím na čas vyrovnal obvyklému roku. Déšť přišel v
          době, kdy pšenice zakládala zrno, a parcely bez přístřešku ho dostaly celý. Bez něj by
          vypadaly spíš jako parcely, které přístřešek zakrýval.{" "}
          <SourceLink id={chmuP}>(ČHMÚ, denní srážky, stanice Praha-Ruzyně)</SourceLink>
        </p>

        <h3 id="tri-varianty">Tři skupiny parcel</h3>
        <p>
          Pokus Gabriely Kurešové a jejích kolegů oddělil vodu od všeho ostatního. Kontrolní parcely
          dostaly to, co napršelo. Nad druhou skupinu najížděla od kvetení při vydatnějším dešti pojízdná průhledná střecha a v roce 2018 zadržela 92 mm vody. Třetí skupinu vědci zavlažovali hadicemi
          mezi řádky a přidali 234 mm. Odrůda, půda i vzduch nad polem zůstaly společné, proto lze rozdíl ve
          sklizni připsat vodě. <SourceLink id={ruzyne}>(oddíly 2.1 až 2.3)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="ruzyne-podklady">
              <caption>Ozimá pšenice Rebel v Praze-Ruzyni v roce 2018</caption>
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
            Výnos je průměr z opakovaných parcel, čtyř kontrolních a dvou v každé další skupině. Teplotu
            porostu změřila termokamera kolem poledne na začátku růstu zrna. Původní tabulky značí skupiny
            S, C a IR. <SourceLink id={ruzyne}>(tabulka 3 pro výnos, tabulka 4 pro teplotu porostu)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Kdo si chce ztrátu ověřit, vydělí v tabulce výnos suchých parcel kontrolním. Podíl 4,12 a 7,03 je
          0,59, zbývajících 41 % tedy chybí. U druhé odrůdy Ponticus vychází stejným postupem 45 %. Zavlažovaný Rebel naopak kontrolní parcely předčil, takže nedostatkem vody trpěla v roce
          2018 i pšenice, na kterou pršelo. V průměru všech čtyř pokusných let 2018–2021 daly suché parcely asi dvě třetiny
          kontrolního výnosu. <SourceLink id={ruzyne}>(tabulka 3 a oddíl 3.2)</SourceLink>
        </p>
        <p>
          Podobně silně zasáhlo sucho pšenici na Vysočině. Na pokusné stanici Domanínek ve výšce 560 metrů
          zakrýval jiný tým části pole přístřeškem průměrně 84 dní v roce, takže na ně od setí do sklizně
          dopadlo o 45 % méně srážek. Za sezóny 2015–2020 byl výnos ozimé pšenice pod přístřeškem v průměru
          o 31 % nižší. Dvě česká pole s odlišnou půdou i podnebím tak dávají ztrátu mezi třetinou a necelou polovinou výnosu. Tak velkou část vody ale přístřešky odebraly záměrně.{" "}
          <SourceLink id={domaninek}>(Thalerová a kol. 2023, oddíly 2 a 3.4)</SourceLink>
        </p>

        <h3 id="teplota-porostu">Teplota porostu</h3>
        <p>
          Poslední sloupec tabulky ukazuje, že voda rozhodovala i o teplotě samotných rostlin. Suchý porost
          měl v poledne 36 °C, zavlažovaný necelých 27 °C, ačkoli stály pod stejným sluncem a ve stejném
          vzduchu. Rostlina s dostatkem vody ji odpařuje listy a přeměna vody v páru odebírá listům teplo.
          Když voda v půdě dojde, výpar zeslábne a list se ohřeje víc.{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#energie-a-voda">Stejný děj zesiluje vedro nad vyschlou
          krajinou</Link>. <SourceLink id={ruzyne}>(oddíl 2.4 a tabulka 4)</SourceLink>
        </p>
        <p>
          Teplota porostu je proto jiná veličina než teplota vzduchu, kterou{" "}
          <Link href="/pozorovani/vlny-veder/#mereni-teploty">čidlo stanice měří ve stínu radiačního
          krytu</Link>. Tentýž horký den znamená pro žíznivou pšenici teplejší listy a klasy než pro pšenici s
          vodou. Kolik z chybějících tří tun způsobil přímo nedostatek vody a kolik přehřátí, z ruzyňského
          pokusu poznat nelze, protože se obojí měnilo společně.{" "}
          <SourceLink id={ruzyne}>(teplota porostu jako ukazatel nedostatku vody, oddíl 4.2)</SourceLink>
        </p>

        <h2 id="ceska-sklizen">Česká sklizeň</h2>
        <h3 id="rok-2018">Rok 2018 na běžných polích</h3>
        <p>
          Kolik zrna se sklidilo v celé zemi, zjišťuje Český statistický úřad u pěstitelů. V tabulce za rok
          2018 najdete v řádku „Česká republika“ 773 678 hektarů ozimé pšenice a 4 227 344 tun zrna. Vydělením
          vyjde 5,46 tuny na hektar. V předchozích pěti letech byl průměr 6,24 tuny, chybělo tedy asi
          600 tisíc tun ozimé pšenice.{" "}
          <SourceLink id={csu2018}>(ČSÚ, tabulka 8)</SourceLink>{" "}
          <SourceLink id={csu2023}>(ČSÚ, výnosy 2012–2023, tabulka 1)</SourceLink>
        </p>
        <p>
          Statistika a pokus odpovídají na různé otázky. Ruzyňské parcely leží na hluboké černozemi a mají
          pečlivou péči, proto i jen s deštěm daly víc než průměrné české pole. Celostátní číslo spojuje
          dobré i slabé půdy a obsahuje také choroby, vymrzání nebo poléhání porostu. Samo neříká, proč výnos
          klesl. K příčině se dostaneme, až porovnáme mnoho let s různým počasím.{" "}
          <SourceLink id={ruzyne}>(půda a uspořádání pokusu, oddíl 2.1)</SourceLink>
        </p>

        <h3 id="sklizne-1961-2026">Výnosy 1961 až 2026</h3>
        <p>
          Úřad vede výnosy pšenice od roku 1918. Pro srovnání s počasím použijeme roky od 1961, ze kterých máme dost
          stanic, a všechnu pšenici, ozimou i jarní, protože tak ji úřad vykazuje bez přerušení. Výnos od roku 1961
          vzrostl z necelých tří tun na více než šest díky odrůdám, hnojení a ochraně porostů. Špatný rok
          proto poznáme jen ve srovnání s okolními lety. Každému roku jsme přiřadili obvyklý výnos, který
          odpovídá dlouhodobému růstu v letech kolem něj, a vypočítali odchylku od něj v procentech.{" "}
          <SourceLink id={csuHistory}>(ČSÚ, výnosy 1918–2024, tabulka 5.1)</SourceLink>{" "}
          <SourceLink id={eurostat}>(Eurostat, roky 2025 a 2026)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <WheatFigure id="vynosy" file="vynosy" height={610}
          alt="Výnos pšenice v Česku vzrostl z 2,9 tuny na hektar v roce 1961 na 6,7 tuny v roce 2025. Nejhlubší propady pod obvyklou úroveň: rok 2012 −23 %, 1979 −18 %, 2003 −17 %. Rok 2018 −9 %, odhad pro rok 2026 −12 %.">
          Nahoře výnos pšenice v tunách na hektar a přerušovanou čarou obvyklý výnos podle okolních let. Dole
          odchylka od obvyklého výnosu v procentech. Oranžově jsou roky, o kterých mluví text. Rok 2026 je
          odhad, proto má prázdný bod a šrafovaný sloupec.{" "}
          <SourceLink id={csuHistory}>(ČSÚ)</SourceLink> <SourceLink id={eurostat}>(Eurostat)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </WheatFigure>
        <p id="sklizne-2012-2023">
          Propady o desetinu a víc nejsou v grafu vzácné, i s odhadem pro rok 2026 jich je jedenáct. Rok 2012 vyčnívá se
          ztrátou 23 % pod obvyklou úrovní, následují roky 1979 a 2003. Rok 2018 vychází tímto způsobem
          mírněji, −9 %, protože obvyklý výnos zde určují i pozdější slabší sklizně. Proti samotným pěti
          předchozím letům je to −12 %. Oba způsoby jsou správné, jen se ptají na jiné srovnání.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="sucho-od-roku-1961">Teplý a suchý květen s červnem</h3>
        <p>
          Odchylky výnosu teď můžeme porovnat s počasím. Použili jsme denní teploty a srážky ze 75 stanic do
          600 metrů a vybrali květen a červen, kdy pšenice metá klasy, kvete a začíná plnit zrno. Teplý rok
          v tomto článku znamená, že oba měsíce patřily do nejteplejší třetiny let 1961–2025. Suchý rok
          patří do třetiny s největším schodkem srážek proti možnému výparu. Od obou veličin jsme předem
          odečetli dlouhodobý vývoj, stejně jako u výnosu.{" "}
          <SourceLink id={chmuT}>(ČHMÚ, denní teploty)</SourceLink>{" "}
          <SourceLink id={chmuP}>(ČHMÚ, denní srážky)</SourceLink>{" "}
          <SourceLink id={own}>(postup a skript)</SourceLink>
        </p>
        <p>
          Roky se tím rozdělily do čtyř skupin. V grafu je každá sklizeň jeden bod a černý čtvereček pod nimi
          ukazuje průměr skupiny. Vodorovná čára kolem čtverečku vyjadřuje, kam by průměr mohl padnout, kdyby
          se ze stejné skupiny vybraly jiné roky.
        </p>
        <WheatFigure id="skupiny-let" file="skupiny" height={436}
          alt="Odchylka českého výnosu pšenice podle května a června 1961 až 2025. Teplo i sucho: 10 let, průměr −9,0 %, rozpětí −13,7 až −4,0 %. Jen teplo: 12 let, −3,2 %, rozpětí −7,7 až 1,4 %. Jen sucho: 12 let, +5,9 %, rozpětí 1,0 až 10,8 %. Ostatní roky: 31 let, +2,9 %, rozpětí 0 až 5,9 %. Odhad roku 2026, teplého i suchého, −11,6 %.">
          Odchylka výnosu od obvyklé úrovně v procentech, každý bod je jeden rok. Čtvereček je průměr
          skupiny a čára jeho 95% rozpětí z opakovaného náhodného výběru let. Prázdný bod je odhad roku 2026,
          který do průměru nevstupuje. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </WheatFigure>
        <p>
          Nejvíc zrna chybělo, když přišlo teplo i sucho. V deseti takových letech byl výnos v průměru o 9 %
          pod obvyklou úrovní, s rozpětím 4 až 14 %. Patří k nim roky 2000, 2003, 2012 i 2018. Kdybychom
          výnosy mezi roky náhodně zamíchali, tak nízký průměr by se objevil jen dvakrát až třikrát z deseti tisíc pokusů. V letech do roku 1992 byl ovšem rozdíl menší a od náhody ho odlišit nelze, většinu
          důkazu tedy nesou poslední tři desetiletí.{" "}
          <SourceLink id={own}>(vlastní výpočet, soubor vypocty.json)</SourceLink>
        </p>
        <p>
          Suchý květen a červen bez tepla českou sklizeň v průměru nesnížily. Ve dvanácti takových letech byl
          výnos dokonce o 6 % nad obvyklou úrovní, naposledy v rekordním roce 2025. Podobný výsledek dal
          rozbor z Německa, kde mírné sucho na jihu země výnos zvyšovalo. Jeho autoři to vysvětlují tím, že
          sucho tam provází roky, v nichž pole netrpí přebytkem vody. Samotný úhrn květnových a červnových
          srážek proto o české sklizni neprozradí téměř nic.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={riedesel23}>(Riedesel a kol. 2023, diskuse)</SourceLink>
        </p>
        <p>
          Teplota naproti tomu s výnosem souvisí zřetelně. Na každý stupeň, o který byly květen a červen
          teplejší než v okolních letech, připadl výnos v průměru o 4,4 % nižší, s rozpětím 2,7 až 6,1 %.
          Teplota tak vysvětluje asi pětinu kolísání mezi sklizněmi. Zbytek tvoří ostatní počasí, choroby,
          přezimování i rozhodnutí pěstitelů. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Nezávisle to potvrzují výnosy asi 11 500 německých zemědělských podniků z let 1995–2019. Ludwig
          Riedesel s kolegy v nich zjistil, že každý den nad 27 °C mezi metáním a začátkem růstu zrna ubral
          v typické oblasti 0,04 tuny na hektar, den nad 31 °C už 0,11 tuny. V této době rozhodovalo víc
          teplo, dřív na jaře naopak sucho. Také český rozbor krajských výnosů z let 1961–2006 našel zřetelné
          ztráty po suchu v květnu a červnu, zatímco sucho roku 2007 minulo citlivou dobu a výnos snížilo
          málo. <SourceLink id={riedesel23}>(Riedesel a kol. 2023, výsledky pro horko)</SourceLink>{" "}
          <SourceLink id={potop}>(Potopová a kol. 2010)</SourceLink>
        </p>

        <h3 id="rok-2026">Rok 2026</h3>
        <p>
          Poslední sklizeň do skupiny teplých a suchých let zapadá. Květen s červnem měly 16,9 °C a schodek
          vody patřil k pěti největším od roku 1961. Statistický úřad ke konci září odhadl výnos ozimé pšenice na
          5,73 tuny na hektar, o 15 % méně než v rekordním roce 2025. Pro všechnu pšenici to znamená asi 12 %
          pod obvyklou úrovní. Hranice skupin jsme určili jen z let do roku 2025, takže rok 2026 je pro ně
          první zkouškou na nových datech. Konečné číslo úřad teprve zveřejní.{" "}
          <SourceLink id={csu2026}>(ČSÚ, odhad k 30. září 2026)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="cesta-k-zrnu">Jak počasí ubírá zrno</h2>
        <p>
          Mezi suchým nebem a slabou sklizní leží půda. Pšenice čerpá zásobu, kterou zem nabrala přes zimu, a
          teprve když ji kořeny přestanou dodávat dost rychle, začne rostlina šetřit. Zavře průduchy, drobné
          otvory v listech. Tím zadrží vodu, zároveň však nepustí dovnitř oxid uhličitý, ze kterého tvoří
          zásobní látky, a přijde o chlazení výparem. Schéma ukazuje obě větve, které se scházejí u zrna.{" "}
          <SourceLink id={ruzyne}>(Kurešová a kol. 2022, oddíl 4.2)</SourceLink>
        </p>
        <WheatFigure id="schema-cesty" file="cesta" height={640}
          alt="Schéma. Málo deště nedoplní zásobu vody v půdě, teplý a suchý vzduch bere z porostu víc vody. Když kořeny nestačí dodávat vodu, listy zavřou průduchy a porost se zahřívá, v Ruzyni v roce 2018 na 36,1 °C proti 26,9 °C se závlahou. Před kvetením ubude klasů a kvítků a horko poškodí pyl, po odkvětu skončí růst zrna dřív. Výsledkem je méně zrn nebo lehčí zrna.">
          Modré rámečky popisují vodu, oranžové teplo a ztrátu, tmavé vývoj pšenice. Teploty porostu jsou z
          ruzyňského pokusu. <SourceLink id={ruzyne}>(Kurešová a kol. 2022, tabulka 4)</SourceLink>{" "}
          <SourceLink id={talukder}>(Talukder a kol. 2010)</SourceLink>{" "}
          <SourceLink id={girousse}>(Girousseová 2023)</SourceLink>
        </WheatFigure>
        <p>
          Výnos závisí na počtu zrn na hektaru a na jejich hmotnosti. Počet se rozhoduje do odkvětu, hmotnost až po něm.
          Proto stejně horký týden škodí v různou dobu jiným způsobem, a proto suché období mimo tyto fáze rostlina často dožene.{" "}
          <SourceLink id={girousse}>(Girousseová 2023)</SourceLink>{" "}
          <SourceLink id={riedesel23}>(Riedesel a kol. 2023, diskuse)</SourceLink>
        </p>

        <h3 id="kveteni-a-rust-zrna">Horko při kvetení a při růstu zrna</h3>
        <p>
          Účinek samotného horka ukazují pokusy, v nichž vědci ohřáli jen část porostu. V australském Adelaide
          postavili Hasim Talukder a jeho kolegové nad pole průhledné komory, na jediný den v nich zvýšili
          teplotu na 35 °C a tři hodiny ji udrželi. Po ohřátí těsně před kvetením klesl výnos čtyř odrůd o 18
          až 35 %, po ohřátí na začátku růstu zrna o 19 až 30 %. Zrna byla lehčí a v části květů se vůbec
          nezaložila. Kolik vody bylo v půdě, autoři neuvádějí, a pokus trval jedinou sezónu.{" "}
          <SourceLink id={talukder}>(Talukder a kol. 2010, souhrn výsledků)</SourceLink>
        </p>
        <p>
          Christine Girousseová z francouzského ústavu INRAE sledovala, co horko udělá až po odkvětu. Pšenici
          s dostatkem vody ohřívala čtyři dny za sebou vždy na čtyři hodiny na 38 °C. Pět dní po odkvětu se v
          zrnu teprve dělí buňky, 23 dní po něm už se plní škrobem. Obě skupiny porovnala s neohřátými
          rostlinami. <SourceLink id={girousse}>(Girousseová 2023, uspořádání pokusu)</SourceLink>
        </p>
        <WheatFigure id="doba-horka" file="doba-horka" height={366}
          alt="Výnos čtyř odrůd po jednom dni s 35 °C: těsně před kvetením −35 až −18 %, 7 až 10 dní po kvetení −30 až −19 %. Hmotnost zrna jedné odrůdy po čtyřech dnech s 38 °C: 5 dní po odkvětu −4 %, statisticky neprůkazně, 23 dní po odkvětu −15 %.">
          Změna proti neohřáté pšenici v procentech. Oranžové pruhy ukazují rozpětí výnosu čtyř odrůd v
          Adelaide, modré body hmotnost zrna jedné odrůdy ve Francii. Prázdný bod znamená rozdíl, který nelze
          odlišit od náhody. Výnos a hmotnost zrna jsou různé veličiny, porovnávejte proto vždy dva řádky
          stejné barvy. <SourceLink id={talukder}>(Talukder a kol. 2010)</SourceLink>{" "}
          <SourceLink id={girousse}>(Girousseová 2023, tabulka 1)</SourceLink>
        </WheatFigure>
        <p>
          Zrno zasažené časně ztrátu vyrovnalo. Mělo sice o 37 % méně buněk, ty však narostly větší a jeho
          hmotnost se od neohřátého zrna průkazně nelišila. Později už taková náhrada možná nebyla a zrno
          zůstalo o 15 % lehčí. Horké dny na konci června a v červenci tedy ubírají i pšenici, která dobře
          odkvetla. <SourceLink id={girousse}>(obr. 5 a tabulka 1)</SourceLink>
        </p>

        <h3 id="souhrn-pokusu">Horko a sucho současně</h3>
        <p>
          České teplé a suché roky spojují oba vlivy, a proto je důležité, jak se jejich ztráty sčítají.
          Arisede Chisaka s kolegy vybral 36 prací, které na stejné pšenici vyzkoušely sucho, horko i obojí
          najednou. V polních pokusech ubralo sucho průměrně 17 %, horko 22 % a obojí 38 %. Společná ztráta
          byla tedy přibližně součtem obou. V nádobách byly ztráty větší, mimo jiné proto, že se v nich horko často
          udržovalo mnoho hodin denně, déle než na poli.{" "}
          <SourceLink id={chisaka}>(Chisaka a kol. 2026, společné odhady a omezení)</SourceLink>
        </p>

        <h2 id="puda-a-kraje">Rozdíly mezi poli a kraji</h2>
        <p>
          O tom, kdy pšenici dojde voda, rozhoduje hlavně zem pod ní. Německé odrůdové zkoušky z let
          1993–2021 dovolují srovnat stejně horké a suché dny na různých stanovištích. Na půdách s nízkou
          bonitou, na písku a v místech s menšími srážkami byla ztráta zhruba dvakrát až třikrát větší než na
          dobrých hlinitých půdách, kde většinou ani nešla prokázat. Ruzyňská černozem tedy patří k půdám,
          které sucho zmírňují. <SourceLink id={riedesel24}>(Riedesel a kol. 2024, obr. 8)</SourceLink>
        </p>
        <p>
          Podobný rozdíl by se měl objevit mezi českými oblastmi. Výnosy podle nich vykazuje Eurostat a pro
          každou jsme rok 2012 a rok 2018 porovnali s průměrem jejích pěti předchozích sklizní. Čím dál
          vlevo bod leží, tím větší část úrody chyběla.{" "}
          <SourceLink id={eurostat}>(Eurostat, výnosy pšenice v oblastech)</SourceLink>
        </p>
        <WheatFigure id="ceske-oblasti" file="oblasti" height={420}
          alt="Výnos pšenice proti průměru pěti předchozích let. Rok 2012: Jihovýchod −27 %, Střední Morava −21 %, Střední Čechy −18 %, Moravskoslezsko −17 %, Severozápad −17 %, Severovýchod −16 %, Jihozápad −12 %. Rok 2018 v témže pořadí −12, −15, −14, −11, −14, −14 a −6 %.">
          Kolečko je rok 2012, čtvereček rok 2018. Oblasti odpovídají evropskému členění, Jihovýchod tvoří
          Jihomoravský kraj a Vysočina, Jihozápad Plzeňský a Jihočeský kraj. Praha s malou plochou chybí.{" "}
          <SourceLink id={eurostat}>(Eurostat, tabulka apro_cpnhr)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </WheatFigure>
        <p>
          V roce 2012 přišel Jihovýchod o 27 % výnosu, Jihozápad o 12 %. V roce 2018 byl rozdíl menší a
          nejhůř dopadla střední Morava. Jihozápad ztratil v obou letech nejméně. Účinek půdy se v těchto číslech mísí s tím, kde právě pršelo. Uvnitř Jihovýchodu
          se rozdíly skrývají dál, v roce 2018 sklidili pěstitelé na jižní Moravě 4,98 tuny ozimé pšenice z
          hektaru a na Vysočině 5,58 tuny.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={csu2018}>(ČSÚ, tabulka 8, kraje)</SourceLink>
        </p>

        <h2 id="evropa">Evropa a další země</h2>
        <h3 id="evropa-2018">Evropský rok 2018</h3>
        <p>
          Česká ztráta byla v roce 2018 součástí mnohem větší neúrody. Damien Beillouin s kolegy porovnal
          výnosy z 1 435 okresů a krajů v 17 zemích s dlouhodobým vývojem v téže oblasti. V severní a východní
          Evropě spadlo téměř 40 % ploch ozimé pšenice a ječmene do nejhorší desetiny všech let. Na jihu
          Evropy naopak po deštivém jaru patřila víc než čtvrtina ploch některých obilovin k nejlepší
          desetině. Evropská produkce obilovin proto klesla jen o 8 % proti předchozím pěti letům.{" "}
          <SourceLink id={beillouin}>(Beillouin a kol. 2020, výsledky pro rok 2018)</SourceLink>
        </p>

        <h3 id="sucha-a-vedra-1964-2015">Sucha a vedra 1964 až 2015</h3>
        <p>
          Obvyklou velikost evropské ztráty spočítala Teresa Brásová s kolegy ze sklizní 28 zemí. Každé sucho
          a vedro zapsané v mezinárodní databázi katastrof porovnala s okolními lety v téže zemi. V roce se
          suchem byl výnos obilovin v průměru o 9 % nižší, v roce s vlnou veder o 7 %. U pšenice vyšel pro
          obě události dohromady pokles o necelých 10 %. To je blízko českým 9 % z teplých a suchých let,
          přestože se liší data, země i způsob výběru.{" "}
          <SourceLink id={bras}>(Brásová a kol. 2021, výsledky pro obiloviny a pšenici)</SourceLink>
        </p>

        <h3 id="francie-2016">Neúroda po dešti ve Francii 2016</h3>
        <p>
          Nejhorší francouzská sklizeň za více než půl století přišla bez sucha. V roce 2016 klesl výnos
          pšenice v hlavní pěstitelské oblasti o 28 % pod očekávanou úroveň. Tamara Ben-Ariová s kolegy
          prošla výnosy 27 departementů od roku 1959 a našla souběh neobvykle teplého konce podzimu s
          nejdeštivějším květnem v záznamu. V promočených porostech se podle autorů zřejmě šířily choroby a obilí poléhalo, přímo to však studie
          neměřila. Pšenici tedy ohrožuje i přebytek
          vody a ne každý propad v české statistice patří suchu.{" "}
          <SourceLink id={benari}>(Ben-Ariová a kol. 2018)</SourceLink>
        </p>

        <h2 id="ochrana">Co ztrátu zmenší</h2>
        <h3 id="zavlaha">Závlaha</h3>
        <p>
          Nejpřímější ochranou je voda ve správnou dobu. V Ruzyni ji vědci dodávali tak, aby zásoba v půdě do
          hloubky 90 centimetrů neklesla pod 70 % toho, co půda dokáže rostlinám poskytnout. Graf ukazuje obě
          odrůdy ve dvou letech po sobě. U každé trojice srovnejte výšku sloupců zleva doprava, tedy od
          nejsušší skupiny po zavlažovanou. <SourceLink id={ruzyne}>(oddíl 2.2)</SourceLink>
        </p>
        <WheatFigure id="zavlaha-ruzyne" file="zavlaha" height={470}
          alt="Výnos v Praze-Ruzyni v tunách na hektar, v pořadí déšť zachycený, jen déšť, déšť a závlaha. Rebel 2018: 4,12, 7,03, 8,19. Ponticus 2018: 3,85, 7,01, 7,50. Rebel 2019: 3,57, 5,33, 7,39. Ponticus 2019: 3,72, 5,98, 7,12.">
          Výnos ozimé pšenice v tunách na hektar podle množství vody od kvetení. Svislá čára na vrcholu
          sloupce je směrodatná odchylka, tedy běžný rozdíl mezi opakovanými parcelami.{" "}
          <SourceLink id={ruzyne}>(Kurešová a kol. 2022, tabulka 3)</SourceLink>
        </WheatFigure>
        <p>
          Ve všech čtyřech případech dala zavlažovaná pšenice nejvíc. Její výnos byl navíc mnohem
          vyrovnanější, mezi 7,1 a 8,2 tuny, kdežto pšenice odkázaná na déšť kolísala od 5,3 do 7,0 tuny.
          Závlaha tedy v těchto dvou letech hlavně bránila propadům.{" "}
          <SourceLink id={ruzyne}>(tabulka 3)</SourceLink>
        </p>
        <p>
          Že voda tlumí také škodu z tepla, ukázal rozsáhlejší soubor z amerického Kansasu. Jesse Tack s
          kolegy vyhodnotil přes 7 000 výnosů 180 odrůd z let 1985–2013, kde zavlažované a nezavlažované
          parcely rostly na stejných místech. Bez závlahy klesal výnos asi o 8 % na každý stupeň oteplení. Se
          závlahou se pokles nepodařilo odlišit od nuly. Za obvyklého počasí zvýšila závlaha výnos o 24 %, v
          nejsušších jarech o 57 %.{" "}
          <SourceLink id={tack}>(Tack a kol. 2017)</SourceLink>
        </p>

        <h3 id="odrudy">Odrůdy a dřívější kvetení</h3>
        <p>
          Bez závlahy pomáhá pšenici to, že stihne vykvést před největším horkem. Ehsan Eyshi Rezaei s kolegy
          prošel desítky tisíc německých záznamů z let 1951–2009 a zjistil, že pšenice nakonec metala o
          14 dní dřív než na začátku. Kdyby se kvetení neposunulo, byla by v roce 2009 zátěž horkem kolem
          kvetení o 59 % vyšší. Rané odrůdy tak nabízejí ochranu, která nespotřebuje žádnou vodu, jen mohou zkrátit dobu, po kterou zrno roste.{" "}
          <SourceLink id={rezaei}>(Rezaei a kol. 2015)</SourceLink>
        </p>
        <p>
          Samotné šlechtění na výnos odolnost zatím nepřineslo. V německých odrůdových zkouškách ztrácely
          novější pšenice při horku a suchu víc než starší, a to v tunách i v procentech. Vyšší sklizeň
          potřebuje víc vody a ztrácí víc, když voda chybí. Novější odrůdy přesto v průměru dávají větší výnos
          než staré. <SourceLink id={riedesel24}>(Riedesel a kol. 2024, oddíl 3.4)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj od roku 1961</h2>
        <p>
          Vývoj ztrát má dvě složky, počasí a citlivost pšenice. U počasí vidíme jasnou změnu. Graf sleduje
          stejný květen a červen, podle kterých jsme třídili roky. Přerušované čáry porovnávají průměr prvních
          a posledních třiceti let. <SourceLink id={own}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
        </p>
        <WheatFigure id="vyvoj-pocasi" file="vyvoj-pocasi" height={552}
          alt="Květen a červen v Česku 1961 až 2026. Průměrná teplota vzrostla z 14,3 °C v letech 1961 až 1990 na 15,7 °C v letech 1996 až 2025. Srážky minus možný výpar klesly z −92 na −116 mm. Teplé i suché roky: 1964, 1981, 1988, 1992, 1993, 2000, 2003, 2012, 2017, 2018 a 2026.">
          Průměr 75 stanic do 600 metrů. Nahoře teplota ve stupních Celsia, dole srážky minus možný výpar v
          milimetrech, nižší hodnota znamená větší sucho. Oranžové čtverečky jsou roky, které byly na svou
          dobu teplé i suché. Svislá osa teploty nezačíná na nule.{" "}
          <SourceLink id={chmuT}>(ČHMÚ, teploty)</SourceLink>{" "}
          <SourceLink id={chmuP}>(ČHMÚ, srážky)</SourceLink> <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </WheatFigure>
        <p>
          Květen s červnem se oteplily o 1,3 °C, počítáno z nezaokrouhlených průměrů, a schodek vody se zvětšil
          o 24 mm. Srážek přitom ubylo jen
          málo, rozdíl způsobil hlavně větší možný výpar v teplejším vzduchu. I při stejném dešti tedy pšenici dnes hrozí větší nedostatek vody než před půlstoletím.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          České sklizně se ale kolísavějšími nestaly. Odchylky od obvyklého výnosu byly v letech 1996–2025 v
          procentech stejně velké jako v letech 1961–1990. Výnos je však dnes vyšší, takže stejné procento znamená víc chybějících tun. Evropská studie došla k horšímu výsledku. Podle ní ztráta
          produkce obilovin v roce se suchem nebo vedrem vzrostla z 3,6 % v letech 1964–1990 na 9,8 % v letech
          1991–2015. Část rozdílu může plynout z toho, že databáze katastrof zachycuje novější události
          úplněji. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={bras}>(Brásová a kol. 2021, vývoj ztrát a omezení dat)</SourceLink>
        </p>

        <h2 id="srovnani-studii">Srovnání studií</h2>
        <p>
          Dosavadní výsledky vypadají na první pohled rozporně, někde sucho bere desetinu výnosu a jinde
          polovinu. Tabulka proto uvádí, co přesně každá práce považovala za sucho nebo horko a s čím ztrátu
          porovnala. Čtěte ji po řádcích, procenta z různých řádků nelze sčítat ani řadit podle velikosti.
        </p>
        <figure className="method-data-output">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="srovnani-podklady">
              <caption>Jak horko a sucho mění výnos pšenice podle různých prací</caption>
              <thead>
                <tr>
                  <th scope="col">Místo a období</th>
                  <th scope="col">Co se počítalo jako horko nebo sucho</th>
                  <th scope="col">Sledovaný následek</th>
                  <th scope="col">Srovnání</th>
                  <th scope="col">Výsledek a rozpětí</th>
                  <th scope="col">Zdroj</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Česko, 1961–2025</th>
                  <td>květen a červen v nejteplejší i nejsušší třetině let</td>
                  <td>celostátní výnos pšenice</td>
                  <td>obvyklý výnos podle okolních let</td>
                  <td>−9 % (−14 až −4)</td>
                  <td><SourceLink id={own}>(vlastní výpočet)</SourceLink></td>
                </tr>
                <tr>
                  <th scope="row">Praha-Ruzyně, 2018–2021</th>
                  <td>vydatnější déšť zachycený od kvetení</td>
                  <td>výnos ozimé pšenice</td>
                  <td>vedlejší parcely s deštěm</td>
                  <td>asi −33 %, v roce 2018 −41 a −45 % podle odrůdy</td>
                  <td><SourceLink id={ruzyne}>(Kurešová a kol. 2022)</SourceLink></td>
                </tr>
                <tr>
                  <th scope="row">Domanínek, 2015–2020</th>
                  <td>přístřešek průměrně 84 dní, o 45 % méně srážek</td>
                  <td>výnos ozimé pšenice</td>
                  <td>vedlejší parcely s deštěm</td>
                  <td>−31 %, rozpětí v textu chybí</td>
                  <td><SourceLink id={domaninek}>(Thalerová a kol. 2023)</SourceLink></td>
                </tr>
                <tr>
                  <th scope="row">Německo, 1995–2019</th>
                  <td>jeden den nad 27 °C, nebo nad 31 °C, od metání do začátku růstu zrna</td>
                  <td>výnos asi 11 500 podniků</td>
                  <td>roky s menším počtem takových dní</td>
                  <td>−0,04 a −0,11 t/ha za den, střed oblastí</td>
                  <td><SourceLink id={riedesel23}>(Riedesel a kol. 2023)</SourceLink></td>
                </tr>
                <tr>
                  <th scope="row">Kansas, 1985–2013</th>
                  <td>oteplení celé sezóny o 1 °C</td>
                  <td>výnos v odrůdových zkouškách</td>
                  <td>táž místa bez oteplení</td>
                  <td>asi −8 % bez závlahy, se závlahou neprůkazně</td>
                  <td><SourceLink id={tack}>(Tack a kol. 2017)</SourceLink></td>
                </tr>
                <tr>
                  <th scope="row">Evropská unie, 1964–2015</th>
                  <td>sucho nebo vlna veder zapsaná v databázi katastrof</td>
                  <td>celostátní výnos obilovin</td>
                  <td>okolní roky v téže zemi</td>
                  <td>sucho −9 %, vedro −7 %</td>
                  <td><SourceLink id={bras}>(Brásová a kol. 2021)</SourceLink></td>
                </tr>
                <tr>
                  <th scope="row">Pokusy z celého světa, 1984–2023</th>
                  <td>navozené sucho, horko a obojí</td>
                  <td>výnos a jeho složky</td>
                  <td>táž pšenice v běžných podmínkách</td>
                  <td>−22, −27 a −49 %, jen na poli −17, −22 a −38 %</td>
                  <td><SourceLink id={chisaka}>(Chisaka a kol. 2026)</SourceLink></td>
                </tr>
              </tbody>
            </table>
          </div>
          <figcaption id="srovnani-podklady">
            Rozpětí uvádíme tam, kde ho práce pro daný výsledek zveřejňuje. V prvním řádku je to 95% rozpětí
            průměru deseti let.
          </figcaption>
        </figure>
        <p>
          Rozpor se vysvětlí tím, kolik vody pokus odebral a jak velké území výsledek zahrnuje. Přístřešky a
          nádoby vytvářejí sucho, jaké se na celém území státu najednou nevyskytne. Celostátní průměr naopak
          míchá zasažená a ušetřená pole. Pokusy proto říkají, co pšenice při nedostatku vody ztratí,
          statistiky ukazují, jak často a na jak velké ploše se to skutečně stává.
        </p>

        <h3 id="stupen-otepleni">Výnos na stupeň oteplení</h3>
        <p>
          Zvlášť stojí otázka, jak výnos reaguje na samotné oteplení. Chuang Zhao s kolegy porovnal čtyři
          postupy, dva druhy modelů růstu, statistické vztahy a polní pokusy s ohříváním. Na jeden stupeň
          globálního oteplení vyšla světová ztráta pšenice 6,0 % s nejistotou 2,9 procentního bodu. Náš český
          odhad 4,4 % na stupeň leží v tomto rozmezí, týká se však jen května a června a kolísání mezi lety.
          Žádný z postupů nezapočítal, že vyšší koncentrace oxidu uhličitého podporuje růst, ani nové odrůdy.{" "}
          <SourceLink id={zhao}>(Zhao a kol. 2017, obr. 2)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="vliv-oteplovani">Podíl změny klimatu</h2>
        <h3 id="cesky-podil">Česko</h3>
        <p>
          U české pšenice doložená cesta končí u teploty. Lidský vliv na ni lze odhadnout z klimatických
          modelů, které se počítají dvakrát, jednou se skutečným vývojem skleníkových plynů a prachu a podruhé
          jen se Sluncem a sopkami. V patnácti modelech je český květen a červen let 2001–2020 s lidským
          vlivem v průměru o 0,7 °C teplejší. Jednotlivé modely se však značně liší, od nepatrného ochlazení
          o 0,2 °C po oteplení o 1,7 °C.{" "}
          <SourceLink id={cmip}>(výstupy modelů CMIP6)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Tento rozdíl nelze jednoduše vynásobit naší citlivostí 4,4 % na stupeň. Ta popisuje kolísání mezi
          lety a neobsahuje dřívější kvetení, jiné odrůdy ani účinek oxidu uhličitého, tedy to, co se s
          klimatem měnilo zároveň. K vyčíslení chybí studie, která by české výnosy spočítala v obou klimatech
          stejným modelem. V jiných zemích už takové práce existují. Spodní část grafu porovnává jejich
          výsledky.
        </p>
        <WheatFigure id="podil-cloveka" file="podil-cloveka" height={478}
          alt="Nahoře patnáct klimatických modelů: květen a červen 2001 až 2020 v Česku jsou s lidským vlivem v průměru o 0,7 °C teplejší, rozpětí −0,2 až 1,7 °C. Dole změna výnosu připsaná lidskému vlivu: ozimá pšenice v Německu 2018 až 2020 −0,4 %, rozpětí −0,7 až −0,1 %, jarní pšenice v severním Kazachstánu 2000 až 2019 −6,2 a −8,2 % podle dvou modelů.">
          Nahoře každé modré kolečko představuje jeden klimatický model a oranžová čárka jejich průměr. Dole
          oranžové body ukazují změnu výnosu nebo produkce pšenice připsanou lidskému vlivu. Vodorovná čára u
          Německa je rozpětí 95 % výsledků 23 modelů, u Kazachstánu studie použila jen dva modely. Obě části
          mají různé jednotky.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink> <SourceLink id={nagpal}>(Nagpalová a kol.
          2026)</SourceLink> <SourceLink id={kazakhstan}>(Romanovská a kol. 2024)</SourceLink>
        </WheatFigure>

        <h3 id="nemecko">Německo 2018 až 2020</h3>
        <p>
          Klimaticky nejbližší odhad pochází z Německa. Mansi Nagpalová s kolegy odvodila z okresních výnosů,
          jak plodiny reagují na sucho, horko, mráz a zamokření. Potom vztah použila dvakrát, na skutečné
          počasí let 2018–2020 a na totéž počasí, z něhož odečetla dlouhodobou změnu způsobenou člověkem. Ozimé
          pšenici ubrala tato změna v průměru 0,39 % výnosu, s rozpětím 0,07 až 0,72 %. Kukuřice na siláž
          ztratila 3 % a ozimý ječmen asi procento získal.{" "}
          <SourceLink id={nagpal}>(Nagpalová a kol. 2026, výsledky podle plodin)</SourceLink>
        </p>
        <p>
          K malému výsledku přispělo, že oteplení zároveň ubralo mrazivých dní, které ozimům škodí. Použitý
          model navíc zachytil jen část skutečného kolísání výnosů a podceňuje mimořádné ztráty. Číslo
          vyjadřuje jen podíl připsaný člověku. Celá ztráta, kterou v roce 2018 způsobilo počasí, byla
          mnohem větší.{" "}
          <SourceLink id={nagpal}>(diskuse a omezení)</SourceLink>
        </p>

        <h3 id="kazachstan">Kazachstán a Rusko</h3>
        <p>
          V suchém vnitrozemí Asie vychází podíl člověka výrazně větší. Paula Romanovská s kolegy srovnala
          výnosy jarní pšenice v severním Kazachstánu ve skutečném klimatu a v klimatu bez lidského vlivu. Za
          roky 2000–2019 byla produkce nižší o 6,2 % podle jednoho klimatického modelu a o 8,2 % podle druhého.
          Rozhodly teplejší noci při kvetení a zrání a silnější horko.{" "}
          <SourceLink id={kazakhstan}>(Romanovská a kol. 2024, obr. 9 a 10)</SourceLink>
        </p>
        <p>
          Rozdíl mezi jarní a ozimou pšenicí potvrzuje rozbor ruské neúrody z roku 2010. Podle Camille Morové a
          jejích kolegů změna klimatu zvýšila pravděpodobnost tak slabé sklizně jarní pšenice asi desetkrát. U
          ozimé pšenice se zvýšení neprokázalo. Jarní pšenice se seje až na jaře a kvete v plném létě, české
          poměry s převahou ozimé pšenice se tedy podobají spíš německému výsledku. Ruský odhad stojí na
          jediném klimatickém modelu.{" "}
          <SourceLink id={russia}>(Morová a kol. 2026, výsledky podle typu pšenice)</SourceLink>
        </p>

        <h3 id="evropske-vynosy">Evropské výnosy 1989 až 2009</h3>
        <p>
          Starší evropská práce sledovala celý trend, nejen mimořádné roky. Frances Mooreová a David Lobell
          odvodili z regionálních výnosů citlivost na teplotu a srážky a dosadili do ní skutečné posuny
          klimatu. Výnos pšenice byl podle nich kvůli těmto posunům v roce 2009 asi o 2,5 % nižší. Klima
          vysvětlilo zhruba desetinu zpomalení růstu výnosů, zbytek autoři připisují hlavně zemědělské
          politice. Jakou část posunu klimatu způsobil člověk, neurčovali.{" "}
          <SourceLink id={moore}>(Mooreová a Lobell 2015)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled</h2>
        <p>
          Další vývoj závisí na tom, kolik skleníkových plynů lidé vypustí. Studie o pšenici používají starší
          sadu scénářů RCP. Označení RCP2.6 znamená nízké emise, RCP4.5 střední a RCP8.5 velmi vysoké emise.
          Novější scénáře SSP mají podobná čísla, ale jiné předpoklady o společnosti a emisích, a výsledky
          obou sad proto nezaměňujeme. Horní část grafu ukazuje nebezpečí sucha na všech pšeničných polích
          světa, dolní část průměrný výnos v Evropské unii.{" "}
          <SourceLink id={trnka}>(Trnka a kol. 2019)</SourceLink>{" "}
          <SourceLink id={webber}>(Webberová a kol. 2018)</SourceLink>{" "}
          Kde má půda vysychat častěji, rozebírá projekce{" "}
          <Link href="/projekce/sucho-a-pudni-vlhkost/">Kde bude s oteplováním častěji vysychat půda?</Link>{" "}
          Četnost mimořádně horkých dnů počítá projekce{" "}
          <Link href="/projekce/cetnost-mimoradne-horkych-dnu/">Jak často se vrátí vedro, které dříve přicházelo jednou za deset let?</Link>
        </p>
        <WheatFigure id="vyhled-sucho-vynos" file="vyhled" height={560}
          alt="Podíl světových polí pšenice zasažených během tří let velmi vážným nedostatkem vody: 1961 až 1990 11,8 ± 4,4 %, 2011 až 2040 při nízkých emisích 26,8 ± 10,6 % a při velmi vysokých 28,5 ± 11,7 %, na konci století při středních emisích 44,5 ± 12,3 % a při velmi vysokých 62,3 ± 13,7 %. Průměrný výnos ozimé pšenice v Evropské unii 2040 až 2069: +4 % s účinkem oxidu uhličitého na růst, −9 % bez něj.">
          Plný sloupec je výchozí klima, šrafované jsou výpočty modelů. Černá čára značí směrodatnou odchylku
          mezi 27 klimatickými modely. Dolní část ukazuje střední výsledek osmi modelů růstu pšenice společně
          pro scénáře RCP2.6, RCP4.5 a RCP8.5, rozpětí pro tento souhrn práce v textu neuvádí.{" "}
          <SourceLink id={trnka}>(Trnka a kol. 2019)</SourceLink>{" "}
          <SourceLink id={webber}>(Webberová a kol. 2018)</SourceLink>
        </WheatFigure>
        <p>
          Miroslav Trnka z brněnského ústavu CzechGlobe s kolegy počítal, na jaké části světových polí pšenice
          přijde během tří let velmi vážný nedostatek vody. V letech 1961–1990 to bylo 12 %. Na konci století
          vychází při středních emisích 45 % a při velmi vysokých 62 %. I při nízkých emisích by se podíl přibližně zdvojnásobil. V Evropě se scénáře rozcházejí nejvíc, právě zde by
          tedy omezení emisí pšenici pomohlo výrazně. Výpočet sleduje vodu, ne samotný výnos.{" "}
          <SourceLink id={trnka}>(podíl zasažené plochy a rozdíly mezi scénáři)</SourceLink>
        </p>
        <p>
          Průměrný evropský výnos se podle týmu Heidi Webberové k letům 2040–2069 změní málo. Vychází o 4 %
          vyšší, když modely započítají příznivý účinek oxidu uhličitého na růst, a o 9 % nižší bez něj. V
          nejslabších letech však sucho ubere asi o 5 procentních bodů víc než dnes a oxid uhličitý to
          nevyrovná. Autoři ponechali dnešní odrůdy, termíny setí i rozlohu závlah. Pozdnější odrůdy by podle nich mohly výnos zvýšit, zrno by však dorůstalo ve větším
          horku.{" "}
          <SourceLink id={webber}>(Webberová a kol. 2018, průměrné a nejslabší roky)</SourceLink>
        </p>
        <p>
          Pro Česko existuje výpočet z jižní Moravy. Eva Pohanková s kolegy spojila devět modelů růstu a čtyři
          klimatické modely na šesti evropských místech. V Lednici vyšel průměrný výnos plodin v osevním
          postupu pro roky 2051–2080 o 0,1 tuny na hektar nižší při nízkých emisích a o 0,2 tuny při velmi
          vysokých než v letech 1962–1990. Na chladnějších a vlhčích místech, například v německém Mühldorfu a dánském Ødumu, výnosy naopak rostly. Samostatný výsledek pro lednickou pšenici práce v textu neuvádí.{" "}
          <SourceLink id={pohankova}>(Pohanková a kol. 2025)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Nejpevnější je závěr, že nedostatek vody od kvetení snižuje výnos, protože ho ukázaly řízené pokusy
          na dvou českých polích. Celostátní ztráta v teplých a suchých letech stojí na deseti sklizních a
          může v ní být i jiné počasí. Slabším místem je velikost ztráty na běžných polích, kde nikdo neměří
          půdní vodu, odrůdu a výnos společně. Nejméně jistý je podíl změny klimatu, který pro českou pšenici
          chybí úplně. <SourceLink id={ruzyne}>(Kurešová a kol. 2022)</SourceLink>{" "}
          <SourceLink id={domaninek}>(Thalerová a kol. 2023)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <b>Pokusy.</b> V Ruzyni měly suchá a zavlažovaná skupina jen dvě opakování, směrodatná odchylka
            tedy popisuje rozdíl mezi dvěma parcelami. Teplotu porostu změřila kamera v jediném termínu.
            Souhrn článku uvádí pro čtyřletý průměr suchých parcel 67 % kontrolního výnosu, oddíl 3.2 uvádí
            68 %. V Domanínku byla opakování tři a z výsledku je vyřazen rok 2021, kdy porost zničily kroupy.{" "}
            <SourceLink id={ruzyne}>(tabulka 3 a oddíl 4.2)</SourceLink>{" "}
            <SourceLink id={domaninek}>(oddíl 3.4)</SourceLink>
          </p>
          <p>
            <b>Obvyklý výnos.</b> Odchylka závisí na tom, jak odhadneme obvyklou úroveň. Pro krajní roky 2025 a
            2026 chybějí pozdější sklizně, jejich odchylka se proto časem upřesní. Když místo okolních let
            použijeme průměr pěti předchozích, vychází v teplých a suchých letech ztráta 8,2 % s rozpětím 3,4
            až 12,8 %. <SourceLink id={own}>(vlastní výpočet, kontroly)</SourceLink>
          </p>
          <p>
            <b>Vymezení suchého a teplého roku.</b> Skupiny jsme sestavili až po prohlédnutí několika
            ukazatelů, takže síla vztahu může být o něco nadsazená. S úhrnem srážek místo vláhové bilance
            vychází ztráta 8,8 %. V delším období od 15. dubna do konce června vychází 6,1 % a rozpětí už sahá
            k nule. Bez odečtení dlouhodobého vývoje počasí je to 5,9 %. V letech 1961–1992 vyšla ztráta 3,8 %
            s rozpětím od ztráty 9,8 % po zisk 4,2 %, v letech 1993–2025 vyšlo 12,4 %.{" "}
            <SourceLink id={own}>(vlastní výpočet, kontroly)</SourceLink>
          </p>
          <p>
            <b>Možný výpar.</b> Počítáme ho jen z teploty a délky dne Hargreavesovým vzorcem, protože
            vítr, vlhkost a slunce všechny stanice neměřily. Zásobu vody v půdě na začátku jara výpočet
            nezná. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <b>Souběh příčin.</b> Statistika výnosu zahrnuje i vymrzání, choroby a poléhání. Rok 1979, druhý
            nejhorší v záznamu, byl teplý, ale nikoli suchý podle našeho vymezení. Roky 1965, 1966 a 2006
            skončily hluboko pod obvyklou úrovní, ačkoli do skupiny teplých a suchých let nepatří.{" "}
            <SourceLink id={csuHistory}>(ČSÚ, tabulka 5.1)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <b>Pokusy s horkem.</b> Adelaidský pokus popisuje krátký konferenční příspěvek z jediné sezóny. V
            souhrnu 36 prací chyběl u části výsledků údaj o rozptylu a horko se na poli často navozovalo
            pozdním setím, které mění i délku dne. <SourceLink id={talukder}>(text příspěvku)</SourceLink>{" "}
            <SourceLink id={chisaka}>(omezení zařazených pokusů)</SourceLink>
          </p>
          <p>
            <b>Podíl člověka.</b> Německý model vysvětlil podle plodiny 16 až 36 % kolísání výnosů. Kazašská
            práce použila dva klimatické modely, z nichž jeden reaguje na skleníkové plyny neobvykle silně.
            Žádná z těchto prací nezapočítala přímý účinek oxidu uhličitého na růst.{" "}
            <SourceLink id={nagpal}>(omezení)</SourceLink>{" "}
            <SourceLink id={kazakhstan}>(oddíl 4)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V Praze-Ruzyni dala v roce 2018 ozimá pšenice na parcelách s deštěm 7,03 tuny zrna z hektaru. Kde
            střecha od kvetení zachytila vydatnější déšť, bylo to 4,12 tuny, o 41 % méně. Druhý český pokus v
            Domanínku na Vysočině ukázal průměrnou ztrátu 31 %. Suchý porost v Ruzyni byl v poledne o devět
            stupňů teplejší než zavlažovaný, protože se nechladil výparem.{" "}
            <SourceLink id={ruzyne}>(Kurešová a kol. 2022)</SourceLink>{" "}
            <SourceLink id={domaninek}>(Thalerová a kol. 2023)</SourceLink>
          </p>
          <p>
            Na běžných českých polích jsou ztráty menší. V roce 2018 chybělo proti předchozím pěti letům asi
            12 % výnosu, v nejhorším roce 2012 to bylo 19 %. Mezi lety 1961 a 2025 ubralo
            nejvíc spojení teplého a suchého května s červnem, v průměru 9 % s rozpětím 4 až 14 %. Suché, ale
            chladnější roky výnos nesnížily. Také odhad sklizně 2026 po další teplé a suché sezóně leží
            hluboko pod obvyklou úrovní.{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={csu2026}>(ČSÚ, odhad 2026)</SourceLink>
          </p>
          <p>
            Podobnou velikost mají ztráty i jinde. V zemích Evropské unie byl výnos obilovin v letech se
            suchem o 9 % a v letech s vlnou veder o 7 % nižší. Rozhoduje doba, kdy horko přijde, a půda, která
            drží zásobu vody. Na slabých německých půdách byla ztráta dvakrát až třikrát větší než na dobrých.
            Francouzská neúroda v roce 2016 zároveň připomíná, že stejně velkou škodu může způsobit i příliš
            mokré jaro. <SourceLink id={bras}>(Brásová a kol. 2021)</SourceLink>{" "}
            <SourceLink id={riedesel24}>(Riedesel a kol. 2024)</SourceLink>{" "}
            <SourceLink id={benari}>(Ben-Ariová a kol. 2018)</SourceLink>
          </p>
          <p>
            Ztrátu nejúčinněji zmenší závlaha. V Ruzyni udržela výnos nad sedmi tunami v obou zobrazených
            letech a v Kansasu s ní oteplení výnos průkazně nesnižovalo. Bez závlahy pomáhá dřívější kvetení.
            Novější odrůdy dávají víc zrna, v německých zkouškách však při horku a suchu také víc ztrácely.{" "}
            <SourceLink id={tack}>(Tack a kol. 2017)</SourceLink>{" "}
            <SourceLink id={rezaei}>(Rezaei a kol. 2015)</SourceLink>
          </p>
          <p>
            Květen a červen se v Česku od let 1961–1990 oteplily o 1,3 °C a pšenici v nich chybí víc vody.
            Kolik zrna to stojí, zatím nikdo nespočítal. V Německu připadlo na změnu klimatu v letech 2018–2020
            jen 0,4 % výnosu ozimé pšenice, v severním Kazachstánu 6 až 8 % produkce jarní pšenice. Pro Česko
            chybí studie, která by stejným modelem spočítala výnosy ve skutečném klimatu a v klimatu bez
            lidského vlivu. Do poloviny století se průměrný evropský výnos podle modelů změní málo, ve
            slabých letech ale sucho ubere víc než dnes.{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink> <SourceLink id={nagpal}>(Německo)</SourceLink>{" "}
            <SourceLink id={kazakhstan}>(Kazachstán)</SourceLink>{" "}
            <SourceLink id={webber}>(výhled)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
