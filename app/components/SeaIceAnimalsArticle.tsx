import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/zvirata-bez-morskeho-ledu";
const weighing = "DOI_10_1038_s41467_023_44682_1";
const lactation = "DOI_10_3354_meps14382";
const era5 = "DOI_10_24381_cds_adbb2d47";
const femaleMass = "DOI_10_14430_arctic312";
const bayMovements = "DOC_McGeachy_2023_Hudson_Bay";
const southernBay = "DOI_10_1139_cjz_2024_0068";
const reportCard = "DOI_10_5281_zenodo_24093907";
const iceTrends = "DOI_10_5194_tc_10_2027_2016";
const svalbardCondition = "DOI_10_1038_s41598_025_33227_9";
const svalbardCount = "DOI_10_1080_17518369_2017_1374125";
const baffin = "DOI_10_1002_eap_2071";
const chukchi = "DOI_10_1038_s41598_018_34824_7";
const beaufort = "DOI_10_1002_ece3_8139";
const harpEstimate = "DOC_Hammill_2011_DFO_099";
const harpIndex = "DOC_Hammill_2014_DFO_025";
const harpObservation = "DOC_Stenson_2012_DFO_108";
const saimaa = "DOI_10_5735_086_051_0601";
const saimaaOutlook = "DOI_10_1007_s10584_024_03797_0";
const saimaaCase = "WEB_EEA_Climate_ADAPT_Saimaa";
const walrusCarcasses = "DOI_10_3133_ofr20091291";
const walrusSvalbard = "DOI_10_3402_polar_v33_26034";
const walrusOutlook = "DOI_10_1002_ecs2_2014";
const penguins2022 = "DOI_10_1038_s43247_023_00927_x";
const penguinsRegion = "DOI_10_1038_s43247_025_02345_7";
const penguinsWorld = "DOI_10_1098_rspb_2023_2067";
const penguinsIce = "DOI_10_1098_rsbl_2021_0097";
const penguinsData = "DATA_Labrousse_2021_Emperor_Penguins";
const penguinsOutlook = "DOI_10_1111_gcb_15806";
const polarCod = "DOI_10_1038_s42003_019_0649_2";
const seabirds = "DOI_10_3389_fevo_2023_1107992";
const birdNests = "DOI_10_3389_fevo_2015_00033";
const ringedSeals = "DOI_10_7717_peerj_2957";
const sealsAndBears = "DOI_10_3389_fcosc_2024_1439386";
const churchill = "DOI_10_1016_j_gecco_2020_e01320";
const visits = "DOI_10_1139_as_2025_0031";
const deterrents = "DOI_10_1002_wsb_1589";
const review = "DOI_10_1111_cobi_12474";
const humanIce = "DOI_10_1038_s41467_023_38511_8";
const bayOutlook = "DOI_10_1038_s43247_024_01430_7";
const worldOutlook = "DOI_10_1098_rsbl_2016_0556";
const own = "DATA_Dusledky_Zvirata_Bez_Ledu_2026";

function Figure({ id, file, height, alt, ownCalculation = false, children }: {
  id: string;
  file: string;
  height: number;
  alt: string;
  ownCalculation?: boolean;
  children: ReactNode;
}) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children} Graf sestavila Klimatologie.eu, CC BY 4.0.{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data s původem hodnot (JSON)</a>
        {ownCalculation && (
          <>
            {" · "}<a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout vlastní výpočty (JSON)</a>
            {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtů (Python)</a>
          </>
        )}
        {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
      </figcaption>
    </figure>
  );
}

function Contents() {
  return (
    <details className="method-details">
      <summary>Obsah článku</summary>
      <nav aria-label="Části článku">
        <ul>
          <li>
            <a href="#wapusk">Medvědi v parku Wapusk</a>
            <ul>
              <li><a href="#dvoji-vazeni">Dvojí vážení</a></li>
              <li><a href="#potrava-na-sousi">Potrava na souši</a></li>
              <li><a href="#leto-2021">Led v roce 2021</a></li>
            </ul>
          </li>
          <li>
            <a href="#hudsonuv-zaliv">Hudsonův záliv od roku 1979</a>
            <ul>
              <li><a href="#doba-bez-ledu">Doba bez ledu</a></li>
              <li><a href="#pocet-medvedu">Hmotnost a počet medvědů</a></li>
            </ul>
          </li>
          <li>
            <a href="#cesta">Proč zvířata bez ledu strádají</a>
            <ul>
              <li><a href="#lov-z-ledu">Lov z ledu</a></li>
              <li><a href="#materske-mleko">Mateřské mléko</a></li>
              <li><a href="#odchov-na-ledu">Odchov na ledu</a></li>
            </ul>
          </li>
          <li>
            <a href="#dalsi-zvirata">Další zvířata závislá na ledu</a>
            <ul>
              <li><a href="#tuleni">Mláďata tuleňů</a></li>
              <li><a href="#mrozi">Mroži na břehu</a></li>
              <li><a href="#tucnaci">Tučňáci císařští</a></li>
              <li><a href="#ryby-a-ptaci">Ryby a mořští ptáci</a></li>
              <li><a href="#lide">Medvědi v blízkosti lidí</a></li>
            </ul>
          </li>
          <li>
            <a href="#oblasti">Rozdíly mezi oblastmi</a>
            <ul>
              <li><a href="#svalbard">Svalbard</a></li>
              <li><a href="#baffin-a-beaufort">Baffinův záliv a Beaufortovo moře</a></li>
              <li><a href="#cukotske-more">Čukotské moře</a></li>
              <li><a href="#srovnani">Srovnání výsledků</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Co rozhoduje a co pomáhá</a>
            <ul>
              <li><a href="#nahradni-potrava">Náhradní potrava</a></li>
              <li><a href="#umele-zaveje">Umělé závěje pro tuleně</a></li>
              <li><a href="#zakaz-lovu">Zákaz lovu mrožů</a></li>
              <li><a href="#zahaneni-medvedu">Zahánění medvědů</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Vývoj v čase</a></li>
          <li><a href="#prehledove-studie">Přehledové studie a jejich rozpory</a></li>
          <li>
            <a href="#podil-cloveka">Podíl člověka na ztrátě ledu</a>
            <ul>
              <li><a href="#modely-bez-cloveka">Záliv bez lidského vlivu</a></li>
              <li><a href="#konec-retezce">Chybějící krok ke zvířatům</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyhled">Výhled</a>
            <ul>
              <li><a href="#vyhled-hudsonuv-zaliv">Medvědi v Hudsonově zálivu</a></li>
              <li><a href="#vyhled-svet">Medvědi v celé Arktidě a další druhy</a></li>
            </ul>
          </li>
          <li><a href="#nejistoty">Nejistoty</a></li>
          <li><a href="#shrnuti">Shrnutí</a></li>
        </ul>
      </nav>
    </details>
  );
}

function RecordsTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="srovnani-podklad">
          <caption>Stav ledních medvědů podle toho, co studie měřila</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Co se měřilo</th>
              <th scope="col">S čím se srovnává</th>
              <th scope="col">Výsledek a rozpětí</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Západ Hudsonova zálivu, 2019–2022</th><td>hmotnost na souši</td><td>stejný medvěd asi o tři týdny později</td><td>19 z 20 zhublo, v průměru o 1,0 kg denně, jednotlivě 0,4 až 1,6 <SourceLink id={weighing}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Západ Hudsonova zálivu, 1989 a 1992–1994</th><td>hmotnost matek s mláďaty na souši</td><td>stejná samice při dalším odchytu</td><td>úbytek 0,72 ± 0,25 kg denně <SourceLink id={lactation}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Západ Hudsonova zálivu, 1980–2004</th><td>podzimní hmotnost samic bez mláďat</td><td>rok 1980</td><td>asi 295 kg na počátku, 230 kg na konci <SourceLink id={femaleMass}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Baffinův záliv, 2011–2013</th><td>podíl dospělých samců v dobré kondici</td><td>1993–1995 a 1997</td><td>39 % dříve, 13 % později <SourceLink id={baffin}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Jižní Beaufortovo moře, 2001–2015</th><td>počet medvědů v aljašské části</td><td>vývoj během studie</td><td>pokles v letech 2003–2006, potom kolísání, průměr 565 (340 až 920) <SourceLink id={beaufort}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Čukotské moře, 2008–2016</th><td>počet a rozmnožování</td><td>kondice v letech 1986–1994</td><td>2 937 medvědů (1 552 až 5 944), kondice neklesla <SourceLink id={chukchi}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Svalbard, 1995–2019</th><td>tělesná kondice na jaře</td><td>polovina 90. let</td><td>pokles asi do roku 2000, potom návrat přibližně na výchozí úroveň <SourceLink id={svalbardCondition}>(zdroj)</SourceLink></td></tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Každý řádek měří něco jiného, a proto je nelze řadit podle velikosti. Číslo za znakem ± je rozptyl uvedený ve studii. Rozmezí v závorkách je 95% interval odhadu.
      </figcaption>
    </figure>
  );
}

function OutlookTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="odhady-podklad">
          <caption>Výhledy pro různé druhy</caption>
          <thead>
            <tr>
              <th scope="col">Druh a studie</th>
              <th scope="col">Co se počítá</th>
              <th scope="col">Podmínky a období</th>
              <th scope="col">Výsledek a rozpětí</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">Lední medvěd, Regehr 2016</th><td>změna celkového počtu</td><td>led ubývá stejně rychle jako v letech 1979–2014, dalších 35 let</td><td>podle postupu −30 % (−35 až −25), −4 % (−6 až +2) nebo −43 % (−76 až −20) <SourceLink id={worldOutlook}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Tuleň kroužkovaný, Lacy 2024</th><td>počet u Svalbardu a Země Františka Josefa</td><td>jarní pobřežní led ubývá o 1,5 až 3 % ročně, 50 až 60 let</td><td>pokles asi na pětinu, medvědi následují zhruba o deset let později <SourceLink id={sealsAndBears}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Tučňák císařský, Jenouvrier 2021</th><td>podíl kolonií, které téměř zaniknou</td><td>střední (RCP4.5) a velmi vysoké emise (RCP8.5), rok 2050</td><td>65 % a 70 % kolonií <SourceLink id={penguinsOutlook}>(zdroj)</SourceLink></td></tr>
            <tr><th scope="row">Tuleň saimaaský, Jakkila 2024</th><td>podíl zim s příliš nízkými závějemi</td><td>2070–2099, nízké (RCP2.6), střední (RCP4.5) a velmi vysoké emise (RCP8.5)</td><td>42 %, 60 % a 86 % <SourceLink id={saimaaOutlook}>(zdroj)</SourceLink></td></tr>
          </tbody>
        </table>
      </div>
      <figcaption id="odhady-podklad">
        Rozmezí v prvním řádku je 95% interval. Práce o tuleních a tučňácích uvádějí v hlavním textu jen střední
        hodnoty jednotlivých scénářů. Každý řádek odpovídá na jinou otázku a řádky nelze sčítat ani řadit.
      </figcaption>
    </figure>
  );
}

