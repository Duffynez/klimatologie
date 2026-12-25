import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/sucho-a-voda-ve-studnich";
const october = "WEB_MZE_Hydrologicka_Situace_Rijen_2026";
const levels = "DATA_CHMU_Podzemni_Vody";
const categories = "DATA_CHMU_Kategorie_Podzemni_Vody";
const ownData = "DATA_Dusledky_Sucho_Studny_2026";
const zeretice = "WEB_Denik_Zeretice_2026";
const report2018 = "WEB_CHMU_Sucho_2018_Predbezna";
const vulnerability = "DOI_10_46555_VTEI_2024_07_002";
const recharge = "DOI_10_46555_VTEI_2022_07_003";
const ebeling = "DOI_10_5194_hess_29_2925_2025";
const rickert = "DOI_10_2166_wh_2021_312";
const mayors = "DOI_10_3390_w13152098";
const california = "DATA_DWR_Dry_Well_Reports";
const pauloo = "DOI_10_1088_1748_9326_ab6f10";
const ethiopia = "DOI_10_1038_s41467_020_14839_3";
const jasechko = "DOI_10_1038_s41586_023_06879_8";
const bloomfield = "DOI_10_5194_hess_23_1393_2019";
const wunsch = "DOI_10_1038_s41467_022_28770_2";
const kumar = "DOI_10_1029_2024EF005020";
const abstraction = "DOI_10_5194_egusphere_egu26_10447";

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
        {ownCalculation ? (
          <>
            <a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout výsledky výpočtu (JSON)</a>
            {" · "}<a className="text-link" href={`${media}/vrty.csv`} download>Stáhnout seznam vrtů (CSV)</a>
            {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtu (Python)</a>
            {" · "}
          </>
        ) : null}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout převzatá data s původem (JSON)</a>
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
            <a href="#cesko-2026">Česko v roce 2026</a>
            <ul>
              <li><a href="#pokles">Tři decimetry pod obvyklou hladinou</a></li>
              <li><a href="#slatiny">Déšť a hladina na Jičínsku</a></li>
              <li><a href="#kontrola">Kontrola ve veřejných datech</a></li>
              <li><a href="#zeretice">Vesnice bez vody</a></li>
            </ul>
          </li>
          <li><a href="#starsi-sucha">Starší sucha v Česku</a></li>
          <li>
            <a href="#cesta">Jak sucho vyprázdní studnu</a>
            <ul>
              <li><a href="#doplnovani">Doplňování podzemní vody</a></li>
              <li><a href="#zpozdeni">Zpoždění za deštěm</a></li>
              <li><a href="#cerpani">Čerpání v okolí</a></li>
            </ul>
          </li>
          <li>
            <a href="#rozdily">Které studny vysychají nejdřív</a>
            <ul>
              <li><a href="#hornina">Hloubka studny a hornina</a></li>
              <li><a href="#prameny-a-vrty">Prameny, mělké a hluboké vrty</a></li>
              <li><a href="#domy-bez-vodovodu">Domy bez vodovodu</a></li>
            </ul>
          </li>
          <li><a href="#nasledky">Následky pro domácnost</a></li>
          <li>
            <a href="#evropa-a-svet">Evropa a svět</a>
            <ul>
              <li><a href="#nemecko">Německo</a></li>
              <li><a href="#skotsko-stredomori">Skotsko a Středomoří</a></li>
              <li><a href="#kalifornie">Kalifornie</a></li>
              <li><a href="#srovnani">Srovnání studií</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Co výpadky zmenšuje</a>
            <ul>
              <li><a href="#vodovod">Vodovod a hlubší studna</a></li>
              <li><a href="#udrzba">Udržovaná čerpadla v Etiopii</a></li>
              <li><a href="#mene-cerpani">Méně čerpání</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Vývoj v čase</a></li>
          <li><a href="#prehledove-studie">Přehledové studie</a></li>
          <li>
            <a href="#podil-oteplovani">Podíl oteplování</a>
            <ul>
              <li><a href="#puda-a-doplnovani">Sušší půda a slabší doplňování</a></li>
              <li><a href="#dve-studny">Dva anglické vrty</a></li>
              <li><a href="#konec-retezce">Chybějící krok ke studnám</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyhled">Výhled do konce století</a>
            <ul>
              <li><a href="#vyhled-doplnovani">Půda a doplňování</a></li>
              <li><a href="#vyhled-hladiny">Hladiny v německých vrtech</a></li>
            </ul>
          </li>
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
          <caption>Sucho, hladiny a vyschlé studny v šesti studiích</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Co se sleduje</th>
              <th scope="col">Jak je vymezen nízký stav</th>
              <th scope="col">S čím se srovnává</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Zdroj</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Česko, 1971–2026</th>
              <td>hladina ve 278 mělkých vrtech</td>
              <td>nejnižších 15&nbsp;% hodnot daného měsíce</td>
              <td>roky 1991–2020</td>
              <td>58&nbsp;% vrtů v roce 2026, 55&nbsp;% v roce 2018</td>
              <td><SourceLink id={ownData}>vlastní výpočet</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Německo, 1991–2020</th>
              <td>hladina v 6&nbsp;626 vrtech</td>
              <td>nejsušší stav za sledovanou dobu</td>
              <td>roky 1991–2020</td>
              <td>36&nbsp;% vrtů v letech 2019 a 2020</td>
              <td><SourceLink id={ebeling}>Ebeling a kol. 2025</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Německo, 2018–2020</th>
              <td>novinové zprávy o domácích studnách</td>
              <td>suchá nebo slabá studna</td>
              <td>bez srovnání</td>
              <td>uvedena v 55&nbsp;% ze 108 článků</td>
              <td><SourceLink id={rickert}>Rickert a kol. 2022</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Jihozápadní Evropa, 1960–2020</th>
              <td>dlouhodobý směr hladiny v 12&nbsp;398 vrtech</td>
              <td>trvalý pokles hladiny</td>
              <td>začátek záznamu</td>
              <td>12&nbsp;% vrtů klesá, 68&nbsp;% beze změny, 20&nbsp;% stoupá</td>
              <td><SourceLink id="DOI_10_1038_s43247_024_01554_w">Chávez García Silva a kol. 2024</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Central Valley, Kalifornie, 2012–2016</th>
              <td>domácí studny hlášené jako suché</td>
              <td>studna přestala dávat vodu</td>
              <td>bez srovnání</td>
              <td>2&nbsp;027 hlášených studní</td>
              <td><SourceLink id={pauloo}>Pauloo a kol. 2020</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Etiopie, 2016</th>
              <td>5&nbsp;196 studní, vrtů a pramenů</td>
              <td>zdroj při návštěvě nedával vodu</td>
              <td>různé druhy zdrojů</td>
              <td>v provozu asi 75&nbsp;% ručních pump na vrtech</td>
              <td><SourceLink id={ethiopia}>MacAllister a kol. 2020</SourceLink></td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Řádky nelze skládat do jednoho pořadí, protože každý počítá něco jiného. České a německé vrty jsou
        měřicí objekty, kalifornské a etiopské studny lidem dodávají vodu.
      </figcaption>
    </figure>
  );
}

