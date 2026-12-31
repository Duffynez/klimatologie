import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import data from "../../public/media/projekce/delka-vln-veder/data.json";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/delka-vln-veder";
const observation = "/pozorovani/vlny-veder";
const mechanism = "/mechanismy/mechanismy-vln-veder";
const gibson = "DOI_10_1038_s41598_017_12520_2";
const lewis = "DOI_10_1038_s41467_020_16970_7";
const ruosteenoja = "DOI_10_1007_s00382_023_06798_4";
const rousi = "DOI_10_1038_s41467_022_31432_y";
const vautard = "DOI_10_1038_s41467_023_42143_3";
const vogel = "DOI_10_1002_2016GL071235";
const russo = "DOI_10_1088_1748_9326_10_12_124003";
const forster = "DOI_10_5194_essd_18_3889_2026";
const hadcrut = "DATA_HadCRUT_5_2_0_0_Annual_Ensemble";
const chmi = "WEB_Cesky_hydrometeorologicky_us_Vlny_veder_v_historii_a_dnes_27ba4cfb";

const one = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const atLevel = data.perkinsGibson2017.changeAtLevel;
const slopes = data.perkinsGibson2017.perDegree.rows.filter(row => row[0] === "délka nejdelší vlny (dny)");

type FigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function Figure({ id, file, height, alt, children }: FigureProps) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children}{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data grafů s původem (JSON)</a>
        {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
      </figcaption>
    </figure>
  );
}

