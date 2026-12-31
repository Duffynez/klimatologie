import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/vedra-a-zdravi";

const own = "DATA_Dusledky_Vedra_Pohotovosti_2026";
const chmu = "DATA_CHMU_Denni_Maxima";
const zzs = "DOC_ZZSMSK_Rekord_Cerven_2026";
const ct24 = "WEB_CT24_Zachranky_Cerven_2026";
const denik = "WEB_Denik_MSK_Kolapsy_Cerven_2026";
const polar = "WEB_POLAR_Kolapsy_Cerven_2026";
const irozhlas = "WEB_iROZHLAS_Kolapsy_Cerven_2026";
const ministry = "WEB_MZCR_Vedra_Urgentni_Prijmy_2026";
const uzis = "DATA_UZIS_Urgentni_Prijmy_2025";
const vzp2024 = "WEB_VZP_Ucinky_Horka_2024";
const vzp2025 = "WEB_VZP_Ucinky_Horka_2025";
const vzp2026 = "WEB_VZP_Ucinky_Horka_2026";
const oecd = "DOI_10_1787_9119ebd1_en";
const janos = "DOI_10_1093_ije_dyaf051";
const niosh = "WEB_NIOSH_Heat_Related_Illnesses";
const crandall = "DOI_10_1113_jphysiol_2007_143057";
const wilson = "DOI_10_1152_ajpregu_00712_2005";
const bates = "DOI_10_1186_1745_6673_3_4";
const chapman = "DOI_10_1152_japplphysiol_00787_2019";
const verona = "DOI_10_1371_journal_pone_0141054";
const veronaData = "DOI_10_1371_journal_pone_0141054_s002";
const palma = "DOI_10_1007_s00420_024_02082_y";
const france = "DOI_10_1186_1472_6947_9_14";
const franceDiagnoses = "WEB_SPF_Falola_Urgences_2023";
const london = "DOI_10_3390_ijerph17061957";
const seattle = "DOI_10_1002_emp2_13098";
const seattleData = "DATA_Wettstein_2024_Seattle_Supplement";
const seattleTemperature = "DATA_NOAA_Seattle_Tacoma_TMAX_2021_06";
const cdc = "DOI_10_15585_mmwr_mm7029e1";
const linden = "DOI_10_1371_journal_pone_0214242";
const lindenData = "DOI_10_7910_DVN_QHPZOX";
const singapore = "DOI_10_1177_20101058241232182";
const chile = "WEB_MINSAL_Chile_Urgencias_Calor_2026";
const seoul = "DOI_10_3346_jkms_2016_31_5_750";
const canada = "DOI_10_1093_pch_pxaa096";
const usChildren = "DOI_10_1289_EHP8083";
const sanDiego = "DOI_10_2105_AJPH_2021_306557";
const londonHomeless = "DOI_10_2105_AJPH_2023_307351";
const usAdults = "DOI_10_1136_bmj_2021_065653";
const china = "DOI_10_1016_j_envint_2020_105486";
const fiveCountries = "DOI_10_1038_s41467_026_73338_z";
const adelaide = "DOI_10_1136_bmjopen_2016_012125";
const victoriaAlerts = "DOI_10_5694_mja2_52364";
const texas = "DOI_10_1097_JOM_0000000000001639";
const california = "DOI_10_1093_aje_kwq231";
const fdma = "DATA_FDMA_Uzeh_2008_2026";
const fdma2015 = "DATA_FDMA_Uzeh_2015";
const japanSeniors = "DATA_STATJP_Seniori_2025";
const wu = "DOI_10_1111_1742_6723_14317";
const poshtMashhadi = "DOI_10_1016_j_scitotenv_2025_178869";
const pinto = "DOI_10_3390_diseases14050176";
const schapiro = "DOI_10_1016_j_joclim_2024_100335";
const mazumder = "DOI_10_1016_j_xkme_2025_101179";
const noor = "DOI_10_1007_s11524_025_00968_x";
const wwa = "WEB_WWA_Evropa_Cerven_2026";
const leach = "DOI_10_1038_s41467_024_48280_7";
const leachData = "DOI_10_5281_zenodo_10728125";
const young = "DOI_10_1007_s10584_026_04247_9";
const youngData = "DOI_10_5281_zenodo_22680804";
const xing = "DOI_10_1186_s12940_026_01289_5";
const britain = "DOC_CCC_Extreme_Heat_Health_2026";
const rhodeIsland = "DOI_10_1289_ehp_1408826";
const astrom = "DOI_10_1136_bmjopen_2012_001842";

const seattleDays = [
  ["5. června", "18,9", "12"],
  ["6. června", "12,8", "12"],
  ["7. června", "17,2", "9"],
  ["26. června", "38,9", "20"],
  ["27. června", "40,0", "29"],
  ["28. června", "42,2", "64"],
];

const hospitalDays = [
  { city: "Gaborone", other: { days: 417, visits: 25404 }, hot: { days: 42, visits: 2884 } },
  { city: "Karáčí", other: { days: 2714, visits: 427708 }, hot: { days: 68, visits: 11625 } },
];

const usVisitsByCause = [
  ["Všechny návštěvy", "+7,8", "+7,3 až +8,2"],
  ["Potíže z horka", "+66,3", "+60,2 až +72,7"],
  ["Vybrané nemoci ledvin", "+30,4", "+23,4 až +37,8"],
  ["Duševní poruchy", "+7,9", "+5,2 až +10,7"],
  ["Nemoci srdce a cév", "−2,2", "−3,7 až −0,6"],
  ["Nemoci dýchací soustavy", "−5,0", "−6,5 až −3,4"],
  ["Epilepsie", "−3,3", "−11,2 až +5,3"],
];

const heatDefinitions = [
  ["Česko, 2010–2019", "Průměrná denní teplota na hranici nejteplejšího procenta dnů", "Výjezdy záchranky, všechny důvody", "Proti 7,9 °C", "+16 % (13 až 18)", janos, "Janoš a kol. 2025"],
  ["Česko, týdenní údaje OECD", "Nejteplejší desetina týdnů", "Návštěvy s přehřátím, dehydratací nebo nízkým sodíkem", "Proti týdnům kolem středu rozdělení", "+0,9 návštěvy na 100 000 obyvatel za týden", oecd, "Le Thi a kol. 2025"],
  ["Verona, teplé sezony 2011 a 2012", "Pocitová teplota nad 28,6 °C, průměr čtyř dnů", "Všechny návštěvy kromě úrazů", "Na každý další stupeň", "+3,75 % (90% interval 3,01 až 4,49)", verona, "Ghirardi a kol. 2015"],
  ["Londýn, 2007–2012", "Průměr tří dnů, celý rok", "Všechny návštěvy", "Na každý další stupeň", "+1,0 % (0,8 až 1,4)", london, "Corcuera Hotz a Hajat 2020"],
  ["Palma, 2016–2021", "Dva dny po sobě nejméně 35 °C a následující týden", "Všechny návštěvy", "Proti ostatním dnům", "+12 % (7 až 18)", palma, "Bujosa Mateu a kol. 2024"],
  ["Francie, léto 2006", "Dny s výstrahou před vedrem", "Všechny návštěvy", "Proti ostatním dnům téhož léta", "4 558 proti 4 511 denně, neprůkazné", france, "Josseran a kol. 2009"],
  ["USA, dospělí pojištěnci, 2010–2019", "Maximum na hranici pěti procent nejteplejších dnů", "Všechny návštěvy", "Proti nejchladnějšímu procentu dnů teplé sezony", "+7,8 % (7,3 až 8,2)", usAdults, "Sun a kol. 2021"],
  ["USA, 47 dětských nemocnic, 2016–2018", "Maximum na hranici pěti procent nejteplejších dnů", "Všechny návštěvy", "Proti teplotě s nejnižší návštěvností", "+17 % (12 až 21)", usChildren, "Bernstein a kol. 2022"],
  ["Londýn v Kanadě, děti, 2002–2019", "Maximum 33,1 °C", "Všechny návštěvy kromě úrazů", "Proti 21 °C", "+22 % (12 až 32)", canada, "Wilk a kol. 2021"],
  ["Čína, léta 2014–2017", "Průměrná denní teplota", "Všechny návštěvy", "Na každý další stupeň", "+1,07 % (0,46 až 1,67)", china, "Wang a kol. 2020"],
  ["Adelaide, 2009 a 2014", "Vlna veder s maximy kolem 40 °C", "Všechny návštěvy", "Proti ostatním dnům", "+2 % (1 až 4) a −3 % (−5 až −2)", adelaide, "Nitschke a kol. 2016"],
];

const oneDecimal = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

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
      {children} Obrázek sestavila Klimatologie.eu, licence CC BY 4.0. Ke stažení:{" "}
      <a className="text-link" href={`${media}/graf.py`} download>skript grafu (Python)</a>,{" "}
      <a className="text-link" href={`${media}/vypocty.json`} download>vlastní výpočty (JSON)</a> a
    </ProjectionStudyFigure>
  );
}

