import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/nejsilnejsi-tropicke-cyklony";
const observation = "/pozorovani/tepelny-obsah-oceanu";
const mechanism = "/mechanismy/termodynamika-a-dynamika-srazek";
const knutson20 = "DOI_10_1175_BAMS_D_18_0194_1";
const knutson15 = "DOI_10_1175_JCLI_D_15_0129_1";
const yoshida = "DOI_10_1002_2017GL075058";
const wehner = "DOI_10_5194_esd_9_187_2018";
const bhatia18 = "DOI_10_1175_JCLI_D_17_0898_1";
const bhatia19 = "DOI_10_1038_s41467_019_08471_z";
const emanuel13 = "DOI_10_1073_pnas_1301293110";
const emanuel99 = "DOI_10_1038_44326";
const kossin = "DOI_10_1073_pnas_1920849117";
const haarsma = "DOI_10_1002_grl_50360";
const scale = "WEB_NOAA_NHC_SSHWS";
const hadcrut = "DATA_HadCRUT_5_2_0_0_Annual_Ensemble";

type FigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function Figure({ id, file, height, alt, children }: FigureProps) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children}{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data grafů s původem (JSON)</a>
        {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
      </figcaption>
    </figure>
  );
}

function ScaleTable() {
  const rows = [
    ["1", "119–153", "64–82"],
    ["2", "154–177", "83–95"],
    ["3", "178–208", "96–112"],
    ["4", "209–251", "113–136"],
    ["5", "252 a více", "137 a více"],
  ];
  return (
    <div className={styles.tableScroll}>
      <table className={styles.table}>
        <caption>Kategorie Saffirovy–Simpsonovy stupnice podle nejvyšší trvalé rychlosti větru</caption>
        <thead>
          <tr>
            <th scope="col">Kategorie</th>
            <th scope="col">Kilometry za hodinu</th>
            <th scope="col">Uzly</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([category, kmh, kt]) => (
            <tr key={category}>
              <th scope="row">{category}</th>
              <td>{kmh}</td>
              <td>{kt}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function StudyTable() {
  return (
    <div className={styles.tableScroll}>
      <table className={`${styles.table} ${styles.studyTable}`}>
        <caption>Šest výpočtů síly budoucích tropických cyklon a v čem se liší</caption>
        <thead>
          <tr>
            <th scope="col">Práce</th>
            <th scope="col">Nástroj a mřížka</th>
            <th scope="col">Zadání a srovnávaná období</th>
            <th scope="col">Všechny bouře</th>
            <th scope="col">Silné bouře</th>
            <th scope="col">Co vyjadřuje číslo</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row"><SourceLink id={knutson20}>Knutson a kol. 2020</SourceLink></th>
            <td>Hodnocení výsledků studií s mřížkou do 60 km</td>
            <td>Oteplení o 2 °C proti letům 1986–2005</td>
            <td>Medián −14 %, rozsah −28 až +22 %</td>
            <td>Podíl 4. a 5. kategorie: medián +13 %</td>
            <td>Medián přepočtených studií, rozsah všech odhadů</td>
          </tr>
          <tr>
            <th scope="row"><SourceLink id={knutson15}>Knutson a kol. 2015</SourceLink></th>
            <td>Globální model 50 km, každá bouře znovu v hurikánovém modelu 6 km</td>
            <td>Střední emise (RCP4.5), teplota moře podle průměru 13 modelů, 2081–2100 proti 2001–2020</td>
            <td>−16 %</td>
            <td>Počet 4. a 5. kategorie +28 %, podíl +53 % (náš přepočet)</td>
            <td>Jeden výpočet s průměrnou změnou moře, 20 let v každém období</td>
          </tr>
          <tr>
            <th scope="row"><SourceLink id={yoshida}>Yoshida a kol. 2017</SourceLink></th>
            <td>Model atmosféry 60 km, vítr opravený podle měření</td>
            <td>Oteplení o 4 K proti předindustriálnímu stavu, šest vzorů oteplení moře, proti 1979–2010</td>
            <td>−33 %</td>
            <td>Počet 4. a 5. kategorie −13 %, podíl +30 %</td>
            <td>Průměr 90 budoucích a 100 současných výpočtů</td>
          </tr>
          <tr>
            <th scope="row"><SourceLink id={wehner}>Wehner a kol. 2018</SourceLink></th>
            <td>Model atmosféry 28 km</td>
            <td>Ustálené oteplení o 1,5 a 2,0 °C proti předindustriálnímu stavu, srovnání s teplotou moře let 1996–2015</td>
            <td>−0,9 a −5,9 bouře za rok</td>
            <td>Kategorie 4: +2,1 a +1,4, kategorie 5: +1,2 a +1,2 bouře za rok</td>
            <td>Rozdíl průměrů 60 a 96 simulovaných let, průkaznost testem</td>
          </tr>
          <tr>
            <th scope="row"><SourceLink id={bhatia18}>Bhatia a kol. 2018</SourceLink></th>
            <td>Spojený model oceánu a atmosféry 25 km</td>
            <td>Střední emise, teplota moře přitahována k průměru 17 modelů, 2081–2100 proti 1986–2005</td>
            <td>+9 %</td>
            <td>Kategorie 4: +28 %, kategorie 5: +85 %</td>
            <td>Jeden model, 70 let v každém pokusu</td>
          </tr>
          <tr>
            <th scope="row"><SourceLink id={emanuel13}>Emanuel 2013</SourceLink></th>
            <td>Statisticko-dynamický model bouří poháněný pěti klimatickými modely</td>
            <td>Velmi vysoké emise (RCP8.5), vývoj během 21. století</td>
            <td>+10 až +40 %</td>
            <td>Kategorie 3 a vyšší: +40 %</td>
            <td>Rozsah pěti modelů a jejich průměr</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export function TropicalCycloneIntensityProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#vychozi-stav">Kolik silných bouří je dnes a jak se to měří</a></li>
              <li><a href="#proc-silneji">Proč mají bouře v teplejším světě sílit</a></li>
              <li><a href="#vypocet">Jak se síla budoucích bouří počítá</a></li>
              <li>
                <a href="#co-vychazi">Co vychází</a>
                <ul>
                  <li><a href="#podil">Podíl bouří 4. a 5. kategorie</a></li>
                  <li><a href="#pocet">Méně bouří, ale silnějších</a></li>
                  <li><a href="#kategorie">Které kategorie ubývají a které přibývají</a></li>
                  <li><a href="#kdy">Kdy svět této úrovně dosáhne</a></li>
                </ul>
              </li>
              <li><a href="#evropa">Česko a Evropa</a></li>
              <li><a href="#srovnani-s-merenim">Jak výpočty odpovídají měření</a></li>
              <li><a href="#studie">Kde se studie rozcházejí</a></li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          Při globálním oteplení o 2 °C proti letům 1986–2005 dosáhne čtvrté nebo páté kategorie podle mediánu
          dostupných modelových studií asi o 13 % větší podíl tropických cyklon než v tehdejším klimatu. Proti
          předindustriálnímu stavu to odpovídá oteplení zhruba o 2,7 °C. Téměř všechny výpočty s dostatečně jemnou
          mřížkou dávají nárůst podílu, liší se ale jeho velikostí. Dva samostatné výpočty, které článek rozebírá,
          dávají pro silnější oteplení nárůst ještě větší. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E309 a E318)</SourceLink> <SourceLink id={hadcrut}>(HadCRUT5, náš výpočet)</SourceLink>
        </p>
        <p>
          Odpověď se ptá na podíl, a ne na počet, z dobrého důvodu. Většina modelů dává v teplejším světě méně
          tropických cyklon celkem, a proto nemusí přibýt ani těch nejsilnějších. Z těch, které vzniknou, jich ale
          nejvyšší síly dosáhne větší část. Článek nejdřív ukáže, kolik silných bouří je dnes a jak se jejich síla
          měří. Pak vysvětlí, proč mají bouře v teplejším světě sílit, jak se jejich budoucí síla počítá, co výpočty
          dávají a jak obstály proti měřením.
        </p>

        <h2 id="vychozi-stav">Kolik silných bouří je dnes a jak se to měří</h2>
        <p>
          Tropická cyklona je rotující bouře, která vzniká nad teplým tropickým mořem. V Atlantiku a ve východním
          Pacifiku se jí říká hurikán, v západním Pacifiku tajfun. Sílu bouře udává nejvyšší trvalá rychlost větru,
          tedy rychlost zprůměrovaná za jednu minutu ve výšce 10 metrů nad hladinou. Podle ní se bouře řadí do pěti
          kategorií Saffirovy–Simpsonovy stupnice. <SourceLink id={emanuel13}>(Emanuel 2013, oddíl Technique and Models)</SourceLink> <SourceLink id={scale}>(NOAA, Národní středisko pro hurikány)</SourceLink>
        </p>
        <ScaleTable />
        <p>
          Bouře, jejichž vítr nedosáhne 119 kilometrů za hodinu, se označují jako tropické bouře a v tomto článku
          jim patří nultá kategorie. Čtvrtá kategorie začíná na 209 kilometrech za hodinu, tedy přibližně 58 metrech
          za sekundu. Projekce zařazují bouři podle nejvyšší síly, které za celý život dosáhne. Bouře, která
          jediný den překročí hranici čtvrté kategorie, se tak počítá mezi bouře 4. a 5. kategorie, i když většinu
          života byla slabší. <SourceLink id={scale}>(NOAA, Národní středisko pro hurikány)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 4)</SourceLink>
        </p>
        <p>
          Na webu zatím chybí článek v Pozorování, který by měření síly bouří vykládal, a proto jej stručně
          popíšeme zde. Ve všech oblastech, kde tropické cyklony vznikají, se jejich síla už
          přes 40 let odhaduje ze snímků z geostacionárních družic Dvorakovou metodou, podle uspořádání oblačnosti
          a teploty vrcholků oblaků. Meteorologické služby jednotlivých oblastí ukládají odhady polohy a síly každých
          šest hodin a světový archiv IBTrACS je spojuje do jednoho souboru.{" "}
          <SourceLink id="DOI_10_25921_82ty_9e16">(NOAA: archiv IBTrACS)</SourceLink>{" "}
          Teplotu moře, ze které bouře čerpají energii, popisuje
          oddíl <Link className="text-link" href={`${observation}/#mereni-profilu`}>o měření teploty oceánu</Link>.
          {" "}<SourceLink id={kossin}>(Kossin a kol. 2020, oddíly Development of the ADT-HURSAT Data a Methods)</SourceLink>
        </p>
        <p>
          Spojený archiv má pro zkoumání změn vážnou vadu. Družice, přístroje i postupy odhadu se během desetiletí
          měnily a v různých oblastech se měnily jinak. Část zdánlivého zesilování bouří proto může vzniknout jen
          tím, že se síla odhaduje lépe. Autoři jedné analýzy to obešli tak, že sestavili jednotný záznam
          ADT-HURSAT. Všechny družicové snímky z let 1979–2017 převedli na stejné rozlišení 8 kilometrů a stejný
          tříhodinový krok a sílu z nich odhadli jedním automatickým postupem. <SourceLink id={kossin}>(Kossin a kol. 2020, abstrakt a oddíl Development of the ADT-HURSAT Data)</SourceLink>
        </p>
        <p>
          V jednotném záznamu vzrostl ve světě podíl silných hurikánů. Autoři vzali všechny šestihodinové odhady,
          v nichž měla bouře sílu hurikánu, a spočítali, jaká jejich část dosáhla aspoň 3. kategorie. Mezi první
          a druhou polovinou sledovaného období se tento podíl zvýšil z 0,27 na 0,31. Odpovídá to nárůstu asi
          o 8 % za desetiletí, s 95% intervalem od 2 do 15 %. <SourceLink id={kossin}>(Kossin a kol. 2020, oddíl Results a tab. 1)</SourceLink>
        </p>
        <p>
          Jak velkou chybu jednotný záznam odstraňuje, ukazuje srovnání trendů. Podle spojeného archivu meteorologických
          služeb rostl tentýž podíl o 17 % za desetiletí, podle jednotného
          záznamu asi o polovinu pomaleji. Autoři
          z toho usuzují, že zhruba polovina trendu v archivu vznikla změnami techniky, a ne skutečným zesílením.
          {" "}<SourceLink id={kossin}>(Kossin a kol. 2020, oddíl Results)</SourceLink>
        </p>
        <Figure id="graf-mereni" file="mereni" height={360}
          alt="Podíl odhadů síly nad 100 uzly mezi odhady nad 65 uzly vzrostl ve světě z 0,27 v letech 1979–1997 na 0,31 v letech 1998–2017. V severním Atlantiku z 0,18 na 0,34, v jižním Indickém oceánu z 0,21 na 0,28. V severozápadním Pacifiku a severním Indickém oceánu se téměř nezměnil.">
          Naměřený podíl silných hurikánů podle oblastí. Prázdný kroužek je průměr let 1979–1997, plný kroužek let
          1998–2017. Podílem se rozumí část šestihodinových odhadů s větrem aspoň 100 uzlů, tedy 3. kategorie,
          mezi všemi odhady s větrem aspoň 65 uzlů. Jde o měření z jednotného družicového záznamu ADT-HURSAT, bez
          modelů. Průkazný je trend ve světě, v severním Atlantiku a v jižním Indickém oceánu. Graf Klimatologie.eu
          podle tabulky 1 práce <SourceLink id={kossin}>Kossin a kol. (2020)</SourceLink>.
        </Figure>
        <p>
          Nárůst není rovnoměrný. Největší je v severním Atlantiku, kde se podíl zvýšil z 0,18 na 0,34. V severozápadním
          Pacifiku, kde vzniká nejvíc silných bouří, se téměř nezměnil. Velký atlantický nárůst spojují autoři
          s kolísáním během několika desetiletí, na kterém se mohou podílet přirozené děje i lidské aerosoly
          a skleníkové plyny. Jejich podíly nevyčíslili. <SourceLink id={kossin}>(Kossin a kol. 2020, tab. 1 a oddíl Discussion)</SourceLink>
        </p>
        <p>
          Měřený podíl se ale liší od veličiny, na kterou se ptá tento článek. Projekce počítají podíl bouří, které
          za život dosáhnou 4. nebo 5. kategorie. Měření sleduje podíl šestihodinových odhadů s 3. kategorií a vyšší.
          Obě čísla proto nelze přímo porovnávat a článek je dál drží odděleně. Pro výchozí stav v jednotce projekcí
          slouží počty bouří. V letech 1980–2008 vzniklo ve světě v průměru 86,7 tropické cyklony za rok a 15,3
          z nich dosáhlo 4. nebo 5. kategorie. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2)</SourceLink>
        </p>
        <p>
          Z těchto dvou čísel vychází, že dnes dosáhne nejvyšších dvou kategorií asi 18 % tropických cyklon, tedy
          zhruba každá šestá. Jde o náš podíl z počtů uvedených ve studii. Projekce udávají, o kolik procent se
          tento podíl změní proti výchozímu klimatu. Změna o 13 % by tedy znamenala, že místo 18 % bouří dosáhne
          4. nebo 5. kategorie asi 20 % bouří. Tento převod je jen ilustrační, protože každá studie počítá s vlastním
          výchozím stavem svého modelu. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2, náš výpočet)</SourceLink>
        </p>

        <h2 id="proc-silneji">Proč mají bouře v teplejším světě sílit</h2>
        <p>
          Tropická cyklona pracuje jako tepelný stroj. Energii získává výparem z teplého moře: vítr nad hladinou odebírá vodní páru. Pára
          v bouři vystoupá, zkondenzuje a předá vzduchu teplo, které se do ní dostalo při výparu. Teplo pohání
          proudění, které zpětně zesiluje vítr nad mořem a s ním i výpar. Jak výpar a kondenzace předávají teplo
          vzduchu, vysvětluje oddíl <Link className="text-link" href={`${mechanism}/#energie`}>o energii srážek</Link>.
          {" "}<SourceLink id={emanuel99}>(Emanuel 1999)</SourceLink>
        </p>
        <p>
          Z této představy plyne horní mez síly bouře, které se říká potenciální intenzita. Teplo dodané výparem se
          násobí účinností, která závisí na teplotě hladiny moře a teplotě vrcholu bouře, kde vzduch odchází do
          okolí. Mez je tím vyšší, čím je moře teplejší proti vrcholu bouře a čím víc tepla může vítr z moře odebrat. Potenciální intenzita je největší síla, kterou bouře může v daném prostředí trvale
          udržet. Skutečná bouře ji dosáhne jen tehdy, když jí nic nebrání. <SourceLink id={emanuel99}>(Emanuel 1999, rovnice 1)</SourceLink>
        </p>
        <p>
          Skutečné bouře této meze dosahují jen velmi zřídka. Vítr bouře promíchává moře a vynáší k hladině
          chladnější vodu z hloubky, takže bouře si pod sebou sama ochlazuje zdroj energie. U některých bouří
          rozhoduje také rozdílný vítr v různých výškách, který bouři rozvrací. Proto se síly jednotlivých bouří
          rozkládají od tropické bouře až po potenciální intenzitu. <SourceLink id={emanuel99}>(Emanuel 1999)</SourceLink> <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E311)</SourceLink>
        </p>
        <p>
          S oteplováním roste potenciální intenzita ve všech pěti klimatických modelech, které jeden rozbor zjemnil
          na úroveň jednotlivých bouří. Když se horní mez posune výš, posune se celé rozdělení síly bouří k vyšším
          hodnotám. Více bouří tak překročí pevné hranice 4. a 5. kategorie. Posun celého rozdělení nejvyšší síly
          bouří ukazuje například spojený model oceánu a atmosféry s mřížkou 25 km. <SourceLink id={emanuel13}>(Emanuel 2013, oddíl Results)</SourceLink> <SourceLink id={bhatia18}>(Bhatia a kol. 2018, oddíl 4 a obr. 11)</SourceLink>
        </p>
        <p>
          Průměrná nejvyšší síla bouří přitom roste málo. Podle hodnocení patnácti přepočtených odhadů vzroste při
          oteplení o 2 °C asi o 5 %, s rozsahem od 1 do 10 %. Na nejsilnějších bouřích se takový posun projeví
          víc, protože malá změna středu rozdělení posune nad vysokou hranici velkou část jeho okraje. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E310)</SourceLink>
        </p>
        <p>
          Počet bouří řídí jiné děje než jejich sílu. Vznik bouře a z části i její síla závisí na rozdílu větru mezi
          spodní a horní troposférou, na víření okolního proudění a na vlhkosti volné troposféry. Tyto
          vlivy se s oteplováním mění různými směry a modely je počítají různě. Teorie proto dává jasný směr pro
          sílu, ale ne pro počet. Odtud plyne, proč se článek ptá na podíl. <SourceLink id={emanuel13}>(Emanuel 2013, úvod a oddíl Results)</SourceLink>
        </p>

        <h2 id="vypocet">Jak se síla budoucích bouří počítá</h2>
        <p>
          Hlavní překážkou výpočtu je velikost bouře. Oblast nejsilnějšího větru kolem oka bouře měří jen desítky
          kilometrů. Klimatický model počítá počasí v pravidelné mřížce, a co je menší než několik jejích polí,
          neumí zachytit. Modely s mřížkou 100 až 200 km bouře 4. a 5. kategorie obecně nevytvoří vůbec. Proto se
          síla budoucích bouří počítá zvláštními postupy. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E305)</SourceLink>
        </p>
        <p>
          Jak silně záleží na mřížce, ukazuje pokus s naměřenou teplotou moře let 1980–2008. Globální model s mřížkou
          50 km v něm nevytvořil ani jednu bouři 3. a vyšší kategorie. Když autoři každou jeho bouři spočítali
          znovu v hurikánovém modelu s mřížkou 6 km, dostali 12,7 bouře 4. a 5. kategorie za rok. Měření jich ve
          stejných letech zaznamenala 15,3. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2)</SourceLink>
        </p>
        <p>
          Používají se tři postupy. Prvním je globální model atmosféry s jemnou mřížkou, například 25, 28 nebo 60 km.
          U nejhrubší z nich autoři rychlost větru dodatečně opravili, aby rozdělení síly bouří v současném klimatu
          odpovídalo měřením. Druhým postupem je dvoustupňový výpočet. Globální model určí, kde bouře vzniknou, a
          každá bouře se pak spočítá znovu v jemném hurikánovém modelu, který zahrnuje i promíchávání moře.
          {" "}<SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíly 2.1 a 2.3)</SourceLink> <SourceLink id={knutson15}>(Knutson a kol. 2015, abstrakt)</SourceLink>
        </p>
        <p>
          Třetí postup je statisticko-dynamický. Do prostředí spočítaného klimatickým modelem se náhodně vkládají
          zárodky bouří. Zárodky se pohybují s okolním prouděním a jednoduchý model bouře spočítá, zda zesílí, nebo
          zaniknou. Zaniklé se vyřadí a pro každý rok tak vznikne 600 umělých bouří po celém světě. Četnost zárodků se nastaví tak, aby v průměru let 1950–2005 vycházelo
          80 bouří ročně s větrem nad 40 uzlů. Stejná četnost se pak použije pro všechny roky, takže počet bouří,
          které zesílí, určuje jen proměnlivé prostředí. <SourceLink id={emanuel13}>(Emanuel 2013, oddíl Technique and Models)</SourceLink>
        </p>
        <p>
          Všechny tři postupy potřebují zadání budoucího klimatu. Jemné modely atmosféry nepočítají oceán samy.
          Dostávají teplotu hladiny moře, ke které se přičte budoucí oteplení moře podle hrubších spojených modelů.
          Jedna studie použila průměrnou změnu z 13 modelů, druhá z 17 modelů, třetí šest různých vzorů oteplení
          ze šesti modelů. Vzor oteplení určuje, které části oceánu se ohřejí víc. Tím ovlivňuje, kde bouře vznikají
          a jak silné budou. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 1)</SourceLink> <SourceLink id={bhatia18}>(Bhatia a kol. 2018, oddíl 2a)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 2.1)</SourceLink>
        </p>
        <p>
          Výsledek modelu je počasí po desítky let, nikoli seznam bouří. Program proto v každém kroku hledá víry
          s nízkým tlakem a silným větrem, sleduje jejich dráhu a uloží nejvyšší rychlost větru, které každá bouře
          dosáhla. Podle ní bouři zařadí do kategorie. Pak se spočítá podíl bouří 4. a 5. kategorie ve výchozím
          i budoucím klimatu a jejich poměr. Graf ukazuje kroky výpočtu a na jednom pokusu i to, jak vznikne změna
          podílu. <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíly 2 a 4)</SourceLink>
        </p>
        <Figure id="graf-vypoctu" file="vypocet" height={560}
          alt="Pět kroků výpočtu: zadání teploty moře, model atmosféry, hledání bouří, kategorie podle nejvyššího větru a podíl. V příkladu klesne počet všech bouří ze 100 na 67 a počet bouří 4. a 5. kategorie ze 100 na 87. Podíl je 87 děleno 67, tedy 1,30, o 30 % vyšší.">
          Horní část shrnuje kroky výpočtu. Dolní část je skutečný výsledek jednoho pokusu: světlé sloupce jsou
          současné klima, tmavé svět teplejší o 4 °C než před průmyslovou revolucí. Počty jsme převedli na index,
          v němž současnost má hodnotu 100. Výpočet modelu s mřížkou 60 km, průměr 90 budoucích a 100 současných
          výpočtů. Schéma Klimatologie.eu podle oddílů 2 až 4 práce <SourceLink id={yoshida}>Yoshida a kol. (2017)</SourceLink>.
        </Figure>
        <p>
          V tomto pokusu ubylo bouří celkem o 33 % a bouří 4. a 5. kategorie o 13 %. Silných bouří tedy ubylo
          pomaleji než všech. Jejich podíl je poměr obou indexů, 87 děleno 67, a vychází o 30 % vyšší než dnes.
          Změna podílu tak není rozdílem procent, ale podílem dvou poměrů. <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíly 3.1 a 4)</SourceLink>
        </p>
        <p>
          Jednotlivé studie počítají s různým oteplením a s různým výchozím obdobím. Hodnocení jedenácti autorů
          proto přepočetlo výsledky všech studií na společnou úroveň oteplení 2 °C proti letům 1986–2005. Modely
          předchozí generace CMIP5 jí dosahují průměrně kolem roku 2055 při velmi vysokých emisích (RCP8.5). Do
          souhrnu podílu silných bouří zahrnulo jen modely s dostatečně jemnou mřížkou a vynechalo pokusy, ve kterých se
          měnila jen teplota moře nebo jen množství oxidu uhličitého. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E306 a E309)</SourceLink>
        </p>
        <p>
          Výchozí období hodnocení bylo podle souboru HadCRUT5 o 0,71 °C teplejší než léta 1850–1900. Úroveň
          2 °C v hodnocení tedy odpovídá oteplení přibližně o 2,7 °C proti těmto letům. Převod je náš.
          Hodnocení uvádí medián přepočtených výsledků. Z čísel v textu nelze vyčíst rozpětí, které pro podíl
          silných bouří ukazuje jeho obrázek 2c. <SourceLink id={hadcrut}>(HadCRUT5, náš výpočet)</SourceLink> <SourceLink id={knutson20}>(Knutson a kol. 2020, obr. 2c)</SourceLink>
        </p>

        <h2 id="co-vychazi">Co vychází</h2>
        <h3 id="podil">Podíl bouří 4. a 5. kategorie</h3>
        <p>
          Všechny výpočty, které článek rozebírá, dávají vyšší podíl bouří 4. a 5. kategorie. Hodnocení jedenácti
          autorů uvádí pro oteplení o 2 °C proti letům 1986–2005 medián nárůstu 13 %. Téměř všechny projekce
          s mřížkou do 60 km se podle něj shodují na tom, že podíl vzroste. Graf staví medián hodnocení vedle dvou
          samostatných výpočtů. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E309)</SourceLink>
        </p>
        <Figure id="graf-hlavni" file="hlavni-vysledek" height={330}
          alt="Změna podílu tropických cyklon 4. a 5. kategorie: medián hodnocení studií +13 % při oteplení o 2 °C proti letům 1986–2005, model s mřížkou 60 km +30 % při oteplení o 4 °C proti předindustriálnímu stavu, model s mřížkou 6 km +53 % při středních emisích v letech 2081–2100 proti 2001–2020.">
          O kolik procent vzroste podíl tropických cyklon, které dosáhnou 4. nebo 5. kategorie. Tmavý pruh je
          medián studií přepočtených na oteplení o 2 °C v hodnocení <SourceLink id={knutson20}>Knutson a kol. (2020)</SourceLink>.
          Červený pruh je výpočet <SourceLink id={yoshida}>Yoshida a kol. (2017)</SourceLink>, modrý náš přepočet
          z počtů bouří v práci <SourceLink id={knutson15}>Knutson a kol. (2015, tab. 3)</SourceLink>. Každý výsledek
          platí za jiné podmínky uvedené pod názvem. Rozdíl mezi pruhy proto vyjadřuje zároveň různé oteplení
          a různé modely. Studie rozpětí podílu v textu neuvádějí. Celý graf je výpočet, měření v něm není.
          Graf Klimatologie.eu.
        </Figure>
        <p>
          Dva samostatné výpočty dávají větší nárůst, protože počítají se silnějším oteplením. Model s mřížkou
          60 km dává pro svět teplejší o 4 °C než před průmyslovou revolucí podíl vyšší o 30 %. <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 4)</SourceLink>
        </p>
        <p>
          Dvoustupňový výpočet s jemným hurikánovým modelem dává pro konec století při středních emisích (RCP4.5)
          nárůst o 53 %. Toto číslo jsme spočítali z počtu bouří uvedeného ve studii: bouří 4. a 5. kategorie
          přibylo o 28,3 % a všech bouří ubylo o 16,4 %. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 3, náš výpočet)</SourceLink>
        </p>
        <p>
          Velikost nárůstu je méně jistá než jeho směr. Jedenáct autorů hodnocení posuzovalo, jak moc nárůstu
          podílu důvěřují. Tři mu přisoudili vysokou důvěru a osm střední až vysokou. U samotného počtu bouří
          4. a 5. kategorie se jejich názory rozcházely od vysoké po nízkou důvěru. Proč je počet nejistější než
          podíl, ukazuje další oddíl. <SourceLink id={knutson20}>(Knutson a kol. 2020, tab. 1 a s. E309)</SourceLink>
        </p>

        <h3 id="pocet">Méně bouří, ale silnějších</h3>
        <p>
          Podíl silných bouří může vzrůst dvěma cestami. Silných bouří může přibýt, nebo může ubýt slabých.
          Výpočty ukazují obojí a graf staví vedle sebe změnu počtu všech bouří, počtu silných bouří a jejich
          podílu. Na grafu je vidět, že podíl roste i tam, kde silných bouří ubývá. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 3)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 4)</SourceLink>
        </p>
        <Figure id="graf-pocet-a-podil" file="pocet-a-podil" height={430}
          alt="Knutson a kol. 2015: všech bouří −16 %, bouří 4. a 5. kategorie +28 %, jejich podílu +53 %. Yoshida a kol. 2017: všech bouří −33 %, bouří 4. a 5. kategorie −13 %, podílu +30 %. Hodnocení při 2 °C: všech bouří −14 % s rozsahem −28 až +22 %, podílu +13 %.">
          Změna počtu všech tropických cyklon (světlý sloupec), počtu bouří 4. a 5. kategorie (prázdný sloupec)
          a jejich podílu (plný sloupec), vždy proti výchozímu klimatu dané práce. Úsečka u hodnocení je rozsah
          všech odhadů počtu bouří. Medián počtu bouří 4. a 5. kategorie hodnocení v textu neuvádí. Podmínky
          výpočtů jsou stejné jako v předchozím grafu. Výpočty modelů, ne měření. Graf Klimatologie.eu podle
          prací <SourceLink id={knutson15}>Knutson a kol. (2015)</SourceLink>, <SourceLink id={yoshida}>Yoshida a kol. (2017)</SourceLink>{" "}
          a <SourceLink id={knutson20}>Knutson a kol. (2020)</SourceLink>.
        </Figure>
        <p>
          Celkový počet bouří ve výpočtech většinou klesá. Při oteplení o 2 °C vychází medián všech odhadů o 14 %
          nižší, ale jednotlivé odhady sahají od poklesu o 28 % po nárůst o 22 %. Pokles dává velká většina studií.
          Graf proto u počtu bouří ukazuje široké rozpětí, zatímco podíl silných bouří roste téměř ve všech výpočtech.
          {" "}<SourceLink id={knutson20}>(Knutson a kol. 2020, s. E306, E307 a E309)</SourceLink>
        </p>
        <p>
          U počtu silných bouří se výsledky rozcházejí podle mřížky modelu. Hrubší modely s mřížkou kolem 50 až
          60 km dávají spíš méně silných bouří, jemnější modely a statisticko-dynamický postup spíš více. V prvním
          případě převládá úbytek všech bouří, ve druhém zesílení těch, které vzniknou. Hodnocení proto u počtu
          bouří 4. a 5. kategorie nenachází jasný směr. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E308–E309)</SourceLink>
        </p>
        <p>
          Pro člověka na pobřeží je přitom důležitější počet silných bouří než jejich podíl. Podíl odpovídá na
          otázku, jak se mění povaha bouří, počet na otázku, kolik ničivých bouří přijde. Odpověď na druhou otázku
          je nejistější, protože v ní se sčítá nejistý počet všech bouří s jistějším posunem jejich síly.
        </p>

        <h3 id="kategorie">Které kategorie ubývají a které přibývají</h3>
        <p>
          Kde v rozdělení síly bouří změna nastává, ukazuje pokus, který počítal přímo s ustáleným oteplením
          o 1,5 a 2,0 °C. Model atmosféry s jemnou mřížkou v něm počítal po 60 let pro každou úroveň oteplení
          a déle pro historické období. Při vyšší z obou úrovní vzniklo v průměru 67,5 bouře za rok proti 73,4
          v historickém období. <SourceLink id={wehner}>(Wehner a kol. 2018, tab. 1 a text k ní)</SourceLink>
        </p>
        <Figure id="graf-kategorie" file="kategorie" height={380}
          alt="Při oteplení o 2,0 °C ubude za rok 7,2 tropické bouře nulté kategorie a přibude 1,4 bouře 4. kategorie a 1,2 bouře 5. kategorie. Při 1,5 °C přibude 2,1 bouře 4. a 1,2 bouře 5. kategorie. Změny v kategoriích 1 až 3 jsou malé a neprůkazné.">
          Změna průměrného ročního počtu bouří v jednotlivých kategoriích proti historickému období s teplotou
          moře let 1996–2015. Žluté sloupce platí pro oteplení o 1,5 °C, fialové pro 2,0 °C, obojí proti
          předindustriálnímu stavu. Plný sloupec znamená změnu průkaznou na hladině 1 %, prázdný změnu, která
          průkazná není. Studie uvádí střední chybu jen pro celkový počet bouří. Výpočet modelu CAM5, ne měření.
          Graf Klimatologie.eu podle tabulky 1 práce <SourceLink id={wehner}>Wehner a kol. (2018, CC BY 4.0)</SourceLink>.
        </Figure>
        <p>
          Změna se soustřeďuje na oba konce stupnice. Při oteplení o 2,0 °C ubude 7,2 tropické bouře za rok,
          tedy bouří, které nedosáhnou ani 1. kategorie. Přibude 1,4 bouře 4. kategorie a 1,2 bouře 5. kategorie.
          Prostřední kategorie se téměř nemění. Obraz odpovídá posunu rozdělení síly, který popisuje oddíl
          o příčinách. <SourceLink id={wehner}>(Wehner a kol. 2018, tab. 1)</SourceLink>
        </p>
        <p>
          Rozdíl mezi oteplením o 1,5 a 2,0 °C u silných bouří v tomto pokusu průkazný není. Autoři uvádějí, že
          při 1,5 °C výklad komplikuje současná změna znečištění ovzduší jemnými částicemi. Pokus tak dokládá
          nárůst silných bouří už při nízkém oteplení, ale nerozliší, o kolik se obě úrovně liší. <SourceLink id={wehner}>(Wehner a kol. 2018, abstrakt a text k tab. 1)</SourceLink>
        </p>
        <p>
          Spojený model oceánu a atmosféry s jemnou mřížkou dává stejné pořadí změn. Pro konec století při
          středních emisích vychází bouří 4. kategorie o 28 % více a bouří 5. kategorie o 85 % více než na konci
          20. století. Všech bouří je v tomto modelu o 9 % více, takže podíl silných bouří roste i zde. Text studie
          uvádí u celkového počtu 19,1 %, tabulka 9,1 %. Používáme hodnotu z tabulky. <SourceLink id={bhatia18}>(Bhatia a kol. 2018, tab. 1 a oddíl 4a)</SourceLink>
        </p>

        <h3 id="kdy">Kdy svět této úrovně dosáhne</h3>
        <p>
          Hlavní výsledek se vztahuje k úrovni oteplení, ne k roku. Kdy jí svět dosáhne, závisí na emisích.
          Průměr let 2016–2025 byl podle souboru HadCRUT5 o 1,29 °C teplejší než léta 1850–1900. Proti výchozímu
          období hodnocení se tedy svět oteplil asi o 0,6 °C. Zhruba třetina oteplení, ke kterému se vztahuje
          medián nárůstu podílu, už nastala. <SourceLink id={hadcrut}>(HadCRUT5, náš výpočet)</SourceLink>
        </p>
        <p>
          Při velmi vysokých emisích dosáhnou modely CMIP5 oteplení o 2 °C proti letům 1986–2005 průměrně kolem
          roku 2055. Pro střední emise hodnocení rok neuvádí. Při nízkých emisích (RCP2.6) podle něj oteplení
          v tomto století zůstane pod 2 °C. Výsledek pak platí jen pro svět, který této úrovně dosáhne. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E306)</SourceLink>
        </p>

        <h2 id="evropa">Česko a Evropa</h2>
        <p>
          Česko leží daleko od oblastí, kde tropické cyklony vznikají, a projekce jejich síly pro české území
          neexistuje. Do Evropy se ale bouře tropického původu dostávají. Některé atlantické hurikány se po cestě
          na sever změní v bouře mírných šířek a zasáhnou západní Evropu. Pro střední Evropu jsme otevřenou
          projekci jejich vlivu nenašli, a proto popisujeme výpočet pro západní pobřeží. <SourceLink id={haarsma}>(Haarsma a kol. 2013)</SourceLink>
        </p>
        <p>
          Globální model s jemnou mřížkou počítal po 30 let současné klima a klima konce století. Budoucí
          oteplení moře převzal z jiného souboru výpočtů. V srpnu až říjnu vzrostl počet bouří s větrem nad
          32,6 metru za sekundu nad Norskem, Severním mořem a Biskajským zálivem ze 2 na 13. Takový vítr odpovídá
          nejvyššímu stupni Beaufortovy stupnice, tedy síle hurikánu. <SourceLink id={haarsma}>(Haarsma a kol. 2013)</SourceLink>
        </p>
        <Figure id="graf-evropa" file="evropa" height={230}
          alt="V 30 simulovaných sezónách srpen až říjen vznikly nad Norskem, Severním mořem a Biskajským zálivem v současném klimatu 2 bouře o síle hurikánu, v klimatu let 2094–2098 jich bylo 13.">
          Počet bouří o síle hurikánu (vítr nad 32,6 m/s) nad Norskem, Severním mořem a Biskajským zálivem v srpnu
          až říjnu, součet za 30 simulovaných sezón v každém období. Studie neuvádí rozpětí, jde o jeden model
          a dva vzorky po 30 letech. Výpočet modelu EC-Earth, ne měření. Graf Klimatologie.eu podle
          práce <SourceLink id={haarsma}>Haarsma a kol. (2013)</SourceLink>.
        </Figure>
        <p>
          Budoucí bouře tohoto typu mají v modelu téměř všechny tropický původ, zatímco dnešní vznikají hlavně
          v mírných šířkách. Autoři to vysvětlují tím, že se s oteplením moře posune východní okraj oblasti, kde
          hurikány vznikají, asi o 10 stupňů zeměpisné délky k východu. Bouře vzniklé blíž k Evropě k ní snáz
          doputují. <SourceLink id={haarsma}>(Haarsma a kol. 2013)</SourceLink>
        </p>
        <p>
          Výsledek má velké meze. Jde o jeden model s předepsanou teplotou moře, takže chybí ochlazení moře pod
          bouří. Model podceňuje nejsilnější hurikány v současném klimatu a oba vzorky jsou krátké. Pro Česko z něj
          plyne jen to, že bouře tropického původu se v teplejším světě mohou k Evropě dostávat častěji. Jak by to
          změnilo vítr nebo srážky v Česku, žádná otevřená práce nevyčíslila. <SourceLink id={haarsma}>(Haarsma a kol. 2013)</SourceLink>
        </p>

        <h2 id="srovnani-s-merenim">Jak výpočty odpovídají měření</h2>
        <p>
          Výpočty lze zkoušet dvěma způsoby. Prvním je porovnat, kolik silných bouří model vytvoří pro minulá léta,
          s tím, kolik jich bylo naměřeno. Dvoustupňový výpočet, ze kterého pochází nárůst podílu o 53 %, takovou
          zkouškou prošel pro roky 1980–2008. Model dostal naměřenou teplotu moře a jeho bouře autoři porovnali
          s archivy meteorologických služeb. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2)</SourceLink>
        </p>
        <Figure id="graf-srovnani" file="srovnani-s-merenim" height={380}
          alt="Ve světě bylo v letech 1980–2008 naměřeno 15,3 bouře 4. a 5. kategorie za rok, model s mřížkou 6 km jich vytvořil 12,7. V severozápadním Pacifiku 6,9 proti 7,6, v severovýchodním Pacifiku 2,7 proti 0,9, v jižním Indickém oceánu 2,6 proti 1,0.">
          Průměrný počet bouří 4. a 5. kategorie za rok v letech 1980–2008. Plné pruhy jsou měření z archivů HURDAT
          a JTWC, prázdné pruhy výpočet hurikánového modelu s mřížkou 6 km poháněného naměřenou teplotou moře.
          Globální model s mřížkou 50 km, ze kterého hurikánový model vychází, nevytvořil žádnou takovou bouři.
          Studie neuvádí rozpětí průměrů. Popisek tabulky ve studii uvádí roky 1980–2006, text roky 1980–2008.
          Graf Klimatologie.eu podle tabulky 2 práce <SourceLink id={knutson15}>Knutson a kol. (2015)</SourceLink>.
        </Figure>
        <p>
          Ve světě model vytvořil 12,7 bouře 4. a 5. kategorie za rok, měření jich ukazují 15,3. Silné bouře tedy
          mírně podceňuje. V severozápadním Pacifiku, kde vzniká nejvíc silných bouří, se s měřením shoduje dobře.
          Ve východním Pacifiku a v jižním Indickém oceánu vytváří jen asi třetinu naměřeného počtu. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2)</SourceLink>
        </p>
        <p>
          Všech bouří model naopak vytvořil víc, 104 za rok proti 87 naměřeným. Podíl bouří 4. a 5. kategorie
          tak v něm podle našeho výpočtu činí asi 12 %, zatímco v měřeních asi 18 %. Projekce ale neudává podíl
          sám, nýbrž jeho změnu proti výchozímu stavu téhož modelu. Systematická chyba se proto do výsledku
          promítne jen zčásti. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2, náš výpočet)</SourceLink>
        </p>
        <p>
          Podobnou zkouškou prošly i ostatní modely. Spojený model s mřížkou 25 km vytváří víc bouří než měření,
          zhruba o 26 za rok víc než archiv IBTrACS. Rychle zesiluje v něm 42,6 % všech bouří, v měřeních 31 až
          33 %. Model atmosféry s mřížkou 60 km měl rozložení výskytu bouří podobné měřením, ale sílu větru mu
          autoři museli opravit. <SourceLink id={bhatia18}>(Bhatia a kol. 2018, oddíl 3)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíly 2.3 a 3.2)</SourceLink>
        </p>
        <p>
          Druhou zkouškou je změna v čase. Naměřený podíl silných hurikánů ve světě roste, jak ukazuje oddíl
          o výchozím stavu. Autoři měření uvádějí, že nárůst odpovídá očekávání z fyzikálního poznání a z modelových
          výpočtů oteplování. Kvantitativně jej ale s modely neporovnali. Práci, která by naměřený trend podílu
          porovnala s modely přímo, jsme nenašli. <SourceLink id={kossin}>(Kossin a kol. 2020, oddíl Discussion)</SourceLink>
        </p>
        <p>
          Nejblíže má k takové zkoušce rozbor rychlého zesilování bouří, tedy toho, jak rychle bouře během 24 hodin
          zesílí. Většina silných bouří rychlým zesílením během života projde, v archivu IBTrACS 80,6 % bouří 3. a vyšší
          kategorie. <SourceLink id={bhatia18}>(Bhatia a kol. 2018, oddíl 3)</SourceLink>
        </p>
        <p>
          V Atlantiku se v letech 1982–2009 podíl
          případů, kdy bouře za den zesílila o více než 30 uzlů, v obou záznamech přibližně ztrojnásobil. Takový
          trend leží mimo rozsah přirozeného kolísání v modelu s předindustriálním působením. <SourceLink id={bhatia19}>(Bhatia a kol. 2019, oddíl Results)</SourceLink>
        </p>
        <p>
          Stejný model s působením skleníkových plynů a částic ustáleným na úrovni let 1940, 1990 a 2015 dává
          častější rychlé zesilování než s úrovní roku 1860. Pro celý svět však trend v jednotném družicovém záznamu
          za přirozené kolísání nevybočuje a pokusy s postupným vývojem v letech 1982–2009 autorům chyběly. Nárůst
          proto nepřipisují lidské činnosti s jistotou. <SourceLink id={bhatia19}>(Bhatia a kol. 2019, oddíly Results a Discussion)</SourceLink>
        </p>
        <p>
          Pro hlavní odpověď z toho plynou dvě věci. Jemný hurikánový model vytváří silné bouře v počtu blízkém
          měřením, takže změna jejich podílu stojí na nástroji, který silné bouře umí spočítat. Naměřený vývoj
          posledních čtyř desetiletí jde stejným směrem jako projekce. Zda výpočty změnu podceňují, nebo přeceňují,
          ale z dosavadních prací vyčíst nelze.
        </p>

        <h2 id="studie">Kde se studie rozcházejí</h2>
        <p>
          Hlavní číslo stojí na hodnocení, které shrnuje výsledky mnoha studií, a na dvou samostatných výpočtech
          s různými postupy. Jeden používá jemný hurikánový model, druhý globální model atmosféry s opravou větru.
          Oba dávají nárůst podílu silných bouří. Tabulka staví vedle sebe šest prací, ze kterých článek vychází.
          Kvůli rozdílným úrovním oteplení a definicím silné bouře je nelze spojit do jednoho grafu.
        </p>
        <StudyTable />
        <p>
          Nejvýraznější rozpor se týká počtu bouří. Většina modelů dává méně bouří, statisticko-dynamický postup
          dává o 10 až 40 % víc, hlavně v severním Pacifiku. Rozdíl vychází z toho, co určuje vznik bouří. Ve
          statisticko-dynamickém postupu se počet zárodků nemění a počet bouří řídí jen to, kolik zárodků zesílí.
          Autor uvádí, že nárůst zachycuje i ukazatel příznivosti prostředí počítaný z klimatických modelů.
          {" "}<SourceLink id={emanuel13}>(Emanuel 2013, abstrakt a oddíl Results)</SourceLink>
        </p>
        <p>
          Rozpor by rozhodlo měření, zda a jak se mění celkový počet bouří ve světě. Hodnocení uvádí, že měření
          zatím žádný pokles ani nárůst jasně nedokládají. Pro odpověď článku je rozpor méně důležitý, než se
          zdá. Ve statisticko-dynamickém výpočtu přibývá bouří 3. a vyšší kategorie o 40 %, tedy víc než bouří
          celkem, a podíl silných bouří tak roste i v něm. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E307)</SourceLink> <SourceLink id={emanuel13}>(Emanuel 2013, oddíl Results)</SourceLink>
        </p>
        <p>
          Druhý rozdíl se týká velikosti nárůstu. Jemný dvoustupňový výpočet dává při středních emisích větší
          nárůst než model s mřížkou 60 km při oteplení o 4 °C, přestože počítá s menším oteplením. Možným
          vysvětlením je mřížka. Hurikánový model s mřížkou 6 km zachytí oko bouře a nejsilnější vítr lépe než
          model s mřížkou 60 km, jehož vítr se opravuje statisticky. Studie se liší i zadaným oteplením moře. U modelu
          s mřížkou 60 km byl rozdíl mezi šesti vzory oteplení hlavním zdrojem nejistoty v jednotlivých oceánech.
          Zda vysvětluje i rozdíl světových čísel, studie neuvádí. <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 4)</SourceLink> <SourceLink id={knutson15}>(Knutson a kol. 2015, abstrakt)</SourceLink>
        </p>
        <p>
          Nezávislost prací je jen částečná. Všechny jemné výpočty přebírají budoucí teplotu moře z modelů stejné
          generace CMIP5, a pokud tyto modely chybují ve vzoru oteplení oceánu, chyba se přenese do všech. Liší
          se ale modely atmosféry, mřížky a postupy výpočtu bouří. Shoda ve směru změny podílu tak má větší váhu
          než shoda ve velikosti, kterou ovlivňuje sdílené zadání. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 1)</SourceLink> <SourceLink id={bhatia18}>(Bhatia a kol. 2018, oddíl 2a)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 2.1)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Na směru odpovědi se výpočty shodují, protože vychází z fyziky tepelného stroje a ukazují jej modely
          s různými mřížkami a postupy. Velikost nárůstu je nejistá ze tří důvodů. Modely se liší mřížkou
          a schopností vytvořit nejsilnější bouře, zadání budoucí teploty moře pochází ze stejné generace modelů
          a hodnocení uvádí jen medián přepočtených studií. Jemné modely navíc dosud nebyly porovnány s naměřeným
          trendem podílu silných bouří. Pokud se voda pod hladinou otepluje pomaleji než hladina, ochlazuje bouře
          moře pod sebou víc a nárůst její síly může být menší.
        </p>
        <details className="method-details">
          <summary>Rozbor hlavních nejistot</summary>
          <p>
            <strong>Mřížka modelu.</strong> Modely s mřížkou 100 až 200 km bouře 4. a 5. kategorie nevytvoří
            a i model s mřížkou 50 km jich v pokusu nevytvořil žádnou. Hodnocení proto zahrnulo jen modely
            s mřížkou do 60 km. U modelů blízko této hranice záleží výsledek na statistické opravě větru, která
            předpokládá, že se chyba modelu s oteplením nemění. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E305 a E309)</SourceLink> <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 2.3)</SourceLink>
          </p>
          <p>
            <strong>Přepočet na 2 °C.</strong> Hodnocení přepočetlo výsledky studií na stejnou úroveň oteplení,
            způsob přepočtu ale v textu podrobně nepopisuje. Rozpětí přepočtených výsledků ukazuje jen obrázek 2c.
            Náš převod úrovně na oteplení 2,7 °C proti letům 1850–1900 závisí na souboru HadCRUT5. Jiný soubor měření
            by dal hodnotu o několik setin stupně odlišnou. <SourceLink id={knutson20}>(Knutson a kol. 2020, s. E306)</SourceLink> <SourceLink id={hadcrut}>(HadCRUT5)</SourceLink>
          </p>
          <p>
            <strong>Teplota moře a vazba s oceánem.</strong> Jemné modely atmosféry dostávají teplotu moře předepsanou
            a ochlazení pod bouří počítají jen některé, například hurikánový model s mřížkou 6 km. Pomalejší oteplení
            vody pod hladinou než na hladině zmenšilo ve výpočtech citovaných v hodnocení nárůst síly bouří asi
            o 10 až 15 %.
            Vzor budoucího oteplení moře se mezi modely liší a u modelu s mřížkou 60 km je hlavním zdrojem
            nejistoty v jednotlivých oceánech.
            {" "}<SourceLink id={knutson20}>(Knutson a kol. 2020, s. E310–E311)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017, oddíl 4)</SourceLink>
          </p>
          <p>
            <strong>Malý počet silných bouří.</strong> Bouří 4. a 5. kategorie je ve světě asi 15 za rok. Ve dvacetiletém
            pokusu jich jemný model vytvořil 244 v současném a 313 v budoucím klimatu. Při takovém počtu ovlivňuje
            výsledek i náhodné kolísání. Podíl silných bouří v jednotlivých oceánech je proto mnohem nejistější
            než světový průměr. <SourceLink id={knutson15}>(Knutson a kol. 2015, tab. 2 a text k tab. 3)</SourceLink>
          </p>
          <p>
            <strong>Měření pro zkoušku.</strong> Spojený archiv meteorologických služeb obsahuje umělé trendy ze změn
            techniky. Jednotný družicový záznam je odstraňuje, ale měří podíl šestihodinových odhadů 3. a vyšší
            kategorie, ne podíl bouří 4. a 5. kategorie. Atlantický nárůst autoři spojují s mnohaletým
            kolísáním, které může mít přirozené i lidské příčiny. <SourceLink id={kossin}>(Kossin a kol. 2020, oddíly Results a Discussion)</SourceLink>
          </p>
          <p>
            <strong>Evropa.</strong> Výsledek pro bouře tropického původu u západní Evropy stojí na jednom modelu,
            dvou třicetiletých vzorcích a předepsané teplotě moře. Druhou práci, která by jej potvrdila, článek
            nemá. <SourceLink id={haarsma}>(Haarsma a kol. 2013)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Při oteplení o 2 °C proti letům 1986–2005, tedy asi o 2,7 °C proti předindustriálnímu stavu, vychází
            podíl tropických cyklon, které dosáhnou 4. nebo 5. kategorie, podle mediánu studií asi o 13 % vyšší.
            Samostatné výpočty pro silnější oteplení dávají nárůst ještě větší. Dnes dosáhne těchto kategorií
            asi každá šestá bouře. <SourceLink id={knutson20}>(Knutson a kol. 2020)</SourceLink> <SourceLink id={yoshida}>(Yoshida a kol. 2017)</SourceLink> <SourceLink id={knutson15}>(Knutson a kol. 2015)</SourceLink>
          </p>
          <p>
            Bouře sílí, protože teplejší moře zvyšuje horní mez jejich síly a celé rozdělení síly se posouvá
            výš. Celkový počet bouří ve většině výpočtů klesá, s mediánem 14 % a širokým rozpětím. Ubývá hlavně
            slabých bouří, a proto podíl silných roste i tam, kde jejich počet klesá. Při oteplení o 2,0 °C ubude
            v jednom pokusu 7,2 tropické bouře za rok a přibude 2,6 bouře 4. a 5. kategorie. <SourceLink id={emanuel99}>(Emanuel 1999)</SourceLink> <SourceLink id={wehner}>(Wehner a kol. 2018)</SourceLink>
          </p>
          <p>
            Jemný hurikánový model vytváří silné bouře v počtu blízkém měřením, ve světě 12,7 za rok proti
            naměřeným 15,3. Jednotný družicový záznam ukazuje, že podíl silných hurikánů v letech 1979–2017 rostl
            asi o 8 % za desetiletí. S modely jej ale dosud nikdo kvantitativně neporovnal. U západní Evropy může
            v teplejším světě přibývat bouří tropického původu o síle hurikánu, pro Česko projekce neexistuje.
            {" "}<SourceLink id={knutson15}>(Knutson a kol. 2015)</SourceLink> <SourceLink id={kossin}>(Kossin a kol. 2020)</SourceLink> <SourceLink id={haarsma}>(Haarsma a kol. 2013)</SourceLink>
          </p>
          <p>
            Na směr odpovědi se lze spolehnout. Dokládá jej teorie, shodují se na něm modely s různými postupy
            a hodnotitelé mu přisoudili střední až vysokou důvěru. Na velikost nárůstu méně, protože závisí na
            mřížce modelu a na zadaném oteplení moře a měření ji zatím neověřila. Počet silných bouří je nejistější
            než jejich podíl.
          </p>
        </div>
      </div>
    </article>
  );
}
