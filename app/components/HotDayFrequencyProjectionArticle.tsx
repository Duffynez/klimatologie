import Image from "next/image";
import Link from "next/link";
import frequency from "../../public/media/projekce/cetnost-mimoradne-horkych-dnu/cetnost.json";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/cetnost-mimoradne-horkych-dnu";
const dataset = "DOI_10_5285_93d1b84fbb144901809eaf67b35eb5c4";
const chapter = "DOI_10_1017_9781009157896_013";
const decimal = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

function FrequencyFigure() {
  return (
    <>
      <figure id="graf" className="article-figure max-w-xl">
        <Image className="article-figure__media" width={416} height={306} unoptimized
          src={`${media}/cetnost-vedra.svg`}
          alt="Výchozí četnost je jeden rok z deseti. Při oteplení o 1,5 °C vychází 4,1 roku z deseti, při 2 °C 5,6 a při 4 °C už 9,4. Přesné hodnoty jsou v tabulce pod grafem." />
        <figcaption>
          Jak často nejteplejší den roku překoná místní hranici z let 1850–1900. Bod označuje střední odhad pro světovou
          pevninu, úsečka prostředních 90 % modelových odhadů. První řádek ukazuje četnost, podle které jsme hranici určili.
          Graf připravil web Klimatologie.eu. <SourceLink id={dataset}>Data k obr. SPM.6a publikovali Chao Li a Mathias Hauser (2021, CC BY 4.0)</SourceLink>.
        </figcaption>
      </figure>
      <details className="method-details">
        <summary>Číselné hodnoty a původní data</summary>
        <table className={styles.table}>
          <caption>Počet let s překročením hranice za desetiletí</caption>
          <thead>
            <tr>
              <th scope="col">Globální oteplení</th>
              <th scope="col" className="whitespace-nowrap">Medián</th>
              <th scope="col">5.–95. percentil</th>
            </tr>
          </thead>
          <tbody>
            {frequency.levels.map(row => (
              <tr key={row.warming}>
                <th scope="row">+{row.warming.toLocaleString("cs-CZ")} °C</th>
                <td>{decimal.format(row.median)}</td>
                <td>{decimal.format(row.low)}–{decimal.format(row.high)}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          V původním souboru najdete ve sloupci <code>warming_level</code> oteplení vůči letům 1850–1900.
          Sloupce <code>50th</code>, <code>5th</code> a <code>95th</code> obsahují střední odhad a obě meze rozpětí.
          Archiv zahrnuje i úroveň 3 °C. <a href={`${media}/TXx_freq_change_10_year_event.csv`} download>Stáhnout původní CSV</a>
          {" · "}<a href={`${media}/cetnost.json`} download>Data grafu s původem a licencí (JSON)</a>
        </p>
      </details>
    </>
  );
}

export function HotDayFrequencyProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="hranice">Jak se určí místní hranice desetiletého vedra?</h2>
        <p className="article-prose__intro">
          Z denních měření teploty na stanici vybereme pro každý rok jedinou hodnotu, nejvyšší teplotu vzduchu
          naměřenou za celý rok. I léto se třemi vlnami veder tak zastupuje jedno číslo. Získáme řadu ročních maxim,
          ve které můžeme porovnat i nejteplejší léta mezi sebou. Jak stanice zaznamenává denní maximum, popisuje
          naše <Link href="/pozorovani/vlny-veder/#mereni-teploty">pozorování vln veder</Link>. <SourceLink id="DOI_10_1029_2019jd032263">(Dunn a kol. 2020)</SourceLink>
        </p>
        <p>
          Pro projekci vybrali vědci roční maxima stejným způsobem z denních teplot, které klimatické modely spočítaly
          pro období 1850–1900. Každý model rozděluje pevninu na síť polí. Pro každé pole vědci odhadli, jak jsou
          jeho roční maxima rozložena. Z tohoto rozdělení lze vyčíst, v jaké části let zůstane nejteplejší den pod
          zvolenou teplotou. Jako hranici desetiletého vedra vybrali teplotu, pod níž podle odhadu leží 90 % ročních
          maxim. Zbývající desetina ji přesahuje. V horách a v nížině tak mohou vyjít dvě různé teplotní hranice,
          které na obou místech odpovídají stejně vzácnému vedru. <SourceLink id="DOI_10_1175_JCLI_D_19_1013_1">(Li a kol. 2021, oddíl 2b)</SourceLink> <SourceLink id={chapter}>(IPCC 2021, obr. 11.6)</SourceLink>
        </p>
        <h3 id="vypocet">Co ukáže stejná hranice ve světě teplejším o 2 °C?</h3>
        <p>
          V modelovém výpočtu vědci vyhledají období, kdy je Země jako celek dlouhodobě o 2 °C teplejší než v letech
          1850–1900. Pro toto období znovu určí rozdělení ročních maxim v každém poli pevniny. Místní hranici ponechají
          na původní teplotě. Z nového rozdělení pak odečtou, v jakém podílu let ji nejteplejší den překoná.
          Záleží přitom i na létech, kdy dříve chybělo k hranici jen málo. Stačí malé zvýšení teploty nejteplejšího dne
          a takový rok se započítá také. Jak vyšší výchozí teplota promění průběh horkých dnů, ukazuje
          náš <Link className="text-link" href="/mechanismy/mechanismy-vln-veder/#teplotni-posun">článek o vlnách veder</Link>. <SourceLink id={chapter}>(IPCC 2021, oddíl 11.3)</SourceLink>
        </p>
        <p>
          Jak z místních četností vznikne jedno číslo? Vědci shrnou výsledky pro pevninu pomocí mediánu,
          tedy prostřední hodnoty po seřazení. Také pro porovnání modelů uvádí IPCC prostřední odhad.
          Při oteplení o 2 °C tak vychází <strong>5,57násobek původní četnosti</strong>. Výchozí pravděpodobnost
          překročení byla 10 % za rok. Vynásobením číslem 5,57 dostaneme 55,7 %. Takové vedro bychom tedy čekali
          v necelých šesti letech z deseti. V grafu to ukazuje bod na řádku +2 °C. <SourceLink id={chapter}>(IPCC 2021, obr. 11.6)</SourceLink> <SourceLink id={dataset}>(Li a Hauser 2021, data k obr. SPM.6a)</SourceLink>
        </p>
        <FrequencyFigure />
        <h2 id="pulstupen">Co změní další půlstupeň oteplení?</h2>
        <p>
          Při globálním oteplení o 1,5 °C vychází roční pravděpodobnost překročení původní hranice přibližně na 41 %.
          Při 2 °C už přesahuje polovinu. Rozdíl půl stupně v globálním průměru tu znamená asi o 15 procentních bodů vyšší
          pravděpodobnost mimořádně horkého dne v daném roce. Kdy by svět jednotlivých úrovní oteplení dosáhl, závisí
          i na budoucích emisích. Časová období pro různé emisní scénáře srovnává <Link className="text-link" href="/projekce/globalni-otepleni/#graf">projekce globálního oteplení</Link>. <SourceLink id={dataset}>(Li a Hauser 2021)</SourceLink>
        </p>
        <h3 id="mereni">Překračují se dřívější hranice častěji už v měřeních?</h3>
        <p>
          Francisco Estrada a jeho kolegové zkoumali tutéž otázku na ročních maximech ze stanic v databázi HadEX3.
          Místní desetiletou hranici odvodili pro roky 1961–1990. Z měření pak odhadli pravděpodobnost jejího překročení
          v klimatu roku 2018. V části Evropy vyšla nejméně pětkrát vyšší než ve výchozím období, zatímco na východě
          Kanady byla změna mnohem menší. Stanice tak dokládají, že se dříve vzácné horko může vracet podstatně častěji
          a že se velikost změny liší místo od místa. Číselné odhady IPCC v našem grafu se vztahují ke starším hranicím
          z let 1850–1900. <SourceLink id="DOI_10_1038_s41598_022_27220_9">(Estrada a kol. 2023, obr. 1A)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Jak číst rozpětí u jednotlivých odhadů?</summary>
          <p>
            Při oteplení o 2 °C leží prostředních 90 % modelových odhadů mezi 3,77 a 6,03 roku s překročením za desetiletí.
            Rozpětí ukazuje, jak se při stejném globálním oteplení liší výpočty pro pevninu. Na jediné stanici může
            být četnost jiná. Také pořadí horkých a chladnějších let může způsobit, že dvě po sobě jdoucí desetiletí
            mají různý počet překročení. <SourceLink id={chapter}>(IPCC 2021, obr. 11.6)</SourceLink> <SourceLink id={dataset}>(Li a Hauser 2021)</SourceLink>
          </p>
        </details>
        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion"><p>
          Vedro, které v letech 1850–1900 na daném místě připadalo průměrně na jeden rok z deseti, by se při globálním
          oteplení o 1,5 °C objevovalo asi ve čtyřech letech z deseti. Při oteplení o 2 °C by se původní hranice
          překračovala už ve většině let, v přepočtu 5,6 roku za desetiletí. Při 4 °C vychází střední odhad pro světovou
          pevninu na 9,4 roku z deseti. Každý rok se počítá jednou podle svého nejteplejšího dne. <SourceLink id={dataset}>(IPCC 2021, obr. SPM.6a)</SourceLink>
        </p></div>
      </div>
    </article>
  );
}
