import Link from "next/link";
import { SourceLink } from "./SourceLink";

export function WheatHeatDroughtArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#ruzyne">Pokus v Praze-Ruzyni</a></li>
              <li><a href="#teplota-porostu">Teplota porostu</a></li>
              <li><a href="#ceska-sklizen">Česká sklizeň v roce 2018</a></li>
              <li><a href="#kveteni-a-rust-zrna">Horko při kvetení a při růstu zrna</a></li>
              <li><a href="#souhrn-pokusu">Souhrn pokusů s horkem a suchem</a></li>
              <li><a href="#vliv-oteplovani">Vliv oteplování v severním Kazachstánu</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="ruzyne">Pokus v Praze-Ruzyni</h2>
        <p>
          Na pokusném poli Výzkumného ústavu rostlinné výroby v Praze-Ruzyni pěstovali Gabriela Kurešová
          a její kolegové v letech 2018 až 2021 ozimou pšenici ve třech variantách. Lišily se jen tím,
          kolik vody měly rostliny od kvetení do zralosti. Kontrolní parcely dostaly to, co napršelo.
          Nad parcely určené pro sucho najížděl při vydatnějším dešti pojízdný přístřešek s průhlednou
          střechou. Třetí skupinu parcel vědci zavlažovali hadicemi položenými mezi řádky. Odrůda, půda
          i počasí nad polem zůstaly společné. Rozdíl ve sklizni proto lze připsat vodě.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(Kurešová a kol. 2022, oddíly 2.1 až 2.3)</SourceLink>
        </p>
        <p>
          Jeden milimetr srážek znamená litr vody na metr čtvereční. V roce 2018 odvedl přístřešek
          ze suchých parcel 92 mm deště. Zavlažované parcely dostaly navíc 234 mm vody, aby vlhkost
          půdy do hloubky 90 centimetrů neklesla pod 70 % zásoby, kterou půda dokáže rostlinám
          poskytnout. Na suchých parcelách nechali vědci tuto zásobu klesnout pod 30 %. Po odkvětu
          ji kořeny postupně vyčerpaly až k hranici, za kterou už rostlina vodu z půdy nezíská.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(množství vody a vlhkost půdy, oddíl 2.2)</SourceLink>
        </p>
        <p>
          Výnos se udává v tunách zrna na hektar, tedy na plochu 100 krát 100 metrů. Vědci jej přepočítali
          ze sklizně pokusných parcel. Kontrolní variantu opakovali na čtyřech parcelách, suchou
          a zavlažovanou na dvou. Tabulka ukazuje odrůdu Rebel v roce 2018, který byl ze čtyř
          sledovaných let v Ruzyni nejsušší a nejteplejší.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(uspořádání pokusu a počasí, oddíly 2.3 a 3.1)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="ruzyne-podklady">
              <caption>Ozimá pšenice Rebel v Praze-Ruzyni v roce 2018. Tři varianty téhož polního pokusu</caption>
              <thead>
                <tr><th scope="col">Voda od kvetení</th><th scope="col">Výnos (t/ha)</th><th scope="col">Teplota porostu (°C)</th></tr>
              </thead>
              <tbody>
                <tr><th scope="row">Déšť zachycený přístřeškem</th><td>4,12</td><td>36,05</td></tr>
                <tr><th scope="row">Jen déšť</th><td>7,03</td><td>32,70</td></tr>
                <tr><th scope="row">Déšť a závlaha</th><td>8,19</td><td>26,90</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="ruzyne-podklady">
            Výnos je průměr z opakovaných parcel. Teplotu porostu změřili vědci termokamerou kolem poledne
            na začátku růstu zrn. V původních tabulkách mají varianty označení S, C a IR.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(tabulka 3 pro výnos, tabulka 4 pro teplotu porostu)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Pšenice bez deště po odkvětu dala 4,12 tuny z hektaru. Oproti 7,03 tuny na kontrolních parcelách
          chybělo 2,91 tuny, tedy 41 %. Závlaha přidala ke kontrolnímu výnosu 1,16 tuny, přibližně 17 %.
          I pšenice odkázaná na déšť tedy v roce 2018 trpěla nedostatkem vody. Podobně dopadla druhá
          odrůda Ponticus s výnosy 3,85, 7,01 a 7,50 tuny. V průměru všech čtyř let sklidili vědci
          ze suchých parcel přibližně dvě třetiny toho, co z kontrolních.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(tabulka 3 a oddíl 3.2)</SourceLink>
        </p>

        <h2 id="teplota-porostu">Teplota porostu</h2>
        <p>
          Poslední sloupec tabulky ukazuje, že voda rozhodovala také o teplotě samotných rostlin.
          Vědci mířili termokamerou na porost z výšky asi půl metru. Měřili mezi dvanáctou
          a čtrnáctou hodinou za jasné oblohy a slabého větru. Suchý porost měl 36,05 °C, zavlažovaný
          26,90 °C. Parcely přitom ležely vedle sebe pod stejným sluncem a ve stejném vzduchu.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(postup měření v oddíle 2.4, hodnoty v tabulce 4)</SourceLink>
        </p>
        <p>
          Rozdíl devíti stupňů vysvětluje výpar. Rostlina s dostatkem vody ji odpařuje listy
          a přeměna kapalné vody v páru odebírá listům teplo. Když voda v půdě dojde, výpar zeslábne
          a list se na slunci ohřeje víc.{" "}
          <Link href="/mechanismy/mechanismy-vln-veder/#energie-a-voda">Stejný děj zesiluje vedro nad vyschlou krajinou</Link>.
          Teplota porostu je proto jiná veličina než teplota vzduchu z meteorologické stanice,
          kterou{" "}
          <Link href="/pozorovani/vlny-veder/#mereni-teploty">čidlo měří ve stínu radiačního krytu</Link>.
          Tentýž horký den znamená pro žíznivou pšenici vyšší teplotu listů a klasů než pro pšenici
          s vodou.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(teplota porostu jako ukazatel nedostatku vody, oddíl 4.2)</SourceLink>
        </p>
        <p>
          Ruzyňský pokus tedy měnil vodu a teplota rostlin se měnila s ní. Kolik ze ztráty 2,91 tuny
          způsobil nedostatek vody pro růst zrna a kolik vyšší teplota pletiv, z něj určit nelze.
          Ve čtyřletém průměru byly suché parcely teplejší než kontrolní o něco přes jeden stupeň,
          28,24 oproti 27,07 °C, a zavlažované měly 24,36 °C. Teplejší porost dával nižší výnos
          ve všech letech, souvislost však byla většinou příliš slabá, aby ji šlo odlišit od náhody.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(průměrné teploty a korelace s výnosem, oddíl 3.3)</SourceLink>
        </p>

        <h2 id="ceska-sklizen">Česká sklizeň v roce 2018</h2>
        <p>
          Český statistický úřad zveřejňuje konečné údaje o sklizni za celou zemi i podle krajů.
          V roce 2018 se ozimá pšenice sklízela z 773 678 hektarů a sklidilo se 4 227 344 tun zrna. Podíl obou čísel
          dává průměrný výnos 5,46 tuny na hektar. Celková sklizeň v tunách a výnos na hektar
          jsou dva různé údaje. Sklizeň může klesnout i proto, že zemědělci osejí menší plochu.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2018">(ČSÚ, tabulka 8, řádek Česká republika)</SourceLink>
        </p>
        <p>
          Celostátní průměr spojuje pole s různou půdou, odrůdami, hnojením i srážkami. Rozdíl mezi
          5,46 tuny v celém Česku a 7,03 tuny na ruzyňských kontrolních parcelách proto vypovídá
          hlavně o rozdílu mezi běžným polem a malou pokusnou parcelou na úrodné černozemi.
          Účinek sucha ukazuje až srovnání uvnitř pokusu, kde se parcely lišily jedinou podmínkou.
          Ze statistiky naopak poznáme, kolik zrna se v zemi skutečně sklidilo. Pokus na jednom poli
          na tuto otázku neodpoví.{" "}
          <SourceLink id="DATA_CSU_Sklizen_2018">(celostátní výnos)</SourceLink>{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(stanoviště a půda pokusu, oddíl 2.1)</SourceLink>
        </p>

        <h2 id="kveteni-a-rust-zrna">Horko při kvetení a při růstu zrna</h2>
        <p>
          Abychom poznali účinek samotného horka, musí pokus ohřát rostliny, které mají dost vody.
          V australském Adelaide postavili Hasim Talukder a jeho kolegové v roce 2009 nad části
          polního porostu průhledné komory. Teplotu v nich na jediný den postupně zvýšili až na 35 °C,
          tři hodiny ji udrželi a potom nechali klesnout. Jedny parcely takto ohřáli těsně před
          kvetením, jiné sedm až deset dní po něm. U čtyř odrůd pak porovnali sklizeň s neohřátými
          parcelami. Po horku před kvetením byl výnos podle odrůdy nižší o 18 až 35 %, po horku
          na začátku růstu zrna o 19 až 30 %. Zrna byla lehčí a v části květů se zrno
          vůbec nezaložilo.{" "}
          <SourceLink id="2010_Talukder_Horko_Kveteni">(Talukder a kol. 2010, souhrn výsledků)</SourceLink>
        </p>
        <p>
          Zrno pšenice se vyvíjí ve dvou krocích. V prvních dnech po odkvětu se v něm dělí buňky,
          teprve potom je rostlina plní škrobem. Christine Girousseová z francouzského výzkumného
          ústavu INRAE vystavila pšenici odrůdy Récital horku v každém z obou období zvlášť. Rostliny
          rostly venku v nádobách o ploše dvou metrů čtverečních pod průhledným krytem a měly dostatek
          vody. Po čtyři dny za sebou je vždy na čtyři hodiny ohřála na 38 °C.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0285218">(Girousseová 2023, uspořádání pokusu)</SourceLink>
        </p>
        <p>
          Po horku přibližně pět dní po odkvětu vzniklo v zrnu o 37 % méně buněk. Ty ale narostly
          větší a zralé zrno vážilo 40,8 miligramu oproti 42,6 miligramu u neohřátých rostlin.
          Takový rozdíl nelze odlišit od běžného kolísání mezi zrny. Po horku přibližně 23 dní
          po odkvětu, kdy se zrno plnilo, vážilo zralé zrno 36,1 miligramu, o 15 % méně. Stejné
          čtyři horké dny tedy měly různý následek podle toho, v jaké fázi zrno zastihly. Pokus
          sledoval jedinou odrůdu a zrna ze střední části klasu.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0285218">(počet buněk na obr. 5, hmotnost zrn v tabulce 1)</SourceLink>
        </p>

        <h2 id="souhrn-pokusu">Souhrn pokusů s horkem a suchem</h2>
        <p>
          Arisede Chisaka s kolegy hledal pokusy, které na stejné pšenici
          vyzkoušely všechny čtyři možnosti: běžné podmínky, samotné sucho, samotné horko a obojí
          současně. V databázích Web of Science a Scopus prošli 2 483 záznamů. Podmínky splnilo
          36 prací z let 1984 až 2023 se 141 čtveřicemi takových variant. Ruzyňský pokus samostatnou
          variantu s horkem neměl.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(Chisaka a kol. 2026, výběr studií)</SourceLink>
        </p>
        <p>
          Autoři spojili výsledky pro výnos a jeho složky, například počet zrn. Oproti běžným podmínkám
          vyšel v průměru pokles o 22 % při suchu, o 27 % při horku a o 49 % při obojím současně.
          V polních pokusech byly poklesy menší než v nádobách, 17, 22 a 38 % oproti 24, 32 a 53 %.
          Průměr tedy závisí na tom, které pokusy a ukazatele do něj vstoupí. Jednotlivé výsledky
          se navíc lišily mnohem víc, než by odpovídalo náhodě, a doba, kdy stres přišel, vysvětlila
          jen malou část těchto rozdílů.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(společné odhady a rozdíly mezi pokusy)</SourceLink>
        </p>
        <p>
          Ztráta při horku a suchu současně se v průměru blížila součtu obou samostatných ztrát.
          Při mírném stresu bývala o něco větší než součet. Když obě samostatné ztráty dohromady
          přesáhly asi 37 %, zůstávala společná ztráta pod jejich součtem. Autoři to z velké části
          připisují prosté mezi: výnos nemůže klesnout pod nulu, takže dvě velké ztráty
          se nemohou celé sečíst.{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(vztah mezi součtem a společnou ztrátou)</SourceLink>
        </p>

        <h2 id="vliv-oteplovani">Vliv oteplování v severním Kazachstánu</h2>
        <p>
          Pokusy ukazují, co horko a sucho s pšenicí udělají. Kolik zrna chybí kvůli oteplování
          způsobenému člověkem, je jiná otázka. Paula Romanovská s kolegy na ni odpovídala pro tři
          oblasti severního Kazachstánu, kde se pěstuje jarní pšenice. Z úředních
          statistik výnosů za roky 1993 až 2019 odvodili, jak výnos v jednotlivých letech souvisel
          se šesti ukazateli počasí, většinou z období od května do září. Patřily k nim nejvyšší denní teploty, noční
          minima v době kvetení a zrání, srážky a délka období beze srážek.{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(Romanovská a kol. 2024, data a statistický model)</SourceLink>
        </p>
        <p>
          Do tohoto vztahu pak dosadili počasí ze dvou klimatických modelů. Každý model spočítal
          padesát průběhů se skutečným vývojem skleníkových plynů a dalších lidských vlivů a padesát
          průběhů bez nich. Rozdíl mezi oběma sadami udává, o kolik by sklizeň byla vyšší v klimatu
          bez lidského vlivu. Za roky 2000 až 2019 vyšla produkce pšenice v těchto oblastech nižší
          o 6,2 % podle jednoho modelu a o 8,2 % podle druhého. Rozhodly vyšší noční teploty v době
          kvetení a zrání a silnější horko. Srážek v modelech se skutečným vývojem naopak přibylo,
          hlavně od ledna do března.{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(srovnání obou klimat, obr. 9 a 10)</SourceLink>
        </p>
        <p>
          Výsledek platí pro kazašskou jarní pšenici a pro vztah mezi počasím a výnosem, jaký tam
          panoval v uplynulých desetiletích. Statistický vztah vysvětlil při kontrole na letech,
          ze kterých nebyl odvozen, přibližně polovinu meziročního kolísání výnosu. Nezahrnuje vliv
          vyšší koncentrace oxidu uhličitého na růst rostlin. Pro českou ozimou pšenici, která kvete
          a dozrává dříve a v jiném podnebí, by bylo třeba stejný postup provést s českými výnosy
          a počasím.{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(ověření modelu a omezení studie)</SourceLink>
        </p>
        <p>
          Hlavní nejistoty se u jednotlivých kroků liší. V Ruzyni stojí výsledek na malém počtu
          parcel v jednom roce a na jednom poli. Souhrn pokusů spojuje velmi rozdílné podmínky.
          Kazašský odhad závisí na dvou klimatických modelech a na statistickém vztahu, který část
          kolísání výnosu nevysvětluje. Závěr o tom, že nedostatek vody po odkvětu výnos snižuje,
          se o všechny tři opírá společně. Velikost ztráty platí vždy jen pro dané podmínky.{" "}
          <SourceLink id="DOI_10_3390_agronomy12122941">(počet opakování)</SourceLink>{" "}
          <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(rozdíly mezi pokusy)</SourceLink>{" "}
          <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(omezení odhadu)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Co omezuje srovnání a jak ověřit podklady</summary>
          <p>
            Pro kontrolu ruzyňských čísel otevřete v článku tabulku 3. Řádky jsou seřazené podle
            variant C, S a IR a odrůd, sloupec 2018 uvádí u odrůdy Rebel hodnoty 7,03, 4,12 a 8,19
            se směrodatnou odchylkou. Podíl 4,12 a 7,03 je 0,586, ztráta tedy činí 41 %.
            Suchá a zavlažovaná varianta měly jen dvě opakování, proto odchylka u nich popisuje
            rozdíl mezi dvěma parcelami. Souhrn článku uvádí pro čtyřletý průměr suchých parcel
            67 % kontrolního výnosu, oddíl 3.2 uvádí 68 %. V textu proto píšeme o dvou třetinách.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(tabulka 3, souhrn a oddíl 3.2)</SourceLink>
          </p>
          <p>
            Teplotu porostu měřili vědci v určenou denní dobu, takže jednotlivé odrůdy a roky
            nezastihli vždy ve stejné fázi vývoje. Hodnoty v naší tabulce pocházejí z jediného
            termínu měření. Sami autoři uvádějí, že průběžné měření po celou dobu růstu zrna
            by o porostu vypovídalo lépe.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(diskuse k měření teploty, oddíl 4.2)</SourceLink>
          </p>
          <p>
            V tabulce 8 Českého statistického úřadu najdete v řádku „Česká republika“ sklizňovou
            plochu 773 678 hektarů, výnos 5,46 tuny na hektar a sklizeň 4 227 344 tun. Vydělením
            sklizně plochou vyjde 5,464. Stejná tabulka uvádí i kraje, například Středočeský
            s výnosem 5,54 tuny na hektar.{" "}
            <SourceLink id="DATA_CSU_Sklizen_2018">(tabulka 8, pšenice ozimá podle krajů)</SourceLink>
          </p>
          <p>
            V souhrnu pokusů chyběl u části výsledků údaj o rozptylu a autoři jej museli odhadnout.
            V mnoha polních pokusech se horko navozovalo pozdějším setím. Pozdě zasetá pšenice
            ale roste také při jiné délce dne a jiném slunečním svitu, takže se účinek teploty mísí
            s dalšími vlivy. V nádobách se horko často udržovalo mnoho hodin denně, déle než
            při běžném denním chodu teploty na poli.{" "}
            <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(omezení zařazených pokusů)</SourceLink>
          </p>
          <p>
            Z adelaidského pokusu je veřejně dostupný souhrn s výsledky pro jednotlivé odrůdy.
            Jde o příspěvek z konference a jeden rok měření. V kazašské studii má jeden z klimatických
            modelů citlivost na skleníkové plyny při horním okraji uznávaného rozmezí a druhý
            při dolním. Autoři proto uvádějí oba výsledky vedle sebe.{" "}
            <SourceLink id="2010_Talukder_Horko_Kveteni">(záznam příspěvku)</SourceLink>{" "}
            <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(volba klimatických modelů)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V Praze-Ruzyni dala v roce 2018 ozimá pšenice Rebel 7,03 tuny zrna z hektaru, když měla
            jen déšť. Na sousedních parcelách, kam po odkvětu déšť nedopadl, to bylo 4,12 tuny,
            o 41 % méně. Se závlahou výnos vzrostl na 8,19 tuny. Suchý porost byl v poledne
            o devět stupňů teplejší než zavlažovaný, protože se neochlazoval výparem. Pokus tak
            ukazuje účinek vody. Teplota rostlin se měnila spolu s ní a její samostatný podíl
            z něj nevyčteme.{" "}
            <SourceLink id="DOI_10_3390_agronomy12122941">(pokus v Ruzyni, tabulky 3 a 4)</SourceLink>
          </p>
          <p>
            Samotné horko snížilo výnos i u pšenice s dostatkem vody. V Adelaide stačil jediný den
            s teplotou do 35 °C kolem kvetení a výnos čtyř odrůd klesl o 18 až 35 %. Ve Francii
            zrno sneslo čtyři horké dny krátce po odkvětu bez průkazné ztráty hmotnosti, stejné horko
            při plnění zrna ji snížilo o 15 %. Souhrn 36 prací udává průměrný pokles o 22 % při suchu,
            o 27 % při horku a o 49 % při obojím. Tato čísla závisejí na zařazených pokusech
            a v polních podmínkách vycházela nižší.{" "}
            <SourceLink id="2010_Talukder_Horko_Kveteni">(horko kolem kvetení)</SourceLink>{" "}
            <SourceLink id="DOI_10_1371_journal_pone_0285218">(horko při růstu zrna)</SourceLink>{" "}
            <SourceLink id="DOI_10_1016_j_agrformet_2026_111189">(souhrn pokusů)</SourceLink>
          </p>
          <p>
            V Česku se v roce 2018 sklidilo 4,23 milionu tun ozimé pšenice při průměrném výnosu
            5,46 tuny na hektar. Jakou část tohoto výsledku ovlivnilo horko a sucho a jakou oteplování
            způsobené člověkem, zatím doložit neumíme. Pro severní Kazachstán vyšla produkce pšenice
            za roky 2000 až 2019 vlivem oteplování nižší o 6 až 8 %. Podobný odhad pro Česko
            by vyžadoval spojit české výnosy s počasím v době kvetení a růstu zrna a porovnat
            skutečné klima s klimatem bez lidského vlivu.{" "}
            <SourceLink id="DATA_CSU_Sklizen_2018">(česká sklizeň 2018)</SourceLink>{" "}
            <SourceLink id="DOI_10_1088_2752_5295_ad53f7">(odhad pro severní Kazachstán)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
