import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import data from "../../public/media/projekce/permafrost-a-uhlik/data.json";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/permafrost-a-uhlik";
const observation = "/pozorovani/snehova-pokryvka-a-permafrost/";
const mechanism = "/mechanismy/prenos-tepla-do-pudy-a-tani-permafrostu/";
const schneider = "DOI_10_5194_bg_12_3469_2015";
const macdougall = "DOI_10_5194_bg_13_2123_2016";
const koven = "DOI_10_1098_rsta_2014_0423";
const hugelius14 = "DOI_10_5194_bg_11_6573_2014";
const hugelius24 = "DOI_10_1029_2023GB007969";
const mishra = "DOI_10_1126_sciadv_aaz5236";
const biskaborn = "DOI_10_1038_s41467_018_08240_4";
const streletskiy = "DOI_10_1038_s43247_026_03824_1";
const budget = "DOI_10_5194_essd_18_3211_2026";
const burke = "DOI_10_5194_tc_14_3155_2020";
const turetsky = "DOI_10_1038_s41561_019_0526_0";
const walter = "DOI_10_1038_s41467_018_05738_9";
const mcguire = "DOI_10_1073_pnas_1719903115";
const xi = "DOI_10_1126_sciadv_adz8478";
const park = "DOI_10_1126_sciadv_adn8819";
const steinert = "DOI_10_1038_s41467_026_73612_0";
const georgievski = "DOI_10_1029_2024EF005153";
const fewster = "DOI_10_1038_s41558_022_01296_7";
const uxa = "DOI_10_5194_gmd_14_1865_2021";
const natali = "DOI_10_1038_s41558_019_0592_8";
const virkkala = "DOI_10_1038_s41558_024_02234_5";
const ipcc = "DOI_10_1017_9781009157896_007";
const number = (value: number, digits = 0) =>
  value.toLocaleString("cs-CZ", { minimumFractionDigits: digits, maximumFractionDigits: digits }).replace("-", "−");

const dataFiles = [
  { href: `${media}/data.json`, label: "Převzaté hodnoty použité v grafech, s odkazem na původní práce" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů" },
];

type FigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function Figure({ id, file, height, alt, children }: FigureProps) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        { href: `${media}/data.json`, label: "data" },
        { href: `${media}/graf.py`, label: "skript" },
      ]} />
    </ArticleFigure>
  );
}

