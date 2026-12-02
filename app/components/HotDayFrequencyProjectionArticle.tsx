import Image from "next/image";
import Link from "next/link";
import frequency from "../../public/media/projekce/cetnost-mimoradne-horkych-dnu/cetnost.json";
import { SourceLink } from "./SourceLink";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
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
          naměřenou za celý rok. I léto se třemi vlnami veder tak zastupuje jedno číslo. Když roční maxima
          seřadíme podle velikosti, můžeme zjistit, jakou teplotu překonaly jen nejteplejší roky. Jak stanice zaznamenává denní maximum, popisuje
          naše <Link href="/pozorovani/vlny-veder/#mereni-teploty">pozorování vln veder</Link>. <SourceLink id="DOI_10_1029_2019jd032263">(Dunn a kol. 2020)</SourceLink>
        </p>
        <p>
          Vezměme skutečná měření z pražského Klementina. Z třiceti ročních maxim za období 1961–1990 jsme vybrali
          hranici, nad kterou ležela právě tři z nich. Když je seřadíme od nejnižšího, je na 27. místě 34,4 °C.
          Tepleji bylo v letech 1974, 1983 a 1984. Právě poslední dva roky ukazují, co znamená „jednou za deset let“.
          Jde o průměrnou četnost a dvě překročení mohou přijít hned po sobě. <SourceLink id="DATA_CHMU_Klementinum_TMA">(ČHMÚ, denní maxima v Klementinu)</SourceLink>
        </p>
        <p>
          Co zjistíme, když hranici necháme na 34,4 °C a stejným způsobem projdeme dalších třicet let?
          V letech 1991–2020 ji nejteplejší den roku překonal osmnáctkrát. V grafu lze každý z těchto roků najít.
          Výsledek platí pro tuto městskou stanici. V měření se vedle širší změny klimatu projevují i místní podmínky,
          například poloha uvnitř pražské zástavby. <SourceLink id="DATA_CHMU_Klementinum_TMA">(ČHMÚ, vlastní výpočet ze staničních dat)</SourceLink> <SourceLink id="WEB_Cesky_hydrometeorologicky_us_Historicka_stanice_Klementinum_34332b46">(ČHMÚ, historie stanice)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf-klementinum" src={`${media}/klementinum.svg`} height={266}
          alt="Roční maxima v pražském Klementinu. Přerušovanou hranici 34,4 °C překročily tři ze třiceti let v období 1961–1990 a osmnáct ze třiceti let v období 1991–2020."
          dataHref={`${media}/klementinum.csv`} dataLabel="Stáhnout 60 ročních maxim s daty měření (CSV)">
          Jeden bod je nejvyšší denní maximum v kalendářním roce. Kosočtverce označují roky, kdy teplota překročila
          vodorovnou čáru. Rok s maximem přesně 34,4 °C zůstává na čáře. Klimatologie.eu zpracovala
          <SourceLink id="DATA_CHMU_Klementinum_TMA"> denní měření ČHMÚ (CC BY 4.0)</SourceLink>. <a className="text-link" href={`${media}/klementinum.py`} download>Stáhnout postup výpočtu (Python)</a>.
        </ProjectionStudyFigure>
        <h3 id="mistni-hranice">Jak se místní hranice určí na celé pevnině?</h3>
        <p>
          Pro světovou projekci potřebujeme určit hranici také tam, kde v 19. století žádná stanice neměřila.
          V hodnocení Mezivládního panelu pro změnu klimatu (IPCC) se proto používají denní teploty, které
          klimatické modely spočítaly pro roky 1850–1900.
          Každý model rozděluje pevninu na síť polí. Pro každé pole vyberou vědci z každého roku nejteplejší den.
          Z těchto hodnot pak odhadnou, s jakou pravděpodobností může roční maximum překonat různé teploty.
          Jako hranici desetiletého vedra vyberou tu, u níž odhad vychází na 10 % za rok. Hora i nížina tak mají
          vlastní teplotní hranici, která v místním klimatu označuje stejně vzácnou událost. <SourceLink id="DOI_10_1175_JCLI_D_19_1013_1">(Li a kol. 2021, oddíl 2b)</SourceLink> <SourceLink id={chapter}>(IPCC 2021, obr. 11.6)</SourceLink>
        </p>
        <h3 id="vypocet">Co ukáže stejná hranice ve světě teplejším o 2 °C?</h3>
        <p>
          Jak najít svět teplejší o dva stupně, když se modely oteplují různým tempem? Chao Li a jeho kolegové
          v každém výpočtu zprůměrovali globální teplotu za 31 let. Potom posunuli začátek i konec období o rok
          a průměr spočítali znovu. Tak našli prvních 31 let, kdy bylo v průměru o více než dva stupně tepleji
          než v letech 1851–1900. Díky tomu mohli porovnat modely při stejném oteplení, i když ho každý dosáhl jindy.
          V souhrnném grafu IPCC se oteplení počítá vůči letům 1850–1900. <SourceLink id="DOI_10_1175_JCLI_D_19_1013_1">(Li a kol. 2021, oddíl 2b)</SourceLink> <SourceLink id={dataset}>(IPCC 2021, obr. SPM.6a)</SourceLink>
        </p>
        <p>
          Pro teplejší období vědci znovu určí rozdělení ročních maxim v každém poli pevniny. Místní hranici ponechají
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
        <h3 id="oblastni-rozdily">Změní se četnost vedra všude stejně?</h3>
        <p>
          Světový medián shrnuje mnoho míst s odlišným podnebím. Jak velké mohou být regionální rozdíly, ukazuje
          výpočet týmu vedeného V. V. Kharinem. Vědci vyšli ze starší generace 26 modelů. V každém místě určili
          teplotu, jakou by nejteplejší den roku překonal jednou za dvacet let ve světě už otepleném o 1 °C vůči
          rokům 1861–1880. Každá oblast tedy začíná na stejné roční pravděpodobnosti 5 %. Při dalším oteplení
          vědci sledovali, jak často by modely tytéž hranice překročily. <SourceLink id="DOI_10_1002_2018EF000813">(Kharin a kol. 2018, oddíl 2 a tab. 1)</SourceLink>
        </p>
        <p>
          Při oteplení o 2 °C překračoval nejteplejší den původní hranici ve střední Evropě 3,9krát častěji. Vynásobíme-li výchozích
          5 % číslem 3,9, dostaneme 19,5 %. Takový den by tam tedy připadal v průměru asi na každý pátý rok.
          Ve východní Africe vychází stejným postupem asi 46 % a ve východní Asii asi 16 %. To jsou střední hodnoty
          pro tři rozsáhlé oblasti. Při srovnání se světovým grafem výše záleží i na volbě hranice. Zde sledujeme
          vzácnější událost a její hranice vychází z teplejšího klimatu. <SourceLink id="DOI_10_1002_2018EF000813">(Kharin a kol. 2018, tab. 1)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf-oblasti" src={`${media}/oblasti.svg`} height={262}
          alt="Všechny tři oblasti začínají při oteplení o 1 °C na roční pravděpodobnosti 5 %. Při oteplení o 2 °C vychází překročení asi na 46 % ve východní Africe, 20 % ve střední Evropě a 16 % ve východní Asii."
          dataHref={`${media}/oblasti.json`} dataLabel="Stáhnout původní poměry četností (JSON)">
          Tři body na každé čáře představují modelové odhady pro tři úrovně globálního oteplení. Výška bodu říká,
          v jakém podílu let by místní teplota překročila původní dvacetiletou hranici. Graf Klimatologie.eu
          podle čísel z <SourceLink id="DOI_10_1002_2018EF000813">tabulky 1 studie Kharin a kol. (2018)</SourceLink>.
        </ProjectionStudyFigure>
        <h3 id="mereni">Co ukazují měření z dalších oblastí?</h3>
        <p>
          Francisco Estrada a jeho kolegové zkoumali tutéž otázku na ročních maximech ze stanic v databázi HadEX3.
          Místní desetiletou hranici odvodili pro roky 1961–1990. Z měření pak odhadli pravděpodobnost jejího překročení
          v klimatu roku 2018. V části Evropy vyšla nejméně pětkrát vyšší než ve výchozím období, zatímco na východě
          Kanady byla změna mnohem menší. Stanice tak dokládají, že se dříve vzácné horko může vracet podstatně častěji
          a že se velikost změny liší místo od místa. Číselné odhady IPCC v našem grafu se vztahují ke starším hranicím
          z let 1850–1900. <SourceLink id="DOI_10_1038_s41598_022_27220_9">(Estrada a kol. 2023, obr. 1A)</SourceLink>
        </p>
        <p>
          V západní Evropě pomohla měření vysvětlit, proč se hranice překračují snáze. Robert Vautard a jeho kolegové
          zjistili, že na každý stupeň globálního oteplení v letech 1950–2022 připadl v této oblasti vzestup teploty
          nejteplejšího letního dne asi o 3,4 °C. Porovnali pak dny s podobným prouděním vzduchu. Zjistili,
          že do oblasti častěji mířil teplý vzduch od jihu. Této změně připadalo podle jejich odhadu asi 0,8 °C
          z uvedených 3,4 °C. V žádné ze 170 zkoumaných simulací nebyl příspěvek změny proudění tak velký jako
          v údajích odvozených z měření. Právě u takových oblastních rozdílů proto záleží na tom, jak dobře model
          zachytí místní průběh veder. <SourceLink id="DOI_10_1038_s41467_023_42143_3">(Vautard a kol. 2023, obr. 1 a 4)</SourceLink>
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
