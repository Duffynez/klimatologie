import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/sucho-a-odumirani-smrku";
const felling = "DATA_CSU_Nahodila_Tezba";
const brazdil = "DOI_10_5194_cp_18_2155_2022";
const das = "DOI_10_1007_s10980_025_02125_w";
const washaya = "DOI_10_1016_j_fecs_2024_100243";
const austria = "DOI_10_3389_ffgc_2019_00039";
const kettaren = "DOI_10_5281_zenodo_18469055";
const jactel = "DOI_10_1007_s10340_025_01995_y";
const senf = "DOI_10_1038_s41467_020_19924_1";
const gruenig = "DOI_10_1126_science_adx6329";
const forestProtection = "WEB_VULHM_ZOL_29_2026";
const ownData = "DATA_Dusledky_Sucho_Smrk_2026";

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
        {children}{" "}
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
            <a href="#cesko-2018-2021">Česko v letech 2018–2021</a>
            <ul>
              <li><a href="#pocasi">Suché a teplé roky</a></li>
              <li><a href="#evidence">Co zaznamenává evidence těžby</a></li>
              <li><a href="#vypocet">Výpočet z tabulky ČSÚ</a></li>
              <li><a href="#krajina">Krajina bez velké vichřice</a></li>
            </ul>
          </li>
          <li><a href="#starsi-kalamity">Starší kalamity v Česku</a></li>
          <li>
            <a href="#cesta">Jak sucho a teplo smrk zahubí</a>
            <ul>
              <li><a href="#obrana">Oslabená obrana stromu</a></li>
              <li><a href="#pokoleni">Rychlejší množení kůrovců</a></li>
              <li><a href="#bez-kurovce">Smrt bez kůrovce</a></li>
            </ul>
          </li>
          <li>
            <a href="#rozdily">Které smrky odumíraly nejvíc</a>
            <ul>
              <li><a href="#stanoviste">Voda na stanovišti</a></li>
              <li><a href="#stari">Věk, tloušťka a okolí stromu</a></li>
            </ul>
          </li>
          <li>
            <a href="#nasledky">Následky pro les a jeho majitele</a>
            <ul>
              <li><a href="#holiny">Holiny a nový les</a></li>
              <li><a href="#cena-a-uhlik">Cena dřeva a uhlík</a></li>
            </ul>
          </li>
          <li>
            <a href="#evropa-a-svet">Evropa a svět</a>
            <ul>
              <li><a href="#evropa-sucho">Síla sucha a odumírání v Evropě</a></li>
              <li><a href="#nemecko-svedsko">Německo a Švédsko</a></li>
              <li><a href="#kalifornie">Borovice v Kalifornii</a></li>
              <li><a href="#srovnani">Srovnání studií</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Co ztráty zmenšuje</a>
            <ul>
              <li><a href="#smiseny-les">Smíšený les</a></li>
              <li><a href="#tezba-napadenych">Těžba napadených stromů</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Vývoj v čase</a></li>
          <li><a href="#prehledove-studie">Přehledové studie</a></li>
          <li>
            <a href="#podil-oteplovani">Podíl oteplování</a>
            <ul>
              <li><a href="#puda-2018-2022">Půda v letech 2018–2022</a></li>
              <li><a href="#konec-retezce">Chybějící krok ke smrkům</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyhled">Výhled do konce století</a>
            <ul>
              <li><a href="#vyhled-cesko">Česká krajina</a></li>
              <li><a href="#vyhled-evropa">Evropa</a></li>
            </ul>
          </li>
          <li><a href="#nejistoty">Nejistoty</a></li>
          <li><a href="#shrnuti">Shrnutí</a></li>
        </ul>
      </nav>
    </details>
  );
}

function StudyTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="srovnani-podklad">
          <caption>Sucho a odumírání jehličnatých lesů v šesti studiích</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Jak studie vymezuje sucho</th>
              <th scope="col">Sledovaný následek</th>
              <th scope="col">S čím srovnává</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Zdroj</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Česká krajina, 2000–2021</th>
              <td>suchost vzduchu v červnu a červenci nad 0,84 kPa</td>
              <td>podíl zásoby smrku zasažený kůrovcem</td>
              <td>model s kalamitou jen po větru</td>
              <td>47,5&nbsp;% se suchem, 6,6&nbsp;% bez něj, evidence 44&nbsp;%</td>
              <td><SourceLink id={das}>Das a kol. 2025</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Rakousko, 2009–2016</th>
              <td>letní nedostatek vody pro stromy v mm</td>
              <td>podíl porostů s kůrovcovou těžbou</td>
              <td>porosty s nedostatkem do 20 mm</td>
              <td>35,0&nbsp;% při nedostatku nad 40 mm, 8,2&nbsp;% do 20 mm</td>
              <td><SourceLink id={austria}>Netherer a kol. 2019</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Německo, 1/2018–4/2021</th>
              <td>suché roky 2018–2020 jako celek</td>
              <td>plocha se ztrátou korun, včetně těžby</td>
              <td>bez srovnávacího období</td>
              <td>501 tisíc ha, výběrová kontrola 644 tisíc (523–764)</td>
              <td><SourceLink id="DOI_10_3390_rs14030562">Thonfeld a kol. 2022</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Jižní Švédsko, 2018–2022</th>
              <td>kalamita po suchu 2018</td>
              <td>objem smrků zahubených kůrovcem</td>
              <td>kalamita po vichřici 2005</td>
              <td>32 mil. m³ po suchu, 3,2 mil. m³ po vichřici</td>
              <td><SourceLink id="DOI_10_1016_j_foreco_2023_121255">Kärvemo a kol. 2023</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Evropa, 1987–2016</th>
              <td>vodní bilance března až července aspoň 1,6 odchylky pod průměrem</td>
              <td>odumřelá plocha všech lesů nad dlouhodobý vývoj</td>
              <td>očekávaná plocha v témže místě</td>
              <td>511 tisíc ha navíc (153–980)</td>
              <td><SourceLink id={senf}>Senf a kol. 2020</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Sierra Nevada, sucho 2012–2015</th>
              <td>skutečné sucho při dvou různých teplotách</td>
              <td>borovice těžké zahubené kůrovcem</td>
              <td>stejné sucho s teplotou let 1895–1945</td>
              <td>o 29,9&nbsp;% víc stromů (29,4–30,2)</td>
              <td><SourceLink id="DOI_10_1111_gcb_15927">Robbins a kol. 2022</SourceLink></td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Každý řádek měří jinou věc, proto se čísla mezi řádky neporovnávají. Rozmezí u Německa je
        výběrová chyba, u Evropy výsledek při přísnější a mírnější hranici sucha, u Kalifornie 95%
        interval spolehlivosti modelu. Studie z Česka, Rakouska a Švédska u uvedených hodnot rozmezí
        neudávají.
      </figcaption>
    </figure>
  );
}

