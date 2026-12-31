import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/vytapeni-a-chlazeni-domu";
const gas = "DATA_Eurostat_NRG_CB_GASM";
const degreeDays = "DATA_Eurostat_NRG_CHDD";
const households = "DATA_Eurostat_NRG_D_HHQ";
const stations = "WEB_Cesky_hydrometeorologicky_us_Index_of_meteorology_climate_historical_csv_13ecfbd3";
const energo = "DOC_CSU_ENERGO_2021";
const wenz = "DOI_10_1073_pnas_1704339114";
const ruhnau = "DOI_10_1038_s41560_023_01260_5";
const christidis = "DOI_10_1002_asl_1062";
const randazzo = "DOI_10_1016_j_econmod_2020_05_001";
const davis = "DOI_10_1073_pnas_1423558112";
const colelli = "DOI_10_1038_s41598_023_31469_z";
const filahi = "DOI_10_1038_s41598_025_96174_5";
const poland = "DOI_10_3390_en13184625";
const england = "DOI_10_1016_j_eneco_2022_106435";
const tink = "DOI_10_1016_j_buildenv_2018_05_062";
const lublin = "DOI_10_3390_app142411505";
const shades = "DOI_10_2172_1785962";
const review = "DOI_10_3390_en15010354";
const larsen = "DOI_10_1016_j_enbuild_2020_110397";
const ownData = "DATA_Dusledky_Vytapeni_Chlazeni_2026";

function Figure({ id, file, height, alt, children }: {
  id: string;
  file: string;
  height: number;
  alt: string;
  children: ReactNode;
}) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children}{" "}
        Graf sestavila Klimatologie.eu, licence CC BY 4.0.{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data s původem hodnot (JSON)</a>
        {" · "}<a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout vlastní výpočty (JSON)</a>
        {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtů (Python)</a>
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
            <a href="#dva-unory">Únor 2024 a únor 2025</a>
            <ul>
              <li><a href="#teplota-a-plyn">Teplota a plyn</a></li>
              <li><a href="#evidence">Co počítá statistika plynu</a></li>
              <li><a href="#denostupen">Denostupeň</a></li>
              <li><a href="#vypocet">Výpočet z tabulek Eurostatu</a></li>
            </ul>
          </li>
          <li>
            <a href="#cely-rok">České domácnosti za celý rok</a>
            <ul>
              <li><a href="#energie-domacnosti">Vytápění a chlazení</a></li>
              <li><a href="#klimatizace">Klimatizace v bytech</a></li>
            </ul>
          </li>
          <li><a href="#cesta">Jak počasí určuje spotřebu</a></li>
          <li>
            <a href="#lide">Zima a horko v bytě</a>
            <ul>
              <li><a href="#nevytopene-byty">Nevytopené byty</a></li>
              <li><a href="#prehrate-byty">Přehřáté byty</a></li>
              <li><a href="#spicky">Mrazivé dny a elektrická síť</a></li>
            </ul>
          </li>
          <li>
            <a href="#evropa-a-svet">Evropa a svět</a>
            <ul>
              <li><a href="#sever-a-jih">Sever a jih Evropy</a></li>
              <li><a href="#prijem">Teplo, příjem a klimatizace</a></li>
              <li><a href="#srovnani">Srovnání studií</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Co spotřebu zmenšuje</a>
            <ul>
              <li><a href="#zatepleni">Zateplení</a></li>
              <li><a href="#nastavena-teplota">Nastavená teplota</a></li>
              <li><a href="#stineni">Stínění a noční větrání</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Vývoj v čase</a></li>
          <li><a href="#prehledove-studie">Přehledové studie</a></li>
          <li>
            <a href="#podil-oteplovani">Podíl oteplování</a>
            <ul>
              <li><a href="#bez-vlivu-cloveka">Česko bez vlivu člověka</a></li>
              <li><a href="#krok-ke-spotrebe">Krok ke spotřebě</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyhled">Výhled do konce století</a>
            <ul>
              <li><a href="#vyhled-denostupne">Chlad a horko v Česku</a></li>
              <li><a href="#vyhled-spotreba">Spotřeba energie</a></li>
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
          <caption>Teplota a spotřeba energie v šesti výpočtech</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Jak je vymezené počasí</th>
              <th scope="col">Sledovaný následek</th>
              <th scope="col">S čím se srovnává</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Zdroj</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Česko, 5/2023–12/2025</th>
              <td>vytápěcí denostupně za měsíc, hranice 15&nbsp;°C</td>
              <td>plyn v domácnostech a službách</td>
              <td>měsíce s různým chladem</td>
              <td>6,2 milionu kWh na denostupeň (5,9–6,5)</td>
              <td><SourceLink id={ownData}>vlastní výpočet</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Německo, 2018–2022</th>
              <td>denní teplota vyhlazená za několik dní</td>
              <td>plyn u malých odběratelů</td>
              <td>spotřeba očekávaná při stejném počasí</td>
              <td>v listopadu 2022 o 21&nbsp;% méně</td>
              <td><SourceLink id={ruhnau}>Ruhnau a kol. 2023</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">35 evropských zemí, 2006–2012</th>
              <td>nejvyšší denní teplota</td>
              <td>denní spotřeba elektřiny všech odběratelů</td>
              <td>dny s teplotou 21 až 24&nbsp;°C</td>
              <td>nejnižší kolem 22&nbsp;°C, na obě strany roste</td>
              <td><SourceLink id={wenz}>Wenz a kol. 2017</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Velká Británie, 2008–2019</th>
              <td>teplota s vlivem člověka a bez něj, 11 modelů</td>
              <td>plyn a elektřina průměrné domácnosti</td>
              <td>klima bez vlivu člověka</td>
              <td>asi o 1&nbsp;400 kWh za rok méně</td>
              <td><SourceLink id={christidis}>Christidis a kol. 2021</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Osm bohatých zemí, 2011</th>
              <td>chladicí denostupně za rok</td>
              <td>výdaj domácnosti za elektřinu</td>
              <td>podobné domácnosti bez klimatizace</td>
              <td>s klimatizací o 35 až 42&nbsp;% víc</td>
              <td><SourceLink id={randazzo}>Randazzo a kol. 2020</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Mexiko, 2009–2012</th>
              <td>den s průměrem nad 32&nbsp;°C</td>
              <td>měsíční spotřeba elektřiny domácnosti</td>
              <td>den s průměrem 18 až 21&nbsp;°C</td>
              <td>každý takový den o 3,2&nbsp;% víc</td>
              <td><SourceLink id={davis}>Davis a Gertler 2015</SourceLink></td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Řádky měří různé věci, jejich čísla se proto mezi sebou neporovnávají. Rozmezí u Česka je 95%
        interval spolehlivosti sklonu přímky, u osmi zemí jde o výsledky dvou variant výpočtu. U ostatních
        řádků uvádíme jen střední hodnotu, protože rozmezí v použitých podkladech není nebo se týká jiné
        veličiny.
      </figcaption>
    </figure>
  );
}

