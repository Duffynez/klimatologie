import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";

const media = "/media/projekce/pacificke-pasaty";
const observation = "/pozorovani/tepelny-obsah-oceanu/#enso-pacifik";
const mechanism = "/mechanismy/vnitrni-promenlivost-atmosfery-a-oceanu/";
const ownData = "DATA_Projekce_Pacifik_2026";
const era5 = "DOI_10_1002_qj_3803";
const era5Data = "DOI_10_24381_cds_adbb2d47";
const oisst = "DOI_10_1175_JCLI_D_20_0166_1";
const cmip6 = "DOI_10_5194_gmd_9_1937_2016";
const scenarioMip = "DOI_10_5194_gmd_9_3461_2016";
const ipcc4 = "DOI_10_1017_9781009157896_006";
const planton = "DOI_10_1029_2025GL120001";
const plantonMetrics = "DOI_10_1175_BAMS_D_19_0337_1";
const cai2022 = "DOI_10_1038_s41558_022_01282_z";
const cai2014 = "DOI_10_1038_nclimate2100";
const tang = "DOI_10_1093_nsr_nwab056";
const yun = "DOI_10_1038_s43247_021_00108_8";
const zhu = "DOI_10_1038_s41467_025_63157_z";
const callahan = "DOI_10_1038_s41558_021_01099_2";
const heede2021 = "DOI_10_1038_s41558_021_01101_x";
const heede2023 = "DOI_10_1029_2022GL101020";
const seager2019 = "DOI_10_1038_s41558_019_0505_x";
const seager2022 = "DOI_10_1175_JCLI_D_21_0648_1";
const watanabe = "DOI_10_1029_2023GL105332";
const vecchi2006 = "DOI_10_1038_nature04744";
const vecchiSoden = "DOI_10_1175_JCLI4258_1";
const heldSoden = "DOI_10_1175_JCLI3990_1";
const xie = "DOI_10_1175_2009JCLI3329_1";
const hwang = "DOI_10_1073_pnas_2315124121";
const maher2018 = "DOI_10_1029_2018GL079764";
const maher2023 = "DOI_10_5194_esd_14_413_2023";
const wills = "DOI_10_1029_2022GL100011";
const falster = "DOI_10_1038_s41586_023_06447_0";
const bjerknes = "DOI_10_1175_BJERKNES_1969";
const miksovsky = "DOI_10_5194_cp_15_827_2019";
const bronnimann = "DOI_10_1007_s00382_006_0175_z";
const trascasa = "DOI_10_1038_s41612_025_01003_1";

