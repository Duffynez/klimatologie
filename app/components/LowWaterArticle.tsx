import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/nizka-voda-a-ricni-plavba";
const authority = "WEB_SPS_Zprava_2018";
const freight = "DATA_Eurostat_Vodni_Naklad_Ctvrtletni";
const hydrology = "DATA_CHMU_Prutoky_Historicka";
const simulation = "DOI_10_5281_zenodo_22124878";
const shipCapacity = "DOI_10_18757_ejtir_2020_20_3_3981";
const tripsRhine = "DOI_10_1016_j_crm_2023_100578";
const kiel = "DOC_Ademmer_2023_KWP_2155";
const firms = "DOC_Meuchelbock_2024_Low_Water";
const elbeCommission = "DOC_MKOL_2025_Nizke_Prutoky";
const kliwas = "DOI_10_5675_Kliwas_43_2014";
const rhineCommission = "DOC_MKOR_2024_Zprava_297";
const mississippi = "DOI_10_1088_2752_5295_acd8e3";
const usda = "WEB_USDA_Mississippi_Souhrn";
const amazon = "DOI_10_1038_s43247_024_01530_4";
const review = "DOI_10_59490_imdc_2024_826";
const attribution = "DOI_10_25560_131401";
const ownData = "DATA_Dusledky_Nizka_Voda_2026";

function Figure({ id, file, height, alt, ownCalculation = false, children }: {
  id: string;
  file: string;
  height: number;
  alt: string;
  ownCalculation?: boolean;
  children: ReactNode;
}) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children}{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data s původem hodnot (JSON)</a>
        {ownCalculation && (
          <>
            {" · "}<a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout vlastní výpočty (JSON)</a>
            {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtů (Python)</a>
          </>
        )}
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
            <a href="#labe-2018">Labe v roce 2018</a>
            <ul>
              <li><a href="#pocasi-a-prutok">Sucho a průtok</a></li>
              <li><a href="#zastavena-plavba">Zastavená plavba</a></li>
              <li><a href="#vypocet">Výpočet z denních měření</a></li>
            </ul>
          </li>
          <li>
            <a href="#labe-od-1888">Nízká voda na Labi od roku 1888</a>
            <ul>
              <li><a href="#rok-2026">Rok 2026</a></li>
            </ul>
          </li>
          <li>
            <a href="#cesta">Od sucha k méně naložené lodi</a>
            <ul>
              <li><a href="#voda-v-rece">Voda v řece</a></li>
              <li><a href="#hloubka-a-ponor">Hloubka a ponor</a></li>
            </ul>
          </li>
          <li>
            <a href="#dopady">Koho nízká voda zasáhne</a>
            <ul>
              <li><a href="#velikost-lodi">Velké a malé lodě</a></li>
              <li><a href="#podniky">Podniky závislé na řece</a></li>
              <li><a href="#lide">Cestující a obce u řeky</a></li>
            </ul>
          </li>
          <li>
            <a href="#evropa-a-svet">Evropa a svět</a>
            <ul>
              <li><a href="#ryn">Rýn</a></li>
              <li><a href="#dunaj">Dunaj</a></li>
              <li><a href="#mississippi">Mississippi</a></li>
              <li><a href="#tropy">Amazonie a Panamský průplav</a></li>
              <li><a href="#srovnani">Srovnání případů</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Co omezení zmenšuje</a>
            <ul>
              <li><a href="#prehrady">Voda z přehrad</a></li>
              <li><a href="#jezy">Jezy a úpravy koryta</a></li>
              <li><a href="#melke-lode">Lodě s malým ponorem</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Úbytek nákladu a jeho příčiny</a></li>
          <li><a href="#prehledove-studie">Přehledové studie</a></li>
          <li>
            <a href="#podil-oteplovani">Podíl oteplování</a>
            <ul>
              <li><a href="#prutok-2018-2026">Průtok v letech 2018–2026</a></li>
              <li><a href="#konec-retezce">Chybějící krok k nákladu</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyhled">Výhled do konce století</a>
            <ul>
              <li><a href="#vyhled-labe">Labe</a></li>
              <li><a href="#vyhled-ryn">Rýn</a></li>
              <li><a href="#teplejsi-svet">Rok 2026 v teplejším světě</a></li>
            </ul>
          </li>
          <li><a href="#nejistoty">Nejistoty</a></li>
          <li><a href="#shrnuti">Shrnutí</a></li>
        </ul>
      </nav>
    </details>
  );
}

function CaseTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="srovnani-podklad">
          <caption>Nízká voda a říční doprava v šesti případech</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Co se počítá jako nízká voda</th>
              <th scope="col">Následek</th>
              <th scope="col">S čím se srovnává</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Zdroj</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Labe, Česko, 1997–2006</th>
              <td>průtok v Děčíně nejvýš 125 m³/s déle než 45 dnů ve čtvrtletí</td>
              <td>mezinárodní náklad</td>
              <td>čtvrtletí s nejvýš 10 takovými dny</td>
              <td>−61&nbsp;% (jednotlivá čtvrtletí 40 až 229 tisíc tun proti průměru 261)</td>
              <td><SourceLink id={ownData}>vlastní výpočet</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Rýn, 2010–2020</th>
              <td>nejnižší průtoky v Lobithu, 10&nbsp;% dnů pod 1 155 m³/s</td>
              <td>náklad na jednu plavbu</td>
              <td>nejčastější průtok</td>
              <td>asi −60&nbsp;%, rozpětí autoři neuvádějí</td>
              <td><SourceLink id={tripsRhine}>Vinke a kol. 2024</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Německo, 1991–2019</th>
              <td>hladina v Kaubu pod 78 cm po celých 30 dnů v měsíci</td>
              <td>náklad na vodních cestách a průmyslová výroba</td>
              <td>stejný měsíc bez nízké vody</td>
              <td>náklad asi −25&nbsp;%, výroba asi −1&nbsp;%</td>
              <td><SourceLink id={kiel}>Ademmer a kol. 2023</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Dunaj, Rakousko, srpen 2026</th>
              <td>jednotná mez není uvedena</td>
              <td>přepravený náklad</td>
              <td>srpen 2025</td>
              <td>−74&nbsp;%, jediná hodnota z výkazů</td>
              <td><SourceLink id="WEB_ORF_Dunaj_2026">Statistik Austria podle ORF</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Mississippi, září a říjen 2022</th>
              <td>nejnižší stav v Memphisu, −3,29 m proti nule vodočtu</td>
              <td>vyložené čluny v New Orleansu</td>
              <td>průměr předchozích let</td>
              <td>asi −30&nbsp;%, rozpětí souhrn neuvádí</td>
              <td><SourceLink id={usda}>USDA</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Amazonie, sucha 2005, 2010 a 2016</th>
              <td>nejnižších 20&nbsp;% dlouhodobých stavů</td>
              <td>délka nízké vody</td>
              <td>dlouhodobý medián</td>
              <td>asi o 37 dnů déle</td>
              <td><SourceLink id={amazon}>Santos de Lima a kol. 2024</SourceLink></td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Každý řádek měří jiný následek, proto se procenta nedají řadit podle velikosti. Jen první tři řádky
        vycházejí z mnoha různě suchých období. Zbylé popisují jednotlivé události. Tabulku sestavila Klimatologie.eu.
      </figcaption>
    </figure>
  );
}

