import Link from "next/link";
import { SourceLink } from "./SourceLink";

const seattleDays = [
  { day: "5. června", maximum: "18,9", visits: 12 },
  { day: "6. června", maximum: "12,8", visits: 12 },
  { day: "7. června", maximum: "17,2", visits: 9 },
  { day: "26. června", maximum: "38,9", visits: 20 },
  { day: "27. června", maximum: "40,0", visits: 29 },
  { day: "28. června", maximum: "42,2", visits: 64 },
];

export function HeatEmergencyVisitsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="horko-a-zdravi">Co má teplota na letišti společného s návštěvou pohotovosti?</h2>
        <p>
          Na letišti Seattle–Tacoma naměřili 28. června 2021 nejvyšší denní teplotu 42,2 °C.
          V širší oblasti při hranici USA s Kanadou přesáhl{" "}
          <Link href="/pozorovani/vlny-veder/#severni-amerika-2021">průměr denních maxim</Link>{" "}
          za této vlny veder všechny předchozí hodnoty v teplotní řadě od roku 1950. Oba údaje
          popisují venkovní podmínky. O tom, jak se vedlo člověku v práci nebo doma,
          vypovídá až jiný druh záznamu.{" "}
          <SourceLink id="DATA_NOAA_Seattle_Tacoma_TMAX_2021_06">(denní měření NOAA)</SourceLink>{" "}
          <SourceLink id="DOI_10_1038_s41467_024_48280_7">(Leach a kol. 2024, obrázek 1)</SourceLink>
        </p>
        <p>
          Při silném pocení tělo ztrácí vodu a soli. Při větší ztrátě může člověk pociťovat slabost,
          závratě nebo nevolnost. Když se tělo už nedokáže ochladit, může jeho teplota rychle
          stoupnout a člověk může dostat úpal.
          Když člověk vyhledá nemocniční pohotovost, zdravotníci zapíší důvod návštěvy a při jejím
          ukončení také diagnózu. Právě v těchto zápisech lze hledat následky horka.{" "}
          <SourceLink id="WEB_NIOSH_Heat_Related_Illnesses">(NIOSH, přehled onemocnění z horka)</SourceLink>{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(Schramm a kol. 2021)</SourceLink>
        </p>

        <h2 id="ctyri-staty">Šest dnů, na které připadly čtyři pětiny návštěv kvůli horku</h2>
        <p>
          Paul Schramm a jeho kolegové z amerických Středisek pro kontrolu a prevenci nemocí (CDC)
          prošli hlášení z pohotovostí v Oregonu, Washingtonu, Idahu a na Aljašce. Návštěvy
          související s vysokou venkovní teplotou vyhledali podle slov v popisu potíží a podle
          zaznamenaných diagnóz. Jedna návštěva se počítala jednou. Pokud se člověk na pohotovost
          vrátil, přibyla další návštěva. Lidé, kteří potíže zvládli doma, se do hlášení nedostali.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(Schramm a kol. 2021)</SourceLink>
        </p>
        <p>
          Za květen a červen 2021 tak pohotovosti zachytily <strong>3 504 návštěv kvůli horku</strong>.
          Od 25. do 30. června jich bylo <strong>2 779</strong>. Když vydělíme 2 779 číslem 3 504,
          vyjde zhruba 79 %. Ze všech návštěv kvůli horku za dva měsíce tak čtyři z pěti
          připadly na pouhých šest dnů.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(počty ve zprávě CDC)</SourceLink>
        </p>
        <p>
          V hlášeních ze všech zapojených pohotovostí dosáhl počet vrcholu 28. června,
          kdy jich bylo 1 090. Pro srovnání mezi roky autoři vybrali pouze pracoviště,
          která podávala hlášení pravidelně a měla dostatečně úplné údaje o diagnózách.
          V tomto užším souboru napočítali 1 038 návštěv v den vrcholu a devět ve stejný den roku
          2019. Rok 2019 zvolili proto, že v roce 2020 pandemie změnila, kdy lidé vyhledávali péči.
          Výběr stejných pracovišť omezuje vliv toho, kolik nemocnic právě posílalo údaje.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(denní graf CDC a poznámka k výběru pracovišť)</SourceLink>
        </p>

        <h2 id="tri-nemocnice">Co zaznamenaly tři nemocnice v Seattlu?</h2>
        <p>
          Zachary Wettstein a jeho kolegové porovnali ve třech nemocnicích dvě soboty, dvě neděle
          a dvě pondělí. Jedna trojice dnů připadla na vrchol veder, druhá na mírnější počasí
          o tři týdny dříve. Tím srovnali stejné dny v týdnu v jednom měsíci. U dospělých hledali
          v záznamech o návštěvě přímé účinky horka, dehydrataci a poruchy hospodaření těla
          s tekutinami a solemi. Dehydrataci ovšem mohou způsobit i jiná onemocnění.{" "}
          <SourceLink id="DOI_10_1002_emp2_13098">(Wettstein a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(výběr diagnóz v tabulce S6)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="seattle-podklady">
              <caption>Návštěvy dospělých se sledovanými diagnózami ve třech nemocnicích v Seattlu, červen 2021</caption>
              <thead>
                <tr>
                  <th scope="col">Datum</th>
                  <th scope="col">Maximum na letišti (°C)</th>
                  <th scope="col">Návštěvy</th>
                </tr>
              </thead>
              <tbody>
                {seattleDays.map(({ day, maximum, visits }) => (
                  <tr key={day}>
                    <th scope="row">{day}</th>
                    <td>{maximum}</td>
                    <td>{visits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="seattle-podklady">
            Počty návštěv lze odečíst v řádcích Saturday, Sunday a Monday ze sloupců „HRI ED
            Encounters“ v příloze studie. Teploty pocházejí ze sloupce TMAX v denních údajích
            stanice Seattle–Tacoma (USW00024233).{" "}
            <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(tabulka S4)</SourceLink>{" "}
            <SourceLink id="DATA_NOAA_Seattle_Tacoma_TMAX_2021_06">(teploty ve formátu CSV)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Součtem prvních tří řádků dostaneme <strong>33 návštěv</strong> se sledovanými
          diagnózami. Poslední tři řádky, tedy dny veder, dávají <strong>113 návštěv</strong>. Přitom
          celkový počet hodnocených návštěv dospělých ze všech příčin stoupl jen z 888 na 909.
          Změnilo se tedy hlavně to, s čím lidé na pohotovost přicházeli. Podíl návštěv se
          sledovanými diagnózami vzrostl z 3,7 % na 12,4 %.{" "}
          <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(součty v tabulce S2)</SourceLink>
        </p>

        <p>
          Záleží na tom, které dny pro srovnání vybereme. Autoři proto využili také denní počty
          za celý předchozí úsek od 1. do 25. června. V modelu, který zohlednil dosavadní vývoj
          a denní maxima teploty, odhadli nárůst spojený s vlnou veder na <strong>21,7 návštěvy
          za den</strong> ve třech nemocnicích. Statistická nejistota tohoto odhadu odpovídá
          rozmezí 14,7 až 28,6 návštěvy denně (95% interval spolehlivosti). Nárůst je tedy
          patrný i při delším srovnání.{" "}
          <SourceLink id="DOI_10_1002_emp2_13098">(Wettstein a kol. 2024, obrázek 1A)</SourceLink>{" "}
          <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(výsledek modelu v tabulce S5)</SourceLink>
        </p>

        <h2 id="podil-otepleni">Kolik z těchto návštěv lze připsat změně klimatu?</h2>
        <p>
          Oba rozbory zachytily nárůst právě za veder, i když týmy použily jinou definici případu
          a jiné srovnávací období. Seattle leží ve státě Washington a jeho návštěvy mohou být
          i v regionálním souboru. Obě čísla proto nelze sčítat. Rozdíl 80 návštěv ve třech
          nemocnicích říká, o kolik více jich lékaři zaznamenali oproti vybraným červnovým dnům.
          Samotné srovnání neurčuje příčinu každé z nich.{" "}
          <SourceLink id="DOI_10_1002_emp2_13098">(Wettstein a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(Schramm a kol. 2021)</SourceLink>
        </p>
        <p>
          Pro teplotu existuje ještě jiné srovnání. Nicholas Leach a jeho kolegové{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#predpoved-2021">zopakovali předpověď téže vlny veder</Link>{" "}
          s nižší koncentrací CO₂ a s teplotou oceánu a rozsahem mořského ledu upravenými podle
          předindustriálních podmínek. Za každý den zprůměrovali nejvyšší teploty nad pevninou
          v oblasti při americko-kanadské hranici. Odhadli, že oteplení způsobené člověkem zvýšilo
          vrchol této řady o <strong>1,3 °C</strong>. Prostřední dvě třetiny
          jejich odhadů ležely mezi 0,7 a 1,6 °C.{" "}
          <SourceLink id="DOI_10_1038_s41467_024_48280_7">(Leach a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DOI_10_5281_zenodo_10728125">(zpracovaná data a kód k obrázkům studie)</SourceLink>
        </p>
        <p>
          Pro odhad počtu návštěv připadajících na lidské oteplování bychom potřebovali vědět,
          jak se počet ošetření v těchto nemocnicích mění s místní teplotou.
          Pak bychom mohli srovnat očekávaný počet při skutečném průběhu teplot s počtem při
          průběhu, jaký by na stejném místě nastal bez lidského oteplování. Uvedené zdravotnické
          studie takový výpočet neprovedly.
        </p>
        <details className="method-details">
          <summary>Co lze ve zdravotnických údajích přezkoumat?</summary>
          <p>
            V Seattlu vyšli autoři z 2 103 návštěv. Vyřadili 57 návštěv lidí mladších 18 let
            a 249 návštěv, u nichž nebylo možné zařadit diagnózu. Zbývajících 1 797 odpovídá
            součtu 888 a 909. Z veřejné přílohy lze zkontrolovat denní počty, součty za obě
            období a použitý seznam diagnóz. Ke kontrole toho, jak byla zařazena konkrétní
            návštěva, by byly potřeba chráněné nemocniční záznamy. Jejich zpřístupnění podléhá
            dohodě s Washingtonskou univerzitou v Seattlu.{" "}
            <SourceLink id="DOI_10_1002_emp2_13098">(výběr záznamů a dostupnost údajů)</SourceLink>
          </p>
          <p>
            V regionální síti se podrobnost popisu potíží může mezi pracovišti lišit. Oba
            rozbory navíc zachycují jen lidi, kteří přišli na zapojené pohotovosti. Pro výpočet
            rizika na jednoho obyvatele bychom potřebovali znát i počet obyvatel, kterým tyto
            pohotovosti poskytují péči. Teplota na letišti zase neříká, jakému horku byl každý člověk
            vystaven a jak dlouho.{" "}
            <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(omezení regionálního sledování)</SourceLink>{" "}
            <SourceLink id="DOI_10_1002_emp2_13098">(omezení nemocniční studie)</SourceLink>
          </p>
        </details>

        <div className="method-conclusion">
          <p>
            Nárůst návštěv za veder je vidět v regionálních hlášeních i v denních záznamech tří
            nemocnic. V Seattlu se nejvíce návštěv se sledovanými potížemi soustředilo do
            nejteplejšího dne. Pro tuto událost máme také odhad, o kolik lidské oteplování
            zvýšilo teplotu. Kolika ošetřením by se při mírnějším vedru předešlo, zůstává otevřené.
          </p>
        </div>
      </div>
    </article>
  );
}
