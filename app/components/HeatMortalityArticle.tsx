import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/umrti-v-horkych-dnech";

const uzis = "DATA_UZIS_Denni_Umrti";
const eurostat = "DATA_Eurostat_Umrti_Tydny";
const chmu = "DATA_CHMU_Denni_Teploty_Profesionalni";
const own = "DATA_Dusledky_Umrti_Horko_2026";
const urban2017 = "DOI_10_3390_ijerph14121562";
const urban2017Data = "DATA_Urban_2017_Vlny_a_umrti";
const janos2023 = "DOI_10_1093_ije_dyad141";
const vesier = "DOI_10_1007_s00484_023_02507_2";
const meade = "DOI_10_1289_EHP13159";
const coroners = "WEB_BC_Coroners_Heat_2021";
const france2003 = "DOI_10_1007_s00420_006_0089_4";
const france2006 = "DOI_10_1093_ije_dym253";
const janos2025 = "DOI_10_1038_s41591_025_03954_7";
const ballester = "DOI_10_1038_s41591_023_02419_z";
const azhar = "DOI_10_1371_journal_pone_0091831";
const scovronick = "DOI_10_1016_j_envres_2017_11_001";
const kephart = "DOI_10_1038_s41591_022_01872_6";
const zhao = "DOI_10_1016_S2542_5196_21_00081_4";
const plans = "DOI_10_1088_1748_9326_ae2775";
const sera = "DOI_10_1097_EDE_0000000000001241";
const prague = "DOI_10_1016_j_uclim_2022_101197";
const bunker = "DOI_10_1016_j_ebiom_2016_02_034";
const dimitrova = "DOI_10_1016_j_envint_2020_106170";
const tobias = "DOI_10_1007_s40572_026_00571_5";
const barnes = "DOI_10_1038_s44360_026_00209_8";
const barnesData = "DOI_10_5281_zenodo_22228326";
const barnes2026 = "DOI_10_1038_s44360_026_00220_z";
const vicedo = "DOI_10_1038_s41558_021_01058_x";
const naz = "DOI_10_1088_2752_5295_aea925";
const masselot = "DOI_10_1038_s41591_024_03452_2";

const strongestWaves = [
  ["22. 7. – 8. 8. 1994", "18", "13,4 %", "120 (100–140)"],
  ["3. – 15. 8. 2015", "13", "20,4 %", "85 (71–99)"],
  ["14. – 21. 7. 2007", "8", "20,9 %", "63 (51–75)"],
  ["26. – 29. 6. 1994", "4", "26,8 %", "55 (46–65)"],
  ["8. – 14. 7. 1995", "7", "14,7 %", "51 (39–64)"],
];

const pragueDecades = [
  ["1982–1989", "15,3 °C", "2,6", "61 (32–89)", "0,90 %"],
  ["1990–1999", "15,7 °C", "4,9", "43 (20–65)", "0,73 %"],
  ["2000–2009", "16,5 °C", "5,1", "53 (29–74)", "1,03 %"],
  ["2010–2019", "16,9 °C", "11,0", "86 (64–107)", "1,75 %"],
];

const definitions = [
  ["Česko, srpen 2015", "Vlna veder: nejméně tři dny s průměrem od 21,2 °C, jednou nad 23,2 °C", "Úmrtí z přirozených příčin v týž den", "Očekávaný počet pro stejný den bez vlny", "+20,4 % denně, celkem 85 na milion (71–99)", urban2017, "Urban a kol. 2017"],
  ["Česko, 1995–2019", "Den teplejší než 99 % dnů sezóny (25,5 °C)", "Všechna úmrtí do 14 dnů", "Teplota s nejnižší úmrtností", "Ženy +25 % (21–30), muži +16 % (11–20)", vesier, "Vésier a Urban 2023"],
  ["Česko, 1987–2019", "Každý den nad 18,1 °C, průměr v kraji", "Všechna úmrtí do 21 dnů", "Teplota s nejnižší úmrtností", "406 úmrtí za rok, z toho 253 (203–304) v mimořádném horku", janos2023, "Janoš a kol. 2023"],
  ["Česko, 2005–2026", "Teplo nad 18,1 °C, průměr týdne", "Všechna úmrtí v týž týden a ve dvou dalších", "Stejný týden téhož roku bez tepla", "840 úmrtí za rok (620–1 055)", own, "vlastní výpočet"],
  ["Praha, 2010–2019", "Den teplejší než 99 % dnů sezóny", "Všechna úmrtí od května do září", "Prostřední teplota desetiletí", "+50 % (33–69)", prague, "Urban a kol. 2022"],
  ["Ahmadábád, květen 2010", "Celý měsíc s mimořádným vedrem", "Všechna úmrtí v městské evidenci", "Průměr května 2009 a 2011", "+43 %, rozmezí studie neuvádí", azhar, "Azhar a kol. 2014"],
  ["Jižní Afrika, 1997–2013", "Den teplejší než 99 % dnů, podle denního maxima", "Všechna úmrtí do 21 dnů", "Teplota s nejnižší úmrtností", "+6 % (3–9)", scovronick, "Scovronick a kol. 2018"],
  ["Latinská Amerika, 2002–2015", "Pět procent nejteplejších dnů", "Všechna úmrtí ve 326 městech", "Oteplení o 1 °C uvnitř tohoto pásma", "+5,7 % (4,6–6,7)", kephart, "Kephart a kol. 2022"],
];

const balance = [
  ["Celé Česko, 1994–2005", "výchozí stav", "20 (10–40)", "800 (590–1 000)", "820 (600–1 030)", naz, "Naz a kol. 2026"],
  ["Celé Česko, 2085–2096", "velmi vysoké emise, obyvatelstvo beze změny", "90 (30–160)", "580 (430–740)", "680 (490–860)", naz, "Naz a kol. 2026"],
  ["Celé Česko, 2085–2096", "velmi vysoké emise, stárnoucí obyvatelstvo", "200 (90–300)", "1 050 (770–1 320)", "1 240 (930–1 560)", naz, "Naz a kol. 2026"],
  ["Česká města, 2050–2054", "vysoké emise, změna způsobená oteplením", "+205 (20–566)", "−226 (−482 až −63)", "−21 (−228 až +304)", masselot, "Masselot a kol. 2025"],
  ["Česká města, 2095–2099", "vysoké emise, změna způsobená oteplením", "+741 (180–1 779)", "−427 (−688 až −211)", "+315 (−225 až +1 269)", masselot, "Masselot a kol. 2025"],
];

type HeatFigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function HeatFigure({ id, file, height, alt, children }: HeatFigureProps) {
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

export function HeatMortalityArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#srpen-v-cesku">Srpen 2015 v Česku</a>
                <ul>
                  <li><a href="#zaznam">Co evidence úmrtí počítá</a></li>
                  <li><a href="#ocekavany-stav">Kolik lidí by zemřelo bez vedra</a></li>
                </ul>
              </li>
              <li>
                <a href="#dve-vlny">Česká vedra od roku 1994</a>
                <ul>
                  <li><a href="#teple-dny">Teplé dny mimo vlny veder</a></li>
                </ul>
              </li>
              <li>
                <a href="#telo-v-horku">Cesta od horkého dne k úmrtí</a>
                <ul>
                  <li><a href="#priciny">Co stojí v úmrtním záznamu</a></li>
                </ul>
              </li>
              <li>
                <a href="#ohrozene-skupiny">Kdo v horku umírá nejčastěji</a>
                <ul>
                  <li><a href="#vek">Věk</a></li>
                  <li><a href="#zeny-a-muzi">Ženy a muži</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropska-leta">Evropa</a>
                <ul>
                  <li><a href="#leta-2022-2024">Léta 2022–2024</a></li>
                </ul>
              </li>
              <li>
                <a href="#svet">Svět mimo Evropu</a>
                <ul>
                  <li><a href="#kanada-a-indie">Ahmadábád a Britská Kolumbie</a></li>
                  <li><a href="#afrika-a-amerika">Jižní Afrika a Latinská Amerika</a></li>
                  <li><a href="#horko-a-chlad">Horko a chlad ve světovém odhadu</a></li>
                </ul>
              </li>
              <li><a href="#velikost">Co rozhoduje o velikosti následku</a></li>
              <li>
                <a href="#ochrana">Co počet úmrtí snižuje</a>
                <ul>
                  <li><a href="#francie-2003-a-2006">Francie v letech 2003 a 2006</a></li>
                  <li><a href="#plany-ochrany">Plány ochrany v evropských městech</a></li>
                  <li><a href="#chlazeni">Chlazené místnosti</a></li>
                </ul>
              </li>
              <li>
                <a href="#vyvoj">Vývoj v Česku</a>
                <ul>
                  <li><a href="#cesko-po-letech">Celá země od roku 1994</a></li>
                  <li><a href="#praha">Praha od roku 1982</a></li>
                </ul>
              </li>
              <li><a href="#prehledove-studie">Přehledové studie a rozdíly výsledků</a></li>
              <li>
                <a href="#podil-oteplovani">Vliv oteplování způsobeného člověkem</a>
                <ul>
                  <li><a href="#praha-2000-2025">Česká města v letech 2000–2026</a></li>
                  <li><a href="#svet-1991-2018">Města a oblasti ve 43 zemích</a></li>
                  <li><a href="#konec-cesty">Kde doložená cesta končí</a></li>
                </ul>
              </li>
              <li>
                <a href="#vyhled">Výhled do konce století</a>
                <ul>
                  <li><a href="#vyhled-horko">Úmrtí z horka</a></li>
                  <li><a href="#chlad-a-horko">Chlad a celková bilance</a></li>
                </ul>
              </li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          Za vlny veder od 3. do 15. srpna 2015 zemřelo v Česku 4 351 lidí. Úmrtí z přirozených příčin bylo
          každý den průměrně o 20,4 % víc, než vědci očekávali pro stejné dny bez vedra. Rozdíl je vidět i v
          prostých součtech. Během dvou kalendářních týdnů, do kterých vlna patří, zemřelo 4 677 lidí,
          zatímco ve stejných týdnech šesti okolních let to bylo průměrně 3
          826. <SourceLink id={uzis}>(ÚZIS, denní počty)</SourceLink> <SourceLink id={urban2017}>(Urban a
          kol. 2017)</SourceLink> <SourceLink id={eurostat}>(Eurostat, týdenní počty)</SourceLink>
        </p>
        <p>
          Horko v Česku podle dostupných výpočtů předčasně ukončí život několika stům lidí za běžné léto. V
          nejteplejších létech, ke kterým patří také roky 2024 a 2026, vychází v našem výpočtu přes tisíc
          úmrtí. O jejich počtu rozhoduje hlavně to, kolik tepla se nasčítá během jedné vlny a jak staří a
          nemocní lidé mu čelí. Nejvyšší riziko mají ženy od 85 let. V evropských městech klesl následek po
          zavedení plánů ochrany asi o čtvrtinu. Od roku 2005 úmrtí z horka v Česku přibylo, především
          proto, že přibylo horka. V českých městech výpočet připisuje asi tři pětiny těchto úmrtí oteplení,
          které způsobil člověk. <SourceLink id={janos2023}>(Janoš a kol.
          2023)</SourceLink> <SourceLink id={own}>(vlastní
          výpočet)</SourceLink> <SourceLink id={vesier}>(Vésier a Urban
          2023)</SourceLink> <SourceLink id={plans}>(Urban a kol.
          2025)</SourceLink> <SourceLink id={barnes}>(Barnes a kol. 2026)</SourceLink>
        </p>
        <p>
          Výklad začíná srpnem 2015 a jeho místem mezi ostatními českými vedry. Potom vysvětlí, jak horko k
          úmrtí vede, koho ohrožuje nejvíc a co počet úmrtí zvětšuje nebo zmenšuje. Závěrečné oddíly sledují
          vývoj v čase, podíl oteplování a výhled do konce století.
        </p>

        <h2 id="srpen-v-cesku">Srpen 2015 v Česku</h2>
        <p>
          Nejvíc lidí zemřelo v pátek 14. srpna, kdy vedro trvalo už dvanáctý den. Evidence uvádí 385 úmrtí.
          Dva dny po konci vlny jich bylo 243. Čtrnáct stanic Českého hydrometeorologického ústavu (ČHMÚ)
          mělo během vlny průměrnou denní teplotu 26,0 °C. Započítává se do ní den i noc, proto je nižší než
          odpolední maxima, která známe z předpovědí. <SourceLink id={uzis}>(ÚZIS, denní
          počty)</SourceLink> <SourceLink id={chmu}>(ČHMÚ, denní
          teploty)</SourceLink> <SourceLink id={own}>(vlastní průměr stanic)</SourceLink>
        </p>
        <p>
          Začátek a konec vlny určuje teplota, nikoli počet úmrtí. Vlnou veder v tomto článku rozumíme
          nejméně tři dny za sebou, kdy průměrná denní teplota českých stanic dosáhne 21,2 °C a alespoň
          jednou překročí 23,2 °C. Nižší hranici překonalo v letech 1994–2015 jen asi pět procent dnů.
          Pravidlo zavedl tým Aleše Urbana z Ústavu fyziky atmosféry. Jiná pravidla
          porovnává <Link href="/pozorovani/vlny-veder/#hranice-a-trvani">článek o vlnách veder</Link>. V
          grafu si všimněte, kdy počet úmrtí začal růst a jak rychle po ochlazení
          klesl. <SourceLink id={urban2017}>(Urban a kol. 2017, oddíl 2)</SourceLink>
        </p>
        <HeatFigure id="graf-srpen-2015" file="srpen-2015" height={464} alt="Dva grafy pod sebou pro 1. až 31. srpen 2015. Průměrná denní teplota se od 3. do 15. srpna držela nad hranicí 21,2 °C a vystoupila až na 28,4 °C. Denní počet zemřelých vzrostl z 256 dne 3. srpna na 385 dne 14. srpna a 17. srpna klesl na 243.">
          <b>Teplota a úmrtí v srpnu 2015.</b> Nahoře průměrná denní teplota čtrnácti stanic ve stupních
          Celsia. Její osa začíná na 10 °C. Dole počet všech zemřelých v Česku za den, osa začíná na nule.
          Barevný pruh a tmavé sloupce označují třináct dnů vlny. Obojí jsou záznamy, nikoli odhady.
          Zdroje: <SourceLink id={uzis}>(ÚZIS, denní počty)</SourceLink> <SourceLink id={chmu}>(ČHMÚ, denní
          teploty, CC BY 4.0)</SourceLink>{" "}
          <a className="text-link" href={media + "/srpen-2015.csv"} download>denní počty
          (CSV)</a>, <a className="text-link" href={media + "/srpen-2015.py"} download>postup jejich součtu
          (Python)</a>, <a className="text-link" href={media + "/teploty-denni.csv"} download>denní teploty
          (CSV)</a>.
        </HeatFigure>
        <p>
          Úmrtí přibývalo se zpožděním několika dnů. Teplota přešla hranici už 3. srpna, výrazně víc lidí
          ale začalo umírat až 7. srpna. Po ochlazení se počet vrátil k obvyklým hodnotám během dvou dnů.
          Samotný průběh ovšem ještě neříká, kolik lidí by zemřelo i bez vedra. K tomu potřebujeme vědět, co
          evidence obsahuje a jaký počet byl v té době běžný. <SourceLink id={uzis}>(ÚZIS, denní
          počty)</SourceLink>
        </p>

        <h3 id="zaznam">Co evidence úmrtí počítá</h3>
        <p>
          Každý zemřelý je v součtu právě jednou, pod dnem svého úmrtí. Denní počty zveřejňuje Ústav
          zdravotnických informací a statistiky (ÚZIS) podle pohlaví, věku a příčiny. Číslo 4 351 zahrnuje
          všechny příčiny včetně nehod. Soubor neobsahuje jména ani bydliště a u žádného člověka neříká, zda
          by žil déle, kdyby bylo chladněji. <SourceLink id={uzis}>(ÚZIS, popis dat)</SourceLink>
        </p>
        <p>
          Součet za vlnu si můžete ověřit dvěma cestami. V souboru ÚZIS vyberte ve
          sloupci <code>datum</code> dny 2015-08-03 až 2015-08-15 a sečtěte sloupec <code>zem_celkem</code>.
          Vyjde 4 351. Druhou cestu nabízí Eurostat, který vydává počty po týdnech. Týdny 32 a 33 roku 2015
          začínají pondělím 3. srpna, končí nedělí 16. srpna a mají 2 156 a 2 521 zemřelých, dohromady 4
          677. Když k součtu z ÚZIS přidáte neděli s 326 úmrtími, dostanete totéž
          číslo. <SourceLink id={uzis}>(ÚZIS, soubor CSV)</SourceLink> <SourceLink id={eurostat}>(Eurostat,
          demo_r_mwk_05)</SourceLink>
        </p>

        <h3 id="ocekavany-stav">Kolik lidí by zemřelo bez vedra</h3>
        <p>
          Bez vedra by v těchto dvou týdnech zemřelo asi o osm set lidí méně. Nejjednodušší odhad dává
          průměr stejných týdnů v letech 2012–2014 a 2016–2018, tedy 3 826 úmrtí. V jednotlivých letech se
          počet pohyboval mezi 3 755 a 4 041. Srovnání má slabinu, protože i některé z těchto let bylo v
          srpnu horké, nejvíc rok 2018. <SourceLink id={eurostat}>(Eurostat, týdenní
          počty)</SourceLink> <SourceLink id={own}>(vlastní součty)</SourceLink>
        </p>
        <p>
          Přesnější odhad proto vliv tepla od ostatních vlivů oddělí. Vzali jsme týdenní počty zemřelých z
          teplé části let 2005–2026 a pro každý týden spočítali, kolik úmrtí odpovídá danému roku a roční
          době, kdyby teplota nepřekročila 18,1 °C. Při této průměrné denní teplotě umírá podle studie
          krajských záznamů v Česku lidí nejméně. Pro oba srpnové týdny vychází bez horka dohromady 3 844
          úmrtí, o 833 méně než ve skutečnosti. <SourceLink id={own}>(vlastní
          výpočet)</SourceLink> <SourceLink id={janos2023}>(Janoš a kol. 2023, teplota nejnižší
          úmrtnosti)</SourceLink>
        </p>
        <HeatFigure id="graf-leto-2015" file="leto-2015" height={376} alt="Sloupce týdenních počtů zemřelých v Česku v létě 2015. Ve dvou týdnech od 3. srpna zemřelo 2 156 a 2 521 lidí. Odhad bez horka je pro tyto týdny 1 917 a 1 927. Nad odhadem jsou i týdny od 29. června, 6. července a 20. července.">
          <b>Zemřelí v létě 2015 po týdnech.</b> Sloupce jsou evidované počty, svislá osa začíná na nule.
          Vodorovná čárka ukazuje odhad pro týž týden bez horka a úsečka jeho 95% interval, tedy rozmezí,
          které vyjadřuje statistickou nepřesnost odhadu. Porovnávejte výšku sloupce s čárkou.
          Zdroje: <SourceLink id={eurostat}>(Eurostat, týdenní
          počty)</SourceLink> <SourceLink id={own}>(vlastní odhad, CC BY 4.0)</SourceLink>{" "}
          <a className="text-link" href={media + "/umrti-tydny.csv"} download>týdenní počty (CSV)</a>.
        </HeatFigure>
        <p>
          Srpnová vlna přišla do léta, které už mělo dvě vlny za sebou. V grafu vyčnívají první dva týdny od
          29. června a týden od 20. července. Naopak chladné týdny od 15. června a od 17. srpna leží pod
          odhadem. Graf tak ukazuje i důvod, proč nestačí porovnat srpen s červencem téhož
          roku. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          K podobné velikosti došel jiným postupem denní výpočet Urbanova týmu. Autoři vybrali úmrtí z
          přirozených příčin, takže nehody do něj nevstupují. Očekávaný počet pro každý den odvodili z
          dlouhodobého vývoje úmrtnosti, roční doby a dne v týdnu. Za třináct dnů vlny jim vyšlo 847 úmrtí
          navíc na deset milionů obyvatel, v přepočtu 85 na milion (95% interval 71–99). Interval vyjadřuje
          náhodné kolísání počtu zemřelých. Nejistotu samotného očekávaného počtu
          nezahrnuje. <SourceLink id={urban2017}>(Urban a kol. 2017, oddíl 2.5 a tabulka 2)</SourceLink>
        </p>

        <h2 id="dve-vlny">Česká vedra od roku 1994</h2>
        <p>
          Srpen 2015 je druhý nejhorší ze 49 českých vln veder let 1994–2015. Víc úmrtí navíc připadlo jen
          na přelom července a srpna 1994. Tehdejší vedro bylo slabší, trvalo ale osmnáct dnů, o pět déle
          než v roce 2015. Pořadí podle celkového počtu a podle průměrného dne se proto liší, jak ukazuje
          tabulka. Obě období lze porovnat, protože autoři všechny roky přepočetli na stejně velké
          obyvatelstvo se stejnou věkovou skladbou. <SourceLink id={urban2017Data}>(Urban a kol. 2017,
          tabulky S1 a S2)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="ceske-vlny-podklad">
              <caption>Pět českých vln veder s největším následkem, 1994–2015</caption>
              <thead>
                <tr>
                  <th scope="col">Vlna veder</th>
                  <th scope="col">Dny</th>
                  <th scope="col">Průměrný denní nárůst</th>
                  <th scope="col">Úmrtí navíc na milion</th>
                </tr>
              </thead>
              <tbody>
                {strongestWaves.map(([wave, days, daily, total]) => (
                  <tr key={wave}><th scope="row">{wave}</th><td>{days}</td><td>{daily}</td><td>{total}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="ceske-vlny-podklad">
            Úmrtí z přirozených příčin nad očekávaný počet, celé Česko. Třetí sloupec průměruje denní
            rozdíly v procentech, čtvrtý sčítá celou vlnu na milion obyvatel standardizované populace. V
            závorkách 95% intervaly. Původní údaje na deset milionů obyvatel jsme vydělili
            deseti. <SourceLink id={urban2017Data}>(tabulky S1 a S2)</SourceLink>{" "}
            <a className="text-link" href={media + "/vlny.csv"} download>všech 49 vln (CSV)</a>
          </figcaption>
        </figure>
        <p>
          Srpnová vlna byla výjimečná i proti průměru. Běžná česká vlna veder zvedla denní počet úmrtí o
          10,7 %, tedy asi o polovinu méně než srpen 2015. U 40 vln ležel celý interval přírůstku nad nulou.
          U zbylých devíti, které trvaly jen tři nebo čtyři dny, nešel následek od náhodného kolísání
          odlišit. <SourceLink id={urban2017Data}>(Urban a kol. 2017, tabulka
          S2)</SourceLink> <SourceLink id={own}>(vlastní průměr)</SourceLink>
        </p>
        <p>
          Část lidí by zemřela o několik dnů nebo týdnů později i bez vedra. Po vlně proto na čas umírá méně
          lidí než obvykle a celkový přírůstek se zmenší. Když autoři sledovali 23 dnů kolem srpnové vlny
          včetně tohoto poklesu, vyšlo 68 úmrtí navíc na milion (51–86) místo 85. Většina přírůstku tedy
          zůstala. O kolik si vedro zkrátilo život konkrétního člověka, z denních součtů
          nezjistíme. <SourceLink id={urban2017Data}>(tabulka S3)</SourceLink>
        </p>
        <h3 id="teple-dny">Teplé dny mimo vlny veder</h3>
        <p>
          Úmrtí přibývá i ve dnech, které pravidlo pro vlnu veder nesplní. Tým Tomáše Janoše porovnal denní
          počty zemřelých s teplotou ve všech čtrnácti krajích v letech 1987–2019. Mimořádně horkým dnům,
          kterých jsou v každém kraji asi dvě a půl procenta, připsal 253 úmrtí za rok (203–304). Dalších
          153 (123–183) připadlo na dny jen teplé, s průměrem nad 18,1 °C. Teplé dny jsou mírnější, je jich
          ale mnohem víc. Součet za vlny veder proto celý následek horka
          podceňuje. <SourceLink id={janos2023}>(Janoš a kol. 2023, tabulka 2)</SourceLink>
        </p>

        <h2 id="telo-v-horku">Cesta od horkého dne k úmrtí</h2>
        <p>
          Horko nejčastěji zabíjí tím, že přetíží už oslabené srdce, plíce nebo jiný orgán. Tělo si
          potřebuje udržet stálou vnitřní teplotu. V teple proto posílá víc krve do kůže a potí se. Srdce
          musí pracovat rychleji a s potem odchází voda. Zdravý člověk to krátkou dobu zvládne. Komu orgány
          fungují na hranici svých možností, tomu taková zátěž trvající několik dnů může přivodit smrtelné
          zhoršení nemoci. <SourceLink id={meade}>(Meade a kol. 2024, úvod a výsledky)</SourceLink>
        </p>
        <p>
          Zátěž roste i lidem, kteří v horku jen sedí. Šestnáct starších lidí strávilo v pokusu osm hodin v
          místnosti s teplotou 36 °C a jindy v místnosti s 22 °C. V horku měli na konci tělesnou teplotu o
          0,9 °C vyšší (0,8–1,1 °C). Srdce jim bilo rychleji a krevní tlak klesl. Účastníci přitom neměli
          chronické nemoci, které citlivost na horko zvyšují. U nemocných lze čekat silnější odezvu, pokus
          ji ale neměřil. <SourceLink id={meade}>(Meade a kol. 2024, tabulky 3 a 5)</SourceLink>
        </p>
        <p>
          Rozhoduje teplota místa, kde člověk skutečně je, a tím bývá nejčastěji byt. Při vedru v kanadské
          Britské Kolumbii v roce 2021 zemřelo uvnitř obydlí 98 % obětí, u kterých koroneři potvrdili vliv
          horka. Ve Francii v srpnu 2003 stouplo úmrtí doma o 74 % a v domovech pro seniory o 91 %, v
          nemocnicích jen o 45 %. Venkovní teploměr proto riziko vystihuje jen
          nepřímo. <SourceLink id={coroners}>(koroneři Britské Kolumbie
          2022)</SourceLink> <SourceLink id={france2003}>(Fouillet a kol. 2006, tabulka 2)</SourceLink>
        </p>
        <HeatFigure id="schema-cesta" file="cesta" height={614} alt="Schéma. Několik horkých dnů za sebou ohřeje byty a domy. Tělo se brání pocením a větším průtokem krve kůží. Když obrana nestačí, nastane úpal nebo dehydratace a úmrtí se zapíše jako horko. Když obrana vyčerpá nemocný orgán, zapíše se jako příčina nemoc.">
          <b>Jak horké dny vedou k úmrtí.</b> Šipky ukazují pořadí kroků. Oranžové rámečky popisují děj v
          těle, zelené to, co se objeví v evidenci. Údaje o tělesné teplotě a tepu pocházejí z pokusu se
          šestnácti lidmi ve věku 66 až 78 let. <SourceLink id={meade}>(Meade a kol.
          2024)</SourceLink> Rozdělení příčin vychází z Francie v roce
          2003. <SourceLink id={france2003}>(Fouillet a kol. 2006)</SourceLink>
        </HeatFigure>
        <h3 id="priciny">Co stojí v úmrtním záznamu</h3>
        <p>
          Většinu úmrtí způsobených horkem evidence příčin jako horko neoznačí. Ve Francii přibylo v srpnu
          2003 za dvacet dnů 14 729 úmrtí. Dehydrataci, úpal nebo přehřátí uváděly záznamy jen u 3 306 z
          nich, tedy asi u pětiny. Skoro stejně velký přírůstek, 3 004 úmrtí, připadl na nemoci srdce a cév.
          Úmrtí na nemoci dýchacích cest se téměř zdvojnásobila. Proto studie v tomto článku pracují se
          všemi úmrtími nebo se všemi přirozenými příčinami a hledají rozdíl proti obvyklému
          počtu. <SourceLink id={france2003}>(Fouillet a kol. 2006, tabulka 3)</SourceLink>
        </p>
        <p>
          Úmrtí následuje rychle. V našem výpočtu připadá celý český nárůst na týž týden, ve kterém bylo
          horko. Následující týden už žádný další nepřináší a o týden později umírá lidí o něco méně, což
          odpovídá úmrtím, která vedro jen uspíšilo. Také v Jižní Africe byl vliv horka nejsilnější hned po
          horkém dni. Ochrana tedy musí začít ještě před vedrem nebo v jeho prvních
          dnech. <SourceLink id={own}>(vlastní výpočet, koeficienty
          modelu)</SourceLink> <SourceLink id={scovronick}>(Scovronick a kol. 2018, obrázek 2)</SourceLink>
        </p>

        <h2 id="ohrozene-skupiny">Kdo v horku umírá nejčastěji</h2>
        <h3 id="vek">Věk</h3>
        <p>
          Riziko prudce roste zhruba od pětasedmdesáti let. Chloé Vésier a Aleš Urban porovnali dny s
          průměrnou teplotou 25,5 °C, tedy teplejší než 99 % dnů od května do září, se dny, kdy lidí umíralo
          nejméně. Ve věku 75 až 84 let vycházelo v horku riziko úmrtí asi o čtvrtinu vyšší u obou pohlaví.
          U lidí do 64 let to byla přibližně desetina a u žen této skupiny interval zahrnoval i nulu. Přes
          tři čtvrtiny všech úmrtí, která autoři horku připsali, tvořili lidé od 75
          let. <SourceLink id={vesier}>(Vésier a Urban 2023, tabulka 1)</SourceLink>
        </p>
        <HeatFigure id="graf-skupiny" file="skupiny" height={430} alt="Zvýšení rizika úmrtí v horkém dni podle věku a pohlaví. Do 64 let ženy 8 % a muži 11 %, 65 až 74 let ženy 9 % a muži 11 %, 75 až 84 let ženy 26 % a muži 25 %, od 85 let ženy 42 % a muži 18 %.">
          <b>Riziko podle věku a pohlaví.</b> Vodorovná osa udává, o kolik procent je riziko úmrtí v den s
          průměrem 25,5 °C vyšší než při teplotě s nejnižší úmrtností. Plná kolečka patří ženám, prázdná
          mužům. Úsečky jsou 95% intervaly spolehlivosti. Kde se překrývají, nelze rozdíl mezi skupinami
          pokládat za prokázaný. Česko, květen až září 1995–2019. <SourceLink id={vesier}>(Vésier a Urban
          2023, CC BY 4.0)</SourceLink>
        </HeatFigure>
        <p>
          Rozdíl mezi mladšími a nejstaršími seniory se během desetiletí zvětšil. Lidé ve věku 60 až 74 let
          snášeli stejně mimořádnou teplotu v novějších letech lépe než dřív. U lidí od 90 let riziko naopak
          vzrostlo. Celostátní průměr tento protichůdný vývoj zakrývá. <SourceLink id={janos2023}>(Janoš a
          kol. 2023, obrázek 3)</SourceLink>
        </p>

        <h3 id="zeny-a-muzi">Ženy a muži</h3>
        <p>
          Za 25 let připsal výpočet horku 4 762 úmrtí českých žen a 3 002 úmrtí mužů. Příčina rozdílu leží
          téměř celá v nejvyšším věku. Mladší ženy a muži mají v grafu podobné hodnoty, od 85 let ale stoupá
          riziko u žen o 42 % a u mužů o 18 %. Žen se navíc tak vysokého věku dožívá víc, takže se vyšší
          riziko násobí větším počtem lidí. <SourceLink id={vesier}>(Vésier a Urban 2023, výsledky podle
          pohlaví a věku)</SourceLink>
        </p>
        <p>
          Část rozdílu může souviset s osamělostí. Mezi zemřelými od 85 let nežilo v manželství 96 % žen,
          ale jen 59 % mužů. Nejvyšší riziko podle rodinného stavu měly rozvedené ženy, v horku o 40 % vyšší
          (25–56), zatímco u vdaných šlo o 12 % (4–22). Úmrtní záznam ovšem uvádí jen rodinný stav, nikoli
          to, s kým člověk bydlel. Vysvětlení osamělostí proto autoři předkládají jako
          možnost. <SourceLink id={vesier}>(Vésier a Urban 2023, diskuse)</SourceLink>
        </p>
        <p>
          Stejný obraz vidíme v prostých součtech ze srpna 2015. Ve dvou týdnech vlny zemřelo 1 014 žen od
          85 let, zatímco ve stejných týdnech šesti okolních let průměrně 753, tedy o 35 % víc. U mužů do 64
          let činil rozdíl 9 %. Tyto počty pocházejí ze stejné národní evidence jako česká studie,
          nezávislým potvrzením proto nejsou. Tím je Francie, kde v srpnu 2003 přibylo úmrtí žen od 45 let
          víc než úmrtí stejně starých mužů. <SourceLink id={eurostat}>(Eurostat, týdenní
          počty)</SourceLink> <SourceLink id={own}>(vlastní
          součty)</SourceLink> <SourceLink id={france2003}>(Fouillet a kol. 2006)</SourceLink>
        </p>

        <h2 id="evropska-leta">Evropa</h2>
        <h3 id="leta-2022-2024">Léta 2022–2024</h3>
        <p>
          V přepočtu na obyvatele umírá v horku nejvíc lidí na jihu a jihovýchodě Evropy. V Řecku připadlo v
          létě 2024 na horko 574 úmrtí na milion obyvatel (428–699), v Česku 50. Český interval je široký a
          zahrnuje i nulu (−1 až 95), mimo jiné proto, že vztah k teplotě autoři určili jen z pěti let
          2015–2019. Že horko v Česku skutečně zabíjí, dokládají delší české záznamy z předchozích oddílů.
          Střední odhad pro Česko je podobný jako pro Polsko a nižší než pro Rakousko nebo
          Maďarsko. <SourceLink id={janos2025}>(Janoš a kol. 2025, tabulka 1)</SourceLink>
        </p>
        <HeatFigure id="graf-evropa" file="evropa" height={534} alt="Úmrtí připsaná horku na milion obyvatel v létě 2024: Řecko 574, Bulharsko 530, Itálie 323, Rumunsko 259, Maďarsko 150, Španělsko 140, Rakousko 116, Slovensko 96, Německo 74, Česko 50, Polsko 48, Francie 37, Švédsko 3. Ve Španělsku a ve Francii byly hodnoty v létě 2022 vyšší.">
          <b>Srovnání evropských zemí.</b> Vodorovná osa udává odhad úmrtí připsaných horku na milion
          obyvatel od června do září. Plné kolečko patří létu 2024 a úsečka je jeho 95% interval. Prázdné
          kolečko ukazuje střední odhad pro léto 2022. Porovnávejte zároveň polohu zemí a rozdíl mezi oběma
          léty. <SourceLink id={janos2025}>(Janoš a kol. 2025, CC BY 4.0)</SourceLink>
        </HeatFigure>
        <p>
          Pořadí zemí se mění podle toho, kam vedra v daném roce přijdou. Španělsko a Francie měly v roce
          2022 asi dvakrát tolik úmrtí než o dva roky později, Řecko naopak méně než polovinu. Celá
          sledovaná část Evropy se tolik neměnila. Autoři pro ni odhadli 67 873 úmrtí v létě 2022, 50 798 v
          roce 2023 a 62 775 v roce 2024 a intervaly všech tří let se překrývají. Jedno klidné léto v Česku
          tedy neznamená, že následek v Evropě slábne. <SourceLink id={janos2025}>(Janoš a kol. 2025,
          tabulka 1)</SourceLink>
        </p>
        <p>
          Velká část úmrtí se nahromadí v několika málo týdnech. V jediném týdnu od 18. do 24. července 2022
          odhadla starší práce pro 35 zemí 11 637 úmrtí (7 639–15 970). Obě studie sledují zčásti stejné
          obyvatele, takže nejde o dva nezávislé doklady. Pro zdravotnictví z toho plyne, že rozhodující
          zátěž přichází naráz. Co přinášejí vedra ambulancím,
          popisuje <Link href="/dusledky/vedra-a-zdravi/">článek o
          pohotovostech</Link>. <SourceLink id={ballester}>(Ballester a kol. 2023, obrázek 2)</SourceLink>
        </p>

        <h2 id="svet">Svět mimo Evropu</h2>
        <h3 id="kanada-a-indie">Ahmadábád a Britská Kolumbie</h3>
        <p>
          Úmrtí přibývá i tam, kde jsou lidé na horko zvyklí. V indickém Ahmadábádu zemřelo v květnu 2010
          podle městské evidence 4 462 lidí. V květnu 2009 a 2011 to bylo průměrně 3 118, rozdíl tedy činí
          43 %. Srovnání se dvěma roky zachycuje jen malou část běžných výkyvů. Autoři také upozorňují, že v
          evidenci mohou chybět úmrtí doma a úmrtí lidí bez domova, takže skutečný počet mohl být
          vyšší. <SourceLink id={azhar}>(Azhar a kol. 2014, výsledky a obrázek 2)</SourceLink>
        </p>
        <p>
          Dva způsoby počítání dávají různě úplný obraz. V Britské Kolumbii prošli koroneři záznamy o
          jednotlivých zemřelých a vliv horka na přelomu června a července 2021 potvrdili u 619 z nich.
          Takové číslo popisuje prokázané případy. Neobsahuje úmrtí, u kterých si vlivu horka nikdo nevšiml.
          Srovnání s obvyklým počtem, jaké známe z Česka nebo z Ahmadábádu, je zahrne, konkrétní oběti ale
          určit neumí. <SourceLink id={coroners}>(koroneři Britské Kolumbie 2022)</SourceLink>
        </p>
        <h3 id="afrika-a-amerika">Jižní Afrika a Latinská Amerika</h3>
        <p>
          Vztah mezi horkem a úmrtností se potvrdil i na jižní polokouli. V 52 jihoafrických okresech bylo
          riziko úmrtí v den teplejší než 99 % ostatních vyšší o 6 % (3–9). Je to méně než v Česku. Studie
          ovšem pracovala s odpoledními maximy, takže stejně vzácný den znamená v obou zemích jiné počasí. K
          závěru, že jsou tamní obyvatelé odolnější, toto srovnání
          nestačí. <SourceLink id={scovronick}>(Scovronick a kol. 2018, obrázek 1)</SourceLink>
        </p>
        <p>
          Podobně teplá města se přitom mohou lišit. Ve 326 městech Latinské Ameriky rostlo v nejteplejších
          dnech riziko s každým dalším stupněm průměrně o 5,7 % (4,6–6,7). V některých vysoko položených
          andských městech se ale skoro neměnilo, zatímco na pobřeží Mexika stoupalo strmě. Jeden světový
          přepočet stupňů na úmrtí tedy neexistuje. Pro každé místo je potřeba vlastní
          záznam. <SourceLink id={kephart}>(Kephart a kol. 2022, obrázek 3)</SourceLink>
        </p>
        <h3 id="horko-a-chlad">Horko a chlad ve světovém odhadu</h3>
        <p>
          S chladem je dosud spojeno mnohem víc úmrtí než s horkem. Světový odhad pro roky 2000–2019 připsal
          chladu 8,52 % všech úmrtí a horku 0,91 % (0,56–1,36). Započítává ovšem každý den chladnější než
          teplota s nejnižší úmrtností, tedy i mírné podzimní dny. Pro oblasti bez denních záznamů,
          například velkou část Afriky, jde o odhad z modelu. Rozdíl mezi chladem a horkem se během
          sledovaných let zmenšil, k čemuž se vrátíme u <a href="#konec-cesty">vlivu
          oteplování</a>. <SourceLink id={zhao}>(Zhao a kol. 2021, souhrn výsledků)</SourceLink>
        </p>

        <h2 id="velikost">Co rozhoduje o velikosti následku</h2>
        <p>
          Následek vlny veder nejlépe předpoví teplo nasčítané za všechny její dny. U každé ze 49 českých
          vln jsme sečetli, o kolik stupňů její dny překročily hranici 21,2 °C. Tento součet vysvětlil 62 %
          rozdílů v počtu úmrtí navíc. Samotná délka vlny jich vysvětlila 59 %. Nejhorší jsou proto vlny,
          které jsou zároveň dlouhé a silné, tedy léta 1994 a 2015 v pravé části
          grafu. <SourceLink id={own}>(vlastní výpočet z dat
          ČHMÚ)</SourceLink> <SourceLink id={urban2017Data}>(úmrtí podle Urbana a kol. 2017)</SourceLink>
        </p>
        <HeatFigure id="graf-vlny" file="vlny" height={414} alt="Bodový graf 49 českých vln veder. Čím víc tepla se za vlnu nasčítá, tím víc úmrtí navíc. Srpen 2015 má 63 stupňů a 85 úmrtí na milion, přelom července a srpna 1994 má 55 stupňů a 120 úmrtí, červenec 2007 má 28 stupňů a 63 úmrtí.">
          <b>Teplo vlny a úmrtí navíc.</b> Každý bod je jedna česká vlna veder z let 1994–2015. Vodorovná
          osa sčítá stupně nad 21,2 °C za všechny její dny, svislá udává úmrtí navíc na milion obyvatel.
          Úsečky jsou 95% intervaly, přerušovaná přímka ukazuje průměrný vztah. Body nad přímkou patří
          vlnám, které měly větší následek, než odpovídá jejich
          teplu. <SourceLink id={urban2017Data}>(úmrtí: Urban a kol. 2017, CC BY
          4.0)</SourceLink> <SourceLink id={chmu}>(teploty: ČHMÚ, CC BY 4.0)</SourceLink>
        </HeatFigure>
        <p>
          První vedro v roce škodí víc než pozdější stejně silné. První vlna v sezóně zvedla denní úmrtnost
          průměrně o 13,1 %, další vlny téhož roku o 8,9 %. Ukazuje to i dvojice skoro stejně teplých vln.
          Červencová vlna v roce 2007 byla první po mírném začátku léta a měla 63 úmrtí navíc na milion. V
          červenci 2010 už předcházely dvě jiné a stejné teplo přineslo 47. Autoři to vysvětlují tím, že si
          tělo i chování lidí na horko zvyknou a že nejzranitelnější lidé zemřeli už za dřívější
          vlny. <SourceLink id={own}>(vlastní průměry z tabulky
          S2)</SourceLink> <SourceLink id={urban2017}>(Urban a kol. 2017, diskuse)</SourceLink>
        </p>
        <p>
          Stejné teplo má větší následek tam, kde žije víc zranitelných lidí. Z předchozích oddílů plyne, že
          k nim patří lidé od 75 let, nemocní a pravděpodobně i osamělí. Rozhoduje také, zda se dokážou
          ochladit. Tyto podmínky se na rozdíl od počasí dají měnit, a proto lze jejich účinek
          změřit. <SourceLink id={vesier}>(Vésier a Urban
          2023)</SourceLink> <SourceLink id={france2003}>(Fouillet a kol. 2006)</SourceLink>
        </p>

        <h2 id="ochrana">Co počet úmrtí snižuje</h2>
        <h3 id="francie-2003-a-2006">Francie v letech 2003 a 2006</h3>
        <p>
          Po roce 2003 umíralo ve Francii při vedru mnohem méně lidí, než odpovídalo dřívější zkušenosti.
          Země v roce 2004 zavedla národní plán. Při výstraze obce navštěvují osamělé a ohrožené lidi, o
          kterých si předem vedou přehled, a domovy pro seniory s nemocnicemi mají chlazené místnosti a
          krizový postup. Při vlně z července 2006 mělo podle vztahu mezi teplotou a úmrtností v letech
          1975–2003 přibýt 6 452 úmrtí. Skutečně jich přibylo 2 065, tedy asi
          třetina. <SourceLink id={france2006}>(Fouillet a kol. 2008, úvod a výsledky)</SourceLink>
        </p>
        <HeatFigure id="graf-francie" file="francie-2006" height={362} alt="Dva sloupce. Podle úmrtnosti v letech 1975 až 2003 se ve Francii v červenci 2006 čekalo 6 452 úmrtí navíc, skutečně jich bylo 2 065.">
          <b>Vypočtená a skutečná úmrtí navíc ve Francii.</b> Šrafovaný sloupec je výpočet, plný sloupec
          přírůstek odhadnutý z evidovaných úmrtí mezi 11. a 28. červencem 2006. Osa začíná na nule a úsečky
          jsou 95% intervaly. <SourceLink id={france2006}>(Fouillet a kol. 2008)</SourceLink>
        </HeatFigure>
        <p>
          Celý rozdíl ale nelze přičíst plánu. Po katastrofě s téměř patnácti tisíci mrtvými si lidé
          uvědomovali nebezpečí horka víc než dřív a mohli se chránit i bez pomoci úřadů. Stejný model navíc
          úmrtnost v klidnějších létech 2004 a 2005 nadhodnocoval o 2 až 8 %. Autoři proto mluví o společném
          vlivu informovanosti, prevence a varování. <SourceLink id={france2006}>(Fouillet a kol. 2008,
          diskuse)</SourceLink>
        </p>
        <h3 id="plany-ochrany">Plány ochrany v evropských městech</h3>
        <p>
          Zavedení plánů snížilo podíl úmrtí připsaných horku průměrně o 25,2 % (19,8–31,9). Vychází to ze
          srovnání 102 evropských míst ve 14 zemích v letech 1990–2019. Autoři odhadli, jak by se riziko
          vyvíjelo bez plánu, a odečetli od toho skutečnost. Odlišili tak účinek plánu od dlouhodobého
          trendu, kterým se riziko měnilo i jinde. Po vynechání léta 2003 klesl účinek na 15,2 % (4,1–23,7),
          nezmizel však. <SourceLink id={plans}>(Urban a kol. 2025, tabulka 1)</SourceLink>
        </p>
        <HeatFigure id="graf-plany" file="plany" height={404} alt="Změna podílu úmrtí připsaných horku po zavedení plánu: Švýcarsko −39,4 %, Nizozemsko −37,7 %, Česko −29,8 %, Polsko −28,6 %, Francie −25,2 %, Německo −20,6 %, Španělsko −15,3 %, Itálie −11,6 %, průměr 14 zemí −25,2 %.">
          <b>Účinek plánů ochrany před horkem.</b> Vodorovná osa ukazuje, o kolik procent se zmenšil podíl
          úmrtí připsaných horku proti výpočtu bez plánu. Čím víc vlevo bod leží, tím větší pokles. Úsečky
          jsou 95% intervaly. Zahrnutá jsou jen města. <SourceLink id={plans}>(Urban a kol. 2025, CC BY
          4.0)</SourceLink>
        </HeatFigure>
        <p>
          Pro česká města vychází pokles o 29,8 % (20,6–42,5). Toto číslo je třeba číst opatrně. Výpočet
          přebírá část informace z ostatních měst východní Evropy a český plán patřil v hodnocení odborníků
          k nejslabším, protože varování ČHMÚ nenavazovalo na žádná další opatření. Studie zároveň nenašla
          průkazný rozdíl mezi podrobnějšími a jednoduššími plány. Co přesně v plánu pomáhá, tedy zatím
          nevíme. <SourceLink id={plans}>(Urban a kol. 2025, oddíly 3 a 4)</SourceLink>
        </p>
        <h3 id="chlazeni">Chlazené místnosti</h3>
        <p>
          Nejpříměji chrání pobyt v chladu. V kanadském pokusu se po osmi hodinách při 26 °C tělesná teplota
          starších lidí téměř nezměnila, vzrostla o 0,2 °C (0,0–0,3). Při 31 °C už to bylo o 0,7 °C.
          Kritická hranice tedy ležela mezi teplotou běžnou v chlazené místnosti a teplotou nechlazeného
          bytu za vedra. Pokus měřil zátěž těla u šestnácti lidí, nikoli
          úmrtí. <SourceLink id={meade}>(Meade a kol. 2024, obrázek 2)</SourceLink>
        </p>
        <p>
          Klimatizace vysvětluje jen menší část poklesu úmrtí z horka. Ve městech Spojených států klesl
          podíl těchto úmrtí z 1,70 % v roce 1975 na 0,53 % v roce 2004. Domácností s klimatizací mezitím
          výrazně přibylo, rozdílům v jejím rozšíření však autoři připsali asi šestinu poklesu. Podobný
          podíl vyšel v Kanadě, Japonsku a Španělsku. Větší část tedy připadá na jiné způsoby přizpůsobení,
          které studie neoddělila. <SourceLink id={sera}>(Sera a kol. 2020, výsledky)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v Česku</h2>
        <h3 id="cesko-po-letech">Celá země od roku 1994</h3>
        <p>
          Od roku 2005 úmrtí z horka v Česku přibylo. V letech 2005–2015 jim náš výpočet připisuje průměrně
          734 úmrtí ročně, v letech 2016–2026 už 947. Přepočteno na milion obyvatel roste odhad asi o 20
          úmrtí za desetiletí (2–38). Pro starší období máme jen součty za vlny veder. Podle nich se první a
          druhá polovina let 1994–2015 nelišila, protože mimořádný rok 2015 vyvážil stejně mimořádný rok
          1994. <SourceLink id={own}>(vlastní výpočet)</SourceLink> <SourceLink id={urban2017Data}>(Urban a
          kol. 2017, tabulka S2)</SourceLink>
        </p>
        <HeatFigure id="graf-vyvoj" file="vyvoj" height={520} alt="Dva sloupcové grafy. Během vln veder bylo v roce 1994 198 úmrtí navíc na milion obyvatel a v roce 2015 152, v ostatních letech do roku 2015 nejvýš 80. Vlastní odhad za všechny teplé dny je nejvyšší v letech 2015 se 138, 2024 se 127 a 2026 se 125 úmrtími na milion.">
          <b>Úmrtí z horka po letech.</b> Nahoře úmrtí navíc během vln veder podle Urbanova týmu, sečtená za
          rok. Dole náš odhad ze všech teplých dnů, proto šrafovaně a s 95% intervalem. Obojí na milion
          obyvatel. Oba grafy počítají jiný výběr dnů, porovnávejte tedy roky uvnitř jednoho grafu, nikoli
          výšku sloupců mezi grafy. V letech 2005–2015 spolu oba průběhy těsně souvisejí, korelace je
          0,93. <SourceLink id={urban2017Data}>(Urban a kol. 2017, CC BY
          4.0)</SourceLink> <SourceLink id={own}>(vlastní odhad)</SourceLink>{" "}
          <a className="text-link" href={media + "/odhad-po-letech.csv"} download>odhad po letech (CSV)</a>.
        </HeatFigure>
        <p>
          Nejtěžším rokem zůstává 2015 s odhadem 1 454 úmrtí (1 113–1 786). Následují roky 2024 a 2026, oba
          s necelými 1 400 úmrtími. Intervaly se překrývají a při jiném nastavení výpočtu si tyto tři roky
          místa vymění, takže jejich vzájemné pořadí jisté není. Údaje za poslední roky jsou navíc
          předběžné. Při všech zkoušených nastaveních ale patří roky 2015 a 2026 mezi tři
          nejtěžší. <SourceLink id={own}>(vlastní výpočet, oddíl
          citlivost)</SourceLink> <SourceLink id={eurostat}>(Eurostat, předběžná data)</SourceLink>
        </p>
        <p>
          Růst způsobilo hlavně přibývající teplo. Mezi oběma jedenáctiletími se zátěž, tedy součet stupňů
          nad 18,1 °C, zvětšila o čtvrtinu. Počet úmrtí, který by v týchž týdnech odpovídal létu bez horka,
          vzrostl jen o 3 %. Lidí od 85 let přitom mezi roky 2005 a 2025 přibylo na více než dvojnásobek.
          Stárnutí země se v součtu téměř neprojevilo, protože zároveň musela klesat úmrtnost lidí stejného
          věku. Změnou evidence růst vysvětlit nejde, protože vycházíme z počtu všech zemřelých, nikoli z
          hlášených případů horka. <SourceLink id={own}>(vlastní
          výpočet)</SourceLink> <SourceLink id={eurostat}>(Eurostat, úmrtí a obyvatelstvo)</SourceLink>
        </p>
        <p>
          Lepší ochrana se v českém součtu zatím spolehlivě neprojevila. Týden průměrně o sedm stupňů
          teplejší než 18,1 °C zvyšoval v prvním období riziko úmrtí asi o 21 %, v druhém o 16 %. Zmenšil se
          však i pokles, který po horku následuje. Když sečteme všechny tři týdny, rozdíl mezi obdobími
          zmizí v nejistotě. Výpočet proto neumí říct, zda lidé horko opravdu přečkávají lépe, nebo zda jen
          umírají později. <SourceLink id={own}>(vlastní výpočet, změna odezvy)</SourceLink>
        </p>
        <h3 id="praha">Praha od roku 1982</h3>
        <p>
          V Praze úmrtí z horka nejdřív ubylo a potom znovu přibylo. V 90. letech střední odhad klesl,
          přestože dnů ve vlnách veder bylo skoro dvakrát víc než v předchozím desetiletí. V letech
          2010–2019 se počet těchto dnů opět zdvojnásobil a úmrtí připsaných horku bylo nejvíc za celé
          období. Intervaly jednotlivých desetiletí se ovšem částečně
          překrývají. <SourceLink id={prague}>(Urban a kol. 2022, tabulky 1 a 2)</SourceLink>
        </p>
        <HeatFigure id="graf-praha" file="praha" height={350} alt="Úmrtí připsaná horku v Praze za sezónu: 61 v letech 1982 až 1989, 43 v letech 1990 až 1999, 53 v letech 2000 až 2009 a 86 v letech 2010 až 2019. Dnů ve vlnách veder bylo ročně 2,6, 4,9, 5,1 a 11.">
          <b>Praha po desetiletích.</b> Šrafované sloupce jsou odhady úmrtí připsaných horku za jednu sezónu
          od května do září, úsečky jejich 95% intervaly. Osa začíná na nule. Pod obdobím je průměrný počet
          dnů ve vlnách veder za rok. <SourceLink id={prague}>(Urban a kol. 2022)</SourceLink>
        </HeatFigure>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="praha-desetileti-podklad">
              <caption>Teplá část roku v Praze po desetiletích</caption>
              <thead>
                <tr>
                  <th scope="col">Období</th>
                  <th scope="col">Průměrná teplota</th>
                  <th scope="col">Dny ve vlnách veder za rok</th>
                  <th scope="col">Úmrtí připsaná horku za sezónu</th>
                  <th scope="col">Podíl na všech úmrtích</th>
                </tr>
              </thead>
              <tbody>
                {pragueDecades.map(([period, temperature, days, deaths, share]) => (
                  <tr key={period}><th scope="row">{period}</th><td>{temperature}</td><td>{days}</td><td>{deaths}</td><td>{share}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="praha-desetileti-podklad">
            Květen až září, teplota ze stanice Praha-Ruzyně. V závorkách 95% intervaly. Podíl se počítá ze
            všech úmrtí v teplé části roku. <SourceLink id={prague}>(tabulky 1 a 2)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V posledním desetiletí se zvýšilo i riziko při stejně výjimečném horku. V den teplejší než 99 %
          dnů sezóny bylo v letech 2010–2019 vyšší o 50 % (33–69), v dřívějších desetiletích o 19 až 24 %.
          Rozdíl leží na hranici statistické průkaznosti. Jako možné příčiny autoři uvádějí delší a silnější
          vedra, stárnutí obyvatel a chybějící návaznost varování na zdravotní péči. Údaje o věku zemřelých
          ale před rokem 1994 neměli, takže vliv stárnutí ověřit nemohli. <SourceLink id={prague}>(Urban a
          kol. 2022, tabulka 3 a diskuse)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie a rozdíly výsledků</h2>
        <p>
          Souhrny prací z různých zemí potvrzují směr vztahu, velikost ale udávají různě. U lidí od 65 let
          shromáždil systematický přehled Aditi Bunker a kolegů 25 prací o úmrtnosti. Na každý stupeň v
          teplém počasí v nich vycházelo riziko úmrtí na nemoci srdce a cév průměrně o 3,44 % vyšší
          (3,10–3,78). Interval vyjadřuje nejistotu společného průměru. Jednotlivé studie se mezi sebou liší
          víc, protože začínají počítat od jiné teploty a sledují jiný počet
          dnů. <SourceLink id={bunker}>(Bunker a kol. 2016)</SourceLink>
        </p>
        <p>
          Pro část světa se společná velikost dosud určit nedá. Přehled z jižní Asie vybral 27 prací o
          teplotě a úmrtnosti a jen pět z nich šlo spojit do jednoho výpočtu. Riziko při vysokých teplotách
          rostlo, studie vln veder se však lišily výběrem srovnávacích dnů a velké oblasti nepokrývaly
          vůbec. Přehled zahrnuje i práci z Ahmadábádu, není tedy jejím nezávislým
          potvrzením. <SourceLink id={dimitrova}>(Dimitrova a kol. 2021)</SourceLink>
        </p>
        <p>
          Největší rozdíly vytváří volba stavu, se kterým horko srovnáváme. Aurelio Tobías a jeho kolegové
          to po rozboru 41 prací ukázali na španělském létě 2022. Vůči teplotě s nejnižší úmrtností, 20 °C,
          připsali mimořádně horkým dnům 11 662 úmrtí. Když počítali jen to, co přidalo oteplení nad 26,6
          °C, zbylo 3 220. Oba výsledky jsou správné, každý ale odpovídá na jinou otázku. Následující
          tabulka proto u hlavních prací uvádí i to, s čím srovnávají. <SourceLink id={tobias}>(Tobías a
          kol. 2026, tabulka 4)</SourceLink>
        </p>
        <figure className="method-data-output">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="definice-podklad">
              <caption>Co jednotlivé výsledky znamenají</caption>
              <thead>
                <tr>
                  <th scope="col">Místo a období</th>
                  <th scope="col">Co je horko</th>
                  <th scope="col">Sledovaný následek</th>
                  <th scope="col">S čím se srovnává</th>
                  <th scope="col">Výsledek</th>
                  <th scope="col">Zdroj</th>
                </tr>
              </thead>
              <tbody>
                {definitions.map(([place, heat, outcome, comparison, result, id, label]) => (
                  <tr key={place}><th scope="row">{place}</th><td>{heat}</td><td>{outcome}</td><td>{comparison}</td><td>{result}</td><td><SourceLink id={id}>{label}</SourceLink></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="definice-podklad">
            Procenta vyjadřují zvýšení proti stavu ve čtvrtém sloupci. V závorkách 95% intervaly. České
            studie čerpají ze stejné národní evidence úmrtí, jejich shoda tedy potvrzuje postup, nikoli
            nezávislá data.
          </figcaption>
        </figure>
        <p>
          V Česku se výpočty celoročního následku liší asi dvojnásobně. Janošův tým připsal horku průměrně
          406 úmrtí za rok, náš výpočet 840. Část rozdílu vysvětlují roky, protože naše období zahrnuje víc
          horkých lét. Větší část zřejmě plyne z postupu. Náš výpočet pracuje s týdny a teplu připíše vše,
          co s ním v létě kolísá. Janošův sleduje jednotlivé dny a odečítá i úmrtí, která by přišla během
          tří týdnů. Rozhodl by výpočet z denních dat pro stejné roky, který by obě metody použil vedle
          sebe. <SourceLink id={janos2023}>(Janoš a kol. 2023)</SourceLink> <SourceLink id={own}>(vlastní
          výpočet)</SourceLink>
        </p>
        <p>
          Pro odpověď tohoto článku z toho plynou dvě věci. Směr vztahu, vyšší riziko starých lidí a
          mimořádnost let 1994 a 2015 vycházejí shodně ve všech českých pracích. Přesný počet úmrtí za rok
          naproti tomu závisí na postupu. Mluvíme proto o několika stech úmrtí za běžné léto a naše vlastní
          čísla používáme hlavně k porovnání jednotlivých let. <SourceLink id={urban2017}>(Urban a kol.
          2017)</SourceLink> <SourceLink id={vesier}>(Vésier a Urban 2023)</SourceLink>
        </p>

        <h2 id="podil-oteplovani">Vliv oteplování způsobeného člověkem</h2>
        <h3 id="praha-2000-2025">Česká města v letech 2000–2026</h3>
        <p>
          Asi tři pětiny úmrtí z horka v českých městech by bez oteplení způsobeného člověkem nenastaly.
          Vychází to z výpočtu týmu Clair Barnes pro stovky evropských měst. V letech 2000–2025 připadlo na
          českou část souboru průměrně 193 úmrtí za léto (118–288). Oteplení z nich studie připsala 119
          (70–175), tedy 63 %. Pro samotnou Prahu vychází stejný podíl. Údaje se týkají lidí od 20 let a
          měsíců června až srpna. <SourceLink id={barnes}>(Barnes a kol. 2026, tabulka 2 a rozšířená tabulka
          2)</SourceLink>
        </p>
        <p>
          Podíl vznikl srovnáním dvou klimat. Vedra přicházela i před průmyslovou revolucí, proto autoři
          potřebovali vědět, jak teplé by byly tytéž letní dny bez lidského vlivu. Z měření a klimatických
          modelů odhadli, o kolik člověk místní teplotu zvýšil, a tento rozdíl od skutečných teplot
          odečetli. Pro obě teploty pak spočítali úmrtí stejným postupem, se stejným počtem obyvatel a
          stejnou citlivostí na horko. Rozdíl mezi výsledky tak připadá jen na změnu
          teploty. <SourceLink id={barnes}>(Barnes a kol. 2026,
          metody)</SourceLink> <SourceLink id={barnesData}>(data a výpočty autorů)</SourceLink>
        </p>
        <HeatFigure id="graf-podil" file="podil-oteplovani" height={412} alt="Úmrtí připsaná horku ve skutečném klimatu a v klimatu bez člověkem způsobeného oteplení. Praha v letech 2000 až 2025: 62 a 23 za léto. Česká města ve stejných letech: 193 a 74. Česká města v létě 2026: 701 a 276.">
          <b>Skutečné klima a klima bez vlivu člověka.</b> Plný sloupec je odhad úmrtí z horka za jedno léto
          při skutečných teplotách, úsečka jeho 95% interval. Šrafovaný sloupec ukazuje, kolik by zbylo bez
          člověkem způsobeného oteplení. Spočítali jsme jej jako rozdíl obou středních odhadů, proto nemá
          vlastní interval. Lidé od 20 let, červen až srpen. <SourceLink id={barnes}>(Barnes a kol. 2026,
          léta 2000–2025, CC BY 4.0)</SourceLink> <SourceLink id={barnes2026}>(Barnes a kol. 2026, léto
          2026, CC BY 4.0)</SourceLink>
        </HeatFigure>
        <p>
          V mimořádně horkém létě 2026 byl počet těchto úmrtí víc než trojnásobný. Pro česká města vychází
          701 úmrtí (472–896) a oteplení odpovídá 425 z nich (276–569). Bez lidského vlivu by tyto letní dny
          byly podle autorů v průměru o 2,8 °C chladnější. Podíl 62 % se od dlouhodobého průměru skoro
          neliší. V horkém létě totiž roste jak část, která by nastala i bez oteplení, tak část připsaná
          člověku. <SourceLink id={barnes2026}>(Barnes a kol. 2026, tabulka 1 a rozšířená tabulka
          1)</SourceLink>
        </p>
        <h3 id="svet-1991-2018">Města a oblasti ve 43 zemích</h3>
        <p>
          Starší celosvětový výpočet dospěl k podílu menšímu. Pro stovky míst ve 43 zemích připsal v letech
          1991–2018 lidskému oteplování průměrně 37 % úmrtí z horka, v jednotlivých zemích 20,5 až 76,3 %.
          Česko v něm zastupují čtyři místa, jejichž hodnoty uvádí jen příloha. Nižší číslo se dá čekat,
          protože studie končí rokem 2018 a oteplení od té doby pokračovalo. V evropských městech stoupl
          vypočtený podíl z 39 % v roce 2000 na 68 % v roce 2025. <SourceLink id={vicedo}>(Vicedo-Cabrera a
          kol. 2021)</SourceLink> <SourceLink id={barnes}>(Barnes a kol. 2026, rozšířená tabulka
          1)</SourceLink>
        </p>
        <h3 id="konec-cesty">Kde doložená cesta končí</h3>
        <p>
          Pro celé Česko ani pro srpen 2015 podíl oteplování na úmrtích vyčíslený není. Známe jej pro
          teplotu a pro úmrtí v osmnácti větších městech. Pro venkov a menší města chybí stejný výpočet s
          místními teplotami a místní úmrtností. Pro jednu vlnu by bylo potřeba dosadit teploty právě jejích
          dnů. Srpen 2015 proto v tomto článku dokládá, co takové vedro způsobí, nikoli to, kolik z jeho
          obětí připadá na změnu klimatu. <SourceLink id={barnes2026}>(Barnes a kol. 2026, rozšířená tabulka
          1)</SourceLink>
        </p>
        <p>
          Teplejší zimy naopak část úmrtí ubírají. Ve světovém odhadu klesl mezi roky 2000–2003 a 2016–2019
          podíl úmrtí spojených s chladem o 0,51 procentního bodu, u horka vzrostl o 0,21 bodu. Studie
          sledovala vývoj v čase a lidský vliv v něm neoddělila. Pro Česko výpočet, který by určil, kolika
          zimním úmrtím oteplení způsobené člověkem zabránilo, neznáme. Celou bilanci tak zatím popisují jen
          výhledy do budoucna. <SourceLink id={zhao}>(Zhao a kol. 2021, vývoj 2000–2019)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <h3 id="vyhled-horko">Úmrtí z horka</h3>
        <p>
          Do konce století vychází v Česku úmrtí z horka několikanásobně víc než kolem přelomu tisíciletí.
          Tým Falak Naz spojil krajské záznamy o úmrtích s deseti regionálními klimatickými modely. Použil
          dva průběhy budoucích emisí, střední (RCP4.5) a velmi vysoké (RCP8.5). Výchozím stavem jsou roky
          1994–2005 s 20 úmrtími na milion obyvatel za rok. Kdyby obyvatel ani jejich věku nepřibylo,
          stouplo by toto číslo na konci století na 50 při středních a na 90 při velmi vysokých
          emisích. <SourceLink id={naz}>(Naz a kol. 2026, tabulka 1)</SourceLink>{" "}
          Proč s oteplením přibývá horkých dnů za sebou, vysvětluje{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#teplotni-posun">článek o mechanismech vln veder</Link>. O kolik se mohou vlny
          veder prodloužit, rozebírá projekce{" "}
          <Link href="/projekce/delka-vln-veder/">Jak dlouho mohou trvat vlny veder v Evropě?</Link>{" "}
          Četnost mimořádně horkých dnů počítá projekce{" "}
          <Link href="/projekce/cetnost-mimoradne-horkych-dnu/">Jak často se vrátí vedro, které dříve přicházelo jednou za deset let?</Link>
        </p>
        <HeatFigure id="graf-vyhled" file="vyhled" height={552} alt="Úmrtí připsaná horku v Česku na milion obyvatel za rok. Výchozí období 1994 až 2005 má 20. Při středních emisích vychází pro roky 2085 až 2096 bez změny obyvatelstva 50 a se stárnutím 100. Při velmi vysokých emisích 90 a 200.">
          <b>Výhled pro Česko.</b> Svislá osa udává úmrtí připsaná horku na milion obyvatel za rok. Všechny
          body jsou výpočty, čtvereček platí pro výchozí období. Prázdná kolečka předpokládají dnešní počet
          a věk obyvatel, plná jejich stárnutí. Úsečky jsou 95% intervaly, které zahrnují nejistotu vztahu
          mezi teplotou a úmrtností i rozdíly deseti modelů. Přizpůsobení se nepředpokládá. Původní údaje na
          100 000 obyvatel jsme vynásobili deseti. <SourceLink id={naz}>(Naz a kol. 2026, CC BY
          4.0)</SourceLink>
        </HeatFigure>
        <p>
          Stárnutí obyvatelstva toto číslo ještě zhruba zdvojnásobí. Při středních emisích by na konci
          století připadlo na horko 100 úmrtí na milion (40–160), při velmi vysokých 200 (90–300). Do
          poloviny století se oba průběhy emisí skoro neliší, rozhoduje zatím stárnutí. Později přidává
          velký rozdíl i oteplování. Autoři přitom počítají s tím, že lidé budou na horko stejně citliví
          jako dnes. Lepší ochrana by čísla snížila, o kolik, tento výpočet
          neříká. <SourceLink id={naz}>(Naz a kol. 2026, tabulka 1 a oddíl 4)</SourceLink>
        </p>
        <h3 id="chlad-a-horko">Chlad a celková bilance</h3>
        <p>
          V českých městech se přírůstek úmrtí z horka a úbytek úmrtí z chladu v polovině století zhruba
          vyrovnají. Na jeho konci při vysokých emisích převažuje horko, interval výsledku však zahrnuje i
          nulu. Samotné oteplení počet úmrtí spojených s chladem v Česku snižuje. Ve stárnoucí zemi jich
          přesto přibývá, protože chladem trpí nejvíc staří lidé. Tabulka srovnává dvě studie na společném
          základu jednoho milionu obyvatel. První uvádí celkové hodnoty, druhá jen změnu, kterou způsobí
          oteplení. <SourceLink id={naz}>(Naz a kol. 2026, tabulky 1 a
          2)</SourceLink> <SourceLink id={masselot}>(Masselot a kol. 2025, tabulka 1)</SourceLink>
        </p>
        <figure className="method-data-output">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="vyhled-cesko-podklad">
              <caption>Úmrtí z horka a z chladu na milion obyvatel za rok, bez přizpůsobení</caption>
              <thead>
                <tr>
                  <th scope="col">Území a období</th>
                  <th scope="col">Předpoklad</th>
                  <th scope="col">Horko</th>
                  <th scope="col">Chlad</th>
                  <th scope="col">Dohromady</th>
                  <th scope="col">Zdroj</th>
                </tr>
              </thead>
              <tbody>
                {balance.map(([place, assumption, heat, cold, net, id, label]) => (
                  <tr key={place + assumption}><th scope="row">{place}</th><td>{assumption}</td><td>{heat}</td><td>{cold}</td><td>{net}</td><td><SourceLink id={id}>{label}</SourceLink></td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="vyhled-cesko-podklad">
            V závorkách 95% intervaly. První studie zahrnuje celou zemi a velmi vysoké emise označuje
            RCP8.5. Druhá zahrnuje města nad 50 000 obyvatel a lidi od 20 let, vysoké emise označuje
            SSP3-7.0 a hodnoty jsou změnou proti stavu bez dalšího oteplování. Původní údaje na 100 000
            obyvatel jsme vynásobili deseti. Součty se mohou lišit zaokrouhlením.
          </figcaption>
        </figure>
        <p>
          Obě práce se shodují na růstu úmrtí z horka, v jeho velikosti se ale několikanásobně liší. Pro
          česká města vychází na konci století o 741 úmrtí na milion víc (180–1 779), pro celou zemi při
          velmi vysokých emisích nejvýš 200. Městská studie používá jiný scénář emisí i vývoje obyvatelstva
          a jinak odhaduje riziko při teplotách, které v Česku dosud nenastaly. Která se blíží skutečnosti
          víc, z dnešních dat určit nejde. Spolehlivější je proto směr a pořadí scénářů než konkrétní
          počet. <SourceLink id={masselot}>(Masselot a kol. 2025)</SourceLink> <SourceLink id={naz}>(Naz a
          kol. 2026)</SourceLink>
        </p>
        <p>
          Přizpůsobení by muselo být při vysokých emisích velmi silné. Městská studie vyzkoušela, co by se
          stalo, kdyby riziko z horka kleslo o desetinu, o polovinu a o devět desetin. Poloviční snížení
          stačilo k tomu, aby v Evropě při nízkých a středních emisích ubylo víc úmrtí z chladu, než přibylo
          z horka. Při vysokých emisích by k tomu bylo potřeba snížení o 90 %. Pro srovnání, plány ochrany
          dosud přinesly pokles asi o čtvrtinu. <SourceLink id={masselot}>(Masselot a kol. 2025, scénáře
          přizpůsobení)</SourceLink> <SourceLink id={plans}>(Urban a kol. 2025)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Počty zemřelých jsou v Česku úplné a dva samostatně zveřejňované soubory se u srpna 2015 přesně
          shodují. Nejistý je počet úmrtí, který by nastal bez horka, protože jej nikdo nemůže změřit. Podle
          zvoleného postupu proto vychází roční následek mezi čtyřmi sty a necelým tisícem úmrtí. Vývoj od
          roku 2005 závisí na jediném způsobu výpočtu a na krátkém období. Podíl oteplování stojí na
          předpokladu, že se citlivost lidí na horko neměnila, a pro venkov není znám vůbec.
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <b>Evidence úmrtí.</b> Součty podle dne a týdne patří k nejúplnějším zdravotním údajům. Týdenní
            údaje za poslední roky označuje Eurostat jako předběžné a může je opravit. Příčiny úmrtí jsou
            méně spolehlivé, proto se o ně hlavní výsledky neopírají. <SourceLink id={eurostat}>(Eurostat,
            demo_r_mwk_05)</SourceLink>
          </p>
          <p>
            <b>Teplota.</b> Průměr čtrnácti stanic zastupuje celou zemi, ale neměří teplotu v bytech ani
            rozdíly mezi městem a okolím. Ověřili jsme jej proti hodnotám Urbanova týmu z dvanácti stanic.
            Hranice nejteplejších pěti procent dnů vyšla 21,3 °C místo 21,2 °C a průměr srpnové vlny shodně
            26,0 °C. <SourceLink id={own}>(vlastní kontrola)</SourceLink> <SourceLink id={urban2017}>(Urban
            a kol. 2017)</SourceLink>
          </p>
          <p>
            <b>Vlastní odhad.</b> Týdenní počet úmrtí vysvětlujeme rokem, průběhem léta, který se může v
            každém roce lišit, a teplem v témže a ve dvou předchozích týdnech. Práh 18,1 °C jsme převzali z
            jiné studie, abychom jej nevybírali podle výsledku. Při prahu 17 a 20 °C, delším období nebo
            strmějším růstu rizika vychází průměr mezi 638 a 950 úmrtími za rok. Interval 620–1 055 tyto
            volby nezahrnuje. Teplo může v letních týdnech souviset i s dalšími vlivy, například s ozonem, a
            výpočet je neoddělí. Léta 2020 a 2021 mohla ovlivnit epidemie
            covidu-19. <SourceLink id={own}>(vlastní výpočet, oddíl citlivost)</SourceLink>
          </p>
          <p>
            <b>Překryv studií.</b> Všechny české práce používají stejnou národní evidenci. Janošova studie,
            Vésier s Urbanem i náš výpočet proto nejsou nezávislá měření. Nezávislou oporu dávají Francie,
            Jižní Afrika a Latinská Amerika s vlastními záznamy. Obě evropské práce o létech 2022–2024
            sdílejí velkou část dat. <SourceLink id={janos2025}>(Janoš a kol.
            2025)</SourceLink> <SourceLink id={ballester}>(Ballester a kol. 2023)</SourceLink>
          </p>
          <p>
            <b>Ochrana.</b> Plány nebyly zaváděny náhodně. Země je přijímaly po velkých vedrech, kdy se
            zároveň měnilo chování lidí i péče. Autoři odečetli společný trend celé oblasti, místní souběžné
            změny ale vyloučit nemohli. České číslo je odvozené z několika měst a z modelu společného pro
            východní Evropu. <SourceLink id={plans}>(Urban a kol. 2025, oddíl 4.4)</SourceLink>
          </p>
          <p>
            <b>Podíl člověka.</b> Interval 46 až 76 % pro česká města zahrnuje nejistotu vlivu na teplotu i
            nejistotu křivky rizika. Autoři předpokládali, že obyvatelé reagují na horko po celou dobu
            stejně a že by v chladnějším světě reagovali také tak. Kdyby lidé byli v chladnějším klimatu na
            horko méně zvyklí, byl by podíl oteplování menší. <SourceLink id={barnes}>(Barnes a kol. 2026,
            metody a diskuse)</SourceLink>
          </p>
          <p>
            <b>Výhled.</b> Vypočtené intervaly nezahrnují přizpůsobení, budoucí zdravotní péči ani teploty
            mimo dosavadní zkušenost. Scénář velmi vysokých emisí ukazuje horní část možného vývoje, nikoli
            předpověď. <SourceLink id={naz}>(Naz a kol. 2026, oddíl 4)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Během třinácti horkých dnů v srpnu 2015 zemřelo v Česku 4 351 lidí. Ve dvou týdnech, do kterých
            vlna patří, to bylo asi o osm set lidí víc, než odpovídalo létu bez horka, a denní počet úmrtí z
            přirozených příčin převyšoval očekávání o 20,4 %. Ze 49 českých vln veder let 1994–2015 měla
            větší následek jen osmnáctidenní vlna v roce 1994. <SourceLink id={uzis}>(ÚZIS, denní
            počty)</SourceLink> <SourceLink id={own}>(vlastní
            výpočet)</SourceLink> <SourceLink id={urban2017}>(Urban a kol. 2017)</SourceLink>
          </p>
          <p>
            Horko většinou zhorší nemoc, kterou člověk už má, a v úmrtním záznamu se samo neobjeví. Velikost
            následku určuje hlavně teplo nasčítané za celou vlnu a zranitelnost lidí. První vedro v roce
            škodí víc než další. V Česku je nejvyšší riziko u žen od 85 let, při průměrné denní teplotě 25,5
            °C o 42 % vyšší než v době, kdy lidí umírá nejméně. <SourceLink id={france2003}>(Fouillet a kol.
            2006)</SourceLink> <SourceLink id={vesier}>(Vésier a Urban 2023)</SourceLink>
          </p>
          <p>
            Stejný směr mají výsledky z Francie, Indie, Jižní Afriky i Latinské Ameriky. V přepočtu na
            obyvatele umírá v Evropě v horku nejvíc lidí v Řecku a Bulharsku, Česko patří k zemím s nižšími
            hodnotami. Počet úmrtí za rok se podle postupu liší. Pro Česko vychází od asi čtyř set do
            necelého tisíce. <SourceLink id={janos2025}>(Janoš a kol.
            2025)</SourceLink> <SourceLink id={janos2023}>(Janoš a kol.
            2023)</SourceLink> <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Následek lze zmenšit. Plány ochrany snížily podíl úmrtí z horka v evropských městech průměrně o
            25,2 %. Česko mělo v době, kterou studie sledovala, jen varování bez navazující pomoci. Mezi
            lety 2005–2015 a 2016–2026 v Česku úmrtí z horka přibylo, hlavně proto, že o čtvrtinu vzrostlo
            množství letního tepla. <SourceLink id={plans}>(Urban a kol.
            2025)</SourceLink> <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            V českých městech výpočet připisuje oteplení způsobenému člověkem 63 % úmrtí z horka v letech
            2000–2025. Pro celou zemi ani pro samotný srpen 2015 takový výpočet není. Bez lepší ochrany
            vychází na konci století při středních emisích asi 100 a při velmi vysokých 200 úmrtí z horka na
            milion obyvatel za rok, proti 20 kolem přelomu tisíciletí. Skutečný počet bude záviset na
            emisích, na stárnutí obyvatel a na tom, zda se ohroženým lidem dostane chladu a
            pomoci. <SourceLink id={barnes}>(Barnes a kol. 2026)</SourceLink> <SourceLink id={naz}>(Naz a
            kol. 2026)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
