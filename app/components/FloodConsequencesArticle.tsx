import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/povoden-v-krnove";

const damageByOwner = [
  ["Stát", "25,7"],
  ["Kraje", "3,8"],
  ["Obce", "12,8"],
  ["Podnikatelé", "14,1"],
  ["Nepodnikající fyzické osoby", "10,9"],
  ["Nepodnikající právnické osoby", "0,7"],
];

const czechFloods = [
  ["1997", "60", "62,6"],
  ["2002", "16", "75,1"],
  ["2006", "9", "6,2"],
  ["2009", "15", "8,5"],
  ["2010", "8", "15,2"],
  ["2013", "15", "15,4"],
  ["2024", "6", "68,1"],
];

const regions2002and2013 = [
  ["Praha", "26 914", "3 841"],
  ["Středočeský kraj", "14 283", "4 092"],
  ["Jihočeský kraj", "15 721", "2 013"],
  ["Ústecký kraj", "11 765", "3 523"],
  ["Celé Česko", "73 143", "15 387"],
];

export function FloodConsequencesArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#zari-2024">Září 2024 v Česku</a>
                <ul>
                  <li><a href="#skody-2024">Sečtené škody</a></li>
                  <li><a href="#domacnosti-a-site">Domácnosti, sítě a mosty</a></li>
                </ul>
              </li>
              <li>
                <a href="#krnov">Krnov v září 2024</a>
                <ul>
                  <li><a href="#mestske-domy">Městské domy a byty</a></li>
                  <li><a href="#mapa-rozlivu">Mapa rozlivu</a></li>
                  <li><a href="#domy-v-zaplavenem-uzemi">Domy v zaplaveném území</a></li>
                  <li><a href="#opava-a-opavice">Hladiny Opavy a Opavice</a></li>
                </ul>
              </li>
              <li>
                <a href="#ceske-povodne">České povodně od roku 1997</a>
                <ul>
                  <li><a href="#srpen-2002-a-cerven-2013">Srpen 2002 a červen 2013</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropa">Evropa v letech 2021 a 2024</a>
                <ul>
                  <li><a href="#evropa-2024">Rok 2024</a></li>
                  <li><a href="#nemecko-2021">Varování v Německu v červenci 2021</a></li>
                </ul>
              </li>
              <li><a href="#obeti">Oběti povodní</a></li>
              <li>
                <a href="#vyse-skod">Výše škod</a>
                <ul>
                  <li><a href="#skody-v-zahranici">Škody v Německu, Anglii a Vietnamu</a></li>
                  <li><a href="#dvojice-povodni">Dvě povodně na stejném místě</a></li>
                </ul>
              </li>
              <li><a href="#vyvoj">Vývoj v Evropě od roku 1870</a></li>
              <li><a href="#prehledove-studie">Přehledové studie</a></li>
              <li>
                <a href="#vliv-oteplovani">Vliv oteplování</a>
                <ul>
                  <li><a href="#nize-boris">Níže Boris v září 2024</a></li>
                  <li><a href="#zapadni-evropa-2021">Západní Evropa v červenci 2021</a></li>
                  <li><a href="#podil-na-ztratach">Podíl na evropských ztrátách</a></li>
                </ul>
              </li>
              <li><a href="#vyhled">Výhled pro Evropu</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <h2 id="zari-2024">Září 2024 v Česku</h2>
        <p>
          Od 11. do 16. září 2024 přinesla tlaková níže Boris nad Jeseníky déšť, jaký tam
          meteorologové dosud nezměřili. Stanice Švýcárna u Loučné nad Desnou zaznamenala
          za šest dnů 704,2 mm srážek. Jeden milimetr znamená litr vody na metr čtvereční.
          Jen 14. září tam spadlo 385,6 mm. Dosavadní nejvyšší denní úhrn z českého území,
          345,1 mm, vydržel od roku 1897.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Predbezna">(předběžná zpráva, oddíl 1.3.2)</SourceLink>{" "}
          <Link href="/pozorovani/srazky-a-privalove-srazky/#pozorovani">Měření a mapování srážek</Link>
        </p>
        <p>
          Jak na déšť odpověděly řeky, sledují hydrologové ve vodoměrných profilech. To jsou
          místa na toku, kde se pravidelně měří výška hladiny. Každý profil má stanovené tři
          stupně povodňové aktivity. Třetí a nejvyšší znamená, že voda ohrožuje okolí.
          Z 366 profilů hlásné služby jej hladina překročila ve 186. Ve 46 z nich
          hydrologové zaznamenali extrémní povodeň.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(závěrečná zpráva, oddíl 2.6)</SourceLink>{" "}
          Nejsilněji odpověděly přítoky
          Kladské Nisy Bělá a Vidnávka, povodí Opavy a horní tok Moravy. Průtoky tam zřetelně
          překročily stoletou povodeň, tedy hodnotu, které řeka v daném místě dosáhne v průměru
          jednou za sto let.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Predbezna">(předběžná zpráva, oddíl 2.2 a body 2 a 4 shrnutí)</SourceLink>
        </p>
        <p>
          Následky pro lidi shrnulo v červnu 2025 Ministerstvo vnitra. Policie evidovala šest
          zemřelých a dalších pět pohřešovaných. Od 13. do 27. září bylo evakuováno 19 173 lidí
          a 1 516 jich záchranáři museli zachránit. Každý z těchto údajů měří něco jiného.
          Evakuovaný člověk opustil dům včas, zachráněného už voda ohrožovala. Počet obětí
          vychází z policejní evidence a pohřešované k němu nelze přičíst, dokud jejich osud
          není známý.{" "}
          <SourceLink id="DOC_MV_Povodne_2024_Vyhodnoceni">(Ministerstvo vnitra, s. 5 a 6)</SourceLink>
        </p>

        <h3 id="skody-2024">Sečtené škody</h3>
        <p>
          Peněžní škody po povodni v Česku sčítají kraje. Údaje sbírají od obcí a dalších
          postižených a odhadují z nich náklady na obnovu majetku. Součet zahrnuje náklady
          potřebné k obnovení základních funkcí území, ne všechny vzniklé škody. Kraje takto nahlásily 57,1 miliardy
          korun. Ministerstvo financí zvlášť sečetlo škody na státním majetku a došlo
          k částce asi o 11 miliard vyšší. S ní vychází celková škoda na necelých
          68,1 miliardy korun.{" "}
          <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(Strategie obnovy území, kapitola 1)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="skody-2024-podklady">
              <caption>Odhad škod po povodni v září 2024 podle vlastníka majetku</caption>
              <thead><tr><th scope="col">Vlastník</th><th scope="col">Škoda (mld. Kč)</th></tr></thead>
              <tbody>
                {damageByOwner.map(([owner, damage]) => (
                  <tr key={owner}><th scope="row">{owner}</th><td>{damage}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="skody-2024-podklady">
            Součet řádků dává 68,0 miliardy korun. Od uváděného celku se liší zaokrouhlením
            jednotlivých položek. Mezi podnikatele zpráva řadí fyzické i právnické osoby.{" "}
            <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(rozdělení škod v kapitole 1)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Na domácnosti, tedy nepodnikající fyzické osoby, připadá 10,9 miliardy korun.
          Škody na bydlení bez ohledu na vlastníka zpráva vyčísluje na 9,3 miliardy. Větší
          díl účtu tvoří silnice, mosty, vodohospodářské stavby a koryta řek. Autoři strategie
          sami upozorňují, že kraje nepostupovaly při odhadu jednotně a část škod zůstala
          v nerozepsané položce „ostatní“. Členění podle druhu majetku je proto méně spolehlivé
          než celkový součet.{" "}
          <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(metodické výhrady v kapitole 1)</SourceLink>
        </p>

        <h3 id="domacnosti-a-site">Domácnosti, sítě a mosty</h3>
        <p>
          Povodeň zasáhne i domy, do kterých voda nevnikla. Podle vyhodnocení Ministerstva
          vnitra postihl výpadek elektřiny 260 000 domácností. Bez dodávky vody jich bylo
          28 340, bez kanalizace 17 780 a bez plynu 8 310. Poškozeno bylo 132 mostů
          a stovky kilometrů silnic. Statici určili k demolici 131 domů.{" "}
          <SourceLink id="DOC_MV_Povodne_2024_Vyhodnoceni">(Ministerstvo vnitra, s. 14)</SourceLink>
        </p>
        <p>
          Kolik domácností nemohlo ve svém domě zůstat, státní součty neuvádějí. Dílčí
          odpověď dává šetření organizace Člověk v tísni, jejíž pracovníci navštívili
          3 752 zasažených domácností. Jako zcela neobyvatelné jich označili 1 169, tedy
          necelou třetinu. Jde o domácnosti, které organizace při pomoci vyhledala. Podíl
          proto nelze přenést na všechny zaplavené domy v zemi.{" "}
          <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(šetření citované v kapitole 8)</SourceLink>
        </p>

        <h2 id="krnov">Krnov v září 2024</h2>
        <p>
          Celostátní součty neukážou, jak povodeň vypadala v jednom městě. Krnov leží
          v povodí Opavy, které patřilo k nejhůře zasaženým. Město navíc po povodni
          zveřejnilo vlastní soupis domů. Dá se na něm sledovat rozdíl mezi domem v zaplaveném
          území, domem se zatopeným sklepem a bytem, do něhož vnikla voda.{" "}
          <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(Krnovské listy, strana 2)</SourceLink>
        </p>

        <h3 id="mestske-domy">Městské domy a byty</h3>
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

        <h3 id="mapa-rozlivu">Mapa rozlivu</h3>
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

        <h3 id="domy-v-zaplavenem-uzemi">Domy v zaplaveném území</h3>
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

        <h3 id="opava-a-opavice">Hladiny Opavy a Opavice</h3>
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
          Průměrný úhrn srážek pro celé povodí vyžaduje odhad i mezi srážkoměry. Voda se pak po svazích a přítoky sbíhá k řece. Pro výšku
          povodňové vlny záleží také na tom, kolik vody půda ještě pojme a kdy se sejdou
          přítoky z různých míst. Měření deště, vzestup hladiny i rozliv proto popisují každý
          jinou část téže události.{" "}
          <Link href="/pozorovani/srazky-a-privalove-srazky/#pozorovani">Měření a mapování srážek</Link>{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(srážky a odtok v povodí Opavy)</SourceLink>
        </p>

        <h2 id="ceske-povodne">České povodně od roku 1997</h2>
        <p>
          Září 2024 lze zařadit mezi velké povodně posledních desetiletí podle dvou údajů,
          které se po každé z nich sčítají. Jsou to ztráty na životech a odhad škod.
          Přehled do roku 2013 sestavil Pavel Punčochář z Ministerstva zemědělství.
          Poslední řádek tabulky doplňujeme z vyhodnocení Ministerstva vnitra.{" "}
          <SourceLink id="DOC_Puncochar_2015_Prevence_Povodni">(Punčochář 2015, tabulka 1)</SourceLink>{" "}
          <SourceLink id="DOC_MV_Povodne_2024_Vyhodnoceni">(Ministerstvo vnitra, s. 5 a 15)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="ceske-povodne-podklady">
              <caption>Ztráty na životech a škody při velkých povodních v Česku</caption>
              <thead><tr><th scope="col">Rok</th><th scope="col">Zemřelí</th><th scope="col">Škody (mld. Kč)</th></tr></thead>
              <tbody>
                {czechFloods.map(([year, deaths, damage]) => (
                  <tr key={year}><th scope="row">{year}</th><td>{deaths}</td><td>{damage}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="ceske-povodne-podklady">
            Původní tabulka uvádí škody v milionech korun, například 62 600 pro rok 1997.
            Cenovou úroveň neuvádí a o přepočtu na jednotné ceny se nezmiňuje. Částky proto
            bereme jako ceny roku, kdy povodeň nastala. Vynechali jsme menší povodňové situace
            z let 1998, 2000 a 2001. U roku 2024 není započteno pět pohřešovaných.{" "}
            <SourceLink id="DOC_Puncochar_2015_Prevence_Povodni">(řádky 1997 až 2013)</SourceLink>{" "}
            <SourceLink id="DOC_MV_Povodne_2024_Vyhodnoceni">(řádek 2024)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Nejvíc lidí zemřelo při povodni na Moravě a ve Slezsku v červenci 1997, nejvyšší
          škodu v korunách tabulka uvádí pro srpen 2002. Září 2024 se škodou blíží oběma
          povodním, obětí však bylo desetkrát méně než v roce 1997. Koruny z různých let
          přitom nemají stejnou hodnotu. Za 62,6 miliardy se v roce 1997 dalo opravit víc
          domů a silnic než za stejnou částku dnes. Pořadí povodní podle škod proto z tabulky
          spolehlivě vyčíst nejde.{" "}
          <SourceLink id="DOC_Puncochar_2015_Prevence_Povodni">(Punčochář 2015, tabulka 1)</SourceLink>
        </p>
        <p>
          Ministerstvo vnitra hodnotí srážky a rozsah zasaženého území v září 2024 jako
          srovnatelné s rokem 1997. Podle předběžné zprávy hydrologů tentokrát předpovědi
          s předstihem upozornily na mimořádné nebezpečí. Správci přehrad předem uvolnili
          místo v nádržích a ty pak v některých případech snížily vrchol průtoku až o 80 %.
          Zprávy tyto okolnosti zmiňují spolu s rychlým nasazením vrtulníků. Výpočet,
          kolik životů zachránilo varování a kolik přehrady, v nich není.{" "}
          <SourceLink id="DOC_MV_Povodne_2024_Vyhodnoceni">(Ministerstvo vnitra, s. 14)</SourceLink>{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Predbezna">(body 6 a 7 shrnutí)</SourceLink>
        </p>
        <p>
          Ani počet obětí není údaj bez nejistoty. Pro srpen 2002 uvádí Punčochářova tabulka
          16 zemřelých a škodu 75,1 miliardy korun. Zpráva Výzkumného ústavu vodohospodářského
          T. G. Masaryka (VÚV TGM) o povodni v roce 2013 uvádí pro tutéž událost 19 zemřelých
          a 73,1 miliardy. Počítá 17 lidí, kteří zahynuli během povodně, a dva, kteří
          zemřeli na její přímé následky. Rozdíl v počtu obětí tak může plynout z toho, která
          úmrtí evidence zahrne. Příčinu rozdílu ve škodách zdroje neuvádějí. Při srovnávání povodní je proto třeba držet se jednoho
          zdroje, nebo rozdíl mezi zdroji přiznat.{" "}
          <SourceLink id="DOC_VUV_Povodne_2013_Ekonomicke_Dopady">(VÚV TGM, oddíl 5.1 a tabulka 5.1)</SourceLink>
        </p>

        <h3 id="srpen-2002-a-cerven-2013">Srpen 2002 a červen 2013</h3>
        <p>
          Obě povodně zasáhly hlavně Čechy a povodí Vltavy a Labe. Dají se proto porovnat
          kraj po kraji. Tabulka VÚV TGM uvádí odhad škod v milionech korun pro každý
          z nich. Vybíráme čtyři kraje s nejvyšší škodou v roce 2002.{" "}
          <SourceLink id="DOC_VUV_Povodne_2013_Ekonomicke_Dopady">(VÚV TGM, tabulka 5.1)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="povodne-2002-2013-podklady">
              <caption>Odhad škod po povodních v srpnu 2002 a v červnu 2013 (mil. Kč)</caption>
              <thead><tr><th scope="col">Území</th><th scope="col">Srpen 2002</th><th scope="col">Červen 2013</th></tr></thead>
              <tbody>
                {regions2002and2013.map(([region, first, second]) => (
                  <tr key={region}><th scope="row">{region}</th><td>{first}</td><td>{second}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="povodne-2002-2013-podklady">
            Řádek „Celé Česko“ zahrnuje i kraje, které v tabulce neuvádíme. V Praze klesla
            škoda z 26 914 na 3 841 milionů korun, tedy přibližně na sedminu.{" "}
            <SourceLink id="DOC_VUV_Povodne_2013_Ekonomicke_Dopady">(původní tabulka s jedenácti kraji)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Stejná zpráva rozepisuje škody z června 2013 podle druhu majetku. Na dopravní
          infrastrukturu připadalo 4,5 miliardy korun, asi 30 % součtu. Vodohospodářské
          stavby a koryta toků tvořily 2,4 miliardy a bydlení 1,6 miliardy, přibližně desetinu.
          Také v září 2024 připadla na bydlení menší část škod, 9,3 z 68,1 miliardy.
          Největší díl povodňového účtu v obou případech tvořily silnice, mosty a stavby
          na řekách.{" "}
          <SourceLink id="DOC_VUV_Povodne_2013_Ekonomicke_Dopady">(VÚV TGM, tabulka 3.4)</SourceLink>{" "}
          <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(škody v roce 2024)</SourceLink>
        </p>
        <p>
          Samotná tabulka neříká, proč byly škody v roce 2013 nižší. Menší mohla být
          povodeň, lepší ochrana, nebo obojí. K rozlišení těchto vlivů je třeba srovnat
          také průtoky a zjistit, co se mezi oběma povodněmi změnilo na březích. Takové
          srovnání dvojic povodní popisujeme <a href="#dvojice-povodni">níže</a>.
        </p>

        <h2 id="evropa">Evropa v letech 2021 a 2024</h2>
        <h3 id="evropa-2024">Rok 2024</h3>
        <p>
          Česká povodeň byla součástí širší události. Evropská služba Copernicus ve zprávě
          o stavu klimatu za rok 2024 uvádí, že při níži Boris dosáhly průtoky nejméně
          dvojnásobku průměrného ročního maxima na 8 500 kilometrech řek. Pro srovnání,
          Dunaj měří kolem 2 850 kilometrů. Zasaženo bylo osm zemí včetně Polska, Rakouska,
          Česka, Slovenska a Rumunska. Vrchol povodně postupoval po Dunaji, Labi a Odře
          od 15. do 20. září.{" "}
          <SourceLink id="WEB_C3S_ESOTC_2024_Flooding">(Copernicus, kapitola o povodních)</SourceLink>
        </p>
        <p>
          Za celý rok 2024 překročila hranici vysokého povodňového průtoku asi třetina
          evropské říční sítě a hranici závažné povodně 12 %. Povodně a bouře podle odhadů
          ve zprávě zasáhly asi 413 000 lidí a nejméně 335 jich připravily o život. Kapitola
          o povodních neuvádí, z jakých hlášení oba součty vznikly.{" "}
          <SourceLink id="WEB_C3S_ESOTC_2024_Flooding">(souhrnné údaje za rok 2024)</SourceLink>
        </p>
        <p>
          Většina obětí připadá na jedinou událost. Na konci října 2024 zasáhla přívalová povodeň
          španělskou provincii Valencie. Tamní ústav soudního lékařství, který oběti
          identifikoval, jich ve své zprávě o zásahu uvádí 224. Jedna prudká povodeň v hustě
          osídleném území tak může v roční bilanci převážit nad rozsáhlou povodní,
          která postupovala několik dnů.{" "}
          <SourceLink id="DOI_10_1016_j_remle_2025_500459">(Colorado a kol. 2025, úvod)</SourceLink>
        </p>

        <h3 id="nemecko-2021">Varování v Německu v červenci 2021</h3>
        <p>
          Jak rozhodující je doba mezi varováním a příchodem vody, ukázal červenec 2021
          v západním Německu. Po prudkých deštích se rozvodnily menší řeky, mezi nimi
          Ahr a Erft.{" "}
          <SourceLink id="DOI_10_1007_s10584_023_03502_7">(Tradowsky a kol. 2023, oddíl 1)</SourceLink>{" "}
          V celém Německu zemřelo 189 lidí, z toho 135 ve spolkové
          zemi Porýní-Falc a 49 v Severním Porýní-Vestfálsku. Škody dosáhly asi 33 miliard eur.{" "}
          <SourceLink id="DOI_10_5194_nhess_23_973_2023">(Thiekenová a kol. 2023, úvod)</SourceLink>
        </p>
        <p>
          Tým Annegret Thiekenové se od srpna do října 2021 dotazoval obyvatel zasažených
          oblastí. Vyhodnotil 1 315 odpovědí z internetového dotazníku. V Severním
          Porýní-Vestfálsku uvedlo 35 % dotázaných, že žádné varování nedostali, v Porýní-Falci
          29 %. Z těch, které varování zastihlo, nečekalo 85 % tak silnou povodeň. Téměř
          polovina, 46 %, nevěděla, jak se má chránit. Varování tedy k části lidí nedošlo
          a mnoha dalším neřeklo, co je čeká a co mají udělat.{" "}
          <SourceLink id="DOI_10_5194_nhess_23_973_2023">(Thiekenová a kol. 2023, výsledky šetření)</SourceLink>
        </p>
        <p>
          Dotazník se šířil hlavně přes Facebook a místní tisk. Odpověděli ti, kdo se o něm
          dozvěděli a chtěli se zúčastnit. Podíly proto popisují dotázané a nelze je bez
          výhrad vztáhnout na všechny obyvatele zaplavených obcí. Zemřelí v šetření
          pochopitelně chybějí.{" "}
          <SourceLink id="DOI_10_5194_nhess_23_973_2023">(způsob sběru odpovědí)</SourceLink>
        </p>

        <h2 id="obeti">Oběti povodní</h2>
        <p>
          Kdo při povodních umírá a za jakých okolností, zjišťovala Olga Petrucciová
          s kolegy z osmi zemí. Pro devět území v Evropě a Středomoří sestavili databázi
          úmrtí při povodních z let 1980 až 2018. Zahrnuje 2 466 zemřelých při 812 povodních.
          Jedním z území je Česko se 142 oběťmi, v průměru 3,6 ročně. České záznamy pocházejí
          z historicko-klimatologické databáze Geografického ústavu Masarykovy univerzity
          a pro toto období se opírají hlavně o novinové zprávy.{" "}
          <SourceLink id="DOI_10_3390_w11081682">(Petrucciová a kol. 2019, tabulka A1 a oddíl 2)</SourceLink>
        </p>
        <p>
          Nejčastější příčinou smrti bylo utonutí, které autoři zaznamenali u 1 693 lidí,
          tedy u 68,7 %. Místo úmrtí se podařilo zjistit jen u poloviny případů. Venku
          zemřelo 823 lidí, uvnitř budov 447. V autě zastihla povodeň 393 obětí, téměř
          každou šestou. Pohlaví uvádějí záznamy u 1 936 zemřelých a 1 157 z nich byli muži,
          přibližně 60 %. Tento podíl jsme dopočítali z počtů v tabulce.{" "}
          <SourceLink id="DOI_10_3390_w11081682">(tabulky A1 až A3 a A5 a oddíl 3.2)</SourceLink>
        </p>
        <p>
          Velká část obětí tedy nezemřela v zaplaveném domě. Voda je zastihla venku,
          mnohé v autě na silnici. Počet zaplavených domů a počet obětí
          proto popisují dvě různé stránky téže povodně a jeden z druhého odhadnout nelze.
          Autoři upozorňují, že novinové zprávy bývají neúplné a jejich úplnost se liší
          mezi zeměmi i v čase. Za celé sledované období nenašli v počtu obětí vzestup
          ani pokles.{" "}
          <SourceLink id="DOI_10_3390_w11081682">(Petrucciová a kol. 2019, oddíly 3.1 a 4)</SourceLink>
        </p>

        <h2 id="vyse-skod">Výše škod</h2>
        <p>
          U domů rozhoduje o velikosti škody víc než jen to, zda do nich voda vnikla.
          Výzkumníci proto po povodních obcházejí nebo obvolávají zasažené domácnosti
          a ptají se na výšku vody, dobu zaplavení i na to, co lidé stihli udělat předem.
        </p>
        <h3 id="skody-v-zahranici">Škody v Německu, Anglii a Vietnamu</h3>
        <p>
          Po srpnových povodních roku 2002 v Německu uskutečnili Annegret Thiekenová a její
          kolegové 1 697 telefonických rozhovorů v zasažených domácnostech. Zvlášť zjišťovali
          škodu na stavbě a na vybavení. Když porovnali domácnosti ze čtvrtiny s nejmenšími
          a ze čtvrtiny s největšími škodami, odlišovala je především výška vody, doba zaplavení
          a znečištění vody. U domů zasažených vodou s olejem byl medián poměrné škody
          na stavbě, tedy škody vztažené k hodnotě domu, asi pětkrát vyšší než u domů
          bez znečištění.{" "}
          <SourceLink id="DOI_10_1029_2005WR004177">(Thiekenová a kol. 2005, oddíl 3.1)</SourceLink>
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

        <h3 id="dvojice-povodni">Dvě povodně na stejném místě</h3>
        <p>
          Účinek ochrany se dá posoudit tam, kde stejné území zasáhly dvě povodně po sobě.
          Heidi Kreibichová se spoluautory popsala osm takových dvojic z Evropy, Asie
          a Afriky. U každé porovnali velikost povodně, počet lidí a hodnotu majetku
          v ohroženém území a to, jak byli lidé na povodeň připraveni. Ve všech osmi případech
          způsobila druhá povodeň menší škodu než první.{" "}
          <SourceLink id="DOI_10_1002_2017EF000606">(Kreibichová a kol. 2017, tabulka 1)</SourceLink>
        </p>
        <p>
          Jednou z dvojic jsou povodně na Labi a Dunaji v Německu v letech 2002 a 2013.
          Druhá z nich byla hydrologicky závažnější. Ukazatel, kterým autoři velikost
          povodní srovnávají, pro ni vychází 75 oproti 35. Přesto se hrází protrhlo 30 oproti
          více než 130 v roce 2002. Zemřelo 14 lidí místo 21 a škoda klesla ze 14,6 miliardy
          na 6 až 8 miliard eur. Na Rýně u Kolína nad Rýnem přišly dvě podobné povodně
          v letech 1993 a 1995. Škoda klesla ze 767 na 256 milionů eur. Mezi oběma povodněmi
          se tam více než zdvojnásobil rozsah opatření, jimiž si domácnosti samy chránily
          domy.{" "}
          <SourceLink id="DOI_10_1002_2017EF000606">(Kreibichová a kol. 2017, popis dvojic)</SourceLink>
        </p>
        <p>
          Autoři dvojice vybírali záměrně jako úspěšné příklady. Případy, kdy riziko mezi
          povodněmi vzrostlo, do souboru nezařadili. Studie tedy ukazuje, co snížení škod
          umožnilo tam, kde se podařilo. Společné měly tyto případy lepší povědomí o nebezpečí,
          přípravu domácností a řízení záchranných prací. Jak často se takové zlepšení
          po velké povodni dostaví, z ní vyčíst nelze. Doklady o připravenosti jsou navíc
          podle autorů slabší než údaje o průtocích a škodách.{" "}
          <SourceLink id="DOI_10_1002_2017EF000606">(výběr případů a závěry)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v Evropě od roku 1870</h2>
        <p>
          Zda povodňových ztrát přibývá, nelze poznat z prostého součtu škod. V ohrožených
          územích dnes žije víc lidí a stojí tam dražší majetek než před sto lety. Starší
          povodně jsou také hůř zdokumentované. Dominik Paprotny s kolegy proto sestavil
          databázi 1 564 povodní z 37 evropských zemí a území z let 1870 až 2016. Ke každé
          přiřadil odhad, kolik lidí a majetku v zaplavené oblasti tehdy bylo, a ztráty
          přepočetl na stejný základ. Odhadl také, kolik menších povodní ve starších
          obdobích v záznamech chybí.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_04253_1">(Paprotny a kol. 2018, metody)</SourceLink>
        </p>
        <p>
          Zaplavená plocha po těchto úpravách od roku 1870 rostla. Zaznamenaný počet obětí
          naopak od roku 1950 klesal v průměru o 3,3 % ročně. Po přepočtu na stejný počet
          ohrožených lidí vychází pokles ještě rychlejší, 4,6 % ročně. Peněžní ztráty vztažené k bohatství zasažených oblastí v posledních desetiletích
          také klesaly. Pro období 1950 až 2016 uvádí tabulka studie pokles o 2,3 % ročně.
          Evropa tedy při povodních ztrácí menší díl toho, co v záplavových územích má.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_04253_1">(Paprotny a kol. 2018, tabulka 1)</SourceLink>
        </p>
        <p>
          Novější práce stejného autora rozebrala 1 729 povodní z let 1950 až 2020. Pro
          každou z nich tým vypočítal, jaké by měla následky, kdyby se jeden z vlivů
          zastavil na úrovni roku 1950. Růst počtu obyvatel podle tohoto výpočtu zvýšil
          počet obětí o 15 % a počet zasažených lidí o 22 %. Lepší hráze a další stavby
          snížily všechny sledované následky o 14 až 21 %. Pokles
          zranitelnosti, tedy toho, jak velkou škodu a kolik obětí způsobí stejně velká
          voda, snížil následky o 39 až 63 %. U počtu obětí a zasažených lidí měl ze všech
          vlivů největší váhu. U hospodářských ztrát silněji působil růst hospodářství.{" "}
          <SourceLink id="DOI_10_1126_sciadv_adt7068">(Paprotny a kol. 2025, výsledky, obr. 3 a diskuse)</SourceLink>
        </p>
        <p>
          Obě práce vycházejí ze stejné databáze historických povodní a sdílejí hlavního
          autora. Představují proto jeden pohled na evropský vývoj rozvedený dvěma způsoby.
          Dvojice povodní popsané výše docházejí k podobnému závěru jinou cestou,
          na obou pracích se ovšem podíleli někteří stejní výzkumníci.{" "}
          <SourceLink id="DOI_10_1126_sciadv_adt7068">(zdroj dat v metodách)</SourceLink>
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
          Přehled Bruna Merze a kolegů ukazuje, proč je takové ověření obtížné. Výše
          škody podle něj závisí i na účelu sběru, například zda ji zjišťuje pojišťovna, nebo
          státní fond pomoci. Údaje k ověření navíc často chybějí.{" "}
          <SourceLink id="DOI_10_5194_nhess_10_1697_2010">(Merz a kol., oddíly 6.1 a 6.3)</SourceLink>
        </p>
        <p>
          V Krnově lze dosah vody porovnat s městskými zprávami z konkrétních budov. K ověření
          peněžního odhadu pro celé město by bylo třeba znát také náklady vlastníků a přesně
          vymezit, které opravy součet pokrývá.
        </p>

        <h2 id="vliv-oteplovani">Vliv oteplování</h2>
        <p>
          Teplejší vzduch pojme více vodní páry, a při stejném proudění z něj proto může
          spadnout více srážek.{" "}
          <SourceLink id="DOI_10_1175_JCLI3990_1">(Held a Soden 2006, úvod a rovnice 1)</SourceLink>{" "}
          Kolik vody navíc přinesla konkrétní tlaková níže, zjišťují
          vědci srovnáním dvou modelových světů, dnešního a chladnějšího bez lidského vlivu.{" "}
          <SourceLink id="DOI_10_1038_s43247_024_01847_0">(Athanaseová a kol., úvod a metody)</SourceLink>{" "}
          Výsledek platí nejprve pro srážky. K průtoku, rozlivu a škodě vede od deště
          několik dalších kroků a každý potřebuje vlastní výpočet.{" "}
          <Link href="/mechanismy/termodynamika-a-dynamika-srazek/#mechanismus">Vodní pára, proudění a intenzita deště</Link>
        </p>

        <h3 id="nize-boris">Níže Boris v září 2024</h3>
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
          Zástavba ovlivňuje průběh a rozsah povodně, proto modely Krnova zahrnuly i budovy.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(modelování proudění v zástavbě, kap. 9)</SourceLink>{" "}
          Podle naší úvahy bude u jednotlivého domu záležet také na prahu dveří, poloze sklepa
          nebo přípojkách elektřiny. Regionální rozdíl v průtoku se tak může v jedné ulici projevit
          jen vyšší vodou v již zaplaveném domě, v jiné ubydou či přibudou celé zasažené domy.
        </p>

        <h3 id="zapadni-evropa-2021">Západní Evropa v červenci 2021</h3>
        <p>
          Pro deště, které předcházely povodni na Ahru a Erftu, vypracoval rozbor
          mezinárodní tým, jehož práci jako první podepsala Jordis Tradowsky. Povodí těchto
          řek jsou malá a z jejich vlastních měření nelze spolehlivě určit, jak se tam
          mění nejsilnější deště. Autoři proto vyhodnotili širší oblast západní Evropy. Vyšlo jim,
          že oteplení o 1,2 °C zvýšilo v této oblasti intenzitu nejsilnějšího jednodenního
          letního deště o 3 až 19 %. Pravděpodobnost takové události vzrostla 1,2krát
          až 9krát. Přesnější určení podle autorů ztěžují krátké záznamy měření, velká přirozená
          proměnlivost srážek a to, že modely takové události obtížně napodobují.{" "}
          <SourceLink id="DOI_10_1007_s10584_023_03502_7">(Tradowsky a kol. 2023, abstrakt a oddíl 1)</SourceLink>
        </p>

        <h3 id="podil-na-ztratach">Podíl na evropských ztrátách</h3>
        <p>
          Práce o 1 729 evropských povodních zkusila projít celou cestu od klimatu
          k následkům. Skutečný průběh srovnala s výpočtem, v němž klima zůstalo na úrovni
          roku 1950. Pozorované dlouhodobé změny klimatu podle ní zvýšily počet zasažených
          lidí i hospodářské ztráty o 8 % a počet obětí o 1 %. Tento vliv je v součtu za
          celou Evropu menší než vliv růstu populace a než přínos ochrany. Mezi oblastmi
          se liší a výpočet stojí na modelu, který z povětrnostních údajů odhaduje
          rozsah každé povodně.{" "}
          <SourceLink id="DOI_10_1126_sciadv_adt7068">(Paprotny a kol. 2025, obr. 3 a 5)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled pro Evropu</h2>
        <p>
          Projekce pro Evropskou unii a Spojené království zpracoval tým Francesca Dottoriho
          ze Společného výzkumného střediska Evropské komise. Spojil klimatické projekce
          s modelem odtoku, mapami záplav a odhadem majetku v ohroženém území. Pro současnost
          mu vyšla průměrná roční škoda z říčních povodní 7,6 miliardy eur a asi 166 000
          zasažených lidí ročně. Při globálním oteplení o 3 °C by škoda do konce století
          bez dalších opatření vzrostla na 44 miliard eur ročně s rozmezím 30 až 61 miliard.
          Částky jsou v cenách roku 2015. Výpočet předpokládá hospodářský růst podle
          prognózy Evropské komise.{" "}
          <SourceLink id="DOI_10_1038_s41558_022_01540_0">(Dottori a kol. 2023, obr. 1 a metody)</SourceLink>
        </p>
        <p>
          Stejná práce porovnala čtyři způsoby ochrany. Nejlépe vyšly plochy, kam se voda
          při povodni řízeně rozlije a kde se vrchol průtoku zploští. Při oteplení o 3 °C
          by snížily škodu o 83 % a každé vložené euro by ušetřilo přibližně čtyři.
          Zvyšování hrází by škodu snížilo o 70 %. Úpravy jednotlivých budov vyšly
          na 16 % a přesídlení z nejohroženějších míst na méně než jedno procento.
          Jde o projekci pro jeden scénář oteplení a jeden předpoklad vývoje hospodářství.
          U Česka vychází střední odhad snížení škody úpravami budov jen 1,7 %. V části
          výpočtů ale přesahuje 10 %.{" "}
          <SourceLink id="DOI_10_1038_s41558_022_01540_0">(srovnání čtyř strategií, tabulka 1)</SourceLink>
        </p>

        <p>
          U všech uvedených čísel záleží na tom, jak vznikla. Počet obětí a zaplavených
          domů se sčítá z hlášení, škoda je odhad nákladů na obnovu a hranice rozlivu
          rekonstrukce ze snímků, stop v terénu a výpočtu. Vliv oteplování a výhled jsou
          výsledky modelů. Co se stalo v jednotlivém domě, dokládá až jeho prohlídka.{" "}
          <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(rekonstrukce rozlivu a oprava průtoku)</SourceLink>{" "}
          <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(sběr údajů o škodách)</SourceLink>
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
          <p>
            České součty škod jsou odhady nákladů na obnovu, které kraje sestavují podle
            vyhlášky Ministerstva financí. Nezahrnují ušlý výdělek ani dlouhodobé zdravotní
            následky. Tabulka povodní od roku 1997 cenovou úroveň neuvádí a přepočet na jednotné
            ceny nezmiňuje.
            Přepočet na dnešní ceny by vyžadoval zvolit cenový index a žádný z citovaných
            zdrojů jej neprovádí.{" "}
            <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(postup odhadu škod)</SourceLink>{" "}
            <SourceLink id="DOC_Puncochar_2015_Prevence_Povodni">(tabulka 1)</SourceLink>
          </p>
          <p>
            Úhrny srážek ze Švýcárny uvádí předběžná i závěrečná zpráva o září 2024 stejně.
            U vodoměrných profilů hydrologové počty upřesnili. Předběžná zpráva měla 180 profilů
            s třetím stupněm a 42 s extrémní povodní, článek používá závěrečné údaje. Z nich
            pocházejí i vodní stavy a průtoky v Krnově. Evropské součty zasažených lidí a obětí
            označuje Copernicus za odhady a u obětí uvádí dolní mez.{" "}
            <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Predbezna">(předběžná zpráva, oddíl 2.2)</SourceLink>{" "}
            <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(závěrečná zpráva, shrnutí a oddíl 2.6)</SourceLink>{" "}
            <SourceLink id="WEB_C3S_ESOTC_2024_Flooding">(evropské odhady)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Při povodni v září 2024 zemřelo v Česku šest lidí a dalších pět zůstalo
            pohřešováno. Evakuováno bylo 19 173 lidí a škody dosáhly necelých 68,1 miliardy
            korun. Na domácnosti z toho připadlo 10,9 miliardy, větší díl tvořily silnice,
            mosty a vodní stavby. V Krnově dosáhla Opava 15. září 595 centimetrů nad nulou
            vodočtu. Z 103 městských bytových domů bylo zaplaveno 81, přímo zatopených bytů
            však město evidovalo 58. Zaplavený dům tedy ještě neznamená zatopený byt
            a zatopený sklep může vyřadit i dům se suchými patry.{" "}
            <SourceLink id="DOC_MV_Povodne_2024_Vyhodnoceni">(oběti a evakuace)</SourceLink>{" "}
            <SourceLink id="DOC_MMR_Strategie_Obnovy_2024">(škody)</SourceLink>{" "}
            <SourceLink id="DOC_Krnov_Mestske_Domy_2024">(městské domy a byty)</SourceLink>{" "}
            <SourceLink id="DOC_CHMU_Povoden_Zari_2024_Zaver">(hladina Opavy)</SourceLink>
          </p>
          <p>
            Škodou se září 2024 blíží povodním z let 1997 a 2002, obětí bylo desetkrát méně
            než v roce 1997. V Evropě zaznamenaný počet obětí povodní od roku 1950 klesal
            v průměru o 3,3 % ročně, přestože v záplavových územích přibylo lidí i majetku.
            Po přepočtu na stejný počet ohrožených lidí je pokles ještě rychlejší.
            Kde stejné místo zasáhly dvě povodně po sobě, snížilo škody hlavně lepší
            varování a příprava. Německo v červenci 2021 ukázalo opak. Varování nedostala
            asi třetina dotázaných a zemřelo 189 lidí. Evropská databáze úmrtí navíc
            dokládá, že velká část obětí umírá venku a v autech, nikoli v zaplavených domech.{" "}
            <SourceLink id="DOC_Puncochar_2015_Prevence_Povodni">(české povodně)</SourceLink>{" "}
            <SourceLink id="DOI_10_1038_s41467_018_04253_1">(vývoj v Evropě)</SourceLink>{" "}
            <SourceLink id="DOI_10_1002_2017EF000606">(dvojice povodní)</SourceLink>{" "}
            <SourceLink id="DOI_10_5194_nhess_23_973_2023">(varování v Německu)</SourceLink>{" "}
            <SourceLink id="DOI_10_3390_w11081682">(okolnosti úmrtí)</SourceLink>
          </p>
          <p>
            Bez oteplování způsobeného člověkem by byl déšť při níži Boris přibližně o 6 až 9 %
            slabší a vrcholy průtoků by byly podle modelů v průměru o 14 až 22 % nižší.
            Pozorované dlouhodobé změny klimatu od roku 1950 zvýšily hospodářské ztráty
            z evropských povodní let 1950 až 2020 o 8 %. Kolik z toho připadá na vliv člověka,
            studie neurčuje. Otevřené
            zůstává, kolik domů v Krnově nebo jinde v Česku by při stejné níži v chladnějším
            klimatu zůstalo suchých. Odpověď vyžaduje propojit obě vypočtené povodňové
            vlny s místním terénem a zástavbou. Bez dalších opatření by při oteplení
            o 3 °C roční škody z říčních povodní v Evropské unii a Spojeném království
            vzrostly podle projekce ze 7,6 na 44 miliard eur.{" "}
            <SourceLink id="DOI_10_1126_sciadv_aef7703">(srážky a průtoky při níži Boris)</SourceLink>{" "}
            <SourceLink id="DOI_10_1126_sciadv_adt7068">(vliv klimatu na evropské ztráty)</SourceLink>{" "}
            <SourceLink id="DOI_10_1038_s41558_022_01540_0">(projekce)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
