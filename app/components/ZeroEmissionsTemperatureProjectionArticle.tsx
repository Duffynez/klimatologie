import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/teplota-po-zastaveni-emisi-co2";
const zecmip = "DOI_10_5194_bg_17_2987_2020";
const protocol = "DOI_10_5194_gmd_12_4375_2019";
const tarshish = "DOI_10_5281_zenodo_21516985";
const flat10 = "DOI_10_5194_gmd_18_5699_2025";
const flat10Data = "DOI_10_5281_zenodo_23736830";
const gibbs = "DOI_10_1038_s41558_026_02776_w";
const gibbsData = "DOI_10_5281_zenodo_22085244";
const hohn = "DOI_10_3389_fclim_2026_1877157";
const borowiak = "DOI_10_1038_s41612_025_01148_z";
const jenkins = "DOI_10_1029_2022GL101047";
const dvorak = "DOI_10_1038_s41558_022_01372_y";
const koven = "DOI_10_1088_1748_9326_acab1a";
const permafrost = "DOI_10_5194_bg_18_4937_2021";
const regional = "DOI_10_1088_1748_9326_ac9f59";
const cmip6 = "DATA_CMIP6_esm_1pct_brch_1000PgC";
const indicators = "DOI_10_5194_essd_18_3889_2026";
const carbonBudget = "DOI_10_5194_essd_18_3211_2026";
const fairCalibration = "DOI_10_5194_gmd_17_8569_2024";
const compatible = "DOI_10_1175_JCLI_D_19_0991_1";
const atlas = "DOI_10_1038_s41597_022_01739_y";
const ownData = "DATA_Projekce_Zastaveni_Emisi_2026";

type FigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function Figure({ id, file, height, alt, children }: FigureProps) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children}{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data grafu s původem (JSON)</a>
        {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
      </figcaption>
    </figure>
  );
}

function StudyTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={`${styles.table} ${styles.studyTable}`}>
        <caption>Výsledky prací, které používají jiné modely, jiné množství CO₂ nebo jiný výchozí okamžik</caption>
        <thead>
          <tr>
            <th scope="col">Práce a nástroj</th>
            <th scope="col">Veličina</th>
            <th scope="col">Výchozí stav</th>
            <th scope="col">Podmínka</th>
            <th scope="col">Výsledek</th>
            <th scope="col">Co vyjadřuje rozpětí</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">MacDougall a kol. 2020<small>18 modelů, pokus ZECMIP</small></th>
            <td>Globální teplota po 50 letech, průměr 20 let</td>
            <td>20 let kolem zastavení</td>
            <td>CO₂ roste o 1 % ročně, zastavení po 1 000 mld. tun uhlíku</td>
            <td>Průměr −0,07 °C, −0,36 až +0,29 °C</td>
            <td>Nejnižší a nejvyšší model</td>
          </tr>
          <tr>
            <th scope="row">Sanderson a kol. 2025<small>10 modelů, pokus flat10MIP, opravená data</small></th>
            <td>Stejná</td>
            <td>Stejný</td>
            <td>Sto let stálých emisí 10 mld. tun uhlíku ročně, potom nula</td>
            <td>Průměr +0,01 °C, −0,14 až +0,26 °C (náš výpočet)</td>
            <td>Nejnižší a nejvyšší model</td>
          </tr>
          <tr>
            <th scope="row">Borowiak a kol. 2025<small>Více modelů, vlastní kolísání odfiltrováno</small></th>
            <td>Globální teplota 50 let po zastavení</td>
            <td>Zastavení emisí</td>
            <td>Náhlé zastavení emisí CO₂</td>
            <td>Medián −0,19 °C, −0,44 až +0,04 °C</td>
            <td>Rozpětí podle abstraktu, který jeho význam neupřesňuje</td>
          </tr>
          <tr>
            <th scope="row">Hohn a kol. 2026<small>Asi 340 nastavení modelu UVic vybraných podle měření</small></th>
            <td>Pravděpodobnost, že se teplota po 50 letech zvýší</td>
            <td>Zastavení emisí</td>
            <td>Zastavení po 750, 1 000, 1 500 a 2 000 mld. tun uhlíku</td>
            <td>11 %, 19–25 %, 60–65 % a 89–94 %</td>
            <td>Různé roční tempo emisí</td>
          </tr>
          <tr>
            <th scope="row">Gibbs a kol. 2026<small>Model UKESM1.2, 3 běhy pro každou úroveň</small></th>
            <td>Globální teplota po 140 letech, průměr 20 let</td>
            <td>20 let kolem zastavení</td>
            <td>Zastavení při oteplení o 1,5, 2, 3, 4 a 5 °C</td>
            <td>+0,04, +0,13, +0,39, +0,56 a +0,50 °C (náš výpočet)</td>
            <td>Průměry tří běhů, rozptyl běhů ukazuje graf</td>
          </tr>
          <tr>
            <th scope="row">Jenkins a kol. 2022<small>Rozbor výsledků pokusu ZECMIP</small></th>
            <td>Tempo změny teploty během desetiletí po zastavení</td>
            <td>Zastavení emisí</td>
            <td>Zastavení při oteplení o 1,5 °C</td>
            <td>−0,036 až +0,025 °C za desetiletí</td>
            <td>5. až 95. percentil</td>
          </tr>
          <tr>
            <th scope="row">Tarshish a kol. 2026<small>Model FaIR, 841 nastavení</small></th>
            <td>Globální teplota v roce 2100</td>
            <td>Rok 2024</td>
            <td>Zastavení samotného CO₂ nebo všech emisí v roce 2024</td>
            <td>Mediány −0,04 °C a −0,17 °C (náš výpočet)</td>
            <td>5. až 95. percentil: −0,16 až +0,19 °C a −0,46 až +0,36 °C</td>
          </tr>
          <tr>
            <th scope="row">Dvorak a kol. 2022<small>Starší verze modelu FaIR, 6 729 nastavení</small></th>
            <td>Nejvyšší přechodné oteplení</td>
            <td>Rok zastavení</td>
            <td>Zastavení všech emisí v roce 2021</td>
            <td>+0,22 °C, návrat asi za 18 let</td>
            <td>Prostřední dvě třetiny výpočtů: 11 až 48 let</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function ZeroEmissionsTemperatureProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Teplota Země se nejspíš přestane zvyšovat a zůstane blízko hodnoty, na kterou do té doby vystoupila.
          Padesát let poté, co emise CO₂ v modelech naráz skončily, se globální teplota v průměru osmnácti modelů
          lišila od hodnoty při zastavení jen o −0,07 °C. Jednotlivé modely sahaly od ochlazení o 0,36 °C po
          oteplení o 0,29 °C. Platí to pro tisíc miliard tun uhlíku vypuštěného v podobě CO₂ a za podmínky, že se
          ostatní vlivy na klima nezmění.{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020, tab. 5)</SourceLink>
        </p>
        <p>
          Konec emisí tedy zastaví další oteplování, ale už vzniklé oteplení nevrátí. Tisíc miliard tun uhlíku
          přitom není vzdálené číslo. Lidstvo jich od roku 1850 do roku 2024 vypustilo asi 745 miliard. Kdyby
          se ostatní vlivy nezměnily, člověk narozený v roce konce emisí by podle většiny modelů prožil celý život ve
          světě zhruba tak teplém, jaký bude při jeho narození.{" "}
          <SourceLink id={carbonBudget}>(Friedlingstein a kol. 2026, oddíly 3.1.1 a 3.2.1)</SourceLink>
        </p>
        <p>
          Odpověď není jediné číslo, protože po zastavení emisí působí dva děje proti sobě. Oceán a souš dál
          odebírají CO₂ z ovzduší, a tím povrch ochlazují. Oceán zároveň pohlcuje čím dál méně tepla, a tím povrch
          otepluje. Výklad proto vede od dosavadního oteplení přes oba děje a postup výpočtu k výsledkům za
          padesát let, za staletí a pro různá množství CO₂. Potom ukáže, co se stane, když skončí i ostatní emise,
          a jak modely obstály proti měření.{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíly 1 a 3.4)</SourceLink>
        </p>

        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#vychozi-stav">Dokud emise trvají, teplota roste</a></li>
              <li><a href="#co-ridi">Úbytek CO₂ povrch ochlazuje, prohřívání oceánu ho otepluje</a></li>
              <li><a href="#vypocet">Jak se svět bez emisí počítá</a></li>
              <li><a href="#vysledek">Po padesáti letech se teplota změní jen o desetiny stupně</a></li>
              <li><a href="#mnozstvi">Čím víc CO₂ a tepla, tím větší riziko dalšího oteplování</a></li>
              <li><a href="#staleti">Během staletí většina modelů mírně chladne</a></li>
              <li><a href="#vsechny-emise">Když skončí všechny emise, teplota nejdřív stoupne</a></li>
              <li><a href="#cesko">Ve střední Evropě je výsledek nejistější než pro celou Zemi</a></li>
              <li><a href="#srovnani-s-merenim">Jak modely obstály proti měření</a></li>
              <li><a href="#rozdily-studii">Různé postupy se shodují na hodnotě blízko nuly</a></li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="vychozi-stav">Dokud emise trvají, teplota roste</h2>
        <p>
          Země je dnes výrazně teplejší než před rozmachem průmyslu. V průměru let 2016–2025 naměřily stanice, lodě
          a bóje oteplení o 1,26 °C oproti letům 1850–1900. Nejistota tohoto údaje činí zhruba desetinu stupně. Jde o globální teplotu, tedy
          průměr teploty vzduchu nad pevninou a povrchu moře z celé planety. Jak se z tisíců míst skládá jedno
          číslo, popisuje <Link className="text-link" href="/pozorovani/gmst/#globalni-vypocet">oddíl o výpočtu
          globální teploty</Link>. <SourceLink id={indicators}>(Forster a kol. 2026, oddíl 7 a tab. 6)</SourceLink>
        </p>
        <p>
          Oxidu uhličitého v ovzduší zatím každý rok přibývá. V roce 2025 lidstvo vypustilo CO₂ s obsahem
          11,5 miliardy tun uhlíku a průměrná koncentrace dosáhla 425,6 ppm. Jednotka ppm udává, kolik molekul CO₂
          připadá na milion molekul suchého vzduchu. V ovzduší zůstává zhruba polovina vypuštěného množství. Zbytek
          pohlcuje oceán a rostliny s půdou.{" "}
          <SourceLink id={carbonBudget}>(Friedlingstein a kol. 2026, tab. 7 a oddíl 3)</SourceLink>
        </p>
        <p>
          Množství v celém článku uvádíme v miliardách tun uhlíku. Uhlík tvoří v molekule CO₂ jen část hmotnosti,
          takže jedna tuna uhlíku odpovídá 3,66 tuny CO₂. Pokus, na kterém stojí hlavní odpověď, zastavuje emise
          po tisíci miliardách tun. Lidstvu do této hodnoty zbývá zhruba 255 miliard, tedy při současných
          emisích asi 22 let. Nejistota dosavadního součtu přitom činí několik desítek miliard tun.{" "}
          <SourceLink id={carbonBudget}>(Friedlingstein a kol. 2026, tab. 8)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní přepočet Klimatologie.eu)</SourceLink>
        </p>
        <p>
          Změnu po zastavení emisí nemáme s čím přímo porovnat, protože emise dosud nikdy neskončily. Čistými
          nulovými emisemi rozumíme stav, kdy lidé z ovzduší odstraní stejně CO₂, kolik do něj vypustí. Dál proto
          sledujeme jednu veličinu: rozdíl mezi globální teplotou po určité době a globální teplotou
          v okamžiku zastavení. Kladné číslo znamená, že oteplování pokračuje, záporné, že Země chladne. Vědci tento
          rozdíl označují anglickou zkratkou ZEC, česky závazek nulových emisí.{" "}
          <SourceLink id={protocol}>(Jones a kol. 2019, oddíl 1)</SourceLink>
        </p>

        <h2 id="co-ridi">Úbytek CO₂ povrch ochlazuje, prohřívání oceánu ho otepluje</h2>
        <p>
          Často se uvádí, že Země má další oteplení „v zásobě“. To platí pro jinou situaci: kdyby se koncentrace
          CO₂ v ovzduší udržela na stejné hodnotě. Povrch by se pak dál ohříval, dokud by oceán nedohnal zvýšený
          přísun energie. Aby ale koncentrace zůstala stálá, musely by emise pokračovat a nahrazovat CO₂, který
          odebírá oceán a souš. Když emise skončí, koncentrace začne klesat a úloha se změní.{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 1)</SourceLink>
        </p>
        <p>
          První děj povrch ochlazuje. Oceán a souš za uplynulá desetiletí nestihly přijmout všechen CO₂, který by
          odpovídal jeho vyšší koncentraci v ovzduší. Pohlcují jej proto dál, i když nový nepřibývá. S menším
          množstvím CO₂ slábne skleníkový jev a Země vyzařuje do vesmíru víc tepla. Oběma cestám, kterými uhlík
          mizí z ovzduší, se věnuje{" "}
          <Link className="text-link" href="/mechanismy/puvod-rustu-atmosferickeho-co2/#mechanismus">článek o původu
          růstu CO₂</Link>. <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 3.4)</SourceLink>
        </p>
        <p>
          Druhý děj povrch otepluje. Hluboký oceán je chladnější, než odpovídá dnešnímu ovzduší, a proto teplo
          z povrchu odvádí. Funguje jako studená podlaha v právě zatopené místnosti. Jak se prohřívá, odvádí tepla
          čím dál méně a víc ho zůstává u povrchu. Tok tepla do oceánu vysvětluje článek{" "}
          <Link className="text-link" href="/mechanismy/pohlcovani-a-presun-tepla-oceanem/">o pohlcování a přesunu
          tepla oceánem</Link>. <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 3.4)</SourceLink>
        </p>
        <p>
          Oba děje lze v modelech sledovat zvlášť. Následující graf ukazuje nahoře, kolik CO₂ po zastavení emisí
          z ovzduší ubylo, a dole, kolik tepla Země ještě přijímá navíc proti tomu, kolik vyzáří. Většina
          z tohoto přebytku končí v oceánu. Rozhodující je, že obě skupiny křivek klesají současně.
        </p>
        <Figure id="graf-deje" file="co2-a-teplo" height={610} alt="Horní panel: po zastavení emisí ubylo v mediánu osmnácti modelů 77 ppm CO₂ za 50 let a 98 ppm za 90 let. Dolní panel: přebytek energie Země klesl v mediánu patnácti modelů z 1,3 na 0,6 W/m² za 50 let a na 0,4 W/m² za 90 let. Křivky všech modelů nahoře klesají, dole se rozcházejí víc.">
          Nahoře úbytek CO₂ v ovzduší od zastavení emisí, dole přebytek energie, kterou Země přijímá na každý metr
          čtvereční. Vodorovná osa ukazuje roky od zastavení. Slabé čáry jsou jednotlivé modely, silná čára jejich
          medián, tedy prostřední hodnota. V dolní části chybějí tři modely, jejichž tok tepla v datech není nebo má jinou
          podobu. Pokus s 1 000 miliardami tun uhlíku, dvacetileté průměry. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={tarshish}>Tarshish a kol. 2026 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Za padesát let ubylo z ovzduší v prostředním modelu 77 ppm CO₂. V ovzduší přesto zůstalo asi 70 %
          zvýšení, které tam lidé vytvořili. Přebytek energie se za stejnou dobu zmenšil zhruba na polovinu,
          z 1,3 na 0,6 wattu na metr čtvereční. Koncentrace tedy klesla jen částečně, ale stačilo to k tomu, aby
          se oslabení skleníkového jevu a slábnoucí odvod tepla do oceánu přibližně vyrovnaly.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu z dat Tarshish a kol. 2026)</SourceLink>
        </p>
        <p>
          O tom, který děj převáží, rozhoduje pohlcování uhlíku oceánem i souší. Samotné pohlcování CO₂ oceánem by v žádném
          modelu nevyvážilo zmenšující se odvod tepla. Teprve spolu s uhlíkem, který přijmou rostliny a půda, může
          výsledek klesnout k nule nebo pod ni. Modely se přitom v pohlcování uhlíku souší velmi liší. Naopak citlivost klimatu, tedy to, jak
          silně se model otepluje při zdvojnásobení CO₂, změnu po zastavení nevysvětluje téměř vůbec.{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíly 3.4 a 3.5)</SourceLink>
        </p>

        <p>
          Rovnováha obou dějů také vysvětluje, proč se oteplení po skončení emisí nevrátí. Aby Země vychladla na
          předprůmyslovou teplotu, muselo by z ovzduší zmizet téměř všechno CO₂, které lidé přidali. Oceán a souš
          ho ale za desítky let odeberou jen část. Rychlejší pokles by vyžadoval, aby lidé z ovzduší odstraňovali
          víc CO₂, než kolik ho vypouštějí. Tomu se říká čisté záporné emise a tento článek je nepočítá. Kolik CO₂
          lze ještě vypustit, než oteplení překročí zvolenou mez, řeší{" "}
          <Link className="text-link" href="/projekce/zbyvajici-uhlikovy-rozpocet/">projekce zbývajícího uhlíkového
          rozpočtu</Link>. <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíly 1 a 3)</SourceLink>{" "}
          <SourceLink id={protocol}>(Jones a kol. 2019, oddíl 1)</SourceLink>
        </p>

        <h2 id="vypocet">Jak se svět bez emisí počítá</h2>
        <p>
          Hlavní odpověď pochází ze společného pokusu ZECMIP. Zapojilo se do něj 18 modelů dvou druhů. Devět
          složitých modelů (ESM) počítá počasí, proudění oceánu, vegetaci i koloběh uhlíku v podrobné síti buněk.
          Devět zjednodušených modelů (EMIC) popisuje tytéž děje hruběji, zato zvládne spočítat celá
          staletí. Zadání měly všechny shodné, postup výpočtu si každý tým ponechal vlastní.{" "}
          <SourceLink id={protocol}>(Jones a kol. 2019)</SourceLink>{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 2)</SourceLink>
        </p>
        <p>
          Pokus mění jediný vstup. Koncentrace CO₂ roste od předprůmyslové hodnoty o 1 % ročně, dokud lidstvo ve
          výpočtu nevypustí předepsané množství uhlíku. Potom jsou emise ze dne na den nulové. Metan, aerosoly
          i využití půdy zůstávají po celou dobu na předprůmyslové úrovni. Zadání tedy není scénářem skutečného
          vývoje. Slouží k tomu, aby bylo vidět, co po zastavení udělá samotný CO₂.{" "}
          <SourceLink id={protocol}>(Jones a kol. 2019, oddíl 2)</SourceLink>
        </p>
        <Figure id="postup" file="vypocet" height={578} alt="Šest kroků výpočtu na příkladu modelu CanESM5: CO₂ roste o 1 % ročně, emise skončí v 61. roce po 1 000 miliardách tun uhlíku při 516 ppm, teplota při zastavení je +2,27 °C, za 50 let bez emisí ubude 81 ppm CO₂, teplota po 50 letech je +2,14 °C a rozdíl −0,13 °C.">
          Cesta od zadání k jednomu číslu. Příklad sleduje model CanESM5 od začátku růstu CO₂ po padesátý rok bez
          emisí. Teploty v krocích 3 a 5 jsou oproti předprůmyslové době v témže modelu. Schéma sestavila
          Klimatologie.eu podle <SourceLink id={protocol}>Jones a kol. 2019</SourceLink>{" "}
          a <SourceLink id={zecmip}>MacDougall a kol. 2020, oddíl 2.3</SourceLink>, hodnoty příkladu pocházejí z dat{" "}
          <SourceLink id={tarshish}>Tarshish a kol. 2026 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          V příkladu se model CanESM5 do konce emisí oteplil o 2,27 °C. O padesát let později byl oproti
          předprůmyslové době teplejší o 2,14 °C. Rozdíl −0,13 °C je výsledkem tohoto modelu. Obě teploty jsou
          průměrem dvaceti let, protože jednotlivé roky kolísají i bez vnější příčiny, například kvůli jevu
          El Niño. <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 2.3 a tab. 5)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>
        </p>
        <p>
          Z osmnácti takových čísel vznikne průměr a rozpětí od nejnižšího po nejvyšší model. Rozpětí ukazuje,
          jak se liší modely, a neříká, s jakou pravděpodobností výsledek nastane. Každý model přispěl jedním během,
          takže do rozdílů vstupuje i náhodné kolísání. Časové průběhy pro grafy jsme přepočítali z veřejných dat.
          Od publikované tabulky se naše hodnoty liší nejvýš o 0,03 °C.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={tarshish}>(Tarshish a kol. 2026, data)</SourceLink>
        </p>

        <h2 id="vysledek">Po padesáti letech se teplota změní jen o desetiny stupně</h2>
        <p>
          Hlavní graf ukazuje výsledek všech osmnácti modelů. Body vlevo od nuly patří modelům, které po zastavení
          emisí chladly, body vpravo modelům, které se oteplovaly dál. Za pozornost stojí, kolik modelů leží těsně
          u nuly a zda se složité a zjednodušené modely liší.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={570} alt="Změna globální teploty 50 let po zastavení emisí v 18 modelech. Nejvíc se oteplují IAPRAS (+0,29 °C) a UKESM1-0-LL (+0,28 °C), nejvíc chladnou PLASIM-GENIE (−0,36 °C) a NorESM2-LM (−0,33 °C). Průměr je −0,07 °C a směrodatná odchylka 0,19 °C. Deset modelů leží mezi −0,08 a +0,06 °C.">
          Změna globální teploty mezi zastavením emisí a průměrem 40. až 59. roku po něm. Každá značka je jeden
          model. Plné kruhy označují složité modely, kosočtverce zjednodušené. Čárkovaná čára je průměr a šedý pruh
          jedna směrodatná odchylka, tedy obvyklá vzdálenost modelu od průměru. Zastavení po 1 000 miliardách tun
          uhlíku. Graf sestavila Klimatologie.eu z tabulky 5 studie{" "}
          <SourceLink id={zecmip}>MacDougall a kol. 2020 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Průměr činí −0,07 °C a obvyklá odchylka modelu od něj 0,19 °C. Znaménko proto není jisté: deset modelů
          chladlo a osm se mírně oteplovalo. Velikost změny je naopak malá ve všech. Modely se do konce emisí
          oteplily průměrně o 1,7 °C, takže i nejkrajnější z nich změnil dosažené oteplení nejvýš zhruba
          o čtvrtinu. <SourceLink id={zecmip}>(MacDougall a kol. 2020, tab. 5)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>
        </p>
        <p>
          Stejný závěr dává druhý, novější pokus s jiným průběhem emisí. V projektu flat10MIP vypouštěly modely sto let
          stálých deset miliard tun uhlíku ročně a potom nic. Průměr deseti modelů vychází po padesáti letech
          +0,01 °C, s rozpětím −0,14 až +0,26 °C. Podrobné srovnání obou pokusů následuje v{" "}
          <a href="#rozdily-studii">oddílu o rozdílech studií</a>.{" "}
          <SourceLink id={flat10}>(Sanderson a kol. 2025)</SourceLink>{" "}
          <SourceLink id={flat10Data}>(opravená data, 2026)</SourceLink>
        </p>

        <h3 id="prubeh">Rozdíly mezi modely se s časem zvětšují</h3>
        <p>
          Padesát let je dohodnutý okamžik, nikoli konec vývoje. Další graf sleduje tytéž modely rok za rokem
          až k devadesátému roku. Je na něm vidět, zda se některý model po padesáti letech neobrátí.
        </p>
        <Figure id="graf-prubeh" file="prubeh" height={480} alt="Změna globální teploty během 90 let po zastavení emisí v 18 modelech. Průměr je −0,01 °C po 25 letech a −0,12 °C po 90 letech. Po 90 letech leží modely mezi −0,72 °C (PLASIM-GENIE) a +0,32 °C (UKESM1-0-LL). IAPRAS se nejprve oteplí o více než 0,3 °C a potom se vrací k nule.">
          Změna globální teploty od konce emisí v jednotlivých modelech, dvacetileté průměry. Plné čáry jsou
          složité modely, čárkované zjednodušené. Svislá čára označuje padesátý rok z hlavního grafu. Všechny
          křivky začínají v nule, protože se počítají od teploty při zastavení. Graf sestavila Klimatologie.eu
          z dat <SourceLink id={tarshish}>Tarshish a kol. 2026 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Během prvních 25 let se průměr modelů téměř nezmění. Po 90 letech leží na −0,12 °C a rozpětí se roztáhne
          od −0,72 do +0,32 °C. Modely se neubírají společným směrem. Model IAPRAS se nejprve oteplí a potom vrátí
          k nule, CNRM-ESM2-1 se začne zřetelně oteplovat až po padesáti letech.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu z dat Tarshish a kol. 2026)</SourceLink>
        </p>
        <p>
          Tempo této změny je proti dnešnímu oteplování malé. Rozbor, který výsledky modelů převedl na odhad
          s pravděpodobností, udává při zastavení na úrovni 1,5 °C změnu mezi −0,036 a +0,025 °C za desetiletí.
          V tomto rozpětí leží prostředních 90 % výpočtů. Výsledek proto autoři používají také k odhadu, kolik CO₂
          by bylo třeba každý rok odstraňovat nebo naopak směli vypouštět, aby teplota zůstala stálá.{" "}
          <SourceLink id={jenkins}>(Jenkins a kol. 2022)</SourceLink>
        </p>

        <p>
          Skutečné emise neskončí ze dne na den, budou klesat postupně. Část změny pak proběhne ještě předtím, než
          dosáhnou nuly. Ve výpočtu, ve kterém emise plynule vzrostly a zase klesly, nastala před dosažením nuly zhruba
          polovina celé změny. Oceán a souš totiž dohánějí svůj dluh už během let, kdy emise slábnou. Samotný den, kdy
          čisté emise klesnou na nulu, by proto na křivce teploty nebyl zřetelným zlomem. Důležitější je, že
          růst předtím zpomalí a potom ustane.{" "}
          <SourceLink id={koven}>(Koven a kol. 2023)</SourceLink>
        </p>

        <h2 id="mnozstvi">Čím víc CO₂ a tepla, tím větší riziko dalšího oteplování</h2>
        <p>
          Hlavní výsledek platí pro jedno množství CO₂. Pokud by lidstvo vypustilo dvakrát víc, oceán a souš by
          pohlcovaly uhlík hůř a teplejší půda by ho víc uvolňovala. To může rovnováhu obou dějů posunout. Ověřují
          to dva druhy pokusů: jeden zastavuje emise po různém množství uhlíku, druhý při různém oteplení.{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020)</SourceLink>{" "}
          <SourceLink id={gibbs}>(Gibbs a kol. 2026)</SourceLink>
        </p>
        <Figure id="graf-mnozstvi" file="mnozstvi" height={600} alt="Horní panel: v 11 společných modelech je průměrná změna po 50 letech −0,03 °C při 750, −0,01 °C při 1 000 a +0,12 °C při 2 000 miliardách tun uhlíku. Dolní panel: v modelu UKESM1.2 je průměrná změna po 140 letech +0,04 °C při zastavení na 1,5 °C, +0,13 °C na 2 °C, +0,39 °C na 3 °C, +0,56 °C na 4 °C a +0,50 °C na 5 °C.">
          Nahoře změna teploty po 50 letech v jedenácti modelech, které spočítaly všechna tři množství. Kroužek je
          průměr, čára jedna směrodatná odchylka. Dole jediný model UKESM1.2, ve kterém emise skončily při pěti
          úrovních oteplení. Každý bod je jeden běh, světlé body platí po 50 letech, tmavé po 140. Graf sestavila
          Klimatologie.eu z dat <SourceLink id={tarshish}>Tarshish a kol. 2026 (CC BY 4.0)</SourceLink>{" "}
          a <SourceLink id={gibbsData}>Gibbs a kol. 2026 (licence MIT)</SourceLink>.
        </Figure>
        <p>
          Při 750 a 1 000 miliardách tun uhlíku se průměr jedenácti společných modelů od nuly téměř neliší. Při
          2 000 miliardách vychází +0,12 °C a rozptyl mezi modely se zvětší. Posun je tedy menší než
          rozdíly mezi jednotlivými modely, ale jeho směr odpovídá fyzice.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu z dat Tarshish a kol. 2026)</SourceLink>
        </p>
        <p>
          V britském modelu UKESM1.2 se změna láme zhruba u 2 °C. Když emise skončily při tomto nebo menším
          oteplení, lišila se teplota i po 140 letech v průměru tří běhů nejvýš asi o desetinu stupně. Při zastavení na 4 °C naproti tomu
          přibylo téměř 0,6 °C. Jde o jediný model, který navíc patří k těm, jež se po zastavení oteplují
          nejvíc. Ukazuje tedy možné riziko, ne typický výsledek.{" "}
          <SourceLink id={gibbs}>(Gibbs a kol. 2026)</SourceLink>{" "}
          <SourceLink id={gibbsData}>(data, vlastní výpočet)</SourceLink>
        </p>
        <p>
          Stejný směr potvrzuje práce, která použila jiný model a asi 340 jeho nastavení vybraných podle měření.
          Pravděpodobnost, že se Země po padesáti letech dál oteplí, v ní roste s množstvím uhlíku. Při tisíci miliardách
          tun činí 19 až 25 % podle ročního tempa emisí, při dvou tisících 89 až 94 %.{" "}
          <SourceLink id={hohn}>(Hohn a kol. 2026, oddíl 3)</SourceLink> Dřívější zastavení tedy nejen omezí
          dosažené oteplení, ale také zvýší šanci, že se na něm teplota skutečně zastaví.
        </p>

        <h2 id="staleti">Během staletí většina modelů mírně chladne</h2>
        <p>
          Oceán se prohřívá celá staletí, a proto má smysl ptát se i na dobu daleko za rokem 2100. Tak dlouhé
          výpočty zvládly jen některé modely. Přes devět set let bez emisí sledujeme osm zjednodušených modelů.
        </p>
        <Figure id="graf-staleti" file="staleti" height={450} alt="Změna globální teploty v osmi zjednodušených modelech během 900 let po zastavení emisí. Medián je −0,18 °C po 200 letech, −0,32 °C po 500 a −0,40 °C po 900 letech. Nejvíc chladne PLASIM-GENIE (−0,87 °C), jediný UVic ESCM se pomalu otepluje (+0,26 °C).">
          Změna globální teploty od konce emisí během devíti set let. Čárkovaně jednotlivé modely, silně jejich
          medián. Zastavení po 1 000 miliardách tun uhlíku, dvacetileté průměry po padesáti letech. Rozpětí je
          rozdíl mezi modely. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={tarshish}>Tarshish a kol. 2026 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Prostřední model je po pěti stech letech chladnější o 0,32 °C a po devíti stech letech o 0,40 °C. Oteplení
          vzniklé spalováním tedy z větší části přetrvá téměř tisíc let, protože značná část CO₂ v ovzduší zůstává.
          Sedm z osmi modelů chladne. Jediný UVic ESCM se zvolna otepluje, na konci je teplejší
          o 0,26 °C.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu z dat Tarshish a kol. 2026)</SourceLink>{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Za staletí se může projevit i děj, který část modelů nepočítá. Trvale zmrzlá půda, permafrost, při oteplení
          taje a uvolňuje uhlík, i když lidé už žádný nevypouštějí. Pokus s 250 nastaveními jednoho modelu odhadl, že
          tím k teplotě přibude 0,06 °C po padesáti letech a 0,27 °C po pěti stech letech. Většinu
          ochlazení, které za tu dobu vychází prostřednímu modelu, by to smazalo. Odhady množství uvolněného uhlíku popisuje{" "}
          <Link className="text-link" href="/projekce/permafrost-a-uhlik/">projekce permafrostu</Link>.{" "}
          <SourceLink id={permafrost}>(MacDougall 2021, abstrakt)</SourceLink>
        </p>

        <h2 id="vsechny-emise">Když skončí všechny emise, teplota nejdřív stoupne</h2>
        <p>
          Dosud šlo jen o CO₂. Při spalování uhlí a ropy ale vznikají také aerosoly, drobné částice, které
          odrážejí sluneční světlo a část oteplení zakrývají. Z ovzduší zmizí během dní až týdnů, jakmile jejich
          zdroj skončí. Metan naopak otepluje a jeho množství klesá roky až desetiletí. Když přestanou všechny emise
          najednou, chladicí clona proto zmizí dřív než teplo zadržované metanem.{" "}
          <SourceLink id={dvorak}>(Dvorak a kol. 2022)</SourceLink>
        </p>
        <p>
          Velikost tohoto výkyvu ukazuje jednoduchý model FaIR. Celou Zemi popisuje několika rovnicemi pro uhlík,
          další látky a teplo, takže jej lze spustit s 841 různými nastaveními, která odpovídají měřené
          teplotě, teplu v oceánu i koncentraci CO₂. V následujícím pokusu skončily emise v roce 2024. Do té doby
          model dostal skutečný vývoj emisí, nikoli umělý růst o procento ročně.{" "}
          <SourceLink id={fairCalibration}>(Smith a kol. 2024)</SourceLink>{" "}
          <SourceLink id={tarshish}>(Tarshish a kol. 2026)</SourceLink>
        </p>
        <Figure id="graf-vsechny" file="vsechny-emise" height={640} alt="Horní panel: po zastavení samotných emisí CO₂ v roce 2024 je medián změny v roce 2100 −0,04 °C, prostředních 90 % výpočtů −0,16 až +0,19 °C. Dolní panel: po zastavení všech emisí teplota do roku 2030 stoupne v mediánu o 0,20 °C, kolem poloviny století se vrací k výchozí hodnotě a v roce 2100 je −0,17 °C, s rozpětím −0,46 až +0,36 °C.">
          Změna globální teploty oproti roku 2024 ve dvou pokusech s modelem FaIR. Nahoře skončí jen emise CO₂, dole
          všechny lidské emise včetně aerosolů a metanu. Tečkovaná čára je výpočet pro minulost, plná čára medián
          pro budoucnost a barevný pás prostředních 90 % ze 841 nastavení. Pás vyjadřuje nejistotu uvnitř jednoho
          modelu. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={tarshish}>Tarshish a kol. 2026 (CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Po zastavení samotného CO₂ se teplota v prostředním výpočtu do konce století prakticky nezmění. Když
          skončí všechny emise, během několika let stoupne asi o 0,2 °C. Potom začne převažovat úbytek metanu a dalších
          krátkodobých plynů. Na úroveň roku 2024 se teplota vrátí v mediánu za 33 let a v roce 2100 je
          o 0,17 °C nižší. <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu z dat Tarshish a kol. 2026)</SourceLink>
        </p>
        <p>
          Podobný výkyv našla dřívější práce se starší verzí téhož modelu. Po zastavení všech emisí v roce 2021
          v ní teplota přechodně stoupla o 0,22 °C a nad výchozí hodnotou zůstala asi 18 let. Obě práce sdílejí
          základ modelu, takže nejde o nezávislé potvrzení. Shodně však ukazují, že pro další desetiletí záleží
          na aerosolech a metanu víc než na dozvuku CO₂.{" "}
          <SourceLink id={dvorak}>(Dvorak a kol. 2022)</SourceLink>
        </p>

        <h2 id="cesko">Ve střední Evropě je výsledek nejistější než pro celou Zemi</h2>
        <p>
          Samostatnou projekci pro české území jsme v otevřeně dostupné literatuře nenašli. Nejbližší práce
          popsala rozložení změny po celé Zemi v devíti složitých modelech. Průměrná změna po padesáti letech v ní
          činí nad pevninou −0,23 °C a nad oceánem −0,08 °C. Pevnina tedy po zastavení emisí chladne víc než
          oceán, podobně jako se předtím víc ohřívala. V pásu mezi 30. a 60. stupněm severní šířky, kde leží Česko,
          vychází průměr −0,27 °C.{" "}
          <SourceLink id={regional}>(MacDougall a kol. 2022)</SourceLink>
        </p>
        <p>
          Pro střední Evropu jsme proto udělali vlastní výpočet. Podrobná teplotní pole z hlavního pokusu jsou
          v úložišti, ze kterého jsme čerpali, dostupná jen pro čtyři modely. Vybrali jsme z nich obdélník mezi 45.
          a 55. rovnoběžkou a 5. a 25. poledníkem, tedy území od Porýní po západní Ukrajinu. Z běhu, ve kterém
          CO₂ neroste, jsme navíc zjistili, o kolik teplota v tomto území kolísá sama od sebe.{" "}
          <SourceLink id={cmip6}>(CMIP6, měsíční teploty)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>
        </p>
        <Figure id="graf-evropa" file="stredni-evropa" height={520} alt="Změna teploty 50 let po zastavení emisí ve čtyřech modelech. Střední Evropa: CESM2 −0,99 °C, GISS-E2-1-G-CC −0,74 °C, NorESM2-LM −0,56 °C a GFDL-ESM4 −0,16 °C. Celá Země v týchž modelech −0,31, −0,04, −0,34 a −0,21 °C. Dvě směrodatné odchylky vlastního kolísání střední Evropy jsou 0,4 až 0,9 °C.">
          Změna teploty 50 let po zastavení emisí na celé Zemi, v pásu 30–60° severní šířky a ve střední Evropě. Bod
          je rozdíl dvacetiletých průměrů z jediného běhu modelu. Čára sahá dvě směrodatné odchylky vlastního
          kolísání na obě strany. Pokud protíná nulu, nelze změnu odlišit od náhody. Spočítala a nakreslila Klimatologie.eu
          z dat <SourceLink id={cmip6}>CMIP6 (CC BY-SA 4.0)</SourceLink>. Ke stažení je také{" "}
          <a className="text-link" href={`${media}/evropa.py`} download>skript výpočtu (Python)</a>.
        </Figure>
        <p>
          Ve všech čtyřech modelech střední Evropa po zastavení emisí chladla, v jednom z nich v mezích
          náhody. Z toho nelze usoudit, že se ochladí i ve skutečnosti. Všechny čtyři modely totiž chladnou i jako celek
          a modely, ve kterých oteplování pokračuje, mezi veřejnými poli chybějí. Spolehlivě výpočet ukazuje jen to, že vlastní
          kolísání střední Evropy je dvakrát až tři a půlkrát větší než kolísání celé Země.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>
        </p>
        <p>
          Pro Česko z toho plyne dvojí. Dlouhodobé oteplení by se po skončení emisí CO₂ mělo zastavit stejně jako
          ve zbytku světa a k podnebí 19. století by se země v dohledné době nevrátila. Jednotlivá desetiletí ale mohou být
          znatelně teplejší nebo chladnější jen vlivem proudění vzduchu a oceánu. O kolik se Evropa oteplí, než emise
          skončí, rozebírá{" "}
          <Link className="text-link" href="/projekce/otepleni-evropy/">projekce oteplení Evropy</Link>.{" "}
          <SourceLink id={regional}>(MacDougall a kol. 2022)</SourceLink>{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020)</SourceLink>
        </p>

        <h2 id="srovnani-s-merenim">Jak modely obstály proti měření</h2>
        <p>
          Svět s nulovými emisemi zatím nikdo nezměřil, a proto nelze hlavní výsledek ověřit přímo. Neexistuje ani
          starší projekce, kterou by šlo porovnat s pozdějším vývojem. Zkoušet lze obě části, ze kterých se
          výsledek skládá: jak model přepočítává CO₂ na teplotu a kolik uhlíku v něm pohlcuje oceán se souší.
          Následující graf porovnává obojí s měřením.
        </p>
        <Figure id="graf-mereni" file="srovnani-s-merenim" height={510} alt="Horní panel: naměřené oteplení v letech 2016–2025 je 1,26 °C, rozpětí 1,13 až 1,36 °C. Devět modelů má průměr 1,20 °C, od 0,88 °C (NorESM2-LM) po 1,85 °C (CanESM5). Dolní panel: fosilní emise za roky 1850–2014 jsou podle evidence 400 ± 20 miliard tun uhlíku, podle devíti modelů 394 ± 59.">
          Nahoře oteplení v letech 2016–2025 oproti letům 1850–1900. Hnědý kroužek a pruh jsou měření s velmi
          pravděpodobným rozpětím, modré body jednotlivé modely s jedním během. Model dostal do roku 2014 skutečné
          vlivy a potom střední emise (SSP2-4.5). Dole množství fosilních emisí, které odpovídá vývoji CO₂
          v ovzduší: podle evidence paliv a podle modelů. Čáry v dolní části znamenají jednu směrodatnou odchylku.
          Graf sestavila Klimatologie.eu z dat <SourceLink id={indicators}>Forster a kol. 2026</SourceLink>,{" "}
          <SourceLink id={atlas}>Atlasu IPCC (Iturbide a kol. 2022, CC BY 4.0)</SourceLink>{" "}
          a <SourceLink id={compatible}>Liddicoat a kol. 2021, tab. 5</SourceLink>.
        </Figure>
        <p>
          Dosavadní oteplení modely v průměru vystihují. Devět složitých modelů, které patří do stejných rodin jako
          modely hlavního pokusu, dává průměr 1,20 °C, zatímco měření ukazuje 1,26 °C. Jednotlivě se ale rozcházejí. CanESM5
          se otepluje příliš rychle a NorESM2-LM příliš pomalu. Na změnu po
          zastavení emisí se z toho ale usuzovat nedá, protože s celkovou citlivostí modelu téměř nesouvisí.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu z Atlasu IPCC)</SourceLink>{" "}
          <SourceLink id={indicators}>(Forster a kol. 2026, tab. 6)</SourceLink>{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 3.5)</SourceLink>
        </p>
        <p>
          Koloběh uhlíku obstál v průměru také, v jednotlivých modelech hůř. Autoři u devíti modelů zpětně spočítali,
          kolik uhlíku muselo vzniknout spalováním, aby koncentrace CO₂ rostla tak, jak byla naměřena. Vyšlo
          394 miliard tun, evidence udává 400. Rozptyl mezi modely je však trojnásobný proti nejistotě evidence
          a jen dva z devíti modelů se do ní vešly. Většina množství podhodnotila.{" "}
          <SourceLink id={compatible}>(Liddicoat a kol. 2021, tab. 5 a oddíl 4)</SourceLink>
        </p>
        <p>
          Měření lze využít i k zúžení výsledku. Model FaIR používá jen taková nastavení, která souhlasí s naměřenou
          teplotou, teplem v oceánu a koncentrací CO₂. Když projde stejným pokusem s tisícem miliard tun uhlíku, vychází
          po padesáti letech medián −0,01 °C a prostředních 90 % výpočtů leží mezi −0,18 a +0,28 °C. Výběr podle
          měření tedy střed ponechává u nuly a krajní ochlazení zmenšuje. Možnost dalšího oteplení nevylučuje.{" "}
          <SourceLink id={fairCalibration}>(Smith a kol. 2024)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu z dat Tarshish a kol. 2026)</SourceLink>
        </p>

        <h2 id="rozdily-studii">Různé postupy se shodují na hodnotě blízko nuly</h2>
        <p>
          Hlavní číslo lze postavit vedle dvou dalších odhadů pro stejné množství uhlíku a stejnou dobu. Pokusy
          ZECMIP a flat10MIP používají velké modely, FaIR několik rovnic nastavených podle měření. Graf ukazuje,
          zda se jejich středy a rozpětí překrývají.
        </p>
        <Figure id="graf-studie" file="srovnani-studii" height={390} alt="Změna teploty 50 let po zastavení emisí po 1 000 miliardách tun uhlíku: ZECMIP průměr −0,07 °C a rozpětí modelů −0,36 až +0,29 °C, flat10MIP průměr +0,01 °C a rozpětí −0,14 až +0,26 °C, FaIR medián −0,01 °C a prostředních 90 % výpočtů −0,18 až +0,28 °C.">
          Tři odhady téže veličiny. U pokusů ZECMIP a flat10MIP jsou nad čárou jednotlivé modely, kroužek je průměr
          a čára sahá od nejnižšího po nejvyšší model. U modelu FaIR sloupec obsahuje prostřední dvě třetiny
          a čára prostředních 90 % nastavení. Rozpětí tedy nemají stejný význam. Graf sestavila Klimatologie.eu
          z prací <SourceLink id={zecmip}>MacDougall a kol. 2020</SourceLink>,{" "}
          <SourceLink id={flat10Data}>Sanderson a kol., opravená data 2026</SourceLink>{" "}
          a <SourceLink id={tarshish}>Tarshish a kol. 2026</SourceLink> (všechny CC BY 4.0).
        </Figure>
        <p>
          Všechny tři středy leží méně než desetinu stupně od nuly a rozpětí se z velké části kryjí. Shoda obou
          velkých pokusů má ovšem omezenou váhu, protože sedm z deseti modelů flat10MIP se v téže nebo novější verzi účastnilo
          i ZECMIP. FaIR stojí na jiném postupu, jeho rovnice pro uhlík ale byly nastaveny také podle velkých
          modelů. <SourceLink id={flat10}>(Sanderson a kol. 2025)</SourceLink>{" "}
          <SourceLink id={fairCalibration}>(Smith a kol. 2024)</SourceLink>
        </p>
        <p>
          Ani stejný model nedává v obou pokusech stejné číslo. ACCESS-ESM1.5 po padesáti letech vykázal
          +0,01 °C v ZECMIP a +0,19 °C ve flat10MIP. Příčinou může být jiná cesta k témuž množství uhlíku i náhodné
          kolísání, které jediný běh neoddělí. Rozhodlo by více běhů každého modelu se stejným zadáním. Pro
          odpověď z toho plyne, že rozdíly do jedné až dvou desetin stupně nelze přeceňovat.{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>{" "}
          <SourceLink id={flat10Data}>(opravená data, 2026)</SourceLink>
        </p>
        <p>
          U pokusu flat10MIP používáme opravená data, protože hodnoty po zastavení emisí v tabulce původního článku
          obsahovaly chyby. Autoři je sami našli a zveřejnili nový výpočet. Náš přepočet z časových průběhů modelů
          opravené hodnoty potvrzuje. Čtenář, který otevře původní tabulku 2, proto najde jiná čísla než zde.{" "}
          <SourceLink id={flat10Data}>(opravená data, 2026)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>
        </p>
        <p>
          Jedna práce naznačuje, že skutečná hodnota může ležet níž. Její autoři z výsledků modelů odfiltrovali
          přirozené kolísání a dostali medián −0,19 °C, tedy chladnější než dřívější odhady. Vycházíme přitom
          jen z abstraktu, který význam uvedeného rozpětí neupřesňuje. Práci proto nevynášíme do grafu a uvádíme ji
          v tabulce spolu s dalšími, které mají jiné zadání nebo jiný výchozí rok.{" "}
          <SourceLink id={borowiak}>(Borowiak a kol. 2025, abstrakt)</SourceLink>
        </p>
        <StudyTable />

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Nejlépe doložené je, že se teplota po skončení emisí CO₂ změní málo proti oteplení, které do té doby
          vzniklo. Vychází to ve všech použitých modelech. Znaménko změny jisté není. Nejvíc je ovlivňuje to, kolik
          uhlíku přijmou oceán a souš a jak rychle se zmenší odvod tepla do oceánu. Modelům navíc zčásti chybí
          uhlík z permafrostu, který by výsledek posunul k oteplení.{" "}
          <SourceLink id={zecmip}>(MacDougall a kol. 2020)</SourceLink>{" "}
          <SourceLink id={permafrost}>(MacDougall 2021)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <strong>Rozdíly mezi modely.</strong> Budoucí emise zde nehrají roli, protože jsou zadané. Převažují
            rozdíly mezi modely v pohlcování uhlíku a tepla. Nejméně jistá je souš. Modely, ve kterých růst rostlin
            omezuje nedostatek dusíku, se v množství uhlíku přijatého souší liší podstatně méně než ostatní.{" "}
            <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 3.4)</SourceLink>
          </p>
          <p>
            <strong>Vlastní kolísání klimatu.</strong> Dva dvacetileté průměry vzdálené padesát let se liší i bez
            růstu CO₂. Ve čtyřech modelech jsme pro celou Zemi zjistili směrodatnou odchylku 0,06 až 0,13 °C. To je
            srovnatelné s výsledkem mnoha modelů. Jeden běh proto nestačí k určení znaménka.{" "}
            <SourceLink id={ownData}>(vlastní výpočet z kontrolních běhů dlouhých 151 až 300 let)</SourceLink>
          </p>
          <p>
            <strong>Náhlé zastavení.</strong> Hlavní pokus ukončuje emise naráz. Při postupném poklesu by po dosažení
            nuly zbývala menší změna než v grafech.{" "}
            <SourceLink id={koven}>(Koven a kol. 2023)</SourceLink>
          </p>
          <p>
            <strong>Děje, které modely nepočítají.</strong> Permafrost přidává v modelu UVic po padesáti letech
            0,06 °C. Prostředních 90 % nastavení leží mezi 0,02 a 0,14 °C. Autoři výpočtů s modelem FaIR sečetli i další
            chybějící zpětné vazby, například požáry, mokřady a mořskou sůl. Jejich součet odhadují na +0,04 °C
            a rozpětí sahá na obě strany od nuly.{" "}
            <SourceLink id={permafrost}>(MacDougall 2021)</SourceLink>{" "}
            <SourceLink id={tarshish}>(Tarshish a kol. 2026, soubor summary.txt)</SourceLink>
          </p>
          <p>
            <strong>Ostatní látky.</strong> Hlavní pokus nechává metan a aerosoly beze změny. Ve skutečnosti budou
            klesat zároveň s CO₂ a o prvních desetiletích rozhodne jejich pořadí. Síla ochlazení aerosoly patří
            k nejméně jistým údajům, a proto je pás v dolní části grafu z modelu FaIR tak široký.{" "}
            <SourceLink id={dvorak}>(Dvorak a kol. 2022)</SourceLink>
          </p>
          <p>
            <strong>Výběr modelů.</strong> Osmnáct modelů není náhodný vzorek. Některé sdílejí části kódu a různá
            množství uhlíku nespočítaly všechny. Srovnání podle množství proto používá jen jedenáct společných
            modelů. Výpočet pro střední Evropu stojí na čtyřech modelech, které samy chladnou, a nelze ho brát jako
            zástupce celého souboru.{" "}
            <SourceLink id={ownData}>(vlastní výpočet Klimatologie.eu)</SourceLink>
          </p>
          <p>
            <strong>Výchozí okamžik.</strong> Výsledek závisí na tom, jak se určí teplota při zastavení. Používáme
            postup hlavní studie, tedy průměr dvaceti let z běhu, ve kterém CO₂ dál roste. Kdyby se vzal průměr
            z běhu s nulovými emisemi, vyšla by změna v modelu FaIR asi o 0,05 °C vyšší.{" "}
            <SourceLink id={zecmip}>(MacDougall a kol. 2020, oddíl 2.3)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Když čisté emise CO₂ klesnou na nulu, globální teplota se nejspíš přestane zvyšovat a zůstane blízko
            dosažené hodnoty. Padesát let po zastavení vychází průměr osmnácti modelů −0,07 °C, s rozpětím od −0,36
            do +0,29 °C. Platí to po vypuštění tisíce miliard tun uhlíku a při nezměněných ostatních vlivech.{" "}
            <SourceLink id={zecmip}>(MacDougall a kol. 2020, tab. 5)</SourceLink>
          </p>
          <p>
            Proti sobě působí úbytek CO₂, který Zemi ochlazuje, a slábnoucí odvod tepla do oceánu, který povrch
            otepluje. Přibližně se vyrovnají. Už vzniklé oteplení proto z velké části přetrvá celá staletí.{" "}
            <SourceLink id={zecmip}>(MacDougall a kol. 2020)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet z dat Tarshish a kol. 2026)</SourceLink>
          </p>
          <p>
            Při větším množství CO₂ a větším oteplení roste riziko, že oteplování bude pokračovat. Kdyby naráz skončily
            i emise aerosolů a metanu, teplota by nejdřív stoupla asi o 0,2 °C a potom klesala. Ve střední Evropě
            výsledek zakrývá silnější přirozené kolísání a samostatná projekce pro Česko chybí.{" "}
            <SourceLink id={gibbs}>(Gibbs a kol. 2026)</SourceLink>{" "}
            <SourceLink id={hohn}>(Hohn a kol. 2026)</SourceLink>{" "}
            <SourceLink id={dvorak}>(Dvorak a kol. 2022)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Stav bez emisí nelze ověřit přímo, protože dosud nenastal. Dosavadní oteplení i koloběh uhlíku modely
            v průměru vystihují, jednotlivě se ale liší. Druhý velký pokus i model nastavený podle měření dávají střed
            také do desetiny stupně od nuly. Spolehlivý je proto závěr, že změna bude malá. Zda půjde o mírné ochlazení, nebo
            o mírné oteplení, zatím rozhodnout nelze.{" "}
            <SourceLink id={flat10Data}>(Sanderson a kol., opravená data 2026)</SourceLink>{" "}
            <SourceLink id={compatible}>(Liddicoat a kol. 2021)</SourceLink>{" "}
            <SourceLink id={indicators}>(Forster a kol. 2026)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
