import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/povoden-v-krnove";

export function KrnovFloodArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#mestske-domy">Městské domy a byty</a></li>
              <li><a href="#mapa-rozlivu">Mapa rozlivu</a></li>
              <li><a href="#domy-v-zaplavenem-uzemi">Domy v zaplaveném území</a></li>
              <li><a href="#opava-a-opavice">Hladiny Opavy a Opavice</a></li>
              <li><a href="#skody-v-zahranici">Škody v Německu, Anglii a Vietnamu</a></li>
              <li><a href="#prehledove-studie">Přehledové studie</a></li>
              <li><a href="#vliv-oteplovani">Vliv oteplování při níži Boris</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="mestske-domy">Městské domy a byty</h2>
        <p>
          V domově pro seniory v Rooseveltově ulici voda zničila technické zázemí v suterénu.
          Na náměstí Minoritů statik rozhodl o odstranění objektu, kde býval zverimex. Hasiči jej
          zbourali 21. října. U obou budov by v mapě stačila značka „zaplaveno“. O rozsahu oprav
          vypovídá až to, kam voda uvnitř vystoupila, jaké zařízení zasáhla a v jakém stavu
          zůstala stavba po jejím opadnutí.{" "}
          <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(zpráva městského odboru v Krnovských listech)</SourceLink>
        </p>
        <p>
          Město v říjnu zveřejnilo soupis vlastních domů. U zatopených bytových domů uvádí
          průměrnou výšku vody 160 centimetrů měřenou od podlahy sklepa. Dům se tedy do soupisu
          dostal, i když voda zůstala pod úrovní nejnižšího bytu. Ve sloupci „Zaplavené“ počítá
          každý dům jednou bez ohledu na počet bytů. Byty, do kterých voda vnikla, uvádí město
          zvlášť. Bylo jich 58.{" "}
          <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(způsob měření a počty domů)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="soupis-domu">
              <caption>Domy ve vlastnictví Krnova při povodni v září 2024</caption>
              <thead><tr><th scope="col">Druh domu</th><th scope="col">Zaplavené</th><th scope="col">Celkem</th></tr></thead>
              <tbody>
                <tr><th scope="row">Bytové</th><td>81</td><td>103</td></tr>
                <tr><th scope="row">Nebytové</th><td>2</td><td>2</td></tr>
                <tr><th scope="row">Ostatní</th><td>77</td><td>83</td></tr>
                <tr><th scope="row">Celkem</th><td>160</td><td>188</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="soupis-domu">
            Do kategorie „ostatní“ město řadí také školy a sportoviště. Součet prvních tří řádků
            dává 160 zaplavených domů ze 188 městských, po zaokrouhlení 85 %. Jen mezi bytovými
            domy vychází 81 ze 103, přibližně 79 %.{" "}
            <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(původní soupis, str. 2)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Město po povodni urychleně opravilo 53 dosud volných bytů. Přidělovalo je jak nájemníkům
          ze zaplavených městských bytů, tak lidem z okolních obcí, kteří přišli o domov.
          Z počtu opravených bytů proto nelze dopočítat, kolik krnovských rodin se vystěhovalo
          ani jak dlouho čekaly na návrat.{" "}
          <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(přidělování náhradního bydlení)</SourceLink>
        </p>

        <h2 id="mapa-rozlivu">Mapa rozlivu</h2>
        <p>
          Do Krnova přitéká Opava od západu a Opavice od severozápadu. Na mapě je podél každé řeky
          patrný úzký pás zaplaveného údolí. V městské zástavbě se pásy spojují v širokou
          souvislou plochu. Mapa zachycuje nejzazší rozsah vody během povodně. Jedna část města
          mohla být pod vodou dříve než druhá.{" "}
          <SourceLink id="DATA_VUV_Rozliv_Povodne_2024">(vrstva skutečného rozlivu)</SourceLink>{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(závěrečná zpráva, obr. 9.15)</SourceLink>
        </p>
        <figure className="article-figure">
          <a href={media + "/rozliv.png"} aria-label="Otevřít mapu rozlivu v Krnově v plné velikosti">
            <Image className="article-figure__media" src={media + "/rozliv.png"} width={1800} height={1200}
              sizes="(max-width: 900px) 100vw, 780px" unoptimized
              alt="Modře vyznačené území se táhne podél Opavy a Opavice a pokrývá velkou souvislou část centra Krnova. Dva body označují vodočty před soutokem." />
          </a>
          <figcaption>
            Modrá výplň ukazuje zmapovaný rozliv na české straně hranice, body polohu obou vodočtů.
            Výřez zahrnuje centrum města a část obou údolí. Podklad © ČÚZK jsme převedli do odstínů
            šedi a překryli daty VÚV TGM a ČHMÚ.{" "}
            <SourceLink id="DATA_CUZK_ZTM10">(topografická mapa)</SourceLink>{" "}
            <SourceLink id="DATA_VUV_Rozliv_Povodne_2024">(původní rozliv)</SourceLink>{" "}
            <SourceLink id="WEB_Creative_Commons_Deed_Attribution_4_0_International_Creative_Comm_f3dd853d">(licence CC BY 4.0)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Kudy přesně vedla hranice vody, hydrologové skládali z několika stop. Po povodni zaměřili
          místa, kam voda vystoupila. K dispozici měli také snímky z letadel a družic. Snímek
          pořízený při poklesu hladiny ukáže užší pruh vody. V Krnově proto využili i výpočet
          proudění podle terénu, koryt a polohy budov. Výsledek porovnali s povodňovými stopami
          v terénu. Celý modrý výřez patří v původních datech do kategorie s vyšší přesností.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(kapitola 9, podklady a rekonstrukce)</SourceLink>{" "}
          <SourceLink id="DATA_VUV_Rozliv_Povodne_2024">(definice obou kategorií přesnosti)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Podklady k mapě</summary>
          <p>
            V původní vrstvě VÚV TGM vyberte výřez v souřadnicové soustavě S-JTSK
            (EPSG:5514) podle mezí uvedených ve skriptu. Obdélník na mapě měří 7,2 krát
            4,8 kilometru. Když v něm oříznete zaplavenou plochu a změříte ji, vyjde přibližně
            10,93 km². Toto číslo závisí na okrajích obrázku. Pro součet za obec by bylo třeba
            vést ořez po správní hranici Krnova.{" "}
            <a href={media + "/rozliv.geojson"}>Hranice rozlivu ve výřezu (GeoJSON)</a>{" "}
            <a href={media + "/rozliv.py"}>Postup pro ořez a vykreslení</a>
          </p>
        </details>

        <h2 id="domy-v-zaplavenem-uzemi">Domy v zaplaveném území</h2>
        <p>
          Městský soupis vynechává domy soukromých vlastníků. Český statistický úřad proto nabízí
          jiný pohled na celou obec. Hranice vody z leteckého snímkování vojenskými geografy
          překryl údaji o polohách a využití staveb. V jeho veřejné mapové vrstvě připadá na Krnov
          1 269 rodinných a 612 bytových domů v zasaženém území. U budov v této oblasti statistici
          evidují celkem 7 971 obydlených bytů, včetně bytů ve vyšších patrech.{" "}
          <SourceLink id="DATA_CSU_Povodne_Krnov_2024">(ČSÚ, postup a krnovský datový řádek)</SourceLink>
        </p>
        <p>
          Údaj o 7 971 bytech zachycuje, kolik bydlení se soustřeďuje v zaplavené části města.
          Přímé zatopení bytu je užší otázka. Na tu umí za svůj majetek odpovědět město
          zmíněnými 58 byty. Také dům se suchými byty mohl přijít o elektřinu či vodu.
          V Krnově voda zaplavila obě prameniště a vodárenská společnost oznámila obnovení
          dodávky pitné vody až 27. září.{" "}
          <SourceLink id="DATA_CSU_Povodne_Krnov_2024">(obydlené byty v mapě)</SourceLink>{" "}
          <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(soupis bytů a zpráva vodáren na stejné straně)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Krnovský řádek ve veřejných datech</summary>
          <p>
            V mapové službě ČSÚ otevřete vrstvu 2 „Rozsah povodní dle leteckého měřického
            snímkování“ a vyberte obec Krnov (kód 597520). Sloupce <code>POC_RD</code> a{" "}
            <code>POC_BYTD</code> počítají rodinné a bytové domy. Ve sloupci <code>P_OBYBYT</code>{" "}
            je počet obydlených bytů v zahrnutých stavbách. Na kartě zdroje lze otevřít přímo
            tento řádek bez instalace mapového programu.{" "}
            <SourceLink id="DATA_CSU_Povodne_Krnov_2024">(přímý výběr pro Krnov)</SourceLink>
          </p>
        </details>

        <h2 id="opava-a-opavice">Hladiny Opavy a Opavice</h2>
        <p>
          Obě řeky dosáhly v Krnově maxima v neděli 15. září 2024. Na Opavici uvádí závěrečná
          zpráva Českého hydrometeorologického ústavu (ČHMÚ) 350 cm, o hodinu a dvacet minut
          později na Opavě 595 cm. Každý vodočet má vlastní pevný výškový bod, od nějž se
          hladina odečítá. Údaj 595 cm tak platí pro stupnici na Opavě. Výšku vody v domě město
          vztahovalo k podlaze.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(tabulka 6.2.1, řádky 265000 a 263000)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Krnov_Opavice_272">(vodočet na Opavici)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Krnov_Opava_271">(vodočet na Opavě)</SourceLink>
        </p>
        <p>
          O množství vody protékající řekou vypovídá průtok, tedy objem vody, který místem
          proteče za sekundu. ČHMÚ odhadl vrchol průtoku na Opavě v Krnově na 455 metrů
          krychlových za sekundu. V červenci 1997 to bylo 375. Přitom nad krnovským vodočtem
          tehdy za celou povodňovou epizodu napršelo v průměru přes povodí více vody,
          329 mm oproti 284 mm v roce 2024. V roce 1997 zůstal průtok vysoký déle.
          V září 2024 déšť v závěru prudce zesílil a velká část vody přitekla během kratší doby.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(tabulka 10.2.2 a průběh povodně na obr. 10.2.1)</SourceLink>
        </p>
        <p>
          Jeden milimetr deště znamená litr na metr čtvereční. Průměr pro celé povodí vyžaduje
          odhad i mezi srážkoměry. Voda se pak po svazích a přítoky sbíhá k řece. Pro výšku
          povodňové vlny záleží také na tom, kolik vody půda ještě pojme a kdy se sejdou
          přítoky z různých míst. Měření deště, vzestup hladiny i rozliv proto popisují každý
          jinou část téže události.{" "}
          <Link href="/pozorovani/srazky-a-privalove-srazky/#pozorovani">Měření a mapování srážek</Link>{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(srážky a odtok v povodí Opavy)</SourceLink>
        </p>

        <h2 id="skody-v-zahranici">Škody v Německu, Anglii a Vietnamu</h2>
        <p>
          Po srpnových povodních roku 2002 v Německu uskutečnili Annegret Thiekenová a její
          kolegové 1 697 telefonických rozhovorů v zasažených domácnostech. Zvlášť zjišťovali
          škodu na stavbě a na vybavení. Když porovnali domácnosti ze čtvrtiny s nejmenšími
          a ze čtvrtiny s největšími škodami, odlišovala je především výška vody, doba zaplavení
          a znečištění vody. Například topný olej, který pronikne do omítky, znamená další práci
          i po vysušení domu.{" "}
          <SourceLink id="DOI_10_1029_2005WR004177">(Thiekenová a kol., šetření po povodni)</SourceLink>
        </p>
        <p>
          V saském Eilenburgu po povodni v roce 2002 a v anglickém Carlisle po povodni v roce
          2005 poměřil Brenden Jongman se spoluautory škody také s rozlohou zaplaveného území.
          Na jeden zaplavený metr čtvereční vycházela celková evidovaná škoda v jejich přepočtu
          přibližně na 64 eur v Eilenburgu a 497 eur v Carlisle. Jmenovatelem je v obou případech
          celá zatopená plocha včetně ulic a volných pozemků. V Carlisle připadalo na tuto plochu
          více škod na domech, obchodech a průmyslových objektech. Stejná výměra pod vodou
          tak může představovat velmi odlišný účet za opravy.{" "}
          <SourceLink id="DOI_10_5194_nhess_12_3733_2012">(Jongman a kol., oddíl 5.2)</SourceLink>
        </p>
        <p>
          Ve městě Cần Thơ v deltě Mekongu ovlivňuje průběh povodně také příliv. Po povodni
          v roce 2011 shromáždila Do Thi Chinh s kolegy výpovědi 858 postižených domácností
          a provozoven. Ve většině případů byla voda mělčí než jeden metr, ale na některá místa
          se opakovaně vracela. Vědci proto zjišťovali počet hodin zatopení za den i počet dní,
          kdy se opakovalo. V jejich rozboru měla délka zaplavení pro vysvětlení škod větší
          význam než samotná výška vody. V prostředí s krátkou a hlubokou záplavou proto může
          být stejný údaj o výšce vody jinak výmluvný než v deltě.{" "}
          <SourceLink id="DOI_10_3390_w8010006">(Chinh a kol., měření doby zaplavení a obr. 3)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          Tina Gerlová s kolegy hledala ve vědeckých pracích a technických zprávách postupy,
          jimiž se z vlastností povodně odhadují peněžní škody. Výběr rozšířili podle doporučení
          odborníků a citovaných prací. Po vyřazení duplicit a prací mimo vymezený rozsah popsali
          47 modelů pro různé druhy majetku. V podrobném srovnání obytných budov postavili vedle
          sebe tři modely z USA, Japonska a Německa. Jediným společným vstupem byla hloubka vody.
          V celém souboru 47 modelů popsali autoři původních prací porovnání vypočtených škod
          se skutečnými škodami ve 45 % případů.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0159791">(Gerlová a kol., výběr modelů a jejich ověření)</SourceLink>
        </p>
        <p>
          Přehled Bruna Merze a kolegů ukazuje, proč je takové ověření obtížné. Pojišťovna zná
          přiznané plnění klientům, dotazník zachytí škody hlášené lidmi, kteří odpověděli.
          Každý způsob sběru tak zahrne jiné domácnosti a jinou část jejich ztráty.
          V Krnově lze dosah vody porovnat s městskými zprávami z konkrétních budov. K ověření
          peněžního odhadu pro celé město by bylo třeba znát také náklady vlastníků a přesně
          vymezit, které opravy součet pokrývá.{" "}
          <SourceLink id="DOI_10_5194_nhess_10_1697_2010">(Merz a kol., přehled zdrojů dat o škodách)</SourceLink>
        </p>

        <h2 id="vliv-oteplovani">Vliv oteplování při níži Boris</h2>
        <p>
          Marylou Athanaseová a její tým zkoumali déšť, který do střední Evropy přinesla
          tlaková níže Boris. V klimatickém modelu vedli proudění ve vyšších vrstvách atmosféry
          podle skutečného průběhu počasí. Mohli tak srovnat podobně se pohybující níži v dnešním
          a v předindustriálním klimatu. V teplejším vzduchu bylo k dispozici více vodní páry,
          z níž při výstupu a ochlazování vznikaly srážky. Za 12. až 16. září 2024 vyšlo
          v současném klimatu přibližně o 9 % více srážek v součtu přes celou sledovanou oblast.{" "}
          <SourceLink id="DOI_10_1038_s43247_024_01847_0">(Athanaseová a kol., obr. 1 a metody)</SourceLink>{" "}
          <Link href="/mechanismy/termodynamika-a-dynamika-srazek/#mechanismus">Vodní pára, proudění a intenzita deště</Link>
        </p>
        <p>
          Peter Miersch a kolegové přivedli srážky ze dvou klimatických modelů do dvou modelů
          odtoku. Bez oteplování způsobeného člověkem by při stejném průběhu tlakové níže vyšly
          srážky o 6 až 9 % nižší a vrcholy průtoků v průměru o 14 až 22 % nižší. Rozpětí
          vyjadřují rozdíly mezi modelovými výsledky. Jeden z obou klimatických modelů použila
          už předchozí práce, takže shoda obou studií ve srážkách zčásti vychází ze společného
          nástroje. Nové je srovnání průtoků. K počtu domů, které v Krnově zasáhla voda navíc, chybí ještě
          výpočet rozsahu obou záplav v ulicích města.{" "}
          <SourceLink id="DOI_10_1126_sciadv_aef7703">(Miersch a kol., modely srážek a průtoků)</SourceLink>
        </p>
        <p>
          Pro krnovský dům je rozhodující také práh dveří, poloha sklepa nebo přípojky elektřiny.
          Regionální rozdíl v průtoku se proto může v jedné ulici projevit jen vyšší vodou
          v již zaplaveném domě, v jiné ubydou či přibudou celé zasažené domy.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(modelování proudění v zástavbě, kap. 9)</SourceLink>
        </p>
        <p>
          Hranice rozlivu na mapě je rekonstrukce složená ze snímků, stop v terénu a výpočtu.
          Vrcholný průtok Opavy je odhad, který ČHMÚ po povodni upřesňoval. Co se stalo
          v jednotlivém domě, proto dokládá až jeho prohlídka.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(rekonstrukce rozlivu a oprava průtoku)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Nejistoty měření a odhadů</summary>
          <p>
            Letecký snímek zachytí jediný okamžik. Rekonstrukce maximálního rozlivu proto využívá
            také stopy v terénu a výpočty. ČSÚ vycházel z letecky zmapované oblasti, VÚV TGM
            a ČHMÚ z více druhů podkladů. Část snímků je společná. Obě mapy tedy mohou souhlasit
            i proto, že vycházejí ze stejného pozorování. Údaj z prohlídky sklepa má jiný původ.{" "}
            <SourceLink id="DATA_CSU_Povodne_Krnov_2024">(podklady ČSÚ)</SourceLink>{" "}
            <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(podklady pro hranici maximálního rozlivu)</SourceLink>
          </p>
          <p>
            Při tak velké povodni proudí voda také mimo běžné koryto a samo koryto se může změnit.
            Dříve změřený vztah mezi hladinou a průtokem pak vyžaduje kontrolu. ČHMÚ po porovnání
            modelových výpočtů s průběhem vlny a množstvím odteklé vody upravil předběžný odhad
            maximálního průtoku mimo jiné právě pro Opavu v Krnově. Údaje v článku pocházejí
            ze závěrečného vyhodnocení.{" "}
            <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(oddíl 2.5 a tabulka 6.2.1)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Dne 15. září 2024 dosáhla Opava v Krnově 595 centimetrů nad nulou vodočtu. Voda
            z Opavy i Opavice se rozlila do městské zástavby. ČSÚ v letecky vymezeném území
            napočítal 7 971 obydlených bytů. Jak daleko voda vystoupila uvnitř domů, dokládá
            městská evidence. Ze 103 městských bytových domů bylo zaplaveno 81, přímo zatopených
            bytů město evidovalo 58. Zaplavení sklepa navíc mohlo připravit o technické
            zázemí i budovu, jejíž vyšší patra zůstala suchá.{" "}
            <SourceLink id="DATA_CSU_Povodne_Krnov_2024">(údaje ČSÚ pro Krnov)</SourceLink>{" "}
            <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(městské domy a byty)</SourceLink>{" "}
            <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(výška hladiny a rozliv)</SourceLink>
          </p>
          <p>
            O velikosti škody rozhoduje i doba, po kterou zůstane dům pod vodou, znečištění
            a to, co se v zatopených místnostech nachází. Německé domácnosti po povodni v roce
            2002 a opakovaně zaplavované domy ve vietnamské deltě pomohly tyto vlivy rozlišit.
            V Krnově tak mapa dovoluje určit, ve kterých ulicích hledat škody. Pro odhad
            nákladů na opravy má větší váhu, co v domech našli jejich správci a vlastníci.{" "}
            <SourceLink id="DOI_10_1029_2005WR004177">(německé domácnosti)</SourceLink>{" "}
            <SourceLink id="DOI_10_3390_w8010006">(měření v Cần Thơ)</SourceLink>
          </p>
          <p>
            Výpočty pro níži Boris ukazují, že oteplování způsobené člověkem zesílilo déšť
            i povodňové průtoky ve střední Evropě. Pro Krnov zůstává otevřeno, které konkrétní
            domy by při stejné tlakové níži v chladnějším klimatu zůstaly suché. Odpověď by
            vyžadovala propojit obě vypočtené povodňové vlny s místním terénem, zástavbou
            a výškou, při níž voda do jednotlivých domů proniká.{" "}
            <SourceLink id="DOI_10_1038_s43247_024_01847_0">(srovnání srážek)</SourceLink>{" "}
            <SourceLink id="DOI_10_1126_sciadv_aef7703">(srovnání povodňových průtoků)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
