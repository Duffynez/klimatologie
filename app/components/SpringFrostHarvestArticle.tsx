import Link from "next/link";
import { SourceLink } from "./SourceLink";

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

export function SpringFrostHarvestArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#cesko">Česká sklizeň po dubnu 2024</a>
                <ul>
                  <li><a href="#jablka">Jablka</a></li>
                  <li><a href="#ovocne-druhy">Ovocné druhy vedle sebe</a></li>
                  <li><a href="#vinice">Vinice</a></li>
                </ul>
              </li>
              <li><a href="#jednotlive-stromy">Úroda jednotlivých stromů</a></li>
              <li>
                <a href="#evropa">Evropské sady a pole</a>
                <ul>
                  <li><a href="#styrsko-2016">Štýrsko na jaře 2016</a></li>
                  <li><a href="#raseni">Cukrovka ve Francii v dubnu 2021</a></li>
                </ul>
              </li>
              <li><a href="#psenice">Mráz při kvetení pšenice</a></li>
              <li><a href="#ochrana">Výnos chráněných sadů a vinic</a></li>
              <li>
                <a href="#vyvoj">Vývoj rizika pozdních mrazů</a>
                <ul>
                  <li><a href="#ceske-stanice">České stanice 1961 až 2021</a></li>
                  <li><a href="#severni-polokoule">Severní polokoule 1959 až 2017</a></li>
                </ul>
              </li>
              <li>
                <a href="#vliv-oteplovani">Vliv oteplování a výhled</a>
                <ul>
                  <li><a href="#francie-2021">Réva ve střední Francii</a></li>
                  <li><a href="#vyhled-jablone">Jabloně v Německu a ve Štýrsku</a></li>
                </ul>
              </li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="cesko">Česká sklizeň po dubnu 2024</h2>
        <p>
          Jabloně, hrušně a třešně na mnoha místech rozkvetly po teplém únoru a březnu krátce před návratem mrazu.
          V noci z 22. na 23. dubna naměřila například stanice v Hejnicích ve dvou metrech nad zemí −6,5 °C. Český hydrometeorologický
          ústav zaznamenal v té době na ovocných stromech pomrzlé květy i malé plody. Z květu, který mráz
          zničí, už jablko nevyroste. Abychom věděli, v jaké fázi mráz strom zastihl, potřebujeme k teplotě také{" "}
          <Link href="/pozorovani/fenologicke-posuny/#terenni-pozorovani">záznam o kvetení konkrétní rostliny</Link>.
          Po období zimního klidu se za teplých dnů urychlí{" "}
          <Link href="/mechanismy/biologicke-mechanismy-fenologickych-zmen/#jak-mechanismus-funguje">vývoj květu v pupenu</Link>.
          Při stejném dubnovém datu tak může mráz jeden rok zastihnout strom se zavřenými pupeny a jiný rok
          s otevřenými květy.{" "}
          <SourceLink id="WEB_CHMU_Mraz_Duben_2024">(Němec a Hájková, měření a pozorování z dubna 2024)</SourceLink>
        </p>

        <h3 id="jablka">Jablka</h3>
        <p>
          Velikost úrody zjistil Ústřední kontrolní a zkušební ústav zemědělský z hlášení pěstitelů po
          sklizni. V jeho tabulce na straně 4 stojí v řádku „Jabloně“ vedle sebe 36 040 tun za rok 2024
          a 113 882 tun jako roční průměr za léta 2019–2023. Podíl obou čísel ukazuje, že se v produkčních
          sadech sklidilo jen 31,6 % tohoto průměru. Část rozdílu může souviset i s úbytkem sadů. Jen mezi
          roky 2023 a 2024 klesla evidovaná plocha jabloní z 5 108 na 4 708 hektarů. Když na straně 2
          vydělíte sklizeň z řádku „Jablka celkem“ přesnou plochou zapsanou v registru sadů
          (36 040,29 tuny děleno 4 708,11 hektaru), vyjde výnos 7,65 tuny na hektar.{" "}
          <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(ÚKZÚZ, tabulky sklizně na stranách 2 a 4)</SourceLink>
        </p>

        <h3 id="ovocne-druhy">Ovocné druhy vedle sebe</h3>
        <p>
          Stejná tabulka ústavu uvádí i ostatní ovoce z produkčních sadů. U každého druhu
          stojí sklizeň roku 2024 vedle pětiletého průměru.{" "}
          <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(ÚKZÚZ, porovnání s pětiletým průměrem)</SourceLink>{" "}
          Druhy nekvetou ve stejnou dobu, a tak je mráz může zastihnout v různé fázi vývoje.
          Na jižní Moravě rozkvétají v dubnu nejdřív meruňky, o několik dní později třešně a hrušně
          a poslední jabloně.{" "}
          <SourceLink id="DOI_10_1007_s00704_023_04671_2">(Zahradníček a kol. 2024, obrázek 10 a tabulka 6)</SourceLink>{" "}
          Záleží i na dalším průběhu sezóny. U hrušní sklizeň podle ústavu zlepšil dostatek srážek,
          dlouhý teplý podzim a odrůda Konference, která dokáže vytvořit plody i bez opylení.{" "}
          <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(ÚKZÚZ, tisková zpráva)</SourceLink>
        </p>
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
            Podíl je sklizeň roku 2024 dělená pětiletým průměrem. U třešní vychází 254 děleno
            1 460, tedy 17 %. Ústav uvádí sklizeň k 15. prosinci 2024 zaokrouhlenou na celé
            tuny a podíly počítá z nezaokrouhlených hodnot. U broskví proto uvádí 66 %,
            ačkoli ze zaokrouhlených tun vyjde 65 %. Angrešt s průměrem jedné tuny
            je zahrnut jen v součtu.{" "}
            <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(původní tabulka ÚKZÚZ)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Nejhůř dopadly třešně se 17 % průměru, po nich višně s 28 % a jablka s 32 %.
          Hrušek se sklidilo 77 % průměru a meruněk a broskví asi dvě třetiny. Dohromady
          daly produkční sady 48 058 tun ovoce, 35 % pětiletého průměru 138 445 tun.
          Tabulka srovnává rok s průměrem předchozích let. Vedle mrazu se v ní proto
          projeví i úbytek sadů a další počasí během sezóny. Rozdíly mezi druhy přesto
          ukazují, že stejné jaro znamenalo pro třešně jinou ztrátu než pro hrušně.{" "}
          <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(řádky jednotlivých druhů a součet)</SourceLink>
        </p>

        <h3 id="vinice">Vinice</h3>
        <p>
          Na moravských vinicích réva rašila už koncem března. Dubnové mrazy zasáhly mladé výhony.
          Z vedlejších pupenů pak vyrostly nové, takže poškozené keře vstoupily do květu později. Při vinobraní
          se v celém Česku sklidilo 69 279 tun hroznů oproti 76 976 tunám v roce 2023. Klesl i výnos z hektaru,
          ze 4,73 na 4,32 tuny.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2024">(ČSÚ, tabulka 1, řádek Vinice plodné)</SourceLink>{" "}
          Rozdíl mezi dvěma vinobraními zahrnuje vše, co se za sezónu na vinicích stalo.
          Například v místech, kde při kvetení hodně pršelo, pozorovali pěstitelé u citlivých odrůd opadávání květů.
          Část úbytku, která připadá na samotný dubnový mráz, z celostátního součtu nevyčteme.{" "}
          <SourceLink id="WEB_MZE_Reva_Vinna_2025">(Réva vinná a víno 2025, příloha 1)</SourceLink>
        </p>

        <h2 id="jednotlive-stromy">Úroda jednotlivých stromů</h2>
        <p>
          V Holovousích na Jičínsku sledovali výzkumníci v letech 2007–2018 stejnou výsadbu třinácti odrůd
          jabloní. U každé odrůdy pozorovali patnáct stromů. Za začátek kvetení označili den, kdy se otevřela
          alespoň desetina květů. Při sklizni zaznamenali kilogramy jablek z každého stromu zvlášť. V roce
          2011, kdy mráz poškodil květy a mladé plody, vyšlo na strom v průměru jen 0,29 kilogramu. Průměr
          jedenácti let, pro která tabulka sklizeň uvádí, byl 7,75 kilogramu, a to včetně roku 2011.
          Údaj za rok 2014 v ní chybí. V roce 2017 rovněž za květu mrzlo,
          minimum však dosáhlo jen −0,7 °C a výzkumníci úbytek nasazených plodů ani sklizně nezaznamenali.{" "}
          <SourceLink id="2019_Suran_Fiala_Uroda_Jabloni">(Suran a Fiala 2019, tabulky 10–12)</SourceLink>
        </p>
        <p>
          Část škody může při vážení uniknout. Většinu ovoce, které po dubnových mrazech na stromech
          v Česku zůstalo, mráz poškodil. Kvůli velikosti a vzhledu se nehodilo k prodeji jako stolní ovoce
          a sklizené plody šly ke zpracování. Ve Švýcarsku porovnali vědci
          ve stejných sadech sklizené množství i cenu za kilogram. V záznamech z let 1997–2014 souvisel mírný
          mráz při kvetení s nižší cenou, a to i po započtení pohybů cen na trhu mezi roky. U sklizeného
          množství byl rozdíl v mezích běžného kolísání. Švýcarští pěstitelé uváděli prodejní cenu bez počtu
          jablek v jednotlivých jakostních třídách. O horší jakosti tedy v tomto případě svědčí cena jen nepřímo.{" "}
          <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(ÚKZÚZ, tisková zpráva)</SourceLink>{" "}
          <SourceLink id="DOI_10_1038_s41598_020_64806_7">(Dalhaus a kol. 2020, obrázek 2)</SourceLink>
        </p>

        <h2 id="evropa">Evropské sady a pole</h2>
        <h3 id="styrsko-2016">Štýrsko na jaře 2016</h3>
        <p>
          Podobnou ztrátu jako Česko v roce 2024 zažilo o osm let dříve rakouské Štýrsko.
          Po jarních mrazech roku 2016 tam selhaly téměř čtyři pětiny úrody jablek.
          Přímé škody pěstitelů ovoce, vína a zeleniny ve Štýrsku dosáhly 215 milionů eur.
          Christian Unterberger s kolegy tuto událost vzal jako východisko rozboru,
          jak se riziko mrazu po rozkvětu jabloní mění s oteplováním.
          K jeho výsledkům se vracíme <a href="#vyhled-jablone">ve výhledu</a>.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0200201">(Unterberger a kol. 2018, úvod)</SourceLink>
        </p>

        <h3 id="raseni">Cukrovka ve Francii v dubnu 2021</h3>
        <p>
          Na polích jižně od Paříže a v kraji Champagne zasáhly dubnové mrazy roku 2021 cukrovku krátce
          poté, co vzešla. Zemědělci museli znovu osít asi 50 000 hektarů, přibližně osminu francouzské
          plochy cukrovky. V dalších měsících řepě přály teploty i srážky. Celostátní výnos dosáhl
          85,7 tuny na hektar, o 4 % víc než v průměru let 2016–2020. U cukrovky tak škodu po mrazu
          dokládá už plocha, kterou bylo třeba přesít. Výnos při sklizni zahrnuje i řepu z nového výsevu.
          Jednoletou plodinu lze po jarním mrazu zasít znovu. Strom nebo keř révy tuto možnost
          nemá, nanejvýš vyraší z náhradních pupenů.{" "}
          <SourceLink id="DATA_Agreste_Cukrovka_2021">(Agreste, sklizeň cukrovky 2021, strana 1)</SourceLink>
        </p>

        <h2 id="psenice">Mráz při kvetení pšenice</h2>
        <p>
          Také u obilí musí z květu vzniknout to, co nakonec sklidíme. V každém klasu pšenice kvete více
          drobných květů. Pokud mráz poškodí jejich rozmnožovací orgány, některá zrna se vůbec nezaloží.
          U australského města Horsham mohli vědci tento následek oddělit od rozdílů mezi ročníky. Na přelomu
          října a listopadu 2016, během tamního jara, ochladili část kvetoucího porostu odrůdy Yitpi
          v přenosných komorách. Na sousedních kontrolních parcelách stejná pšenice kvetla za přirozené
          teploty, která v té době pod nulu neklesla. Každou variantu zopakovali čtyřikrát. Při zralosti
          ručně sklidili rostliny z ploch o velikosti 0,24 m², vzorky usušili a zjistili počet a hmotnost zrn.{" "}
          <SourceLink id="DOI_10_1111_jac_12319">(Nuttall a kol. 2019, průběh pokusu a sklizeň)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="psenice-podklady">
              <caption>Pšenice u Horshamu v roce 2016. Tři varianty téhož polního pokusu</caption>
              <thead>
                <tr><th scope="col">Noci při kvetení</th><th scope="col">Počet zrn na m²</th><th scope="col">Výnos (kg/ha)</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Bez ochlazení</th><td>15 890</td><td>6 822</td></tr>
                <tr><th scope="row">Jedna noc, minimum −2,2 °C</th><td>14 804</td><td>6 783</td></tr>
                <tr><th scope="row">Dvě noci, minima −2,6 a −1,6 °C</th><td>9 586</td><td>4 679</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="psenice-podklady">
            Teploty jsou průměry nočních minim vzduchu v porostu ze čtyř opakování. V původních tabulkách
            mají tyto tři skupiny označení Ambient, A1 a A6.{" "}
            <SourceLink id="DOI_10_1111_jac_12319">(tabulka 3 pro teploty a tabulka 4 pro sklizeň)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Po jediné noci s minimem −2,2 °C se výnos od kontroly průkazně nelišil. Po dvou nocích uvedených
          na posledním řádku chybělo při sklizni 2 143 kilogramů zrna na hektar, tedy 31 % z kontrolních
          6 822 kilogramů. Zrna, která se vyvinula, byla dokonce těžší. Na metr čtvereční jich však
          v průměru připadlo o 6 304 méně. Při srovnání všech šesti způsobů ochlazení vědci zjistili, že pro
          výnos byla vedle teploty důležitá také doba, po kterou kvetoucí klasy zůstaly v mrazu.{" "}
          <SourceLink id="DOI_10_1111_jac_12319">(Nuttall a kol., tabulka 4 a obrázek 3)</SourceLink>
        </p>
        <p>
          V západoaustralském Dale sledovali jiní výzkumníci na poli přirozený mráz. Za chladných nocí
          přihřívali některé parcely, aby v nich vzduch mezi klasy zůstal nad nulou. U pšenice odrůdy
          Wyalkatchem zaseté v polovině dubna 2019 vyšel v modelu ze tří opakování výnos 2,3 tuny na hektar
          na chráněných parcelách a 0,8 tuny na nechráněných. Pšenice zasetá o měsíc později měla při
          kvetení méně mrazivých nocí. U ní vyšly výnosy 5,0 a 4,5 tuny na hektar a rozdíl mezi chráněným
          a nechráněným porostem byl v mezích kolísání pokusu. V obou termínech šlo o stejnou odrůdu.
          Termín setí změnil, které noci ji zastihly v nejcitlivější části vývoje.{" "}
          <SourceLink id="DOI_10_3390_genes13040578">(Leske a Biddulph 2022, obrázek 4 a tabulka 1)</SourceLink>
        </p>

        <h2 id="ochrana">Výnos chráněných sadů a vinic</h2>
        <p>
          Pokus, ve kterém část rostlin projde stejnou nocí pod ochranou, se dá udělat také v sadu nebo
          ve vinici. V sadu v polské vsi Psy klesla v noci na 16. května 2015 teplota u země na −4,6 °C.
          Postřikovače tam kropily jabloně odrůdy Idared vodou. Když voda na květech mrzne, uvolňuje teplo.
          Na všechny stromy se vody nedostávalo, proto v každé ze dvou částí sadu zůstala jedna řada postřikovačů vypnutá.
          Na podzim sklidili vědci z kropených stromů v průměru 22,2 a 8,3 kilogramu jablek, z nekropených
          3,3 a 0,6 kilogramu. Jde o jedinou noc v jednom sadu a stromy na úrodnější půdě plodily víc v obou skupinách.{" "}
          <SourceLink id="DOI_10_14597_infraeco_2017_3_2_086">(Treder a kol. 2017, průběh pokusu a obrázek 4)</SourceLink>
        </p>
        <p>
          Bianca Drepperová s kolegy vyhledala práce, které srovnávaly ochranné opatření
          s rostlinami ponechanými bez ochrany. Do systematického přehledu zařadili 104 prací. Nejčastěji pokusy sledovaly poškození
          pupenů a květů. Některé skončily už ranním odečtem teploty. V datové příloze lze u 32 prací
          dohledat číselný výnos jak u chráněných, tak u kontrolních rostlin. Při postřikování vodou během
          mrazu přežívalo více květů a pěstitelé sklízeli vyšší úrodu. V obou ohledech patřilo
          postřikování k nejúčinnějším ze srovnávaných postupů. Podklad je ale malý. Přežití květů
          při použití vody popisují tři práce a výnos čtyři.
          Pouze devět ze všech 104 prací však uvedlo, nakolik se výsledky mezi opakováními lišily.
          Pro společný odhad, kolik úrody ochrana zachrání při konkrétním mrazu, tak podklady nestačily.{" "}
          <SourceLink id="DOI_10_1186_s13750_022_00281_z">(Drepperová a kol. 2022, výběr studií a obrázky 6 a 10)</SourceLink>{" "}
          <SourceLink id="DATA_Drepper_2022_Vynosy">(údaje z jednotlivých pokusů)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj rizika pozdních mrazů</h2>
        <h3 id="ceske-stanice">České stanice 1961 až 2021</h3>
        <p>
          Přibývá mrazů, které zastihnou stromy po rozkvětu? Pro Česko na to odpovídal
          Pavel Zahradníček s kolegy. Zpracovali denní teploty ze 155 stanic do nadmořské
          výšky 600 metrů za roky 1961 až 2021. Poslední jarní mráz pod −1,5 °C přichází
          na stanicích do 300 metrů o 0,65 dne a ve výškách od 301 do 600 metrů o 1,18 dne
          za desetiletí dříve. Průkazný je jen druhý posun. Dříve ovšem začíná i jaro.
          Autoři proto počítali dny mezi prvním teplým obdobím roku a posledním mrazem.
          Za teplé období brali nejméně deset dní po sobě s maximem alespoň 10 °C.{" "}
          <SourceLink id="DOI_10_1007_s00704_023_04671_2">(Zahradníček a kol. 2024, data, definice a tabulka 3)</SourceLink>
        </p>
        <p>
          Takových rizikových dnů bylo v průměru 11,6 ročně na stanicích do 300 metrů
          a 11,5 na stanicích výše. Jejich počet rostl o 0,69 a 0,30 dne za desetiletí.
          Oba trendy jsou tak slabé, že je nelze odlišit od náhodného kolísání. Riziko
          tedy za šedesát let průkazně nevzrostlo, ale ani nekleslo, přestože se oteplilo.
          Dřívější nástup jara vyrovnal dřívější konec mrazů.{" "}
          <SourceLink id="DOI_10_1007_s00704_023_04671_2">(počty rizikových dnů a jejich trendy)</SourceLink>
        </p>
        <p>
          Pro jednotlivé druhy měli autoři záznamy o kvetení z Lednice a Lanžhota
          na jižní Moravě. Mráz po začátku kvetení tam zastihl meruňky ve 42,6 % let,
          třešně ve 39,0 %, hrušně v Lednici ve 26,0 % a jabloně v 16,0 % let. Pořadí
          odpovídá tomu, že meruňky a třešně kvetou dříve než jabloně. Mezi roky s velkými
          škodami práce jmenuje rok 2011 u jablek, který se projevil i v Holovousích.
          Celostátní výnosy z let 1996 až 2021 s mrazy průkazně souvisely u meruněk, broskví,
          hrušek a jablek. Po pozdějších mrazech bývaly nižší. U švestek se souvislost neprokázala.
          Mráz podle autorů přesto vysvětluje jen malou část kolísání výnosů a spolupůsobí další vlivy.{" "}
          <SourceLink id="DOI_10_1007_s00704_023_04671_2">(kvetení a mrazy podle druhů, výnosy v tabulce 8)</SourceLink>
        </p>

        <h3 id="severni-polokoule">Severní polokoule 1959 až 2017</h3>
        <p>
          Constantin Zohner s kolegy zkoumal stejnou otázku pro dřeviny celé severní polokoule. V denních teplotách z let 1959
          až 2017 hledal pro každé místo poslední jarní den s mrazem. Zjišťoval, kolik
          tepla se do té doby od začátku roku nasčítalo. Čím víc tepla před posledním
          mrazem, tím pravděpodobněji už stromy mají listy. V Severní Americe se tento
          ukazatel za sledované období snížil. Ve většině Evropy a Asie vzrostl, nejvíc
          v přímořské a východní Evropě a ve východní Asii.{" "}
          <SourceLink id="DOI_10_1073_pnas_1920816117">(Zohner a kol. 2020, definice ukazatele a mapy trendů)</SourceLink>
        </p>
        <p>
          Autoři k tomu přidali údaje o době rašení asi 1 500 druhů dřevin a o odolnosti
          listů vůči mrazu. Odhadli, že pozdní mrazy mohou stále častěji ohrožovat asi
          35 % plochy evropských lesů mírného pásu, v Severní Americe kolem 10 %. Studie
          se týká lesních dřevin a pracuje s teplotami v síti po půl stupni zeměpisné
          šířky a délky. Chladné polohy jednotlivých sadů v ní vidět nejsou. Její
          výsledek pro Evropu se s českými stanicemi shoduje v tom, že oteplení riziko
          pozdních mrazů nesnížilo.{" "}
          <SourceLink id="DOI_10_1073_pnas_1920816117">(ohrožená plocha lesů a rozlišení dat)</SourceLink>
        </p>

        <h2 id="vliv-oteplovani">Vliv oteplování a výhled</h2>
        <p>
          Oteplování působí na jarní mrazy dvěma směry. Mrazivé noci jsou mírnější.
          Rostliny zároveň raší a kvetou dříve, tedy v době, kdy mrazy ještě
          přicházejí. Který vliv převáží, závisí na místě a plodině a je třeba to spočítat.{" "}
          <SourceLink id="DOI_10_5194_nhess_23_1045_2023">(Vautard a kol. 2023, úvod)</SourceLink>
        </p>

        <h3 id="francie-2021">Réva ve střední Francii</h3>
        <p>
          Mezi 6. a 8. dubnem 2021 mrzlo na vinicích ve střední Francii. Réva tam po mimořádně
          teplém březnu už vyrašila. Ovlivnilo oteplování pravděpodobnost, že mráz révu zastihne právě
          v tomto období? Robert Vautard s kolegy srovnal měření se 172 simulacemi klimatu. Zkoumali
          nejprve nejchladnější noc v pevném období od dubna do července. V klimatu bez oteplení lidskou
          činností by stejně vzácná noc byla podle jejich odhadu asi o 1,2 °C chladnější, s rozmezím
          0,75 až 1,7 °C.{" "}
          <SourceLink id="DOI_10_5194_nhess_23_1045_2023">(Vautard a kol. 2023, obrázek 8)</SourceLink>
        </p>
        <p>
          Potom počítali od zimního slunovratu, kolik tepla se nasčítalo ve dnech s průměrnou teplotou
          nad 5 °C. Tím odhadli, kdy už mohla réva vyrašit, a nejnižší teplotu hledali až po dosažení
          této hranice. V teplejším klimatu mohou rostliny stejné množství tepla nasbírat dříve, kdy ještě přicházejí
          chladnější noci. Pravděpodobnost mrazu tak silného jako v roce 2021 po odhadnutém rašení byla
          podle modelů oproti předprůmyslovému klimatu přibližně o polovinu vyšší. Zvýšení mohlo být podle
          95% intervalu spolehlivosti mezi 10 a 110 %. Tento výsledek popisuje načasování a sílu mrazu.
          K vyčíslení ztráty hroznů bychom ještě potřebovali vědět, kolik keřů tehdy opravdu vyrašilo,
          jak je chlad zasáhl a kolik hroznů později přinesly.{" "}
          <SourceLink id="DOI_10_5194_nhess_23_1045_2023">(výpočet začátku rašení a srovnání s předprůmyslovým klimatem)</SourceLink>
        </p>

        <h3 id="vyhled-jablone">Jabloně v Německu a ve Štýrsku</h3>
        <p>
          Pro německé jabloně počítal výhled Peter Pfleiderer s kolegy. Dvěma modely
          odhadli z teplot datum rozkvětu a dosadili do nich rozsáhlý soubor klimatických
          simulací pro současnost a pro svět teplejší o 1,5 a 2 °C oproti předprůmyslové
          době. Každý scénář pokrývá asi 800 modelových let, takže zachytí i vzácné mrazy.
          Při oteplení o 2 °C jabloně podle jednoduššího modelu rozkvétají asi o deset dní
          dříve než v letech 2006 až 2015. Riziko mrazu po rozkvětu roste v částech
          severního, středního a jižního Německa, podle souhrnu studie až o 10 % proti
          současnosti. Pro východ a západ země se modely neshodly.{" "}
          <SourceLink id="DOI_10_1007_s10584_019_02570_y">(Pfleiderer a kol. 2019, výsledky pro 2 °C)</SourceLink>
        </p>
        <p>
          Štýrská studie dosadila do modelu rozkvětu jedenáct regionálních klimatických
          projekcí. Při středním scénáři emisí se rozkvět posouvá o 1,6 dne za desetiletí
          k časnějšímu datu. Dříve ale přicházejí i poslední mrazy, a výskyt škodlivých mrazů
          se proto v projekcích průkazně nezměnil. Klimatické modely ovšem podceňují četnost blokujících
          tlakových výší. Tak se označují výše, které se dlouho drží na místě a při nichž může do střední Evropy
          proudit studený vzduch. Autoři proto jejich vliv odhadli zvlášť z pozorování. Za roky 1978 až 2017
          zaznamenali ve Štýrsku pět neúrod po mrazu, tedy roční pravděpodobnost 12,5 %. Kdyby jabloně kvetly
          počátkem dubna, kdy tyto výše přinášejí mráz častěji, stoupla by na 14 % s rozmezím 13 až 16 %.
          Riziko tedy s oteplováním nemizí. V projekcích pro Štýrsko časnější kvetení vyrovnal
          dřívější konec mrazů, v částech Německa časnější kvetení převážilo. Výsledky platí pro Německo a Štýrsko a pro použité
          modely rozkvětu. Výpočet pro české sady v nich není.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0200201">(Unterberger a kol. 2018, posun rozkvětu a riziko mrazu, obrázky 3 a 4)</SourceLink>
        </p>

        <p>
          Výsledky v tomto článku mají různou povahu. Česká sklizeň je srovnání roku
          s průměrem a zahrnuje vše, co se v sezóně stalo. Pokusy s pšenicí oddělují
          účinek mrazu na malých parcelách. Odhady vlivu oteplování a výhledy stojí
          na modelech, které dobu rašení a kvetení počítají z teplot.{" "}
          <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(česká evidence sklizně)</SourceLink>{" "}
          <SourceLink id="DOI_10_5194_nhess_23_1045_2023">(modelový odhad pro Francii)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Co omezuje srovnání sklizní a jak ověřit podklady</summary>
          <p>
            V české evidenci se u jablek rozlišuje plocha, ze které ústav získal hlášení, a celá plocha
            v registru. V odrůdové tabulce za rok 2024 jde o 4 016,05 a 4 708,11 hektaru. Pro kontrolu
            celostátního výnosu patří do jmenovatele druhé číslo. Výsledek se vztahuje k produkčním
            sadům. Zahrádkář, který doma zváží svá jablka, měří další část české úrody.{" "}
            <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(ÚKZÚZ, strana 2)</SourceLink>
          </p>
          <p>
            Pro kontrolu počtu studií o výnosu otevřete v datové příloze přehledu list Data. Ponechte řádky
            s číselnou hodnotou zároveň ve sloupcích <i>Yield Intervention</i> a <i>Yield Control Population</i>.
            Těchto řádků je 248. Jedna práce může zkoušet více odrůd či zásahů, proto po započtení každého{" "}
            <i>Article Id</i> pouze jednou zbývá 32 prací. Oba australské pokusy s pšenicí do tohoto
            přehledu zaměřeného na ovoce a révu nevstupují.{" "}
            <SourceLink id="DATA_Drepper_2022_Vynosy">(datová příloha 4)</SourceLink>
          </p>
          <p>
            Ve francouzské studii znamená například den s průměrnou teplotou 9 °C příspěvek čtyř stupňodnů,
            tedy čtyř stupňů nad zvolenou hranicí za jeden den. Autoři vyzkoušeli pro začátek sledování
            mrazu součty 150, 250 a 350 stupňodnů, protože ani odrůdy révy neraší současně. Pozorování
            ukazovala po odhadnutém začátku rašení výraznější zesílení mrazů než modely. Autoři proto
            odhady z měření a modelů zveřejnili odděleně.{" "}
            <SourceLink id="DOI_10_5194_nhess_23_1045_2023">(Vautard a kol., výpočet stupňodnů a obrázek 8)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Po mrazech v dubnu 2024 daly české produkční sady 36 040 tun jablek, přibližně třetinu ročního
            průměru 113 882 tun z let 2019–2023. V době mrazů pozorovatelé viděli zničené květy a plůdky.
            Na vinicích tehdy pomrzly mladé výhony. Réva dokázala vyrašit z náhradních pupenů a do květu
            vstoupila později. U obou plodin tedy víme, kterou část rostliny chlad zasáhl. Celostátní sklizeň
            navíc ovlivnila plocha výsadeb a další průběh sezóny.{" "}
            <SourceLink id="WEB_CHMU_Mraz_Duben_2024">(pozorování ČHMÚ)</SourceLink>{" "}
            <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(sklizeň jablek)</SourceLink>{" "}
            <SourceLink id="WEB_MZE_Reva_Vinna_2025">(poškození révy)</SourceLink>
          </p>
          <p>
            Ovocné druhy nedopadly stejně. Třešní se sklidilo 17 % pětiletého průměru,
            višní 28 % a hrušek 77 %. Všechny druhy dohromady daly 48 058 tun, 35 % průměru.
            Ve Štýrsku po jarních mrazech roku 2016 selhaly téměř čtyři pětiny úrody jablek.
            Jedno mrazivé jaro tak může připravit ovocnářskou oblast o většinu roční
            sklizně.{" "}
            <SourceLink id="DATA_UKZUZ_Sklizen_Ovoce_2024">(sklizeň podle druhů)</SourceLink>{" "}
            <SourceLink id="DOI_10_1371_journal_pone_0200201">(Štýrsko 2016)</SourceLink>
          </p>
          <p>
            U kvetoucí pšenice mohou po mrazu chybět celá zrna. U Horshamu v roce 2016 sklidili po dvou
            mrazivých nocích 4 679 kilogramů zrna z hektaru oproti 6 822 kilogramům na kontrolních parcelách.
            Po jedné noci s minimem −2,2 °C zůstal výnos blízký kontrole. Také v západoaustralském
            Dale utrpěla pšenice větší ztrátu při tom termínu setí, kdy její kvetení zasáhlo více mrazivých
            nocí. U cukrovky měli francouzští pěstitelé po mrazech v dubnu 2021 ještě čas znovu zasít.
            Přestože museli přesít asi osminu plochy, nakonec sklidili z hektaru o 4 % víc než
            v průměru let 2016–2020.{" "}
            <SourceLink id="DOI_10_1111_jac_12319">(polní pokus u Horshamu)</SourceLink>{" "}
            <SourceLink id="DOI_10_3390_genes13040578">(dva termíny setí v Dale)</SourceLink>{" "}
            <SourceLink id="DATA_Agreste_Cukrovka_2021">(francouzská evidence cukrovky)</SourceLink>
          </p>
          <p>
            Pokud réva vyraší dříve, mohou ji ještě zasáhnout chladnější noci. Pro střední Francii
            odhadli vědci, že mráz tak silný jako v dubnu 2021 přichází po vyrašení révy vlivem oteplování
            přibližně o polovinu častěji než v předprůmyslovém klimatu. Odhadované zvýšení pravděpodobnosti
            sahá od 10 do 110 %. Také ve výhledech pro německé a štýrské jabloně
            se rozkvět posouvá k časnějšímu datu. Riziko mrazu po něm v částech Německa roste, podle souhrnu
            studie až o desetinu, jinde se modely neshodují. Ve Štýrsku projekce průkaznou změnu neukázaly. V Evropě a Asii se od roku 1959
            poslední mrazy posouvaly do teplejší části jara, v Severní Americe naopak.
            Na českých stanicích se počet rizikových dnů mezi nástupem jara a posledním
            mrazem od roku 1961 průkazně nezměnil.
            K vyčíslení podílu oteplování na ztrátě české úrody by bylo třeba
            porovnat skutečný průběh jara s tím, jak by proběhlo bez lidského oteplování. K tomu potřebujeme
            pro stejné pozemky spojit místní teploty s dobou rašení či kvetení a s výnosem po mrazu.{" "}
            <SourceLink id="DOI_10_5194_nhess_23_1045_2023">(Vautard a kol., mráz po rašení ve střední Francii)</SourceLink>{" "}
            <SourceLink id="DOI_10_1007_s10584_019_02570_y">(německé jabloně)</SourceLink>{" "}
            <SourceLink id="DOI_10_1371_journal_pone_0200201">(štýrské jabloně)</SourceLink>{" "}
            <SourceLink id="DOI_10_1073_pnas_1920816117">(pozdní mrazy 1959 až 2017)</SourceLink>{" "}
            <SourceLink id="DOI_10_1007_s00704_023_04671_2">(české stanice)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
