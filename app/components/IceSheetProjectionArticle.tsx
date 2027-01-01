import type { ReactNode } from "react";
import study from "../../public/media/projekce/ledove-prikrovy/prispevek-k-hladine.json";
import data from "../../public/media/projekce/ledove-prikrovy/data.json";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/ledove-prikrovy";
const observation = "/pozorovani/nestabilita-prikrovu/";
const mechanism = "/mechanismy/hmotnostni-bilance-a-dynamika-ledovych-prikrovu/";
const goelzer = "DOI_10_5194_tc_14_3071_2020";
const seroussi = "DOI_10_5194_tc_14_3033_2020";
const payne = "DOI_10_1029_2020GL091741";
const edwards = "DOI_10_1038_s41586_021_03302_y";
const seroussi2300 = "DOI_10_1029_2024EF004561";
const aschwanden = "DOI_10_1126_sciadv_aav9396";
const roadmap = "DOI_10_5194_tc_15_5705_2021";
const deconto = "DOI_10_1038_s41586_021_03427_0";
const morlighem = "DOI_10_1126_sciadv_ado7794";
const schoof = "DOI_10_1029_2006jf000664";
const bamber = "DOI_10_1073_pnas_1817205116";
const imbie2020 = "DOI_10_1038_s41586_019_1855_2";
const imbie2023 = "DOI_10_5194_essd_15_1597_2023";
const imbie2026 = "DOI_10_1038_s41597_026_08088_0";
const larour = "DOI_10_1126_sciadv_1700537";
const format = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const cm = (value: number) => format.format(value).replace("-", "−");
const rate = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const mm = (value: number) => rate.format(value).replace("-", "−");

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
  return (
    <details className="method-details">
      <summary>Číselné hodnoty hlavního grafu a grafu měření</summary>
      <table className={styles.table}>
        <caption>Příspěvek k hladině moře v letech 2015–2100 podle srovnání ISMIP6 v centimetrech</caption>
        <thead>
          <tr>
            <th scope="col">Příkrov a scénář</th>
            <th scope="col">Průměr</th>
            <th scope="col">Rozpětí</th>
          </tr>
        </thead>
        <tbody>
          {study.greenland.rows.map(row => (
            <tr key={`g-${row.scenario}`}>
              <th scope="row">Grónsko, {row.label.toLowerCase()}<small>{row.scenario}, {row.runs} výpočtů, průměr ± dvě směrodatné odchylky</small></th>
              <td>{cm(row.mean)} ± {cm(row.twoSigma)} cm</td>
              <td>{cm(row.mean - row.twoSigma)} až {cm(row.mean + row.twoSigma)} cm</td>
            </tr>
          ))}
          {study.antarctica.rows.map(row => (
            <tr key={`a-${row.scenario}`}>
              <th scope="row">Antarktida, {row.label.toLowerCase()}<small>{row.scenario}, nejnižší a nejvyšší výpočet</small></th>
              <td>neuvádí se</td>
              <td>{cm(row.low)} až {cm(row.high)} cm</td>
            </tr>
          ))}
        </tbody>
      </table>
      <table className={styles.table}>
        <caption>Tempo příspěvku k hladině v milimetrech za rok</caption>
        <thead>
          <tr>
            <th scope="col">Údaj</th>
            <th scope="col">Hodnota</th>
            <th scope="col">Původní údaj</th>
          </tr>
        </thead>
        <tbody>
          {[...data.observations.greenland.map(row => ({ ...row, sheet: "Grónsko" })), ...data.observations.antarctica.map(row => ({ ...row, sheet: "Antarktida" }))].map(row => (
            <tr key={`${row.sheet}-${row.label}`}>
              <th scope="row">{row.sheet}, {row.label.charAt(0).toLowerCase() + row.label.slice(1)}<small>{row.source}</small></th>
              <td>
                {"value" in row && row.value !== undefined ? mm(row.value) : ""}
                {"error" in row && row.error !== undefined ? ` ± ${mm(row.error)}` : ""}
                {"low" in row && row.low !== undefined && "high" in row && row.high !== undefined ? `${"value" in row && row.value !== undefined ? " (" : ""}${mm(row.low)} až ${mm(row.high)}${"value" in row && row.value !== undefined ? ")" : ""}` : ""}
              </td>
              <td>{row.original}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Hodnoty pro Grónsko pocházejí z abstraktu a oddílu 4.3 práce Goelzer a kol., která je uvádí
        v milimetrech, rozpětí pro Antarktidu z oddílu 6 práce Seroussi a kol. Dolní mez při velmi vysokých
        emisích uvádí abstrakt této práce jako −7,8 cm, oddíly 5 a 6 jako −7,6 cm. Naměřené hodnoty v gigatunách
        za rok jsme převedli poměrem 360 Gt na 1 mm hladiny, který vychází z čísel IMBIE. Průměrné tempo výpočtů
        je příspěvek za roky 2015–2100 vydělený 86 lety.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Práce o příspěvku ledových příkrovů k hladině moře do roku 2100 a jejich definice</caption>
      <thead>
        <tr>
          <th scope="col">Práce a postup</th>
          <th scope="col">Výsledek do roku 2100</th>
          <th scope="col">Veličina</th>
          <th scope="col">Výchozí rok</th>
          <th scope="col">Scénář</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Goelzer a kol. 2020<small>ISMIP6, 21 modelů ledu ze 14 skupin</small></th>
          <td>3,2 ± 1,7 cm a 9,0 ± 5,0 cm</td>
          <td>Grónsko, změna proti kontrolnímu výpočtu</td>
          <td>2015</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Průměr, za znaménkem ± dvě směrodatné odchylky</td>
        </tr>
        <tr>
          <th scope="row">Seroussi a kol. 2020<small>ISMIP6, 16 sad výpočtů od 13 skupin</small></th>
          <td>−1,4 až 15,5 cm a −7,8 až 30,0 cm</td>
          <td>Antarktida, změna proti kontrolnímu výpočtu</td>
          <td>2015</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Nejnižší a nejvyšší výpočet</td>
        </tr>
        <tr>
          <th scope="row">Edwards a kol. 2021<small>statistická náhrada modelů ISMIP6</small></th>
          <td>Grónsko 3 a 10 cm, Antarktida 4 cm v obou scénářích, při nepříznivých předpokladech 21 a 22 cm</td>
          <td>Grónsko a Antarktida zvlášť</td>
          <td>2015</td>
          <td>Nízké (SSP1-2.6) a velmi vysoké emise (SSP5-8.5)</td>
          <td>Medián, prostředních 90 % výsledků (5. až 95. percentil) je v grafu</td>
        </tr>
        <tr>
          <th scope="row">Aschwanden a kol. 2019<small>jeden model PISM, 500 výpočtů na scénář</small></th>
          <td>5 až 19 cm a 14 až 33 cm</td>
          <td>Grónsko</td>
          <td>2008</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Prostřední dvě třetiny výpočtů (16. až 84. percentil)</td>
        </tr>
        <tr>
          <th scope="row">DeConto a kol. 2021<small>jeden model s bortěním útesů, 109 nastavení</small></th>
          <td>9 cm (7 až 11) a 34 cm (20 až 53)</td>
          <td>Antarktida</td>
          <td>2000</td>
          <td>Oteplení o 2 °C a velmi vysoké emise (RCP8.5)</td>
          <td>Medián a prostřední dvě třetiny výpočtů (17. až 83. percentil)</td>
        </tr>
        <tr>
          <th scope="row">Bamber a kol. 2019<small>vážené odhady 22 odborníků</small></th>
          <td>26 cm (3 až 81) a 51 cm (7 až 178)</td>
          <td>Součet obou příkrovů</td>
          <td>2000</td>
          <td>Oteplení o 2 °C a o 5 °C</td>
          <td>Medián a prostředních 90 % odhadu (5. až 95. percentil)</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function IceSheetProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Grónský ledový příkrov zvedne průměrnou světovou hladinu moře do roku 2100 o 9,0 ± 5,0 cm, pokud emise
          skleníkových plynů porostou dál, a o 3,2 ± 1,7 cm, pokud se rychle sníží. Za znaménkem ± jsou dvě
          směrodatné odchylky, tedy rozpětí, do kterého spadá naprostá většina výpočtů. Antarktický příkrov může
          hladinu při velmi vysokých emisích zvednout až o 30 cm, v části výpočtů ji ale mírně sníží, protože
          nad kontinentem přibude sněžení. Změna se počítá od roku 2015 a jen ta část, kterou způsobí další
          oteplování <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt)</SourceLink>.
        </p>
        <p>
          Čísla pocházejí ze společného srovnání modelů ledu ISMIP6, které vývoj počítalo při nízkých a při velmi
          vysokých emisích. Odpověď není jediné číslo ze tří důvodů. Nikdo neví, kolik skleníkových plynů lidstvo vypustí, a proto
          se počítá několik scénářů. Modely ledu i klimatické modely, které jim dodávají počasí a teplotu oceánu,
          popisují stejné děje různě. A u Antarktidy působí dva velké děje proti sobě. Teplejší oceán rozpouští
          okraje příkrovu, zatímco teplejší vzduch přináší více sněhu <SourceLink id={payne}>(Payne a kol. 2021, abstrakt)</SourceLink>.
        </p>
        <p>
          Statistická náhrada stejných modelů, která
          počítá s novějšími scénáři, proto pro Antarktidu vychází se středním odhadem 4 cm bez ohledu na
          emise <SourceLink id={edwards}>(Edwards a kol. 2021, abstrakt a tab. 1)</SourceLink> <SourceLink id={payne}>(Payne a kol. 2021, abstrakt)</SourceLink>.
        </p>
        <p>
          Dosavadní měření přidávají k odpovědi důležitou výhradu. Grónsko ztrácí led rychleji, než odpovídá
          většině výpočtů, a obě zmíněná čísla proto spíše podceňují skutečný příspěvek. Výklad postupuje od
          měření přes děje, které úbytek řídí, a způsob výpočtu k výsledkům pro oba příkrovy. Potom ukazuje vývoj
          po roce 2100, málo pravděpodobný rychlý rozpad Antarktidy, srovnání výpočtů s měřením a rozdíly mezi
          studiemi <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 1)</SourceLink>.
        </p>

        <h2 id="vychozi-stav">Oba příkrovy už dnes ztrácejí led a hladinu zvedly o dva centimetry</h2>
        <p>
          Ledový příkrov je souvislá vrstva ledu, která pokrývá pevninu o rozloze kontinentu a místy je silná
          několik kilometrů. Na Zemi jsou dnes dva, grónský a antarktický. Jejich úbytek se měří z družic třemi
          nezávislými postupy, změnou výšky povrchu, změnou gravitačního pole a porovnáním sněžení s odtokem
          ledu do moře. Jak se tyto postupy spojují v jeden výsledek, vysvětluje
          článek o <a className="text-link" href={`${observation}#spojeni-vysledku`}>měření
          hmotnosti ledových příkrovů</a>.
        </p>
        <p>
          Společné vyhodnocení IMBIE (Ice Sheet Mass Balance Inter-comparison Exercise) spojilo výsledky všech
          tří postupů. Mezi lety 1992 a 2020 oba příkrovy dohromady ztratily led, který zvedl průměrnou světovou
          hladinu moře o 21,0 ± 1,9 mm. U měření stojí za znaménkem ± nejistota, kterou uvádějí autoři <SourceLink id={imbie2023}>(Otosaka a kol. 2023, abstrakt a oddíl 4)</SourceLink>.
        </p>
        <p>
          Hmotnost ledu se na hladinu převádí jednoduchým poměrem. Přibližně
          360 miliard tun ledu, tedy 360 gigatun (Gt), zvedne hladinu o jeden milimetr. Grónsko ztrácelo v průměru
          169 gigatun ročně, Antarktida přispěla 7,4 milimetru <SourceLink id={imbie2023}>(Otosaka a kol. 2023, abstrakt a oddíl 4)</SourceLink>.
        </p>
        <p>
          Úbytek se během měření zrychlil a z roku na rok výrazně kolísá. V letech 2016 až 2020 ztrácely oba
          příkrovy dohromady 372 gigatun ročně. Grónsko ztratilo nejvíce ledu v roce 2019, kdy na jeho povrchu
          mimořádně roztálo <SourceLink id={imbie2023}>(Otosaka a kol. 2023, abstrakt a oddíl 4)</SourceLink>.
        </p>
        <p>
          Novější vyhodnocení s revidovanými výpočty uvádí pro Grónsko v letech 2020 až 2023
          ztrátu 199 ± 29 gigatun ročně. Antarktida ztrácela v těchto letech méně, protože východní část led
          získávala <SourceLink id={imbie2023}>(Otosaka a kol. 2023, abstrakt a oddíl 4)</SourceLink> <SourceLink id={imbie2026}>(Otosaka a kol. 2026, oddíl Data overview)</SourceLink>.
        </p>
        <p>
          Tato čísla dávají projekci měřítko. Všechny výsledky v článku uvádíme v centimetrech průměrné světové
          hladiny moře a, pokud nestojí jinak, jako změnu od roku 2015, kdy začínají výpočty srovnání ISMIP6.
          Za celých 29 let měření oba příkrovy zvedly hladinu asi o 2 cm. Kladná hodnota znamená vzestup
          hladiny, záporná pokles <SourceLink id={imbie2023}>(Otosaka a kol. 2023, abstrakt)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt)</SourceLink>.
        </p>

        <h2 id="co-ridi">O úbytku rozhoduje tání v Grónsku a teplejší oceán u Antarktidy</h2>
        <p>
          Příkrov ztrácí hmotu, když do moře odteče více vody a ledu, než kolik na povrchu přibude sněhu. Na
          povrchu sníh přibývá a v létě taje. Rozdíl těchto dvou dějů se nazývá povrchová bilance. Led zároveň
          vlastní vahou teče k pobřeží, kde se z ledovců ústících do moře odlamují kry nebo kde led přechází
          v plovoucí desky, šelfové ledovce. Oba děje podrobně vysvětluje
          článek o <a className="text-link" href={`${mechanism}#bilance`}>hmotnostní bilanci ledových
          příkrovů</a>.
        </p>
        <p>
          V Grónsku je v létě dost teplo na rozsáhlé tání povrchu. Z úbytku grónského ledu v letech 1992 až 2018
          připadlo 52 % na změny povrchové bilance a zbylých 48 % na rychlejší odtok ledovců do moře. Projekce
          Grónska proto závisí hlavně na tom, jak se oteplí vzduch nad ostrovem <SourceLink id={imbie2020}>(The IMBIE Team 2020, abstrakt a oddíl Results)</SourceLink>.
        </p>
        <p>
          V Antarktidě je na povrchu většinou příliš chladno na tání a o úbytku rozhoduje oceán. Teplejší voda
          a silnější proudy zvyšují tání šelfových ledovců zespodu. Šelfy brzdí led, který na ně z pevniny tlačí.
          Když se ztenčí nebo rozpadnou, ledovce za nimi zrychlí a příkrov ztrácí hmotu rychleji. Jak tání šelfu
          zrychluje led na pevnině, vysvětluje
          oddíl o <a className="text-link" href={`${mechanism}#opora-selfu`}>opoře šelfových ledovců</a>. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíly 2.3 a 2.4)</SourceLink>
        </p>
        <p>
          Oteplení ale Antarktidě led také přidává. V modelech nad kontinentem v teplejším klimatu přibývá
          sněžení a při velmi vysokých emisích tento přírůstek ve většině výpočtů převáží nad rychlejším odtokem
          ledu ve východní Antarktidě. Výsledek pro celý kontinent je tak rozdílem dvou velkých čísel s opačným
          znaménkem. Malá změna v kterémkoli z nich může změnit i znaménko součtu <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt)</SourceLink> <SourceLink id={edwards}>(Edwards a kol. 2021, abstrakt)</SourceLink>.
        </p>

        <h2 id="vypocet">Projekce počítají modely ledu, které dostávají počasí a oceán z klimatických modelů</h2>
        <p>
          Klimatické modely počítají podle scénáře emisí budoucí teplotu vzduchu, srážky a teplotu oceánu.
          Ledový příkrov v nich ale většinou není zastoupen jako těleso, které teče a mění tvar. K tomu slouží
          samostatné modely ledových příkrovů. Rozdělí led na síť buněk a v každé počítají jeho tloušťku,
          teplotu a rychlost. Výsledkem je změna objemu ledu, který leží na pevnině nad úrovní, při které by
          plaval. Jen tento led po přesunu do moře zvedne hladinu, protože plovoucí led už vodu vytlačuje <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíly 2 a 4.1)</SourceLink>.
        </p>
        <p>
          Modely ledu se mezi sebou liší, a proto je vědci porovnávají ve společném pokusu se shodným zadáním.
          Nejrozsáhlejší takový pokus se nazývá ISMIP6 (Ice Sheet Model Intercomparison Project for CMIP6). Pro
          Grónsko dodalo výsledky 14 skupin ve 21 verzích modelů, pro Antarktidu 13 skupin v 16 sadách výpočtů
          s deseti různými modely ledu. Všechny počítaly období 2015–2100 <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 3)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt a oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Zadání výpočtu tvořily starší scénáře RCP (Representative Concentration Pathways, reprezentativní
          průběhy koncentrací skleníkových plynů). Nízké emise (RCP2.6) předpokládají rychlé snižování emisí,
          velmi vysoké emise (RCP8.5) jejich další růst do konce století. Počasí a oceán dodaly klimatické modely z mezinárodního porovnání CMIP5. Pro Grónsko jich bylo šest, pro nízké emise ale jen jeden, model MIROC5. Novější
          scénáře SSP se stejným číslem nejsou totožné a jak se liší výsledek, ukazuje oddíl o Grónsku <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 4.3)</SourceLink> <SourceLink id={payne}>(Payne a kol. 2021, oddíly 2 a 4)</SourceLink>.
        </p>
        <p>
          Scénáře
          SSP představuje <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">projekce
          globálního oteplení</a>.
        </p>
        <p>
          Děje na okraji příkrovu jsou příliš drobné na to, aby je modely počítaly přímo, a proto je nahrazují
          zjednodušeným předpisem. V Grónsku dostala většina modelů předepsáno, jak daleko ustoupí čelo ledovců ústících
          do moře. Ústup závisí na teplotě oceánu a na množství vody, která odteče z tajícího povrchu, a autoři ho
          připravili ve třech variantách s nízkou, střední a vysokou citlivostí. Čtyři z 21 verzí modelů ústup
          počítaly samy z teploty oceánu a odtoku vody. Tání a sněžení na povrchu Grónska
          spočítal z údajů klimatických modelů podrobnější regionální model atmosféry MAR <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíly 2 a 3)</SourceLink>.
        </p>
        <p>
          V Antarktidě se tání na spodní straně šelfových ledovců počítá ze vztahu, ve kterém tání roste
          s druhou mocninou rozdílu mezi teplotou vody a bodem tání ledu. Tento tvar nejlépe napodobil výsledky
          podrobných modelů, které počítají led a oceán společně. Sílu vztahu autoři nastavili dvěma způsoby.
          Nastavení MeanAnt vychází z měření tání kolem celé Antarktidy. Nastavení PIGL vychází z měření
          u ledovce Pine Island, kde led taje velmi rychle, a dává proto silnější odezvu na teplejší
          vodu <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 2.3)</SourceLink>.
        </p>
        <p>
          Poslední krok převádí výstup modelu na zveřejněné číslo. Model se i při neměnném klimatu pomalu
          vyvíjí, protože jeho výchozí stav přesně neodpovídá skutečnému ledu. Každá skupina proto spočítala také
          kontrolní výpočet, ve kterém se klima od roku 2015 nemění. U Grónska v něm zůstává povrchová bilance na
          průměru let 1960–1989 a čela ledovců stojí na místě. U Antarktidy se klima podobá posledním desetiletím
          a přesné hodnoty si zvolila každá skupina <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 2.1 a tab. 1)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.2)</SourceLink>.
        </p>
        <p>
          V kontrolních výpočtech se grónský příspěvek změnil o −5,0 až 1,5 cm a antarktický o −13,0 až 14,2 cm.
          Tuto změnu autoři od projekce odečetli. Uváděná čísla
          vyjadřují jen vliv dalšího oteplování. Úbytek, který by pokračoval i při dnešním klimatu, v nich
          chybí <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 4.1)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.2)</SourceLink>.
        </p>
        <Figure id="vypocet-schema" file="vypocet" height={430}
          alt="Schéma šesti kroků: scénář emisí, klimatický model, regionální model atmosféry, model ledového příkrovu, odečtení kontrolního výpočtu a převod na hladinu moře. Pro Grónsko při velmi vysokých emisích vychází 9,0 ± 5,0 cm.">
          Cesta od scénáře k číslu na příkladu Grónska při velmi vysokých emisích. Modře jsou kroky, které
          dodávají zadání, zeleně kroky výpočtu ledu. Čísla vpravo ukazují, jak se mění průměrný příspěvek
          jedné sady výpočtů podle zvolené citlivosti ledovců na teplotu oceánu. Průměr všech 144 výpočtů je
          90 ± 50 mm, za znaménkem ± jsou dvě směrodatné odchylky.
          <FigureSource>
            Schéma Klimatologie.eu podle práce <SourceLink id={goelzer}>Goelzer a kol. (2020), oddíly 2 a 4.3</SourceLink>, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Schéma ukazuje, proč má výsledek tolik zdrojů rozptylu. Každý krok obsahuje volbu, kterou lze udělat
          různě, ať jde o klimatický model, nastavení okraje ledu, nebo samotný model příkrovu. Následující
          oddíly ukazují, co z výpočtu vychází a která z těchto voleb výsledek mění nejvíce.
        </p>

        <h2 id="gronsko">Grónsko přispěje při velmi vysokých emisích asi třikrát víc než při nízkých</h2>
        <p>
          Grónsko ztrácí led v obou scénářích po celé století. Při velmi vysokých emisích zvedne do roku 2100
          hladinu o 9,0 cm, s rozpětím od 4,0 do 14,0 cm. Číslo je průměrem 144 výpočtů a rozpětí odpovídá
          dvěma směrodatným odchylkám, do kterých spadá naprostá většina výsledků. Při nízkých
          emisích vychází 3,2 cm z 21 výpočtů. Nejvíce ledu ubývá na jihozápadě ostrova, kde o ztrátě rozhoduje
          tání povrchu <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt a oddíl 4.3)</SourceLink>.
        </p>
        <Figure id="graf" file="prispevek-k-hladine" height={360}
          alt="Grónsko přispěje k hladině moře v letech 2015–2100 průměrně 3,2 cm při nízkých emisích s rozpětím 1,5–4,9 cm a 9,0 cm při velmi vysokých emisích s rozpětím 4,0–14,0 cm. Výsledky pro Antarktidu sahají od −1,4 do 15,5 cm při nízkých emisích a od −7,8 do 30,0 cm při velmi vysokých emisích.">
          Hlavní výsledek srovnání ISMIP6. Modře nízké emise, červeně velmi vysoké. U Grónska ukazuje kosočtverec
          průměr všech výpočtů a plná úsečka rozpětí dvou směrodatných odchylek. U Antarktidy sahá čárkovaná
          úsečka od nejnižšího po nejvyšší výsledek, protože studie průměr celého souboru neuvádí. Čísla jsou
          změnou oproti kontrolnímu výpočtu s neměnným klimatem.
          <FigureSource>
            Graf Klimatologie.eu podle
          prací <SourceLink id={goelzer}>Goelzer a kol. (2020)</SourceLink> a <SourceLink id={seroussi}>Seroussi a kol. (2020)</SourceLink>, obě CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Graf ukazuje, že u Grónska rozhoduje o výsledku hlavně množství emisí. Rozpětí obou scénářů se téměř
          nepřekrývají. U Antarktidy je rozpětí mnohonásobně širší, zahrnuje i pokles hladiny a oba scénáře se
          z velké části překrývají. Antarktidě se věnuje další oddíl, nejprve je ale potřeba vysvětlit, odkud se
          bere rozpětí u Grónska.
        </p>
        <p>
          Autoři rozložili rozptyl výsledků při velmi vysokých emisích podle zdroje. Rozdíly mezi modely ledu
          při stejném zadání vytvořily rozpětí 4,0 cm. Podobně velké rozpětí, 3,6 cm, vzniklo podle toho, ze
          kterého klimatického modelu pocházelo počasí. Volba citlivosti ledovců na oceán přidala 1,9 cm.
          Největší rozdíly mezi modely ledu podle autorů vznikají z jejich odlišného výchozího stavu. Za největší
          mezeru v poznání považují odlamování ledu na čelech ledovců <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt a oddíly 4.3 a 5)</SourceLink>.
        </p>
        <Figure id="graf-rozptyl" file="rozptyl" height={470}
          alt="Rozptyl výsledků pro Grónsko při velmi vysokých emisích: model ledu 4,0 cm, klimatický model 3,6 cm, citlivost ledovců na oceán 1,9 cm. Antarktida s údaji modelu NorESM1-M: východ −2,4 až 3,8 cm, západ 0 až 15,4 cm, celek −2,6 až 16,6 cm. S modelem HadGEM2-ES průměr 9,6 cm, s modelem CCSM4 −3,7 cm.">
          Horní část ukazuje u Grónska rozpětí výsledků, které vznikne změnou jediné volby. Tři hodnoty se
          nesčítají. Dolní část ukazuje u Antarktidy výsledky všech modelů ledu s počasím a oceánem z jednoho
          klimatického modelu podle oblasti a průměr podle klimatického modelu, od kterého úsečka sahá na obě strany o jednu směrodatnou odchylku.
          Vše při velmi vysokých emisích, změna 2015–2100 proti kontrolnímu výpočtu.
          <FigureSource>
            Graf Klimatologie.eu podle
          prací <SourceLink id={goelzer}>Goelzer a kol. (2020), abstrakt</SourceLink> a <SourceLink id={seroussi}>Seroussi a kol. (2020), oddíly 4.3 a 4.4</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Novější klimatické modely dávají Grónsku větší úbytek. Antony Payne a jeho kolegové zopakovali výpočty
          se čtyřmi klimatickými modely z novějšího mezinárodního porovnání CMIP6. Výsledky s modely CESM2 a UKESM1-0-LL leží celé nad
          rozpětím starších výpočtů a s druhým z nich je příspěvek téměř dvojnásobný. Autoři to vysvětlují
          silnějším oteplením těchto modelů. Více než 80 % grónského příspěvku totiž pochází ze změn povrchové
          bilance, která závisí přímo na teplotě vzduchu. Výběr čtyř modelů je malý a všechny se oteplují silně,
          takže výsledek ukazuje spíše horní část možností <SourceLink id={payne}>(Payne a kol. 2021, oddíly 2, 4 a 5)</SourceLink>.
        </p>
        <p>
          Statistická náhrada modelů ISMIP6, kterou sestavila Tamsin Edwardsová se spolupracovníky, umožňuje
          přepočítat výsledky na novější scénáře SSP. Náhrada se naučí z 256 výpočtů grónského příkrovu, jak
          příspěvek závisí na globální teplotě a na citlivosti ledovců na oceán, a pak ho odhadne pro libovolný
          průběh teploty. Při velmi vysokých emisích (SSP5-8.5) vychází střední odhad 10 cm, při nízkých
          (SSP1-2.6) 3 cm. Obě čísla se shodují s průměry ISMIP6, protože vycházejí ze stejných
          výpočtů <SourceLink id={edwards}>(Edwards a kol. 2021, úvod, oddíl Methods a tab. 1)</SourceLink>.
        </p>

        <h2 id="antarktida">U Antarktidy není do roku 2100 jisté ani znaménko příspěvku</h2>
        <p>
          Výsledky pro Antarktidu sahají při velmi vysokých emisích od poklesu hladiny o 7,8 cm po vzestup
          o 30,0 cm. Rozpětí zde sahá od nejnižšího po nejvyšší výpočet. Při nízkých emisích je užší, od −1,4 do 15,5 cm. Záporná hodnota znamená, že příkrov
          díky sněžení led získal. Průměr všech výpočtů autoři neuvádějí <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt a oddíl 6)</SourceLink>.
        </p>
        <p>
          Obě hlavní části kontinentu se chovají odlišně. Západní Antarktida ztrácí led ve většině
          výpočtů, a to nejvýše v míře odpovídající 18,0 cm hladiny. Příčinou je teplejší oceán. V průměru led
          ztrácela s údaji čtyř ze šesti klimatických modelů, se zbylými dvěma ho získala. Východní
          Antarktida v mnoha výpočtech led získává a její příspěvek sahá od −6,1 do 8,3 cm <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt a oddíly 4.4 a 6)</SourceLink>.
        </p>
        <p>
          Graf výše to ukazuje na výpočtech s počasím z jednoho klimatického modelu, NorESM1-M. Západní část
          v nich přispěla 0 až 15,4 cm. Ve východní části přidalo sněžení led odpovídající 2,0 až 2,5 cm hladiny,
          rychlejší odtok ledovců ale tento zisk zčásti nebo úplně vyrovnal. Její celkový příspěvek proto vyšel od
          −2,4 do 3,8 cm <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.3)</SourceLink>.
        </p>
        <p>
          Volba klimatického modelu mění i znaménko výsledku. S počasím a oceánem z modelu HadGEM2-ES ztrácela
          Antarktida v průměru led odpovídající 9,6 cm hladiny. S údaji z modelu CCSM4 v průměru 3,7 cm
          získala. Oba výsledky platí pro velmi vysoké emise a liší se tím, jak silně se v daném klimatickém
          modelu ohřívá oceán u pobřeží a kolik přibývá sněhu <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.4)</SourceLink>.
        </p>
        <p>
          Druhým rozhodujícím vlivem je nastavení tání pod šelfy. S nastavením PIGL podle ledovce Pine Island byl
          průměrný příspěvek do roku 2100 dvanáctkrát větší než s nastavením MeanAnt podle měření kolem celého
          kontinentu <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt a oddíl 4.7)</SourceLink>.
        </p>
        <p>
          Samostatný pokus zkoumal rozpad šelfových ledovců kvůli tání na jejich povrchu. Do roku 2100
          přidal v průměru 2,8 cm. Výpočty Payna a kolegů s novějšími modely CMIP6 zůstaly pro Antarktidu uvnitř
          rozpětí, protože přírůstek sněžení opět vyrovnal větší ztráty způsobené oceánem <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt a oddíl 4.7)</SourceLink> <SourceLink id={payne}>(Payne a kol. 2021, abstrakt)</SourceLink>.
        </p>
        <p>
          Statistická náhrada modelů vysvětluje, proč u Antarktidy nerozhodují emise. Její střední odhad je ve
          všech scénářích 4 cm a prostředních 90 % výsledků leží mezi −5 a 14 cm. Autoři to přičítají tomu, že ztráty
          způsobené oceánem a přírůstek sněžení rostou s oteplením společně <SourceLink id={edwards}>(Edwards a kol. 2021, abstrakt, s. 11–12 a tab. 1)</SourceLink>.
        </p>
        <p>
          Pro uživatele, kteří potřebují
          počítat s nepříznivým vývojem, sestavili druhý odhad ze čtyř modelů ledu nejcitlivějších na tání
          zespodu, se čtyřmi klimatickými modely s největším úbytkem, se silným nastavením tání a s rozpadem
          šelfů. Ten dává při velmi vysokých emisích střední odhad 22 cm <SourceLink id={edwards}>(Edwards a kol. 2021, abstrakt, s. 11–12 a tab. 1)</SourceLink>.
        </p>

        <h2 id="po-roce-2100">Po roce 2100 se rozdíl mezi scénáři rychle zvětšuje</h2>
        <p>
          Ledový příkrov reaguje na oteplení pomalu a jeho ústup pokračuje dlouho poté, co se klima přestane
          měnit. Rok 2100 proto zachycuje jen začátek odezvy. Hélène Seroussiová a kolegové prodloužili
          antarktické výpočty ISMIP6 do roku 2300 s 16 modely ledu. Při velmi vysokých emisích zůstal příspěvek
          do roku 2100 pod 30 cm, potom ale rychle rostl a do roku 2300 dosáhl nejvýše 4,4 m. Rozdíl mezi
          scénáři se začíná projevovat kolem roku 2150 <SourceLink id={seroussi2300}>(Seroussi a kol. 2024, abstrakt, úvod a oddíly 4 a 5.1)</SourceLink>.
        </p>
        <p>
          Od těchto výsledků autoři na rozdíl od čísel do roku 2100
          kontrolní výpočet neodečítali, protože jeho vlastní změna je proti velkým změnám do roku 2300 malá <SourceLink id={seroussi2300}>(Seroussi a kol. 2024, abstrakt, úvod a oddíly 4 a 5.1)</SourceLink>.
        </p>
        <p>
          V části výpočtů se do roku 2300 rozpadly velké části západní Antarktidy. Výpočty, ve kterých se šelfové
          ledovce rozpadaly kvůli tání na povrchu, přidaly do roku 2300 v průměru 1,1 m. Polovina z nich
          překročila půl metru už kolem roku 2160, bez rozpadu šelfů asi o sto let později. Hlavním zdrojem
          nejistoty zůstala volba modelu ledu, na druhém místě klimatický model <SourceLink id={seroussi2300}>(Seroussi a kol. 2024, abstrakt, klíčová zjištění a oddíly 5.1 a 5.3)</SourceLink>.
        </p>
        <p>
          Pro Grónsko spočítali Andy Aschwanden a kolegové vývoj na tisíc let jediným modelem PISM s 500 výpočty
          pro každý scénář. Při velmi vysokých emisích vychází do roku 2300 příspěvek 0,94 až 3,74 m, při nízkých
          0,17 až 0,55 m. Rozpětí pokrývá prostřední dvě třetiny výpočtů, od 16. do 84. percentilu, a změna
          se počítá od roku 2008 <SourceLink id={aschwanden}>(Aschwanden a kol. 2019, tab. 1)</SourceLink>.
        </p>
        <Figure id="graf-po-roce-2100" file="po-roce-2100" height={520}
          alt="Grónsko při velmi vysokých emisích 0,14–0,33 m v roce 2100, 0,52–1,55 m v roce 2200 a 0,94–3,74 m v roce 2300, při nízkých emisích nejvýše 0,55 m v roce 2300. Antarktida v ISMIP6 nejvýše 0,28 m v roce 2100, 1,7 m v roce 2200 a −0,6 až 4,4 m v roce 2300. Model s bortěním útesů dává při velmi vysokých emisích 0,34 m v roce 2100 a 9,6 m v roce 2300.">
          Příspěvek do let 2100, 2200 a 2300 v metrech. Vlevo Grónsko podle 500 výpočtů modelu PISM, úsečky
          ukazují prostřední dvě třetiny výpočtů od roku 2008. Vpravo Antarktida při velmi vysokých emisích. Čárkované úsečky
          jsou výpočty ISMIP6 od roku 2015. Pro roky 2100 a 2200 uvádí studie jen nejvyšší výsledek, proto úsečka
          začíná na nule. Pro rok 2300 ukazuje celé rozpětí. Plná úsečka s kosočtvercem je model s bortěním ledových
          útesů, medián a prostřední dvě třetiny výpočtů od roku 2000. Jeho hodnota 9,6 m v roce 2300 leží mimo graf.
          <FigureSource>
            Graf Klimatologie.eu podle prací <SourceLink id={aschwanden}>Aschwanden a kol. (2019), tab. 1</SourceLink>, <SourceLink id={seroussi2300}>Seroussi a kol. (2024)</SourceLink> a <SourceLink id={deconto}>DeConto a kol. (2021), tab. 1</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Graf ukazuje, že do roku 2100 se výsledky obou příkrovů počítají v desítkách centimetrů, ve 23. století
          v metrech. Výchozí roky 2000, 2008 a 2015 se liší o příspěvek, který je proti metrům zanedbatelný.
        </p>
        <p>
          Za
          tisíc let by Grónsko při trvale vysokých emisích podle Aschwandena a kolegů téměř jistě
          zaniklo. Tabulka jejich práce uvádí pro rok 3000 příspěvek 5,38 až 7,28 m. Klima se v těchto výpočtech
          po roce 2500 už nemění a zůstává teplé. Výsledek proto ukazuje, kam vede trvale teplé klima, a není
          předpovědí pro určitý rok <SourceLink id={aschwanden}>(Aschwanden a kol. 2019, tab. 1, oddíly Results a Methods)</SourceLink>.
        </p>

        <h2 id="rychlejsi-rozpad">Rychlý rozpad Antarktidy je málo pravděpodobný vývoj s velkými následky</h2>
        <p>
          Velký příspěvek by Antarktida mohla dát, kdyby se její ústup sám zesiloval. První takový děj se nazývá
          nestabilita mořského ledového příkrovu. Když se místo, kde led začíná plavat, posune do hlubší vody,
          odtéká přes ně více ledu a ústup pokračuje. Teorie ukazuje, že na dně, které se směrem do vnitrozemí
          prohlubuje, nemůže takové místo trvale stát, pokud led nebrzdí opora šelfového ledovce. Ledovec Thwaites leží v hluboké podmořské pánvi západní
          Antarktidy a tento děj ho může postihnout. Výklad podává
          oddíl o <a className="text-link" href={`${mechanism}#linie-ukotveni`}>ústupu po prohlubujícím se
          dně</a>. <SourceLink id={schoof}>(Schoof 2007, abstrakt a oddíly 4.2 a 5)</SourceLink> <SourceLink id={morlighem}>(Morlighem a kol. 2024, úvod)</SourceLink>
        </p>
        <p>
          Spornější je druhý navržený děj, nestabilita ledových útesů. Kdyby se šelfový ledovec rychle rozpadl,
          zůstala by na okraji příkrovu svislá ledová stěna. Pokud je dost vysoká, led její váhu neunese a stěna
          se zbortí. Za ní se odkryje další, ještě vyšší, a ústup se zrychluje. Tento řetězový děj zatím nikdo
          přímo nepozoroval a v modelech ledu není běžně zastoupen <SourceLink id={morlighem}>(Morlighem a kol. 2024, úvod)</SourceLink>.
        </p>
        <p>
          Model, který bortění útesů obsahuje, dává při velmi vysokých emisích výrazně vyšší čísla. Robert
          DeConto a kolegové vybrali ze 196 nastavení svého modelu 109, která vystihla naměřený úbytek ledu
          v letech 1992–2017 a výšku hladiny ve dvou teplých obdobích dávné minulosti <SourceLink id={deconto}>(DeConto a kol. 2021, s. 84–86, 89 a tab. 1)</SourceLink>.
        </p>
        <p>
          Při oteplení o 2 °C vyšel
          příspěvek Antarktidy do roku 2100 na 9 cm, při velmi vysokých emisích na 34 cm. Do roku 2300 dává
          model při velmi vysokých emisích 9,6 m. Autoři sami upozorňují, že jde o jediný model a že bortění útesů
          zůstává největší neznámou <SourceLink id={deconto}>(DeConto a kol. 2021, s. 84–86, 89 a tab. 1)</SourceLink>.
        </p>
        <p>
          Novější pokus tuto možnost pro 21. století nepotvrdil. Mathieu Morlighem a kolegové odstranili třemi
          modely ledu celý plovoucí šelf ledovce Thwaites naráz a sledovali dalších sto let. Použili hranici
          stability útesu 135 m nad hladinou, kterou dřívější podrobné výpočty lámání ledu označily za opatrný
          odhad. Stěna tuto výšku překročila jen na několika místech a čelo ledovce zůstalo ve všech modelech blízko
          původní polohy. K ústupu by se led musel odlamovat pětadvacetkrát rychleji. Autoři zdůrazňují, že tím
          stabilitu západní Antarktidy neprokázali <SourceLink id={morlighem}>(Morlighem a kol. 2024, výsledky a diskuse)</SourceLink>.
        </p>
        <p>
          Protože se modely v těchto dějích rozcházejí, zkusili Jonathan Bamber a kolegové jiný postup. V roce
          2018 se dotázali 22 odborníků a jejich odhadům přidělili váhu podle toho, jak přesně odhadli kontrolní
          otázky se známou odpovědí. Pro součet obou příkrovů při oteplení o 5 °C vyšel střední odhad 51 cm od
          roku 2000 a horní mez rozpětí pro prostředních 90 % odhadu 178 cm. Horní mez leží mnohem výše než ve srovnání modelů. Vyjadřuje
          úsudek odborníků o dějích, které modely nezachycují, a nenahrazuje fyzikální výpočet <SourceLink id={bamber}>(Bamber a kol. 2019, abstrakt, oddíl Methods a tab. 1)</SourceLink>.
        </p>

        <h2 id="cesko">Pro Česko projekce neexistuje, příkrovy na něj působí přes vzdálená pobřeží</h2>
        <p>
          Projekci, která by vyčíslila, co úbytek ledových příkrovů znamená pro Česko, jsme v původní literatuře
          nenašli. Česko nemá pobřeží, a hlavní přímý dopad, vzestup hladiny moře, se ho proto týká jen
          zprostředkovaně, přes evropská pobřeží a přístavy. I tam se příspěvek příkrovů liší od světového
          průměru. Ubývající příkrov přestává přitahovat okolní vodu svou gravitací a zemská kůra se pod ním deformuje.
          Hladina proto v blízkosti tajícího příkrovu klesá a ve vzdálených oblastech stoupá více <SourceLink id={larour}>(Larour a kol. 2017, úvod a výsledky)</SourceLink>.
        </p>
        <p>
          Pro severozápadní Evropu tak záleží i na tom, kde přesně led ubývá. Larour a kolegové spočítali citlivost
          místní hladiny na úbytek ledu v různých částech příkrovů pro 293 přístavů. Hladinu v Londýně podle nich
          výrazně ovlivňuje, kolik ledu ubude v západní části Grónska. Ze čtyř porovnaných grónských povodí
          k ní nejvíc přispívá povodí ledovce Petermann na severozápadě ostrova. I z jeho ledu by se ale v Londýně
          projevilo jen 41 % světového průměru, protože Grónsko je blízko. Jak se příspěvky příkrovů skládají
          s ostatními zdroji vzestupu hladiny, ukazuje <a className="text-link" href="/projekce/vzestup-hladiny/">projekce
          hladiny moře</a>. <SourceLink id={larour}>(Larour a kol. 2017, abstrakt a tab. 1)</SourceLink>
        </p>

        <p>
          Co vyšší hladina znamená pro pobřežní města při vysokém přílivu, sleduje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/priliv-v-pobreznich-ulicich/">Příliv v pobřežních ulicích</a>.
        </p>

        <h2 id="srovnani-s-merenim">Výpočty dosavadní úbytek grónského ledu podceňují</h2>
        <p>
          Projekci lze zkoušet dvěma způsoby. Starší projekci lze porovnat s tím, co se od jejího zveřejnění
          naměřilo, a nové modely lze nechat spočítat nedávnou minulost. U Grónska vychází z obou zkoušek
          stejný závěr. Skutečný úbytek ledu odpovídá horní části výpočtů <SourceLink id={imbie2020}>(The IMBIE Team 2020, abstrakt)</SourceLink> <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 1)</SourceLink>.
        </p>
        <p>
          Hodnoticí zpráva Mezivládního panelu pro změnu klimatu (IPCC) z roku 2013 obsahovala projekce grónského příspěvku k hladině pro několik
          scénářů. Společné vyhodnocení IMBIE je později porovnalo s měřením za dvanáct let, v nichž se obě
          časové řady překrývají, tedy za roky 2007–2018. Naměřené tempo 0,69 mm za rok leželo blízko horního
          odhadu projekcí, který činil 0,72 mm za rok <SourceLink id={imbie2020}>(The IMBIE Team 2020, abstrakt, oddíl Results a obr. 4)</SourceLink>.
        </p>
        <p>
          Pokud by úbytek dál sledoval horní odhad, přidalo by
          Grónsko do roku 2100 o 7 až 13 cm více, než předpokládal střední odhad. V letech 2013 až 2018 se ale úbytek
          zpomalil směrem k dolním projekcím. Podle autorů je proto potřeba delší srovnání <SourceLink id={imbie2020}>(The IMBIE Team 2020, abstrakt, oddíl Results a obr. 4)</SourceLink>.
        </p>
        <p>
          Výpočty ISMIP6 obstály ve zkoušce nedávnou minulostí podobně. Andy Aschwanden a kolegové je porovnali
          s úbytkem ledu podle IMBIE. U Grónska výpočty úbytek soustavně podceňují a naměřenému průběhu odpovídá
          až 95. percentil výpočtů, tedy hodnota, pod kterou leží 95 % z nich. U Antarktidy je rozptyl výpočtů
          mnohem větší než nejistota měření, takže mnoho výpočtů měření neodpovídá <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 1)</SourceLink>.
        </p>
        <p>
          Graf níže porovnává tempo, kterým příkrovy zvedají hladinu. Naměřené hodnoty jsme převedli z gigatun
          na milimetry. Pro výpočty ISMIP6 jsme spočítali průměrné tempo celého období 2015–2100 tak, že jsme
          příspěvek vydělili 86 lety. Tempo výpočtů s časem roste, takže na začátku období je ještě nižší než
          tento průměr.
        </p>
        <Figure id="graf-mereni" file="mereni" height={500}
          alt={`Grónsko: měření ${mm(0.5)} mm za rok v letech 1992–2020, ${mm(0.55)} v letech 2020–2023 a ${mm(0.69)} v letech 2007–2018, horní odhad IPCC z roku 2013 ${mm(0.72)}. Výpočty ISMIP6 v průměru 2015–2100 ${mm(0.37)} mm za rok při nízkých a ${mm(1.05)} při velmi vysokých emisích. Antarktida: měření ${mm(0.39)} a ${mm(0.16)} mm za rok, výpočty od ${mm(-0.16)} do ${mm(1.8)} a od ${mm(-0.91)} do ${mm(3.49)} mm za rok.`}>
          Tempo příspěvku k hladině v milimetrech za rok. Plné body jsou měření IMBIE s nejistotou, prázdný bod
          horní odhad projekcí IPCC z roku 2013 pro léta 2007–2018. Úsečky jsou průměrné tempo výpočtů ISMIP6
          v letech 2015–2100, modře nízké a červeně velmi vysoké emise. U Grónska ukazují průměr a dvě směrodatné
          odchylky, u Antarktidy čárkovaně nejnižší a nejvyšší výpočet. Výpočty neobsahují úbytek, který by
          pokračoval i při neměnném klimatu.
          <FigureSource>
            Vlastní přepočet Klimatologie.eu podle
          prací <SourceLink id={imbie2026}>Otosaka a kol. (2026)</SourceLink>, <SourceLink id={imbie2020}>The IMBIE Team (2020)</SourceLink>, <SourceLink id={goelzer}>Goelzer a kol. (2020)</SourceLink> a <SourceLink id={seroussi}>Seroussi a kol. (2020)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Grónsko dnes zvedá hladinu tempem asi 0,5 mm za rok. Průměrné tempo výpočtů pro nízké emise je přitom
          jen 0,37 mm za rok, tedy méně, než se už měří. Hlavní vysvětlení nabízí odečtení kontrolního výpočtu.
          To z čísel ISMIP6 odstraní i úbytek, který by pokračoval při dnešním klimatu, protože příkrov se se
          současným oteplením ještě nevyrovnal. Autoři grónského srovnání uvádějí, že tento dnešní úbytek
          vyčíslit nedokážou, a proto čísla vztahují ke kontrolnímu výpočtu <SourceLink id={imbie2026}>(Otosaka a kol. 2026, srovnání s předchozím vydáním)</SourceLink> <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 5)</SourceLink>.
        </p>
        <p>
          U Antarktidy autoři srovnání zkusili k projekci přičíst úbytek, který by nastal, kdyby kontinent dál
          ztrácel led tempem naměřeným IMBIE. Tempo 38 až 219 gigatun ročně dává za roky 2015–2100 dalších 0,9 až
          5,2 cm. Rozpětí projekce se tím posune na −6,7 až 35 cm <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 5)</SourceLink>.
        </p>
        <p>
          Model DeConta a kolegů naopak naměřený úbytek
          použil přímo k výběru nastavení. Z 196 nastavení jich zkouškou měřením let 1992–2017 prošlo 163 <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 5)</SourceLink> <SourceLink id={deconto}>(DeConto a kol. 2021, s. 84)</SourceLink>.
        </p>
        <p>
          Pro hlavní odpověď z toho plyne, že čísla ISMIP6 pro Grónsko jsou spíše dolním odhadem. Výpočty
          vynechávají úbytek, který už probíhá, a v nedávné minulosti dávaly méně, než se naměřilo. Aschwanden
          a kolegové proto doporučují zahrnout do budoucích projekcí všechny zdroje nejistoty, což podle nich rozpětí
          výrazně rozšíří. Výpočty chtějí potom vážit podle toho, jak dobře vystihnou naměřenou změnu hmotnosti <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíly 4.1 a 4.2)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">U Grónska dávají různé postupy řádově stejný výsledek, u Antarktidy se rozcházejí</h2>
        <p>
          Hlavní čísla stojí na srovnání ISMIP6, a proto je potřeba je porovnat s pracemi, které počítaly jinak.
          Práce se ale liší výchozím rokem, scénářem i tím, co vyjadřuje rozpětí. Tabulka je proto uvádí v jejich
          původní podobě a graf pod ní je řadí odděleně podle příkrovu a scénáře.
        </p>
        <StudyTable />
        <Figure id="graf-studie" file="srovnani-studii" height={534}
          alt="Grónsko při velmi vysokých emisích: ISMIP6 4,0 až 14,0 cm, statistická náhrada 2 až 20 cm, model PISM 14 až 33 cm od roku 2008. Antarktida při velmi vysokých emisích: ISMIP6 −7,8 až 30,0 cm, statistická náhrada −5 až 14 cm, nepříznivé předpoklady 8 až 43 cm, model s bortěním útesů 20 až 53 cm od roku 2000.">
          Příspěvek do roku 2100 v centimetrech podle jednotlivých prací. Modře nízké, červeně velmi vysoké emise.
          Kosočtverec označuje střední hodnotu, pokud ji práce uvádí. Úsečky mají různý význam podle tabulky výše
          a u každé práce je uveden výchozí rok. Při naměřeném tempu z předchozího grafu odpovídá rozdíl mezi výchozími
          roky 2008 a 2015 u Grónska 0,4 až 0,5 cm a rozdíl mezi roky 2000 a 2015 u Antarktidy méně než
          centimetru.
          <FigureSource>
            Graf
          Klimatologie.eu podle prací uvedených v tabulce.
          </FigureSource>
        </Figure>
        <p>
          U Grónska dává jiný postup vyšší, ale řádově stejný výsledek. Soubor 500 výpočtů jediným modelem PISM
          udává při velmi vysokých emisích 14 až 33 cm. Rozdíl je zčásti dán tím, že počítá od roku 2008 a obsahuje
          úbytek, který probíhá už dnes. Úplně nezávislé potvrzení to není, protože tři verze modelu PISM jsou
          i mezi 21 verzemi v ISMIP6 <SourceLink id={aschwanden}>(Aschwanden a kol. 2019, tab. 1)</SourceLink> <SourceLink id={goelzer}>(Goelzer a kol. 2020, tab. 3 a příloha A)</SourceLink>.
        </p>
        <p>
          Velký soubor výpočtů ukazuje také nejistotu uvnitř jediného modelu. Autoři v něm měnili údaje o klimatu,
          tání povrchu, působení oceánu, odlamování i tok ledu. Prostřední polovina výsledků se při velmi vysokých
          emisích rozkládá v pásmu širokém až 12,9 cm, kdežto rozdíly mezi modely ISMIP6 činí 3,4 cm. Při nízkých
          emisích je to naopak, 0,3 proti 0,8 cm. Rozpětí srovnání ISMIP6 proto může být podle autorů výrazně
          podhodnocené <SourceLink id={aschwanden}>(Aschwanden a kol. 2019, oddíl Materials and Methods)</SourceLink> <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 3.1)</SourceLink>.
        </p>
        <p>
          Statistická náhrada se s ISMIP6 shoduje, ale nejde o nezávislé potvrzení, protože se naučila na stejných
          výpočtech. Její přínos je jinde. Přepočítá výsledky na novější scénáře a ukáže, jak výsledek závisí na
          předpokladech o oceánu <SourceLink id={edwards}>(Edwards a kol. 2021, úvod a oddíl Methods)</SourceLink>.
        </p>
        <p>
          U Antarktidy se postupy rozcházejí. Model s bortěním útesů dává při velmi vysokých emisích
          34 cm, tedy více než nejvyšší výpočet ISMIP6, a jeho rozpětí se s rozpětím ISMIP6 překrývá jen
          v horní části. Rozpor se týká dějů na okraji příkrovu, které ISMIP6 nezahrnuje. Rozhodlo by ho
          pozorování bortění vysokých útesů nebo jeho podrobný výpočet, jaký zatím pro ledovec Thwaites ukázal, že
          se útesy v tomto století pravděpodobně nezbortí. Pro odpověď článku z toho plyne, že horní mez ISMIP6
          není horní mezí možného vývoje <SourceLink id={deconto}>(DeConto a kol. 2021, tab. 1)</SourceLink> <SourceLink id={morlighem}>(Morlighem a kol. 2024)</SourceLink>.
        </p>
        <p>
          Odhady odborníků jsou jinou veličinou, protože sčítají oba příkrovy. Při oteplení o 2 °C dávají střední
          odhad 26 cm. Pro oteplení o 5 °C udávají jednotlivě 23 cm pro Grónsko, 18 cm pro západní a 2 cm pro
          východní Antarktidu <SourceLink id={bamber}>(Bamber a kol. 2019, tab. 1)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          U Grónska rozhoduje hlavně budoucí oteplení a způsob, jakým modely počítají tání povrchu. Směr změny
          je ve všech výpočtech stejný a liší se jen její velikost, která je ale spíše podhodnocená, jak ukazuje
          srovnání s měřením. U Antarktidy není do roku 2100 jisté ani znaménko příspěvku. Výsledek závisí na
          oteplení oceánu u pobřeží, na nastavení tání pod šelfy a na přírůstku sněžení. Modely ISMIP6 navíc
          neobsahují bortění ledových útesů. Jeho zahrnutí by výsledek mohlo posunout výše, pokud se tento děj
          v přírodě skutečně uplatní.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Výchozí stav a kontrolní výpočet.</strong> Modely nezačínají ze stavu, který přesně odpovídá
            skutečnému ledu. Odečtení kontrolního výpočtu odstraní jejich posun, ale spolu s ním i úbytek, který
            by pokračoval při dnešním klimatu. Výchozí stav je podle Goelzera a kolegů největším zdrojem rozdílů
            mezi modely ledu <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíly 4.1 a 5)</SourceLink>.
          </p>
          <p>
            <strong>Klimatické modely.</strong> Pro Grónsko dodalo počasí šest klimatických modelů, pro nízké
            emise jediný. U Antarktidy mění volba klimatického modelu i znaménko výsledku. Čtyři modely novější
            generace dávají Grónsku větší úbytek, jsou ale vybrané z modelů se silným
            oteplením <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 4.3)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.4)</SourceLink> <SourceLink id={payne}>(Payne a kol. 2021, oddíly 4 a 5)</SourceLink>.
          </p>
          <p>
            <strong>Styk ledu s oceánem.</strong> Tání pod šelfy i ústup grónských ledovců nahrazují zjednodušené
            předpisy. Změna nastavení tání v Antarktidě zvětšila průměrný příspěvek dvanáctkrát. Popis
            odlamování ledu považují autoři grónského srovnání za největší mezeru v
            poznání <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.7)</SourceLink> <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt)</SourceLink>.
          </p>
          <p>
            <strong>Rozptyl uvnitř jednoho modelu.</strong> Každá skupina dodala jen několik nastavení svého
            modelu. Rozpětí ISMIP6 proto nezahrnuje nejistotu nastavení uvnitř jednotlivých
            modelů, která může být u Grónska při velmi vysokých emisích větší než rozdíly mezi modely <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 3.1)</SourceLink>.
          </p>
          <p>
            <strong>Děje mimo modely.</strong> Bortění ledových útesů zahrnuje jen model DeConta a kolegů. Jeho
            výsledky závisejí na vztahu, který zatím nelze ověřit pozorováním, a pokus na ledovci Thwaites ho
            pro toto století nepotvrdil. Odhady odborníků připouštějí vyšší příspěvek než modely, opírají se ale
            o úsudek <SourceLink id={deconto}>(DeConto a kol. 2021, s. 89)</SourceLink> <SourceLink id={morlighem}>(Morlighem a kol. 2024)</SourceLink> <SourceLink id={bamber}>(Bamber a kol. 2019)</SourceLink>.
          </p>
          <p>
            <strong>Měření.</strong> Roční úbytek kolísá a revize IMBIE z roku 2026 zvýšila průměrný antarktický
            úbytek let 1992–2020 nad meze nejistoty staršího vydání. Krátké období proto o trendu rozhoduje jen
            omezeně <SourceLink id={imbie2026}>(Otosaka a kol. 2026, srovnání s předchozím vydáním)</SourceLink>.
          </p>
        </details>
        <ValuesTable />

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Ze souborů lze znovu nakreslit všechny grafy článku a u každého čísla dohledat práci, ze které pochází.</p>
          <FileList files={[
            { href: `${media}/data.json`, label: "data grafů s původem každé hodnoty" },
            { href: `${media}/prispevek-k-hladine.json`, label: "data hlavního grafu" },
            { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
          ]} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion"><p>
          Grónský příkrov zvedne hladinu moře mezi lety 2015 a 2100 podle srovnání ISMIP6 o 9,0 ± 5,0 cm při
          velmi vysokých emisích a o 3,2 ± 1,7 cm při nízkých. O výsledku rozhoduje hlavně tání povrchu, a tedy
          množství emisí <SourceLink id={goelzer}>(Goelzer a kol. 2020)</SourceLink>.
        </p>
        <p>
          U Antarktidy sahají výsledky při velmi vysokých emisích od −7,8 do 30,0 cm, protože
          přírůstek sněžení působí proti ztrátám způsobeným teplejším oceánem, a emise o výsledku do roku 2100
          téměř nerozhodují <SourceLink id={seroussi}>(Seroussi a kol. 2020)</SourceLink>.
        </p>
        <p>
          Výpočty dosavadní úbytek grónského ledu podceňují a neobsahují úbytek, který už
          probíhá, takže čísla pro Grónsko jsou spíše dolním odhadem. Samostatný soubor 500 výpočtů modelem PISM dává pro
          Grónsko vyšší, ale řádově stejný výsledek. Pro Antarktidu dává model s bortěním útesů při velmi vysokých
          emisích střední odhad 34 cm s rozpětím 20 až 53 cm, tento děj ale zatím nebyl
          pozorován ani potvrzen <SourceLink id={roadmap}>(Aschwanden a kol. 2021)</SourceLink> <SourceLink id={aschwanden}>(Aschwanden a kol. 2019)</SourceLink> <SourceLink id={deconto}>(DeConto a kol. 2021)</SourceLink>.
        </p>
        <p>
          Po roce 2100 se rozdíl mezi scénáři prudce zvětšuje a do roku 2300 dosahují
          výpočty pro každý z příkrovů při velmi vysokých emisích několika metrů  <SourceLink id={aschwanden}>(Aschwanden a kol. 2019)</SourceLink> <SourceLink id={deconto}>(DeConto a kol. 2021)</SourceLink> <SourceLink id={seroussi2300}>(Seroussi a kol. 2024)</SourceLink>.
        </p></div>
      </div>
    </article>
  );
}
