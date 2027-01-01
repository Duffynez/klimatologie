import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import data from "../../public/media/projekce/vzestup-hladiny/data.json";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/vzestup-hladiny";
const observation = "/pozorovani/gmsl/";
const mechanism = "/mechanismy/bilance-globalni-hladiny-more/";
const iceSheets = "/projekce/ledove-prikrovy/";
const garner = "DOI_10_5281_zenodo_6382554";
const facts = "DOI_10_5194_gmd_16_7461_2023";
const ipcc = "DOI_10_1017_9781009157896_011";
const forster = "DOI_10_5194_essd_18_3889_2026";
const forsterData = "DOI_10_5281_zenodo_21494229";
const frederikse = "DOI_10_1038_s41586_020_2591_3";
const hamlington = "DOI_10_1038_s43247_024_01761_5";
const levermann = "DOI_10_5194_esd_11_35_2020";
const seroussi = "DOI_10_5194_tc_14_3033_2020";
const deconto = "DOI_10_1038_s41586_021_03427_0";
const morlighem = "DOI_10_1126_sciadv_ado7794";
const bamber = "DOI_10_1073_pnas_1817205116";
const scenarios = "DOI_10_5194_gmd_9_3461_2016";
const kopp = "DOI_10_1002_2014EF000239";
const sleip = "DOI_10_5194_egusphere_2026_3874";
const sleipData = "DOI_10_5281_zenodo_21027187";
const perrette = "DOI_10_1126_sciadv_ado4506";
const grandey = "DOI_10_1029_2024EF005295";
const horton = "DOI_10_1038_s41612_020_0121_5";
const palmer = "DOI_10_1029_2019EF001413";
const highEnd = "DOI_10_1029_2022EF002751";
const nauels = "DOI_10_1038_s41558_025_02452_5";
const wang = "DOI_10_1038_s41467_021_21265_6";
const tornqvist = "DOI_10_1029_2025EF006533";
const grinsted = "DOI_10_5194_os_17_181_2021";
const mitrovica = "DOI_10_1175_JCLI_D_17_0465_1";
const larour = "DOI_10_1126_sciadv_1700537";
const slangen = "DOI_10_1017_cft_2022_8";

const cm = (value: number) => String(Math.sign(value) * Math.floor(Math.abs(value) + 0.5)).replace("-", "−");
const scenarioRows = [
  { key: "ssp119", name: "Velmi nízké emise", code: "SSP1-1.9" },
  { key: "ssp126", name: "Nízké emise", code: "SSP1-2.6" },
  { key: "ssp245", name: "Střední emise", code: "SSP2-4.5" },
  { key: "ssp370", name: "Vysoké emise", code: "SSP3-7.0" },
  { key: "ssp585", name: "Velmi vysoké emise", code: "SSP5-8.5" },
] as const;