export function DroughtWellsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          V říjnu 2026 stála voda ve 73&nbsp;% mělkých vrtů v Česku tak nízko, jak podle minulých let bývá jen
          asi v 15&nbsp;% případů. Byl to nejsušší říjen od začátku hodnocení v roce 1981. V Žereticích na
          Jičínsku zůstaly dvě domácnosti úplně bez vody a obec pro ně i jejich sousedy vypůjčila dva
          kontejnery na pitnou vodu.{" "}
          <SourceLink id={october}>(ČHMÚ, říjen 2026)</SourceLink>{" "}
          <SourceLink id={zeretice}>(Jičínský deník, 2. září 2026)</SourceLink>
        </p>
        <p>
          Studna vyschne, když do podzemí delší dobu přitéká méně vody, než z něj odtéká a než lidé čerpají.
          V Česku přitom hladina v typickém mělkém vrtu klesla jen asi o tři decimetry pod obvyklou říjnovou
          hodnotu. O výsledku proto rozhoduje, kolik vody nade dnem studny zbývá. První přicházejí o vodu
          mělké studny v domech bez vodovodu a studny, v jejichž okolí se hodně čerpá. Oteplení už v Česku
          oslabilo doplňování podzemní vody. Kolik studní kvůli němu vyschlo, jsme v žádné studii nenašli.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={vulnerability}>(Bruthans a kol. 2024)</SourceLink>{" "}
          <SourceLink id={recharge}>(Kašpárek a kol. 2022)</SourceLink>
        </p>
        <p>
          Začneme českými měřeními z let 2026 a 2018. Potom sledujeme cestu vody od deště až ke dnu studny
          a srovnáváme místa, kde sucho lidem studny vyprázdnilo. Nakonec se ptáme, co pomáhá, jaký podíl má
          oteplování a co čekat do konce století.
        </p>

        <Contents />

        <h2 id="cesko-2026">Česko v roce 2026</h2>
        <h3 id="pokles">Tři decimetry pod obvyklou hladinou</h3>
        <p>
          Hladinu podzemní vody měří v Česku stovky vrtů Českého hydrometeorologického ústavu (ČHMÚ). Jsou to
          úzké trubky zapuštěné do země, ze kterých se nečerpá, takže ukazují stav vody v okolní hornině.
          Mělké vrty leží většinou v údolích řek, kde je voda jen několik metrů pod povrchem. ČHMÚ srovnává
          každé měření s dřívějšími hodnotami ze stejného měsíce. Stav označí za silně podnormální, když
          patří mezi nejnižších 15&nbsp;%, a za mimořádně podnormální, když patří mezi nejnižších 5&nbsp;%.
          Obě skupiny dohromady dál nazýváme nízkou hladinou.{" "}
          <SourceLink id={categories}>(ČHMÚ, kategorie podle vrtů)</SourceLink>
        </p>
        <p>
          Kategorie říká, jak neobvyklý stav je. Majitele studny zajímá spíš, o kolik voda klesla. Spočítali
          jsme to pro mělké vrty s dlouhým záznamem. U každého jsme od průměrné hladiny v říjnu 2026 odečetli
          hladinu, která v něm bývá v říjnu obvykle, tedy prostřední hodnotu z let 1991 až 2020. Každý vrt je
          v následujícím grafu započtený jednou. Sloupce vlevo od přerušované čáry znamenají pokles.
        </p>
        <Figure
          id="graf-rijen"
          file="rijen-2026"
          height={350}
          ownCalculation
          alt="Sloupcový graf 270 mělkých vrtů podle rozdílu hladiny v říjnu 2026 od obvyklé říjnové hladiny. Nejvíc vrtů, 57, mělo pokles o 20 až 30 centimetrů a 51 vrtů pokles o 30 až 40 centimetrů. V deseti vrtech byla hladina na obvyklé hodnotě nebo výš."
        >
          Vodorovná osa ukazuje rozdíl hladiny v centimetrech, výška sloupce počet vrtů. Jde o měření z 270 vrtů,
          žádná hodnota není odhad. Graf sestavila Klimatologie.eu z otevřených dat{" "}
          <SourceLink id={levels}>ČHMÚ</SourceLink>. Graf i výpočet mají licenci CC BY 4.0.
        </Figure>
        <p>
          Hladina byla níž než obvykle v 97&nbsp;% vrtů. V prostředním z nich chybělo 31 centimetrů a v každém
          pátém nejméně půl metru. Takový pokles vypadá malý, protože hladina v mělkém vrtu běžně během roku
          kolísá asi o 70 centimetrů, na jaře stoupá a na podzim klesá. Sucho ovšem posunulo dolů právě podzimní
          minimum, kdy bývá vody ve studních nejméně. Studna, které v obyčejném roce zbývá nad čerpadlem
          jen pár decimetrů, tak o ně přijde.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="slatiny">Déšť a hladina na Jičínsku</h3>
        <p>
          Hladina reaguje na déšť se zpožděním. Dobře je to vidět ve Slatinách v okrese Jičín, kde má ČHMÚ mělký
          vrt a zhruba půl kilometru od něj srážkoměr. Žeretice s vyschlými studnami leží ve stejném okrese.
          Následující graf staví obě měření pod sebe od ledna 2025 do listopadu 2026. Nejdřív se vyplatí
          porovnat sloupce srážek s vodorovnými čárkami, potom najít okamžik, kdy se skutečná hladina odpojí
          od obvyklé.
        </p>
        <Figure
          id="graf-slatiny"
          file="dest-a-hladina"
          height={470}
          ownCalculation
          alt="Dva grafy pod sebou za leden 2025 až listopad 2026. Srážky byly v prvních pěti měsících obou let hluboko pod průměrem, v létě 2026 kolem něj. Hladina ve vrtu klesla z 252,40 metru v únoru 2026 na 251,14 metru v srpnu, kdy byla 74 centimetrů pod obvyklou hodnotou."
        >
          Panel A: sloupce jsou naměřené srážky za měsíc, vodorovné čárky průměr stejného měsíce v letech
          1991–2020. Panel B: plná čára s body je naměřená hladina, přerušovaná čára obvyklá hladina, osa
          nezačíná na nule. Písmena označují měsíce. Graf sestavila Klimatologie.eu z otevřených dat ČHMÚ:{" "}
          <SourceLink id={levels}>hladina ve vrtu VP0403</SourceLink>,{" "}
          <SourceLink id="DATA_CHMU_Srazky_Slatiny">srážky ve stanici Slatiny, Milíčeves</SourceLink>. Licence
          grafu CC BY 4.0.
        </Figure>
        <p>
          O letní hladině rozhodl suchý konec zimy a jaro. Od ledna do května 2026 spadlo ve Slatinách 119
          milimetrů srážek, obvykle to bývá 199. Od června do srpna už pršelo přesně tolik, kolik bývá
          zvykem, a hladina přesto klesala dál. V srpnu byla 74 centimetrů pod obvyklou hodnotou. Letní déšť
          totiž z velké části spotřebují rostliny a výpar, takže se k podzemní vodě nedostane. Předcházel tomu
          navíc podobně suchý začátek roku 2025.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id="DATA_CHMU_Srazky_Slatiny">(ČHMÚ, srážky)</SourceLink>
        </p>
        <p>
          Suché jaro postihlo celou zemi. V dubnu 2026 spadlo v Čechách 38&nbsp;% a na Moravě se Slezskem
          24&nbsp;% obvyklých srážek, od roku 1961 byl sušší jediný duben. Podíl mělkých vrtů s nízkou hladinou
          mezi březnem a dubnem vyskočil ze 31 na 59&nbsp;%. V žádném z dalších zveřejněných měsíců do listopadu už neklesl pod polovinu.{" "}
          <SourceLink id="WEB_MZE_Hydrologicka_Situace_Duben_2026">(ČHMÚ, duben 2026)</SourceLink>{" "}
          <SourceLink id={categories}>(ČHMÚ, kategorie)</SourceLink>
        </p>

        <h3 id="kontrola">Kontrola ve veřejných datech</h3>
        <p>
          Pokles hladiny ve Slatinách si může každý ověřit sám. ČHMÚ ukládá denní hladiny do otevřené složky,
          pro srpen 2026 je to soubor 0-203-1-VP0403_D_202608.json. Stačí zprůměrovat denní hodnoty označené HD
          a výsledek porovnat s tabulkou. Obvyklá hladina je prostřední z třiceti srpnových průměrů v letech
          1991 až 2020. Stejně lze přepočítat kterýkoli z 278 vrtů v seznamu ke stažení pod prvním grafem.
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="slatiny-podklad">
              <caption>Hladina ve vrtu VP0403 Slatiny v roce 2026</caption>
              <thead>
                <tr>
                  <th scope="col">Měsíc</th>
                  <th scope="col">Naměřeno (m n. m.)</th>
                  <th scope="col">Obvykle (m n. m.)</th>
                  <th scope="col">Rozdíl (m)</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">únor</th><td>252,40</td><td>252,43</td><td>−0,03</td></tr>
                <tr><th scope="row">duben</th><td>252,06</td><td>252,38</td><td>−0,32</td></tr>
                <tr><th scope="row">červen</th><td>251,64</td><td>252,04</td><td>−0,40</td></tr>
                <tr><th scope="row">srpen</th><td>251,14</td><td>251,88</td><td>−0,74</td></tr>
                <tr><th scope="row">říjen</th><td>251,34</td><td>251,88</td><td>−0,54</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="slatiny-podklad">
            Měsíční průměry denních hladin v metrech nad mořem. Obvyklá hodnota je prostřední měsíční průměr
            z let 1991–2020. Zdroj: <SourceLink id={levels}>ČHMÚ, otevřená data</SourceLink>.
          </figcaption>
        </figure>

        <h3 id="zeretice">Vesnice bez vody</h3>
        <p>
          Stejné sucho dopadlo na sousední domy rozdílně podle toho, odkud mají vodu. V Žereticích vysychaly
          studny ve dvou místních částech, Vlhošti a Dolním Hradíšťku, kde žije asi čtyřicet lidí. Voda ve
          studních tam klesla a zhoršila se i její kvalita. V hlavní části obce, kam asi před deseti lety přivedli
          vodovod, žádný výpadek nenastal. Správa státních hmotných rezerv půjčila obci do konce roku dva
          kontejnery po 3,5 metru krychlového, do nichž pitnou vodu vozí vodárny.{" "}
          <SourceLink id={zeretice}>(Jičínský deník, 2. září 2026)</SourceLink>{" "}
          <SourceLink id="WEB_SSHR_Cisterny_2026">(Správa státních hmotných rezerv)</SourceLink>
        </p>
        <p>
          Kolik domácích studní v Česku v roce 2026 vyschlo, není známo. Celostátní soupis vyschlých studní jsme nenašli. Zprávy o jednotlivých obcích jsou proto jen vzorkem
          těch, které si řekly o pomoc nebo na které narazili novináři. Nejblíž k celkovému obrazu má přehled
          úředních omezení. V říjnu 2026 v něm bylo 42 záznamů a zákaz nebo omezení odběru pitné vody se
          podle našeho součtu týkaly asi 89 obcí. U jednotlivých záznamů ale přehled neuvádí, zda šlo o sucho, nebo
          třeba o opravu zdroje.{" "}
          <SourceLink id="WEB_MZE_Omezeni_Rijen_2026">(přehled omezení, říjen 2026)</SourceLink>
        </p>

        <h2 id="starsi-sucha">Starší sucha v Česku</h2>
        <p>
          Rok 2026 překonal i sucho z roku 2018, které bylo do té doby nejhorší. Aby šly roky srovnat, vybrali
          jsme 278 mělkých vrtů měřených téměř bez přerušení od roku 1971. Pro každý měsíc jsme spočítali podíl
          vrtů, v nichž hladina klesla pod mez oddělující nejnižších 15&nbsp;% hodnot, a dvanáct měsíců jsme
          zprůměrovali. V obyčejném roce by tak mělo vyjít kolem 15&nbsp;%.
        </p>
        <Figure
          id="graf-vyvoj"
          file="vyvoj"
          height={330}
          ownCalculation
          alt="Sloupcový graf podílu mělkých vrtů s nízkou hladinou v letech 1971 až 2026. Nejvyšší hodnoty mají roky 2026 (58 %), 2018 (55 %) a 2019 (50 %). Ve starších suchých letech 1973 a 1991 dosáhl podíl 36 %. V letech 2010 a 2013 byl pod dvěma procenty."
        >
          Výška sloupce je podíl vrtů s nízkou hladinou v průměru všech měsíců roku. Mez určují hodnoty z let
          1991–2020. Rok 2026 zahrnuje leden až listopad. Barevně jsou zvýrazněné tři nejsušší roky a dva
          vrcholy starších such. Graf sestavila Klimatologie.eu z měření <SourceLink id={levels}>ČHMÚ</SourceLink>,
          licence CC BY 4.0.
        </Figure>
        <p>
          Sucha z let 1973 a 1991 zasáhla v ročním průměru něco přes třetinu vrtů, roky 2018, 2019 a 2026
          kolem poloviny a víc. Pořadí tří nejhorších let se nezmění, ani když mez určíme podle jiného období.
          Svou nejnižší hladinu od roku 1971 zaznamenalo v roce 2026 celkem 59 vrtů, v roce 2018 jich bylo 48
          a v roce 1973 jen 21.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Rok 2018 zároveň ukázal, kde sucho lidem začne vadit. V srpnu mělo 42&nbsp;% mělkých vrtů nejnižší
          hladinu za celou dobu sledování. Přestaly téct i některé prameny, mezi nimi pramen v Kropáčově Vrutici,
          který do té doby sloužil k zásobování pitnou vodou. Velké vodárny přesto sucho většinou zvládly.
          Cisterny musely doplňovat hlavně malé místní vodojemy.{" "}
          <SourceLink id={report2018}>(ČHMÚ, předběžná zpráva o suchu 2018)</SourceLink>
        </p>
        <p>
          Že vyschlý pramen nebyl výjimkou jednoho léta, ukazuje pramen Želechy na Semilsku. V roce 2018 z něj voda
          netekla 125 dní, o rok později 115 dní a v roce 2024 dalších 41 dní. Počet lze zkontrolovat v ročním
          souboru H_0-203-1-PP0744_D_2018.json, kde stačí spočítat dny s nulovou vydatností.{" "}
          <SourceLink id={levels}>(ČHMÚ, denní vydatnost pramene PP0744)</SourceLink>
        </p>

        <h2 id="cesta">Jak sucho vyprázdní studnu</h2>
        <p>
          Studna je jáma nebo vrt, který sahá do horniny nasycené vodou. Voda v ní stojí stejně vysoko jako v okolí. Když podzemní
          voda klesne pod sací koš čerpadla, z kohoutku nic neteče, i když u dna ještě voda je. Když klesne
          pod dno, studna je suchá. Schéma ukazuje dvě studny vedle sebe, v nichž hladina poklesla o stejný kus.
        </p>
        <Figure
          id="graf-cesta"
          file="cesta"
          height={500}
          alt="Schéma. Málo deště a sněhu a teplo vedou k tomu, že se podzemní voda nedoplní a hladina klesá. Pod tím je řez zemí se dvěma studnami. Obvyklá hladina sahá do obou. Po dlouhém suchu je hladina pod dnem mělké studny, která je prázdná, v hlubší studni ještě voda k čerpání zbývá."
        >
          Šipky ukazují sled příčin. Přerušovaná čára je obvyklá hladina podzemní vody, plná čára hladina po
          dlouhém suchu. Hloubky nejsou v měřítku. Schéma nakreslila Klimatologie.eu podle vztahů popsaných
          v této části článku, licence CC BY 4.0.
        </Figure>
        <p>
          Ze schématu plyne, proč samotné měření hladiny osud studny neurčí. K předpovědi chybí hloubka dna
          a poloha čerpadla, které zná jen majitel. Tři následující části vysvětlují, proč hladina klesá, kdy se to
          projeví a co k tomu přidává člověk.
        </p>

        <h3 id="doplnovani">Doplňování podzemní vody</h3>
        <p>
          Podzemní voda se v Česku doplňuje hlavně v zimě a na jaře. Rostliny ji tehdy téměř neodebírají, výpar je malý a voda z deště i tajícího sněhu projde nasycenou půdou dolů. V létě se většina deště vypaří nebo ji
          spotřebují kořeny. Podzemní voda přitom odtéká pořád. Napájí prameny a řeky i v době, kdy
          neprší, a když ji nic nedoplní, hladina zvolna klesá. Proč vyschlá půda navíc zesiluje horko, vysvětluje{" "}
          <Link className="text-link" href="/mechanismy/mechanismy-vln-veder/#energie-a-voda">článek o vlnách veder</Link>.{" "}
          <SourceLink id="DOI_10_5194_hess_24_3475_2020">(Jeníček a Ledvinka 2020)</SourceLink>
        </p>
        <p>
          Teplo působí ve stejném směru jako nedostatek deště. Teplejší vzduch odebírá víc vody z půdy
          i z listů, a než začne voda protékat hlouběji, musí se nejdřív doplnit tahle zásoba. Stejný déšť
          proto v teplejším roce přidá do podzemí méně vody. O kolik méně to v Česku je, ukazuje část
          o podílu oteplování.
        </p>

        <h3 id="zpozdeni">Zpoždění za deštěm</h3>
        <p>
          Studna reaguje na počasí mnoha předchozích měsíců najednou. V německých vrtech se hladina nejčastěji nejlépe
          shodovala se srážkami a výparem nasčítanými za třináct měsíců. Počasí vysvětlilo zhruba polovinu
          jejího kolísání. Druhá polovina patří místním podmínkám, čerpání a dalším vlivům. Mělčí vrty reagovaly
          rychleji, hlubší pomaleji.{" "}
          <SourceLink id={ebeling}>(Ebeling a kol. 2025)</SourceLink>
        </p>
        <p>
          Ze zpoždění plynou dvě praktické věci. Jeden deštivý týden studnu nezachrání a nejhorší stav přichází
          často až po skončení sucha, které si lidé pamatují. V Německu dosáhla v roce 2018 svého nejsuššího
          stavu jen 4&nbsp;% vrtů, kdežto v následujících dvou letech 36&nbsp;%.{" "}
          <SourceLink id={ebeling}>(Ebeling a kol. 2025)</SourceLink>
        </p>

        <h3 id="cerpani">Čerpání v okolí</h3>
        <p>
          Hladinu ve studni snižuje i voda, kterou odebírá někdo jiný. Kolem každého čerpaného místa vznikne
          v podzemní vodě prohlubeň a studna, která v ní leží, má méně vody. V létě 2026 to zažili lidé
          v Plotištích na okraji Hradce Králové. Při přestavbě nádraží se odčerpávala voda z výkopů a hladina
          v některých studních klesla skoro o metr a půl. O potíže se přihlásila asi stovka obyvatel. Správce stavby příčinu
          uznal a slíbil čerpání na dva měsíce přerušit.{" "}
          <SourceLink id="WEB_CT24_Plotiste_2026">(ČT24, 25. července 2026)</SourceLink>
        </p>
        <p>
          Plotiště ukazují, že vyschlá studna v suchém roce ještě nedokazuje, že za to může sucho. Pokles
          tam byl několikanásobkem toho, co v typickém vrtu způsobilo počasí. Také z tohoto důvodu
          jsme pro srovnání s deštěm vybrali vrt na Jičínsku, a ne u Hradce. Stejně opatrně je třeba číst
          zprávy ze zahraničí, zvlášť z krajů, kde se z podzemní vody zavlažují pole.
        </p>

        <h2 id="rozdily">Které studny vysychají nejdřív</h2>
        <h3 id="hornina">Hloubka studny a hornina</h3>
        <p>
          Nejzranitelnější jsou studny v horninách, které vodu neumějí uložit. Žula, rula a podobné tvrdé
          horniny drží vodu jen v trhlinách a v tenké zvětralé vrstvě při povrchu. Taková zásoba vystačí
          krátce a závisí na tom, kolik vody přibude každý rok. Nejmenší zásoby mají vrstvy jílovců
          a pískovců v Karpatech na východě Moravy. Některé pískovcové pánve na severu a východě Čech naopak kolísání deště dobře tlumí. Ani jejich zásoba však nepřekryje několik suchých let za sebou.{" "}
          <SourceLink id={vulnerability}>(Bruthans a kol. 2024)</SourceLink>
        </p>
        <p>
          V říjnu 2026 byly nízké hladiny zvlášť časté na jihu a jihozápadě Čech, kde tvrdé horniny převládají.
          V povodí horní Vltavy se týkaly 90&nbsp;% mělkých vrtů a v povodí Berounky 81&nbsp;%. Mapa
          ukazuje každý hodnocený vrt zvlášť.{" "}
          <SourceLink id={october}>(ČHMÚ, říjen 2026)</SourceLink>
        </p>
        <Figure
          id="graf-mapa"
          file="mapa-vrtu"
          height={400}
          ownCalculation
          alt="Mapa Česka s 369 mělkými vrty v říjnu 2026. Mimořádně podnormální stav mělo 144 vrtů, silně podnormální 125 a mírně nízký, obvyklý nebo vysoký 100 vrtů. Nízké stavy jsou po celé zemi, nejhustší skupiny leží v jižních, jihozápadních a východních Čechách a na jižní Moravě."
        >
          Každý bod je jeden vrt. Plné tmavě červené body patří mezi nejnižších 5&nbsp;% hodnot pro daný měsíc,
          plné okrové mezi dalších 10&nbsp;%, prázdné kroužky zahrnují všechny vyšší stavy. Mapu sestavila
          Klimatologie.eu z kategorií <SourceLink id={categories}>ČHMÚ</SourceLink>, obrys státu je
          z volných dat Natural Earth. Licence mapy CC BY 4.0.
        </Figure>
        <p>
          Prázdné kroužky leží často hned vedle červených bodů. Sousední vrty se tedy liší, i když na ně prší
          stejně. Rozhoduje hloubka hladiny, propustnost horniny, blízkost řeky a to, kudy k vrtu voda přitéká.
          Z mapy proto nelze odečíst stav konkrétní studny. Ukazuje jen, že sucho zasáhlo celou zemi a že
          v ní zůstala místa, kde vody ubylo málo.
        </p>

        <h3 id="prameny-a-vrty">Prameny, mělké a hluboké vrty</h3>
        <p>
          Hloubka mění hlavně to, jak rychle voda klesá a jak rychle se vrací. Mělké vrty a prameny sledují
          vodu blízko povrchu, hluboké vrty vodu uloženou pod nepropustnými vrstvami. Graf porovnává, jak velká
          část z nich byla od dubna 2025 ve stavu, který bývá jen v 15&nbsp;% případů.
        </p>
        <Figure
          id="graf-prubeh"
          file="prubeh"
          height={372}
          ownCalculation
          alt="Tři čáry od dubna 2025 do listopadu 2026. Podíl mělkých vrtů s nízkou hladinou klesl ze 42 % na 10 % v listopadu 2025 a do srpna 2026 vystoupal na 73 %. Prameny neklesly pod 30 % a v říjnu 2026 dosáhly 77 %. Hluboké vrty neklesly pod 28 % a v srpnu 2026 dosáhly 71 %."
        >
          Svislá osa je podíl objektů se silně nebo mimořádně podnormálním stavem v procentech. Přerušovaná
          čára ukazuje, kolik by jich mělo být v obyčejném roce. Prázdné kroužky patří pramenům. Měsíce, které
          ve zveřejněných souborech chyběly, mají čáru přerušenou. Graf sestavila Klimatologie.eu z{" "}
          <SourceLink id={categories}>měsíčních kategorií ČHMÚ</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Mělké vrty se po deštích na podzim 2025 zotavily, prameny a hluboké vrty jen zčásti. Do sucha roku 2026
          tak vstoupily oslabené. Hluboko uložená voda tedy není trvalou pojistkou. Reaguje pomaleji, po dlouhém suchu se ale také pomaleji vrací.
          V říjnu 2026 trval nejhorší stav hlubokých vrtů od začátku jejich hodnocení v roce 1991 už sedmý měsíc
          v řadě.{" "}
          <SourceLink id={categories}>(ČHMÚ, kategorie)</SourceLink>{" "}
          <SourceLink id="WEB_MZE_Stav_Vodnich_Zdroju_Rijen_2026">(Ministerstvo zemědělství a ČHMÚ, říjen 2026)</SourceLink>
        </p>

        <h3 id="domy-bez-vodovodu">Domy bez vodovodu</h3>
        <p>
          Pro většinu lidí v Česku je vyschlá studna nepříjemnost, protože jim pitnou vodu přivádí vodovod.
          V roce 2024 na něj bylo připojeno 95,1&nbsp;% obyvatel. Zbytek, zhruba půl milionu lidí, závisí na vlastní nebo společné studni. Studny pro jednotlivé domy bývají mělké a berou vodu jen z nejbližšího okolí. Z území obcí a jejich částí, kde vodovod chybí, leží 93&nbsp;% v místech, která mapa zranitelnosti podzemní vody řadí do nejhorší kategorie.{" "}
          <SourceLink id="WEB_CSU_Voda_2026">(ČSÚ, voda v číslech)</SourceLink>{" "}
          <SourceLink id={vulnerability}>(Bruthans a kol. 2024)</SourceLink>
        </p>
        <p>
          Starostové malých obcí se nejvíc bojí toho, že si lidé studny vyprázdní navzájem. Vyplynulo to z dotazníku, na který v roce 2020 odpovědělo 2&nbsp;110 starostů obcí do dvou tisíc obyvatel, tedy 38&nbsp;% oslovených.
          Obava, že nové soukromé studny připraví o vodu ty stávající, získala mezi nabízenými výroky nejvyšší
          souhlas. Asi čtyři obce z deseti v suchu vydávají omezení odběru. Jde o názor starostů, ne o měření
          hladin.{" "}
          <SourceLink id={mayors}>(Kopp a kol. 2021)</SourceLink>
        </p>

        <h2 id="nasledky">Následky pro domácnost</h2>
        <p>
          Domácnost bez vody musí vodu dovážet, dostat se k hlubší, nebo se připojit k vodovodu. Německé noviny psaly v letech 2018 až 2020 o postižených domech opakovaně a výzkumníci jejich zprávy rozebrali. Ve 108 článcích se nouzové zásobování objevilo v 37&nbsp;% případů, nová studna ve 13&nbsp;% a prohloubení
          staré v 10&nbsp;%. Procenta popisují obsah novinových článků, ne podíl domácností.{" "}
          <SourceLink id={rickert}>(Rickert a kol. 2022)</SourceLink>
        </p>
        <p>
          Prohloubení nebo nový vrt stojí mnoho peněz, takže stejný pokles hladiny zasáhne chudší domácnost víc.
          V kalifornském údolí Central Valley vyšla nová studna podle hloubky a účelu přibližně na 10 až 100
          tisíc dolarů. Ve Skotsku vydaly úřady po suchu 2018 na nouzovou pomoc soukromým zdrojům asi půl milionu
          liber. Souhrn nákladů českých domácností jsme nenašli.{" "}
          <SourceLink id="DOI_10_1029_2019EF001339">(Jasechko a Perrone 2020)</SourceLink>{" "}
          <SourceLink id="WEB_ClimateXChange_Zdroje_2019">(Holdsworth 2019)</SourceLink>
        </p>
        <p>
          Se zásobou se mění i kvalita vody. V 74 irských domácích studnách byla během sucha 2018 bakterie
          <em> E. coli</em>, která prozrazuje znečištění výkaly, vzácnější než po něm. Podíl znečištěných studní vzrostl z 9,5 na 24,3&nbsp;%, když se vrátily deště. Za sucha totiž chybí voda, která by nečistoty do podzemí splavila. Po suchu proto stojí za to dát vodu ze studny
          zkontrolovat, i když už teče.{" "}
          <SourceLink id="DOI_10_1016_j_jhydrol_2021_126669">(O’Dwyer a kol. 2021)</SourceLink>
        </p>
        <p>
          Jiné riziko přináší sucho tam, kde je v hornině arzen. Podle výpočtu pro Spojené státy by dlouhé sucho
          zvýšilo počet lidí, kteří mají v domácí studni arzen nad povolenou mezí, z 2,7 na 4,1 milionu. Jde
          o odhad modelu založeného na vztahu mezi počasím, horninou a rozbory vody. Podobný výpočet pro Česko
          neznáme.{" "}
          <SourceLink id="DOI_10_1021_acs_est_9b05835">(Lombard a kol. 2021)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <p>
          V zahraničí hledáme odpověď na otázku, kterou české záznamy nechávají otevřenou: kolik studní lidem
          při suchu opravdu přestane sloužit. Evropské podklady popisují hlavně hladiny a jednotlivé
          výpadky. Hlášení od domácností ve velkém sbírá Kalifornie.
        </p>
        <h3 id="nemecko">Německo</h3>
        <p>
          Hladiny v Německu klesly po suchu 2018 podobně jako v Česku, nejhorší stav však přišel o rok až dva
          později. Studie sledovala 6&nbsp;626 vrtů, tedy mnohem víc než česká síť, a našla nejsušší stavy v letech
          2019 a 2020 v 36&nbsp;% z nich. Vyschlé domácí studny ale německé úřady nesčítají, stejně jako české.
          Autoři druhé práce proto prošli noviny a sucho nebo slabou studnu našli v 55&nbsp;% článků. Bez veřejného vodovodu tam v roce 2016 žilo jen 0,6&nbsp;% obyvatel.{" "}
          <SourceLink id={ebeling}>(Ebeling a kol. 2025)</SourceLink>{" "}
          <SourceLink id={rickert}>(Rickert a kol. 2022)</SourceLink>
        </p>

        <h3 id="skotsko-stredomori">Skotsko a Středomoří</h3>
        <p>
          O vodu mohou přijít i domy ve vlhkém podnebí. Ve Skotsku vyschlo v roce 2018 podle hlášení místních úřadů přes 500 soukromých zdrojů vody. Jen v Aberdeenshire jich 165 vyschlo nebo jejich majitelé žádali o pomoc. Šlo většinou o mělké nebo povrchové zdroje jednotlivých domů, často napájené vodou z polních drenáží. Průměrně vlhké podnebí tak nechrání dům, jehož
          zdroj nemá téměř žádnou zásobu.{" "}
          <SourceLink id="WEB_ClimateXChange_Zdroje_2019">(Holdsworth 2019)</SourceLink>
        </p>
        <p>
          Suché podnebí naopak samo o sobě trvalý pokles hladin neznamená. Ve Španělsku, Portugalsku, Francii
          a Itálii zůstala hladina od roku 1960 bez jasné změny v 68&nbsp;% z 12&nbsp;398 sledovaných vrtů, ve
          20&nbsp;% stoupala a ve 12&nbsp;% klesala. Průměr přitom zakrývá místa se silným čerpáním, kde
          hladina klesala rychle. Dlouhodobý směr a krátký výpadek za sucha jsou také dvě různé věci. Studna
          může přijít o vodu na jedno léto, i když se hladina za desetiletí nezmění.{" "}
          <SourceLink id="DOI_10_1038_s43247_024_01554_w">(Chávez García Silva a kol. 2024)</SourceLink>
        </p>

        <h3 id="kalifornie">Kalifornie</h3>
        <p>
          Nejrozsáhlejší záznam vyschlých domácích studní, jaký jsme našli, vede Kalifornie. Lidé tam od roku 2014 mohou výpadek nahlásit státu a každé hlášení je
          veřejné. Sečetli jsme ta, která se týkají domácností a u nichž je jako důvod uvedena suchá studna.
          Do 22. prosince 2026 jich bylo 5&nbsp;899. V grafu je důležité, jak se hlášení shlukují do několika let.
        </p>
        <Figure
          id="graf-kalifornie"
          file="kalifornie"
          height={320}
          alt="Sloupcový graf hlášení o vyschlých domácích studních v Kalifornii. První vlna: 682 v roce 2014, 1 248 v roce 2015 a 449 v roce 2016. Druhá vlna: 902 v roce 2021, 1 377 v roce 2022 a 437 v roce 2023. V letech 2017 až 2020 bylo hlášení nejvýš 110 za rok, v roce 2026 jich je 150."
        >
          Výška sloupce je počet hlášení za rok podle data nahlášení. Zvýrazněné jsou roky s více než 400
          hlášeními. Jde o evidované počty z dobrovolného systému, který sám správce považuje za neúplný. Graf
          sestavila Klimatologie.eu z veřejných dat <SourceLink id={california}>kalifornského úřadu pro
          vodní zdroje</SourceLink>, licence grafu CC BY 4.0.
        </Figure>
        <p>
          Na šest let dvou velkých such připadá 86&nbsp;% všech hlášení, mezi nimi hlášení téměř ustala. O počtu vyschlých studní tam nerozhoduje jen počasí. V údolí Central Valley se za sucha pole zavlažují podzemní vodou, takže hladinu snižuje chybějící déšť i čerpání. Za sucha tam vyschla až pětina
          sledovaných studní. Vrty farem přitom bývají hlubší než studny domácností.{" "}
          <SourceLink id={california}>(California DWR)</SourceLink>{" "}
          <SourceLink id="DOI_10_1029_2019EF001339">(Jasechko a Perrone 2020)</SourceLink>{" "}
          <SourceLink id={pauloo}>(Pauloo a kol. 2020)</SourceLink>
        </p>
        <p>
          Kalifornské podíly na Česko přenést nelze. Čerpání na zavlažování je tu mnohem menší a hladiny v mělkých vrtech klesají o decimetry. Přenositelný je sled událostí: výpadky přijdou v krátkých
          vlnách, zasáhnou nejdřív mělké studny a po návratu deště většinou ustanou.
        </p>

        <h3 id="srovnani">Srovnání studií</h3>
        <p>
          Dosavadní výsledky popisují čtyři různé věci: nízkou hladinu, její trvalý pokles, novinovou
          zprávu a studnu, která opravdu nedává vodu. Tabulka je drží odděleně.
        </p>
        <StudyTable />

        <h2 id="ochrana">Co výpadky zmenšuje</h2>
        <h3 id="vodovod">Vodovod a hlubší studna</h3>
        <p>
          Nejjistější ochranou domu je druhý zdroj vody. V Žereticích dělila postižené domy od nepostižených
          vodovodní síť. Jde o jedno místo a jedno léto, srovnávací studii pro české obce jsme nenašli. Vodovod
          také chrání jen tehdy, když má sám vydatný zdroj. Při suchu 2018 to potvrdily malé
          vodojemy, do kterých musela vodu dovážet auta.{" "}
          <SourceLink id={zeretice}>(Jičínský deník)</SourceLink>{" "}
          <SourceLink id={report2018}>(ČHMÚ, sucho 2018)</SourceLink>
        </p>
        <p>
          Prohloubení studny pomůže svému majiteli, vodu v podzemí však nepřidá. Pokud se z hlubšího vrtu začne víc čerpat, může sousedům hladina klesnout. Právě toho se obávali čeští starostové. O kolik déle vydrží v Česku prohloubená studna než původní, jsme v žádné studii nenašli.{" "}
          <SourceLink id={mayors}>(Kopp a kol. 2021)</SourceLink>
        </p>

        <h3 id="udrzba">Udržovaná čerpadla v Etiopii</h3>
        <p>
          Kolik vody lidem zbude, může za sucha rozhodnout údržba. V Etiopii prošli výzkumníci při suchu roku
          2016 přes pět tisíc studní, vrtů a pramenů. Z vrtů s ruční pumpou jich fungovaly asi tři čtvrtiny, zatímco
          u nížinných pramenů a kopaných studní podíl prudce klesl. V průběhu sucha se podíl fungujících
          ručních pump dokonce zvýšil. Autoři to připisují opravářům, kteří je v postižených okresech
          objížděli. Hlubší zdroj tedy lidem pomohl hlavně tam, kde se o něj někdo staral.{" "}
          <SourceLink id={ethiopia}>(MacAllister a kol. 2020)</SourceLink>
        </p>

        <h3 id="mene-cerpani">Méně čerpání</h3>
        <p>
          Tam, kde hladinu snižuje hlavně čerpání, dokáže jeho omezení studny zachránit. Vědci
          to spočítali pro Central Valley. Kdyby po roce 2020 hladina přestala klesat, vyschlo by tam do roku
          2040 podle modelu 1,5 až 2,5 tisíce domácích studní. Při pokračujícím nadměrném čerpání jich
          bude 6 až 10,5 tisíce. Rozmezí udává, jak výsledek závisí na délce a začátku budoucího sucha.{" "}
          <SourceLink id={pauloo}>(Pauloo a kol. 2020)</SourceLink>
        </p>
        <p>
          Že se hladina po omezení čerpání opravdu vrací, dokládají měření. V okolí thajského Bangkoku začala
          stoupat, když stát zavedl poplatky a povolení k odběru. Na většině míst světa však taková změna zatím
          nenastala. Z 1&nbsp;693 zkoumaných podzemních nádrží hladina klesala rychleji než o deset centimetrů ročně
          v 36&nbsp;% a stoupala jen v 6&nbsp;%.{" "}
          <SourceLink id={jasechko}>(Jasechko a kol. 2024)</SourceLink>
        </p>
        <p>
          Vodu lze v podzemí i zadržet, účinek ale bývá místní. U polského dolu Turów poblíž českých hranic postavili podzemní těsnicí stěnu, která má omezit odtok vody z české strany do dolu. V polských vrtech těsně před ní stoupla hladina mezi dubnem 2022 a prosincem 2024 o 1,8 až 6,1 metru. Dál směrem k české hranici se zvedla jen v některých vrtech a v ostatních klesala dál.{" "}
          <SourceLink id="WEB_CGS_Turow_2025">(Česká geologická služba 2025)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v čase</h2>
        <p>
          Nízké hladiny v Česku od roku 2015 výrazně přibyly. V letech 1971 až 2014 byla hladina nízko
          v průměru ve 13&nbsp;% vrtů, v letech 2015 až 2026 ve 29&nbsp;%. Dlouhodobý sklon je přitom
          nenápadný. V prostředním vrtu klesaly roční průměry do roku 2025 zhruba o dva centimetry za
          desetiletí a klesající směr mělo 71&nbsp;% vrtů. Mění se hlavně četnost velmi suchých let.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Srovnání s 90. lety komplikuje čerpání. V letech 1990 až 1994 se z podzemí odebíralo asi
          dvakrát víc vody než v letech 2015 až 2020. Část tehdejších nízkých hladin proto způsobili lidé odběrem a v mnoha oblastech stála voda zřejmě ještě níž než o čtvrtstoletí později. Samotné pořadí roků tak vliv počasí nedokazuje. Suché roky 2018 a 2019 ale přišly v době, kdy se čerpalo méně. Údaj o odběrech zatím pochází jen z konferenčního příspěvku.{" "}
          <SourceLink id={abstraction}>(Nol a kol. 2026)</SourceLink>
        </p>
        <p>
          Jestli přibývá i vyschlých studní, česká data neřeknou, protože jejich počet za žádný rok neznáme. Stejná hladina navíc dnes může lidem vadit méně než dřív. K vodovodu je připojená naprostá většina domů a kdo má starou studnu jen na zalévání zahrady, její vyschnutí nikam nehlásí. Růst počtu suchých let proto nelze vydávat za růst počtu domácností bez vody.
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          Souhrnnou práci, která by spojila záznamy o vyschlých domácích studnách z více zemí, jsme nenašli.
          Nejblíž je přehled z roku 2025 o doplňování podzemní vody. Jeho autoři vybrali 63 článků z let 2014
          až 2024 podle předem daných pravidel. Shodují se v tom, že doplňování kolísá s klimatem a mění ho
          i využití půdy. Velikost a někdy i směr změny se mezi oblastmi liší. Studie třídil jediný člověk a jejich kvalitu
          nehodnotil, takže přehled neříká, kterým výsledkům věřit víc.{" "}
          <SourceLink id="DOI_10_1007_s43621_025_02232_3">(Siyad a Mohamed 2025)</SourceLink>
        </p>
        <p>
          Skutečný rozpor panuje v otázce, co hladiny snižuje víc. Studie z jihozápadní Evropy našla většinu
          vrtů beze změny, globální studie rychlý pokles ve více než třetině podzemních nádrží. Obě
          mohou platit zároveň. Globální práce počítá celé nádrže, evropská jednotlivé vrty, a rychlé
          poklesy se soustřeďují do suchých oblastí se zavlažovaným zemědělstvím. Střední Evropa leží mezi oběma
          obrazy. V Německu klesalo 48&nbsp;% vrtů a stoupalo 26&nbsp;%.{" "}
          <SourceLink id={jasechko}>(Jasechko a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DOI_10_1038_s43247_024_01554_w">(Chávez García Silva a kol. 2024)</SourceLink>{" "}
          <SourceLink id={ebeling}>(Ebeling a kol. 2025)</SourceLink>
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <h3 id="puda-a-doplnovani">Sušší půda a slabší doplňování</h3>
        <p>
          Oteplení ubírá vodu dřív, než se dostane ke studni. První krok zachytila studie, která přepočítala
          skutečné proudění vzduchu z let 2018 až 2022 v různě teplých světech. Tlakové výše a níže zůstaly na svých
          místech, změnila se jen teplota vzduchu a oceánů. Půdní model potom určil, kolik vody v zemi zbylo.
          Pro území Česka jsme výsledek vybrali ze zveřejněných map už v{" "}
          <Link className="text-link" href="/dusledky/sucho-a-odumirani-smrku/#podil-oteplovani">článku o smrcích</Link>.{" "}
          <SourceLink id="DOI_10_1029_2025EF007547">(Kettaren a kol. 2026)</SourceLink>
        </p>
        <p>
          Druhý krok popisuje česká studie, která porovnala doplňování podzemní vody ve dvou obdobích. To se přímo měřit nedá, a tak se odvozuje z množství vody, která z podzemí přitéká do řek. Graf ukazuje oba kroky pod sebou.
        </p>
        <Figure
          id="graf-oteplovani"
          file="oteplovani"
          height={390}
          alt="Horní část: v létě let 2018–2022 by v českých půdách chybělo 15 mm vody v klimatu bez oteplení (rozmezí 11 až 17) a 28 mm v dnešním klimatu (23 až 34). Dolní část: proti letům 1971–2010, která tvoří 100 %, přitékalo v letech 1981–2019 z podzemí do řek jen 88 až 93 % vody."
        >
          Prázdné sloupce jsou výpočty. V panelu A je sloupec průměrem pěti výpočtů a úsečka spojuje nejmenší
          a největší z nich. V panelu B ukazuje úsečka výsledky dvou metod. Panel A izoluje účinek oteplení,
          panel B srovnává dvě skutečná období a určení příčiny neobsahuje. Vyschlé studny nevyčísluje ani
          jeden. Graf sestavila Klimatologie.eu z{" "}
          <SourceLink id="DOI_10_5281_zenodo_18469055">dat Kettaren a kol. 2026</SourceLink> (CC BY 4.0) a z hodnot{" "}
          <SourceLink id={recharge}>Kašpárek a kol. 2022</SourceLink>.
        </Figure>
        <p>
          Zhruba polovina vody, která v českých půdách v těchto letech chyběla, připadá v prvním výpočtu na
          oteplení. Ve druhé studii kleslo doplňování o 7 až 12&nbsp;%, přestože srážek ubylo jen 1,6&nbsp;%. Průměrná teplota
          mezi oběma obdobími stoupla o 0,4&nbsp;°C. Déšť tedy pokles nevysvětlí a autoři ho přičítají vyšší teplotě, při níž se víc vody vypaří. Studie sleduje pozorované oteplení a podíl člověka na něm neurčuje.{" "}
          <SourceLink id="DATA_Dusledky_Sucho_Smrk_2026">(výpočet pro Česko)</SourceLink>{" "}
          <SourceLink id={recharge}>(Kašpárek a kol. 2022)</SourceLink>
        </p>
        <p>
          Nezávislý výpočet pro sucho 2022 dává stejný směr. Oteplení podle něj stálo za více než 30&nbsp;%
          síly a rozlohy evropského půdního sucha. Část účinku navíc vznikla už v předchozích měsících, kdy
          teplo vysušovalo půdu předem. Také tato práce končí u vody v půdě.{" "}
          <SourceLink id="DOI_10_1038_s41561_024_01559_2">(Bevacqua a kol. 2024)</SourceLink>
        </p>

        <h3 id="dve-studny">Dva anglické vrty</h3>
        <p>
          O krok dál, až k hladině, vedou dva vrty v anglické křídě s měřením od 19. století. Sucho podzemní
          vody v nich na přelomu 19. a 20. století zabíralo asi 10&nbsp;% měsíců. V letech 1974 až 2015 to bylo 21&nbsp;%
          v Chilgrove a 25&nbsp;% v Dalton Holme. Srážky se přitom dlouhodobě nezměnily a v okolí se
          významně nečerpalo. Autoři z toho usuzují na vyšší výpar kvůli oteplení. Sami dodávají, že podíl
          člověka formálně nevyčíslili. Druhou podobně dlouhou práci pro střední Evropu jsme nenašli.{" "}
          <SourceLink id={bloomfield}>(Bloomfield a kol. 2019)</SourceLink>
        </p>

        <h3 id="konec-retezce">Chybějící krok ke studnám</h3>
        <p>
          Doložená cesta od oteplení v Česku končí u slabšího doplňování podzemní vody. Procenta z předchozích
          odstavců nelze převést na počet vyschlých studní. Studna vysychá skokem, jakmile hladina překročí
          její dno, a stejný úbytek vody proto někde neznamená nic a jinde konec zásobování. Chybí i samotný
          počet vyschlých studní, se kterým by se dal výpočet porovnat.
        </p>
        <p>
          K odpovědi by byl potřeba model, který z počasí spočítá hladinu v českých vrtech, a k tomu soupis
          hloubek domácích studní. První část by šla spustit s dnešním počasím a potom s počasím bez oteplení.
          Podobné modely hladin v Německu existují a používají se pro výhled do budoucna.
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          Recenzovanou projekci hladin v českých studních jsme nenašli. Máme však tři podklady, které k ní
          směřují: vodu v české půdě, doplňování podzemní vody v Evropě a hladiny v německých vrtech. První dva
          jsou vztažené k tomu, o kolik se svět oteplí. Teplotu všichni počítají proti době před průmyslovou érou.
        </p>
        <h3 id="vyhled-doplnovani">Půda a doplňování</h3>
        <p>
          Horní část grafu ukazuje, kolik vody by v české půdě chybělo, kdyby se počasí let 2018 až 2022
          opakovalo v teplejším světě. Dolní část sleduje dlouhodobý průměr doplňování ve třech
          částech Evropy. Severská zahrnuje Skandinávii, vnitrozemská střední a východní Evropu.
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={500}
          alt="Horní část: v české půdě by při stejném počasí chybělo 28 mm vody v dnešním klimatu, 33 mm při oteplení o 2 °C, 52 mm při 3 °C a 72 mm při 4 °C. Dolní část: doplňování podzemní vody vzroste na severu o 3 až 14 %, ve vnitrozemské Evropě klesne o 5 % při oteplení o 1,5 a 2 °C a o 18 % při 3 °C, ve Středomoří klesne o 14, 16 a 35 %."
        >
          Všechny sloupce jsou výsledky modelů. V panelu A spojují úsečky nejmenší a největší z pěti
          výpočtů. Panel B ukazuje jen souhrnné hodnoty více modelů bez rozmezí. Kde se modely rozcházejí, popisuje odstavec pod grafem. Graf sestavila Klimatologie.eu z{" "}
          <SourceLink id="DOI_10_5281_zenodo_18469055">dat Kettaren a kol. 2026</SourceLink> a z hodnot{" "}
          <SourceLink id={kumar}>Kumar a kol. 2025</SourceLink>, obojí CC BY.
        </Figure>
        <p>
          Rozdíl mezi oteplením o 2 a o 3&nbsp;°C je v obou částech větší než rozdíl mezi dneškem a dvěma stupni.
          Při 3&nbsp;°C by doplňování kleslo aspoň o desetinu na 66&nbsp;% plochy vnitrozemské Evropy, při 1,5&nbsp;°C
          jen na 20&nbsp;%. Přímo ve střední Evropě vychází při nižším oteplení změna do pěti procent
          a modely se neshodnou ani na jejím směru. Jisté je tedy riziko při silném oteplení, nikoli přesná
          hodnota pro Česko.{" "}
          <SourceLink id={kumar}>(Kumar a kol. 2025)</SourceLink>
        </p>

        <h3 id="vyhled-hladiny">Hladiny v německých vrtech</h3>
        <p>
          Nejblíž k české studni má výpočet pro 118 mělkých vrtů v Německu. Program se naučil, jak hladina
          v každém vrtu v minulosti odpovídala na déšť a teplotu, a potom dostal počasí z klimatických modelů
          do roku 2100. Změnu vyjadřuje v procentech rozpětí mezi nejnižší a nejvyšší dosud naměřenou hladinou.
          Srovnává stav na konci století s rokem 2014.{" "}
          <SourceLink id={wunsch}>(Wunsch a kol. 2022)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="wunsch-podklad">
              <caption>Změna hladiny v německých vrtech mezi roky 2014 a 2100</caption>
              <thead>
                <tr>
                  <th scope="col">Budoucí emise</th>
                  <th scope="col">Podíl výsledků s průkaznou změnou</th>
                  <th scope="col">Typická změna podle klimatického modelu</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">nízké (RCP2.6)</th><td>6–8&nbsp;%</td><td>většinou neprůkazná</td></tr>
                <tr><th scope="row">střední (RCP4.5)</th><td>7&nbsp;%</td><td>−5 až −10&nbsp;% v pěti ze šesti modelů</td></tr>
                <tr><th scope="row">velmi vysoké (RCP8.5)</th><td>47&nbsp;%</td><td>−6 až −18&nbsp;%</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="wunsch-podklad">
            Procenta změny se vztahují k rozpětí dosud naměřených hladin, typická změna je prostřední hodnota
            vrtů s průkazným výsledkem. Rozmezí ukazuje rozdíly mezi šesti klimatickými modely.
            Zdroj: <SourceLink id={wunsch}>Wunsch a kol. 2022</SourceLink>.
          </figcaption>
        </figure>
        <p>
          O výsledku rozhodují emise. Při nízkých a středních zůstane většina vrtů bez průkazné změny, při velmi
          vysokých klesne hladina zhruba v polovině výpočtů. Pro studny je důležité, že nejnižší stavy klesají víc než
          průměr. Výpočet zahrnuje jen přímý účinek počasí. Kdyby lidé v suchých letech začali víc čerpat,
          třeba na zavlažování, hladina by klesla víc.{" "}
          <SourceLink id={wunsch}>(Wunsch a kol. 2022)</SourceLink>
        </p>
        <p>
          Které z těchto cest se Česko přiblíží, závisí na budoucích emisích, o domácích výpadcích však rozhodnou i obce.
          Vodovod do míst s mělkými studnami a pravidla pro čerpání za sucha lze zavést dřív, než se klima
          změní. Kolik vysychá samotná půda, rozebírá{" "}
          <Link className="text-link" href="/projekce/sucho-a-pudni-vlhkost/#cesko">článek o budoucím půdním suchu</Link>.
          Jak se měří srážky, na nichž všechny tyto výpočty stojí, popisují{" "}
          <Link className="text-link" href="/pozorovani/srazky-a-privalove-srazky/#srazkomery">Pozorování</Link>.
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Nejpevnější částí odpovědi jsou české hladiny, protože stojí na stovkách vrtů měřených stejným
          způsobem přes padesát let. Nejslabší je počet vyschlých studní, který v Česku nikdo nesleduje. Mezi
          oběma leží příčiny: vliv počasí na hladinu je doložený dobře, podíl oteplení jen pro půdu
          a doplňování, nikoli pro studny.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Měřicí vrt a domácí studna</h3>
          <p>
            Vrty ČHMÚ leží hlavně v říčních nánosech, kde bývá vody víc než na svazích a v tvrdých horninách.
            Studny na kopcích proto mohou klesat jinak, než ukazuje naše tabulka. Výběr 278 vrtů s dlouhým
            záznamem hustotu sítě snižuje. Kontrolou je srovnání s úředním hodnocením. Pro říjen 2026 vyšlo naším postupem
            76&nbsp;% vrtů s nízkou hladinou, ČHMÚ uvádí u všech svých vrtů 73&nbsp;%. Rozdíl vzniká jiným
            srovnávacím obdobím a tím, že počítáme s měsíčním průměrem.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={categories}>(ČHMÚ, kategorie)</SourceLink>
          </p>
          <h3>Srovnání roků</h3>
          <p>
            Mez nízké hladiny určují roky 1991–2020, do nichž patří i suchá léta 2018 a 2019. Srovnání starších
            a novějších průměrů na této volbě závisí, pořadí tří nejhorších let nikoli. Ověřili jsme ho
            i s obdobím 1971–2000 a 1971–2025. Rok 2026 nezahrnuje prosinec. Vliv čerpání a úprav řek na
            jednotlivé vrty jsme neodstraňovali.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <h3>Hlášení a novinové zprávy</h3>
          <p>
            Kalifornský systém je dobrovolný. Jeho správce upozorňuje na chybějící hlášení i na možné
            dvojí zápisy. Počet hlášení mohla ovlivnit také pomoc, kterou stát ohlášeným domácnostem nabízel.
            Časový průběh proto vypovídá víc než součet. Německá studie novin zachytila jen případy zajímavé pro
            tisk. U Žeretic a Plotišť vycházíme z novin, protože úřední zpráva stejně podrobná neexistuje.{" "}
            <SourceLink id={california}>(California DWR)</SourceLink>{" "}
            <SourceLink id={rickert}>(Rickert a kol. 2022)</SourceLink>
          </p>
          <h3>Podíl oteplování</h3>
          <p>
            Výpočet půdní vody používá jeden klimatický a jeden půdní model a předpokládá stejné
            proudění vzduchu. Nezjistí tedy, zda oteplení nemění četnost suchých období. Obě období v české studii doplňování
            se z větší části překrývají a každé bylo zpracováno trochu jinak, takže část rozdílu může pocházet z metody.
            Zjištění o dvou anglických vrtech nelze přenést na celou Evropu.{" "}
            <SourceLink id="DOI_10_1029_2025EF007547">(Kettaren a kol. 2026)</SourceLink>{" "}
            <SourceLink id={recharge}>(Kašpárek a kol. 2022)</SourceLink>{" "}
            <SourceLink id={bloomfield}>(Bloomfield a kol. 2019)</SourceLink>
          </p>
          <h3>Projekce</h3>
          <p>
            Německý model se učil z minulosti a u stavů, jaké dosud nenastaly, může chybovat. Vybrané vrty jsou
            jen ty, v nichž předtím dokázal hladinu dobře předpovědět, tedy místa s malým vlivem čerpání.
            Evropský výpočet doplňování se nejvíc rozchází právě ve střední Evropě, kde leží hranice mezi
            přibývajícími srážkami na severu a ubývajícími na jihu.{" "}
            <SourceLink id={wunsch}>(Wunsch a kol. 2022)</SourceLink>{" "}
            <SourceLink id={kumar}>(Kumar a kol. 2025)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V říjnu 2026 měly téměř tři čtvrtiny českých mělkých vrtů hladinu, jaká bývá jen asi v 15&nbsp;%
            případů. Rok 2026 byl podle našeho výpočtu nejhorší od roku 1971, těsně před roky 2018 a 2019. Hladina
            přitom v typickém vrtu chyběla jen asi 30 centimetrů do obvyklé říjnové hodnoty.{" "}
            <SourceLink id={october}>(ČHMÚ)</SourceLink>{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Vodu bere hlavně suchá zima a jaro, kdy se má podzemní voda doplnit, a studna na ně odpovídá
            s měsíčním až ročním zpožděním. Vyschne tam, kde nade dnem zbývá málo vody: v mělkých studnách,
            v tvrdých horninách s malou zásobou a v místech, kde se v okolí čerpá. V Žereticích sucho
            připravilo o vodu domy se studnami, zatímco domy na vodovodu ji měly.{" "}
            <SourceLink id={ebeling}>(Ebeling a kol. 2025)</SourceLink>{" "}
            <SourceLink id={vulnerability}>(Bruthans a kol. 2024)</SourceLink>{" "}
            <SourceLink id={zeretice}>(Jičínský deník)</SourceLink>
          </p>
          <p>
            Vyschlé studny Česko ani Německo nesčítá. Kalifornie, která hlášení sbírá, jich eviduje skoro šest tisíc a 86&nbsp;% z nich připadá na dvě vlny sucha. Výpadky zmenšuje druhý zdroj vody,
            údržba čerpadel a tam, kde se hodně čerpá, také menší odběr.{" "}
            <SourceLink id={california}>(California DWR)</SourceLink>{" "}
            <SourceLink id={ethiopia}>(MacAllister a kol. 2020)</SourceLink>{" "}
            <SourceLink id={pauloo}>(Pauloo a kol. 2020)</SourceLink>
          </p>
          <p>
            Oteplení v Česku vysušuje půdu a doplňování podzemní vody už kleslo o 7 až 12&nbsp;%. Počet studní,
            které kvůli němu vyschly, znám není. Při silném oteplení modely čekají ve střední a východní Evropě
            další pokles doplňování a v německých vrtech nižší hladiny. Při nízkých a středních emisích většina
            z nich průkaznou změnu neukazuje.{" "}
            <SourceLink id={recharge}>(Kašpárek a kol. 2022)</SourceLink>{" "}
            <SourceLink id={kumar}>(Kumar a kol. 2025)</SourceLink>{" "}
            <SourceLink id={wunsch}>(Wunsch a kol. 2022)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