export function HeatEmergencyVisitsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#cesko">Ostravsko v červnu 2026</a>
                <ul>
                  <li><a href="#nemocnice-2026">Hlášení nemocnic</a></li>
                  <li><a href="#zaznam">Co jednotlivé záznamy počítají</a></li>
                </ul>
              </li>
              <li>
                <a href="#ceska-evidence">Česko v letech 2010–2026</a>
                <ul>
                  <li><a href="#vyjezdy">Výjezdy záchranky v celé zemi</a></li>
                  <li><a href="#tropicke-dny">Pacienti s potížemi z horka</a></li>
                </ul>
              </li>
              <li><a href="#horko-a-zdravi">Jak horko přivádí lidi k lékaři</a></li>
              <li>
                <a href="#tri-nemocnice">Seattle v červnu 2021</a>
                <ul>
                  <li><a href="#ctyri-staty">Celý severozápad USA</a></li>
                </ul>
              </li>
              <li>
                <a href="#diagnozy">Diagnózy a skupiny pacientů</a>
                <ul>
                  <li><a href="#diagnozy-usa">Návštěvy podle diagnózy</a></li>
                  <li><a href="#vek">Věk pacientů české záchranky</a></li>
                  <li><a href="#deti">Děti na pohotovosti</a></li>
                  <li><a href="#ledvinova-kolika">Ledvinová kolika</a></li>
                  <li><a href="#bez-domova">Lidé bez domova</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropa">Evropa a svět</a>
                <ul>
                  <li><a href="#maly-celkovy-narust">Celková návštěvnost roste málo</a></li>
                  <li><a href="#gaborone-a-karaci">Náhlé oteplení v Gaborone a Karáčí</a></li>
                  <li><a href="#singapur-a-chile">Přímé účinky horka v Singapuru a Chile</a></li>
                  <li><a href="#cina-a-dalsi-zeme">Rozdíly mezi regiony a zeměmi</a></li>
                </ul>
              </li>
              <li>
                <a href="#ochrana">Co rozhoduje a co pomáhá</a>
                <ul>
                  <li><a href="#rozhoduje">Teplota, lidé a prostředí</a></li>
                  <li><a href="#adelaide">Výstrahy v Adelaide</a></li>
                  <li><a href="#prace-a-klimatizace">Práce venku a klimatizace</a></li>
                </ul>
              </li>
              <li><a href="#vyvoj">Vývoj v čase</a></li>
              <li>
                <a href="#prehledove-studie">Přehledové studie</a>
                <ul>
                  <li><a href="#starsi-pacienti">Starší pacienti a děti</a></li>
                  <li><a href="#prehled-ledviny-a-bezdomovectvi">Ledvinová kolika a lidé bez domova</a></li>
                </ul>
              </li>
              <li>
                <a href="#podil-otepleni">Podíl oteplování způsobeného člověkem</a>
                <ul>
                  <li><a href="#severozapad-bez-oteplovani">Severozápad USA</a></li>
                  <li><a href="#victoria">Australská Victoria</a></li>
                  <li><a href="#cesko-podil">Kde cesta v Česku končí</a></li>
                </ul>
              </li>
              <li><a href="#vyhled">Výhled</a></li>
              <li><a href="#nejistoty">Na čem odpověď závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          V pondělí 29. června 2026 vyjížděla záchranka v Moravskoslezském kraji k více než 500 událostem,
          o 39 % častěji než ve dlouhodobém průměru a nejvíc ve své historii. Téměř 120 pacientů mělo
          kolaps, závrať nebo dehydrataci, které záchranáři spojili s horkem. V běžný den jich tam bývá
          nejvýš deset. V Mošnově u Ostravy se ten den oteplilo na 37,4 °C.{" "}
          <SourceLink id={zzs}>(tisková zpráva záchranky)</SourceLink>{" "}
          <SourceLink id={irozhlas}>(běžný počet kolapsů)</SourceLink>{" "}
          <SourceLink id={chmu}>(měření ČHMÚ)</SourceLink>
        </p>
        <p>
          Takový nápor je krajní případ. Celkový počet návštěv pohotovostí roste za veder obvykle jen
          o jednotky procent, u dětí asi o pětinu. Několikanásobně přibývá lidí s potížemi přímo z horka.
          O velikosti rozhoduje, jak moc teplota převýší místní zvyk, kolik je pacientovi let a s čím
          přichází. Česká záchranka jezdí za velmi horkých dnů asi o 16 % častěji než ve dnech s průměrem kolem 8 °C
          a nejvíc přibývá dětí a mladých lidí. Výstrahy a péče o osamělé dokážou nápor zmenšit.
          Oteplování způsobenému člověkem připisuje americký výpočet zhruba čtvrtinu návštěv kvůli
          horku. Pro Česko jsme takový výpočet
          nenašli.{" "}
          <SourceLink id={usAdults}>(Sun a kol. 2021)</SourceLink>{" "}
          <SourceLink id={janos}>(Janoš a kol. 2025)</SourceLink>{" "}
          <SourceLink id={adelaide}>(Nitschke a kol. 2016)</SourceLink>{" "}
          <SourceLink id={young}>(Young a kol. 2026)</SourceLink>
        </p>
        <p>
          Výklad začíná na Ostravsku a u českých záznamů za delší dobu. Pak sleduje, co horko dělá
          s tělem, proč celkový počet návštěv velkou část změny skryje a kterých pacientů se týká. Druhá
          polovina se věnuje ochraně, vývoji v čase, podílu oteplování a výhledu.
        </p>

        <h2 id="cesko">Ostravsko v červnu 2026</h2>
        <p>
          Lidé na Ostravsku kolabovali ve dvou vlnách, které přišly spolu se dvěma vlnami horka. Od pátku 19. do
          neděle 21. června překročila maxima v Mošnově třicet stupňů a záchranka za tři dny ošetřila
          přes 100 lidí s kolapsem. Po krátkém ochlazení přišlo druhé, silnější horko. Od 26. do
          28. června bylo pacientů přes 170 a v pondělí pak téměř tolik za jediný den, kolik jich předtím
          přišlo za dva.{" "}
          <SourceLink id={polar}>(19. až 21. června)</SourceLink>{" "}
          <SourceLink id={denik}>(26. až 28. června)</SourceLink>{" "}
          <SourceLink id={zzs}>(29. června)</SourceLink>
        </p>
        <HeatFigure id="graf-ostravsko" file="ostravsko-2026" height={462}
          alt="Nahoře denní maxima v Mošnově od 10. června do 8. července 2026. Obvykle bývá kolem 24 °C, 29. června bylo 37,4 °C. Dole pacienti záchranky s kolapsem: 19. až 21. června přes 33 denně, 26. až 28. června přes 56 denně, 29. června téměř 120, běžně nejvýš deset.">
          Horní graf ukazuje nejvyšší denní teplotu na letišti v Mošnově, čárkovaně průměr stejného dne
          v letech 1991–2020 vyhlazený na patnáct dnů. Dolní graf ukazuje pacienty záchranky v celém kraji.
          U dvou třídenních úseků zveřejnila záchranka jen součet, výška sloupce je proto denní průměr.
          Zdroje: <SourceLink id={chmu}>ČHMÚ</SourceLink>, <SourceLink id={polar}>POLAR</SourceLink>,{" "}
          <SourceLink id={denik}>Moravskoslezský deník</SourceLink>, <SourceLink id={zzs}>ZZS
          MSK</SourceLink> a <SourceLink id={irozhlas}>iROZHLAS</SourceLink>.
        </HeatFigure>
        <p>
          Oba průběhy stoupají současně, kolapsů ale přibývá rychleji než stupňů. V pondělí bylo jen o necelý půlstupeň
          tepleji než v neděli, kolapsů ale přišlo dvakrát víc, než činil průměr předchozích tří dnů. Mohla
          k tomu přispět délka vlny, protože pondělí bylo pátým dnem nad třicet stupňů za sebou, i začátek
          pracovního týdne. Tři hrubé součty na rozlišení těchto vlivů nestačí. Mošnov
          přitom zažil nejteplejší červnový den od roku 1961, kdy zde záznam začíná.{" "}
          <SourceLink id={own}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
        </p>
        <p>
          Horko zatížilo celou záchrannou službu. Tísňová linka
          v kraji vyřídila 860 hovorů, o více než 40 % nad průměrem, a téměř polovina posádek na
          nejvytíženějších místech pracovala na hranici svých možností. Rekord hlásila také jižní Morava,
          kde záchranka evidovala 437 událostí. Předchozí maximum 383 pocházelo z covidového listopadu 2021.
          Podrobnější výkaz než tyto zprávy
          se nám najít nepodařilo.{" "}
          <SourceLink id={ct24}>(ČT24)</SourceLink>
        </p>

        <h3 id="nemocnice-2026">Hlášení nemocnic</h3>
        <p>
          Na pohotovostech se tytéž dny projevily nerovnoměrně. Fakultní nemocnice Ostrava hlásila asi
          o pětinu víc pacientů, pražský Motol s Homolkou o 10 až 15 % a Bulovka s Královskými Vinohrady
          o 20 až 30 %. Fakultní nemocnice Brno výraznější nárůst nezaznamenala. Jde o odhady jednotlivých
          pracovišť, které ministerstvo zveřejnilo 26. června, tedy ještě před vrcholem vlny. Nemocnice
          neuvedly výchozí počty ani období, se kterým srovnávaly, takže jejich procenta nelze seřadit.{" "}
          <SourceLink id={ministry}>(Ministerstvo zdravotnictví ČR, 2026)</SourceLink>
        </p>
        <p>
          O kolik lidí asi šlo, naznačí roční výkaz. Fakultní nemocnice Ostrava v roce 2025 vykázala
          47 115 třídění pacientů podle naléhavosti, což je průměrně 129 denně. Pětina z toho odpovídá
          přibližně 26 lidem navíc každý den. Tento náš hrubý odhad předpokládá, že běžný den před vedry
          vypadal jako průměrný den předchozího roku.{" "}
          <SourceLink id={uzis}>(ÚZIS, list Data, buňka O132)</SourceLink>
        </p>

        <h3 id="zaznam">Co jednotlivé záznamy počítají</h3>
        <p>
          Výjezd, třídění na pohotovosti a léčený pacient jsou tři různé údaje. Záchranka počítá události
          a člověka může ošetřit na místě, takže do nemocnice vůbec nepřijede. Výkaz nemocnic zachycuje
          každý příchod. V Ostravě připadlo
          47 115 třídění na 34 795 různých pojištěnců. Nejsou mezi nimi ti, které nemocnice téhož dne
          vykázala jako převzaté od záchranky. Pojišťovna naopak započte každého
          pojištěnce jednou za rok a jen tehdy, když lékař zapsal diagnózu „Účinky horka a světla“. Kdo
          přišel s infarktem nebo selháním ledvin, v jejím počtu není, i když ho k nemocnici přivedlo
          vedro.{" "}
          <SourceLink id={uzis}>(ÚZIS, buňky O132 a P132)</SourceLink>{" "}
          <SourceLink id={vzp2026}>(VZP ČR, 2026)</SourceLink>
        </p>
        <p>
          Žádný z českých veřejných souborů proto nenabízí to hlavní, denní počty návštěv podle diagnózy.
          Pro přesné srovnání horkých a ostatních dnů je potřeba studie, která pracovala s chráněnými
          záznamy, nebo zahraniční nemocnice, jež denní počty zveřejnila.
        </p>

        <h2 id="ceska-evidence">Česko v letech 2010–2026</h2>
        <h3 id="vyjezdy">Výjezdy záchranky v celé zemi</h3>
        <p>
          Teplo přidává české záchrance práci i mimo rekordní dny. Tým Tomáše Janoše porovnal denní teploty
          s <strong>8 634 643 výjezdy</strong> k pacientům v 76 okresech a v Praze v letech 2010–2019.
          Nejméně jich bylo při průměrné denní teplotě 7,9 °C. Když se teplota dostala na hranici, kterou
          překročí jen procento nejteplejších dnů, přibylo výjezdů o 16 % (95% interval 13 až 18 %). Nárůst
          přišel hned týž den a trval asi dva dny.{" "}
          <SourceLink id={janos}>(Janoš a kol. 2025, obrázky 1 a 2)</SourceLink>
        </p>
        <p>
          Teplotám nad 7,9 °C autoři připsali 2,3 % všech výjezdů, téměř dvakrát víc než chladu. Podle
          našeho přepočtu to odpovídá zhruba 20 000 výjezdů ročně. Patří k nim i mírně teplé jarní
          a podzimní dny, které jsou mnohem častější než vedra. Na nejteplejší dny samotné připadlo
          0,36 % výjezdů. Extrémní den je tedy pro záchranku nejhorší, většinu celoroční zátěže ale
          přinášejí obyčejné teplé dny.{" "}
          <SourceLink id={janos}>(příloha, tabulka S6)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="tropicke-dny">Pacienti s potížemi z horka</h3>
        <p>
          V létech s větším počtem{" "}
          <Link href="/pozorovani/vlny-veder/#vedra-v-cesku">tropických dnů</Link>, kdy teplota dosáhne
          alespoň 30 °C, ošetří čeští lékaři víc lidí přímo kvůli horku. Všeobecná zdravotní pojišťovna
          jich nejvíc vykázala v roce 2024, celkem 1 665, a nejméně v roce 2020, kdy jich bylo 744. Na nemocničním lůžku skončilo v letech 2019–2025 ročně 34 až 66 z nich.{" "}
          <SourceLink id={vzp2024}>(VZP ČR, rok 2019)</SourceLink>{" "}
          <SourceLink id={vzp2025}>(roky 2020–2024)</SourceLink>{" "}
          <SourceLink id={vzp2026}>(roky 2021–2025)</SourceLink>
        </p>
        <HeatFigure id="graf-cesko-roky" file="cesko-roky" height={430}
          alt="Tropické dny v Česku a pojištěnci VZP léčení kvůli horku: 2019 20 dnů a 1 235 lidí, 2020 9 a 744, 2021 8 a 1 096, 2022 17 a 1 384, 2023 17 a 1 457, 2024 25 a 1 665, 2025 13 a 1 277.">
          Nahoře průměrný počet dnů s maximem alespoň 30 °C na českých stanicích do 600 metrů nad mořem.
          Čárkovaná čára je průměr let 1991–2020. Dole lidé, u nichž lékař vykázal účinky horka a světla,
          bez rozlišení pohotovostí a ordinací. Obě veličiny jsou záznamy, nikoli odhady. Zdroje:{" "}
          <SourceLink id={own}>vlastní výpočet z dat ČHMÚ</SourceLink>, <SourceLink id={vzp2024}>VZP
          2024</SourceLink>, <SourceLink id={vzp2025}>2025</SourceLink> a <SourceLink
          id={vzp2026}>2026</SourceLink>.
        </HeatFigure>
        <p>
          Sedm let ukazuje souvislost, přesný vztah z nich určit nelze. V roce 2021 bylo tropických dnů
          nejméně, a přesto se léčilo víc lidí než v podobně chladném roce 2020. Vyhledávání péče tehdy
          mohla ovlivnit i pandemie. Rok 2026 v počtech pojišťovny ještě chybí. Podle stanic se
          v něm nasčítalo průměrně 26 tropických dnů, druhý nejvyšší počet od roku 1961 po roce 2015.
          Padl také český rekord, když 28. června naměřili v Doksanech 41,9 °C.{" "}
          <SourceLink id={own}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
        </p>
        <p>
          Přímo na pohotovostech hledali rozdíl odborníci OECD. Sečetli přehřátí, dehydrataci a příliš
          nízkou hladinu sodíku v krvi. V nejteplejší desetině týdnů připadalo v Česku o 0,9 takové
          návštěvy na 100 000 obyvatel víc než v týdnech s obvyklou teplotou. Na celou zemi to znamená
          zhruba sto návštěv za týden. Jde o užší výběr než u záchranky a zpráva u českých údajů na dvou
          místech uvádí rozdílný časový krok, proto k ní přistupujeme jako k řádovému odhadu.{" "}
          <SourceLink id={oecd}>(Le Thi a kol. 2025, tabulky 3.1 a 4.1)</SourceLink>
        </p>

        <h2 id="horko-a-zdravi">Jak horko přivádí lidi k lékaři</h2>
        <p>
          Tělo se v horku chladí dvěma způsoby. Posílá víc krve do kůže a potí se. Obojí ho zatěžuje a
          zátěž lze změřit na zdravých dobrovolnících.
        </p>
        <p>
          Co ohřátí znamená pro srdce, sledoval Craig Crandall s kolegy. Deset zdravých mužů leželo v obleku
          protkaném hadičkami s vodou teplou 46 až 48 °C, dokud jim teplota uvnitř těla nestoupla z 36,9 na
          38,2 °C. Kůží na předloktí jim pak protékalo několikrát víc krve než předtím. V srdci jí proti
          neohřívaným mužům ubylo o 18 % a v celém hrudníku o 14 %. Tep se zrychlil z 53 na 93 úderů za
          minutu a střední krevní tlak klesl z 87 na 81 milimetrů rtuti. Srdce tedy tlouklo téměř dvakrát
          rychleji, a přesto mělo k dispozici méně krve.{" "}
          <SourceLink id={crandall}>(Crandall a kol. 2008, tabulka 1 a obrázek 3)</SourceLink>
        </p>
        <p>
          Ohřátý člověk proto hůř snáší stání, při kterém krev klesá do nohou. Thad Wilson s kolegy to
          napodobili podtlakem kolem dolní poloviny těla, který krev do nohou stahuje podobně. Osm
          dobrovolníků prošlo čtyřmi stupni podtlaku po třech minutách. Bez ohřátí vydrželi celou zkoušku
          všichni. Po ohřátí těla necelý stupeň ji bez příznaků blížících se mdlob dokončil jediný. Už
          samotné ohřátí zpomalilo u všech patnácti účastníků studie proud krve ve střední mozkové tepně
          v průměru z 62 na 53 centimetrů za sekundu a podtlak jej u ohřátých zpomalil dál.{" "}
          <SourceLink id={wilson}>(Wilson a kol. 2006, výsledky a tabulka 1)</SourceLink>
        </p>
        <p>
          S potem odcházejí voda a soli. Graham Bates a Veronica Millerová měřili pot 29 dělníků při
          práci v komoře vyhřáté na 35 °C. Z naměřených hodnot odhadli, že za desetihodinovou směnu v horku
          ztratí člověk 4,8 až 6 gramů sodíku. To odpovídá 12 až 15 gramům kuchyňské soli.{" "}
          <SourceLink id={bates}>(Bates a Miller 2008, závěry)</SourceLink>{" "}
          Jak ztráta vody a přehřátí doléhají na ledviny, zkoušel Christopher Chapman s kolegy. Třináct
          zdravých dospělých chodilo asi dvě hodiny na běžeckém pásu při necelých 40 °C. Když nepili a nechladili
          se, ztratili 2,4 % hmotnosti a teplota těla jim stoupla o 1,9 °C. Devíti z nich přitom v krvi
          přibylo tolik kreatininu, odpadní látky, kterou ledviny z krve odvádějí, že splnili měřítko
          prvního stupně náhlého poškození ledvin. Když pili vodu a zároveň je chladil oblek, nesplnil je
          nikdo. Hodnoty se asi do osmnácti hodin upravily, a autoři proto soudí, že ke skutečnému
          poškození ledvin nejspíš nedošlo.{" "}
          <SourceLink id={chapman}>(Chapman a kol. 2020, výsledky a diskuse)</SourceLink>
        </p>
        <p>
          Navenek se tato zátěž projevuje slabostí, bolestí hlavy, křečemi a nevolností. Když chlazení selže
          a tělesná teplota rychle roste, nastává úpal, který ohrožuje život.{" "}
          <SourceLink id={niosh}>(NIOSH, přehled onemocnění z horka)</SourceLink>
        </p>
        <HeatFigure id="schema-cesta" file="cesta" height={620}
          alt="Schéma: horký den nad místní zvyk zatíží tělo podle bydlení, slunce, práce, sportu a alkoholu. Vznikne přehřátí týž den, ztráta vody a solí během dnů nebo zhoršení nemoci hned i po dnech. Když někdo zavolá pomoc, vznikne záznam o výjezdu, návštěvě pohotovosti nebo přijetí na lůžko.">
          Schéma čteme shora dolů. Červené rámečky jsou podmínky, tmavé to, co se děje s člověkem, a modré
          jednotlivé záznamy. Vychází z{" "}
          <SourceLink id={niosh}>přehledu onemocnění z horka</SourceLink>, z{" "}
          <SourceLink id={janos}>rozboru výjezdů české záchranky</SourceLink> a ze{" "}
          <SourceLink id={seoul}>studie močových kamenů</SourceLink>.
        </HeatFigure>
        <p>
          Různé potíže přicházejí různě rychle. Kolaps na slunci zachytí záchranka týž den. Nedostatek vody se může prohlubovat několik dní. Ledvinový kámen vyvolá bolest až
          s odstupem. Studie, která sečte jen návštěvy v den vedra, proto část následků přehlédne,
          a dlouhá vlna působí hůř než stejně horký jednotlivý den. V Česku přidaly alespoň dva velmi
          horké dny za sebou k účinku samotné teploty ještě dalších 5,6 % výjezdů (4,1 až 7,1 %).{" "}
          <SourceLink id={janos}>(Janoš a kol. 2025, příloha, tabulka S5)</SourceLink>
        </p>
        <p>
          Poslední krok závisí na lidech kolem. Kdo omdlí na ulici, tomu někdo zavolá pomoc. Kdo se
          přehřívá sám v podkrovním bytě, může zůstat bez pomoci a do žádného záznamu o návštěvě se
          nedostane. Zemře-li, objeví se až v článku{" "}
          <Link href="/dusledky/umrti-v-horkych-dnech/">Úmrtí v horkých dnech</Link>. Počty návštěv a počty
          úmrtí se proto liší v tom, koho ukazují jako nejohroženějšího.
        </p>

        <h2 id="tri-nemocnice">Seattle v červnu 2021</h2>
        <p>
          Velké vedro může na pohotovosti ztrojnásobit počet lidí s potížemi z horka, a přesto téměř nezměnit
          celkovou návštěvnost. Ukázaly to tři nemocnice v Seattlu během{" "}
          <Link href="/pozorovani/vlny-veder/#severni-amerika-2021">vlny veder v červnu 2021</Link>, kdy
          na tamním letišti naměřili 42,2 °C. Lékaři zveřejnili denní počty, takže si výsledek může každý
          přepočítat. Srovnali sobotu až pondělí na vrcholu vlny se stejnými dny v týdnu o tři týdny dříve.
          Hledali diagnózy přímých účinků horka, dehydratace a poruch rovnováhy tekutin a solí.{" "}
          <SourceLink id={seattle}>(Wettstein a kol. 2024)</SourceLink>{" "}
          <SourceLink id={seattleTemperature}>(denní měření na letišti)</SourceLink>
        </p>
        <HeatFigure id="graf-seattle" file="seattle-2021" height={478}
          alt="Za tři chladnější dny přišlo 888 dospělých, z toho 33 kvůli horku. Za tři dny veder 909, z toho 113 kvůli horku. Po dnech 12, 12 a 9 návštěv proti 20, 29 a 64.">
          Celá délka pruhu nahoře jsou všechny návštěvy dospělých, červená část jsou návštěvy kvůli horku.
          Dole jsou tytéž návštěvy kvůli horku po dnech, šedě srovnávací dny a červeně dny veder, pod
          sloupci nejvyšší teplota dne. Všechna čísla jsou zaznamenané počty. Zdroje:{" "}
          <SourceLink id={seattleData}>příloha studie, tabulky S2 a S4</SourceLink>,{" "}
          <SourceLink id={seattleTemperature}>teploty NOAA</SourceLink>.
        </HeatFigure>
        <p>
          Všech návštěv přibylo za tři dny jen 21. Návštěv kvůli horku přibylo 80,
          návštěv z jiných důvodů tedy o 59 ubylo. U nemocí srdce a cév klesl počet ze 72 na 53. Někteří z těchto pacientů
          mohli být vedeni pod dehydratací nebo úpalem, jiní mohli odložit návštěvu, která nespěchala.
          Záznamy nedovolují obojí rozlišit. Důležité pro další výklad je, že celkový součet v sobě
          skrývá dva protichůdné pohyby.{" "}
          <SourceLink id={seattleData}>(tabulka S2)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="seattle-podklady">
              <caption>Návštěvy dospělých se sledovanými diagnózami ve třech nemocnicích v Seattlu, červen 2021</caption>
              <thead>
                <tr>
                  <th scope="col">Datum</th>
                  <th scope="col">Maximum na letišti (°C)</th>
                  <th scope="col">Návštěvy</th>
                </tr>
              </thead>
              <tbody>
                {seattleDays.map(([day, maximum, visits]) => (
                  <tr key={day}><th scope="row">{day}</th><td>{maximum}</td><td>{visits}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="seattle-podklady">
            Počty jsou v příloze studie v řádcích Saturday, Sunday a Monday ve sloupcích „HRI ED
            Encounters“. Součet prvních tří řádků dává 33, dalších tří 113. Teploty pocházejí ze sloupce
            TMAX stanice Seattle–Tacoma (USW00024233).{" "}
            <SourceLink id={seattleData}>(tabulka S4)</SourceLink>{" "}
            <SourceLink id={seattleTemperature}>(teploty ve formátu CSV)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Prostý rozdíl dvou víkendů by mohla způsobit náhoda. Autoři proto porovnali dny veder také
          s celým obdobím od 1. do 25. června. Model jim vyšel na 21,7 návštěvy kvůli horku denně navíc
          (14,7 až 28,6). Výsledek platí pro dospělé ve třech nemocnicích jednoho města.{" "}
          <SourceLink id={seattleData}>(tabulka S5)</SourceLink>
        </p>

        <h3 id="ctyri-staty">Celý severozápad USA</h3>
        <p>
          V širším okolí vypadal nápor ještě prudčeji. Pohotovosti v Oregonu, Washingtonu, Idahu a na
          Aljašce zaznamenaly 28. června 1 090 návštěv kvůli horku. Pracoviště, která
          hlásila úplně v obou letech, jich měla 1 038 proti pouhým devíti ve stejný den roku 2019. Na šest dnů
          od 25. do 30. června připadly téměř čtyři pětiny všech návštěv kvůli horku za celý květen
          a červen. Úřady tu započetly i zmínky o horku v důvodu příchodu, proto počty nelze
          sečíst s nemocnicemi v Seattlu.{" "}
          <SourceLink id={cdc}>(Schramm a kol. 2021)</SourceLink>
        </p>

        <h2 id="diagnozy">Diagnózy a skupiny pacientů</h2>
        <h3 id="diagnozy-usa">Návštěvy podle diagnózy</h3>
        <p>
          Seattle ukázal tři dny, velký americký soubor potvrzuje stejný vzorec na 22 milionech návštěv. Za velmi
          horkých dnů roste nejvíc počet lidí s potížemi z horka, po nich přicházejí lidé s nemocemi ledvin.
          Návštěv pro nemoci srdce a dýchacích cest naopak mírně ubývá. Soubor
          pokrývá dospělé pojištěnce z celých USA od května do září v letech 2010–2019. Horký den měl
          v průměru maximum 34,4 °C, srovnávací chladný den 14,9 °C.{" "}
          <SourceLink id={usAdults}>(Sun a kol. 2021)</SourceLink>
        </p>
        <HeatFigure id="graf-diagnozy" file="diagnozy-usa" height={376}
          alt="Změna počtu návštěv v horkém dni proti chladnému: potíže z horka +66,3 %, nemoci ledvin +30,4 %, duševní poruchy +7,9 %, všechny návštěvy +7,8 %, srdce a cévy −2,2 %, epilepsie −3,3 %, dýchací potíže −5,0 %.">
          Každý řádek ukazuje, o kolik procent se změnil počet návštěv s danou hlavní diagnózou. Svislá čára
          je nulová změna. Kroužky jsou odhady modelu, vodorovné čáry jejich 95% interval. Zdroj:{" "}
          <SourceLink id={usAdults}>Sun a kol. 2021, tabulka 1</SourceLink>.
        </HeatFigure>
        <figure className="method-data-output method-data-output--compact heat-diagnoses-table">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="diagnozy-usa-podklady">
              <caption>Rozdíl v riziku návštěvy mezi velmi horkým a chladným dnem v USA</caption>
              <thead>
                <tr><th scope="col">Důvod návštěvy</th><th scope="col">Změna (%)</th><th scope="col">95% interval (%)</th></tr>
              </thead>
              <tbody>
                {usVisitsByCause.map(([cause, change, interval]) => (
                  <tr key={cause}><th scope="row">{cause}</th><td>{change}</td><td>{interval}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="diagnozy-usa-podklady">
            Potíže z horka zahrnují i dehydrataci a poruchy rovnováhy vody a solí. Epilepsii autoři zvolili
            předem jako kontrolu, protože u ní vliv horka nečekali.{" "}
            <SourceLink id={usAdults}>(tabulka 1)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Pokles u nemocí srdce neznamená, že horko srdci prospívá. Studie zařadila každého
          pacienta podle jediné hlavní diagnózy. Člověk se slabým srdcem, kterého přivezli kvůli
          dehydrataci, tak patří mezi potíže z horka. Podobně dopadly české výjezdy, kde
          horko u srdce a cév přidalo jen 2,5 % (1,3 až 3,8 %) a u dýchacích potíží průkazně nic. Tým
          Tomáše Janoše to vysvětluje i tím, že část nejtěžších případů skončí úmrtím dříve, než někdo
          zavolá pomoc.{" "}
          <SourceLink id={usAdults}>(Sun a kol. 2021, metody)</SourceLink>{" "}
          <SourceLink id={janos}>(Janoš a kol. 2025, obrázek 3 a diskuse)</SourceLink>
        </p>
        <p>
          Vedlejší diagnózy ukazují, kolik lidí jednoduchý součet mine. Francouzští lékaři mohou k hlavnímu
          důvodu ošetření připsat deset dalších. V létě 2023 zapsali přehřátí, dehydrataci nebo nízký
          sodík u 16 361 návštěv a zhruba u čtvrtiny z nich až na vedlejším místě, například u dítěte se
          střevní infekcí. Potíže se s věkem mění. U dětí do šesti let byla nejčastější
          dehydratace, mezi 6 a 39 lety přehřátí a od 60 let nízký sodík.{" "}
          <SourceLink id={franceDiagnoses}>(Falola a kol. 2025)</SourceLink>
        </p>

        <h3 id="vek">Věk pacientů české záchranky</h3>
        <p>
          Procentně nejvíc přidává velmi horký den výjezdů k dospívajícím. S věkem se účinek zmenšuje
          a u lidí nad osmdesát let ho samotná teplota téměř nezvyšuje. U statistik úmrtí je to obráceně,
          tam nesou hlavní tíhu nejstarší lidé.{" "}
          <SourceLink id={janos}>(Janoš a kol. 2025, obrázek 3)</SourceLink>
        </p>
        <HeatFigure id="graf-vek" file="vek-cesko" height={430}
          alt="O kolik jsou výjezdy české záchranky častější při velmi vysoké teplotě než při 7,9 °C: 0–9 let o 40 %, 10–19 o 69 %, 20–29 o 46 %, 30–39 o 31 %, 40–49 o 26 %, 50–59 o 24 %, 60–69 o 8 %, 70–79 o 3 %, od 80 let beze změny, všichni o 16 %.">
          Srovnání dne na hranici nejteplejšího procenta s dnem o průměrné teplotě 7,9 °C, Česko
          2010–2019, všechny důvody výjezdu. Kroužek je odhad modelu, čára jeho 95% interval. Svislá čára
          vlevo znamená stejný počet výjezdů. Zdroj: <SourceLink id={janos}>Janoš a kol. 2025,
          příloha</SourceLink>.
        </HeatFigure>
        <p>
          Autoři to vysvětlují tím, že mladí lidé jsou za tepla víc venku, častěji se zraní, pracují rukama
          a pijí alkohol. Senioři potřebují záchranku často po celý rok, takže stejný počet výjezdů navíc
          u nich znamená menší procento. Proto obrázku neodporuje, že mezi červnovými kolapsy na Ostravsku mělo asi polovinu
          pacientů víc než 60 let. Graf porovnává všechny výjezdy s běžným stavem dané věkové skupiny,
          ostravské zprávy vybraly jen kolapsy z horka. Dlouhé vlny navíc zasahují i nejstarší. Nad osmdesát
          let přidalo několik velmi horkých dnů za sebou 8,6 % výjezdů (5,7 až 11,6 %).{" "}
          <SourceLink id={janos}>(diskuse a příloha, tabulka S5)</SourceLink>{" "}
          <SourceLink id={denik}>(věk pacientů na Ostravsku)</SourceLink>
        </p>

        <h3 id="deti">Děti na pohotovosti</h3>
        <p>
          U dětí roste za horka zřetelně i celkový počet návštěv. V 47 amerických
          dětských nemocnicích se zvýšil o 17 %, u samotných potíží z horka o 83 % (31 až 157 %). Dvě
          nemocnice v kanadském Londýně nezávisle zaznamenaly nárůst o 22 %, i když úrazy vynechaly. Největší byl
          druhý až pátý den po horku. Srovnání omezené na jediný den by velkou část těchto návštěv minulo.{" "}
          <SourceLink id={usChildren}>(Bernstein a kol. 2022)</SourceLink>{" "}
          <SourceLink id={canada}>(Wilk a kol. 2021)</SourceLink>
        </p>

        <h3 id="ledvinova-kolika">Ledvinová kolika</h3>
        <p>
          Močové kameny jsou příkladem potíží, u nichž si málokdo na horko vzpomene. Zahuštěná moč usnadní
          krystalizaci látek, ze kterých kámen vzniká, a ten pak působí prudkou bolest. Na čtyřech
          pohotovostech v Soulu bylo riziko takové návštěvy při průměrné denní teplotě 29 °C 2,5krát vyšší
          než při 13 °C (interval 1,7 až 3,9), když se sečetly následky za dvacet dnů. Datum ošetření
          říká, kdy kámen začal bolet. Vzniknout mohl mnohem dříve.{" "}
          <SourceLink id={seoul}>(Lee a kol. 2016)</SourceLink>
        </p>

        <h3 id="bez-domova">Lidé bez domova</h3>
        <p>
          Kdo nemá kam před horkem ujít, končí na pohotovosti častěji. V San Diegu vyšla během
          nejsilnějších dvoudenních veder šance na návštěvu člověka bez domova o 29 % vyšší než ve
          srovnatelných dnech (2 až 64 %). Široký interval plyne z toho, že za osm let nastaly jen čtyři
          takové události. V britském Londýně přibylo při maximu 25 °C proti 6 °C přijetí na lůžko
          u pacientů bez stálé adresy o 36 % (22 až 58 %). Tamní riziko tedy začíná už za teplého dne,
          který by jiný pacient za vedro nepovažoval.{" "}
          <SourceLink id={sanDiego}>(Schwarz a kol. 2022)</SourceLink>{" "}
          <SourceLink id={londonHomeless}>(Hajat a kol. 2023)</SourceLink>
        </p>

        <h2 id="evropa">Evropa a svět</h2>
        <h3 id="maly-celkovy-narust">Celková návštěvnost roste málo</h3>
        <p>
          V evropských nemocnicích, kde to někdo změřil, zvýší teplo celkovou návštěvnost obvykle jen o několik
          procent. Ve Veroně
          přicházelo v horkých obdobích průměrně 161,1 pacienta denně a v ostatních letních dnech 144,5.
          Každý další stupeň nad místní hranicí horka tam přidal 3,75 % návštěv. V Londýně, kde výzkumníci
          sečetli celý rok, vyšlo na stupeň 1,0 %. V Palmě přibylo za vln veder 12 % návštěv, ale přijetí na
          intenzivní péči se průkazně nezměnila.{" "}
          <SourceLink id={verona}>(Ghirardi a kol. 2015)</SourceLink>{" "}
          <SourceLink id={veronaData}>(denní data z Verony)</SourceLink>{" "}
          <SourceLink id={london}>(Corcuera Hotz a Hajat 2020)</SourceLink>{" "}
          <SourceLink id={palma}>(Bujosa Mateu a kol. 2024)</SourceLink>
        </p>
        <p>
          Někdy se v celkovém počtu neprojeví nic, a přesto se složení pacientů změní. Na sledované francouzské pohotovosti přicházelo v červenci 2006 za výstrahy před vedrem denně 4 558 lidí místo 4 511,
          což se neliší od náhody. Lidí od 75 let ale přibylo ze 446 na 477 a častěji měli dehydrataci
          a přehřátí. Vedoucí nemocnice, který sleduje jen součet, by si změny nevšiml.{" "}
          <SourceLink id={france}>(Josseran a kol. 2009, tabulky 2 a 4)</SourceLink>
        </p>
        <p>
          Procenta z různých studií nelze přímo řadit. Jedna počítá změnu na stupeň, druhá rozdíl mezi
          vlnou veder a ostatními dny, třetí srovnává horký den s chladným. Tabulka proto uvádí u každého
          výsledku, co autoři považovali za horko a s čím je srovnali.
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="definice-podklady">
              <caption>Změna počtu návštěv a výjezdů za horka podle různých definic</caption>
              <thead>
                <tr>
                  <th scope="col">Místo a období</th>
                  <th scope="col">Definice horka</th>
                  <th scope="col">Sledovaný následek</th>
                  <th scope="col">Srovnání</th>
                  <th scope="col">Výsledek s rozpětím</th>
                </tr>
              </thead>
              <tbody>
                {heatDefinitions.map(([place, definition, outcome, comparison, result, id, label]) => (
                  <tr key={place}>
                    <th scope="row">{place}</th>
                    <td>{definition}</td>
                    <td>{outcome}</td>
                    <td>{comparison}</td>
                    <td>{result} <SourceLink id={id}>({label})</SourceLink></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="definice-podklady">
            Pokud není uvedeno jinak, je v závorce 95% interval. Kromě francouzských denních průměrů jsou
            všechny výsledky odhady statistických modelů.
          </figcaption>
        </figure>

        <h3 id="gaborone-a-karaci">Náhlé oteplení v Gaborone a Karáčí</h3>
        <p>
          Nemocnicím přidá pacienty i samotná náhlost změny, a to také v městech zvyklých na teplo. Tým Naomi van der Linden
          vybral dny, kdy byl třídenní průměr alespoň o 4 °C vyšší než průměr předchozích
          třiceti dnů. Podle stejné hranice jsme rozdělili veřejné záznamy nemocnice v botswanském Gaborone
          a v pákistánském Karáčí. V obou přišlo po náhlém oteplení víc lidí.{" "}
          <SourceLink id={linden}>(van der Linden a kol. 2019)</SourceLink>{" "}
          <SourceLink id={lindenData}>(denní údaje nemocnic)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="dve-nemocnice-podklady">
              <caption>Průměrný počet návštěv za den na jedné pohotovosti</caption>
              <thead>
                <tr><th scope="col">Město</th><th scope="col">Ostatní dny</th><th scope="col">Po oteplení</th></tr>
              </thead>
              <tbody>
                {hospitalDays.map(({ city, other, hot }) => (
                  <tr key={city}>
                    <th scope="row">{city}</th>
                    <td>{oneDecimal.format(other.visits / other.days)}</td>
                    <td>{oneDecimal.format(hot.visits / hot.days)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="dve-nemocnice-podklady">
            Vlastní přepočet. V Gaborone připadlo na obě skupiny 417 a 42 dnů v letech 2015–2016, v Karáčí
            2 714 a 68 dnů v letech 2009–2016. Jde o prosté průměry bez zohlednění dne v týdnu.{" "}
            <SourceLink id={lindenData}>(původní tabulka v Harvard Dataverse)</SourceLink>
          </figcaption>
        </figure>

        <h3 id="singapur-a-chile">Přímé účinky horka v Singapuru a Chile</h3>
        <p>
          Kde je horko po celý rok, přichází lidí s úpalem málo a rozhoduje námaha. Velká nemocnice
          v Singapuru našla za třináct let mezi 1,8 milionu záznamů jen 426 pacientů s přímými účinky horka
          a polovině bylo nejvýš 32 let. Z devatenácti dnů, kdy přišli alespoň čtyři takoví pacienti, jich
          dvanáct připadlo na maraton a jeho doprovodné závody. Také chilská síť pohotovostí hlásí za
          letních dnů jen desítky těchto ošetření v celé zemi, například 78 dne 3. ledna 2026.{" "}
          <SourceLink id={singapore}>(Okada a kol. 2024)</SourceLink>{" "}
          <SourceLink id={chile}>(chilské ministerstvo zdravotnictví)</SourceLink>
        </p>

        <h3 id="cina-a-dalsi-zeme">Rozdíly mezi regiony a zeměmi</h3>
        <p>
          Stejný stupeň navíc neznamená všude stejně. V Číně přidal na jihu 1,96 % návštěv (0,92 až
          3,02 %), zatímco na severu se vliv od nuly spolehlivě nelišil. Velké srovnání z pěti
          zemí a oblastí, od Brazílie po Tchaj-wan, našlo zvýšenou šanci na návštěvu za místně nejteplejších
          dnů všude, i když každé místo mělo „velmi horko“ při jiné teplotě. O zátěži tedy víc vypovídá
          odchylka od místního zvyku než údaj na teploměru.{" "}
          <SourceLink id={china}>(Wang a kol. 2020, tabulky 2 a 3)</SourceLink>{" "}
          <SourceLink id={fiveCountries}>(Yu a kol. 2026, obrázek 3)</SourceLink>
        </p>

        <h2 id="ochrana">Co rozhoduje a co pomáhá</h2>
        <h3 id="rozhoduje">Teplota, lidé a prostředí</h3>
        <p>
          Dosavadní výsledky se skládají do jednoduchého pořadí. Nejdřív rozhoduje, o kolik je tepleji, než
          jsou místní lidé zvyklí, jak náhle teplo přijde a kolik dnů trvá. Potom záleží na tom, kdo je
          horku vystaven. Děti, lidé pracující venku a lidé bez domova se mu vyhýbají hůř než ti, kdo sedí
          v chladné kanceláři. Poslední vliv má pomoc, tedy zda lidé o vedru vědí předem, mají se kde
          ochladit a někdo se o ně zajímá. Jen tuto poslední část umí obec nebo stát změnit během několika
          let.{" "}
          <SourceLink id={linden}>(van der Linden a kol. 2019)</SourceLink>{" "}
          <SourceLink id={janos}>(Janoš a kol. 2025)</SourceLink>{" "}
          <SourceLink id={sanDiego}>(Schwarz a kol. 2022)</SourceLink>
        </p>

        <h3 id="adelaide">Výstrahy v Adelaide</h3>
        <p>
          Výstražný systém dokázal v Adelaide nápor starších lidí na pohotovosti téměř vymazat. Australské město zasáhla
          v lednu 2009 třináctidenní vlna veder s průměrným maximem 41 °C, před níž nikdo systematicky
          nevaroval. Od listopadu téhož roku platí výstrahy podle předpovědi. Média opakují, jak se chránit,
          a dobrovolníci Červeného kříže denně telefonují přihlášeným osamělým a nemocným lidem. V lednu
          a únoru 2014 přišla podobně silná vedra, a výzkumníci tak mohli obě události srovnat.{" "}
          <SourceLink id={adelaide}>(Nitschke a kol. 2016)</SourceLink>
        </p>
        <HeatFigure id="graf-ochrana" file="ochrana" height={494}
          alt="Adelaide: lidé od 75 let měli za vlny v roce 2009 o 17 % víc návštěv, v roce 2014 o 1 % méně. Nemoci ledvin +39 % a −2 %. Všechny návštěvy +2 % a −3 %. Návštěv kvůli horku bylo 332, z toho 304 navíc, a později 197, z toho 160 navíc.">
          Nahoře změna denního počtu návštěv za vlny veder proti ostatním dnům. Plný bod je rok 2009 před
          zavedením výstrah, kroužek rok 2014 po něm, čára 95% interval. Dole celá délka pruhu znamená
          zaznamenané návštěvy kvůli horku během vlny a šrafovaná část odhad návštěv nad obvyklý počet.
          Zdroj: <SourceLink id={adelaide}>Nitschke a kol. 2016</SourceLink>.
        </HeatFigure>
        <p>
          V roce 2009 chodili lidé od 75 let na pohotovost o 17 % častěji (11 až 22 %), o pět let později
          stejně často jako jindy. Vymizel i nárůst u nemocí ledvin. Návštěv
          navíc přímo kvůli horku ubylo na polovinu, z 304 na 160. I tak jich za vlny bylo pětkrát víc než
          obvykle. Autoři zlepšení vysvětlují hlavně tím, že výstrahy lidem připomínaly pití a pobyt v chladu.{" "}
          <SourceLink id={adelaide}>(Nitschke a kol. 2016, výsledky)</SourceLink>
        </p>
        <p>
          Mezi oběma vlnami se ovšem změnilo víc než výstrahy. Lidé si mohli pořídit klimatizaci
          a z první vlny se poučit. Vedro v roce 2014 navíc přerušilo devět chladnějších dnů. Srovnání
          dvou událostí v jednom městě tyto vlivy neoddělí. Počet úmrtí přitom neklesl, v obou letech
          jich vyšlo asi 35 až 38 nad očekávaný stav. Úleva pohotovostem tedy sama nedokazuje, že ubylo i nejtěžších následků.{" "}
          <SourceLink id={adelaide}>(diskuse)</SourceLink>
        </p>
        <p>
          Výstraha sama nestačí. V sousedním státě Victoria platily výstrahy v letech 2010–2022, a ve dnech, kdy
          byly vyhlášené, přesto přicházelo častěji lidí od 65 let s úpalem i dehydratací. U úpalu byla
          šance o 73 % vyšší (47 až 103 %). Studie neměla srovnání s dobou bez výstrah, takže
          neříká, kolik návštěv by přišlo bez nich.{" "}
          <SourceLink id={victoriaAlerts}>(Thomson a kol. 2024)</SourceLink>
        </p>

        <h3 id="prace-a-klimatizace">Práce venku a klimatizace</h3>
        <p>
          Dobře doložený je také účinek opatření v práci. Město v Texasu zavedlo pro pracovníky v terénu
          školení, postupné zvykání na horko, vodu, stín a zdravotní prohlídky. Šance, že někdo z 604
          sledovaných onemocní z horka, klesla v letech 2015–2017 proti prvním třem letům o 91 % (75 až
          97 %). Kontrolní skupina bez opatření chyběla a případů bylo celkem jen několik desítek.
          Velikost účinku proto není jistá, jeho směr ano.{" "}
          <SourceLink id={texas}>(McCarthy a kol. 2019)</SourceLink>
        </p>
        <p>
          Klimatizace snižuje počet lidí, kteří skončí na nemocničním lůžku. V Kalifornii rostl s teplotou
          počet hospitalizací méně tam, kde ji mělo víc domácností. Deset procentních bodů domácností
          s klimatizací navíc zmenšilo přírůstek přijetí s nemocemi srdce a cév zhruba na polovinu (o 20 až 78 %).
          Výsledek se týká hospitalizací a platil i po zohlednění příjmů domácností. Přímé měření pro
          pohotovosti ani pro česká opatření se nám najít nepodařilo.{" "}
          <SourceLink id={california}>(Ostro a kol. 2010)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v čase</h2>
        <p>
          Nejdelší souvislý záznam pochází z Japonska a ukazuje růst. Tamní záchranka sčítá lidi převezené
          do nemocnice s úpalem nebo přehřátím od roku 2008. Mezi červencem a zářím jich v letech
          2010–2014 bývalo průměrně 45 tisíc, v letech 2022–2026 už 74 tisíc. Počítáme jen tyto tři
          měsíce, protože červen sledují úřady až od roku 2010 a květen od roku 2015. Součet za celou
          sezonu by rostl už tím, že se rozšířil.{" "}
          <SourceLink id={fdma}>(FDMA, měsíční počty)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní součty)</SourceLink>
        </p>
        <HeatFigure id="graf-japonsko" file="japonsko" height={388}
          alt="Lidé převezení japonskou záchrankou s úpalem od července do září. Průměr let 2010–2014 je 45 tisíc, let 2022–2026 74 tisíc. Nejméně 13 tisíc v roce 2009, nejvíc přes 87 tisíc v letech 2018 a 2024.">
          Každý sloupec je zaznamenaný počet lidí převezených od července do září, v tisících. Červeně
          posledních pět let, čárkovaně průměr dvou pětiletých období. Zdroj:{" "}
          <SourceLink id={fdma}>FDMA 2026</SourceLink>.
        </HeatFigure>
        <p>
          Stárnutí obyvatel vysvětlí jen malou část. Lidí od 65 let žilo v Japonsku v roce 2025 o 7 %
          víc než v roce 2015. Převozů lidí v tomto věku ale mezi květnem a zářím přibylo z 28 016 na
          57 433, tedy na dvojnásobek. Zbytek může patřit teplejším létům, větší ochotě volat pomoc
          i pozornosti lékařů k této diagnóze. Samotné počty tyto příčiny neoddělí a roky se od sebe
          prudce liší, například rok 2021 byl slabší než 2010.{" "}
          <SourceLink id={fdma2015}>(FDMA, rok 2015)</SourceLink>{" "}
          <SourceLink id={fdma}>(rok 2025)</SourceLink>{" "}
          <SourceLink id={japanSeniors}>(počet obyvatel od 65 let)</SourceLink>
        </p>
        <p>
          Citlivost lidí na stejné horko se v čase mění různými směry. V australském Novém Jižním Walesu
          souvislost mezi teplotou a návštěvami během let 2000–2019 zeslábla, v brazilských regionech zesílila.
          Pro Česko podobné srovnání dvou období chybí. Sedm let údajů pojišťovny je na trend krátká doba.
          Doložit lze pouze to, že přibývá dnů, které takové potíže vyvolávají. Tropických dnů bylo
          na nížinných stanicích v letech 1961–1990 průměrně 6 ročně, v letech 1991–2020 už 13.{" "}
          <SourceLink id={fiveCountries}>(Yu a kol. 2026, obrázek 5)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          Rozdíl mezi celkovým počtem a jednotlivými diagnózami není zvláštností Seattlu nebo Francie. Tým Wendy
          Jingyi Wu prošel šest databází a vybral 31 prací o dospělých na pohotovostech.
          Dny veder s ostatními dny srovnalo 23 z nich. V 18 vzrostla celková návštěvnost, ve zbývajících
          pěti přibylo jen pacientů určitého věku nebo s určitou diagnózou. Ani v jedné z nich tedy vedro nezůstalo bez následku.{" "}
          <SourceLink id={wu}>(Wu a kol. 2023)</SourceLink>
        </p>
        <p>
          Pozdější přehled 42 prací o teplotě a neodkladné péči přidal, že za horka přicházejí také lidé
          s úrazy a zhoršenými chronickými nemocemi. Zároveň vysvětlil, proč se čísla nedají snadno spojit.
          Někteří autoři počítali návštěvy během vln veder, jiní změnu na každý stupeň.{" "}
          <SourceLink id={poshtMashhadi}>(PoshtMashhadi a kol. 2025)</SourceLink>
        </p>
        <h3 id="starsi-pacienti">Starší pacienti a děti</h3>
        <p>
          U lidí od 60 let se zvýšenou zranitelností zvyšuje vlna veder návštěvnost pohotovostí v souhrnu
          o 9 % (6 až 13 %). Toto číslo spojuje dvanáct prací, které se od sebe silně liší výběrem
          pacientů i tím, jaké počasí už považovaly za vlnu veder. Interval říká, jak přesně známe průměr.
          V jednotlivém městě se účinek může od průměru výrazně lišit. U dětí našel jiný přehled 22 prací o pohotovostech
          a nemocnicích. Vychází i z obou zmíněných studií z Kanady a USA, takže je nepotvrzuje
          nezávisle.{" "}
          <SourceLink id={pinto}>(Pinto a kol. 2026)</SourceLink>{" "}
          <SourceLink id={schapiro}>(Schapiro a kol. 2024)</SourceLink>{" "}
          <SourceLink id={canada}>(Wilk a kol. 2021)</SourceLink>{" "}
          <SourceLink id={usChildren}>(Bernstein a kol. 2022)</SourceLink>
        </p>
        <h3 id="prehled-ledviny-a-bezdomovectvi">Ledvinová kolika a lidé bez domova</h3>
        <p>
          Také zvláštní případy z předchozích oddílů mají oporu ve více zemích. U ledvinové koliky spojila
          metaanalýza 23 prací a na každý stupeň jí vyšlo o 2,4 % vyšší riziko (2,0 až 2,8 %), počítala
          ovšem pohotovosti i hospitalizace. O zdraví lidí bez domova za horka našel přehled jedenáct
          studií, z toho jen čtyři o neodkladné péči. U této skupiny tak závěr stojí na malém počtu měst.{" "}
          <SourceLink id={mazumder}>(Mazumder a kol. 2026)</SourceLink>{" "}
          <SourceLink id={noor}>(Noor a kol. 2025)</SourceLink>
        </p>
        <p>
          Největší rozpor zůstává u věku. Česká záchranka vidí největší procentní nárůst u dospívajících,
          Adelaide i Francie u nejstarších. Studie se liší evidencí,
          srovnávací teplotou i zdravotnictvím. Rozhodlo by ho měření, které by pro stejné obyvatele
          sledovalo zároveň výjezdy, návštěvy pohotovostí i úmrtí ve stejných věkových skupinách. Do té
          doby platí, že horko ohrožuje obě krajní skupiny a každý záznam zachytí lépe jinou z nich.{" "}
          <SourceLink id={janos}>(Janoš a kol. 2025)</SourceLink>{" "}
          <SourceLink id={adelaide}>(Nitschke a kol. 2016)</SourceLink>{" "}
          <SourceLink id={france}>(Josseran a kol. 2009)</SourceLink>
        </p>

        <h2 id="podil-otepleni">Podíl oteplování způsobeného člověkem</h2>
        <h3 id="severozapad-bez-oteplovani">Severozápad USA</h3>
        <p>
          Nejúplnější výpočet existuje pro stejnou událost, kterou jsme sledovali v Seattlu. Nejprve je
          potřeba vědět, jak teplo by bylo bez lidského vlivu.{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#predpoved-2021">Opakovaná předpověď počasí</Link>{" "}
          s ochlazenými oceány a méně skleníkovými plyny ukázala, že oteplování způsobené člověkem zvýšilo
          vrchol veder v oblasti o 1,3 °C (prostřední dvě třetiny odhadů 0,7 až 1,6 °C).{" "}
          <SourceLink id={leach}>(Leach a kol. 2024)</SourceLink>{" "}
          <SourceLink id={leachData}>(data a kód)</SourceLink>
        </p>
        <p>
          Druhý krok převádí teplotu na návštěvy. Tým Michelle Young zjistil z hlášení pohotovostí
          v letech 2018–2025, kolik lidí přijde kvůli horku při jaké teplotě. Do stejného vztahu pak dosadil
          pro každý den dvě hodnoty, skutečné maximum a maximum, které by bylo stejně neobvyklé v klimatu
          bez lidského vlivu. Pro severozápad USA vyšlo druhé maximum ve dnech veder asi o jeden stupeň
          nižší. Rozdíl obou výpočtů je podíl oteplování na návštěvách.{" "}
          <SourceLink id={young}>(Young a kol. 2026)</SourceLink>
        </p>
        <HeatFigure id="graf-severozapad" file="severozapad-2021" height={494}
          alt="Severozápad USA od 20. června do 5. července 2021. Skutečné maximum 28. června 37,1 °C, bez oteplování 36,0 °C. Návštěv kvůli horku 6 763 na 100 000 návštěv, bez oteplování způsobeného člověkem 4 929, interval 4 767 až 5 086.">
          Nahoře nejvyšší denní teplota v průměru oblasti, plně skutečná a čárkovaně vypočtená pro klima
          bez oteplování způsobeného člověkem. Dole návštěvy kvůli horku na každých 100 000 návštěv
          pohotovostí. Plný sloupec je záznam, šrafovaný výpočet a svislá čára u nejteplejších dnů jeho
          95% interval. Zdroj: <SourceLink id={youngData}>Young a kol. 2026, denní data</SourceLink>.
        </HeatFigure>
        <p>
          Dne 28. června připadlo na 100 000 návštěv 6 763 kvůli horku. Bez oteplování způsobeného člověkem
          by jich podle modelu bylo 4 929, tedy o 27 % méně. Jediný stupeň tak přidal víc než čtvrtinu,
          protože za takového horka počet nemocných s teplotou velmi strmě roste. Podobný
          podíl vyšel i v souhrnu celých USA od dubna do října let 2018–2025. Podíl se týká návštěv kvůli
          horku. O všech návštěvách pohotovosti nic neříká.{" "}
          <SourceLink id={young}>(Young a kol. 2026)</SourceLink>{" "}
          <SourceLink id={youngData}>(denní data)</SourceLink>
        </p>
        <h3 id="victoria">Australská Victoria</h3>
        <p>
          Jak málo se tento vliv projeví v celkovém součtu, ukazuje výpočet pro australský stát Victoria.
          Mezi 3,8 milionu návštěv za pět teplých sezon připsal oteplování způsobenému člověkem 0,21 %
          všech návštěv (0,12 až 0,30 %). Oba výsledky si neodporují. Americký dělí jen lidi, kteří přišli kvůli
          horku, australský všechny pacienty.{" "}
          <SourceLink id={xing}>(Xing a kol. 2026)</SourceLink>
        </p>
        <h3 id="cesko-podil">Kde cesta v Česku končí</h3>
        <p>
          Pro Česko je vyčíslený jen první krok, a i ten jen zčásti. Skupina World Weather Attribution
          zjistila, že červnové vedro roku 2026 bylo v Praze ve třídenním průměru maxim o 1,9 °C (0,9 až
          3,0 °C) teplejší, než by stejně vzácné vedro bylo kolem roku 2003. Jde o vliv pozorovaného
          oteplení za poslední dvě desetiletí, odvozený z měření bez klimatických modelů. Podíl člověka
          na tomto čísle práce zvlášť nevyčíslila. Kolik ze 120 ostravských kolapsů připadá na oteplování,
          tedy nevíme. Bylo by k tomu potřeba spojit denní výjezdy nebo návštěvy podle diagnózy s teplotou
          a s výpočtem počasí bez lidského vlivu, podobně jako v USA.{" "}
          <SourceLink id={wwa}>(Keeping a kol. 2026, tabulka 5)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled</h2>
        <p>
          S dalším oteplením návštěv kvůli horku přibude i tehdy, když se lidé nezmění. Projekci přímo
          pro české pohotovosti jsme nenašli. Nejbližší evropský výpočet pochází ze Spojeného království.
          Počítá návštěvy způsobené dny,
          kdy maximum překročí místní hranici 25 až 28 °C, a s oteplením myslí oteplení celé planety proti
          předprůmyslové době.{" "}
          <SourceLink id={britain}>(Edge Health a Greencroft 2026, oddíl 3)</SourceLink>{" "}
          Jak často se mají mimořádně horké dny vracet při dalším oteplení, počítá projekce{" "}
          <Link href="/projekce/cetnost-mimoradne-horkych-dnu/">Jak často se vrátí vedro, které dříve přicházelo jednou za deset let?</Link>
        </p>
        <p>
          Do poloviny století by se tam takové návštěvy asi ztrojnásobily. V letech 1991–2020
          jich na takové dny připadalo asi 17 tisíc ročně. Při oteplení o 1,5 °C kolem roku 2030 vychází
          39 tisíc a při oteplení o 2 °C v polovině století 53 tisíc.{" "}
          <SourceLink id={britain}>(Edge Health a Greencroft 2026)</SourceLink>
        </p>
        <HeatFigure id="graf-vyhled" file="vyhled" height={500}
          alt="Spojené království: 17 tisíc návštěv ročně v letech 1991–2020, 39 tisíc při oteplení o 1,5 °C, 53 tisíc při oteplení o 2 °C, nejhorší rok při 2,5 °C 123 tisíc. Rhode Island při velmi vysokých emisích: +7 % kolem roku 2050 s rozpětím 1,5 až 12,5 a +24 % na konci století s rozpětím 6,9 až 41,8.">
          Všechny hodnoty jsou výpočty. Nahoře návštěvy připsané velmi horkým dnům za rok, čárkovaně
          nejhorší rok padesátých let při oteplení o 2,5 °C a nejméně příznivém z 16 klimatických výpočtů. Dole změna počtu
          návštěv kvůli horku od dubna do října proti teplotám let 2005–2012 při velmi vysokých emisích
          (RCP8.5). Zdroje: <SourceLink id={britain}>Edge Health a Greencroft 2026</SourceLink>,{" "}
          <SourceLink id={rhodeIsland}>Kingsley a kol. 2016</SourceLink>.
        </HeatFigure>
        <p>
          Nejhorší zadání dává pro jediný velmi horký rok v padesátých letech 123 tisíc návštěv. Rozdíl
          mezi 53 a 123 tisíci je rozpětím mezi dvěma zadáními, nikoli statistickým intervalem.
          Většinu růstu do poloviny století přináší teplota, stárnutí a růst obyvatelstva přidají asi
          5 tisíc. Výpočet používá citlivost na horko změřenou v Londýně v minulých letech a se žádným přizpůsobením nepočítá. Kdyby se lidé chránili jako v Adelaide, přibylo by návštěv méně.{" "}
          <SourceLink id={britain}>(Edge Health a Greencroft 2026, oddíl 5)</SourceLink>
        </p>
        <p>
          O kolik se liší samotné klimatické modely, ukazuje americký stát Rhode Island. Při velmi vysokých
          emisích (RCP8.5) by tam koncem století přišlo kvůli horku o 24 % víc lidí než při dnešních teplotách,
          podle jednotlivých modelů o 7 až 42 %. Všech návštěv by přibylo jen o 1,2 %. Při středních emisích
          vychází růst menší. Obyvatelstvo i jeho zvyky tu autoři ponechali beze změny.{" "}
          <SourceLink id={rhodeIsland}>(Kingsley a kol. 2016)</SourceLink>
        </p>
        <p>
          Česka se dotýká starší práce o přijetích do nemocnic s nemocemi dýchacích cest ve 27 zemích
          Evropské unie. Ve východní Evropě, kam zařadila i Česko, stoupl podíl těchto přijetí připsaný horku mezi
          obdobími 1981–2010 a 2021–2050 z 0,17 na 0,31 %, a to v průměru výpočtů při středních (A1B)
          a vysokých (A2) emisích. Jeden z pěti výpočtů ale pro Česko ukázal pokles. Růst na dvojnásobek
          tak z původně velmi malého čísla nedělá velké a pro pohotovosti jde jen o vodítko.{" "}
          <SourceLink id={astrom}>(Åström a kol. 2013, tabulky 1 a 2)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem odpověď závisí</h2>
        <p>
          Nejslabším místem je česká evidence. Ostravské počty známe z tiskových zpráv v hrubých součtech,
          nemocnice hlásily odhady bez výchozího stavu a denní návštěvy podle diagnózy veřejné nejsou.
          Spolehlivější je zahraniční srovnání, protože stejný vzorec, malý růst všech návštěv a velký růst
          potíží z horka, vyšel z nezávislých záznamů v USA, Francii i Austrálii. Odhad podílu oteplování
          stojí na předpokladu, že vztah teploty a návštěv platí stejně ve skutečném i chladnějším klimatu.
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot a mezí srovnání</summary>
          <p>
            <strong>Český záznam.</strong> Mluvčí záchranky přiřadil pacienty k horku podle okolností
            zásahu, nikoli podle konečné diagnózy. Slova „přes“ a „téměř“ znamenají zaokrouhlení, takže
            denní průměry v prvním grafu mohou být o několik lidí vyšší. Teplota z Mošnova zastupuje celý kraj, i když
            ve městech bylo tepleji a na horách chladněji.{" "}
            <SourceLink id={denik}>(Moravskoslezský deník)</SourceLink>{" "}
            <SourceLink id={zzs}>(ZZS MSK)</SourceLink>
          </p>
          <p>
            <strong>Volba srovnávací teploty.</strong> Procenta závisejí na tom, s čím se vedro srovná.
            Česká studie bere 7,9 °C, americká chladný den teplé sezony. Kdyby srovnávaly s obvyklým letním
            dnem, vyšel by menší rozdíl. Studie po dnech také nevidí, zda část lidí jen přišla o několik
            dnů dříve, než by přišla jinak.{" "}
            <SourceLink id={janos}>(Janoš a kol. 2025)</SourceLink>{" "}
            <SourceLink id={usAdults}>(Sun a kol. 2021)</SourceLink>
          </p>
          <p>
            <strong>Zápis diagnózy.</strong> Za ohlášené vlny veder na horko lékaři víc myslí a mohou je
            častěji zapsat. Část nárůstu potíží z horka tak může být přesunem z jiných diagnóz. Dehydratace
            a nízký sodík mají i jiné příčiny. Americké studie se navíc mohou překrývat, protože nemocnice
            v Seattlu leží v oblasti, kterou sleduje i regionální hlášení.{" "}
            <SourceLink id={seattle}>(Wettstein a kol. 2024)</SourceLink>{" "}
            <SourceLink id={cdc}>(Schramm a kol. 2021)</SourceLink>
          </p>
          <p>
            <strong>Přehledy.</strong> Práce se v přehledech opakují, jejich počty proto nelze sčítat.
            Odhady pro starší pacienty se mezi studiemi liší mnohem víc, než by vysvětlila náhoda (ukazatel
            různorodosti I² = 94,4 %). Studie s výrazným výsledkem mohly mít také větší šanci na
            zveřejnění.{" "}
            <SourceLink id={pinto}>(Pinto a kol. 2026)</SourceLink>
          </p>
          <p>
            <strong>Podíl oteplování.</strong> Interval 4 767 až 5 086 zahrnuje nejistotu vztahu mezi
            teplotou a návštěvami. Nezahrnuje všechny nejistoty klimatických modelů. Výpočet pracuje jen
            s denním maximem a s hlášeními, jejichž úplnost se mezi roky mění.{" "}
            <SourceLink id={young}>(Young a kol. 2026)</SourceLink>
          </p>
          <p>
            <strong>Výhled.</strong> Britský výpočet přenáší londýnskou citlivost na celou zemi. Jednotnou
            hodnotu používá i pro všechny lidi od 5 do 64 let. Intervaly rizika autoři uvádějí zvlášť
            v oddílu 5.7, v našem grafu nejsou. Práce o dýchacích nemocech použila starší scénáře a jediný
            regionální model.{" "}
            <SourceLink id={britain}>(Edge Health a Greencroft 2026)</SourceLink>{" "}
            <SourceLink id={astrom}>(Åström a kol. 2013)</SourceLink>
          </p>
        </details>
        <details className="method-details">
          <summary>Postup vlastních přepočtů</summary>
          <p>
            <strong>Tropické dny.</strong> Z denních maxim ČHMÚ jsme vybrali stanice do 600 metrů nad mořem
            s nejméně 62 úplnými roky od roku 1961. Rok počítáme, když od dubna do října chybí nejvýš devět
            dnů. Podmínku splnilo 68 stanic, v roce 2026 jich má dost údajů 65. Skript i roční průměry
            jsou ke stažení.{" "}
            <a className="text-link" href={`${media}/vypocet.py`} download>vypocet.py</a>,{" "}
            <a className="text-link" href={`${media}/tropicke-dny.csv`} download>tropicke-dny.csv</a>,{" "}
            <a className="text-link" href={`${media}/mosnov-2026.csv`} download>mosnov-2026.csv</a>
          </p>
          <p>
            <strong>Verona.</strong> Příloha S1 má pro každý den tři řádky podle věku. Sečtěte sloupec
            „visits“ zvlášť pro dny, kdy je „tempapp_l03“ nad 28,6, a pro ostatní dny. Vyjde 12 082 návštěv
            za 75 dnů a 24 990 za 173 dnů.{" "}
            <SourceLink id={veronaData}>(denní data z Verony)</SourceLink>
          </p>
          <p>
            <strong>Gaborone a Karáčí.</strong> Ve sloupci „hospital“ vyberte „marina“ nebo „aku“
            a ponechte řádky, kde je číslo v „attendences“ i „EHIaccl“. Oddělte hodnoty „EHIaccl“ alespoň 4
            a vydělte součet návštěv počtem dnů. Pro Karáčí studie při stejné hranici uvádí 104 horkých
            dnů, nám jich vychází 68. Příčinu rozdílu jsme nezjistili.{" "}
            <SourceLink id={lindenData}>(Harvard Dataverse)</SourceLink>{" "}
            <SourceLink id={linden}>(van der Linden a kol. 2019, tabulky 2 a 3)</SourceLink>
          </p>
          <p>
            <strong>Severozápad USA.</strong> V souboru „April-Oct_daily_HRI_data.xlsx“ vyberte „Region 10“.
            Sloupec „ed_visits_obs“ je záznam, „scaled_CF_mean“ výpočet bez lidského vlivu. Použité dny
            jsou v tabulce{" "}
            <a className="text-link" href={`${media}/severozapad-2021.csv`} download>severozapad-2021.csv</a>.{" "}
            <SourceLink id={youngData}>(Zenodo)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Dne 29. června 2026 ošetřila záchranka v Moravskoslezském kraji téměř 120 lidí s kolapsem
            z horka, zatímco v běžný den jich bývá nejvýš deset. Celkem vyjížděla o 39 % častěji než
            v průměru. V Mošnově bylo 37,4 °C, nejvíc za všechny červnové dny od roku 1961. Přispět k tomu mohlo i to, že šlo o pátý tropický den za sebou.{" "}
            <SourceLink id={zzs}>(ZZS MSK)</SourceLink>{" "}
            <SourceLink id={irozhlas}>(běžný počet)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
          </p>
          <p>
            Vedro mění hlavně to, s čím lidé přicházejí. Ve třech nemocnicích v Seattlu vzrostl za tři dny
            veder počet návštěv kvůli horku z 33 na 113, všech návštěv dospělých jen z 888 na 909. Stejný
          obraz dává velký americký soubor dospělých pojištěnců i většina prací v systematickém přehledu.{" "}
          <SourceLink id={seattleData}>(Wettstein a kol. 2024)</SourceLink>{" "}
          <SourceLink id={usAdults}>(Sun a kol. 2021)</SourceLink>{" "}
          <SourceLink id={wu}>(Wu a kol. 2023)</SourceLink>
          </p>
          <p>
            Česká záchranka jezdí za velmi horkých dnů o 16 % častěji než při denním průměru 7,9 °C.
            Procentně nejvíc přibývá dospívajících, u lidí nad osmdesát let až tehdy, když vedro trvá.{" "}
            <SourceLink id={janos}>(Janoš a kol. 2025)</SourceLink>
          </p>
          <p>
            Následek lze zmenšit. V Adelaide chodili lidé od 75 let za veder na pohotovost o 17 % častěji,
            dokud město nezavedlo výstrahy a pravidelné telefonáty osamělým. O pět let později nárůst
            zmizel, přispět k tomu ovšem mohla i klimatizace. V Japonsku naopak převozů s úpalem
            přibývá, mezi lety 2010–2014 a 2022–2026 průměrně ze 45 na 74 tisíc za léto. Stárnutí
            z toho vysvětlí jen malou část.{" "}
            <SourceLink id={adelaide}>(Nitschke a kol. 2016)</SourceLink>{" "}
            <SourceLink id={fdma}>(FDMA 2026)</SourceLink>
          </p>
          <p>
            Na severozápadě USA by 28. června 2021 bez oteplování způsobeného člověkem přišlo kvůli horku
            asi o 27 % lidí méně. Další oteplení nápor zvětší. Britský výpočet dochází při oteplení
            o 2 °C k trojnásobku návštěv z velmi horkých dnů proti letům 1991–2020, pokud se lidé
            nepřizpůsobí.{" "}
            <SourceLink id={young}>(Young a kol. 2026)</SourceLink>{" "}
            <SourceLink id={britain}>(Edge Health a Greencroft 2026)</SourceLink>
          </p>
          <p>
            Pro Česko je doloženo, že horko přidává výjezdy záchranky a že vedro z června 2026 bylo v Praze
            asi o 1,9 °C silnější než srovnatelné vedro kolem roku 2003. Výpočet, kolik návštěv
            z toho připadá na změnu klimatu, jsme nenašli. Chybí denní počty návštěv pohotovostí podle diagnózy,
            které by šlo s teplotou spojit.{" "}
            <SourceLink id={janos}>(Janoš a kol. 2025)</SourceLink>{" "}
            <SourceLink id={wwa}>(Keeping a kol. 2026)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
