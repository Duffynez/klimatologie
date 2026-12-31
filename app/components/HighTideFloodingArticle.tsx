import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/priliv-v-pobreznich-ulicich";
const ownData = "DATA_Dusledky_Priliv_Ulice_2026";
const gesla = "DATA_GESLA_4_1";
const roads = "DATA_SDFP_Zaplavy_2024_2026";
const humanRise = "DATA_Gilford_Vliv_Cloveka_2025";
const veniceData = "DATA_Zanchettin_Benatky_2021";
const altimetry = "DOC_Venezia_Altimetria_2009";
const veniceTides = "DOC_Venezia_Maree_2024";
const ispra = "WEB_ISPRA_Acque_Alte";
const nws = "WEB_NWS_Charleston_Tides";
const zanchettin = "DOI_10_5194_nhess_21_2643_2021";
const lionello = "DOI_10_5194_nhess_21_2705_2021";
const ferrarin = "DOI_10_3389_fclim_2023_1330388";
const giupponi = "DOI_10_1007_s10113_024_02193_9";
const pathways = "DOI_10_1038_s41598_026_39108_z";
const sensors = "DOI_10_1038_s43247_025_02326_w";
const thelen = "DOI_10_1016_j_watres_2024_122339";
const annapolis = "DOI_10_1126_sciadv_aau2736";
const angelini = "DOI_10_1177_13548166231174270";
const hauer = "DOI_10_1088_2752_5295_acf4b5";
const jacobs = "DOI_10_1177_0361198118756366";
const carr = "DOI_10_1029_2024GH001020";
const mcalpine = "DOI_10_1007_s11113_018_9473_5";
const collins = "DOI_10_3389_fclim_2026_1880823";
const bott = "DOI_10_1016_j_ocecoaman_2021_105775";
const ritman = "DOI_10_1071_ES22023";
const hague = "DOI_10_1029_2020EF001607";
const sun = "DOI_10_1038_s41612_023_00538_5";
const gilford = "DOI_10_1126_sciadv_adz3595";
const thompson = "DOI_10_1038_s41558_021_01077_8";
const review = "DOI_10_3389_fhumd_2025_1644814";
const scheiber = "DOI_10_1029_2024EF004766";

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
            <a href="#benatky">Vysoký příliv v Benátkách</a>
            <ul>
              <li><a href="#osmdesat-centimetru">Hranice 80 centimetrů</a></li>
              <li><a href="#pocet-dnu">Počet dnů</a></li>
              <li><a href="#hladina-nebo-boure">Hladina, nebo bouře</a></li>
              <li><a href="#stoleti">Sto padesát let měření</a></li>
            </ul>
          </li>
          <li>
            <a href="#cesta">Cesta vody do ulice</a>
            <ul>
              <li><a href="#kanalizace">Příliv v kanalizaci</a></li>
              <li><a href="#tyden">Týden v Carolina Beach</a></li>
              <li><a href="#cidla">Voda na silnici a vodočet</a></li>
            </ul>
          </li>
          <li>
            <a href="#dopady">Co zaplavená ulice způsobí</a>
            <ul>
              <li><a href="#doprava">Doprava</a></li>
              <li><a href="#obchody">Obchody</a></li>
              <li><a href="#zdravi">Znečištěná voda</a></li>
              <li><a href="#domy">Domy a obyvatelé</a></li>
            </ul>
          </li>
          <li>
            <a href="#svet">Evropa a svět</a>
            <ul>
              <li><a href="#citlivost">Kde rozhodují centimetry</a></li>
              <li><a href="#tichomori">Ostrovy v Tichomoří</a></li>
              <li><a href="#pokles-zeme">Města na klesající zemi</a></li>
              <li><a href="#srovnani">Srovnání výsledků</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Ochrana ulic</a>
            <ul>
              <li><a href="#bariery">Benátské bariéry</a></li>
              <li><a href="#klapky">Klapky, čerpadla a zvýšené domy</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Vývoj za sto let</a></li>
          <li><a href="#prehled">Přehled studií a jejich rozdíly</a></li>
          <li><a href="#podil-oteplovani">Podíl člověka</a></li>
          <li><a href="#vyhled">Výhled do roku 2100</a></li>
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
          <caption>Záplavy při přílivu v devíti pracích</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Co se počítá jako záplava</th>
              <th scope="col">Sledovaný následek</th>
              <th scope="col">S čím se srovnává</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Zdroj</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Benátky, 2014–2023</th>
              <td>hladina od 80&nbsp;cm nad nulou z roku 1897</td>
              <td>dny za rok</td>
              <td>průměr let 1983–1992</td>
              <td>94 místo 39 dnů</td>
              <td><SourceLink id={ownData}>vlastní výpočet</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Sea Level, Severní Karolína, 2023–2024</th>
              <td>jakákoli stojící voda na silnici</td>
              <td>dny bez bouře za rok</td>
              <td>odhad z vodočtu podle dvou úředních prahů</td>
              <td>122 dnů, odhady 31 a 9</td>
              <td><SourceLink id={sensors}>Hino a kol. 2025</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Sydney, 1914 a současnost</th>
              <td>hladina, při níž jsou známé menší záplavy</td>
              <td>dny za rok</td>
              <td>stav v roce 1914</td>
              <td>7,8 místo 1,6 dne</td>
              <td><SourceLink id={hague}>Hague a kol. 2020</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Norfolk, USA, 1950–2020</th>
              <td>hladina nad prahem menších záplav</td>
              <td>dny za celé období</td>
              <td>neměnná průměrná hladina</td>
              <td>280 místo 36 dnů</td>
              <td><SourceLink id={sun}>Sun a kol. 2023</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Svět, 279 vodočtů, 2000–2018</th>
              <td>neobvykle vysoká denní hladina podle místních měření</td>
              <td>dny nad touto výškou</td>
              <td>svět bez vlivu člověka na hladinu</td>
              <td>58&nbsp;% dnů připadá na člověka (44–65&nbsp;%)</td>
              <td><SourceLink id={gilford}>Gilford a kol. 2026</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Pobřeží USA, 2015–2017</th>
              <td>silnice níž než hladina na nejbližším vodočtu</td>
              <td>zdržení na cestě do práce</td>
              <td>roky 2002–2004</td>
              <td>22 místo 10 minut za rok na člověka</td>
              <td><SourceLink id={hauer}>Hauer a kol. 2023</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Annapolis, USA, 2017</th>
              <td>hladina zaplavující parkoviště v přístavu</td>
              <td>návštěvy centra</td>
              <td>podobné hodiny bez vody</td>
              <td>o 1,7&nbsp;% méně za rok (1,0–2,6&nbsp;%)</td>
              <td><SourceLink id={annapolis}>Hino a kol. 2019</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Benátky, listopad a prosinec 2019</th>
              <td>předpověď hladiny od 110&nbsp;cm</td>
              <td>cena hotelového pokoje</td>
              <td>předpovědi těsně pod 110&nbsp;cm</td>
              <td>asi o 17&nbsp;% nižší (10–22&nbsp;%)</td>
              <td><SourceLink id={angelini}>Angelini a kol. 2024</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Miami-Dade, USA, 2005–2016</th>
              <td>pozemek nebo silnice v dosahu přílivu očekávaného v roce 2032</td>
              <td>cena domu</td>
              <td>podobné domy mimo dosah vody</td>
              <td>pomalejší růst cen</td>
              <td><SourceLink id={mcalpine}>McAlpine a Porter 2018</SourceLink></td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Každá práce vymezuje záplavu jinak, čísla z různých řádků proto nejdou odečítat ani sčítat.
        Rozmezí u světových vodočtů je pravděpodobné rozpětí, tedy prostředních 66&nbsp;% výsledků. U Annapolisu
        a benátských hotelů jde o 95% interval spolehlivosti. Ostatní řádky uvádějí počty nebo střední hodnoty bez rozmezí.
      </figcaption>
    </figure>
  );
}

