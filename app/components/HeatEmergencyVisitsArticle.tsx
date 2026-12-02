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

const hospitalDays = [
  { city: "Gaborone", other: { days: 417, visits: 25404 }, hot: { days: 42, visits: 2884 } },
  { city: "Karáčí", other: { days: 2714, visits: 427708 }, hot: { days: 68, visits: 11625 } },
];

const oneDecimal = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function HeatEmergencyVisitsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="cesko">Co zachytily české urgentní příjmy?</h2>
        <p>
          Při vedrech v červnu 2026 hlásila Fakultní nemocnice Ostrava přibližně o pětinu více pacientů.
          Fakultní nemocnice Brno ve stejné době výraznější nárůst nepozorovala. Ministerstvo
          zdravotnictví zveřejnilo hlášení obou nemocnic 26. června. Neuvedlo výchozí počty ani
          období, vůči kterému nemocnice změnu posuzovaly. Hlášení tak vypovídají o zkušenosti těchto
          pracovišť. Celostátní odhad vyžaduje údaje sbírané delší dobu stejným způsobem.{" "}
          <SourceLink id="WEB_MZCR_Vedra_Urgentni_Prijmy_2026">(Ministerstvo zdravotnictví ČR, 2026)</SourceLink>
        </p>
        <p>
          Christine Le Thi a její kolegové z OECD porovnali návštěvy urgentních příjmů při
          mimořádně teplém a obvyklém počasí. Sledovali přehřátí, dehydrataci a příliš nízkou
          hladinu sodíku v krvi. Pro Česko vyšel v nejteplejší desetině týdnů proti týdnům kolem
          středu teplotního rozdělení odhad <strong>o 0,9 návštěvy více na 100 000 obyvatel
          za týden</strong>. Týdenní průměry teplot v nejteplejší skupině ležely mezi 19,6 a
          24,8 °C, ve srovnávací skupině mezi 6,3 a 8,9 °C. Výsledek se týká vybraných diagnóz.
          Výsledková tabulka 4.1 označuje český údaj
          jako týdenní, zatímco tabulka 3.1 popisuje česká hlášení jako roční. Z publikovaných
          tabulek proto nelze samostatně sestavit českou týdenní řadu.{" "}
          <SourceLink id="DOI_10_1787_9119ebd1_en">(Le Thi a kol. 2025, tabulky 3.1, 3.3 a 4.1)</SourceLink>
        </p>
        <p>
          Jinou část péče zachytil tým Tomáše Janoše. Spojil denní teploty s <strong>8 634 643
          výjezdy záchranky</strong> k pacientům v 76 okresech a v Praze v letech
          2010–2019. Nejmenší počet výjezdů vyšel v souhrnném modelu při průměrné denní teplotě
          7,9 °C. Teplotám nad tímto minimem autoři připsali přibližně 2,3 % všech výjezdů
          (95% interval přibližně 2,2 až 2,5 %). Patří sem i mírně teplé dny.
          Posádka mohla člověka ošetřit na místě, takže výjezd se nemusí objevit mezi návštěvami nemocnice.{" "}
          <SourceLink id="DOI_10_1093_ije_dyaf051">(Janoš a kol. 2025, obrázky 1 a 5)</SourceLink>
        </p>
        <h3 id="horko-a-zdravi">Jak se horko projeví u člověka</h3>
        <p>
          V Česku vzrostl průměrný počet{" "}
          <Link href="/pozorovani/vlny-veder/#vedra-v-cesku">tropických dnů</Link> s teplotou
          alespoň 30 °C z pěti ročně v letech 1961–1990 na přibližně jedenáct v letech 1991–2020.
          Člověk při silném pocení ztrácí vodu a soli. Mohou se objevit slabost, závratě nebo
          nevolnost. Když se tělo nedokáže ochladit, může dojít k úpalu. Souvislost s počasím
          pak mohou zdravotníci zachytit v popisu potíží nebo v diagnóze. Dehydratace sama má
          ovšem i jiné příčiny.{" "}
          <SourceLink id="WEB_Cesky_hydrometeorologicky_us_Vlny_veder_v_historii_a_dnes_27ba4cfb">(ČHMÚ, 2026)</SourceLink>{" "}
          <SourceLink id="WEB_NIOSH_Heat_Related_Illnesses">(NIOSH, přehled onemocnění z horka)</SourceLink>
        </p>

        <h2 id="evropa">Ve Francii přibylo starších pacientů. Co ukázalo pět let v Londýně?</h2>
        <p>
          Loïc Josseran a jeho kolegové porovnali 18 dnů v červenci 2006, kdy alespoň v části
          Francie platila výstraha před vedrem, se 74 ostatními dny téhož léta. Na 49 pohotovostech
          připadalo na den výstrahy průměrně 4 558 návštěv oproti 4 511 jindy. Tento rozdíl za všechny
          věkové skupiny nebyl statisticky průkazný. U lidí ve věku 75 let a více už nárůst rozlišili.
          Denní průměr stoupl ze 446 na 477 návštěv a častěji se mezi diagnózami objevovalo přehřátí
          a dehydratace. Samotný součet všech návštěv by tuto změnu skryl.{" "}
          <SourceLink id="DOI_10_1186_1472_6947_9_14">(Josseran a kol. 2009, tabulky 2 a 4)</SourceLink>
        </p>
        <p>
          V Londýně porovnali Ines Corcuera Hotz a Shakoor Hajat teploty s 13,4 milionu návštěv
          pohotovostí od dubna 2007 do března 2012. Zohlednili roční dobu a obvyklé rozdíly mezi
          dny v týdnu. Při zvýšení teploty zprůměrované za den návštěvy a dva předchozí dny
          o 1 °C vzrostl odhadovaný denní počet návštěv ze všech příčin o 1,0 %
          (95% interval spolehlivosti 0,8 až 1,4 %). Delší řada tak zachytila i malou změnu
          celkové návštěvnosti, kterou je během jediné vlny veder těžší rozeznat.{" "}
          <SourceLink id="DOI_10_3390_ijerph17061957">(Corcuera Hotz a Hajat 2020, tabulka 2)</SourceLink>
        </p>

        <h2 id="gaborone-a-karaci">Kolik lidí přišlo po prudkém oteplení v Gaborone a v Karáčí?</h2>
        <p>
          Stejných 30 °C může přijít po několika chladných týdnech nebo po měsíci podobně teplého
          počasí. Naomi van der Linden a její kolegové proto v 18 nemocnicích v pěti zemích
          zjišťovali, co se stane při náhlém oteplení. Použili mimo jiné hranici, při níž
          průměrná teplota za tři dny převýšila průměr za předchozích třicet dnů nejméně o 4 °C.
          Ve veřejných datech lze podle této hranice rozdělit dny a sečíst všechny návštěvy zvlášť pro
          nemocnici Princess Marina v botswanském Gaborone a nemocnici Aga Khan v pákistánském Karáčí.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0214242">(van der Linden a kol. 2019)</SourceLink>{" "}
          <SourceLink id="DOI_10_7910_DVN_QHPZOX">(denní údaje nemocnic)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="dve-nemocnice-podklady">
              <caption>Průměrný počet návštěv za den na jedné pohotovosti</caption>
              <thead>
                <tr><th scope="col">Město</th><th scope="col">Ostatní dny</th><th scope="col">Po oteplení</th></tr>
              </thead>
              <tbody>
                {hospitalDays.map(({ city, other, hot }) => (
                  <tr key={city}>
                    <th scope="row">{city}</th>
                    <td>{oneDecimal.format(other.visits / other.days)}</td>
                    <td>{oneDecimal.format(hot.visits / hot.days)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="dve-nemocnice-podklady">
            Vlastní přepočet z denních záznamů s údajem o návštěvnosti i teplotním rozdílu.
            V Gaborone připadlo na obě skupiny 417 a 42 dnů v letech 2015–2016, v Karáčí
            2 714 a 68 dnů v letech 2009–2016. Prázdné záznamy jsme vynechali, zaznamenanou nulu započítali.{" "}
            <SourceLink id="DOI_10_7910_DVN_QHPZOX">(původní tabulka v Harvard Dataverse)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V Gaborone například připadlo na 42 dnů po oteplení 2 884 návštěv. Podělením vyjde
          průměr 68,7 návštěvy za den. V obou nemocnicích přišlo po prudkém oteplení více lidí.
          Jde o prosté denní průměry. Svou roli mohl hrát také den v týdnu a dvě městské nemocnice
          zachycují jen část obyvatel svých zemí.
        </p>
        <p>
          Mnohem širší území prozkoumal Wenhua Yu se spoluautory. Ve více než 100 milionech letních návštěv
          z let 2000–2019 porovnali počasí v den návštěvy s počasím ve stejné dny v týdnu téhož měsíce a roku.
          Ve všech pěti sledovaných oblastech rostla za velmi horkých dnů šance na návštěvu.
          Soubor zahrnoval brazilské regiony, část Kanady, Nový Jižní Wales v Austrálii,
          Nový Zéland a šest městských oblastí Tchaj-wanu. Nejteplejších pět procent místních dnů
          přitom v každé oblasti znamenalo jinou teplotu. Souvislost se měnila i v čase.
          V Novém Jižním Walesu ve druhé části sledovaného období zeslábla, v brazilských
          regionech naopak zesílila.{" "}
          <SourceLink id="DOI_10_1038_s41467_026_73338_z">(Yu a kol. 2026, obrázky 3 až 5)</SourceLink>
        </p>

        <h2 id="ctyri-staty">Proč na severozápadě USA napočítali za stejný den 1 090 i 1 038 návštěv?</h2>
        <p>
          Při <Link href="/pozorovani/vlny-veder/#severni-amerika-2021">vlně veder v červnu 2021</Link>{" "}
          naměřili na letišti Seattle–Tacoma 42,2 °C. Americká síť v Oregonu, Washingtonu,
          Idahu a na Aljašce hledala v hlášeních jak zmínky o horku v důvodu návštěvy, tak diagnózy
          spojené s vysokou venkovní teplotou. Když se jeden člověk vrátil podruhé, vznikl další
          záznam. Z 3 504 návštěv kvůli horku za květen a červen jich 2 779 připadlo na šest dnů
          od 25. do 30. června.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(Schramm a kol. 2021)</SourceLink>{" "}
          <SourceLink id="DATA_NOAA_Seattle_Tacoma_TMAX_2021_06">(měření NOAA)</SourceLink>
        </p>
        <p>
          V den vrcholu 28. června zaznamenala všechna zapojená pracoviště 1 090 návštěv kvůli horku.
          Pro meziroční srovnání vybrali autoři jen pohotovosti s pravidelným a dostatečně úplným
          hlášením. V nich napočítali <strong>1 038 návštěv oproti devíti</strong> dne 28. června
          2019. Rok 2020 vynechali kvůli změnám ve vyhledávání péče za pandemie.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(denní graf CDC a výběr pracovišť)</SourceLink>
        </p>
        <h3 id="tri-nemocnice">Šest konkrétních dnů v Seattlu</h3>
        <p>
          Ve třech nemocnicích v Seattlu porovnali lékaři sobotu až pondělí na vrcholu veder
          se stejnými dny v týdnu o tři týdny dříve. U dospělých hledali v diagnózách přímé
          účinky horka, dehydrataci a poruchy hospodaření těla s tekutinami a solemi.{" "}
          <SourceLink id="DOI_10_1002_emp2_13098">(Wettstein a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(definice v tabulce S6)</SourceLink>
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
          Součtem prvních tří řádků dostaneme 33 návštěv se sledovanými diagnózami, za tři horké
          dny jich bylo 113. Celkový počet hodnocených návštěv dospělých ze všech příčin přitom
          vzrostl z 888 na 909. Podíl návštěv se sledovanými diagnózami se tak změnil z 3,7 %
          na 12,4 %. Když autoři srovnali vlnu veder s delší řadou od 1. do 25. června, jejich
          model odhadl nárůst o 21,7 návštěvy za den (95% interval 14,7 až 28,6).{" "}
          <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(tabulky S2 a S5)</SourceLink>
        </p>

        <h2 id="podil-otepleni">Kolik návštěv souviselo s oteplováním způsobeným člověkem?</h2>
        <p>
          <Link href="/mechanismy/mechanismy-vln-veder/#predpoved-2021">Opakovaná předpověď téže vlny veder</Link>{" "}
          ukázala, že lidské oteplování zesílilo vrchol teploty v průměru za oblast při hranici
          USA a Kanady o 1,3 °C (prostřední dvě třetiny odhadů 0,7 až 1,6 °C). Pro převod
          na zdravotní důsledky potřebujeme ještě vztah mezi teplotou a návštěvami.{" "}
          <SourceLink id="DOI_10_1038_s41467_024_48280_7">(Leach a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DOI_10_5281_zenodo_10728125">(zpracovaná data a kód k obrázkům)</SourceLink>
        </p>
        <p>
          Michelle Young a její kolegové tento vztah odhadli pro jednotlivé regiony USA z hlášení
          pohotovostí za duben až říjen let 2018–2025. Pro každý den vypočítali, jaká teplota by
          byla v klimatu bez lidského oteplování stejně neobvyklá jako skutečně zaznamenaná teplota.
          Obě teploty pak dosadili do stejného vztahu mezi teplotou a návštěvností. Na severozápadě
          USA bylo 28. června 2021 mezi každými 100 000 návštěvami pohotovostí 6 763 návštěv kvůli
          horku. Z toho model připsal lidskému oteplování <strong>1 834 na 100 000 všech
          návštěv</strong> (95% predikční interval 1 677 až 1 996). Jde přibližně o 27 %
          tehdejší četnosti návštěv kvůli horku v regionu. Pro tři nemocnice v Seattlu studie
          samostatný odhad neuvádí.{" "}
          <SourceLink id="DOI_10_1007_s10584_026_04247_9">(Young a kol. 2026, obrázek 4B)</SourceLink>
        </p>
        <p>
          V australském státě Victoria se Yunfei Xing a jeho kolegové ptali na podíl mezi
          <strong> všemi návštěvami</strong> urgentních příjmů. Za teplá období od listopadu
          do března v letech 2014–2019 měli k dispozici přes 3,8 milionu návštěv ve 460 oblastech.
          Z rozdílu výpočtů pro skutečné klima a klima bez lidského oteplování připsali jeho vlivu
          0,21 % všech návštěv (95% interval 0,12 až 0,30 %). Americká čtvrtina se vztahuje
          k návštěvám kvůli horku v jediném mimořádném dni. Australský podíl zahrnuje všechny
          důvody návštěvy za několik sezon.{" "}
          <SourceLink id="DOI_10_1186_s12940_026_01289_5">(Xing a kol. 2026, tabulka 1 a příloha S7)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Jak zopakovat přepočet a kde má srovnání meze?</summary>
          <p>
            V souboru z Harvard Dataverse vyberte ve sloupci „hospital“ kód „marina“ pro Gaborone
            nebo „aku“ pro Karáčí. Ponechte řádky s číslem ve sloupcích „attendences“ (počet
            návštěv) i „EHIaccl“ (teplotní rozdíl). V každé nemocnici oddělte hodnoty „EHIaccl“
            alespoň 4 od ostatních. Součet návštěv vydělte počtem dnů v příslušné skupině.
            Karáčí má v souboru delší řadu. V Gaborone chybí také část teplotních údajů, takže
            malý počet dnů po oteplení omezuje přesnost srovnání.{" "}
            <SourceLink id="DOI_10_7910_DVN_QHPZOX">(data k opakování přepočtu)</SourceLink>
          </p>
          <p>
            Seattleský tým vyřadil z 2 103 návštěv 57 návštěv lidí mladších 18 let a 249 bez
            zařaditelné diagnózy. Součty jsou veřejné. K ověření diagnózy jednotlivce je třeba
            přístup k chráněným záznamům. Seattle leží ve sledované americké oblasti a část
            návštěv může být také v regionálním souboru. Americké práce proto nepředstavují tři
            nezávislé skupiny pacientů.{" "}
            <SourceLink id="DOI_10_1002_emp2_13098">(výběr záznamů v Seattlu)</SourceLink>{" "}
            <SourceLink id="DOI_10_1007_s10584_026_04247_9">(regionální sledování)</SourceLink>
          </p>
          <p>
            V mezinárodní práci se mezi zeměmi liší pokrytí i dostupnost péče. Například Kanada
            měla úplné řady pouze v některých provinciích a údaje z Brazílie pocházejí
            z nemocničního informačního systému veřejného zdravotnictví. Metody studie popisují jako
            srovnávací teplotu průměr maxim ve dnech návštěv, zatímco popisek obrázku 3 uvádí
            teplotu nejnižšího rizika. Zde proto využíváme směr vztahu napříč oblastmi.{" "}
            <SourceLink id="DOI_10_1038_s41467_026_73338_z">(Yu a kol. 2026, metody a obrázek 3)</SourceLink>
          </p>
        </details>

        <div className="method-conclusion">
          <p>
            Při vedrech přibývá lidí ošetřených s potížemi z horka i tam, kde se celkový počet
            návštěv změní málo. Česká hlášení, dlouhé evropské řady i denní záznamy jednotlivých
            nemocnic zachycují různé části tohoto děje. Pro odhad, kolika návštěvám by se předešlo
            bez lidského oteplování, už v některých regionech existují výpočty. Pro českého
            pacienta ani českou nemocnici nelze tuto část určit pouhým převzetím zahraničního procenta.
          </p>
        </div>
      </div>
    </article>
  );
}