function LengtheningTable() {
  const levels = [1.5, 2, 3, 4];
  const regions = [["MED", "Středomoří"], ["NEU", "Severní a střední Evropa"]] as const;
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>O kolik dní se prodlouží nejdelší vlna veder sezóny proti klimatu let 1861–1890, medián 27 modelů odečtený z grafu studie</caption>
        <thead>
          <tr>
            <th scope="col">Oblast</th>
            {levels.map(level => <th scope="col" key={level}>+{level.toLocaleString("cs-CZ")} °C</th>)}
            <th scope="col">Průměrné tempo na 1 °C mezi 0,5 a 5 °C (rozpětí modelů)</th>
          </tr>
        </thead>
        <tbody>
          {regions.map(([region, name]) => {
            const [median, low, high] = (slopes.find(row => row[1] === region) ?? []).slice(2) as number[];
            return (
              <tr key={region}>
                <th scope="row">{name}</th>
                {levels.map(level => (
                  <td key={level}>asi {Math.round(atLevel.longestWave[region][atLevel.levels.indexOf(level)])}</td>
                ))}
                <td>{one.format(median)} ({one.format(low)}–{one.format(high)})</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function StudyTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={`${styles.table} ${styles.studyTable}`}>
        <caption>Tři práce o délce evropských vln veder a v čem se liší</caption>
        <thead>
          <tr>
            <th scope="col">Práce</th>
            <th scope="col">Data a scénář</th>
            <th scope="col">Definice vlny</th>
            <th scope="col">Výchozí stav</th>
            <th scope="col">Výsledek pro Evropu</th>
            <th scope="col">Co vyjadřuje rozpětí</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><SourceLink id={gibson}>Perkins-Kirkpatrick a Gibson 2017</SourceLink></th>
            <td>27 modelů CMIP5, velmi vysoké emise (RCP8.5)</td>
            <td>Denní maximum nad 90. percentilem dne, nejméně 3 dny, květen až září</td>
            <td>Hranice i oteplení z let 1861–1890</td>
            <td>Nejdelší vlna při 2 °C asi +6 dní v severní a střední Evropě a +7 dní ve Středomoří, při 4 °C asi +14 a +30 dní (náš odečet z obr. 2c). Průměrné tempo +4,2 a +8,5 dne na 1 °C, dny ve vlnách +16,1 a +24,2 na 1 °C</td>
            <td>1. až 99. percentil modelů, jen u tempa na 1 °C</td>
          </tr>
          <tr>
            <th scope="row"><SourceLink id={ruosteenoja}>Ruosteenoja a Jylhä 2023</SourceLink></th>
            <td>25 modelů CMIP6, 60 výpočtů, střední emise (SSP2-4.5), oprava podle měření</td>
            <td>Denní průměr nad 90. percentilem teplot června až srpna, nejméně 3 dny, jeden den přerušení povolen, vlny celého roku</td>
            <td>Hranice z let 1961–2000, srovnání s oteplením 0,5 °C (1977–1996)</td>
            <td>Dny ve vlnách při 2 °C 3–4× na severu, asi 5× na východě, víc než 6× na jihovýchodě. Počet vln asi 3×</td>
            <td>6. až 94. percentil modelů (jen jihozápad v textu: 31–49 dní)</td>
          </tr>
          <tr>
            <th scope="row"><SourceLink id={lewis}>Perkins-Kirkpatrick a Lewis 2020</SourceLink></th>
            <td>Měření, soubor Berkeley Earth, 1950–2017</td>
            <td>Jako první práce, květen až září</td>
            <td>Hranice z let 1961–1990</td>
            <td>Nejdelší vlna +0,23 až +0,61 dne za desetiletí, dny ve vlnách +1,23 až +2,61 za desetiletí</td>
            <td>Trend, všechny uvedené hodnoty průkazné na hladině 5 %</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function HeatwaveDurationProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#vychozi-stav">Jak dlouhé jsou vlny veder dnes</a></li>
              <li><a href="#proc-se-prodluzuji">Proč se vlny veder prodlužují</a></li>
              <li><a href="#vypocet">Jak se délka vln počítá</a></li>
              <li>
                <a href="#co-vychazi">Co vychází</a>
                <ul>
                  <li><a href="#nejdelsi-vlna">Nejdelší vlna sezóny</a></li>
                  <li><a href="#dny-a-vlny">Dny ve vlnách a počet vln</a></li>
                  <li><a href="#kdy">Kdy svět těchto úrovní dosáhne</a></li>
                  <li><a href="#nejsilnejsi-vlna">Nejsilnější vlna roku</a></li>
                </ul>
              </li>
              <li><a href="#cesko">Česko a střední Evropa</a></li>
              <li><a href="#srovnani-s-merenim">Jak výpočty odpovídají měření</a></li>
              <li><a href="#studie">Kde se studie rozcházejí</a></li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          Při globálním oteplení o 2 °C oproti letům 1861–1890 vychází nejdelší vlna veder léta ve střední
          a severní Evropě asi o 6 dní delší, než byla v tehdejším klimatu. Ve Středomoří je delší asi o 7 dní.
          S dalším oteplením se růst zrychluje, nejvíc ve Středomoří. Jde o medián 27 klimatických modelů, který
          jsme odečetli z grafu ve studii a zaokrouhlili na celé dny. Rozpětí modelů pro jednotlivé úrovně
          oteplení studie neuvádí. Vlnou veder se tu rozumí nejméně tři dny po sobě, kdy denní maximum teploty
          překročí hranici, kterou dané místo v dané části léta dříve překračovalo jen v desetině dnů.
          {" "}<SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c a oddíl Methods, náš odečet)</SourceLink>
        </p>
        <p>
          Odpověď není jedno číslo ze tří důvodů. Délka vln roste s globálním oteplením, takže záleží na tom,
          jak velkého oteplení svět dosáhne. Při 4 °C vychází prodloužení asi o 14 dní ve střední a severní Evropě
          a asi o 30 dní ve Středomoří. Délka roste rychleji na jihu Evropy než na severu, výrazně ale až při
          oteplení nad 2 °C. A modely se v tempu prodlužování rozcházejí několikanásobně. Článek proto nejdřív
          ukáže, jak dlouhé vlny veder byly a jak se prodlužovaly podle měření. Pak vysvětlí, proč se
          prodlužují, jak se jejich délka v modelech počítá,
          co vychází pro jednotlivé části Evropy a pro Česko a jak výpočty obstály proti měření.
        </p>

        <h2 id="vychozi-stav">Jak dlouhé jsou vlny veder dnes</h2>
        <p>
          Délka vlny veder závisí na tom, jak vlnu vymezíme. Celý článek používá jednu definici. Pro každé místo
          a každý kalendářní den se z teplot výchozího období určí hranice, kterou denní maximum překročilo jen
          v deseti procentech dnů. Statistika jí říká 90. percentil. Vlnou veder jsou nejméně tři dny po sobě nad
          touto hranicí a délkou vlny počet těchto dnů. Za sezónu se počítá květen až září a článek sleduje
          nejdelší vlnu každé sezóny. Jak se taková hranice z měření stanovuje, vysvětluje
          oddíl <Link className="text-link" href={`${observation}/#hranice-a-trvani`}>o místních hranicích a souvislých událostech</Link>.
          {" "}<SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020, oddíl Methods)</SourceLink>
        </p>
        <p>
          Protože hranice vychází z místního klimatu, znamená vlna veder v Laponsku jiné teploty než na Sicílii.
          Výhodou je, že lze srovnávat celou Evropu stejným měřítkem: kolik dní po sobě bylo na daném místě
          neobvykle teplo. Nevýhodou je, že délka nevypovídá přímo o tom, jak horko bylo. Proto se vedle ní
          sleduje také počet dní ve vlnách za sezónu, počet samostatných vln a jejich intenzita. Výsledky pro
          délku uvádí článek v celých dnech a změnu vždy vůči klimatu výchozího období.
        </p>
        <p>
          Jak často vlny veder přicházely, ukazují modely opravené podle měření. V letech 1977–1996, kdy byla
          Země zhruba o půl stupně teplejší než v 19. století, připadalo na jedno léto 5 až 7 dní ve vlnách veder,
          a to v celé Evropě. Typická délka vlny se tedy pohybovala v jednotkách dní. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Měření ukazují, že se vlny veder v Evropě už prodlužují. Rozbor denních maxim z mřížkového souboru
          Berkeley Earth za roky 1950–2017 našel průkazné prodlužování nejdelší vlny sezóny ve všech třech
          evropských oblastech. Ve střední Evropě, kam patří i Česko, se nejdelší vlna prodlužovala o 0,36 dne za
          desetiletí. Za 68 let to podle našeho přepočtu dělá asi dva a půl dne. Hodnoty pro všechny oblasti
          shrnuje graf v oddílu o srovnání s měřením. <SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020, tab. 1)</SourceLink>
        </p>
        <p>
          Rychleji než délka nejdelší vlny přibývá dní ve vlnách veder celkem. Ve střední Evropě to bylo 1,84 dne
          za desetiletí, ve Středomoří 2,61 dne. Ve Středomoří se tempo zrychluje. Pro trendy počítané od začátku
          80. let přesahuje 6 dní za desetiletí. Velmi podobné trendy dal ve společných oblastech i druhý soubor
          staničních měření HadGHCND, se kterým autoři výsledky porovnali. <SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020, tab. 1, obr. 1 a 3 a oddíl Results)</SourceLink>
        </p>
        <p>
          Jednotlivé vlny mohou trvat mnohem déle než průměr. Při vlně veder v létě 2015 zůstávala teplota podle
          evropského mřížkového souboru E-OBS nad místní hranicí na některých místech zhruba 30 dní, až do konce
          července. Taková vlna je vzácná, ale ukazuje, o jakých délkách se mluví u nejsilnějších událostí.
          {" "}<SourceLink id={russo}>(Russo a kol. 2015, oddíl o vlně veder 2015)</SourceLink>
        </p>
        <p>
          Prodlužování není v Evropě rovnoměrné. Podle rozboru reanalýzy ERA5 za červenec a srpen let 1979–2020 přibývalo
          v Evropě dní ve vlnách veder o 0,61 dne za desetiletí, zatímco ve zbytku středních zeměpisných šířek
          severní polokoule o 0,21 dne. Evropa je tak jednou z oblastí, kde vln veder přibývá nejrychleji. Tato
          práce používá přísnější definici s nejméně šesti dny a velkou plochou, takže její čísla nelze
          přímo sčítat s ostatními. <SourceLink id={rousi}>(Rousi a kol. 2022, abstrakt, oddíly Results a Methods)</SourceLink>
        </p>

        <h2 id="proc-se-prodluzuji">Proč se vlny veder prodlužují</h2>
        <p>
          Hlavní příčina je prostá. Když se celé rozdělení letních teplot posune k vyšším hodnotám a hranice zůstane
          stejná, dostanou se nad ni i dny, které ji dříve jen těsně nedosáhly. Často leží na začátku a na konci
          horkého období a spojí dvě krátké vlny do jedné dlouhé nebo prodlouží vlnu o několik dní. Na
          vymyšlené řadě teplot to ukazuje
          oddíl <Link className="text-link" href={`${mechanism}/#teplotni-posun`}>Jak se ze tří horkých dnů stane šest</Link> v článku
          o mechanismech vln veder.
        </p>
        <p>
          Posun rozdělení zesiluje půda. Když léto začne suchem, odpaří suchá půda méně vody a víc slunečního tepla
          ohřívá vzduch. V pokusu, kde pět modelů spočítalo roky 1951–2100 jednou s volně se měnící půdní vlhkostí
          a jednou s vlhkostí předepsanou podle let 1971–2000, připadlo ve střední Evropě na tuto vazbu 75 % toho,
          o co se nejteplejší den roku oteplil navíc proti globálnímu průměru. Podrobně pokus rozebírá
          oddíl <Link className="text-link" href={`${mechanism}/#pokus-s-pudou`}>o pokusu s půdou</Link>. <SourceLink id={vogel}>(Vogel a kol. 2017, oddíly 2.1 a 3.3)</SourceLink>
        </p>
        <p>
          Délku vlny řídí také proudění vzduchu. Vlna trvá, dokud nad oblastí setrvává tlaková výše, která brání
          přílivu chladnějšího vzduchu. Rozbor let 1979–2020 spojil rychlý růst veder v západní Evropě s častějším
          a delším stavem, kdy se nad Eurasií rozdělí tryskové proudění do dvou větví. Setrvání tohoto stavu
          vysvětlilo až 35 % kolísání souhrnné intenzity veder v částech západní Evropy. Jak proudění evropská
          vedra ovlivňuje, popisuje
          oddíl <Link className="text-link" href={`${mechanism}/#evropske-proudeni`}>o evropském proudění</Link>. <SourceLink id={rousi}>(Rousi a kol. 2022, abstrakt a oddíl Results)</SourceLink>
        </p>
        <p>
          Z těchto dějů plyne, proč výsledek závisí na emisích a proč se modely rozcházejí. Posun rozdělení
          teplot sleduje globální oteplení, a to je dáno množstvím vypuštěných skleníkových plynů. Odezva půdy
          a proudění se ale mezi modely liší. Model, který má v létě sušší půdu nebo delší setrvání tlakových
          výší, dá při stejném globálním oteplení delší vlny. Proto článek uvádí rozpětí modelů všude, kde ho
          studie zveřejnily.
        </p>

        <h2 id="vypocet">Jak se délka vln počítá</h2>
        <p>
          Hlavní výsledek vychází ze srovnání 27 globálních klimatických modelů ze souboru CMIP5. Každý model
          spočítal historický vývoj let 1861–2005 se skutečně naměřenými koncentracemi skleníkových plynů a potom
          roky 2006–2100 podle scénáře velmi vysokých emisí (RCP8.5). Z každého modelu autoři použili jeden výpočet.
          V tomto scénáři modely postupně projdou úrovněmi oteplení po půl stupni až k 5 °C. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, oddíl Methods a dopl. tab. S1)</SourceLink>
        </p>
        <p>
          Výpočet probíhá v pěti krocích. V každém poli mřížky a v každém modelu se nejprve z let 1861–1890 určí
          hranice 90. percentilu denního maxima pro každý kalendářní den. Okno 15 dnů kolem daného data přitom
          vyhladí náhodné výkyvy. Potom se v každé sezóně květen až září najdou vlny veder a změří se délka nejdelší
          z nich. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, oddíl Methods)</SourceLink>
        </p>
        <p>
          Třetím krokem je globální oteplení. Pro každý model a rok se spočítá průměrná teplota celé Země
          vůči letům 1861–1890. Úroveň oteplení, například 1,5 °C, model dosáhne v roce, od kterého ji drží
          nejméně pět let po sobě. Úrovně jdou po půl stupni. Ve čtvrtém kroku se délka nejdelší vlny
          zprůměruje za těchto pět let a porovná se stavem v letech 1861–1890. Medián změn ze všech modelů tvoří
          křivku, ze které pocházejí hlavní čísla článku. V pátém kroku se pro každý model proloží úrovněmi
          od 0,5 do 5 °C přímka. Její sklon udává průměrnou změnu délky na jeden stupeň globálního oteplení. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, oddíl Methods)</SourceLink>
        </p>
        <p>
          Výsledek tedy není vztažen k roku, ale k úrovni oteplení. Autoři uvádějí, že se většina charakteristik
          vln veder mění s globálním oteplením přibližně přímočaře. K výjimkám patří počet vln a také délka
          nejdelší vlny, která ve většině oblastí mimo tropy roste od oteplení o 3,5 °C prudčeji. Přímka
          proložená celým rozsahem proto nízké úrovně vystihuje
          špatně. Kdybychom její sklon pro Středomoří vynásobili dvěma stupni, dostali bychom 17 dní místo 7,
          které při 2 °C ukazuje sama křivka. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c, oddíl Results a Discussion)</SourceLink>
        </p>
        <p>
          Hodnoty pro jednotlivé úrovně práce v tabulce neuvádí, jsou jen v grafu. Odečetli jsme je proto
          přímo z něj. Čáry grafu jsou v elektronické verzi článku uložené jako přesné úsečky, takže stačilo
          změřit polohu jejich vrcholů a převést ji na dny podle popsané osy. Oblast určuje barva v legendě.
          Chyba odečtu je menší než půl dne, čísla přesto zaokrouhlujeme na celé dny. Čára není hladká, protože
          každý její bod vychází jen z pětiletých průměrů. Rozdíl jednoho dne mezi oblastmi proto není
          spolehlivý. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c, náš odečet)</SourceLink>
        </p>
        <Figure id="graf-vypoctu" file="vypocet" height={560}
          alt="Ilustrační řada dvaceti denních maxim s hranicí 90. percentilu. Nad hranicí jsou dva dny na začátku, šest dní uprostřed a tři dny na konci. Vlnami veder jsou jen úseky se třemi a více dny, nejdelší trvá šest dní. Pod řadou jsou kroky od hranice z let 1861–1890 k mediánu změny délky v 27 modelech při každé úrovni oteplení.">
          Jak vzniká číslo v článku. Horní část je ilustrace s vymyšlenými teplotami: plné body leží nad místní
          hranicí, prázdné pod ní a vodorovné proužky dole označují úseky, které se počítají jako vlna veder.
          Dolní část shrnuje kroky výpočtu ve studii a to, odkud článek bere svá čísla. Schéma Klimatologie.eu
          podle oddílu Methods práce <SourceLink id={gibson}>Perkins-Kirkpatrick a Gibson (2017)</SourceLink>.
        </Figure>
        <p>
          Rozpětí, které článek uvádí u průměrného tempa, vyjadřuje rozdíly mezi modely. Z 27 sklonů vybrali
          autoři medián a 1. až 99. percentil. Při 27 modelech jde prakticky o rozsah od nejnižšího po nejvyšší model. Kolísání počasí
          z roku na rok rozpětí obsahuje jen zčásti. Autoři ho zvlášť odhadli z 21 výpočtů jednoho modelu a podle
          nich vysvětluje jen malou část rozdílů ve sklonu, ale větší část rozptylu při určité úrovni oteplení.
          Rozpětí změn při jednotlivých úrovních do článku kvůli jeho délce nezařadili.
          {" "}<SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, tab. 1 a 3 a oddíly Results a Methods)</SourceLink>
        </p>
        <p>
          Hranici každý model počítá ze svých vlastních teplot. Systematická chyba modelu, například o stupeň
          teplejší léta, se tak do délky vln nepromítne celá. Model s příliš teplými léty má i vyšší hranici.
          Co se do výsledku promítá, je změna teplot a jejich kolísání proti vlastnímu výchozímu stavu modelu.
          Oblasti, za které autoři výsledky uvádějí, jsou velké. Středomoří sahá od 30. do 48. rovnoběžky, severní
          Evropa od 48. do 75. rovnoběžky a zahrnuje i střední Evropu s Českem. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, oddíl Methods a dopl. tab. S2)</SourceLink>
        </p>

        <h2 id="co-vychazi">Co vychází</h2>
        <h3 id="nejdelsi-vlna">Nejdelší vlna sezóny</h3>
        <p>
          Nejdelší vlna veder sezóny se s globálním oteplením prodlužuje zpočátku pomalu a potom stále rychleji.
          Horní část grafu ukazuje, o kolik dní je při jednotlivých úrovních oteplení delší než v letech
          1861–1890. Čím strmější je čára, tím víc dní přidá další půlstupeň. Dolní část ukazuje průměrné tempo
          přes celý rozsah a rozpětí modelů kolem něj. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c a tab. 1)</SourceLink>
        </p>
        <Figure id="graf-hlavni" file="hlavni-vysledek" height={620}
          alt="Prodloužení nejdelší vlny veder roste s globálním oteplením zrychleně. Při 2 °C je medián ve Středomoří asi 7 dní a v severní a střední Evropě asi 6 dní, při 4 °C asi 30 a 14 dní. Průměrné tempo mezi 0,5 a 5 °C je ve Středomoří 8,5 dne na 1 °C s rozpětím modelů 4 až 17,5, v severní a střední Evropě 4,2 dne s rozpětím 1,9 až 13.">
          Nejdelší vlna veder sezóny (květen až září) ve 27 modelech CMIP5. Část A: medián prodloužení proti
          klimatu let 1861–1890, body leží na úrovních oteplení po půl stupni. Hodnoty jsme odečetli z obr. 2c
          práce <SourceLink id={gibson}>Perkins-Kirkpatrick a Gibson (2017, CC BY 4.0)</SourceLink> s chybou menší než půl dne.
          Rozpětí modelů pro ně práce neuvádí. Část B: průměrné tempo podle tabulky 1, kroužek je medián, pruh
          1. až 99. percentil modelů. Celý graf je výpočet, měření v něm není. Graf Klimatologie.eu.
        </Figure>
        <p>
          Při oteplení o 2 °C je prodloužení v obou oblastech podobné, ve střední a severní Evropě asi 6 dní a ve
          Středomoří asi 7 dní. Další dva stupně ale přidají víc než první dva. Při 4 °C je prodloužení ve
          Středomoří asi čtyřikrát větší než při 2 °C, ve střední a severní Evropě víc než dvakrát. Rozdíl mezi
          oblastmi se tak rozevírá až při vyšším oteplení. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c, náš odečet)</SourceLink>
        </p>
        <p>
          Průměrné tempo shrnuje celý rozsah od 0,5 do 5 °C do jediného čísla. Ve Středomoří je to 8,5 dne na
          stupeň, v severní a střední Evropě 4,2 dne. Pomalý začátek a rychlý konec se v něm zprůměrují, takže při
          nízkém oteplení skutečné prodloužení nadsazuje. Hodí se k porovnání oblastí a modelů, ne k výpočtu
          prodloužení při 1,5 nebo 2 °C. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, tab. 1)</SourceLink>
        </p>
        <LengtheningTable />
        <p>
          Poslední sloupec tabulky ukazuje také velikost nejistoty. V severní a střední Evropě se tempo
          nejcitlivějšího modelu od mediánu liší víc než trojnásobně, ve Středomoří zhruba dvojnásobně. Spodní
          okraj je naopak blízko polovině mediánu. I ten je kladný, a proto usuzujeme, že se vlny s oteplením
          prodlužují prakticky ve všech modelech. Modely se rozcházejí v tom, o kolik, nikoli v tom, zda. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, tab. 1)</SourceLink>
        </p>

        <h3 id="dny-a-vlny">Dny ve vlnách a počet vln</h3>
        <p>
          Prodlužování nejdelší vlny je součástí širší změny. Na každý stupeň globálního oteplení přibude v průměru
          v severní a střední Evropě 16,1 dne ve vlnách veder za sezónu, ve Středomoří 24,2 dne. Počet samostatných
          vln přitom roste pomalu, o 1,3 a 1,5 vlny na stupeň. Dní ve vlnách tak přibývá víc, než by odpovídalo
          novým krátkým vlnám. Část přírůstku nesou delší vlny. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, tab. 1)</SourceLink>
        </p>
        <p>
          Stejný obraz dává novější generace modelů. Rozbor 60 výpočtů 25 modelů CMIP6 při středních emisích
          (SSP2-4.5) porovnal oteplení o 2,0 °C s obdobím 1977–1996. Dní ve vlnách veder přibude podle oblasti
          třikrát až více než šestkrát, samostatných vln v celé Evropě zhruba třikrát, na severu o něco méně.
          Graf ukazuje násobky pro jednotlivé oblasti. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, abstrakt a oddíly 3.1 a 5.2)</SourceLink>
        </p>
        <Figure id="graf-dny-a-vlny" file="dny-a-vlny" height={330}
          alt="Při globálním oteplení o 2,0 °C je dní ve vlnách veder v severní Evropě 3 až 4krát více než v letech 1977–1996, ve východní Evropě asi 5krát a v jihovýchodní Evropě více než 6krát. Počet samostatných vln je v celé Evropě asi 3krát vyšší.">
          Násobek dní ve vlnách veder a počtu samostatných vln při oteplení o 2,0 °C proti letům 1977–1996.
          Modré pruhy jsou dny ve vlnách, šedý pruh počet vln. Šipka znamená, že studie uvádí jen dolní mez.
          Přerušovaná čára označuje stav let 1977–1996. Jde o průměr 25 modelů CMIP6, studie v textu neuvádí
          rozpětí těchto násobků. Graf Klimatologie.eu podle textu práce <SourceLink id={ruosteenoja}>Ruosteenoja a Jylhä
          (2023, CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Z obou násobků lze odhadnout, co se děje s průměrnou délkou jedné vlny. Průměrná délka je počet dní ve
          vlnách dělený počtem vln. Na jihovýchodě roste čitatel víc než šestkrát a jmenovatel asi třikrát,
          průměrná vlna je tedy podle našeho přepočtu zhruba dvakrát delší. Na severu, kde dní přibývá
          třikrát až čtyřikrát a vln o něco méně než třikrát, se průměrná vlna prodlužuje méně. Odhad je
          hrubý, protože studie násobky uvádí jen zaokrouhleně a pro počet vln jen za celou Evropu.
        </p>
        <p>
          V absolutních číslech přibude při oteplení o 2,0 °C na severu Evropy asi dva týdny ve vlnách veder
          za léto, na jihu víc než 30 dní. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Pro jihozápadní Evropu uvádí studie i rozpětí modelů, 31 až 49 dní ve vlnách veder za léto. Rozpětí
          odpovídá 6. až 94. percentilu, protože autoři vynechávají nejnižší a nejvyšší z 25 hodnot. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 3.1 a popis obr. 6)</SourceLink>
        </p>

        <h3 id="kdy">Kdy svět těchto úrovní dosáhne</h3>
        <p>
          Kdy přijde prodloužení uvedené pro 2 °C, závisí na emisích. Průměr let 2016–2025 byl podle měření
          o 1,26 °C teplejší než léta 1850–1900. Velká část prodloužení pro oteplení o 1,5 °C tak už podle modelů
          nastala. <SourceLink id={forster}>(Forster a kol. 2026, oddíl 7)</SourceLink>
        </p>
        <p>
          Hranice 2 °C se při středních emisích dosáhne v různých modelech v různou dobu. Ve skupině 25 modelů
          CMIP6 ji tři modely překročí už v polovině 20. let tohoto století a jeden až v 70. letech. Rozdíl vychází
          z toho, jak citlivě modely na skleníkové plyny reagují. Obě modelové práce proto vztahují výsledky
          k úrovni oteplení, nikoli k roku, a stejně postupuje i tento článek.
          {" "}<SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíly 2.2 a 6.2 a tab. 1)</SourceLink>
        </p>

        <h3 id="nejsilnejsi-vlna">Nejsilnější vlna roku</h3>
        <p>
          Délka vlny je jedna ze složek toho, jak silná vlna je. Druhou je, o kolik teplota překročí hranici.
          Práce s modely CMIP6 obojí spojuje do ukazatele, který sčítá překročení hranice přes všechny dny vlny,
          a sleduje nejsilnější vlnu každého léta. V letech 1977–1996 nevznikla v létě žádná vlna ve více než
          60 % let. Při oteplení o 2,0 °C klesne podíl let bez vlny veder asi na 8 %. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 4)</SourceLink>
        </p>
        <p>
          Vlna, která v letech 1977–1996 přicházela jednou za deset let, má při oteplení o 2,0 °C na severu Evropy
          každý rok šanci asi 50 %, na jihu 80 až 90 %. Ještě rychleji přibývá vln, které dříve přicházely jen
          jednou za sto let. Z dřívějších výjimečných vln se tedy stávají běžné. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, abstrakt)</SourceLink>
        </p>
        <Figure id="graf-nejsilnejsi-vlna" file="nejsilnejsi-vlna" height={300}
          alt="Při oteplení o 2,0 °C má vlna veder, která v letech 1977–1996 přicházela jednou za deset let, každý rok šanci asi 50 % na severu Evropy a 80 až 90 % na jihu. Dřívější stoletá vlna má šanci asi 20 % na severu a 60 % na jihu.">
          Roční pravděpodobnost, že nejsilnější vlna léta překoná vlnu, která v letech 1977–1996 přicházela
          jednou za deset nebo jednou za sto let. Pruhy platí pro oteplení o 2,0 °C, svislá čárka ukazuje
          pravděpodobnost ve výchozím období, tedy 10 % a 1 %. Světlá část pruhu na jihu je rozpětí, které studie
          uvádí slovy. Jde o výpočet 25 modelů CMIP6 při středních emisích. Graf Klimatologie.eu podle abstraktu
          práce <SourceLink id={ruosteenoja}>Ruosteenoja a Jylhä (2023, CC BY 4.0)</SourceLink>.
        </Figure>

        <h2 id="cesko">Česko a střední Evropa</h2>
        <p>
          Otevřeně dostupnou projekci délky vln veder přímo pro české území jsme nenašli. Česko proto popisujeme
          pomocí oblastí, do kterých patří. V hlavním výpočtu leží na jižním okraji oblasti severní Evropy, která
          sahá od 48. rovnoběžky po Skandinávii. Platí pro něj tedy prodloužení asi o 6 dní při oteplení o 2 °C
          a asi o 14 dní při 4 °C. Protože se prodloužení v Evropě zvětšuje od severu k jihu, je pravděpodobné, že
          skutečná hodnota pro Česko leží nad průměrem celé oblasti. Výpočet pro menší oblast by to ale musel
          potvrdit. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c a dopl. tab. S2, náš odečet)</SourceLink>
        </p>
        <p>
          Novější práce s modely CMIP6 dělí Evropu jemněji. Česko leží převážně v její západní části, jen východní
          okraj sahá do východní části. Pro východní Evropu uvádí studie při oteplení o 2,0 °C pětinásobek dní ve
          vlnách veder proti letům 1977–1996. Pro západní část číslo v textu neuvádí. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíly 2.3 a 5.2 a obr. 4)</SourceLink>
        </p>
        <p>
          Ve střední a východní Evropě se podle stejné práce nejsilnější vlna léta posune asi o týden později.
          Ve výchozím období připadala obvykle na dobu mezi 15. a 25. červencem. Modely se na směru tohoto posunu
          shodují. Pro Česko z toho plyne, že nejsilnější vlna léta bude častěji připadat až na konec července. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, abstrakt a oddíl 3.2)</SourceLink>
        </p>
        <p>
          Měření pro střední Evropu ukazují prodlužování nejdelší vlny o 0,36 dne a přírůstek 1,84 dne ve vlnách
          veder za desetiletí v letech 1950–2017. Obojí je průkazné. Česká data podle jiné definice tento obraz
          doplňují. Český hydrometeorologický ústav počítá tropické dny, kdy odpolední maximum teploty dosáhne
          aspoň 30 °C. <SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020, tab. 1)</SourceLink> <SourceLink id={chmi}>(ČHMÚ 2026)</SourceLink>
        </p>
        <p>
          V letech 1961–1990 připadalo na rok v průměru 5 tropických dnů, v letech 1991–2020 asi 11. Nejdelší
          souvislé období tropických dnů na území Česka trvalo 16 dní, od 1. do 16. srpna 2015. <SourceLink id={chmi}>(ČHMÚ 2026)</SourceLink>
        </p>
        <p>
          Na jedné stanici, ve Strážnici, bylo v tomto období nejvíc 14 tropických dnů po sobě. Pevná hranice
          30 °C se liší od místního 90. percentilu, takže tato čísla nelze přímo srovnávat s výsledky modelů.
          Ukazují ale, jak dlouhé vlny Česko už zažilo. Vznik českých měření popisuje oddíl <Link className="text-link" href={`${observation}/#vedra-v-cesku`}>o vedrech v Česku</Link>. <SourceLink id={chmi}>(ČHMÚ 2026)</SourceLink>
        </p>

        <p>
          Jak se vedra projevují v počtu zemřelých a v návštěvách pohotovostí, sledují mezi důsledky články{" "}
          <Link className="text-link" href="/dusledky/umrti-v-horkych-dnech/">Úmrtí v horkých dnech</Link> a{" "}
          <Link className="text-link" href="/dusledky/vedra-a-zdravi/">Vedra a návštěvy pohotovostí</Link>. Tento článek zůstává u délky vln veder.
        </p>

        <h2 id="srovnani-s-merenim">Jak výpočty odpovídají měření</h2>
        <p>
          Výpočty lze zkoušet dvěma způsoby. Prvním je porovnat stav, který modely počítají pro minulost, se stavem
          změřeným. Modely CMIP6 opravené podle evropského souboru E-OBS dávají pro výchozí období v průměru za
          Evropu o něco víc dní ve vlnách veder, než ukazují měření. Počet samostatných vln odpovídá dobře.
          Rozdíl mezi modely je přitom podobně velký jako rozdíl jejich průměru od měření. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 2.4 a obr. 5)</SourceLink>
        </p>
        <p>
          Tato shoda ale není nezávislou zkouškou. Autoři sami uvádějí, že dobrou shodu z velké části vysvětluje
          oprava modelů podle měření. Pro menší části Evropy jsou odchylky od měření větší a autoři je připisují
          hlavně přirozenému kolísání počasí v krátkém srovnávacím období. Přísnější zkouškou je změna v čase.
          {" "}<SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 2.4)</SourceLink>
        </p>
        <p>
          Druhým způsobem je proto porovnat naměřené prodlužování s tempem, které dávají modely. Práci, která by to
          pro délku vln v Evropě udělala přímo, jsme nenašli. Provedli jsme proto vlastní srovnání. Nejdřív je
          potřeba vědět, které části křivky měření odpovídá. Přímka proložená 68 ročními hodnotami souboru
          HadCRUT5 stoupá mezi lety 1950 a 2017 z 0,05 na 1,04 °C nad průměr let 1861–1890. Měření tedy zachycuje
          první stupeň oteplení. <SourceLink id={hadcrut}>(HadCRUT5, globální roční anomálie, náš výpočet)</SourceLink>
        </p>
        <p>
          Při oteplení o 1 °C ukazuje křivka modelů prodloužení o 2,5 dne v severní a střední Evropě a o 3,6 dne ve
          Středomoří. Země se v letech 1950–2017 oteplovala o 0,15 °C za desetiletí. Když oba údaje
          vynásobíme, dostaneme tempo, jakým by se nejdelší vlna prodlužovala podle modelů: 0,37 a 0,53 dne za
          desetiletí. Průměrné tempo z tabulky 1 se sem nehodí, protože zahrnuje i rychlý růst při oteplení až
          o 5 °C. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c, náš odečet a výpočet)</SourceLink>
        </p>
        <Figure id="graf-mereni" file="srovnani-s-merenim" height={340}
          alt="Nejdelší vlna veder se v letech 1950–2017 prodlužovala v severní Evropě o 0,23 dne za desetiletí a ve střední Evropě o 0,36 dne. Medián modelů pro obě oblasti dohromady dává při naměřeném oteplování 0,37 dne. Ve Středomoří je naměřený trend 0,61 dne za desetiletí, podle modelů 0,53 dne.">
          Změna délky nejdelší vlny veder v letech 1950–2017 v dnech za desetiletí. Plné body jsou naměřený trend
          ze souboru Berkeley Earth podle <SourceLink id={lewis}>Perkins-Kirkpatrick a Lewis (2020, tab. 1, CC BY 4.0)</SourceLink>.
          Prázdné kroužky jsou výpočet: medián prodloužení ve 27 modelech při oteplení o 1 °C podle <SourceLink id={gibson}>Perkins-Kirkpatrick
          a Gibson (2017, obr. 2c, náš odečet)</SourceLink> krát globální oteplení 0,15 °C za desetiletí podle <SourceLink id={hadcrut}>HadCRUT5</SourceLink>.
          Pruhy ukazují totéž zvlášť pro první a druhou polovinu stupně. Rozpětí modelů nevyjadřují, to práce pro
          tuto část křivky neuvádí. Severní a střední Evropa tvoří v modelové práci jednu oblast, v měření dvě.
          Graf Klimatologie.eu.
        </Figure>
        <p>
          Měření i modely ukazují prodlužování stejným směrem a podobně rychlé. Ve střední Evropě se naměřené tempo
          0,36 dne za desetiletí s mediánem modelů téměř kryje. V severní Evropě je naměřené prodlužování pomalejší,
          činí 0,23 dne. Ve Středomoří je naopak o něco rychlejší, 0,61 dne proti 0,53 dne z modelů.
          {" "}<SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020, tab. 1)</SourceLink> <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c, náš výpočet)</SourceLink>
        </p>
        <p>
          Stejný postup pro počet dní ve vlnách veder dává podobný obraz. Z modelů vychází 1,5 dne za desetiletí pro
          severní a střední Evropu, naměřené hodnoty 1,23 a 1,84 dne leží po obou stranách. Ve Středomoří je
          naměřených 2,61 dne proti 2,4 dne z modelů. <SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020, tab. 1)</SourceLink> <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2a, náš výpočet)</SourceLink>
        </p>
        <p>
          Srovnání je hrubé a ani shodu, ani rozdíly nelze číst jako přesnou zkoušku modelů. Hranici měření počítají
          z let 1961–1990, modely z chladnějších let 1861–1890. Hranice měření tedy leží výš a naměřené vlny spíše
          zkracuje. Oblasti mají podobné, ale ne stejné hranice. Trend za 68 let zahrnuje i přirozené kolísání,
          které autoři modelů považují u jedné úrovně oteplení za podstatné. Protože neznáme rozpětí modelů pro
          první stupeň, nelze říct, zda je odchylka severní Evropy významná.
        </p>
        <p>
          U jiné veličiny ukazuje srovnání opačný směr. Teplota nejteplejšího letního dne rostla v západní Evropě
          v letech 1950–2022 o 3,4 °C na stupeň globálního oteplení a tento růst překonaly jen 4 z 273 výpočtů
          modelů CMIP6. Asi 0,8 °C z toho připadá na častější přísun teplého vzduchu od jihu, který modely
          nezachycují. Také rozbor reanalýzy ERA5 uvádí, že modely podceňují oteplování západní Evropy.
          {" "}<SourceLink id={vautard}>(Vautard a kol. 2023, abstrakt a oddíl Results)</SourceLink> <SourceLink id={rousi}>(Rousi a kol. 2022, oddíl Discussion)</SourceLink>
        </p>
        <p>
          Pro hlavní odpověď z toho plyne, že směr změny je dobře doložený a že na prvním stupni oteplení odpovídá
          měření i její velikost. Zrychlení, které modely počítají pro vyšší oteplení, zatím měření ověřit nemohlo.
          V západní Evropě naopak modely podceňují růst nejvyšších teplot, a pokud tento rozdíl vychází ze změny
          proudění, mohou podcenit i délku vln. Práci, která by porovnala starší zveřejněnou projekci délky vln
          s pozdějším měřením, jsme v otevřené literatuře nenašli. <SourceLink id={vautard}>(Vautard a kol. 2023, oddíl Discussion)</SourceLink>
        </p>

        <h2 id="studie">Kde se studie rozcházejí</h2>
        <p>
          Hlavní číslo, prodloužení nejdelší vlny, stojí na jedné práci. Druhou otevřeně dostupnou práci, která
          by délku nejdelší vlny pro evropské oblasti vyčíslila podle úrovní oteplení, jsme nenašli. Odpověď
          článku je proto potřeba číst jako výsledek jednoho souboru 27 modelů jedné generace. Druhá práce
          s modely CMIP6 a třetí s měřením ji podpírají ve směru a řádu změny, ale ne v přesném čísle.
        </p>
        <p>
          Všechny tři práce vymezují vlnu veder místní hranicí 90. percentilu a délkou nejméně tří dnů. Liší se
          v tom, zda sledují denní maximum, nebo denní průměr teploty, v délce sezóny, ve výchozím období hranice
          a v tom, zda vlna smí mít den přerušení. Tyto rozdíly mění počty dní ve vlnách, takže čísla nelze
          vynést do jednoho grafu. Srovnávací tabulka je proto staví vedle sebe s jejich definicemi.
        </p>
        <StudyTable />
        <p>
          Při stejné veličině se obě modelové práce shodují v řádu. Novější práce udává pro sever Evropy přírůstek
          asi dvou týdnů ve vlnách veder mezi oteplením 0,5 a 2,0 °C. Ze starší práce vychází mezi týmiž úrovněmi
          pro severní a střední Evropu asi 21 dní. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 3.1)</SourceLink> <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2a, náš odečet)</SourceLink>
        </p>
        <p>
          Pro jih Evropy udává novější práce víc než 30 dní, ze starší vychází pro Středomoří asi 28 dní.
          Na jihu se tedy obě práce shodují lépe než na severu. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíl 3.1)</SourceLink> <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2a, náš odečet)</SourceLink>
        </p>
        <p>
          Nižší hodnota novější práce pro sever má několik možných důvodů, které autoři přímo nerozebírají.
          Novější práce používá denní průměr teploty místo denního maxima a hranici určuje z teplot června až
          srpna let 1961–2000, tedy z teplejšího období. Její oblast severní
          Evropy začíná až na 54. rovnoběžce, zatímco ve starší sahá na jih až k 48. rovnoběžce. Rozdíl tedy
          neříká, která generace modelů je přesnější, ale připomíná, že číslo závisí na definici.
        </p>
        <p>
          Ve všech třech pracích platí stejné pořadí oblastí. Na jihu Evropy přibývá dní ve vlnách rychleji než na
          severu, a to v měření i v obou generacích modelů. Totéž platí pro délku nejdelší vlny v obou pracích,
          které ji pro evropské oblasti vyčíslily. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2 a tab. 1)</SourceLink> <SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020, tab. 1)</SourceLink> <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíly 3.1 a 6.1)</SourceLink>
        </p>
        <p>
          Velikost tohoto rozdílu závisí na úrovni oteplení. Při 2 °C činí u délky nejdelší vlny jen asi den, což je
          v mezích nepřesnosti výpočtu. Při 4 °C je prodloužení ve Středomoří zhruba dvojnásobné. Pro odpověď článku
          z toho plyne, že pořadí oblastí je doložené dobře, ale výrazný náskok Středomoří platí až pro silné
          oteplení a stojí na jedné práci. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c, náš odečet)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Spolehlivost odpovědi určují čtyři vlivy. Největší je rozdíl mezi modely, které se při stejném
          globálním oteplení rozcházejí v délce vln až několikanásobně. Druhým je úroveň oteplení, kterou určí
          budoucí emise. Třetím je, že hlavní číslo stojí na jedné práci se staršími modely, která pro jednotlivé
          úrovně oteplení neuvádí rozpětí, a že měření zatím ověřila jen první stupeň. Čtvrtým je definice vlny,
          na které závisí
          konkrétní čísla, ale ne směr změny. Modely navíc nemusí správně zachytit změny proudění nad Evropou,
          a to může délku vln v západní Evropě posunout nahoru.
        </p>
        <details className="method-details">
          <summary>Rozbor hlavních nejistot</summary>
          <p>
            <strong>Rozdíly mezi modely.</strong> Rozpětí 1. až 99. percentilu sklonů zahrnuje při 27 modelech
            prakticky nejnižší i nejvyšší model. V severní a střední Evropě sahá od 1,9 do 13 dní na stupeň.
            Autoři jej připisují hlavně fyzikálním rozdílům mezi modely, například zachyceným dějům, jejich
            zjednodušení, rozlišení a citlivosti klimatu. Přirozené kolísání
            vysvětluje podle 21 výpočtů jednoho modelu jen malou část rozdílů ve sklonu. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, tab. 1 a oddíl Results)</SourceLink>
          </p>
          <p>
            <strong>Odečet z grafu.</strong> Prodloužení při dané úrovni oteplení čteme z mediánové křivky, samotný
            odečet přidává chybu menší než půl dne. Větší nejistota je v křivce samé. Její body vycházejí
            z pětiletých průměrů, takže v severní a střední Evropě se mezi 2 a 2,5 °C téměř nezvedne. Sklon
            z tabulky 1 je medián sklonů jednotlivých modelů. Popisuje celý rozsah do 5 °C a pro 1,5 °C by
            prodloužení nadsadil asi dvojnásobně. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c, tab. 1 a oddíl Methods)</SourceLink>
          </p>
          <p>
            <strong>Velké oblasti.</strong> Oblast severní Evropy sahá od Česka po Skandinávii a průměr za ni
            nepopisuje přesně žádné místo. Pro Česko, které leží na jejím jižním okraji, může být skutečné
            prodloužení větší. Českou projekci délky vln s otevřeným plným textem jsme nenašli.
          </p>
          <p>
            <strong>Oprava modelů a krátké srovnání.</strong> Modely CMIP6 v novější práci jsou opravené podle
            měření, a proto se s nimi ve výchozím stavu dobře shodují. Shoda tak nezkouší, zda modely správně
            počítají vlny veder samy. Pro menší oblasti jsou odchylky větší. <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023, oddíly 2.4 a 6.2)</SourceLink>
          </p>
          <p>
            <strong>Vlastní srovnání s měřením.</strong> Srovnání trendu za léta 1950–2017 se začátkem křivky modelů
            spojuje dvě práce s různým výchozím obdobím hranice a mírně jinými hranicemi oblastí. Předpokládá, že
            při nulovém oteplení je změna nulová. Podle první poloviny stupně by tempo modelů vyšlo asi o pětinu
            nižší, podle druhé asi o pětinu vyšší. Shoda mediánu s měřením proto neznamená, že modely mají přesnost
            na setiny dne. <SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020)</SourceLink> <SourceLink id={hadcrut}>(HadCRUT5)</SourceLink>
          </p>
          <p>
            <strong>Proudění a půda.</strong> Modely podceňují růst nejvyšších teplot v západní Evropě, zčásti
            proto, že nezachycují častější přísun teplého vzduchu od jihu. Délku vln určuje setrvání tlakových
            výší a vysychání půdy, a obojí se mezi modely liší. Kdyby modely změnu proudění podceňovaly
            soustavně, byly by projekce délky vln pro tuto oblast příliš nízké. <SourceLink id={vautard}>(Vautard a kol. 2023, oddíl Discussion)</SourceLink> <SourceLink id={rousi}>(Rousi a kol. 2022, oddíl Discussion)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Při globálním oteplení o 2 °C oproti letům 1861–1890 je nejdelší vlna veder léta ve střední a severní
            Evropě podle mediánu 27 modelů asi o 6 dní delší a ve Středomoří asi o 7 dní delší. Růst se s oteplením
            zrychluje, při 4 °C je to asi 14 a 30 dní. Čísla jsme odečetli z grafu studie, která pro ně neuvádí
            rozpětí modelů. V průměrném tempu na 1 °C se modely rozcházejí od zhruba poloviny mediánu až po jeho
            dvoj- až trojnásobek. <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017, obr. 2c a tab. 1, náš odečet)</SourceLink>
          </p>
          <p>
            Vlny se prodlužují, protože se rozdělení letních teplot posouvá nad pevnou hranici a dny na okrajích
            horkých období se k vlnám připojují. Posun zesiluje vysychání půdy a délku ovlivňuje setrvání tlakových
            výší. Novější generace modelů dává stejný obraz: při 2,0 °C je dní ve vlnách veder na severu Evropy
            třikrát až čtyřikrát víc a na jihovýchodě víc než šestkrát, zatímco vln samých asi třikrát víc.
            {" "}<SourceLink id={vogel}>(Vogel a kol. 2017)</SourceLink> <SourceLink id={rousi}>(Rousi a kol. 2022)</SourceLink> <SourceLink id={ruosteenoja}>(Ruosteenoja a Jylhä 2023)</SourceLink>
          </p>
          <p>
            Měření už prodlužování zachytila. Ve střední Evropě se nejdelší vlna v letech 1950–2017 prodlužovala
            o 0,36 dne za desetiletí, téměř stejně jako podle mediánu modelů pro první stupeň oteplení. V severní
            Evropě bylo naměřené tempo pomalejší než v modelech, ve Středomoří o něco rychlejší. V západní Evropě
            modely podceňují růst nejvyšších teplot. Pro Česko jsme otevřenou projekci délky vln nenašli. Patří do
            oblasti s prodloužením asi o 6 dní při 2 °C a v srpnu 2015 tu nastalo 16 tropických dnů po sobě.
            {" "}<SourceLink id={lewis}>(Perkins-Kirkpatrick a Lewis 2020)</SourceLink> <SourceLink id={gibson}>(Perkins-Kirkpatrick a Gibson 2017)</SourceLink> <SourceLink id={vautard}>(Vautard a kol. 2023)</SourceLink> <SourceLink id={chmi}>(ČHMÚ 2026)</SourceLink>
          </p>
          <p>
            Na směr odpovědi se lze spolehnout, protože jej dokládají dvě generace modelů i měření. Na přesné
            číslo méně, protože stojí na jedné práci, modely se v tempu rozcházejí několikanásobně a měření zatím
            pokrývá jen první stupeň oteplení. Že se vlny ve Středomoří prodlužují rychleji než ve střední a severní
            Evropě, ukazují modely i měření. Při 2 °C je ale tento rozdíl malý a výrazný je až při vyšším oteplení.
          </p>
        </div>
      </div>
    </article>
  );
}
