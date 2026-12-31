import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

export function MountainGlaciersArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2>Co pozorujeme</h2>
        <p className="article-prose__intro">
          Horský ledovec je dlouhodobě přetrvávající masa ledu, která vznikla na souši ze sněhu a pod vlastní vahou
          pomalu teče. Pozorujeme polohu jeho čela, obrys, výšku povrchu a změnu hmotnosti. Výsledkem je záznam o tom, zda
          se ledovec mezi určenými daty prodloužil či zkrátil, zvětšil či zmenšil, zesílil či zeslábl a kolik hmotnosti
          získal nebo ztratil.
        </p>

        <p>
          Tato definice a rozdělení měřených veličin odpovídají mezinárodnímu glaciologickému slovníku, metodickému
          průvodci Světové meteorologické organizace (WMO) a současným globálním vyhodnocením. Pozorování shromažďuje
          Světová služba sledování ledovců, označovaná anglickou zkratkou WGMS. Slovo „ledovec“ v těchto přehledech
          zahrnuje údolní ledovce, menší ledové čapky a ledová pole vzniklá na souši. V globálních součtech se hodnotí
          ledovce mimo hlavní grónský a antarktický ledový příkrov. Započítávají se však samostatné ledovce na jejich
          okrajích. <SourceLink id="WEB_World_Glacier_Monitoring_Ser_glosar_UNESCO_a_WGMS_06fc9a79">Cogley et al., 2011</SourceLink>,{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">WMO, 2024</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <p>
          Délka, plocha a hmotnost se nemusejí měnit stejným tempem. Poloha čela reaguje také na rychlost proudění ledu
          a na sklon a tvar ledovce. Na změnu podnebí odpovídá se zpožděním, které se mezi ledovci liší. Čelo některého
          ledovce se proto může dočasně posunout dopředu, i když sousední ledovce ustupují.{" "}
          <SourceLink id="DOI_10_3189_2015jog15j017">Zemp et al., 2015, oddíly 4.1, 4.2 a 4.4</SourceLink>{" "}
          Samotný krátkodobý postup čela tedy neurčuje, zda ledovec jako celek získává hmotnost.
          Hmotnostní bilance naproti tomu porovnává množství ledu a sněhu na začátku a na konci přesně
          vymezeného období. Při čtení výsledku je tedy vždy nutné uvést veličinu, oblast a období měření. Použité pojmy
          vymezuje <SourceLink id="WEB_World_Glacier_Monitoring_Ser_glosar_UNESCO_a_WGMS_06fc9a79">glosář UNESCO a WGMS</SourceLink>.
        </p>

        <figure className="article-figure">
          <Image
            className="article-figure__media"
            src="/media/mountain-glaciers/usgs-grinnell-1938-2019.jpg"
            alt="Grinnellův ledovec fotografovaný ze stejného stanoviště v letech 1938 a 2019"
            width={1666}
            height={1250}
            sizes="(max-width: 900px) 100vw, 900px"
            unoptimized
          />
          <figcaption>
            Grinnellův ledovec v americké Montaně v letech 1938 a 2019, fotografovaný z vrcholu Mount Gould. Snímek
            ukazuje změnu jednoho konkrétního ledovce. Opakovaná fotografie zachytí polohu čela a viditelný rozsah ledu.
            Sama o sobě však neurčí změnu hmotnosti ani vývoj ledovců v jiných oblastech. Fotografie: T. J. Hileman,
            Glacier National Park Archives, a Lisa
            McKeon, americká geologická služba USGS. Zdroj: <SourceLink id="WEB_U_S_Geological_Survey_Grinnell_Glacier_Pair_248d244b">USGS</SourceLink>.
            Licence: volné dílo.
          </figcaption>
        </figure>

        <h2 id="historie">Historie pozorování</h2>
        <p>
          Nejstarší dlouhé záznamy sledují čelo ledovce. Jeho polohu bylo možné určit podle značek v terénu, měřických
          bodů, map, obrazů a později fotografií. Mezinárodně koordinované sledování začalo roku 1894 založením
          Mezinárodní komise pro ledovce v Curychu. François-Alphonse Forel zveřejnil první společný přehled v roce 1895.
          Původním cílem bylo každoročně shromažďovat posuny čel z různých zemí podle srovnatelného postupu. Historii
          sítě dokládají <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WGMS_2020_6e490990">WGMS, 2020</SourceLink> a{" "}
          <SourceLink id="DOI_10_3189_2015jog15j017">Zemp et al., 2015</SourceLink>.
        </p>

        <p>
          Přímé každoroční měření hmotnostní bilance se rozšířilo po druhé světové válce. Nejdelší nepřerušené moderní
          měření celého ledovce začalo na švédském Storglaciären v glaciologickém roce 1945/46. Valter Schytt popsal
          prvních šestnáct let tohoto programu už v roce 1962. V terénu se od té doby
          opakovaně měří množství zimního sněhu a letní úbytek ledu. Dlouhé záznamy z jednotlivých ledovců zachycují
          změny rok po roce, jejich počet je však malý ve srovnání s množstvím ledovců na Zemi. Historický původ a
          terminologii shrnují <SourceLink id="DOI_10_3189_s002214300002757x">Schytt, 1962</SourceLink> a{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_glosar_UNESCO_a_WGMS_06fc9a79">Cogley et al., 2011</SourceLink>.
        </p>

        <p>
          Letecké snímkování a přesné mapování přidaly možnost porovnat výšku celého povrchu. Od sedmdesátých let se
          postupně připojily družice. Přístroj ASTER na družici Terra od roku 2000 pořizoval snímky téhož místa ze dvou
          úhlů. Z rozdílné polohy bodů na dvojici snímků lze vypočítat výšku povrchu, podobně jako prostorový obraz
          vzniká při pohledu dvěma očima. Hugonnet a kol. vypočítali stejným postupem změny výšky pro roky 2000–2019
          převážně z tohoto archivu, který doplnili výškovými modely ArcticDEM a REMA z polárních oblastí.
          Jejich výsledek už nevycházel jen z několika dobře dostupných ledovců, ale z družicového pokrytí celého světa. <SourceLink id="DOI_10_1038_s41586_021_03436_z">Hugonnet et al., 2021</SourceLink>
        </p>

        <p>
          Dnešní globální přehled spojuje obě tradice. Každoroční terénní měření popisují průběh jednotlivých let.
          Družicové změny výšky určují dlouhodobý úbytek u přibližně 200 000 ledovců. Dussaillant a kol. tento postup
          použili pro roční hodnoty 1976–2024 a WGMS jej v roce 2026 doplnila o glaciologický rok 2025.{" "}
          <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink>
        </p>

        <p>
          Glaciologický rok sleduje celý cyklus od začátku zimního hromadění sněhu do konce následujícího léta. V tomto
          globálním produktu znamená rok 2025 na severní polokouli období od 1. října 2024 do 30. září 2025, na jižní
          polokouli od 1. dubna 2024 do 31. března 2025 a v tropech kalendářní rok 2025. Rok v grafu proto není ve všech
          oblastech totožný s kalendářním rokem, ale vždy obsahuje jeden úplný sezónní cyklus.{" "}
          <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025, oddíl 2.2</SourceLink>
        </p>

        <h2>Jak vzniká zveřejněný záznam</h2>
        <h3 id="plocha">Poloha čela a plocha</h3>
        <p>
          Poloha čela se určuje vůči pevnému bodu nebo podél předem stanovené osy. Starší záznamy vznikaly pásmem,
          teodolitem a opakovanou fotografií. Dnes se používá také přesná družicová poloha a snímky z letadel či družic.
          Z obrysu ledovce lze vypočítat plochu. Rozlišení ledu podle odraženého světla vysvětluje metoda{" "}
          <Link href="/metody/opticke-a-multispektralni-snimkovani/#ledovce">optického a multispektrálního snímkování</Link>.
          U suti na povrchu, trvalých sněhových polí a navazujících ledovců však
          nemusí být hranice na snímku jednoznačná, proto k obrysu patří datum, zdroj obrazu a popis kvality mapování. Na
          tato omezení upozorňují <SourceLink id="DOI_10_3189_2015jog15j017">Zemp et al., 2015</SourceLink> a dokumentace{" "}
          <SourceLink id="DOI_10_5067_f6jmovy5navz">Randolph Glacier Inventory v7</SourceLink>.
        </p>

        <h3 id="terenni-bilance">Tyče, sondy a sněhové jámy</h3>
        <p>
          Podrobný postup od odečtu tyče k bilanci celé plochy, včetně skutečných dat a výpočtu,
          vysvětluje metoda <Link href="/metody/terenni-mereni-bilance-ledovcu/#terenni-odecty">Terénní měření bilance ledovců</Link>.
        </p>
        <p>
          Při přímém glaciologickém měření jsou body rozmístěny od spodní části ledovce po jeho nejvyšší část. Na jaře
          se sondou zjišťuje hloubka zimního sněhu a ve sněhové jámě nebo jádru také jeho hustota. Na podzim se u tyčí
          zavrtaných do ledu odečte, o kolik klesl povrch. <Link href="/metody/mereni-vysky-hustoty-a-vodni-hodnoty-snehu/#vyska-a-hustota">Hloubka a hustota sněhu</Link> se v každém bodě převedou na hmotnost vody
          na metr čtvereční. U ledu se obdobně násobí změna výšky jeho hustotou. Jarní a podzimní návštěvy odpovídají
          běžnému režimu severní polokoule, termíny se však přizpůsobují místním sezonám. Standardní postup popisují{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">WMO, 2024, kapitola 3</SourceLink> a{" "}
          <SourceLink id="DOI_10_1017_jog_2019_66">O’Neel et al., 2019</SourceLink>.
        </p>

        <p>
          Bodová měření se následně rozloží přes celou plochu ledovce, obvykle podle výškových pásem. Výsledkem je
          průměrná změna hmotnosti na metr čtvereční, vyjádřená v metrech vodního ekvivalentu. Hodnota −1 m vodního
          ekvivalentu znamená, že ledovec za dané období ztratil v průměru 1 000 kg na každý metr čtvereční své plochy.
          Nejde nutně o přesně jeden metr ledu, protože čerstvý sníh, starší zrnitý sníh zvaný firn a led mají různou
          hustotu. Vynásobením plošného průměru plochou ledovce získáme hmotnostní změnu zachycenou touto metodou.{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_glosar_UNESCO_a_WGMS_06fc9a79">Cogley et al., 2011</SourceLink>
        </p>

        <p>
          Tyče a sněhové sondy sledují především bilanci povrchu. Samy nezachytí například odlamování ledu z čela
          do vody ani veškeré tání uvnitř ledovce a u jeho podloží. Výsledek navíc závisí na rozmístění bodů, datech
          návštěv a doplnění neměřených míst. O’Neel a kol. při revizi dlouhodobých měření americké geologické služby
          tyto kroky sjednotili a terénní bilance porovnali s víceletou geodetickou změnou. Taková kontrola umožňuje
          odhalit soustavnou odchylku, kterou opakovaný odečet stejné tyče neodhalí.{" "}
          <SourceLink id="DOI_10_1017_jog_2019_66">O’Neel et al., 2019</SourceLink> a{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_glosar_UNESCO_a_WGMS_06fc9a79">Cogley et al., 2011</SourceLink>
        </p>

        <figure className="article-figure">
          <Image
            className="article-figure__media"
            src="/media/mountain-glaciers/usgs-ablation-stake.jpg"
            alt="Výrazně odkrytá měřicí tyč na Wolverine Glacier na Aljašce"
            width={3360}
            height={2520}
            sizes="(max-width: 900px) 100vw, 900px"
            unoptimized
          />
          <figcaption>
            Měřicí tyč na Wolverine Glacier na Aljašce na konci léta 2019. Na začátku období byla pod sněhovým
            povrchem. Porovnání počátečního a konečného odečtu ukazuje úbytek sněhu a ledu v tomto bodě.
            Fotografie: Emily Baker, americká geologická služba USGS. Zdroj:{" "}
            <SourceLink id="WEB_U_S_Geological_Survey_Ablation_Stake_on_Wolverine_Glacier_276f80c5">USGS</SourceLink>.
            Licence: volné dílo.
          </figcaption>
        </figure>

        <h3 id="vyskove-mapy">Rozdíl dvou výškových map</h3>
        <p>
          Jak se ze snímků určí výška povrchu a jak se změna výšky převádí
          na změnu objemu, vysvětluje <Link href="/metody/fotogrammetrie-a-porovnavani-vyskovych-modelu/#princip">fotogrammetrie a porovnávání výškových modelů</Link>.
          Článek obsahuje také opakovatelný výpočet pro část ledovce na Špicberkách.
        </p>
        <p>
          Měření označované jako geodetická metoda začíná výškovými modely téhož ledovce z různých dat. Nejprve se
          podle okolního stabilního terénu opraví jejich vzájemný posun a další systematické rozdíly. Potom se
          v každém místě odečte starší výška od novější: kladný rozdíl značí vzestup, záporný pokles povrchu.
          Změny výšky se násobí plochou mapových buněk a sečtou přes obrys ledovce, čímž vznikne změna objemu.
          Postup vyžaduje také odfiltrovat mraky a chybné body a
          odhadnout místa, kde výška chybí. Základní korekce popsali{" "}
          <SourceLink id="DOI_10_5194_tc_5_271_2011">Nuth &amp; Kääb, 2011</SourceLink>. Globální zpracování použili{" "}
          <SourceLink id="DOI_10_1038_s41586_021_03436_z">Hugonnet et al., 2021</SourceLink>.
        </p>

        <p>
          Družicové snímky tedy umožňují odvodit výšku, nikoli přímo hmotnost. Povrch může klesat i zhutňováním firnu
          bez odpovídajícího úbytku hmotnosti. Změna objemu se proto převádí pomocí odhadu, který zohledňuje podíl
          sněhu, firnu a ledu i změny jejich hustoty. Pro víceletá období se běžně používá 850 ± 60 kg na m³.
          Nejde o univerzální hustotu ledovcového ledu. Pro krátké intervaly, zejména do tří let, může být převod
          podstatně méně spolehlivý. Dussaillant a kol. do svého globálního výpočtu nepřijímají
          geodetická období kratší než pět let. <SourceLink id="DOI_10_5194_tc_7_877_2013">Huss, 2013</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025</SourceLink>
        </p>

        <h3 id="globalni-soucet">Výpočet globální změny hmotnosti ledovců</h3>
        <p>
          Současný každoroční produkt WGMS využívá terénní měření k odhadu, jak se hmotnost měnila rok po roce i u
          okolních ledovců bez pravidelných návštěv. Tento roční průběh pak upraví tak, aby jeho součet odpovídal
          dlouhodobé hmotnostní změně odvozené z výškových map. Výsledkem je odhad pro každý rok a každý
          zahrnutý ledovec: terénní data ukazují, ve kterých letech byl úbytek v oblasti větší nebo menší, zatímco
          výškové mapy určují celkovou změnu za delší období. Metodu, ověření vynecháním části stanic i výpočet nejistot
          zveřejnili <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025</SourceLink>.
        </p>

        <p>
          Přibližně 207 000 ledovců s geodetickým měřením představuje 96 % světové zaledněné plochy v tomto produktu.
          Ledovcům bez přímého geodetického záznamu se přiřadí průměr příslušné oblasti. Jednotlivé výsledky se násobí
          plochou, sečtou do 19 světových oblastí a nakonec do globální hodnoty v gigatunách.
          Princip doplnění neměřených míst a součtu popisuje
          <Link href="/metody/prostorove-zpracovani-a-plosne-prumery/#hmotnost-ledovcu"> prostorové zpracování ledovcových bilancí</Link>. Nejistota zahrnuje chybu
          výšky, převod objemu na hmotnost, řídkost terénních měření a změnu plochy. Roste tam, kde jsou pozorované
          ledovce vzdálenější. <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025, metodika a ověření</SourceLink>
        </p>

        <figure className="article-figure article-figure--scroll-mobile article-figure--scroll-wide">
          <div
            className="article-figure__scroll"
            tabIndex={0}
            aria-label="Vodorovně posuvná mapa míst terénního a družicového měření ledovců"
          >
            <Image
              className="article-figure__media"
              src="/media/mountain-glaciers/copernicus-observation-locations-2026.png"
              alt="Mapa světa s přibližně 500 terénně měřenými a 200 000 družicově měřenými ledovci"
              width={8640}
              height={6822}
              sizes="(max-width: 900px) 1400px, 900px"
              unoptimized
            />
          </div>
          <figcaption>
            Žluté body označují přibližně 500 ledovců s glaciologickým terénním měřením v souhrnu za více let,
            světle modré body přibližně 200 000 ledovců s geodetickým družicovým měřením. Nejde o 500 terénních
            záznamů v každém roce: vyhodnocení roku 2025 využilo přibližně 150. Mapa ukazuje rozdíl v prostorovém
            pokrytí obou metod. Překrývající se body mohou splývat. Data: WGMS, inventář obrysů RGI 6.0 a globální
            síť sledování ledovců GTN-G. Graf: klimatická služba Copernicus (C3S), Evropské středisko pro střednědobé
            předpovědi počasí (ECMWF) a WGMS, 2026. Zdroje:{" "}
            <SourceLink id="WEB_Copernicus_Glaciers_Copernicus_5ae74590">Copernicus Climate Indicator: Glaciers, obr. 3b</SourceLink> a{" "}
            <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink>.
          </figcaption>
        </figure>

        <h3 id="nejistota">Co znamená uvedená nejistota</h3>
        <p>
          Interval nejistoty není připojen až k hotovému globálnímu číslu. Vzniká už u výškových map, hustotního
          převodu a odhadu ročního průběhu v místech bez terénního měření. Při součtu se zohledňuje, že chyby blízkých
          ledovců mohou být podobné. Význam této vazby vysvětluje
          <Link href="/metody/vycisleni-a-prenos-nejistoty/#ledovce"> přenos nejistoty hmotnostních bilancí</Link>.
          Dussaillant a kol. ověřovali prostorové doplňování tak, že část pozorování
          opakovaně vynechali a porovnali odhad se skrytou hodnotou. Taková zkouška kontroluje doplňování mezi
          měřenými ledovci, ale nemůže plně nahradit chybějící měření v odlehlých oblastech.{" "}
          <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025</SourceLink>
        </p>

        <p>
          Značka ± neznamená ve všech publikacích stejně široký interval. Metodická práce Dussaillant a kol. i její
          datové soubory používají jednu směrodatnou odchylku (1σ), tedy míru rozptylu chyby kolem odhadu.
          Při předpokládaném normálním, přibližně zvonovitém rozdělení chyb má takový interval přibližně
          68% pokrytí: obdobně sestavované intervaly by při opakování měření zahrnovaly skutečnou hodnotu zhruba
          v 68 případech ze sta. Zpráva WGMS za rok 2025 i níže citované výsledky Hugonneta a projektu GlaMBIE
          používají 95% intervaly. Při stejném odhadu rozptylu je 95% interval přibližně dvakrát širší než 68% interval.
          Jde o rozsahy vypočtené z modelu chyb a dostupných kontrol, nikoli o záruku, že zahrnují každou neznámou
          systematickou chybu.{" "}
          <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025</SourceLink>,{" "}
          <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink>,{" "}
          <SourceLink id="DOI_10_1038_s41586_021_03436_z">Hugonnet et al., 2021</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <p>
          Projekt porovnání hmotnostních bilancí GlaMBIE shromáždil 233 odhadů od 35 výzkumných týmů. Využívá čtyři
          typy pozorování: terénní měření, rozdíly výškových modelů, družicové výškoměry a družicové měření změn
          gravitačního pole. Autoři
          upozorňují, že některé vstupy sdílejí stejné snímky nebo podobné postupy, a jejich chyby tedy nejsou zcela
          nezávislé. Náhodná nejistota může být proto spíše dolní hranicí skutečné nejistoty oblasti. Známé systematické
          rozdíly mezi metodami zůstávají předmětem srovnání. <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <h2>Zveřejňovaná data</h2>
        <div className="article-data-list">
          <section className="article-data-item">
            <p className="eyebrow">Jednotlivá pozorování</p>
            <h3>Fluctuations of Glaciers</h3>
            <p>
              Databáze WGMS obsahuje polohu čela, plochu, objem, terénní i geodetickou hmotnostní bilanci a popis metod
              jednotlivých ledovců. Vydání z 10. února 2026 zahrnuje historické i současné záznamy. Stažení je dostupné
              jako archiv tabulek CSV a má přidělené trvalé DOI.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="DOI_10_5904_wgms_fog_2026_02_10">Data FoG 2026, vydání a dokumentace</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <p className="eyebrow">Obrysy</p>
            <h3>Randolph Glacier Inventory v7 a GLIMS</h3>
            <p>
              Randolph Glacier Inventory (RGI) je globální inventář obrysů ledovců. Verze 7 poskytuje soubor přibližně
              pro rok 2000, rozdělený také
              podle oblastí. Jde o referenční snímek, nikoli o souvislý záznam změny plochy každého ledovce. Databáze
              GLIMS, program družicového mapování pevninského ledu, naproti tomu uchovává obrysy z různých dat a je
              vhodná pro vyhledání opakovaných mapování, jejich časové pokrytí však není všude stejné. Výpočty
              Hugonneta, Dussaillant a WGMS 2026 vycházejí ze starší verze RGI 6.0, případně z jejích regionálních
              úprav. Novější inventář v7 sám o sobě neznamená přepočet výsledků těchto studií.
              Stažení souborů RGI z archivu NSIDC vyžaduje bezplatný účet NASA Earthdata.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="DOI_10_5067_f6jmovy5navz">RGI v7: data a příručka</SourceLink>{" "}
              <SourceLink id="DOI_10_7265_4m1f_gd79">RGI v6: podklad citovaných výpočtů</SourceLink>{" "}
              <SourceLink id="WEB_glims_org_GLIMS_Glacier_Database_2d3c95bb">GLIMS: databáze a stažení</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <p className="eyebrow">Roční globální hodnoty</p>
            <h3>Annual Mass Change Estimates 1976–2025</h3>
            <p>
              WGMS zveřejňuje roční změnu hmotnosti pro jednotlivé ledovce, mřížku po 0,5°, 19 oblastí i celý svět.
              Aktuální vydání končí glaciologickým rokem 2025 a vzniká spojením terénního ročního průběhu s
              dlouhodobými geodetickými změnami. Vydání WGMS z 10. února 2026 lze stáhnout jako tabulky CSV a
              prostorové soubory NetCDF. Katalog Copernicus Climate Data Store (CDS) nabízí mřížkovou verzi
              s pokrytím 1975/76–2024/25.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="DOI_10_5904_wgms_amce_2026_02_10">WGMS AMCE 2026</SourceLink>{" "}
              <SourceLink id="DOI_10_24381_cds_ba597449">Copernicus CDS</SourceLink>{" "}
              <SourceLink id="DOI_10_5194_essd_17_1977_2025">Metodická studie</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <p className="eyebrow">Globální odhady a jejich podklady</p>
            <h3>GlaMBIE a Hugonnet et al.</h3>
            <p>
              GlaMBIE zpřístupňuje vstupy i kombinované regionální hodnoty čtyř pozorovacích metod pro roky 2000–2023.
              Hugonnet a kol. zveřejnili změny výšky a hmotnosti pro jednotlivé ledovce, mapové dlaždice i globální
              součty pro roky 2000–2019. Soubory umožňují sledovat cestu od jednotlivých odhadů ke globálnímu
              výsledku. Nejsou však zcela nezávislými kontrolami: Hugonnetova družicová data vstupují jak do GlaMBIE,
              tak do dlouhodobé kalibrace ročního produktu WGMS.
            </p>
            <p>
              Pro přímou kontrolu regionálních a globálních výsledků Hugonneta a kol. je k dispozici také{" "}
              <SourceLink id="DATA_Hugonnet_2021_Figure1">původní tabulka k obrázku 1</SourceLink>.
              Globální řádek pro roky 2000–2019 uvádí −266,58 Gt za rok, tedy po zaokrouhlení úbytek 267 Gt za rok.
            </p>
            <p>
              Theia/SEDOO nabízí i podrobnější výsledky. Přímý odkaz na kartě stáhne balíček regionálních tabulek
              CSV s časově proměnnou plochou ledovců. Je zabalený ve formátu TAR a má přibližně 14,8 MB.
              Datová sada obsahuje také tabulky jednotlivých ledovců a výškové mapy podle oblasti a období. Ty zpřístupňuje
              portál otevřený přes DOI. Při kontrole 24. prosince 2026 se portál nenačetl, protože neodpovídal jeho
              přihlašovací server. Přímé stažení balíčku TAR fungovalo bez přihlášení. Licence dat je CC BY 4.0.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="DOI_10_5904_wgms_glambie_2024_07">Data GlaMBIE</SourceLink>{" "}
              <SourceLink id="DOI_10_6096_13">Tabulky a portál Hugonnet et al.</SourceLink>{" "}
              <SourceLink id="WEB_GitHub_GitHub_rhugonnet_ww_tvol_study_Process_global_sc_300ee76a">Kód Hugonnet et al.</SourceLink>
            </p>
          </section>
        </div>

        <figure className="article-figure article-figure--scroll-mobile">
          <div className="article-figure__scroll" tabIndex={0} aria-label="Vodorovně posuvný graf roční změny hmotnosti ledovců">
            <Image
              className="article-figure__media"
              src="/media/mountain-glaciers/copernicus-annual-mass-1976-2025.png"
              alt="Sloupcový graf roční globální změny hmotnosti ledovců od roku 1976 do roku 2025"
              width={1200}
              height={915}
              sizes="(max-width: 900px) 720px, 900px"
              unoptimized
            />
          </div>
          <figcaption>
            Roční globální změna hmotnosti ledovců v letech 1976–2025 v gigatunách. Modré sloupce označují rok s
            přírůstkem, červené rok s úbytkem. Nula znamená stejnou celkovou hmotnost na začátku a konci daného
            glaciologického roku. Graf neukazuje interval nejistoty jednotlivých let, proto jsou přesná čísla v textu
            uváděna s nejistotou z primární studie. Data: WGMS. Graf: C3S/ECMWF/WGMS, 2026. Zdroj:{" "}
            <SourceLink id="WEB_Copernicus_Glaciers_Copernicus_5ae74590">Copernicus Climate Indicator: Glaciers, obr. 1</SourceLink>.
          </figcaption>
        </figure>

        <h2 id="srovnani">Srovnání měřicích postupů</h2>
        <p>
          Terénní metoda poskytuje každoroční a často i zimní a letní bilanci konkrétního ledovce, ale globální síť je
          řídká. Rozdíl výškových modelů pokrývá téměř celý svět a spolehlivě určuje dlouhodobou změnu, avšak mezi dvěma
          mapami sám nerozliší jednotlivé roky a potřebuje převod objemu na hmotnost. <Link href="/metody/radarova-a-laserova-altimetrie/#horske-ledovce">Družicový výškoměr</Link> sleduje změny
          podél drah družice. <Link href="/metody/druzicova-gravimetrie/#horske-ledovce">Gravitační mise</Link> odvozují změnu hmotnosti z proměn gravitačního pole, ale až pro oblasti o
          rozměru stovek kilometrů. Každý postup tak poskytuje jinou kombinaci podrobnosti v čase a prostoru.{" "}
          <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <p>
          GlaMBIE sjednotila období, plochu a jednotky regionálních odhadů. Z 233 shromážděných podkladů zařadila do
          výsledného součtu 195. Dalších 38 vyřadila podle posouzení spolehlivosti dané metody v konkrétní oblasti.
          Poté oddělila dlouhodobou změnu od meziročního kolísání a spojila výsledky nejprve uvnitř každé metody a pak
          mezi metodami. Rozdíly často spadaly do uváděných
          intervalů nejistoty, v některých oblastech však zůstaly systematické odchylky. Globální součet proto není
          prostým průměrem všech publikovaných čísel a shoda na celosvětové hodnotě sama nezaručuje shodu v každém
          pohoří. <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <p>
          Důležitý je i rozsah měřené veličiny: globální součty WGMS 2026 a GlaMBIE uvedené níže nezahrnují změny
          hmotnosti částí ledovců pod vodní hladinou. Družicové výškové mapy jejich objem přímo nesledují.
          V tomto vymezení lze úbytek vyjádřit také jako ekvivalent změny hladiny moře.{" "}
          <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <h2 id="mistni-zaznamy">Místní záznamy, které rozlišují různé změny ledovce</h2>
        <h3 id="historicke-objemy">Historické objemy alpských ledovců</h3>
        <p>
          U ledovců Saint-Sorlin a Argentière lze porovnat dnešní měření s rozsahem zachyceným starými mapami a morénami,
          valy hornin u někdejšího okraje ledu. Vincent a kol. použili tyto podklady pro rekonstrukci objemu na konci malé doby ledové,
          přibližně kolem roku 1830. Chybějící tvar povrchu doplnili výpočtem nebo geometrickým odhadem.
          Historický objem je proto odvozený výsledek s větší nejistotou než pozdější fotogrammetrické mapování.
          Přímá sezonní měření pro toto období neexistují. Rekonstrukce a její meze jsou v obrázcích 2–3 a oddílu 2
          <SourceLink id="DOI_10_1029_2005gl022552"> studie Vincenta a kol. (2005)</SourceLink>.
        </p>

        <h3 id="sezonni-bilance-sarennes">Zimní a letní bilance Sarennes</h3>
        <p>
          Sarennes ve francouzských Alpách má dlouhou řadu oddělených sezonních měření. Thibert a kol. zpracovali roky 1949–2007,
          kdy se na čtyřech až pěti místech odebíral zimní sníh a opakovaně měřil úbytek u tyčí.
          Zimní bilanci určili z vrstev a hustoty sněhu, letní jako rozdíl roční a zimní bilance.
          Během období tání se na ledovec vraceli šestkrát až sedmkrát. Termíny sledovaly maximum a minimum zásoby, nikoli pevné kalendářní datum.
          <SourceLink id="DOI_10_5194_tc_7_47_2013"> (Thibert a kol. 2013, oddíl 2)</SourceLink>
        </p>
        <p>
          Ve zpracované řadě vzrostl průměrný zimní přírůstek z +1,48 m vodního ekvivalentu za rok v letech 1949–1976
          na +1,88 m v letech 1977–2007. Letní bilance se změnila z −2,26 m v letech 1949–1982 na −3,22 m v letech 1983–2007.
          Jde o průměry s různými hranicemi období. Statistický postup odděloval rozdíly mezi měřicími místy a společný časový průběh
          a doplnil 27 chybějících hodnot. Tabulka 1 neudává u těchto průměrů vlastní intervaly nejistoty.
          <SourceLink id="DOI_10_5194_tc_7_47_2013"> (Thibert a kol. 2013, tabulka 1)</SourceLink>
        </p>
        <p>
          <SourceLink id="DOI_10_5904_wgms_fog_2026_02_10">Veřejný archiv WGMS FoG 2026</SourceLink> obsahuje záznam pod názvem
          <em> SARENNE</em>, s identifikátorem <code>glacier_id = 357</code>. Po rozbalení souboru z katalogu verzí lze v tabulce
          <code> data/mass_balance.csv</code> vybrat tento ledovec. Sloupce <code>winter_balance</code>, <code>summer_balance</code> a
          <code> annual_balance</code> udávají metry vodního ekvivalentu za příslušnou sezonu či rok. Popis polí je v <code>datapackage.json</code>.
          Tyto roční záznamy nejsou statisticky vyrovnanými průměry studie z roku 2013.
        </p>

        <h3 id="misto-morteratsch">Odrazivost a úbytek povrchu na Morteratschi</h3>
        <p>
          Automatická stanice na dolním jazyku ledovce Morteratsch ve Švýcarsku sledovala v letech 1995–2007 počasí a radiační toky.
          Poměr odraženého a dopadajícího slunečního záření udává odrazivost, nazývanou také albedo.
          Typická letní odrazivost odkrytého ledu poklesla z přibližně 0,32 na 0,15, tedy z 32 % na 15 % vráceného záření.
          Úbytek povrchu zaznamenávalo samostatně upevněné zvukové výškové čidlo a měřicí tyče.
          Pozorování zachycuje jedno místo na ledovci. Nelze je bez prostorového doplnění vydávat za jeho celkovou bilanci.
          <SourceLink id="DOI_10_3189_002214309789470969"> (Oerlemans a kol. 2009, obr. 3 a 5)</SourceLink>
        </p>
        <p>
          Veřejný plný text zpřístupňuje grafy naměřeného průběhu a popis přístrojů i výpočtu. Neobsahuje však souvislou tabulku
          všech původních časových odečtů stanice. Bez ní lze kontrolovat zveřejněná porovnání, ale nelze celý energetický výpočet
          nezávisle zopakovat. Tato mez se týká místního testu Morteratsch, nikoli dostupnosti sezonních dat WGMS.
        </p>

        <h3 id="cela-kaskady">Různý průběh změn čel v severních Kaskádách</h3>
        <p>
          Pelto a Hedlund sestavili historii 38 ledovců v americkém státě Washington od konce 19. století do 90. let 20. století.
          Spojili mapy, letecké a pozemní fotografie a měření v terénu. Některá čela po ústupu přešla v polovině 20. století do postupu,
          jiná přibližně stála a další ustupovala dál. Posuny čel uvádí tabulka 3 studie, roky změny směru tabulka 2.
          Dva ledovce, u nichž se měření v terénu a měření z fotografií lišila o více než 20 metrů, autoři vyřadili.
          Pozorované rozdíly v poloze čel je nutné odlišit od modelových odhadů doby přizpůsobení celého ledovce.
          <SourceLink id="DOI_10_3189_172756501781832098"> (Pelto a Hedlund 2001)</SourceLink>
        </p>

        <h2 id="pozorovani">Pozorování</h2>
        <p>
          Dlouhodobá měření ukazují dvě souběžné změny: čela ledovců jsou ve většině sledovaných oblastí dále proti
          směru toku než v minulosti a celková hmotnost světových ledovců klesá. Jednotlivé ledovce i oblasti mají
          odlišný průběh a v některých desetiletích se část čel posouvala dopředu. Globální převaha ústupu je však v
          souboru přibližně 42 000 změn čela od roku 1600 patrná v měřítku staletí.{" "}
          <SourceLink id="DOI_10_3189_2015jog15j017">Zemp et al., 2015</SourceLink>
        </p>

        <p>
          Nejnovější každoroční vyhodnocení WGMS uvádí pro glaciologický rok 2025 globální změnu −408 ± 132 Gt. Záporné
          znaménko znamená, že součet ztracené hmotnosti byl o tuto hodnotu větší než součet přírůstků. Od začátku
          výpočtu v roce 1975 činí kumulovaná změna −9 583 ± 1 211 Gt. Šest největších ročních úbytků celého záznamu
          nastalo během sedmi let 2019–2025. <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink>
        </p>

        <p>
          Velikost těchto čísel je srozumitelnější po převodu na objem vody. Jedna gigatuna je miliarda tun a přibližně jeden kilometr krychlový
          vody. Úbytek 408 Gt v roce 2025 tedy odpovídá asi 408 km³ vody rozložené mezi ledovce světa. Kumulovaných
          9 583 Gt odpovídá 26,4 ± 3,3 mm globální střední hladiny moře. Roční hodnota 2025 odpovídá 1,1 ± 0,4 mm. Tento
          přepočet popisuje tentýž hmotnostní úbytek v jiné jednotce, nikoli samostatné měření hladiny.{" "}
          <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink>{" "}
          Zveřejněná data WGMS uvádějí pro rok 2025 hodnotu 1,126 mm.{" "}
          <SourceLink id="DOI_10_5904_wgms_amce_2026_02_10">WGMS AMCE 2026</SourceLink>{" "}
          Přehledová stránka Copernicus uvádí pro týž rok 1,7 mm. Tato vyšší hodnota úbytku 408 Gt v datech WGMS
          neodpovídá.{" "}
          <SourceLink id="WEB_Copernicus_Glaciers_Copernicus_5ae74590">Copernicus: Glaciers</SourceLink>
        </p>

        <p>
          Globální zpracování družicových výškových map zjistilo pro roky 2000–2019 průměrný úbytek 267 ± 16
          Gt za rok. Autoři současně vyčíslili, že tempo úbytku se během těchto dvou desetiletí zvyšovalo o 48 ± 16 Gt za
          rok za desetiletí. Tento výsledek vznikl převážně z opakovaných stereoskopických snímků ASTER, doplněných
          výškovými modely ArcticDEM a REMA. Autoři jej ověřovali vůči laserovým měřením z družice
          ICESat, leteckému měření a přesnějším regionálním výškovým mapám.{" "}
          <SourceLink id="DOI_10_1038_s41586_021_03436_z">Hugonnet et al., 2021</SourceLink>
        </p>

        <p>
          GlaMBIE pro překrývající se, ale delší období 2000–2023 spojila čtyři měřicí postupy. Výsledkem je −6 542 ±
          387 Gt za celé období, v průměru −273 ± 16 Gt za rok. Průměrný roční úbytek vzrostl z 231 ± 23 Gt v letech
          2000–2011 na 314 ± 23 Gt v letech 2012–2023, tedy o 36 ± 10 %. Shoda s družicovým odhadem pro roky 2000–2019
          se týká globální velikosti. GlaMBIE současně nachází větší rozdíly mezi metodami v některých jednotlivých
          oblastech. <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <p>
          Úbytek není mezi oblastmi rozdělen rovnoměrně. V letech 2000–2023 ztratilo hmotnost všech 19 oblastí GlaMBIE.
          Největší podíl globálního úbytku v gigatunách připadal na Aljašku (22 %), kanadskou Arktidu (20 %), okrajové
          ledovce Grónska (13 %) a jižní Andy (10 %). Vzhledem k počáteční hmotnosti byly největší relativní ztráty ve
          střední Evropě (39 %), na Kavkaze (35 %) a na Novém Zélandu (29 %). Absolutní gigatuny a procento původní
          hmotnosti proto odpovídají na dvě různé otázky. <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>
        </p>

        <p>
          Také jediný rok může mít v jednotlivých oblastech odlišné pořadí podle zvolené jednotky. V roce 2025 byla
          plošně průměrná ztráta největší v západní Kanadě a USA, na Islandu a ve střední Evropě. Největší příspěvek ke
          globálnímu součtu v gigatunách však pocházel z vysokohorské Asie, Aljašky a ruské Arktidy, protože tyto
          oblasti mají větší plochu ledovců. <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink>
        </p>

        <figure className="article-figure article-figure--scroll-mobile">
          <div className="article-figure__scroll" tabIndex={0} aria-label="Vodorovně posuvný graf kumulované změny hmotnosti ledovců">
            <Image
              className="article-figure__media"
              src="/media/mountain-glaciers/copernicus-cumulative-mass-1976-2025.png"
              alt="Křivka kumulované globální změny hmotnosti ledovců od roku 1976 do roku 2025"
              width={1200}
              height={970}
              sizes="(max-width: 900px) 720px, 900px"
              unoptimized
            />
          </div>
          <figcaption>
            Kumulovaná globální změna hmotnosti od začátku glaciologického roku 1976. Křivka sčítá kladné a záporné
            roční hodnoty. Světle modré pole vyjadřuje zveřejněnou nejistotu. Grafická verze Copernicus popisuje koncový
            součet jako −9 581 Gt, zatímco související recenzovaná práce WGMS uvádí −9 583 ± 1 211 Gt.
            Součet −9 583 Gt obsahují i{" "}
            <SourceLink id="DOI_10_5904_wgms_amce_2026_02_10">zveřejněná data WGMS</SourceLink>. Příčinu rozdílu 2 Gt
            podklady nevysvětlují, proto jej nepřisuzujeme automaticky zaokrouhlení.
            V textu používáme údaj z práce. Data: WGMS. Graf: C3S/ECMWF/WGMS, 2026. Zdroj:{" "}
            <SourceLink id="WEB_Copernicus_Glaciers_Copernicus_5ae74590">Copernicus Climate Indicator: Glaciers, obr. 4</SourceLink>.
          </figcaption>
        </figure>

        <div className="article-observation-summary">
          <p className="eyebrow">Shrnutí pozorování</p>
          <p>
            U horských ledovců po celém světě dlouhodobě převažuje ústup čela a úbytek hmotnosti. Mezi roky 2000 a
            2023 ztratilo hmotnost všech 19 sledovaných ledovcových oblastí. Celkový úbytek činil přibližně 6 540
            gigatun. Průměrná roční ztráta vzrostla z 231 gigatun v letech 2000–2011 na 314 gigatun v letech
            2012–2023, tedy o 36 %. Od roku 1975 do roku 2025 ubylo přibližně 9 600 gigatun ledu a šest největších
            ročních ztrát nastalo během sedmi let 2019–2025. Samotný glaciologický rok 2025 přinesl úbytek asi
            400 gigatun. V období 2000–2023 největší část globální ztráty v gigatunách připadala na Aljašku a kanadskou
            Arktidu, zatímco
            největší podíl původní hmotnosti ztratily ledovce ve střední Evropě, na Kavkaze a na Novém Zélandu.
          </p>
        </div>

        <p>
          Jak přírůstky sněhu, tání a proudění společně vysvětlují měřený úbytek a rozdílnou odezvu čel, rozebírá článek
          <Link href="/mechanismy/hmotnostni-bilance-horskych-ledovcu/"> Proč horské ledovce ztrácejí hmotu a ustupují?</Link>
        </p>

        <p>Kolik ledu mohou ledovce ztratit při různém oteplení, počítá projekce <Link href="/projekce/hmotnost-svetovych-ledovcu/">Kolik ledu mohou do roku 2100 ztratit světové ledovce?</Link></p>

        <h2>Prameny a data</h2>
        <p>
          Karty zdrojů oddělují trvalý identifikátor DOI od veřejného plného textu nebo dat. U Hugonneta a kol.
          (2021) je dostupný recenzovaný autorský rukopis v institucionálním repozitáři. Práci WGMS (2026) ve vydané
          podobě zveřejňuje repozitář Victoria University of Wellington. Další
          plné texty jsou u vydavatelů nebo v institucionálních a autorských archivech. U rozsáhlých datových souborů vede odkaz nejprve na katalog
          s dokumentací a možnostmi stažení.
        </p>
        <div className="article-source-groups">
          <section>
            <h3>Primární studie</h3>
            <ul>
              <li><SourceLink id="DOI_10_1029_2005gl022552">Vincent a kol., 2005</SourceLink>: historické mapy, morény a rekonstrukce alpských ledovců.</li>
              <li><SourceLink id="DOI_10_5194_tc_7_47_2013">Thibert a kol., 2013</SourceLink>: sezonní řada Sarennes a její zpracování.</li>
              <li><SourceLink id="DOI_10_3189_002214309789470969">Oerlemans a kol., 2009</SourceLink>: místní měření počasí, odrazivosti a úbytku povrchu na Morteratschi.</li>
              <li><SourceLink id="DOI_10_3189_172756501781832098">Pelto a Hedlund, 2001</SourceLink>: fotografické a terénní záznamy změn čel v severních Kaskádách.</li>
              <li>
                <SourceLink id="DOI_10_3189_s002214300002757x">Schytt, 1962</SourceLink>:
                původní popis prvních šestnácti let hmotnostní bilance Storglaciären.
              </li>
              <li>
                <SourceLink id="DOI_10_3189_2015jog15j017">Zemp et al., 2015</SourceLink>:
                společné vyhodnocení historických změn délky, objemu a hmotnosti do roku 2010.
              </li>
              <li>
                <SourceLink id="DOI_10_1038_s41586_021_03436_z">Hugonnet et al., 2021</SourceLink>:
                globální změny výšky a hmotnosti z družicových snímků v letech 2000–2019.
              </li>
              <li>
                <SourceLink id="DOI_10_1038_s41586_024_08545_z">GlaMBIE Team, 2025</SourceLink>:
                porovnání a spojení čtyř pozorovacích metod pro roky 2000–2023.
              </li>
              <li>
                <SourceLink id="DOI_10_1038_s43017_026_00777_z">WGMS Network, 2026</SourceLink>:
                aktuální globální a regionální bilance za rok 2025 a od roku 1975.
              </li>
            </ul>
          </section>

          <section>
            <h3>Metodické práce</h3>
            <ul>
              <li>
                <SourceLink id="WEB_World_Glacier_Monitoring_Ser_glosar_UNESCO_a_WGMS_06fc9a79">Cogley et al., 2011</SourceLink>:
                mezinárodní definice ledovce, hmotnostní bilance, období a jednotek.
              </li>
              <li>
                <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">WMO, 2024</SourceLink>:
                současný návod pro měření ledovců v terénu a dálkovým průzkumem.
              </li>
              <li>
                <SourceLink id="DOI_10_1017_jog_2019_66">O’Neel et al., 2019</SourceLink>:
                terénní měření, prostorové rozložení bodů a geodetická kontrola dlouhých záznamů.
              </li>
              <li>
                <SourceLink id="DOI_10_5194_tc_5_271_2011">Nuth &amp; Kääb, 2011</SourceLink> a{" "}
                <SourceLink id="DOI_10_5194_tc_7_877_2013">Huss, 2013</SourceLink>:
                zarovnání výškových modelů a převod změny objemu na hmotnost.
              </li>
              <li>
                <SourceLink id="DOI_10_5194_essd_17_1977_2025">Dussaillant et al., 2025</SourceLink>:
                roční globální produkt, prostorové doplňování, ověření a výpočet nejistoty.
              </li>
            </ul>
          </section>

          <section>
            <h3>Datové portály a stahování</h3>
            <ul>
              <li>
                <SourceLink id="DOI_10_5904_wgms_fog_2026_02_10">FoG 2026</SourceLink>:
                jednotlivá historická a současná pozorování ve stahovatelných tabulkách.
              </li>
              <li>
                <SourceLink id="DOI_10_5904_wgms_amce_2026_02_10">AMCE 1976–2025</SourceLink>:
                roční hodnoty pro ledovce, mřížku, oblasti a celý svět.
              </li>
              <li>
                <SourceLink id="DOI_10_5904_wgms_glambie_2024_07">GlaMBIE</SourceLink>:
                vstupní i kombinované odhady podle metod a oblastí.
              </li>
              <li>
                <SourceLink id="DOI_10_6096_13">Hugonnet et al., datový katalog</SourceLink>:
                výškové a hmotnostní změny pro jednotlivé ledovce i mapové dlaždice.
              </li>
              <li>
                <SourceLink id="DATA_Hugonnet_2021_Figure1">Hugonnet a kol., podklady k obrázku 1</SourceLink>:
                přímo dostupná tabulka regionálních a globálních výsledků ve formátu XLSX.
              </li>
              <li>
                <SourceLink id="DOI_10_5067_f6jmovy5navz">RGI v7</SourceLink> a{" "}
                <SourceLink id="WEB_glims_org_GLIMS_Glacier_Database_2d3c95bb">GLIMS</SourceLink>:
                globální obrysy, atributy a opakovaná mapování ledovců.
              </li>
            </ul>
          </section>

          <section>
            <h3>Obrazy, grafy a podmínky použití</h3>
            <ul>
              <li>
                <SourceLink id="WEB_U_S_Geological_Survey_Grinnell_Glacier_Pair_248d244b">Grinnell Glacier Pair</SourceLink> a{" "}
                <SourceLink id="WEB_U_S_Geological_Survey_Ablation_Stake_on_Wolverine_Glacier_276f80c5">Ablation Stake on Wolverine Glacier</SourceLink>:
                USGS označuje oba soubory jako volné dílo. Fotografové a původ jsou uvedeni u obrazů.
              </li>
              <li>
                <SourceLink id="WEB_Copernicus_Glaciers_Copernicus_5ae74590">Copernicus Climate Indicator: Glaciers</SourceLink>,
                obr. 1, 3b a 4. Data WGMS, kredit C3S/ECMWF/WGMS.
              </li>
              <li>
                Převzetí grafů dovoluje{" "}
                <SourceLink id="WEB_Copernicus_Licence_to_use_Copernicus_Products_rev_12_4244ad0f">
                  Licence to use Copernicus Products
                </SourceLink>
                . Materiál je použit beze změny. Evropská komise ani ECMWF neodpovídají za způsob jeho dalšího použití.
              </li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
