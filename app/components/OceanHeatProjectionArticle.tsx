import type { ReactNode } from "react";
import data from "../../public/media/projekce/ohrev-svetoveho-oceanu/data.json";
import own from "../../public/media/projekce/ohrev-svetoveho-oceanu/souhrn.json";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/ohrev-svetoveho-oceanu";
const observation = "/pozorovani/tepelny-obsah-oceanu/";
const vogt = "DOI_10_5194_esd_16_1453_2025";
const vogtData = "DOI_10_5281_zenodo_15693980";
const vogtEfficiency = "DOI_10_5194_os_21_1081_2025";
const wu = "DOI_10_1029_2026GL123530";
const cheng = "DOI_10_1126_science_aav7619";
const pan = "DOI_10_1007_s00376_026_5876_0";
const schuckmann = "DOI_10_5194_essd_15_1675_2023";
const forster = "DOI_10_5194_essd_18_3889_2026";
const bourgeois = "DOI_10_1038_s41467_022_27979_5";
const kuhlbrodt = "DOI_10_1175_JCLI_D_22_0468_1";
const smith = "DOI_10_5194_esd_17_893_2026";
const ehlert = "DOI_10_5194_esd_9_197_2018";
const gorte = "DOI_10_1029_2024EF004475";
const soto = "DOI_10_1007_s00382_019_05105_4";
const volosciuk = "DOI_10_1038_srep32450";
const oneill = "DOI_10_5194_gmd_9_3461_2016";
const ipcc = "DOI_10_1017_9781009157896_011";
const ipccData = "DOI_10_5285_439ccb0b0eb04c17b5c6897fb9cb550b";
const ownData = "DATA_Projekce_Ohrev_Oceanu_2026";
const number = (value: number) => Math.round(value).toLocaleString("cs-CZ");
const ownKey = { "SSP1-2.6": "ssp126", "SSP2-4.5": "ssp245", "SSP3-7.0": "ssp370", "SSP5-8.5": "ssp585" } as const;

type FigureFile = { href: string; label: string };
type FigureProps = { id: string; file: string; height: number; alt: string; files?: FigureFile[]; children: ReactNode };

