import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/snih-a-letni-prutoky";
const flowData = "DATA_CHMU_Prutoky_Historicka";
const snowData = "DATA_CHMU_Snih_Srazky_Historicka";
const ownData = "DATA_Dusledky_Snih_Prutoky_2026";
const jenicek2020 = "DOI_10_5194_hess_24_3475_2020";
const jenicek2021 = "DOI_10_1016_j_ejrh_2021_100899";
const jenicek2016 = "DOI_10_5194_hess_20_859_2016";
const langhammer2020 = "DOI_10_3390_w12082279";
const langhammer2025 = "DOI_10_1016_j_ejrh_2024_102101";
const uhlirska = "DOI_10_2478_johh_2018_0018";
const floriancic = "DOI_10_5194_hess_24_5423_2020";
const alps = "DOI_10_1088_1748_9326_adc824";
const avanzi = "DOI_10_1038_s43247_024_01222_z";
const godsey = "WEB_Godsey_2009_Disertace";
const gottlieb = "DOI_10_1038_s41586_023_06794_y";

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
      <figcaption>{children}</figcaption>
    </figure>
  );
}

function OwnFiles() {
  return (
    <>
      <a className="text-link" href={`${media}/leta.json`} download>Stáhnout údaje podle let (JSON)</a>
      {" · "}<a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout výpočty (JSON)</a>
      {" · "}<a className="text-link" href={`${media}/priprav.py`} download>Stáhnout skript přípravy dat (Python)</a>
      {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtů (Python)</a>
      {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
    </>
  );
}

function StudyFiles() {
  return (
    <>
      <a className="text-link" href={`${media}/data.json`} download>Stáhnout data s původem hodnot (JSON)</a>
      {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
    </>
  );
}

function Contents() {
  return (
    <details className="method-details">
      <summary>Obsah článku</summary>
      <nav aria-label="Části článku">
        <ul>
          <li>
            <a href="#vydra-2025">Vydra v létě 2025</a>
            <ul>
              <li><a href="#zima-a-jaro">Zima a jaro bez zásoby</a></li>
              <li><a href="#vodocet">Co měří vodoměrná stanice</a></li>
              <li><a href="#vypocet">Výpočet letního průtoku</a></li>
            </ul>
          </li>
          <li>
            <a href="#ceske-hory">Deset českých horských řek</a>
            <ul>
              <li><a href="#jaro">Duben a květen</a></li>
              <li><a href="#leto">Červen až srpen</a></li>
            </ul>
          </li>
          <li>
            <a href="#cesta">Jak sníh zásobuje letní řeku</a>
            <ul>
              <li><a href="#zasoba">Voda uložená ve sněhu</a></li>
              <li><a href="#podzemni-voda">Podzemní voda</a></li>
              <li><a href="#dest-misto-snehu">Déšť místo sněhu</a></li>
            </ul>
          </li>
          <li>
            <a href="#podoby">Kde a komu voda chybí</a>
            <ul>
              <li><a href="#zapad-a-vychod">Západní a východní hory</a></li>
              <li><a href="#nejnizsi-prutok">Nejnižší průtok léta</a></li>
              <li><a href="#ryby">Ryby v horských řekách</a></li>
              <li><a href="#lide">Odběry vody</a></li>
            </ul>
          </li>
          <li>
            <a href="#evropa-a-svet">Evropa a svět</a>
            <ul>
              <li><a href="#alpy">Nadmořská výška v Alpách</a></li>
              <li><a href="#pad">Povodí Pádu v roce 2022</a></li>
              <li><a href="#kalifornie">Suchá léta v Kalifornii</a></li>
              <li><a href="#srovnani">Srovnání studií</a></li>
            </ul>
          </li>
          <li>
            <a href="#co-rozhoduje">Co o letním průtoku rozhoduje</a>
            <ul>
              <li><a href="#letni-dest">Letní déšť</a></li>
              <li><a href="#nadrze">Zásoba v nádržích</a></li>
            </ul>
          </li>
          <li><a href="#vyvoj">Vývoj v čase</a></li>
          <li><a href="#rozpory">Přehledové studie a rozdíly výsledků</a></li>
          <li>
            <a href="#podil-cloveka">Podíl změny klimatu</a>
            <ul>
              <li><a href="#snih-a-clovek">Úbytek sněhu</a></li>
              <li><a href="#prutok-a-clovek">Průtok řek</a></li>
            </ul>
          </li>
          <li><a href="#vyhled">Výhled do konce století</a></li>
          <li><a href="#nejistoty">Nejistoty</a></li>
          <li><a href="#shrnuti">Shrnutí</a></li>
        </ul>
      </nav>
    </details>
  );
}

function VydraTable() {
  return (
    <figure className="method-data-output method-data-output--compact">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="vypocet-podklad">
          <caption>Průtok Vydry v Modravě v létě 2025</caption>
          <thead>
            <tr>
              <th scope="col">Měsíc</th>
              <th scope="col">Počet dní</th>
              <th scope="col">Průtok 2025 (m³/s)</th>
              <th scope="col">Průměr 1991–2020 (m³/s)</th>
              <th scope="col">Podíl</th>
            </tr>
          </thead>
          <tbody>
            <tr><th scope="row">červen</th><td>30</td><td>1,131</td><td>3,118</td><td>36&nbsp;%</td></tr>
            <tr><th scope="row">červenec</th><td>31</td><td>1,054</td><td>2,582</td><td>41&nbsp;%</td></tr>
            <tr><th scope="row">srpen</th><td>31</td><td>0,813</td><td>2,320</td><td>35&nbsp;%</td></tr>
            <tr><th scope="row">celé léto</th><td>92</td><td>0,998</td><td>2,669</td><td>37&nbsp;%</td></tr>
          </tbody>
        </table>
      </div>
      <figcaption id="vypocet-podklad">
        Měsíční hodnoty jsou průměry denních průtoků ze stanice číslo 135000. Průměry a podíly spočítala
        Klimatologie.eu.{" "}
        <SourceLink id={flowData}>(ČHMÚ, denní průtoky)</SourceLink>
      </figcaption>
    </figure>
  );
}

function StudyTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="srovnani-podklad">
          <caption>Zimní sníh a průtok řek v sedmi srovnáních</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Jak se pozná málo sněhu</th>
              <th scope="col">Sledovaný následek</th>
              <th scope="col">S čím se srovnává</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Zdroj</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Česko, 10 povodí, 1981–2025</th>
              <td>nejchudší čtvrtina zim</td>
              <td>průměrný průtok od června do srpna</td>
              <td>nejbohatší čtvrtina zim, stejný déšť</td>
              <td>−12&nbsp;% (−22 až −4)</td>
              <td><SourceLink id={ownData}>vlastní výpočet</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Česko, 59 povodí, 1980–2014</th>
              <td>nejchudší čtvrtina zim</td>
              <td>letní přítok podzemní vody do řeky (model)</td>
              <td>nejbohatší čtvrtina zim</td>
              <td>nižší ve 42 povodích</td>
              <td><SourceLink id={jenicek2020}>Jeníček a Ledvinka 2020</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Švýcarsko, 14 povodí, 1971–2012</th>
              <td>zásoba o 10&nbsp;% menší</td>
              <td>nejnižší průtok v červenci</td>
              <td>vztah mezi roky v témže povodí</td>
              <td>−6 až −9&nbsp;% nad 2 000 m, −2 až −5&nbsp;% v 1 500–2 000 m</td>
              <td><SourceLink id={jenicek2016}>Jeníček a kol. 2016</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Švýcarsko, 380 povodí, 2000–2018</th>
              <td>největší zásoba dané zimy</td>
              <td>nejnižší průtok od května do listopadu</td>
              <td>síla souvislosti, 0 žádná a 1 úplná</td>
              <td>méně než 0,17 pro sníh, 0,28 pro déšť</td>
              <td><SourceLink id={floriancic}>Floriancic a kol. 2020</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Rakousko a Švýcarsko, 149 povodí, 1961–2020</th>
              <td>aspoň 15 dní hluboko pod obvyklou zásobou</td>
              <td>sucho v řece v době tání</td>
              <td>podíl zim, po nichž nastalo</td>
              <td>18&nbsp;% ze všech povodí</td>
              <td><SourceLink id={alps}>Chartier-Rescan a kol. 2025</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Povodí Pádu, 38 míst, 2022</th>
              <td>zásoba o 82&nbsp;% menší</td>
              <td>množství vody za celý hydrologický rok</td>
              <td>průměr 2011–2021</td>
              <td>−58&nbsp;%</td>
              <td><SourceLink id={avanzi}>Avanzi a kol. 2024</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Sierra Nevada, 8 povodí, 10–33 let</th>
              <td>zásoba o 10&nbsp;% menší</td>
              <td>nejnižší průtok roku</td>
              <td>vztah mezi roky v témže povodí</td>
              <td>−9 až −22&nbsp;%</td>
              <td><SourceLink id={godsey}>Godsey 2009, kap. 3</SourceLink></td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Rozmezí v prvním řádku je 95% interval. U Švýcarska v prvním případě a u Kalifornie jde o rozdíly
        mezi povodími. Řádky měří různé vlastnosti průtoku v různých částech roku, proto z nich nelze
        sestavit pořadí.
      </figcaption>
    </figure>
  );
}

export function SnowRunoffConsequencesArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          Šumavskou Vydrou protékal v Modravě od června do srpna 2025 průměrně jeden metr krychlový vody
          za sekundu. V letech 1991 až 2020 to bývalo 2,67. Z 87 letních období, která jsou od roku 1931 změřená celá, bylo tohle na vodu nejchudší. Předcházela mu zima, v níž nad Modravou leželo ve sněhu nejvýš 50 mm vody
          místo obvyklých 179, a po ní suché jaro i léto.{" "}
          <SourceLink id={flowData}>(ČHMÚ, průtoky)</SourceLink>{" "}
          <SourceLink id={snowData}>(ČHMÚ, sníh a srážky)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Po zimě s málo sněhem teče českými horskými řekami v dubnu a květnu zhruba polovina vody, která
          jimi teče po zimě bohaté. Do léta rozdíl slábne. Při stejném dešti je průtok od června do srpna
          nižší asi o osminu a rozhoduje o něm hlavně letní déšť. Nejhlubší nedostatek vzniká, když chybí
          obojí. Vysoko v Alpách, kde sníh taje až do léta, a v Kalifornii, kde v létě téměř neprší, záleží na zimě víc. Lidský vliv na úbytek sněhu je vyčíslený mimo jiné pro povodí Dunaje, kam patří Morava. Pro letní průtok českých řek jsme takový výpočet nenašli.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>{" "}
          <SourceLink id={alps}>(Chartier-Rescan a kol. 2025)</SourceLink>{" "}
          <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024)</SourceLink>
        </p>
        <p>
          Výklad začíná na Vydře a pokračuje dalšími českými horami. Potom sleduje cestu vody ze sněhu do
          řeky, srovnává Česko s jinými horami a ukazuje, co nedostatek zmírní. Nakonec se ptá, jak se
          průtoky mění, jaký podíl na tom má člověk a co přinese konec století.
        </p>

        <Contents />

        <h2 id="vydra-2025">Vydra v létě 2025</h2>
        <h3 id="zima-a-jaro">Zima a jaro bez zásoby</h3>
        <p>
          Nedostatek vody se na Vydře rozhodoval půl roku předtím, než se projevil. Na nedaleké Filipově
          Huti se zhruba jednou za týden měří, kolik vody je ve sněhu uloženo. Údaj říká, kolik milimetrů vody by po
          roztátí zůstalo na zemi. Jeden milimetr znamená jeden litr na metr čtvereční. V únoru 2025 zásoba
          dosáhla 50 mm a začátkem března byla pryč. V běžném roce v téže době teprve vrcholí.{" "}
          <SourceLink id={snowData}>(ČHMÚ, vodní hodnota sněhu)</SourceLink>
        </p>
        <p>
          Chybějící sníh nenahradil déšť. Od prosince do srpna spadlo každý měsíc méně srážek, než je
          průměr. V únoru to bylo 13 mm místo 88, za duben a květen dohromady 92 mm místo 165. V létě
          napršely tři čtvrtiny obvyklého množství. Graf ukazuje všechny tři veličiny pod sebou, takže lze
          sledovat, kdy se která odchýlila.{" "}
          <SourceLink id={snowData}>(ČHMÚ, denní srážky)</SourceLink>
        </p>
        <Figure
          id="graf-vydra-2025"
          file="vydra-2025"
          height={600}
          alt="Tři grafy od listopadu 2024 do srpna 2025. Voda ve sněhu nepřekročila 50 mm a začátkem března zmizela, obvykle tehdy dosahuje asi 179 mm. Srážky byly od prosince do srpna každý měsíc pod průměrem. Průtok Vydry v dubnu nevystoupal k obvyklým sedmi metrům krychlovým za sekundu a zůstal nízký až do konce srpna."
        >
          Plné čáry a sloupce jsou měření. Čárkovaná čára je prostřední hodnota let 1991–2020 a světlý pás
          vymezuje polovinu let kolem ní. Vodorovné čárky u srážek jsou průměry za stejné období. Průtok je
          vyhlazený přes sedm dní. Graf sestavila Klimatologie.eu z otevřených dat ČHMÚ{" "}
          <SourceLink id={flowData}>(průtoky)</SourceLink>{" "}
          <SourceLink id={snowData}>(sníh a srážky)</SourceLink>, licence CC BY 4.0. <OwnFiles />
        </Figure>
        <p>
          Obvyklá dubnová vlna z tajícího sněhu na spodním grafu chybí. Řeka má v březnu krátký vrchol a pak
          klesá v době, kdy normálně stoupá. V dubnu a květnu jí protékalo 31&nbsp;% průměru. Slabší letní deště pak nedostatek nedohnaly.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="vodocet">Co měří vodoměrná stanice</h3>
        <p>
          Průtok udává, kolik metrů krychlových vody projde korytem za sekundu. Český hydrometeorologický
          ústav (ČHMÚ) na Vydře nepřetržitě zaznamenává výšku hladiny. K ní přiřazuje průtok podle křivky,
          kterou získal opakovaným měřením rychlosti proudu při různých stavech vody. Z denních hodnot
          vznikají průměry za měsíc nebo za léto.{" "}
          <SourceLink id={flowData}>(ČHMÚ, denní průtoky)</SourceLink>
        </p>
        <p>
          Stanice sečte všechnu vodu, která z plochy asi 90 km² odteče. Nerozliší, zda pochází ze sněhu,
          z podzemí, nebo z včerejšího deště. Neukáže ani, kolik vody se mezitím vypařilo. Podíl sněhu
          proto poznáme teprve z porovnání mnoha let. Vydra se k tomu hodí, protože nad stanicí nestojí
          přehrada, která by přítok zadržovala.{" "}
          <SourceLink id={langhammer2020}>(Langhammer a Bernsteinová 2020)</SourceLink>
        </p>

        <h3 id="vypocet">Výpočet letního průtoku</h3>
        <p>
          Hlavní číslo z úvodu lze zkontrolovat během několika minut. V otevřených datech ČHMÚ stačí
          stáhnout soubor denních průtoků stanice 135000 za rok 2025 a zprůměrovat hodnoty od 1. června do
          31. srpna. Tabulka ukazuje mezivýsledek po měsících. Protože měsíce nejsou stejně dlouhé, každý
          průměr se násobí počtem dní, výsledky se sečtou a vydělí 92.
        </p>
        <VydraTable />
        <p>
          Rozdíl proti průměru odpovídá za celé léto asi 13 milionům metrů krychlových vody, která řekou
          neprotekla. Průměr let 1991 až 2020 používáme proto, že k němu meteorologové vztahují dnešní
          počasí. Zahrnuje i suché roky na jeho konci, takže srovnání nedostatek nezveličuje. Celý záznam
          od roku 1931 ukazuje další graf.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-vydra-leta"
          file="vydra-leta"
          height={320}
          alt="Sloupcový graf letních průtoků Vydry v letech 1931 až 2025. Nejnižší jsou roky 2025 s hodnotou 1,00 a 1950 s hodnotou 1,04 metru krychlového za sekundu. Průměr let 1991 až 2020 je 2,67. Nejvyšší léta přesahují šest metrů krychlových za sekundu."
        >
          Výška sloupce je změřený průměrný průtok jednoho léta, svislá osa začíná na nule. Červeně jsou
          dvě nejslabší léta. V letech 1941–1948 měření chybí nebo není úplné. Graf sestavila
          Klimatologie.eu z dat ČHMÚ <SourceLink id={flowData}>(denní průtoky)</SourceLink>, licence
          CC BY 4.0. <OwnFiles />
        </Figure>
        <p>
          Podobně slabé bylo jen léto 1950. Třetí v pořadí, rok 2015, měl už o polovinu víc vody. Rok 2025
          byl tedy krajní případ. Zároveň ale do první osmičky patří také léta 2015, 2017, 2019 a 2003.
          K posouzení, zda za takovými lety stojí sníh, potřebujeme víc řek a víc zim.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="ceske-hory">Deset českých horských řek</h2>
        <h3 id="jaro">Duben a květen</h3>
        <p>
          Zimní sníh se nejsilněji pozná na jarním průtoku. Vybrali jsme deset horských povodí od Šumavy po
          Beskydy, která mají měření průtoku i sněhu od osmdesátých let. V každém jsme seřadili zimy podle
          největší zásoby vody ve sněhu a porovnali nejchudší čtvrtinu s nejbohatší. V chudých zimách
          ležela na horách průměrně třetina obvyklé zásoby, v bohatých téměř dvojnásobek. V dubnu a květnu
          po chudé zimě odteklo o 51&nbsp;% méně vody (39 až 59).{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Údaj v závorce je 95% interval. Získali jsme ho tak, že jsme celý výpočet čtyřtisíckrát zopakovali
          s náhodně vylosovanými roky. Říká, jak moc výsledek závisí na tom, které zimy se zrovna dostaly do
          záznamu. Losovali jsme vždy celé roky najednou, protože sousední hory mívají podobné počasí
          a deset řek není deset nezávislých pokusů.
        </p>

        <h3 id="leto">Červen až srpen</h3>
        <p>
          V červnu teče po chudé zimě už jen asi o čtvrtinu méně vody a v červenci rozdíl zmizí. Přímé srovnání za celé léto vychází na 11&nbsp;% méně vody, interval ale sahá od 28&nbsp;%
          méně po 12&nbsp;% více. V tak rozptýlených údajích se vliv sněhu ztrácí za deštěm.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Oba vlivy lze oddělit statistickým výpočtem. Hledá vztah, který by průtok každého léta odhadl
          z největší zásoby sněhu, z jarního a z letního deště. Potom se zeptáme, co by se změnilo, kdyby
          byl déšť stejný a lišil se jen sníh. Po chudé zimě pak vychází letní průtok o 12&nbsp;% nižší než
          po bohaté (4 až 22). Tyto tři údaje společně vysvětlí asi dvě třetiny rozdílů mezi léty.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-mesice"
          file="mesice"
          height={446}
          alt="Graf rozdílů průtoku po zimách s málo a hodně sněhem. V dubnu a květnu minus 51 procent, v červnu minus 24, v červenci plus 1 a v srpnu minus 12, poslední dva rozdíly nejsou průkazné. Při stejném dešti je celé léto o 12 procent slabší, v západních horách o 17. Poloviční letní déšť snižuje průtok o 47 procent."
        >
          Každá značka udává, o kolik procent byl průtok nižší nebo vyšší než ve srovnávaném stavu. Plné
          body jsou rozdíly spočítané přímo z měření. Prázdné body jsou odhady výpočtu, který odděluje sníh
          od deště. Vodorovné čáry jsou 95% intervaly. Když čára protíná nulu, rozdíl není průkazný. Graf
          sestavila Klimatologie.eu z dat ČHMÚ{" "}
          <SourceLink id={flowData}>(průtoky)</SourceLink>{" "}
          <SourceLink id={snowData}>(sníh a srážky)</SourceLink>, licence CC BY 4.0. <OwnFiles />
        </Figure>
        <p>
          Stejný obraz dává starší práce Michala Jeníčka a Ondřeje Ledvinky. Autoři v počítačovém modelu
          sledovali cestu vody v 59 českých horských povodích v letech 1980 až 2014. Po zimách chudých na
          sníh vyšel letní přítok podzemní vody do řek nižší ve 42 z nich. Rozdíl větší než 5 mm vody mělo
          jen 26 povodí. Oba výsledky spoléhají na měření ČHMÚ, liší se však postupem i výběrem
          řek.{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>{" "}
          <SourceLink id="DOI_10_5281_zenodo_3894699">(výstupy modelu)</SourceLink>
        </p>

        <h2 id="cesta">Jak sníh zásobuje letní řeku</h2>
        <h3 id="zasoba">Voda uložená ve sněhu</h3>
        <p>
          Sníh přesouvá vodu ze zimy do jara. Prosincový déšť je v horské řece za několik dní, prosincový sníh až po roztátí. Voda z tání navíc přichází v době, kdy rostliny teprve začínají vodu čerpat, takže se jí do řeky dostane větší díl než z letního deště. V 59 českých povodích spadla jako sníh pětina
          srážek, voda z tání však tvořila 26&nbsp;% ročního odtoku.{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>
        </p>
        <p>
          Kdy sníh roztaje a proč v teplejší zimě častěji prší, podrobně vysvětluje článek{" "}
          <Link className="text-link" href="/mechanismy/vznik-a-zanik-snehove-pokryvky-na-sousi/#teplota-a-tani">o vzniku a zániku sněhové pokrývky</Link>.
          Jak se zásoba měří a kolik jí v povodích bývá, popisuje{" "}
          <Link className="text-link" href="/pozorovani/snehova-pokryvka-a-permafrost/#zasoba-v-povodich">článek o sněhové pokrývce</Link>.
          Zde stačí sledovat, kudy voda dojde do léta.
        </p>
        <Figure
          id="schema"
          file="cesta"
          height={500}
          alt="Schéma. Po mrazivé zimě taje sníh v dubnu a květnu, část vody doplní podzemní zásobu a ta v létě prosakuje do řeky. Po mírné zimě voda odteče už během zimy a zásoba se doplní méně. Letní průtok nejvíc určuje letní déšť, výpar vodu odebírá."
        >
          Modrá cesta patří zimě s velkou zásobou sněhu, červená mírné zimě. Obě se setkávají v letní řece,
          kam přitéká i letní déšť. Schéma sestavila Klimatologie.eu podle prací citovaných v tomto
          oddílu, licence CC BY 4.0. <a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
        </Figure>

        <h3 id="podzemni-voda">Podzemní voda</h3>
        <p>
          Voda z dubnového tání sama do srpna v korytě nevydrží. Do léta ji přenese podzemí. Když sníh taje
          pomalu, část vody se vsákne do půdy a do rozpukané horniny. Odtud do potoka prosakuje týdny až
          měsíce, takže řeka teče i ve dnech, kdy neprší. Tomuto klidnému přítoku hydrologové říkají základní odtok. Jak se na podzemní vodě pozná sucho, ukazuje článek{" "}
          <Link className="text-link" href="/dusledky/sucho-a-voda-ve-studnich/">Sucho a voda ve studních</Link>.
        </p>
        <p>
          Původ podzemní vody dokážou rozlišit samotné molekuly. Zimní srážky mají méně těžkého kyslíku než
          letní déšť a tento rozdíl si voda nese i pod zemí. Na jizerskohorském povodí Uhlířská vědci
          sledovali složení srážek, potoka a podzemní vody v letech 2008 až 2016. Ve všech letech kromě dvou
          pocházela ze zimy a z tání víc než polovina vody, která podzemí doplnila. Je to výsledek z jednoho
          malého povodí, získaný však jinou cestou než průtoky a modely.{" "}
          <SourceLink id={uhlirska}>(Šanda a kol. 2019)</SourceLink>
        </p>
        <p>
          Po zimě s málo sněhem se podzemí doplní méně. Model to ukázal v 57 z 59 českých povodí. Do léta se však přenese jen část tohoto schodku, nižší letní přítok z podzemí vyšel ve 42 povodích. To odpovídá našemu měřenému rozdílu, který po červnu slábne. Podzemí tedy zimu v řece prodlužuje, většina sněhové vody z ní ale odteče dřív, než přijde srpen.{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>
        </p>

        <h3 id="dest-misto-snehu">Déšť místo sněhu</h3>
        <p>
          Nestačí, aby v zimě spadlo dost vody. Záleží také na tom, zda spadne jako sníh. Jeníček
          s Ledvinkou v modelu měnili teplotu, při které se srážky mění z deště ve sníh, a jejich množství
          ani teplotu vzduchu neměnili. Když víc srážek spadlo jako déšť, klesl letní odtok ve všech 59 povodích a v 56 z nich se méně doplnilo podzemí. Nedostatek vody pod stanovenou hranicí se v červnu prohloubil ve čtyřech povodích z pěti, v červenci a srpnu už jen zhruba v polovině.{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>
        </p>
        <p>
          Přesun do zimy je vidět i ve skutečných průtocích. Na osmi českých horských řekách bez velkých
          nádrží teklo po roce 1988 v březnu asi o polovinu víc vody než v předchozích desetiletích,
          v květnu naopak o 45&nbsp;% méně. Letní průtok klesl zhruba o třetinu. Zřetelnou změnu množství srážek autoři nenašli. Kolik z letního poklesu způsobil právě sníh, práce nevyčíslila. Vrátíme se
          k tomu u <a className="text-link" href="#vyvoj">vývoje v čase</a>.{" "}
          <SourceLink id={langhammer2020}>(Langhammer a Bernsteinová 2020)</SourceLink>
        </p>

        <h2 id="podoby">Kde a komu voda chybí</h2>
        <h3 id="zapad-a-vychod">Západní a východní hory</h3>
        <p>
          Stejně chudá zima se v létě projeví na Šumavě víc než v Beskydech. Jarní průtok po ní klesl ve
          všech deseti povodích. V létě se cesty rozešly. Na Vydře, Teplé Vltavě, Rolavě a Úpě byl průtok
          průkazně nižší, a to o pětinu až třetinu. V Jeseníkách a Beskydech rozdíl vyšel na obě strany
          a nikde nebyl průkazný.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-povodi"
          file="povodi"
          height={560}
          alt="Graf deseti povodí. V dubnu a květnu je průtok po chudé zimě nižší všude, od minus 34 procent na Branné po minus 62 procent na Ostravici. V létě je průkazně nižší jen na Vydře, Teplé Vltavě, Rolavě a Úpě, o 21 až 36 procent. Na Branné, Ostravici a Čeladence vychází letní průtok vyšší, rozdíl ale není průkazný."
        >
          Plné body ukazují rozdíl v dubnu a květnu, prázdné od června do srpna. Vodorovné čáry jsou 95%
          intervaly z losování zim. Jde o přímé srovnání chudých a bohatých zim, které vliv deště
          neodděluje. Graf sestavila Klimatologie.eu z dat ČHMÚ{" "}
          <SourceLink id={flowData}>(průtoky)</SourceLink>{" "}
          <SourceLink id={snowData}>(sníh a srážky)</SourceLink>, licence CC BY 4.0. <OwnFiles />
        </Figure>
        <p>
          Část rozdílu způsobila náhoda, protože po chudých zimách na Vydře napršelo i v létě o 15&nbsp;%
          méně. Proto jsme skupiny přepočítali na stejný déšť. V šesti západních povodích zůstal po chudé
          zimě letní průtok nižší o 17&nbsp;% (10 až 25). Ve čtyřech východních vyšlo jen 5&nbsp;%
          a interval zahrnuje i nulu.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Na stejnou hranici narazil i model 59 povodí. Ve východních Sudetech a v Západních Karpatech
          řídil základní odtok hlavně letní déšť, přestože tam sněhu leželo dost. Voda se tam podle autorů zdrží v podzemí kratší dobu. Jako možné příčiny uvádějí vnitrozemštější podnebí, strmější svahy a horninu. Beskydy tvoří flyš, tedy střídající se vrstvy pískovců a jílovců, západní hory hlavně žuly a přeměněné horniny.{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020, oddíly 3.2 a 4.3)</SourceLink>
        </p>

        <h3 id="nejnizsi-prutok">Nejnižší průtok léta</h3>
        <p>
          Průměr léta neřekne, jak málo vody teklo v nejhorších dnech. Právě ty jsou pro ryby i odběratele
          rozhodující. Nejnižší sedmidenní průměr byl po chudých zimách asi o desetinu nižší než po
          bohatých, rozdíl však průkazný není. Interval sahá od 23&nbsp;% méně po 6&nbsp;% více. Také tady má větší váhu déšť. Kdyby ho v létě spadla polovina, snížil by se nejslabší týden podle našeho výpočtu asi o 31&nbsp;%.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Zřetelnější je sníh v celkovém množství chybějící vody. Hydrologové sčítají, kolik vody pod
          stanovenou hranicí řece za léto scházelo, a říkají tomu nedostatkový objem. Po zimách chudých na
          sníh vyšel v modelu větší ve 47 z 59 českých povodí. Vody tak za celé léto schází víc, i když nejhlubší pokles bývá podobný.{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>
        </p>

        <h3 id="ryby">Ryby v horských řekách</h3>
        <p>
          Mělčí řeka se v létě snáz prohřeje, a to ohrožuje druhy zvyklé na chlad. Pstruh obecný potřebuje
          vodu většinou pod 17 °C. Na 32 z 35 sledovaných úseků českých řek dní s takovou vodou průkazně
          ubývá, typicky o tři za desetiletí. Výpočet vychází z teploty vzduchu a průtok do něj nevstupuje.
          Kolik chladných dní vzal řekám právě chybějící sníh, proto neříká. Měření, které by propojilo
          zásobu sněhu s počtem ryb v českých řekách, jsme nenašli.{" "}
          <SourceLink id="DOI_10_5194_hess_30_7601_2026">(Orság a kol. 2026)</SourceLink>
        </p>

        <h3 id="lide">Odběry vody</h3>
        <p>
          Lidí se slabá řeka dotkne, když z ní nemohou odebírat tolik vody jako obvykle. České úřady vydaná omezení odběrů zveřejňují, u jednotlivých případů ale důvod neuvádějí, takže podíl chybějícího sněhu z nich nezjistíme.{" "}
          <SourceLink id="WEB_MZE_Omezeni_Rijen_2026">(Ministerstvo zemědělství, přehled omezení)</SourceLink>{" "}
          Doloženou představu dává
          severní Itálie. V létě 2022 tam obce v povodí Pádu vydaly nejméně 886 omezení spotřeby vody.
          Týkala se víc než šesti milionů lidí a nejvíc jich přišlo poté, co na řekách skončilo slabé jarní
          tání.{" "}
          <SourceLink id={avanzi}>(Avanzi a kol. 2024)</SourceLink>
        </p>
        <p>
          V Česku se nedostatek dá změřit nepřímo, podle vody vypuštěné z přehrad. Státní podnik Povodí
          Vltavy přidal v srpnu 2025 do řek z nádrží 75 milionů metrů krychlových a od začátku roku
          250 milionů. Zásobní prostor Lipna byl v srpnu v průměru naplněný ze 71&nbsp;%, Orlíku z 52&nbsp;%. Na odběry v povodí to podle zprávy stačilo. Čísla popisují celé sucho roku 2025, podíl sněhu z nich určit nejde.{" "}
          <SourceLink id="WEB_MZe_Sucho_Srpen_2025">(Ministerstvo zemědělství, srpen 2025)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <h3 id="alpy">Nadmořská výška v Alpách</h3>
        <p>
          Vliv sněhu na řeku roste s výškou hor. Ukázalo se to na 149 rakouských a švýcarských povodích bez
          velkých zásahů člověka. Za sněhové sucho se tam počítalo období, kdy zásoba nejméně patnáct dní
          ležela hluboko pod obvyklou hodnotou. Celkem po něm v době tání přišlo sucho i v řece v 18&nbsp;%
          případů. Typicky trvalo asi osm týdnů, než se nedostatek do řeky přenesl.{" "}
          <SourceLink id={alps}>(Chartier-Rescan a kol. 2025)</SourceLink>
        </p>
        <Figure
          id="graf-alpy"
          file="alpy"
          height={270}
          alt="Vodorovné sloupce. Po sněhovém suchu nastalo sucho v řece v méně než 4 procentech případů pod 1300 metry, ve 23 procentech mezi 1300 a 1600 metry, ve 29 procentech nad 1900 metry a ve 37 procentech nad 1900 metry v povodích bez ledovců."
        >
          Délka sloupce udává podíl sněhových such, po nichž v témže roce přišlo sucho v řece. Popisky jsou
          průměrné nadmořské výšky povodí. Jde o zjištěné případy, rozpětí autoři neudávají. Pro pásmo
          1 600–1 900 m číslo v textu chybí. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={alps}>(Chartier-Rescan a kol. 2025)</SourceLink>, licence CC BY 4.0. <StudyFiles />
        </Figure>
        <p>
          Průměrná výška 59 zkoumaných českých povodí nepřesahuje 1 300 m. Všechna by tedy patřila do nejnižšího pásma grafu, což pomáhá pochopit, proč u nás vliv sněhu
          během léta vyprchá. Výška sama však nerozhoduje. Povodí Vydry leží v průměru výš než 1 000 m, tedy pořád v tomto pásmu, a na chudou zimu přesto reaguje zřetelně. V Alpách navíc část ztráty nahradí ledovce,
          které v teplém létě tají rychleji. V povodích bez nich se proto nedostatek přenášel častěji. Česko takovou pojistku nemá.{" "}
          <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>{" "}
          <SourceLink id={alps}>(Chartier-Rescan a kol. 2025)</SourceLink>
        </p>

        <h3 id="pad">Povodí Pádu v roce 2022</h3>
        <p>
          Když v horách chybí většina sněhu, nedostatek dojde až do nížiny. V povodí Pádu leželo na jaře
          2022 o 88&nbsp;% méně vody ve sněhu než v předchozích jedenácti letech. Na 38 místech říční sítě
          proteklo za celý rok v prostředním případě o 58&nbsp;% méně vody. Mírnější zimy 2012 a 2017, kdy
          chyběla necelá polovina sněhu, přinesly schodek asi čtvrtinový. Zimní srážky tehdy chyběly také,
          takže nejde o vliv samotného tepla.{" "}
          <SourceLink id={avanzi}>(Avanzi a kol. 2024)</SourceLink>
        </p>
        <p>
          Sníh tu pomáhá letní průtok i předpovědět. Březnová zásoba v italských Alpách vysvětlí přibližně polovinu rozdílů mezi červencovými průtoky Pádu v jednotlivých letech. Část této souvislosti vzniká tím, že se po zimě s málo sněhem z řeky víc odebírá. V roce 2022 byla zásoba nejnižší od roku 1930. Dolní Pád pak měl v létě asi o 30&nbsp;% méně vody než v druhém nejhorším roce záznamu, který
          začíná v roce 1807. První výsledek vychází ze sněhoměrných stanic, druhý z dlouhého záznamu průtoků.{" "}
          <SourceLink id="DOI_10_1088_1748_9326_acdb88">(Colombo a kol. 2023)</SourceLink>{" "}
          <SourceLink id="DOI_10_1126_sciadv_adg8304">(Montanari a kol. 2023)</SourceLink>
        </p>

        <h3 id="kalifornie">Suchá léta v Kalifornii</h3>
        <p>
          Nejsilněji řeky závisejí na zimě tam, kde v létě téměř neprší. V kalifornském pohoří Sierra Nevada
          s každou desetinou chybějícího sněhu klesal nejnižší průtok roku o 9 až 22&nbsp;%, podle povodí.
          Zároveň přicházel o tři až sedm dní dřív. Sníh tu nahrazuje letní déšť, který v Česku většinu
          rozdílů zakryje. Výpočetní model týchž řek dal odezvu slabší, 1 až 8&nbsp;%. Skutečná citlivost kalifornských řek tedy není známá přesně, směr je však v obou případech stejný.{" "}
          <SourceLink id={godsey}>(Godsey 2009, kapitola 3)</SourceLink>
        </p>

        <h3 id="srovnani">Srovnání studií</h3>
        <p>
          Každá práce měří sníh i průtok jinak. Tabulka jejich postupy klade vedle sebe, aby bylo vidět, co
          přesně se v kterém případě snížilo.
        </p>
        <StudyTable />
        <p>
          Napříč horami se opakuje jedno pravidlo. Čím výš povodí leží a čím sušší má léto, tím delší dobu
          a tím víc jeho řeka závisí na zimě. Česko leží na slabším konci. Silný jarní vliv je tu jistý,
          letní zbytek menší a místně rozdílný.
        </p>

        <h2 id="co-rozhoduje">Co o letním průtoku rozhoduje</h2>
        <h3 id="letni-dest">Letní déšť</h3>
        <p>
          O množství vody v české horské řece rozhoduje v létě hlavně to, kolik v létě naprší. Poloviční
          letní déšť by při stejném sněhu snížil průtok deseti povodí asi o 47&nbsp;% (44 až 50). Rozdíl
          mezi nejchudšími a nejbohatšími zimami znamená při stejném dešti čtvrtinu toho. Následující graf
          to ukazuje přímo na 45 létech Vydry. Stačí sledovat, jak body stoupají s deštěm, a potom porovnat
          plné a prázdné značky.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-dest-a-snih"
          file="dest-a-snih"
          height={420}
          alt="Bodový graf 45 let na Vydře. Letní průtok roste s letním deštěm. Léta po zimách s málo sněhem leží při podobném dešti většinou níž než léta po zimách bohatých. Rok 2025 je nejníž, s 74 procenty deště a 37 procenty průtoku. Rok 2015 měl 39 procent deště a 56 procent průtoku. Rok 2014 měl přes málo sněhu normální déšť i průtok."
        >
          Vodorovná osa udává déšť od června do srpna na Filipově Huti, svislá průtok Vydry v téže době.
          Obojí je v procentech průměru let 1991–2020. Plné body jsou léta po nejchudší čtvrtině zim,
          prázdné po nejbohatší. Svislá osa začíná na 20&nbsp;%. Všechny body jsou měření. Graf sestavila
          Klimatologie.eu z dat ČHMÚ <SourceLink id={flowData}>(průtoky)</SourceLink>{" "}
          <SourceLink id={snowData}>(sníh a srážky)</SourceLink>, licence CC BY 4.0. <OwnFiles />
        </Figure>
        <p>
          Chudá zima sama řeku v létě nevysuší. V letech 2014 i 2020 byla zásoba sněhu na Vydře pod třetinou
          průměru, v létě ale pršelo normálně. Průtok dosáhl 102 a 84&nbsp;% obvyklé hodnoty. Bohatá zásoba
          zase řeku před suchým létem neochrání úplně. Po sněhově nadprůměrné zimě 2019 a slabších letních
          deštích klesl průtok na 61&nbsp;%.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Nejméně vody teče, když se nedostatky sejdou. V létě 2015 spadlo na Vydru jen 39&nbsp;% obvyklého
          deště, řeka přesto udržela 56&nbsp;% průtoku. Léto 2025 bylo deštivější, a průtok přitom skončil
          na 37&nbsp;%. Obě zimy byly na sníh chudé, rok 2015 měl však téměř běžné jarní srážky. V roce 2025
          selhala zima, jaro i léto po sobě a řeka neměla z čeho čerpat. Zda by větší zásoba sněhu tehdy
          stačila, jednotlivý rok neprozradí.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h3 id="nadrze">Zásoba v nádržích</h3>
        <p>
          Přehrada dokáže část práce sněhu převzít. Zachytí jarní vodu a vypouští ji v létě. Účinek lze
          změřit pod Lipnem. Pro Vltavu ve Vyšším Brodě ČHMÚ zveřejňuje vedle skutečného měsíčního průtoku také neovlivněný. Ten odhaduje, kolik vody by řekou teklo bez nádrží, odběrů a vypouštění.{" "}
          <SourceLink id={flowData}>(ČHMÚ, neovlivněné a skutečné měsíční průtoky)</SourceLink>
        </p>
        <Figure
          id="graf-lipno"
          file="lipno"
          height={330}
          alt="Dvojice sloupců pro šest suchých let pod Lipnem. V roce 2003 by bez nádrže teklo 3,9 a skutečně teklo 8,1 metru krychlového za sekundu, v roce 2015 4,4 a 8,3, v roce 2017 4,2 a 8,2, v roce 2018 7,0 a 10,1, v roce 2019 5,0 a 8,5, v roce 2025 3,8 a 7,2."
        >
          Prázdné sloupce jsou vypočtený neovlivněný průtok, plné sloupce skutečně změřený. Obojí je průměr
          od června do srpna, svislá osa začíná na nule. Rozpětí neovlivněného průtoku ČHMÚ neudává. Graf
          sestavila Klimatologie.eu z dat ČHMÚ <SourceLink id={flowData}>(měsíční průtoky)</SourceLink>,
          licence CC BY 4.0. <OwnFiles />
        </Figure>
        <p>
          V létě 2025 teklo pod Lipnem téměř dvakrát víc vody, než by přitékalo přirozeně. Podobně nádrž
          pomohla v letech 2003, 2015 a 2017. Porovnáváme tutéž řeku ve stejném počasí, takže mezi oběma
          hodnotami se mění jen zásahy člověka. Pomoc má dvě meze. Slouží lidem a řece pod hrází, zatímco
          Vydra a další horské toky nad nádržemi zůstanou bez ní. A nádrž se musí na jaře naplnit, k čemuž
          je po zimě s málo sněhem méně příležitostí.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Měření sněhu může pomoci i jako včasné varování. Březnová zásoba napoví, zda je lepší vodu v nádrži na jaře podržet. Pro povodí Pádu takový odhad
          vysvětlí zhruba polovinu rozdílů, u nás by kvůli letnímu dešti řekl méně. Měření, které by
          ukázalo, kolik vody v suchém létě přidají změny lesa nebo mokřadů v českých horách, jsme nenašli.{" "}
          <SourceLink id="DOI_10_1088_1748_9326_acdb88">(Colombo a kol. 2023)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj v čase</h2>
        <p>
          Sněhu i letní vody v českých horách ubývá. V průměru deseti povodí klesala mezi roky 1981 a 2025
          největší zásoba sněhu o 17&nbsp;% průměru za desetiletí (6 až 28). Průtok v dubnu a květnu klesal
          o 13&nbsp;% (5 až 21) a od června do srpna o 10&nbsp;% (4 až 17). Letní ani jarní déšť se
          průkazně nezměnil. V letech 2021 až 2025 protékaly řekami v létě necelé dvě třetiny vody, na
          jakou byly zvyklé.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <Figure
          id="graf-vyvoj"
          file="vyvoj"
          height={690}
          alt="Čtyři časové grafy pro roky 1981 až 2025. Největší zásoba vody ve sněhu klesala o 17 procent průměru za deset let, letní déšť se průkazně nezměnil, průtok v dubnu a květnu klesal o 13 procent a průtok od června do srpna o 10 procent za deset let."
        >
          Každý bod je průměr deseti povodí v jednom roce, vyjádřený v procentech průměru let 1991–2020.
          Přímka je odhad dlouhodobé změny, v závorce je její 95% interval. Plná přímka značí průkaznou
          změnu, čárkovaná neprůkaznou. Některým povodím chybějí jednotlivé roky a Úpa má úplné údaje až
          z posledních desetiletí. Graf sestavila Klimatologie.eu z dat ČHMÚ{" "}
          <SourceLink id={flowData}>(průtoky)</SourceLink>{" "}
          <SourceLink id={snowData}>(sníh a srážky)</SourceLink>, licence CC BY 4.0. <OwnFiles />
        </Figure>
        <p>
          Stejný směr mají i starší práce. V patnácti horských povodích na českých hranicích se za poslední
          půlstoletí období nejnižších průtoků posunulo v osmi případech ze zimy do léta. Nejnižší stavy
          teplé poloviny roku přitom průkazně klesly jen v pěti. Pokles průměru je tedy zřetelnější než
          pokles nejhorších dnů. Část stanic mají tyto práce společnou s naším výběrem.{" "}
          <SourceLink id="DOI_10_3390_w12123575">(Vlach a kol. 2020)</SourceLink>
        </p>
        <p>
          Souběh poklesů neznamená, že letní vodu ubral jen sníh. Zopakovali jsme proto výpočet z{" "}
          <a className="text-link" href="#leto">oddílu o létě</a> a přidali do něj čas. Letní průtok klesal o 12&nbsp;% za
          desetiletí (5 až 17). Když se porovnávají roky se stejným sněhem a deštěm, zůstává z toho
          9&nbsp;% (6 až 13). Úbytek sněhu a kolísání deště tak vysvětlují jen asi pětinu poklesu.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Co způsobilo zbytek, náš výpočet neurčí. Teplejší vzduch odebírá z půdy a z rostlin víc vody a na Šumavě se změnil i les. Oba vlivy zkoumal model osmi českých horských povodí z roku 2025. Za
          hlavní příčinu rozdílů mezi vlhkými a suchými lety označil počasí. Rozpad lesa je v suchých
          letech zesiloval. Kolik procent letního poklesu na každý vliv připadá, studie nevyčíslila.{" "}
          <SourceLink id={langhammer2025}>(Langhammer a Bernsteinová 2025)</SourceLink>
        </p>

        <h2 id="rozpory">Přehledové studie a rozdíly výsledků</h2>
        <p>
          Shodu na tom, že méně sněhu znamená slabší jarní průtok, provází spor o léto. Přehled z roku 2022 popsal tři cesty, kterými se úbytek sněhu do řeky promítá. Mění se výpar během sněhové sezony, prudkost, s jakou voda do půdy přichází, a také to, zda přijde v době, kdy ji teplo a rostliny spotřebují. V 537 povodích Spojených států autoři
          navíc zjistili, že podíl sněhu souvisí s načasováním průtoku těsněji než s jeho množstvím. Kolik
          prací posoudili, neuvádějí a společný odhad nevypočítali. Systematický přehled zaměřený na letní
          průtoky jsme nenašli.{" "}
          <SourceLink id="DOI_10_1088_1748_9326_ac64b4">(Gordon a kol. 2022)</SourceLink>
        </p>
        <p>
          Nejostřejší rozdíl dělí dvě práce ze stejné země. Ve čtrnácti švýcarských povodích nejnižší
          červencový průtok na zimní zásobě výrazně závisel, a to hlavně nad 2 000 m. Větší soubor
          380 povodí našel jen slabou souvislost a silněji v něm působil déšť a výpar. Práce si přitom
          odporují méně, než se zdá. První sleduje červenec, druhá nejnižší průtok kdykoli od května do listopadu. Ten v nižších povodích přichází od srpna do října, kdy vliv sněhu už zeslábl. Rozdílnou definicí vysvětlují nesoulad i autoři druhé práce.{" "}
          <SourceLink id={jenicek2016}>(Jeníček a kol. 2016)</SourceLink>{" "}
          <SourceLink id={floriancic}>(Floriancic a kol. 2020)</SourceLink>
        </p>
        <p>
          České údaje tomuto vysvětlení odpovídají. Vliv sněhu je v dubnu velký, v červnu poloviční
          a v nejhorším letním týdnu ho prokázat nelze. Pro odpověď článku z toho plyne, že ke slovům
          „méně vody po zimě s málo sněhem“ vždy patří měsíc a místo. Rozhodlo by dlouhé měření původu
          vody ve více českých povodích, podobné tomu z Uhlířské, které by ukázalo, kolik sněhové vody
          řekou teče v každém týdnu léta.
        </p>

        <h2 id="podil-cloveka">Podíl změny klimatu</h2>
        <h3 id="snih-a-clovek">Úbytek sněhu</h3>
        <p>
          Lidský vliv je spolehlivě vyčíslený pro první krok, tedy pro sníh. Alexander Gottlieb a Justin
          Mankin spojili pozorování sněhu, teploty a srážek a porovnali je s klimatickými modely. Modely
          počítaly svět jednou se skleníkovými plyny a dalšími lidskými vlivy a podruhé jen s přirozenými
          vlivy. Rozdíl teplot a srážek mezi oběma světy pak odečetli od skutečných hodnot a odhadli, kolik
          sněhu by leželo bez člověka.{" "}
          <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024)</SourceLink>
        </p>
        <Figure
          id="graf-podil-cloveka"
          file="podil-cloveka"
          height={330}
          alt="Úbytek březnové zásoby vody ve sněhu připsaný člověku za deset let v období 1981 až 2020. Visla víc než 10 procent, Odra 7 až 8, Dunaj 6 až 7, Rhôna a Pád 3 až 4, Rýn 2 až 3 procenta. Jen u Visly a Dunaje se odhady shodují na úbytku."
        >
          Obdélník ukazuje, do kterého dílku barevné stupnice povodí v mapě studie patří. Hodnoty jsme
          odečetli z obrázku, šířka obdélníku proto není interval nejistoty. Plný obdélník znamená, že se
          na úbytku shodlo aspoň 80&nbsp;% odhadů. Všechny hodnoty jsou odhady modelů a pozorování a týkají
          se sněhu, úbytek průtoku vyčíslený není. Povodí Labe v mapě chybí. Graf sestavila Klimatologie.eu
          podle <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024, obr. 3e)</SourceLink>{" "}
          <SourceLink id="DOI_10_5281_zenodo_10035276">(soubor obrázku)</SourceLink>, licence CC BY 4.0. <StudyFiles />
        </Figure>
        <p>
          V povodí Dunaje, kam patří Morava, ubíral lidský vliv v letech 1981 až 2020 každých deset let 6 až
          7&nbsp;% březnového sněhu. U Odry vyšel úbytek podobný, jednotlivé odhady se tam ale na jeho směru
          neshodly dostatečně. Údaj pokrývá celé povodí od Alp po Karpaty, takže ho na moravské hory nelze
          přenést jako přesnou hodnotu. Pro Labe a Vltavu studie výsledek neukazuje. Výpočet zahrnuje lidský vliv na teplotu i na srážky.{" "}
          <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024)</SourceLink>
        </p>

        <h3 id="prutok-a-clovek">Průtok řek</h3>
        <p>
          U řek je lidský vliv doložený jinde než v Česku. V horách západu Spojených států připadlo na
          člověka až 60&nbsp;% změn z let 1950 až 1999. Autoři posuzovali zároveň načasování průtoku, zimní
          teploty a podíl sněhu na srážkách. S druhým klimatickým modelem vyšlo 35&nbsp;%. Porovnávali přitom
          skutečný vývoj s kolísáním, jaké by klima vytvořilo samo, a takovou souhru změn v něm nenašli.{" "}
          <SourceLink id="DOI_10_1126_science_1152538">(Barnett a kol. 2008)</SourceLink>
        </p>
        <p>
          Podobný otisk se našel i v celosvětovém souboru průtoků z let 1965 až 2014. Na pětině z deseti
          tisíc stanic se průkazně změnilo rozložení vody během roku. V Evropě se rozdíly mezi vodnatou
          a suchou částí roku častěji zmenšovaly než zvětšovaly, mimo jiné v Alpách. Severně od 50. rovnoběžky toto slábnutí autoři připsali změně klimatu způsobené člověkem. O množství letní vody
          v konkrétní české řece tento výsledek nevypovídá.{" "}
          <SourceLink id="DOI_10_1126_science_adi9501">(Wang a kol. 2024)</SourceLink>
        </p>
        <p id="konec-retezce">
          U českých letních průtoků tak doložená cesta končí před posledním krokem. Víme, že člověk ubírá sníh v povodí Dunaje a Visly. Víme také, že méně sněhu znamená slabší jaro a mírně slabší
          léto. Chybí výpočet, který by pro české hory porovnal průtok ve skutečném klimatu a v klimatu bez
          lidského vlivu. Musel by zahrnout i výpar, který podle našeho rozkladu může za větší díl poklesu
          než sníh. Úbytek sněhu z grafu proto na průtok nepřevádíme a suché léto 2025 za doklad změny
          klimatu nevydáváme.
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          Sněhu má v českých horách dál ubývat a s ním i jarní vody. Podle studie 59 povodí bude největší
          zásoba na konci století menší o 29&nbsp;% při nízkých emisích (scénář RCP2.6) a o 68&nbsp;% při
          velmi vysokých (RCP8.5). Srovnává se období 2070 až 2099 s lety 1980 až 2005. Jednotlivé
          klimatické výpočty dávají úbytek od 13 do 76&nbsp;%.{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021)</SourceLink>
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={420}
          alt="Horní část: největší zásoba sněhu v českých horách klesne při nízkých emisích o 29 procent, při velmi vysokých o 68 procent, jednotlivé výpočty dávají 13 až 76 procent. Dolní část: jarní odtok kvůli úbytku sněhu klesne při středních emisích na Dunaji o 41 procent, na Pádu o 40,5, na Volze o 39,5 a na Rýně o 33 procent."
        >
          Obě části ukazují vypočtenou budoucí změnu v procentech. Nahoře je zásoba sněhu v letech
          2070–2099 proti 1980–2005, čára s koncovými značkami spojuje nejmírnější a nejtěžší výpočet.
          Dole je odtok od dubna do července v letech 2070–2099 proti 1981–2020 podle scénáře SSP2-4.5 se
          středními emisemi. Jejich rozpětí text studie neudává. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 3.1 a 5)</SourceLink>{" "}
          <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024)</SourceLink>, licence CC BY 4.0. <StudyFiles />
        </Figure>
        <p>
          Velké evropské řeky mají přijít o značnou část jarní vody. Na Dunaji má při
          středních emisích úbytek sněhu snížit odtok od dubna do července o 41&nbsp;%, na Rýně
          o 33&nbsp;%. Výpočet mění jen sníh. Nepočítá s tím, že by na jaře víc pršelo, ani s tím, že by
          správci nádrží nebo zemědělci své hospodaření upravili. Skutečný průtok se proto může změnit
          méně i více.{" "}
          <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024)</SourceLink>
        </p>
        <p>
          Pro české léto je výhled méně jasný. V mnoha horských povodích vyšel budoucí průtok od června do října beze změny nebo mírně vyšší, protože většina klimatických výpočtů přidává srážky. V sušších variantách
          nedostatek vody roste. Rozhoduje tedy totéž co dnes. Rozpětí scénářů, metodu i srovnání se
          Švýcarskem rozebírá článek{" "}
          <Link className="text-link" href="/projekce/letni-prutok/">o letním průtoku řek na konci století</Link>, délku sněhové
          sezony článek <Link className="text-link" href="/projekce/snih-v-ceskych-horach/">o sněhu v českých horách</Link>. Obě
          studie počítají s povodími v dnešní podobě, bez nových nádrží a změn odběrů.{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Jarní rozdíl po chudé zimě je velký, najdeme ho ve všech povodích a potvrzují ho nezávislé
          postupy. Letní rozdíl je menší než kolísání deště, a proto závisí na výběru řek i na způsobu
          výpočtu. Nejslabším místem je měření sněhu, protože jedna stanice zastupuje celé povodí. Podíl
          člověka na českém letním průtoku zatím nikdo nevyčíslil.
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <h3>Jedna stanice za celé povodí</h3>
          <p>
            Každé povodí v našem výpočtu zastupuje jedna stanice, kde se sníh měří přibližně jednou za
            týden. Hřebeny a severní svahy mívají sněhu víc než louka u stanice. Pokud stanice zásobu
            povodí nevystihuje, vliv sněhu na průtok vyjde spíš slabší, než je. Srovnání chudých a bohatých
            zim na to doplácí méně, protože potřebuje jen správné pořadí zim. Totéž platí pro déšť, bouřka
            může stanici minout.
          </p>
          <h3>Nízké průtoky</h3>
          <p>
            Při nízké hladině znamená centimetr výšky velký rozdíl v průtoku a koryto se po povodni může
            změnit. ČHMÚ proto křivku mezi hladinou a průtokem opravuje novými měřeními. Chybu jednotlivých
            denních hodnot otevřený soubor neudává. Pořadí roků 2025 a 1950, které se liší o 4&nbsp;%,
            proto nelze pokládat za jisté.{" "}
            <SourceLink id={flowData}>(ČHMÚ, denní průtoky)</SourceLink>
          </p>
          <h3>Výběr řek a roků</h3>
          <p>
            Vybrali jsme povodí s dlouhým měřením a s použitelnou stanicí v okolí, nikoli náhodný vzorek
            českých řek. V některých chybějí jednotlivé roky, Úpa má 35 úplných let. Do osmdesátých let
            patří několik zim s mnoha sněhem, na začátku záznamu tak přispívají k prudkému poklesu. Výpočet
            předpokládá, že se průtok mění s logaritmem úměrně sněhu a dešti a že jejich vlivy na sobě
            nezávisejí. Ve skutečnosti může mít chudá zima větší váhu právě v suchém létě, jak naznačuje
            rok 2025.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <h3>Nezávislost prací</h3>
          <p>
            Náš výpočet, model 59 povodí i rozbory Jakuba Langhammera a Vojtěcha Vlacha používají síť ČHMÚ
            a zčásti stejné řeky. Jejich shoda proto ověřuje postup, nikoli samotná měření. Nezávislý
            základ mají izotopy z Uhlířské a zahraniční soubory. Švýcarské stanice se mohou opakovat i v alpském souboru.
          </p>
          <h3>Podíl člověka na sněhu</h3>
          <p>
            Odhad pro velká povodí spojuje několik souborů pozorování sněhu, které se v horách rozcházejí.
            Pro povodí středních šířek vyšel průměrný lidský vliv −4,1&nbsp;% za desetiletí se směrodatnou
            odchylkou 3,4. Pro samotné hory v Česku je síť bodů, s níž studie pracuje, příliš hrubá. Dílek
            má asi 50 km. Vysočiny typu Šumavy v něm splývají s okolím.{" "}
            <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024)</SourceLink>
          </p>
          <h3>Les a výpar</h3>
          <p>
            V povodí Vydry od devadesátých let výrazně ubylo lesa, v ostatních povodích měření změnu takového rozsahu nezachytilo. Bez stromů se mění
            ukládání sněhu, tání i výpar. V porovnání chudých a bohatých zim se tento vliv může s časem
            smísit, protože bohaté zimy byly častější na začátku záznamu. Přímé dlouhodobé měření výparu
            v těchto povodích, které by ho oddělilo, nemáme.{" "}
            <SourceLink id={langhammer2020}>(Langhammer a Bernsteinová 2020)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Vydrou v Modravě tekl v létě 2025 průměrně jeden metr krychlový vody za sekundu, 37&nbsp;%
            průměru let 1991 až 2020 a nejméně z 87 změřených letních období. Nestačil k tomu samotný nedostatek
            sněhu. Chyběla zimní zásoba, jarní srážky i část letního deště. V letech 2014 a 2020 bylo sněhu
            podobně málo, v létě ale normálně pršelo a řeka klesla jen málo nebo vůbec.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
          </p>
          <p>
            Po zimě s málo sněhem teče českými horskými řekami v dubnu a květnu asi o polovinu méně vody
            než po bohaté. Rozdíl se zmenšuje a při stejném dešti činí za celé léto 12&nbsp;% (4 až 22).
            V západních horách je větší, v Jeseníkách a Beskydech se neprokázal. Totéž rozdělení našel jinak postavený model 59 povodí. Do léta vodu ze sněhu přenáší podzemí, které se po chudé
            zimě doplní méně.{" "}
            <SourceLink id={jenicek2020}>(Jeníček a Ledvinka 2020)</SourceLink>
          </p>
          <p>
            Ve vysokých Alpách, v povodí Pádu a v Kalifornii řeky na zimě závisejí víc. Letní nedostatek
            tam zasáhl i miliony obyvatel. V Česku ho pod velkými přehradami zmírňují zásoby v nádržích,
            pod Lipnem teklo v létě 2025 téměř dvakrát víc vody než přirozeně. Horským tokům nad nimi
            nepomohou.{" "}
            <SourceLink id={alps}>(Chartier-Rescan a kol. 2025)</SourceLink>{" "}
            <SourceLink id={avanzi}>(Avanzi a kol. 2024)</SourceLink>{" "}
            <SourceLink id={flowData}>(ČHMÚ, měsíční průtoky)</SourceLink>
          </p>
          <p>
            Od osmdesátých let v českých horách ubývá sněhu, jarní i letní vody. Změna sněhu a deště však
            vysvětlí jen asi pětinu letního poklesu, zbytek nejspíš souvisí s výparem a s proměnou lesa.
            V povodí Dunaje ubíral lidský vliv 6 až 7&nbsp;% březnového sněhu za desetiletí. Pro letní průtok českých řek jsme takové číslo nenašli. K jeho získání je třeba spočítat, kolik vody by v nich
            teklo v klimatu bez lidského vlivu, a výpar v horách soustavně měřit. Sněhu a jarní vody má do
            konce století dál ubývat, o létě rozhodne déšť.{" "}
            <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>{" "}
            <SourceLink id={gottlieb}>(Gottlieb a Mankin 2024)</SourceLink>{" "}
            <SourceLink id={jenicek2021}>(Jeníček a kol. 2021)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
