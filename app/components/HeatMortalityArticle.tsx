import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/umrti-v-horkych-dnech";

export function HeatMortalityArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#srpen-v-cesku">Srpen 2015 v Česku</a></li>
              <li><a href="#dve-vlny">Česká vedra v letech 1994 a 2015</a></li>
              <li>
                <a href="#ohrozene-skupiny">Koho horko v Česku ohrožuje nejvíc</a>
                <ul>
                  <li><a href="#telo-v-horku">Co horko dělá s tělem</a></li>
                  <li><a href="#vek">Věk</a></li>
                  <li><a href="#zeny-a-muzi">Ženy a muži</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropska-leta">Evropa</a>
                <ul>
                  <li><a href="#leta-2022-2024">Léta 2022–2024</a></li>
                  <li><a href="#francie-2003-a-2006">Francie v letech 2003 a 2006</a></li>
                </ul>
              </li>
              <li>
                <a href="#svet">Svět mimo Evropu</a>
                <ul>
                  <li><a href="#kanada-a-indie">Britská Kolumbie a Ahmadábád</a></li>
                  <li><a href="#afrika-a-amerika">Jižní Afrika a Latinská Amerika</a></li>
                  <li><a href="#horko-a-chlad">Horko a chlad v celosvětovém odhadu</a></li>
                </ul>
              </li>
              <li><a href="#vyvoj">Vývoj v Praze od roku 1982</a></li>
              <li><a href="#prehledove-studie">Přehledové studie</a></li>
              <li>
                <a href="#podil-oteplovani">Podíl oteplování</a>
                <ul>
                  <li><a href="#praha-2000-2025">Praha v letech 2000–2025</a></li>
                  <li><a href="#svet-1991-2018">Města a oblasti ve 43 zemích</a></li>
                </ul>
              </li>
              <li><a href="#vyhled">Výhled do konce století</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="srpen-v-cesku">Srpen 2015 v Česku</h2>
        <p>
          V pátek 14. srpna zemřelo v Česku 385 lidí, nejvíc za celý měsíc. Každé úmrtí má
          v evidenci svůj den a příčinu. Ústav zdravotnických informací a statistiky ČR (ÚZIS)
          zveřejňuje součty za skupiny obyvatel. Například řádek pro muže ve věku 70 až 74 let
          uvádí toho dne 32 zemřelých. Součtem za všechny věkové skupiny a obě pohlaví dostaneme 385.{" "}
          <SourceLink id="DATA_UZIS_Denni_Umrti">(ÚZIS, otevřená data a jejich popis)</SourceLink>
        </p>
        <p>
          Které dny patřily k vlně veder, určili Aleš Urban a jeho kolegové z měření dvanácti
          stanic Českého hydrometeorologického ústavu. Vypočetli z nich průměrnou teplotu pro
          každý den. Hledali alespoň tři dny za sebou s průměrem 21,2 °C nebo vyšším, přičemž
          alespoň jednou musela teplota překročit 23,2 °C. První hranice oddělovala přibližně
          pět procent nejteplejších dnů v letech 1994–2015. Podle těchto měření trvala srpnová
          vlna od pondělí 3. do soboty 15. srpna.{" "}
          <SourceLink id="DOI_10_3390_ijerph14121562">(výběr stanic a pravidlo pro vlnu veder)</SourceLink>{" "}
          <Link href="/pozorovani/vlny-veder/#hranice-a-trvani">Hranice a trvání vlny veder</Link>
        </p>
        <figure className="article-figure">
          <a href={media + "/srpen-2015.png"} aria-label="Otevřít graf denních počtů úmrtí v plné velikosti">
            <Image
              className="article-figure__media"
              src={media + "/srpen-2015.png"}
              width={1200}
              height={720}
              sizes="(max-width: 900px) 100vw, 780px"
              alt="Denní počty zemřelých v Česku během srpna 2015. V prvním dni označené vlny zemřelo 256 lidí, 14. srpna 385 a po skončení vlny 17. srpna 243."
              unoptimized
            />
          </a>
          <figcaption>
            Každý bod představuje úmrtí ze všech příčin v jednom dni. Barevný pruh vyznačuje
            třináct dnů veder podle měření teploty. Součet v pruhu je 4 351.{" "}
            <SourceLink id="DATA_UZIS_Denni_Umrti">(zdrojová data ÚZIS)</SourceLink>{" "}
            <a href={media + "/srpen-2015.csv"}>Denní hodnoty grafu (CSV)</a>
          </figcaption>
        </figure>
        <details className="method-details">
          <summary>Výpočet z původních dat</summary>
          <p>
            V souboru ÚZIS vyberte ve sloupci <code>datum</code> období od <code>2015-08-03</code>{" "}
            do <code>2015-08-15</code> včetně a sečtěte sloupec <code>zem_celkem</code>. Každý
            řádek obsahuje počet lidí téhož pohlaví a věkové skupiny za jeden den. Počty podle
            jednotlivých příčin už jsou zahrnuté v celku. Soubor s grafem vznikl stejným postupem
            pro všech 31 dnů srpna.{" "}
            <SourceLink id="DATA_UZIS_Denni_Umrti">(původní CSV)</SourceLink>{" "}
            <a href={media + "/srpen-2015.py"}>Postup pro výpočet a vykreslení grafu</a>
          </p>
        </details>

        <h2 id="dve-vlny">Česká vedra v letech 1994 a 2015</h2>
        <p>
          Kolik lidí by ve stejných srpnových dnech zemřelo při obvyklém počasí? Počet se mění
          během roku, liší se i podle dne v týdnu a s tím, jak populace stárne. Urbanův tým proto
          použil 22 let denních záznamů. Vybral úmrtí z přirozených příčin, tedy například na
          srdeční onemocnění. Úmrtí při nehodách patří mezi vnější příčiny a do této studie
          nevstupovala. Aby šlo porovnat rok 1994 s rokem 2015, přepočetl tým obě období na deset
          milionů obyvatel se stejnou věkovou skladbou.{" "}
          <SourceLink id="DOI_10_3390_ijerph14121562">(Urban a kol., oddíly 2.1 a 2.5)</SourceLink>
        </p>
        <p>
          Z dlouhodobého průběhu úmrtnosti, ročního období a dne v týdnu vědci odhadli pro každý
          den očekávaný počet bez vlny veder. Odečetli jej od počtu ve skutečných vedrech a denní
          rozdíly sečetli. Za třináct dnů v roce 2015 tak vyšlo 847 úmrtí navíc na deset milionů
          obyvatel s uvedenou věkovou skladbou. Uvedené 95% rozmezí od 711 do 988 vyjadřuje náhodné
          kolísání počtu úmrtí. Nejistotu v tom, kolik lidí by zemřelo i bez vlny veder,
          nezahrnuje.{" "}
          <SourceLink id="DOI_10_3390_ijerph14121562">(výpočet očekávané úmrtnosti a tabulka 2)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="ceske-vlny-podklad">
              <caption>Úmrtí z přirozených příčin během dvou českých vln veder</caption>
              <thead>
                <tr>
                  <th scope="col">Vlna veder</th>
                  <th scope="col">Průměrný denní nárůst</th>
                  <th scope="col">Úmrtí navíc na 10 mil.</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">22. 7. – 8. 8. 1994</th><td>13,4 %</td><td>1 197 (1 002–1 397)</td></tr>
                <tr><th scope="row">3.–15. 8. 2015</th><td>20,4 %</td><td>847 (711–988)</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="ceske-vlny-podklad">
            Prostřední sloupec porovnává každý den s jeho očekávanou hodnotou a výsledná procenta
            průměruje. Poslední sloupec sčítá počty za celou vlnu po přepočtu na stejnou populaci.
            V závorkách jsou 95% intervaly spolehlivosti. V originále jde o řádky 1994_4 a 2015_3.{" "}
            <SourceLink id="DOI_10_3390_ijerph14121562">(tabulka 2)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V roce 1994 trvalo vedro osmnáct dnů, o pět déle než v roce 2015. Za celou vlnu se
          nasčítalo více úmrtí navíc, přestože průměrný nárůst za den byl menší. Záleží také
          na tom, kdy sčítání ukončíme. Když autoři zahrnuli
          i následný pokles úmrtnosti, vyšlo za prodloužené období kolem srpnové vlny roku 2015
          celkem 681 úmrtí navíc na deset milionů obyvatel (506–859 za 23 dnů). To odpovídá
          tomu, že vedro mohlo u části lidí uspíšit smrt o několik dnů. Z denních součtů neurčíme,
          kolik života ztratil konkrétní člověk.{" "}
          <SourceLink id="DATA_Urban_2017_Vlny_a_umrti">(tabulky S2B a S3)</SourceLink>
        </p>

        <h2 id="ohrozene-skupiny">Koho horko v Česku ohrožuje nejvíc</h2>
        <h3 id="telo-v-horku">Co horko dělá s tělem</h3>
        <p>
          Člověk se v horku ochlazuje odpařováním potu, při pocení ztrácí vodu a srdce mu bije
          rychleji. Tým Roberta Meada to změřil u šestnácti lidí ve věku 66 až 78 let bez
          chronických nemocí, které citlivost na horko zvyšují. Každý z nich strávil převážně
          vsedě osm hodin v místnosti s teplotou 22 °C a jindy v místnosti s 36 °C. V horku se
          účastníci potili asi čtyřikrát víc. Na konci měli tělesnou teplotu vyšší o 0,9 °C
          (95% rozmezí 0,8–1,1 °C) a srdce jim tlouklo o 13 tepů za minutu rychleji (10–16).
          Krevní tlak jim naopak klesl.{" "}
          <SourceLink id="DOI_10_1289_EHP13159">(Meade a kol., oddíl Results, tabulky 3 a 5)</SourceLink>
        </p>
        <p>
          Snaha těla odvést teplo zatěžuje srdce i ledviny. U člověka se srdečním onemocněním může horko
          přispět ke zhoršení nemoci, na kterou pak zemře. Proto vědci sledují také úmrtí
          na nemoci srdce a úmrtí ze všech příčin. Další horký den může zátěž prodloužit.
          V teplejším klimatu může teplotní hranici překročit i den těsně před začátkem
          nebo po konci dřívější vlny.{" "}
          <SourceLink id="WEB_WHO_Heat_and_Health">(Světová zdravotnická organizace)</SourceLink>{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#teplotni-posun">Prodloužení vlny veder</Link>
        </p>
        <h3 id="vek">Věk</h3>
        <p>
          Tým Tomáše Janoše spojil denní počty zemřelých v letech 1987–2019 s průměrnou venkovní
          teplotou ve všech čtrnácti českých krajích. V krajské teplotě dostala větší váhu místa,
          kde žilo více lidí. Autoři pro každý kraj hledali teplotu, při níž podle dat umíralo
          nejméně lidí. Pak mohli počítat i vliv horka ve dnech, které samy o sobě vlnu veder
          netvořily. V celostátním průměru připisují mimořádně horkým dnům odhadem 253 úmrtí
          za rok (95% rozmezí 203–304). Dnům mezi teplotou nejnižší úmrtnosti a hranicí
          mimořádného horka připisují dalších 153 (123–183). Hranici určovalo místně nejteplejších
          2,5 % dnů.{" "}
          <SourceLink id="DOI_10_1093_ije_dyad141">(Janoš a kol., tabulka 2)</SourceLink>
        </p>
        <p>
          Vztah k horku se proměňoval i uvnitř země. Když tým porovnal stejně mimořádnou
          teplotu v různých částech sledovaného období, u lidí od 60 do 74 let relativní riziko
          úmrtí klesalo. Ve skupině od 90 let naopak rostlo. V tomto srovnání jde o riziko
          vůči dnům s nejnižší úmrtností v dané skupině. Samotné počty zemřelých by závisely
          i na tom, kolik lidí se tak vysokého věku v každém z porovnávaných let dožilo.{" "}
          <SourceLink id="DOI_10_1093_ije_dyad141">(obrázek 3, vývoj rizika podle věku)</SourceLink>
        </p>

        <h3 id="zeny-a-muzi">Ženy a muži</h3>
        <p>
          Chloé Vésier a Aleš Urban rozdělili česká úmrtí z května až září let 1995–2019 podle
          pohlaví, věku a rodinného stavu. Šlo o 1 079 302 zemřelých, z toho 529 740 žen
          a 549 562 mužů. Teplotu každého dne určili jako průměr ze čtrnácti stanic. Riziko
          počítali vůči teplotě, při které umíralo nejméně lidí, a k horkému dni přičítali
          i úmrtí v následujících čtrnácti dnech.{" "}
          <SourceLink id="DOI_10_1007_s00484_023_02507_2">(Vésier a Urban, data a metody)</SourceLink>
        </p>
        <p>
          Při teplotě, kterou překročilo jen nejteplejší procento dnů, vyšlo u žen riziko úmrtí
          o 25 % vyšší (95% rozmezí 21–30 %). U mužů bylo vyšší o 16 % (11–20 %). Za celých
          25 let připsali autoři horku 4 762 úmrtí žen (4 116–5 411) a 3 002 úmrtí mužů
          (2 281–3 715). U žen to bylo 0,90 % všech úmrtí v teplé části roku, u mužů 0,55 %.{" "}
          <SourceLink id="DOI_10_1007_s00484_023_02507_2">(výsledky podle pohlaví)</SourceLink>
        </p>
        <p>
          Největší rozdíl našli u lidí od 85 let. U žen tohoto věku vyšlo riziko vyšší o 42 %
          (34–50 %), u mužů o 18 % (7–30 %). Mezi zemřelými od 85 let nežilo v manželství
          96 % žen, ale jen 59 % mužů. Autoři proto uvažují, že část rozdílu může souviset
          s častějším osaměním starých žen, s jejich nižší kvalitou života a horším zdravím. Úmrtní záznam ovšem
          uvádí rodinný stav, nikoli to, s kým člověk bydlel. Toto vysvětlení tedy data přímo
          neověřují.{" "}
          <SourceLink id="DOI_10_1007_s00484_023_02507_2">(věk, rodinný stav a diskuse)</SourceLink>
        </p>

        <h2 id="evropska-leta">Evropa</h2>
        <h3 id="leta-2022-2024">Léta 2022–2024</h3>
        <p>
          V týdnu od 18. do 24. července 2022 zasáhla vedra současně několik částí Evropy.
          Joan Ballester a jeho kolegové pro tento jediný týden odhadli 11 637 úmrtí souvisejících
          s horkem (95% rozmezí 7 639–15 970). Pracovali s týdenními počty zemřelých v 823
          regionech 35 zemí. Takový součet zachytí nárůst za celý týden, ale denní vrchol,
          jaký vidíme v českých datech, v něm zaniká.{" "}
          <SourceLink id="DOI_10_1038_s41591_023_02419_z">(Ballester a kol., obrázek 2)</SourceLink>
        </p>
        <p>
          Pozdější tým porovnal tři léta stejným postupem v 654 regionech 32 evropských zemí.
          Pro léto 2022 odhadl 67 873 úmrtí souvisejících s horkem (38 465–92 455), pro rok
          2023 celkem 50 798 (29 442–68 610) a pro rok 2024 celkem 62 775 (36 765–84 379).
          Rozmezí odhadů se překrývají. Každý zahrnuje městské i venkovské obyvatelstvo a
          vychází z místního vztahu mezi teplotou a úmrtností. Obě evropské studie se částečně
          překrývají. V roce 2022 zachycují mnoho stejných obyvatel za týchž veder.{" "}
          <SourceLink id="DOI_10_1038_s41591_025_03954_7">(Janoš a kol. 2025, výsledky za tři léta)</SourceLink>
        </p>

        <h3 id="francie-2003-a-2006">Francie v letech 2003 a 2006</h3>
        <p>
          Kolik lidí za veder zemře, závisí také na tom, jak je země připravená. V srpnu 2003
          zemřelo ve Francii během veder asi o 15 000 lidí více, než odpovídalo obvyklé
          úmrtnosti. Od roku 2004 má země národní plán pro vedra s výstražným systémem.
          Tým Anne Fouillet pak zkoumal další velkou vlnu veder, která trvala od 11. do
          28. července 2006.{" "}
          <SourceLink id="DOI_10_1093_ije_dym253">(Fouillet a kol., úvod a diskuse)</SourceLink>
        </p>
        <p>
          Vztah mezi teplotou a denní úmrtností odhadl tým z let 1975–2003. Podle něj
          spočítal, kolik úmrtí navíc by při teplotách z července 2006 čekal. Vyšlo 6 452.
          Skutečně jich bylo asi 2 065, tedy přibližně o 4 400 méně (95% rozmezí
          3 855–4 920).{" "}
          <SourceLink id="DOI_10_1093_ije_dym253">(očekávaná a pozorovaná úmrtí)</SourceLink>
        </p>
        <p>
          Autoři rozdíl spojují s tím, že si lidé po roce 2003 nebezpečí horka více
          uvědomovali, s preventivními opatřeními a s výstražným systémem. Podíl jednotlivých
          vlivů z dat určit nedokázali. V létech 2004 a 2005 navíc tentýž model úmrtnost
          nadhodnocoval o 2 až 8 %. Část rozdílu proto může připadat na nepřesnost odhadu.{" "}
          <SourceLink id="DOI_10_1093_ije_dym253">(diskuse a ověření modelu)</SourceLink>
        </p>

        <h2 id="svet">Svět mimo Evropu</h2>
        <h3 id="kanada-a-indie">Britská Kolumbie a Ahmadábád</h3>
        <p>
          V kanadské Britské Kolumbii vyšetřovali úmrtí za veder na přelomu června a července 2021
          koroneři. Procházeli zdravotnickou dokumentaci, policejní zprávy i záznamy z místa,
          kde člověka horko zasáhlo. Souvislost s horkem určili u 619 zemřelých. V 98 % těchto
          případů působilo vedro na člověka uvnitř obydlí. Teploměr venku tedy sám nevystihuje
          podmínky, v nichž se ocitli lidé v domech a bytech. Číslo 619 vychází z vyšetření
          jednotlivých případů. K odhadu všech úmrtí, která vedro v provincii uspíšilo, bychom
          potřebovali také srovnání s běžnou úmrtností.{" "}
          <SourceLink id="WEB_BC_Coroners_Heat_2021">(zpráva koronerů, vyšetřování a podmínky bydlení)</SourceLink>
        </p>
        <p>
          V indickém Ahmadábádu lze takové srovnání přímo přepočítat. Městská evidence uvádí
          za květen 2010 celkem 4 462 úmrtí ze všech příčin. Průměr dvou sousedních květnů,
          tedy let 2009 a 2011, činil 3 118. Rozdíl 1 344 představuje 43,1 % tohoto průměru.
          V denních záznamech byl nárůst největší 21. května. Srovnání za stejný měsíc pomáhá
          zohlednit průběh ročních období. Dva srovnávací roky však zachycují jen malou část
          obvyklých výkyvů a do městské evidence se podle autorů mohla hůře dostat úmrtí doma
          či úmrtí lidí bez domova.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0091831">(Azhar a kol., výsledky a obrázek 2)</SourceLink>
        </p>

        <h3 id="afrika-a-amerika">Jižní Afrika a Latinská Amerika</h3>
        <p>
          V Jižní Africe měl tým Noaha Scovronicka k dispozici denní úmrtnost a nejvyšší denní
          teplotu v 52 okresech v letech 1997–2013. Pro každý okres porovnal mimořádně horký
          den s místní teplotou, při níž umíralo nejméně lidí. Při teplotě, které dosáhlo
          jen nejteplejší procento dnů, vyšlo po spojení okresů riziko úmrtí vyšší o 6 %
          (95% rozmezí 3–9 %). Model započítal i úmrtí v následujících třech týdnech. Nárůst
          spojený s horkem se projevil nejvýrazněji hned po vystavení vysoké teplotě.{" "}
          <SourceLink id="DOI_10_1016_j_envres_2017_11_001">(Scovronick a kol., obrázky 1 a 2)</SourceLink>
        </p>
        <p>
          Ve 326 latinskoamerických městech v devíti zemích zkoumal tým Josiaha Kepharta jiný
          rozdíl. Vybral místně nejteplejších pět procent dnů a zjišťoval, co v tomto pásmu
          znamená další stupeň Celsia. V datech z let 2002–2015 odpovídal jednomu stupni
          v souhrnu nárůst rizika úmrtí o 5,7 % (4,6–6,7 %). V některých vysoko položených
          andských městech se odhadované riziko měnilo jen málo, zatímco v pobřežním Mexiku
          či na jihu Brazílie rostlo riziko s teplotou strměji. Jihoafrických 6 % a zdejších
          5,7 % jsou si číselně blízké, každý výsledek se však vztahuje k jinému rozdílu teplot.{" "}
          <SourceLink id="DOI_10_1038_s41591_022_01872_6">(Kephart a kol., mapa na obrázku 3)</SourceLink>
        </p>

        <h3 id="horko-a-chlad">Horko a chlad v celosvětovém odhadu</h3>
        <p>
          Tým, který vedli Qi Zhao a Yuming Guo, spojil denní úmrtnost ze 750 míst ve 43 zemích
          s teplotami v síti o straně půl stupně. Výsledek pak rozšířil na celý svět pro roky
          2000–2019. S teplotami mimo místní optimum spojil ročně 5 083 173 úmrtí (95% rozmezí
          4 087 967–5 965 520), tedy 9,43 % všech. Na chlad připadlo 8,52 % všech úmrtí
          a na horko 0,91 % (0,56–1,36 %). Pro oblasti bez denních záznamů jde o modelový odhad.{" "}
          <SourceLink id="DOI_10_1016_S2542_5196_21_00081_4">(Zhao a kol., souhrn výsledků)</SourceLink>
        </p>
        <p>
          Mezi obdobími 2000–2003 a 2016–2019 klesl podíl úmrtí spojených s chladem
          o 0,51 procentního bodu. Podíl spojený s horkem vzrostl o 0,21 bodu. Nejvyšší míru
          úmrtí z horka v přepočtu na obyvatele měla východní Evropa. Tento článek sleduje
          horké dny. Úplná bilance teplot a úmrtnosti ale musí počítat i s chladnou částí
          roku, ke které se vrací <a href="#vyhled">výhled</a>.{" "}
          <SourceLink id="DOI_10_1016_S2542_5196_21_00081_4">(vývoj 2000–2019 a regiony)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v Praze od roku 1982</h2>
        <p>
          Přibývá úmrtí z horka, když přibývá veder? Aleš Urban s kolegy sledoval Prahu od května
          do září v letech 1982–2019. V těchto měsících zde za celé období zemřelo 213 313 lidí.
          Teplotu měřila stanice Praha-Ruzyně. Autoři období rozdělili na čtyři desetiletí a pro
          každé odhadli vztah teploty a úmrtnosti zvlášť. Riziko vztahovali k prostřední teplotě
          daného desetiletí. Zohlednili tak, že si lidé na teplejší léta zvykají.{" "}
          <SourceLink id="DOI_10_1016_j_uclim_2022_101197">(Urban a kol. 2022, data a metody)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="praha-desetileti-podklad">
              <caption>Teplá část roku v Praze po desetiletích</caption>
              <thead>
                <tr>
                  <th scope="col">Období</th>
                  <th scope="col">Průměrná teplota</th>
                  <th scope="col">Dny ve vlnách veder za rok</th>
                  <th scope="col">Úmrtí připsaná horku za sezonu</th>
                  <th scope="col">Podíl na všech úmrtích</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">1982–1989</th><td>15,3 °C</td><td>2,6</td><td>61 (32–89)</td><td>0,90 %</td></tr>
                <tr><th scope="row">1990–1999</th><td>15,7 °C</td><td>4,9</td><td>43 (20–65)</td><td>0,73 %</td></tr>
                <tr><th scope="row">2000–2009</th><td>16,5 °C</td><td>5,1</td><td>53 (29–74)</td><td>1,03 %</td></tr>
                <tr><th scope="row">2010–2019</th><td>16,9 °C</td><td>11,0</td><td>86 (64–107)</td><td>1,75 %</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="praha-desetileti-podklad">
            Teplá část roku trvá od května do září. V závorkách jsou 95% intervaly spolehlivosti.
            Podíl se počítá ze všech úmrtí v teplé části roku.{" "}
            <SourceLink id="DOI_10_1016_j_uclim_2022_101197">(tabulky 1 a 2)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V 90. letech úmrtí připsaných horku ubylo, přestože dnů ve vlnách veder přibylo.
          V posledním desetiletí se vývoj obrátil. Při teplotě, kterou překročilo jen nejteplejší
          procento dnů, bylo riziko úmrtí vyšší o 50 % (33–69 %). V předchozích třech
          desetiletích to bylo o 19 až 24 %. Nejvyšší roční odhad patří roku 2015, kdy model
          připsal horku 271 úmrtí.{" "}
          <SourceLink id="DOI_10_1016_j_uclim_2022_101197">(relativní riziko a roční odhady)</SourceLink>
        </p>
        <p>
          Rozdíl mezi posledním desetiletím a staršími obdobími leží na hranici statistické
          průkaznosti. Jako možné příčiny autoři uvádějí delší a silnější vedra, stárnutí
          obyvatel a to, že Česku chyběl systém varování navázaný na zdravotní opatření.
          Studie vychází z jediné stanice a před rokem 1994 neměla údaje o věku zemřelých.
          Ukazuje přesto, že pokles z 90. let nebyl trvalý.{" "}
          <SourceLink id="DOI_10_1016_j_uclim_2022_101197">(tabulka 3 a diskuse)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          Souvislost mezi horkem a nemocemi srdce prověřila Aditi Bunker s kolegy u lidí od
          65 let. V přehledu shromáždili 25 prací o úmrtnosti, které sledovaly teplotu
          a konkrétní příčiny úmrtí. Když spojili výsledky pro oběhové nemoci, které šlo
          přepočítat na rozdíl jednoho stupně, vycházel v horkém počasí
          na každý další stupeň nárůst rizika úmrtí na nemoci srdce a cév o 3,44 %
          (95% rozmezí 3,10–3,78 %). Rozmezí vyjadřuje nejistotu společného odhadu. Jednotlivé
          studie pracovaly s různými místními teplotami a délkou sledování.{" "}
          <SourceLink id="DOI_10_1016_j_ebiom_2016_02_034">(Bunker a kol., metody a souhrn výsledků)</SourceLink>
        </p>
        <p>
          Asya Dimitrova a její kolegové vybrali 27 prací o teplotě a úmrtnosti v jižní Asii.
          Do společného výpočtu vztahu denní teploty k úmrtnosti jich mohli zahrnout pět.
          Při vysokých teplotách riziko rostlo, ale studie jednotlivých vln veder se lišily
          výběrem srovnávacích dnů a pokrývaly jen některé oblasti. Autoři proto pokládali
          důkazy za nedostatečné pro společný závěr o velikosti dopadu vln veder v celé jižní
          Asii. Přehled už zahrnuje i studii z Ahmadábádu.{" "}
          <SourceLink id="DOI_10_1016_j_envint_2020_106170">(Dimitrova a kol., výběr studií a obrázek 4)</SourceLink>
        </p>
        <p>
          Aurelio Tobías a jeho kolegové prošli 41 prací a na datech ze Španělska ukázali, jak
          velký rozdíl může způsobit volba srovnávací teploty. Vzali stejné mimořádně horké dny
          léta 2022 s průměrnou teplotou nad 26,6 °C. Vůči teplotě nejnižší úmrtnosti (20 °C)
          jim pro tyto dny vyšlo 11 662 úmrtí navíc (9 800–15 014). Když počítali pouze
          dodatečný vliv oteplení nad hranici 26,6 °C, odhad klesl na 3 220 (1 520–3 831).
          V prvním odhadu je zahrnutá i zátěž, kterou by obyvatelé zažívali už při 26,6 °C.
          Každý výpočet tedy odpovídá na jinou otázku o témže létě.{" "}
          <SourceLink id="DOI_10_1007_s40572_026_00571_5">(Tobías a kol., výběr prací a tabulka 4)</SourceLink>
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <h3 id="praha-2000-2025">Praha v letech 2000–2025</h3>
        <p>
          I před průmyslovou revolucí přicházela vedra. K odhadu lidského podílu proto
          potřebujeme vědět, jak horké by stejné letní dny byly bez člověkem způsobeného
          oteplování. Tým Clair Barnes takové srovnání připravil pro 854 evropských měst.
          Z měření a klimatických modelů odhadl, o kolik lidský vliv posunul místní teplotu.
          Pak pro skutečné a pro odpovídající chladnější podmínky spočítal očekávaná úmrtí
          z horka. V obou výpočtech ponechal stejný počet obyvatel, výchozí úmrtnost i závislost
          rizika na místní teplotě. Rozdíl tak připadá na změnu teploty.{" "}
          <SourceLink id="DOI_10_1038_s44360_026_00209_8">(Barnes a kol., metodika)</SourceLink>{" "}
          <SourceLink id="DOI_10_5281_zenodo_22228326">(teplotní data a výpočty autorů)</SourceLink>
        </p>
        <p>
          Pro osoby od 20 let na území Prahy vymezeném ve studii vyšlo v průměru za jedno léto
          v letech 2000–2025 odhadem 62 úmrtí souvisejících s horkem (95% rozmezí 38–96). Z nich model připisuje
          člověkem způsobenému oteplování 39 (23–59). Obě čísla se vztahují k červnu až srpnu
          a při výpočtu se předpokládá, že se schopnost obyvatel snášet horko v čase nemění.
          Pro posouzení jediné vlny veder v celé republice by výpočet
          musel použít teploty právě z jejích dnů a údaje také za obyvatele ostatních měst a venkova.{" "}
          <SourceLink id="DOI_10_1038_s44360_026_00209_8">(rozšířená tabulka 2, řádek Prague)</SourceLink>
        </p>

        <h3 id="svet-1991-2018">Města a oblasti ve 43 zemích</h3>
        <p>
          Podobné srovnání udělal tým Any Marie Vicedo-Cabrera pro 732 míst ve 43 zemích
          v letech 1991–2018. Spočítal úmrtí z horka při skutečných teplotách a při teplotách
          ze simulací klimatu bez lidského vlivu. V průměru všech míst připsal lidskému
          oteplování 37,0 % úmrtí z horka v teplé části roku. Mezi zeměmi se podíl pohyboval
          od 20,5 do 76,3 %. Česko ve studii zastupují čtyři místa s daty z let 1994–2015.
          Jejich hodnoty uvádí jen příloha.{" "}
          <SourceLink id="DOI_10_1038_s41558_021_01058_x">(Vicedo-Cabrera a kol., výsledky)</SourceLink>
        </p>
        <p>
          Autoři upozorňují na dvě meze. Chybějí data z velké části Afriky a jižní Asie.
          Výpočet také předpokládá, že lidé byli po celé období na horko stejně citliví.
          <a href="#vyvoj">Pražská desetiletí</a> i <a href="#francie-2003-a-2006">Francie
          po roce 2003</a> přitom ukazují, že se citlivost mění.{" "}
          <SourceLink id="DOI_10_1038_s41558_021_01058_x">(diskuse a meze)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          V teplejším klimatu přibude horkých dnů a ubude mrazivých. Tým Pierra Masselota
          proto pro 854 evropských měst ve 30 zemích spočítal obě strany bilance až do roku
          2099. Zahrnul města nad 50 000 obyvatel a lidi od 20 let. Počítal se stárnutím
          obyvatel a se třemi scénáři emisí. Bez přizpůsobení horku přibylo
          ve všech scénářích úmrtí z horka víc, než kolik ubylo úmrtí z chladu.{" "}
          <SourceLink id="DOI_10_1038_s41591_024_03452_2">(Masselot a kol., abstrakt, výsledky a metody)</SourceLink>
        </p>
        <p>
          Ve scénáři s vysokými emisemi (SSP3-7.0) a bez přizpůsobení horku vychází pro roky
          2095–2099 ročně o 45,4 úmrtí na 100 000 obyvatel víc (95% rozmezí 0,7–106,0).
          Za celé období 2015–2099 jde o 2 345 410 úmrtí navíc (327 603–4 775 853).
          Ve scénáři s nízkými emisemi (SSP1-2.6) vychází 616 798 úmrtí navíc. Rozmezí tu
          ale sahá od úbytku 790 865 po přírůstek 2 411 446. Při nízkých emisích tedy
          výpočet nedává jistotu ani o směru změny.{" "}
          <SourceLink id="DOI_10_1038_s41591_024_03452_2">(souhrnné výsledky)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="vyhled-cesko-podklad">
              <caption>Česká města ve scénáři SSP3-7.0 bez přizpůsobení</caption>
              <thead>
                <tr>
                  <th scope="col">Období</th>
                  <th scope="col">Chlad</th>
                  <th scope="col">Horko</th>
                  <th scope="col">Výsledná změna</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">2050–2054</th><td>−22,6 (−48,2 až −6,3)</td><td>+20,5 (2,0 až 56,6)</td><td>−2,1 (−22,8 až 30,4)</td></tr>
                <tr><th scope="row">2095–2099</th><td>−42,7 (−68,8 až −21,1)</td><td>+74,1 (18,0 až 177,9)</td><td>+31,5 (−22,5 až 126,9)</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="vyhled-cesko-podklad">
            Změna ročního počtu úmrtí na 100 000 obyvatel oproti stavu bez další změny klimatu.
            V závorkách jsou 95% intervaly. Řádek Czechia shrnuje česká města zahrnutá do studie.{" "}
            <SourceLink id="DOI_10_1038_s41591_024_03452_2">(tabulka 1)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V českých městech se v polovině století obě změny zhruba vyrovnávají. Na konci
          století převažuje přírůstek z horka, rozmezí výsledné změny však zahrnuje i nulu.
          V Evropě se výsledek liší podle polohy. Jižní Evropě vychází na konci století
          přírůstek 124,0 úmrtí na 100 000 obyvatel (27,9–220,3), severní Evropě úbytek
          4,9 (od úbytku 34,8 po přírůstek 38,3).{" "}
          <SourceLink id="DOI_10_1038_s41591_024_03452_2">(tabulka 1, regiony)</SourceLink>
        </p>
        <p>
          Autoři zkoušeli také, co by změnilo přizpůsobení. Snížili nárůst rizika nad teplotou
          nejnižší úmrtnosti o 10, 50 a 90 %. Poloviční snížení stačilo k obratu výsledné změny
          ve dvou mírnějších scénářích. Ve scénáři SSP3-7.0 by bylo potřeba snížení o 90 %.
          Jde o obecné výpočty bez konkrétních opatření. Studie nezahrnuje vlhkost vzduchu
          ani venkov a menší města, kde žije asi 60 % obyvatel sledovaných zemí.{" "}
          <SourceLink id="DOI_10_1038_s41591_024_03452_2">(scénáře přizpůsobení a meze)</SourceLink>
        </p>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Za třináct srpnových dnů roku 2015 eviduje Česko 4 351 zemřelých. Vztah k horku
            se ukáže až při srovnání s tím, kolik lidí by pravděpodobně zemřelo ve stejných dnech
            bez vlny veder. Po zohlednění věku, roční doby a dne v týdnu byl denní počet úmrtí
            z přirozených příčin v průměru o 20,4 % vyšší, než vědci očekávali. V roce 1994 byl denní nárůst
            menší, ale vedro trvalo o pět dnů déle a za celou vlnu se úmrtí navíc nasčítalo víc.{" "}
            <SourceLink id="DATA_UZIS_Denni_Umrti">(české denní záznamy)</SourceLink>{" "}
            <SourceLink id="DOI_10_3390_ijerph14121562">(srovnání obou vln)</SourceLink>
          </p>
          <p>
            Vztah mezi horkem a úmrtností našli vědci také v jihoafrických okresech
            a latinskoamerických městech s velmi odlišným klimatem. Jeho velikost závisí na
            tom, vůči jaké teplotě riziko počítáme a koho sledujeme. V Česku se v průběhu
            zkoumaných desetiletí při mimořádném horku rozdíl mezi lidmi ve věku 60–74 let
            a lidmi od 90 let zvětšoval. Celostátní průměr proto sám nevystihuje riziko
            nejstarších obyvatel.{" "}
            <SourceLink id="DOI_10_1016_j_envres_2017_11_001">(Jižní Afrika)</SourceLink>{" "}
            <SourceLink id="DOI_10_1038_s41591_022_01872_6">(Latinská Amerika)</SourceLink>{" "}
            <SourceLink id="DOI_10_1093_ije_dyad141">(české věkové skupiny)</SourceLink>
          </p>
          <p>
            Velikost dopadu není daná jen teplotou. V Česku vychází při stejném horku vyšší
            riziko u žen než u mužů, nejvíc ve věku od 85 let. Ve Francii zemřelo za veder
            roku 2006 asi o 4 400 lidí méně, než odpovídalo zkušenosti z let 1975–2003.
            V Praze naopak riziko po poklesu v 90. letech znovu vzrostlo a v letech
            2010–2019 připadalo na horko 1,75 % úmrtí teplé části roku.{" "}
            <SourceLink id="DOI_10_1007_s00484_023_02507_2">(ženy a muži)</SourceLink>{" "}
            <SourceLink id="DOI_10_1093_ije_dym253">(Francie 2006)</SourceLink>{" "}
            <SourceLink id="DOI_10_1016_j_uclim_2022_101197">(Praha 1982–2019)</SourceLink>
          </p>
          <p>
            Samostatnou otázkou je, o kolik zátěž zvýšilo lidské oteplování. Pro Prahu už
            takové srovnání máme. Ze 62 úmrtí spojených s horkem, která v letech 2000–2025
            připadala v průměru na jedno léto u lidí od 20 let, připisuje model oteplování
            způsobenému člověkem přibližně 39.
            Pražský odhad tak odpovídá na otázku o dlouhodobém průměru v jednom městě.
            K určení lidského podílu na českých úmrtích ze srpna 2015 ještě potřebujeme
            stejné srovnání pro tuto konkrétní vlnu v celé zemi.{" "}
            <SourceLink id="DOI_10_1038_s44360_026_00209_8">(Barnes a kol., rozšířená tabulka 2)</SourceLink>
          </p>
          <p>
            V souboru 732 míst ve 43 zemích připsali vědci lidskému oteplování v průměru
            37 % úmrtí z horka v letech 1991–2018. Pokud se lidé horku nepřizpůsobí, má do
            konce století v evropských městech přibýt úmrtí z horka víc, než ubude úmrtí z chladu.
            Zda k tomu dojde a jak velký rozdíl to bude, závisí na emisích a na přizpůsobení. Pro
            česká města vychází při vysokých emisích a bez přizpůsobení na konci století přírůstek, jeho rozmezí však zahrnuje i nulu.{" "}
            <SourceLink id="DOI_10_1038_s41558_021_01058_x">(podíl oteplování ve světě)</SourceLink>{" "}
            <SourceLink id="DOI_10_1038_s41591_024_03452_2">(výhled pro evropská města)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