export function HeatingCoolingArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          Únor 2024 byl v Česku nejteplejší únor nejméně od roku 1961. Domácnosti a služby za něj spotřebovaly 2,3 miliardy
          kilowatthodin plynu. O rok později přišel únor s teplotou blízkou průměru let 1991 až 2020
          a spotřeba stoupla na 3,3 miliardy. Rekordně teplý únor tedy znamenal o 29&nbsp;% méně plynu než ten
          téměř obvyklý.{" "}
          <SourceLink id={gas}>(Eurostat, plyn)</SourceLink>{" "}
          <SourceLink id={stations}>(ČHMÚ, teploty)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Teplejší zimy šetří energii na topení a horká léta ji přidávají na chlazení. V Česku má zatím
          navrch topení. V roce 2024 na něj domácnosti spotřebovaly asi dvěstěkrát víc energie než na
          chlazení. O velikosti spotřeby rozhoduje hlavně venkovní chlad, potom kvalita domu a teplota,
          kterou si lidé doma nastaví. Oteplování způsobené člověkem snížilo potřebu topit v letech 2011
          až 2020 přibližně o desetinu. Potřebu chladit zhruba zdvojnásobilo, vychází ale z malého
          základu.{" "}
          <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Nejdřív porovnáme oba únory a ukážeme, jak se z teploty dá odhadnout spotřeba. Potom přijdou na
          řadu lidé, kteří mají doma zimu nebo horko, další země a opatření, jejichž účinek někdo změřil.
          Výklad uzavírá podíl oteplování a výhled do konce století.
        </p>

        <Contents />

        <h2 id="dva-unory">Únor 2024 a únor 2025</h2>
        <h3 id="teplota-a-plyn">Teplota a plyn</h3>
        <p>
          Mezi dvěma po sobě jdoucími únory byl velký teplotní rozdíl. Na třinácti stanicích Českého
          hydrometeorologického ústavu (ČHMÚ) vyšel průměr února 2024 na 6,4&nbsp;°C, zatímco únor 2025 měl
          −0,4&nbsp;°C. Průměr let 1991 až 2020 je 0,4&nbsp;°C. Druhý nejteplejší únor od roku 1961 připadl na
          rok 2020 a byl skoro o dva stupně chladnější než ten rekordní.{" "}
          <SourceLink id={stations}>(ČHMÚ, denní teploty)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          Jak stanice teplotu vzduchu měří, popisuje{" "}
          <Link href="/pozorovani/gmst/#mereni-vzduchu">článek o globální teplotě</Link>.
        </p>
        <p>
          Následující graf ukazuje, kolik plynu se v obou únorech spotřebovalo. Třetí, čárkovaný sloupec
          přidává odhad pro obvyklý únor. Říká, kolik plynu by dnešní domy a jejich obyvatelé potřebovali,
          kdyby únor odpovídal průměru let 1991 až 2020.
        </p>
        <Figure
          id="graf-unor"
          file="unor"
          height={330}
          alt="Tři sloupce. V únoru 2024 se při 6,4 °C spotřebovalo 2,3 miliardy kWh plynu, v únoru 2025 při −0,4 °C 3,3 miliardy. Pro obvyklý únor s teplotou 0,4 °C vychází odhad 3,2 miliardy, rozpětí 2,9 až 3,5."
        >
          Výška sloupců udává plyn spotřebovaný v domácnostech a službách za celý únor v miliardách
          kilowatthodin. Plné sloupce jsou vykázaná spotřeba. Čárkovaný sloupec je náš odhad a svislá
          úsečka ukazuje rozmezí, do něhož by se skutečnost při takovém počasí vešla asi v 95 případech ze
          sta. Pod sloupci je průměrná teplota. Data: Eurostat{" "}
          <SourceLink id={gas}>(plyn)</SourceLink>{" "}<SourceLink id={degreeDays}>(denostupně)</SourceLink>,
          ČHMÚ <SourceLink id={stations}>(teploty)</SourceLink>.
        </Figure>
        <p>
          Únor 2025 skončil těsně nad odhadem pro obvyklý únor, takže neobvyklý byl hlavně rok 2024. Část
          rozdílu mohl teoreticky způsobit růst počtu odběratelů nebo levnější plyn. Aby bylo jasné, kolik
          připadá na počasí, potřebujeme víc měsíců než dva a míru chladu, která se dá se spotřebou
          porovnat.
        </p>

        <h3 id="evidence">Co počítá statistika plynu</h3>
        <p>
          Údaj o plynu vzniká u dodavatelů a provozovatelů sítě. Česko ho každý měsíc předává evropskému
          statistickému úřadu Eurostat. Řádek, který používáme, sčítá všechny malé i větší odběratele mimo
          průmysl, dopravu a výrobu elektřiny. Patří do něj domácnosti, úřady, školy, obchody a také
          zemědělství. Samotné domácnosti měsíční tabulka neodděluje a řádek je pro Česko vyplněný teprve od
          května 2023.{" "}
          <SourceLink id={gas}>(Eurostat, plyn)</SourceLink>
        </p>
        <p>
          Plyn navíc zachycuje jen část českého topení. Hlavním zdrojem tepla byl v roce 2021 pro 38&nbsp;%
          domácností a stejně velký podíl odebíral teplo z tepláren. Zbytek topil dřevem, uhlím nebo
          elektřinou. Palivo tepláren je ve statistice zapsané jinde. Měsíční
          údaj proto slouží jako dobře měřený vzorek toho, jak vytápění reaguje na počasí.{" "}
          <SourceLink id="DOC_CSU_ENERGO_Prezentace_2022">(ČSÚ, výsledky šetření ENERGO)</SourceLink>
        </p>

        <h3 id="denostupen">Denostupeň</h3>
        <p>
          Potřebu topit vyjadřuje jediné číslo, které spojuje délku chladného počasí s jeho silou. Říká se
          mu vytápěcí denostupně. Ke každému dni s průměrnou teplotou nejvýš 15&nbsp;°C se zapíše rozdíl mezi
          18&nbsp;°C a venkovní teplotou. Den s nulou tak přispěje osmnácti a den teplejší než 15&nbsp;°C ničím. Součet za měsíc nebo rok pak odpovídá tomu, kolik tepla domy ztratily.{" "}
          <SourceLink id={degreeDays}>(Eurostat, metodika denostupňů)</SourceLink>
        </p>
        <p>
          Podobně se počítá potřeba chladit. Chladicí denostupně vznikají ve dnech, kdy celodenní průměr
          včetně noci dosáhne aspoň 24&nbsp;°C, a každý takový den přispěje rozdílem mezi svým průměrem
          a 21&nbsp;°C. V Česku je takových dní málo. Zatímco vytápěcích denostupňů se za rok nasbírají asi tři
          tisíce, chladicích bývají desítky.
        </p>

        <h3 id="vypocet">Výpočet z tabulek Eurostatu</h3>
        <p>
          Denostupně vysvětlí téměř celé kolísání spotřeby plynu během roku. Je to vidět už tehdy, když obě
          veličiny položíme pod sebe. V grafu stačí porovnat výšku sloupců ve stejných měsících a najít oba
          únory.
        </p>
        <Figure
          id="graf-mesice"
          file="mesice"
          height={430}
          alt="Dva sloupcové grafy pod sebou od května 2023 do prosince 2025. Denostupně i spotřeba plynu vrcholí v prosinci a lednu, kdy dosahují přes 500 denostupňů a 3,4 až 3,8 miliardy kWh. V létě klesají denostupně téměř k nule a plyn asi na 0,3 miliardy kWh. V únoru 2024 jsou obě hodnoty nápadně nízké."
        >
          Vodorovná osa je společná a ukazuje měsíce. Modré sloupce nahoře jsou vytápěcí denostupně, tedy
          míra chladu. Červené sloupce dole jsou plyn v domácnostech a službách v miliardách kilowatthodin.
          Obě části obsahují jen úřední údaje. Data: Eurostat{" "}
          <SourceLink id={degreeDays}>(denostupně)</SourceLink>{" "}<SourceLink id={gas}>(plyn)</SourceLink>.
        </Figure>
        <p>
          Obě části grafu stoupají a klesají společně. V létě zůstává asi 0,3 miliardy kilowatthodin za
          měsíc, protože plyn dál ohřívá vodu a vaří se na něm. Všechno nad touto hladinou souvisí s chladem.
          Vztah se dá zapsat přímkou, kterou si čtenář může sám ověřit.
        </p>
        <Figure
          id="graf-primka"
          file="primka"
          height={370}
          alt="Bodový graf 32 měsíců. Vodorovně denostupně od 0 do 600, svisle plyn od 0 do 4 miliard kWh. Body leží těsně kolem stoupající přímky. Únor 2024 leží u 342 denostupňů a 2,3 miliardy kWh, únor 2025 u 510 denostupňů a 3,3 miliardy."
        >
          Každý bod je jeden měsíc od května 2023 do prosince 2025. Vodorovná osa ukazuje vytápěcí
          denostupně, svislá plyn v domácnostech a službách. Body jsou úřední záznamy, čárkovaná přímka je
          náš výpočet, který body co nejlépe proloží. Oba únory jsou červené. Data: Eurostat{" "}
          <SourceLink id={degreeDays}>(denostupně)</SourceLink>{" "}<SourceLink id={gas}>(plyn)</SourceLink>.
        </Figure>
        <p>
          Přímka říká, že každý denostupeň přidá v celém Česku asi 6,2 milionu kilowatthodin plynu. Odhad
          pro libovolný měsíc získáme tak, že jeho denostupně vynásobíme číslem 6,16 a přičteme 102, což je
          začátek přímky. Výsledek je v milionech kilowatthodin. Tabulka ukazuje výpočet pro oba únory
          a jeden letní měsíc.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="vypocet-podklad">
              <caption>Plyn v domácnostech a službách podle přímky a ve skutečnosti (miliony kWh)</caption>
              <thead>
                <tr>
                  <th scope="col">Měsíc</th>
                  <th scope="col">Denostupně</th>
                  <th scope="col">Odhad z přímky</th>
                  <th scope="col">Skutečnost</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">únor 2024</th><td>342</td><td> 2&nbsp;209</td><td>2&nbsp;338</td></tr>
                <tr><th scope="row">únor 2025</th><td>510</td><td> 3&nbsp;244</td><td>3&nbsp;288</td></tr>
                <tr><th scope="row">červenec 2025</th><td>9</td><td> 157</td><td>326</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="vypocet-podklad">
            Denostupně jsou v tabulce Eurostatu nrg_chdd_m, řádek HDD. Plyn je v tabulce nrg_cb_gasm,
            řádek FC_OTH, v terajoulech. Dělením číslem 3,6 se převede na miliony kilowatthodin.{" "}
            <SourceLink id={degreeDays}>(denostupně)</SourceLink>{" "}<SourceLink id={gas}>(plyn)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V zimních měsících přímka vychází s chybou několika procent. V létě podceňuje, protože ohřev
          vody na počasí skoro nezávisí. Na roční součet to má malý vliv.
        </p>
        <p>
          Přímku jsme vyzkoušeli i na měsících, které neznala. Sestavili jsme ji jen z údajů do konce roku
          2024 a nechali ji odhadnout celý rok 2025. Odhad se od skutečné spotřeby lišil asi o jedno procento.
          Rozdíl mezi oběma únory lze tedy téměř celý přičíst teplotě. Samotná přímka ale platí jen pro
          dnešní domy, ceny a zvyky.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="cely-rok">České domácnosti za celý rok</h2>
        <h3 id="energie-domacnosti">Vytápění a chlazení</h3>
        <p>
          Topení je v českých bytech největší položkou. V roce 2024 na něj padlo 46,8 miliardy
          kilowatthodin, což jsou skoro dvě třetiny veškeré energie, kterou domácnosti spotřebovaly.
          Tentokrát jde o všechna paliva dohromady, včetně dálkového tepla a dřeva. Na chlazení připadlo
          0,22 miliardy, zhruba tři tisíciny celku. Celou
          spotřebu na chlazení by tedy pokryla úspora půl procenta topení.{" "}
          <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>
        </p>
        <p>
          Rok 2024 byl přitom na topení mimořádně mírný. Z třinácti stanic vychází pro celé období od roku
          1961 nejmenší počet denostupňů právě v tomto roce, druhý byl rok 2014 a třetí 2023. Opačný konec
          pořadí drží rok 1996, kdy bylo potřeba topit skoro o polovinu víc. V grafu je vidět, jak se
          teplé roky a další změny promítly do energie domácností za poslední desetiletí.{" "}
          <SourceLink id={ownData}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
        </p>
        <Figure
          id="graf-spotreba"
          file="spotreba"
          height={560}
          alt="Tři grafy pod sebou. Vytápění domácností se od roku 2015 do 2020 drželo mezi 53 a 58 miliardami kWh, v roce 2021 stouplo na 63,9 a do roku 2024 kleslo na 46,8. Chlazení rostlo z 0,05 miliardy kWh v roce 2015 na 0,10 v roce 2023 a 0,22 v roce 2024. Klimatizaci mělo 0,4 procenta domácností v roce 1997, 1,1 v roce 2015 a 3,8 v roce 2021."
        >
          Nahoře je energie na vytápění a uprostřed energie na chlazení v miliardách kilowatthodin za rok.
          Dole je podíl domácností s klimatizací v procentech, a to od roku 1997. Každá část má vlastní
          měřítko, vytápění a chlazení se proto podle výšky sloupců porovnávat nedají. Horní dvě části jsou
          úřední odhady ze šetření a energetické bilance, rozmezí k nim úřady neuvádějí. Data: Eurostat{" "}
          <SourceLink id={households}>(domácnosti)</SourceLink>, ČSÚ{" "}
          <SourceLink id={energo}>(ENERGO 2021, tab. 2-1)</SourceLink>.
        </Figure>
        <p>
          Pokles po roce 2021 vznikl ze dvou důvodů. Rok 2021 byl chladný a rok 2024 rekordně mírný. Kdyby
          domácnosti v roce 2024 topily stejně jako v roce 2021 a změnilo se jen počasí, spotřebovaly by
          asi 51,5 miliardy kilowatthodin. Ve skutečnosti to bylo ještě o necelých pět miliard méně.
          Počasí tedy vysvětluje necelé tři čtvrtiny poklesu. Zbytek mohou tvořit úspory v době drahých energií, výměny kotlů, zateplení i nepřesnost samotných odhadů.{" "}
          <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>{" "}
          <SourceLink id={degreeDays}>(Eurostat, denostupně)</SourceLink>
        </p>

        <h3 id="klimatizace">Klimatizace v bytech</h3>
        <p>
          Chlazení roste rychle, ale zatím se týká menšiny bytů. Český statistický úřad (ČSÚ) se domácností
          ptá na spotřebiče jednou za několik let v šetření ENERGO. Klimatizaci mělo v roce 2015 asi
          jedno procento domácností, v roce 2021 už 3,8&nbsp;%. Ventilátory do tohoto počtu nepatří a jejich
          spotřeba se do chlazení nezapočítává. Novější výsledek tohoto šetření jsme nenašli.{" "}
          <SourceLink id={energo}>(ČSÚ, ENERGO 2021)</SourceLink>
        </p>
        <p>
          Skok mezi lety 2023 a 2024, kdy se energie na chlazení více než zdvojnásobila, je potřeba brát
          opatrně. Léto 2024 mělo proti předchozímu asi o dvě pětiny víc chladicích denostupňů, což na
          zdvojnásobení nestačí. Údaj nepochází z elektroměrů. Úřady ho odhadují a důvod skoku tabulka
          neuvádí. Dobře doložený je tak směr, přesná výše chlazení méně.{" "}
          <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>{" "}
          <SourceLink id={degreeDays}>(Eurostat, denostupně)</SourceLink>
        </p>

        <h2 id="cesta">Jak počasí určuje spotřebu</h2>
        <p>
          V zimě se dům chová jako děravá nádoba s teplem. Teplo uniká přes zdi, okna, střechu a s každým
          vyvětráním a uniká tím rychleji, čím větší je rozdíl mezi teplotou uvnitř a venku. Topení ztrátu
          průběžně doplňuje. Proto spotřeba roste s chladem skoro rovnoměrně a proto se rozdíl teplot dá
          sčítat po dnech do denostupňů.
        </p>
        <p>
          Kolik energie se na stejný chlad spotřebuje, záleží na třech věcech. První je velikost a zateplení
          domu, druhá teplota, kterou lidé nastaví, a třetí účinnost kotle nebo jiného zdroje. Pokud se
          dům zateplí, přímka z předchozího grafu bude méně strmá. Pokud si lidé ztlumí topení, posune se
          níž. Klima mění to, kolik denostupňů se během zimy nasbírá.
        </p>
        <p>
          Letní cesta má jeden krok navíc. Byt se zahřívá sluncem, které prochází okny, a teplým vzduchem
          zvenku. Tím ale spotřeba ještě nevzniká. Lidé mohou zatáhnout žaluzie, větrat v noci nebo horko
          vydržet. Elektřina se spotřebuje až tam, kde je klimatizace. Schéma klade obě cesty vedle sebe.
          Jak se mění samotná vedra, popisuje článek{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#mechanismus">Mechanismy vln veder</Link>.
        </p>
        <Figure
          id="graf-cesta"
          file="cesta"
          height={420}
          alt="Schéma se dvěma sloupci. Vlevo: venku je chladno, dům ztrácí teplo, topení ztrátu doplňuje, vzniká energie na vytápění, v Česku 46,8 miliardy kWh za rok 2024. Vpravo: venku je horko, byt se zahřívá, lidé větrají, stíní nebo chladí, vzniká energie na chlazení, 0,2 miliardy kWh."
        >
          Kroky jdou shora dolů, vlevo pro zimu a vpravo pro léto. Hranice 15 a 24&nbsp;°C patří k výpočtu
          denostupňů a neznamenají, že by lidé začínali topit nebo chladit přesně při nich. Čísla dole jsou
          údaje za české domácnosti{" "}
          <SourceLink id={households}>(Eurostat)</SourceLink>.
        </Figure>
        <p>
          Že má křivka spotřeby dvě ramena, potvrzují denní záznamy z elektrických sítí v 35 evropských
          zemích. Nejméně elektřiny se odebírá ve dnech, kdy odpolední teplota vystoupí asi na 22&nbsp;°C.
          V chladnějších dnech odběr roste, v teplejších také. V severněji položených zemích je přitom dobře změřené hlavně chladné rameno, protože horkých dní bylo v letech 2006 až 2012 málo.
          Tyto údaje vznikly nezávisle na plynu a ukazují stejný směr.{" "}
          <SourceLink id={wenz}>(Wenz a kol. 2017)</SourceLink>
        </p>

        <h2 id="lide">Zima a horko v bytě</h2>
        <p>
          Spotřeba energie zachytí jen domácnosti, které si topení nebo chlazení mohou dovolit. Kdo šetří na
          úkor tepla, ve statistice vypadá jako úsporný. Kdo nemá klimatizaci, v ní v létě chybí úplně.
          Následky počasí pro lidi proto ukazují jiná data.
        </p>
        <Figure
          id="graf-skupiny"
          file="skupiny"
          height={420}
          alt="Vodorovné sloupce. Dostatečně topit si nemohlo dovolit v roce 2021 2,2 procenta lidí, v roce 2023 6,1 a v roce 2025 4,1. Pod hranicí chudoby to bylo 7,7, 16,0 a 12,8 procenta, u samotných lidí od 65 let 4,0, 11,5 a 7,7. V létě mělo v roce 2012 nepříjemně horký byt 21,8 procenta lidí, v nejchudší pětině 25,9 a v nejbohatší 19,6."
        >
          Délka sloupců udává podíl lidí v procentech. Nahoře jsou lidé z domácností, které si podle vlastní
          odpovědi nemohou dovolit dostatečně topit, zvlášť pro roky 2021, 2023 a 2025. Dole jsou lidé, jejichž
          byt není v létě příjemně chladný. Na to se Eurostat Čechů ptal naposledy v roce 2012. Všechna čísla
          pocházejí z výběrového šetření, takže mají výběrovou chybu, kterou tabulky neudávají. Data:
          Eurostat{" "}
          <SourceLink id="DATA_Eurostat_ILC_MDES01">(topení)</SourceLink>{" "}
          <SourceLink id="DATA_Eurostat_ILC_HCMP03">(letní horko)</SourceLink>.
        </Figure>

        <h3 id="nevytopene-byty">Nevytopené byty</h3>
        <p>
          Na topení nejčastěji šetří lidé s nízkým příjmem. V roce 2023, kdy se do účtů promítly vysoké ceny
          energie, nemohlo dostatečně topit 16&nbsp;% lidí s příjmem pod hranicí chudoby. Mezi ostatními to
          bylo pět procent. Hranici chudoby tu tvoří 60&nbsp;% příjmu, který má člověk přesně uprostřed
          žebříčku. Přes desetinu se dostali také lidé od 65 let, kteří žijí sami.{" "}
          <SourceLink id="DATA_Eurostat_ILC_MDES01">(Eurostat, nedostatečné topení)</SourceLink>
        </p>
        <p>
          Zima roku 2023 přitom patřila k mírným. Růst podílu nevytopených bytů se tedy časově shoduje se zdražením, nikoli s mrazem.
          Teplejší zimy těmto lidem účty zmenšují, protože stejně vytopený byt stojí méně. Změřený
          odhad, kolik českých domácností se díky tomu z nouze dostalo, jsme nenašli. Do roku 2025
          podíl klesl na 4,1&nbsp;%, stále je však skoro dvojnásobný proti roku 2021.{" "}
          <SourceLink id="DATA_Eurostat_ILC_MDES01">(Eurostat, nedostatečné topení)</SourceLink>{" "}
          <SourceLink id={ownData}>(denostupně)</SourceLink>
        </p>

        <h3 id="prehrate-byty">Přehřáté byty</h3>
        <p>
          Letní horko v bytě trápilo už v roce 2012 víc než pětinu lidí v Česku, tedy mnohem víc, než kolik
          jich má klimatizaci. Rozdíl mezi chudšími a bohatšími byl menší než u topení. Větší roli může hrát sám byt: v kterém je patře, kam vedou okna a zda se dá v noci vyvětrat.{" "}
          <SourceLink id="DATA_Eurostat_ILC_HCMP03">(Eurostat, letní horko v bytě)</SourceLink>
        </p>
        <p>
          Jak velký vliv mají tyto drobnosti, ukázalo měření v deseti panelových bytech v polském Lublinu
          v červenci a srpnu 2023. Nejvyšší teploty se mezi byty lišily o čtyři stupně, od 26,4 do 30,3&nbsp;°C. Tři z nich měly stejný půdorys, a přesto v jednom bylo přehřátých 163 hodin a v jiném žádná. Lišily se větráním a stíněním. Nejhůř na tom byla
          horní patra a byty, které nejdou vyvětrat průvanem.{" "}
          <SourceLink id={lublin}>(Grudzińska a kol. 2024)</SourceLink>
        </p>
        <p>
          Stejný typ panelových domů stojí i v českých městech, podobné měření z Česka jsme však v otevřených zdrojích
          nenašli. Přehřátý byt je přitom víc než nepohodlí. Kolik lidí v Česku během veder umírá a kdo je
          nejvíc ohrožený, vysvětluje článek{" "}
          <Link href="/dusledky/umrti-v-horkych-dnech/">Úmrtí v horkých dnech</Link>.
        </p>

        <h3 id="spicky">Mrazivé dny a elektrická síť</h3>
        <p>
          Teplejší zimy zmenšují celkovou spotřebu víc než nápor na síť v nejstudenějších dnech. Je to vidět
          ve Francii, kde se hodně topí elektřinou. Během silných mrazů tam odběr přesahuje obvyklý zimní
          den asi o 18 milionů kilowattů, tedy o čtvrtinu. Podle výpočtu s deseti klimatickými modely
          průměrná zimní spotřeba do budoucna klesá. Odběr v extrémně studených dnech se ale sníží nanejvýš
          o 1,3&nbsp;%, protože takové dny budou vzácnější, ne o mnoho teplejší.{" "}
          <SourceLink id={filahi}>(Filahi a kol. 2025)</SourceLink>
        </p>
        <p>
          Pro Česko to znamená otázku do budoucna. Dnes v něm elektřinou topí menšina domácností, ale
          s tepelnými čerpadly jich přibývá. Úspora za celou zimu pak ještě neříká, že síť vydrží jeden
          mrazivý týden. Obdobný výpočet pro českou síť jsme nenašli.{" "}
          <SourceLink id="DOC_CSU_ENERGO_Prezentace_2022">(ČSÚ, zdroje vytápění)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <h3 id="sever-a-jih">Sever a jih Evropy</h3>
        <p>
          Topení převažuje nad chlazením i v nejteplejších částech Evropy. Řecké domácnosti v roce 2024
          spotřebovaly na teplo šestkrát víc energie než na chlad, italské asi sedmadvacetkrát. V Česku to
          bylo 212krát. V celé Evropské unii připadalo na jednoho obyvatele 3&nbsp;625 kilowatthodin tepla
          a 50 kilowatthodin chladu.{" "}
          <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>
        </p>
        <Figure
          id="graf-evropa"
          file="evropa"
          height={400}
          alt="Deset zemí ve dvou sloupcových grafech. Na vytápění spotřebovalo na osobu nejvíc Finsko, 7 200 kWh, a nejméně Španělsko, 1 189. Česko mělo 4 294. Na chlazení vedlo Řecko s 319 kWh, pak Chorvatsko 138 a Itálie 124. Česko mělo 20 a Rakousko 8."
        >
          Vlevo je energie na vytápění bytů, vpravo na jejich chlazení, obojí v kilowatthodinách na jednoho
          obyvatele za rok 2024. Osy mají různé měřítko, aby bylo chlazení vůbec vidět. Zařadili jsme země
          z různých podnebí, které chlazení vykazují. Některé další státy uvádějí nulu, což spíš znamená, že
          ho nesledují. Jde o úřední odhady. Data: Eurostat{" "}
          <SourceLink id={households}>(domácnosti a počet obyvatel)</SourceLink>.
        </Figure>
        <p>
          Podnebí samo rozdíly nevysvětlí. Česko a Maďarsko spotřebují na teplo podobně, i když je
          v Maďarsku denostupňů skoro o pětinu méně. Finsko jich má proti Česku téměř dvojnásobek,
          tepla ale na osobu spotřebuje jen o dvě třetiny víc. Rozdíl může tvořit lepší zateplení severských domů, ale také velikost bytů a počet lidí, kteří v nich žijí. Stejné oteplení proto v každé zemi
          ušetří jiné množství energie.{" "}
          <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>{" "}
          <SourceLink id={degreeDays}>(Eurostat, denostupně)</SourceLink>
        </p>

        <h3 id="prijem">Teplo, příjem a klimatizace</h3>
        <p>
          U chlazení rozhoduje, jestli si lidé klimatizaci pořídí. Průzkum 3&nbsp;615 domácností v osmi
          bohatých zemích včetně Francie, Švédska a Španělska zjistil, že domácnost s klimatizací utratí za
          elektřinu o 35 až 42&nbsp;% víc než jinak podobná domácnost bez ní. Největší část rozpočtu to
          ubírá lidem s nejnižšími příjmy. Průzkum se ptal v roce 2011 a Česko v něm nebylo.{" "}
          <SourceLink id={randazzo}>(Randazzo a kol. 2020)</SourceLink>
        </p>
        <p>
          Opačný konec ukazuje Mexiko, kde je horko běžné, ale klimatizace drahá. V horkých oblastech ji
          mají hlavně bohatší domácnosti, v chladných skoro nikdo bez ohledu na příjem. Když badatelé
          spočítali jen dopad vyšších teplot na dnešní domácnosti, vyšel jim při velmi vysokých emisích
          (scénář RCP8.5) do konce století nárůst spotřeby elektřiny asi o 15&nbsp;%. Jakmile připustili, že
          si lidé s rostoucími příjmy klimatizaci dokoupí, vyšlo jim 83&nbsp;%.{" "}
          <SourceLink id={davis}>(Davis a Gertler 2015)</SourceLink>
        </p>
        <p>
          Z Mexika nelze převzít čísla pro Česko, protože má jiné podnebí i příjmy. Přenést lze pořadí
          vlivů. Budoucí chlazení závisí nejvíc na tom, v kolika bytech bude přístroj, který se dá zapnout, a teprve potom na počtu horkých dní.
        </p>

        <h3 id="srovnani">Srovnání studií</h3>
        <p>
          Práce o teplotě a spotřebě měří chlad i energii různě. Tabulka ukazuje, co která z nich sleduje
          a s čím výsledek srovnává. Společné mají to, že v chladu i v horku spotřeba roste a že o síle
          růstu rozhodují domy a jejich vybavení.
        </p>
        <StudyTable />

        <h2 id="ochrana">Co spotřebu zmenšuje</h2>
        <p>
          Stejný chlad nemusí znamenat stejnou spotřebu. Následující graf shrnuje opatření, u kterých
          někdo energii skutečně změřil. Všímat si v něm lze hlavně toho, jak daleko od sebe leží výsledky
          pro zateplení.
        </p>
        <Figure
          id="graf-ochrana"
          file="ochrana"
          height={420}
          alt="Úspory v procentech. Zateplených 43 polských domů ušetřilo průměrně 30,2 procenta, od 14,0 do 43,9, zatímco audit sliboval 38,4, od 29,1 do 57,0. V Anglii a Walesu vyplnění dutiny ve zdi ušetřilo v prvním roce 6,9 a ve druhém 2,7 procenta, zateplení půdy 4,0 a 1,8. Venkovní rolety snížily energii na chlazení asi o 20 procent proti oknu bez stínění a asi o 10 proti vnitřním žaluziím."
        >
          Vodorovná osa ukazuje, o kolik procent klesla spotřeba. Nahoře je vytápění, dole chlazení. Plné
          body a sloupce jsou změřené hodnoty, prázdný bod je úspora spočítaná předem. Úsečky sahají od domu
          s nejmenší úsporou k domu s největší. U anglických domácností a u rolet studie uvádějí jen střední
          hodnoty, které zde ukazujeme. Data: <SourceLink id={poland}>Życzyńska a kol. 2020</SourceLink>,{" "}
          <SourceLink id={england}>Peñasco a Anadón 2023</SourceLink>,{" "}
          <SourceLink id={shades}>Hunt a Cort 2020</SourceLink>.
        </Figure>

        <h3 id="zatepleni">Zateplení</h3>
        <p>
          Důkladné zateplení celého domu snížilo spotřebu tepla skoro o třetinu. Vyplývá to z měřičů ve 43
          polských bytových domech, které se sledovaly šest až deset let. Badatelé odečty před zateplením
          i po něm přepočítali na stejný počet denostupňů, takže úsporu nezkreslila mírnější zima. Průměr
          vyšel 30&nbsp;%, u jednotlivých domů 14 až 44&nbsp;%. Energetické audity přitom slibovaly víc,
          zčásti proto, že si lidé v zatepleném domě dopřáli vyšší teplotu.{" "}
          <SourceLink id={poland}>(Życzyńska a kol. 2020)</SourceLink>
        </p>
        <p>
          Menší zásahy v anglických a velšských domech pomohly mnohem méně. U 55 tisíc domácností klesla
          spotřeba plynu po vyplnění dutiny ve zdi zhruba o 7&nbsp;% a po zateplení půdy o 4&nbsp;%. Během
          dvou až čtyř let se rozdíl proti ostatním domům téměř ztratil. Autoři to vysvětlují hlavně tím, že
          lidé začali víc topit, a také přístavbami.
          V nejchudších čtvrtích zůstala průměrná úspora malá a nestálá.{" "}
          <SourceLink id={england}>(Peñasco a Anadón 2023)</SourceLink>
        </p>
        <p>
          Obě práce se tedy rozcházejí ve velikosti i trvání úspory. V Polsku se u domů ze 70. a 80. let
          zateplily stěny i střecha a někde se opravilo topení. V Británii se hodnotila vždy jedna úprava
          zvlášť. Rozpor by rozhodlo
          dlouhodobé měření stejných zásahů se zaznamenanou pokojovou teplotou. Pro Česko z toho plyne, že
          ušetřit lze desítky procent, ale jen pokud se část úspory neutratí za teplejší byt. Zateplené
          stěny mělo v roce 2021 asi 53&nbsp;% českých domácností.{" "}
          <SourceLink id={energo}>(ČSÚ, ENERGO 2021, tab. 2-3)</SourceLink>
        </p>

        <h3 id="nastavena-teplota">Nastavená teplota</h3>
        <p>
          Chování lidí dokáže změnit spotřebu během několika týdnů. Ukázal to rok 2022, kdy plyn prudce
          zdražil. Malí odběratelé v Německu, tedy hlavně domácnosti, spotřebovali v listopadu 2022 o
          21&nbsp;% méně plynu, než by odpovídalo počasí. Autoři nejprve z teploty odhadli běžnou spotřebu
          a teprve odchylku od ní připsali úsporám. Samotná teplota přitom ve výpočtu vysvětlila přes
          99&nbsp;% kolísání mezi měsíci, podobně jako v českých datech.{" "}
          <SourceLink id={ruhnau}>(Ruhnau a kol. 2023)</SourceLink>
        </p>
        <p>
          České domácnosti mají prostor k úsporám také. Dvě třetiny z nich v roce 2021 udržovaly
          v nejpoužívanější místnosti aspoň 22&nbsp;°C. Na tisíc denostupňů pak v letech 2023 a 2024
          spotřebovaly asi o desetinu méně energie než v letech 2018 až 2021. Kolik z toho tvoří ztlumené
          topení a kolik nové kotle a okna, úřední data nerozliší.{" "}
          <SourceLink id="DOC_CSU_ENERGO_Prezentace_2022">(ČSÚ, teplota v bytech)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="stineni">Stínění a noční větrání</h3>
        <p>
          V létě pomáhá nepustit slunce do bytu. Dva stejné zkušební domy v americkém státě Washington se
          lišily jen tím, že jeden měl na oknech venkovní rolety. Na chlazení v něm stačilo asi o pětinu
          méně elektřiny než v domě bez stínění. Proti domu s vnitřními žaluziemi vyšla úspora zhruba
          desetinová, protože vnitřní žaluzie zadrží slunce až ve chvíli, kdy teplo prošlo sklem.{" "}
          <SourceLink id={shades}>(Hunt a Cort 2020)</SourceLink>
        </p>
        <p>
          Zateplení může v létě pomoci i uškodit a rozhoduje právě větrání. V anglickém pokusu se dvěma
          sousedními domy se dům zateplený zevnitř přehříval víc. V ložnici v něm bylo přes 26&nbsp;°C
          po 12&nbsp;% obývané doby, v nezatepleném domě po 5&nbsp;%. Když badatelé přes den zatáhli
          žaluzie a na noc otevřeli okna, přehřívání zmizelo v obou domech.{" "}
          <SourceLink id={tink}>(Tink a kol. 2018)</SourceLink>
        </p>
        <p>
          Pražská úřední budova z 60. let dopadla opačně. Po zateplení zvenku a výměně oken klesla
          průměrná letní teplota uvnitř z 26,5 na 23,2&nbsp;°C. Předtím ji hodně ohřívalo slunce, které
          pronikalo lehkým obvodovým pláštěm. Srovnávala se dvě různá léta, jejich průměrné teploty se ale
          podle autorů lišily jen málo. Zateplení tedy samo o sobě byt v létě ani nepřehřívá, ani nechrání.
          Záleží na tom, kolik slunce dovnitř pustí okna a zda se dá v noci větrat.{" "}
          <SourceLink id="DOI_10_14311_ap_2017_57_0159">(Fořt a kol. 2017)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v čase</h2>
        <p>
          Potřeba topit v Česku dlouhodobě klesá a potřeba chladit roste. Spotřebu domácností umíme
          spolehlivě sledovat jen krátce, a proto delší vývoj čteme z teplot. Spočítali jsme denostupně ze
          třinácti stanic ČHMÚ, které měřily bez větších přerušení od roku 1961. Graf ukazuje každý rok a průměry tří
          období.
        </p>
        <Figure
          id="graf-vyvoj"
          file="vyvoj"
          height={470}
          alt="Dva grafy let 1961 až 2025. Vytápěcí denostupně klesly z průměru 3 651 v letech 1961 až 1990 na 3 357 v letech 1991 až 2020 a 3 093 v letech 2016 až 2025. Chladicí stouply z 9 na 30 a 38, nejvyšší byly v roce 2015, asi 115."
        >
          Sloupce jsou denostupně jednotlivých roků, nahoře vytápěcí, dole chladicí. Vodorovné čáry
          ukazují průměry období. Obě části začínají na nule a mají různé měřítko. Všechno je spočítané
          z naměřených teplot třinácti stanic v nadmořské výšce 179 až 533 metrů. Data: ČHMÚ{" "}
          <SourceLink id={stations}>(denní průměrné teploty)</SourceLink>.
        </Figure>
        <p>
          Proti letům 1961 až 1990 ubylo v posledním desetiletí 15&nbsp;% vytápěcích denostupňů. Pokles
          činí asi 111 za deset let s nejistotou 30 na obě strany. Pro Prahu došla k téměř stejnému číslu,
          113 za desetiletí, polská studie dvanácti středoevropských měst. Topná sezóna se tam zkracovala asi
          o tři dny za desetiletí. Ve Varšavě a Vídni vyšel pokles podobně velký, v Hamburku
          poloviční.{" "}
          <SourceLink id={ownData}>(vlastní výpočet z dat ČHMÚ)</SourceLink>{" "}
          <SourceLink id="DOI_10_14746_quageo_2025_0005">(Szyga-Pluta a Piotrowicz 2025)</SourceLink>
        </p>
        <p>
          Chladicích denostupňů je proti období 1961 až 1990 asi čtyřikrát víc. Násobek je vysoký, výchozí hodnota však byla jen devět za rok. Na straně topení ubyly stovky denostupňů, na straně chlazení jich přibylo necelých třicet. Na počet bytů, jejich velikost ani cenu energie přitom denostupně
          nereagují. Ukazují pouze to, co se změnilo venku.{" "}
          <SourceLink id={ownData}>(vlastní výpočet z dat ČHMÚ)</SourceLink>
        </p>
        <p>
          Skutečná spotřeba na vytápění se za klimatem opozdila. V letech 2015 až 2021 neklesala, i když domů se
          zateplením přibývalo. Pokles začal až po roce 2021, kdy se sešly teplé zimy s drahou energií.
          Chlazení v bytech naproti tomu v celé Evropské unii mezi roky 2015 a 2024 vzrostlo z 10,5 na
          22,3 miliardy kilowatthodin. Přispělo k tomu teplejší léto i víc přístrojů a z těchto součtů jejich
          podíly oddělit nejde.{" "}
          <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          Jakým směrem se spotřeba budov posune, vychází ve většině výpočtů stejně. Metaanalýza, tedy
          společné zpracování výsledků mnoha prací, vybrala z databáze Scopus 71 článků z let 1990 až 2021.
          Všechny uváděly číselnou změnu spotřeby budov v budoucím klimatu. Uprostřed souboru ležel pro
          80. léta tohoto století pokles vytápění téměř o polovinu a růst chlazení o 61&nbsp;%.{" "}
          <SourceLink id={review}>(Campagna a Fiorito 2022)</SourceLink>
        </p>
        <p>
          Rozdíly mezi jednotlivými budovami jsou ale obrovské. Přes 90&nbsp;% rozptylu výsledků podle
          autorů odráží skutečné rozdíly mezi budovami, místy a postupy, nikoli náhodu. Součet topení
          a chlazení v teplejších oblastech roste, v nejchladnějších vychází téměř beze změny nebo mírně
          klesá. Z pásma s chladnou zimou, kam podle použitého třídění patří i velká část střední Evropy,
          pocházela jen šestina případů.{" "}
          <SourceLink id={review}>(Campagna a Fiorito 2022)</SourceLink>
        </p>
        <p>
          Přehled tak podporuje směr změny, o Česku ale říká málo. Shromáždil výpočty potřeby energie, nikoli odečty z bytů, a potřeba chladu se ve spotřebu změní jen tam, kde je klimatizace. Většina českých bytů ji nemá. Rozhodovat by
          mohlo měření skutečné letní spotřeby v českých bytech po několik let, takové jsme však nenašli.
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <h3 id="bez-vlivu-cloveka">Česko bez vlivu člověka</h3>
        <p>
          Bez oteplování způsobeného člověkem by Češi v letech 2011 až 2020 potřebovali topit asi o osminu
          víc. Studii, která by to pro Česko spočítala, jsme nenašli, a proto jsme výpočet udělali sami.
          Použili jsme patnáct klimatických modelů. Každý spočítal minulost dvakrát, jednou se všemi vlivy
          a jednou bez skleníkových plynů, aerosolů a dalších lidských zásahů. Ve druhém případě na klima
          působily jen Slunce a sopky.{" "}
          <SourceLink id="DATA_CMIP6_Google_Cloud">(výstupy modelů CMIP6)</SourceLink>
        </p>
        <p>
          Rozdíl obou výpočtů udává, o kolik lidský vliv oteplil každý měsíc v roce. Střed modelů je
          1,3&nbsp;°C, zima se oteplila víc než léto. O tento rozdíl jsme skutečné denní teploty z českých
          stanic snížili a denostupně spočítali znovu. Graf porovnává výsledek se skutečností.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-podil"
          file="podil-cloveka"
          height={330}
          alt="Dvě vodorovné osy. Vytápěcích denostupňů bylo v letech 2011 až 2020 ve skutečnosti 3 164 za rok, bez vlivu člověka vychází 3 557 s rozpětím 3 361 až 3 839. Chladicích bylo 43, bez vlivu člověka 19 s rozpětím 12 až 31."
        >
          Plný červený bod je průměr spočítaný z naměřených teplot. Prázdný modrý bod je střední výsledek
          patnácti modelů pro klima bez vlivu člověka. Úsečka vynechává krajní výsledky a zahrnuje devět
          modelů z deseti, šedé tečky ukazují každý model zvlášť. Horní osa nezačíná na nule. Data: ČHMÚ{" "}
          <SourceLink id={stations}>(teploty)</SourceLink>, CMIP6{" "}
          <SourceLink id="DATA_CMIP6_Google_Cloud">(modely)</SourceLink>. Ke stažení je i{" "}
          <a className="text-link" href={`${media}/modely-vliv-cloveka.csv`} download>tabulka modelů (CSV)</a>{" "}
          a <a className="text-link" href={`${media}/modely.py`} download>skript, který ji připravil (Python)</a>.
        </Figure>
        <p>
          Skutečný počet vytápěcích denostupňů leží pod výsledkem všech patnácti modelů bez lidského vlivu.
          Oteplování způsobené člověkem jich ubralo 11&nbsp;%, podle modelu 6 až 18&nbsp;%. Chladicích
          denostupňů by bez něj bylo zhruba polovina. U tohoto druhého čísla je nejistota větší, protože
          horkých dní je málo a každá desetina stupně jejich počet znatelně mění.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="krok-ke-spotrebe">Krok ke spotřebě</h3>
        <p>
          Pro Česko končí doložená cesta u denostupňů. Dál se dá jít jen s předpokladem, že by lidé
          v chladnějším klimatu bydleli a topili stejně jako dnes. Pak lze použít přímku z českých dat
          o plynu. Úbytek denostupňů připsaný člověku by podle ní odpovídal asi 2,4 miliardy
          kilowatthodin plynu za rok, podle modelu 1,2 až 4,2 miliardy. Pro srovnání, za celý rok 2024
          spotřebovaly domácnosti a služby 18,9 miliardy.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Předpoklad má slabé místo. V trvale chladnějším klimatu by si lidé možná dřív zateplili domy a
          rozdíl by vyšel menší. Britská studie, která došla až ke spotřebě, vychází ze stejného
          zjednodušení. Podle jedenácti modelů by průměrná britská domácnost v letech 2008 až 2019 bez vlivu
          člověka spotřebovala ročně asi o 1&nbsp;400 kilowatthodin plynu a elektřiny víc. Dva
          výpočty z různých zemí se tedy shodují, že oteplování na topení už znatelně ušetřilo.{" "}
          <SourceLink id={christidis}>(Christidis a kol. 2021)</SourceLink>
        </p>
        <p>
          U chlazení podobný výpočet chybí úplně. Nevíme, kolik českých klimatizací přibylo kvůli
          teplejším létům a kolik proto, že zlevnily a lidé si je mohou dovolit. Úspora na topení také
          neznamená, že je oteplování celkově výhodné. Tento článek sleduje jen energii v domech. Další
          následky, například pro zdraví nebo úrodu, mají na webu{" "}
          <Link href="/dusledky/">vlastní články</Link>.
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <h3 id="vyhled-denostupne">Chlad a horko v Česku</h3>
        <p>
          Potřeba topit klesá ve všech scénářích a velikost poklesu závisí na emisích. Scénář je předpoklad o tom,
          kolik skleníkových plynů lidé vypustí. Vzali jsme čtyři a k denním teplotám z let 1995 až 2014
          přičetli oteplení, které pro Česko vypočítalo 27 až 31 modelů. Takový postup popisuje dnešní
          počasí posunuté k vyšším teplotám. Podrobný popis scénářů a modelů nabízí článek{" "}
          <Link href="/projekce/otepleni-evropy/">Oteplení Evropy</Link>.{" "}
          <SourceLink id="DATA_Projekce_Otepleni_Evropy_2026">(oteplení Česka v jednotlivých modelech)</SourceLink>
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={560}
          alt="Dva grafy se čtyřmi scénáři. Vytápěcích denostupňů bylo v letech 1991 až 2020 3 357. Na konci století vychází 3 032 při nízkých emisích, 2 738 při středních, 2 373 při vysokých a 2 129 při velmi vysokých. Chladicích bylo 30, na konci století vychází 55, 101, 191 a 306. Rozpětí modelů jsou široká, u chlazení při velmi vysokých emisích 136 až 527."
        >
          Čárkovaná svislice ukazuje průměr let 1991–2020 z měření. Prázdné body jsou střední výsledky
          modelů a úsečky zahrnují devět modelů z deseti. Barvy rozlišují emise: nízké (SSP1-2.6), střední
          (SSP2-4.5), vysoké (SSP3-7.0) a velmi vysoké (SSP5-8.5). Každý výsledek platí jen za předpokladu
          svého scénáře. Data: ČHMÚ <SourceLink id={stations}>(teploty)</SourceLink>, CMIP6{" "}
          <SourceLink id="DATA_Projekce_Otepleni_Evropy_2026">(oteplení Česka)</SourceLink>.
        </Figure>
        <p>
          Při středních emisích (SSP2-4.5) vychází na konci století o 18&nbsp;% méně vytápěcích
          denostupňů než v letech 1991 až 2020, podle modelu o 12 až 28&nbsp;%. Při velmi vysokých
          (SSP5-8.5) je to o 37&nbsp;% méně. I tehdy by jich zůstalo přes dva tisíce za rok, což je
          přibližně dnešní Francie. Česko by tedy topilo dál.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={degreeDays}>(Eurostat, denostupně ve Francii)</SourceLink>
        </p>
        <p>
          Chladicích denostupňů by při středních emisích přibylo na trojnásobek, při velmi vysokých asi na
          desetinásobek. Rozpětí je tu mnohem širší, protože se modely liší v tom, o kolik se oteplí
          léto. U topení se skutečnost výhledu už
          přiblížila. V letech 2016 až 2025 vychází z měření 3&nbsp;093 vytápěcích denostupňů, zatímco při
          nízkých emisích (SSP1-2.6) modely dávají 3&nbsp;048 pro polovinu století. Část náskoku mohlo
          způsobit přirozené kolísání.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="vyhled-spotreba">Spotřeba energie</h3>
        <p>
          Podobný pokles topení vyšel pro Česko i v nezávislé evropské studii. Kolem roku 2050 by budovy
          potřebovaly asi o 9&nbsp;% méně tepla než kolem roku 2010, a to při nízkých i středních emisích
          (RCP2.6 a RCP4.5). Potřeba chladu by při nízkých emisích vzrostla o 16&nbsp;%, při středních o 69&nbsp;%. Autoři použili osm
          regionálních modelů a předpokládali, že se budovy nezmění. Denostupně počítali s jinými hranicemi než my, proto porovnáváme jen směr a řád.{" "}
          <SourceLink id={larsen}>(Larsen a kol. 2020)</SourceLink>
        </p>
        <p>
          Celková spotřeba elektřiny se v Česku kvůli teplotě téměř nezmění, pokud lidé zůstanou u dnešního
          vybavení. Pro konec století vychází pokles o půl procenta při středních emisích a o jedno procento
          při velmi vysokých (RCP4.5 a RCP8.5). Úspory v zimě a růst v létě se skoro vyruší. V Řecku
          a dalších jižních zemích naopak převáží léto. Výpočet ale vychází z let 2006 až 2012, kdy v Česku klimatizaci skoro nikdo neměl.{" "}
          <SourceLink id={energo}>(ČSÚ, ENERGO 2021)</SourceLink>{" "}
          <SourceLink id={wenz}>(Wenz a kol. 2017)</SourceLink>
        </p>
        <p>
          S přibývajícími přístroji se obraz mění. Když výpočet připustí, že si je lidé kvůli horku
          a vyšším příjmům dokoupí, má v roce 2050 při velmi vysokých emisích (SSP5-8.5) klimatizaci asi
          40&nbsp;% evropských domácností, dvakrát víc než dnes. Evropská spotřeba elektřiny by tím stoupla
          asi o dvě procenta. V chladných oblastech se podíl podle autorů ustálí mezi 15 a 25&nbsp;%.
          I to by pro Česko znamenalo několikanásobek hodnoty z roku 2021.{" "}
          <SourceLink id={colelli}>(Colelli a kol. 2023)</SourceLink>
        </p>
        <p>
          Budoucí účet proto určí rozhodnutí o domech stejně jako klima. Samotné oteplení při středních
          emisích ubere do konce století asi pětinu potřeby tepla. Důkladné zateplení ubralo v polských
          domech skoro třetinu hned. Stínění a noční větrání zase rozhodnou, kolik bytů bude klimatizaci
          opravdu potřebovat.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={poland}>(Życzyńska a kol. 2020)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Nejlépe doložený je vztah mezi chladem a plynem, protože stojí na měřené spotřebě a denních
          teplotách. Slabší je znalost chlazení, které úřady jen odhadují. Podíl člověka
          na spotřebě závisí na předpokladu, že by lidé v chladnějším klimatu topili stejně. U výhledu
          nejvíc záleží na emisích, na oteplení léta v různých modelech a na tom, kolik klimatizací si lidé
          pořídí.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Spotřeba plynu a energie</h3>
          <p>
            Měsíční plyn zahrnuje kromě domácností i služby a zemědělství. Kdyby se počet odběratelů nebo cena
            během sledovaných 32 měsíců výrazně změnily, přímka by to připsala teplotě. Zkouška na roce
            2025 naznačuje, že taková chyba je malá. Plyn se vykazuje ve spalném teple, stejně jako na
            účtu za plyn, kdežto roční energie domácností ve výhřevnosti, která je u plynu asi o desetinu
            nižší. Obě čísla proto nesčítáme.{" "}
            <SourceLink id={gas}>(Eurostat, plyn)</SourceLink>{" "}
            <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>
          </p>
          <p>
            Rozdělení energie na topení, ohřev vody a chlazení se neměří. Úřady ho odhadují podle šetření, u dřeva a uhlí s velkou nejistotou. Mezi roky 2017 a 2018 poskočila spotřeba na tisíc
            denostupňů, což spíš svědčí o změně výpočtu než o změně chování. Porovnání sousedních roků je
            proto méně spolehlivé než rozdíl mezi topením a chlazením, který je více než stonásobný.
          </p>
          <h3>Denostupně</h3>
          <p>
            Třináct stanic leží v nižších a středních polohách, horské oblasti chybějí. Měření jsme
            neopravovali o vliv stěhování stanic, výměny přístrojů ani růstu měst. Naše roční hodnoty se
            s údaji Eurostatu za roky 1980 až 2025 téměř kryjí v kolísání, korelace je 0,996 u topení a 0,98
            u chlazení. Chladicích denostupňů máme ale v průměru asi o tři pětiny víc, protože Eurostat
            počítá průměr celého území včetně hor. Pro srovnání mezi zeměmi používáme jen jeho čísla.{" "}
            <SourceLink id={stations}>(ČHMÚ, teploty)</SourceLink>{" "}
            <SourceLink id={degreeDays}>(Eurostat, denostupně)</SourceLink>
          </p>
          <p>
            Chladicí denostupeň nezná vlhkost vzduchu, sluneční svit ani teplotu ve městě v noci. Byt pod
            střechou se proto může přehřát i ve dnech, které do součtu nevstoupí.
          </p>
          <h3>Vliv člověka</h3>
          <p>
            Rozpětí modelů obsahuje i náhodné kolísání, protože některé modely mají jediný výpočet. Tři
            z patnácti modelů navíc klima bez lidského vlivu nespočítaly až do roku 2020. Pro období 2001
            až 2020 vychází úbytek vytápěcích denostupňů 8&nbsp;% místo 11&nbsp;%, směr se nemění. Posun
            teplot po měsících předpokládá, že se studené a teplé dny v měsíci oteplily stejně. Z britské
            studie máme k dispozici jen souhrn, rozpětí jejího výsledku proto neuvádíme.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={christidis}>(Christidis a kol. 2021)</SourceLink>
          </p>
          <h3>Výhled</h3>
          <p>
            Všechny modely mají stejnou váhu, i když se některé oteplují rychleji, než odpovídá jiným
            důkazům. Horní konce rozpětí proto mohou být nadsazené. Stejný posun pro všechny dny ročního období
            nezachytí případné zesílení nejhorších veder. Studie o Mexiku a evropských klimatizacích
            předpokládají, že se lidé budou řídit podobnými pravidly jako dnes. Zlevnění techniky, nové
            stavební předpisy nebo přechod na tepelná čerpadla by výsledek změnily.{" "}
            <SourceLink id={davis}>(Davis a Gertler 2015)</SourceLink>{" "}
            <SourceLink id={colelli}>(Colelli a kol. 2023)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V únoru 2024, nejteplejším nejméně od roku 1961, spotřebovaly české domácnosti a služby
            2,3 miliardy kilowatthodin plynu. V téměř obvyklém únoru 2025 to bylo 3,3 miliardy. Rozdíl lze
            skoro celý vysvětlit teplotou. Denostupně, které sčítají chlad po dnech, určují kolísání
            spotřeby během roku i v dalších zemích.{" "}
            <SourceLink id={gas}>(Eurostat, plyn)</SourceLink>{" "}
            <SourceLink id={ruhnau}>(Ruhnau a kol. 2023)</SourceLink>
          </p>
          <p>
            Topení má v Česku velkou převahu. Domácnosti na něj v roce 2024 spotřebovaly 212krát víc energie
            než na chlazení a převažuje i v Řecku. Statistika spotřeby ale nevidí lidi, kteří na topení nemají, ani ty, kteří v létě
            zůstávají v přehřátém bytě bez klimatizace. Nejvíc na topení šetří lidé s nízkým příjmem.{" "}
            <SourceLink id={households}>(Eurostat, domácnosti)</SourceLink>{" "}
            <SourceLink id="DATA_Eurostat_ILC_MDES01">(Eurostat, nedostatečné topení)</SourceLink>
          </p>
          <p>
            Stejný chlad nemusí znamenat stejný účet. Zateplené polské bytové domy ušetřily průměrně
            30&nbsp;% tepla, zatímco menší zásahy v Anglii a Walesu jen jednotky procent a účinek rychle
            slábl. V létě pomáhají venkovní rolety a noční větrání, bez nichž se zateplený dům může
            přehřívat.{" "}
            <SourceLink id={poland}>(Życzyńska a kol. 2020)</SourceLink>{" "}
            <SourceLink id={england}>(Peñasco a Anadón 2023)</SourceLink>{" "}
            <SourceLink id={tink}>(Tink a kol. 2018)</SourceLink>
          </p>
          <p>
            Proti letům 1961 až 1990 ubylo v posledním desetiletí 15&nbsp;% vytápěcích denostupňů. Oteplování
            způsobené člověkem snížilo potřebu topit v letech 2011 až 2020 asi o 11&nbsp;% a potřebu chladit
            zhruba zdvojnásobilo. Do konce století vychází při středních emisích o 18&nbsp;% méně vytápěcích denostupňů než v letech 1991 až 2020. Kolik elektřiny přibude na chlazení, zůstává otevřené.
            Chybí k tomu měření letní spotřeby v českých bytech a novější údaj o tom, kolik jich má
            klimatizaci.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
