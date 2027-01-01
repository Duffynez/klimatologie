import type { ReactNode } from "react";
import data from "../../public/media/projekce/atlanticka-cirkulace/data.json";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/atlanticka-cirkulace";
const weijer = "DOI_10_1029_2019GL086075";
const smeed = "DOI_10_1002_2017GL076350";
const rapid = "DOI_10_5285_33826d6e_801c_b0a7_e063_7086abc0b9db";
const worthington = "DOI_10_5194_os_17_285_2021";
const terhaar = "DOI_10_1038_s41467_024_55297_5";
const gregory = "DOI_10_1029_2005GL023209";
const bonan = "DOI_10_1038_s41561_025_01709_0";
const baker = "DOI_10_1038_s41586_024_08544_0";
const westen = "DOI_10_1126_sciadv_adk1189";
const ditlevsen = "DOI_10_1038_s41467_023_39810_w";
const benYami = "DOI_10_1126_sciadv_adl4841";
const drijfhout = "DOI_10_1088_1748_9326_adfa3b";
const jackson = "DOI_10_5194_gmd_16_1975_2023";
const levermann = "DOI_10_1175_JCLI4232_1";
const bellomo = "DOI_10_1038_s41467_021_24015_w";
const ipcc = "DOI_10_1017_9781009157896_011";
const sv = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

type FigureFile = { href: string; label: string };
type FigureProps = { id: string; file: string; height: number; alt: string; files?: FigureFile[]; children: ReactNode };

const figureFiles: FigureFile[] = [
  { href: `${media}/data.json`, label: "data" },
  { href: `${media}/graf.py`, label: "skript" },
];

function Figure({ id, file, height, alt, files = figureFiles, children }: FigureProps) {
  return (
    <ProjectionStudyFigure id={id} src={`${media}/${file}.svg`} height={height} alt={alt} files={files}>
      {children}
    </ProjectionStudyFigure>
  );
}

