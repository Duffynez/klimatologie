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
              <li><a href="#ceske-kraje">Rozdíly podle věku v Česku</a></li>
              <li><a href="#evropska-leta">Evropská léta 2022–2024</a></li>
              <li><a href="#kanada-a-indie">Britská Kolumbie a Ahmadábád</a></li>
              <li><a href="#afrika-a-amerika">Jižní Afrika a Latinská Amerika</a></li>
              <li><a href="#prehledove-studie">Přehledové studie</a></li>
              <li><a href="#podil-oteplovani">Podíl oteplování v Praze</a></li>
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
          obyvatel s uvedenou věkovou skladbou. Do výsledku vstupuje nejistota v tom, kolik lidí by
          zemřelo i za mírnějšího počasí. Pro tento rozdíl vyšlo 95% rozmezí od 711 do 988.{" "}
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

        <h2 id="ceske-kraje">Rozdíly podle věku v Česku</h2>
        <p>
          Člověk se v horku ochlazuje odpařováním potu. Při pocení ztrácí vodu a snaha těla
          odvést teplo zatěžuje srdce i ledviny. U člověka se srdečním onemocněním může horko
          přispět ke zhoršení nemoci, na kterou pak zemře. Proto vědci sledují také úmrtí
          na nemoci srdce a úmrtí ze všech příčin. Další horký den může zátěž prodloužit.
          V teplejším klimatu může teplotní hranici překročit i den těsně před začátkem
          nebo po konci dřívější vlny.{" "}
          <SourceLink id="WEB_WHO_Heat_and_Health">(Světová zdravotnická organizace)</SourceLink>{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#teplotni-posun">Prodloužení vlny veder</Link>
        </p>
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

        <h2 id="evropska-leta">Evropská léta 2022–2024</h2>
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

        <h2 id="kanada-a-indie">Britská Kolumbie a Ahmadábád</h2>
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

        <h2 id="afrika-a-amerika">Jižní Afrika a Latinská Amerika</h2>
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
          <SourceLink id="DOI_10_1038_s41591_022_01872_6">(Kephart a kol., mapa na obrázku 2)</SourceLink>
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

        <h2 id="podil-oteplovani">Podíl oteplování v Praze</h2>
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
            Samostatnou otázkou je, o kolik zátěž zvýšilo lidské oteplování. Pro Prahu už
            takové srovnání máme. Ze 62 úmrtí spojených s horkem, která v letech 2000–2025
            připadala v průměru na jedno léto u lidí od 20 let, připisuje model oteplování
            způsobenému člověkem přibližně 39.
            Pražský odhad tak odpovídá na otázku o dlouhodobém průměru v jednom městě.
            K určení lidského podílu na českých úmrtích ze srpna 2015 ještě potřebujeme
            stejné srovnání pro tuto konkrétní vlnu v celé zemi.{" "}
            <SourceLink id="DOI_10_1038_s44360_026_00209_8">(Barnes a kol., rozšířená tabulka 2)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
