import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/jarni-mraz-v-sadech";

const ukzuz = "DATA_UKZUZ_Sklizen_Ovoce_2024";
const ukzuzRady = "DATA_UKZUZ_Sklizne_2016_2026";
const ukzuz2026 = "DOC_UKZUZ_Odhad_Jadroviny_2026";
const own = "DATA_Dusledky_Jarni_Mraz_2026";
const csuStromy = "DATA_CSU_Uroda_Ovocnych_Stromu_2009_2025";
const csu = "DATA_CSU_Sklizen_2024";
const styria = "DATA_Steiermark_Obstproduktion_2005_2025";
const styriaMraz = "DOC_Steiermark_Frost_2016";
const vautard = "DOI_10_5194_nhess_23_1045_2023";
const chmuFen = "DATA_CHMU_Fenologie";
const chmuT = "DATA_CHMU_Denni_Teploty_Profesionalni";
const chmuDuben = "WEB_CHMU_Mraz_Duben_2024";
const chmu2026 = "WEB_CHMU_Minima_Duben_2026";
const zahradnicek = "DOI_10_1007_s00704_023_04671_2";
const schmitz = "DOI_10_1016_j_eja_2026_128288";
const schmitz2025 = "DOI_10_1016_j_agsy_2024_104255";
const unterberger = "DOI_10_1371_journal_pone_0200201";
const suran = "2019_Suran_Fiala_Uroda_Jabloni";
const dalhaus = "DOI_10_1038_s41598_020_64806_7";
const reva = "WEB_MZE_Reva_Vinna_2025";
const agreste = "DATA_Agreste_Cukrovka_2021";
const nass = "DATA_USDA_NASS_Noncitrus_2012";
const nuttall = "DOI_10_1111_jac_12319";
const leske = "DOI_10_3390_genes13040578";
const svz = "DOC_MZE_SVZ_Ovoce_2025";
const ault = "DOI_10_1002_2013EO200001";
const zheng = "DOI_10_1093_jxb_erv163";
const treder = "DOI_10_14597_infraeco_2017_3_2_086";
const drepper = "DOI_10_1186_s13750_022_00281_z";
const drepperData = "DATA_Drepper_2022_Vynosy";
const zohner = "DOI_10_1073_pnas_1920816117";
const kirchhof = "DOI_10_1111_nph_70453";
const pfleiderer = "DOI_10_1007_s10584_019_02570_y";
const caspersen = "DOI_10_1016_j_agrformet_2025_110824";
const cmip = "DATA_CMIP6_Google_Cloud_Pangeo";

const fruitHarvest2024 = [
  ["Jablka", "36 040", "113 882", "32"],
  ["Hrušky", "5 603", "7 276", "77"],
  ["Třešně", "254", "1 460", "17"],
  ["Višně", "1 342", "4 853", "28"],
  ["Meruňky", "865", "1 364", "63"],
  ["Broskve", "229", "350", "66"],
  ["Švestky", "3 270", "8 115", "40"],
  ["Rybíz bílý a červený", "251", "743", "34"],
  ["Rybíz černý", "109", "254", "43"],
  ["Maliny a ostružiny", "95", "146", "65"],
  ["Celkem včetně angreštu", "48 058", "138 445", "35"],
];

const frostDefinitions = [
  ["Česko, 75 stanic, 1961–2025", "−2,2 °C po odhadovaném plném květu třešně", "Podíl zasažených stanic", "1996–2025 proti 1961–1990", "21 % proti 23 %, rozdíl −2 body (−15 až +10)", own, "vlastní výpočet"],
  ["Česko, 75 stanic, 1961–2025", "−2,2 °C po odhadovaném plném květu jabloně", "Podíl zasažených stanic, jabloně", "1996–2025 proti 1961–1990", "9 % proti 3 %, rozdíl +6 bodů (+1 až +13)", own, "vlastní výpočet"],
  ["Česko, 155 stanic, 1961–2021", "Poslední mráz pod −1,5 °C po prvních deseti teplých dnech", "Počet rizikových dnů za rok", "Změna za desetiletí", "+0,7 dne do 300 m n. m. a +0,3 dne výše, neprůkazné", zahradnicek, "Zahradníček a kol. 2024"],
  ["Severní polokoule, 1959–2017", "Poslední jarní mráz podle denního minima", "Teplo nasčítané před posledním mrazem", "Vývoj v čase", "V Severní Americe pokles, ve většině Evropy a Asie růst", zohner, "Zohner a kol. 2020"],
  ["Česko, 2001–2020", "−2,2 °C po odhadovaném plném květu", "Podíl zasažených stanic a let", "Skutečné klima proti klimatu bez vlivu člověka", "Třešně 24 % proti 25 % (19 až 37 %), jabloně 9 % proti 9 % (5 až 19 %)", own, "vlastní výpočet"],
  ["Střední Francie, duben 2021", "Nejnižší teplota po odhadovaném vyrašení révy", "Pravděpodobnost stejně silného mrazu", "Dnešní klima proti předprůmyslovému", "O 50 % vyšší (10 až 110 %)", vautard, "Vautard a kol. 2023"],
  ["Německo, výhled pro oteplení o 2 °C", "Pod 0 °C po rozkvětu jabloní", "Riziko mrazu", "Proti letům 2006–2015", "V částech země růst až o 10 %, na východě a západě bez shody modelů", pfleiderer, "Pfleiderer a kol. 2019"],
  ["Štýrsko, výhled při středních emisích (RCP4.5)", "−2,2 °C do deseti dnů po rozkvětu jabloní", "Výskyt škodlivého mrazu", "Do konce 21. století", "Bez průkazné změny", unterberger, "Unterberger a kol. 2018"],
  ["Německo, výhled 2070–2100", "Mráz, který zničí víc než desetinu pupenů jabloně", "Podíl let", "Proti letům 1993–2022, tedy 49 %", "47 % při nízkých a 25 % při velmi vysokých emisích", schmitz, "Schmitz a kol. 2026"],
];

type FrostFigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function FrostFigure({ id, file, height, alt, children }: FrostFigureProps) {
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

export function SpringFrostHarvestArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#cesko">Duben 2024 v českých sadech</a>
                <ul>
                  <li><a href="#jablka">Jablka</a></li>
                  <li><a href="#zaznam">Co evidence sčítá</a></li>
                </ul>
              </li>
              <li><a href="#delsi-obdobi">České roky s mrazem</a></li>
              <li>
                <a href="#cesta">Proč rozhoduje doba květu</a>
                <ul>
                  <li><a href="#jednotlive-stromy">Stejné stromy ve dvou jarech</a></li>
                  <li><a href="#kvalita">Plody, které mráz jen poškodil</a></li>
                </ul>
              </li>
              <li>
                <a href="#plodiny">Zasažené plodiny</a>
                <ul>
                  <li><a href="#ovocne-druhy">Ovocné druhy vedle sebe</a></li>
                  <li><a href="#vinice">Vinice</a></li>
                  <li><a href="#raseni">Cukrovka</a></li>
                  <li><a href="#psenice">Pšenice</a></li>
                  <li><a href="#pestitele">Pěstitelé</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropa">Evropa a svět</a>
                <ul>
                  <li><a href="#styrsko-2016">Štýrsko 2016 a 2017</a></li>
                  <li><a href="#michigan">Michigan 2012</a></li>
                  <li><a href="#australie">Australská pšeničná pole</a></li>
                </ul>
              </li>
              <li><a href="#ochrana">Co ztrátu zmenší</a></li>
              <li>
                <a href="#vyvoj">Vývoj od roku 1961</a>
                <ul>
                  <li><a href="#ceske-stanice">Třešně a jabloně na českých stanicích</a></li>
                  <li><a href="#severni-polokoule">Lesy severní polokoule</a></li>
                </ul>
              </li>
              <li><a href="#srovnani-vysledku">Přehledové studie a rozdíly výsledků</a></li>
              <li>
                <a href="#vliv-oteplovani">Vliv oteplování</a>
                <ul>
                  <li><a href="#cesko-bez-oteplovani">České stanice bez lidského vlivu</a></li>
                  <li><a href="#francie-2021">Réva ve střední Francii</a></li>
                </ul>
              </li>
              <li>
                <a href="#vyhled">Výhled do konce století</a>
                <ul>
                  <li><a href="#vyhled-jablone">Další výpočty pro jabloně</a></li>
                </ul>
              </li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          České produkční sady sklidily po mrazech v dubnu 2024 jen 48 058 tun ovoce. V předchozích pěti
          letech to bylo průměrně 138 445 tun, takže se urodila asi třetina obvyklého množství. Stromy po
          teplém přelomu března a dubna rozkvetly nezvykle brzy. V noci na 23. dubna pak klesla teplota na
          víc než polovině sledovaných stanic na −2,2 °C nebo níž, což už otevřené květy a mladé plůdky
          ničí. <SourceLink id={ukzuz}>(ÚKZÚZ, sklizeň 2024)</SourceLink> <SourceLink id={own}>(vlastní
          výpočet z dat ČHMÚ)</SourceLink>
        </p>
        <p>
          Silný mráz po rozkvětu dokáže jabloním a třešním vzít zhruba dvě třetiny až čtyři pětiny úrody.
          Stejně velká ztráta postihla v roce 2016 jabloně v rakouském Štýrsku. Rozhoduje, v jaké fázi
          mráz květ zastihne a zda má rostlina náhradu. Réva vyraší z vedlejších pupenů a cukrovku lze
          znovu zasít, proto po mrazech ztratily mnohem méně. Oteplování kvetení uspíšilo a současně
          zmírnilo mrazivé noci. Po rozkvětu třešní v Česku od roku 1961 mrazů nepřibylo, po rozkvětu
          jabloní jich je v posledních třiceti letech víc. Náš výpočet s patnácti klimatickými modely ale
          neurčil, zda k tomu přispěl člověk. Ve střední Francii oteplování pravděpodobnost silného mrazu
          po vyrašení révy zvýšilo asi o polovinu. <SourceLink id={csuStromy}>(ČSÚ, úroda na
          strom)</SourceLink> <SourceLink id={styria}>(evidence sklizně ve Štýrsku)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink> <SourceLink id={vautard}>(Vautard a kol.
          2023)</SourceLink>
        </p>
        <p>
          Výklad začíná českým dubnem 2024 a srovnáním s dalšími roky. Potom ukáže, proč o ztrátě
          rozhoduje doba květu, které plodiny ji snesou, co ji zmenší a jak se riziko mění s oteplováním.
        </p>

        <h2 id="cesko">Duben 2024 v českých sadech</h2>
        <p>
          Škodu připravilo teplo, které přišlo ještě před mrazem. Na místech, kde pozorovatelé pro ČHMÚ
          sledují třešeň ptačí, se první květy otevřely v průměru 3. dubna, o šestnáct dní dřív než v
          ostatních letech období 2014–2025. V nocích na 6., 8. a 9. dubna přitom teplota v průměru 75
          stanic neklesla pod 11 °C. Obvyklé jsou v tu dobu asi 2 °C. Jak{" "}
          <Link href="/pozorovani/fenologicke-posuny/#terenni-pozorovani">záznam o kvetení</Link> vzniká,
          popisuje článek o fenologických posunech. <SourceLink id={chmuFen}>(fenologická data
          ČHMÚ)</SourceLink> <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Následující graf klade na společnou časovou osu teplotu, kvetení a mráz. Podstatné je, na které
          straně růžového pásu leží modré sloupce dole.
        </p>
        <FrostFigure
          id="graf-duben-2024"
          file="duben-2024"
          height={478}
          alt="Nejnižší noční teploty v Česku od 25. března do 5. května 2024. Začátkem dubna byly noci v průměru až 12 °C teplé, od 18. dubna klesaly k nule a pod ni. Třešně kvetly v průměru od 3. do 19. dubna. Mráz −2,2 °C a nižší zasáhl 26. března 44 % stanic a po rozkvětu mezi 18. a 27. dubnem opakovaně, nejvíc 23. dubna, 56 % stanic."
        >
          Modrá čára nahoře je průměrná nejnižší noční teplota na 75 stanicích do 600 metrů nad mořem ve
          stupních Celsia, šedá čára průměr týchž dní v letech 1991–2020. Růžový pás vyznačuje dobu, kdy v
          průměru 24 míst kvetla třešeň ptačí. Sloupce dole udávají podíl stanic, na kterých teplota ve
          dvou metrech nad zemí klesla na −2,2 °C nebo níž. Zdroj: data ČHMÚ, CC BY 4.0.
        </FrostFigure>
        <p>
          První z obou mrazů přišel ještě před rozkvětem a druhý po něm. Mráz z 26. března našel květy
          většinou zavřené. Mezi 18. a 27. dubnem už třešně odkvétaly a nasazovaly plůdky, jabloně právě
          kvetly. Nejchladnější byla noc na 23. dubna, kdy na jedné ze stanic klesla teplota až na −6,7
          °C. Dubnový mráz zastihl třešně po rozkvětu na 22 z 24 sledovaných míst.{" "}
          <SourceLink id={own}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
        </p>
        <p>
          Poškození pak bylo vidět přímo na stromech. Pozorovatelé zaznamenali pomrzlé květy i malé plody
          jabloní, hrušní a třešní. Z květu, který mráz zničí, už ovoce nevyroste, takže se škoda promítne
          do sklizně o několik měsíců později. Velikost této škody ale ranní prohlídka neurčí. Zjistí ji
          teprve váha na podzim. <SourceLink id={chmuDuben}>(Němec a Hájková, pozorování z dubna
          2024)</SourceLink>
        </p>

        <h3 id="jablka">Jablka</h3>
        <p>
          Nejvíc ovoce v tunách chybělo na jabloních. Produkční sady daly 36 040 tun jablek, zatímco
          průměr let 2019–2023 byl 113 882 tun. Sklidilo se tedy 32 % obvyklého množství. Malou část
          rozdílu vysvětluje úbytek sadů, protože evidovaná plocha jabloní mezi roky 2023 a 2024 klesla z
          5 108 na 4 708 hektarů. <SourceLink id={ukzuz}>(ÚKZÚZ, tabulka na straně 4)</SourceLink>
        </p>
        <p>
          Výnos z hektaru si čtenář spočítá sám z jednoho řádku tabulky. Na straně 2 stojí u položky
          „Jablka celkem“ sklizeň 36 040,29 tuny a plocha v registru sadů 4 708,11 hektaru. Když první
          číslo vydělíme druhým, vyjde 7,65 tuny na hektar. Vedle plochy v registru uvádí tabulka i menší
          plochu, za kterou přišla hlášení. Pro celostátní výnos patří do jmenovatele plocha z registru.{" "}
          <SourceLink id={ukzuz}>(ÚKZÚZ, tabulka na straně 2)</SourceLink>
        </p>

        <h3 id="zaznam">Co evidence sčítá</h3>
        <p>
          Česká čísla o sklizni pocházejí ze dvou evidencí, které se doplňují. Ústřední kontrolní a
          zkušební ústav zemědělský sbírá hlášení pěstitelů z produkčních sadů, tedy z výsadeb zapsaných v
          registru. Každý sad vykazuje svou sklizeň za rok jednou, takže se tuny nesčítají dvakrát. Jablka
          ze zahrádek v součtu chybějí. Chybí i údaj, kolik ovoce zničil samotný mráz, protože pěstitel
          hlásí jen to, co sklidil. <SourceLink id={ukzuz}>(ÚKZÚZ, sklizeň 2024)</SourceLink>
        </p>
        <p>
          Druhá evidence převádí úrodu na jeden strom, a proto ji úbytek sadů nezkresluje. Český
          statistický úřad dělí sklizeň počtem všech životaschopných stromů včetně mladých, které ještě
          neplodí. V roce 2024 mu vyšly 4,0 kilogramu jablek na strom, v průměru let 2019–2023 to bylo
          10,7 kilogramu. Obě cesty tedy ukazují ztrátu podobné velikosti, podle první chybělo 68 % úrody
          a podle druhé 63 %. <SourceLink id={csuStromy}>(ČSÚ, sklizeň z ovocných stromů
          2009–2025)</SourceLink>
        </p>

        <h2 id="delsi-obdobi">České roky s mrazem</h2>
        <p>
          Rok 2024 byl výjimečný, ale nezůstal osamocený. V produkčních sadech šlo o nejnižší sklizeň
          jablek z celého období 2016–2025. Hned rok 2025 přinesl 116 741 tun, tedy opět běžnou úrodu. V
          roce 2026 mráz udeřil znovu a zářijový odhad počítal s 48 530 tunami. Ústav připsal propad
          hlavně jarním mrazům a dodal, že úrodě později ublížily i sucho a kroupy.{" "}
          <SourceLink id={ukzuzRady}>(ÚKZÚZ, sklizně 2016–2026)</SourceLink>{" "}
          <SourceLink id={ukzuz2026}>(ÚKZÚZ, odhad z 1. září 2026)</SourceLink>
        </p>
        <FrostFigure
          id="graf-sklizen"
          file="sklizen"
          height={382}
          alt="Sklizeň jablek z českých produkčních sadů v tisících tun: 2016 126, 2017 102, 2018 145, 2019 103, 2020 118, 2021 110, 2022 138, 2023 101, 2024 36 a 2025 117. Odhad pro rok 2026 je 49. Průměr let 2019 až 2023 činí 114."
        >
          Výška sloupce je sklizeň jablek v tisících tun. Plné sloupce jsou konečné údaje z hlášení
          pěstitelů, oranžově je vyznačen rok 2024. Šrafovaný sloupec je odhad ústavu z 1. září 2026,
          konečná evidence se od něj může lišit. Přerušovaná čára je průměr let 2019–2023. Zdroj:{" "}
          <SourceLink id={ukzuzRady}>ÚKZÚZ</SourceLink>.
        </FrostFigure>
        <p>
          Mráz se do úrody promítl i v jiných letech, pokud přišel po rozkvětu jabloní. Pro každé jaro let
          2009–2025 jsme z naměřených teplot odhadli, kdy jabloně rozkvetly a na kolika stanicích potom
          klesla teplota na −2,2 °C nebo níž. Výsledek jsme porovnali s úrodou na strom. Postup odhadu
          vysvětluje oddíl o <a href="#vyvoj">vývoji od roku 1961</a>. <SourceLink id={own}>(vlastní
          výpočet)</SourceLink>
        </p>
        <FrostFigure
          id="graf-vztah"
          file="vztah"
          height={400}
          alt="Bodový graf šestnácti let. Vodorovně podíl stanic s mrazem po odhadovaném rozkvětu jabloní, svisle úroda jablek v kilogramech na strom. Roky téměř bez mrazu po rozkvětu daly 8 až 14 kilogramů. Rok 2017 s mrazem na 41 % stanic 9,7 kilogramu, rok 2011 s mrazem na 50 % stanic 7,4 kilogramu a rok 2024 s mrazem na 64 % stanic 4,0 kilogramu."
        >
          Každý bod je jeden rok. Čím víc vpravo leží, tím víc stanic zasáhl mráz po odhadovaném rozkvětu
          jabloní. Čím je níž, tím menší byla úroda. Úroda je zaznamenaný údaj, doba kvetení je vypočtená
          z teplot. Rok 2012 chybí, protože jsme jeho úrodu na strom nedohledali. Zdroje:{" "}
          <SourceLink id={csuStromy}>ČSÚ</SourceLink> a data ČHMÚ, CC BY 4.0.
        </FrostFigure>
        <p>
          Dva roky s nejrozšířenějším mrazem po rozkvětu daly nejmenší úrodu. Byly to roky 2024 a 2011.
          Pro všech šestnáct let vychází mezi rozšířením mrazu a úrodou korelace −0,74. Korelace popisuje,
          jak těsně jdou dvě veličiny spolu, a hodnota −1 by znamenala dokonalou nepřímou souvislost.
          Rozdíly zůstávají i mezi roky bez mrazu, v nichž úroda kolísala mezi 8 a 14 kilogramy na strom.
          Mráz tedy vysvětluje největší propady, běžné kolísání má i jiné příčiny.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Ke stejnému závěru vedl i starší rozbor s jinou mírou mrazu. V letech 1996–2021 byly české úrody
          jablek, hrušek, meruněk a broskví nižší po pozdních mrazech a po jarech s vyšším počtem
          rizikových dnů. U švestek se souvislost neprokázala a u třešní a višní byla slabší. Autoři proto
          upozorňují, že mráz vysvětluje jen část rozdílů mezi roky. Obě práce používají z velké části
          tytéž záznamy ČSÚ, takže nejsou zcela nezávislé. <SourceLink id={zahradnicek}>(Zahradníček a
          kol. 2024, tabulka 8)</SourceLink>
        </p>

        <h2 id="cesta">Proč rozhoduje doba květu</h2>
        <p>
          Stejný mráz může úrodu zničit, nebo se na ní vůbec neprojevit. Záleží na tom, jak daleko se
          pupen do té doby vyvinul. V zimě snesou pupeny jabloně hluboké mrazy. S jarním teplem tuto
          odolnost ztrácejí a nejcitlivější jsou otevřené květy a mladé plůdky. Vývoj květu pohání
          nasčítané teplo, jak vysvětluje článek o{" "}
          <Link href="/mechanismy/biologicke-mechanismy-fenologickych-zmen/#jak-mechanismus-funguje">biologických
          mechanismech</Link>. <SourceLink id={schmitz}>(Schmitz a kol. 2026, tabulka 2)</SourceLink>
        </p>
        <p>
          Laboratorní měření určila pro každou fázi dvě teploty. Při první zahyne asi desetina pupenů, při
          druhé devět desetin. U rašících pupenů leží obě hluboko pod nulou, u otevřeného květu je dělí
          jen 1,7 °C. Koncem dubna proto rozhodují malé rozdíly teploty i to, zda sad leží na svahu, nebo
          v dolině, kam za jasné noci stéká chladný vzduch. <SourceLink id={schmitz}>(Schmitz a kol. 2026,
          podle měření Ballarda a kol.)</SourceLink>
        </p>
        <FrostFigure
          id="graf-cesta"
          file="cesta"
          height={600}
          alt="Schéma. Teplý březen a duben uspíší kvetení. Za jasné bezvětrné noci země vyzáří teplo a chladný vzduch steče do dolin. U rašících pupenů jabloně zničí desetinu pupenů −7,8 °C a devět desetin −12,2 °C, u sevřených poupat −2,8 a −6,1 °C, v plném květu a u plůdků −2,2 a −3,9 °C. Ze zničeného květu plod nevyroste. Úroda se udrží, když zbylo dost květů, rostlina má náhradní pupeny nebo se dá znovu zasít. Oteplování květ uspíší a mrazivé noci zmírní."
        >
          Šipky ukazují pořadí dějů. Teploty v tabulce uprostřed platí pro pupeny a květy jabloně, jiné
          druhy i odrůdy se liší. Mráz může přinést i příliv studeného vzduchu ze severu, jako ve Štýrsku
          v roce 2016. Zdroje: <SourceLink id={schmitz}>Schmitz a kol. 2026</SourceLink> a{" "}
          <SourceLink id={unterberger}>Unterberger a kol. 2018</SourceLink>.
        </FrostFigure>
        <p>
          Hodnotu −2,2 °C používáme v celém článku jako hranici škodlivého mrazu. Volíme ji proto, že při
          ní začíná hynout znatelná část otevřených květů a že ji pro štýrské jabloně zvolili i rakouští
          badatelé. Překročení hranice samo neurčuje, kolik úrody bude chybět. Říká, že vznikly podmínky,
          za nichž se dá škoda čekat. <SourceLink id={unterberger}>(Unterberger a kol. 2018)</SourceLink>
        </p>

        <h3 id="jednotlive-stromy">Stejné stromy ve dvou jarech</h3>
        <p>
          Rozdíl mezi škodlivým a neškodným mrazem je dobře vidět v jediném sadu. V Holovousích na
          Jičínsku vážili badatelé v letech 2007–2018 jablka z týchž stromů třinácti odrůd. V roce 2011
          poškodil mráz květy i mladé plody a na strom připadlo průměrně jen 0,29 kilogramu. Průměr celého
          záznamu byl 7,75 kilogramu. V roce 2017 při květu také mrzlo, ale jen na −0,7 °C, a úbytek plodů
          ani sklizně se neprojevil. <SourceLink id={suran}>(Suran a Fiala 2019, tabulky
          10–12)</SourceLink>
        </p>
        <p>
          Celostátní záznam ukazuje totéž srovnání v opačném směru. V roce 2017 zasáhl mráz po rozkvětu
          víc stanic s třešněmi než v roce 2024, u jabloní to však bylo obráceně. V roce 2017 vychází
          jejich plný květ až na 30. dubna, takže nejchladnější noci zastihly na řadě míst ještě poupata.
          V roce 2024 vychází už na 17. dubna. Úroda na strom byla v roce 2017 9,7 kilogramu, téměř
          dvaapůlkrát větší než o sedm let později. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={csuStromy}>(ČSÚ, úroda na strom)</SourceLink>
        </p>

        <h3 id="kvalita">Plody, které mráz jen poškodil</h3>
        <p>
          Část škody při vážení unikne, protože přeživší plody bývají horší. Většinu ovoce, které na
          českých stromech po dubnu 2024 zbylo, mráz poznamenal. Kvůli velikosti a vzhledu se nehodilo k
          prodeji jako stolní a šlo na zpracování. <SourceLink id={ukzuz}>(ÚKZÚZ, tisková
          zpráva)</SourceLink>
        </p>
        <p>
          Ve Švýcarsku se škoda projevila dokonce víc na ceně než na množství. V záznamech ze stejných
          sadů z let 1997–2014 dostávali pěstitelé po mírném mrazu při kvetení za kilogram méně, i když se
          odečetly pohyby cen na trhu. Rozdíl ve sklizeném množství se od běžného kolísání odlišit nedal.
          O horší jakosti tu svědčí jen cena, protože jakostní třídy záznamy neuvádějí.{" "}
          <SourceLink id={dalhaus}>(Dalhaus a kol. 2020, obrázek 2)</SourceLink>
        </p>

        <h2 id="plodiny">Zasažené plodiny</h2>
        <p>
          Celkový součet zakrývá velké rozdíly mezi plodinami. Některé přišly v jednom jaru téměř o
          všechno, jiné ztrátu během sezóny dohnaly.
        </p>

        <h3 id="ovocne-druhy">Ovocné druhy vedle sebe</h3>
        <p>
          Nejhůř dopadly v roce 2024 třešně a višně. Třešní sklidily produkční sady 17 % průměru, višní 28
          %, zatímco hrušek 77 %. Graf ukazuje sedm stromových druhů na společném základu, tedy proti
          průměru let 2019–2023. <SourceLink id={ukzuz}>(ÚKZÚZ, porovnání s pětiletým
          průměrem)</SourceLink>
        </p>
        <FrostFigure
          id="graf-druhy"
          file="druhy"
          height={384}
          alt="Sklizeň v českých produkčních sadech v roce 2024 jako podíl průměru let 2019 až 2023: třešně 17 %, višně 28 %, jablka 32 %, švestky 40 %, meruňky 63 %, broskve 66 % a hrušky 77 %."
        >
          Délka pruhu je sklizeň roku 2024 v procentech průměru let 2019–2023. Přerušovaná čára vyznačuje
          obvyklou sklizeň. Oranžové jsou druhy, u nichž chyběla víc než polovina. Zdroj:{" "}
          <SourceLink id={ukzuz}>ÚKZÚZ</SourceLink>.
        </FrostFigure>
        <p>
          Rozdíly souvisejí s dobou květu, ale jen zčásti. V Lednici rozkvétají v průměru meruňky 10.
          dubna, třešně 17. dubna, hrušně 26. dubna a jabloně 30. dubna. Dřívější květ znamená víc jarních
          nocí, kdy může mrznout. Mráz po začátku kvetení tam zastihl meruňky ve 43 % let a jabloně v 16 %
          let. Meruňky přesto v roce 2024 nedopadly nejhůř. Přispělo k tomu srovnání se slabými roky,
          protože v letech 2019–2023 daly v průměru jen 2,9 kilogramu na strom, kdežto v roce 2013 to bylo
          7,8. <SourceLink id={zahradnicek}>(Zahradníček a kol. 2024, tabulka 6)</SourceLink>{" "}
          <SourceLink id={csuStromy}>(ČSÚ, úroda na strom)</SourceLink>
        </p>
        <p>
          Hrušním pomohla vlastnost, kterou ostatní druhy většinou nemají. Rozšířená odrůda Konference
          dokáže vytvořit plody i bez opylení. Podle ústavu k lepší sklizni přispěly také dostatek srážek
          a dlouhý teplý podzim. <SourceLink id={ukzuz}>(ÚKZÚZ, tisková zpráva)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Tabulka sklizně podle druhů</summary>
          <figure className="method-data-output method-data-output--compact">
            <div className="method-data-output__table-wrap">
              <table aria-describedby="ovoce-podklady">
                <caption>Sklizeň ovoce z českých produkčních sadů v roce 2024 a průměr let 2019–2023</caption>
                <thead>
                  <tr><th scope="col">Ovoce</th><th scope="col">2024 (t)</th><th scope="col">Průměr 2019–2023 (t)</th><th scope="col">Podíl (%)</th></tr>
                </thead>
                <tbody>
                  {fruitHarvest2024.map(([fruit, harvest, average, share]) => (
                    <tr key={fruit}><th scope="row">{fruit}</th><td>{harvest}</td><td>{average}</td><td>{share}</td></tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption id="ovoce-podklady">
              Podíl je sklizeň roku 2024 dělená pětiletým průměrem. U třešní vychází 254 děleno 1 460, tedy 17 %.
              Ústav uvádí sklizeň k 15. prosinci 2024 zaokrouhlenou na celé tuny a podíly počítá z nezaokrouhlených
              hodnot. U broskví proto uvádí 66 %, ačkoli ze zaokrouhlených tun vyjde 65 %. Angrešt s průměrem jedné
              tuny je zahrnut jen v součtu. <SourceLink id={ukzuz}>(původní tabulka ÚKZÚZ)</SourceLink>
            </figcaption>
          </figure>
        </details>

        <h3 id="vinice">Vinice</h3>
        <p>
          Réva mráz přežila lépe než stromy, protože má druhou možnost vyrašit. Na moravských vinicích
          rašila už koncem března a dubnové mrazy spálily mladé výhony. Z vedlejších pupenů pak vyrostly
          nové, jen později vstoupily do květu. Výnos hroznů dosáhl 4,32 tuny na hektar, tedy 84 % průměru
          let 2019–2023. Kolik z chybějících 16 % připadá na mráz, evidence neurčuje. Tam, kde při kvetení
          hodně pršelo, opadávaly květy citlivých odrůd i bez něj. <SourceLink id={csu}>(ČSÚ, tabulka
          1)</SourceLink> <SourceLink id={reva}>(Réva vinná a víno 2025, příloha 1)</SourceLink>
        </p>

        <h3 id="raseni">Cukrovka</h3>
        <p>
          Jednoletou plodinu lze po jarním mrazu zasít znovu. Ve Francii zasáhly dubnové mrazy roku 2021
          cukrovku krátce po vzejití. Zemědělci museli přesít asi 50 000 hektarů, přibližně osminu plochy.
          V dalších měsících řepě přálo teplo i déšť a celostátní výnos nakonec dosáhl 85,7 tuny na
          hektar, o 4 % víc než v průměru let 2016–2020. Škodu tu proto ukazuje plocha, kterou bylo třeba
          přesít, a výdaje na nové osivo, nikoli výnos. <SourceLink id={agreste}>(Agreste, sklizeň
          cukrovky 2021)</SourceLink>
        </p>
        <p>
          Následující graf shrnuje význam náhrady. Každý řádek srovnává výnos v roce s jarním mrazem s
          obvyklým výnosem na stejném místě. K českým, štýrským a francouzským číslům přidává jabloně v
          americkém Michiganu, kterým se věnuje <a href="#michigan">další oddíl</a>.
        </p>
        <FrostFigure
          id="graf-nahrada"
          file="nahrada"
          height={410}
          alt="Výnos v roce s jarním mrazem jako podíl obvyklého výnosu. Jabloně v Michiganu 2012 15 %, třešně v Česku 2024 18 %, jabloně ve Štýrsku 2016 20 %, jabloně v Česku 2024 37 %. Réva v Česku 2024 84 % a cukrovka ve Francii 2021 104 %."
        >
          Délka pruhu je výnos v roce s mrazem v procentech průměru předchozích let, na strom nebo na
          plochu. Srovnávací roky uvádí tabulka s daty. Oranžové jsou stromy, které kvetou jednou za rok,
          zelené plodiny s náhradními pupeny nebo možností nové setby. Rozdíl proti obvyklému výnosu
          zahrnuje i další počasí sezóny. Procenta jsme dopočítali z údajů{" "}
          <SourceLink id={csuStromy}>ČSÚ</SourceLink>, <SourceLink id={styria}>Landesstatistik
          Steiermark</SourceLink>, <SourceLink id={nass}>USDA</SourceLink> a{" "}
          <SourceLink id={agreste}>Agreste</SourceLink>.
        </FrostFigure>

        <h3 id="psenice">Pšenice</h3>
        <p>
          Pšenici zraňuje mráz ve chvíli, kdy kvetou klasy, protože se pak část zrn vůbec nezaloží. V
          Austrálii to ověřil pokus, který oddělil mráz od rozdílů mezi ročníky. U města Horsham zakryli
          badatelé v roce 2016 části kvetoucího porostu přenosnými komorami a v noci je ochladili.
          Sousední parcely stejné odrůdy zůstaly bez zásahu a každou variantu zopakovali čtyřikrát.{" "}
          <SourceLink id={nuttall}>(Nuttall a kol. 2019)</SourceLink>
        </p>
        <p>
          Přihřívání porostu v západoaustralském Dale zkoušelo totéž z opačné strany. Tam badatelé nechali
          mráz působit a některé parcely chránili teplem. Graf ukazuje výsledky obou pokusů.{" "}
          <SourceLink id={leske}>(Leske a Biddulph 2022)</SourceLink>
        </p>
        <FrostFigure
          id="graf-psenice"
          file="psenice"
          height={412}
          alt="Výnos pšenice v tunách na hektar. Horsham 2016: bez ochlazení 6,8, po jedné noci s minimem −2,2 °C 6,8, po dvou nocích s minimy −2,6 a −1,6 °C 4,7. Dale 2019, setí v půli dubna: přihřívaná 2,3, nechráněná 0,8. Setí v půli května: přihřívaná 5,0, nechráněná 4,5."
        >
          Délka pruhu je výnos zrna v tunách na hektar. Oranžový pruh je v každé trojici či dvojici
          varianta s nejnižším výnosem. Teploty jsou průměry nočních minim v porostu ze čtyř opakování. V
          Dale jde o výsledky statistického modelu ze tří opakování. Zdroje:{" "}
          <SourceLink id={nuttall}>Nuttall a kol. 2019, tabulky 3 a 4</SourceLink> a{" "}
          <SourceLink id={leske}>Leske a Biddulph 2022, obrázek 4</SourceLink>.
        </FrostFigure>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="psenice-podklady">
              <caption>Pšenice u Horshamu v roce 2016. Tři varianty téhož polního pokusu</caption>
              <thead>
                <tr><th scope="col">Noci při kvetení</th><th scope="col">Počet zrn na m²</th><th scope="col">Výnos (kg/ha)</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Bez ochlazení</th><td>15 890</td><td>6 822</td></tr>
                <tr><th scope="row">Jedna noc, minimum −2,2 °C</th><td>14 804</td><td>6 783</td></tr>
                <tr><th scope="row">Dvě noci, minima −2,6 a −1,6 °C</th><td>9 586</td><td>4 679</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="psenice-podklady">
            V původních tabulkách mají tyto tři skupiny označení Ambient, A1 a A6. Ztráta 31 % vychází z rozdílu výnosů
            6 822 a 4 679 kilogramů. <SourceLink id={nuttall}>(tabulka 3 pro teploty a tabulka 4 pro sklizeň)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Jedna mírně mrazivá noc výnos nezměnila, dvě noci jej snížily o 31 %. Zrna, která po nich
          dozrála, byla dokonce těžší, ale na metr čtvereční jich bylo asi o dvě pětiny méně. O ztrátě
          tedy rozhodla délka mrazu. V Dale rozhodlo datum setí. Pšenice zasetá v půli dubna kvetla v době
          častějších mrazů a bez ochrany ztratila asi dvě třetiny výnosu, zatímco u porostu zasetého o
          měsíc později byl rozdíl v mezích kolísání pokusu. <SourceLink id={nuttall}>(Nuttall a kol.
          2019)</SourceLink> <SourceLink id={leske}>(Leske a Biddulph 2022)</SourceLink>
        </p>

        <h3 id="pestitele">Pěstitelé</h3>
        <p>
          Za mrazivé jaro platí hlavně ti, kdo mají jedinou sklizeň za rok ze stromů vysazených na
          desetiletí. Po mrazech roku 2024 dostalo 538 českých pěstitelů ovoce mimořádnou podporu 447
          milionů korun z evropského a státního rozpočtu. Částka je v cenách doby výplaty a zachycuje
          rozhodnutí o pomoci, nikoli celou škodu. S podporami za starší mrazy ji nesrovnáváme, protože
          nemáme doložený přepočet na společné ceny. Nezávislé vyčíslení celkové ztráty pěstitelů jsme
          nenašli. <SourceLink id={svz}>(Situační a výhledová zpráva Ovoce 2025)</SourceLink>
        </p>

        <h2 id="evropa">Evropa a svět</h2>
        <p>
          Další místa ukazují, že velikost české ztráty nebyla výjimkou, a doplňují, co se v českých
          datech vidět nedá.
        </p>

        <h3 id="styrsko-2016">Štýrsko 2016 a 2017</h3>
        <p>
          Štýrské jabloně ztratily po mrazu na konci dubna 2016 asi čtyři pětiny úrody. Z hektaru se
          sklidilo 6,8 tuny, zatímco v letech 2011–2015 to bylo průměrně 33 tun. Jabloně tehdy odkvétaly a
          mráz trval tři noci po sobě, mezi nimi navíc napadl sníh. Zpráva z tamních pokusných sadů
          popisuje škody v celé oblasti bez ohledu na výšku pozemku, takže nerozhodovala jen poloha v
          dolině. <SourceLink id={styria}>(Landesstatistik Steiermark, sklizně 2005–2025)</SourceLink>{" "}
          <SourceLink id={styriaMraz}>(zpráva o mrazu ve Štýrsku 2016)</SourceLink>
        </p>
        <p>
          Ani další rok se úroda nevrátila na obvyklou výši. V roce 2017 mrzlo ve Štýrsku znovu a výnos
          dosáhl 18 tun na hektar. Teprve v roce 2018 vystoupil na 36 tun. Dvě mrazivá jara po sobě tak
          připravila pěstitele o víc než jednu celou obvyklou sklizeň.{" "}
          <SourceLink id={styria}>(Landesstatistik Steiermark, sklizně 2005–2025)</SourceLink>{" "}
          <SourceLink id={unterberger}>(Unterberger a kol. 2018)</SourceLink>
        </p>

        <h3 id="michigan">Michigan 2012</h3>
        <p>
          Největší ztrátu z našich příkladů přineslo jaro, které v Severní Americe začalo nejdřív za celou
          dobu záznamů. V březnu 2012 tam velkou část území zasáhlo rekordní teplo a rostliny rozkvetly
          mimořádně brzy. Následné mrazy zničily v Michiganu ovoce za zhruba půl miliardy dolarů v
          tehdejších cenách. Jablek se sklidilo 3 360 liber z akru, tedy 3,8 tuny na hektar. V předchozích
          dvou letech to bylo v průměru 25 tun. <SourceLink id={ault}>(Ault a kol. 2013)</SourceLink>{" "}
          <SourceLink id={nass}>(USDA, sklizeň ovoce 2012)</SourceLink>
        </p>
        <p>
          Jaro v Michiganu tak ukazuje mez, k níž může předčasné teplo vést. České třešně se jí v roce
          2024 přiblížily, jabloně zůstaly výš. Srovnání má jedno omezení. V Michiganu jsou pro průměr k
          dispozici jen dva předchozí roky a výnos v nich silně kolísal. <SourceLink id={nass}>(USDA,
          sklizeň ovoce 2012)</SourceLink> <SourceLink id={csuStromy}>(ČSÚ, úroda na strom)</SourceLink>
        </p>

        <h3 id="australie">Australská pšeničná pole</h3>
        <p>
          Mráz bere část úrody i v letech, kdy žádný nepřijde. Australští pěstitelé pšenici sejí později,
          aby kvetla po posledních mrazech, a porost pak dozrává v horku a suchu. Výpočet pro 60 míst
          odhadl, že bez přímých škod by byl výnos asi o 10 % vyšší. Kdyby se pěstitelé nemuseli mrazu
          vyhýbat, rozdíl by dosáhl asi 20 %. Kolik podobná opatrnost stojí evropské sady, žádná z
          použitých prací nevyčíslila. <SourceLink id={zheng}>(Zheng a kol. 2015)</SourceLink>
        </p>

        <h2 id="ochrana">Co ztrátu zmenší</h2>
        <p>
          Ochrana dokáže zachránit většinu úrody, pokud se podaří udržet teplotu květu těsně pod nulou.
          Nejlépe je doloženo kropení. Voda, která na květu mrzne, uvolňuje teplo a ledový obal drží
          teplotu nad škodlivou hranicí. V sadu v polské vsi Psy to pěstitelé vyzkoušeli v noci na 16.
          května 2015, kdy teplota u země klesla na −4,6 °C. V každé ze dvou částí sadu zůstala jedna řada
          postřikovačů vypnutá, protože vody nebylo dost. <SourceLink id={treder}>(Treder a kol.
          2017)</SourceLink>
        </p>
        <FrostFigure
          id="graf-ochrana"
          file="ochrana"
          height={330}
          alt="Sklizeň jablek v kilogramech na strom po mrazu 16. května 2015. Úrodnější část sadu: kropené stromy 22,2, nekropené 3,3. Méně úrodná část: kropené 8,3, nekropené 0,6."
        >
          Délka pruhu je průměrná podzimní sklizeň jabloní odrůdy Idared v kilogramech na strom. Modré
          stromy pěstitelé během mrazu kropili, oranžové ne. Zdroj: <SourceLink id={treder}>Treder a kol.
          2017, obrázek 4</SourceLink>.
        </FrostFigure>
        <p>
          Kropené stromy daly několikanásobek úrody nekropených na lepší i horší půdě. Obě skupiny stály v
          témže sadu, prošly stejnou nocí a lišily se zapnutým postřikem. Půda rozhodla o celkové výši
          sklizně, směr rozdílu však nezměnila. Jde o jedinou noc v jednom sadu, a proto z ní nelze
          odvodit, kolik ochrana přinese v průměru. <SourceLink id={treder}>(Treder a kol.
          2017)</SourceLink>
        </p>
        <p>
          Souhrn dalších pokusů účinnost kropení potvrzuje, ale méně výrazně. Přehled 104 prací o ochraně
          sadů a vinic zařadil postřik vodou k nejúčinnějším postupům a výnos při něm vyšel v průměru o 34
          % vyšší než bez ochrany. Větrníky, které mísí teplejší vzduch z výšky, a ohřívače pomáhaly méně.
          O výnosu při kropení ale vypovídaly jen čtyři práce. Kolísání mezi opakováními uvedlo devět ze
          všech prací, takže společný odhad má slabou oporu. <SourceLink id={drepper}>(Drepperová a kol.
          2022)</SourceLink> <SourceLink id={drepperData}>(data přehledu)</SourceLink>
        </p>
        <p>
          Ochrana potřebuje vodu nebo palivo a peníze, a proto se neuplatní všude. Pro německé jabloňové
          sady vyšlo ve výpočtu, že kropení by u Bodamského jezera snížilo podíl let s výnosem pod 20 tun
          na hektar z 24 na 12 %. Účinnost tam ale autoři převzali z odhadů odborníků, nikoli z měření.
          Kde voda není, zbývá výběr polohy mimo doliny, pozdější odrůda a u pšenice pozdější setí. Také
          pojištění a kompenzace rozloží ztrátu, úrodu však nevrátí. <SourceLink id={schmitz2025}>(Schmitz
          a kol. 2025)</SourceLink> <SourceLink id={leske}>(Leske a Biddulph 2022)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj od roku 1961</h2>
        <p>
          Úrodu na strom jsme ve stejné podobě dohledali jen od roku 2009, a tak o dlouhodobém vývoji lépe
          vypovídá sám škodlivý mráz. K tomu potřebujeme vědět, kdy stromy v jednotlivých letech
          rozkvetly. Otevřené záznamy o kvetení začínají rokem 2014, proto jsme pro starší jara dobu květu
          odhadli z teploty. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Odhad vychází z nasčítaného tepla. Od 1. března jsme sčítali denní průměrné teploty nad nulou a
          za den plného květu třešně označili den, kdy součet dosáhl 300. Tuto hodnotu jsme zvolili podle
          324 skutečných pozorování z let 2014–2025. Odhad se od nich lišil typicky o šest dní. Jabloně
          kvetou v Lednici asi o třináct dní později, proto jsme u nich práh zvýšili na 429, což je teplo,
          které se za tu dobu obvykle nasčítá. <SourceLink id={chmuFen}>(fenologická data
          ČHMÚ)</SourceLink> <SourceLink id={zahradnicek}>(Zahradníček a kol. 2024)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <FrostFigure
          id="graf-vyvoj"
          file="vyvoj"
          height={660}
          alt="Tři grafy. Podíl stanic s mrazem −2,2 °C a nižším po odhadovaném rozkvětu třešní v letech 1961 až 2026 silně kolísá, nejvíc v roce 1981, 93 %. V roce 2024 činil 79 % a v roce 2026 77 %. Průměr let 1961 až 1990 je 23 %, průměr let 1996 až 2025 21 %. Po rozkvětu jabloní je mráz vzácnější, průměry obou období jsou 3 a 9 % a nejvíc stanic zasáhl v letech 2024 (64 %), 2011 (50 %) a 2017 (41 %). Úroda jablek v letech 2009 až 2025 kolísala mezi 7,4 a 14,3 kilogramu na strom, v roce 2024 klesla na 4,0."
        >
          Sloupce v horních dvou grafech udávají podíl ze 75 stanic, na nichž po odhadovaném rozkvětu
          klesla nejnižší denní teplota na −2,2 °C nebo níž. Teploty jsou naměřené, den květu vypočtený.
          Oranžové jsou roky 2024 a 2026, přerušované čáry průměry let 1961–1990 a 1996–2025. Dolní graf
          má vlastní časovou osu a ukazuje zaznamenanou úrodu jablek. Zdroje: data ČHMÚ, CC BY 4.0, a{" "}
          <SourceLink id={csuStromy}>ČSÚ</SourceLink>.
        </FrostFigure>

        <h3 id="ceske-stanice">Třešně a jabloně na českých stanicích</h3>
        <p>
          Škodlivých mrazů po rozkvětu třešní za 65 let nepřibylo. V letech 1961–1990 zasáhly ročně
          průměrně 23 % stanic a v letech 1996–2025 21 %. Rozdíl −2 procentní body má 95% interval −15 až
          +10, takže jej od náhodného kolísání odlišit nelze. Odhadované kvetení se přitom posouvalo o 1,6
          dne za desetiletí k časnějšímu datu. Mrazivé noci ustupovaly podobným tempem jako květ.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          U jabloní vychází jiný obraz. Mráz po jejich rozkvětu býval vzácný a v letech 1961–1990 zasáhl v
          průměru 3 % stanic, v letech 1996–2025 9 %. Rozdíl 6 bodů má 95% interval 1 až 13. Víc než
          desetinu stanic zasáhl v prvním období ve dvou letech, ve druhém v sedmi, a všech sedm přišlo po
          roce 2006. Úroda nejvíc klesla právě v letech 2011 a 2024, kdy byl mráz nejrozšířenější.{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Tento nárůst stojí na několika letech a na odhadu doby květu, proto jej bereme jako náznak. Když
          jsme květ jabloní posunuli o tři dny dopředu, nárůst zůstal, ale jeho interval zahrnul i nulu.
          Statistická zkouška plynulé změny rok po roce žádný stálý růst nenašla. U třešní naopak výsledek
          nezměnil žádný ze čtyř jiných způsobů výpočtu. <SourceLink id={own}>(vlastní
          výpočet)</SourceLink>
        </p>
        <p>
          Rok 2026 ukazuje, co náš ukazatel jabloní nezachytí. Mráz po odhadovaném rozkvětu zasáhl jen 18
          % stanic, úroda jablek přesto podle zářijového odhadu klesla asi na polovinu. Nejchladnější noci
          přišly 9. a 10. dubna a znovu na konci měsíce. Část jabloní tehdy podle odhadu ještě nekvetla,
          ale měla už poupata, která také pomrzají. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={ukzuz2026}>(ÚKZÚZ, odhad z 1. září 2026)</SourceLink>{" "}
          <SourceLink id={chmu2026}>(ČHMÚ, minimální teploty v dubnu 2026)</SourceLink>
        </p>
        <p>
          Jiná metoda došla pro české stanice také k tomu, že oteplení riziko nesnížilo. Badatelé na 155
          stanicích počítali dny mezi prvním teplým obdobím roku a posledním mrazem pod −1,5 °C. Takových
          dnů bylo v letech 1961–2021 průměrně asi 12 za rok. Jejich počet mírně rostl, ale nárůst se od
          náhodného kolísání odlišit nedal. <SourceLink id={zahradnicek}>(Zahradníček a kol. 2024, tabulka
          3)</SourceLink>
        </p>

        <h3 id="severni-polokoule">Lesy severní polokoule</h3>
        <p>
          Mimo Česko se vývoj liší podle světadílu. V Severní Americe se od roku 1959 množství tepla,
          které se nasčítá před posledním mrazem, snížilo. Mrazy tam tedy končí v méně rozvinutém jaru. Ve
          většině Evropy a Asie naopak vzrostlo a listy bývají při posledním mrazu dál. Autoři z toho
          odhadli, že pozdní mrazy mohou stále častěji ohrožovat asi 35 % plochy evropských lesů mírného
          pásu. <SourceLink id={zohner}>(Zohner a kol. 2020)</SourceLink>
        </p>
        <p>
          Výsledek se týká listů lesních stromů a sady v něm nejsou. Pro otázku úrody z něj vyplývá, že
          rostoucí riziko v Evropě není zvláštností jediné metody ani jediného druhu. Australská pšenice
          připomíná, že rozdíly existují i uvnitř jedné země. Mrazivých dní v letech 1957–2013 přibylo asi
          na pětině pěstitelské plochy a asi na třetině jich ubylo. <SourceLink id={zohner}>(Zohner a kol.
          2020)</SourceLink> <SourceLink id={zheng}>(Zheng a kol. 2015)</SourceLink>
        </p>

        <h2 id="srovnani-vysledku">Přehledové studie a rozdíly výsledků</h2>
        <p>
          Studie o jarních mrazech docházejí k opačným závěrům hlavně proto, že za škodlivý mráz považují
          něco jiného. Nejvíc záleží na tom, při které teplotě začíná škoda a od kterého dne se počítá.
        </p>
        <p>
          Přehled 366 zveřejněných prahových teplot ukázal, jak velký rozdíl volba dělá. Většina hodnot,
          294, pochází z pokusů, zbytek z výpočtů. Květy a další rozmnožovací části podle něj na
          nejcitlivějším stupni vývoje snášejí v průměru −3,6 ± 0,4 °C. Výpočty, které za škodlivou
          považují už nulu, proto podle autorů škody nadhodnocují. <SourceLink id={kirchhof}>(Kirchhof a
          kol. 2025)</SourceLink>
        </p>
        <p>
          Tabulka řadí výsledky použité v tomto článku podle definice mrazu. Procenta z různých řádků
          přímo porovnávat nelze.
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="definice-podklady">
              <caption>Výsledky o změně jarních mrazů podle různých definic</caption>
              <thead>
                <tr>
                  <th scope="col">Místo a období</th><th scope="col">Co se považuje za mráz</th><th scope="col">Sledovaný následek</th>
                  <th scope="col">Srovnání</th><th scope="col">Výsledek</th>
                </tr>
              </thead>
              <tbody>
                {frostDefinitions.map(([place, frost, outcome, comparison, result, source, label]) => (
                  <tr key={place + outcome}>
                    <th scope="row">{place}</th><td>{frost}</td><td>{outcome}</td><td>{comparison}</td>
                    <td>{result} <SourceLink id={source}>({label})</SourceLink></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="definice-podklady">
            Pozorování vycházejí z naměřených teplot, u výhledů je uveden scénář nebo úroveň oteplení. Rozpětí v závorce
            je 95% interval, u vlivu člověka v Česku rozsah patnácti modelů.
          </figcaption>
        </figure>
        <p>
          Z tabulky plyne, že růst rizika vychází hlavně u časně rašících rostlin, jako je réva, a při
          hranici 0 °C. S hranicí −2,2 °C po rozkvětu vychází u třešní i u štýrských jabloní setrvalý stav
          a jen u českých jabloní náznak růstu. Spor by rozhodlo měření poškozených květů na týchž
          stromech po několik desetiletí spolu s teplotou přímo v koruně. Takový otevřený záznam se nám
          najít nepodařilo. Pro odpověď článku z toho plyne, že směr změny musíme uvádět zvlášť pro každou
          plodinu a místo. <SourceLink id={kirchhof}>(Kirchhof a kol. 2025)</SourceLink>{" "}
          <SourceLink id={pfleiderer}>(Pfleiderer a kol. 2019)</SourceLink>{" "}
          <SourceLink id={unterberger}>(Unterberger a kol. 2018)</SourceLink>
        </p>

        <h2 id="vliv-oteplovani">Vliv oteplování</h2>
        <p>
          Oteplování způsobené člověkem působí na jarní mráz dvěma protichůdnými směry. Květ uspíší do
          doby, kdy bývá chladněji, a současně každou noc o něco oteplí. Který vliv převáží, se musí
          spočítat pro konkrétní rostlinu a místo. <SourceLink id={vautard}>(Vautard a kol.
          2023)</SourceLink>
        </p>

        <h3 id="cesko-bez-oteplovani">České stanice bez lidského vlivu</h3>
        <p>
          Pro Česko jsme takovou práci nenašli, a proto jsme výpočet udělali sami. Z patnácti klimatických
          modelů jsme zjistili, o kolik lidský vliv oteplil jednotlivé jarní měsíce let 2001–2020. V
          prostředním modelu to bylo v březnu 1,0 °C a v dubnu 0,6 °C. Tento rozdíl jsme odečetli od
          naměřených teplot na 75 stanicích a celý výpočet kvetení i mrazů jsme zopakovali pro chladnější
          svět. <SourceLink id={cmip}>(výstupy modelů CMIP6)</SourceLink> <SourceLink id={own}>(vlastní
          výpočet)</SourceLink>
        </p>
        <p>
          Oba vlivy se v Česku přibližně vyrovnaly. Bez lidského vlivu by třešně kvetly asi o 4 dny
          později, jednotlivé modely dávají 1 až 9 dní. Mráz po jejich rozkvětu by zasáhl 25 % případů
          místo skutečných 24 %, s rozpětím modelů 19 až 37 %. Jedním případem se tu rozumí jedna stanice
          v jednom roce. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          U jabloní vychází s lidským vlivem i bez něj 9 % případů. Rozpětí modelů 5 až 19 % ale znamená,
          že lidský vliv mohl mráz po rozkvětu téměř zdvojnásobit, nebo naopak snížit na polovinu. Nárůst,
          který jsme u jabloní našli v pozorování, proto oteplování připsat nemůžeme a ani jej nemůžeme
          vyloučit. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <FrostFigure
          id="graf-podil-oteplovani"
          file="podil-oteplovani"
          height={500}
          alt="Česko v letech 2001 až 2020, podíl stanic a let s mrazem po rozkvětu. Třešně: skutečné klima 24 %, bez vlivu člověka podle prostředního modelu 25 %, rozpětí 19 až 37 %. Jabloně: skutečné klima 9 %, bez vlivu člověka 9 %, rozpětí 5 až 19 %. Střední Francie: mráz síly z dubna 2021 po vyrašení révy je v oteplém klimatu 1,5krát pravděpodobnější, 95% interval 1,1 až 2,1."
        >
          Nahoře je podíl případů, kdy po rozkvětu klesla teplota na −2,2 °C nebo níž. Plný bod vychází z
          naměřených teplot, prázdné kroužky jsou výpočty bez lidského vlivu podle jednotlivých modelů.
          Dole je jiná veličina, totiž kolikrát oteplování změnilo pravděpodobnost mrazu síly z dubna 2021
          po vyrašení révy. Čára udává 95% interval. Graf ukazuje mráz, nikoli úrodu, protože její podíl
          nikdo nevyčíslil. Zdroje: modely <SourceLink id={cmip}>CMIP6</SourceLink>, data ČHMÚ a{" "}
          <SourceLink id={vautard}>Vautard a kol. 2023</SourceLink>.
        </FrostFigure>

        <h3 id="francie-2021">Réva ve střední Francii</h3>
        <p>
          U francouzské révy převážilo dřívější rašení. Mezi 6. a 8. dubnem 2021 tam po teplém březnu
          mrzlo na vinicích, které už vyrašily. Badatelé porovnali měření se 172 simulacemi klimatu a
          podle nasčítaného tepla určili, kdy mohla réva vyrašit. Takto silný mráz po vyrašení je v
          dnešním klimatu asi o polovinu pravděpodobnější než v předprůmyslovém, s 95% intervalem 10 až
          110 %. <SourceLink id={vautard}>(Vautard a kol. 2023)</SourceLink>
        </p>
        <p>
          Tatáž studie dává opačný výsledek, když vývoj révy vynechá. Nejchladnější noc od dubna do
          července by v klimatu bez oteplení byla asi o 1,2 °C chladnější. Samotné noci se tedy oteplily,
          ale rostliny se vyvíjejí ještě rychleji. Měření přitom ukazovala silnější změnu než modely, a
          badatelé proto oba odhady uvedli zvlášť. <SourceLink id={vautard}>(Vautard a kol. 2023, obrázek
          8)</SourceLink>
        </p>
        <p>
          Doložená cesta končí u počasí. Český i francouzský výpočet říká, jak lidský vliv změnil výskyt
          mrazu ve zranitelné době. Kolik tun ovoce nebo hroznů kvůli tomu chybělo, nevyčíslil ani jeden.
          K tomu by bylo třeba znát podíl poškozených květů při každé teplotě a jejich vztah ke sklizni ve
          stejných sadech. <SourceLink id={vautard}>(Vautard a kol. 2023)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          V Německu má škodlivých mrazů ubývat pozdě a jen při větším oteplení. Projekci výslovně pro
          české sady jsme nenašli, sousední Německo má ale podobné podmínky i ovocné oblasti blízko
          hranic. Nejnovější výpočet zahrnul 3 350 míst se záznamy o kvetení jabloní a 16 až 20
          klimatických modelů. Pro každou noc odhadl, kolik květních pupenů zahyne.{" "}
          <SourceLink id={schmitz}>(Schmitz a kol. 2026)</SourceLink>
        </p>
        <p>
          Výsledky se liší podle toho, kolik skleníkových plynů lidé vypustí. Scénáře nazýváme nízké
          (SSP1-2.6), střední (SSP2-4.5), vysoké (SSP3-7.0) a velmi vysoké emise (SSP5-8.5). Výchozím
          obdobím jsou roky 1993–2022.
        </p>
        <FrostFigure
          id="graf-vyhled"
          file="vyhled"
          height={446}
          alt="Podíl let, kdy mráz zničí víc než 10 % květních pupenů jabloně v Německu. V letech 1993 až 2022 49 %, v letech 2070 až 2100 při nízkých emisích 47 %, středních 42 %, vysokých 37 % a velmi vysokých 25 %. Víc než 50 % pupenů: 24 % nyní a 30, 26, 23 a 15 % ve výhledu. Rozdíl mezi klimatickými modely je 9, 12, 18 a 24 procentních bodů."
        >
          Délka pruhu je podíl let na prostředním z německých míst. Modře jsou roky se ztrátou víc než 10
          % pupenů, oranžově víc než 50 %. Plné pruhy vycházejí z naměřených teplot, šrafované jsou
          projekce pro roky 2070–2100. Čáry vpravo ukazují ve stejném měřítku, jak daleko od sebe leží
          výsledky klimatických modelů s malým a velkým oteplením. Studie tento rozdíl uvádí jen pro
          hranici 10 %, u hranice 50 % proto rozpětí chybí. Zdroj: <SourceLink id={schmitz}>Schmitz a kol.
          2026</SourceLink>, CC BY 4.0.
        </FrostFigure>
        <p>
          Do poloviny století se podle výpočtu téměř nic nezmění. Kolem roku 2050 vychází pro všechny
          scénáře 44 až 46 % let se ztrátou nad desetinu pupenů. Kvetení se přitom má uspíšit o 9 až 13
          dní. Teprve ke konci století vycházejí při vysokých a velmi vysokých emisích škodlivé mrazy
          zřetelně vzácněji. Při nízkých emisích jich zůstane zhruba tolik jako dnes a let se ztrátou nad
          polovinu pupenů má dokonce o něco přibýt. <SourceLink id={schmitz}>(Schmitz a kol.
          2026)</SourceLink>
        </p>
        <p>
          Menší riziko mrazu ale neznamená větší úrodu. Výpočet se týká pupenů, nepočítá s ochranou ani s
          novými odrůdami a výnosy neověřoval. Když strom ztratí desetinu květů, může zbytek úrodu dohnat.
          Velké oteplení navíc přináší sadům horko, sucho a nedostatek zimního chladu, které tento výpočet
          nezahrnuje. <SourceLink id={schmitz}>(Schmitz a kol. 2026)</SourceLink>
        </p>

        <h3 id="vyhled-jablone">Další výpočty pro jabloně</h3>
        <p>
          Podobný obraz dává výpočet pro oblast u Bodamského jezera. Jara, kdy mezi rašením a plným květem
          jabloní teplota neklesne pod −1 °C, tvořila kolem roku 2015 asi třetinu. Do roku 2085 má jejich
          podíl stoupnout na 46 % při nízkých a 60 % při velmi vysokých emisích. Mrazivá jara tedy ubývají
          pomalu a v nejteplejším scénáři zůstávají ve dvou letech z pěti.{" "}
          <SourceLink id={caspersen}>(Caspersen a kol. 2025)</SourceLink>
        </p>
        <p>
          Dva starší výpočty riziko snižovat nečekají. V částech Německa má při globálním oteplení o 2 °C
          proti předprůmyslové době mrazu po rozkvětu přibýt, nejvýš asi o 10 % proti letům 2006–2015.
          Tato práce ale považuje za mráz už každou teplotu pod nulou. Pro Štýrsko při středních emisích,
          zde podle staršího scénáře RCP4.5, vyšlo s hranicí −2,2 °C, že se výskyt škodlivých mrazů
          průkazně nezmění. Autoři přitom varují, že modely podceňují tlakové výše, které na jaře
          přivádějí studený vzduch. <SourceLink id={pfleiderer}>(Pfleiderer a kol. 2019)</SourceLink>{" "}
          <SourceLink id={unterberger}>(Unterberger a kol. 2018)</SourceLink>
        </p>
        <p>
          Všechny výhledy se tak shodují, že v nejbližších desetiletích riziko nezmizí. Pro české
          pěstitele z nich nevyplývá konkrétní procento, protože žádný výpočet jejich sady nezahrnul.
          Práce pro Německo ale výslovně uvádí, že riziko přetrvá i v ovocnářském Sasku u českých hranic.{" "}
          <SourceLink id={schmitz}>(Schmitz a kol. 2026)</SourceLink>{" "}
          <SourceLink id={caspersen}>(Caspersen a kol. 2025)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Velikost ztráty v roce 2024 je doložená dobře, protože ji shodně zachytily dvě úřední evidence.
          Slabším místem je její připsání samotnému mrazu, neboť sklizeň ovlivňuje i další počasí,
          střídání silných a slabých let a věk výsadeb. Vývoj od roku 1961 závisí na tom, jak přesně
          odhadujeme dobu květu. U jabloní, kde rozhoduje jen několik let, je tato závislost největší.
          Nejméně jistý je podíl člověka, protože modely se liší v tom, o kolik se oteplil březen proti
          dubnu. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={zahradnicek}>(Zahradníček a kol. 2024)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <b>Sklizeň a mráz.</b> Srovnání s pětiletým průměrem zahrnuje celou sezónu. Průměr let
            2019–2023 navíc obsahuje roky, kdy mráz také škodil, takže skutečná ztráta proti roku bez
            mrazu mohla být větší. Korelace −0,74 mezi mrazem a úrodou jablek stojí na šestnácti letech a
            silně ji určuje rok 2024. Rok 2012 v ní chybí, ačkoli mráz po rozkvětu tehdy vychází na 30 %
            stanic. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <b>Teplota.</b> Stanice měří ve dvou metrech nad krátkým trávníkem. Květ na spodních větvích
            nebo sad v dolině může být při jasné noci chladnější. Podíl stanic proto neudává podíl
            zničených sadů, slouží k porovnání let. Do výpočtu vstupuje 75 stanic do 600 metrů, které mají
            v letech 1961–2025 nejméně 62 úplných jar. Se 43 stanicemi bez jediné mezery vychází u třešní
            v obou obdobích shodně 21 %. <SourceLink id={chmuT}>(denní teploty ČHMÚ)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <b>Doba květu.</b> Model kvetení jsme nastavili podle třešně ptačí na 30 místech. Když jsme
            vždy jeden rok vynechali a předpověděli z ostatních, činila typická chyba 6,1 dne. Sčítání
            tepla nad 4 nebo 5 °C dalo u třešní prakticky stejný vývoj. Jabloně jsme v otevřených datech
            neměli, posun o třináct dní pochází z jediného místa. Při květu o tři dny dřívějším vychází
            nárůst mezi obdobími 6 bodů s intervalem −2 až +14, při květu o tři dny pozdějším 5 bodů s
            intervalem 1 až 10. <SourceLink id={chmuFen}>(fenologická data ČHMÚ)</SourceLink>{" "}
            <SourceLink id={zahradnicek}>(Zahradníček a kol. 2024)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <b>Hranice mrazu.</b> Přísnější hranice −3,9 °C, při níž hyne většina otevřených květů,
            snižuje podíl zasažených stanic u třešní na 8 % v letech 1961–1990 a 5 % v letech 1996–2025.
            Ani tento rozdíl není průkazný. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <b>Vliv člověka.</b> Ze simulací jsme převzali měsíční oteplení a stejnou hodnotu odečetli od
            denních průměrů i od nočních minim. Postup zachová skutečný sled teplých a studených dnů,
            nepostihne ale možnou změnu proudění. Šest modelů s vlastními údaji o nočních minimech dalo u
            třešní prostřední hodnotu 26 % a u jabloní 11 %. Klima s lidským vlivem od roku 2015 vychází
            ze středních emisí. <SourceLink id={cmip}>(výstupy modelů CMIP6)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <b>Ochrana.</b> Přehled 104 prací označil u necelých tří čtvrtin vysoké riziko zkreslení. Z
            jeho datové přílohy lze ověřit počet prací s výnosem. Řádků s číslem zároveň ve sloupcích{" "}
            <i>Yield Intervention</i> a <i>Yield Control Population</i> je 248 a pocházejí z 32 prací.{" "}
            <SourceLink id={drepper}>(Drepperová a kol. 2022)</SourceLink>{" "}
            <SourceLink id={drepperData}>(data přehledu)</SourceLink>
          </p>
          <p>
            <b>Výhled.</b> Německé projekce počítají s teplotou ve dvou metrech, se sítí po několika
            kilometrech a s laboratorními prahy z jiného podnebí. Jejich rozptyl odráží klimatické modely,
            chyba modelu kvetení asi šest dní v něm zahrnuta není. <SourceLink id={schmitz}>(Schmitz a
            kol. 2026)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Po mrazech v dubnu 2024 sklidily české produkční sady 48 058 tun ovoce, 35 % průměru let
            2019–2023. Třešní bylo 17 %, jablek 32 % a hrušek 77 % obvyklého množství. Stromy po teplém
            začátku dubna rozkvetly asi o dva týdny dřív a mráz mezi 18. a 27. dubnem zastihl květy a
            mladé plůdky. <SourceLink id={ukzuz}>(ÚKZÚZ, sklizeň 2024)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Stejně velké ztráty jsou doložené i jinde. Štýrské jabloně daly v roce 2016 pětinu a
            michiganské v roce 2012 asi sedminu obvyklého výnosu. O velikosti rozhoduje fáze květu,
            protože otevřený květ hyne už kolem −2 °C, zatímco rašící pupen snese i −7 °C. Rozhoduje také
            náhrada. Česká réva v roce 2024 vyrašila znovu a dala 84 % průměru, francouzská přesetá
            cukrovka v roce 2021 dokonce víc než obvykle. Kvetoucí pšenici v pokusu dvě mrazivé noci vzaly
            třetinu výnosu, jedna mírnější nic. <SourceLink id={styria}>(Štýrsko)</SourceLink>{" "}
            <SourceLink id={nass}>(Michigan)</SourceLink> <SourceLink id={schmitz}>(prahové
            teploty)</SourceLink> <SourceLink id={csu}>(vinice v Česku)</SourceLink>{" "}
            <SourceLink id={agreste}>(cukrovka ve Francii)</SourceLink> <SourceLink id={nuttall}>(pokus u
            Horshamu)</SourceLink>
          </p>
          <p>
            Ztrátu nejlépe zmenší kropení. V polském sadu daly kropené jabloně po jedné mrazivé noci
            několikanásobek úrody nekropených, v průměru dostupných pokusů však byl přínos menší a oporu
            má jen ve čtyřech pracích o výnosu. <SourceLink id={treder}>(Treder a kol. 2017)</SourceLink>{" "}
            <SourceLink id={drepper}>(Drepperová a kol. 2022)</SourceLink>
          </p>
          <p>
            Mrazů po rozkvětu třešní v Česku od roku 1961 nepřibylo. Po rozkvětu jabloní zasáhly v letech
            1996–2025 průměrně 9 % stanic proti 3 % v letech 1961–1990, tento nárůst však stojí na
            několika letech. Oteplování způsobené člověkem kvetení uspíšilo asi o 4 dny a zároveň oteplilo
            noci. V Česku se oba vlivy podle našeho výpočtu přibližně vyrovnaly, ve střední Francii u révy
            převážilo dřívější rašení. Kolik z chybějící úrody připadá na oteplování, zatím nikdo
            nespočítal. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={vautard}>(Vautard a kol. 2023)</SourceLink>
          </p>
          <p>
            Ve výhledu pro Německo škodlivé mrazy do poloviny století neubývají a ke konci století
            ustupují hlavně při velmi vysokých emisích, kdy vychází 25 % let místo dnešních 49 %. Pro
            české sady podobný výpočet chybí. Přesnější odpověď by dala dlouhodobá měření, která na týchž
            stromech spojí teplotu v koruně, dobu květu, podíl pomrzlých květů a sklizeň.{" "}
            <SourceLink id={schmitz}>(Schmitz a kol. 2026)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