export function SpruceDroughtArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          V českých lesích se v roce 2020 vytěžilo 26,2 milionu metrů krychlových dřeva ze stromů, které
          napadl hmyz. Byly to hlavně smrky s kůrovcem. V letech 2000 až 2014 to bývalo průměrně
          1,2 milionu za rok, tedy dvaadvacetkrát méně. Vrcholu předcházelo pět let, v nichž ani jednou
          nespadlo víc srážek, než odpovídá průměru, a každý z těch roků byl teplejší než
          obvykle.{" "}
          <SourceLink id={felling}>(ČSÚ, těžba po hmyzu)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Sucho_2018">(ČHMÚ, sucho v roce 2018)</SourceLink>
        </p>
        <p>
          Za roky 2016 až 2022 zasáhlo odumírání asi 17&nbsp;% české plochy smrku a v nejhůře postižené
          oblasti zhruba polovinu. Podobná vlna prošla Německem i jižním Švédskem. Sucho
          strom oslabí a teplo urychlí množení kůrovců. Kolik smrků nakonec odumře, závisí hodně na lese:
          na podílu smrku, na věku a rozmístění stromů a na vodě v půdě. Oteplení sucho let 2018 až 2022
          výrazně zesílilo. Podle modelu by při stejném proudění vzduchu, ale bez oteplení, chyběla
          v české půdě v létě asi polovina vody, která chyběla doopravdy. Výpočet, kolik smrků by v takovém světě přežilo, jsme nenašli.{" "}
          <SourceLink id={washaya}>(Washaya a kol. 2024)</SourceLink>{" "}
          <SourceLink id={kettaren}>(Kettaren a kol. 2026, data)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Výklad začíná českými záznamy a pokračuje pokusy, které ukazují, co sucho dělá s jednotlivým
          stromem. Potom porovnává porosty, země a způsoby hospodaření. Závěr patří podílu oteplování
          a výhledu do konce století.
        </p>

        <Contents />

        <h2 id="cesko-2018-2021">Česko v letech 2018–2021</h2>
        <h3 id="pocasi">Suché a teplé roky</h3>
        <p>
          Kůrovcová kalamita je období, kdy brouci zahubí mnohem víc stromů než obvykle. Té české předcházelo sucho, které se rok od roku prodlužovalo. V roce 2018 spadlo v Česku
          průměrně 522 mm srážek, o 162 mm méně než v průměru let 1991 až 2020. Od roku 1961 byl sušší jen
          rok 2003 a třetí nejsušší byl rok 2015. Když sečteme schodky za roky 2015 až 2019, chybělo
          414 mm, tedy asi 60&nbsp;% jednoho běžného roku. Každý z těchto pěti roků byl zároveň teplejší než
          průměr.{" "}
          <SourceLink id="WEB_CHMU_Sucho_2018">(ČHMÚ, sucho v roce 2018)</SourceLink>{" "}
          <SourceLink id={ownData}>(roční hodnoty a součet)</SourceLink>{" "}
          Jak se z denních měření počítají roční úhrny, popisuje{" "}
          <Link href="/pozorovani/srazky-a-privalove-srazky/#ukazatele">článek o srážkách</Link>.
        </p>
        <p>
          Sucho se projevilo i pod povrchem, odkud stromy vodu čerpají. V mělkých vrtech bylo v roce 2018
          nejméně vody od začátku sledování a rok 2019 skončil druhý nejhorší. Průtoky řek byly
          podprůměrné od roku 2014. Schodek z jednoho roku tak přecházel do dalšího.{" "}
          <SourceLink id="WEB_CHMU_Sucho_2019">(ČHMÚ, sucho v roce 2019)</SourceLink>
        </p>
        <p>
          Následující graf klade srážky, teplotu a těžbu napadeného dřeva pod sebe. Stačí v něm sledovat
          dvě věci: s jakým zpožděním po suchých letech těžba rostla a co s ní udělaly vlhčí roky.
        </p>
        <Figure
          id="graf-pocasi"
          file="pocasi-a-tezba"
          height={520}
          alt="Tři grafy pro roky 2014 až 2025. Srážky byly nejhlouběji pod průměrem v letech 2018, o 162 mm, a 2015, o 152 mm. Teplota byla nad průměrem každý rok kromě 2021. Těžba po hmyzu vzrostla z 1,1 milionu m³ v roce 2014 na 26,2 milionu v roce 2020 a v roce 2025 klesla na 1,3 milionu."
        >
          Osa společná pro všechny tři části ukazuje roky. Sloupce nahoře a body uprostřed udávají, o kolik
          se rok lišil od průměru let 1991–2020 (684 mm a 8,3 °C). Sloupce dole jsou evidovaná těžba dřeva
          napadeného hmyzem bez kůry. Všechny hodnoty jsou měření nebo výkazy, žádná není odhad modelu.
          Graf sestavila Klimatologie.eu z ročních zpráv ČHMÚ{" "}
          <SourceLink id="WEB_CHMU_Sucho_2018">(2018)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Sucho_2019">(2019)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Rocenka_2024">(2024)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Rocenka_2025">(2025)</SourceLink> a z tabulek ČSÚ{" "}
          <SourceLink id={felling}>(2014–2024)</SourceLink>{" "}
          <SourceLink id="DATA_CSU_Lesnictvi_2025_T211">(2025)</SourceLink>. Adresy zpráv za ostatní roky
          jsou v datech ke stažení. Graf má licenci CC BY 4.0.
        </Figure>
        <p>
          Těžba nevyskočila hned po prvním suchém roce. Rostla šest let po sobě a vrcholila v roce 2020,
          kdy už srážek spadlo víc než obvykle. Kůrovec potřebuje čas, aby se namnožil, a jakmile je ho
          mnoho, jeden vlhčí rok ho nezastaví. Samotný suchý rok přitom kalamitu nevyvolá. V nejsušším
          roce 2003 spadlo 504 mm a těžba po hmyzu tehdy zůstala na 1,3 milionu metrů krychlových. Suchý
          rok 2025 ji nezvýšil vůbec.{" "}
          <SourceLink id={felling}>(ČSÚ, těžba po hmyzu)</SourceLink>{" "}
          <SourceLink id="DATA_CSU_Lesnictvi_2025_T211">(ČSÚ, tab. 2.11)</SourceLink>
        </p>

        <h3 id="evidence">Co zaznamenává evidence těžby</h3>
        <p>
          Odumřelé stromy v Česku nikdo nepočítá po jednom. Velikost kalamity se pozná z toho, kolik
          napadeného dřeva majitelé lesů vytěží. Český statistický úřad (ČSÚ) od nich každý rok vybírá
          výkaz, v němž oddělují plánovanou těžbu od nahodilé. Nahodilá těžba je dřevo stromů, které
          musely pryč, protože je poškodil vítr, sníh, sucho nebo hmyz. Řádek s hmyzem je součástí této
          skupiny.{" "}
          <SourceLink id={felling}>(ČSÚ, výkaz Les 8-01)</SourceLink>
        </p>
        <p>
          Údaj říká, kolik dřeva z lesa odešlo, nikoli přesně kolik stromů uhynulo. Každý kmen se vykáže
          jen jednou. Souš, která zůstala stát, v součtu chybí a její dřevo se může objevit až v dalším
          roce. Zahrnuté jsou naopak i stromy položené schválně jako lapáky, na které se kůrovci lákají.
          Tabulka navíc nerozlišuje druh hmyzu ani druh stromu, takže malou část tvoří borovice, modříny
          a další dřeviny.
        </p>
        <p>
          Smrkového kůrovce sleduje zvlášť Lesní ochranná služba. Její nejvyšší hodnota je 14,9 milionu
          metrů krychlových, rovněž za rok 2020, a proti ČSÚ je tedy nižší o více než dvě pětiny. Hlášení k ní nedochází ze všech lesů, pokrývají asi 69&nbsp;% jejich plochy. Oba záznamy se liší výškou,
          shodují se však v tom, kdy kalamita začala, vrcholila a skončila.{" "}
          <SourceLink id={forestProtection}>(Lesní ochranná služba 2026)</SourceLink>
        </p>

        <h3 id="vypocet">Výpočet z tabulky ČSÚ</h3>
        <p>
          Velikost kalamity si může každý ověřit sám. V otevřené tabulce ČSÚ stačí vybrat celé Česko, druh
          těžby 22 a příčinu 3, což je hmyz. Hodnoty jsou v metrech krychlových bez kůry.
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="vypocet-podklad">
              <caption>Těžba dřeva napadeného hmyzem v Česku</caption>
              <thead>
                <tr>
                  <th scope="col">Rok</th>
                  <th scope="col">Těžba po hmyzu (m³)</th>
                  <th scope="col">Násobek průměru 2000–2014</th>
                  <th scope="col">Podíl na veškeré těžbě</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">průměr 2000–2014</th><td>1&nbsp;186&nbsp;478</td><td>1</td><td>8&nbsp;%</td></tr>
                <tr><th scope="row">2018</th><td>13&nbsp;059&nbsp;157</td><td>11,0</td><td>51&nbsp;%</td></tr>
                <tr><th scope="row">2019</th><td>22&nbsp;779&nbsp;865</td><td>19,2</td><td>70&nbsp;%</td></tr>
                <tr><th scope="row">2020</th><td>26&nbsp;243&nbsp;307</td><td>22,1</td><td>73&nbsp;%</td></tr>
                <tr><th scope="row">2021</th><td>18&nbsp;285&nbsp;952</td><td>15,4</td><td>60&nbsp;%</td></tr>
                <tr><th scope="row">součet 2018–2021</th><td>80&nbsp;368&nbsp;281</td><td></td><td>65&nbsp;%</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="vypocet-podklad">
            Druhý sloupec je opsaný z tabulky ČSÚ. Průměr, součet, násobky a podíly spočítala
            Klimatologie.eu. Průměr je součet patnácti ročních hodnot, 17 797 173 m³, vydělený patnácti.{" "}
            <SourceLink id={felling}>(ČSÚ, nahodilá těžba)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Za čtyři roky se kvůli hmyzu pokácelo čtyřiapůlkrát víc dřeva než za celých patnáct let předtím.
          Průměr let 2000 až 2014 jsme zvolili proto, že končí před prvním ze suchých roků a zahrnuje
          i menší kalamitu kolem roku 2009. Není to stav bez kůrovce, je to běžný provoz lesa. Celou
          časovou posloupnost ukazuje další graf.
        </p>
        <Figure
          id="graf-tezba"
          file="tezba"
          height={330}
          ownCalculation
          alt="Sloupcový graf těžby po hmyzu v letech 2000 až 2025. Do roku 2014 se hodnoty drží kolem průměru 1,2 milionu m³ ročně. Od roku 2015 rostou, v roce 2020 dosahují 26,2 milionu a v roce 2025 jsou zpátky na 1,3 milionu."
        >
          Každý sloupec je jeden rok. Tmavě červené jsou roky 2018–2021, čárkovaná čára značí průměr let
          2000–2014. Všechny sloupce jsou evidovaná těžba a svislá osa začíná na nule. Graf sestavila
          Klimatologie.eu z dat ČSÚ <SourceLink id={felling}>(2000–2024)</SourceLink>{" "}
          <SourceLink id="DATA_CSU_Lesnictvi_2025_T211">(2025)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Po vrcholu těžba každý rok klesala a v roce 2025 se vrátila
          k obvyklé hodnotě. Proč kalamita ustoupila, není jisté. Podle družic a evidence začala v jednotlivých oblastech slábnout ve chvíli, kdy tam zbývalo ještě 65 až 85&nbsp;% smrku, takže stromy kůrovci
          nedošly. K ústupu mohlo přispět vlhčí počasí i odvoz napadeného dřeva, podíl jednotlivých vlivů
          ale studie neurčila.{" "}
          <SourceLink id={washaya}>(Washaya a kol. 2024)</SourceLink>
        </p>

        <h3 id="krajina">Krajina bez velké vichřice</h3>
        <p>
          Kalamitu tentokrát mohlo spustit samo sucho. Dřív bývala prvním krokem obvykle vichřice: brouci
          se namnožili v polámaných stromech, které se nebránily, a potom přešli na živé. V jedné české
          krajině o rozloze 409 km² ale mezi roky 2000 a 2021 k žádnému velkému polomu nedošlo. Přesto tam
          kůrovec během pouhých čtyř let, 2018 až 2021, zasáhl 40,6&nbsp;% zásoby smrku, tedy objemu všech
          smrkových kmenů.{" "}
          <SourceLink id={das}>(Das a kol. 2025, popis území a obr. 3)</SourceLink>
        </p>
        <p>
          Stejnou krajinu vědci napodobili v počítačovém modelu, který sleduje růst stromů i let brouků.
          Když mohla kalamita začít jen po větru, model zahubil za celé období 6,6&nbsp;% smrku. Jakmile
          připustili, že ji spustí i velmi suchý vzduch začátkem léta, vyšlo 47,5&nbsp;%. Skutečnost byla
          44&nbsp;%. Shoda má jednu slabinu. Hranici sucha autoři nastavili podle téže kalamity, takže výsledek
          ukazuje, že sucho průběh vysvětlit může, a nezávislým důkazem zatím není.{" "}
          <SourceLink id={das}>(Das a kol. 2025, výsledky a diskuse)</SourceLink>
        </p>

        <h2 id="starsi-kalamity">Starší kalamity v Česku</h2>
        <p>
          V celostátním součtu zasáhla poslední kalamita asi 17&nbsp;% plochy smrku a 11&nbsp;% všech lesů. Zmizelo
          přitom kolem 100 milionů metrů krychlových, zhruba pětina zásoby smrku. Rozložení bylo velmi
          nerovnoměrné. V největším souvislém ohnisku o rozloze asi 9 000 km² bylo zasaženo 49&nbsp;% smrku. Údaje
          spojují snímky z družic s evidencí těžby. Rozpoznání zasaženého lesa z družic souhlasilo
          s kontrolními místy zhruba ve třech čtvrtinách případů.{" "}
          <SourceLink id={washaya}>(Washaya a kol. 2024)</SourceLink>
        </p>
        <p>
          Kůrovec české lesy ničil i dřív, nikdy však v takové míře. Tým klimatologa Rudolfa Brázdila
          spojil lesnické výkazy, které se vedou od roku 1964, se staršími zprávami. Výkazy pokrývají po
          roce 1990 asi tři čtvrtiny lesů, takže pozdější součty jsou spíš podhodnocené a růst proti
          minulosti nezpůsobily. Kalamity trvaly různě dlouho. Aby se daly srovnat, vydělili jsme objem
          každé z nich počtem jejích roků.{" "}
          <SourceLink id={brazdil}>(Brázdil a kol. 2022)</SourceLink>
        </p>
        <Figure
          id="graf-kalamity"
          file="kalamity"
          height={300}
          alt="Vodorovné sloupce s průměrným ročním objemem dřeva v pěti kalamitách. Roky 1944–1954 asi 0,9 až 1,0 milionu m³ za rok, 1982–1987 1,0, 1992–1995 1,4, 2007–2010 1,7 a 2015–2021 7,9 milionu m³ za rok."
        >
          Délka sloupce je průměrný objem napadeného dřeva za jeden rok kalamity, v závorce nebo uvnitř
          sloupce stojí součet za celé období. Plné sloupce vycházejí z výkazů. Prázdný sloupec je odhad ze
          dvou starších prací, které se rozcházejí mezi 8 a 10 miliony m³ a nesčítají úplně stejné roky.
          Graf sestavila Klimatologie.eu podle <SourceLink id={brazdil}>(Brázdil a kol. 2022, obr. 2
          a text)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Poslední kalamita byla za rok téměř pětkrát větší než druhá největší. V letech 2015 až 2021 připadlo na kůrovce 55,5 milionu metrů krychlových, víc než za celých předchozích 51 let dohromady, kdy to bylo 34,8 milionu. Výkazy odpovídají údajům Lesní ochranné služby, proto jsou nižší než součty ČSÚ. Ve starších případech se sucho objevuje opakovaně. V roce 1947, na začátku
          osmdesátých let i v roce 1992 bylo sucho a teplo, vedle něj však působily i další vlivy, například nezpracované dřevo z válečných let nebo znečištěný vzduch. Kalamity z osmdesátých let a z let 2007 až 2010 navíc provázely silné vichřice. V letech 1992 až 1995 a 2015 až 2021 vítr podle autorů hlavním spouštěčem nebyl.{" "}
          <SourceLink id={brazdil}>(Brázdil a kol. 2022)</SourceLink>
        </p>

        <h2 id="cesta">Jak sucho a teplo smrk zahubí</h2>
        <p>
          Většinu odumřelých českých smrků nezahubila přímo žízeň. Dorazil je drobný brouk, lýkožrout smrkový, kterému
          se spolu s příbuznými druhy říká kůrovec. Samička klade vajíčka do lýka, tenké vrstvy pod kůrou,
          kterou strom rozvádí cukry z jehlic ke kořenům. Larvy lýko vyžerou a strom odumře. Sucho a teplo ovlivňují obě strany tohoto střetu. Schéma ukazuje, kde.
        </p>
        <Figure
          id="schema"
          file="cesta"
          height={470}
          alt="Schéma. Málo deště a teplo oslabí smrk, který má méně pryskyřice. Teplo zároveň urychlí množení kůrovců. Oboje vede k úspěšnému náletu, po němž strom odumře a vylétne z něj další pokolení. Při krajním suchu může strom odumřít i bez kůrovce. Kolik smrků odumře, určuje podíl smrku, věk a tloušťka stromů, stanoviště a včasné odvezení napadených stromů."
        >
          Šipky vedou od příčiny k následku. Červená šipka vpravo je zesilující smyčka: každý zahubený strom
          vyšle další brouky. Schéma sestavila Klimatologie.eu podle prací citovaných v následujících třech
          pododdílech, licence CC BY 4.0.
        </Figure>
        <p>
          Podstatná je smyčka vpravo. Zdravý smrk pár brouků odrazí. Když jich ale přiletí tisíce najednou,
          podlehne i strom, který suchem netrpěl. To pomáhá vysvětlit, proč kalamita pokračovala i ve vlhčím roce 2020.{" "}
          <SourceLink id={das}>(Das a kol. 2025, úvod)</SourceLink>
        </p>

        <h3 id="obrana">Oslabená obrana stromu</h3>
        <p>
          Smrk se brání pryskyřicí. Zalije jí místo, kudy se brouk zavrtává pod kůru, a na její výrobu potřebuje vodu a cukry.
          Vztah mezi suchem a obranou ověřil pokus v rakouské Rosalii. Vědci nad půdou v lese postavili
          střechy, které ke kořenům části stromů nepustily déšť. Na kmeny pak připevnili krabičky, z nichž
          vypouštěli vždy dvacet brouků. Zakryté stromy se bránily hůř. Uspělo u nich 16 z 27 útoků, stromy s běžným deštěm naopak 23 z 36 útoků odrazily.{" "}
          <SourceLink id="DOI_10_1111_nph_13166">(Netherer a kol. 2015, tabulka útoků)</SourceLink>
        </p>
        <p>
          Pokus měl jen osmnáct stromů a počet útoků sám se mezi skupinami průkazně nelišil. Rozdíl byl
          teprve v tom, jak útoky dopadly. O několik let později výzkum na stejném místě zopakovali
          s dvaceti jinými smrky a s mírnějším suchem. Na suché stromy připadlo v roce 2019 34&nbsp;% útoků,
          po další suché sezoně 56&nbsp;%. Oslabení tedy narůstalo s délkou sucha. Obě práce vznikly na jednom místě
          a z velké části v jednom týmu, takže navzájem úplně nezávislé nejsou.{" "}
          <SourceLink id="DOI_10_1111_nph_19635">(Netherer a kol. 2024)</SourceLink>
        </p>

        <h3 id="pokoleni">Rychlejší množení kůrovců</h3>
        <p>
          Teplo zvyšuje počet brouků, protože rychlost jejich vývoje řídí teplota. V chladném létě stihne
          lýkožrout jedno až dvě pokolení, v teplém tři. Každé další pokolení počet brouků znásobí. Model
          založený na této závislosti počítal, že v klimatu let 1961 až 1990 mohla tři pokolení vzniknout
          asi na 5&nbsp;% plochy českých jehličnatých lesů. Pro roky 2021 až 2050 vyšlo 27&nbsp;%. Budoucí hodnota
          platí pro starší scénář A1B se středně vysokými emisemi.{" "}
          <SourceLink id="DOI_10_17221_104_2010_JFS">(Hlásny a kol. 2011)</SourceLink>
        </p>
        <p>
          Teplo působí i na samotné sucho. Teplejší vzduch pojme víc vodní páry a bere ji z půdy a z jehlic
          rychleji. Smrk pak trpí nedostatkem vody i při srážkách, které by v chladnějším roce stačily.
          Podrobněji tento krok vysvětluje článek{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#energie-a-voda">Mechanismy vln veder</Link>.
        </p>

        <h3 id="bez-kurovce">Smrt bez kůrovce</h3>
        <p>
          Při krajním suchu může smrk zahynout i sám. Voda ve kmeni stoupá v tenkých sloupcích, které
          táhne vzhůru výpar z jehlic. Když jí v půdě chybí příliš, sloupce se přetrhnou a větve přestanou
          dostávat vodu. Ve švýcarském lese Hölstein to vědci zachytili v létě 2018. Některé smrky
          ztratily ve větvích na vrcholu veškerou schopnost vodu vést a během několika týdnů uhynuly.
          Kolik jich bylo, studie neuvádí.{" "}
          <SourceLink id="DOI_10_1016_j_baae_2020_04_003">(Schuldt a kol. 2020)</SourceLink>
        </p>
        <p>
          V Česku je tato cesta doložená také, je ale méně častá. Na severní Moravě a ve Slezsku smrky
          chřadnou od devadesátých let. Oslabené stromy tam dorážela václavka, houba napadající kořeny.
          Na Lesní správě Prostějov nemělo v roce 2015 asi 60&nbsp;% vytěžených suchých smrků po kůrovci ani stopu. Jak tento údaj vznikl, podklad neuvádí.{" "}
          <SourceLink id="WEB_UHUL_PLO29_Smrk">(ÚHÚL, příloha pro Nízký Jeseník, s. 8)</SourceLink>{" "}
          V celé zemi majitelé v roce 2025 nahlásili kvůli suchu 0,45 milionu metrů krychlových, převážně
          smrku a borovice. Smrkového kůrovcového dřeva bylo ve stejném hlášení 0,78 milionu.{" "}
          <SourceLink id={forestProtection}>(Lesní ochranná služba 2026)</SourceLink>
        </p>

        <h2 id="rozdily">Které smrky odumíraly nejvíc</h2>
        <p>
          Stejné sucho jeden porost zničilo a sousední nechalo stát. Citlivější jsou smrky v nižších polohách. Letokruhy z 83 míst v Česku ukazují, že letní sucho a horko brzdí jejich růst nejvíc asi do 650 metrů nad mořem. Výš tento vliv slábne.{" "}
          <SourceLink id="WEB_Vejpustkova_2022">(Vejpustková 2022)</SourceLink>{" "}
          Rozdíly uvnitř stejné oblasti zachytily dvě další studie, které shrnuje graf.
        </p>
        <Figure
          id="graf-rozdily"
          file="rozdily"
          height={330}
          alt="Horní část: podíl porostů s kůrovcem v rakouských státních lesích byl 8,2 % při letním nedostatku vody do 20 mm, 14,2 % při 20 až 40 mm a 35,0 % nad 40 mm. Dolní část: smrk tlustý 50 cm přežije kůrovce podle modelu v 78 % případů na nejvlhčím a ve 43 % na nejsušším stanovišti."
        >
          Obě části mají stejnou stupnici v procentech, vyjadřují však jinou věc. Nahoře je podíl
          smrkových porostů, z nichž se kůrovcové dřevo skutečně těžilo. Dole je pravděpodobnost
          vypočtená modelem, že jednotlivý strom přežije. Autoři u ní upozorňují, že se rozmezí obou hodnot
          výrazně překrývají, číselné meze v textu neuvádějí. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={austria}>(Netherer a kol. 2019)</SourceLink>{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2022_109025">(Korolyova a kol. 2022, obr. 5a)</SourceLink>,
          licence CC BY 4.0.
        </Figure>

        <h3 id="stanoviste">Voda na stanovišti</h3>
        <p>
          Porosty s velkým letním nedostatkem vody byly napadené čtyřikrát častěji než porosty, kterým
          chybělo málo. Horní část grafu vychází z evidence Rakouských spolkových lesů z Dolních Rakous, z podniku Waldviertel-Voralpen, za roky 2009 až 2016. Nedostatek vody znamená, o kolik milimetrů méně smrky přes léto odpařily,
          než by mohly při vlhké půdě. Pro každý porost jej spočítal model podle počasí a vlastností
          půdy.{" "}
          <SourceLink id={austria}>(Netherer a kol. 2019)</SourceLink>
        </p>
        <p>
          Suché místo samo o sobě smrk neodsuzuje. V těchto lesích byly v letech 2015 a 2016 častěji
          napadené porosty s obvykle dobrou zásobou vody než porosty na trvale suché půdě. Autoři za možné vysvětlení považují, že stromy na suchých místech jsou nedostatku vody přizpůsobené. Nebezpečný by pak byl hlavně náhlý propad proti tomu, na co je strom zvyklý. Ve Štýrsku se vliv letního sucha
          téhož roku neprojevil a s napadením souviselo jen sucho z předchozího roku.{" "}
          <SourceLink id={austria}>(Netherer a kol. 2019)</SourceLink>
        </p>

        <h3 id="stari">Věk, tloušťka a okolí stromu</h3>
        <p>
          Nejhůř dopadají staré, tlusté smrky v hustém smrkovém lese. Ukázaly to stromy, které přečkaly
          dlouhou kalamitu na Šumavě a v sousedních horách v Bavorsku a Rakousku. Vědci našli 184 živých
          smrků uprostřed odumřelého lesa a porovnali je se 414 dalšími. Naděje na přežití rychle klesala
          od průměru kmene asi 35 cm. Nad 75 cm se blížila nule, i když tak silných stromů bylo ve vzorku
          málo.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2022_109025">(Korolyova a kol. 2022)</SourceLink>
        </p>
        <p>
          Přeživší smrky měly kolem sebe víc místa. V jejich okolí připadalo na hektar průměrně 117
          stromů, u ostatních 363. Měly také delší koruny. Na nevhodná místa ukazuje výsledek z polského Bělověžského pralesa. Smrku tam mezi roky 2015
          a 2018 ubylo z 27 na přibližně 9&nbsp;% a tři čtvrtiny smrkových porostů rostly na místech, která mu
          nevyhovují.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2022_109025">(Korolyova a kol. 2022)</SourceLink>{" "}
          <SourceLink id="DOI_10_3390_land14102014">(Kędziora a kol. 2025)</SourceLink>
        </p>
        <p>
          České lesy v roce 2015 tyto podmínky splňovaly na velké ploše. Smrk zabíral kolem poloviny lesů
          a mnohde rostl ve stejně starých porostech, které lesníci vysadili pro dřevo i v teplých nížinách.
          V krajině bez vichřice, popsané na začátku článku, tvořil 58&nbsp;% lesa, přestože leží jen 240 až 540 metrů nad
          mořem.{" "}
          <SourceLink id={brazdil}>(Brázdil a kol. 2022)</SourceLink>{" "}
          <SourceLink id={das}>(Das a kol. 2025)</SourceLink>
        </p>

        <h2 id="nasledky">Následky pro les a jeho majitele</h2>
        <h3 id="holiny">Holiny a nový les</h3>
        <p>
          Nejviditelnějším následkem jsou holiny, tedy plochy, kde po těžbě ještě neroste nový les. Na
          konci roku 2016 jich v Česku bylo 21 tisíc hektarů. O pět let později to bylo 77 tisíc hektarů, plocha větší
          než jeden a půl Prahy. Do konce roku 2025 se rozloha zmenšila na 31 tisíc
          hektarů.{" "}
          <SourceLink id="DATA_CSU_Lesnictvi_2025_T214">(ČSÚ, tab. 2.14)</SourceLink>
        </p>
        <p>
          Les se na zasažených místech vrací, i když pomalu. V nejhůře postižené oblasti trvalo průměrně
          5,2 roku, než mladé stromky přerostly dva metry. Do roku 2024 takový porost pokryl čtvrtinu
          vykácené plochy.{" "}
          <SourceLink id="DOI_10_1007_s10980_025_02264_0">(Washaya a kol. 2025)</SourceLink>{" "}
          Smrk přitom zůstává nejčastěji vysazovaným druhem. V roce 2025 připadlo na něj 36&nbsp;% zalesněné
          plochy, na druhý buk 16&nbsp;%. Statistika neříká, v jakých výškách a směsích se smrk sází, takže z ní budoucí odolnost nového lesa nepoznáme.{" "}
          <SourceLink id="WEB_CSU_Tezba_2025">(ČSÚ 2026)</SourceLink>
        </p>

        <h3 id="cena-a-uhlik">Cena dřeva a uhlík</h3>
        <p>
          Majitelé lesů prodávali víc dřeva za méně peněz. Metr krychlový smrkových kmenů běžné pilařské
          kvality stál ve čtvrtém čtvrtletí roku 2016 průměrně 2 072 Kč. Ve třetím čtvrtletí roku 2020 to
          bylo 1 303 Kč, o 37&nbsp;% méně. Obě ceny jsou běžné ceny své doby. Po započtení inflace by byl pokles
          ještě větší. Souhrnnou škodu v penězích neuvádíme, protože jsme pro ni nenašli otevřený výpočet
          z původních účtů majitelů.{" "}
          <SourceLink id="DATA_CSU_Ceny_Drivi_2020">(ČSÚ, tab. 5)</SourceLink>
        </p>
        <p>
          Změnila se i role lesa v koloběhu uhlíku. České lesy od roku 1990 přijímaly víc oxidu uhličitého,
          než vydávaly, a vyrovnávaly tím asi 6&nbsp;% emisí země. V letech 2018 až 2021 se to obrátilo. Lesy
          vydávaly průměrně 8,4 milionu tun oxidu uhličitého za rok. Hodnota pochází z modelu, který
          vychází z evidence těžby. Oficiální inventura dospěla k podobnému číslu, 9,3 milionu
          tun.{" "}
          <SourceLink id="DOI_10_1186_s13021_023_00246_w">(Cienciala a Melichar 2024)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <h3 id="evropa-sucho">Síla sucha a odumírání v Evropě</h3>
        <p>
          Odumírání lesů s rostoucím suchem nepřibývá rovnoměrně. Do určité meze se riziko mění málo, za ní prudce stoupá. Zjistila to práce, která na družicových snímcích z let 1987 až 2016
          sledovala všechny evropské lesy, nejen smrkové. Sucho popisuje vodní bilancí: srážkami od března
          do července, od nichž se odečte možný výpar. Zlom přišel, když byla bilance 1,6 směrodatné
          odchylky pod místním průměrem. Směrodatná odchylka udává, jak moc se roky v daném místě běžně
          liší.{" "}
          <SourceLink id={senf}>(Senf a kol. 2020)</SourceLink>
        </p>
        <Figure
          id="graf-evropa"
          file="evropa"
          height={304}
          alt="Pravděpodobnost, že v daném místě Evropy odumře víc lesa než obvykle, je 43 % (33 až 56) při vodní bilanci jednu odchylku pod průměrem, 56 % (45 až 68) při dvou a 92 % (84 až 98) při třech odchylkách."
        >
          Svislá osa udává pravděpodobnost, že ve čtverci půl krát půl zeměpisného stupně odumře víc lesa,
          než odpovídá dlouhodobému vývoji. Prázdné body jsou odhad modelu, úsečky jeho 95% rozmezí. Názvy
          mírné, silné a krajní sucho jsme přidali pro snazší čtení. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={senf}>(Senf a kol. 2020, text k obr. 1)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Krajní sucho tedy téměř jistě přinese víc mrtvých stromů než obvykle. Rozdíly mezi místy a roky ale sucho vysvětlilo jen asi z 6&nbsp;%. Do úbytku lesa totiž patří i běžná těžba a škody po větru.
          Snímky nerozlišují příčinu smrti, takže část úbytku připadá i na požáry ve Středomoří. Práce
          navíc končí rokem 2016, ještě před hlavní středoevropskou kalamitou.{" "}
          <SourceLink id={senf}>(Senf a kol. 2020)</SourceLink>
        </p>

        <h3 id="nemecko-svedsko">Německo a Švédsko</h3>
        <p>
          Stejná suchá léta zasáhla německé jehličnany téměř dvakrát víc než německé lesy jako celek. Od
          ledna 2018 do dubna 2021 zmizely koruny na 4,9&nbsp;% plochy všech lesů a téměř na 9&nbsp;% plochy
          jehličnatých. V okrese Harz přišel les o 28&nbsp;% plochy. Do součtu patří i odtěžené souše
          a běžná těžba.{" "}
          <SourceLink id="DOI_10_3390_rs14030562">(Thonfeld a kol. 2022)</SourceLink>
        </p>
        <p>
          Švédsko nabízí srovnání, které jinde chybí: dvě kalamity ve stejných lesích s různým spouštěčem.
          Po vichřici Gudrun v roce 2005 zahubil kůrovec na jihu země 3,2 milionu metrů krychlových smrku.
          Po suchu roku 2018 to bylo do roku 2022 desetkrát tolik. Lišilo se i rozmístění. Víc než jedno ohnisko na hektar mělo po suchu 43&nbsp;% sledovaných míst, po vichřici jen 4&nbsp;%. Kalamita po suchu tak neměla jedno jasné centrum, odkud by se šířila.{" "}
          <SourceLink id="DOI_10_1016_j_foreco_2023_121255">(Kärvemo a kol. 2023)</SourceLink>
        </p>

        <h3 id="kalifornie">Borovice v Kalifornii</h3>
        <p>
          Spojení sucha, tepla a kůrovce není zvláštností smrku. V kalifornském pohoří Sierra Nevada
          způsobilo sucho let 2012 až 2015 hromadné odumírání borovice těžké, kterou napadá jiný druh
          kůrovce. Vědci v modelu ponechali stejné sucho a změnili jen teplotu. Ve skutečném, teplejším
          klimatu zahubil kůrovec o 29,9&nbsp;% víc borovic než při teplotách z let 1895 až 1945. Hlavním důvodem bylo, že brouci stihli za sezonu víc pokolení. Menší díl přidalo jejich lepší přežívání v zimě. Pro smrk obdobný výpočet
          chybí a kalifornské procento na něj přenést nelze.{" "}
          <SourceLink id="DOI_10_1111_gcb_15927">(Robbins a kol. 2022)</SourceLink>
        </p>

        <h3 id="srovnani">Srovnání studií</h3>
        <p>
          Studie vymezují sucho i následek různě. Tabulka proto uvádí vedle výsledku také to, co přesně
          autoři měřili a s čím to srovnali.
        </p>
        <StudyTable />
        <p>
          Práce, které mají s čím srovnávat, se shodují ve směru: při silnějším nebo teplejším suchu odumírá víc stromů. Nezávislost
          důkazů je jen částečná. Česká a evropská práce mají společného autora a obě vycházejí ze stejného
          typu družicových snímků. Rakouské záznamy, švédské součty a kalifornský model stojí na vlastních
          datech.
        </p>

        <h2 id="ochrana">Co ztráty zmenšuje</h2>
        <h3 id="smiseny-les">Smíšený les</h3>
        <p>
          Nejlépe doloženou ochranou je les, v němž smrk neroste sám. V německém Durynsku stojí od roku 2004
          pokusná výsadba, kde na jednom místě rostou plochy čistého smrku i směsi s bukem, dubem
          a douglaskou. Od roku 2019 ji zasáhla skutečná kůrovcová kalamita. Vědci každý rok spočítali
          odumřelé smrky ze snímků pořízených z výšky.{" "}
          <SourceLink id={jactel}>(Jactel a kol. 2025)</SourceLink>
        </p>
        <p>
          Kdyby pomáhalo jen to, že je v lese méně smrků, klesala by úmrtnost stejně rychle jako jejich
          podíl. V porostu z poloviny smrkovém by odumřela polovina toho, co v čisté smrčině. Toto
          očekávání ukazují v grafu prázdné sloupce.
        </p>
        <Figure
          id="graf-smiseny-les"
          file="smiseny-les"
          height={310}
          alt="V čisté smrčině odumřelo za pět let 29,2 % smrků. Ve směsi dvou druhů 5,4 % proti očekávaným 14,6, ve směsi tří druhů 0,8 % proti 9,6 a ve směsi čtyř druhů 1,1 % proti 7,3 %."
        >
          Plné sloupce jsou napočítaná úmrtnost smrků za léta 2019–2023, prázdné hodnota, která by odpovídala
          pouhému poklesu podílu smrku. Čistou smrčinu zastupují jen dvě dílčí plochy, směsi pětadvacet.
          Rozmezí autoři u podílů neuvádějí. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={jactel}>(Jactel a kol. 2025)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Směsi dopadly mnohem lépe, než by odpovídalo jejich složení. Podle autorů jiné stromy smrk zakryjí a brouk ho hůř najde. Výsledek pochází z jednoho místa a z mladých stromů. Část ploch
          navíc lesníci během kalamity prořezali, takže se neliší jen počtem druhů. Stejným směrem
          však ukazují i dospělé porosty v Beskydech, kde se riziko rozpadu zvyšovalo s podílem smrku
          a příměs čtvrtiny jiných dřevin už porost znatelně stabilizovala.{" "}
          <SourceLink id={jactel}>(Jactel a kol. 2025)</SourceLink>{" "}
          <SourceLink id="DOI_10_2478_forj_2020_0017">(Roessiger a kol. 2020)</SourceLink>
        </p>

        <h3 id="tezba-napadenych">Těžba napadených stromů</h3>
        <p>
          Nejběžnější obranou je napadený strom najít, pokácet a odvézt dřív, než z něj vylétnou mladí
          brouci. Účinek na počet brouků je změřený, menší a méně jednoznačný, než by se zdálo. Ve švédském
          pokusu ubylo po zimním odvozu napadených kmenů průměrně 29&nbsp;% kůrovců. Zároveň zmizelo 49&nbsp;% much,
          jejichž larvy se kůrovcem živí. Část brouků totiž zimuje v půdě, zatímco jejich nepřátelé zůstávají
          pod kůrou odváženého kmene.{" "}
          <SourceLink id="DOI_10_1016_j_foreco_2023_121665">(Weslien a kol. 2024)</SourceLink>
        </p>
        <p>
          Jestli se tím zachrání i stromy v celé krajině, nelze z podobných pokusů určit. Na Slovensku
          mizelo v letech 2000 až 2017 ročně 1,8&nbsp;% smrčin v hospodářských lesích a jen 0,6&nbsp;% v přísných
          rezervacích bez zásahu. V pásmu dvou kilometrů kolem rezervací to bylo 2,2&nbsp;%. Rozdíl nedokazuje,
          že těžba škodí. Rezervace leží průměrně o dvě stě metrů výš a do úbytku v hospodářských lesích se
          počítá i samotné kácení.{" "}
          <SourceLink id="DOI_10_1093_forestry_cpac045">(Potterf a kol. 2023)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v čase</h2>
        <p>
          Napadeného dřeva od poloviny 20. století přibylo, vysvětlení je však několik najednou. Ve 34
          evropských zemích poškodil v letech 1950 až 2019 vítr, oheň, kůrovec a další vlivy průměrně 44 milionů metrů krychlových dřeva ročně. Kůrovci patřilo 17&nbsp;%. V letech 2010 až 2019 to ale bylo 23 milionů ročně a v samotném roce 2019 už 70 milionů.{" "}
          <SourceLink id="DOI_10_1111_gcb_16531">(Patacca a kol. 2023)</SourceLink>
        </p>
        <p>
          Součet všech škod zčásti roste proto, že je v lesích víc dřeva. Jeho zásoba se od poloviny minulého století zvětšila o více než polovinu, takže vítr i brouci mají co poškodit. Po vydělení touto zásobou se roční podíl poškozeného dřeva zvedl jen mírně, z 0,23 na 0,27&nbsp;%. Samotný kůrovec rostl rychleji a jeho podíl na škodách se za posledních dvacet let zdvojnásobil. Svůj díl má i evidence. Úplných je jen
          22&nbsp;% národních záznamů a mezery autoři doplňovali odhadem.{" "}
          <SourceLink id="DOI_10_1111_gcb_16531">(Patacca a kol. 2023)</SourceLink>
        </p>
        <p>
          České lesy tuto úvahu potvrzují jen zčásti. Smrku v nich od roku 2000 ubývá, z 54 na 49&nbsp;% plochy v roce 2020, a přesto byla poslední kalamita podle{" "}
          <a href="#graf-kalamity">grafu starších kalamit</a> za rok téměř pětkrát větší než předchozí. Množstvím smrku
          se skok po roce 2015 vysvětlit nedá. V srážkách za celý rok se dlouhodobá změna neprojevila,
          teplota ale od osmdesátých let stoupá.{" "}
          <SourceLink id={brazdil}>(Brázdil a kol. 2022)</SourceLink>{" "}
          Po roce 2020 pak objem klesal až k obvyklé hodnotě. Kalamita má podobu jednotlivých velkých vln
          a z jedné vlny nelze spočítat, jak rychle jich přibývá.{" "}
          <SourceLink id="DATA_CSU_Lesnictvi_2025_T211">(ČSÚ, tab. 2.11)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          O lýkožroutu smrkovém existují stovky prací, spojení se změnou klimatu ale zkoumá jen zlomek.
          Systematická rešerše v databázi Scopus našla do listopadu 2020 celkem 987 studií. Změnu klimatu
          zmínilo 88 z nich a pro 52 byla podstatnou součástí. Autoři upozornili, že téměř chybějí pokusy,
          které by ověřily, zda obvyklá obrana proti kůrovci funguje i v teplejším klimatu. Společné číslo
          o síle vlivu sucha přehled nevypočítal, protože studie měří různé věci.{" "}
          <SourceLink id="DOI_10_1016_j_foreco_2021_119599">(Hlásny a kol. 2021)</SourceLink>
        </p>
        <p>
          Nejblíž souhrnnému výsledku je rozbor sedmnácti časových záznamů z osmi evropských zemí.
          Kůrovcových ztrát přibývalo po teplých létech a po vichřicích. Počasí celkem vysvětlilo asi třetinu
          jejich kolísání. Málo deště v témže létě samo průkazný vliv nemělo, suché léto o rok dřív však ztráty zvyšovalo. Stejné zpoždění je vidět ve Štýrsku i v českém grafu. Údaje o počasí v této práci končí rokem 2011, takže poslední víceleté sucho neobsahují.{" "}
          <SourceLink id="DOI_10_1111_ecog_02769">(Marini a kol. 2017)</SourceLink>
        </p>
        <p>
          Rozpor se tedy týká toho, zda kalamitu spouští sucho samo, nebo jen spolu s teplem a polomy.
          Rozhodlo by srovnání mnoha krajin se stejnou evidencí, kde jen některé zasáhla vichřice. Česká
          krajina bez polomu a švédské srovnání ukazují, že silné sucho vichřici nahradit může. Jak často
          se to stane, z nich určit nelze.
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <h3 id="puda-2018-2022">Půda v letech 2018–2022</h3>
        <p>
          Oteplení suchou půdu těchto let podstatně zesílilo. Zjistila to studie, která vzala skutečné
          proudění vzduchu z let 2018 až 2022 a spočítala stejné počasí v různě teplém světě. Tlakové výše
          a níže zůstaly na svých místech, změnila se teplota vzduchu a oceánů. Jeden výpočet odpovídal
          klimatu před průmyslovou érou, druhý dnešku a další světu teplejšímu o 2, 3 a 4 °C. Podrobný model
          půdy potom určil, kolik vody by v zemi zůstalo. Každý případ autoři spočítali pětkrát.{" "}
          <SourceLink id="DOI_10_1029_2025EF007547">(Kettaren a kol. 2026)</SourceLink>
        </p>
        <p>
          Autoři zveřejnili výsledky v podrobné mapě, takže jsme z nich mohli vybrat území Česka. Počítali
          jsme letní vodu v horních dvou metrech půdy, kde stromy koření, a srovnávali ji s průměrem let
          1980 až 2017. Panel A grafu ukazuje Česko, panel B rozlohu sucha v celé zkoumané části
          Evropy.
        </p>
        <Figure
          id="graf-oteplovani"
          file="vliv-oteplovani"
          height={450}
          ownCalculation
          alt="Horní část, Česko: v létě by proti průměru chybělo 15 mm vody v klimatu bez oteplení (rozmezí 11 až 17), 28 mm v dnešním (23 až 34) a 52 mm ve světě teplejším o 3 °C (48 až 57). Dolní část, Evropa: půdní sucho by zasáhlo 0,29 milionu km² bez oteplení, 0,63 v dnešním klimatu a 1,49 při oteplení o 3 °C."
        >
          Sloupec je průměr pěti výpočtů pro roky 2018–2022, úsečka spojuje nejnižší a nejvyšší z nich.
          Všechny sloupce jsou výsledky modelu. Počet odumřelých smrků v jednotlivých klimatech studie ani my
          nevyčíslujeme. Výpočet pro Česko a graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={kettaren}>(Kettaren a kol. 2026, data na Zenodo)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Sušší než obvykle by půda byla i bez oteplení, protože proudění vzduchu přinášelo suché počasí.
          V Česku by chybělo asi 15 mm vody. V dnešním klimatu chybělo 28 mm, takže zhruba polovina
          schodku připadá na oteplení. V celé zkoumané části Evropy oteplení rozlohu sucha více než
          zdvojnásobilo. Rozdíl mezi předprůmyslovým a dnešním světem je z velké většiny dílem člověka,
          samotná studie však jednotlivé příčiny oteplení nerozlišuje.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={kettaren}>(Kettaren a kol. 2026, data)</SourceLink>
        </p>
        <p>
          Jiná metoda dává stejný směr a širší nejistotu. Pro suché léto 2022 v západní a střední Evropě
          vědci zjišťovali, kolikrát lidský vliv zvýšil pravděpodobnost tak suché půdy v dosahu kořenů.
          Vyšlo asi třikrát, ovšem s rozmezím od poloviny do šestnáctinásobku. Samotné výsledky modelů tedy
          nevylučují ani nulový vliv. V úhrnu srážek se změna neukázala. Půdu vysušovalo hlavně
          teplo.{" "}
          <SourceLink id="DOI_10_5194_esd_15_131_2024">(Schumacher a kol. 2024)</SourceLink>
        </p>

        <h3 id="konec-retezce">Chybějící krok ke smrkům</h3>
        <p>
          Doložená cesta od oteplení končí u suché půdy. Víme, že půda byla kvůli oteplení sušší, a z pokusů
          víme, že suchý smrk kůrovce hůř odráží. Teplo navíc urychlilo vývoj brouků, což schodek vody
          vůbec nezachycuje. Polovinu českého schodku přesto nelze prohlásit za polovinu mrtvých smrků.
          Odumírání roste skokem, až když sucho překročí určitou mez, a podíl oteplování na něm tak může být
          větší i menší než podíl na suchu.
        </p>
        <p>
          K vyčíslení by stačilo spustit model lesa a kůrovce dvakrát, jednou s počasím let 2015 až 2021
          a jednou s počasím očištěným o oteplení. Obě součásti už existují, studii, která by je pro evropský
          smrk spojila, jsme ale nenašli. Nejblíž je zmíněný výpočet pro kalifornské borovice, i ten však
          srovnává dvě různá období a lidský podíl neurčuje.
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          Následující projekce závisejí na tom, kolik skleníkových plynů lidstvo vypustí. Střední emise
          označují scénář RCP4.5, velmi vysoké RCP8.5 a nízké RCP2.6. Graf spojuje dvě studie. Panel
          A ukazuje, jak často v české krajině nastane sucho schopné spustit kalamitu, panel B plochu lesa,
          kterou kůrovec poškodí v celé Evropě.
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={480}
          alt="Horní část: mez suchosti vzduchu nepřekročil v letech 1961–1990 žádný rok. V letech 2021–2050 ji překročí 24 % roků při středních a 18 % při velmi vysokých emisích, v letech 2071–2100 19 % (0 až 47) a 46 % (17 až 83). Dolní část: kůrovec poškozoval v letech 1986–2020 32 tisíc hektarů ročně, na konci století to má být 34 tisíc při nízkých, 41 tisíc při středních a 59 tisíc při velmi vysokých emisích."
        >
          Plné značky jsou minulost z měření, prázdné projekce. V panelu A spojují úsečky nejnižší a nejvyšší
          ze 14 klimatických modelů. V panelu B jde o rozmezí, které u hodnot uvedli autoři a jehož význam
          v textu blíže nevysvětlili. Nejistotu mezi modely zřejmě nezahrnuje celou. Graf sestavila
          Klimatologie.eu podle <SourceLink id={das}>(Das a kol. 2025, obr. 4)</SourceLink>{" "}
          <SourceLink id={gruenig}>(Grünig a kol. 2026)</SourceLink>, licence CC BY 4.0.
        </Figure>

        <h3 id="vyhled-cesko">Česká krajina</h3>
        <p>
          Roky s nebezpečně suchým začátkem léta se v české krajině změnily z neznámé věci na běžnou. V letech
          1961 až 1990 mez nepřekročil ani jeden. Do poloviny století ji má překročit zhruba každý čtvrtý až
          šestý rok a na výši emisí v té době skoro nezáleží. Rozdíl se otevře až ke konci století: při
          středních emisích zůstane u pětiny roků, při velmi vysokých jich bude téměř polovina. Jednotlivé
          klimatické modely se přitom velmi rozcházejí.{" "}
          <SourceLink id={das}>(Das a kol. 2025, obr. 4)</SourceLink>
        </p>
        <p>
          Pro samotné smrky z toho v modelu vychází téměř úplný konec. Do roku 2100 by krajina ztratila
          92&nbsp;% původní zásoby smrku (89 až 96&nbsp;%), pokud může kalamitu spustit sucho i vítr. Nahradil by ho
          hlavně buk a borovice. Na emisích výsledek téměř nezávisí, protože smrk dojde už při středních.
          Bez sucha jako spouštěče by úbytek činil 43&nbsp;% (10 až 72&nbsp;%).{" "}
          <SourceLink id={das}>(Das a kol. 2025)</SourceLink>
        </p>
        <p>
          Výpočet předpokládá, že lesníci budou hospodařit jako posledních třicet let a polomy nebudou
          odvážet. Dřívější přechod ke smíšeným porostům by ztrátu mohl zmenšit, o kolik, studie neřešila.
          Jde navíc o jednu nízko položenou krajinu s velkým podílem smrku. Pro horské smrčiny výsledek
          neplatí.{" "}
          <SourceLink id={das}>(Das a kol. 2025, popis simulací)</SourceLink>{" "}
          Jak se v Česku mění půdní sucho jako takové, rozebírá článek{" "}
          <Link href="/projekce/sucho-a-pudni-vlhkost/#cesko">Sucho a půdní vlhkost</Link>.
        </p>

        <h3 id="vyhled-evropa">Evropa</h3>
        <p>
          V celé Evropě naopak na emisích záleží hodně. V letech 1986 až 2020 poškozoval kůrovec průměrně
          32 tisíc hektarů ročně. Při nízkých emisích by se na konci století držel na podobné hodnotě, při
          velmi vysokých by se plocha zvětšila téměř na dvojnásobek. V nejbližších desetiletích ale přibude
          i při nízkých emisích, v letech 2021 až 2040 na 46 tisíc hektarů ročně.{" "}
          <SourceLink id={gruenig}>(Grünig a kol. 2026)</SourceLink>
        </p>
        <p>
          Evropský a český výsledek si neodporují. V nízko položené krajině smrk dojde brzy, a potom už je jedno, jak suché roky přijdou. V celé Evropě ho i na konci století zbývá dost na to, aby další oteplení kůrovci pomáhalo. Stejná brzda ale podle autorů při mírném oteplení působí i v evropském součtu. Také tato studie
          počítá s dosavadním způsobem hospodaření a s nezměněným větrem. Záměrná výměna smrku za jiné
          dřeviny by budoucí ztráty zmenšila, v projekci však zahrnutá není.{" "}
          <SourceLink id={gruenig}>(Grünig a kol. 2026)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Nejpevnější částí odpovědi je velikost české kalamity, protože se na ní shodují dva soubory výkazů i snímky z družic. Slabší je určení příčin. Sucho, teplo a množství brouků rostly společně a z českých
          dat je nelze oddělit. Pokusy, které to dokážou, měly nejvýš desítky stromů. Podíl oteplování je
          vyčíslený pro vodu v půdě, a to jedním klimatickým a jedním půdním modelem.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Záznam odumřelých stromů</h3>
          <p>
            Těžba je náhradní měřítko. Souše ponechané v lese v ní chybějí, zatímco lapáky v ní jsou.
            Výkazy ČSÚ a hlášení Lesní ochranné služby se v roce 2020 lišily o 11 milionů metrů krychlových.
            Část rozdílu vzniká tím, že hlášení nepokrývají všechny lesy a sledují jen smrkového kůrovce.
            Průběh v čase mají oba záznamy shodný, proto se závěr o výjimečnosti let 2018 až 2021 nemění.{" "}
            <SourceLink id={felling}>(ČSÚ)</SourceLink>{" "}
            <SourceLink id={forestProtection}>(Lesní ochranná služba)</SourceLink>
          </p>
          <p>
            Podíl zasažené plochy smrku závisí na družicové mapě. Její přesnost byla podle roku a kontroly
            72 až 81&nbsp;%. Autoři mapu porovnali s evidencí těžby, kterou zároveň použili při výpočtu. Obě
            čísla tak nejsou zcela nezávislá.{" "}
            <SourceLink id={washaya}>(Washaya a kol. 2024)</SourceLink>
          </p>
          <h3>Vztah sucha a kůrovce</h3>
          <p>
            Srovnání ročních hodnot v grafu počasí a těžby příčinu nedokazuje. Roční srážky neříkají, kdy
            pršelo, a celostátní průměr zakrývá rozdíly mezi regiony. Rakouská studie porostů navíc
            nezjišťovala napadení prohlídkou, ale odvodila je ze záznamů o těžbě. Úsudek o příčině proto
            stojí hlavně na pokusech se střechami, kde se obě skupiny stromů lišily jen přísunem vody.{" "}
            <SourceLink id={austria}>(Netherer a kol. 2019)</SourceLink>{" "}
            <SourceLink id="DOI_10_1111_nph_13166">(Netherer a kol. 2015)</SourceLink>
          </p>
          <p>
            Vliv složení lesa podpírá pokus se dvěma čistě smrkovými plochami. Kdyby jedna z nich byla
            zasažena náhodou víc, rozdíl by vyšel přehnaný. Směr potvrzují i jiné porosty, přesnou velikost
            účinku ale nelze zobecnit.{" "}
            <SourceLink id={jactel}>(Jactel a kol. 2025)</SourceLink>
          </p>
          <h3>Podíl oteplování</h3>
          <p>
            Výpočet s předepsaným prouděním vzduchu dobře odděluje vliv teploty. Neodpovídá však na to, zda
            se s oteplením nemění i samo proudění a s ním počet dlouhých suchých období. Úsečky v grafu
            ukazují rozptyl pěti běhů téhož modelu. Rozdíly mezi různými modely by byly větší. Český průměr
            jsme počítali z 624 bodů mapy uvnitř zjednodušené státní hranice, na výsledek v celých
            milimetrech má její přesný tvar malý vliv. Model nezná české smrčiny, popisuje běžný porost
            v každém bodě.{" "}
            <SourceLink id={kettaren}>(Kettaren a kol. 2026, data)</SourceLink>
          </p>
          <h3>Projekce</h3>
          <p>
            Česká projekce převzala mez suchosti vzduchu z jediné kalamity v jediné krajině. Autoři ji
            označili za nejcitlivější vstup celého výpočtu, takže malý posun by změnil počet nebezpečných
            roků i ztrátu smrku. Zásobu smrku do roku 2100 navíc počítali se třemi klimatickými modely, kdežto
            počet suchých roků se čtrnácti. Evropská projekce umožňuje kůrovci napadat jen smrky vyšší než
            deset metrů. Případné přizpůsobení stromů ani změny v hospodaření nezahrnuje.{" "}
            <SourceLink id={das}>(Das a kol. 2025)</SourceLink>{" "}
            <SourceLink id={gruenig}>(Grünig a kol. 2026)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V roce 2020 se v Česku vytěžilo 26,2 milionu metrů krychlových dřeva napadeného hmyzem, hlavně
            smrku s kůrovcem. Průměr let 2000 až 2014 byl 1,2 milionu za rok. Za roky 2016 až 2022 zasáhlo
            odumírání asi 17&nbsp;% plochy smrku a žádná starší česká kalamita se jí nevyrovnala. Do roku 2025
            těžba klesla zpátky k obvyklé hodnotě.{" "}
            <SourceLink id={felling}>(ČSÚ)</SourceLink>{" "}
            <SourceLink id={washaya}>(Washaya a kol. 2024)</SourceLink>
          </p>
          <p>
            Sucho smrk oslabí, takže hůř odráží kůrovce, a teplo brouky rychleji množí. V rakouských
            porostech s velkým letním nedostatkem vody se kůrovec objevil čtyřikrát častěji než tam, kde
            vody chybělo málo. Podobné vlny prošly Německem a Švédskem. Jeden suchý rok ale kalamitu spustit
            nemusí a na trvale suchých místech bylo napadení dokonce vzácnější. V evropských záznamech se sucho projevilo až s ročním zpožděním.{" "}
            <SourceLink id={austria}>(Netherer a kol. 2019)</SourceLink>{" "}
            <SourceLink id="DOI_10_1111_ecog_02769">(Marini a kol. 2017)</SourceLink>
          </p>
          <p>
            O velikosti ztrát rozhoduje podoba lesa. Nejohroženější jsou staré, husté porosty, v nichž roste
            jen smrk, zvlášť v nižších polohách. V německém pokusu odumřelo za pět let 29&nbsp;% smrků v čisté
            smrčině a 5&nbsp;% i méně ve směsích. Odvoz napadených stromů kůrovce ubírá, jeho účinek v celé krajině
            však spolehlivě změřený není.{" "}
            <SourceLink id={jactel}>(Jactel a kol. 2025)</SourceLink>
          </p>
          <p>
            Zhruba polovina vody, která v české půdě v letních měsících let 2018 až 2022 chyběla, připadá podle modelu na
            oteplení. Kolik smrků by bez něj přežilo, zůstává otevřené. Studii, která by tutéž kalamitu spočítala v klimatu bez oteplení, jsme nenašli. Česká projekce ukazuje, že v nízko položené krajině smrk do
            konce století téměř zmizí už při středních emisích, pokud se hospodaření nezmění. V Evropě jako
            celku rozhodnou o budoucích ztrátách emise a to, jaké stromy lidé vysadí.{" "}
            <SourceLink id={kettaren}>(Kettaren a kol. 2026, data)</SourceLink>{" "}
            <SourceLink id={das}>(Das a kol. 2025)</SourceLink>{" "}
            <SourceLink id={gruenig}>(Grünig a kol. 2026)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