const figureFiles: FigureFile[] = [
  { href: `${media}/data.json`, label: "data z publikací" },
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
      <summary>Číselné hodnoty pro čtyři scénáře před zúžením a po něm</summary>
      <div className={styles.tableScroll}>
        <table className={styles.table}>
          <caption>Teplo pohlcené celým oceánem v letech 2024 až 2100 v zettajoulech</caption>
          <thead>
            <tr>
              <th scope="col">Scénář</th>
              <th scope="col">Zúžený odhad</th>
              <th scope="col">Původní soubor modelů</th>
              <th scope="col">Náš přepočet, medián</th>
            </tr>
          </thead>
          <tbody>
            {data.projection.rows.map(row => (
              <tr key={row.scenario}>
                <th scope="row">{row.label}<small>{row.scenario}, {row.models} modelů</small></th>
                <td>{number(row.constrained)} ± {row.constrainedCI}</td>
                <td>{number(row.prior)} ± {row.priorCI}</td>
                <td>{number(own.scenarios[ownKey[row.scenario as keyof typeof ownKey]].total2024_2100.median)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p>
        První dva číselné sloupce uvádí práce v tabulce A2 jako střed a za znaménkem ± pravděpodobné rozpětí, do
        kterého má spadat 66 % možných hodnot. Poslední sloupec je náš vlastní medián ze stejných výstupů
        modelů <SourceLink id={vogt}>(Vogt a kol. 2025, tabulka A2)</SourceLink> <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
      </p>
    </details>
  );
}

function OwnCalculation() {
  return (
    <details className="method-details">
      <summary>Data a postup pro zopakování</summary>
      <p>
        Ze souborů lze znovu nakreslit všechny grafy článku a zopakovat náš přepočet výstupů 28 modelů.
      </p>
      <p>
        Autoři hlavní práce zveřejnili pro každý model měsíční součet tepla, které prošlo hladinou celého oceánu.
        Z každého modelu je k dispozici jeden výpočet historie a jeden výpočet pro každý scénář. Celkem jde
        o 25 modelů pro nízké emise, 26 pro střední, 24 pro vysoké a 28 pro velmi
        vysoké <SourceLink id={vogtData}>(data Vogt a kol. 2025)</SourceLink>.
      </p>
      <p>
        Měsíční hodnoty jsme sečetli do let a od každého roku odečetli průměr celého kontrolního výpočtu téhož
        modelu. Autoři odečítají jen tu část kontrolního výpočtu, která časově odpovídá danému období. Naše mediány
        jsou proto až o 2,5 % vyšší než publikované a zúžené odhady až o 1,5 %. Pořadí scénářů ani závěry se tím
        nemění. Do hlavního výsledku článku jsme převzali publikovaná čísla. Vlastní přepočet používáme tam, kde práce potřebné období
        neuvádí, tedy pro průběh v čase, vývoj po roce 2100, srovnání s měřením a srovnání studií.
      </p>
      <FileList files={[
        { href: `${media}/data.json`, label: "data z publikací s původem každé hodnoty" },
        { href: `${media}/modely.csv`, label: "hodnoty jednotlivých modelů" },
        { href: `${media}/prubeh.csv`, label: "průběh v čase" },
        { href: `${media}/prodlouzeni.csv`, label: "prodloužené výpočty" },
        { href: `${media}/mereni.csv`, label: "srovnání s měřením" },
        { href: `${media}/mapa.csv`, label: "data mapy" },
        { href: `${media}/souhrn.json`, label: "souhrnné hodnoty" },
        { href: `${media}/vypocet.py`, label: "skript výpočtu" },
        { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
      ]} />
    </details>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Práce o budoucím ohřevu světového oceánu a jejich definice</caption>
      <thead>
        <tr>
          <th scope="col">Práce a postup</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Část oceánu</th>
          <th scope="col">Období</th>
          <th scope="col">Zadání</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Vogt a kol. 2025<small>28 modelů CMIP6, zúžení podle plochy ledu u Antarktidy</small></th>
          <td>1 244 ± 141 a 2 595 ± 208 ZJ</td>
          <td>Celý oceán</td>
          <td>Součet let 2024–2100</td>
          <td>Nízké (SSP1-2.6) a velmi vysoké emise (SSP5-8.5)</td>
          <td>Střed, za znaménkem ± rozpětí pro 66 % možných hodnot</td>
        </tr>
        <tr>
          <th scope="row">IPCC 2021<small>dvouvrstvý model s citlivostí klimatu podle hodnocení IPCC</small></th>
          <td>1 180 (990 až 1 420) a 2 230 (1 920 až 2 640) ZJ</td>
          <td>Celý oceán</td>
          <td>2081–2100 proti 1995–2014</td>
          <td>Nízké (SSP1-2.6) a velmi vysoké emise (SSP5-8.5)</td>
          <td>Medián a prostřední dvě třetiny výsledků (17. až 83. percentil)</td>
        </tr>
        <tr>
          <th scope="row">IPCC 2021<small>modely CMIP6 bez zúžení</small></th>
          <td>1 060 (800 až 1 310) a 1 890 (1 600 až 2 290) ZJ</td>
          <td>Do hloubky 2 000 m</td>
          <td>2081–2100 proti 1995–2014</td>
          <td>Nízké (SSP1-2.6) a velmi vysoké emise (SSP5-8.5)</td>
          <td>Medián a prostřední dvě třetiny výsledků (17. až 83. percentil)</td>
        </tr>
        <tr>
          <th scope="row">Cheng a kol. 2019<small>starší generace modelů CMIP5</small></th>
          <td>1 037 a 2 020 ZJ</td>
          <td>Do hloubky 2 000 m</td>
          <td>2081–2100 proti 1991–2005</td>
          <td>Nízké (RCP2.6) a velmi vysoké emise (RCP8.5)</td>
          <td>Průměr modelů, rozpětí je v práci jen v obrázku</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function OceanHeatProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Světový oceán pohltí v letech 2024 až 2100 dalších 1 244 ± 141 zettajoulů tepla při nízkých emisích
          skleníkových plynů a 2 595 ± 208 zettajoulů při velmi vysokých. Je to přibližně trojnásobek, respektive
          více než šestinásobek tepla, které v něm přibylo mezi lety 1971 a 2018. Číslo za znaménkem ±
          vymezuje na obě strany pravděpodobné rozpětí, do kterého má spadat 66 % možných hodnot, tedy asi dvě třetiny. Odhad vychází z 28 klimatických modelů a zužuje
          jej měření mořského ledu u Antarktidy <SourceLink id={vogt}>(Vogt a kol. 2025, tabulka A2)</SourceLink> <SourceLink id={ipcc}>(IPCC 2021, kapitola 9, shrnutí kapitoly)</SourceLink>.
        </p>
        <p>
          Odpověď není jedno číslo ze dvou důvodů. Nikdo neví, kolik skleníkových plynů lidstvo vypustí, a modely
          se liší v tom, kolik tepla při stejných emisích do oceánu propustí. Pozoruhodná je dolní mez. Ani rychlé
          snížení emisí ohřev oceánu v tomto století nezastaví, protože oceán na oteplení povrchu odpovídá
          s velkým zpožděním.
        </p>
        <p>
          Výklad začíná tím, kolik tepla už oceán přijal a proč. Potom ukazuje, jak projekce vzniká a jak do ní
          vstupuje měření, co vychází pro jednotlivé scénáře, kam se teplo uloží a co se děje po roce 2100. Závěrečná část
          porovnává výpočty s měřením a jednotlivé studie mezi sebou.
        </p>

        <h2 id="vychozi-stav">Od roku 1971 přibylo v oceánu asi 400 zettajoulů tepla</h2>
        <p>
          Obsah tepla v oceánu se zjišťuje z teploty vody. Plováky, lodě a bóje měří teplotu v různých hloubkách
          a z její změny, hmotnosti vody a množství tepla potřebného k jejímu ohřátí se spočítá, kolik energie
          přibylo. Celý postup popisuje oddíl
          o <a className="text-link" href={`${observation}#soucet-tepla`}>převodu teploty na teplo</a>.
          Výsledkem je vždy změna proti zvolenému období, nikoli veškeré teplo, které voda obsahuje.
        </p>
        <p>
          Změnu uvádíme v zettajoulech se zkratkou ZJ. Jeden zettajoule je tisíc miliard miliard joulů, tedy
          jednička s 21 nulami. Lépe si jej představíme podle teploty. Kdyby v horních dvou kilometrech oceánu přibylo
          2 020 ZJ, ohřála by se tato vrstva v průměru asi o 0,78 °C <SourceLink id={cheng}>(Cheng a kol. 2019)</SourceLink>.
        </p>
        <p>
          Mezi lety 1971 a 2018 přibylo v celém oceánu od hladiny ke dnu 396 ZJ, s pravděpodobným rozpětím 329
          až 463 ZJ. Toto číslo je souhrnem několika nezávisle zpracovaných souborů měření <SourceLink id={ipcc}>(IPCC 2021, kapitola 9, shrnutí kapitoly)</SourceLink>.
        </p>
        <p>
          Jiná
          inventura tepla došla pro celou Zemi v letech 1971 až 2020 k přírůstku 381 ± 61 ZJ, kde za znaménkem ± stojí nejistota
          měření uvedená autory, a oceánu z něj
          přisoudila téměř devět desetin <SourceLink id={schuckmann}>(von Schuckmann a kol. 2023, abstrakt)</SourceLink>. Dále
          používáme první údaj jako měřítko pro budoucnost.
        </p>
        <p>
          Tempo ohřevu roste. Od roku 2005 se přítok tepla do horních dvou kilometrů zvyšuje asi dvakrát rychleji
          než v dlouhodobém průměru od roku 1960. Jen mezi roky 2024 a 2025 přibylo v této vrstvě
          přibližně 23 ± 8 ZJ <SourceLink id={pan}>(Pan a kol. 2026)</SourceLink>.
        </p>

        <h2 id="co-ridi">Oceán se ohřívá, dokud Země přijímá víc energie, než vydává</h2>
        <p>
          Skleníkové plyny brzdí odchod tepla do vesmíru. Země proto přijímá ze Slunce víc energie, než kolik jí
          sama vyzáří. Tento rozdíl se nazývá energetická nerovnováha. V letech 2006 až 2025 činil v průměru 1,04
          wattu na každý metr čtvereční zemského povrchu, s rozpětím 0,82 až 1,25 wattu <SourceLink id={forster}>(Forster a kol. 2026, oddíl 6)</SourceLink>. Proč
          většina přebytku končí v oceánu, vysvětluje oddíl
          o <a className="text-link" href="/mechanismy/energeticka-bilance-zeme/#nerovnovaha-a-teplota">ukládání energie ve
          vodě</a>.
        </p>
        <p>
          Nerovnováha zmizí teprve tehdy, když se povrch oteplí natolik, že bude vyzařovat o chybějící energii víc.
          Oceán tento okamžik oddaluje. Teplo z hladiny odvádí do hloubky, a povrch se proto otepluje pomaleji. Dokud se
          hluboká voda ohřívá, nerovnováha trvá. Obsah tepla v oceánu tak roste i v době, kdy
          se teplota vzduchu už nemění <SourceLink id={smith}>(Smith a kol. 2026, oddíl 3.3 a obr. 7)</SourceLink>.
        </p>
        <p>
          O tom, kolik tepla se dostane do hloubky, rozhoduje hlavně Jižní oceán. Mezi 30. a 55. stupněm jižní
          šířky se studená voda, která u Antarktidy vystoupila k hladině, ohřeje a znovu se zanoří. Toto pásmo tvoří asi pětinu
          plochy oceánu, ale ve výpočtech pro roky 1850 až 2005 pohltilo přibližně polovinu přebytečného tepla <SourceLink id={bourgeois}>(Bourgeois a kol. 2022)</SourceLink>. Celou
          cestu tepla popisuje článek
          o <a className="text-link" href="/mechanismy/pohlcovani-a-presun-tepla-oceanem/#zanorovani">zanořování vody
          a přenosu tepla oceánem</a>.
        </p>
        <p>
          Právě v tomto pásmu se modely rozcházejí. Teplejší nebo méně slaná voda je lehčí a drží se nahoře. Čím
          ostřeji jsou vrstvy vody oddělené, tím méně vody se zanoří a tím méně tepla se dostane dolů. Srovnání 28
          modelů ukazuje, že rozdělení vrstev v Jižním oceánu a síla tamního proudění společně určují, kolik tepla
          oceán pohltí na každý stupeň oteplení <SourceLink id={vogtEfficiency}>(Vogt a kol. 2025b)</SourceLink>.
        </p>

        <h2 id="vypocet">Výpočet sečte teplo, které projde hladinou oceánu</h2>
        <p>
          Zadáním výpočtu jsou scénáře SSP (Shared Socioeconomic Pathways, sdílené socioekonomické cesty). Popisují
          možný vývoj společnosti a z něj plynoucí emise. Nízké emise (SSP1-2.6) předpokládají rychlé snižování,
          střední (SSP2-4.5) pozvolný pokles po polovině století, vysoké (SSP3-7.0) a velmi vysoké
          (SSP5-8.5) další růst <SourceLink id={oneill}>(O’Neill a kol. 2016)</SourceLink>. Žádný ze scénářů není předpovědí. Podrobně je
          představuje <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">projekce globálního
          oteplení</a>.
        </p>
        <p>
          Nástrojem jsou klimatické modely. Předepsané mají množství skleníkových plynů a částic v ovzduší. Samy
          počítají záření, vítr, oblačnost, mořský led, proudění a teplotu vody ve všech hloubkách. Hlavní výsledek
          používá 28 modelů z mezinárodního porovnání klimatických modelů CMIP6 (Coupled Model Intercomparison Project,
          šestá fáze). V tomto porovnání dostávají všechny týmy stejné zadání. Stavbu modelu si každý tým volí
          sám <SourceLink id={vogt}>(Vogt a kol. 2025, oddíl o metodách a tabulka A1)</SourceLink>.
        </p>
        <p>
          Změna obsahu tepla se dá zjistit na hladině. Všechno teplo, které do oceánu
          přibude shora, musí hladinou projít. Autoři proto v každém modelu sečetli čistý tok tepla mezi vzduchem
          a vodou přes celou plochu oceánu a přes všechny měsíce. Zahrnuje sluneční a tepelné záření, výpar
          a přímý ohřev od vzduchu. Výsledek platí pro oceán od hladiny ke
          dnu <SourceLink id={vogt}>(Vogt a kol. 2025, oddíl o metodách)</SourceLink>.
        </p>
        <p>
          Od součtu je třeba odečíst pomalý posun, který s emisemi nesouvisí. Hluboký oceán se v modelu ustaluje
          tisíce let a výpočet tak dlouho neběží. Každý tým proto spouští také kontrolní výpočet se stálým složením
          ovzduší z doby před průmyslovou revolucí. Co se mění i v něm, je vlastnost modelu. Teprve rozdíl obou
          výpočtů vyjadřuje vliv lidské činnosti <SourceLink id={vogt}>(Vogt a kol. 2025, oddíl o metodách)</SourceLink>.
        </p>
        <Figure id="vypocet-schema" file="vypocet" height={432}
          alt="Schéma šesti kroků: scénář emisí, klimatický model, tok tepla přes hladinu, odečtení kontrolního výpočtu, součet přes oceán a roky 2024 až 2100 ve 28 modelech a zúžení podle naměřené plochy ledu u Antarktidy.">
          Cesta od scénáře k číslu v článku. Modře jsou kroky, které do výpočtu vnášejí předpoklad nebo měření,
          zeleně kroky, které počítají modely nebo jejich zpracování.
          <FigureSource>
            Schéma Klimatologie.eu podle
          práce <SourceLink id={vogt}>Vogt a kol. (2025)</SourceLink>.
          </FigureSource>
        </Figure>

        <h3 id="zuzeni">Led u Antarktidy ukazuje, které modely ohřev podceňují</h3>
        <p>
          Poslední krok schématu využívá měření. Autoři hledali veličinu, kterou lze dnes pozorovat a která
          v modelech souvisí s budoucím ohřevem. Našli ji v ploše mořského ledu kolem Antarktidy na konci tamního
          léta, v lednu a únoru. Modely, které mají v letech 1980 až 2020 více ledu, pohltí do konce století více
          tepla <SourceLink id={vogt}>(Vogt a kol. 2025, oddíl 3)</SourceLink>.
        </p>
        <p>
          Led v tomto vztahu slouží jako ukazatel výchozího stavu celé jižní polokoule. Model s větší plochou ledu má na jihu
          chladnější moře a více oblačnosti. Při oteplování má proto co ztratit. Ledu a mraků ubude víc, moře
          pohltí víc slunečního záření a oteplení se během desetiletí rozšíří na sever. Model, který má ledu málo už
          na začátku, tuto část změny přeskočí. Autoři řetězec příčin označují za věrohodný, vyvozují ho ale ze
          srovnání modelů <SourceLink id={vogt}>(Vogt a kol. 2025, oddíly 3 a 4)</SourceLink>.
        </p>
        <Figure id="graf-zuzeni" file="zuzeni" height={372}
          alt="Bodový graf 28 modelů. Modely s plochou ledu blízkou nule pohltí při velmi vysokých emisích asi 2 200 ZJ, modely s plochou kolem 8 milionů kilometrů čtverečních přes 3 000 ZJ. Naměřené ploše 4,41 milionu odpovídá na přímce přibližně 2 630 ZJ.">
          Každý kroužek je jeden model při velmi vysokých emisích. Vodorovně je průměrná plocha ledu v lednu
          a únoru, svisle teplo pohlcené v letech 2024 až 2100. Čárkovaná přímka vystihuje vztah mezi nimi. Svislá
          modrá čára je družicové měření, modrý pás jeho nejistota 1 milion km², kterou autoři zvolili záměrně širokou.
          <FigureSource>
            Graf a výpočet Klimatologie.eu z dat 28 modelů <SourceLink id={vogtData}>(data Vogt a kol. 2025, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Graf ukazuje, jak zúžení funguje na jednom bodě. Družice naměřily průměrnou plochu 4,41 milionu kilometrů
          čtverečních. Většina modelů leží vlevo od této čáry, ledu tedy mají méně než skutečnost. V místě, kde přímka protíná
          naměřenou hodnotu, vychází větší ohřev, než jaký dává prostřední model souboru. Náš přepočet zde dává 2 633 ZJ,
          publikovaný zúžený odhad je 2 595 ZJ <SourceLink id={vogt}>(Vogt a kol. 2025, tabulka A2)</SourceLink> <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
        </p>

        <h2 id="co-vychazi">Při velmi vysokých emisích pohltí oceán dvakrát více tepla než při nízkých</h2>
        <p>
          Hlavní výsledek je součet tepla za roky 2024 až 2100. Graf jej uvádí pro čtyři scénáře a nahoře připojuje naměřený
          přírůstek z let 1971 až 2018, aby bylo vidět měřítko. Pod každým zúženým odhadem je šedě původní soubor modelů bez zúžení.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={372}
          alt="Teplo pohlcené oceánem v letech 2024 až 2100: 1 244 ± 141 ZJ při nízkých emisích, 1 678 ± 129 ZJ při středních, 2 193 ± 270 ZJ při vysokých a 2 595 ± 208 ZJ při velmi vysokých. V letech 1971 až 2018 bylo naměřeno 396 ZJ.">
          Hlavní výsledek. Barevné kosočtverce s úsečkou jsou odhady zúžené podle plochy ledu u Antarktidy, šedé
          kroužky s čárkovanou úsečkou původní soubor modelů. Všechny úsečky jsou pravděpodobná rozpětí. Plný modrý kruh je
          měření z let 1971 až 2018. Barvy scénářů jsou ve všech grafech stejné.
          <FigureSource>
            Graf Klimatologie.eu podle
          prací <SourceLink id={vogt}>Vogt a kol. (2025), tabulka A2</SourceLink> a <SourceLink id={ipcc}>IPCC (2021), kapitola 9</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Z grafu plyne dvojí zjištění. Přibližně polovina ohřevu, který nastane při velmi vysokých emisích, přijde i při nízkých. O druhé polovině rozhoduje, kolik skleníkových plynů lidstvo vypustí. Rozpětí odhadů při nízkých a velmi
          vysokých emisích se přitom vůbec nepřekrývají <SourceLink id={vogt}>(Vogt a kol. 2025, tabulka A2)</SourceLink>.
        </p>
        <p>
          Zúžení podle ledu posunulo odhad nahoru ve všech scénářích, ale s různou jistotou. Při velmi vysokých
          emisích je zúžený odhad o 14 % vyšší než střed původního souboru a rozpětí se zmenšilo o třetinu. Při nízkých emisích
          je posun jen 3 % a není statisticky průkazný. Dolní konec odpovědi tedy stojí na modelech samotných
          a měření jej jen potvrzuje <SourceLink id={vogt}>(Vogt a kol. 2025, abstrakt a tabulka A2)</SourceLink>.
        </p>
        <p>
          Teplejší voda zabírá větší objem, a ohřev proto zvedá hladinu moře. Uvedenému množství tepla odpovídá do
          konce století vzestup o 15,2 ± 1,7 cm při nízkých emisích a o 31,6 ± 2,5 cm při velmi vysokých, a to jen
          rozpínáním vody <SourceLink id={vogt}>(Vogt a kol. 2025, tabulka A2)</SourceLink>. Voda z tajícího ledu se
          přičítá zvlášť a patří do <a className="text-link" href="/projekce/vzestup-hladiny/">projekce hladiny
          moře</a>.
        </p>
        <ValuesTable />

        <h2 id="prubeh">Do roku 2040 se scénáře téměř neliší, na konci století trojnásobně</h2>
        <p>
          Součet za celé období neříká, kdy se scénáře rozejdou. Proto jsme ze zveřejněných výstupů modelů spočítali
          průběh rok po roce. Použili jsme jeden výpočet od každého modelu a zúžení podle ledu jsme zde
          neprováděli. Čáry proto končí o něco níž než hlavní výsledek <SourceLink id={vogtData}>(data Vogt a kol. 2025)</SourceLink>.
        </p>
        <Figure id="graf-prubeh" file="prubeh" height={372}
          alt="Změna obsahu tepla v oceánu od roku 1960 do roku 2100 proti konci roku 2023. Do roku 2040 čáry všech scénářů splývají. V roce 2100 leží mediány na 1 232, 1 558, 2 012 a 2 313 ZJ.">
          Obsah tepla v celém oceánu proti konci roku 2023. Plná modrá čára je měření do roku 2020, čárkované čáry
          jsou mediány modelů, tedy hodnoty, nad kterými i pod kterými leží polovina modelů. Před rokem 2024 jsou šedé. Barevné pásy ukazují
          prostřední dvě třetiny výsledků modelů (17. až 83. percentil) pro
          nízké a velmi vysoké emise. Měření jsme na modely navázali v roce 2020.
          <FigureSource>
            Graf a výpočet Klimatologie.eu
          z 24 až 28 modelů podle scénáře <SourceLink id={vogtData}>(data Vogt a kol. 2025, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Do roku 2040 čáry splývají. Oceán do té doby přijímá v mediánu 18 ZJ za rok při nízkých
          emisích a 19 ZJ při velmi vysokých. Ohřev v nejbližších patnácti letech tedy na zvoleném scénáři téměř nezávisí. Také hodnocení
          Mezivládního panelu pro změnu klimatu (IPCC) klade viditelné rozdělení scénářů až po
          roce 2040 <SourceLink id={ownData}>(data a skripty článku)</SourceLink> <SourceLink id={ipcc}>(IPCC 2021, oddíl 9.2.2.1)</SourceLink>.
        </p>
        <p>
          Na konci století je rozdíl v tempu mnohem větší než rozdíl v součtu. V letech 2081 až 2100 přibývá při nízkých emisích v mediánu 13 ZJ
          ročně, tedy přibližně tolik jako v modelech dnes. Při velmi vysokých emisích je to 41 ZJ. Nízké emise růst obsahu tepla
          nezastaví, ale zabrání jeho dalšímu zrychlování <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
        </p>

        <h2 id="kde">Nejvíc tepla se uloží v severním Atlantiku a v pásu kolem Antarktidy</h2>
        <p>
          Teplo se v oceánu nerozloží rovnoměrně. Mapa ukazuje, kolik wattů bude v průměru přibývat pod každým metrem
          čtverečním hladiny v horních 700 metrech. Vychází z rozdílu mezi lety 2005–2014 a 2091–2100, jak jej
          spočítaly modely pro zprávu IPCC. Je to průměr celého souboru modelů, takže drobné místní rozdíly mezi modely v něm
          zanikají <SourceLink id={ipccData}>(data k obr. 9.6 zprávy IPCC 2021)</SourceLink>.
        </p>
        <Figure id="graf-mapa" file="mapa" height={506}
          alt="Dvě mapy světa s rychlostí ohřevu horních 700 metrů oceánu. Při nízkých emisích převládají hodnoty 0,5 až 1 watt na metr čtvereční, při velmi vysokých 1 až 3 watty. Nejvyšší hodnoty jsou v západní části severního Atlantiku a v pásu mezi 40. a 50. stupněm jižní šířky.">
          Průměrná rychlost ohřevu horních 700 metrů oceánu do konce století. Čím tmavší červená, tím rychlejší ohřev, modrá
          znamená úbytek tepla, šedá pevninu nebo chybějící údaj. Obě mapy mají stejnou stupnici. Hodnoty jsou průměrem modelů
          a rozptyl mezi modely mapa neukazuje.
          <FigureSource>
            Upravila Klimatologie.eu, průměr
          polí 2° × 2° z <SourceLink id={ipccData}>dat k obrázku 9.6d a 9.6g zprávy IPCC (2021), CC BY 4.0</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při velmi vysokých emisích se nejrychleji ohřívá západ severního Atlantiku a pás mezi 40. a 50. stupněm jižní
          šířky. V obou oblastech se povrchová voda zanořuje a odnáší teplo dolů. Blíž k Antarktidě je ohřev
          pomalejší, protože tam z hloubky stoupá stará studená voda, která se
          s dnešním ovzduším ještě nesetkala <SourceLink id={ipcc}>(IPCC 2021, oddíl 9.2.2.1)</SourceLink> <SourceLink id={vogtEfficiency}>(Vogt a kol. 2025b)</SourceLink>.
        </p>
        <p>
          Jižně od Islandu se při nízkých emisích objevuje modrá skvrna. Horní vrstva zde teplo mírně ztrácí. Hodnocení IPCC spojuje pomalejší
          ohřev této oblasti se slábnutím proudění, které do ní z jihu přináší teplou vodu <SourceLink id={ipcc}>(IPCC 2021, oddíl 9.2.2.1)</SourceLink>. O kolik
          může toto proudění zeslábnout, rozebírá <a className="text-link" href="/projekce/atlanticka-cirkulace/">projekce
          atlantické cirkulace</a>.
        </p>

        <h2 id="po-roce-2100">Oceán se ohřívá ještě staletí po snížení emisí</h2>
        <p>
          Ohřev s koncem století neskončí. Několik týmů pokračovalo ve výpočtech do roku 2300, a to podle prodloužených
          scénářů. Také ve scénáři s velmi vysokými emisemi v nich vypouštění po roce 2100 postupně klesá. Pro
          nízké emise jsou v použitých datech tři takové výpočty, pro velmi vysoké čtyři. Každý pochází z jiného modelu. Tak malý
          počet nestačí na pravděpodobné rozpětí, a proto ukazujeme každý výpočet zvlášť <SourceLink id={vogtData}>(data Vogt a kol. 2025)</SourceLink> <SourceLink id={oneill}>(O’Neill a kol. 2016)</SourceLink>.
        </p>
        <Figure id="graf-po-roce-2100" file="po-roce-2100" height={352}
          alt="Teplo pohlcené oceánem od roku 2024 do konce roku 2299. Tři výpočty pro nízké emise končí mezi 2 146 a 3 930 ZJ, čtyři výpočty pro velmi vysoké emise mezi 9 853 a 15 494 ZJ. Všechny čáry rostou do konce.">
          Prodloužené výpočty do konce roku 2299. Každá čárkovaná čára je jeden výpočet jednoho modelu, rozptyl čar tedy
          ukazuje rozdíly mezi modely. Svislá tečkovaná čára označuje rok 2100. Hodnoty jsou v tisících zettajoulů.
          <FigureSource>
            Graf a výpočet Klimatologie.eu <SourceLink id={vogtData}>(data Vogt a kol. 2025, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Ve všech sedmi výpočtech obsah tepla roste až do konce. Při nízkých emisích oceán mezi roky 2024 a 2299
          pohltí 2 146 až 3 930 ZJ, tedy asi dvakrát až téměř třikrát více než do roku 2100. Při velmi vysokých
          emisích vychází 9 853 až 15 494 ZJ. Rozdíl mezi scénáři se tak po roce 2100 dál
          prohlubuje <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
        </p>
        <p>
          Totéž ukazují pokusy s klesajícím množstvím CO₂. Ve dvou modelech, které počítaly silné překročení
          teplotního cíle a následné odebírání CO₂ z ovzduší, oceán přijímal teplo i poté, co se teplota povrchu
          ustálila nebo klesla <SourceLink id={smith}>(Smith a kol. 2026, oddíl 3.3 a obr. 7)</SourceLink>. V jiném modelu zůstala
          mořská voda rozepnutá více než tisíc let po návratu CO₂ na hodnotu z doby před průmyslovou revolucí <SourceLink id={ehlert}>(Ehlert a Zickfeld 2018, abstrakt)</SourceLink>. Ohřev
          oceánu je tedy v měřítku lidských životů nevratný.
        </p>

        <h2 id="cesko">Do Česka se ohřev promítá přes Středozemní moře</h2>
        <p>
          Projekce obsahu tepla v oceánu pro Česko z podstaty věci neexistuje. Moře však ovlivňuje české počasí
          vláhou, kterou předává vzduchu. Nejbližším dobře prozkoumaným příkladem je Středozemní moře. Část tlakových níží, které přinášejí do střední Evropy silné deště, vzniká nad Janovským zálivem a postupuje kolem Alp
          k severovýchodu <SourceLink id={volosciuk}>(Volosciuk a kol. 2016)</SourceLink>.
        </p>
        <p>
          Jak se ohřeje samotné Středozemní moře, počítal soubor podrobných regionálních modelů Med-CORDEX. Pro střední emise měl pět
          výpočtů, pro velmi vysoké devět. Používá starší scénáře RCP (Representative Concentration
          Pathways, reprezentativní směry vývoje koncentrací). Stejné číslo v názvu znamená podobně silné působení na klima jako u scénářů SSP, průběh emisí ale není totožný. Výsledek vyjadřuje jako změnu teploty vody mezi lety 1980–2005 a 2075–2100, tedy v jiné
          veličině a proti jinému období než světový součet <SourceLink id={soto}>(Soto-Navarro a kol. 2020, tabulka 4)</SourceLink>.
        </p>
        <Figure id="graf-stredozemni-more" file="stredozemni-more" height={312}
          alt="Oteplení Středozemního moře do konce století. Hladina 1,2 ± 0,3 °C při středních a 2,7 ± 0,5 °C při velmi vysokých emisích, vrstva 150 až 600 metrů 1,4 ± 0,3 a 2,2 ± 0,4 °C, pod 600 metry asi 0,1 °C.">
          Změna průměrné teploty Středozemního moře v různých hloubkách. Kosočtverec je průměr výpočtů, čárkovaná úsečka
          jedna směrodatná odchylka, tedy obvyklá vzdálenost jednotlivého výpočtu od průměru. V nejhlubší vrstvě jsou
          jen dva výpočty pro střední emise a šest pro velmi vysoké.
          <FigureSource>
            Graf Klimatologie.eu
          podle práce <SourceLink id={soto}>Soto-Navarro a kol. (2020), tabulka 4</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Při velmi vysokých emisích se do hloubky 600 metrů oteplí Středozemní moře o více než dva stupně. Hlubší voda se do konce století téměř nemění, protože se k ní teplo nestačí dostat. Pro počasí je
          rozhodující hladina, ze které se voda vypařuje <SourceLink id={soto}>(Soto-Navarro a kol. 2020, tabulka 4)</SourceLink>.
        </p>
        <p>
          Co teplejší hladina znamená pro déšť, vyzkoušel řízený pokus s modelem ovzduší. Badatelé v něm změnili jen
          teplotu Středozemního a Černého moře z hodnot let 1970–1999 na hodnoty let 2000–2012. V oblasti, do které patří
          východ Česka, pak vzrostl denní úhrn letního deště, který se vrací jednou za 20 let, o 17 %. Pokus popisuje vliv
          oteplení, které už nastalo. Projekci českých srážek podle budoucího ohřevu moře jsme v otevřené původní práci
          nenašli <SourceLink id={volosciuk}>(Volosciuk a kol. 2016)</SourceLink>.
        </p>

        <p>
          Co teplejší moře působí korálům, včetně středomořských, sleduje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/beleni-a-obnova-koralu/">Bělení a obnova korálových útesů</a>. Tento článek zůstává u tepla uloženého ve vodě.
        </p>

        <h2 id="srovnani-s-merenim">Modely dosavadní ohřev celého oceánu vystihují, hloubku už méně</h2>
        <p>
          Projekci lze věřit tím víc, čím lépe stejné modely popsaly minulost. Srovnali jsme proto 28 modelů hlavní
          práce s inventurou naměřeného tepla za roky 1960 až 2020. Obojí platí pro celý oceán a je vyjádřeno proti
          průměru let 2006 až 2020, kdy bylo měření díky samočinným plovákům Argo nejúplnější <SourceLink id={vogtData}>(data Vogt a kol. 2025)</SourceLink> <SourceLink id={schuckmann}>(von Schuckmann a kol. 2023)</SourceLink>.
        </p>
        <Figure id="graf-mereni" file="srovnani-s-merenim" height={356}
          alt="Obsah tepla v oceánu v letech 1960 až 2020. Měření i medián 28 modelů rostou asi z minus 250 ZJ na plus 80 až 90 ZJ. Pás modelů je v šedesátých a sedmdesátých letech široký asi 200 ZJ.">
          Plná modrá čára je měření, tenké modré čáry vymezují jeho nejistotu. Čárkovaná červená čára je medián 28
          modelů a pás prostřední dvě třetiny jejich výsledků. Roky po roce 2014 počítaly modely podle scénáře velmi vysokých emisí, který se do
          roku 2020 od ostatních téměř neliší.
          <FigureSource>
            Graf a výpočet Klimatologie.eu z <SourceLink id={vogtData}>dat Vogt a kol. (2025)</SourceLink>,
          měření podle <SourceLink id={schuckmann}>von Schuckmann a kol. (2023)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Medián modelů a měření se téměř kryjí. Mezi roky 1971 a 2020 přibylo podle inventury 347 ZJ a podle
          mediánu modelů 348 ZJ. Taková shoda ale neplatí pro každý model. Prostřední dvě třetiny modelů dávají 300 až 444 ZJ,
          některé tedy minulý ohřev zřetelně přeceňují <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
        </p>
        <p>
          Přísnější zkouškou je projekce, která vznikla dřív než měření. Předchozí generace modelů CMIP5 počítala roky po
          roce 2005 už jen podle předpokládaných emisí. Pro horní dva kilometry dala v letech 2005 až 2017 tempo 0,68 ± 0,02 wattu na metr
          čtvereční, kde za znaménkem ± je nejistota uvedená v práci. Tři zpracování měření ukázala 0,54, 0,64 a 0,68 wattu. Starší projekce se tedy
          trefila do horního okraje měření. Práce přitom chybu modelů od chyby v předpokládaných
          emisích neoddělila <SourceLink id={cheng}>(Cheng a kol. 2019)</SourceLink>.
        </p>
        <p>
          Hůř modely rozdělují teplo podle hloubky. Ve čtyřech modelech CMIP6 přibylo mezi lety 1991 a 2014 ve vrstvě od
          700 do 2 000 metrů jen 7 až 36 ZJ, zatímco měření ukazuje 77 ZJ. Dva z těchto modelů zároveň příliš
          ohřály vrstvu nad ní, protože v nich do roku 1991 oteplování silně tlumily částice z průmyslu a potom rychle převládly skleníkové
          plyny <SourceLink id={kuhlbrodt}>(Kuhlbrodt a kol. 2023, tabulka 5)</SourceLink>.
        </p>
        <p>
          Nejnovější roky napovídají, kterým směrem se může výsledek posunout. Energetická nerovnováha z let 2006 až
          2025 odpovídá po přepočtu přibližně 15 ZJ za rok, které přibývají v oceánu, s rozpětím 12 až 18 ZJ. Medián
          modelů je pro stejné roky 13 ZJ. Měření tedy leží nad mediánem, v mezích
          nejistoty se s ním ale shoduje. Je to stejný směr, jakým odhad posunulo zúžení podle ledu <SourceLink id={forster}>(Forster a kol. 2026, oddíl 6)</SourceLink> <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Postupy se shodují na velikosti ohřevu, liší se ve směru opravy</h2>
        <p>
          Druhý nezávislý odhad pochází z mnohem jednoduššího nástroje. Dvouvrstvý model nahrazuje oceán dvěma
          zásobníky tepla, tenkou horní vrstvou a hlubokým oceánem pod ní, a počítá jen výměnu tepla mezi nimi. Autoři
          zprávy IPCC jej nastavili tak, aby citlivost klimatu odpovídala více druhům důkazů, včetně měření a dávných období. Citlivost klimatu říká, o kolik se Země nakonec oteplí při zdvojnásobení množství CO₂ v ovzduší. Výsledek dvouvrstvého modelu proto nezávisí na tom, které klimatické modely se
          náhodou sešly v souboru <SourceLink id={ipcc}>(IPCC 2021, oddíl 9.2.2.1)</SourceLink>.
        </p>
        <p>
          Zpráva používá jiné období než hlavní výsledek, rozdíl průměrů let 2081–2100 a 1995–2014. Výstupy 28 modelů jsme proto přepočítali na
          stejné období, a to bez zúžení i se zúžením podle ledu. Graf tak porovnává tutéž
          veličinu. Poslední řádek pod tečkovanou čarou platí jen pro horní dva kilometry a uvádíme jej
          odděleně <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
        </p>
        <Figure id="graf-studie" file="srovnani-studii" height={396}
          alt="Růst obsahu tepla mezi lety 1995–2014 a 2081–2100. Dvouvrstvý model 1 180 a 2 230 ZJ, modely CMIP6 pro celý oceán 1 322 a 2 162 ZJ, po zúžení 1 387 a 2 424 ZJ, modely CMIP6 do hloubky 2 000 metrů 1 060 a 1 890 ZJ. První číslo platí pro nízké, druhé pro velmi vysoké emise.">
          Kosočtverec je střed odhadu, čárkovaná úsečka pravděpodobné rozpětí, u souborů modelů
          prostřední dvě třetiny výsledků (17. až 83. percentil). Zeleně nízké emise (SSP1-2.6), tmavě červeně velmi vysoké (SSP5-8.5). Přepočet vychází z 25 a 28 modelů.
          <FigureSource>
            Graf Klimatologie.eu
          podle <SourceLink id={ipcc}>IPCC (2021), oddíl 9.2.2.1</SourceLink> a <SourceLink id={vogtData}>dat Vogt a kol. (2025)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Všechny tři odhady pro celý oceán se v mezích nejistoty překrývají. Řádek pro horní dva kilometry je nižší,
          protože v něm chybí teplo uložené hlouběji. Shoda má váhu hlavně mezi dvouvrstvým modelem a klimatickými
          modely, které vznikly odlišným postupem. Zúžený a nezúžený řádek sdílejí tytéž modely a vzájemně se
          nepotvrzují.
        </p>
        <StudyTable />
        <p>
          Spor se vede o to, zda soubor modelů budoucí ohřev podceňuje, nebo přeceňuje. Zúžení podle ledu odhad
          zvyšuje. Dřívější práce týmu Kewei Lyu z roku 2021 použila místo ledu ohřev naměřený v letech 2005 až 2019 a dospěla
          k opačnému směru. Její plný text není volně přístupný, a proto ji do grafu nezařazujeme.
        </p>
        <p>
          Rozdíl popisujeme podle otevřené práce, která oba postupy porovnala. Dřívější odhad vyšel o 10 % níž než průměr modelů. Autoři novější práce soudí, že krátké období měření mohlo zachytit přirozené výkyvy a že změna oblačnosti na jihu se
          dosud naplno neprojevila <SourceLink id={vogt}>(Vogt a kol. 2025, oddíl 3)</SourceLink>.
        </p>
        <p>
          Novější rozbor 11 modelů vysvětluje, proč samotný minulý ohřev budoucnost předpovídá špatně. V minulosti se
          modely lišily hlavně tím, jak silně na ně působily plyny a částice v ovzduší. V budoucnosti se liší
          hlavně tím, jak na toto působení odpovídají. Souvislost minulého a budoucího ohřevu proto kolísá od velmi slabé po
          silnou. Spolehlivější je poměr ohřevu k působení. Takové zúžení zmenší rozpětí nejméně
          o desetinu <SourceLink id={wu}>(Wu a Gregory 2026, abstrakt)</SourceLink>.
        </p>
        <p>
          Pro odpověď článku z toho plyne opatrnost u horního konce. Velikost ohřevu je díky shodě postupů spolehlivá,
          ale posun o 14 % nahoru stojí zatím na jednom vztahu mezi ledem a oceánem. Spor pomohou rozhodnout další roky
          měření obsahu tepla a oblačnosti nad Jižním oceánem.
        </p>
        <OwnCalculation />

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Do poloviny století je hlavním zdrojem nejistoty rozdíl mezi modely, později převáží neznámý vývoj emisí <SourceLink id={ownData}>(data a skripty článku)</SourceLink>. Přirozené kolísání počasí a proudů mění jednotlivé roky, součet za 77 let ovlivní málo. Modely navíc nezahrnují vodu z tajících ledových
          příkrovů. Pokus, který ji při velmi vysokých emisích do jednoho modelu přidal, vedl do roku 2100 k menšímu množství tepla v oceánu <SourceLink id={gorte}>(Gorte a kol. 2024, abstrakt)</SourceLink>. Tento
          vliv působí proti zúžení podle ledu, které odhad zvyšuje. Závěr, že oceán pohltí nejméně dvojnásobek tepla
          z let 1971 až 2018, žádný z těchto vlivů podle porovnaných prací neohrožuje.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Budoucí emise</h3>
          <p>
            Scénáře jsou předpoklady bez přiřazené pravděpodobnosti. Rozdíl mezi nízkými a velmi vysokými emisemi
            činí v zúženém odhadu asi 1 350 ZJ. To je více než dvojnásobek šířky nejširšího rozpětí uvnitř jednoho scénáře. Do roku 2040
            je ale vliv emisí malý, jak ukazuje graf průběhu <SourceLink id={vogt}>(Vogt a kol. 2025, tabulka A2)</SourceLink>.
          </p>
          <h3>Rozdíly mezi modely</h3>
          <p>
            Při velmi vysokých emisích leží 28 modelů v našem přepočtu mezi 1 943 a 3 173 ZJ. Příčinou je různá
            citlivost klimatu, oblačnost nad jižní polokoulí a různě silné zanořování vody. Mnohé modely sdílejí části
            kódu, a proto 28 modelů neznamená 28 nezávislých odhadů <SourceLink id={ownData}>(data a skripty článku)</SourceLink> <SourceLink id={vogtEfficiency}>(Vogt a kol. 2025b)</SourceLink>.
          </p>
          <h3>Vztah mezi ledem a ohřevem</h3>
          <p>
            Zúžení předpokládá, že vztah nalezený mezi modely platí i ve skutečnosti. Podporuje ho to, že se
            objevuje také ve starší generaci 16 modelů CMIP5. S minulým ohřevem ale plocha ledu nesouvisí, takže
            jej dosavadním měřením oceánu ověřit nelze. Autoři také upozorňují na náhlý úbytek ledu u Antarktidy v roce 2016 a jeho rekordně malou plochu v roce 2023. Mohou znamenat změnu chování celé oblasti. Další chyby společné všem modelům by
            si vyžádaly další opravu <SourceLink id={vogt}>(Vogt a kol. 2025, oddíly 3 a 4, příloha A)</SourceLink>.
          </p>
          <h3>Děje, které v modelech chybějí</h3>
          <p>
            Tání Grónska a Antarktidy přidává do moře sladkou vodu. Ta je lehčí než slaná, zesiluje oddělení vrstev
            a omezuje zanořování. V pokusu s jedním modelem snížila množství uloženého tepla i uhlíku. Velikost
            tohoto vlivu v celém souboru modelů známa není <SourceLink id={gorte}>(Gorte a kol. 2024, abstrakt)</SourceLink>.
          </p>
          <h3>Pomalý posun modelů</h3>
          <p>
            Výsledek závisí na tom, jak se odečte posun z kontrolního výpočtu. My jsme odečetli jeho celkový průměr, autoři
            odpovídající časový úsek. Rozdíl mediánů nepřesáhl 2,5 %, což je výrazně méně než rozpětí mezi
            modely <SourceLink id={ownData}>(data a skripty článku)</SourceLink>.
          </p>
          <h3>Měření použité ke srovnání</h3>
          <p>
            Před rokem 2005 bylo profilů málo, hlavně na jižní polokouli. Pod 2 000 metry se měří dodnes jen
            zřídka a inventura tam používá stálý přírůstek 0,97 ± 0,48 ZJ za rok od roku 1992. Shoda modelů s měřením v celém
            oceánu proto neprokazuje, že je správně i rozdělení do hloubky. Převod energetické nerovnováhy na ohřev
            oceánu počítáme s podílem oceánu 91 % <SourceLink id={schuckmann}>(von Schuckmann a kol. 2023)</SourceLink> <SourceLink id={forster}>(Forster a kol. 2026, oddíl 6)</SourceLink>.
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Světový oceán pohltí v letech 2024 až 2100 dalších 1 244 ± 141 ZJ tepla při nízkých emisích a 2 595 ± 208 ZJ při velmi vysokých. Za znaménkem ± je pravděpodobné rozpětí, tedy 66 % možných hodnot. V letech 1971 až 2018 přibylo 396 ZJ, i při
            nízkých emisích tedy oceán přijme asi třikrát tolik <SourceLink id={vogt}>(Vogt a kol. 2025, tabulka A2)</SourceLink> <SourceLink id={ipcc}>(IPCC 2021, kapitola 9, shrnutí kapitoly)</SourceLink>.
          </p>
          <p>
            Ohřev trvá, dokud Země přijímá víc energie, než vydává. Do roku 2040 se scénáře téměř neliší. Na konci
            století přibývá při velmi vysokých emisích teplo asi třikrát rychleji než při nízkých. Nejrychleji se
            ohřívá severní Atlantik a pás kolem Antarktidy. Růst pokračuje ve všech prodloužených
            výpočtech až do roku 2300. Do střední Evropy se ohřev moří promítá mimo jiné silnějšími letními
            dešti <SourceLink id={ownData}>(data a skripty článku)</SourceLink> <SourceLink id={ipccData}>(data k obr. 9.6 zprávy IPCC 2021)</SourceLink> <SourceLink id={volosciuk}>(Volosciuk a kol. 2016)</SourceLink>.
          </p>
          <p>
            Medián modelů vystihuje dosavadní přírůstek tepla v celém oceánu, rozdělení podle hloubky je slabší.
            Nezávislý dvouvrstvý model dává v mezích nejistoty stejnou velikost budoucího ohřevu. Méně jisté je, zda soubor
            modelů skutečně podceňuje horní konec, jak naznačuje led u Antarktidy, protože jiné zúžení vedlo opačným
            směrem <SourceLink id={schuckmann}>(von Schuckmann a kol. 2023)</SourceLink> <SourceLink id={ipcc}>(IPCC 2021, oddíl 9.2.2.1)</SourceLink> <SourceLink id={vogt}>(Vogt a kol. 2025)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