export function SeaIceAnimalsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          Devatenáct z dvaceti ledních medvědů, které vědci v létě 2019, 2021 a 2022 zvážili na souši u západního břehu Hudsonova zálivu v Kanadě, během tří týdnů zhublo. Ztráceli průměrně kilogram denně. Led, ze kterého medvědi loví
          tuleně, v té době v zálivu chyběl. V roce 2021 tam nebyl skoro žádný po 160 dní, v 80. letech průměrně po 120 dní.{" "}
          <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet z dat ERA5)</SourceLink>
        </p>
        <p>
          Mořský led slouží zvířatům jako loviště, porodnice i místo k odpočinku. Medvědů je na západě Hudsonova
          zálivu asi o třetinu méně než kolem roku 1980 a mláďata tuleňů a tučňáků hromadně hynou, když se led
          rozpadne příliš brzy. Na Svalbardu ale medvědi nezhubli, přestože tam led mizí nejrychleji. O velikosti
          následku rozhoduje, jak dlouho led chybí a zda zvíře najde náhradní potravu nebo jiné místo pro mláďata.
          Úbytek arktického ledu způsobil převážně člověk. Kolik zvířat kvůli tomu zahynulo, nikdo nespočítal.{" "}
          <SourceLink id={reportCard}>(Laidre a kol. 2026)</SourceLink>{" "}
          <SourceLink id={harpEstimate}>(Hammill a kol. 2011)</SourceLink>{" "}
          <SourceLink id={penguins2022}>(Fretwell a kol. 2023)</SourceLink>{" "}
          <SourceLink id={svalbardCondition}>(Aars a kol. 2026)</SourceLink>{" "}
          <SourceLink id={humanIce}>(Kim a kol. 2023)</SourceLink>
        </p>
        <p>
          Nejprve projdeme vážení medvědů a délku období bez ledu v Hudsonově zálivu. Potom vysvětlíme, proč zvířata
          na led spoléhají, a přidáme tuleně, mrože, tučňáky, ryby a ptáky. Srovnání pěti arktických oblastí
          ukáže, kdy medvědi úbytek ledu zvládají. Nakonec uvedeme, co zvířatům prokazatelně pomohlo, kam sahá
          doložený vliv člověka a co je čeká při dalším oteplování.
        </p>

        <Contents />

        <h2 id="wapusk">Medvědi v parku Wapusk</h2>
        <p>
          V Česku nežije žádné zvíře závislé na mořském ledu, a české měření tohoto důsledku proto neexistuje.
          Nejpodrobněji doložený případ pochází z národního parku Wapusk v kanadské provincii Manitoba. Hudsonův
          záliv tam v zimě celý zamrzá a v létě led úplně roztaje. Medvědi pak musí na pevninu a čekají na ní, než
          moře znovu zamrzne. <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>
        </p>

        <h3 id="dvoji-vazeni">Dvojí vážení</h3>
        <p>
          Každého medvěda bylo potřeba zvážit dvakrát, aby se poznalo, zda na souši hubne. Vědci zvířata vyhledali
          z vrtulníku, uspali je a zavěsili na váhu pod trojnožkou. Po 19 až 23 dnech je našli podle obojku a
          vážení zopakovali. Obojky nesly také kameru a pohybové čidlo. Sledování probíhalo koncem srpna a v září
          let 2019, 2021 a 2022 a každý medvěd je v tabulce jen jednou.{" "}
          <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>
        </p>
        <Figure
          id="graf-hmotnost"
          file="hmotnost"
          height={560}
          ownCalculation
          alt="Změna hmotnosti dvaceti medvědů v kilogramech za den. Pět dospělých samců ztrácelo 1,2 až 1,6, osm dospělých samic 0,4 až 1,6, čtyři mladé samice 0,5 až 0,8. Dva mladí samci hubli o 0,5 a 1,4 a jeden přibíral 1,6 kilogramu denně."
        >
          Každý sloupec je jeden zvážený medvěd. Délka ukazuje, kolik kilogramů denně mezi oběma váženími ztratil
          nebo přibral, nula znamená stálou hmotnost. Jde o naměřené hodnoty, přepočet na jeden den je náš. Mladý
          medvěd má dva až čtyři roky. Zdroj: tabulka 1 ve studii{" "}
          <SourceLink id={weighing}>Pagano a kol. 2024</SourceLink>.
        </Figure>
        <p>
          Nejvíc kilogramů ztráceli dospělí samci, protože velké tělo spotřebuje víc energie. Jeden mladý samec naopak 32 kilogramů přibral. Kdybychom ho započítali také, průměrný úbytek všech dvaceti medvědů by činil 0,9 kilogramu denně.{" "}
          <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Výsledek si lze přepočítat z první tabulky studie. Samec X32422 vážil nejdřív 583 a po 21 dnech 550 kilogramů, denně
          tedy ztratil 33 : 21, což je téměř 1,6 kilogramu. Stejný výpočet pro všech devatenáct medvědů, kteří
          zhubli, dává průměr 1,0 kilogramu denně.{" "}
          <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Hubnutí potvrzuje starší měření jiných medvědů na stejném pobřeží. V letech 1989 a 1992 až 1994 tam
          kanadští vědci opakovaně odchytili 24 samic s mláďaty. Mezi odchyty ztrácely průměrně 0,72 kilogramu
          denně, tedy podobně jako dospělé samice o třicet let později.{" "}
          <SourceLink id={lactation}>(Archer a kol. 2023)</SourceLink>
        </p>

        <h3 id="potrava-na-sousi">Potrava na souši</h3>
        <p>
          Medvědi na břehu nehladověli úplně, jejich potrava ale úbytek tuku nenahradila. Podle záznamů z kamer
          téměř všichni žrali trávu nebo mořské řasy, více než polovina bobule a někteří ptáky a staré kosti.
          Zvířata, která potravu hledala víc, při tom také víc energie vydala. U dvou mladých samic vyšlo, že jim
          zásoby dojdou dřív, než záliv zamrzne. Medvěd, který přibral, nejspíš našel velkého mrtvého savce.{" "}
          <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>
        </p>
        <p>
          Studie nezachytila celý půst. Sleduje tři týdny z období, které trvá pět měsíců, a jen medvědy, které se
          podařilo najít dvakrát. Kolik jich během podzimu uhynulo, z ní nelze zjistit. Kilogram denně také nelze vynásobit délkou celého období bez ledu, protože se tempo hubnutí může během půstu měnit.{" "}
          <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>
        </p>

        <h3 id="leto-2021">Led v roce 2021</h3>
        <p>
          V roce 2021 roztál led v západní části zálivu o tři týdny dřív a vrátil se skoro o tři týdny později než v
          80. letech. Vycházíme z denních údajů souboru ERA5, který pro mořský led používá družicová měření. Za
          období bez ledu počítáme dny, kdy led pokrýval méně než 15 % plochy. V roce 2021 trvalo od 28. června do 4. prosince.{" "}
          <SourceLink id={era5}>(ERA5)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-leto-2021"
          file="leto-2021"
          height={520}
          ownCalculation
          alt="Podíl plochy západního Hudsonova zálivu pokrytý ledem od května do prosince 2021 ve srovnání s průměrem let 1981 až 1989. V roce 2021 led zmizel koncem června, v 80. letech až v druhé polovině července, a vrátil se v prosinci místo v listopadu. Dole hmotnost devíti medvědů: osm mezi koncem srpna a polovinou září ztratilo 5 až 9 procent, jeden přibral 14 procent."
        >
          Sledovaná plocha leží mezi 56. a 63. stupněm severní šířky a 86. a 95. stupněm západní délky. Nahoře plná modrá čára ukazuje led v roce 2021 a čárkovaná průměr let 1981–1989. Mezi oběma čarami je
          vidět, o kolik dřív led roztál a o kolik později se vrátil. Dole je hmotnost devíti medvědů zvážených v
          roce 2021 v procentech první hodnoty. Růžový pruh vyznačuje období obou vážení. Zdroje: denní pokrytí{" "}
          <a className="text-link" href={`${media}/led-hudsonuv-zaliv.csv`} download>v tabulce (CSV)</a> ze souboru{" "}
          <SourceLink id={era5}>ERA5</SourceLink>, které stahuje{" "}
          <a className="text-link" href={`${media}/led.py`} download>skript (Python)</a>, a{" "}
          <SourceLink id={weighing}>Pagano a kol. 2024</SourceLink>.
        </Figure>
        <p>
          Medvědi byli při prvním vážení koncem srpna bez ledu už skoro dva měsíce. Po druhém vážení v polovině září jim do návratu ledu zbývalo ještě jedenáct týdnů. Jeden rok ovšem ještě neříká, zda se záliv mění. K tomu je potřeba delší záznam.
        </p>

        <h2 id="hudsonuv-zaliv">Hudsonův záliv od roku 1979</h2>

        <h3 id="doba-bez-ledu">Doba bez ledu</h3>
        <p>
          Medvědi na západě Hudsonova zálivu tráví bez ledu téměř o čtyři týdny víc než v 80. letech. V letech 1981
          až 1989 trvalo období s ledem na méně než 15 % plochy průměrně 120 dní, v letech 2017 až 2026 už 146 dní.
          Prodlužuje se zhruba o osm dní za desetiletí, na jaře a na podzim přibližně stejným dílem. Nejdelší bylo
          v roce 2025, kdy trvalo 165 dní. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-doba-bez-ledu"
          file="doba-bez-ledu"
          height={560}
          ownCalculation
          alt="Nahoře počet dní v roce s ledem na méně než 15 procentech plochy v letech 1979 až 2026, průměr 1981 až 1989 činí 120 a průměr 2017 až 2026 146 dní. Dole letecké odhady počtu medvědů: 1 030 v roce 2011 s intervalem 754 až 1 406, 842 v roce 2016 s intervalem 562 až 1 121 a 618 v roce 2021 s intervalem 425 až 899."
        >
          Sloupce nahoře jsou vypočtené z družicových měření ledu, vodorovné úsečky vyznačují průměry dvou období.
          Kroužky dole jsou odhady počtu medvědů z letadla a svislé úsečky jejich 95% intervaly. Intervaly se
          překrývají, a proto samotné tři odhady pokles bezpečně nedokládají. Zdroje:{" "}
          <SourceLink id={era5}>ERA5</SourceLink> a <SourceLink id={bayMovements}>McGeachy a kol. 2023</SourceLink>.
        </Figure>
        <p>
          Nezávislé výpočty vycházejí podobně. Skupina, která počítala bezledové dny v každém poli družicové mapy
          zvlášť, dostala mezi obdobími 1981–1989 a 2012–2021 prodloužení o 28 až 31 dní. Náš výpočet pro tatáž
          období dává 25 dní, protože sledujeme průměr celé plochy a jinou mez. Prodlužování za podobných podmínek
          našla i starší studie, podle níž dní s ledem na západě zálivu ubývalo asi o devět za desetiletí.{" "}
          <SourceLink id={bayOutlook}>(Stroeve a kol. 2024)</SourceLink>{" "}
          <SourceLink id={iceTrends}>(Stern a Laidre 2016)</SourceLink>
        </p>

        <h3 id="pocet-medvedu">Hmotnost a počet medvědů</h3>
        <p>
          Medvědi tu během několika desetiletí zhubli. Samice bez mláďat vážily na podzim roku 1980 průměrně asi
          295 kilogramů, v roce 2004 už jen 230. Led přitom na jaře mizel stále dřív. Hmotnost má význam pro
          rozmnožování. Žádná samice lehčí než 189 kilogramů neměla příští jaro mláďata.{" "}
          <SourceLink id={femaleMass}>(Stirling a Parkinson 2006)</SourceLink>
        </p>
        <p>
          Medvědů také ubylo, i když ne plynule. Kolem roku 1980 jich na západě zálivu žilo asi 1 200, nedávno asi
          800. V letech, kdy se délka období bez ledu téměř neměnila, zůstával podobný i jejich počet. Letecká
          sčítání od roku 2011 ukazují další pokles na grafu výše.{" "}
          <SourceLink id={reportCard}>(Laidre a kol. 2026)</SourceLink>{" "}
          <SourceLink id={bayMovements}>(McGeachy a kol. 2023)</SourceLink>
        </p>
        <p>
          Část posledního úbytku nejspíš vznikla přesunem. V sousední jižní části zálivu totiž letecké sčítání mezi
          lety 2016 a 2021 našlo o 339 medvědů víc. Označení medvědi hranici mezi oběma částmi překračovali podle
          toho, kde se v létě držely poslední zbytky ledu. Součet za obě části se mezi těmito roky téměř nezměnil,
          oproti roku 2011 byl ale nižší.{" "}
          <SourceLink id={southernBay}>(Northrup a kol. 2025)</SourceLink>{" "}
          <SourceLink id={bayMovements}>(McGeachy a kol. 2023)</SourceLink>
        </p>

        <h2 id="cesta">Proč zvířata bez ledu strádají</h2>
        <p>
          Měření ze zálivu spojují méně ledu s hubnutím a s nižším počtem zvířat. K vysvětlení je potřeba vědět, k
          čemu led zvířatům slouží. Medvěd na něm loví, tuleň a tučňák na něm vychovávají mláďata. Schéma ukazuje
          obě cesty vedle sebe.{" "}
          <Link className="text-link" href="/mechanismy/vznik-tani-a-pohyb-morskeho-ledu/#jak-mechanismus-funguje">Jak led vzniká a taje, popisuje článek o mořském ledu</Link>.
        </p>
        <Figure
          id="graf-cesta"
          file="cesta"
          height={580}
          alt="Schéma: led roztaje dřív a vznikne později. Vlevo se medvěd nedostane k tuleňům, hladoví na souši, zhubne a má méně mláďat. Vpravo se led rozpadne v době odchovu, mládě tuleně nebo tučňáka skončí příliš brzy ve vodě, nemá dost tuku nebo peří a hyne. Následek zmenšuje náhradní potrava, kratší doba bez ledu, jiné místo k odchovu, umělá závěj a zákaz lovu."
        >
          Šipky ukazují pořadí kroků, nikoli jejich velikost. Levá cesta trvá měsíce až roky, pravá několik dní.
          Zdroje: <SourceLink id={weighing}>Pagano a kol. 2024</SourceLink>,{" "}
          <SourceLink id={lactation}>Archer a kol. 2023</SourceLink>,{" "}
          <SourceLink id={harpObservation}>Stenson a Hammill 2012</SourceLink> a{" "}
          <SourceLink id={penguins2022}>Fretwell a kol. 2023</SourceLink>.
        </Figure>

        <h3 id="lov-z-ledu">Lov z ledu</h3>
        <p>
          Medvěd potřebuje led, aby se k tuleni dostal. Číhá u otvorů, kudy se tuleni nadechují, a na jaře hledá v
          závějích jejich mláďata. Ve volné vodě je tuleň rychlejší. Hlavní zásobu tuku proto medvěd nabírá na jaře,
          a když se led rozpadne dřív, přijde o nejvýhodnější část lovu. Současně začne dřív hladovět.{" "}
          <SourceLink id={femaleMass}>(Stirling a Parkinson 2006)</SourceLink>
        </p>

        <h3 id="materske-mleko">Mateřské mléko</h3>
        <p>
          Dlouhý půst nejdřív zasáhne mláďata. Samice na břehu tvoří mléko z vlastního tuku a s ubývajícími zásobami
          s ním přestává. Na začátku pobytu na souši kojily téměř všechny. Po třech měsících byla pravděpodobnost
          kojení u matek s mláďaty z téhož roku 53 %, u matek s ročními mláďaty jen 35 %. Mláďata, jejichž matky
          měly výživnější mléko, víc rostla do délky.{" "}
          <SourceLink id={lactation}>(Archer a kol. 2023)</SourceLink>
        </p>

        <h3 id="odchov-na-ledu">Odchov na ledu</h3>
        <p>
          Mládě tuleně nebo tučňáka může na příliš brzký rozpad ledu doplatit během jediného dne. Tuleni grónští
          rodí koncem února a v březnu na krách a mláďata potřebují pevný led až do druhé poloviny dubna, kdy už
          dobře plavou. Kuřata tučňáka císařského musí na ledu vydržet, dokud jim koncem roku nenaroste nepromokavé
          peří. Když se kra rozpadne dřív, mládě skončí v ledové vodě nebo na břehu bez matky.{" "}
          <SourceLink id={harpObservation}>(Stenson a Hammill 2012)</SourceLink>{" "}
          <SourceLink id={penguins2022}>(Fretwell a kol. 2023)</SourceLink>
        </p>

        <h2 id="dalsi-zvirata">Další zvířata závislá na ledu</h2>

        <h3 id="tuleni">Mláďata tuleňů</h3>
        <p>
          Největší doložené ztráty mláďat přišly u východní Kanady v letech 2010 a 2011. V Zálivu svatého Vavřince tehdy bylo
          ledu nejméně nebo téměř nejméně od začátku kanadských záznamů. Tuleni grónští tam za běžných podmínek
          tvoří velké porodní kolonie. V roce 2010 na jihu zálivu žádná nevznikla. V roce 2011 se mláďata narodila
          na tenký led, který se do poloviny března rozpadl, a mrtvá tělíčka vyplavovalo moře na Ostrov prince
          Edwarda. <SourceLink id={harpObservation}>(Stenson a Hammill 2012)</SourceLink>
        </p>
        <Figure
          id="graf-mladata-tulenu"
          file="mladata-tulenu"
          height={366}
          alt="Odborný odhad podílu mláďat tuleně grónského, která zahynula kvůli rozpadu ledu: 40 procent v roce 1969, 57 v roce 1981, 41 v roce 2010 a 79 v roce 2011. V šesti dalších letech od roku 1998 to bylo 1 až 17 procent."
        >
          Čárkovaný obrys sloupců připomíná, že jde o odhad, nikoli o spočítaná mláďata. Stanovili ho odborníci z
          velikosti ledu a z hlášení o mrtvých zvířatech a rozpětí k němu neuvádějí. V letech bez sloupce hodnocení
          mimořádný úhyn nepředpokládá. Zdroj: tabulka 4 ve zprávě{" "}
          <SourceLink id={harpEstimate}>Hammill a kol. 2011</SourceLink>, hodnoty jsou doplňkem podílu přeživších.
        </Figure>
        <p>
          Podle hodnocení kanadského ministerstva rybolovu nepřežilo v roce 2010 asi 41 % mláďat a v roce 2011 asi
          79 %. Osm z deseti let se zvýšeným úhynem přišlo až po roce 1997. Populace ztrátu jednoho ročníku unese, protože čítá miliony zvířat a samice rodí mnoho let po sobě. Opakují-li se špatné roky často, začnou dospívající tuleni chybět.{" "}
          <SourceLink id={harpEstimate}>(Hammill a kol. 2011)</SourceLink>
        </p>
        <p>
          Tuleni kroužkovaní, hlavní kořist medvědů, reagují méně jednoznačně. V Hudsonově zálivu tvořil tuk v roce 2004 průměrně 55 % jejich hmotnosti, v roce 2012 už jen 40 %. O rok později se podíl zčásti obnovil. Nejdelší období bez ledu tam přitom přišlo v roce 2010 a souvislost mezi tukem a plodností samic se neprokázala.{" "}
          <SourceLink id={ringedSeals}>(Ferguson a kol. 2017)</SourceLink>
        </p>

        <h3 id="mrozi">Mroži na břehu</h3>
        <p>
          Mroži bez ledu odpočívají v těsném davu na břehu a mláďata v něm mohou být ušlapána. V září 2009 našli
          vědci na aljašské pláži u mysu Icy Cape 131 mrtvých mrožů, převážně mladých. Moře nad mělčinou, kde se
          mroži živí, bylo tehdy bez ledu. Příčinu úhynu se s jistotou určit nepodařilo a autoři souvislost s ledem
          označili za možnou. <SourceLink id={walrusCarcasses}>(Fischbach a kol. 2009)</SourceLink>
        </p>

        <h3 id="tucnaci">Tučňáci císařští</h3>
        <p>
          V Antarktidě přišly v roce 2022 čtyři z pěti kolonií v Bellingshausenově moři téměř jistě o všechna
          mláďata. Družicové snímky ukázaly, že se led pod nimi rozpadl dřív, než kuřatům narostlo peří, a kolonie
          se rozptýlily. Páté kolonii led vydržel. Za předchozí sledované roky se v této oblasti takové
          selhání stalo jen jednou. <SourceLink id={penguins2022}>(Fretwell a kol. 2023)</SourceLink>
        </p>
        <p>
          Víc ledu ale tučňákům vždy neprospívá. V kolonii Pointe Géologie počítají francouzští vědci vejce a
          odrostlá mláďata každý rok. Když sahal pevný led daleko do moře, rodiče chodili pro potravu dlouhou cestu a mláďata hynula častěji. Graf porovnává 39 let podle vzdálenosti kolonie od nejbližšího okraje ledu.{" "}
          <SourceLink id={penguinsIce}>(Labrousse a kol. 2021)</SourceLink>
        </p>
        <Figure
          id="graf-tucnaci"
          file="tucnaci"
          height={430}
          ownCalculation
          alt="Podíl vajec, z nichž odrostlo mládě, v kolonii Pointe Géologie v letech 1979 až 2017 podle vzdálenosti k okraji ledu. Do 20 kilometrů průměrně 74 procent, mezi 20 a 60 kilometry 52 procent, nad 60 kilometrů 33 procent. Jednotlivé roky se silně liší."
        >
          Bod je jeden rok. Čím je víc vlevo, tím blíž mají rodiče k otevřené vodě, čím je výš, tím víc mláďat
          odrostlo. Červené úsečky jsou naše průměry pro tři rozmezí vzdálenosti. Rozptyl bodů ukazuje, že
          rozhodují i jiné vlivy. Zdroj:{" "}
          <SourceLink id={penguinsData}>data ke studii Labrousse a kol. 2021</SourceLink>, CC0.
        </Figure>
        <p>
          Tučňáci tedy potřebují led, který vydrží do konce odchovu a zároveň nesahá příliš daleko. S okrajem do 20
          kilometrů odrostlo mládě ze 74 % vajec, se vzdáleností nad 60 kilometrů z 33 %. Ztráta ledu i jeho nadbytek
          škodí různými cestami, a proto z rozlohy ledu samotné stav kolonie odhadnout nelze.{" "}
          <SourceLink id={penguinsIce}>(Labrousse a kol. 2021)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="ryby-a-ptaci">Ryby a mořští ptáci</h3>
        <p>
          Úbytek ledu zasahuje i zvířata, která na něm nežijí. Treska polární klade jikry pod led, kde jsou chráněné a
          larvy později najdou dost potravy. V Pečorském moři na severu Ruska bylo v letech 1990 až 2017 mladých
          ryb víc po zimách s větším množstvím ledu. Treskou polární se živí tuleni i ptáci.{" "}
          <SourceLink id={polarCod}>(Huserbråten a kol. 2019)</SourceLink>
        </p>
        <p>
          Ptáci reagují podle toho, co loví. Alkoun malý na Svalbardu sbírá drobné korýše žijící u ledu. Při
          jarním pokrytí moře ledem kolem 25 % se mu podařilo vyvést mládě v 60 % hnízd, při pokrytí 60 % v 90 %
          hnízd. U racků tříprstých a větších druhů alkounů vědci podobnou závislost nenašli.{" "}
          <SourceLink id={seabirds}>(Sauser a kol. 2023)</SourceLink>
        </p>
        <p>
          Medvěd na břehu ohrožuje i ptáky, kteří hnízdí na zemi. Na sledovaných místech Svalbardu a Grónska od
          přelomu století rychle přibývalo dní, kdy medvědi v létě procházeli hnízdišti. Na jednom pobřeží v některých letech vyplenili až 91 % hnízd bernešek bělolících, jindy žádné.{" "}
          <SourceLink id={birdNests}>(Prop a kol. 2015)</SourceLink>
        </p>

        <h3 id="lide">Medvědi v blízkosti lidí</h3>
        <p>
          S delším obdobím bez ledu se medvědi častěji dostávají k lidem. Automatické kamery u lidských stanovišť na západě Hudsonova zálivu zaznamenaly v letech 2011 až 2021 asi 580 návštěv a bylo jich víc v letech, kdy led
          chyběl déle. Přicházeli i medvědi v dobré kondici, hubenější zvířata mezi nimi nepřevažovala. Hlad tedy návštěvy nevysvětluje. Medvědi se s lidmi podle autorů potkávají častěji proto, že jsou déle na břehu.{" "}
          <SourceLink id={visits}>(Rivet a kol. 2026)</SourceLink>
        </p>
        <p>
          Ve městě Churchill museli strážci v letech 1970 až 2018 odchytit problémové medvědy 2 061krát. Počet rostl
          přibližně do roku 2001, potom se ustálil. Ve stejné době se změnilo nakládání s odpadky, které medvědy
          lákaly, a způsob práce hlídek. Samotné počty odchytů proto vliv ledu neměří.{" "}
          <SourceLink id={churchill}>(Heemskerk a kol. 2020)</SourceLink>
        </p>

        <h2 id="oblasti">Rozdíly mezi oblastmi</h2>
        <p>
          Lední medvědi žijí ve dvaceti oblastech a led ubývá ve všech. Kdyby rozhodoval jen led, dařilo by se jim
          nejhůř tam, kde mizí nejrychleji. Porovnáme proto pět oblastí, v nichž vědci změnu ledu spočítali
          stejným způsobem a zároveň měřili stav medvědů.{" "}
          <SourceLink id={reportCard}>(Laidre a kol. 2026)</SourceLink>
        </p>
        <Figure
          id="graf-populace"
          file="populace"
          height={430}
          alt="Úbytek dní s ledem za desetiletí v letech 1979 až 2014. Barentsovo moře 41,0 dne a medvědi nezhubli, jižní Beaufortovo moře 17,5 a medvědů ubylo, Baffinův záliv 12,7 a medvědi zhubli, Čukotské moře 8,9 a medvědi nezhubli, západ Hudsonova zálivu 8,6, medvědi zhubli a ubylo jich."
        >
          Délka sloupce udává, o kolik dní s ledem ročně ubylo za deset let. Plný sloupec znamená, že medvědi
          zhubli nebo jich ubylo, prázdný, že studie zhoršení nezjistila. Všech pět změn ledu je statisticky
          průkazných, rozpětí tabulka studie neuvádí. Zdroje: <SourceLink id={iceTrends}>Stern a Laidre 2016</SourceLink>,
          tabulka 3, stav medvědů podle prací v tabulce níže.
        </Figure>
        <p>
          Pořadí podle ledu a podle stavu medvědů se neshoduje. V Barentsově moři, kam patří Svalbard, ubývalo dní
          s ledem téměř pětkrát rychleji než na západě Hudsonova zálivu, a přesto medvědi nezhubli. Vysvětlení hledají autoři v místní potravě a v následcích dřívějšího lovu.{" "}
          <SourceLink id={iceTrends}>(Stern a Laidre 2016)</SourceLink>{" "}
          <SourceLink id={svalbardCondition}>(Aars a kol. 2026)</SourceLink>
        </p>

        <h3 id="svalbard">Svalbard</h3>
        <p>
          Svalbardští medvědi jsou v podobné kondici jako před třiceti lety. Norští vědci zpracovali 1 188 jarních
          odchytů dospělých medvědů z let 1995 až 2019. Tělesná kondice, tedy poměr hmotnosti a délky těla, nejdřív
          klesala, od roku 2000 asi deset let rostla a pak se téměř neměnila. Období bez ledu se přitom prodloužilo
          zhruba o sto dní. Po delším období bez ledu byli medvědi následující jaro dokonce tlustší.{" "}
          <SourceLink id={svalbardCondition}>(Aars a kol. 2026)</SourceLink>
        </p>
        <p>
          Autoři to vysvětlují místními podmínkami. Medvědi na Svalbardu najdou na pevnině soby, mršiny mrožů a
          ptačí vejce a tuleni se tísní na zbylém ledu, kde se snáz loví. Medvědů také může být méně, než
          kolik jich oblast uživí, protože se do roku 1973 lovili. Místních medvědů bylo při sčítání v roce 2015
          přibližně stejně jako v roce 2004. Autoři výslovně varují před přenášením závěru jinam a zhoršení čekají i
          tady. <SourceLink id={svalbardCondition}>(Aars a kol. 2026)</SourceLink>{" "}
          <SourceLink id={svalbardCount}>(Aars a kol. 2017)</SourceLink>
        </p>

        <h3 id="baffin-a-beaufort">Baffinův záliv a Beaufortovo moře</h3>
        <p>
          Mezi Grónskem a Kanadou se delší léto na medvědech projevilo. Samice s vysílačkou trávily v 90. letech na
          souši průměrně 62 dní, v letech 2009 až 2015 už 95 dní. Podíl dospělých samců v dobré kondici mezitím klesl
          z 39 na 13 % a na jednu samici připadalo méně čerstvě narozených mláďat. Kondici ale vědci v 90. letech
          určovali hmatem na uspaném zvířeti, později pohledem z vrtulníku. Část rozdílu tak může pocházet ze změny
          postupu. <SourceLink id={baffin}>(Laidre a kol. 2020)</SourceLink>
        </p>
        <p>
          Severně od Aljašky medvědů ubylo skokem. V letech 2003 až 2006 jich přežívalo málo, potom se počet
          ustálil kolem 565 a dál už zřetelně neklesal, přestože led mizel. Množství ledu tedy ani tady nevysvětluje
          všechny výkyvy. Autoři připouštějí vliv dostupnosti tuleňů, který ale přímo neměřili.{" "}
          <SourceLink id={beaufort}>(Bromaghin a kol. 2021)</SourceLink>
        </p>

        <h3 id="cukotske-more">Čukotské moře</h3>
        <p>
          Mezi Aljaškou a Ruskem se medvědům dařilo dobře, přestože tam dní s ledem ubývalo o něco rychleji než na
          západě Hudsonova zálivu. Měli hodně mláďat a proti letům 1986 až 1994 nezhubli. Moře je tam velmi úživné,
          tuleňů bylo dost a léta s úplným roztátím ledu nad mělčinou jsou teprve nedávná. Jak dlouho to vydrží,
          autoři neodhadují. <SourceLink id={chukchi}>(Regehr a kol. 2018)</SourceLink>
        </p>

        <h3 id="srovnani">Srovnání výsledků</h3>
        <p>
          Studie z jednotlivých oblastí měří různé věci. Tabulka proto uvádí, co přesně výsledek znamená a s čím se
          porovnává. Medvěda lze zvážit, ohodnotit pohledem nebo spočítat z letadla a každý z těchto postupů zachytí
          jinou část následku.
        </p>
        <RecordsTable />
        <p>
          Z tabulky vychází, že se medvědům přitížilo tam, kde na břehu nemají čím nahradit tuleně. Kde náhradu mají nebo je tuleňů hojně, zhoršení se zatím neprokázalo. Je to vysvětlení autorů jednotlivých studií, společné měření potravy ve všech oblastech ho neověřilo. Výsledek z jednoho místa proto nelze přenést na celou Arktidu.
        </p>

        <h2 id="ochrana">Co rozhoduje a co pomáhá</h2>

        <h3 id="nahradni-potrava">Náhradní potrava</h3>
        <p>
          O osudu medvědů rozhoduje, zda se bez ledu dostanou k tučnému masu. Bobule, tráva a ptáci hubnutí u
          Hudsonova zálivu nezastavili. Jediný medvěd, který přibral, měl zřejmě velkou mršinu. Na Svalbardu, kde
          jsou mršiny mrožů a sobi běžnější, kondice neklesla. Přímé srovnání se stejným měřením potravy na obou
          místech ale chybí. <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>{" "}
          <SourceLink id={svalbardCondition}>(Aars a kol. 2026)</SourceLink>
        </p>

        <h3 id="umele-zaveje">Umělé závěje pro tuleně</h3>
        <p>
          Nejlépe změřenou pomoc dostává tuleň saimaaský ve Finsku. Žije v jezeře Saimaa, je příbuzný arktickým
          tuleňům a mláďata rodí v doupatech vyhrabaných ve sněhové závěji na ledu. Když sněhu napadne málo, závěj
          nevznikne a mládě umrzne nebo ho uloví dravec. Dobrovolníci proto v takových zimách navršují sníh do
          závějí, které tuleni přijímají.{" "}
          <SourceLink id={saimaa}>(Auttila a kol. 2014)</SourceLink>
        </p>
        <Figure
          id="graf-zaveje"
          file="zaveje"
          height={310}
          alt="Podíl mláďat tuleně saimaaského uhynulých před odstavením. V zimách s dostatkem sněhu 8 až 10 procent, v zimách 2006 a 2007 s málem sněhu a bez pomoci téměř 30 procent, v letech 2014 až 2016 s navršenými závějemi 8 až 16 procent."
        >
          Sloupec ukazuje, kolik procent mláďat uhynulo, než je matka přestala kojit. Prázdná část s čárkovaným okrajem je
          rozmezí hodnot, které uvádějí různé roky nebo zdroje. Kratší sloupec je lepší. Zdroje:{" "}
          <SourceLink id={saimaa}>Auttila a kol. 2014</SourceLink>,{" "}
          <SourceLink id={saimaaOutlook}>Jakkila a kol. 2024</SourceLink> a pro roky 2014–2016{" "}
          <SourceLink id={saimaaCase}>projekt ochrany na portálu Climate-ADAPT</SourceLink>.
        </Figure>
        <p>
          V zimách bez dostatku sněhu a bez pomoci uhynulo téměř 30 % mláďat, s navršenými závějemi 8 až 16 %. V zimě
          2014, kdy sněhu bylo zase málo, se v umělých závějích narodila více než devět desetin nalezených mláďat.
          Srovnání má jednu slabinu. Zimy nebyly stejně chudé na sníh a mezitím přibyla omezení rybolovu, která
          zachraňují hlavně odstavená mláďata.{" "}
          <SourceLink id={saimaa}>(Auttila a kol. 2014)</SourceLink>{" "}
          <SourceLink id={saimaaCase}>(Climate-ADAPT)</SourceLink>
        </p>

        <h3 id="zakaz-lovu">Zákaz lovu mrožů</h3>
        <p>
          Mrožů na Svalbardu přibývá, ačkoli led mizí. Lov je téměř vyhubil a od roku 1952 jsou chránění. Letecké
          sčítání jich v roce 2006 odhadlo 2 629 a v roce 2012 už 3 886. Konec lovu tu zatím převážil nad ztrátou ledu. Součet zvířat proto sám o sobě neukazuje,
          zda úbytek ledu škodí. <SourceLink id={walrusSvalbard}>(Kovacs a kol. 2014)</SourceLink>
        </p>

        <h3 id="zahaneni-medvedu">Zahánění medvědů</h3>
        <p>
          Lidé mohou zabránit tomu, aby setkání skončilo zastřelením medvěda. V aljašské vesnici Kaktovik
          hlídky medvědy odháněly a téměř vždy uspěly, po zásahu odešlo 96 % z nich. Nejúčinnější byly čtyřkolky.
          Srovnání s vesnicí bez hlídek studie neobsahuje, takže neříká, kolik střetů hlídky odvrátily. Hladovění
          samotné taková ochrana neřeší.{" "}
          <SourceLink id={deterrents}>(Miller a kol. 2025)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v čase</h2>
        <p>
          U medvědů je dlouhodobý úbytek doložený jen v některých oblastech. Z dvaceti populací mají známý
          současný vývoj jedenáct. Tři ubývají, šest je přibližně stálých a dvě rostou. U zbylých devíti údaje chybějí nebo jsou zastaralé. Nejdelší souvislý záznam pochází ze západu Hudsonova zálivu
          a ukazuje pokles asi o třetinu od roku 1980.{" "}
          <SourceLink id={reportCard}>(Laidre a kol. 2026)</SourceLink>
        </p>
        <p>
          Na počtech medvědů se podílí i lov. Mezinárodní dohoda z roku 1973 ho omezila a některé populace potom
          rostly, takže škodu způsobenou ztrátou ledu mohly zpočátku zakrýt. V jižní části Hudsonova zálivu
          přispěl k vyššímu odhadu z roku 2021 pravděpodobně i menší odstřel. Bez rozdělení těchto vlivů nelze
          celou změnu počtu připsat ledu.{" "}
          <SourceLink id={southernBay}>(Northrup a kol. 2025)</SourceLink>{" "}
          <SourceLink id={svalbardCount}>(Aars a kol. 2017)</SourceLink>
        </p>
        <p>
          Tučňáků císařských mezi lety 2009 a 2018 spíš ubylo, jistota ale chybí. Družicový odhad pro celou
          Antarktidu dává pokles o 9,6 % s intervalem od −26,4 do +9,4 %. Kolem Weddellova a Bellingshausenova moře vyšel do roku 2023 pokles o 22 % s intervalem od −45 do +8 %. S místním ledem souvisely tyto změny jen slabě, takže na počet tučňáků působí i něco dalšího.{" "}
          <SourceLink id={penguinsWorld}>(LaRue a kol. 2024)</SourceLink>{" "}
          <SourceLink id={penguinsRegion}>(Fretwell a kol. 2025)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie a jejich rozpory</h2>
        <p>
          Souhrnná práce z roku 2015 ukázala, jak málo se o zvířatech závislých na ledu ví. Autoři
          shromáždili údaje o 78 populacích jedenácti druhů savců, od medvědů a tuleňů po velryby. Vývoj počtu znali jen u 35 %
          z nich. Metaanalýzu, která by vliv ledu na zvířata spočítala napříč studiemi jednotným postupem, jsme
          nenašli. <SourceLink id={review}>(Laidre a kol. 2015)</SourceLink>
        </p>
        <p>
          Nejbližší náhradou je výpočet, který spojil odhady počtu medvědů s délkou ledové sezóny. Když autoři použili jeden
          vztah pro celou Arktidu, žádnou průkaznou souvislost nenašli. Když oblasti rozdělili do čtyř skupin, vyšla
          ve dvou z nich. To odpovídá měřením ze Svalbardu a Hudsonova zálivu, která si jen zdánlivě
          odporují. <SourceLink id={worldOutlook}>(Regehr a kol. 2016)</SourceLink>
        </p>
        <p>
          Druhý rozpor se týká posledního sčítání u Hudsonova zálivu. Pokles na západě lze číst jako úhyn i jako
          přesun na jih. Vědci, kteří sledovali označené medvědy, spočítali, že přesun by velikostí na celý rozdíl stačil. Autoři jižního sčítání soudí, že se na poklesu podílelo i horší přežívání.
          Rozhodlo by opakované sčítání celého zálivu ve stejném týdnu doplněné o medvědy rozpoznané podle genů.
          Pro odpověď tohoto článku z toho plyne, že úbytek o třetinu od roku 1980 je doložený lépe než jeho tempo po
          roce 2016. <SourceLink id={southernBay}>(Northrup a kol. 2025)</SourceLink>{" "}
          <SourceLink id={bayMovements}>(McGeachy a kol. 2023)</SourceLink>
        </p>

        <h2 id="podil-cloveka">Podíl člověka na ztrátě ledu</h2>
        <p>
          Cesta od lidských emisí ke zvířatům má tři kroky. Emise oteplily Arktidu, teplo zkrátilo dobu s ledem a
          kratší doba s ledem zasáhla zvířata. První dva kroky lze vyčíslit. Porovnání družicových měření s
          klimatickými modely ukázalo, že bez skleníkových plynů nelze vysvětlit úbytek arktického ledu v žádném
          měsíci roku. Na poklesu plochy ledu od roku 1979 mají rozhodující podíl.{" "}
          <SourceLink id={humanIce}>(Kim a kol. 2023)</SourceLink>{" "}
          <Link className="text-link" href="/pozorovani/ubytek-arktickeho-ledu/#pozorovani">Měření celého arktického ledu popisuje článek o jeho úbytku</Link>.
        </p>

        <h3 id="modely-bez-cloveka">Záliv bez lidského vlivu</h3>
        <p>
          Pro západ Hudsonova zálivu jsme lidský podíl spočítali sami. Klimatické modely umí simulovat svět, ve
          kterém působí jen Slunce a sopky, i svět s lidskými emisemi. Rozdíl mezi oběma výpočty je vliv člověka.
          V obou jsme určili počet dní, kdy led pokrývá méně než 15 % stejné plochy jako v předchozích grafech.
        </p>
        <Figure
          id="graf-vliv-cloveka"
          file="vliv-cloveka"
          height={400}
          ownCalculation
          alt="Dny bez ledu v letech 2011 až 2020 ve třech modelech. CNRM 118 jen s přirozenými vlivy a 138 s lidským vlivem, GFDL 166 a 175, IPSL 112 a 140. Rozdíl činí 20, 9 a 28 dní."
        >
          Modrý kroužek je svět jen s přirozenými vlivy, červený bod svět i s lidským vlivem. Vodorovná vzdálenost
          mezi nimi je prodloužení období bez ledu způsobené člověkem. Čárkovaná úsečka ukazuje rozmezí opakovaných
          výpočtů téhož modelu. Graf popisuje jen led, následek pro zvířata vyčíslený není. Zdroj: vlastní výpočet
          z veřejného archivu modelů CMIP6. Měsíční hodnoty nabízí{" "}
          <a className="text-link" href={`${media}/modely-led.csv`} download>tabulka modelů (CSV)</a> a postup{" "}
          <a className="text-link" href={`${media}/modely.py`} download>skript (Python)</a>.
        </Figure>
        <p>
          Lidský vliv prodloužil období bez ledu o 9, 20 nebo 28 dní podle použitého modelu. Směr mají všechny tři
          stejný. Naměřené prodloužení od 80. let téměř o čtyři týdny do tohoto rozmezí spadá, není to ale totéž číslo, protože část oteplení nastala už před 80. lety a měření obsahuje i přirozené výkyvy. Modely jsou jen tři, protože jiné potřebný
          výpočet bez lidského vlivu v archivu nemají. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="konec-retezce">Chybějící krok ke zvířatům</h3>
        <p>
          U ledu doložená cesta končí. Nikdo zatím nespočítal, kolik medvědů, tuleních mláďat nebo tučňáků by dnes
          žilo ve světě bez lidských emisí. Takový výpočet by musel vedle ledu zahrnout lov, stěhování zvířat a
          množství kořisti. Modelové dny bez ledu proto nemůžeme jednoduše převést na mrtvá zvířata. V Antarktidě je mezera ještě větší, protože tam mořský led výrazně ubývá teprve od roku 2016. <SourceLink id={penguins2022}>(Fretwell a kol. 2023)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled</h2>
        <p>
          Výhled pro Česko sestavit nelze, protože tu žádné zvíře závislé na mořském ledu nežije. Projekce proto popisují polární oblasti a Evropy se týkají u Svalbardu a Finska. Vyjadřujeme je buď
          podle oteplení celé Země proti letům 1850–1900, nebo podle množství emisí. Žádný z výpočtů nepočítá s
          tím, že by se zvířata naučila lovit úplně jinak.{" "}
          Další úbytek arktického ledu rozebírá projekce{" "}
          <Link className="text-link" href="/projekce/arkticke-zari/">Kdy může být Arktida v září poprvé téměř bez mořského ledu?</Link>
        </p>

        <h3 id="vyhled-hudsonuv-zaliv">Medvědi v Hudsonově zálivu</h3>
        <p>
          Při dalším oteplování se období bez ledu v Hudsonově zálivu prodlouží nad mez, kterou část medvědů nepřežije. Mezinárodní
          tým spojil dvacet klimatických modelů s výpočtem, jak dlouho medvěd vydrží bez tuleňů. Odchov
          mláďat začíná být ohrožený asi při 135 dnech bez ledu, při 183 dnech už začnou hladem hynout i dospělí
          samci. <SourceLink id={bayOutlook}>(Stroeve a kol. 2024)</SourceLink>
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={470}
          alt="Dny bez ledu podle globálního oteplení. Západ zálivu 140 při 1 stupni, 150 při 1,5, 165 při 2 a 220 při 4 stupních. Jih zálivu 140, 155, 175 a 255. Mez pro odchov mláďat je 135 dní, mez pro dospělé samce 183 dní."
        >
          Body jsou průměry dvaceti modelů po opravě jejich odchylky od měření, vypočtené pro velmi vysoké emise
          (SSP5-8.5). Osa ale ukazuje dosažené oteplení, a to může nastat i při nižších emisích, jen později.
          Čárkované spojnice pomáhají očím, mezi body se nepočítalo. Tečkované čáry jsou meze z téže studie. Dny
          bez ledu jsou tu definované jinak než v našich grafech, takže čísla nelze přímo srovnávat. Zdroj:{" "}
          <SourceLink id={bayOutlook}>Stroeve a kol. 2024</SourceLink>.
        </Figure>
        <p>
          Mez pro dospělé samce překročí jih zálivu při oteplení kolem 2,1 °C a západ kolem 2,6 °C. Pokud se větší
          váha dá modelům, které lépe odpovídají dosavadním měřením, vyjde to už při 1,6 a 2,2 °C. Mez pro mláďata je v průměru překročená už při oteplení o 1 °C. Jednotlivé roky se přitom liší, takže první léto za mezí pro samce může přijít mnohem dřív než takový průměr. <SourceLink id={bayOutlook}>(Stroeve a kol. 2024)</SourceLink>
        </p>

        <h3 id="vyhled-svet">Medvědi v celé Arktidě a další druhy</h3>
        <p>
          Pro celou Arktidu jsou výhledy mnohem méně jisté. Tři různé postupy daly pro příštích 35 let pokles počtu
          medvědů o 30, 4 a 43 %. Liší se v tom, jak pevně počet zvířat závisí na ledu, a právě to se z dosavadních
          sčítání pozná jen v některých oblastech. Tabulka přidává výhledy pro další druhy.{" "}
          <SourceLink id={worldOutlook}>(Regehr a kol. 2016)</SourceLink>
        </p>
        <OutlookTable />
        <p>
          Největší hrozba vychází pro tučňáky císařské. Nejméně dvě třetiny kolonií by se do roku 2050 dostaly na
          pokraj zániku ve všech scénářích vycházejících ze současného vývoje emisí. Vzdálenější budoucnost víc závisí na emisích. V roce 2100 by podle scénáře zbylo 1 až 54 % dnešního počtu párů, při velmi vysokých emisích (RCP8.5) by tedy druh téměř vymizel.{" "}
          <SourceLink id={penguinsOutlook}>(Jenouvrier a kol. 2021)</SourceLink>
        </p>
        <p>
          Mroži by mohli dopadnout lépe. Aljašská studie čeká, že budou na podzim hubnout, protože bez ledu
          plavou za potravou z břehu dál. Úbytek hmotnosti o 7 až 12 % ale sám o sobě populaci pravděpodobně
          nezmenší. U Finska zase záleží na lidech, protože dobrovolníci mohou závěje pro tuleně vršit jen tehdy,
          když jezero vůbec zamrzne.{" "}
          <SourceLink id={walrusOutlook}>(Udevitz a kol. 2017)</SourceLink>{" "}
          <SourceLink id={saimaaOutlook}>(Jakkila a kol. 2024)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Hubnutí medvědů na souši a prodlužování doby bez ledu v Hudsonově zálivu jsou změřené přímo a několika
          nezávislými způsoby. Slabší je znalost počtů, protože zvířata se přesouvají a sčítání mají široké
          intervaly. Úhyn tuleních mláďat odhadli odborníci, nikdo ho nespočítal. Podíl člověka známe u ledu, a to
          pro Hudsonův záliv jen ze tří modelů. Pro zvířata chybí úplně.
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <strong>Výběr medvědů.</strong> Dvacet zvířat nebylo vylosovaných ze všech v zálivu a jejich počet v
            jednotlivých skupinách je malý. Mladí samci byli jen tři a výsledky mají zcela rozdílné. Průměr celé
            skupiny je proto spolehlivější než rozdíly mezi mladými zvířaty.{" "}
            <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>
          </p>
          <p>
            <strong>Mez pro období bez ledu.</strong> Volba 15 % plochy je naše. Při mezi 30 nebo 50 % vychází období o 10 až 25 dní delší, prodloužení mezi 80. lety a obdobím 2012–2021 ale zůstává kolem 25 dní. Družice navíc
            hůř rozpoznají tající led pokrytý vodou, což může začátek období posunout o několik dní.{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <strong>Sčítání z letadla.</strong> Pozorovatel část medvědů nevidí a jejich počet se dopočítává podle toho, jak daleko od letadla je ještě zahlédl. Nejnižší hodnota prvního odhadu leží pod nejvyšší hodnotou posledního. Úbytek mezi roky 2011 a 2021 by proto mohl být mnohem menší, než naznačují středy intervalů.{" "}
            <SourceLink id={bayMovements}>(McGeachy a kol. 2023)</SourceLink>
          </p>
          <p>
            <strong>Tulení mláďata.</strong> Hodnoty úhynu vstupují do modelu populace jako předpoklad. Pozdější přepočet podle úbytku ledu dal nejvýš 65 % místo 79 % a autoři ho sami označují za kvalitativní. Pořadí špatných a dobrých let je jistější než procenta. <SourceLink id={harpIndex}>(Hammill a Stenson 2014)</SourceLink>
          </p>
          <p>
            <strong>Kondice na Svalbardu.</strong> Vědci chytají medvědy na jaře, kdy už loví na ledu, takže letní
            hubnutí nemusí být vidět. Medvědi, kteří žijí po celý rok na ledu daleko od pobřeží, se do vzorku dostávají málo.{" "}
            <SourceLink id={svalbardCondition}>(Aars a kol. 2026)</SourceLink>
          </p>
          <p>
            <strong>Umělé závěje.</strong> Skupiny mláďat s pomocí a bez pomoci ve stejné zimě nikdo neporovnal,
            protože by to znamenalo část ohrožených mláďat záměrně nechránit. Údaj pro roky 2014–2016 uvádí
            zpráva o projektu bez výčtu jednotlivých let.{" "}
            <SourceLink id={saimaaCase}>(Climate-ADAPT)</SourceLink>
          </p>
          <p>
            <strong>Modely bez lidského vlivu.</strong> Z archivu jsme měli měsíční průměry a dny jsme mezi nimi
            dopočítali. Zkouška na měřených datech ukázala, že tento postup období bez ledu zkracuje asi o 16 dní,
            změnu mezi obdobími ale nadsazuje jen o tři až čtyři dny. Model GFDL má navíc období bez ledu o měsíc delší,
            než jaké bylo naměřeno. <SourceLink id={own}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            <strong>Meze přežití.</strong> Počet dní, který medvěd vydrží, závisí na tuku, s nímž na břeh přijde.
            Autoři výhledu použili hodnoty podle stavu medvědů v 90. letech a později. Pokud budou medvědi dál
            hubnout, mez se posune k menšímu oteplení. <SourceLink id={bayOutlook}>(Stroeve a kol. 2024)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Devatenáct z dvaceti medvědů zvážených na souši u Hudsonova zálivu během tří týdnů zhublo, průměrně o
            kilogram denně. Bobule, tráva ani ptáci jim tuleně nenahradili. Období téměř bez ledu tam v letech 2017
            až 2026 trvalo průměrně 146 dní, v 80. letech 120. Samice tam mezi lety 1980 a 2004 zhubly a medvědů na západě zálivu
            je asi o třetinu méně než kolem roku 1980, i když část posledního poklesu vznikla přesunem na jih.{" "}
            <SourceLink id={weighing}>(Pagano a kol. 2024)</SourceLink>{" "}
            <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={reportCard}>(Laidre a kol. 2026)</SourceLink>{" "}
            <SourceLink id={southernBay}>(Northrup a kol. 2025)</SourceLink>
          </p>
          <p>
            Hubnutí nebo úbytek medvědů našly studie i v Baffinově zálivu a v Beaufortově moři. Na Svalbardu a v Čukotském moři ne, což autoři přičítají náhradní potravě a hojnosti tuleňů. Mláďata tuleňů a tučňáků
            ohrožuje led, který se rozpadne příliš brzy. V roce 2011 podle odhadu zahynuly u východní Kanady téměř čtyři
            pětiny mláďat tuleně grónského, v roce 2022 přišly o mláďata čtyři z pěti kolonií tučňáků v jedné části
            Antarktidy. <SourceLink id={baffin}>(Laidre a kol. 2020)</SourceLink>{" "}
            <SourceLink id={svalbardCondition}>(Aars a kol. 2026)</SourceLink>{" "}
            <SourceLink id={chukchi}>(Regehr a kol. 2018)</SourceLink>{" "}
            <SourceLink id={harpEstimate}>(Hammill a kol. 2011)</SourceLink>{" "}
            <SourceLink id={penguins2022}>(Fretwell a kol. 2023)</SourceLink>
          </p>
          <p>
            Vývoj počtu známe jen u jedenácti z dvaceti populací medvědů a tři z nich se zmenšují. Některým zvířatům lze pomoci. Mláďat tuleně saimaaského uhynulo v zimách bez dostatku sněhu téměř 30 %, v letech s navršenými závějemi 8 až 16 %. Mrožů na Svalbardu po zákazu lovu přibývá, přestože led mizí. Opatření, které by medvědům led nahradilo, žádná z použitých studií neměřila.{" "}
            <SourceLink id={reportCard}>(Laidre a kol. 2026)</SourceLink>{" "}
            <SourceLink id={saimaaCase}>(Climate-ADAPT)</SourceLink>{" "}
            <SourceLink id={walrusSvalbard}>(Kovacs a kol. 2014)</SourceLink>
          </p>
          <p>
            Lidský vliv prodloužil období bez ledu na západě Hudsonova zálivu o 9 až 28 dní podle použitého modelu.
            Mez, za níž začnou hladem hynout i dospělí medvědi, tam vychází při oteplení Země asi o 2,6 °C, na jihu
            zálivu o 2,1 °C. Česka se tento důsledek přímo netýká. Kolik zvířat na lidský vliv připadá, zůstává
            neznámé. Chybí k tomu souběžná sčítání celých oblastí a výpočet, který oddělí ztrátu ledu od lovu a
            stěhování zvířat. <SourceLink id={own}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={bayOutlook}>(Stroeve a kol. 2024)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