const dataFiles = [
  { href: `${media}/data.json`, label: "Vybrané hodnoty projekcí, měření a studií" },
  { href: `${media}/priprava.py`, label: "Výběr hodnot ze zveřejněných souborů" },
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
  return (
    <details className="method-details">
      <summary>Číselné hodnoty hlavního grafu</summary>
      {[2050, 2100, 2150].map(year => (
        <table className={styles.table} key={year}>
          <caption>Vzestup průměrné světové hladiny do roku {year} proti letům 1995–2014 v centimetrech</caption>
          <thead>
            <tr>
              <th scope="col">Scénář</th>
              <th scope="col">Medián</th>
              <th scope="col">Pravděpodobné rozpětí (17. až 83. percentil)</th>
              <th scope="col">Širší rozpětí (5. až 95. percentil)</th>
            </tr>
          </thead>
          <tbody>
            {scenarioRows.map(({ key, name, code }) => {
              const row = data.ar6.mediumConfidence[key].find(item => item.year === year)!;
              return (
                <tr key={key}>
                  <th scope="row">{name}<small>{code}</small></th>
                  <td>{cm(row.p50)}</td>
                  <td>{cm(row.p17)} až {cm(row.p83)}</td>
                  <td>{cm(row.p5)} až {cm(row.p95)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      ))}
      <p>
        Hodnoty jsme vyčetli ze zveřejněných datových souborů a zaokrouhlili na centimetry. Tabulka 9.9 zprávy
        IPCC uvádí pro rok 2150 stejné střední hodnoty s odchylkou do jednoho centimetru a některé horní meze
        o jeden centimetr nižší <SourceLink id={garner}>(Garner a kol. 2021, složka medium_confidence)</SourceLink> <SourceLink id={ipcc}>(Fox-Kemper a kol. 2021, tab. 9.9)</SourceLink>.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Práce o budoucí průměrné světové hladině moře a jejich definice, výsledky v centimetrech</caption>
      <thead>
        <tr>
          <th scope="col">Práce a postup</th>
          <th scope="col">Nízké emise</th>
          <th scope="col">Velmi vysoké emise</th>
          <th scope="col">Výchozí stav</th>
          <th scope="col">Cílový rok</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Garner a kol. 2021<small>hlavní výsledek článku, spojení dvou postupů</small></th>
          <td>68 (46 až 101)</td>
          <td>133 (98 až 189)</td>
          <td>1995–2014</td>
          <td>2150</td>
          <td>Medián, nejnižší 17. a nejvyšší 83. percentil obou postupů</td>
        </tr>
        <tr>
          <th scope="row">Kopp a kol. 2014<small>starší pravděpodobnostní výpočet, scénáře RCP2.6 a RCP8.5</small></th>
          <td>70 (50 až 110)</td>
          <td>130 (100 až 180)</td>
          <td>2000</td>
          <td>2150</td>
          <td>Medián a prostřední dvě třetiny výpočtů</td>
        </tr>
        <tr>
          <th scope="row">Nauels a kol. 2026<small>srovnání emulátorů SLEIP, rukopis v recenzním řízení</small></th>
          <td>59 (28 až 152)</td>
          <td>189 (84 až 466)</td>
          <td>1995–2014</td>
          <td>2150</td>
          <td>Průměr mediánů, nejnižší 17. a nejvyšší 83. percentil</td>
        </tr>
        <tr>
          <th scope="row">Perrette a Mengel 2025<small>projekce IPCC svázané s měřením v přístavech</small></th>
          <td>o 6 více než Garner a kol.</td>
          <td>o 14 více než Garner a kol.</td>
          <td>1995–2014</td>
          <td>2100</td>
          <td>Rozdíl mediánů, rozpětí je v práci jen v grafu</td>
        </tr>
        <tr>
          <th scope="row">Grandey a kol. 2024<small>sloučení výpočtů a odhadů odborníků</small></th>
          <td>30 až 100</td>
          <td>50 až 190</td>
          <td>1995–2014</td>
          <td>2100</td>
          <td>Prostředních 90 % výpočtů</td>
        </tr>
        <tr>
          <th scope="row">Horton a kol. 2020<small>dotazník 106 odborníků, scénáře RCP2.6 a RCP8.5</small></th>
          <td>30 až 65</td>
          <td>63 až 132</td>
          <td>1986–2005</td>
          <td>2100</td>
          <td>Prostřední dvě třetiny společného vyhodnocení odpovědí</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function SeaLevelProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Průměrná světová hladina moře stoupne do roku 2150 proti letům 1995–2014 přibližně o 70 cm, pokud
          lidstvo emise skleníkových plynů rychle sníží, a přibližně o 130 cm, pokud porostou dál. Přesněji
          vychází při nízkých emisích 68 cm a skutečná hodnota leží s pravděpodobností nejméně 66 % v rozpětí
          46 až 101 cm. Při velmi vysokých emisích je to 133 cm s rozpětím 98 až 189 cm. Hladina přitom stoupá ve všech
          počítaných scénářích a v roce 2150 její vzestup nekončí <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink> <SourceLink id={ipcc}>(Fox-Kemper a kol. 2021, tab. 9.9)</SourceLink>.
        </p>
        <p>
          Jediné číslo dát nelze ze dvou důvodů. Budoucí emise nikdo nezná, a proto se počítá několik scénářů
          vedle sebe. Nejistý je také led v Antarktidě. Uvedená rozpětí obsahují jen děje, které vědci umějí
          počítat alespoň se střední spolehlivostí. Rychlý rozpad antarktického ledu mezi ně nepatří. Výpočty,
          které ho při velmi vysokých emisích připouštějí, mají horní mez kolem 4,8 metru <SourceLink id={garner}>(Garner a kol. 2021, složka low_confidence)</SourceLink> <SourceLink id={ipcc}>(Fox-Kemper a kol. 2021, tab. 9.9)</SourceLink>.
        </p>
        <p>
          Výklad začíná naměřeným vzestupem a jeho příčinami. Potom ukazuje, jak vzniká číslo pro rok 2150,
          co vychází pro jednotlivé scénáře a proč o rozpětí rozhoduje Antarktida. Následuje vývoj po roce 2150,
          hladina v evropských přístavech, srovnání starších výpočtů se skutečností a rozdíly mezi studiemi.
        </p>

        <h2 id="vychozi-stav">Od roku 1901 hladina stoupla o 23 centimetrů a vzestup se zrychluje</h2>
        <p>
          Průměrná světová hladina moře je průměrná výška hladiny přes celý oceán. Do začátku devadesátých let
          se odvozovala z pobřežních stanic, které zapisují výšku vody vůči pevnině. Od roku 1993 ji měří
          také družice, které radarem zjišťují vzdálenost ke hladině téměř nad celým oceánem. Jak se z obou druhů
          měření stane jeden záznam, vysvětluje článek
          o <a className="text-link" href={`${observation}#druzicova-mereni`}>měření hladiny
          moře</a>. <SourceLink id={forster}>(Forster a kol. 2026, oddíl 12)</SourceLink>
        </p>
        <p>
          Mezi roky 1901 a 2025 hladina stoupla o 23 cm, s nejistotou od 18 do 28 cm. V průměru za celé
          období přibývalo necelých 1,9 mm ročně. V letech 2018 až 2025 to už bylo 3,8 mm ročně, tedy
          dvojnásobek <SourceLink id={forster}>(Forster a kol. 2026, oddíl 12 a tab. 11)</SourceLink>.
        </p>
        <p>
          Zrychlení je vidět i v samotném družicovém záznamu, takže nevzniklo přechodem ze stanic na družice.
          Tempo vzestupu se mezi roky 1993 a 2023 zvýšilo z 2,1 na 4,5 mm ročně. Jde o hodnoty z hladké křivky
          proložené celým záznamem, a proto se liší od průměru za několik posledních let <SourceLink id={hamlington}>(Hamlington a kol. 2024, abstrakt)</SourceLink>.
        </p>
        <p>
          Všechny další výsledky uvádíme v centimetrech a jako změnu proti průměru let 1995–2014. Toto období
          používají i výpočty, o které se článek opírá. V roce 2025 byla hladina o 7,4 cm výše než tehdejší
          průměr. Uvedených 68 cm do roku 2150 tedy znamená, že zhruba desetina vzestupu už nastala
          a 61 cm zbývá <SourceLink id={forsterData}>(Forster a kol. 2026, datový soubor)</SourceLink>.
        </p>

        <h2 id="co-ridi">Hladinu zvedá teplejší voda a tající led na pevnině</h2>
        <p>
          Hladina stoupá ze dvou příčin. Teplejší voda zabírá větší objem, takže oceán roste, i když do něj
          žádná voda nepřiteče. Druhou příčinou je voda z ledovců a ledových příkrovů, která dříve ležela na
          pevnině. Plovoucí led na moři se nepočítá, protože svou váhou vodu už vytlačuje. Oba děje podrobně
          vykládá článek o <a className="text-link" href={`${mechanism}#mechanismus`}>bilanci světové hladiny
          moře</a>. <SourceLink id={frederikse}>(Frederikse a kol. 2020, abstrakt)</SourceLink>
        </p>
        <p>
          Obě příčiny lze měřit odděleně a jejich součet porovnat se samotnou hladinou. V letech 1993 až 2018
          přidalo rozpínání vody 1,2 mm ročně a voda přitékající z pevniny 2,0 mm. Součet 3,2 mm se v mezích
          nejistoty shoduje s 3,3 mm, které naměřily družice. Tato shoda je pro projekci důležitá. Ukazuje, že
          výpočet, který správně sečte jednotlivé složky, dostane správnou hladinu <SourceLink id={frederikse}>(Frederikse a kol. 2020, tab. 1)</SourceLink>.
        </p>
        <p>
          Na oteplení odpovídají obě příčiny pomalu. Teplo proniká do hlubin oceánu staletí a velký ledový
          příkrov se nové teplotě přizpůsobuje ještě déle. Hladina proto stoupá i dlouho poté, co se teplota
          vzduchu ustálí. Pro projekci z toho plynou dvě věci. Do poloviny století se scénáře téměř neliší,
          protože o vzestupu rozhoduje oteplení, které už nastalo. Naopak v roce 2150 se naplno projeví emise
          z celého 21. století <SourceLink id={palmer}>(Palmer a kol. 2020, oddíl 4.1)</SourceLink> <SourceLink id={nauels}>(Nauels a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Antarktida se od ostatních složek liší tím, že na ni oteplení působí dvěma směry. Teplejší oceán
          rozpouští okraje příkrovu a zrychluje odtok ledu do moře. Teplejší vzduch zároveň nad kontinent přináší
          víc vláhy, takže přibývá sněžení, které hladinu snižuje. Který z dějů převáží, se v jednotlivých
          modelech liší <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt)</SourceLink>.
        </p>

        <h2 id="vypocet">Projekce sčítá pět složek a Antarktidu počítá dvěma postupy</h2>
        <p>
          Žádný model zatím nepočítá najednou celé klima, oceán i všechen led na Zemi po dobu 150 let. Projekce
          se proto skládá z několika na sebe navazujících výpočtů. Hlavní výsledek tohoto článku vznikl v systému
          FACTS (Framework for Assessing Changes To Sea-level, rámec pro hodnocení změn hladiny moře). Stejný
          systém připravil projekce pro šestou zprávu Mezivládního panelu pro změnu klimatu (IPCC) a jeho program i výstupy jsou
          veřejné <SourceLink id={facts}>(Kopp a kol. 2023, oddíly 1 a 2)</SourceLink> <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
        </p>
        <p>
          Zadáním je scénář emisí. Nízké emise (scénář SSP1-2.6) předpokládají, že lidstvo vypouštění skleníkových plynů rychle
          omezí a ve druhé polovině století bude oxid uhličitý z ovzduší v součtu odebírat. Střední emise
          (SSP2-4.5) se do poloviny století drží přibližně na dnešní úrovni a potom klesají. Velmi vysoké emise (SSP5-8.5) počítají s dalším růstem spotřeby uhlí, ropy a plynu. Scénáře jsou předpoklady a jejich autoři
          jim nepřisuzují pravděpodobnost. Podrobněji je představuje
          projekce <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">globálního
          oteplení</a>. <SourceLink id={scenarios}>(O’Neill a kol. 2016, oddíly 2 a 3)</SourceLink>
        </p>
        <p>
          Nejprve se z emisí spočítá teplota Země a teplo uložené v oceánu. Slouží k tomu jednoduchý klimatický
          model, který zastupuje složité modely a dá se spustit mnohokrát za sebou. FACTS používá 2 000 jeho
          nastavení. Každé dává o něco jiný průběh oteplení a všechna dohromady vyjadřují, jak přesně známe
          citlivost klimatu na skleníkové plyny <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 3)</SourceLink>.
        </p>
        <p>
          Z teploty se potom počítá pět složek vzestupu. Patří k nim rozpínání vody, úbytek horských
          ledovců, úbytek ledu v Grónsku a v Antarktidě a změna zásob vody na pevnině. Poslední složka zahrnuje
          hlavně čerpání podzemní vody, která nakonec odteče do moře, a naopak zadržování vody v přehradách.
          Každou složku počítá zvláštní zjednodušený model, který napodobuje výsledky podrobných modelů ledu
          a oceánu. Říká se mu emulátor <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 2.3.2)</SourceLink>.
        </p>
        <p>
          Antarktida se až do roku 2150 počítá dvěma postupy. Postup A převzal vztahy z páté zprávy IPCC. Postup
          B vychází ze společného pokusu LARMIP-2, ve kterém 16 modelů ledu ukázalo, jak kontinent odpoví na
          rychlejší tání plovoucích ledových desek zespodu. Ostatní čtyři složky jsou v obou postupech stejné.
          Rozdíl mezi výsledky A a B tedy vzniká jen v Antarktidě <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 2.3.2 a tab. 2)</SourceLink> <SourceLink id={levermann}>(Levermann a kol. 2020, oddíl 2)</SourceLink>.
        </p>
        <p>
          Oba postupy se nakonec spojí do jednoho výsledku. Střední hodnota je průměrem obou mediánů, dolní mez se
          bere z nižšího postupu a horní z vyššího <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 4)</SourceLink>.
        </p>
        <p>
          Medián je hodnota, pod kterou leží polovina výsledků. Mezi 17. a 83. percentilem leží prostřední dvě třetiny výpočtů. Protože se dolní a horní mez berou z různých postupů, je
          výsledné rozpětí širší než u každého z nich. Podle obou postupů leží skutečná hodnota uvnitř s pravděpodobností nejméně 66 %.
          V článku mu říkáme pravděpodobné rozpětí. Tento postup jsme na zveřejněných souborech přepočítali a výsledek souhlasil <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 4)</SourceLink> <SourceLink id={slangen}>(Slangen a kol. 2022, oddíl Key advances)</SourceLink>.
        </p>
        <Figure id="vypocet-schema" file="vypocet" height={618}
          alt="Schéma výpočtu pro střední emise v roce 2150. Čtyři složky mimo Antarktidu dají 73,6 cm. S Antarktidou postupem A vychází celkem 83,0 cm, postupem B 102,4 cm. Průměr je 92,7 cm a rozpětí 66,4 až 133,2 cm.">
          Vznik jednoho čísla projekce na příkladu středních emisí. Modře zadání a klimatický model, zeleně
          složky společné oběma postupům, hnědě dva postupy pro Antarktidu.{" "}
          <FigureSource>Schéma sestavila Klimatologie.eu ze
          souborů <SourceLink id={garner}>Garner a kol. (2021), složky wf_1f a wf_2f</SourceLink>, CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          Schéma ukazuje, že nejistota Antarktidy je součástí každého výsledku. Čtyři ostatní složky dávají při
          středních emisích dohromady asi 74 cm. K nim jeden postup přidá za Antarktidu 9 cm, druhý
          26 cm. Výsledných 93 cm leží přesně uprostřed mezi oběma součty.
        </p>
        <p>
          Důležitý je ještě jeden předpoklad. Podrobné modely ledu použité v tomto výpočtu končí rokem 2100.
          V dalších letech výpočet pro Grónsko a Antarktidu nechává led ubývat stejně rychle jako na konci
          století. Pokud by úbytek dál zrychloval, hladina v roce 2150 by byla výše, než ukazují hlavní čísla.
          K tomuto předpokladu se vrátíme při srovnání studií <SourceLink id={ipcc}>(Fox-Kemper a kol. 2021, souhrn kapitoly)</SourceLink> <SourceLink id={slangen}>(Slangen a kol. 2022, oddíl Conclusions)</SourceLink>.
        </p>

        <h2 id="svet">Rozdíl mezi scénáři vzroste do roku 2150 na 65 centimetrů</h2>
        <p>
          Hladina stoupne v každém scénáři a o velikosti vzestupu rozhodují emise. Do konce tohoto století
          vychází při nízkých emisích střední odhad 44 cm a při velmi vysokých 77 cm. Do roku 2150 se rozdíl mezi
          nimi zdvojnásobí ze 33 na 65 cm. Následující graf ukazuje všech pět scénářů v obou letech.
          U každého porovnejte nejprve polohu bílé čárky, která značí medián, a potom délku
          sloupce <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={566}
          alt="Vzestup světové hladiny do roku 2100: velmi nízké emise 38 cm, nízké 44, střední 56, vysoké 68 a velmi vysoké 77 cm. Do roku 2150: 58, 68, 93, 120 a 133 cm. Pravděpodobné rozpětí v roce 2150 sahá od 37 cm při velmi nízkých do 189 cm při velmi vysokých emisích.">
          Hlavní výsledek pro pět scénářů. Sloupec je pravděpodobné rozpětí mezi 17. a 83. percentilem, tenká čára sahá od 5. do 95. percentilu. Obojí vzniklo spojením dvou postupů pro rok 2150 a čtyř postupů pro
          rok 2100.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu z dat <SourceLink id={garner}>Garner a kol. (2021)</SourceLink>, CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          Z grafu plyne, že snížení emisí vzestup zmírní, ale nezastaví. Ani při velmi nízkých emisích (scénář SSP1-1.9) neklesne střední odhad pro rok 2150 pod půl metru.
          Rozpětí krajních scénářů se částečně překrývají. Příčinou je hlavně Antarktida, kterou výpočet
          přidává ke všem scénářům s velkou a podobně širokou nejistotou <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
        </p>
        <p>
          Rozpětí navíc není souměrné. Při velmi vysokých emisích leží horní mez 56 cm nad mediánem, dolní jen
          35 cm pod ním. Výpočet tedy připouští větší odchylku nahoru než dolů. Kdo plánuje hráz
          nebo přístav s dlouhou životností, potřebuje proto znát i horní mez, nejen střední
          odhad <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink> <SourceLink id={highEnd}>(van de Wal a kol. 2022, oddíl 1)</SourceLink>.
        </p>

        <h2 id="prubeh">Do poloviny století se scénáře téměř neliší, potom se rozcházejí</h2>
        <p>
          Volba emisí se na hladině projeví se zpožděním několika desetiletí. V roce 2050 leží střední odhady všech
          pěti scénářů mezi 18 a 23 cm. Teprve ve druhé polovině století se křivky viditelně oddělí. Graf spojuje
          měření od roku 1901 s projekcí tří scénářů, aby bylo vidět, jak velká je budoucí změna proti
          té dosavadní <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
        </p>
        <Figure id="graf-prubeh" file="prubeh" height={438}
          alt="Naměřená hladina stoupla z −15,6 cm v roce 1901 na 7,4 cm v roce 2025. Projekce se do roku 2050 téměř nerozcházejí a v roce 2150 dosahují 68 cm při nízkých, 93 cm při středních a 133 cm při velmi vysokých emisích.">
          Plná tmavá čára jsou roční průměry z měření, čárkované čáry mediány projekcí a barevné plochy jejich
          pravděpodobné rozpětí. Vodorovná čára u nuly je průměr let 1995–2014.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu
          z dat <SourceLink id={forsterData}>Forster a kol. (2026)</SourceLink> a <SourceLink id={garner}>Garner a kol. (2021)</SourceLink>, obojí CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          Sklon křivek po roce 2100 říká, zda se vzestup zklidňuje. Z hodnot pro roky 2100 a 2150 jsme spočítali
          průměrné tempo mezi nimi. Při nízkých emisích vychází 5 mm ročně, zhruba o třetinu víc než dnešních 3,8 mm. Při velmi vysokých emisích je to 11 mm ročně, téměř trojnásobek dneška. Oba údaje
          odpovídají středním odhadům a dědí jejich nejistotu <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink> <SourceLink id={forster}>(Forster a kol. 2026, tab. 11)</SourceLink>.
        </p>
        <p>
          Na stejná data se lze ptát i obráceně, totiž kdy hladina dosáhne určité výšky. Vzestup o 50 cm připadá
          podle středního odhadu při velmi vysokých emisích na rok 2079, při středních na rok 2093 a při nízkých
          na rok 2110. Snížení emisí tak pobřeží získá zhruba třicet let na přípravu. Roky jsme určili vlastní
          interpolací mezi desetiletími, pro která jsou data zveřejněná <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
        </p>

        <h2 id="slozky">Nejvíc přidá rozpínání vody, největší nejistotu nese Antarktida</h2>
        <p>
          Rozdíl mezi scénáři vytváří hlavně oceán. Rozpínání vody přidá do roku 2150 při nízkých emisích 18 cm,
          při velmi vysokých 55 cm. Samo tak vysvětluje více než polovinu rozdílu mezi oběma scénáři. Další graf
          ukazuje všech pět složek a u každé tři scénáře pod sebou <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
        </p>
        <Figure id="graf-slozky" file="slozky" height={544}
          alt="Příspěvky do roku 2150 při nízkých, středních a velmi vysokých emisích: rozpínání vody 18, 30 a 55 cm, horské ledovce 13, 19 a 31 cm, Grónsko 13, 19 a 27 cm, Antarktida 18, 17 a 16 cm s rozpětím až od −11 do 67 cm, voda na pevnině 5 cm ve všech scénářích.">
          Příspěvek pěti složek v roce 2150. Sloupec jsou prostřední dvě třetiny výpočtů (17. až 83. percentil), bílá čárka medián.
          Hodnota vlevo od nuly znamená, že složka hladinu snižuje.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu
          z dat <SourceLink id={garner}>Garner a kol. (2021)</SourceLink>, CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          Horské ledovce mají příspěvek shora omezený. Při velmi vysokých emisích se střední odhad 31 cm téměř
          dotýká horní meze, protože ledovcům mimo oba příkrovy v té době dochází led. Na všech je ho
          podle zadání výpočtu tolik, že by hladinu zvedl asi o 32 cm. Kolik ledu z nich zmizí při různém oteplení,
          rozvádí projekce <a className="text-link" href="/projekce/hmotnost-svetovych-ledovcu/">hmotnosti
          světových ledovců</a>. <SourceLink id={palmer}>(Palmer a kol. 2020, oddíl 3.1)</SourceLink> <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>
        </p>
        <p>
          Antarktida se chová jinak než ostatní složky. Její střední odhad se mezi scénáři téměř nemění, protože
          při větším oteplení roste odtok ledu i sněžení. Rozpětí se s emisemi naopak rozšiřuje. Při velmi
          vysokých emisích sahá od snížení hladiny o 11 cm po zvýšení o 67 cm. Žádná jiná složka tak široké
          rozpětí nemá <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt)</SourceLink>.
        </p>

        <h2 id="antarktida">Rychlý rozpad Antarktidy by hladinu zvedl o metry</h2>
        <p>
          Hlavní výsledek vynechává děje, o kterých se vědci zatím neshodli. Nejdůležitější z nich je bortění
          ledových útesů. Když se rozpadne plovoucí ledová deska, zůstane na okraji pevninského ledu vysoká stěna.
          Podle jednoho z modelů se taková stěna neudrží, láme se vlastní vahou a příkrov ustupuje mnohem
          rychleji. Děj vysvětluje
          projekce <a className="text-link" href={`${iceSheets}#rychlejsi-rozpad`}>ledových
          příkrovů</a>. <SourceLink id={deconto}>(DeConto a kol. 2021, abstrakt)</SourceLink>
        </p>
        <p>
          FACTS umí spočítat hladinu i s takovým modelem Antarktidy, a také s odhady, které pro oba příkrovy
          poskytlo 22 odborníků na led. Graf staví oba výpočty vedle postupů A a B z hlavního výsledku. Čárkovaně
          jsou výsledky, kterým IPCC přisoudil nízkou spolehlivost <SourceLink id={facts}>(Kopp a kol. 2023, tab. 2)</SourceLink> <SourceLink id={bamber}>(Bamber a kol. 2019, abstrakt)</SourceLink>.
        </p>
        <Figure id="graf-zpusoby" file="zpusoby-vypoctu" height={444}
          alt="Hladina v roce 2150 při nízkých emisích: postup A 61 cm, postup B 76 cm, bortění útesů 74 cm, odhady odborníků 84 cm. Při velmi vysokých emisích: postup A 119 cm, postup B 148 cm, bortění útesů 348 cm s rozpětím 257 až 483 cm, odhady odborníků 180 cm s rozpětím 122 až 294 cm.">
          Celková světová hladina podle čtyř výpočtů, které se liší způsobem, jakým počítají ledové příkrovy.
          Sloupec jsou prostřední dvě třetiny výpočtů, čára prostředních 90 %.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu
          z dat <SourceLink id={garner}>Garner a kol. (2021), složka dist_workflows</SourceLink>, CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          Při nízkých emisích dávají všechny čtyři výpočty podobný střední odhad mezi 61 a 84 cm. Při velmi
          vysokých emisích se rozejdou. Model s bortěním útesů dává 348 cm, více než dvojnásobek hlavního
          výsledku. Snížení emisí proto omezuje i nejistotu, protože při menším oteplení ubývá led i v tomto modelu zhruba dnešním tempem <SourceLink id={garner}>(Garner a kol. 2021, složka dist_workflows)</SourceLink> <SourceLink id={deconto}>(DeConto a kol. 2021, abstrakt)</SourceLink>.
        </p>
        <p>
          Proti bortění útesů v tomto století mluví podrobnější výpočet. Mathieu Morlighem a jeho kolegové
          nechali v modelech ledovce Thwaites zmizet celou plovoucí desku a odkrytý útes se do konce 21. století
          nezačal samovolně hroutit. Pozdější vývoj ani jiné ledovce tím vyloučené nejsou. Hodnoty kolem
          3,5 až 4,8 metru proto chápeme jako důsledek jednoho nepotvrzeného děje při velmi silném
          oteplení <SourceLink id={morlighem}>(Morlighem a kol. 2024, abstrakt a diskuse)</SourceLink>.
        </p>

        <h2 id="po-roce-2150">V roce 2150 vzestup nekončí a dnešní emise rozhodují o roce 2300</h2>
        <p>
          Hladina bude stoupat i ve 23. století a ve všech scénářích překročí hodnoty roku 2150. Michael Palmer
          a jeho kolegové prodloužili výpočet do roku 2300 a pro nízké emise jim vyšlo 0,6 až 2,2 metru, pro velmi
          vysoké 1,7 až 4,5 metru. Jde o prostředních 90 % výpočtů. Autoři je počítají proti staršímu období, kdy byla hladina asi o 3 cm níže, což je při vzestupu o metry zanedbatelné <SourceLink id={palmer}>(Palmer a kol. 2020, tab. 2)</SourceLink> <SourceLink id={highEnd}>(van de Wal a kol. 2022, tab. 2)</SourceLink>.
        </p>
        <p>
          Výpočty, které připouštějí i rychlý rozpad Antarktidy, sahají mnohem výš. Při velmi vysokých
          emisích mají medián 5,2 metru a horní mez téměř 16 metrů. IPCC jim přisoudil nízkou spolehlivost.
          Jiná skupina autorů sestavila nepříznivý, ale fyzikálně možný odhad pro plánování ochrany pobřeží.
          Při oteplení o 8 až 10 °C jí vyšlo 9 až 10 metrů, při oteplení o 2 °C 2,2 až 2,5 metru <SourceLink id={garner}>(Garner a kol. 2021, složka low_confidence)</SourceLink> <SourceLink id={highEnd}>(van de Wal a kol. 2022, tab. 2)</SourceLink>.
        </p>
        <Figure id="graf-2300" file="po-roce-2150" height={566}
          alt="Hladina v roce 2300 podle výpočtů s nízkou spolehlivostí: nízké emise 1,6 m, střední 2,1 m, velmi vysoké 5,2 m s rozpětím 1,7 až 15,8 m. Palmer a kol. uvádějí 0,6 až 2,2 m, 0,9 až 2,6 m a 1,7 až 4,5 m. Emise do roku 2020 zavazují k 0,3 m, do roku 2050 k 0,6 m a do roku 2090 k 1,1 m.">
          Horní část: dva výpočty pro rok 2300. Čárkovaný sloupec zahrnuje i rychlý rozpad Antarktidy, plná čára
          pod ním ho neobsahuje. Dolní část: o kolik hladina do roku 2300 stoupne, když střední emise v uvedeném
          roce úplně skončí.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu z dat <SourceLink id={garner}>Garner a kol. (2021)</SourceLink> a <SourceLink id={palmer}>Palmer a kol. (2020)</SourceLink>,
          obojí CC BY 4.0, a z hodnot v <SourceLink id={nauels}>Nauels a kol. (2025), tab. 1</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Dolní část grafu odděluje vzestup, o kterém už je rozhodnuto. Kdyby emise skončily v roce 2020, hladina by
          do roku 2300 stejně stoupla asi o 0,3 metru. Pokud střední emise potrvají do roku 2050, závazek se
          zdvojnásobí na 0,6 metru. Do roku 2090 dosáhne 1,1 metru. Emise příštích
          desetiletí tedy rozhodují o výšce hladiny, kterou uvidí lidé za téměř tři sta
          let <SourceLink id={nauels}>(Nauels a kol. 2025, tab. 1)</SourceLink>.
        </p>

        <h2 id="cesko">V ústí Labe a Odry stoupne hladina podobně jako ve světě</h2>
        <p>
          Česko u moře neleží a vlastní projekci hladiny nemá. Změna se ho týká prostřednictvím řek, přístavů
          a pobřeží okolních zemí. Labe ústí do Severního moře u Cuxhavenu, Odra do Baltu
          u Świnoujście. Pro oba přístavy existují stejné výpočty jako pro světový průměr <SourceLink id={garner}>(Garner a kol. 2021, soubor ar6-regional-confidence)</SourceLink>.
        </p>
        <p>
          Hladina v přístavu se od světového průměru liší ze tří hlavních důvodů. Oteplování mění mořské proudy,
          které vodu rozdělují mezi oceány. Pevnina se na některých místech zvedá nebo klesá. A velký ledový
          příkrov svou hmotností přitahuje okolní moře. Když led ubude, přitažlivost zeslábne a voda se přesune dál <SourceLink id={mitrovica}>(Mitrovica a kol. 2018, abstrakt)</SourceLink>.
        </p>
        <p>
          Tající Grónsko proto zvedá hladinu u evropských břehů méně než ve vzdálenějších oceánech.
          Celý děj popisuje
          oddíl <a className="text-link" href={`${mechanism}#mistni-hladina`}>o místní
          hladině</a>. <SourceLink id={mitrovica}>(Mitrovica a kol. 2018, abstrakt)</SourceLink> <SourceLink id={larour}>(Larour a kol. 2017, abstrakt)</SourceLink>
        </p>
        <Figure id="graf-pristavy" file="pristavy" height={620}
          alt="Vzestup hladiny do roku 2150 při nízkých, středních a velmi vysokých emisích: Cuxhaven 72, 99 a 137 cm, Hoek van Holland 75, 101 a 139 cm, Świnoujście 61, 90 a 129 cm, Terst 58, 77 a 113 cm, Stockholm −12, 16 a 54 cm. Světový průměr je 68, 93 a 133 cm.">
          Hladina vůči místní pevnině v pěti přístavech a ve světovém průměru. Sloupec jsou prostřední dvě třetiny výpočtů (17. až 83. percentil), bílá čárka medián. Hodnoty obsahují i svislý pohyb pevniny.{" "}
          <FigureSource>Graf sestavila Klimatologie.eu
          z dat <SourceLink id={garner}>Garner a kol. (2021)</SourceLink>, CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          V Cuxhavenu vychází do roku 2150 při nízkých emisích 72 cm a při velmi vysokých 137 cm, jen o několik
          centimetrů víc než ve světovém průměru. Świnoujście a Terst leží o něco níže. Pro moře nejblíž Česku je tedy světové číslo dobrým prvním přiblížením <SourceLink id={garner}>(Garner a kol. 2021, soubor ar6-regional-confidence)</SourceLink>.
        </p>
        <p>
          Stockholm ukazuje opačný případ. Skandinávie se dodnes zvedá, protože ji přestal tížit příkrov z doby
          ledové. Při nízkých emisích tu proto hladina vůči břehu do roku 2150 podle středního odhadu klesne
          o 12 cm, při velmi vysokých ale vzestup moře zdvih pevniny předstihne. Stejný vliv zdvihu našla v měřeních i studie přístavů, která ho popisuje na příkladu Osla <SourceLink id={garner}>(Garner a kol. 2021, soubor ar6-regional-confidence)</SourceLink> <SourceLink id={perrette}>(Perrette a Mengel 2025, oddíl Results)</SourceLink>.
        </p>

        <p>
          Co vyšší hladina znamená pro pobřežní města při vysokém přílivu, sleduje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/priliv-v-pobreznich-ulicich/">Příliv v pobřežních ulicích</a>. Tento článek zůstává u výšky hladiny.
        </p>

        <h2 id="srovnani-s-merenim">Dosavadní projekce se s měřením shodly, nejstarší ale podcenila úbytek ledu</h2>
        <p>
          Projekce hladiny se počítají už přes třicet let, takže první z nich lze porovnat se skutečností.
          Zkouška je přísná, protože autoři výsledek předem neznali. Druhá zpráva IPCC z let 1995 a 1996 uvedla
          střední projekci pro následující desetiletí. Od toho, co se za dalších třicet let stalo, se liší
          přibližně o jediný centimetr, o který vzestup podcenila <SourceLink id={tornqvist}>(Törnqvist a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Dobrý součet ale zčásti zakryl chybu v jedné složce. Tehdejší výpočet výrazně podcenil úbytek ledu,
          který z příkrovů odtéká do moře. Jednotlivé složky vycházely méně přesně než jejich součet. Stejný
          děj je dnes největším zdrojem nejistoty pro rok 2150 <SourceLink id={tornqvist}>(Törnqvist a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Novější výpočty obstály v samotném tempu vzestupu. Pátá zpráva IPCC použila projekce začínající rokem
          2007. Pro roky 2007 až 2018 vychází z jejích scénářů 3,8 až 3,9 mm ročně. Dvě družicová zpracování
          naměřila 4,0 a 3,8 mm, sestavení z přístavních stanic 3,7 mm. Všechny hodnoty se shodují v mezích nejistoty, kterou ukazuje graf. Emise jednotlivých scénářů se v těchto letech
          téměř nelišily, takže srovnání prověřuje hlavně samotný výpočet <SourceLink id={wang}>(Wang a kol. 2021, tab. 1)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="srovnani-s-merenim" height={588}
          alt="Naměřená hladina v roce 2025 je 7,4 cm a leží uvnitř pásma projekce, která uvádí 5,0 cm pro rok 2020 a 9,4 cm pro rok 2030. Tempo 2007–2018: družice 4,0 ± 0,4 a 3,8 ± 0,3 mm za rok, rekonstrukce 3,7 ± 0,3, výpočty 3,8 až 3,9 mm za rok.">
          Horní část porovnává naměřené roční průměry s projekcí použitou v tomto článku, jejíž první zveřejněné
          roky jsou 2020 a 2030. Dolní část porovnává naměřené a vypočtené tempo vzestupu.{" "}
          <FigureSource>Graf sestavila
          Klimatologie.eu z dat <SourceLink id={forsterData}>Forster a kol. (2026)</SourceLink>, <SourceLink id={garner}>Garner a kol. (2021)</SourceLink> a <SourceLink id={wang}>Wang a kol. (2021), tab. 1</SourceLink>, vše CC BY 4.0.</FigureSource>
        </Figure>
        <p>
          Měření zatím odpovídají i projekci, ze které vychází tento článek. Pro rok 2025 jsme mezi jejími body pro
          roky 2020 a 2030 vypočetli střední hodnotu 7,2 cm a rozpětí přibližně 6,2 až 8,9 cm. Naměřeno bylo
          7,4 cm. Shoda je dobrá, ale krátká. Projekce vyšla v roce 2021 a několik let o vývoji do roku 2150
          rozhodnout nemůže <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink> <SourceLink id={forsterData}>(Forster a kol. 2026, datový soubor)</SourceLink>.
        </p>
        <p>
          Přísnější zkouška se ptá, zda hladina v modelech reaguje na oteplení stejně silně jako ve skutečnosti.
          Aslak Grinsted a Jens Hesselbjerg Christensen porovnali tempo vzestupu s teplotou Země. V měřeních odpovídá každému stupni oteplení tempo vyšší o 40 cm za století. V projekcích páté zprávy IPCC to bylo jen 27 cm. Projekce zvláštní zprávy IPCC z roku 2019 už mají citlivost 39 cm, vzestup v nich ale začíná až při vyšší teplotě <SourceLink id={grinsted}>(Grinsted a Christensen 2021, tab. 1 a diskuse)</SourceLink>.
        </p>
        <p>
          Autoři z toho usuzují, že horní meze projekcí jsou spíše nízké. Důkazem chyby
          to podle nich není, protože vztah z minulosti nemusí v teplejším světě platit
          beze změny <SourceLink id={grinsted}>(Grinsted a Christensen 2021, tab. 1 a diskuse)</SourceLink>.
        </p>
        <p>
          Pro hlavní odpověď z toho plyne dvojí závěr. Střední čísla pro nejbližší desetiletí mají v měřeních dobrou
          oporu. Pokud se skutečnost od projekce pro rok 2150 odchýlí, měření naznačují spíše vyšší
          hodnotu než nižší, protože starší výpočty podcenily právě led a citlivost na oteplení.
        </p>

        <h2 id="rozdily-studii">Studie se shodují při nízkých emisích a rozcházejí při velmi vysokých</h2>
        <p>
          Číslo pro nízké emise potvrzují výpočty z různých skupin. Starší práce Roberta Koppa a jeho kolegů
          uvádí pro rok 2150 medián 70 cm, hlavní výsledek 68 cm. Obě práce ale částečně sdílejí autory i postup
          a používají jinou generaci scénářů. Kopp počítá se scénáři RCP, které mají jiný průběh emisí než
          stejně očíslované scénáře SSP, a změnu měří od roku 2000. Hladina tehdy ležela jen o 1 cm níže než
          v našem výchozím období, což je méně než zaokrouhlení jejich výsledků <SourceLink id={kopp}>(Kopp a kol. 2014, tab. 1)</SourceLink> <SourceLink id={forsterData}>(Forster a kol. 2026, datový soubor)</SourceLink>.
        </p>
        <p>
          O kolik se výsledky obou generací scénářů liší, ukazuje srovnání páté a šesté zprávy IPCC. Jeho autoři
          považují dvojice se stejným číslem za přibližně rovnocenné. Pravděpodobné rozpětí pro rok 2100 se při
          nízkých emisích posunulo z 25 až 58 cm na 33 až 62 cm. Do posunu se promítly i nové
          výpočty ledu, takže samotná změna scénáře je menší <SourceLink id={slangen}>(Slangen a kol. 2022, oddíl Conclusions)</SourceLink>.
        </p>
        <p>
          Nezávislejší kontrolu nabízí mezinárodní srovnání emulátorů SLEIP. Šest zjednodušených modelů v něm počítalo hladinu pro stejné scénáře a mimo systém FACTS. Úplně nezávislé nejsou, protože se zčásti nastavují podle podobných podkladů jako výpočty IPCC, Antarktidu ale počítají vlastními způsoby <SourceLink id={sleip}>(Nauels a kol. 2026, oddíl 3)</SourceLink>.
        </p>
        <p>
          Při nízkých emisích leží jejich střední odhady pro
          rok 2150 mezi 44 a 72 cm, při středních mezi 70 a 134 cm. Hlavní výsledky 68 a 93 cm do těchto
          rozmezí spadají. Práce zatím prochází recenzním řízením, její data jsou ale veřejná a hodnoty jsme
          z nich vyčetli sami <SourceLink id={sleip}>(Nauels a kol. 2026, oddíl 3)</SourceLink> <SourceLink id={sleipData}>(Nauels a kol. 2026, datový soubor)</SourceLink>.
        </p>
        <Figure id="graf-studie" file="srovnani-studii" height={624}
          alt="Rok 2150: při nízkých emisích Garner a kol. 68 cm, Kopp a kol. 70 cm, celý soubor Nauels a kol. 59 cm, mediány šesti emulátorů 44 až 72 cm. Při středních 93, 90, 96 a 70 až 134 cm. Při velmi vysokých 133, 130, 189 a 123 až 263 cm.">
          Tři zdroje výsledků pro stejný rok. Kosočtverce jsou střední odhady šesti emulátorů, které nepoužívají
          FACTS. Čárkovaný sloupec spojuje celý soubor SLEIP včetně výpočtů s nízkou spolehlivostí.{" "}
          <FigureSource>Graf sestavila
          Klimatologie.eu z dat <SourceLink id={garner}>Garner a kol. (2021)</SourceLink> a <SourceLink id={sleipData}>Nauels a kol. (2026)</SourceLink>,
          obojí CC BY 4.0, a z hodnot v <SourceLink id={kopp}>Kopp a kol. (2014), tab. 1</SourceLink>.</FigureSource>
        </Figure>
        <p>
          Při velmi vysokých emisích se obraz mění. Pět ze šesti emulátorů dává vyšší střední odhad než hlavních
          133 cm a jejich průměr je 192 cm. Rozdíl přičítáme předpokladu z oddílu o výpočtu. Hlavní výsledek nenechává úbytek ledu po roce 2100 dál zrychlovat, zatímco v emulátorech led na rostoucí teplotu reaguje i po tomto roce. Spor by rozhodly podrobné modely ledu, které by se stejným zadáním počítaly i roky po
          roce 2100 <SourceLink id={sleip}>(Nauels a kol. 2026, oddíl 3)</SourceLink> <SourceLink id={sleipData}>(Nauels a kol. 2026, datový soubor)</SourceLink> <SourceLink id={slangen}>(Slangen a kol. 2022, oddíl Conclusions)</SourceLink>.
        </p>
        <p>
          Rozdíl se objevuje už v roce 2100, když se výpočet sváže s měřením. Mahé Perrette a Matthias Mengel sestavili projekci, která vychází z hodnot IPCC pro rok 2100 a zároveň odpovídá trendům naměřeným v 578 přístavech a z družic. Jejich model je zároveň jedním ze šesti emulátorů srovnání SLEIP <SourceLink id={perrette}>(Perrette a Mengel 2025, oddíly Results a Discussion)</SourceLink>.
        </p>
        <p>
          Pro rok 2100 jim při velmi vysokých
          emisích vyšel střední odhad o 14 cm vyšší než v hlavním výsledku, při nízkých o 6 cm. Hlavní příčinou je Antarktida, jejíž příspěvek v jejich modelu roste s teplotou, kdežto v projekci IPCC na scénáři téměř nezávisí <SourceLink id={perrette}>(Perrette a Mengel 2025, oddíly Results a Discussion)</SourceLink>.
        </p>
        <p>
          Tabulka shrnuje definice všech šesti prací. Údaje pro rok 2100 a 2150 nelze porovnávat mezi sebou
          a rozpětí mají různý význam, jak uvádí poslední sloupec.
        </p>
        <StudyTable />
        <p>
          Pro odpověď článku z toho plyne, že číslu pro nízké a střední emise lze věřit více než číslu pro velmi
          vysoké emise. To je podle většiny ostatních výpočtů spíše dolním odhadem. Skutečná hladina by při
          takových emisích mohla v roce 2150 ležet blíž ke dvěma metrům než k jednomu <SourceLink id={sleip}>(Nauels a kol. 2026, tab. 4)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Do poloviny století je projekce poměrně přesná, protože se scénáře ještě nerozešly a oceán i led reagují
          pomalu. Později rozhodují emise a od druhé poloviny století stále více i Antarktida, která přidává
          největší část rozptylu mezi modely. Hlavní výsledek neobsahuje bortění ledových útesů ani zrychlování
          úbytku ledu po roce 2100. Zahrnutí obou dějů by ho posunulo výš. Opačným směrem působí silnější
          sněžení nad Antarktidou, které už výpočet obsahuje <SourceLink id={palmer}>(Palmer a kol. 2020, oddíl 4.3)</SourceLink> <SourceLink id={ipcc}>(Fox-Kemper a kol. 2021, box 9.4)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Emise.</strong> Mezi nízkými a velmi vysokými emisemi je v roce 2150 rozdíl středních odhadů
            65 cm. Který scénář se naplní, záleží na budoucích rozhodnutích a výpočet na to neodpovídá <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
          </p>
          <p>
            <strong>Antarktida.</strong> Postupy A a B se při velmi vysokých emisích liší o 29 cm, ačkoli mají
            všechny ostatní složky shodné. Pokus LARMIP-2 přitom počítá jen odezvu na tání plovoucích desek
            zespodu. Změny sněžení a zpětné vazby mezi ledem a oceánem v něm nejsou. Sněžení proto FACTS
            doplňuje samostatně <SourceLink id={levermann}>(Levermann a kol. 2020, abstrakt a diskuse)</SourceLink> <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 2.3.2)</SourceLink>.
          </p>
          <p>
            <strong>Málo postupů po roce 2100.</strong> Do roku 2100 se hlavní výsledek opírá o čtyři postupy,
            potom jen o dva. Dva z původních čtyř používají statistickou náhradu modelů, kterou za poslední rok zadání
            prodloužit nelze. Rozpětí pro rok 2150 tak stojí na užším základu než rozpětí pro
            rok 2100 <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 2.3.2)</SourceLink>.
          </p>
          <p>
            <strong>Tempo po roce 2100.</strong> Hlavní výsledek předpokládá, že se úbytek obou příkrovů po roce
            2100 dál nezrychluje. Při nízkých emisích je to přijatelné zjednodušení. Při velmi vysokých
            emisích dává většina emulátorů s proměnlivým tempem vyšší hladinu <SourceLink id={ipcc}>(Fox-Kemper a kol. 2021, souhrn kapitoly)</SourceLink> <SourceLink id={sleipData}>(Nauels a kol. 2026, datový soubor)</SourceLink>.
          </p>
          <p>
            <strong>Bortění útesů a odhady odborníků.</strong> Model DeConta a kolegů závisí na vztahu, který
            zatím nešlo ověřit pozorováním. Odhady odborníků zahrnují i děje, které modely neumějí, opírají se ale
            o úsudek. Dotazník mezi 106 vědci dal pro rok 2100 při nízkých emisích podobné rozpětí jako výpočet, při velmi vysokých vyšší horní mez <SourceLink id={deconto}>(DeConto a kol. 2021)</SourceLink> <SourceLink id={bamber}>(Bamber a kol. 2019)</SourceLink> <SourceLink id={horton}>(Horton a kol. 2020, abstrakt)</SourceLink>.
          </p>
          <p>
            <strong>Výklad rozpětí.</strong> Pravděpodobné rozpětí spojuje nejnižší a nejvyšší mez různých
            postupů, a proto z něj nelze vyčíst přesnou pravděpodobnost konkrétní výšky. Pokus sloučit
            výpočty i odhady odborníků do jediného rozdělení dal pro rok 2100 při velmi vysokých emisích rozpětí 50 až 190 cm, které obsahuje prostředních 90 % výpočtů <SourceLink id={grandey}>(Grandey a kol. 2024, abstrakt)</SourceLink>.
          </p>
          <p>
            <strong>Místní hladina.</strong> V přístavech přibývá nejistota svislého pohybu pevniny. Výpočet
            předpokládá, že dosavadní pohyb pokračuje stejným tempem. Náhlý pokles, například po čerpání
            podzemní vody, nezachytí. Hodnoty navíc popisují průměrnou hladinu, nikoli výšku vody při bouři <SourceLink id={facts}>(Kopp a kol. 2023, oddíl 2.3.2)</SourceLink>.
          </p>
        </details>
        <ValuesTable />

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Hlavní hodnoty pocházejí ze složky medium_confidence souboru Garner a kol. (2021) a následující skripty z nich znovu sestaví data i všechny grafy článku.</p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
        <p>
          Průměrná světová hladina moře stoupne do roku 2150 proti letům 1995–2014 přibližně o 68 cm při nízkých
          emisích, o 93 cm při středních a o 133 cm při velmi vysokých. Pravděpodobná rozpětí jsou 46 až 101, 66 až
          133 a 98 až 189 cm. Přibližně 7 cm z toho už nastalo <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink> <SourceLink id={forster}>(Forster a kol. 2026)</SourceLink>.
        </p>
        <p>
          Do poloviny století se scénáře téměř neliší,
          potom o rozdílu rozhoduje hlavně rozpínání teplejší vody a o nejistotě Antarktida. Její rychlý rozpad
          je nepotvrzený, při velmi vysokých emisích by ale mohl hladinu zvednout o několik metrů <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink>.
        </p>
        <p>
          V ústí Labe
          i Odry vychází vzestup podobný světovému průměru. Dosavadní projekce se s měřením shodly, nejstarší z nich však podcenila úbytek ledu <SourceLink id={garner}>(Garner a kol. 2021)</SourceLink> <SourceLink id={wang}>(Wang a kol. 2021)</SourceLink> <SourceLink id={tornqvist}>(Törnqvist a kol. 2025)</SourceLink>.
        </p>
        <p>
          Číslo pro nízké a střední emise potvrzují i jiné modely, číslo pro velmi vysoké
          emise je podle většiny z nich spíše dolním odhadem. Vzestup v roce 2150 nekončí a o výšce hladiny
          v roce 2300 spolurozhodují emise příštích desetiletí <SourceLink id={sleip}>(Nauels a kol. 2026)</SourceLink> <SourceLink id={nauels}>(Nauels a kol. 2025)</SourceLink>.
        </p>
        </div>
      </div>
    </article>
  );
}
