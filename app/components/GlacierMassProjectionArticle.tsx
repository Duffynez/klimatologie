import type { ReactNode } from "react";
import data from "../../public/media/projekce/hmotnost-svetovych-ledovcu/data.json";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/hmotnost-svetovych-ledovcu";
const observation = "/pozorovani/ustup-ledovcu/";
const mechanism = "/mechanismy/hmotnostni-bilance-horskych-ledovcu/";
const rounce = "DOI_10_1126_science_abo1324";
const rounceSm = "DOI_10_1126_science_abo1324_SM";
const marzeion = "DOI_10_1029_2019EF001470";
const zekollari24 = "DOI_10_5194_tc_18_5045_2024";
const zekollari19 = "DOI_10_5194_tc_13_1125_2019";
const glaciermip3 = "DOI_10_1126_science_adu4675";
const glambie = "DOI_10_1038_s41586_024_08545_z";
const number = (value: number, digits = 0) =>
  value.toLocaleString("cs-CZ", { minimumFractionDigits: digits, maximumFractionDigits: digits }).replace("-", "−");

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
      <summary>Číselné hodnoty grafů podle úrovně oteplení a scénáře</summary>
      <table className={styles.table}>
        <caption>Ztráta hmotnosti světových ledovců a jejich příspěvek k hladině moře mezi lety 2015 a 2100 podle Rounce a kol. 2023</caption>
        <thead>
          <tr>
            <th scope="col">Zadání</th>
            <th scope="col">Ztráta hmotnosti</th>
            <th scope="col">Příspěvek k hladině</th>
          </tr>
        </thead>
        <tbody>
          {data.warmingLevels.rows.map(row => (
            <tr key={row.warming}>
              <th scope="row">Oteplení o {number(row.warming, 1)} °C<small>průměr let 2081–2100 proti 1850–1900</small></th>
              <td>{row.massLossPercent !== undefined ? `${row.massLossPercent} ± ${row.massLossPercentCI} %` : "neuvádí se"}</td>
              <td>{row.seaLevelMm} ± {row.seaLevelMmCI} mm</td>
            </tr>
          ))}
          {data.scenarios.rows.map(row => (
            <tr key={row.scenario}>
              <th scope="row">{row.label}<small>{row.scenario}</small></th>
              <td>{row.global} ± {row.globalCI} %</td>
              <td>{row.seaLevelMm} ± {row.seaLevelMmCI} mm</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>
        Číslo za znaménkem ± ukazuje, jak daleko na obě strany od mediánu výpočtů sahá jejich 95% interval
        spolehlivosti. Procenta pro oteplení
        o 2,0, 2,7 a 3,0 °C práce neuvádí, a proto je v grafu hlavního výsledku nekreslíme. Hodnoty pro střední
        Evropu pocházejí z doplňkové tabulky S5 téže práce <SourceLink id={rounce}>(Rounce a kol. 2023, abstrakt a tabulka 1)</SourceLink> <SourceLink id={rounceSm}>(doplňkové materiály, tabulka S5)</SourceLink>.
      </p>
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Práce o budoucím úbytku ledovců mimo ledové příkrovy a jejich definice</caption>
      <thead>
        <tr>
          <th scope="col">Práce a postup</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Veličina a území</th>
          <th scope="col">Výchozí rok</th>
          <th scope="col">Zadání</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Marzeion a kol. 2020<small>GlacierMIP2, 11 modelů ledovců, 10 klimatických modelů CMIP5, 288 výpočtů</small></th>
          <td>Do roku 2100 18 ± 13 % a 36 ± 20 %</td>
          <td>Ztráta hmotnosti, svět</td>
          <td>2015</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Medián, za znaménkem ± 90% interval spolehlivosti</td>
        </tr>
        <tr>
          <th scope="row">Rounce a kol. 2023<small>model PyGEM-OGGM, 82 klimatických projekcí, kalibrace na každý ledovec</small></th>
          <td>Do roku 2100 28 ± 9 % a 44 ± 20 %</td>
          <td>Ztráta hmotnosti, svět</td>
          <td>2015</td>
          <td>Nízké (SSP1-2.6) a velmi vysoké emise (SSP5-8.5)</td>
          <td>Medián, za znaménkem ± 95% interval spolehlivosti</td>
        </tr>
        <tr>
          <th scope="row">Zekollari a kol. 2024<small>modely GloGEM a OGGM, 12 klimatických modelů CMIP6</small></th>
          <td>Do roku 2100 25 až 29 % a 46 až 54 % podle modelu</td>
          <td>Ztráta objemu, svět</td>
          <td>2015</td>
          <td>Nízké (SSP1-2.6) a velmi vysoké emise (SSP5-8.5)</td>
          <td>Medián a 95% interval, rozpětí v grafu</td>
        </tr>
        <tr>
          <th scope="row">Zekollari a kol. 2019<small>model GloGEMflow, 51 regionálních simulací EURO-CORDEX</small></th>
          <td>Do roku 2100 63,2 ± 11,1 % a 94,4 ± 4,4 %</td>
          <td>Ztráta objemu, Alpy</td>
          <td>2017</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Průměr, za znaménkem ± jedna směrodatná odchylka</td>
        </tr>
        <tr>
          <th scope="row">Zekollari, Schuster a kol. 2025<small>GlacierMIP3, 8 modelů ledovců, 80 stálých podnebí</small></th>
          <td>Po staletích 47 % a 76 %</td>
          <td>Ztráta hmotnosti po ustálení, svět</td>
          <td>2020</td>
          <td>Stálé oteplení o 1,5 a 2,7 °C</td>
          <td>Medián, prostřední dvě třetiny výpočtů (17. až 83. percentil) jsou v grafu</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function GlacierMassProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Ledovce mimo grónský a antarktický ledový příkrov ztratí mezi lety 2015 a 2100 přibližně čtvrtinu
          své hmotnosti, pokud se Země do konce století oteplí o 1,5 °C oproti letům 1850–1900. Přesněji jde
          o 26 ± 6 %. Při oteplení o 4 °C vychází ztráta 41 ± 11 %. Číslo za
          znaménkem ± ukazuje, jak daleko na obě strany od prostřední hodnoty výpočtů, mediánu, sahá jejich 95%
          interval spolehlivosti. Výpočty sledovaly vývoj každého ledovce světa zvlášť. Další výpočet s modely
          ledovců GloGEM a OGGM dává při stejných scénářích emisí podobná čísla, není však zcela
          nezávislý <SourceLink id={rounce}>(Rounce a kol. 2023, abstrakt)</SourceLink> <SourceLink id={zekollari24}>(Zekollari a kol. 2024, abstrakt)</SourceLink>.
        </p>
        <p>
          Odpověď není jedno číslo, protože nikdo neví, jak moc se Země oteplí, a protože modely ledovců počítají
          tání, sněžení a tok ledu různě. Ledovce navíc reagují na oteplení se zpožděním. Část úbytku, který
          proběhne do roku 2100, je proto daná už dnešní teplotou. Jak velký úbytek to je, ukazují ledovce
          střední Evropy, tedy hlavně Alp. Od roku 2000 do roku 2023 přišly o 39 % své hmotnosti, nejvíc ze
          všech oblastí světa <SourceLink id={glambie}>(GlaMBIE Team 2025, abstrakt a tabulka 1)</SourceLink>.
        </p>
        <p>
          Výklad začíná tím, kolik ledu ledovce ztrácejí podle měření a proč. Potom vysvětluje, jak projekce
          vzniká, co z ní vychází pro celý svět, pro průběh v čase a pro období po roce 2100, a co znamená pro
          střední Evropu. Nakonec porovnává výpočty s měřením a jednotlivé studie mezi sebou.
        </p>

        <h2 id="vychozi-stav">Ledovce ztrácejí každý rok kolem 270 miliard tun ledu</h2>
        <p>
          Ledovcem rozumíme těleso ledu na pevnině, které vzniká ze sněhu a vlastní vahou pomalu teče. Tento
          článek sleduje všechny takové ledovce kromě dvou ledových příkrovů, které pokrývají Grónsko
          a Antarktidu. Patří k nim horské ledovce Alp, Himálaje nebo And, ale také ledové čepice arktických
          ostrovů a ledovce na okrajích Grónska a Antarktidy, které nejsou s příkrovem spojené. Příkrovy mají
          vlastní <a className="text-link" href="/projekce/ledove-prikrovy/">projekci příspěvku k hladině moře</a>.
        </p>
        <p>
          Úbytek ledu se měří čtyřmi hlavními postupy. Glaciologové zatloukají do ledovce tyče a sledují,
          kolik sněhu přibude a kolik ledu odtaje. Z porovnání dvou výškových map téhož ledovce lze spočítat
          změnu jeho objemu. Družicové výškoměry sledují změnu výšky povrchu a gravimetrické družice úbytek
          hmoty podle slábnoucí přitažlivosti. Jak se tyto postupy
          spojují do světového součtu, vysvětluje oddíl
          o <a className="text-link" href={`${observation}#globalni-soucet`}>výpočtu globální změny hmotnosti
          ledovců</a>. <SourceLink id={glambie}>(GlaMBIE Team 2025, úvod a Methods)</SourceLink>
        </p>
        <p>
          Mezinárodní vyhodnocení měření GlaMBIE (Glacier Mass Balance Intercomparison Exercise) tyto postupy porovnalo
          a spojilo odhady 35 výzkumných týmů. Ledovce světa
          ztrácely v letech 2000 až 2023 průměrně 273 ± 16 gigatun (Gt) ledu ročně. U měření stojí za znaménkem ±
          nejistota, kterou uvádějí autoři. Gigatuna je miliarda tun, zhruba tolik vody, kolik by se vešlo do krychle o hraně jednoho kilometru. Za celé
          období ztratily asi 5 % svého ledu. Ztrácejí ho rychleji než grónský ledový příkrov <SourceLink id={glambie}>(GlaMBIE Team 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Tempo úbytku se zrychluje. Ve druhé polovině období, v letech 2012 až 2023, ztrácely ledovce
          o 36 ± 10 % více ledu ročně než v letech 2000 až 2011. Nejvíc ledu zmizelo v roce 2023, celkem
          548 ± 120 gigatun <SourceLink id={glambie}>(GlaMBIE Team 2025, abstrakt a oddíl o časovém průběhu)</SourceLink>.
        </p>
        <p>
          Tání ledovců na pevnině přidává do oceánu vodu a zvedá jeho hladinu. Úbytek ledu se na vzestup
          hladiny převádí tak, že se vydělí plochou světového oceánu. Ta měří 362,5 milionu kilometrů
          čtverečních, a proto 362,5 gigatuny ledu zvedne průměrnou hladinu o jeden milimetr <SourceLink id={glambie}>(GlaMBIE Team 2025, Methods)</SourceLink>.
        </p>
        <p>
          Tato měření dávají projekci měřítko. Od roku 2000 do konce roku 2023 zvedly ledovce hladinu moře
          o 18,1 ± 0,9 mm. V celém článku uvádíme úbytek ledovců dvěma veličinami. První je ztráta v procentech
          hmotnosti, kterou ledovce měly v roce 2015, kdy začínají hlavní výpočty. Druhá je příspěvek k průměrné
          světové hladině moře v milimetrech od téhož roku <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl Comparison with IPCC estimates)</SourceLink>.
        </p>
        <p>
          Procenta a milimetry spolu nesouvisí jednoduchým poměrem. Ledovce, které končí v moři, mají část ledu
          pod hladinou. Tento led už mořskou vodu vytlačuje, a když roztaje, hladinu nezvedne. Studie, ze které
          vychází hlavní výsledek, proto svůj příspěvek k hladině snížila o 17 až 24 mm. Procento hmotnosti
          takovou opravu nepotřebuje <SourceLink id={rounce}>(Rounce a kol. 2023, tabulka 1 a oddíl o ledovcích končících v moři)</SourceLink>.
        </p>

        <h2 id="co-ridi">O úbytku rozhoduje oteplení a zpožděná odezva ledovce</h2>
        <p>
          Hmotnost ledovce se mění podle rozdílu mezi sněhem, který na něm za rok přibude, a ledem, který odtaje
          nebo se odlomí do moře. Tento rozdíl se nazývá hmotnostní bilance. V teplejším klimatu taje led déle
          do podzimu a výš na ledovci. Místo sněhu také častěji prší. Jak teplota a sněžení mění roční bilanci
          ledovce, vysvětluje
          článek o <a className="text-link" href={`${mechanism}#rocni-bilance`}>hmotnostní bilanci
          horských ledovců</a>.
        </p>
        <p>
          Ledovec na zápornou bilanci neodpoví hned. Zmenšuje se postupně, dokud jeho plocha neodpovídá
          novému podnebí. Teprve menší ledovec, jehož nejnižší a nejteplejší části
          zmizely, se může dostat do rovnováhy. Jak dlouho tato odezva trvá, ukazuje oddíl
          o <a className="text-link" href={`${mechanism}#test-odezva-cela`}>zpožděné odezvě čela
          ledovce</a>. Ledovce, které dnes vidíme, jsou proto pro dnešní teplotu příliš velké. Ztratily by
          led, i kdyby se Země už neoteplovala <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Výsledky projekcí se proto vyvíjejí ve dvou fázích. Do poloviny století se výsledky různých scénářů liší málo,
          protože se v nich teplota v nejbližších desetiletích rozchází jen málo.
          Ve výpočtech pro Alpy ztratí ledovce do roku 2050 asi polovinu objemu bez ohledu na scénář. Ve druhé
          polovině století už o výsledku rozhoduje hlavně to, jak moc se Země oteplí <SourceLink id={zekollari19}>(Zekollari a kol. 2019, abstrakt a oddíl 5)</SourceLink> <SourceLink id={marzeion}>(Marzeion a kol. 2020, klíčová zjištění a oddíl 4.2)</SourceLink>.
        </p>
        <p>
          Ve světovém součtu roste ztráta s oteplením přibližně přímo úměrně. Každá desetina stupně, o kterou
          se oteplení sníží, tedy zachová část ledu. Mezi oteplením o 1,5 a o 4 °C vzroste příspěvek ledovců
          k hladině o 71 % <SourceLink id={rounce}>(Rounce a kol. 2023, abstrakt a oddíl Projections of policy-relevant scenarios)</SourceLink>.
        </p>

        <h2 id="vypocet">Projekce počítá každý ledovec zvlášť a výsledky sčítá</h2>
        <p>
          Klimatické modely počítají podle scénáře emisí budoucí teplotu a srážky po celé Zemi, ale v hrubé
          síti buněk. Jednotlivé ledovce v nich nejsou. Proto se jejich výstupy
          předávají samostatným modelům ledovců. Ty pracují se soupisem všech ledovců světa, Randolph Glacier
          Inventory, ve kterém má každý ledovec svůj obrys a výšku povrchu. Ve verzi použité pro hlavní výsledek
          jde asi o 215 000 ledovců o celkové ploše 705 739 kilometrů čtverečních <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály, oddíl o datech)</SourceLink>.
        </p>
        <p>
          Zadání výpočtu tvoří scénáře emisí. Hlavní výsledek používá novější scénáře SSP (Shared Socioeconomic
          Pathways, sdílené socioekonomické cesty). Nízké emise (SSP1-2.6) předpokládají rychlé snižování emisí,
          střední emise (SSP2-4.5) jejich pozvolný pokles po polovině století a velmi vysoké emise (SSP5-8.5)
          jejich další růst <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály, tabulka S3)</SourceLink>.
        </p>
        <p>
          Scénáře podrobně představuje <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">projekce
          globálního oteplení</a>. Teplotu a srážky dodalo 12 klimatických modelů pro scénáře SSP a 10 modelů
          pro starší scénáře RCP. Dohromady jde o 82 klimatických projekcí <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály, tabulka S3)</SourceLink>.
        </p>
        <p>
          Model ledovce nejprve spočítá přírůstek sněhu a tání ledu. Potom určí, jak led steče
          po svahu a jak se ledovec ztenčí a zkrátí. U ledovců, které končí v moři, počítá také odlamování ker,
          kterému glaciologové říkají telení. U ledovců pokrytých sutí započítává vliv kamení na tání. Suť
          podle autorů úbytek jednotlivých ledovců zpomalí, ale světový součet téměř nezmění <SourceLink id={rounce}>(Rounce a kol. 2023, úvod a oddíly o ledovcích končících v moři a pokrytých sutí)</SourceLink>.
        </p>
        <p>
          Hlavní výsledek spojuje dva modely. PyGEM (Python Glacier Evolution Model) počítá bilanci
          a OGGM (Open Global Glacier Model) tok ledu <SourceLink id={rounce}>(Rounce a kol. 2023, úvod a oddíly o ledovcích končících v moři a pokrytých sutí)</SourceLink>.
        </p>
        <p>
          Rozhodujícím krokem je kalibrace, tedy nastavení modelu tak, aby odpovídal skutečnosti. Pro každý
          ledovec zvlášť je k dispozici změna hmotnosti v letech 2000 až 2019, změřená porovnáním výškových map
          z družicových snímků. Model nastaví několik svých parametrů tak, aby úbytek každého ledovce v těchto letech odpovídal měření. Nejistotu nastavení vyjádří tak, že
          pro každý klimatický model a scénář spočítá 50 výpočtů s různými přípustnými hodnotami parametrů
          <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály, oddíl o kalibraci)</SourceLink>.
        </p>
        <p>
          Poslední krok převádí výstup na zveřejněná čísla. Hmotnosti všech ledovců se v každém roce sečtou
          a vyjádří jako podíl stavu v roce 2015. Výpočty se pak seskupí podle toho, o kolik se ve svém
          klimatickém modelu oteplí Země. Rozhoduje průměrná teplota let 2081–2100 proti letům 1850–1900. Do
          každé skupiny patří výpočty s oteplením blízkým dané hodnotě <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály, oddíl o úrovních oteplení)</SourceLink>.
        </p>
        <Figure id="vypocet-schema" file="vypocet" height={450}
          alt="Schéma šesti kroků: scénář nebo úroveň oteplení, klimatický model, kalibrace na měření z let 2000 až 2019, model ledovce, součet přibližně 215 000 ledovců a převod na procenta hmotnosti roku 2015 a milimetry hladiny moře.">
          Cesta od zadání k číslu v článku. Modře jsou kroky, které dodávají zadání a měření pro kalibraci,
          zeleně kroky výpočtu ledovců. Kalibrace na měření z let 2000 až 2019 probíhá pro každý ledovec zvlášť,
          ještě než model počítá budoucnost.
          <FigureSource>
            Schéma Klimatologie.eu podle
          práce <SourceLink id={rounce}>Rounce a kol. (2023)</SourceLink> a jejích doplňkových materiálů.
          </FigureSource>
        </Figure>
        <p>
          Schéma ukazuje, kde vznikají rozdíly mezi výsledky. Klimatické modely se liší v tom, jak moc se při
          stejném scénáři oteplí krajina kolem ledovců. Modely ledovců se liší v tom, jak tání a tok ledu
          popisují. A kalibrace na krátké období 2000 až 2019 nemusí zachytit, jak ledovec zareaguje na mnohem
          teplejší podnebí. Oddíl o rozdílech mezi studiemi ukazuje, který z těchto kroků výsledek mění nejvíc.
        </p>

        <h2 id="svet">Při oteplení o 4 °C zmizí z ledovců o polovinu víc ledu než při 1,5 °C</h2>
        <p>
          Hlavní výsledek je ztráta hmotnosti světových ledovců do roku 2100. Graf ji ukazuje dvěma způsoby.
          Horní část seskupuje výpočty podle oteplení, kterého Země do konce století dosáhne, dolní část podle
          scénáře emisí. Kosočtverec označuje medián všech výpočtů ve skupině a úsečka 95% interval
          spolehlivosti <SourceLink id={rounce}>(Rounce a kol. 2023, tabulka 1)</SourceLink>.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={380}
          alt="Ztráta hmotnosti světových ledovců mezi lety 2015 a 2100. Při oteplení o 1,5 °C 26 ± 6 %, při oteplení o 4 °C 41 ± 11 %. Při nízkých emisích 28 ± 9 %, při středních 32 ± 12 % a při velmi vysokých 44 ± 20 %.">
          Hlavní výsledek. Barvy označují úroveň oteplení a scénář stejně ve všech grafech článku, modře nízké
          emise a oteplení o 1,5 °C, zeleně střední emise, červeně velmi vysoké emise a oteplení o 4 °C. Úsečka
          je 95% interval spolehlivosti.
          <FigureSource>
            Graf Klimatologie.eu podle
          práce <SourceLink id={rounce}>Rounce a kol. (2023), abstrakt a tabulka 1</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Graf ukazuje, že rozdíl mezi nejmírnějším a nejteplejším vývojem je do roku 2100 zřetelný, ale
          ledovce ztrácejí velkou část ledu v obou. Při oteplení o 1,5 °C ztratí ledovce čtvrtinu hmotnosti, při 4 °C dvě pětiny. Velkou část
          ztráty do roku 2100 tedy určuje oteplení, které už nastalo nebo nastane v příštích desetiletích. Rozdíl
          mezi scénáři se plně projeví až po roce 2100, jak ukazuje oddíl o vývoji po konci století <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Scénáře emisí dávají podobný obraz jako úrovně oteplení. Při nízkých emisích ztratí ledovce 28 ± 9 %
          hmotnosti, při velmi vysokých 44 ± 20 %. Při seskupení podle scénáře zůstávají v jedné skupině klimatické
          modely, které se při stejných emisích oteplí různě. Seskupení podle oteplení tuto část rozptylu
          odstraní, a proto mají úrovně oteplení užší interval <SourceLink id={rounce}>(Rounce a kol. 2023, tabulka 1)</SourceLink>.
        </p>

        <h3 id="hladina">Příspěvek k hladině moře</h3>
        <p>
          Stejný výpočet vyjádřený v milimetrech hladiny moře ukazuje, jak ztráta roste s oteplením. Při
          oteplení o 1,5 °C zvednou ledovce hladinu o 90 ± 26 mm. S každou další úrovní oteplení příspěvek
          pravidelně přibývá až na 154 ± 44 mm při 4 °C. Graf ukazuje i oteplení o 2,7 °C, ke kterému podle
          práce vedou závazky států z konference COP26 v Glasgow <SourceLink id={rounce}>(Rounce a kol. 2023, abstrakt a oddíl Projections of policy-relevant scenarios)</SourceLink>.
        </p>
        <Figure id="graf-hladina" file="hladina" height={350}
          alt="Příspěvek světových ledovců k hladině moře mezi lety 2015 a 2100: 90 ± 26 mm při oteplení o 1,5 °C, 99 ± 31 mm při 2 °C, 115 ± 40 mm při 2,7 °C, 125 ± 39 mm při 3 °C a 154 ± 44 mm při 4 °C.">
          Příspěvek ledovců k hladině moře podle oteplení v letech 2081–2100 proti 1850–1900. Kosočtverec je
          medián, svislá úsečka 95% interval spolehlivosti. Tečkovaná čára jen spojuje mediány a ukazuje jejich
          téměř přímočarý růst.
          <FigureSource>
            Graf Klimatologie.eu podle práce <SourceLink id={rounce}>Rounce a kol. (2023)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Mediány leží téměř na přímce. To je výsledek, který autoři zdůrazňují. Ztráta ledu nemá práh, pod nímž
          by se ledovce zachovaly, ani bod, za nímž by už na oteplení nezáleželo. Každé snížení oteplení
          zmenšuje ztrátu přibližně stejnou měrou <SourceLink id={rounce}>(Rounce a kol. 2023, abstrakt)</SourceLink>.
        </p>

        <h3 id="pocet-ledovcu">Počet ledovců, které zmizí</h3>
        <p>
          Procento hmotnosti skrývá, že mnoho ledovců zmizí celých. Práce rozděluje ledovce podle velikosti
          a ukazuje, že mizí především ty malé, zatímco velké do konce století jen ubudou. Při oteplení o 1,5 °C
          zmizí téměř polovina ledovců, 49 ± 9 % všech zapsaných. Nejméně polovina z nich zmizí už před
          polovinou století. Při oteplení o 4 °C zmizí 83 ± 7 % ledovců <SourceLink id={rounce}>(Rounce a kol. 2023, abstrakt a oddíl o mizících ledovcích)</SourceLink>.
        </p>

        <h2 id="prubeh">Tempo úbytku vyvrcholí kolem roku 2035, při silném oteplení poroste dál</h2>
        <p>
          Projekce popisuje také, jak rychle bude led ubývat v jednotlivých letech. Rychlost úbytku vyjádříme
          v milimetrech hladiny moře za rok, abychom ji mohli porovnat s měřením. Měřené hodnoty z vyhodnocení
          GlaMBIE jsme z gigatun převedli sami poměrem 362,5 gigatuny na milimetr, který práce uvádí
          <SourceLink id={glambie}>(GlaMBIE Team 2025, Methods)</SourceLink>.
        </p>
        <Figure id="graf-tempo" file="tempo" height={330}
          alt="Měřené tempo příspěvku ledovců k hladině: 0,64 mm ročně v letech 2000 až 2011, 0,87 mm v letech 2012 až 2023 a 1,51 mm v roce 2023. Vypočtené tempo: vrchol 1,29 mm ročně kolem roku 2035 při oteplení o 1,5 °C, na konci století 0,70 až 2,23 mm ročně podle úrovně oteplení.">
          Tempo, jakým ledovce zvedají hladinu moře. Zelené kroužky s plnou úsečkou jsou měření GlaMBIE
          s uvedenou nejistotou, červené kosočtverce s čárkovanou úsečkou výpočty s 95% intervalem
          spolehlivosti. Hodnoty za období 2000 až 2011 a 2012 až 2023 jsme převedli z gigatun, hodnotu pro rok
          2023 v milimetrech uvádí sama práce.
          <FigureSource>
            Graf Klimatologie.eu podle
          prací <SourceLink id={glambie}>GlaMBIE Team (2025)</SourceLink> a <SourceLink id={rounce}>Rounce a kol. (2023)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při oteplení o 1,5 °C dosáhne tempo vrcholu kolem roku 2035, a to 1,29 ± 0,59 mm za rok. Potom
          tempo klesá. Při oteplení o 4 °C tempo roste až do konce století. Na jeho konci dosahuje při
          nejsilnějším oteplení asi 2,2 mm ročně <SourceLink id={rounce}>(Rounce a kol. 2023, oddíl Projections of policy-relevant scenarios)</SourceLink>.
        </p>
        <p>
          Graf zároveň ukazuje, že měřené tempo se k vypočtenému vrcholu už blíží. V letech 2012 až 2023 činilo
          průměrně 0,87 mm ročně a v rekordním roce 2023 dokonce 1,51 mm. Jednotlivý rok však kolísá podle
          počasí, a proto ho nelze přímo srovnat s vypočteným průměrným tempem. Jak výpočty obstály proti
          měřením, rozebírá samostatný oddíl <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl o časovém průběhu)</SourceLink>.
        </p>

        <h2 id="po-roce-2100">Po roce 2100 ledovce ztrácejí led ještě staletí</h2>
        <p>
          Rok 2100 je pro ledovce jen mezistanicí. I kdyby se teplota v tomto roce ustálila, ledovce by se jí
          dále přizpůsobovaly. Kolik ledu nakonec zmizí, zkoumalo srovnání modelů GlacierMIP3 (Glacier Model
          Intercomparison Project, třetí fáze). Osm modelů ledovců v něm počítalo vývoj při stálém podnebí tak
          dlouho, až se ledovce přestaly měnit. Stálé podnebí vzniklo opakováním dvacetiletých úseků z klimatických
          modelů mezi lety 1850 a 2100. Vzniklo tak 80 podnebí s různým oteplením <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025, hlavní text a obr. S1)</SourceLink>.
        </p>
        <Figure id="graf-po-roce-2100" file="po-roce-2100" height={350}
          alt="Ztráta hmotnosti světových ledovců po ustálení při stálé teplotě, v procentech hmotnosti roku 2020: 39 % při dnešním oteplení o 1,2 °C, 47 % při 1,5 °C, 63 % při 2 °C, 76 % při 2,7 °C, 77 % při 3 °C, 86 % při 4 °C a 91 % při 5 °C.">
          Konečná ztráta ledu, pokud by se teplota ustálila na dané úrovni oteplení proti letům 1850–1900.
          Ztráta je vyjádřena v procentech hmotnosti roku 2020. Kosočtverec je medián, čárkovaná úsečka
          vymezuje prostřední dvě třetiny výsledků všech modelů, od 17. do 83. percentilu.
          <FigureSource>
            Graf Klimatologie.eu podle
          práce <SourceLink id={glaciermip3}>Zekollari, Schuster a kol. (2025), tabulka S1</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při dnešním oteplení o 1,2 °C by ledovce ztratily 39 % hmotnosti roku 2020, s rozpětím 15 až 55 %.
          Toto rozpětí pokrývá prostřední dvě třetiny výsledků. Takový
          úbytek je už nyní nevyhnutelný a hladinu moře zvedne asi o 113 mm <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025, abstrakt a tabulka S1)</SourceLink>.
        </p>
        <p>
          Každé další oteplení konečnou ztrátu zvětší. Při oteplení o 1,5 °C zůstane po ustálení 53 % ledu,
          při oteplení o 2,7 °C jen 24 %. Omezení oteplení na 1,5 °C tak zachová dvakrát více ledu než vývoj,
          ke kterému vedou dnešní závazky států <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025, abstrakt)</SourceLink>.
        </p>
        <p>
          Ustálení trvá dlouho. Při oteplení o 1,5 °C se celková hmotnost ledovců vyrovná přibližně za tisíc
          let. Ve střední Evropě, kde jsou ledovce malé, proběhne většina změny rychleji, 80 % do pěti
          desetiletí. Číslo pro rok 2100 z předchozích oddílů proto zachycuje jen část úbytku, ke kterému dané
          oteplení povede <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025, hlavní text)</SourceLink>.
        </p>

        <h2 id="cesko">Ledovce střední Evropy do konce století téměř zmizí</h2>
        <p>
          Na území Česka žádné ledovce nejsou, a proto pro ně projekce neexistuje. Nejbližší ledovce leží v Alpách.
          Ve světovém soupisu patří do oblasti nazvané střední Evropa. Její ledovce měřily v roce 2000 dohromady
          2 150 kilometrů čtverečních a obsahovaly 122 ± 27 gigatun ledu. Ztrácejí led mnohem rychleji než
          světový průměr <SourceLink id={glambie}>(GlaMBIE Team 2025, tabulka 1)</SourceLink>.
        </p>
        <p>
          Stejný výpočet, který dává hlavní výsledek, vychází pro střední Evropu výrazně hůř než pro celý svět.
          Při nízkých emisích ztratí do roku 2100 tamní ledovce 86 ± 8 % hmotnosti roku 2015. Při středních
          emisích 95 ± 4 % a při velmi vysokých prakticky všechen led. Graf staví oblast vedle světového součtu
          ze stejné práce <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály, tabulka S5)</SourceLink>.
        </p>
        <Figure id="graf-stredni-evropa" file="stredni-evropa" height={340}
          alt="Ztráta hmotnosti ledovců mezi lety 2015 a 2100. Střední Evropa: 86 ± 8 % při nízkých emisích, 95 ± 4 % při středních a 100 ± 1 % při velmi vysokých. Celý svět: 28 ± 9 %, 32 ± 12 % a 44 ± 20 %.">
          Ztráta hmotnosti do roku 2100 pro ledovce střední Evropy (kroužky) a pro celý svět (kosočtverce) ze
          stejné práce. Úsečky jsou 95% intervaly spolehlivosti.
          <FigureSource>
            Graf Klimatologie.eu podle
          práce <SourceLink id={rounce}>Rounce a kol. (2023)</SourceLink>, <SourceLink id={rounceSm}>tabulky 1 a S5</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Podrobnější výpočet pro samotné Alpy dospěl k podobnému závěru jiným postupem. Používá model GloGEMflow,
          který vedle bilance počítá i tok ledu podél ledovce, a podnebí z desítek regionálních simulací pro
          Evropu s jemnější sítí, než mají světové modely. Výchozím rokem je 2017 a za znaménkem ± je
          tentokrát jedna směrodatná odchylka, tedy běžná vzdálenost jednotlivých výpočtů od průměru. Při nízkých emisích
          ztratí alpské ledovce do roku 2100 63,2 ± 11,1 % objemu, při velmi vysokých 94,4 ± 4,4 % <SourceLink id={zekollari19}>(Zekollari a kol. 2019, abstrakt a oddíly 2.2 a 5)</SourceLink>.
        </p>
        <p>
          Alpský výpočet dává při nízkých emisích menší ztrátu než světový model pro celou oblast. Práce se liší
          výchozím rokem, klimatickými daty, vymezením území i významem rozpětí, a proto jejich čísla nestavíme
          do jednoho grafu, ale do srovnávací tabulky níže. Obě práce se ale shodují v tom, že při středních a velmi vysokých emisích zůstane v Alpách
          do konce století jen malá část dnešního ledu. Starší soubor jedenácti modelů GlacierMIP2 dává pro
          střední Evropu při velmi vysokých emisích ztrátu přes 85 % <SourceLink id={marzeion}>(Marzeion a kol. 2020, oddíl 3.4)</SourceLink>.
        </p>
        <p>
          Pro Česko z toho plyne hlavně nepřímý dopad. Ledovce zvedají hladinu moře, která české území nezasahuje.
          Vliv tání alpských ledovců na průtok řek, jež tečou z Alp do Dunaje a Rýna, tato projekce
          nepočítá. České řeky ledovcovou vodu nemají a pro ně je důležitější
          <a className="text-link" href="/projekce/snih-v-ceskych-horach/"> projekce sněhové sezony v českých horách</a>.
        </p>

        <h2 id="srovnani-s-merenim">Měření se drží spodní poloviny starších projekcí</h2>
        <p>
          Projekce ledovců lze zkoušet dvojím způsobem. Můžeme porovnat starší projekci s tím, co se od jejího
          zveřejnění skutečně stalo. A můžeme zjistit, jak dobře model popisuje ledovce v letech, pro které
          existují měření. Obě zkoušky už proběhly.
        </p>
        <p>
          Šestá hodnoticí zpráva Mezivládního panelu pro změnu klimatu (IPCC) vycházela u ledovců ze souboru GlacierMIP2, který počítal se staršími
          scénáři RCP. Pro úbytek od roku 2000 do roku 2040 dával medián přibližně 40 mm hladiny s 95% rozpětím
          8 až 97 mm <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl Comparison with IPCC estimates)</SourceLink>.
        </p>
        <p>
          Vyhodnocení GlaMBIE tyto výpočty porovnalo s měřením. Naměřených 18,1 ± 0,9 mm do konce roku 2023
          odpovídá mediánu výpočtů pro nízké emise <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl Comparison with IPCC estimates, rozšířený obr. 5a a rozšířená tabulka 3)</SourceLink>.
        </p>
        <p>
          Medián všech výpočtů dával pro roky 2007 až 2023 o něco větší
          úbytek než měření, 347 ± 125 gigatun ročně proti naměřeným 300 ± 19. V mezích nejistoty se obě hodnoty shodují. Nejnižší projekce pro celé období do roku 2040 už
          skutečný úbytek překročil <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl Comparison with IPCC estimates, rozšířený obr. 5a a rozšířená tabulka 3)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="srovnani-s-merenim" height={340}
          alt="Naměřený příspěvek ledovců k hladině moře od roku 2000: přibližně 7,6 mm do konce roku 2011 a 18,1 mm do konce roku 2023. Projekce k roku 2040: soubor použitý v šesté zprávě IPCC medián 40 mm s rozpětím 8 až 97 mm, novější výpočty s modely CMIP6 32 až 67 mm.">
          Plná zelená čára je měření GlaMBIE, součet od roku 2000. Hodnotu na konci roku 2011 jsme spočítali
          z průměrného ročního úbytku 231 gigatun v letech 2000 až 2011. Čárkované úsečky vpravo jsou 95%
          rozpětí projekcí pro rok 2040. Modře soubor GlacierMIP2 použitý v šesté zprávě IPCC s mediánem,
          červeně novější výpočty s modely CMIP6, u kterých práce medián neuvádí. Šířku rozpětí 95 % přebíráme
          z textu práce, popisek jejího rozšířeného obr. 5 uvádí 90 %.
          <FigureSource>
            Graf Klimatologie.eu podle
          práce <SourceLink id={glambie}>GlaMBIE Team (2025), rozšířený obr. 5</SourceLink>, CC BY 4.0.
          </FigureSource>
        </Figure>
        <p>
          Novější výpočty s klimatickými modely z mezinárodního porovnání CMIP6, které jsou kalibrované na výškových mapách jednotlivých
          ledovců, dávají k roku 2040 rozpětí 32 až 67 mm od roku 2000. S měřením souhlasí podle GlaMBIE lépe,
          a to i v jednotlivých oblastech. Podstatná odchylka zůstává v Antarktidě a na subantarktických ostrovech,
          kde měření ukazují výrazně menší úbytek než modely. Může to být tím, že modely započítávají i led pod
          hladinou moře, který měření nezahrnují <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl Comparison with IPCC estimates, rozšířený obr. 5b a doplňkový obr. 21)</SourceLink>.
        </p>
        <p>
          Starší soubor GlacierMIP2 se od měření regionálně lišil víc. V ruské Arktidě, ve Střední Asii a v západní
          části Jižní Asie počítal větší úbytek, než ukazují měření. V jižních Andách a na Novém Zélandu naopak
          podstatně menší <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl Comparison with IPCC estimates a doplňkový obr. 20)</SourceLink>.
        </p>
        <p>
          Druhou zkouškou je dnešní tempo úbytku. Modely GloGEM a OGGM, nastavené na měření jednotlivých ledovců,
          počítají pro současnost úbytek kolem 350 až 400 kilometrů krychlových ledu ročně. Po převodu objemu na
          hmotnost to podle autorů dobře souhlasí s měřeným úbytkem 298 ± 24 gigatun ročně v letech 2015 až
          2019. Shoda je ale zčásti daná tím, že modely byly na stejný soubor měření kalibrované <SourceLink id={zekollari24}>(Zekollari a kol. 2024, srovnání s měřením Hugonneta a kol.)</SourceLink>.
        </p>
        <p>
          Nezávislejší je zkouška proti měřením, která do kalibrace nevstoupila. Alpský model byl kalibrován
          na výškových mapách a ověřen na 1 302 ročních bilancích ledovců změřených tyčemi a sondami <SourceLink id={zekollari19}>(Zekollari a kol. 2019, oddíly 4.1 a 4.4.2 a obr. 4)</SourceLink>.
        </p>
        <p>
          Typická
          odchylka jedné roční bilance, vyjádřená jako mediánová absolutní odchylka, činila 0,67 metru vodního
          ekvivalentu, tedy vrstvy vody, která by vznikla roztáním ztraceného ledu. Střední kvadratická chyba, ve
          které mají větší váhu velké odchylky, byla 0,74 metru. Celkový průměrný rozdíl byl jen −0,09 metru. Úbytek plochy alpských
          ledovců v letech 2003 až 2017 model mírně podcenil <SourceLink id={zekollari19}>(Zekollari a kol. 2019, oddíly 4.1 a 4.4.2 a obr. 4)</SourceLink>.
        </p>
        <p>
          Pro hlavní odpověď z toho plynou dva závěry. Medián staršího souboru GlacierMIP2 s měřením v mezích
          nejistoty souhlasí, jeho nejnižší výpočty ale skutečný úbytek už překonal. Novější výpočty, ze kterých
          vychází hlavní výsledek, jsou kalibrovány na zrychlující se úbytek z let 2000 až 2019 a s měřením
          souhlasí lépe. Kalibrace však zaručuje shodu jen pro dosavadní podnebí. Pro mnohem teplejší konec
          století stojí výsledek na fyzice modelů.
        </p>

        <h2 id="rozdily-studii">Novější výpočty dávají větší úbytek než starší soubor modelů</h2>
        <p>
          Hlavní výsledek lze porovnat s dalšími pracemi, které používají jiné sestavy modelů ledovců. Tabulka shrnuje jejich definice
          a výsledky. Většina z nich počítá ztrátu hmotnosti od roku 2015 do roku 2100. Jedna z nich uvádí
          ztrátu objemu, což při stejné hustotě ledu odpovídá stejnému procentu. Alpský výpočet a dlouhodobé
          srovnání GlacierMIP3 začínají později.
        </p>
        <StudyTable />
        <p>
          Graf staví výsledky tří světových prací pro nízké a velmi vysoké emise vedle sebe. Starší soubor
          GlacierMIP2 dává při nízkých emisích 18 ± 13 %. Novější práce s modely PyGEM-OGGM, GloGEM a OGGM dávají
          25 až 29 %. Rozdíl trvá i tehdy, když Rounce a kol. počítali se stejnými staršími scénáři RCP jako
          GlacierMIP2 <SourceLink id={marzeion}>(Marzeion a kol. 2020, tabulka 2)</SourceLink> <SourceLink id={rounce}>(Rounce a kol. 2023, tabulka 1)</SourceLink> <SourceLink id={zekollari24}>(Zekollari a kol. 2024, abstrakt)</SourceLink>.
        </p>
        <Figure id="graf-studie" file="srovnani-studii" height={420}
          alt="Ztráta ledovců mezi lety 2015 a 2100 podle tří prací. Marzeion a kol. 2020: 18 ± 13 % při RCP2.6 a 36 ± 20 % při RCP8.5. Rounce a kol. 2023: 26 a 43 % pro scénáře RCP, 28 a 44 % pro scénáře SSP. Zekollari a kol. 2024: 25 a 46 % s modelem GloGEM, 29 a 54 % s modelem OGGM.">
          Ztráta hmotnosti nebo objemu světových ledovců mezi lety 2015 a 2100. Modře nízké emise (RCP2.6 nebo
          SSP1-2.6), červeně velmi vysoké emise (RCP8.5 nebo SSP5-8.5). Plné úsečky jsou 95% intervaly
          spolehlivosti, čárkované u souboru GlacierMIP2 90% interval.
          <FigureSource>
            Graf Klimatologie.eu podle
          prací <SourceLink id={marzeion}>Marzeion a kol. (2020)</SourceLink>, <SourceLink id={rounce}>Rounce a kol. (2023)</SourceLink> a <SourceLink id={zekollari24}>Zekollari a kol. (2024)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Příčinu rozdílu vidí autoři různě. Rounce a kol. uvádějí, že jejich
          výsledek pro nízké emise je o 11 mm hladiny, tedy o 14 %, vyšší než u GlacierMIP2, a to i po odečtení
          ledu pod hladinou moře. Připisují to měřením z let 2000 až 2019, na která model kalibrovali a která
          zachytila zrychlující se úbytek, a také lepšímu popisu fyzikálních dějů v modelu <SourceLink id={rounce}>(Rounce a kol. 2023, oddíl o srovnání s dřívějšími studiemi)</SourceLink>.
        </p>
        <p>
          Zekollari a kol. rovněž
          dostávají při srovnatelném zadání větší úbytek než GlacierMIP2. Příčinu ale hledají hlavně ve výběru
          modelů ledovců, nikoli ve vstupních údajích o ledovcích a v klimatických datech <SourceLink id={rounce}>(Rounce a kol. 2023, oddíl o srovnání s dřívějšími studiemi)</SourceLink> <SourceLink id={zekollari24}>(Zekollari a kol. 2024, srovnání s GlacierMIP2 a závěr)</SourceLink>.
        </p>
        <p>
          Shoda novějších prací má menší váhu, než by se mohlo zdát. Rounce a kol. i Zekollari a kol. používají
          model OGGM, kalibrují na stejná družicová měření z let 2000 až 2019 a pracují s dvanácti klimatickými
          modely CMIP6. Model GloGEM je odlišný model, kalibrovaný ale na stejná měření. Rozdíl mezi modely
          GloGEM a OGGM ukazuje, jak velkou nejistotu přináší samotný model ledovce. Při velmi vysokých emisích
          se jejich mediány liší o osm procentních bodů <SourceLink id={zekollari24}>(Zekollari a kol. 2024, abstrakt)</SourceLink>.
        </p>
        <p>
          Kalibrace na jednotlivé ledovce mění výsledek pro jednotlivý ledovec až o desítky procent, ve světovém
          součtu ale jen asi o 3 %. Chyby se mezi ledovci vyrovnávají. Pro odpověď na otázku z nadpisu je proto
          důležitější volba modelu a hlavně budoucí oteplení než přesné nastavení jednotlivých ledovců
          <SourceLink id={zekollari24}>(Zekollari a kol. 2024, abstrakt a obr. 4)</SourceLink>.
        </p>
        <p>
          Který zdroj nejistoty převažuje, se mění v čase. V souboru GlacierMIP2 převažovaly do poloviny století
          rozdíly mezi modely ledovců. Ve druhé polovině století se stala hlavním zdrojem nejistoty volba scénáře
          emisí. V roce 2100 má podobnou váhu jako rozdíly mezi modely ledovců a klimatickými modely dohromady.
          Přirozené kolísání podnebí je ve světovém součtu malé, v jednotlivých oblastech ale může být
          velké <SourceLink id={marzeion}>(Marzeion a kol. 2020, klíčová zjištění a oddíly 4.2 a 6)</SourceLink>.
        </p>

        <ValuesTable />

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Spolehlivost odpovědi závisí na třech vlivech. Do poloviny století rozhodují hlavně rozdíly mezi
          modely ledovců, později budoucí emise a rozdíly mezi klimatickými modely. Kalibrace na družicová měření
          z let 2000 až 2019 přiblížila výpočty dosavadnímu úbytku v jednotlivých oblastech. Nezaručuje ale,
          že modely správně zachytí reakci ledovců na mnohem teplejší podnebí. Výsledky pro ledovce končící
          v moři jsou nejistější, protože jejich rozpětí zahrnuje nejistotu odlamování ker jen zčásti.
          Medián staršího souboru GlacierMIP2 dával pro roky 2007 až 2023 o něco větší úbytek než měření,
          v mezích nejistoty s ním ale souhlasí <SourceLink id={marzeion}>(Marzeion a kol. 2020, oddíl 6)</SourceLink> <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály, odlamování ker)</SourceLink> <SourceLink id={glambie}>(GlaMBIE Team 2025, oddíl Comparison with IPCC estimates)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Co znamenají rozpětí.</strong> Hlavní výsledek uvádí 95% interval spolehlivosti kolem
            mediánu. Zahrnuje rozdíly mezi klimatickými modely a nejistotu nastavení modelu ledovců, kterou autoři
            vyjádřili 50 výpočty pro každý klimatický model a scénář. Nezahrnuje rozdíly mezi různými modely
            ledovců, protože práce používá jediný. Ty ukazuje až srovnání studií. Soubor GlacierMIP2 uvádí 90%
            interval, alpský výpočet jednu směrodatnou odchylku a GlacierMIP3 rozpětí od 17. do 83. percentilu.
            Proto se tato rozpětí nedají přímo srovnat <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály)</SourceLink> <SourceLink id={marzeion}>(Marzeion a kol. 2020, oddíl 5)</SourceLink>.
          </p>
          <p>
            <strong>Seskupení podle oteplení.</strong> Do úrovně oteplení o 1,5 °C patří výpočty s oteplením
            o 1,25 až 1,75 °C, do ostatních úrovní výpočty v rozmezí půl stupně. Výsledek pro danou úroveň je
            proto průměrem přes rozmezí teplot a přes klimatické modely, které se do něj trefily <SourceLink id={rounceSm}>(Rounce a kol. 2023, doplňkové materiály)</SourceLink>.
          </p>
          <p>
            <strong>Led pod hladinou moře.</strong> Příspěvek k hladině moře v hlavní práci je snížen o 17 až
            24 mm, protože led ledovců končících v moři leží zčásti pod hladinou. Starší soubory tuto opravu
            nedělaly. Jejich milimetry proto nejsou přímo srovnatelné, procenta hmotnosti ano <SourceLink id={rounce}>(Rounce a kol. 2023, tabulka 1)</SourceLink>.
          </p>
          <p>
            <strong>Výchozí hmotnost.</strong> Kolik ledu ledovce obsahují, se měří jen nepřímo. V souboru
            GlacierMIP2 se hmotnost roku 2015 mezi modely lišila od 391 do 551 mm hladiny moře. Procento ztráty
            se proto u různých modelů vztahuje k různě velkému základu <SourceLink id={marzeion}>(Marzeion a kol. 2020, oddíl 3)</SourceLink>.
          </p>
          <p>
            <strong>Regionální odchylky.</strong> Starší soubor GlacierMIP2 se v některých oblastech od měření odchyluje
            v obou směrech. U novějších výpočtů zůstává podstatná odchylka v Antarktidě a na subantarktických
            ostrovech. Ve světovém součtu se odchylky zčásti vyrovnávají, pro jednotlivou oblast
            ale mohou být podstatné. Měření GlaMBIE mají sloužit k další kalibraci a zúžení rozpětí
            projekcí <SourceLink id={glambie}>(GlaMBIE Team 2025, abstrakt a oddíl Comparison with IPCC estimates)</SourceLink>.
          </p>
          <p>
            <strong>Vývoj po roce 2100.</strong> Výsledky GlacierMIP3 platí pro teplotu, která se ustálí
            a dlouho nemění. Skutečné oteplení se bude vyvíjet postupně a může se i snižovat. Čísla proto
            ukazují, kam ledovce při dané teplotě směřují, nikoli jejich stav v určitém roce <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025, hlavní text)</SourceLink>.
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
            Ledovce mimo grónský a antarktický příkrov ztratí mezi lety 2015 a 2100 přibližně čtvrtinu až
            polovinu své hmotnosti. Při oteplení o 1,5 °C oproti letům 1850–1900 jde o 26 ± 6 %, při oteplení
            o 4 °C o 41 ± 11 %. Hladinu moře tím zvednou o 90 až 154 mm. Výpočty s modely GloGEM a OGGM dávají
            při stejných scénářích emisí podobná čísla, jsou však kalibrované na stejná měření <SourceLink id={rounce}>(Rounce a kol. 2023)</SourceLink> <SourceLink id={zekollari24}>(Zekollari a kol. 2024)</SourceLink>.
          </p>
          <p>
            Úbytek řídí oteplení a zpožděná odezva ledovců. Ztráta roste s oteplením téměř přímo úměrně. Velká
            část úbytku do roku 2100 je už daná dosavadním oteplením. I při dnešní teplotě by ledovce nakonec
            ztratily 39 % hmotnosti roku 2020. Po ustálení zachová oteplení o 1,5 °C dvakrát víc ledu než
            oteplení o 2,7 °C <SourceLink id={glaciermip3}>(Zekollari, Schuster a kol. 2025)</SourceLink>.
          </p>
          <p>
            Tempo úbytku při oteplení o 1,5 °C vyvrcholí kolem roku 2035. Při silnějším oteplení poroste do
            konce století. Při oteplení o 1,5 °C zmizí do roku 2100 téměř polovina ledovců světa, hlavně malých
            horských. Ve střední Evropě, kam patří Alpy, ztratí ledovce do roku 2100 i při nízkých emisích
            většinu ledu. V Česku ledovce nejsou <SourceLink id={rounceSm}>(Rounce a kol. 2023, tabulka S5)</SourceLink> <SourceLink id={zekollari19}>(Zekollari a kol. 2019)</SourceLink>.
          </p>
          <p>
            Výpočty obstály proti měření. Do konce roku 2023 zvedly ledovce hladinu o 18,1 mm od roku 2000.
            Medián staršího souboru modelů použitého v šesté zprávě IPCC dával pro roky 2007 až 2023 o něco větší
            úbytek než měření, v mezích nejistoty s ním ale souhlasí. Nejnižší výpočty už skutečný úbytek překonal. Novější výpočty
            kalibrované na družicová měření s měřením souhlasí lépe a do roku 2100 dávají větší ztrátu. Celosvětovému výsledku
            se tak dá věřit v rozsahu uvedených rozpětí. Pro jednotlivé oblasti a pro ledovce končící v moři je
            nejistější <SourceLink id={glambie}>(GlaMBIE Team 2025)</SourceLink> <SourceLink id={marzeion}>(Marzeion a kol. 2020)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