export function HighTideFloodingArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          V Benátkách začíná stát voda na náměstí svatého Marka, když hladina laguny dosáhne 80&nbsp;centimetrů
          nad místní nulou. V letech 1983 až 1992 se to stávalo průměrně 39 dnů v roce. V letech 2014 až 2023
          to bylo 94 dnů. Vysokou vodu od 110&nbsp;centimetrů přineslo jen asi šest z nich, ostatní byly obyčejné
          přílivy. Zvedla se totiž hladina, od které příliv stoupá.{" "}
          <SourceLink id={gesla}>(GESLA, vodočet Punta della Salute)</SourceLink>{" "}
          <SourceLink id={ispra}>(ISPRA, hranice 80 cm)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Podobně přibývá zaplavených ulic na východě Spojených států, v Austrálii i na ostrovech
          v Tichomoří. O počtu dnů nejvíc rozhoduje, o kolik leží nejnižší místo ulice výš než obvyklý příliv.
          Kde jsou si denní přílivy podobné, zvýší i deset centimetrů hladiny navíc počet dnů dvakrát až
          pětkrát. Hlavní příčinou je vzestup moře, který z větší části způsobil člověk, a na mnoha místech také
          pokles země. Bez vzestupu způsobeného člověkem by v Benátkách v letech 2009 až 2018 vyšlo
          průměrně 42 takových dnů v roce místo skutečných 97.{" "}
          <SourceLink id={gilford}>(Gilford a kol. 2026)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Česko nemá mořské pobřeží, a tak výklad začíná v Benátkách. Mají dlouhé měření a přesně zmapované výšky dlažby. Z nich přejdeme k silnicím, na kterých vodu hlídají
          čidla a kamery, k obchodům a domům a nakonec k ochraně a výhledu do konce století.
        </p>

        <Contents />

        <h2 id="benatky">Vysoký příliv v Benátkách</h2>
        <h3 id="osmdesat-centimetru">Hranice 80 centimetrů</h3>
        <p>
          Hladinu ve městě měří vodočet Punta della Salute na břehu Canal Grande. Provozuje ho městské
          středisko pro předpověď přílivu. Výšky se počítají od nuly, kterou úřady stanovily podle průměrné
          hladiny moře na konci 19. století a označují rokem 1897. Údaj 80&nbsp;centimetrů proto neznamená
          hloubku vody v ulici. Říká, o kolik je moře výš než tato stará nula.{" "}
          <SourceLink id={veniceTides}>(Comune di Venezia 2024)</SourceLink>
        </p>
        <p>
          Kolik města se při dané hladině zaplaví, záleží na výšce dlažby. Při 80&nbsp;centimetrech je pod
          vodou jen 0,1&nbsp;% veřejných chodníků, mezi nimi části náměstí svatého Marka. Při
          110&nbsp;centimetrech to je 14&nbsp;% a při 140&nbsp;centimetrech 55&nbsp;%. Osmdesát centimetrů tedy
          označuje začátek potíží na nejnižších místech, zatímco 110&nbsp;centimetrů znamená záplavu ve větší
          části středu.{" "}
          <SourceLink id={altimetry}>(Comune di Venezia 2009, výšky chodníků)</SourceLink>
        </p>
        <p>
          V článku počítáme dny, během nichž hladina aspoň jednou dosáhla dané výšky. Den se dvěma vysokými
          přílivy započítáme jednou. Italský ústav pro životní prostředí ISPRA počítá každý příliv zvlášť,
          a proto má čísla vyšší. Za rok 2024 uvádí 227 přílivů od 80&nbsp;centimetrů, nejvíc od začátku
          sledování. Osm z nich do města nepustily bariéry. Žádný z obou údajů neříká, kolik domů nebo
          obchodů voda skutečně zasáhla. Takovou souvislou evidenci jsme pro Benátky nenašli.{" "}
          <SourceLink id={ispra}>(ISPRA, počet vysokých přílivů)</SourceLink>
        </p>

        <h3 id="pocet-dnu">Počet dnů</h3>
        <p>
          Dnů s vodou na nejnižších místech za čtyřicet let výrazně přibylo. V grafu porovnejte dvě plné
          vodorovné čáry. Modrá je průměr prvních deseti let měření, která máme bez mezer, červená průměr
          posledních deseti. Čárkovaná čára vpravo dole patří k výpočtu, který rozebereme za grafem.
        </p>
        <Figure
          id="graf-benatky"
          file="benatky"
          height={400}
          alt="Sloupcový graf počtu dnů za rok s hladinou aspoň 80 cm v Benátkách od roku 1983 do roku 2023. Průměr let 1983 až 1992 je 39 dnů, průměr let 2014 až 2023 je 94 dnů. Nejvíc jich bylo v roce 2010, 149. Čárkovaná čára ukazuje, že při neměnné průměrné hladině by na léta 2014 až 2023 vyšlo 26 dnů."
        >
          Každý sloupec je počet dnů v jednom roce, kdy hladina dosáhla aspoň 80&nbsp;cm. Sloupce a plné čáry
          jsou měření. Čárkovaná čára je náš výpočet pro stejné přílivy a stejné počasí při průměrné hladině
          z let 1983–1992. Rozpětí u ní neuvádíme, protože jde o přepočet naměřených hodnot. Data:{" "}
          <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>.
        </Figure>
        <p>
          Jednotlivé roky se hodně liší. Rok 2010 měl 149 takových dnů, rok 2017 jen 62. Přesto se celé
          rozmezí posunulo. Od roku 2013 nebyl ani jeden rok tak klidný jako průměr let 1983 až 1992. V roce
          2023 bylo dnů 126 a hladina přitom ve městě ani jednou nepřekročila 110&nbsp;centimetrů. Přibývá
          tedy hlavně obyčejných přílivů, které zaplaví jen nejnižší místa.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Výsledek si můžete ověřit v tabulkovém programu. V souboru{" "}
          <a className="text-link" href={`${media}/benatky-denni-maxima.csv`} download>s denními nejvyššími hladinami</a>{" "}
          má každý den od roku 1983 jeden řádek. Spočítejte řádky s hodnotou aspoň 80 za roky 1983 až 1992
          a vydělte je deseti. Vyjde 39,3. Stejný postup pro roky 2014 až 2023 dá 94,2. Hodnoty jsou
          vybrané z hodinových měření v souboru venezia-vene-ita-cv, který je součástí databáze GESLA.{" "}
          <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>
        </p>

        <h3 id="hladina-nebo-boure">Hladina, nebo bouře</h3>
        <p>
          Víc dnů s vodou by mohly přinést i silnější bouře. Obě možnosti se dají oddělit. Průměrná hladina
          v Benátkách byla v letech 1983 až 1992 na 20,7&nbsp;centimetru a v letech 2014 až 2023 na
          33,2&nbsp;centimetru. Od každého dne jsme proto odečetli, o kolik byla hladina toho roku vyšší než
          průměr prvního období. Přílivy, vítr a tlak vzduchu zůstaly takové, jaké byly.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Bez vyšší hladiny přírůstek zmizí. Na poslední desetiletí vychází 26 dnů místo 94, tedy dokonce méně než
          34 dnů, které stejný výpočet dává pro první období. Počasí samo by počet vysokých
          přílivů spíš snížilo. Ke stejnému závěru došel
          mezinárodní přehled benátských měření. Častější záplavy podle něj vysvětluje vzestup hladiny
          vůči zemi a u bouří se jednoznačný trend neprokázal.{" "}
          <SourceLink id={lionello}>(Lionello a kol. 2021)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="stoleti">Sto padesát let měření</h3>
        <p>
          Dnešní stav je výjimečný i proti delší minulosti. Hladin od 110&nbsp;centimetrů přicházelo v první
          polovině 20. století průměrně 4,2 za deset let. V letech 2010 až 2019 jich bylo 95. Tehdy ještě
          nefungovaly bariéry, takže záznam ukazuje, co skutečně dorazilo do města.{" "}
          <SourceLink id={lionello}>(Lionello a kol. 2021)</SourceLink>
        </p>
        <p>
          Za vzestupem hladiny v Benátkách stojí dvě příčiny. Od roku 1872 stoupala hladina vůči městu asi
          o 2,5&nbsp;milimetru za rok a přibližně polovina připadá na pokles země. Část poklesu způsobili lidé čerpáním podzemní vody. V letech 1950 až 1970 tím město kleslo
          průměrně o deset centimetrů. Druhou polovinu tvoří stoupající moře. Pro ulici je výsledek
          stejný, protože rozhoduje výška vody proti dlažbě.{" "}
          <SourceLink id={zanchettin}>(Zanchettin a kol. 2021)</SourceLink>
        </p>

        <h2 id="cesta">Cesta vody do ulice</h2>
        <h3 id="kanalizace">Příliv v kanalizaci</h3>
        <p>
          Moře se do ulice často dostane zespodu. Dešťová kanalizace ústí do moře pod úrovní přílivu
          a normálně odvádí vodu z ulice ven. Když hladina u vyústění vystoupí výš než mříž v ulici, voda teče
          trubkou opačně. Nábřeží přitom může zůstat suché. Schéma ukazuje, co se na sebe
          skládá, než se voda objeví na silnici.{" "}
          <SourceLink id={thelen}>(Thelen a kol. 2024)</SourceLink>
        </p>
        <Figure
          id="graf-cesta"
          file="cesta"
          height={486}
          alt="Schematický řez pobřežím. Dnešní příliv dosahuje výš než nejnižší místo ulice a voda do něj vystupuje dešťovou kanalizací, dřívější příliv zůstával pod ním. Pod řezem jsou čtyři kroky: průměrná hladina, příliv, vítr s tlakem vzduchu a deštěm, zaplavená ulice na jednu až čtyři hodiny."
        >
          Horní část je řez pobřežím bez měřítka. Čárkovaná modrá čára značí dřívější příliv, plná
          červená dnešní. Spodní část ukazuje pořadí vlivů a jejich následek. Schéma neobsahuje měřené hodnoty,
          trvání záplavy vychází z čidel popsaných níže{" "}
          <SourceLink id={roads}>(Anarde a kol. 2026)</SourceLink>.
        </Figure>
        <p>
          Nejvyšší přílivy přicházejí kolem novu a úplňku, kdy se účinek Měsíce a Slunce sčítá. Jejich výška
          se dá spočítat roky dopředu. Vítr vanoucí k pobřeží, nízký tlak vzduchu a déšť pak přidají další
          centimetry, které v tabulkách přílivu nejsou. Průměrná hladina je základ společný všem
          těmto dnům. Proč roste v různých místech různě rychle, vysvětluje{" "}
          <Link className="text-link" href="/mechanismy/bilance-globalni-hladiny-more/#mistni-hladina">článek o bilanci hladiny moře</Link>.
        </p>
        <p>
          Vítr a déšť často rozhodnou o tom, který obyčejný příliv ulici zaplaví. V městečku Carolina Beach
          v Severní Karolíně zaznamenaly čidla za rok od dubna 2022 celkem 43 záplav mimo velké bouře. Z nich
          28 přišlo bez deště. Ve 14 případech předpověď přílivu žádnou vodu nečekala a v 11 z nich foukal
          severovýchodní vítr, který hladinu u břehu zvedá o 10 až 20&nbsp;centimetrů. Déšť zase nemá kam
          odtéct, dokud je ústí kanalizace pod vodou.{" "}
          <SourceLink id={thelen}>(Thelen a kol. 2024)</SourceLink>
        </p>

        <h3 id="tyden">Týden v Carolina Beach</h3>
        <p>
          Souvislost přílivu a vody na silnici je dobře vidět na jednom týdnu. Kolem úplňku 18. září 2024 byly
          přílivy u pobřeží Severní Karolíny neobvykle vysoké. Tropická porucha, která oblast zasáhla 16. září, už odezněla a autoři měření tento týden k bouřkovým dnům neřadí. V grafu sledujte,
          zda se voda na silnici objeví při každém vrcholu horní křivky.{" "}
          <SourceLink id={roads}>(Anarde a kol. 2026)</SourceLink>
        </p>
        <Figure
          id="graf-tyden"
          file="tyden"
          height={430}
          alt="Dva grafy pod sebou se společnou osou od 18. do 24. září 2024. Hladina moře má 13 vrcholů, 12 až 59 cm nad obvyklým denním přílivem. Při každém z nich se na silnici objevila voda. Nejhlubší měla 56 cm ráno 20. září, kdy byl nejvyšší i příliv."
        >
          Společná vodorovná osa ukazuje dny. Nahoře je hladina na vodočtu Wrightsville Beach, nula je
          průměrné denní maximum z let 2023–2026. Dole je hloubka vody v nejnižším místě silnice. Obě
          části jsou měření, žádná není odhad. Data:{" "}
          <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>{" "}<SourceLink id={roads}>(Anarde a kol. 2026)</SourceLink>.
        </Figure>
        <p>
          Voda přišla při všech třinácti přílivech toho týdne. Nejhlubší byla ráno 20. září, kdy měla v nejnižším
          místě 56&nbsp;centimetrů a silnice zůstala zaplavená přes čtyři hodiny. Při dvou nejslabších nočních přílivech šlo jen o několik centimetrů. S odlivem se silnice pokaždé
          uvolnila. Tím se tato záplava liší od{" "}
          <Link className="text-link" href="/dusledky/povodne/">povodně na řece</Link>, která trvá celé dny
          a přichází jednou za mnoho let.{" "}
          <SourceLink id={roads}>(Anarde a kol. 2026)</SourceLink>
        </p>

        <h3 id="cidla">Voda na silnici a vodočet</h3>
        <p>
          Skutečné záplavy v ulicích se většinou nikde neevidují. Proto se odhadují z vodočtů, podle úředně
          stanovené výšky, od které voda začíná vadit. Výzkumný projekt v Severní Karolíně umístil čidla
          přímo k silnicím. Tlakoměr zaznamená vodu každých šest minut a kamera ukáže, zda na vozovce opravdu
          stojí. Za záplavu se počítá jakákoli stojící voda. Následující graf ukazuje výsledek pro pět ulic.{" "}
          <SourceLink id={sensors}>(Hino a kol. 2025)</SourceLink>{" "}
          <SourceLink id={roads}>(Anarde a kol. 2026)</SourceLink>
        </p>
        <Figure
          id="graf-ulice"
          file="ulice"
          height={420}
          alt="Dny s vodou na silnici za rok v pěti obcích ve třech letech od května 2023. Sea Level 128, 69 a 69. Carolina Beach 65, 47 a 60. Davis 48 a 44. New Bern 37 a 41. Beaufort 26, 28 a 17. V Davisu a New Bernu se v prvním roce neměřilo."
        >
          Délka pruhu je počet dnů s vodou na silnici za rok od května do dubna. Barvy odlišují roky. Všechny
          pruhy jsou měření v jednom místě každé obce, žádný není odhad. Data:{" "}
          <SourceLink id={sensors}>(Hino a kol. 2025)</SourceLink>{" "}<SourceLink id={roads}>(Anarde a kol. 2026)</SourceLink>.
        </Figure>
        <p>
          V obci Sea Level stála voda na silnici v prvním roce 122 dnů i po vyřazení bouří. Úřední práh
          meteorologické služby by z vodočtu odvodil 31 dnů a práh oceánského úřadu NOAA jen devět.
          V Carolina Beach se tentýž postup spletl opačně. Vodočet sliboval 120 dnů a na silnici jich bylo 60.
          Dvě obce na stejném pobřeží tak mají při podobném moři úplně jiný počet zaplavených dnů, protože
          jejich silnice leží jinak vysoko.{" "}
          <SourceLink id={sensors}>(Hino a kol. 2025)</SourceLink>
        </p>
        <p>
          Typická záplava v těchto ulicích trvala jednu až čtyři hodiny a v nejhlubším místě měla sedm až
          dvacet centimetrů. Nejhlubší naměřená voda, v New Bernu, měla 84&nbsp;centimetrů. Zda taková hloubka
          znamená drobnou nepříjemnost, nebo vážnou potíž, záleží na tom, kdo a kudy potřebuje projet.{" "}
          <SourceLink id={ownData}>(vlastní výpočet z měření na silnicích)</SourceLink>
        </p>

        <h2 id="dopady">Co zaplavená ulice způsobí</h2>
        <h3 id="doprava">Doprava</h3>
        <p>
          Nejčastější následek je zdržení. Na východním pobřeží Spojených států leží v dosahu takových
          záplav asi 12&nbsp;tisíc kilometrů silnic. Pro celé americké pobřeží vychází, že zatopené
          silnice v letech 2015 až 2017 zdržely člověka dojíždějícího do práce průměrně o 22&nbsp;minut za rok.
          V letech 2002 až 2004 to bylo deset minut.{" "}
          <SourceLink id={jacobs}>(Jacobs a kol. 2018)</SourceLink>{" "}
          <SourceLink id={hauer}>(Hauer a kol. 2023)</SourceLink>
        </p>
        <p>
          Průměr skrývá velké rozdíly. V polovině pobřežních okresů šlo asi o tři minuty za rok, ve státě
          Georgia o víc než čtyři hodiny. Jde o výpočet, který porovnává výšku silnic s hladinou na vodočtu
          a hledá nejrychlejší objížďku. Déšť, zácpy ani veřejnou dopravu nezahrnuje. Některé cesty objížďku
          vůbec nemají a právě tam je následek nejhorší.{" "}
          <SourceLink id={hauer}>(Hauer a kol. 2023)</SourceLink>
        </p>
        <p>
          Jak to vypadá zblízka, popsali obyvatelé venkovského pobřeží Severní Karolíny. Sedmnáct z osmnácti
          dotázaných domácností se zaplaveným silnicím vyhýbá a téměř všechny při vysoké vodě zůstávají doma.
          Sedm si kvůli ní nechává starší auto s vyšším podvozkem. Někteří se obávají, zda by k nim dojela záchranka. Vzorek je malý a dotázaní nebyli vybráni náhodně, na celé pobřeží se proto
          podíly přenést nedají.{" "}
          <SourceLink id={collins}>(Collins a kol. 2026)</SourceLink>
        </p>

        <h3 id="obchody">Obchody</h3>
        <p>
          Voda na parkovišti odradí zákazníky. V historickém přístavu města Annapolis
          porovnali badatelé platby za parkování s výškou moře. Při malé záplavě přijelo v dané hodině o 37 až
          38&nbsp;% méně návštěvníků než v podobné suché hodině, při velké o 88 až 89&nbsp;%. Po opadnutí
          vody návštěvnost ještě asi pět hodin zaostávala. Lidé si návštěvu nevynahradili ani
          další den.{" "}
          <SourceLink id={annapolis}>(Hino a kol. 2019)</SourceLink>
        </p>
        <p>
          Za celý rok 2017 tak střed města přišel o 1,7&nbsp;% návštěv. Šestnáct obchodů a restaurací kolem
          přístavu tím podle odhadu ztratilo 86 až 172&nbsp;tisíc dolarů tržeb v cenách roku 2017. Ve městě
          je to malá částka a každou z těch firem se přitom dotkne. O kousek dál, na výš položeném parkovišti,
          se pokles návštěv neprojevil. Zákazníci tedy mohli zajít jinam a ztráta celého města mohla být menší.{" "}
          <SourceLink id={annapolis}>(Hino a kol. 2019)</SourceLink>
        </p>

        <p>
          V Benátkách působí už předpověď vysoké vody. Na podzim 2019 klesla cena pokoje v hotelích
          v historickém středu asi o 17&nbsp;%, jakmile město na den příjezdu ohlásilo příliv od
          110&nbsp;centimetrů. Rozpětí odhadu je 10 až 22&nbsp;%, jiné varianty výpočtu daly pokles ještě větší.
          Výsledek se týká vážnějších záplav z doby před spuštěním bariér. O dnech s hladinou kolem
          80&nbsp;centimetrů nic neříká.{" "}
          <SourceLink id={angelini}>(Angelini a kol. 2024)</SourceLink>
        </p>

        <h3 id="zdravi">Znečištěná voda</h3>
        <p>
          Voda vystupující z kanalizace nese bakterie. V Beaufortu v Severní Karolíně překročily všechny
          odebrané vzorky z ulice limit pro bezpečné koupání. Vzorků z ulice bylo málo a pocházejí ze
          dvou letních měsíců. V přilehlém vodním toku bakterií přibývalo i při vysokém přílivu, víc jich ale
          přinášel déšť. Kolik lidí po kontaktu s takovou vodou onemocnělo, studie neměřila.{" "}
          <SourceLink id={carr}>(Carr a kol. 2024)</SourceLink>
        </p>

        <h3 id="domy">Domy a obyvatelé</h3>
        <p>
          Opakovaná voda se promítá i do ceny domů. V okrese Miami-Dade na Floridě rostly v letech 2005
          až 2016 ceny domů pomaleji tam, kam má podle výpočtu v roce 2032 dosáhnout příliv. Větší
          rozdíl vyšel u domů, kterým příliv zaplaví příjezdovou silnici, než u domů s mokrým pozemkem. Autoři
          celkovou ztrátu odhadli na 466&nbsp;milionů dolarů. Cenovou úroveň práce neuvádí, a proto
          částku s jinými škodami nesrovnáváme.{" "}
          <SourceLink id={mcalpine}>(McAlpine a Porter 2018)</SourceLink>
        </p>
        <p>
          Nejhůř na tom bývají lidé, kteří si obranu nemohou zaplatit. V indonéském Semarangu a severní
          Jakartě stojí zvednutí nejmenšího přízemního domku nejméně 800&nbsp;dolarů podle údajů z roku 2017.
          Z domácností, které by dům zvednout potřebovaly, mělo tolik ušetřeno 13&nbsp;%. Přesto chtělo
          93&nbsp;% dotázaných zůstat. Na pobřeží Severní Karolíny chtělo natrvalo zůstat 14 z osmnácti
          domácností, sedm však připustilo, že týdenní nebo měsíční záplavy by je mohly přimět k odchodu.{" "}
          <SourceLink id={bott}>(Bott a kol. 2021)</SourceLink>{" "}
          <SourceLink id={collins}>(Collins a kol. 2026)</SourceLink>
        </p>

        <h2 id="svet">Evropa a svět</h2>
        <h3 id="citlivost">Kde rozhodují centimetry</h3>
        <p>
          Stejný vzestup hladiny přidá někde desítky zaplavených dnů a jinde skoro žádný. Vyzkoušeli jsme to
          na osmi vodočtech. Pro každý jsme našli výšku, které hladina v letech 2009 až 2018 dosáhla průměrně
          v pěti dnech za rok, a potom ke všem dnům přičetli 10 a 20&nbsp;centimetrů. Všechna místa tak
          začínají na stejném počtu a graf ukazuje, jak daleko se od něj vzdálí.{" "}
          <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>
        </p>
        <Figure
          id="graf-citlivost"
          file="citlivost"
          height={430}
          alt="Osm míst začíná na pěti dnech za rok. Při hladině vyšší o 20 cm vychází v Majuru 61 dnů, na Funafuti 52, v Sydney 45, v Charlestonu 37, v Benátkách 30, v Newlynu 20, v La Rochelle 15 a v Cuxhavenu 7. Při 10 cm je to 25, 23, 18, 15, 12, 10, 9 a 6 dnů."
        >
          Černý bod je dnešní počet dnů nad zvolenou výškou, plný modrý bod hladina o 10&nbsp;cm vyšší
          a prázdný červený o 20&nbsp;cm vyšší. Černé body vycházejí z měření, ostatní jsou náš výpočet. Výška
          je pro každé místo jiná a neoznačuje konkrétní zaplavenou ulici. Rozpětí neuvádíme, výpočet
          používá všechny dny s měřením. Data: <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>.
        </Figure>
        <p>
          O rozdílu rozhoduje, jak moc se od sebe liší jednotlivé dny. Na atolu Majuro nebo v Sydney dosahují
          denní maxima podobných výšek, takže vyšší hladina přes hranici přesune najednou mnoho dnů. V německém
          Cuxhavenu nejvyšší vodu ženou k pobřeží zimní bouře a denní maxima se liší i o metry. Deset
          centimetrů tam počet dnů téměř nezmění. Britský Newlyn a francouzské La Rochelle leží mezi nimi,
          protože tam kolísá příliv během měsíce víc než ve Středomoří.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Benátky jsou ze čtyř evropských míst v grafu nejcitlivější. Mezi roky 1983–1992 a 2014–2023 jim přibylo 12,5&nbsp;centimetru hladiny.
          Kdyby se dnes zvedla o dalších pět, vyšlo by 144 dnů od 80&nbsp;centimetrů místo 94. Srovnatelná měření přímo z ulic
          v jiných evropských městech jsme nenašli. Chybějí tam čidla na nejnižších místech a jednotná
          evidence uzavřených silnic.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="tichomori">Ostrovy v Tichomoří</h3>
        <p>
          Na nízkých ostrovech se citlivost projevuje už dnes. Měření z jedenácti ostrovních zemí
          ukazují, že dnů s vodou nad zvolenou vysokou hranicí v posledním desetiletí přibylo ve všech.
          V nejhorších letech jich na jednotlivých místech bylo 70 až 80, zatímco v roce 2004 nikde žádný.
          Každá země má jinou hranici, počty se proto hodí ke sledování vývoje, nikoli k pořadí ostrovů.{" "}
          <SourceLink id={ritman}>(Ritman a kol. 2022)</SourceLink>
        </p>
        <p>
          Jeden z těchto případů varuje před unáhleným závěrem. V Apii na Samoi přibylo dnů hlavně proto, že
          po zemětřesení v roce 2009 začala klesat země. Vodočet měří hladinu proti břehu a pokles
          břehu od vzestupu moře sám nerozliší.{" "}
          <SourceLink id={ritman}>(Ritman a kol. 2022)</SourceLink>
        </p>

        <h3 id="pokles-zeme">Města na klesající zemi</h3>
        <p>
          V některých velkých městech pokles země vzestup moře mnohonásobně převyšuje. V Semarangu na Jávě
          stoupala hladina vůči vodočtu mezi roky 2012 a 2020 asi o 9&nbsp;centimetrů za rok. Samotné moře se
          v této oblasti zvedalo zhruba o dva milimetry za rok. Zbytek připadá na pokles měkkého podloží pod
          městem. Nízko položené čtvrti tam příliv zaplavuje denně.{" "}
          <SourceLink id={bott}>(Bott a kol. 2021)</SourceLink>
        </p>
        <p>
          Semarang ukazuje, že z počtu zaplavených dnů nejde přímo číst postup změny klimatu. V každém městě je proto potřeba sledovat zvlášť hladinu moře a zvlášť výšku země. Klesání, které způsobuje čerpání podzemní vody, se navíc na rozdíl od moře dá omezit místním
          rozhodnutím. V Benátkách připadá pokles způsobený lidmi hlavně na léta 1950 až 1970.{" "}
          <SourceLink id={zanchettin}>(Zanchettin a kol. 2021)</SourceLink>
        </p>

        <h3 id="srovnani">Srovnání výsledků</h3>
        <p>
          Tabulka shrnuje práce, na kterých výklad stojí, včetně těch, k nimž se teprve dostaneme. Nejdřív si
          všimněte druhého sloupce. Slovo záplava v něm jednou znamená vodu na silnici, jindy hladinu na vodočtu
          a jindy výpočet.
        </p>
        <StudyTable />
        <p>
          Přes rozdílné definice ukazují všechna srovnávaná měření hladiny stejný směr. Dnů přibývá tam, kde
          stoupá průměrná hladina vůči zemi. Peněžní a dopravní následky mají oporu téměř jen ve Spojených
          státech.
        </p>

        <h2 id="ochrana">Ochrana ulic</h2>
        <h3 id="bariery">Benátské bariéry</h3>
        <p>
          Nejlépe změřenou ochranu mají Benátky. Od října 2020 tam funguje soustava MOSE. Tvoří ji pohyblivá
          vrata na dně tří průlivů, která se před vysokým přílivem naplní vzduchem, zvednou se
          a oddělí lagunu od moře. Účinek se dá odečíst přímo, protože hladinu zapisuje vodočet na mořské
          plošině před lagunou i vodočet ve městě. V grafu se porovnávají za stejné dny.{" "}
          <SourceLink id={veniceTides}>(Comune di Venezia 2024, tabulka 4b)</SourceLink>
        </p>
        <Figure
          id="graf-bariery"
          file="bariery"
          height={430}
          alt="Dvojice bodů pro 31 dnů od října 2020 do prosince 2022, kdy moře před lagunou dosáhlo 110 až 173 cm. Ve městě zůstala hladina ve 30 dnech mezi 58 a 102 cm. Jen 8. prosince 2020, kdy bariéry nebyly zvednuté, měla 137 cm."
        >
          Prázdný modrý bod je nejvyšší hladina na moři, plný červený bod nejvyšší hladina ve městě za tentýž
          den. Čárkovaná čára označuje 110&nbsp;cm. Svislá osa začíná na 40&nbsp;cm, protože nejde o sloupce.
          Obě hodnoty jsou změřené. Data: moře{" "}
          <SourceLink id={veniceTides}>(Comune di Venezia 2024)</SourceLink>, město{" "}
          <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>.
        </Figure>
        <p>
          Z 31 dnů s vysokým mořem se voda ve městě dostala nad 110&nbsp;centimetrů jediný den, kdy bariéry
          zůstaly dole. Dne 22. listopadu 2022 mělo moře 173&nbsp;centimetrů a město 75. Srovnáváme tentýž den na
          dvou místech, rozdíl proto nemůže být náhodou v počasí. Už při 140&nbsp;centimetrech by přitom pod vodou
          byla víc než polovina chodníků.{" "}
          <SourceLink id={veniceTides}>(Comune di Venezia 2024)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Na obyčejné přílivy se bariéry nevztahují. Zvedají se teprve při předpovědi od 110&nbsp;centimetrů,
          zavírají se obvykle při hladině 60 až 80&nbsp;centimetrů a každé zavření omezí lodní dopravu. Podle
          ekonomické studie stálo jedno zavření 210 až 300&nbsp;tisíc eur, cenový rok autoři neuvádějí. Dny
          s hladinou mezi 80 a 110&nbsp;centimetry tak zůstávají. Právě proto jich bylo v roce 2023 tolik,
          i když MOSE fungovalo.{" "}
          <SourceLink id={ferrarin}>(Ferrarin a kol. 2024)</SourceLink>{" "}
          <SourceLink id={giupponi}>(Giupponi a kol. 2024)</SourceLink>
        </p>

        <h3 id="klapky">Klapky, čerpadla a zvýšené domy</h3>
        <p>
          Většina měst volí levnější zásahy. Do ústí kanalizace dávají klapku, která pustí dešťovou vodu ven
          a moře dovnitř ne, přidávají čerpadla nebo zvedají silnice. Klapka pomáhá jen tehdy, když těsní.
          V Carolina Beach její funkci zhoršovaly usazené organismy a naplaveniny a voda pronikala do ulic
          dál. Měření, které by u některé ulice porovnalo počet zaplavených hodin před takovou úpravou a po ní,
          jsme nenašli.{" "}
          <SourceLink id={thelen}>(Thelen a kol. 2024)</SourceLink>
        </p>
        <p>
          Kde se potkává příliv s přívalovým deštěm, pomáhá spojit víc opatření. Pro Ho Či Minovo Město ve
          Vietnamu vychází, že zadržování deště a úpravy domů by snížily počet zasažených domácností asi o 56&nbsp;%.
          Průměrnou roční škodu by přitom zmenšily jen o 16&nbsp;%. Jde o výpočet a hlavní příčinou tamních
          drobných záplav je déšť, pro čistě přílivové záplavy proto čísla neplatí.{" "}
          <SourceLink id={scheiber}>(Scheiber a kol. 2024)</SourceLink>
        </p>
        <p>
          Zvednutí domu chrání jen jeho vlastníka a na klesající zemi nevydrží. V Semarangu ho lidé
          opakují po pěti až deseti letech. Ulice kolem domu zatím zůstává pod vodou. Ochrana jednotlivých
          domů tedy zmenší škodu uvnitř, zatímco cesta do školy, práce nebo k lékaři
          zůstává stejně nejistá.{" "}
          <SourceLink id={bott}>(Bott a kol. 2021)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj za sto let</h2>
        <p>
          Nejdelší měření ukazují, že častý vysoký příliv je nová zkušenost. Počítali jsme dny, kdy
          hladina přesáhla po celou dobu stejnou výšku. V Charlestonu v Jižní Karolíně jde o úřední práh menších
          záplav, asi 38&nbsp;centimetrů nad obvyklým denním přílivem. V Sydney jsme zvolili
          výšku 2,05&nbsp;metru na stupnici vodočtu. Úřední práh to není, na porovnání desetiletí ale
          postačí.{" "}
          <SourceLink id={nws}>(National Weather Service)</SourceLink>{" "}
          <SourceLink id={review}>(Xu a kol. 2025, práh v Charlestonu)</SourceLink>
        </p>
        <Figure
          id="graf-vyvoj"
          file="vyvoj"
          height={450}
          alt="Průměrný počet dnů za rok podle desetiletí. Charleston: 0,8 ve dvacátých letech, 2 až 3 v letech čtyřicátých až šedesátých, 8,7 v osmdesátých, 18,6 v devadesátých, 35,7 v letech 2010 až 2019 a 53,2 od roku 2020. Sydney: 3,3 ve dvacátých letech, 5 až 6 od sedmdesátých do roku 2009, 9,5 v letech 2010 až 2019 a 10,0 od roku 2020."
        >
          Sloupec je průměrný počet dnů za rok v desetiletí, které začíná uvedeným rokem. Obě části mají
          vlastní svislou osu od nuly, jejich výšky proto mezi městy neporovnávejte. Prázdné sloupce patří
          desetiletí, které ještě neskončilo. Roky s velkými mezerami v měření jsou vynechané. Vše jsou měření.
          Data: <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>.
        </Figure>
        <p>
          Charleston se dostal zhruba od jednoho dne za rok k padesáti. Úřední přehled záplav v přístavu
          uvádí od roku 2020 průměrně 57 případů za rok. Naše číslo je o něco nižší, protože hodinové měření
          nejvyšší okamžik někdy mine. V Sydney je vzestup pomalejší, proti dvacátým letům asi trojnásobný.
          Samostatná studie s jiným prahem tam našla růst z 1,6 dne za rok na 7,8.{" "}
          <SourceLink id={nws}>(National Weather Service)</SourceLink>{" "}
          <SourceLink id={hague}>(Hague a kol. 2020)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Tento záznam se liší od statistik škod. Hladina se porovnává stále se stejnou výškou, takže výsledek
          neovlivní, kolik domů na pobřeží přibylo ani zda si lidé víc stěžují. Zároveň z něj
          nepoznáme, jestli se tytéž ulice nezvedly nebo nedostaly klapky. Prohloubení přístavu může změnit
          samotný příliv. Pro následky na silnicích, v obchodech a v domech stejně dlouhý srovnatelný záznam
          neexistuje.{" "}
          <SourceLink id={review}>(Xu a kol. 2025)</SourceLink>
        </p>
        <p>
          Hlavní část přírůstku vysvětluje průměrná hladina i jinde. Ze 41 amerických vodočtů, sledovaných
          od roku 1950, jí na 33 místech připadá přes 84&nbsp;% nárůstu a na zbylých osmi se počet dnů výrazně nezměnil.
          Kdyby hladina nestoupala, lišila by se obě srovnávaná období jen asi o jeden den. O jednotlivé
          záplavě dál rozhoduje příliv a počasí, o jejich přibývání průměrná hladina.{" "}
          <SourceLink id={sun}>(Sun a kol. 2023)</SourceLink>
        </p>

        <h2 id="prehled">Přehled studií a jejich rozdíly</h2>
        <p>
          Následky pro lidi jsou prozkoumané mnohem hůř než hladina. Systematický přehled prošel
          vědecké články do října 2024 a našel 194 prací o dnešních přílivových záplavách. Jen 51 z nich
          měřilo společenské nebo hospodářské následky. Ze Spojených států jich bylo 37, z Indonésie deset
          a z evropské pevniny jediná, z Itálie. Nejčastěji sledovaly dopravu, znečištění vody jen výjimečně.
          Úrazy ani psychickou zátěž nezkoumala žádná.{" "}
          <SourceLink id={review}>(Xu a kol. 2025)</SourceLink>
        </p>
        <p>
          Společný odhad autoři přehledu nespočítali. Práce používají různé prahy, jednotky i srovnávací
          období. Shodují se v tom, že následky dopadají víc na sociálně zranitelné obyvatele. Přehled pracuje i se studií
          z Annapolisu, kterou jsme rozebrali výše, a není proto jejím nezávislým potvrzením.{" "}
          <SourceLink id={review}>(Xu a kol. 2025)</SourceLink>
        </p>
        <p>
          Zdánlivý spor se týká příčiny. Mezi Virginií a New Yorkem připadá podle jedné práce na pokles země
          46 až 57&nbsp;% přírůstku záplav. Jiná přitom celosvětově připisuje většinu dnů člověku. Otázky
          se ale liší. První dělí přírůstek od padesátých let mezi jednotlivé složky hladiny. Druhá se ptá,
          kolik dnů by zmizelo, kdyby se moře vlivem člověka nezvedlo. Den, k němuž bylo potřeba obojí, by zmizel bez
          kterékoli z obou složek. Takto vypočtené podíly se proto nesčítají do sta procent.{" "}
          <SourceLink id={sun}>(Sun a kol. 2023)</SourceLink>{" "}
          <SourceLink id={gilford}>(Gilford a kol. 2026)</SourceLink>
        </p>
        <p>
          Z obou prací plyne stejná odpověď pro ulici. Rozhoduje součet moře a země, a kde
          země klesá, přichází stejný počet záplav dřív. Pokud chceme vědět, kolik z nich
          souvisí se změnou klimatu, musíme příspěvek země oddělit.
        </p>

        <h2 id="podil-oteplovani">Podíl člověka</h2>
        <p>
          Člověk zvedá hladinu hlavně oteplováním. Teplejší moře zabírá větší objem a z tajících ledovců
          a ledovcových příkrovů do něj přitéká voda. Badatelé spočítali, jak by se hladina od roku 1900
          vyvíjela bez lidského vlivu na teplotu, a výsledek rozdělili na jednotlivé vodočty. V letech 2009 až
          2018 vychází vzestup způsobený člověkem na 10&nbsp;centimetrů v Benátkách, 12 v Charlestonu a 14
          v Sydney.{" "}
          <SourceLink id={gilford}>(Gilford a kol. 2026)</SourceLink>{" "}
          <SourceLink id={humanRise}>(Gilford a Lin 2025, data)</SourceLink>
        </p>
        <p>
          Tyto centimetry jsme od naměřených hladin odečetli a znovu spočítali dny. Pokles země i počasí
          zůstaly stejné. V grafu je pro každé město skutečný počet a pod ním čárkovaně odhad pro moře bez
          lidského příspěvku.
        </p>
        <Figure
          id="graf-podil"
          file="podil"
          height={350}
          alt="Průměrný počet dnů za rok v letech 2009 až 2018. Benátky 97 dnů, bez vzestupu způsobeného člověkem 42, rozpětí 32 až 57. Charleston 31 a 10, rozpětí 6 až 17. Sydney 10 a 1,5, rozpětí 0,4 až 3,2."
        >
          Plný sloupec je měření, čárkovaný náš odhad. Vodorovná úsečka ukazuje pravděpodobné rozpětí, tedy
          prostředních 66&nbsp;% výsledků podle nejistoty vzestupu hladiny. Benátky mají práh 80&nbsp;cm,
          Charleston úřední práh menších záplav, Sydney 2,05&nbsp;m. Města mezi sebou neporovnávejte, protože
          jejich prahy leží jinak vysoko. Data: <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>{" "}
          <SourceLink id={humanRise}>(Gilford a Lin 2025)</SourceLink>.
        </Figure>
        <p>
          V Benátkách by bez lidského vlivu vyšlo 42 dnů místo 97, s rozpětím 32 až 57. V Charlestonu a Sydney
          je rozdíl poměrně ještě větší. Pro 279 vodočtů po celém světě vychází, že na člověka připadá
          58&nbsp;% dnů s neobvykle vysokou hladinou z let 2000 až 2018, s rozpětím 44 až 65&nbsp;%.
          Od sedmdesátých let se počet takto připsaných dnů skoro ztrojnásobil.{" "}
          <SourceLink id={gilford}>(Gilford a kol. 2026)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Náš výpočet přebírá odhad vzestupu z téže práce, a není proto jejím nezávislým potvrzením. Jinou
          cestou došli ke stejnému závěru vědci v Sydney. Z případů menších záplav z let 1970 až 2015 přičítají
          přes 80&nbsp;% vzestupu světové hladiny, za kterým stojí hlavně člověk. Jejich práce používá stejný vodočet jako my, ale jiný práh
          a jiný postup.{" "}
          <SourceLink id={hague}>(Hague a kol. 2020)</SourceLink>
        </p>
        <p>
          Doložená cesta končí u počtu dnů s vysokou hladinou. Kolik minut zdržení, ztracených tržeb nebo
          znečištěné vody připadá na člověka, žádná z použitých prací nevyčíslila. Podíl dnů na ně nejde
          jednoduše přenést, protože následek závisí i na hloubce vody, denní době a tom, zda ulici
          někdo upravil. K výpočtu by bylo potřeba spojit měření v ulici s hladinou bez lidského vlivu.
          Příčiny vzestupu podrobně rozebírá článek{" "}
          <Link className="text-link" href="/pozorovani/gmsl/#pobrezni-mereni">Hladina oceánu</Link>.
        </p>

        <h2 id="vyhled">Výhled do roku 2100</h2>
        <p>
          Záplav při přílivu bude přibývat i při nízkých emisích, protože moře na oteplení reaguje
          pomalu. Pro Benátky jsme spojili otevřený výhled hladiny s přílivy a počasím let 1986 až
          2005. Scénář nízkých emisí (RCP2.6) počítá v roce 2100 se vzestupem o 47&nbsp;centimetrů, scénář
          velmi vysokých emisí (RCP8.5) s 81&nbsp;centimetry. Obojí se měří proti průměru let 1986 až 2005
          a zahrnuje pokles země o milimetr za rok.{" "}
          <SourceLink id={zanchettin}>(Zanchettin a kol. 2021)</SourceLink>{" "}
          <SourceLink id={veniceData}>(data výhledu)</SourceLink>{" "}
          Vzestup světové hladiny při různých emisích rozebírá projekce{" "}
          <Link className="text-link" href="/projekce/vzestup-hladiny/">O kolik může hladina moře stoupnout do roku 2150?</Link>
        </p>
        <p>
          Graf má dvě části. Horní ukazuje dny, kdy by moře dosáhlo výšky zaplavující náměstí svatého Marka.
          Spodní patří výšce, při které se dnes zvedají bariéry. Čárkovaná čára v každé z nich je výchozí stav.
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={400}
          alt="Dny za rok s hladinou aspoň 80 cm: 50 v letech 1986 až 2005, v roce 2050 256 při nízkých a 290 při velmi vysokých emisích, v roce 2100 351 a 365. Dny s hladinou aspoň 110 cm: 3 v letech 1986 až 2005, v roce 2050 31 a 50, v roce 2100 168 s rozpětím 55 až 307 a 358 s rozpětím 279 až 365."
        >
          Vodorovná osa je počet dnů za rok. Čárkovaná čára je měření z let 1986–2005. Prázdné body jsou náš
          výpočet pro střední výhled hladiny a úsečky pro jeho pravděpodobné rozpětí. Modře jsou nízké emise,
          červeně velmi vysoké. Výpočet nepočítá s bariérami ani se změnou bouří. Data:{" "}
          <SourceLink id={gesla}>(GESLA 4.1)</SourceLink>{" "}<SourceLink id={veniceData}>(Zanchettin a kol. 2021)</SourceLink>.
        </Figure>
        <p>
          Kolem poloviny století by hladina bez zásahu zaplavovala nejnižší místa Benátek po většinu dnů v roce,
          a to v obou scénářích. Na emisích záleží hlavně ve druhé polovině století a u vážnějších záplav. Hladina od
          110&nbsp;centimetrů by v roce 2100 přišla při nízkých emisích ve 168 dnech, s rozpětím 55 až 307. Při
          velmi vysokých by to bylo 358 dnů.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Stejný postup jsme zkusili na minulosti. Pro roky 2014 až 2023 dává 110 dnů od
          80&nbsp;centimetrů, zatímco změřeno jich bylo 94. Skutečné desetiletí mělo klidnější počasí než roky,
          ze kterých výpočet vychází. Podobnou odchylku je rozumné čekat i u výhledu.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Bariéry tento výhled změní jen na čas. Při hladině o 50&nbsp;centimetrů vyšší než na začátku století by zůstaly
          zavřené asi dva měsíce v roce, při 75&nbsp;centimetrech šest měsíců. Dlouhé uzavření brzdí
          výměnu vody v laguně i provoz přístavu. Autoři proto počítají s tím, že při vzestupu o 75 až
          175&nbsp;centimetrů bude město potřebovat zcela jiné řešení.{" "}
          <SourceLink id={pathways}>(Lionello a kol. 2026)</SourceLink>
        </p>
        <p>
          Jinde se očekává podobný vývoj. V Sydney by menší záplavy při středních i vysokých emisích přicházely
          do roku 2050 každý týden a při vysokých do roku 2100 denně. Zdržení amerických řidičů by v roce 2060
          dosáhlo 183&nbsp;minut za rok, pokud moře do roku 2100 stoupne o 0,3&nbsp;metru, a 643&nbsp;minut při
          2,5&nbsp;metru. Druhá hodnota patří krajnímu případu. Výpočet nepočítá s tím, že by obce silnice
          zvedly.{" "}
          <SourceLink id={hague}>(Hague a kol. 2020)</SourceLink>{" "}
          <SourceLink id={hauer}>(Hauer a kol. 2023)</SourceLink>
        </p>
        <p>
          Přírůstek nebude rovnoměrný. Výška přílivů se mění v cyklu 18,6&nbsp;roku podle dráhy Měsíce.
          V jeho klidné polovině může vzestup moře na čas zakrýt, ve druhé ho zesílí. Na Havaji a na části
          pobřeží Kalifornie a Floridy proto vychází prudký nárůst po polovině třicátých let.
          Pro floridské město St.&nbsp;Petersburg to při vzestupu světového moře asi o metr do konce století znamená 80 dnů za rok místo 13 během jediného desetiletí.{" "}
          <SourceLink id={thompson}>(Thompson a kol. 2021)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Nejspolehlivější částí odpovědi je počet dnů nad stálou výškou, protože se opírá o přímé měření
          hladiny. Slabší je krok od vodočtu k ulici. Tam, kde čidla stála přímo na silnici, se
          odhad z vodočtu mýlil oběma směry. Podíl člověka má široké rozpětí a u následků vyčíslený není.
          Peněžní a dopravní škody jsou změřené v několika amerických obcích a na evropská města je přenést neumíme.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Měření v Benátkách</h3>
          <p>
            Pracujeme s hodinovými hodnotami. Nejvyšší okamžik mezi dvěma celými hodinami v nich chybí, takže
            počet dnů je spíš o něco nižší než skutečný. Stejně se to týká všech let, na srovnání období má
            proto malý vliv. Od října 2020 snižují hladinu ve městě ve vybraných dnech bariéry. Část dnů od 80&nbsp;centimetrů tím mohla zmizet, bez bariér by tedy přírůstek byl spíš větší.
          </p>
          <h3>Výpočet s neměnnou hladinou</h3>
          <p>
            Roční průměr hladiny obsahuje i vliv počasí daného roku. Deštivý a větrný rok má průměr vyšší. Když
            ho odečteme, odstraníme s trvalým vzestupem i část tohoto kolísání. V průměru deseti let se většina
            kolísání vyruší, u jednotlivých roků výsledek nepoužíváme.
          </p>
          <h3>Srovnání osmi vodočtů</h3>
          <p>
            Výška dosažená v pěti dnech za rok nemusí odpovídat žádné skutečné ulici. Města si navíc nábřeží
            stavěla podle místního moře. Srovnání proto říká, jak rychle dnů přibývá od stejného začátku.
            Neříká, které město je zaplavované víc. Příspěvek vln a deště v něm chybí.
          </p>
          <h3>Čidla na silnicích</h3>
          <p>
            Pět čidel stojí v místech, o kterých se vědělo, že je voda zaplavuje. Nejde o průměr pobřeží.
            Tři roky měření nestačí k určení trendu. V obci Sea Level bylo v prvním roce skoro dvakrát víc
            dnů než v dalších dvou, což ukazuje velikost běžného kolísání. Část záplav při výpadku
            čidla určili autoři podle snímků z kamery.
          </p>
          <h3>Vliv člověka</h3>
          <p>
            Vzestup bez člověka nelze změřit, odhaduje se modelem, který spojuje teplotu a hladinu. Místní rozdíly
            způsobené mořskými proudy zachycuje jen přibližně. Uvedené rozpětí zahrnuje nejistotu vzestupu.
            Nezahrnuje možnou změnu bouří ani přílivu. V našem přepočtu necháváme pokles země beze změny,
            i když ho v Benátkách zčásti způsobili lidé čerpáním vody. Odhad vlivu člověka se tedy týká jen moře.
          </p>
          <h3>Výhled</h3>
          <p>
            Výhled přičítá budoucí hladinu ke starým přílivům a předpokládá stejné bouře. Rozpětí odpovídá
            nejistotě hladiny v daném scénáři, nikoli nejistotě budoucích emisí. Velmi rychlý rozpad ledovcových
            příkrovů v něm není. Autoři pro takový případ, který považují za málo pravděpodobný, uvádějí
            v Benátkách kolem 180&nbsp;centimetrů. Tam, kde voda přijde téměř každý den, přestává být počet dnů
            užitečný a důležitější je její hloubka a trvání.{" "}
            <SourceLink id={zanchettin}>(Zanchettin a kol. 2021)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Příliv zaplavuje nejnižší místa Benátek mnohem častěji než dřív. Hladina od 80&nbsp;centimetrů,
            při níž začíná stát voda na náměstí svatého Marka, přicházela v letech 1983 až 1992 v 39 dnech za rok
            a v letech 2014 až 2023 v 94. Silnějšími bouřemi se to vysvětlit nedá. Se stejným počasím a neměnnou
            průměrnou hladinou by dnů nepřibylo.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={lionello}>(Lionello a kol. 2021)</SourceLink>
          </p>
          <p>
            Totéž ukazují dlouhá měření v Charlestonu, v Sydney i na dalších pobřežích. Voda se do ulic
            často dostává dešťovou kanalizací, stojí v nich typicky jednu až čtyři hodiny a s odlivem zmizí. O počtu
            dnů rozhoduje výška nejnižšího místa nad obvyklým přílivem. Na Majuru
            nebo v Sydney přidá stejný vzestup moře několikrát víc dnů než v Cuxhavenu, kde nejvyšší vodu
            přinášejí bouře. V Semarangu za většinu záplav může klesající země.{" "}
            <SourceLink id={roads}>(Anarde a kol. 2026)</SourceLink>{" "}
            <SourceLink id={bott}>(Bott a kol. 2021)</SourceLink>
          </p>
          <p>
            Jednotlivá záplava způsobí obvykle malou škodu. Opakováním se z ní stává zdržení,
            ztráta zákazníků, nižší cena domů a kontakt se znečištěnou vodou. Nejtíž ji nesou lidé, kteří si
            zvednutí domu nemohou dovolit. Benátské bariéry udržely město pod 110&nbsp;centimetry ve všech
            sledovaných dnech, kdy se zvedly, na nižší přílivy se však nepoužívají. U klapek a čerpadel změřený
            účinek chybí.{" "}
            <SourceLink id={annapolis}>(Hino a kol. 2019)</SourceLink>{" "}
            <SourceLink id={veniceTides}>(Comune di Venezia 2024)</SourceLink>
          </p>
          <p>
            Bez vzestupu moře způsobeného člověkem by Benátky v letech 2009 až 2018 měly 42 takových dnů
            v roce místo 97, s rozpětím 32 až 57. Kolem roku 2050 by hladina bez zásahu dosahovala této
            výšky po většinu roku i při nízkých emisích. Česka se tento důsledek přímo netýká. Otevřené
            zůstává, kolik škod v ulicích připadá na člověka. Chybějí k tomu dlouhá měření přímo na silnicích,
            zejména v Evropě.{" "}
            <SourceLink id={gilford}>(Gilford a kol. 2026)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