export function LowWaterArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          V roce 2018 ležela hladina Labe v Ústí nad Labem 226 dnů na 160 centimetrech nebo níž. Při tak
          malé vodě přestávají provozovatelé velkých lodí jezdit, protože se jim to nevyplatí. Od července do
          prosince pak statistika mezinárodní přepravy po českém Labi ukazuje nulu, tedy méně než tisíc
          tun. Ve druhém pololetí roku 2010, kdy vody bylo dost, to bylo 250 tisíc tun.{" "}
          <SourceLink id={authority}>(Státní plavební správa 2018, s. 10)</SourceLink>{" "}
          <SourceLink id={freight}>(Eurostat)</SourceLink>
        </p>
        <p>
          Nízká voda omezuje lodě hlavně na úsecích, kde řeka teče volně a hladinu nedrží jezy. Naloží
          méně, a proto jezdí častěji, nebo zůstanou stát. O velikosti ztráty rozhoduje hloubka v nejmělčím místě trasy
          a to, jak hluboko se loď ponoří. Podobné následky mají sucha na Rýně, Dunaji i Mississippi.
          Oteplování k nim přispívá, protože zvyšuje výpar. Podle simulací zmenšilo průtok
          Labe v Děčíně od června do listopadu 2018 asi o 4&nbsp;%, průtok Rýna v Lobithu od dubna do července 2026
          asi o 27&nbsp;%. Kolik nákladu kvůli tomu
          chybělo, zatím žádná práce, kterou jsme našli, nevyčíslila.{" "}
          <SourceLink id={simulation}>(Kettaren a kol. 2026, data)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Výklad začíná na dolním Labi, kde se dá následek sledovat den po dni a v záznamech dlouhých přes
          sto let. Pokračuje cestou od deště k lodi, porovnává české zkušenosti s jinými řekami a zkoumá, co
          pomáhá. Závěr patří podílu oteplování a výhledu.
        </p>

        <Contents />

        <h2 id="labe-2018">Labe v roce 2018</h2>
        <h3 id="pocasi-a-prutok">Sucho a průtok</h3>
        <p>
          Voda začala Labi chybět už na jaře. Od dubna do listopadu spadly v české části povodí jen dvě
          třetiny obvyklých srážek, v červenci a srpnu dokonce méně než polovina. Celý rok byl zároveň s průměrem
          9,6&nbsp;°C o 1,3 stupně teplejší než průměr let 1991 až 2020, takže víc vody odcházelo do vzduchu.{" "}
          <SourceLink id="DATA_CHMU_Srazky_Mesicni">(ČHMÚ, měsíční srážky)</SourceLink>{" "}
          <SourceLink id={ownData}>(průměr 336 stanic)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Sucho_2018">(ČHMÚ, sucho v roce 2018)</SourceLink>
        </p>
        <p>
          Řeka na to odpověděla s malým zpožděním. Průtok říká, kolik krychlových metrů vody proteče daným
          místem za sekundu. V Děčíně jich v lednu protékalo průměrně 474, v srpnu už jen 85. Pod 125 metrů
          krychlových se měsíční průměr dostal v červnu a zůstal tam až do listopadu. Tato hodnota zhruba
          odpovídá hladině 160 centimetrů v Ústí a dál v článku slouží jako mez nízké vody.{" "}
          <SourceLink id={hydrology}>(ČHMÚ, denní průtoky)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-pocasi-a-naklad"
          file="pocasi-a-naklad"
          height={530}
          ownCalculation
          alt="Tři grafy na společné ose od ledna 2017 do prosince 2019. V červenci a srpnu 2018 spadlo 40 a 45 % obvyklých srážek. Průtok v Děčíně klesl ze 474 m³/s v lednu 2018 pod 125 od června do listopadu. Mezinárodní náklad byl 55 a 20 tisíc tun v prvních dvou čtvrtletích 2018 a nula ve třetím i čtvrtém. V prvním čtvrtletí 2019 stoupl na 79 tisíc."
        >
          Společná osa ukazuje měsíce. Nahoře jsou srážky v procentech průměru stejného měsíce v letech
          1991–2020, hnědě měsíce pod 75&nbsp;%. Uprostřed je průměrný měsíční průtok, dole náklad za čtvrtletí.
          Všechny hodnoty vycházejí z měření a výkazů. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={hydrology}>(ČHMÚ)</SourceLink>{" "}
          <SourceLink id={freight}>(Eurostat)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Lodě se přestaly objevovat ve stejném čtvrtletí, kdy voda klesla nejníž. Vrátily se až na začátku roku 2019,
          když se průtok po zimních deštích zvedl. Podobná pauza je vidět v létě 2017 a 2019. Dolní
          panel zároveň ukazuje, že i při dostatku vody šlo jen o desítky tisíc tun. O tom, proč je nákladu
          tak málo, pojednává oddíl{" "}
          <a href="#vyvoj">Úbytek nákladu a jeho příčiny</a>.
        </p>

        <h3 id="zastavena-plavba">Zastavená plavba</h3>
        <p>
          Plavbu nezastavil úřad. Na úseku mezi Ústím a státní hranicí platí úřední zákaz při vysoké vodě,
          kdežto při nízké se rozhoduje provozovatel podle toho, jestli se cesta vyplatí. Státní plavební správa
          ve své zprávě píše, že při 160 centimetrech provozovatelé velkých plavidel dopravu
          sami ukončují. Takových dnů napočítala 226, tedy 62&nbsp;% roku.
          Na plný náklad stačila voda pouhých 35 dnů, všechny na začátku roku.{" "}
          <SourceLink id={authority}>(Státní plavební správa 2018, s. 10 a 21)</SourceLink>
        </p>
        <p>
          Zpráva popisuje i to, co po odchodu lodí zbylo. Provoz plavidel s vlastním motorem byl na tomto
          úseku téměř nulový. Zahraniční hotelové lodě sem nemohly vůbec a rušily se i některé výletní plavby
          z Děčína do Hřenska a Drážďan, přestože na nich jezdily lodě s menším ponorem. Na hladině
          převládla malá plavidla bez motoru, hlavně z půjčoven.{" "}
          <SourceLink id={authority}>(Státní plavební správa 2018, s. 26–27)</SourceLink>
        </p>
        <p>
          Údaj o nákladu pochází z evropské statistiky, do které státy hlásí zboží na všech lodích bez ohledu
          na vlajku. Mezinárodní přeprava zahrnuje vývoz, dovoz i průjezd. Nákladní lodě se z Česka do zahraničí dostanou jen po Labi, takže číslo popisuje právě úsek pod Ústím. Hodnoty jsou v celých tisících
          tun, a proto nula neznamená, že neprojela ani jedna loď.{" "}
          <SourceLink id={freight}>(Eurostat)</SourceLink>
        </p>

        <h3 id="vypocet">Výpočet z denních měření</h3>
        <p>
          Počet dnů s nízkou vodou si může čtenář spočítat sám. Hydrometeorologický ústav zveřejňuje průměrnou
          hladinu v Ústí pro každý den, stačí otevřít soubor za rok 2018 a sečíst řádky s hodnotou nejvýš
          160 centimetrů. Nám jich vyšlo 213, tedy o třináct méně než plavební správě. Podobný rozdíl vychází i v jiných letech. Správa nejspíš použila jiný údaj než denní průměr, ve zprávě to ale neuvádí.{" "}
          <SourceLink id={hydrology}>(ČHMÚ, denní stavy)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Hladina na vodočtu není hloubka řeky. Vodočet je lať s nulou v pevně zvolené výšce, a ta
          nemusí ležet na dně. Údaj 160 centimetrů proto neznamená, že by loď měla pod sebou 1,6 metru vody. Říká jen, jak vysoko
          voda sahá proti stejnému místu v jiných dnech. Ze stejného důvodu může vodočet ukázat i záporné číslo, a řeka přitom teče dál.
        </p>

        <h2 id="labe-od-1888">Nízká voda na Labi od roku 1888</h2>
        <p>
          Rok 2018 měl do té doby nejvíc dnů s nízkou vodou od začátku děčínského měření. Průtok tam klesl na
          125 metrů krychlových nebo níž ve 199 dnech. Těsně za ním skončily roky 1947 a 1934. Dlouhá nízká voda tedy na Labi není nová. Měnilo se hlavně to, jak často přicházela. Graf počítá dny pod stejnou
          mezí v každém roce od roku 1888.{" "}
          <SourceLink id={hydrology}>(ČHMÚ, denní průtoky)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-vyvoj"
          file="vyvoj"
          height={340}
          ownCalculation
          alt="Sloupce pro roky 1888 až 2026. V průměru připadlo na rok 81 dnů s nízkou vodou v letech 1888–1953, 30 v letech 1954–1990, 37 v letech 1991–2014 a 106 v letech 2015–2026. Rok 2018 má 199 dnů, rok 2026 do 24. prosince 252."
        >
          Svislá osa udává počet dnů v roce s průtokem v Děčíně nejvýš 125 m³/s. Silné čáry jsou průměry
          čtyř období, která jsme zvolili podle výstavby přehrad a posledních suchých let. Rok 2026 vychází z neověřených
          provozních údajů a chybí mu poslední týden. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={hydrology}>(ČHMÚ)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Kolem poloviny 20. století dnů s nízkou vodou výrazně ubylo. V té době vznikly na Vltavě a dalších přítocích velké přehrady. Jejich objem v povodí Labe stoupl
          od roku 1921 z 220 milionů na více než 4 miliardy metrů krychlových. V suchu vodu vypouštějí, takže
          nejnižší průtoky zvedají.
          Od roku 2015 se přesto nízká voda vrátila s větší silou než na začátku minulého století.{" "}
          <SourceLink id="DOI_10_5675_HyWa_2022_5_1">(Schwandt a kol. 2022)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Dobu před přehradami a po nich proto nelze srovnávat, jako by se změnilo jen počasí. Dnešní
          nízká voda nastává navzdory zásobám, které dříve neexistovaly. Mezinárodní komise pro ochranu Labe
          dopočítala, jak by vypadal rok 2018 bez nádrží. Třicet nejsušších dnů za sebou by v Děčíně přineslo jen asi
          41 metrů krychlových za sekundu místo naměřených 84. Byla by to nejnižší hodnota od roku 1888.{" "}
          <SourceLink id={elbeCommission}>(MKOL 2025, s. 23)</SourceLink>
        </p>

        <h3 id="rok-2026">Rok 2026</h3>
        <p>
          Rok 2026 dosavadní rekord překonal s velkým náskokem. Do 24. prosince klesl průtok v Děčíně pod
          naši mez ve 252 dnech a v Ústí ležela hladina nejvýš na 160 centimetrech 257 dnů. Průměrný průtok za celé toto období byl 126 metrů
          krychlových za sekundu, nejméně ze všech let měření. Řeka tedy
          tekla po většinu roku na úrovni, při které velké lodě stojí.{" "}
          <SourceLink id="DATA_CHMU_Hydrologie_Provozni">(ČHMÚ, provozní údaje)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Jaká škoda z toho vznikla v Česku, zatím určit nejde. Eurostat měl v prosinci 2026 pro česká data
          jen první čtvrtletí se dvěma tisíci tun mezinárodního nákladu. Pokles by navíc navazoval na rok
          2025, kdy po Labi přes hranici prošlo za celý rok pět tisíc tun. Rekordní sucho tak zasáhlo
          dopravu, která už skoro zmizela.{" "}
          <SourceLink id={freight}>(Eurostat)</SourceLink>
        </p>

        <h2 id="cesta">Od sucha k méně naložené lodi</h2>
        <p>
          Mezi nedostatkem deště a prázdnou lodí leží několik kroků. Na každém z nich se následek může
          zmenšit nebo zvětšit. Schéma je řadí za sebou a vpravo uvádí, co dokáže řetězec zmírnit.
        </p>
        <Figure
          id="graf-cesta"
          file="cesta"
          height={500}
          alt="Schéma šesti kroků: málo deště a teplý vzduch, méně vody v řece, pokles hladiny, menší náklad na loď, víc jízd nebo zastavení, zdržený nebo dražší náklad. Vpravo tři místa ochrany: přehrady přidají vodu, jezy podrží hladinu a lodě s malým ponorem unesou víc."
        >
          Šipky vedou od příčiny k následku. Čárkovaná spojení ukazují, kde lze omezení zmenšit. Schéma
          sestavila Klimatologie.eu, licence CC BY 4.0.
        </Figure>

        <h3 id="voda-v-rece">Voda v řece</h3>
        <p>
          Řeka v suchu žije z toho, co se do krajiny uložilo dřív. Když dlouho neprší, přitéká do ní hlavně
          podzemní voda a voda vypouštěná z přehrad. Teplý vzduch tuto zásobu ztenčuje, protože půda a rostliny
          vracejí víc vody do ovzduší. V Německu se letní nejnižší průtoky v letech 1970 až 2019 průkazně
          zmenšily ve 31&nbsp;% z 363 zkoumaných povodí. V sušší východní části země připadala na rostoucí výpar
          asi třetina jejich dlouhodobého vývoje.{" "}
          <SourceLink id="DOI_10_5194_hess_29_4473_2025">(Bruno a kol. 2025)</SourceLink>{" "}
          Proč může za rok spadnout méně vody, i když jednotlivé lijáky sílí, vysvětluje{" "}
          <Link href="/mechanismy/termodynamika-a-dynamika-srazek/#oblasti-a-obdobi">článek o mechanismech srážek</Link>.
        </p>
        <p>
          Druhou složkou je sníh. Zima s malou zásobou sněhu pošle do řek méně vody hlavně na jaře. Jak se zásoba
          vody ve sněhu v povodích odhaduje, popisuje{" "}
          <Link href="/pozorovani/snehova-pokryvka-a-permafrost/#zasoba-v-povodich">článek o sněhové pokrývce</Link>. Jak silně
          to české horské řeky pocítí ještě v létě, zkoumá článek{" "}
          <Link href="/dusledky/snih-a-letni-prutoky/">Zimní sníh a letní průtoky řek</Link>. Podzemní vodě se věnuje článek{" "}
          <Link href="/dusledky/sucho-a-voda-ve-studnich/">Sucho a voda ve studních</Link>.
          Na Rýně podobně působí alpské ledovce. V horkém létě tají a řeku přikrmují, jenže tato pomoc slábne
          s tím, jak ledovce mizí.{" "}
          <SourceLink id="DOI_10_1029_2022EF003408">(van Tiel a kol. 2023)</SourceLink>
        </p>

        <h3 id="hloubka-a-ponor">Hloubka a ponor</h3>
        <p>
          Ponor je vzdálenost od hladiny k nejnižšímu bodu lodi. S každou naloženou tunou se zvětšuje. Pod
          dnem přitom musí zbýt rezerva, jinak loď narazí nebo ztratí ovladatelnost. O tom, kolik smí
          naložit, proto rozhoduje jediné nejmělčí místo na celé cestě. Hluboká voda v přístavu nepomůže,
          když je o padesát kilometrů dál brod.
        </p>
        <p>
          Kde leží mez výdělečné plavby, se liší podle řeky i lodi. Podklady k plánovanému jezu v Děčíně
          uvádějí pro Labe jako hospodářské minimum ponor 1,4 metru. Ředitelství vodních cest
          uvádí, že ho dnes řeka nabízí v průměrném roce 184 dnů, tedy polovinu času. Nízká voda na
          dolním Labi tak není výjimka, která by přišla jednou za desetiletí.{" "}
          <SourceLink id="DOC_EIA_Decin_2010">(dokumentace EIA 2010)</SourceLink>{" "}
          <SourceLink id="DOC_RVC_Decin">(Ředitelství vodních cest)</SourceLink>
        </p>
        <p>
          Dopravci na malou hloubku odpovídají nejdřív častějšími jízdami. Na nizozemském Rýně se během
          sucha 2018 počet plaveb více než ztrojnásobil, a přesto se převezlo o 38&nbsp;% a později až o polovinu
          méně zboží. Další jízdy tedy ztrátu
          nedohnaly. Mělká voda navíc zvyšuje odpor lodi, takže na stejnou cestu spotřebuje víc energie.{" "}
          <SourceLink id="DOI_10_1016_j_crm_2022_100400">(Vinke a kol. 2022)</SourceLink>{" "}
          <SourceLink id={review}>(Anku a kol. 2024)</SourceLink>
        </p>

        <h2 id="dopady">Koho nízká voda zasáhne</h2>
        <h3 id="velikost-lodi">Velké a malé lodě</h3>
        <p>
          Nejvíc nákladu ztrácejí velké lodě. Nizozemští vědci sestavili z 157 lodních osvědčení výpočet,
          kolik která loď uveze při různém ponoru. Tanker běžný na Rýně přijde při nejmenším provozním ponoru
          o 88&nbsp;% nákladu. Menší lodi dlouhé 55 metrů zbude necelá třetina.{" "}
          <SourceLink id={shipCapacity}>(van Dorsser a kol. 2020, tab. 7)</SourceLink>
        </p>
        <Figure
          id="graf-lode"
          file="lode"
          height={300}
          alt="Menší loď na sypký náklad dlouhá 55 metrů uveze při plném ponoru 505 tun a při nejmenším 155, tedy 31 %. Tanker třídy V uveze 2 679 a 318 tun, tedy 12 %. Kontejnerová loď dlouhá 110 metrů uveze 2 882 a 461 tun, tedy 16 %."
        >
          Šedé pruhy ukazují náklad při plném ponoru, červené při nejmenším, se kterým loď ještě pluje. Jde
          o vypočítané hodnoty pro typické lodě, ne o záznam jednotlivých plaveb. Rozpětí tabulka neuvádí. Graf sestavila
          Klimatologie.eu podle <SourceLink id={shipCapacity}>(van Dorsser a kol. 2020, tab. 7)</SourceLink>.
        </Figure>
        <p>
          Skutečné plavby výpočet potvrzují. Za jedenáct let záznamů z nizozemského Lobithu klesl při nejmenších průtocích
          náklad na jednu plavbu průměrně o 60&nbsp;%. U lodí z Rotterdamu do Duisburgu
          to bylo asi 75&nbsp;%. Oba výsledky vznikly nezávisle, jeden z technických dokladů a druhý ze sledování
          provozu, a ukazují stejným směrem.{" "}
          <SourceLink id={tripsRhine}>(Vinke a kol. 2024, s. 6)</SourceLink>
        </p>

        <h3 id="podniky">Podniky závislé na řece</h3>
        <p>
          Nejhůř jsou na tom závody, které po vodě dostávají suroviny ve velkém. Chemický koncern BASF
          v Ludwigshafenu odhadl, že mu nízký Rýn v druhé polovině roku 2018 snížil zisk asi o 250 milionů eur.
          Jde o vlastní údaj podniku v tehdejších cenách, nezávislý přepočet k němu není k dispozici.{" "}
          <SourceLink id="WEB_BASF_2018_Dopis">(BASF 2018)</SourceLink>
        </p>
        <p>
          Zboží se přitom na koleje a silnice přesouvá jen částečně. Německé firmy, které dovážely po vodě,
          v druhém pololetí 2018 tento dovoz snížily o 12&nbsp;%. Pravděpodobnost, že stejné zboží přivezou jinak, stoupla
          asi o tři procentní body. Zčásti šlo o trvalou změnu. Dovoz po vodě zůstal nižší i v roce 2019,
          kdy už řeka tekla normálně.{" "}
          <SourceLink id={firms}>(Meuchelböck 2024)</SourceLink>
        </p>
        <p>
          Obdobný rozbor českých podniků jsme nenašli. Statistika ale naznačuje, komu nízké Labe tolik nevadí.
          Vnitrostátní náklad může zůstat na úseku s jezy nad Ústím, kde se hladina drží uměle. V suchém roce
          2018 ho lodě převezly 315 tisíc tun a v podobně suchém roce 2019 dokonce 670 tisíc. Přes hranici
          ve stejném roce prošlo 109 tisíc.{" "}
          <SourceLink id="DATA_Eurostat_Vodni_Naklad_Rocni">(Eurostat, roční data)</SourceLink>
        </p>

        <h3 id="lide">Cestující a obce u řeky</h3>
        <p>
          V Česku se nízká voda dotkla lidí hlavně přes výletní a hotelové lodě. Plavební správa zrušené
          plavby popisuje, jejich počet ani počet cestujících však neuvádí. Velikost této ztráty proto
          neznáme. Jinde na řece závisí mnohem víc než výlet.{" "}
          <SourceLink id={authority}>(Státní plavební správa 2018, s. 26)</SourceLink>
        </p>
        <p>
          V Amazonii je řeka pro mnoho obcí jedinou cestou. Vědci tam na mapách
          našli 1 850 sídel a dalších 1 359 vesnic původních obyvatel, které leží daleko od silnice a blízko
          velké řeky. Když hladina klesne, mohou v nich chybět potraviny, léky i palivo a školy se někdy na dlouho zavřou. Z novinových zpráv o suchu se jich 68&nbsp;% týkalo právě dopravy.{" "}
          <SourceLink id={amazon}>(Santos de Lima a kol. 2024)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <h3 id="ryn">Rýn</h3>
        <p>
          Rýn ukazuje, co nízká voda udělá s dopravou, na které stojí průmysl. Po německých vodních cestách
          se v roce 2018 přepravilo 198 milionů tun, o 11&nbsp;% méně než rok předtím. V první polovině roku byl pokles sotva znatelný, v listopadu dosáhl téměř 34&nbsp;%. Propad tak přišel ve stejných měsících jako na Labi.{" "}
          <SourceLink id="WEB_Destatis_2019_112">(Destatis 2019)</SourceLink>
        </p>
        <p>
          Měsíc nízké vody zpomalí i celý německý průmysl. Vědci porovnali údaje od roku 1991 do roku 2019 s hladinou v Kaubu na mělkém místě, které rozhoduje o nákladu lodí na velké části Rýna. Třicet dnů pod tamní mezí 78 centimetrů
          sníží přepravu po vodě asi o čtvrtinu a průmyslovou výrobu asi o 1&nbsp;%. Železnice ani silnice výpadek
          nenahradily. Největší byl účinek v listopadu 2018.{" "}
          <SourceLink id={kiel}>(Ademmer a kol. 2023, s. 5–10)</SourceLink>
        </p>
        <p>
          V roce 2026 klesl Rýn ještě níž. Dosavadní nejnižší stav v Kaubu byl 25 centimetrů z roku 2018. Řeka klesla pod něj 5. srpna. Na konci září ukázal vodočet dokonce 2 centimetry pod nulou. Přístavy v Bádensku-Württembersku
          přeložily od srpna do října 2,5 milionu tun, o 60&nbsp;% méně než o rok dříve. Jde o předběžná čísla
          zemského statistického úřadu, která převzal odborný tisk.{" "}
          <SourceLink id="WEB_Infranken_Ryn_2026">(dpa, 30. září 2026)</SourceLink>{" "}
          <SourceLink id="WEB_Binnenschifffahrt_Kaub_2026">(Binnenschifffahrt, 29. září 2026)</SourceLink>{" "}
          <SourceLink id="WEB_Binnenschifffahrt_BW_2026">(Binnenschifffahrt, 16. prosince 2026)</SourceLink>
        </p>

        <h3 id="dunaj">Dunaj</h3>
        <p>
          Na Dunaji nerozhoduje jen množství vody, ale i střídání jezů a volných úseků. Na volných místech
          v roce 2022 klesl ponor lodí postupně k 1,8 a 1,6 metru, zatímco obvykle plují s 2,5 až 2,7. Dunajská komise označila
          podmínky toho roku za extrémní.{" "}
          <SourceLink id="DOC_Dunajska_Komise_2022">(Dunajská komise 2023, s. 2 a 9)</SourceLink>
        </p>
        <p>
          O čtyři roky později přišla na Dunaj další velmi nízká voda. V srpnu 2026 projelo rakouským úsekem o 74&nbsp;% méně
          zboží než v srpnu 2025. Od začátku devadesátých let, kdy tamní záznam začíná, byl slabší jen leden 1997.{" "}
          <SourceLink id="WEB_ORF_Dunaj_2026">(Statistik Austria podle ORF)</SourceLink>
        </p>

        <h3 id="mississippi">Mississippi</h3>
        <p>
          Na Mississippi zaplatili nízkou vodu hlavně zemědělci. V říjnu 2022 klesla hladina v Memphisu nejníž
          od začátku záznamů, právě když se po řece vozí sklizeň. V New Orleansu se za září a říjen vyložilo
          asi o 30&nbsp;% méně člunů. Přeprava zdražila a výkupní ceny ve vnitrozemí kvůli tomu spadly. Na kukuřici
          přišli pěstitelé ve dvanácti státech o 1,48 miliardy dolarů. Cenový rok souhrn neuvádí.{" "}
          <SourceLink id={usda}>(USDA, souhrn studie Jo a kol.)</SourceLink>
        </p>
        <p>
          Cenu přepravy je na této řece vidět téměř okamžitě. Za tunu obilí ze St. Louis se běžně platí kolem
          20 dolarů, v polovině října to bylo 106. Čluny se nakládaly mělčeji a tlačné soupravy
          se zkrátily asi o třetinu.{" "}
          <SourceLink id="WEB_Farmdoc_Mississippi_2022">(Arita a kol. 2022)</SourceLink>
        </p>
        <p>
          Rekordně nízká hladina přitom neznamenala rekordně malý průtok. Méně vody než v roce 2022 teklo řekou
          v letech 1954, 1964 a 1988. Koryto se během desetiletí mění a tentýž průtok pak odpovídá jiné hladině.
          I proto se záznamy z různých dob porovnávají lépe podle průtoku.{" "}
          <SourceLink id={mississippi}>(Muñoz a kol. 2023)</SourceLink>
        </p>

        <h3 id="tropy">Amazonie a Panamský průplav</h3>
        <p>
          Za silných such 2005, 2010
          a 2016 trvala nízká voda v Amazonii zhruba o 37 dnů déle než obvykle. Je to přibližně měsíc navíc, po který jsou
          odlehlé obce hůř dostupné.{" "}
          <SourceLink id={amazon}>(Santos de Lima a kol. 2024, s. 4–5)</SourceLink>
        </p>
        <p>
          Panamský průplav je příklad, kdy se podíl člověkem způsobené změny klimatu neprokázal. V roce 2023
          tam musel správce omezit počet i velikost lodí, protože hladina jezera Gatún po slabých deštích mimořádně klesla. Rozbor ukázal, že v roce s jevem El Niño, tedy s teplým východním Tichým oceánem, tam spadne asi
          o 8&nbsp;% méně srážek. Samotný pokles srážek však vědci lidskému vlivu připsat nemohli. Tlak na vodu
          navíc zvyšuje rostoucí spotřeba.{" "}
          <SourceLink id="WEB_WWA_Panama_2024">(World Weather Attribution 2024)</SourceLink>
        </p>

        <h3 id="srovnani">Srovnání případů</h3>
        <p>
          Každá řeka má vlastní mez nízké vody i vlastní způsob, jak se následek měří. Tabulka proto uvádí
          u každého případu obojí.
        </p>
        <CaseTable />
        <p>
          Z tabulky vyplývají dvě věci. Náklad klesl na všech
          řekách, kde ho někdo změřil. V Německu se navíc ukázalo, že doprava ztrácí mnohem víc než průmysl jako
          celek. Zemi totiž zbývají zásoby, jiné trasy a výrobky, které po vodě nejezdí. Nejtvrdší dopad proto nesou ti, kdo náhradu nemají.
        </p>

        <h2 id="ochrana">Co omezení zmenšuje</h2>
        <h3 id="prehrady">Voda z přehrad</h3>
        <p>
          Nejlépe změřenou pomocí jsou na Labi přehrady. Hydrometeorologický ústav vedle skutečného průtoku
          zveřejňuje i přepočet, kolik vody by teklo bez nádrží a odběrů. Porovnali jsme oba údaje pro osm
          nejsušších srpnů od roku 1979.{" "}
          <SourceLink id={hydrology}>(ČHMÚ, měsíční průtoky)</SourceLink>
        </p>
        <Figure
          id="graf-prehrady"
          file="prehrady"
          height={346}
          ownCalculation
          alt="Dvojice sloupců pro osm srpnů. Bez přehrad a odběrů by teklo 79 m³/s v roce 1990, 70 v roce 1992, 56 v roce 2003, 78 v roce 2004, 64 v letech 2015 a 2019, 30 v roce 2018 a 67 v roce 2025. Naměřeno bylo 111, 113, 99, 115, 102, 85, 95 a 98. Mez 125 nepřekročil žádný."
        >
          Svislá osa udává průměrný srpnový průtok v Děčíně. Prázdné sloupce jsou přepočet, plné měření.
          Nejistotu přepočtu ústav v datech neuvádí. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={hydrology}>(ČHMÚ)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          V srpnu 2018 by bez přehrad v Děčíně teklo asi 30 metrů krychlových za sekundu. Naměřeno bylo 85, téměř třikrát
          víc. Přesto to lodím nestačilo a mez 125 nepřekročil žádný z osmi srpnů. Přehrady tedy
          zabránily mnohem hlubšímu propadu, plavbu ale nezachránily. Vodu vypouštějí hlavně kvůli
          životu v řece, odběrům a ředění odpadních vod.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Zásoba má navíc konec. Do poloviny srpna 2026 přidaly nádrže v povodí Vltavy do řek téměř 314 milionů
          metrů krychlových. Bez nich by podle správce povodí Prahou protékala jen zhruba čtvrtina až třetina tehdejší vody. Na začátku září už ale hladina Orlíku ležela o 15 metrů níž než obvykle a doplňování převzaly Slapy.{" "}
          <SourceLink id="WEB_Nase_Voda_Vltava_2026">(Povodí Vltavy podle Naší vody, 18. srpna 2026)</SourceLink>{" "}
          <SourceLink id="WEB_Ekolist_Orlik_2026">(ČTK podle Ekolistu, 4. září 2026)</SourceLink>
        </p>

        <h3 id="jezy">Jezy a úpravy koryta</h3>
        <p>
          Jez hladinu zvedne bez ohledu na to, kolik vody řekou protéká. Proto se na Labi nad Ústím dá plout
          i v suchu. Úsek ke státní hranici žádný jez nemá. Plánovaný jez v Děčíně by podle investora
          zajistil ponor 1,4 metru po 345 dnů v roce místo dnešních 184. Jde o cíl projektu, výsledek nikdo změřit
          nemohl, protože stavba nestojí.{" "}
          <SourceLink id="DOC_RVC_Decin">(Ředitelství vodních cest)</SourceLink>
        </p>
        <p>
          Cenou je zásah do vzácného údolí. Posuzování vlivů v první variantě předpokládá významně záporný
          vliv na chráněné Labské údolí. U obou variant dokumentace uvádí újmu rybám a chráněným druhům rostlin a živočichů. Druhá otázka zůstává za hranicí. Lodě by potřebovaly
          dost vody i na navazujícím německém úseku, kde jezy až do Geesthachtu chybějí.{" "}
          <SourceLink id="DOC_EIA_Decin_2016">(dokumentace EIA, shrnutí)</SourceLink>{" "}
          <SourceLink id="DOC_EIA_Decin_2010">(dokumentace EIA 2010)</SourceLink>
        </p>
        <p>
          Mírnější úpravou jsou podélné hráze, které v suchu soustředí vodu do užšího koryta. Nizozemci je
          vyzkoušeli na Waalu, hlavním rameni Rýna. Závěrečné vyhodnocení ale u jednoho
          z hlavních měřicích míst uvádí, že o účinku na hladinu při malém průtoku nelze vyvodit žádný závěr. Změřený
          přínos pro lodě v suchu tedy doložit neumíme.{" "}
          <SourceLink id="DOC_Deltares_Langsdammen_2021">(de Jong a kol. 2021, s. 19)</SourceLink>
        </p>

        <h3 id="melke-lode">Lodě s malým ponorem</h3>
        <p>
          Loď lze také přizpůsobit řece. Po zkušenosti z roku 2018 si BASF pořídil tanker široký 17,5 metru, který se díky
          velké ploše dna méně ponoří. Při hladině 30 centimetrů v Kaubu má uvézt 800 tun. Při jednom metru to má
          být 2 300 tun, dvakrát víc než běžný tanker. Údaje pocházejí od provozovatele, ne z nezávislého
          měření.{" "}
          <SourceLink id="WEB_BASF_Stolt_2023">(BASF a Stolt Tankers 2023)</SourceLink>
        </p>
        <p>
          Každé z řešení má jinou mez. Přehrady pomáhají, dokud mají z čeho pouštět. Jezy fungují spolehlivě,
          ale mění řeku natrvalo. Širší loď pomůže jen tam, kudy projede. Která kombinace by na dolním Labi
          dala nejvíc za nejmenší cenu, na základě změřených výsledků zatím říct nelze.
        </p>

        <h2 id="vyvoj">Úbytek nákladu a jeho příčiny</h2>
        <p>
          Nízká voda vysvětluje jednotlivé propady, ne celý ústup lodí z Labe. V druhém pololetí roku 1997 prošlo přes
          hranici 669 tisíc tun. V letech 2020 až 2025 to nebylo nikdy víc než 46 tisíc. Náklad ubýval
          i v době, kdy bylo vody dost.{" "}
          <SourceLink id={freight}>(Eurostat)</SourceLink>
        </p>
        <Figure
          id="graf-naklad"
          file="naklad"
          height={350}
          ownCalculation
          alt="Sloupce pro druhá pololetí let 1997 až 2025. Hodnota klesla ze 669 tisíc tun v roce 1997 na 250 tisíc v roce 2010, 41 tisíc v roce 2016 a nulu v roce 2018. V suchém roce 2003 to bylo 106 tisíc tun proti 379 tisícům o rok dříve a 214 tisícům o rok později."
        >
          Svislá osa udává mezinárodní náklad za červenec až prosinec v tisících tun. Červeně jsou roky, kdy
          průtok v Děčíně klesl pod mez ve více než 90 ze 184 dnů. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={freight}>(Eurostat)</SourceLink>{" "}
          <SourceLink id={hydrology}>(ČHMÚ)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Oba vlivy lze oddělit, když se srovnávají jen čtvrtletí ze stejné doby. Rozdělili jsme je podle počtu
          dnů s nízkou vodou. V letech 1997 až 2006 se ve čtvrtletí s dostatkem vody převezlo průměrně 261 tisíc
          tun, při dlouhé nízké vodě 103 tisíc. V posledním období to bylo 30 tisíc proti jednomu.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-naklad-podle-vody"
          file="naklad-podle-vody"
          height={372}
          ownCalculation
          alt="Průměrný náklad za čtvrtletí při nejvýš 10, 11 až 45 a více než 45 dnech s nízkou vodou. V letech 1997–2006 je to 261, 237 a 103 tisíc tun. V letech 2007–2014 111, 73 a 24 tisíc. V letech 2015–2025 30, 14 a 1 tisíc. Úsečky ukazují nejmenší a největší čtvrtletí."
        >
          Sloupce jsou průměry čtvrtletí, úsečky spojují nejmenší a největší hodnotu. Bez úsečky je skupina
          s jediným čtvrtletím. Mezní počty 10 a 45 dnů jsme zvolili sami. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={freight}>(Eurostat)</SourceLink>{" "}
          <SourceLink id={hydrology}>(ČHMÚ)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Dlouhá nízká voda tedy brala v prvním období asi šest desetin nákladu a v posledním prakticky
          všechen. Současně ale i ve čtvrtletích s dobrou vodou zmizelo mezi prvním a posledním obdobím
          téměř devět desetin. Tuto část úbytku nízká hladina v daném čtvrtletí vysvětlit nemůže. Srovnání má
          i slabinu, protože nízká voda přichází hlavně v létě a na podzim, kdy se mohl měnit i samotný zájem o přepravu.
        </p>
        <p>
          Nejvyšší kontrolní úřad popsal příčiny dlouhodobého ústupu. Lodí zapsaných v Česku ubylo z 324 v roce
          2007 na 227 v roce 2018 a jen 24 z nich vzniklo po roce 1989. Mezi důvody úřad
          řadí kolísání vody s dlouhými suchy, odkládanou stavbu jezů i klesající zájem o říční dopravu. Nespolehlivá řeka tak
          mohla zákazníky odradit i na dobu, kdy vody byl dostatek. Velikost tohoto účinku úřad nevyčíslil.{" "}
          <SourceLink id="DOC_NKU_Vodni_Doprava">(NKÚ, doplňující informace)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          Přehled, který by číselně shrnul ztráty nákladu na různých řekách, jsme nenašli. Nejblíž je
          rešerše delftských autorů o lodích odolných vůči změně klimatu. Z 392 nalezených prací jich do hloubky
          prostudovali 63. Velmi mělkou vodu označili za nejobtížnější ze všech zkoumaných následků pro provoz lodí. Na
          Dunaji si menší lodě při nejnižší hladině udržely asi polovinu nákladu, větší jen pětinu až třetinu.{" "}
          <SourceLink id={review}>(Anku a kol. 2024)</SourceLink>
        </p>
        <p>
          Autoři se rozcházejí v tom, kam se zboží z lodí přesune. Jedna starší práce v přehledu čekala
          většinu na silnici, druhá na železnici. Pozdější rozbor německých dat z roku 2018 naopak nenašel
          náhradu ani na jedné z nich. Podniky, které po výpadku loď opustily, se k ní navíc
          zčásti nevrátily ani v roce 2019.{" "}
          <SourceLink id={review}>(Anku a kol. 2024)</SourceLink>{" "}
          <SourceLink id={kiel}>(Ademmer a kol. 2023, s. 9)</SourceLink>{" "}
          <SourceLink id={firms}>(Meuchelböck 2024)</SourceLink>
        </p>
        <p>
          Mezera v poznání se týká i Labe. Většina měření pochází z Rýna, kde pluje víc lodí a záznamy
          jsou podrobnější. Českou
          plavbu podle dostupných prací nikdo stejným způsobem nevyhodnotil, a proto český oddíl vychází
          z úředních výkazů a z vlastního výpočtu.
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <h3 id="prutok-2018-2026">Průtok v letech 2018–2026</h3>
        <p>
          Oteplení podle simulací prohloubilo většinu nedávných suchých období na Labi i Rýně. Tyto výpočty
          berou skutečné proudění vzduchu a přepočítávají je do různě teplého světa. Tlakové výše a níže
          v nich leží na stejných místech, liší se teplota vzduchu a oceánů. Model krajiny pak určí, kolik
          vody doteče do řek. Data pro rok 2026 zveřejnil v srpnu tým, který stejně zkoumal i sucho v půdě.{" "}
          <SourceLink id={simulation}>(Kettaren a kol. 2026, data)</SourceLink>{" "}
          <SourceLink id="DOI_10_1029_2025EF007547">(Kettaren a kol. 2026, popis metody)</SourceLink>
        </p>
        <p>
          Z těchto dat jsme vybrali místa odpovídající Děčínu a nizozemskému Lobithu. Pro každý rok
          porovnáváme dnešní klima s klimatem před průmyslovou érou. Autoři každý případ spočítali
          pětkrát, aby bylo vidět, nakolik výsledek kolísá náhodou.
        </p>
        <Figure
          id="graf-oteplovani"
          file="vliv-oteplovani"
          height={480}
          ownCalculation
          alt="Změna průtoku kvůli oteplení. Labe v Děčíně: 2018 −4 % (−7 až 0), 2019 −15, 2020 −11, 2021 −12, 2022 −35 (−52 až −17), 2023 −11, 2024 −4, 2025 −15, duben až červenec 2026 −12 (−36 až +12). Rýn v Lobithu: 2018 −7 % (−11 až −2), 2019 −11, 2020 −9, 2021 −5, 2022 −17, 2023 +1, 2024 −6, 2025 −12, 2026 −27 (−31 až −19)."
        >
          Nula znamená stejný průtok jako bez oteplení, hodnoty vlevo méně vody. Prázdné kroužky jsou výsledky modelu, ne měření.
          Úsečky ukazují rozptyl pěti výpočtů jednoho modelu, rozdíly mezi různými modely by byly větší. Výpočet a graf sestavila
          Klimatologie.eu z dat{" "}
          <SourceLink id={simulation}>(Kettaren a kol. 2026, Zenodo)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          V roce 2018 byl podíl oteplení na Labi malý, průměrně 4&nbsp;% s rozpětím od nuly do sedmi. Průtok tehdy srazilo hlavně samotné počasí, které by sucho přineslo i bez oteplení. Silnější stopu mělo oteplení v roce 2022,
          kdy podle modelu vodu ubralo ve všech pěti výpočtech. Průměrně šlo o více než třetinu.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Pro rok 2026 je jasnější výsledek na Rýně. Od dubna do července tam oteplení zmenšilo průtok ve všech
          výpočtech, průměrně o 27&nbsp;%. Na Labi vyšel průměr 12&nbsp;%, jednotlivé výpočty se ale rozcházejí od úbytku o 36&nbsp;%
          po nárůst o 12&nbsp;%. Vliv na Labe v tomto roce tedy zatím nelze považovat za prokázaný.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          K podobnému závěru vede i jiná metoda, která srovnává četnost suchých období v chladnějším a dnešním klimatu.
          Mezinárodní tým, k němuž patřil i jeden z autorů simulací, ji použil na léto 2026. Tak suchou půdu,
          jaká tehdy byla ve východní části zkoumané oblasti včetně Česka, učinilo oteplení asi jedenáctkrát až osmnáctkrát
          pravděpodobnější. Pokles srážek přitom nenašel. Rozhodoval
          větší výpar. Podíl oteplení na průtoku Labe tým nevyčíslil.{" "}
          <SourceLink id={attribution}>(Kew a kol. 2026)</SourceLink>
        </p>

        <h3 id="konec-retezce">Chybějící krok k nákladu</h3>
        <p>
          Doložená cesta od oteplení k lodím končí u průtoku. Simulace ukazují, že vody v řece kvůli teplu většinou ubylo, a z měření víme, že méně vody znamená méně nákladu. Procenta však nelze jednoduše přenést. Ani o pětinu větší průtok by v srpnu 2018 lodím nestačil, protože řeka ležela hluboko pod mezí. V měsíci, kdy se hladina drží
          těsně kolem ní, může naopak i malý rozdíl rozhodnout, jestli se vypluje.
        </p>
        <p>
          K vyčíslení by stačilo převést simulované průtoky na hladiny, započítat provoz přehrad a spočítat
          dny pod mezí v obou klimatech. Takový výpočet pro Labe ani pro Rýn jsme nenašli. Sami jsme ho neudělali,
          protože zveřejněná data obsahují jen měsíční průměry a průtok Labe silně nadhodnocují. Vydávat hrubý odhad za podíl
          klimatu na ztraceném nákladu by bylo zavádějící.
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          Kolik vody poteče za nejsušších týdnů budoucích let, závisí na emisích skleníkových plynů. Studie
          nejčastěji porovnávají nejmenší průtok, jaký řeka udrží sedm dní za sebou. Graf dává nahoře vedle
          sebe Labe a Rýn. Každá řeka má jiný emisní scénář, takže srovnání mezi nimi je jen orientační.
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={520}
          ownCalculation
          alt="Horní část: změna nejmenšího týdenního průtoku v letech 2071 až 2100. Labe v Drážďanech −25 až +5 %, v Brandýse −30 až 0 %, Rýn v létě v Kaubu −54 až −5 % a v Lobithu −53 až −6 %. Dolní část: průtok v červenci 2026 v procentech hodnoty bez oteplení. Děčín 79 dnes, 69 při oteplení o 2 °C a 53 při 3 °C, Lobith 73, 72 a 59."
        >
          V panelu A ukazují úsečky celé rozpětí modelů, světlé pruhy u Rýna rozmezí společné
          všem použitým souborům projekcí. Panel B jsou průměry pěti výpočtů. Rozpětí pro oteplení o 3&nbsp;°C autoři
          v datech nezveřejnili. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={kliwas}>(Nilson a kol. 2014, tab. 9)</SourceLink>{" "}
          <SourceLink id={rhineCommission}>(MKOR 2024, tab. 8)</SourceLink>{" "}
          <SourceLink id={simulation}>(Kettaren a kol. 2026)</SourceLink>, data simulací CC BY 4.0.
        </Figure>

        <h3 id="vyhled-labe">Labe</h3>
        <p>
          Na Labi se do poloviny století jasná změna neukazuje. Německý Spolkový hydrologický ústav počítal
          se středními emisemi (scénář A1B) a s dvaceti projekcemi. V Drážďanech vyšel nejmenší týdenní průtok
          mezi lety 2021 a 2050 od úbytku o desetinu po stejně velký nárůst. Teprve v letech 2071 až 2100 převažuje pokles,
          v krajním případě o čtvrtinu proti letům 1961 až 1990.{" "}
          <SourceLink id={kliwas}>(Nilson a kol. 2014, s. 42 a 46)</SourceLink>
        </p>
        <p>
          Pro lodě je důležitější počet dnů. V německém Barby ležel průtok v letech 1961 až 1990 pod nízkou mezí asi 18 dnů v roce.
          Na konci století se projekce rozpadají na dvě skupiny. V jedné zůstává počet podobný, 10 až 25 dnů. Ve druhé
          stoupá na 50 až 60. Která z nich je pravděpodobnější, autoři nerozhodli.
          Novější výpočet pro Labe s otevřeným plným textem jsme nenašli.{" "}
          <SourceLink id={kliwas}>(Nilson a kol. 2014, s. 55)</SourceLink>
        </p>

        <h3 id="vyhled-ryn">Rýn</h3>
        <p>
          Na Rýně je směr zřetelnější. Při velmi vysokých emisích (scénář RCP8.5) má letní nejmenší průtok v Kaubu do konce
          století klesnout o 5 až 54&nbsp;% proti letům 1981 až 2010. Všem použitým souborům projekcí je společný úbytek o 18 až 28&nbsp;%. Už kolem poloviny století převažuje pokles, malý nárůst ale vyloučený není.{" "}
          <SourceLink id={rhineCommission}>(MKOR 2024, tab. 8)</SourceLink>
        </p>
        <p>
          Zmenšování ledovců a sněhu přidá k vlastnímu suchu další díl. Vědci vzali počasí let 2003
          a 2018 a pustili je do krajiny s budoucími ledovci při stejném scénáři. Plavba v Kaubu by potom byla
          omezená asi o 50 dnů déle. Výpočet nepočítá s tím, že by se lodě nebo řeka mezitím přizpůsobily.{" "}
          <SourceLink id="DOI_10_1029_2022EF003408">(van Tiel a kol. 2023)</SourceLink>{" "}
          Jak se mění letní průtok řek závislých na sněhu, rozebírá projekce{" "}
          <Link href="/projekce/letni-prutok/">Jak se do konce století změní letní průtok řek napájených sněhem?</Link>
        </p>

        <h3 id="teplejsi-svet">Rok 2026 v teplejším světě</h3>
        <p>
          Nejnázornější odhad nabízí stejné počasí v teplejším světě. V červenci 2026 teklo v Děčíně podle modelu 79&nbsp;% vody, která by tam tekla bez oteplení. Při oteplení o 2&nbsp;°C proti předprůmyslové době by to bylo 69&nbsp;%
          a při 3&nbsp;°C jen 53&nbsp;%. Rýn v Lobithu se mezi dneškem a dvěma stupni téměř nezmění, při třech ale
          také výrazně klesne.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={simulation}>(Kettaren a kol. 2026, data)</SourceLink>
        </p>
        <p>
          Suchých rekordů nemusí přibývat na každé řece. Pro dolní Mississippi jeden model při vyšších emisích
          (scénář SSP3-7.0) čeká, že se nejmenší roční průtok mezi lety 2050 a 2100 zvětší asi o 60&nbsp;% a dnů s nízkou vodou ubude. S přehradami přitom
          nepočítá. Rozhoduje, zda v povodí s oteplením víc přibude deště, nebo výparu.{" "}
          <SourceLink id={mississippi}>(Muñoz a kol. 2023)</SourceLink>
        </p>
        <p>
          Žádná z uvedených projekcí neříká, kolik zboží se po řekách v budoucnu poveze. To bude záviset také na
          lodích, na zákaznících a na tom, jak se bude zacházet s vodou v přehradách. Budoucí ztrátu v tunách ani
          v korunách proto pro Labe uvést neumíme.
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Nejpevnější je samotný záznam nízké vody, protože průtok v Děčíně se měří denně od roku 1887. Dobře
          doložený je i vztah mezi hloubkou a nákladem jedné lodi. Méně jisté je, kolik zboží ubylo kvůli vodě
          a kolik z jiných důvodů. Nejslabším místem je podíl oteplování, který stojí na jednom modelu.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Měření hladiny a průtoku</h3>
          <p>
            Průtok se neměří přímo, odvozuje se z hladiny podle vztahu, který se občas ověřuje. Koryto se
            přitom mění. Hladině kolem 160 centimetrů v Ústí odpovídal v letech 2005 až 2025 průtok v Děčíně nejčastěji 129 metrů krychlových za
            sekundu, v deseti procentech dnů však méně než 120 a v dalších deseti více než 136. Naše mez 125
            je tedy mírně přísnější než mez plavební správy. Údaje pro rok 2026 jsou provozní a při ověření
            se mohou změnit. V řadě hladin z Ústí navíc chybějí roky 1995 až 2003.{" "}
            <SourceLink id={hydrology}>(ČHMÚ)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <h3>Průtok bez přehrad</h3>
          <p>
            Přepočet přičítá a odečítá změny objemu nádrží a hlášené odběry. Chyba každé z těchto položek
            se v suchu projeví nejvíc, protože vody je málo. Výsledek komise pro ochranu Labe vychází
            z podobných podkladů, není tedy zcela nezávislý.{" "}
            <SourceLink id={elbeCommission}>(MKOL 2025)</SourceLink>
          </p>
          <h3>Statistika nákladu</h3>
          <p>
            Česká čísla jsou v posledních letech tak malá, že je zaokrouhlení na tisíce tun znatelně
            ovlivňuje. Skupina čtvrtletí s dlouhou nízkou vodou má v prvním období čtyři členy, v druhém jediný.
            Jeden z těchto případů, léto 1999, přitom přinesl 229 tisíc tun, skoro jako při dostatku vody. Vztah tedy není
            pravidlo bez výjimek.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <h3>Podíl oteplování</h3>
          <p>
            Model popisuje Labe jen přibližně. Průměrný průtok v Děčíně mu za roky 1980 až 2025 vychází 588 metrů
            krychlových za sekundu, kdežto přepočet z měření dává 296. Střídání vlhčích a sušších měsíců
            sleduje lépe, korelace je 0,78, přičemž 1 by znamenalo úplnou shodu. Proto uvádíme jen poměry
            dvou výpočtů, nikoli krychlové metry. Procenta počítáme z průměru pěti výpočtů. Průvodní rukopis autorů byl zveřejněn
            jako předběžný a jeho text se nám nepodařilo otevřít, takže vycházíme pouze z dat. Simulace
            také neříkají, zda oteplení nemění samo proudění vzduchu.{" "}
            <SourceLink id={simulation}>(Kettaren a kol. 2026, data)</SourceLink>
          </p>
          <h3>Projekce a novinové zprávy</h3>
          <p>
            Projekce pro Labe vznikla se starším scénářem i staršími modely a od té doby nebyla ve zdrojích,
            které jsme našli, nahrazena. Údaje o Rýně a Dunaji z podzimu 2026 jsou předběžné a známe je
            z tisku, který cituje statistické úřady a správu vodních cest.{" "}
            <SourceLink id={kliwas}>(Nilson a kol. 2014)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Labe v Ústí nad Labem leželo v roce 2018 na úrovni nevýhodné pro velké lodě 226 dnů a od července do
            prosince přes hranici neprojel téměř žádný náklad. Rok 2026 přinesl ještě delší nízkou vodu,
            nejdelší od roku 1888. Přehrady přitom v srpnu 2018 průtok téměř ztrojnásobily. Hlubšímu propadu
            zabránily, plavbu ale neudržely.{" "}
            <SourceLink id={authority}>(Státní plavební správa 2018)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Velká loď při nejmenším provozním ponoru uveze jen osminu až šestinu plného nákladu. Dopravci
            proto jezdí častěji, platí víc, nebo čekají. Na Rýně měsíc nízké vody ubere asi čtvrtinu přepravy
            a zpomalí německý průmysl. Na Mississippi doplatili hlavně zemědělci a v Amazonii obce, ke kterým
            jiná cesta nevede.{" "}
            <SourceLink id={shipCapacity}>(van Dorsser a kol. 2020)</SourceLink>{" "}
            <SourceLink id={kiel}>(Ademmer a kol. 2023)</SourceLink>{" "}
            <SourceLink id={usda}>(USDA)</SourceLink>{" "}
            <SourceLink id={amazon}>(Santos de Lima a kol. 2024)</SourceLink>
          </p>
          <p>
            Dlouhodobý úbytek lodí na českém Labi nízká voda sama nevysvětluje. Náklad mizel i v obdobích, kdy
            jí bylo dost. Nejspolehlivěji by hladinu udržel jez, za cenu zásahu do chráněného údolí. U úprav
            koryta a nových lodí nezávisle změřený výsledek chybí.{" "}
            <SourceLink id={freight}>(Eurostat)</SourceLink>{" "}
            <SourceLink id="DOC_EIA_Decin_2016">(dokumentace EIA)</SourceLink>
          </p>
          <p>
            Oteplování zvyšuje výpar a podle simulací od roku 2018 většinu suchých období na Labi i Rýně
            prohloubilo. Podíl na ztraceném nákladu z dostupných prací určit nejde. Na Rýně se mají nejnižší letní průtoky
            do konce století při velmi vysokých emisích dál zmenšovat. Na Labi projekce převážně ukazují stejný směr, ale až pro druhou
            polovinu století a s velkým rozptylem.{" "}
            <SourceLink id={simulation}>(Kettaren a kol. 2026, data)</SourceLink>{" "}
            <SourceLink id={rhineCommission}>(MKOR 2024)</SourceLink>{" "}
            <SourceLink id={kliwas}>(Nilson a kol. 2014)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