function ValuesTable() {
  const years = [2050, 2100, 2200, 2300];
  return (
    <details className="method-details">
      <summary>Číselné hodnoty uvolněného uhlíku podle scénáře a roku</summary>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <caption>Uhlík uvolněný ve formě CO₂ z nově rozmrzlé půdy v miliardách tun, součet od předprůmyslové doby</caption>
          <thead>
            <tr>
              <th scope="col">Scénář</th>
              {years.map(year => <th scope="col" key={year}>Do roku {year}</th>)}
            </tr>
          </thead>
          <tbody>
            {data.release.rows.map(row => (
              <tr key={row.scenario}>
                <th scope="row">{row.label}<small>{row.scenario}</small></th>
                {row.values.map(value => (
                  <td key={value.year}>{number(value.median)} ({number(value.low)}–{number(value.high)})</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        První číslo je medián, v závorce jsou prostřední dvě třetiny (68 %) z 500 výpočtů pro každý scénář. Scénář RCP6.0 grafy
        kvůli přehlednosti neukazují. Leží mezi středními a velmi vysokými emisemi a rozdíl proti středním emisím
        se u něj projeví hlavně po roce 2100 <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, tabulka 2)</SourceLink>.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Práce o budoucím uhlíku z oblasti permafrostu a jejich definice</caption>
      <thead>
        <tr>
          <th scope="col">Práce a postup</th>
          <th scope="col">Výsledek v miliardách tun uhlíku</th>
          <th scope="col">Co se počítá</th>
          <th scope="col">Období</th>
          <th scope="col">Zadání</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row"><SourceLink id={schneider}>Schneider von Deimling a kol. 2015</SourceLink><small>zjednodušený model půdy s hlubokým uhlíkem a jezery, 500 výpočtů</small></th>
          <td>Uvolní se 36 (20–58) a 87 (42–141)</td>
          <td>CO₂ z nově rozmrzlé půdy, bez rostlin</td>
          <td>Do roku 2100, vůči předprůmyslové době</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Medián a prostřední dvě třetiny (68 %) výpočtů</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={macdougall}>MacDougall a Knutti 2016</SourceLink><small>model zemského systému UVic, 250 variant</small></th>
          <td>Uvolní se 56 (13–118) a 101 (27–199)</td>
          <td>Uhlík z permafrostu do hloubky 3,35 m, bez metanu</td>
          <td>Do roku 2100, výpočet začíná rokem 1850</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Průměr a prostředních 90 % variant</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={koven}>Koven a kol. 2015</SourceLink><small>mapy půd, laboratorní rozklad vzorků a teploty z modelů</small></th>
          <td>Uvolní se 20,8 (12,2–33,4) a 57,4 (27,9–112,6)</td>
          <td>Celá půda v oblasti permafrostu včetně aktivní vrstvy, bez rostlin</td>
          <td>2010–2100</td>
          <td>Střední (RCP4.5) a velmi vysoké emise (RCP8.5)</td>
          <td>Průměr, nejnižší a nejvyšší model</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={georgievski}>Georgievski a kol. 2025</SourceLink><small>model zemského systému MPI-ESM</small></th>
          <td>Rozmrzne asi 122 a 229</td>
          <td>Uhlík, který rozmrzne. Do ovzduší z něj přejdou asi tři čtvrtiny</td>
          <td>Do roku 2300</td>
          <td>Oteplení ustálené na 2 a 3 °C</td>
          <td>Jeden model, rozptyl abstrakt neuvádí</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={mcguire}>McGuire a kol. 2018</SourceLink><small>pět modelů půdy a vegetace, jeden klimatický model</small></th>
          <td>Přibude 71 (8–244), ubude 208 (od ztráty 641 po přírůstek 167)</td>
          <td>Čistá změna zásoby v půdě a rostlinách</td>
          <td>2010–2299</td>
          <td>Střední (RCP4.5) a velmi vysoké emise (RCP8.5)</td>
          <td>Průměr, nejnižší a nejvyšší model</td>
        </tr>
        <tr>
          <th scope="row"><SourceLink id={xi}>Xi a kol. 2026</SourceLink><small>model ORCHIDEE-MICT s hlubokým uhlíkem</small></th>
          <td>Přibude 41, ubude 3 a ubude 32</td>
          <td>Čistá změna zásoby v půdě a opadu severně od 30° s. š.</td>
          <td>1900–2100</td>
          <td>Nízké (SSP1-2.6), vysoké (SSP3-7.0) a velmi vysoké emise (SSP5-8.5)</td>
          <td>Jeden model, rozptyl se neuvádí</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function PermafrostCarbonProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Z půdy, která do roku 2100 nově rozmrzne kvůli oteplení nad předprůmyslovou úroveň, se podle výpočtů uvolní
          asi 36 miliard tun uhlíku při nízkých emisích a 87 miliard tun při velmi vysokých. Prostřední dvě třetiny výpočtů leží mezi 20 a 58 miliardami tun v prvním případě a mezi 42 a 141 miliardami ve druhém. Druhý model, postavený zcela jinak, dospěl k blízkým hodnotám <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, tabulka 2)</SourceLink> <SourceLink id={macdougall}>(MacDougall a Knutti 2016, oddíl 4)</SourceLink>.
        </p>
        <p>
          Takové množství odpovídá třem a půl až osmi a půl roku dnešních emisí z fosilních paliv. Část uhlíku
          navíc znovu zachytí rostliny, kterým v teplejším severu svědčí delší léto a více CO₂. Kolik uhlíku se
          uvolní z půdy a kolik ho v ovzduší opravdu přibude, jsou proto dvě různé otázky. Tento článek odpovídá
          nejprve na první a potom ukazuje, co se o druhé ví <SourceLink id={budget}>(Friedlingstein a kol. 2026, fosilní emise roku 2024)</SourceLink> <SourceLink id={mcguire}>(McGuire a kol. 2018, abstrakt)</SourceLink>.
        </p>
        <p>
          Výklad začíná zásobou uhlíku ve zmrzlé půdě a tím, proč rozmrzání její rozklad spustí. Pokračuje
          postupem výpočtu, výsledky do roku 2100 a po něm a úlohou rostlin. Nakonec porovnává modely
          s měřením a jednotlivé studie mezi sebou.
        </p>

        <h2 id="vychozi-stav">Zmrzlá půda severu uchovává asi 800 miliard tun uhlíku</h2>
        <p>
          Permafrost je půda nebo hornina, která zůstává nejméně dva roky po sobě při teplotě 0 °C nebo nižší.
          Nad ním leží aktivní vrstva, která každé léto rozmrzne a v zimě znovu zamrzne. Na severu se v obou
          vrstvách po tisíce let ukládaly zbytky rostlin. V chladu a mokru se rozkládaly pomaleji, než přibývaly,
          a ty, které zamrzly trvale, se téměř přestaly rozkládat <SourceLink id={hugelius14}>(Hugelius a kol. 2014, úvod)</SourceLink>.
        </p>
        <p>
          Kolik uhlíku tyto zbytky obsahují, se zjišťuje z půdních sond. Vědci v nich změří mocnost jednotlivých
          vrstev, jejich hustotu a podíl uhlíku a výsledky přepočítají na celou oblast podle map půd. Horní tři metry
          půdy v oblasti permafrostu tak obsahují 1 035 ± 150 miliard tun uhlíku, kde číslo za ± vymezuje 95% interval spolehlivosti. Miliarda tun uhlíku je jednotka, kterou
          používáme v celém článku. Když se takové množství spojí s kyslíkem, vznikne z něj 3,7 miliardy tun CO₂ <SourceLink id={hugelius14}>(Hugelius a kol. 2014, abstrakt)</SourceLink>.
        </p>
        <Figure id="graf-zasoba" file="zasoba" height={250}
          alt="Zásoba uhlíku v oblasti severního permafrostu: půda do hloubky tří metrů 1 035 ± 150 miliard tun, yedoma hlouběji než tři metry 181 ± 54 miliard tun, říční delty hlouběji než tři metry 91 ± 52 miliard tun.">
          Uhlík v oblasti severního permafrostu podle místa uložení. Sloupec je odhad z půdních sond, tmavá úsečka
          95% interval spolehlivosti. Yedoma jsou jemné usazeniny z poslední doby ledové s velkým podílem
          ledu na Sibiři a na Aljašce.{" "}
          <FigureSource>Graf Klimatologie.eu podle
          práce <SourceLink id={hugelius14}>Hugelius a kol. (2014), abstrakt</SourceLink>, CC BY 3.0.</FigureSource>
        </Figure>
        <p>
          Celková zásoba i s hlubokými usazeninami činí asi 1 300 miliard tun uhlíku. Asi 800 miliard tun z ní
          je zmrzlých trvale, zbytek leží v aktivní vrstvě nebo v půdě bez permafrostu. Novější výpočet
          z více než 2 700 sond, který pracuje se strojovým učením, dal pro horní tři metry téměř stejný výsledek,
          1 014 miliard tun <SourceLink id={hugelius14}>(Hugelius a kol. 2014, abstrakt)</SourceLink> <SourceLink id={mishra}>(Mishra a kol. 2021, abstrakt)</SourceLink>.
        </p>
        <p>
          Zmrzlá půda se už otepluje. Ve vrtech po celém světě stoupla její teplota mezi lety 2007 a 2016
          v průměru o 0,29 °C s nejistotou ±0,12 °C. Měření popisuje oddíl
          o <a className="text-link" href={`${observation}#teplota-permafrostu`}>teplotě permafrostu ve
          vrtech</a>. Na více než polovině sledovaných míst v Arktidě se od roku 2000 průkazně prohlubuje také
          aktivní vrstva <SourceLink id={biskaborn}>(Biskaborn a kol. 2019, abstrakt)</SourceLink> <SourceLink id={streletskiy}>(Streletskiy a kol. 2026)</SourceLink>.
        </p>
        <p>
          Jako měřítko pro budoucí únik poslouží emise z fosilních paliv. V roce 2024 z nich do ovzduší přešlo 10,3 miliardy tun uhlíku s nejistotou ±0,5 miliardy. Oteplení uvádíme v celém článku vůči předprůmyslovému období <SourceLink id={budget}>(Friedlingstein a kol. 2026, bilance roku 2024)</SourceLink>.
        </p>

        <h2 id="co-ridi">O množství rozhoduje hloubka rozmrznutí a kvalita zbytků</h2>
        <p>
          Teplejší vzduch předává půdě během roku víc tepla. Léto rozmrazí silnější vrstvu a hranice permafrostu
          klesá. Na okrajích dnešního rozšíření může permafrost zmizet celý. Jak teplo postupuje do hloubky a proč
          tání ledu v půdě tento postup zpomaluje, vysvětluje
          článek o <a className="text-link" href={`${mechanism}#jak-mechanismus-funguje`}>přenosu tepla do
          půdy a tání permafrostu</a>.
        </p>
        <p>
          Jakmile zbytky rostlin rozmrznou, začnou je rozkládat mikroorganismy. Kde má půda dost kyslíku,
          vzniká CO₂. V podmáčené půdě bez kyslíku vzniká také metan a celý rozklad je pomalejší. Laboratorní
          pokusy se vzorky z oblasti permafrostu ukázaly, že stejná půda uvolnila s kyslíkem 3,4krát více uhlíku
          než bez něj. Rozhoduje tedy i to, zda krajina po rozmrznutí vyschne, nebo se zaplaví <SourceLink id={koven}>(Koven a kol. 2015, oddíl o rozkladu bez kyslíku)</SourceLink>.
        </p>
        <p>
          Rozklad neproběhne najednou. Malá část zbytků se rozloží do roka, další během desetiletí a velká část
          vydrží staletí až tisíciletí, protože je chemicky odolná nebo pevně vázaná na minerály. V hlavním výpočtu tvoří
          tato téměř netečná část 40 až 70 % rozmrzlého uhlíku. Proto se do konce století uvolní jen zlomek uhlíku,
          který rozmrzne <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíl 2.2 a tabulka 1)</SourceLink>.
        </p>
        <p>
          Uvolněný CO₂ a metan zesílí skleníkový jev, Země se oteplí o něco víc a rozmrzne další půda. Takové působení,
          při kterém následek posiluje vlastní příčinu, se nazývá kladná zpětná vazba. Její velikost je důvodem,
          proč se množství uhlíku z permafrostu počítá. Snižuje totiž množství emisí, které lidstvo může vypustit, aby
          oteplení nepřekročilo zvolenou mez <SourceLink id={macdougall}>(MacDougall a Knutti 2016, úvod)</SourceLink>.
        </p>

        <h2 id="vypocet">Výpočet sleduje uhlík krok za krokem z ledu do ovzduší</h2>
        <p>
          Zadání tvoří scénáře emisí RCP (Representative Concentration Pathways, reprezentativní vývoje koncentrací). Nízké emise (scénář RCP2.6) počítají s rychlým omezením emisí, střední emise (RCP4.5) s jejich poklesem od poloviny
          století a velmi vysoké emise (RCP8.5) s růstem do roku 2100. Novější práce používají scénáře SSP. Co
          jednotlivé scénáře předpokládají, popisuje <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">přehled
          scénářů</a>. <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Hlavní výsledek pochází ze zjednodušeného modelu, který popisuje půdu severu několika typy a severojižními
          pásmy. Rozlišuje minerální půdy, rašeliny, yedomu a usazeniny, které v minulosti už jednou rozmrzly pod jezery
          a znovu zamrzly. Pro každý typ počítá, jak hluboko půda při daném oteplení rozmrzne. Protože se Arktida otepluje
          rychleji než zbytek Země, násobí globální oteplení poměrem zjištěným z klimatických modelů <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíly 2.1 až 2.3)</SourceLink>.
        </p>
        <p>
          Model zahrnuje také náhlé rozmrzání pod termokrasovými jezery. Ta vznikají tam, kde v půdě roztaje mnoho ledu, povrch
          se propadne a prohlubeň zaplní voda. Pod jezerem půda nezamrzá ani v zimě, a tak rozmrzá mnohem hlouběji
          než v okolní krajině. Dostane se tím i k uhlíku v hloubce až 15 metrů <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, abstrakt a oddíl 2.1)</SourceLink>.
        </p>
        <p>
          Mnoho vstupů je známo jen přibližně, například zásoba uhlíku, rychlost jeho rozkladu nebo citlivost klimatu
          na CO₂. Autoři proto 18 takových hodnot náhodně měnili v rozmezí, které připouštějí měření, a každý scénář spočítali
          500krát. Medián je prostřední výsledek. Rozpětí, které uvádíme, zahrnuje prostřední dvě třetiny výpočtů, přesně 68 %. Zbylých 32 % leží rovným dílem pod ním a nad ním <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíl 2.4)</SourceLink>.
        </p>
        <Figure id="vypocet-schema" file="vypocet" height={446}
          alt="Schéma šesti kroků: scénář emisí, oteplení Země a Arktidy, hloubka rozmrznutí ve čtyřech druzích zmrzlé půdy, rozmrzlý uhlík 367 z asi 750 miliard tun do roku 2100, rozklad mikroorganismy a 87 miliard tun uhlíku uvolněných jako CO₂.">
          Cesta od scénáře k číslu v článku na příkladu velmi vysokých emisí. Modře je zadání, tmavě výpočet v půdě, červeně výsledek. Rozmrzne-li do roku 2100 367 z asi 750 miliard tun uhlíku, je to polovina zmrzlé zásoby
          modelu. Do ovzduší se z ní za tu dobu dostane necelá čtvrtina.{" "}
          <FigureSource>Schéma Klimatologie.eu podle
          práce <SourceLink id={schneider}>Schneider von Deimling a kol. (2015)</SourceLink>, CC BY 3.0.</FigureSource>
        </Figure>
        <p>
          Schéma ukazuje dvě místa, na kterých se číslo zmenšuje. Nejprve do roku 2100 nerozmrzne celá zásoba a potom
          se nerozloží všechno, co rozmrzlo. Zbylý uhlík nezmizel. V rozmrzlé půdě se rozkládá dál, a proto
          uvolňování pokračuje i po konci století. Výpočet započítává jen uhlík, který rozmrzl kvůli oteplení nad
          předprůmyslovou úroveň. CO₂, který každé léto vzniká v dosavadní aktivní vrstvě, do něj nepatří <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, abstrakt a oddíl 3.2)</SourceLink>.
        </p>

        <h2 id="uvolneni">Do roku 2100 se uvolní desítky miliard tun uhlíku</h2>
        <p>
          Hlavní výsledek ukazuje, jak velký rozdíl udělají budoucí emise. Graf uvádí součet uhlíku, který se z nově
          rozmrzlé půdy uvolní do roku 2100 ve formě CO₂. Úsečky různých scénářů se zčásti překrývají, protože nejistota
          vlastností půdy a citlivosti klimatu je velká. Střední hodnota ale s emisemi zřetelně roste <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, tabulka 2)</SourceLink>.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={260}
          alt="Uhlík uvolněný z nově rozmrzlé půdy do roku 2100: 36 miliard tun při nízkých emisích s rozpětím 20 až 58, 54 miliard tun při středních s rozpětím 28 až 92 a 87 miliard tun při velmi vysokých s rozpětím 42 až 141.">
          Hlavní výsledek. Kosočtverec je medián, čárkovaná úsečka prostřední dvě třetiny z 500 výpočtů. Scénáře mají ve všech
          grafech stejnou barvu: zeleně nízké emise, okrově střední, oranžově vysoké a červeně velmi vysoké.{" "}
          <FigureSource>Graf Klimatologie.eu podle
          práce <SourceLink id={schneider}>Schneider von Deimling a kol. (2015), tabulka 2</SourceLink>, CC BY 3.0.</FigureSource>
        </Figure>
        <p>
          Při středních emisích vychází 54 miliard tun uhlíku. Proti fosilním emisím roku 2024 je to asi pět let,
          při nízkých emisích tři a půl roku a při velmi vysokých osm a půl roku. Přepočet jsme udělali sami
          vydělením mediánů hodnotou 10,3 miliardy tun. Permafrost tedy lidské emise nepřevýší, ale přidá se
          k nim <SourceLink id={budget}>(Friedlingstein a kol. 2026, bilance roku 2024)</SourceLink>.
        </p>
        <p>
          Význam tohoto příspěvku je největší právě tam, kde lidstvo emise rychle omezí. Druhý model spočítal,
          že při nízkých emisích uvolní permafrost do roku 2100 množství rovné 13 % všech fosilních emisí, při velmi vysokých jen 2 %. Prostředních 90 % jeho variant (5. až 95. percentil) leží mezi 2 a 39 % v prvním a mezi 0,5 a 5 % ve druhém případě. Permafrost v druhém případě uvolní víc uhlíku, lidské emise jsou však mnohonásobně větší <SourceLink id={macdougall}>(MacDougall a Knutti 2016, abstrakt)</SourceLink>.
        </p>
        <p>
          Do poloviny století se scénáře téměř neliší. Do roku 2050 se při každém z nich uvolní 17 až 20 miliard tun uhlíku,
          protože se oteplení do té doby rozchází málo a půda reaguje se zpožděním. Emise příštích desetiletí
          tedy ovlivní hlavně to, kolik uhlíku se uvolní ve druhé polovině století a po něm <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, tabulka 2)</SourceLink>.
        </p>

        <h3 id="metan-a-otepleni">Metan je malou částí úniku, na oteplení má podíl až 40 %</h3>
        <p>
          Metanu se z rozmrzlé půdy uvolní málo, ale otepluje silněji než stejné množství CO₂. Při velmi vysokých
          emisích jde do roku 2100 o 1,5 miliardy tun metanu, s rozpětím 0,8 až 2,6 miliardy. V přepočtu na uhlík
          je to jen něco přes jedno procento celého úniku. Na oteplení, které permafrost v tomto století způsobí,
          se přesto může podílet až ze 40 %. Většina ho v tomto století vzniká pod nově vznikajícími jezery <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, abstrakt, tabulka 2 a oddíl 3.3)</SourceLink>.
        </p>
        <Figure id="graf-otepleni" file="otepleni" height={320}
          alt="Dodatečné oteplení Země způsobené uhlíkem z permafrostu. Do roku 2100 0,06 °C při nízkých, 0,08 °C při středních a 0,09 °C při velmi vysokých emisích. Do roku 2300 0,11 °C, 0,19 °C a 0,16 °C.">
          O kolik se Země oteplí navíc kvůli CO₂ a metanu z nově rozmrzlé půdy. U každého scénáře je nahoře rok 2100
          a dole rok 2300. Kosočtverec je medián, čárkovaná úsečka prostřední dvě třetiny z 500 výpočtů.{" "}
          <FigureSource>Graf Klimatologie.eu
          podle práce <SourceLink id={schneider}>Schneider von Deimling a kol. (2015), tabulka 2</SourceLink>, CC BY 3.0.</FigureSource>
        </Figure>
        <p>
          Do konce století přidá permafrost necelou desetinu stupně. Při velmi vysokých emisích jde o 0,09 °C, při nízkých o 0,06 °C.
          Rozdíl je menší než u uvolněného uhlíku, protože každá další tuna CO₂ v ovzduší, které ho už obsahuje hodně,
          otepluje o něco méně. Ze stejného důvodu je v roce 2300 dodatečné oteplení při středních emisích větší než při
          velmi vysokých <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, tabulka 2 a oddíl 3.4)</SourceLink>.
        </p>

        <h2 id="po-roce-2100">Uvolňování pokračuje celá staletí po roce 2100</h2>
        <p>
          Konec století je pro permafrost jen začátkem. Hluboká půda se prohřívá pomalu a zbytky rozmrzlé v tomto
          století se rozkládají ještě dlouho po něm. Další graf proto sleduje součet uvolněného uhlíku až do roku 2300. Emise jsou
          v něm po roce 2100 prodlouženy tak, jak to předepisují rozšířené scénáře RCP <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíly 3.1 a 3.2)</SourceLink>.
        </p>
        <Figure id="graf-po-roce-2100" file="po-roce-2100" height={390}
          alt="Součet uhlíku uvolněného z nově rozmrzlé půdy. V roce 2050 17 až 20 miliard tun ve všech scénářích. V roce 2300 64 miliard tun při nízkých emisích s rozpětím 40 až 98, 155 při středních s rozpětím 104 až 216 a 228 při velmi vysokých s rozpětím 157 až 313.">
          Uhlík uvolněný ve formě CO₂ do let 2050, 2100, 2200 a 2300. Kosočtverec je medián, svislá úsečka prostřední dvě třetiny z 500 výpočtů. Čárkované spojnice pouze vedou oko mezi čtyřmi vypočtenými roky. Značky jsou kvůli čitelnosti vodorovně
          posunuté.{" "}
          <FigureSource>Graf Klimatologie.eu podle práce <SourceLink id={schneider}>Schneider von Deimling a kol. (2015), tabulka 2</SourceLink>, CC BY 3.0.</FigureSource>
        </Figure>
        <p>
          Scénáře se rozevřou až po roce 2100. Při velmi vysokých emisích se do roku 2300 uvolní 228 miliard tun uhlíku,
          při nízkých 64 miliard. Ve všech třech scénářích přitom po roce 2100 přibude velká část celkového množství. Při středních
          emisích je to skoro dvakrát tolik, kolik se uvolnilo do konce století <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, tabulka 2)</SourceLink>.
        </p>
        <p>
          Druhý model dává pro rok 2300 stejné pořadí scénářů, při velmi vysokých emisích ale vyšší průměr, 376 miliard tun.
          Prostředních 90 % jeho variant leží mezi 159 a 587 miliardami. Rozpětí je více než dvakrát širší než pro rok 2100, takže vzdálenější výsledek je zřetelně méně jistý <SourceLink id={macdougall}>(MacDougall a Knutti 2016, tabulka 1)</SourceLink>.
        </p>

        <p>
          Omezení oteplení tedy únik zmenší, ale nezastaví. V dalším modelu zemského systému se teplota ustálila na 2 °C
          a do roku 2300 přesto rozmrzla půda se 122 miliardami tun uhlíku. Při ustálení na 3 °C to bylo 229 miliard tun. Asi
          tři čtvrtiny rozmrzlého uhlíku přešly do ovzduší <SourceLink id={georgievski}>(Georgievski a kol. 2025, abstrakt)</SourceLink>.
        </p>

        <h3 id="prekroceni">Pozdější ochlazení uvolněný uhlík nevrátí</h3>
        <p>
          Některé scénáře počítají s tím, že oteplení zvolenou mez dočasně překročí a potom klesne, protože lidé začnou CO₂ z ovzduší
          odebírat. Půda po ochlazení může znovu zamrznout, uvolněný uhlík se do ní ale během staletí nevrátí, protože se v ní ukládal tisíce let.
          Tři různé modely spočítaly, že každých 100 stupňoroků překročení uvolní 11 až 21 miliard tun uhlíku. Sto stupňoroků
          znamená například půl stupně nad mezí po dobu 200 let <SourceLink id={steinert}>(Steinert a kol. 2026, abstrakt a úvod)</SourceLink>.
        </p>
        <p>
          Ztráta pokračuje i tehdy, když lidské emise úplně ustanou. V pokusech s jedním modelem zemského systému
          ztratila oblast permafrostu do roku 2300 asi 14 miliard tun uhlíku. Toto číslo už započítává přírůstek rostlin. Vyšlo stejně,
          když emise klesly na nulu i když lidé potom CO₂ z ovzduší odebírali <SourceLink id={park}>(Park a kol. 2025, abstrakt)</SourceLink>.
        </p>

        <h3 id="nahle-rozmrzani">Náhlé rozmrzání může ztrátu zvětšit</h3>
        <p>
          Většina modelů počítá s tím, že půda rozmrzá postupně shora. Kde je v ní hodně ledu, může se ale během dnů až několika let propadnout,
          sesunout nebo zaplavit. Takovým dějem se odkryje uhlík v hloubce několika metrů. Ohrožena je asi pětina plochy
          permafrostu. Do roku 2300 by se při velmi vysokých emisích takto změnilo 2,5 milionu kilometrů čtverečních <SourceLink id={turetsky}>(Turetsky a kol. 2020, abstrakt a hlavní text)</SourceLink>.
        </p>
        <Figure id="graf-nahle" file="nahle-rozmrzani" height={220}
          alt="Čistá ztráta uhlíku do roku 2300 při velmi vysokých emisích: náhlým rozmrzáním 80 ± 19 miliard tun, postupným rozmrzáním 208 ± 307 miliard tun.">
          Čistá ztráta uhlíku do roku 2300 při velmi vysokých emisích (RCP8.5) po započtení nových rostlin. Kosočtverec je
          průměr, čárkovaná úsečka jedna směrodatná odchylka mezi modely. Ta říká, jak daleko od průměru výsledky
          obvykle leží. Vlevo od nuly by uhlík na pevnině přibýval.{" "}
          <FigureSource>Graf Klimatologie.eu podle
          prací <SourceLink id={turetsky}>Turetsky a kol. (2020)</SourceLink> a <SourceLink id={mcguire}>McGuire a kol. (2018)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Náhlé rozmrzání podle tohoto odhadu připraví sever o 80 miliard tun uhlíku se směrodatnou odchylkou ±19 miliard, tedy asi o dvě pětiny toho,
          co postupné rozmrzání. Pětina ztráty připadá na metan, a proto je vliv obou dějů na klima podle autorů
          podobný. Při středních emisích by náhlé rozmrzání uvolnilo zhruba o polovinu méně <SourceLink id={turetsky}>(Turetsky a kol. 2020, abstrakt a hlavní text)</SourceLink>.
        </p>
        <p>
          Těchto 80 miliard tun nelze jednoduše přičíst k hlavnímu výsledku. Ten už rozmrzání pod jezery obsahuje, sesuvy
          svahů a propady mimo jezera však ne. Jiný odhad ukázal, že nová jezera mohou koncem století zvýšit únik z permafrostu při
          velmi vysokých emisích až o 118 %. Vychází ale ze stejného modelu jako hlavní výsledek,
          a proto není jeho nezávislým potvrzením <SourceLink id={walter}>(Walter Anthony a kol. 2018, abstrakt)</SourceLink>.
        </p>

        <h2 id="rostliny">Rostliny část uhlíku zachytí, při velmi vysokých emisích nestačí</h2>
        <p>
          Dosavadní čísla popisují, co opustí půdu. Pro ovzduší je rozhodující čistá bilance, tedy rozdíl mezi uhlíkem, který
          půda ztratí, a uhlíkem, který přibude v rostlinách a v nové půdě. Delší léto a víc CO₂ růst rostlin podporují.
          Srovnání pěti modelů, které počítají obojí, ukazuje graf <SourceLink id={mcguire}>(McGuire a kol. 2018, úvod)</SourceLink>.
        </p>
        <Figure id="graf-bilance" file="bilance" height={380}
          alt="Změna zásoby uhlíku mezi lety 2010 a 2299. Střední emise: půda +3 miliardy tun, rostliny +69, celkem +71. Velmi vysoké emise: půda −341 miliard tun, rostliny +132, celkem −208.">
          Změna zásoby uhlíku v oblasti permafrostu mezi lety 2010 a 2299. Vpravo od svislé čáry uhlík na pevnině přibývá, vlevo ubývá.
          Kosočtverec je průměr pěti modelů, čárkovaná úsečka sahá od nejnižšího k nejvyššímu modelu.{" "}
          <FigureSource>Graf
          Klimatologie.eu podle práce <SourceLink id={mcguire}>McGuire a kol. (2018), oddíl Results</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Při středních emisích se bilance v průměru modelů přikloní k přírůstku. Zásoba v půdě se téměř nezmění a v rostlinách se uloží 69 miliard tun uhlíku. Při velmi vysokých emisích
          půda ztratí 341 miliard tun a rostliny nahradí jen asi dvě pětiny. Velká čistá ztráta ale podle těchto
          modelů nastane až po roce 2100 <SourceLink id={mcguire}>(McGuire a kol. 2018, abstrakt a oddíl Results)</SourceLink>.
        </p>
        <p>
          Novější výpočet ukazuje, že na čistou bilanci má velký vliv hluboký uhlík. Většina klimatických modelů ho neobsahuje.
          Autoři proto stejný model spustili dvakrát, jednou bez něj a jednou s uhlíkem yedomy a hlubokých rašelin <SourceLink id={xi}>(Xi a kol. 2026, abstrakt a metody)</SourceLink>.
        </p>
        <Figure id="graf-hluboky-uhlik" file="hluboky-uhlik" height={300}
          alt="Změna zásoby uhlíku v půdě a opadu mezi lety 1900 a 2100. Bez hlubokého uhlíku přírůstek 87 miliard tun při nízkých, 65 při vysokých a 42 při velmi vysokých emisích. S hlubokým uhlíkem přírůstek 41, ztráta 3 a ztráta 32 miliard tun.">
          Změna zásoby uhlíku v půdě a rostlinném opadu severně od 30. rovnoběžky mezi lety 1900 a 2100. Prázdný kosočtverec je výpočet
          bez hlubokého uhlíku, plný s ním. Jde o jediný model, úsečka proto spojuje dvě jeho nastavení
          a nevyjadřuje nejistotu.{" "}
          <FigureSource>Graf Klimatologie.eu podle práce <SourceLink id={xi}>Xi a kol. (2026), oddíl Results</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Bez hlubokého uhlíku model počítal, že severní půdy do roku 2100 uhlík získají při každém scénáři. S ním
          se při velmi vysokých emisích přírůstek 42 miliard tun změnil na ztrátu 32 miliard. Obrat od pohlcování
          k úniku přichází kolem roku 2055, asi o deset let dřív než ve starším nastavení. Při nízkých emisích uhlík v půdě
          přibývá v obou případech <SourceLink id={xi}>(Xi a kol. 2026, oddíl Results)</SourceLink>.
        </p>
        <p>
          Pro odpověď na otázku z nadpisu z toho plyne upřesnění. Desítky miliard tun z rozmrzlé půdy nejsou množství, o které
          vzroste obsah uhlíku v ovzduší. Při nízkých a středních emisích mohou rostliny v tomto století únik vyrovnat, při vysokých
          a velmi vysokých se zásoba podle novějšího výpočtu začne zmenšovat už po polovině století <SourceLink id={mcguire}>(McGuire a kol. 2018, abstrakt)</SourceLink> <SourceLink id={xi}>(Xi a kol. 2026, abstrakt)</SourceLink>.
        </p>

        <h2 id="cesko">Evropská rašeliniště s permafrostem ztrácejí vhodné podnebí</h2>
        <p>
          Česko permafrost s významnou zásobou uhlíku nemá, a proto pro ně taková projekce neexistuje. V poslední
          době ledové tu trvale zmrzlá půda byla. Dokládají to zvlněné a promíchané vrstvy písku a štěrku v pískovnách v Brně-Černovicích a v Nebanicích na Chebsku. Podle jejich hloubky léto tehdy rozmrazilo asi jeden a půl metru půdy a průměrná roční teplota byla několik stupňů pod nulou <SourceLink id={uxa}>(Uxa a kol. 2021, abstrakt a oddíl o českých lokalitách)</SourceLink>.
        </p>
        <p>
          Nejbližší místa, kde uhlík ve zmrzlé půdě skutečně leží, jsou rašeliniště na severu Skandinávie a Finska. Jejich zmrzlá jádra
          nadzvedávají povrch do kopečků, kterým se říká palsy. Obsahují 1,5 miliardy tun uhlíku. Podobná rašeliniště na západní Sibiři jich mají 35,9 <SourceLink id={fewster}>(Fewster a kol. 2022, hlavní text)</SourceLink>.
        </p>
        <p>
          Autoři porovnali dnešní rozšíření takových rašelinišť s teplotou a srážkami a zjistili, jaké podnebí potřebují.
          Potom ve 12 klimatických modelech hledali, kde takové podnebí v budoucnu zůstane <SourceLink id={fewster}>(Fewster a kol. 2022, hlavní text a metody)</SourceLink>.
        </p>
        <Figure id="graf-evropa" file="evropa" height={290}
          alt="Uhlík v rašeliništích Evropy a západní Sibiře, která v 90. letech tohoto století ztratí podnebí vhodné pro permafrost: 24,9 miliardy tun při nízkých emisích, 37,0 při středních, 39,2 při vysokých a 39,5 při velmi vysokých.">
          Uhlík v rašeliništích Evropy a západní Sibiře, která v posledním desetiletí století zůstanou mimo podnebí vhodné pro permafrost. Sloupce
          jsou výsledky 12 modelů z mezinárodního porovnání klimatických modelů CMIP6. Rozptyl mezi modely práce pro uhlík neuvádí, a proto ho graf nemůže
          ukázat. Nejde o uvolněný uhlík, ale o uhlík na místech, kde bude permafrost mizet.{" "}
          <FigureSource>Graf Klimatologie.eu podle
          práce <SourceLink id={fewster}>Fewster a kol. (2022)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Ve Skandinávii vhodné podnebí téměř mizí už v tomto desetiletí, a to i při nízkých emisích. Od čtyřicátých let
          ho modely nenacházejí nikde. Budoucí emise tam už rozhodují málo. Dál na východě naopak rozhodují hodně. Nízké emise by proti velmi vysokým zachovaly vhodné podnebí rašeliništím s asi 15 miliardami tun uhlíku, hlavně na severu západní Sibiře <SourceLink id={fewster}>(Fewster a kol. 2022, hlavní text)</SourceLink>.
        </p>
        <p>
          Ztráta vhodného podnebí neznamená okamžité uvolnění. Silná vrstva rašeliny drží půdu v chladu, takže zmrzlé jádro může přetrvat roky až desetiletí. Ani potom se nerozloží celá zásoba. V Severní Americe ubylo za prvních sto let po rozmrznutí v průměru 19 % uhlíku. Kolik uhlíku skandinávská rašeliniště opravdu
          ztratí, tato práce nepočítá <SourceLink id={fewster}>(Fewster a kol. 2022, diskuse)</SourceLink>.
        </p>
        <p>
          Na Česko permafrost působí přes celou Zemi. CO₂ se v ovzduší promíchá, a tak se dodatečné oteplení
          z Arktidy projeví i tady. V porovnání s oteplením, které způsobí přímo lidské emise, je malé. Celkový vývoj teploty
          ukazuje <a className="text-link" href="/projekce/globalni-otepleni/">projekce globálního oteplení</a>. <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, tabulka 2)</SourceLink>
        </p>

        <p>
          Jak rozmrzání půdy poškozuje domy, silnice a potrubí, ukazuje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/permafrost-a-stavby/">Stavby na rozmrzající půdě</a>. Tento článek zůstává u uhlíku.
        </p>

        <h2 id="srovnani-s-merenim">Modely v zimě počítají menší únik, než ukazují měření</h2>
        <p>
          Hlavní výsledek zatím nejde přímo porovnat s měřením. Přístroje nad krajinou zachytí všechen CO₂, který z půdy uniká, a nerozliší,
          zda pochází ze zbytků čerstvě rozmrzlých, nebo z listí loňského roku. Model navíc hloubku rozmrzání a zásobu
          uhlíku přebírá z pozorování, takže shoda s nimi není nezávislou zkouškou. Práci, která by starší projekci uvolněného uhlíku
          porovnala s pozdějším vývojem, jsme nenašli <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíl 2.2)</SourceLink>.
        </p>
        <p>
          Zkoušet lze jednotlivé části výpočtu. První zkouškou je zima, kdy rostliny CO₂ téměř nepohlcují a únik
          z půdy je vidět přímo. Výzkumníci shromáždili měření z více než 100 míst. Zjistili, že mikroorganismy dýchají i v půdě chladné
          až −20 °C, protože v ní zbývají drobná místa s nezamrzlou vodou. Změřené toky potom přepočítali na celou oblast permafrostu podle
          teploty, vegetace a dalších vlastností míst <SourceLink id={natali}>(Natali a kol. 2019, hlavní text)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="srovnani-s-merenim" height={400}
          alt="Zimní uvolňování CO₂ v letech 2003 až 2017: odhad z měření 1,7 ± 0,8 miliardy tun uhlíku, pět modelů průměrně 1,0 s rozpětím 0,5 až 1,3. Celoroční bilance v letech 2000 až 2020: odhad z měření −0,22 miliardy tun s rozpětím −0,74 až 0,30, modely bez požárů −0,45, modely s požáry −0,35.">
          Tmavé kroužky s plnou úsečkou jsou odhady z měření, modré kosočtverce s čárkovanou úsečkou výsledky modelů. Nahoře zimní únik
          s uvedenou nejistotou měření a s rozdílem mezi pěti modely. Dole celoroční bilance s 95% rozpětím, ve které
          záporné číslo znamená, že krajina CO₂ pohlcuje.{" "}
          <FigureSource>Graf Klimatologie.eu podle
          prací <SourceLink id={natali}>Natali a kol. (2019)</SourceLink> a <SourceLink id={hugelius24}>Hugelius a kol. (2024)</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Měření ukazují za zimu únik 1,7 miliardy tun uhlíku, pět modelů v průměru jen 1,0 miliardy. Nejistota měření je velká a s modely
          se překrývá. Autoři přesto vidí možnou příčinu rozdílu. Některé modely rozklad při nule úplně
          zastavují nebo nezachytí místa, kde půda přes zimu nezamrzne <SourceLink id={natali}>(Natali a kol. 2019, hlavní text)</SourceLink>.
        </p>
        <p>
          Druhou zkouškou je celoroční bilance. V letech 2000 až 2020 modely bez požárů pohlcovaly v oblasti permafrostu asi 0,45 miliardy
          tun uhlíku ročně. Odhad z měření na věžích a v komorách dává přibližně polovinu a jeho rozpětí zahrnuje i nulu.
          Když se přidá únik z řek, jezer a požárů, je celá oblast podle téhož vyhodnocení téměř
          vyrovnaná <SourceLink id={hugelius24}>(Hugelius a kol. 2024, abstrakt a výsledky)</SourceLink>.
        </p>
        <p>
          Podobný obraz dává novější mapa sestavená z měření na zhruba 200 místech. Bez požárů oblast permafrostu CO₂ pohlcovala, po jejich
          započtení byla bilance blízká nule. Zdrojem CO₂ už bylo 41 % její plochy. Klimatické modely CMIP6, které
          autoři pro srovnání použili, taková místa téměř neukazují <SourceLink id={virkkala}>(Virkkala a kol. 2025, abstrakt a výsledky)</SourceLink>.
        </p>
        <p>
          Třetí zkouška se týká hloubky rozmrzání. Velké klimatické modely ji v průměru nadhodnocují. Kde je průměrná teplota vzduchu −6 až −4 °C,
          změřili vědci aktivní vrstvu hlubokou 1,2 metru, soubor modelů CMIP6 dával 2,8 metru. Modely se navíc výrazně liší mezi sebou. V některých ubude na stejné oteplení až čtyřikrát větší objem zmrzlé půdy než v jiných <SourceLink id={burke}>(Burke a kol. 2020, oddíl o hloubce rozmrzání a abstrakt)</SourceLink>.
        </p>
        <p>
          Zkoušky tedy ukazují spíše na to, že modely dnešní únik uhlíku podceňují a pohlcování přeceňují. Z toho neplyne, o kolik
          by se hlavní číslo mělo změnit, protože žádná z uvedených prací ho z těchto rozdílů nepřepočítala. Je to však důvod
          nepovažovat rostliny za jistou náhradu za uhlík z rozmrzlé půdy <SourceLink id={natali}>(Natali a kol. 2019, závěr)</SourceLink> <SourceLink id={virkkala}>(Virkkala a kol. 2025, diskuse)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Dva odlišné modely se shodují, ostatní práce počítají jinou veličinu</h2>
        <p>
          Zveřejněná čísla o uhlíku z permafrostu se na první pohled rozcházejí i několikanásobně. Velkou část rozdílu
          vysvětluje to, co se počítá. Tabulka proto u každé práce uvádí, zda jde o uhlík nově rozmrzlý, uvolněný z celé
          půdy, nebo o čistou bilanci s rostlinami.
        </p>
        <StudyTable />
        <p>
          Stejnou veličinu jako hlavní výsledek počítá druhá práce, a to modelem postaveným zcela jinak. Zemi dělí na síť buněk, sleduje
          v ní vegetaci, půdu i oceán a oteplení si počítá sama. Nezahrnuje naopak uhlík hlouběji než 3,35 metru, jezera
          ani metan. Autoři své výsledky přepočítali na stejné rozpětí, jaké používá první práce, takže je lze položit vedle
          sebe <SourceLink id={macdougall}>(MacDougall a Knutti 2016, oddíly 2 a 4)</SourceLink>.
        </p>
        <Figure id="graf-studie" file="srovnani-studii" height={300}
          alt="Uhlík uvolněný z permafrostu do roku 2100. Schneider von Deimling a kol. 2015: 36 miliard tun při nízkých a 87 při velmi vysokých emisích. MacDougall a Knutti 2016: 46 miliard tun při nízkých s rozpětím 19 až 75 a 75 při velmi vysokých s rozpětím 31 až 120.">
          Dva nezávislé výpočty stejné veličiny pro nízké (RCP2.6) a velmi vysoké emise (RCP8.5). Kosočtverec je střední hodnota,
          čárkovaná úsečka prostřední dvě třetiny výpočtů.{" "}
          <FigureSource>Graf Klimatologie.eu podle
          prací <SourceLink id={schneider}>Schneider von Deimling a kol. (2015)</SourceLink> a <SourceLink id={macdougall}>MacDougall a Knutti (2016), oddíl 4</SourceLink>, obě CC BY 3.0.</FigureSource>
        </Figure>
        <p>
          Výsledky se v mezích rozpětí shodují. Při nízkých emisích dává druhý model o deset miliard tun víc, při velmi vysokých o dvanáct méně.
          Shoda má váhu, protože se modely liší stavbou i způsobem, jak počítají rozmrzání. Úplně nezávislé nejsou. Obě práce berou
          zásobu uhlíku ze stejného soupisu půdních sond a emise ze stejných scénářů <SourceLink id={macdougall}>(MacDougall a Knutti 2016, oddíl 4)</SourceLink>.
        </p>
        <p>
          Třetí postup stojí nejblíž měřením. Vychází z map půdy a z pokusů, ve kterých se rozmrazené vzorky rozkládaly
          v laboratoři. Při velmi vysokých emisích dal mezi lety 2010 a 2100 v průměru 57,4 miliardy tun uhlíku. Počítá celou půdu
          včetně aktivní vrstvy, ale jen do nejvýš tří metrů mimo yedomu a bez rozkladu při teplotě pod nulou. Proto ho do grafu s ostatními
          nedáváme. Řád desítek miliard tun do konce století potvrzuje <SourceLink id={koven}>(Koven a kol. 2015, abstrakt a metody)</SourceLink>.
        </p>
        <p>
          Šestá hodnoticí zpráva Mezivládního panelu pro změnu klimatu (IPCC) shrnula výsledky modelů na jeden stupeň globálního oteplení. Do roku 2100 se podle ní na každý stupeň uvolní
          3 až 41 miliard tun uhlíku ve formě CO₂. Druhý z modelů v tomto článku dává 24 miliard na stupeň, tedy hodnotu uvnitř tohoto rozpětí. Načasování,
          velikost i podíl metanu hodnotí zpráva s nízkou mírou spolehlivosti <SourceLink id={ipcc}>(IPCC 2021, kapitola 5, Executive Summary a oddíl 5.4.9)</SourceLink> <SourceLink id={macdougall}>(MacDougall a Knutti 2016, oddíl 3.4)</SourceLink>.
        </p>
        <p>
          Rozdíl v čistých bilancích má jiný důvod. Modely se neshodnou na tom, o kolik víc budou rostliny při vyšším obsahu
          CO₂ růst a zda jim nebude chybět dusík. Rozhodnout by to pomohly pokusy, při kterých se rostliny přímo v oblasti permafrostu pěstují ve vzduchu s vyšším obsahem CO₂. Dosavadní pokusy tohoto druhu probíhaly hlavně v lesích mírného pásu. Pro odpověď článku to znamená, že
          uvolnění z půdy je lépe doložené než jeho čistý dopad na ovzduší <SourceLink id={mcguire}>(McGuire a kol. 2018, diskuse)</SourceLink>.
        </p>

        <ValuesTable />

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Největší vliv na výsledek mají tři věci: kolik emisí lidstvo vypustí, jak velký podíl rozmrzlého uhlíku se dokáže
          rozložit a jak citlivě klima reaguje na CO₂. Do poloviny století převažují neznámé vlastnosti půdy a klimatu, protože se scénáře ještě
          neliší. Později přibývá na významu volba emisí. Sesuvy, požáry a uhlík z mořského dna, které hlavní výpočet
          neobsahuje, by únik spíše zvětšily. Růst rostlin, který také neobsahuje, by zmenšil množství uhlíku přidané do ovzduší <SourceLink id={macdougall}>(MacDougall a Knutti 2016, abstrakt a oddíl 3.3)</SourceLink> <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíly 2.4, 4 a 5)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Co znamenají rozpětí.</strong> Hlavní výsledek uvádí prostřední dvě třetiny výpočtů. Skutečná hodnota tedy
            může ležet i mimo úsečku. V druhém modelu zahrnuje prostředních 90 % variant při velmi vysokých emisích 27 až 199 miliard tun. Rozpětí vyjadřuje neznalost vstupů uvnitř jednoho modelu, nikoli rozdíly mezi
            různými modely <SourceLink id={macdougall}>(MacDougall a Knutti 2016, tabulka 1)</SourceLink>.
          </p>
          <p>
            <strong>Podíl rozložitelného uhlíku.</strong> V druhém modelu ovlivnil výsledek pro rok 2100 ze všech měněných vstupů
            nejvíc. Starší verze modelu s ním zacházela jinak a dávala zhruba dvojnásobný únik. Rychlost rozkladu téměř netečné části je podle autorů známa velmi špatně <SourceLink id={macdougall}>(MacDougall a Knutti 2016, oddíly 2.3, 3.3 a 4)</SourceLink>.
          </p>
          <p>
            <strong>Zásoba uhlíku.</strong> Půdních sond je na velkou oblast málo. Nejhůř známé jsou půdy nejsevernější Arktidy, tenké půdy hor a usazeniny hlouběji než tři metry.
            Pro horní tři metry činí nejistota zásoby asi 15 %, pro říční delty víc než polovinu odhadu <SourceLink id={hugelius14}>(Hugelius a kol. 2014, abstrakt)</SourceLink>.
          </p>
          <p>
            <strong>Voda v krajině.</strong> Kolik půdy po rozmrznutí zůstane bez kyslíku, určí poměr CO₂ a metanu. Modely to
            nedokážou spolehlivě spočítat, protože o odtoku vody rozhodují nerovnosti menší než jejich buňky. V hlavním výpočtu
            se proto podíl zaplavené půdy zadává a mění <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015, oddíly 2.1 a 3.3)</SourceLink>.
          </p>
          <p>
            <strong>Led v půdě a náhlé změny.</strong> Klimatické modely CMIP6 nepočítají s velkými tělesy ledu v půdě,
            jejichž tání povrch propadá. Odhad náhlého rozmrzání předpokládá, že se tempo propadů bude zvyšovat stejně jako
            tempo postupného rozmrzání. Tento předpoklad zatím nejde ověřit dlouhým záznamem <SourceLink id={burke}>(Burke a kol. 2020, diskuse)</SourceLink> <SourceLink id={turetsky}>(Turetsky a kol. 2020, metody)</SourceLink>.
          </p>
          <p>
            <strong>Scénáře.</strong> Hlavní výsledek používá starší scénáře RCP, novější práce scénáře SSP. Stejně označené
            scénáře mají na konci století stejné celkové působení na klima, ale liší se průběhem jednotlivých plynů. Žádná z použitých prací
            stejný výpočet pro obě sady neuvádí. Čísla RCP a SSP proto nestavíme do jednoho grafu. Práce také velmi
            vysokým emisím nepřisuzují pravděpodobnost. Slouží jako horní zkoumaný případ.
          </p>
          <p>
            <strong>Čisté bilance.</strong> Pět modelů s rostlinami počítalo s jediným klimatickým modelem, takže jejich rozdíly nezahrnují různou citlivost klimatu. Jeden z nich je model UVic, ze kterého pochází i druhý odhad hlavního výsledku. Výpočet s hlubokým uhlíkem stojí na jednom modelu půdy a jednom
            klimatickém modelu <SourceLink id={mcguire}>(McGuire a kol. 2018, metody)</SourceLink> <SourceLink id={xi}>(Xi a kol. 2026, metody)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Soubor s daty obsahuje hodnoty převzaté z uvedených prací a skript z nich znovu vykreslí všechny grafy článku.</p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Z nově rozmrzlé půdy se do roku 2100 uvolní asi 36 miliard tun uhlíku při nízkých emisích (prostřední dvě třetiny výpočtů 20 až 58) a 87 miliard tun při velmi vysokých (42 až 141). Odpovídá to třem a půl až osmi a půl roku fosilních emisí na úrovni roku
            2024. Druhý, odlišně postavený model dal podobné hodnoty <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015)</SourceLink> <SourceLink id={macdougall}>(MacDougall a Knutti 2016)</SourceLink>.
          </p>
          <p>
            Množství určuje, jak hluboko půda rozmrzne a jak velkou část zbytků rostlin dokážou mikroorganismy rozložit. Zemi tento
            uhlík do konce století oteplí asi o desetinu stupně navíc. Uvolňování pokračuje po staletí. Do roku 2300 dosáhne 64 až 228
            miliard tun podle scénáře a náhlé rozmrzání ho může zvětšit. Pozdější ochlazení uvolněný uhlík do půdy během staletí nevrátí <SourceLink id={schneider}>(Schneider von Deimling a kol. 2015)</SourceLink> <SourceLink id={turetsky}>(Turetsky a kol. 2020)</SourceLink> <SourceLink id={steinert}>(Steinert a kol. 2026)</SourceLink>.
          </p>
          <p>
            Část uhlíku zachytí rostliny. Při nízkých a středních emisích mohou únik v tomto století vyrovnat, při velmi vysokých
            severní pevnina uhlík nakonec ztrácí. V Evropě přicházejí o vhodné podnebí skandinávská rašeliniště s permafrostem už nyní.
            Na Česko působí permafrost jen přes oteplení celé Země <SourceLink id={mcguire}>(McGuire a kol. 2018)</SourceLink> <SourceLink id={xi}>(Xi a kol. 2026)</SourceLink> <SourceLink id={fewster}>(Fewster a kol. 2022)</SourceLink>.
          </p>
          <p>
            Hlavní číslo nelze zatím ověřit přímým měřením. Modely zimní únik CO₂ v průměru podceňují a dnešní pohlcování spíše
            přeceňují. Řádu desítek miliard tun do konce století se dá věřit, protože k němu vedou různé postupy. Přesná hodnota
            a čistý dopad na ovzduší zůstávají nejisté <SourceLink id={natali}>(Natali a kol. 2019)</SourceLink> <SourceLink id={hugelius24}>(Hugelius a kol. 2024)</SourceLink> <SourceLink id={koven}>(Koven a kol. 2015)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