const dataFiles = [
  { href: `${media}/data.json`, label: "Vypočtené hodnoty použité v grafech" },
  { href: `${media}/modely.csv`, label: "Změny a trendy v jednotlivých modelech" },
  { href: `${media}/prubehy.csv`, label: "Průběhy v čase" },
  { href: `${media}/profil.csv`, label: "Změny podél rovníku" },
  { href: `${media}/urovne.csv`, label: "Změny podle globálního oteplení" },
  { href: `${media}/mereni.csv`, label: "Naměřené roční průměry" },
  { href: `${media}/listopady.csv`, label: "Naměřené listopadové hodnoty" },
  { href: `${media}/stazeni.py`, label: "Stažení dat modelů a měření" },
  { href: `${media}/vypocet.py`, label: "Výpočet změn a trendů" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů" },
];

// Krátké popisky na řádku souborů pod grafem.
const fileLabels: Record<string, string> = {
  "data.json": "data", "modely.csv": "data modelů", "prubehy.csv": "data průběhů", "profil.csv": "data podél rovníku",
  "urovne.csv": "data podle oteplení", "mereni.csv": "data měření", "listopady.csv": "data listopadů",
  "stazeni.py": "stažení dat", "vypocet.py": "výpočet",
};

type FigureProps = { id: string; file: string; height: number; alt: string; data?: string[]; children: ReactNode };

function Figure({ id, file, height, alt, data = ["modely.csv"], children }: FigureProps) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        ...data.map(name => ({ href: `${media}/${name}`, label: fileLabels[name] })),
        { href: `${media}/graf.py`, label: "skript" },
      ]} />
    </ArticleFigure>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Výsledky prací, které se liší veličinou, srovnávanými obdobími nebo postupem</caption>
      <thead>
        <tr>
          <th scope="col">Práce a nástroj</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Veličina</th>
          <th scope="col">Srovnávaná období</th>
          <th scope="col">Podmínka</th>
          <th scope="col">Co vyjadřuje rozpětí nebo shoda</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Vlastní výpočet webu<small>43 modelů CMIP6, jeden běh na model</small></th>
          <td>−0,36 °C, v mediánu −14 %</td>
          <td>Rozdíl teplot hladiny západ minus východ</td>
          <td>2081–2100 proti 1850–1900</td>
          <td>Střední emise</td>
          <td>Prostředních 90 % modelů: −0,70 až −0,03 °C</td>
        </tr>
        <tr>
          <th scope="row">Planton a kol. 2026<small>modely CMIP6, průměry souborů běhů</small></th>
          <td>−15 %</td>
          <td>Stejný rozdíl teplot, stejné oblasti</td>
          <td>Proti výpočtu s předprůmyslovým složením ovzduší</td>
          <td>Oteplení větší než 1,7 °C</td>
          <td>Prostřední polovina výsledků −10 až −20 %, slábnutí v 95 % modelů</td>
        </tr>
        <tr>
          <th scope="row">Cai a kol. 2022<small>39 a 43 modelů CMIP6</small></th>
          <td>+11,7 % a +16,1 %, průměr modelů</td>
          <td>Výkyvy teploty hladiny v oblasti Niño3.4</td>
          <td>2000–2099 proti 1900–1999</td>
          <td>Nízké a velmi vysoké emise</td>
          <td>Zesílení ve 34 z 39 a ve 38 ze 43 modelů</td>
        </tr>
        <tr>
          <th scope="row">Vlastní výpočet webu<small>44 a 47 modelů CMIP6</small></th>
          <td>+8,0 % a +15,3 %, průměr modelů</td>
          <td>Stejná veličina i stejná období jako u Caie a kol.</td>
          <td>2000–2099 proti 1900–1999</td>
          <td>Nízké a velmi vysoké emise</td>
          <td>Zesílení ve 34 ze 44 a ve 38 ze 47 modelů</td>
        </tr>
        <tr>
          <th scope="row">Maher a kol. 2023<small>14 modelů, u každého mnoho běhů</small></th>
          <td>7 modelů zesílení, 5 zesílení a pak pokles, 1 pokles, 1 beze změny</td>
          <td>Výkyvy teploty hladiny v průběhu času</td>
          <td>Průběžně od minulosti do konce 21. století</td>
          <td>Scénář podle souboru běhů</td>
          <td>Počet modelů s daným průběhem</td>
        </tr>
        <tr>
          <th scope="row">Zhu a kol. 2025<small>modely CMIP6 a neuronové sítě s vahou podle měření</small></th>
          <td>0,87 ± 0,27 °C místo 1,20 ± 0,59 °C ze samotných modelů</td>
          <td>Velikost výkyvů teploty v oblasti Niño3.4</td>
          <td>Průměr let 2024–2100</td>
          <td>Velmi vysoké emise</td>
          <td>Číslo za ± vymezuje interval 95 %</td>
        </tr>
        <tr>
          <th scope="row">Cai a kol. 2014<small>20 modelů CMIP3 a CMIP5</small></th>
          <td>Jednou za 10 let místo jednou za 20 let</td>
          <td>Zimy se srážkami nad 5 mm za den v oblasti Niño3</td>
          <td>1991–2090 proti 1891–1990</td>
          <td>Velmi vysoké emise (RCP8.5) a starší scénář A2</td>
          <td>Častější výskyt v 17 z 20 modelů</td>
        </tr>
        <tr>
          <th scope="row">Tang a kol. 2021<small>30 modelů CMIP5, oprava chyb podle měření</small></th>
          <td>+17 % po opravě, +152 % před ní</td>
          <td>Počet extrémních El Niño</td>
          <td>21. století proti minulému klimatu</td>
          <td>Velmi vysoké emise</td>
          <td>Průměr modelů</td>
        </tr>
        <tr>
          <th scope="row">Callahan a kol. 2021<small>10 modelů, výpočty na tisíc a více let</small></th>
          <td>Zeslábnutí</td>
          <td>Výkyvy teploty hladiny</td>
          <td>Ustálené teplejší klima proti předprůmyslovému</td>
          <td>Zvýšené množství CO₂ po staletí</td>
          <td>Pokles v 8 z 10 modelů</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function TropicalPacificProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Rozdíl teplot mezi teplým západem a chladnějším východem rovníkového Pacifiku se při středních emisích
          zmenší do let 2081–2100 v mediánu modelů o 0,36 °C oproti letům 1850–1900. Prostředních 90 % modelů (5. až 95. percentil) počítá s úbytkem mezi 0,03 a 0,70 °C. Ve všech modelech přitom slábne i rozdíl tlaku vzduchu,
          který nad oceánem pohání pasáty <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu ze 43 modelů CMIP6)</SourceLink>{" "}
          <SourceLink id={planton}>(podobně Planton a kol. 2026, oddíl 4)</SourceLink>.
        </p>
        <p>
          El Niño a La Niña se budou střídat i v teplejším světě. Srážky, které s nimi přicházejí a odcházejí, budou
          kolísat silněji téměř ve všech modelech, při středních emisích v mediánu o 42 %. U samotných výkyvů teploty
          vychází medián +14 %, ale modely se neshodnou ani na směru. Rozpětí sahá od −12 do +58 %{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={yun}>(Yun a kol. 2021)</SourceLink>.
        </p>
        <p>
          Měření zatím ukazují opačný vývoj. Od roku 1979 rozdíl teplot, rozdíl tlaku i pasáty zesílily, a to víc
          než v kterémkoli z použitých modelů. Výklad proto nejprve popíše, co se v Pacifiku měří a které dva vlivy
          se tam přetahují. Potom ukáže výsledky modelů a nakonec posoudí, kolik jim po srovnání s měřením lze věřit{" "}
          <SourceLink id={ownData}>(vlastní srovnání Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={wills}>(Wills a kol. 2022)</SourceLink>.
        </p>

        <h2 id="vychozi-stav">Pasáty dosud zesilovaly</h2>
        <p>
          Podél rovníku vanou nad Pacifikem stálé větry od Ameriky k Asii, kterým říkáme pasáty. Tlačí povrchovou
          vodu ohřátou Sluncem na západ, kde se hromadí u Indonésie a Nové Guineje. U Jižní Ameriky ji nahrazuje
          chladnější voda z hloubky. Západ rovníkového Pacifiku je proto v průměru o 2,8 °C teplejší než východ{" "}
          <SourceLink id={bjerknes}>(Bjerknes 1969)</SourceLink>{" "}
          <SourceLink id={ownData}>(průměr let 1979–2025 z reanalýzy ERA5, vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Teplota hladiny zpětně řídí vítr. Nad teplou vodou na západě vzduch stoupá, prší z něj a tlak u hladiny
          je tam nižší. Nad chladným východem vzduch klesá a tlak je vyšší. Vzduch u hladiny teče z vyššího tlaku
          do nižšího, tedy na západ, a ve výšce se vrací. Tento uzavřený oběh se nazývá Walkerova cirkulace.
          Rozdíl teplot, rozdíl tlaku a rychlost pasátů jsou tři pohledy na tentýž děj a tímto článkem procházejí
          společně <SourceLink id={bjerknes}>(Bjerknes 1969)</SourceLink>.
        </p>
        <Figure id="oblasti-graf" file="oblasti" height={292} data={["data.json"]} alt="Mapa rovníkového Pacifiku s vyznačenými oblastmi. Rozdíl teplot se počítá mezi západem, 110 až 180° východní délky, a východem, 180 až 80° západní délky. Rozdíl tlaku mezi 160 až 80° západní délky a 80 až 160° východní délky. Oblast Niño3.4 leží mezi 170 a 120° západní délky. Pasáty vanou od východu na západ.">
          Hlavní oblasti, se kterými článek počítá. Leží mezi 5° jižní a 5° severní šířky, rovník značí
          tenká přerušovaná čára. Rozdíl teplot je průměr červené oblasti minus průměr modré, stejně jako v práci{" "}
          <SourceLink id={planton}>Planton a kol. 2026</SourceLink>. Rozdíl tlaku podle{" "}
          <SourceLink id={vecchi2006}>Vecchi a kol. 2006</SourceLink> je průměr východní fialové oblasti minus průměr
          západní. Rychlost pasátů bereme ve výšce 10 m mezi 160° v. d. a 150° z. d.{" "}
          <FigureSource>Mapu sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Tento systém se střídavě vychyluje dvěma směry. Při El Niño pasáty na několik měsíců povolí, teplá voda se rozšíří
          na východ a déšť jde za ní. Při La Niña je tomu opačně. Sílu události udává odchylka teploty hladiny
          v oblasti Niño3.4 uprostřed oceánu. Měřicí bóje a zásobu teplé vody pod hladinou popisuje{" "}
          <a className="text-link" href={observation}>článek o teplu v oceánu</a>, střídání obou fází{" "}
          <a className="text-link" href={`${mechanism}#spolecne-vysvetleni`}>článek o vnitřní proměnlivosti</a>.{" "}
          <SourceLink id="DOI_10_1029_2024RG000843">(Vialard a kol. 2025)</SourceLink>
        </p>
        <p>
          Jak silně umí El Niño rozdíl teplot stlačit, ukazuje událost, která právě probíhá. V listopadu 2026 byla
          oblast Niño3.4 podle předběžných dat o 3,3 °C teplejší, než v listopadu bývá. Rozdíl mezi západem a východem klesl na 0,5 °C, zatímco běžně v listopadu činí 3,7 °C. Jediná událost tak na čas změní
          Pacifik mnohem víc než celé století oteplování. Projekce proto porovnává průměry desítek let, ve kterých
          se jednotlivé výkyvy z velké části vyruší <SourceLink id={ownData}>(vlastní výpočet z ERA5 proti průměru let 1991–2020)</SourceLink>{" "}
          <SourceLink id={oisst}>(shodně data OISST, metoda Huang a kol. 2021)</SourceLink>.
        </p>
        <p>
          Dlouhodobý vývoj čteme ze dvou záznamů. Reanalýza ERA5 spojuje měření z družic, lodí, bójí a balonů
          s modelem počasí a dává teplotu, tlak i vítr pro každou hodinu. Záznam OISST skládá teplotu hladiny
          z podobných měření, ale vlastním postupem. Začínáme rokem 1979, kdy se nad oceánem rozšířila družicová
          měření <SourceLink id={era5}>(Hersbach a kol. 2020)</SourceLink>{" "}
          <SourceLink id={oisst}>(Huang a kol. 2021)</SourceLink>.
        </p>
        <Figure id="mereni-graf" file="mereni" height={620} data={["mereni.csv", "listopady.csv"]} alt="Roční průměry 1979 až 2025. Rozdíl teplot hladiny kolísá mezi 1,1 a 3,7 °C a roste o 0,13 °C za deset let. Rozdíl tlaku roste o 0,15 hPa za deset let. Východní vítr zesiluje o 0,30 metru za sekundu za deset let. Roky silného El Niño 1982, 1987, 1997 a 2015 mají nejnižší hodnoty.">
          Měření nad rovníkovým Pacifikem po jednotlivých letech. Nahoře rozdíl teplot hladiny, uprostřed rozdíl
          tlaku, dole rychlost větru od východu. Hnědá čára s tečkami je ERA5, fialová přerušovaná OISST, tmavá
          přímka trend z ERA5. Hluboké propady patří rokům silného El Niño.{" "}
          <FigureSource>Data:{" "}
          <SourceLink id={era5Data}>ERA5, Copernicus</SourceLink> a{" "}
          <SourceLink id={oisst}>NOAA OISST v2.1</SourceLink>. Trendy spočítala a graf sestavila Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Všechny tři veličiny se od roku 1979 posunuly stejným směrem. Rozdíl teplot se zvětšoval o 0,13 °C za
          deset let a východní vítr zesílil o 0,30 m/s za deset let. Kvůli velkým výkyvům mezi roky má trend teplot nejistotu ±0,13 °C,
          kde číslo za ± vymezuje 95% interval spolehlivosti, takže leží na hranici statistické průkaznosti. U tlaku je nejistota o málo větší
          než trend sám. Nejzřetelněji zesílil vítr, jeho nejistota činí ±0,24 m/s <SourceLink id={ownData}>(vlastní výpočet z ERA5, interval 95 %)</SourceLink>.
        </p>
        <p>
          Delší pohled varuje před tím, aby se poslední desetiletí pokládala za trvalý směr. Rekonstrukce Walkerovy
          cirkulace z ledovcového ledu, dřeva, korálů, krápníků a jezerních usazenin za 800 let nenašla v průmyslové době jako celku
          průkazný trend. Zesílení v letech 1992–2011 bylo neobvyklé, ale nikoli bez obdoby. Záznam tlaku od
          19. století naopak ukazoval slábnutí <SourceLink id={falster}>(Falster a kol. 2023)</SourceLink>{" "}
          <SourceLink id={vecchi2006}>(Vecchi a kol. 2006)</SourceLink>.
        </p>

        <h2 id="co-ridi">Oteplování pasáty tlumí i posiluje</h2>
        <p>
          Slábnutí oběhu vyplývá z hospodaření s vodní párou. V teplejším vzduchu přibývá páry zhruba o 7 % na
          každý stupeň, celosvětové srážky však mohou růst jen asi o 1 až 2 %, protože je omezuje energie, kterou
          ovzduší dokáže vyzářit. Když každý kubický metr stoupajícího vzduchu nese víc páry, ale naprší jen
          o málo víc, musí vzduchu stoupat méně. Tropický oběh se zpomalí a jeho nejcitlivější částí je Walkerova
          cirkulace <SourceLink id={heldSoden}>(Held a Soden 2006)</SourceLink>{" "}
          <SourceLink id={vecchiSoden}>(Vecchi a Soden 2007)</SourceLink>.
        </p>
        <p>
          Stejným směrem působí odpařování. Hladina se zbavuje přebytečného tepla hlavně výparem a tam, kde se
          odpařuje málo, se musí ohřát víc, aby se rovnováha obnovila. Chladný pás u rovníku odpařuje méně než okolní
          subtropy, a proto se v modelech otepluje rychleji. Jakmile se východ začne přibližovat teplotě západu,
          zmenší se rozdíl tlaku a pasáty zeslábnou. Slabší vítr přižene k východu méně studené vody z hloubky
          a rozdíl teplot se dál zmenší{" "}
          <SourceLink id={xie}>(Xie a kol. 2010, oddíly 4a a 9)</SourceLink>{" "}
          <SourceLink id={bjerknes}>(Bjerknes 1969)</SourceLink>.
        </p>
        <p>
          Opačně působí studená voda z hloubky. Voda, která u Jižní Ameriky vystupuje k hladině, sem doputovala
          pod povrchem ze subtropů a oteplení dohání se zpožděním. Západ se ohřívá naplno, východ tato voda
          chladí, a rozdíl teplot tak zpočátku roste. Tomuto vlivu se říká oceánský termostat.
          V modelech, které jej počítají výrazně, trvá od deseti let po náhlém přidání CO₂ až po desítky let při
          jeho postupném růstu. Potom se ohřeje i voda z hloubky a východ dožene zpoždění{" "}
          <SourceLink id={seager2019}>(Seager a kol. 2019)</SourceLink>{" "}
          <SourceLink id={heede2021}>(Heede a Fedorov 2021)</SourceLink>.
        </p>
        <p>
          K chladnému východu mohly přispět také aerosoly, drobné částice z průmyslu a dopravy, které odrážejí
          sluneční záření. Řízený pokus s jedním modelem ukázal, že změny jejich množství podporovaly na začátku
          21. století stav podobný La Niña. Kde jejich emise klesnou, chladicí vliv pomine a východ se začne
          ohřívat rychleji <SourceLink id={hwang}>(Hwang a kol. 2024)</SourceLink>{" "}
          <SourceLink id={heede2021}>(Heede a Fedorov 2021)</SourceLink>.
        </p>
        <p>
          Otázka zní, kdy první skupina vlivů převáží nad druhou. Rozhodnout to může jen výpočet, který sleduje
          vítr, teplotu hladiny a vodu v hloubce společně.
        </p>

        <h2 id="vypocet">Modely počítají vítr i oceán společně, El Niño v nich vzniká samo</h2>
        <p>
          Zadáním výpočtu je scénář, tedy předpoklad o budoucích emisích skleníkových plynů, aerosolech a využití
          půdy. Článek používá čtyři: nízké emise (scénář SSP1-2.6), střední (SSP2-4.5), vysoké (SSP3-7.0) a velmi vysoké
          (SSP5-8.5). Co jednotlivé kódy znamenají, shrnuje{" "}
          <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">přehled scénářů</a>. Scénáře vznikly pro mezinárodní srovnání modelů a autoři jim pravděpodobnost nepřisoudili.
          Hlavní čísla uvádíme pro střední emise. Oteplení Země při nich v použitých modelech dosáhne do konce
          století v mediánu 3,0 °C. Úplný obraz podává{" "}
          <a className="text-link" href="/projekce/globalni-otepleni/">projekce globálního oteplení</a>.{" "}
          <SourceLink id={scenarioMip}>(O’Neill a kol. 2016)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Nástrojem jsou klimatické modely z mezinárodního porovnání CMIP6. Každý rozdělí ovzduší i oceán do buněk a z fyzikálních
          rovnic počítá, jak se v nich mění teplota, vítr, proudy, oblačnost a déšť. Složení ovzduší mají všechny
          týmy předepsané stejně, stavbu modelu si volí samy. El Niño nikdo nezadává. V modelu vznikne samo
          z působení větru a oceánu, a proto v něm nastává v jiných letech než ve skutečnosti{" "}
          <SourceLink id={cmip6}>(Eyring a kol. 2016)</SourceLink>.
        </p>
        <p>
          Z veřejného archivu jsme stáhli měsíční teplotu hladiny, tlak, vítr a srážky ze 49 modelů, z každého
          jediný běh. Ne každý model počítal všechny scénáře, u středních emisí jich máme 43. Postup pro jedno
          číslo ukazuje následující schéma na modelu MPI-ESM1-2-LR z Hamburku{" "}
          <SourceLink id={ownData}>(data a skripty Klimatologie.eu)</SourceLink>.
        </p>
        <Figure id="vypocet-graf" file="vypocet" height={500} data={["stazeni.py", "vypocet.py", "modely.csv"]} alt="Schéma ve čtyřech krocích: střední emise vstupují do modelu Země MPI-ESM1-2-LR, ten dává měsíční mapy teploty a tlaku. Rozdíl západ minus východ klesne z 3,09 °C v letech 1850 až 1900 na 2,72 °C v letech 2081 až 2100, tedy o 0,37 °C. Totéž ve 43 modelech dává medián −0,36 °C a prostředních 90 % −0,70 až −0,03 °C.">
          Vznik jednoho čísla při středních emisích. Světlé tečky ve čtvrtém kroku jsou jednotlivé modely, modrá je
          model z příkladu. Sloupec s bílou čárkou ukazuje medián a prostřední dvě třetiny modelů, tenká čára prostředních 90 % modelů.{" "}
          <FigureSource>Zdrojová data: modelová centra CMIP6, archiv Pangeo na Google Cloud. Výpočet a schéma:
          Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Medián je prostřední hodnota, polovina modelů leží pod ní a polovina nad ní. Prostředních 90 % modelů vynechává na každé straně dvacetinu nejkrajnějších modelů. Vyjadřuje, jak se modely liší mezi sebou, a obsahuje také
          náhodné kolísání jednoho běhu. Pravděpodobnost, že skutečnost padne dovnitř, z něj přímo číst nelze.
        </p>
        <p>
          Druhou sledovanou veličinou je síla výkyvů. Měříme ji směrodatnou odchylkou, která říká, jak daleko od
          průměru se měsíční hodnoty obvykle dostávají. Před výpočtem odečteme pravidelný roční chod a pomalý trend,
          aby zůstalo jen střídání El Niño a La Niña. V modelech vychází v oblasti Niño3.4 pro druhou polovinu
          19. století asi 0,85 °C. Porovnáváme vždy celá padesátiletí, protože výkyvy se samy od sebe mění
          i mezi desetiletími <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>

        <h2 id="vysledek">Rozdíl teplot i tlaku slábne při všech scénářích</h2>
        <p>
          Čím víc emisí, tím menší rozdíl teplot i tlaku zbude. V následujícím grafu porovnejte, jak se se scénářem
          posouvá medián a kolik modelů leží vpravo od nuly, tedy počítá s opačnou změnou.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={560} alt="Změna do let 2081 až 2100 proti 1850 až 1900, medián a prostředních 90 % modelů. Rozdíl teplot: nízké emise −0,23 °C (−0,56 až +0,05), střední −0,36 (−0,70 až −0,03), vysoké −0,47 (−0,81 až −0,09), velmi vysoké −0,56 (−1,14 až −0,09). Rozdíl tlaku: nízké emise −0,40 hPa (−0,88 až −0,05), střední −0,50 (−0,90 až −0,07), vysoké −0,58 (−1,22 až −0,16), velmi vysoké −0,77 (−1,38 až −0,17).">
          Změna průměru let 2081–2100 oproti letům 1850–1900. Panel A ukazuje rozdíl teplot hladiny ve °C, panel B
          rozdíl tlaku v hektopascalech. Každá tečka je jeden model CMIP6 a jeden běh. Hodnoty vlevo od nuly
          znamenají slábnutí.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          Při středních emisích se rozdíl teplot zmenší ve 41 ze 43 modelů. Úbytek 0,36 °C odpovídá v mediánu asi
          sedmině původního rozdílu. Při nízkých emisích vychází 0,23 °C a při velmi vysokých 0,56 °C. Scénáře se
          tedy liší, ale rozptyl mezi modely uvnitř jednoho scénáře je větší než vzdálenost mediánů{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Shoda modelů je u tlaku ještě větší než u teploty. Ve výchozím období činil rozdíl tlaku v mediánu
          1,5 hPa, tedy méně než dvě tisíciny běžného tlaku vzduchu. Na rozlehlém oceánu to k pohonu pasátů stačí. Při
          středních emisích ubude do konce století 0,50 hPa a slábnutí vychází ve všech 43 modelech.
          Tlak reaguje i na celkové zpomalení tropického oběhu, takže klesá i v modelech, ve kterých se rozdíl teplot téměř
          nemění <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={vecchiSoden}>(Vecchi a Soden 2007)</SourceLink>.
        </p>
        <p>
          Samotný vítr slábne méně jednoznačně. Rychlost pasátů nad středem oceánu klesne v mediánu o 0,42 m/s,
          tedy asi o desetinu, a zeslábne v 31 z 35 modelů, které vítr poskytují. Opačný výsledek mají čtyři
          modely. Pasáty tedy podle projekce nezaniknou, jen budou o něco slabší{" "}
          <SourceLink id={ownData}>(vlastní výpočet, střední emise)</SourceLink>.
        </p>
        <p>
          Podobnou velikost změny našel i jiný postup. Studie, která u každého modelu nejprve zprůměrovala
          dostupné běhy a tím potlačila náhodné kolísání, došla pro oteplení větší než 1,7 °C k zeslabení rozdílu teplot
          o 15 %. Použila stejné oblasti i část stejných modelů. Obě čísla proto potvrzují hlavně to, že výsledek nezávisí
          na způsobu zpracování. Skutečně nezávislou oporou je měření, ke kterému se vrátíme níže{" "}
          <SourceLink id={planton}>(Planton a kol. 2026, oddíl 4)</SourceLink>.
        </p>

        <h3 id="prubeh">Slábnutí je zřetelné až v průběhu 21. století</h3>
        <p>
          Kdy se změna projeví, je stejně důležité jako její konečná velikost. Z průběhu
          v čase poznáme, zda by slábnutí mělo být vidět už v dnešních měřeních.
        </p>
        <Figure id="prubeh-graf" file="prubeh" height={400} data={["prubehy.csv", "urovne.csv"]} alt="Změna rozdílu teplot v klouzavých dvacetiletích. Medián zůstává do začátku 21. století blízko nuly a potom klesá. V letech 2081 až 2100 dosahuje −0,23 °C při nízkých, −0,36 při středních, −0,47 při vysokých a −0,56 °C při velmi vysokých emisích. Pás modelů při středních emisích zasahuje nad nulu ještě v druhé polovině století.">
          Změna rozdílu teplot hladiny oproti letům 1850–1900. Každý bod je průměr dvaceti let, na ose je jejich
          střed. Čáry jsou mediány modelů, barva značí scénář. Pásy kolem středních emisí ukazují prostřední dvě
          třetiny (tmavší) a prostředních 90 % modelů (světlejší). Celý průběh včetně minulosti je výpočet, nikoli
          měření.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          Během celého 20. století zůstává medián u nuly. V dvacetiletí kolem roku 2026 činí jen −0,09 °C, tedy méně, než o kolik se samy od sebe liší
          dvacetiletí v jednotlivých bězích. Scénáře se od sebe začnou vzdalovat až po polovině století, protože
          rozhoduje celkové oteplení <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Totéž ukazuje srovnání podle oteplení Země. Ve dvacetiletích, kdy modely poprvé překročí 2 °C, je rozdíl
          teplot v mediánu o 0,17 °C menší a slábne ve většině výpočtů. Při 3 °C je menší o 0,29 °C. Rozdíl
          tlaku slábne spolehlivěji a dřív, už při oteplení o 1,5 °C asi v devíti výpočtech z deseti{" "}
          <SourceLink id={ownData}>(vlastní výpočet ze 48 modelů a čtyř scénářů)</SourceLink>.
        </p>

        <h2 id="podel-rovniku">Východ se ohřeje víc a déšť přibude nad středem oceánu</h2>
        <p>
          Za jediným číslem rozdílu se skrývá obraz celého rovníku. Ohřeje se celý Pacifik, jen ne všude stejně.
          Graf sleduje pás mezi 5° jižní a 5° severní šířky po úsecích dlouhých deset stupňů a pod teplotou
          ukazuje, co se na stejném místě stane s deštěm.
        </p>
        <Figure id="rovnik-graf" file="podel-rovniku" height={480} data={["profil.csv"]} alt="Nahoře oteplení hladiny při středních emisích do let 2081 až 2100: medián 2,1 až 2,2 °C na západě u Indonésie a 2,7 °C kolem 105° západní délky na východě. Dole změna srážek: u Indonésie medián blízko nuly, nejvíc kolem 180. poledníku, asi +1,5 mm za den, na východě kolem +0,9 až +1,2 mm za den.">
          Změna do let 2081–2100 oproti letům 1850–1900 při středních emisích podél rovníku, vlevo Indonésie, vpravo
          Jižní Amerika. Čára je medián a pás prostředních 90 % modelů, 43 pro teplotu a 41 pro srážky. Zkratky v. a z.
          znamenají východní a západní délku.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          Teplý západ se ohřeje v mediánu asi o 2,1 °C, východ až o 2,7 °C. Přestože je rozdíl v oteplení mnohem
          menší než oteplení samo, pro proudění má zásadní význam. Vítr totiž neřídí absolutní teplota, ale to, kde je
          voda teplejší než jinde <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Totéž platí pro déšť. Vysoko nad tropy se ovzduší ohřívá všude téměř stejně, takže mohutné bouřkové mraky
          přibývají tam, kde se hladina ohřála víc než průměr tropů. V modelech proto u rovníku přibývá srážek.
          Nejvíc jich přibude kolem 180. poledníku, asi 1,5 mm za den, zatímco u Indonésie se medián téměř nemění a modely se
          rozcházejí. Širší souvislosti podává{" "}
          <a className="text-link" href="/projekce/rozlozeni-srazek/">projekce světového rozložení srážek</a>.{" "}
          <SourceLink id={xie}>(Xie a kol. 2010, oddíly 7 a 9)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Posun průměru má přímý důsledek pro El Niño. Když je střed a východ oceánu trvale teplejší, stačí
          k rozpoutání vydatných dešťů menší výkyv. Výkyvy je proto třeba sledovat zvlášť pro teplotu a zvlášť pro
          déšť.
        </p>

        <h2 id="kolisani">Deště kolísají silněji, u teploty shoda chybí</h2>
        <p>
          Sílu střídání El Niño a La Niña porovnáváme mezi dvěma padesátiletími, 1850–1899 a 2050–2099. Graf staví vedle
          sebe výkyvy teploty hladiny a výkyvy srážek ve stejné oblasti Niño3.4 a na stejném měřítku. Předchozí
          oddíl popsal změnu průměrného deště. Tady sledujeme, jak daleko se od průměru vzdalují měsíce při El Niño
          a La Niña.
        </p>
        <Figure id="kolisani-graf" file="kolisani" height={570} alt="Změna výkyvů v oblasti Niño3.4, medián a prostředních 90 % modelů. Teplota hladiny: nízké emise +9 % (−9 až +52), střední +14 % (−12 až +58), vysoké +19 % (−18 až +91), velmi vysoké +24 % (−12 až +68). Srážky: nízké emise +33 % (−1 až +169), střední +42 % (+5 až +220), vysoké +62 % (+13 až +277), velmi vysoké +77 % (+16 až +279).">
          Změna směrodatné odchylky měsíčních hodnot v oblasti Niño3.4 v procentech. Každá tečka je jeden model
          a jeden běh. Vpravo od nuly výkyvy zesilují.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          U srážek je výsledek téměř jednotný. Při středních emisích výkyvy zesílí ve 40 ze 41 modelů, v mediánu
          o 42 %. Velikost je ale velmi nejistá. Modely na horním okraji rozpětí počítají s více než ztrojnásobením, ty na spodním s růstem
          o pouhých 5 %. Zvlášť vysoká procenta mají modely, v nichž bylo původní kolísání deště malé{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Důvodem je vztah mezi teplotou a párou. Množství páry, které může vzduch pojmout, roste s teplotou stále
          strměji. Stejně velký výkyv teploty proto v teplejším světě přinese větší výkyv deště. Samostatný rozbor
          34 modelů CMIP6 zjistil, že kolísání deště sílí i v těch modelech, kde výkyvy teploty slábnou.
          V našem souboru je takových modelů osm. Fyziku páry a deště rozvádí{" "}
          <a className="text-link" href="/mechanismy/termodynamika-a-dynamika-srazek/#vodni-para">článek o termodynamice srážek</a>.{" "}
          <SourceLink id={yun}>(Yun a kol. 2021)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet, střední emise)</SourceLink>
        </p>
        <p>
          U teploty působí dva vlivy proti sobě. Slunce ohřívá hlavně horní vrstvu oceánu, ta se odděluje od
          chladné hloubky a vítr s ní snáze pohne. To výkyvy zesiluje. Teplejší hladina se zároveň rychleji zbavuje přebytečného tepla
          výparem a oblačností, což výkyvy brzdí. Který vliv vyhraje, záleží na modelu. Medián +14 % proto
          doprovází devět modelů s poklesem{" "}
          <SourceLink id={cai2022}>(Cai a kol. 2022)</SourceLink>{" "}
          <SourceLink id={callahan}>(Callahan a kol. 2021)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <Figure id="kolisani-v-case-graf" file="kolisani-v-case" height={560} data={["prubehy.csv"]} alt="Vývoj změny výkyvů v klouzavých třicetiletích. Výkyvy srážek rostou celé 21. století, v okně se středem 2085 je medián +46 % při středních a +81 % při velmi vysokých emisích. Výkyvy teploty hladiny se kolem poloviny století přestanou zvětšovat a zůstávají mezi +13 a +24 %.">
          Změna výkyvů proti letům 1850–1899 v klouzavých třicetiletích, nahoře srážky, dole teplota hladiny. Čáry
          jsou mediány modelů, pás ukazuje prostřední dvě třetiny modelů při středních emisích. Svislá měřítka
          panelů se liší.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          Obě křivky se rozejdou kolem poloviny století. Kolísání deště dál sílí spolu s oteplením. Výkyvy
          teploty v mediánu růst přestanou, a to i při velmi vysokých emisích. K podobnému průběhu dospěla
          práce s neuronovými sítěmi, které dávají větší váhu modelům blízkým měření. Výkyvy podle ní zesílí,
          kolem roku 2050 dosáhnou vrcholu a potom slábnou{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={zhu}>(Zhu a kol. 2025)</SourceLink>.
        </p>
        <p>
          Za hranicí roku 2100 se obraz může obrátit. Deset modelů, které se nechaly běžet, dokud se klima při
          zvýšeném množství CO₂ neustálilo, dalo v osmi případech slabší výkyvy teploty než před průmyslovou
          dobou. V ustáleném teple převáží brzdění výparem a oblačností. Přechodné zesílení v tomto století
          se tedy s dlouhodobým poklesem nevylučuje <SourceLink id={callahan}>(Callahan a kol. 2021)</SourceLink>.
        </p>
        <p>
          Souhrnné hodnocení Mezivládního panelu pro změnu klimatu (IPCC) dospělo ke stejnému rozlišení. Růst kolísání srážek ve druhé polovině století pokládá za velmi
          pravděpodobný, shodu na změně výkyvů teploty mezi modely nenašlo. Téměř jisté podle něj je, že El Niño
          a La Niña zůstanou hlavním zdrojem meziročního kolísání tropického klimatu{" "}
          <SourceLink id={ipcc4}>(IPCC 2021, kapitola 4, výkonné shrnutí a oddíl 4.5.3)</SourceLink>{" "}
          <SourceLink id={yun}>(Yun a kol. 2021)</SourceLink>.
        </p>

        <h2 id="vydatne-zimy">Zim s vydatným deštěm na východě Pacifiku přibývá</h2>
        <p>
          Mimořádné výkyvy počasí na velké části světa přinášejí události, při nichž se bouřkové deště přesunou až na obvykle suchý východ
          rovníkového Pacifiku. Klimatologové je poznávají podle srážek v oblasti Niño3. Ta leží mezi 150 a 90° západní délky. Když
          srážky od prosince do února průměrně překročí 5 mm za den, mluví o extrémním El Niño. Hranice se týká deště a neříká, že byla rekordní
          i teplota hladiny <SourceLink id={cai2014}>(Cai a kol. 2014)</SourceLink>.
        </p>
        <p>
          Takové zimy spočítají jen modely, které umějí déšť na východ vůbec přesunout. Podle stejného pravidla
          jako původní studie jsme vybrali ty, v nichž několik mokrých zim výrazně převyšuje ostatní, a navíc jsme
          žádali aspoň jednu extrémní zimu ve 20. století. U středních emisí podmínky splnilo 27 modelů{" "}
          <SourceLink id={cai2014}>(výběr podle šikmosti větší než 1, Cai a kol. 2014)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <Figure id="vydatne-zimy-graf" file="vydatne-zimy" height={370} alt="Počet zim ze sta s deštěm nad 5 mm za den v oblasti Niño3, medián modelů v letech 1900 až 1999 a 2000 až 2099: nízké emise 6,5 a 13, střední emise 4 a 12, vysoké emise 6 a 15, velmi vysoké emise 5 a 17. Rozpětí modelů se široce překrývají.">
          Kolik zim ze sta přineslo v oblasti Niño3 víc než 5 mm deště za den. Šedě roky 1900–1999, barevně
          2000–2099 při daném scénáři. Zahrnuté jsou jen modely, které vydatné zimy počítaly už ve 20. století.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          Medián při středních emisích stoupne ze čtyř na dvanáct zim za sto let a přírůstek má všech 27 modelů.
          Starší modely generací CMIP3 a CMIP5 daly zdvojnásobení, z jedné události za dvacet let na jednu za deset
          let. Rozhoduje posun průměru. Když se východ ohřeje víc než okolí, nemusí být výkyv teploty větší, aby se
          tam déšť přesunul <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={cai2014}>(Cai a kol. 2014)</SourceLink>.
        </p>
        <p>
          Právě na tomto místě mají modely slabinu. Pokud počítají východ příliš studený nebo jej ohřívají moc
          rychle, přenese se chyba i do počtu vydatných zim. Studie, která u 30 modelů CMIP5 opravila 13 známých
          chyb podle měření, snížila odhadovaný nárůst ze 152 na 17 %. Směr změny tedy vychází stejně, její velikost je
          sporná a zdvojnásobení nelze brát jako jisté{" "}
          <SourceLink id={tang}>(Tang a kol. 2021)</SourceLink>.
        </p>

        <h2 id="cesko">Vliv El Niño na Česko zůstává v modelech slabý</h2>
        <p>
          Projekci vlivu El Niño na české počasí jsme v otevřené literatuře nenašli. Víme ale, jak silný byl vliv
          dosud. Rozbor českých záznamů a rekonstrukcí od roku 1501 našel u El Niño jen omezený vliv, a to na zimní srážky.
          Mnohem víc rozhodovala severoatlantická oscilace, tedy střídání silnějšího a slabšího západního
          proudění nad Atlantikem <SourceLink id={miksovsky}>(Mikšovský a kol. 2019)</SourceLink>.
        </p>
        <p>
          Slabý otisk El Niño v Evropě přesto existuje. Pozdní zimy při něm bývají v severovýchodní Evropě
          chladnější a rozložení tlaku připomíná zápornou fázi severoatlantické oscilace, kdy od Atlantiku přichází
          méně mírného vzduchu. Tento obraz se udržel téměř tři století. Jednotlivé zimy se
          ale od něj často odchylují <SourceLink id={bronnimann}>(Brönnimann a kol. 2007)</SourceLink>.
        </p>
        <p>
          Zda se vliv v budoucnu změní, jsme zkusili zjistit ze stejných modelů. Pro střední Evropu včetně Česka
          jsme spočítali, o kolik se v zimě změní teplota a srážky, když se oblast Niño3.4 ohřeje o 1 °C.
        </p>
        <Figure id="evropa-graf" file="stredni-evropa" height={390} alt="Změna zimy ve střední Evropě na 1 °C oteplení oblasti Niño3.4 při středních emisích, medián a prostředních 90 % modelů. Teplota: 1950 až 1999 −0,07 °C (−0,46 až +0,34), 2050 až 2099 −0,08 °C (−0,50 až +0,15). Srážky: +1,8 % (−2,3 až +5,5) a +0,8 % (−5,3 až +6,6).">
          Souvislost zimního El Niño se zimou ve střední Evropě v modelech, šedě v letech 1950–1999, barevně v letech
          2050–2099. Záporná teplota znamená, že El Niño provází chladnější zima. Tečky jsou jednotlivé modely, 43 pro teplotu a 41
          pro srážky.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          V obou obdobích vychází pro teplotu medián kolem −0,1 °C a modely se neshodnou na znaménku. Silné El Niño
          s odchylkou 2 °C by tak zimu ve střední Evropě ochladilo jen o jednu až dvě desetiny stupně. Zimy se přitom
          v modelech od svého průměru obvykle odchylují o 1,7 °C. U srážek je obraz podobný. Vliv El Niño na Česko zůstává
          v modelech slabý a jeho budoucí změnu z nich nepoznáme{" "}
          <SourceLink id={ownData}>(vlastní výpočet, střední emise)</SourceLink>.
        </p>
        <p>
          Podrobnější výpočet s jedním modelem a 30 běhy naznačil, že se vazba El Niño na zápornou fázi
          severoatlantické oscilace může do konce století upevnit. Jde o jediný model, výsledek proto musí potvrdit další. Pro Česko proto platí, že budoucí zimy bude určovat hlavně celkové oteplení a proudění nad
          Atlantikem <SourceLink id={trascasa}>(Trascasa-Castro a kol. 2025)</SourceLink>{" "}
          <SourceLink id={miksovsky}>(Mikšovský a kol. 2019)</SourceLink>.
        </p>

        <h2 id="srovnani-s-merenim">Modely dosavadní zesílení nezachytily</h2>
        <p>
          Projekci lze zkoušet na letech, která už známe. Ze stejných modelů jsme vzali roky 1979–2025 a spočítali
          v nich trend stejným způsobem jako v měření. Do roku 2014 mají modely předepsané skutečné složení ovzduší,
          potom střední emise. Kdyby modely Pacifik popisovaly správně, měla by měření ležet uvnitř jejich rozpětí{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <Figure id="srovnani-graf" file="srovnani-s-merenim" height={430} data={["modely.csv", "mereni.csv"]} alt="Trendy za deset let v letech 1979 až 2025. Rozdíl teplot: měření ERA5 +0,13 °C, modely medián −0,01 °C, prostředních 90 % −0,08 až +0,08. Rozdíl tlaku: měření +0,15 hPa, modely −0,02 hPa (−0,08 až +0,08). Východní vítr: měření +0,30 metru za sekundu, modely −0,01 (−0,08 až +0,08). Měření leží ve všech třech případech mimo rozpětí modelů.">
          Změna za deset let v měření a v modelech. Hnědý kosočtverec je ERA5, fialový kroužek OISST od roku 1982,
          modře modely při středních emisích. Hodnoty vpravo od nuly znamenají zesílení.{" "}
          <FigureSource>Data: CMIP6,{" "}
          <SourceLink id={era5Data}>ERA5</SourceLink> a <SourceLink id={oisst}>OISST</SourceLink>. Výpočet a graf:
          Klimatologie.eu.</FigureSource>
        </Figure>
        <p>
          Měření leží ve všech třech případech mimo rozpětí modelů. Rozdíl teplot rostl o 0,13 °C za deset let,
          medián modelů je téměř nulový a ani jeden ze 43 modelů naměřené hodnoty nedosáhl. Největší rozdíl najdeme u větru, který
          zesiloval téměř třikrát rychleji než v nejbližším modelu{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Jediný běh na model by mohl klamat, protože skutečný Pacifik je také jen jedním z možných průběhů. Studie
          s mnoha běhy však dopadly stejně. Mezi 598 běhy šestnácti modelů nenašli autoři žádný, který by naměřený
          obraz změn teploty a tlaku napodobil. Jiná práce počítala trend rozdílu teplot
          za roky 1980–2014 a pozorovanému zesílení se vyrovnalo asi 1 % běhů{" "}
          <SourceLink id={wills}>(Wills a kol. 2022)</SourceLink>{" "}
          <SourceLink id={planton}>(Planton a kol. 2026, oddíl 3)</SourceLink>{" "}
          <SourceLink id={seager2022}>(podobně Seager a kol. 2022)</SourceLink>.
        </p>
        <p>
          Nabízejí se tři vysvětlení. Mohlo jít o výjimečně silné přirozené kolísání. Modely však přirozené
          výkyvy podceňují, a i po opravě této chyby odpovídalo měření jen asi 6 % běhů. Pouhá náhoda je tedy
          možná, ale málo pravděpodobná{" "}
          <SourceLink id={planton}>(Planton a kol. 2026, oddíl 3)</SourceLink>.
        </p>
        <p>
          Druhé vysvětlení hledá příčinu v oceánském termostatu a aerosolech. Zesílení by podle něj bylo skutečnou,
          ale přechodnou odezvou na činnost člověka, kterou většina modelů počítá příliš slabě. Tomu odpovídá, že
          asi třetina modelů s více běhy vynucené zesílení v nedávných desetiletích opravdu ukazuje. Slábnutí by se
          v takovém případě jen o desítky let opozdilo{" "}
          <SourceLink id={planton}>(Planton a kol. 2026, oddíly 3 a 5)</SourceLink>{" "}
          <SourceLink id={heede2023}>(Heede a Fedorov 2023)</SourceLink>.
        </p>
        <p>
          Třetí vysvětlení je pro projekci nejvážnější. Modely mají chladný pás u rovníku příliš studený a vzduch
          nad ním příliš vlhký. Východ se v nich proto může ohřívat rychleji, než odpovídá skutečnosti. Autoři této
          námitky očekávají, že rozdíl teplot poroste i nadále. Kdyby měli pravdu, hlavní odpověď článku by
          platila s opačným znaménkem{" "}
          <SourceLink id={seager2019}>(Seager a kol. 2019)</SourceLink>{" "}
          <SourceLink id={plantonMetrics}>(chyby modelů: Planton a kol. 2021)</SourceLink>.
        </p>
        <p>
          Zkušenost se starší projekcí nabádá k opatrnosti. V roce 2006 autoři z tlakových záznamů odvodili slábnutí
          pasátového oběhu od 19. století a do konce 21. století očekávali zeslabení tropického oběhu řádově
          o 10 %. Následující roky přinesly zesílení. Dlouhodobý odhad to nevyvrací, protože se týká celého
          století, ukazuje to ale, že na několik desetiletí může vývoj běžet opačně{" "}
          <SourceLink id={vecchi2006}>(Vecchi a kol. 2006)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet z ERA5)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Výsledky studií mění volba srovnávaných období a náhodné kolísání</h2>
        <p>
          U pasátů se studie přou o to, zda modely správně popisují oceán. U výkyvů teploty vzniká velká část
          rozdílů už tím, jak se změna počítá. Stejné modely dají různou odpověď podle toho, která období
          porovnáme.
        </p>
        <Figure id="obdobi-graf" file="srovnavana-obdobi" height={400} alt="Změna výkyvů teploty v oblasti Niño3.4 ve stejných modelech. Období 1850 až 1899 a 2050 až 2099: medián +14 % při středních a +24 % při velmi vysokých emisích, zesílení ve 33 ze 43 a 41 ze 47 modelů. Období 1900 až 1999 a 2000 až 2099: +8 a +15 %, zesílení ve 33 ze 43 a 38 ze 47. Období 1950 až 1999 a 2050 až 2099: +1 a +11 %, zesílení ve 23 ze 43 a 36 ze 47 modelů.">
          Tři způsoby, jak ze stejných modelů spočítat změnu výkyvů teploty hladiny. Vlevo jsou srovnávaná období,
          vpravo počet modelů, ve kterých výkyvy zesílily. Barva značí scénář.{" "}
          <FigureSource>Výpočet a graf: Klimatologie.eu z dat CMIP6.</FigureSource>
        </Figure>
        <p>
          Při porovnání celých století vychází zesílení ve velké většině modelů, a stejný závěr zveřejnili autoři,
          kteří tato období použili. Vezmeme-li druhé poloviny 20. a 21. století, medián při středních emisích
          klesne na +1 % a modely se rozdělí téměř napůl. V modelech totiž výkyvy zesílily už během 20. století
          a část změny tak zmizí ve výchozím období{" "}
          <SourceLink id={cai2022}>(Cai a kol. 2022)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Velký díl rozptylu způsobuje náhoda. Porovnali jsme v týchž bězích první dvě padesátiletí výpočtu, mezi
          nimiž se klima změnilo jen málo. Výkyvy teploty se i tak lišily u jednotlivých modelů od −15 do +23 %.
          Práce s mnoha běhy odhadla, že na náhodné kolísání připadá většina rozdílů mezi modely a že spolehlivý
          odhad změny u jednoho modelu vyžaduje 30 až 40 běhů{" "}
          <SourceLink id={ownData}>(vlastní výpočet, 1850–1899 proti 1900–1949)</SourceLink>{" "}
          <SourceLink id={maher2018}>(Maher a kol. 2018)</SourceLink>.
        </p>
        <p>
          Také skutečné rozdíly mezi modely však zůstávají. Mezi čtrnácti modely, které mnoho běhů mají,
          výkyvy v sedmi zesilují a v pěti nejprve zesílí a potom slábnou. Následující tabulka staví vedle sebe
          práce, jejichž čísla nelze převést na společnou veličinu{" "}
          <SourceLink id={maher2023}>(Maher a kol. 2023)</SourceLink>.
        </p>
        <StudyTable />
        <p>
          Dva řádky o rozdílu teplot se shodují ve velikosti, liší se však v době. Skupina kolem Plantona
          nachází slábnutí v 95 % modelů už od oteplení o 1,7 °C. V našem výpočtu slábne při stejném oteplení
          rozdíl teplot v 80 % běhů a jen o 0,12 °C. Naše dvacetiletí z jediného běhu obsahuje víc
          náhodného kolísání než průměr mnoha běhů, což může rozdíl zčásti vysvětlit. Ostatní příčiny jsme neověřovali{" "}
          <SourceLink id={planton}>(Planton a kol. 2026, oddíl 4)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
        </p>
        <p>
          Spor o směr dlouhodobé změny rozhodne pokračující měření. Pokud bude rozdíl teplot dál růst i při
          oteplení, při kterém má podle modelů zřetelně klesat, bude nutné modely tropického oceánu opravit. Modelový rozbor
          ukázal, že samotné oteplování Walkerovu cirkulaci zeslabuje asi o 8 % na stupeň a dosavadní zesílení
          nese rozložení teplot hladiny. Takové rozložení podle autorů pravděpodobně nevydrží celé
          století <SourceLink id={watanabe}>(Watanabe a kol. 2023)</SourceLink>{" "}
          <SourceLink id={seager2019}>(opačný názor: Seager a kol. 2019)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Nejpevnější oporu má zesílení výkyvů deště. Vyplývá z fyziky vodní páry a počítají s ním téměř všechny
          modely. Dlouhodobé slábnutí rozdílu teplot a pasátů se opírá o fyziku i o shodu modelů, důvěru v ně ale
          snižuje rozpor s měřením od roku 1979. Nejméně víme, kdy slábnutí převáží a zda zesílí samotné výkyvy
          teploty. U nich překrývá odezvu náhodné kolísání a rozdíly mezi modely{" "}
          <SourceLink id={yun}>(Yun a kol. 2021)</SourceLink>{" "}
          <SourceLink id={wills}>(Wills a kol. 2022)</SourceLink>{" "}
          <SourceLink id={maher2018}>(Maher a kol. 2018)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Chyby modelů.</strong> Porovnání 88 modelů s měřením ukázalo, že většina má chladný pás u rovníku
            příliš studený. Modely také málo rozlišují mezi El Niño a La Niña, přestože skutečné El Niño bývá
            silnější. Obě chyby ovlivňují přesun deště na východ. Oprava 13 chyb výrazně zmenšila nárůst extrémních
            El Niño a změnila i ráz budoucího oteplení{" "}
            <SourceLink id={plantonMetrics}>(Planton a kol. 2021)</SourceLink>{" "}
            <SourceLink id={tang}>(Tang a kol. 2021)</SourceLink>.
          </p>
          <p>
            <strong>Jeden běh na model.</strong> V našem výpočtu má každý model jediný běh a stejnou váhu, i když
            jsou si některé modely příbuzné. Rozpětí proto míchá rozdíly mezi modely s náhodným kolísáním. Pro
            průměry dvaceti let je to únosné, pro výkyvy v padesátiletích je náhodná část velká{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={maher2018}>(Maher a kol. 2018)</SourceLink>.
          </p>
          <p>
            <strong>Malé víry v oceánu.</strong> Většina globálních modelů nerozliší oceánské víry a vlny široké
            desítky až stovky kilometrů, které u rovníku přenášejí teplo. Jak by jejich zahrnutí změnilo výkyvy,
            z použitého souboru nepoznáme <SourceLink id={cai2022}>(Cai a kol. 2022)</SourceLink>.
          </p>
          <p>
            <strong>Měření.</strong> Trend za 47 let silně závisí na tom, na kterých letech začíná a končí. Rok 2026
            v něm chybí, protože ještě neskončil, a probíhající El Niño by trend snížilo. ERA5 jsme vzorkovali po
            30 hodinách a teplotu hladiny asi po deseti dnech. Samostatně zpracovaný záznam OISST dává u teploty téměř
            stejný výsledek. Před rokem 1979 je tlak v reanalýze méně spolehlivý, proto delší trend neuvádíme{" "}
            <SourceLink id={era5}>(Hersbach a kol. 2020)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
          <p>
            <strong>Aerosoly a výběr scénáře.</strong> Podíl aerosolů na nedávném zesílení se opírá hlavně o výpočty
            jednoho modelu. Ve scénářích ubývají různě rychle, a mohou tak ovlivnit rozdíly mezi scénáři
            v nejbližších desetiletích <SourceLink id={hwang}>(Hwang a kol. 2024)</SourceLink>{" "}
            <SourceLink id={heede2021}>(Heede a Fedorov 2021)</SourceLink>.
          </p>
          <p>
            <strong>Hranice extrémní zimy.</strong> Pevných 5 mm za den překročí model snáze, když v něm na východě
            přibude průměrného deště. Růst počtu proto nelze číst jako růst síly El Niño. Výsledek navíc
            pochází jen z modelů, které prošly výběrem{" "}
            <SourceLink id={cai2014}>(Cai a kol. 2014)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Z následujících souborů lze zopakovat výpočet změn rozdílu teplot, tlaku, větru a výkyvů i všechny grafy článku.</p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Při středních emisích se rozdíl teplot mezi západem a východem rovníkového Pacifiku zmenší do let
            2081–2100 v mediánu 43 modelů o 0,36 °C oproti letům 1850–1900, prostředních 90 % modelů počítá s úbytkem 0,03 až
            0,70 °C. Rozdíl tlaku, který pohání pasáty, slábne ve všech modelech a při vyšších emisích klesá
            víc <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
            <SourceLink id={planton}>(Planton a kol. 2026)</SourceLink>.
          </p>
          <p>
            El Niño a La Niña nezmizí. Výkyvy deště zesílí téměř ve všech modelech, v mediánu o 42 %, protože teplejší
            vzduch nese víc páry. Zim s vydatným deštěm na východě oceánu přibude, o kolik, je sporné. Výkyvy
            teploty hladiny mají medián +14 %, ale modely se neshodnou na směru{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={yun}>(Yun a kol. 2021)</SourceLink>{" "}
            <SourceLink id={tang}>(Tang a kol. 2021)</SourceLink>.
          </p>
          <p>
            Měření od roku 1979 ukazují zesílení rozdílu teplot i pasátů, které žádný ze srovnávaných modelů
            nevypočítal. Může jít o přechodné zdržení, které způsobuje studená voda z hloubky a aerosoly, nebo
            o chybu modelů. Většina citovaných prací pokládá zesílení za dočasné a slábnutí čeká později. Kdy začne,
            modely spolehlivě neurčují{" "}
            <SourceLink id={wills}>(Wills a kol. 2022)</SourceLink>{" "}
            <SourceLink id={heede2023}>(Heede a Fedorov 2023)</SourceLink>{" "}
            <SourceLink id={seager2019}>(Seager a kol. 2019)</SourceLink>.
          </p>
          <p>
            Vliv El Niño na střední Evropu je v modelech slabý dnes i na konci století. Pro české zimy je důležitější
            celkové oteplení a proudění nad Atlantikem{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={miksovsky}>(Mikšovský a kol. 2019)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