function ValuesTable() {
  const base = data.measurements.rapidReference.mean;
  return (
    <details className="method-details">
      <summary>Číselné hodnoty hlavního grafu a postup jeho sestavení</summary>
      <table className={styles.table}>
        <caption>Zeslabení mezi lety 2005–2014 a 2091–2100 podle Weijera a kol. (2020) a síla, kterou jsme z něj vynesli</caption>
        <thead>
          <tr>
            <th scope="col">Scénář</th>
            <th scope="col">Zeslabení</th>
            <th scope="col">95% předpovědní interval</th>
            <th scope="col">Síla v grafu</th>
          </tr>
        </thead>
        <tbody>
          {data.projection.rows.map(row => (
            <tr key={row.scenario}>
              <th scope="row">{row.label}<small>{row.scenario}</small></th>
              <td>{row.decline} Sv ({row.percent} %)</td>
              <td>{sv.format(row.declineLow)}–{sv.format(row.declineHigh)} Sv</td>
              <td>{sv.format(base - row.decline)} Sv ({sv.format(base - row.declineHigh)}–{sv.format(base - row.declineLow)})</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Studie udává zeslabení jako rozdíl mezi průměrem let 2091–2100 a průměrem období RAPID v každém modelu.
        Sílu v grafu jsme spočítali odečtením tohoto zeslabení od naměřeného průměru {sv.format(base)} Sv za roky
        2005–2014. Takto vynesená síla tedy spojuje měřený výchozí stav s modelovou změnou a není výstupem
        žádného jednotlivého modelu. Hranici 6 Sv používají jako mez zhroucení Baker a kol. a Drijfhout a kol.
        Úplný záznam měření RAPID je volně ke stažení v <SourceLink id={rapid}>datovém archivu BODC</SourceLink>.
        Postup ostatních grafů popisuje soubor s daty, kde je u každého čísla uvedena původní práce a místo v ní
        <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 2.2 a 4, popisek obr. 2)</SourceLink>.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Odhady zeslabení AMOC v různých pracích. Liší se definicí, obdobím i zadáním, a proto je nesrovnáváme v jednom grafu.</caption>
      <thead>
        <tr>
          <th scope="col">Studie a veličina</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Výchozí → cílové období</th>
          <th scope="col">Zadání</th>
          <th scope="col">Význam rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Weijer a kol. 2020, zúžení podle RAPID<small>maximum překlápěcí funkce na 26° s. š., většinová skupina modelů</small></th>
          <td>6 Sv (2,5–9)<br />8 Sv (6–11)</td>
          <td>2005–2014 → 2091–2100</td>
          <td>nízké emise (SSP1-2.6)<br />velmi vysoké (SSP5-8.5)</td>
          <td>95% předpovědní interval</td>
        </tr>
        <tr>
          <th scope="row">Weijer a kol. 2020, bez zúžení<small>totéž, průměr modelů v procentech výchozí síly</small></th>
          <td>24 %, 29 %, 32 %, 39 %</td>
          <td>1850–2014 → 2081–2100</td>
          <td>nízké, střední, vysoké a velmi vysoké emise</td>
          <td>číselně neuvedeno</td>
        </tr>
        <tr>
          <th scope="row">Bonan a kol. 2025, bez zúžení<small>maximum severně od 30° j. š. a pod 500 m, 18 modelů</small></th>
          <td>8 ± 3 Sv</td>
          <td>1981–2010 → 2071–2100</td>
          <td>nízké, střední a velmi vysoké emise</td>
          <td>znak ± je jedna směrodatná odchylka</td>
        </tr>
        <tr>
          <th scope="row">Bonan a kol. 2025, zúžení<small>totéž, podle ECCO a podle RAPID</small></th>
          <td>4 ± 1,5 Sv (ECCO)<br />5 ± 2 Sv (RAPID)</td>
          <td>1981–2010 → 2071–2100</td>
          <td>bez rozdílu mezi scénáři</td>
          <td>znak ± je jedna směrodatná odchylka</td>
        </tr>
        <tr>
          <th scope="row">Gregory a kol. 2005<small>síla cirkulace v 11 modelech</small></th>
          <td>10–50 %</td>
          <td>kontrolní výpočet → 140. rok</td>
          <td>CO₂ roste o 1 % ročně do čtyřnásobku</td>
          <td>rozdíl mezi modely</td>
        </tr>
        <tr>
          <th scope="row">Baker a kol. 2025<small>síla cirkulace ve 34 modelech</small></th>
          <td>54 % (20–81 %)</td>
          <td>kontrolní výpočet → 90. rok</td>
          <td>náhlé zčtyřnásobení CO₂</td>
          <td>rozdíl mezi modely</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function AtlanticCirculationProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Atlantická překlápějící cirkulace, zkráceně AMOC, by podle klimatických modelů zúžených měřením zeslábla
          do let 2091–2100 o 6 Sv při nízkých emisích a o 8 Sv při velmi vysokých emisích. Změna se počítá vůči
          průměru let 2005–2014 a proudění by tak ztratilo zhruba třetinu až necelou polovinu své dnešní síly.
          Sverdrup (Sv) znamená milion krychlových metrů vody za sekundu. Výsledek dalšího modelu by podle výpočtu
          s vysokou pravděpodobností ležel v rozmezí od 2,5 do 9 Sv při nízkých a od 6 do 11 Sv při velmi vysokých
          emisích <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4 a obr. 2)</SourceLink>.
        </p>
        <p>
          Odpověď není jediné číslo ze tří důvodů. Modely se v síle proudění i v jeho citlivosti na oteplení liší,
          a druhá studie, která je zúžila jiným postupem, dochází k menšímu zeslabení o 3 až 6 Sv. Výsledek dále
          závisí na emisích, i když méně, než by se dalo čekat. Třetí důvod je otázka zhroucení. Do konce století
          ho modely nepředpokládají, v prodloužených výpočtech se ale proudění při velmi vysokých emisích po roce
          2100 zastavuje <SourceLink id={bonan}>(Bonan a kol. 2025, abstrakt)</SourceLink> <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, abstrakt a oddíl 3)</SourceLink>.
        </p>
        <p>
          Výklad začíná tím, co ukazují dosavadní měření a proč má proudění s oteplením slábnout. Potom vysvětluje,
          jak modely sílu proudění počítají a jak ji měření zužují, co vychází do konce století a co po něm.
          Následuje význam pro Evropu a Česko, srovnání výpočtů s měřením a rozdíly mezi studiemi.
        </p>

        <h2 id="vychozi-stav">Měření od roku 2004 ukazují sílu kolem 17 Sv a kolísání, ne prokázaný dlouhodobý pokles</h2>
        <p>
          V horní vrstvě Atlantiku proudí teplá a slaná voda na sever. V mořích kolem Grónska odevzdá teplo
          ovzduší, zhoustne, klesne do hloubky a jako hluboká voda se vrací na jih. Sílu tohoto okruhu vyjadřuje
          objem vody, který za sekundu proteče na sever horní částí oceánu a v hloubce se vrací zpět. Veličina se
          udává v sverdrupech. Od roku 2004 ji na 26° severní šířky nepřetržitě měří pole přístrojů
          RAPID <SourceLink id={smeed}>(Smeed a kol. 2018, oddíly 1 a 2)</SourceLink> <SourceLink id={rapid}>(Moat a kol. 2025, data RAPID)</SourceLink>.
        </p>
        <p>
          Měření se skládá ze čtyř částí. Proud ve Floridském průlivu sleduje podmořský kabel, který se pravidelně
          kalibruje měřením z lodí. Východně od Baham měří proud přímo kotvené proudoměry. Napříč otevřeným
          oceánem stojí kotvy s čidly teploty a slanosti, z jejichž rozdílů hustoty se dopočítá proudění.
          Tenkou vrstvu u hladiny, kterou žene vítr, doplňuje výpočet z větrů reanalýzy. Jak se teplota
          a slanost vody v hloubce měří, popisuje
          oddíl <a className="text-link" href="/pozorovani/tepelny-obsah-oceanu/#mereni-profilu">o měření profilů</a> v našem
          pozorování tepla v oceánu. Samostatný článek o měření síly AMOC web zatím nemá <SourceLink id={smeed}>(Smeed a kol. 2018, oddíl 2)</SourceLink>.
        </p>
        <p>
          První třináctiletý záznam rozdělili autoři rozboru na tři období. V prvních čtyřech letech činil průměr
          18,8 Sv, v dalších čtyřech 15,9 Sv a v posledních pěti 16,3 Sv. Pokles o 2,9 Sv mezi prvními dvěma obdobími
          je statisticky významný, následný mírný nárůst ne. Roční průměr je podle autorů přesný asi na 0,9 Sv.
          Nejvíc zeslábl návrat nejhlubší vody <SourceLink id={smeed}>(Smeed a kol. 2018, oddíl 3)</SourceLink>.
        </p>
        <p>
          Autoři zároveň upozorňují, že záznam je příliš krátký, aby oddělil dlouhodobou změnu vyvolanou
          oteplením od kolísání trvajícího desetiletí. Pokles v letech 2007–2011 byl podle nich řádově rychlejší než
          dlouhodobý trend, který modely přisuzují oteplení, a proto ho připisují hlavně
          kolísání <SourceLink id={smeed}>(Smeed a kol. 2018, oddíl 1)</SourceLink>.
        </p>
        <p>
          Delší záznam tento obraz nemění. Za roky 2005–2021 činí průměr měření RAPID 16,7 Sv a směrodatná
          odchylka ročních hodnot 1,4 Sv. Tato odchylka popisuje kolísání z roku na rok, nikoli nejistotu průměru.
          Klesající trend měření do roku 2023 je asi 0,8 Sv za desetiletí a jeho autoři ho označují za nevýznamný
          nebo jen sotva významný <SourceLink id={bonan}>(Bonan a kol. 2025, oddíl Methods)</SourceLink> <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, oddíl 3 a popisek obr. 1)</SourceLink>.
        </p>
        <p>
          Článek proto drží jednu jednotku a jedno výchozí období. Síla AMOC se všude uvádí v sverdrupech na
          26° severní šířky, pokud není řečeno jinak. Změny se počítají vůči průměru měření RAPID za roky 2005–2014,
          který činí 17,4 ± 0,4 Sv. Údaj za znaménkem ± je směrodatná chyba průměru, tedy odhad, o kolik se může
          vypočtený průměr lišit od skutečného <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 2.2)</SourceLink>.
        </p>
        <p>
          Pro dobu před rokem 2004 přímé měření celého průřezu chybí, a vývoj proto vědci rekonstruují nepřímo.
          Jedna rekonstrukce použila statistický vztah mezi hustotou vody u okrajů oceánu a měřením RAPID na starší
          lodní měření. Jedenáctileté průměry od začátku 80. let leží mezi 15,9 a 17,8 Sv, jak ukazuje graf. Nejistotu jednotlivého odhadu uvádějí autoři asi 2,5 Sv na obě strany a pokles, který by
          ukazoval na vliv člověka, v rekonstrukci nenašli <SourceLink id={worthington}>(Worthington a kol. 2021, abstrakt a oddíly 4 a 5)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="mereni" height={340}
          alt="Rekonstrukce dává 17,8 Sv v letech 1982–1992, 17,4 Sv v letech 1993–2003 a 15,9 Sv v letech 2004–2014. Měření RAPID ukazuje 18,8 Sv do roku 2008, 15,9 Sv do roku 2012 a 16,3 Sv do roku 2017. Průměr let 2005–2021 je 16,7 Sv.">
          Síla AMOC na 26° severní šířky v sverdrupech. Přerušované úsečky jsou jedenáctileté průměry rekonstrukce,
          šedé pásy její nejistotu, podle autorů asi 2,5 Sv na obě strany. Plné úsečky jsou průměry přímého měření RAPID za tři
          období. Svislice vpravo ukazuje průměr měření za roky 2005–2021 a kolísání ročních hodnot o jednu
          směrodatnou odchylku. Graf ukazuje jen měření a rekonstrukci, žádný výpočet klimatického modelu.
          <FigureSource>
            Graf Klimatologie.eu podle prací <SourceLink id={worthington}>Worthington a kol. (2021)</SourceLink>, <SourceLink id={smeed}>Smeed
          a kol. (2018)</SourceLink> a <SourceLink id={bonan}>Bonan a kol. (2025)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Druhá rekonstrukce vychází z tepla, které oceán odevzdává ovzduší. Ve 24 klimatických modelech autoři
          ověřili, že tok tepla přes hladinu mezi 26,5° a 50° severní šířky sleduje desetileté změny cirkulace.
          Stejný vztah pak použili na reanalýzy, tedy výpočty, které spojují meteorologická měření s modelem
          atmosféry. Desetiletý průměr síly AMOC podle nich mezi lety 1963 a 2017
          nezeslábl <SourceLink id={terhaar}>(Terhaar a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Odhady z teploty mořské hladiny vycházejí jinak a dlouhodobý pokles ukazují. Autoři první rekonstrukce
          výslovně uvádějí, že se s nimi neshodují. Mezivládní panel pro změnu klimatu (IPCC) proto ve svém
          hodnocení z roku 2021 přisoudil rekonstruovaným i modelovaným změnám AMOC ve 20. století nízkou
          spolehlivost. Pro projekci z toho plyne, že ji nelze opřít o měřený dlouhodobý trend. Pevné je jen
          měřítko, tedy dnešní síla kolem 17 Sv <SourceLink id={worthington}>(Worthington a kol. 2021, abstrakt)</SourceLink> <SourceLink id={ipcc}>(IPCC 2021, kapitola 9, shrnutí, s. 1214)</SourceLink>.
        </p>

        <h2 id="co-ridi">Proudění slábne, protože voda na severu méně houstne a hůř klesá</h2>
        <p>
          Okruh pohání klesání husté vody na severu. Hustotu vody zvyšuje nízká teplota a vysoká slanost. Teplejší
          ovzduší ochlazuje hladinu méně a více srážek nebo tající led přidávají sladkou vodu. Obojí dělá povrchovou
          vodu lehčí, takže hůř klesá. Síla cirkulace přitom podle fyzikálního vztahu závisí na rozdílu hustoty mezi
          jihem a severem a na hloubce, do které okruh sahá <SourceLink id={gregory}>(Gregory a kol. 2005, oddíly 1 a 5)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Že oteplení cirkulaci oslabuje, ukázalo už starší srovnání jedenácti modelů. Koncentrace CO₂ v nich rostla
          o 1 % ročně, až se za 140 let zčtyřnásobila. Cirkulace slábla ve všech modelech, a to o 10 až 50 %
          své původní síly. Slábla postupně a v žádném modelu se náhle nezhroutila <SourceLink id={gregory}>(Gregory a kol. 2005, oddíly 2 a 4)</SourceLink>.
        </p>
        <p>
          Hlavní příčinou bylo ve všech modelech teplo, nikoli sladká voda. Autoři to zjistili doplňkovými pokusy.
          V jednom nechali působit jen změnu toku tepla přes hladinu, ve druhém jen změnu toku sladké vody.
          Stejná studie si všimla, že modely se silnější výchozí cirkulací slábly víc. Korelace mezi výchozí silou
          a zeslabením činila 0,74 <SourceLink id={gregory}>(Gregory a kol. 2005, oddíly 2, 4 a 5)</SourceLink>.
        </p>
        <p>
          Novější rozbor osmnácti modelů tento vztah vysvětluje stavbou oceánu. Modely se silnějším dnešním
          prouděním mají méně stabilně navrstvený severní Atlantik. Změny tepla a sladké vody u hladiny v nich proto
          pronikají hlouběji, okruh se víc změlčí a víc zeslábne. Rozdíly mezi projekcemi podle autorů vznikají
          hlavně tím, jak moc se okruh změlčí <SourceLink id={bonan}>(Bonan a kol. 2025, abstrakt a oddíl Results)</SourceLink>. Jiná
          studie stejný vztah připisuje mořskému ledu. Kde je proudění slabé, sahá led dál na jih, při oteplení víc
          ustoupí a odkrytá hladina pak ztrácí víc tepla. To slábnutí brzdí <SourceLink id={levermann}>(Levermann a kol. 2007, abstrakt a oddíly 4 a 6)</SourceLink>. Obě vysvětlení vedou k témuž závěru: dnešní síla proudění
          prozrazuje, jak citlivě model reaguje na oteplení <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4)</SourceLink>.
        </p>
        <p>
          Slábnoucí proudění se může samo posilovat. Okruh přivádí na sever slanou vodu z tropů. Když zeslábne,
          přinese jí méně, voda u hladiny se osladí a klesá ještě hůř. V modelech CMIP6 bylo právě toto oslazení
          hlavní příčinou zániku hlubokého zimního promíchávání v severním Atlantiku. Proces ale podle autorů
          nejspíš spouští oteplení hladiny. Kvůli této zpětné vazbě se vědci ptají, zda proudění může překročit bod
          zvratu, za kterým by se samo neobnovilo <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, abstrakt a oddíl 3.2)</SourceLink>. Obecně,
          jak proudění v oceánu přenáší teplo, vysvětluje oddíl <a className="text-link" href="/mechanismy/pohlcovani-a-presun-tepla-oceanem/#prenos-proudenim">o přenosu
          tepla prouděním</a>. Samostatný článek o mechanismu slábnutí AMOC web zatím nemá.
        </p>

        <h2 id="vypocet">Modely počítají sílu jako největší součet přenosu na sever a měření jejich výsledek zužuje</h2>
        <p>
          Klimatický model rozdělí oceán na trojrozměrnou síť buněk a v každé počítá rychlost proudu. Pro sílu
          cirkulace se na zvolené zeměpisné šířce sečte, kolik vody teče na sever napříč celým Atlantikem, a to
          postupně od hladiny do hloubky. Součet nejprve roste, protože nahoře převažuje proudění na sever.
          V hloubce, kde se voda vrací na jih, začne klesat. Největší hodnota součtu je síla AMOC a odpovídá
          veličině, kterou měří pole RAPID <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 2.1)</SourceLink>.
        </p>
        <Figure id="schema-vypoctu" file="vypocet" height={390}
          alt="Součet přenosu na sever roste od hladiny do maxima 17,4 Sv v hloubce 1,03 km podle měření a 17,7 Sv v hloubce 0,84 km v průměru modelů. Nulou prochází v 4,40 km podle měření a v 3,12 km v modelech.">
          Schéma svislého průběhu součtu přenosu na sever na 26° severní šířky. Vodorovná osa je součet od hladiny
          k dané hloubce v sverdrupech, svislá osa hloubka. Plné body označují maximum, tedy sílu AMOC, prázdné body
          hloubku, kde se vracející hluboká voda vyrovná přítoku. Plná čára patří měření RAPID, přerušovaná průměru
          27 modelů CMIP6. Polohy bodů jsou převzaté ze studie, tvar čar mezi nimi je schematický.
          <FigureSource>
            Graf Klimatologie.eu
          podle práce <SourceLink id={weijer}>Weijer a kol. (2020), oddíl 3.1</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Schéma ukazuje, že shoda v síle neznamená shodu ve stavbě proudění. Průměr modelů dosahuje maxima
          v hloubce 0,84 km, měření v 1,03 km. Hluboká voda vracející se na jih končí v modelech už ve 3,12 km,
          v měření až ve 4,40 km. Okruh hluboké vody je tedy v modelech příliš mělký <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 3.1 a 4)</SourceLink>.
        </p>
        <p>
          Zadáním výpočtu je scénář, tedy předpokládaný vývoj emisí skleníkových plynů, znečištění ovzduší
          a využití půdy. Článek používá čtyři scénáře: nízké emise (SSP1-2.6), střední emise (SSP2-4.5), vysoké
          emise (SSP3-7.0) a velmi vysoké emise (SSP5-8.5). Scénář je předpoklad, nikoli odhad pravděpodobného
          vývoje, a žádná z citovaných prací scénářům pravděpodobnost nepřisuzuje. Podrobněji je představuje
          oddíl <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">o pěti scénářích</a> v projekci
          globálního oteplení.
        </p>
        <p>
          Nástrojem jsou modely z mezinárodního porovnání klimatických modelů CMIP6. Všechny modely dostaly pro daný scénář stejné
          koncentrace plynů a stejné znečištění ovzduší, proudění v oceánu ale každý počítá sám. Studie, o kterou
          se opírá hlavní odpověď, prošla 27 modelů. Historický výpočet let 1850–2014 vychází ze skutečného vývoje
          ovzduší, scénáře pokračují od roku 2015. Výsledky scénářů poskytlo 18 modelů <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 2.1 a tab. 1)</SourceLink>.
        </p>
        <p>
          Ze surového výstupu vzniká číslo ve dvou krocích. Nejprve se v každém modelu spočítá průměrná síla za
          roky 2091–2100 a odečte se od průměru téhož modelu za období RAPID. Rozdíl je zeslabení v daném modelu.
          Modely ale začínají z různé výchozí síly, a proto jejich zeslabení nelze jen zprůměrovat <SourceLink id={weijer}>(Weijer a kol. 2020, popisek obr. 2)</SourceLink>.
        </p>
        <p>
          Druhý krok proto využívá vztah popsaný v předchozím oddíle. Autoři modely rozdělili shlukovou analýzou.
          Ve většinové skupině, kterou tvořily tři čtvrtiny z 16 modelů s potřebnými výpočty, platí přímka: čím
          silnější proudění model počítá pro dnešek, tím víc do konce století zeslábne. Do přímky pak autoři dosadili
          naměřenou sílu a odečetli, jaké zeslabení jí odpovídá. Takovému postupu se říká vynořující se omezení
          (emergent constraint) <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 3.2 a 4, obr. 2)</SourceLink>.
        </p>
        <p>
          Jako příklad poslouží model, který pro dnešek počítá sílu výrazně nad naměřenou hodnotou. Leží na
          přímce vpravo a podle vztahu by měl zeslábnout víc, než odpovídá skutečnému oceánu. Zúžení takový
          výsledek nepřevezme, ale použije hodnotu přímky v místě měření. Rozpětí kolem ní je 95% předpovědní
          interval. Říká, kam by se vešel výsledek dalšího modelu, který se vztahem řídí, a nezahrnuje modely mimo
          většinovou skupinu <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4 a popisek obr. 2)</SourceLink>.
        </p>

        <h2 id="co-vychazi">Do let 2091–2100 vychází zeslabení o třetinu až necelou polovinu</h2>
        <p>
          Při nízkých emisích vychází zeslabení mezi lety 2005–2014 a 2091–2100 o 6 Sv, tedy o 34 %. Předpovědní
          interval sahá od 2,5 do 9 Sv. I při rychlém snižování emisí by tedy proudění podle tohoto výpočtu ztratilo
          asi třetinu síly <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4)</SourceLink>.
        </p>
        <p>
          Při velmi vysokých emisích vychází zeslabení o 8 Sv, tedy o 45 %, s intervalem od 6 do 11 Sv. Rozdíl mezi
          oběma scénáři je menší než rozpětí každého z nich. Graf ukazuje sílu, která by po odečtení zeslabení od
          dnešního měření zbyla <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4)</SourceLink>.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={300}
          alt="Měření RAPID dávají 17,4 Sv v letech 2005–2014. Projekce pro roky 2091–2100 vychází na 11,4 Sv při nízkých emisích s rozpětím 8,4 až 14,9 Sv a na 9,4 Sv při velmi vysokých emisích s rozpětím 6,4 až 11,4 Sv. Svislá přerušovaná čára označuje hranici zhroucení 6 Sv.">
          Síla AMOC na 26° severní šířky v sverdrupech. Kruh je průměr měření RAPID za roky 2005–2014 se směrodatnou
          chybou. Kosočtverce jsou projekce pro roky 2091–2100, úsečky 95% předpovědní interval zúženého odhadu
          z většinové skupiny modelů. Projekci jsme vynesli jako naměřený průměr zmenšený o zeslabení, které
          studie spočítala. Svislá přerušovaná čára je hranice 6 Sv, pod kterou studie o zhroucení považují proudění
          za zhroucené.
          <FigureSource>
            Graf Klimatologie.eu podle prací <SourceLink id={weijer}>Weijer a kol. (2020)</SourceLink> a <SourceLink id={baker}>Baker
          a kol. (2025)</SourceLink>, obě CC BY 4.0.
          </FigureSource>
        </Figure>
        <ValuesTable />
        <p>
          Ani horní okraj intervalu při velmi vysokých emisích nedosahuje hranice zhroucení. Proudění by tedy podle
          tohoto výpočtu do konce století výrazně zesláblo, ale nezastavilo se. Menší skupina modelů, která přímce
          neodpovídá, dává mírnější zeslabení, nejvýše o 5 Sv (28 %). Výsledek tak závisí i na tom, kterým modelům
          věříme víc <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4)</SourceLink>.
        </p>
        <p>
          V čase se scénáře rozcházejí pozdě. Ve všech modelech slábne proudění stejně rychle bez ohledu na scénář
          nejméně do roku 2060 a teprve potom se v několika modelech průběh rozdělí. Autoři to označují za
          překvapivé a předběžně to spojují s množstvím CO₂ vypuštěným v prvních desetiletích, které se mezi
          scénáři liší málo. Volba emisí se proto projeví hlavně ve druhé polovině století a po roce
          2100 <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Bez zúžení podle měření dává průměr modelů zeslabení vůči letům 1850–2014. Pro nízké emise vychází 24 %
          a pro velmi vysoké 39 %. Tato čísla se počítají vůči jinému období než zúžený odhad, a proto je uvádí jen
          srovnávací tabulka v oddíle o rozdílech mezi studiemi <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4)</SourceLink>.
        </p>
        <p>
          Souhrnné hodnocení IPCC z roku 2021 označilo pokles AMOC v 21. století za velmi pravděpodobný při všech
          scénářích. Kvantitativním projekcím poklesu však přisoudilo nízkou spolehlivost, protože se rekonstrukce
          a modely neshodují ve vývoji ve 20. století a modelům i měřením chybějí důležité procesy. Konkrétní čísla tohoto oddílu je proto třeba číst jako nejlepší dostupný
          odhad, nikoli jako přesnou předpověď <SourceLink id={ipcc}>(IPCC 2021, kapitola 9, shrnutí, s. 1214)</SourceLink>.
        </p>

        <h2 id="po-roce-2100">Po roce 2100 se proudění při velmi vysokých emisích v prodloužených výpočtech zastavuje</h2>
        <p>
          Zhroucením nebo zastavením se rozumí stav, kdy v severním Atlantiku přestane vznikat hluboká voda
          a síla proudění klesne pod zhruba 6 Sv. Jedna ze studií zastavení definuje dvěma podmínkami: čistý přenos
          na sever pod promíchanou vrstvou u hladiny klesne pod 2,5 Sv a hodnota v hloubce dřívějšího maxima pod
          6 Sv. Přenos tepla na sever by pak na 26° severní šířky klesl na 20 až 40 % dnešní
          hodnoty <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, abstrakt a oddíl 3)</SourceLink> <SourceLink id={baker}>(Baker a kol. 2025, oddíl o budoucím vývoji)</SourceLink>.
        </p>
        <p>
          Několik modelových skupin prodloužilo výpočty CMIP6 do let 2300 až 2500. Při velmi vysokých emisích se
          proudění zastavilo ve všech devíti takto prodloužených modelech. Ke všem zastavením došlo až po roce 2100
          a při pomalu rostoucím působení trvalo samotné zastavení 50 až 100 let <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, oddíly 2, 3 a 4)</SourceLink>.
        </p>
        <p>
          Při nižších emisích bylo zastavení vzácnější. Při nízkých emisích nastalo ve dvou z devíti prodloužených
          běhů. Střední emise prodloužily jen dva modely: v jednom se proudění zastavilo ve dvou ze čtrnácti běhů,
          ve druhém v žádném z pěti <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, oddíl 3)</SourceLink>.
        </p>
        <Figure id="graf-po-roce-2100" file="po-roce-2100" height={250}
          alt="Při velmi vysokých emisích se AMOC do roku 2300 zastavila v 9 z 9 prodloužených běhů, při nízkých emisích ve 2 z 9. Při středních emisích ve 2 ze 14 běhů modelu GISS-E2-1-G a v 0 z 5 běhů GISS-E2-2-G.">
          Každý čtvereček je jeden prodloužený výpočet CMIP6. Plný čtvereček znamená, že se v něm AMOC do roku 2300
          zastavila podle definice uvedené v textu, prázdný, že proudění pokračuje. Barvy odpovídají scénářům.
          Graf ukazuje počty výpočtů, nikoli pravděpodobnost, protože prodloužení zvolily jednotlivé týmy
          a modelů je málo.
          <FigureSource>
            Graf Klimatologie.eu podle práce <SourceLink id={drijfhout}>Drijfhout a kol. (2025)</SourceLink>, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Zastavení vždy předcházel zánik hlubokého zimního promíchávání v Labradorském a Irmingerově moři
          a v mořích mezi Grónskem a Norskem. Při velmi vysokých emisích k němu docházelo kolem poloviny tohoto
          století, v průměru asi 30 let před poklesem samotné cirkulace. V měřeních hloubka promíchávání za
          posledních pět až deset let ve všech těchto oblastech klesá. Autoři uvádějí, že může jít o pouhé
          kolísání <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, abstrakt a oddíly 3 a 3.2)</SourceLink>.
        </p>

        <h3 id="pokusy-se-sladkou-vodou">Pokusy s přidanou sladkou vodou ukazují, kdy se proudění samo neobnoví</h3>
        <p>
          Stabilitu proudění vědci zkoumají tak, že do severního Atlantiku v modelu uměle přidávají sladkou vodu.
          Ve společném pokusu osmi modelů CMIP6 přitékalo 0,3 Sv sladké vody severně od 50° severní šířky po dobu
          nejméně 50 let. Autoři sami toto množství označují za nerealisticky velké a výsledky nepovažují za
          scénáře budoucnosti <SourceLink id={jackson}>(Jackson a kol. 2023, oddíly 2.1 a 3.1, závěry)</SourceLink>.
        </p>
        <p>
          Cirkulace zeslábla ve všech modelech. Po zastavení přítoku se v polovině modelů obnovila a ve druhé
          polovině zůstala slabá. Neobnovila se tam, kde předtím na 45° severní šířky klesla pod 5 Sv. O návratu
          tedy rozhodoval stav, do kterého se proudění dostalo <SourceLink id={jackson}>(Jackson a kol. 2023, abstrakt a oddíly 4.1 a 4.2)</SourceLink>.
        </p>
        <p>
          Jiný pokus přidával sladkou vodu velmi pomalu, aby bylo vidět, kdy proudění překročí bod zvratu. Model
          CESM v něm běžel bez globálního oteplení. Kolem 1758. roku simulace proudění náhle ztratilo stabilitu
          a během sta let kleslo z asi 10 Sv na 2 Sv <SourceLink id={westen}>(van Westen a kol. 2024, oddíly Results a Materials and Methods)</SourceLink>.
        </p>
        <p>
          Ke zvratu bylo třeba přítoku asi 0,6 Sv, což je podle autorů zhruba osmdesátkrát víc, než dnes odtéká
          z tajícího Grónska. Zároveň upozorňují, že model má chyby ve srážkách, hlavně nad Indickým oceánem.
          Kvůli nim nastává zvrat až při velkém přítoku a skutečný oceán může být bodu zvratu
          blíž <SourceLink id={westen}>(van Westen a kol. 2024, oddíl Discussion)</SourceLink>.
        </p>
        <p>
          Opačným směrem ukazuje rozbor 34 modelů CMIP6 po náhlém zčtyřnásobení CO₂. Po 90 letech byla cirkulace
          o 20 až 81 % slabší, v průměru o 54 %, ale v žádném modelu se nezhroutila. Udržuje ji vítr nad Jižním
          oceánem, který vytahuje hlubokou vodu k hladině. Stejné množství vody musí jinde znovu klesnout. Klesání
          by mohla převzít cirkulace v Tichém oceánu, ta je ale v modelech příliš slabá <SourceLink id={baker}>(Baker a kol. 2025, abstrakt a oddíl Results)</SourceLink>.
        </p>
        <p>
          Autoři z toho vyvozují, že zhroucení v tomto století je nepravděpodobné. Dodávají ale, že pokud modely
          podceňují vznik cirkulace v Tichém oceánu, podceňují i riziko zhroucení. Část rozboru navíc stojí jen na
          sedmi modelech, které spočítaly i pokus s přidanou sladkou vodou <SourceLink id={baker}>(Baker a kol. 2025, abstrakt, oddíl o budoucím vývoji a Methods)</SourceLink>.
        </p>

        <h3 id="varovne-signaly">Odhady roku zvratu z teploty hladiny se rozcházejí o staletí</h3>
        <p>
          Systém, který se blíží bodu zvratu, se po náhodném vychýlení vrací do původního stavu pomaleji. Jedna
          studie tyto znaky hledala v teplotě hladiny subpolárního Atlantiku v letech 1870–2020, kterou použila jako
          nepřímý ukazatel síly proudění. Od ní odečetla dvojnásobek změny průměrné teploty hladiny celé Země. Ze
          statistického modelu vyšel zvrat v roce 2065 s 95% intervalem spolehlivosti 2037–2109. Jde o opravená čísla.
          V roce 2025 autoři oznámili chybu ve výpočetním kódu, kvůli které původně uváděli rok 2057 <SourceLink id={ditlevsen}>(Ditlevsen a Ditlevsen 2023, opravené znění z roku 2025, oddíl Results)</SourceLink>.
        </p>
        <p>
          Výsledek platí za předpokladů, které autoři sami vyjmenovávají. Ukazatel má věrně sledovat proudění,
          podmínky se mají měnit rovnoměrně a zvolený statistický model má být přibližně správný. Při odečtení
          jednonásobku globální změny místo dvojnásobku se zvrat posune asi o 58 let
          později <SourceLink id={ditlevsen}>(Ditlevsen a Ditlevsen 2023, opravené znění, oddíly Discussion a Methods, tab. 1)</SourceLink>.
        </p>
        <p>
          Rozbor z roku 2024 prověřil tutéž metodu ještě v původním znění před opravou. Došel k závěru, že nejistoty
          jsou na spolehlivý odhad roku zvratu příliš velké. S různými soubory teploty hladiny vycházel zvrat od 2000. let až po 3000. léta. Při započtení
          nejistoty měření sahalo rozpětí od roku 2050 až po stav, kdy zvrat vůbec nenastane. Samotná volba
          ukazatele posunula odhad o 70 let <SourceLink id={benYami}>(Ben-Yami a kol. 2024, oddíly Results a Discussion)</SourceLink>.
        </p>
        <Figure id="graf-cas-zvratu" file="cas-zvratu" height={250}
          alt="Ditlevsen a Ditlevsen 2023 odhadli po opravě z roku 2025 zvrat na rok 2065 s rozpětím 2037 až 2109. Při zahrnutí nejistoty měření vychází od roku 2050 až po žádný zvrat a s různými soubory teploty hladiny od 2000. let po 3000. léta.">
          Statistické odhady roku zvratu AMOC z teploty hladiny. Kosočtverec a úsečka nahoře jsou odhad
          po opravě z roku 2025 s 95% intervalem spolehlivosti. Šedé úsečky ukazují, jak se výpočet mění při zahrnutí
          nejistoty měření a při použití různých souborů teploty hladiny. Vznikly metodou ve znění před opravou. Šipka znamená, že rozpětí sahá až ke stavu bez
          zvratu.
          <FigureSource>
            Graf Klimatologie.eu podle prací <SourceLink id={ditlevsen}>Ditlevsen a Ditlevsen (2023)</SourceLink>, CC BY 4.0,
          a <SourceLink id={benYami}>Ben-Yami a kol. (2024)</SourceLink>, CC BY-NC 4.0.
          </FigureSource>
        </Figure>
        <p>
          Kritika míří na přesné určení roku, nikoli na samotné znaky blížící se nestability, které jsou podle
          autorů vůči nejistotám mnohem odolnější. Jiný navržený ukazatel sleduje, kolik sladké vody proudění
          přenáší přes jižní okraj Atlantiku. V modelu CESM dosáhl minima asi 25 let před zvratem, s rozpětím 9 až
          41 let. Reanalýzy ukazují změnu stejným směrem, jejich záznam je ale příliš krátký, aby z něj šlo určit
          vzdálenost od bodu zvratu <SourceLink id={benYami}>(Ben-Yami a kol. 2024, oddíl Discussion)</SourceLink> <SourceLink id={westen}>(van Westen a kol. 2024, oddíly Results a Discussion)</SourceLink>.
        </p>

        <h2 id="cesko">Projekce pro Česko chybí, slabší proudění by v Evropě oteplení spíše tlumilo</h2>
        <p>
          Původní práci, která by počítala vliv slábnoucí AMOC na teplotu nebo srážky v Česku či ve střední
          Evropě, se nám nepodařilo dohledat v otevřeně dostupné podobě. Pro naše území proto lze uvést jen to, co
          plyne z evropských a celosvětových rozborů. Dosavadní oteplení Evropy a jeho projekce popisuje
          samostatná <a className="text-link" href="/projekce/otepleni-evropy/">projekce oteplení Evropy</a>.
        </p>
        <p>
          Jeden takový rozbor rozdělil 30 modelů po náhlém zčtyřnásobení CO₂ podle toho, jak výrazně v nich slábne
          AMOC. V deseti modelech s největším zeslabením klesla cirkulace v průměru o 11,3 Sv (54 %), v deseti
          s nejmenším o 4,8 Sv (29 %) <SourceLink id={bellomo}>(Bellomo a kol. 2021, tab. 1)</SourceLink>.
        </p>
        <p>
          Hladina subpolárního severního Atlantiku mezi 50° a 70° severní šířky se v první skupině oteplila o 0,41 °C
          na každý stupeň globálního oteplení, ve druhé o 1,32 °C. Silnější zeslabení tedy oteplování této oblasti
          brzdí, ale v průměru skupiny ho nezvrátí. Podle autorů slábnoucí proudění ochlazuje spíše Evropu než
          Severní Ameriku a posouvá tropický srážkový pás k jihu. Číslo pro střední Evropu studie
          neuvádí <SourceLink id={bellomo}>(Bellomo a kol. 2021, tab. 1 a oddíl Results)</SourceLink>.
        </p>
        <p>
          Jde o rozdíl mezi skupinami modelů v krajním pokusu, nikoli o projekci pro určitý scénář. Z rozboru plyne,
          že chování AMOC je jedním ze zdrojů rozdílů mezi regionálními projekcemi pro Evropu. Modely, v nichž
          proudění slábne víc, dávají v okolí severního Atlantiku menší oteplení <SourceLink id={bellomo}>(Bellomo a kol. 2021, abstrakt a oddíl Discussion)</SourceLink>.
        </p>
        <p>
          Zhroucení by mělo podstatně větší následky. V modelu CESM se během něj severozápadní Evropa ochlazovala
          o více než 1 °C za desetiletí a únorová teplota v norském Bergenu asi o 3,5 °C za desetiletí. U některých
          pobřeží stoupla hladina moře jen kvůli změně proudění o více než 70 cm. Jde o jeden model v pokusu bez
          globálního oteplení <SourceLink id={westen}>(van Westen a kol. 2024, oddíl Results a obr. 3)</SourceLink>. Při vysokých emisích
          může oteplení skleníkovými plyny takové ochlazení i převážit <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, oddíl 4)</SourceLink>.
        </p>

        <h2 id="srovnani-s-merenim">Průměr modelů odpovídá měřené síle, jednotlivé modely i stavba proudění se ale liší</h2>
        <p>
          Nejdůležitější zkouškou pro zúžený odhad je to, zda modely správně zachycují dnešní sílu proudění. Za roky
          2005–2014 dává průměr modelů CMIP6 17,7 ± 0,8 Sv a měření RAPID 17,4 ± 0,4 Sv. Znak ± tu znamená
          směrodatnou chybu průměru a rozdíl obou hodnot je menší než ona. Jednotlivé modely však dávají od 9,6 do 23,0 Sv <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 2.2 a 3.1)</SourceLink>.
        </p>
        <Figure id="graf-srovnani-s-merenim" file="srovnani-s-merenim" height={290}
          alt="Na 26° severní šířky dává měření RAPID 17,4 Sv a průměr modelů 17,7 Sv, jednotlivé modely 9,6 až 23,0 Sv. Na 34° jižní šířky dává měření SAMBA 14,6 Sv a průměr modelů 16,8 Sv.">
          Síla AMOC v sverdrupech podle měření (kruhy) a v průměru 27 modelů CMIP6 (kosočtverce) za roky 2005–2014.
          Úsečky jsou směrodatné chyby průměrů, přerušovaná čára rozsah jednotlivých modelů na 26° severní šířky.
          Měření SAMBA na 34° jižní šířky pokrývá roky 2009–2017 s přestávkou a autoři ho považují za méně
          spolehlivé, protože se zčásti opírá o model.
          <FigureSource>
            Graf Klimatologie.eu podle práce <SourceLink id={weijer}>Weijer
          a kol. (2020)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Na jižním okraji Atlantiku vychází obraz hůř. Měření SAMBA na 34° jižní šířky dává 14,6 Sv, průměr modelů
          16,8 Sv. Modely jsou tam tedy asi o 2 Sv silnější než měření, i když měření na této šířce je podle autorů
          nejméně spolehlivou složkou srovnání <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 2.2, 3.1 a 4)</SourceLink>.
        </p>
        <p>
          Hůř než síla sedí vývoj v čase. V průměru modelů proudění ve 20. století sílí až do 80. let a pak rychle
          slábne. Za celé období 1850–2014 je trend průměru modelů prakticky nulový. Vrchol v 80. letech podle
          autorů neodpovídá starší generaci modelů CMIP5 ani nepřímým rekonstrukcím. Rekonstrukce z lodních měření
          a z toků tepla pokles od 60. ani od 80. let neukazují <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 3.2 a 4)</SourceLink> <SourceLink id={worthington}>(Worthington a kol. 2021, abstrakt)</SourceLink> <SourceLink id={terhaar}>(Terhaar a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Přímou zkoušku starších projekcí proti pozdějšímu vývoji měření zatím neumožňují. Modely předpokládaly
          pomalý pokles, kdežto měřený pokles v letech 2007–2011 byl řádově rychlejší a autoři ho připisují hlavně
          kolísání. Na dlouhodobý trend je záznam RAPID podle nich stále příliš krátký. Zúžený odhad proto
          nestojí na měřeném trendu, ale na průměrné síle, kterou měření určují spolehlivě <SourceLink id={smeed}>(Smeed a kol. 2018, oddíl 1)</SourceLink>.
        </p>
        <p>
          Pro hlavní odpověď z toho plynou dvě věci. Průměrná síla je změřená dost přesně, aby mohla rozpětí modelů
          zúžit. Modely ale mají příliš mělký okruh hluboké vody a podle několika prací i chybu v přenosu sladké
          vody, která je dělá stabilnějšími, než je skutečný oceán. Autoři těchto prací uvádějí, že taková chyba by
          posunula skutečné riziko silnějšího zeslabení a zhroucení spíše nahoru <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4)</SourceLink> <SourceLink id={westen}>(van Westen a kol. 2024, oddíl Discussion)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2025, oddíl Discussion)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Druhé zúžení dává menší zeslabení, protože vychází z jiné veličiny a jiného období</h2>
        <p>
          Hlavní výsledek má oporu v druhé práci, která rozpětí modelů zužuje jiným postupem. Prošla 18 modelů CMIP6
          pro nízké, střední a velmi vysoké emise a zeslabení počítá mezi lety 1981–2010 a 2071–2100. Bez zúžení
          dávají modely zeslabení 8 ± 3 Sv. Znak ± zde a v následujícím odstavci znamená jednu směrodatnou odchylku. Rozsah jednotlivých modelů
          ukazuje graf <SourceLink id={bonan}>(Bonan a kol. 2025, oddíly Results a Methods)</SourceLink>.
        </p>
        <p>
          Zúžení stojí na fyzikálním vztahu mezi navrstvením severního Atlantiku a tím, jak hluboko okruh sahá.
          Jako měření slouží hlavně odhad stavu oceánu ECCO, který spojuje měření s modelem oceánu. Po zúžení
          vychází zeslabení 4 ± 1,5 Sv. S měřením RAPID místo ECCO vychází 5 ± 2 Sv. Autoři výsledek shrnují jako
          zeslabení o 3 až 6 Sv bez ohledu na scénář <SourceLink id={bonan}>(Bonan a kol. 2025, abstrakt a oddíl Results)</SourceLink>.
        </p>
        <Figure id="graf-studie" file="zuzeni" height={250}
          alt="Podle Bonana a kol. dávají modely bez zúžení zeslabení 8 plus minus 3 Sv, jednotlivé modely 2 až 15 Sv. Po zúžení podle ECCO vychází 4 plus minus 1,5 Sv, podle RAPID 5 plus minus 2 Sv.">
          Zeslabení AMOC mezi lety 1981–2010 a 2071–2100 v sverdrupech podle druhé studie, pro všechny tři scénáře
          dohromady. Úsečky jsou jedna směrodatná odchylka, přerušovaná čára rozsah 18 jednotlivých modelů.
          Veličina je největší hodnota překlápěcí funkce severně od 30° jižní šířky, nikoli hodnota na 26° severní
          šířky, a proto graf nesrovnáváme s hlavním výsledkem.
          <FigureSource>
            Graf Klimatologie.eu podle práce <SourceLink id={bonan}>Bonan
          a kol. (2025)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Obě práce se shodují ve směru i v tom, že zúžení podle měření vylučuje modely s největším zeslabením. Liší
          se ve čtyřech věcech. Druhá studie měří sílu jako maximum v celém Atlantiku, které v modelech leží mezi
          30° a 45° severní šířky. Počítá s jinými obdobími. Opírá se hlavně o ECCO, který dává o 1,5 Sv slabší
          proudění než RAPID. A rozdíl mezi scénáři v ní mizí, protože změlčení okruhu je v každém modelu podobné při
          všech emisích <SourceLink id={bonan}>(Bonan a kol. 2025, oddíly Results a Methods)</SourceLink>.
        </p>
        <p>
          Shoda obou prací má menší váhu, než by měly dva zcela nezávislé postupy. Obě používají modely stejné
          generace a obě stojí na myšlence, že dnešní síla nebo stavba proudění prozrazuje jeho budoucí zeslabení.
          Nezávislý postup bez klimatických modelů zatím neexistuje. Výsledky se proto nedají vynést do jednoho grafu
          a stojí vedle sebe ve srovnávací tabulce. Pro odpověď článku z rozdílu plyne, že zeslabení do konce století
          leží spíše mezi 3 a 9 Sv než u jediné hodnoty.
        </p>
        <StudyTable />
        <p>
          Ostřeji se studie rozcházejí v otázce zhroucení. Rozbor 34 modelů po náhlém zvýšení CO₂ zhroucení do 90 let
          nenašel, prodloužené projekce ho po roce 2100 při velmi vysokých emisích ukazují ve všech případech
          a statistický odhad z teploty hladiny klade zvrat k roku 2065 s intervalem až za rok 2100. Liší se časovým horizontem, zadáním
          i tím, zda vycházejí z modelů s jejich známými chybami, nebo z nepřímého ukazatele v měření <SourceLink id={baker}>(Baker a kol. 2025, abstrakt)</SourceLink> <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, abstrakt)</SourceLink> <SourceLink id={ditlevsen}>(Ditlevsen a Ditlevsen 2023, opravené znění, oddíl Results)</SourceLink>.
        </p>
        <p>
          IPCC v roce 2021 uvedl se střední spolehlivostí, že pokles před rokem 2100 nepřejde v náhlé zhroucení.
          Autoři prodloužených projekcí navrhují toto hodnocení v příští zprávě přehodnotit. Spor by rozhodla delší
          měření hlubokého promíchávání a přenosu sladké vody přes jižní okraj Atlantiku a lepší pozorování
          cirkulace v Jižním a Tichém oceánu. Pro odpověď článku z něj plyne, že zhroucení do roku 2100 je podle
          většiny modelových prací nepravděpodobné, po roce 2100 však při vysokých emisích reálné <SourceLink id={ipcc}>(IPCC 2021, kapitola 9, shrnutí, s. 1214)</SourceLink> <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, oddíl Conclusions)</SourceLink> <SourceLink id={baker}>(Baker a kol. 2025, oddíl o budoucím vývoji)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Největší nejistotu představují rozdíly mezi modely, nikoli volba emisí. Do roku 2060 se scénáře téměř
          neliší a i na konci století je rozdíl mezi nimi menší než rozpětí každého z nich. Zúžení podle měření
          rozpětí zmenšuje, závisí ale na výběru modelů a na tom, zda je vztah mezi dnešní silou a budoucím
          zeslabením skutečný. Modely neobsahují tání ledovců Grónska a mají chyby v přenosu sladké vody. Obojí by
          podle autorů mohlo zeslabení i riziko zhroucení zvětšit.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Krátká měření.</strong> Pole RAPID měří teprve od roku 2004. Pokles po roce 2008 je statisticky
            významný, ale autoři nevylučují, že jde o kolísání trvající desetiletí. Starší vývoj známe jen nepřímo
            a rekonstrukce se rozcházejí podle toho, zda vycházejí z hustoty vody, toku tepla, nebo teploty
            hladiny <SourceLink id={smeed}>(Smeed a kol. 2018, oddíly 1 a 3)</SourceLink> <SourceLink id={worthington}>(Worthington a kol. 2021, oddíl 5)</SourceLink>.
          </p>
          <p>
            <strong>Výběr modelů při zúžení.</strong> Přímka platí jen pro většinovou skupinu, kterou autoři určili
            shlukovou analýzou. Menší skupina dává zeslabení nejvýše 5 Sv. Předpovědní interval vyjadřuje rozptyl
            kolem přímky, nikoli celou nejistotu modelů. Druhá studie s jiným postupem dává menší zeslabení
            a předpokládá, že modely obsahují všechny děje, které vztah mezi dneškem a budoucností
            řídí <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 3.2 a 4)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2025, oddíl Discussion)</SourceLink>.
          </p>
          <p>
            <strong>Stavba modelů.</strong> Okruh hluboké vody je v modelech příliš mělký a většina modelů má oceán
            v rozlišení asi jednoho stupně. Jemnější děje proto počítají jen přibližně. Model CESM v pokusu
            s pomalým přítokem sladké vody přenáší přes jižní okraj Atlantiku sladkou vodu jiným směrem, než ukazují
            měření, a může být stabilnější než skutečný oceán <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 4)</SourceLink> <SourceLink id={westen}>(van Westen a kol. 2024, oddíl Discussion)</SourceLink>.
          </p>
          <p>
            <strong>Sladká voda z Grónska.</strong> Projekce CMIP6 nepočítají s odtokem tající vody z ledovců Grónska.
            Pokusy s přidanou sladkou vodou zase používají množství, která jejich autoři sami označují za
            nerealisticky velká. Ukazují, jak se modely chovají, když proudění zeslábne pod určitou mez, ale
            nepředpovídají, kdy k tomu dojde <SourceLink id={bonan}>(Bonan a kol. 2025, oddíl Discussion)</SourceLink> <SourceLink id={jackson}>(Jackson a kol. 2023, závěry)</SourceLink>.
          </p>
          <p>
            <strong>Zhroucení po roce 2100.</strong> Prodloužené výpočty spočítalo jen deset modelů a pro střední
            emise jen dva modely jednoho centra. Výsledek proto ukazuje možnost, nikoli četnost. Statistické odhady
            roku zvratu z teploty hladiny jsou podle pozdějšího rozboru příliš citlivé na volbu dat a ukazatele, než
            aby rok zvratu určily <SourceLink id={drijfhout}>(Drijfhout a kol. 2025, oddíly 2 a 3)</SourceLink> <SourceLink id={benYami}>(Ben-Yami a kol. 2024, oddíl Discussion)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Ze souborů lze znovu nakreslit všechny grafy článku a u každého čísla dohledat práci, ze které pochází.</p>
          <FileList files={[
            { href: `${media}/data.json`, label: "data grafů s původem každé hodnoty" },
            { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
          ]} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Modely CMIP6 zúžené podle měření RAPID dávají zeslabení AMOC do let 2091–2100 o 6 Sv při nízkých emisích
            a o 8 Sv při velmi vysokých emisích, tedy o třetinu až necelou polovinu síly z let 2005–2014.
            Předpovědní intervaly činí 2,5–9 Sv a 6–11 Sv <SourceLink id={weijer}>(Weijer a kol. 2020)</SourceLink>.
          </p>
          <p>
            Druhá studie s jiným postupem dává menší zeslabení o 3 až 6 Sv. Proudění slábne hlavně proto, že teplejší a sladší voda na severu méně klesá, a slabší proudění může
            samo sebe dále oslabovat. Průměr modelů odpovídá měřené síle, modely ale mají příliš mělký okruh hluboké
            vody a měřený záznam je na ověření dlouhodobého trendu krátký <SourceLink id={weijer}>(Weijer a kol. 2020)</SourceLink> <SourceLink id={bonan}>(Bonan a kol. 2025)</SourceLink> <SourceLink id={smeed}>(Smeed a kol. 2018)</SourceLink>.
          </p>
          <p>
            Zhroucení do roku 2100 většina modelových prací nepředpokládá. Po roce 2100 se ale proudění při velmi
            vysokých emisích zastavilo ve všech prodloužených výpočtech. Statistické odhady roku zvratu z měření jsou
            příliš nejisté. Pro Česko projekce chybí, slabší proudění by podle modelů oteplování v Evropě spíše
            tlumilo <SourceLink id={drijfhout}>(Drijfhout a kol. 2025)</SourceLink> <SourceLink id={benYami}>(Ben-Yami a kol. 2024)</SourceLink> <SourceLink id={bellomo}>(Bellomo a kol. 2021)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
