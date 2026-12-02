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

const usVisitsByCause = [
  { cause: "Všechny návštěvy", change: "+7,8", interval: "+7,3 až +8,2" },
  { cause: "Potíže z horka", change: "+66,3", interval: "+60,2 až +72,7" },
  { cause: "Vybrané nemoci ledvin", change: "+30,4", interval: "+23,4 až +37,8" },
  { cause: "Duševní poruchy", change: "+7,9", interval: "+5,2 až +10,7" },
  { cause: "Nemoci srdce a cév", change: "−2,2", interval: "−3,7 až −0,6" },
  { cause: "Nemoci dýchací soustavy", change: "−5,0", interval: "−6,5 až −3,4" },
  { cause: "Epilepsie", change: "−3,3", interval: "−11,2 až +5,3" },
];

const oneDecimal = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function HeatEmergencyVisitsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#cesko">České nemocnice, pojišťovna a záchranná služba</a></li>
              <li><a href="#prehledove-studie">Co se shoduje v přehledech studií</a></li>
              <li><a href="#diagnozy">Co ukáže hlavní a vedlejší diagnóza</a></li>
              <li><a href="#ledvinova-kolika">Kdy přicházejí pacienti s ledvinovými kameny</a></li>
              <li><a href="#evropa">Evropské pohotovosti a denní údaje z Verony</a></li>
              <li><a href="#deti">Dětské pohotovosti</a></li>
              <li><a href="#gaborone-a-karaci">Gaborone, Karáčí a srovnání mezi zeměmi</a></li>
              <li><a href="#singapur-a-chile">Ošetření v Singapuru a Chile</a></li>
              <li><a href="#bez-domova">Lidé bez domova</a></li>
              <li><a href="#ctyri-staty">Vlna veder na severozápadě USA</a></li>
              <li><a href="#podil-otepleni">Jakou část návštěv lze připsat lidskému oteplování</a></li>
            </ul>
          </nav>
        </details>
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
          Co lze o téže ostravské nemocnici ověřit v celostátních datech? V roce 2025 vykázala
          47 115 třídění pacientů podle naléhavosti potíží u 34 795 různých pojištěnců. V tabulce
          se toto třídění označuje jako triáž s kódem 06720. Patří sem výkony,
          u kterých nemocnice ve stejný den u téhož pacienta nevykázala také převzetí od záchranky.
          V tabulce Ústavu zdravotnických informací a statistiky jsou oba údaje vedle sebe
          v buňkách O132 a P132. K ověření nárůstu při červnových vedrech bychom potřebovali počty
          po dnech. Tato tabulka je sčítá za celý rok.{" "}
          <SourceLink id="DATA_UZIS_Urgentni_Prijmy_2025">(ÚZIS, list Data, řádek 132)</SourceLink>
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
          Kolik lidí se v Česku vůbec léčilo s přímými následky horka? Všeobecná zdravotní pojišťovna
          evidovala v roce 2024 s diagnózou „Účinky horka a světla“ 1 665 léčených pojištěnců,
          v roce 2025 jich bylo 1 277. Počet akutních hospitalizací přitom klesl ze 66 na 61.
          Pojišťovna do počtu léčených zahrnuje také ošetření v ordinacích. Z těchto dvou ročních
          součtů proto nevyčteme, kolik lidí přišlo na pohotovost za konkrétní vlny veder.{" "}
          <SourceLink id="WEB_VZP_Ucinky_Horka_2025">(VZP ČR, tabulka do roku 2024)</SourceLink>{" "}
          <SourceLink id="WEB_VZP_Ucinky_Horka_2026">(aktualizace s údaji za rok 2025)</SourceLink>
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

        <h2 id="prehledove-studie">Co se opakuje napříč studiemi?</h2>
        <p>
          Za vedra přibývá návštěv kvůli přehřátí. Pro nemocnici je ale důležitá ještě druhá otázka.
          Přijde celkem více lidí, když započítá všechny důvody návštěvy? Wendy Jingyi Wu a její
          kolegové hledali v šesti odborných databázích práce vydané anglicky od roku 2000 do srpna
          2021. Vybrali 31 studií o dospělých na pohotovostech.
          V 18 pracích našli za veder nárůst návštěvnosti. V pěti se rozdíl v celkovém počtu nepodařilo
          spolehlivě rozlišit, přesto v nich přibylo pacientů v některých věkových skupinách nebo
          s určitými diagnózami. Zbývajících osm prací dny veder s ostatními dny takto nesrovnalo.{" "}
          <SourceLink id="DOI_10_1111_1742_6723_14317">(Wu a kol. 2023, oddíl o návštěvách pohotovostí)</SourceLink>
        </p>
        <p>
          Ali PoshtMashhadi a jeho kolegové v přehledu výzkumu z let 2012–2024 našli 42 prací
          o teplotě a neodkladné péči. Z nich 22 zkoumalo vlny veder. Přehled zahrnuje i práce
          o výjezdech záchranek, chladném počasí nebo běžném kolísání teploty. Za horkého počasí
          přibývali na pohotovostech také pacienti s úrazy nebo se zhoršením chronických nemocí.
          Část autorů počítala návštěvy během několikadenních veder,
          jiní odhadovali změnu na každý stupeň oteplení. Příkladem druhého postupu je Verona,
          jejíž denní záznamy si níže můžeme sami přepočítat.{" "}
          <SourceLink id="DOI_10_1016_j_scitotenv_2025_178869">(PoshtMashhadi a kol. 2025, oddíly 3.3 a 3.4)</SourceLink>
        </p>
        <h3 id="starsi-pacienti">Jak velký rozdíl vyšel u starších lidí?</h3>
        <p>
          Tým Antonia Pinta shromáždil 55 prací o využívání zdravotní péče lidmi od 60 let se
          zvýšenou zranitelností. Pro pohotovosti uvádí samostatný výpočet z 12 prací. Autoři
          statisticky spojili poměry, které jednotlivé týmy odhadly pro návštěvu za vlny veder
          vůči srovnávacím dnům. Jednička by znamenala stejnou pravděpodobnost návštěvy v obou
          obdobích. Společný odhad vyšel <strong>1,09</strong> (95% interval spolehlivosti
          1,06 až 1,13). Studie se však značně lišily ve výběru pacientů, diagnóz i v tom,
          jaké počasí už označily za vlnu veder. Rozmezí 1,06 až 1,13 vyjadřuje přesnost
          společného odhadu. Rozptyl mezi jednotlivými místy byl větší.{" "}
          <SourceLink id="DOI_10_3390_diseases14050176">(Pinto a kol. 2026, obrázek 5 a tabulka 3)</SourceLink>
        </p>

        <h2 id="diagnozy">Co se ztratí, když se počítá jen hlavní diagnóza?</h2>
        <p>
          Ve Francii může lékař k hlavnímu důvodu ošetření zapsat až deset dalších diagnóz.
          Émile Falola a jeho kolegové prošli záznamy pohotovostí v evropské části Francie od
          1. června do 15. září 2023. Našli <strong>16 361 návštěv</strong>, při nichž lékař
          na kterémkoli místě uvedl přehřátí, dehydrataci nebo nízkou hladinu sodíku v krvi.
          Hlavní diagnózu bylo možné určit u 16 339 návštěv. U 4 314 z nich šlo o jiný zdravotní
          problém. Lékař mohl například u dítěte s průjmem zapsat střevní infekci jako hlavní
          diagnózu a dehydrataci jako vedlejší. Kdyby se počítala jen hlavní diagnóza,
          unikla by přibližně čtvrtina takto zachycených návštěv. Samotný zápis
          dehydratace ovšem neurčuje, jak velkou roli u daného pacienta sehrálo venkovní horko.{" "}
          <SourceLink id="WEB_SPF_Falola_Urgences_2023">(Falola a kol. 2025, oddíl o diagnózách)</SourceLink>
        </p>
        <p>
          U dětí mladších šesti let, které do tohoto francouzského výběru patřily, byla ve 47 %
          případů hlavní diagnózou dehydratace. Mezi lidmi ve věku 6 až 39 let připadlo 58,9 %
          na přehřátí. Od 60 let byla nejčastější nízká hladina sodíku v krvi (41,9 %).
          Tyto podíly popisují celé sledované léto. Když autoři vybrali pouze oblasti a dny,
          kdy v místě probíhala některá ze čtyř vln veder, zůstalo 2 242 návštěv.{" "}
          <SourceLink id="WEB_SPF_Falola_Urgences_2023">(hlavní diagnózy podle věku a výsledky za dny veder)</SourceLink>
        </p>
        <h3 id="diagnozy-usa">Kterých návštěv přibylo mezi 22 miliony ošetření v USA?</h3>
        <p>
          Shengzhi Sun a jeho kolegové spojili téměř 22 milionů návštěv dospělých pojištěnců
          v USA od května do září let 2010–2019 s teplotou v okrese bydliště. Ke dni návštěvy
          přiřadili pro srovnání stejné dny v týdnu téhož měsíce a roku. Pro každý okres pak
          porovnali dvě denní maxima. První bylo na hranici pěti procent nejteplejších dnů teplé
          sezony, druhé na hranici jednoho procenta nejchladnějších. Započítali den vedra
          i následujících pět dnů. U všech návštěv dohromady vyšel nárůst o 7,8 %. Při obvyklé
          četnosti návštěv v tomto souboru to podle autorů odpovídalo 8,4 návštěvy navíc
          na 100 000 lidí za den (95% interval 7,9 až 8,8).{" "}
          <SourceLink id="DOI_10_1136_bmj_2021_065653">(Sun a kol. 2021, metody a tabulka 1)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact heat-diagnoses-table">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="diagnozy-usa-podklady">
              <caption>O kolik se mezi chladným a velmi horkým dnem změnilo riziko návštěvy pohotovosti v USA</caption>
              <thead>
                <tr><th scope="col">Důvod návštěvy</th><th scope="col">Změna (%)</th><th scope="col">95% interval (%)</th></tr>
              </thead>
              <tbody>
                {usVisitsByCause.map(({ cause, change, interval }) => (
                  <tr key={cause}><th scope="row">{cause}</th><td>{change}</td><td>{interval}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="diagnozy-usa-podklady">
            Každý řádek vztahuje změnu k návštěvám pro danou příčinu. Mezi potíže z horka autoři
            řadili i dehydrataci a poruchy hospodaření těla s vodou a solemi. Epilepsii zvolili
            předem jako kontrolu postupu. Její interval zahrnuje i nulovou změnu.{" "}
            <SourceLink id="DOI_10_1136_bmj_2021_065653">(tabulka 1, sloupec relativní změny při extrémním horku)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V americkém souboru byla souvislost nejsilnější už v den vedra a část nárůstu přetrvala
          ještě jeden až dva dny. Studie přiřadila návštěvu k jediné hlavní diagnóze. Pacient se
          srdečním onemocněním ošetřený především pro dehydrataci se tedy mohl započítat mezi
          potíže z horka. Výsledky se vztahují na lidi s komerčním zdravotním pojištěním
          nebo s pojištěním v programu Medicare Advantage.{" "}
          <SourceLink id="DOI_10_1136_bmj_2021_065653">(výběr pojištěnců, diagnózy a obrázek 3)</SourceLink>
        </p>
        <h3 id="ledvinova-kolika">Za jak dlouho po vedru přicházejí lidé s močovými kameny?</h3>
        <p>
          Pokud člověk vypotí více vody, než doplní, může se jeho moč více zahustit. Látky, které
          tvoří kameny, pak mohou snadněji krystalizovat. V Soulu sledovali SeoYeon Lee a její
          kolegové 14 518 pacientů, kteří přišli na čtyři pohotovosti s kameny v močových cestách
          v letech 2005–2013. Když se člověk vrátil během sedmi dnů, započítali jen první návštěvu.
          Při průměrné denní teplotě 29 °C oproti 13 °C vyšlo po započtení odezvy za dvacet dnů
          odhadované riziko návštěvy 2,54násobné (95% interval 1,67 až 3,87). Nárůst byl patrný už během
          prvních pěti dnů. Ze dne ošetření lékaři zjistí, kdy kámen působil obtíže. Dobu jeho
          vzniku tyto záznamy neurčují.{" "}
          <SourceLink id="DOI_10_3346_jkms_2016_31_5_750">(Lee a kol. 2016, tabulka 3 a obrázek 1)</SourceLink>
        </p>
        <p>
          Práci ze Soulu zahrnula také metaanalýza týmu Hoimonty Mazumder. Z 26 studií o ledvinové
          kolice, tedy prudké bolesti často vyvolané močovým kamenem, bylo možné 23 použít pro
          výpočet účinku vyšší teploty. Na vzestup průměrné denní teploty o 1 °C připadlo
          v souhrnu zvýšení rizika o 2,4 % (95% interval 2,0 až 2,8 %). Autoři zahrnuli různé
          způsoby evidence včetně pohotovostí a hospitalizací. Výsledky jednotlivých studií
          se natolik lišily, že samotný společný odhad poskytuje málo informací o velikosti
          nárůstu v konkrétní nemocnici.{" "}
          <SourceLink id="DOI_10_1016_j_xkme_2025_101179">(Mazumder a kol. 2026, tabulka 1 a výsledky metaanalýzy)</SourceLink>
        </p>

        <h2 id="evropa">Jak se vedra projevila na evropských pohotovostech?</h2>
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
        <h3 id="verona-a-palma">Pocitová teplota ve Veroně a několikadenní vedro na Mallorce</h3>
        <p>
          Ve fakultní nemocnici ve Veroně zveřejnil tým Laury Ghirardi denní počty návštěv
          místních obyvatel za dvě teplé sezony v letech 2011 a 2012. Z teploty vzduchu a jeho
          vlhkosti vypočítal pocitovou teplotu a zprůměroval ji za den návštěvy a tři předchozí
          dny. Hranice, nad níž celková návštěvnost rostla strměji, vyšla pro tento čtyřdenní
          průměr na 28,6 °C. Nad ní připadlo na každý další stupeň o 3,75 % více návštěv
          (autoři uvádějí 90% interval 3,01 až 4,49 %). Při výpočtu zohlednili také den v týdnu,
          měsíc a znečištění vzduchu prachem.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0141054">(Ghirardi a kol. 2015, obrázek 1 a tabulka 1)</SourceLink>
        </p>
        <p>
          Rozdíl je vidět i v původních datech. V souboru S1 jsou pro každý den tři řádky,
          po jednom pro každou věkovou skupinu. Sečteme-li návštěvy ve sloupci „visits“, dostaneme
          za 75 dnů nad hranicí 28,6 °C celkem 12 082 návštěv, tedy <strong>161,1 návštěvy
          denně</strong>. Za zbývajících 173 dnů vychází 24 990 návštěv, tedy <strong>144,5
          denně</strong>. K rozdělení dnů slouží sloupec „tempapp_l03“. Tento prostý průměr
          srovnává dvě skupiny dnů. Odhad 3,75 % výše odpovídá změně při oteplení o jeden stupeň.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0141054_s002">(denní data z Verony, příloha S1)</SourceLink>
        </p>
        <p>
          V nemocnici Son Espases v Palmě na Mallorce porovnali pohotovost a intenzivní péči
          v letech 2016–2021. Za vlnu veder považovali alespoň dva dny po sobě s maximem
          nejméně 35 °C. Ke dnům veder připočetli i následující týden, aby zachytili opožděné
          potíže. Proti ostatním dnům vyšlo o 12 % více návštěv pohotovosti (95% interval
          7 až 18 %). U přijetí na intenzivní péči se průkazná změna neukázala. Odhad odpovídal
          poklesu o 2 %, ale interval sahal od poklesu o 17 % po nárůst o 14 %.{" "}
          <SourceLink id="DOI_10_1007_s00420_024_02082_y">(Bujosa Mateu a kol. 2024, tabulka 3)</SourceLink>
        </p>

        <h2 id="deti">Kdy po horkém dni přicházejí na pohotovost děti?</h2>
        <p>
          Při hledání odpovědi záleží i na tom, kolik dní po vedru nemocnice sleduje. Přehled
          Laury Schapiro a jejích kolegů zahrnuje 113 publikací o vlivu horka na zdraví dětí.
          Z nich se 22 věnuje návštěvám pohotovostí nebo přijetím do nemocnice. Osm pochází
          z Austrálie a sedm z USA. Dvě z prací, o něž přehled opírá závěr o pohotovostech,
          umožňují sledovat děti až týden po horkém dni.{" "}
          <SourceLink id="DOI_10_1016_j_joclim_2024_100335">(Schapiro a kol. 2024, oddíl 3.2.2)</SourceLink>
        </p>
        <p>
          Ve dvou nemocnicích v kanadském městě London zaznamenali od června do srpna v letech
          2002–2019 celkem 95 454 dětských návštěv. Místní maximum 33,1 °C patřilo
          k nejteplejšímu procentu letních dnů. Ve srovnání s maximem 21 °C byl odhadovaný
          počet návštěv při započtení odezvy až do sedmého dne o 22 % vyšší
          (95% interval 12 až 32 %). Nejzřetelněji se zvýšení projevilo druhý až pátý den po horku.{" "}
          <SourceLink id="DOI_10_1093_pch_pxaa096">(Wilk a kol. 2021, obrázek 1)</SourceLink>
        </p>
        <p>
          V USA spojil tým Aarona Bernsteina 3,8 milionu návštěv ze 47 dětských nemocnic
          od května do září let 2016–2018. Pro každou nemocnici porovnal denní maximum na hranici
          nejteplejších pěti procent místních dnů s teplotou, při níž model odhadoval nejnižší
          návštěvnost. Při započtení následků až do sedmého dne vyšlo u všech důvodů návštěvy
          zvýšení o 17 % (95% interval 12 až 21 %). U potíží z horka včetně dehydratace a poruch
          hospodaření se solemi činilo 83 % (31 až 157 %). I v týchž nemocnicích tedy záleží
          na tom, s jakými potížemi děti přišly.{" "}
          <SourceLink id="DOI_10_1289_EHP8083">(Bernstein a kol. 2022, obrázek 2)</SourceLink>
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
        <h3 id="cina-a-dalsi-zeme">Liší se výsledek i mezi oblastmi jedné země?</h3>
        <p>
          V Číně sestavil tým Yu Wang denní součty ze 631 782 návštěv na 18 místech během čtyř
          letních období od roku 2014 do roku 2017. Při zvýšení průměrné denní teploty o 1 °C
          vyšlo v souhrnu o 1,07 % více návštěv (95% interval 0,46 až 1,67 %). Stejným postupem
          vyšel na jihu nárůst o 1,96 % (0,92 až 3,02 %) a na severu o 0,55 %
          (od poklesu o 0,64 % po nárůst o 1,76 %). V severních oblastech tedy data připouštějí
          i téměř stejnou návštěvnost při obou teplotách.{" "}
          <SourceLink id="DOI_10_1016_j_envint_2020_105486">(Wang a kol. 2020, tabulky 1 až 3)</SourceLink>
        </p>
        <p>
          Wenhua Yu se spoluautory porovnal také různé země. Ve více než 100 milionech letních návštěv
          z let 2000–2019 porovnali počasí v den návštěvy s počasím ve stejné dny v týdnu téhož měsíce a roku.
          Ve všech pěti sledovaných oblastech rostla za velmi horkých dnů šance na návštěvu.
          Soubor zahrnoval brazilské regiony, část Kanady, Nový Jižní Wales v Austrálii,
          Nový Zéland a šest městských oblastí Tchaj-wanu. Nejteplejších pět procent místních dnů
          přitom v každé oblasti znamenalo jinou teplotu. Souvislost se měnila i v čase.
          V Novém Jižním Walesu ve druhé části sledovaného období zeslábla, v brazilských
          regionech naopak zesílila.{" "}
          <SourceLink id="DOI_10_1038_s41467_026_73338_z">(Yu a kol. 2026, obrázky 3 až 5)</SourceLink>
        </p>

        <h2 id="singapur-a-chile">Koho zachytí záznamy o přímých účincích horka?</h2>
        <p>
          V Singapore General Hospital prošli lékaři záznamy své pohotovosti z let 2008–2020
          a vybrali pacienty s diagnózou, jako je vyčerpání z horka, mdloba z horka nebo úpal.
          Mezi více než 1,8 milionu záznamů našli 426 takových případů. Polovině pacientů
          bylo nejvýše 32 let. Ze 19 dnů, kdy
          s potížemi z horka přišli alespoň čtyři lidé, připadlo 12 na singapurský maraton
          nebo doprovodné závody.{" "}
          <SourceLink id="DOI_10_1177_20101058241232182">(Okada a kol. 2024, výsledky a obrázek 2)</SourceLink>
        </p>
        <p>
          V Chile sleduje ministerstvo zdravotnictví ošetření spojená s vystavením horku v síti
          pohotovostí po celé zemi. Uprostřed jihoamerického léta vykázala síť 2. ledna 2026
          celkem 35 takových ošetření, druhý den 78 a třetí den 53. Každý bod v denním grafu
          představuje skutečně vykázaná ošetření. K odhadu, kolik návštěv navíc přineslo počasí,
          bychom potřebovali znát také očekávaný počet za srovnatelných chladnějších dnů.{" "}
          <SourceLink id="WEB_MINSAL_Chile_Urgencias_Calor_2026">(chilské ministerstvo zdravotnictví, denní graf na straně 5)</SourceLink>
        </p>

        <h2 id="bez-domova">Jak se dá sledovat vliv veder u lidí bez domova?</h2>
        <p>
          Ve dvou nemocnicích v kalifornském okrese San Diego zaznamenával personál při příjmu
          také to, zda má pacient kde bydlet. Od května do září let 2012–2019 připadlo 24 688
          z 242 262 návštěv na lidi bez domova. Přiřadit jim teplotu podle trvalé adresy bývá
          obtížné. Tým Lary Schwarz proto dal při výpočtu místních teplot větší váhu oblastem,
          kde sčítání zachytilo více lidí bez domova. Při alespoň dvou dnech po sobě s maximem
          nad hranicí nejteplejšího procenta místních dnů vyšel oproti srovnávacím dnům poměr
          šancí na návštěvu 1,29 (95% interval 1,02 až 1,64). Tuto hranici splnily během osmi
          teplých sezon jen čtyři události.{" "}
          <SourceLink id="DOI_10_2105_AJPH_2021_306557">(Schwarz a kol. 2022, tabulka 2 a obrázek 1)</SourceLink>
        </p>
        <p>
          V Londýně sledovali jinou část péče. V letech 2011–2019 našli nejméně 148 177
          akutních přijetí na nemocniční lůžko se záznamem „bez stálé adresy“. Při denním maximu
          25 °C oproti 6 °C vyšlo přibližně o 36 % vyšší riziko přijetí (95% interval
          po zaokrouhlení 22 až 58 %). Do této skupiny se mohl dostat i člověk, který svou adresu
          nechtěl uvést. Obě práce rozebírá přehled Jolly Noor a jejích kolegů. Z 11 zařazených
          studií se čtyři zabývaly neodkladnou péčí. Rozdíl mezi ošetřením na pohotovosti
          a přijetím na lůžko je jedním z důvodů, proč z nich nelze vyčíst jedno procento
          platné pro všechna města.{" "}
          <SourceLink id="DOI_10_2105_AJPH_2023_307351">(Hajat a kol. 2023, obrázek 1)</SourceLink>{" "}
          <SourceLink id="DOI_10_1007_s11524_025_00968_x">(Noor a kol. 2025, oddíl o neodkladné péči)</SourceLink>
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
            Některé původní práce čteme v několika přehledech. Například kalifornskou vlnu veder
            z roku 2006, kterou zkoumal tým Kim Knowlton, uvádějí ve svých tabulkách Wu i Pinto.
            Dětský přehled výslovně vychází z obou zde popsaných studií z Kanady a USA.
            Počty prací z těchto přehledů proto nelze sčítat jako nezávislá pozorování.
            V metaanalýze starších pacientů navíc autoři kombinovali poměry rizik, četností i šancí.
            Odhady se mezi studiemi lišily víc, než by vysvětlila samotná náhodná nepřesnost
            (ukazatel různorodosti I² = 94,4 %). Autoři také upozorňují, že studie s určitými
            výsledky mohly mít větší šanci na zveřejnění.{" "}
            <SourceLink id="DOI_10_1111_1742_6723_14317">(Wu, tabulka 3)</SourceLink>{" "}
            <SourceLink id="DOI_10_3390_diseases14050176">(Pinto, tabulka 3 a obrázek 5)</SourceLink>{" "}
            <SourceLink id="DOI_10_1016_j_joclim_2024_100335">(Schapiro, odkazy 26 a 27)</SourceLink>
          </p>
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
            Ve vedru přibývá ošetření kvůli přehřátí a dehydrataci. Zda to poznáme i v celkové
            návštěvnosti pohotovosti, záleží na tom, kdo na ni chodí, jak silné vedro přišlo
            a kolik dnů po něm sledujeme. Ve francouzských datech změna vynikla u lidí od 75 let,
            v kanadských dětských nemocnicích až s odstupem několika dní. Pro Česko známe odhad
            návštěv s vybranými diagnózami. Podíl českých návštěv, který už lze připsat lidskému
            oteplování, z těchto údajů zatím určit neumíme.
          </p>
        </div>
      </div>
    </article>
  );
}
