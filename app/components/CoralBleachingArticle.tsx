import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/beleni-a-obnova-koralu";

const ceccarelli = "DOI_10_1007_s00338_026_02829_8";
const aims2025 = "WEB_AIMS_GBR_Summary_2024_25";
const aims2026 = "WEB_AIMS_GBR_Summary_2025_26";
const aimsMethod = "WEB_AIMS_LTMP_Report_2023_24";
const death = "DOI_10_1073_pnas_1208909109";
const ortiz = "DOI_10_1126_sciadv_aar6127";
const madin = "DOI_10_3354_meps12735";
const anderson = "DOI_10_3389_fmars_2024_1509455";
const raoult = "DOI_10_1007_s00338_025_02695_w";
const byrne = "DOI_10_1002_lol2_10456";
const skirving = "DOI_10_3390_rs12233856";
const radecker = "DOI_10_1073_pnas_2022653118";
const hughesNature = "DOI_10_1038_s41586_018_0041_2";
const hughesScience = "DOI_10_1126_science_aan8048";
const frade = "DOI_10_1038_s41467_018_05741_0";
const hamilton = "DOI_10_1007_s00338_022_02265_4";
const beck = "DOI_10_1038_s41467_018_04568_z";
const robinson = "DOI_10_1007_s00338_019_01831_7";
const thomas = "DOI_10_1038_s42003_024_06100_0";
const johns = "DOI_10_1007_s00338_014_1148_z";
const kersting = "DOI_10_1126_sciadv_aax2950";
const garrabou = "DOI_10_1111_gcb_16301";
const gcrmn = "DOI_10_59387_LFPR6347";
const baum = "DOI_10_1126_sciadv_abq5615";
const eakin = "DOI_10_1038_s41467_025_67506_w";
const spady = "DOI_10_1007_s00338_025_02810_x";
const noaa = "WEB_NOAA_Fourth_Coral_Bleaching_2026";
const sully = "DOI_10_1038_s41467_019_09238_2";
const matthews = "DOI_10_1371_journal_pone_0298073";
const donovan = "DOI_10_1126_science_abd9464";
const johnson = "DOI_10_1186_s12862_022_02011_y";
const lange = "DOI_10_1016_j_cub_2024_02_009";
const mula = "DOI_10_1038_s41559_025_02667_x";
const klein = "DOI_10_1038_s41467_024_46255_2";
const pershing = "DOI_10_5670_oceanog_2026_e210";
const henley = "DOI_10_1038_s41586_024_07672_x";
const bozec = "DOI_10_1038_s41467_025_65015_4";
const cornwall = "DOI_10_1073_pnas_2015265118";

type CoralFigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function CoralFigure({ id, file, height, alt, children }: CoralFigureProps) {
  return (
    <ProjectionStudyFigure
      id={id}
      src={`${media}/${file}.svg`}
      height={height}
      alt={alt}
      dataHref={`${media}/data.json`}
      dataLabel="data s původem hodnot (JSON)"
    >
      {children} Obrázek sestavila Klimatologie.eu. Ke stažení:{" "}
      <a className="text-link" href={`${media}/graf.py`} download>skript (Python)</a> a
    </ProjectionStudyFigure>
  );
}

export function CoralBleachingArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#velky-utes">Velký bariérový útes v letech 2024–2026</a>
                <ul>
                  <li><a href="#zaznam-pokryvu">Záznam živých korálů</a></li>
                  <li><a href="#kontrola-vypoctem">Kontrola výpočtem</a></li>
                </ul>
              </li>
              <li>
                <a href="#ctyri-desetileti">Čtyři desetiletí ztrát a návratů</a>
                <ul>
                  <li><a href="#ostrov-lizard">Ostrov Lizard</a></li>
                </ul>
              </li>
              <li>
                <a href="#teplo-a-koral">Co teplo s korálem udělá</a>
                <ul>
                  <li><a href="#souziti-s-rasami">Soužití s řasami</a></li>
                  <li><a href="#stupnotydny">Nahromaděné teplo</a></li>
                  <li><a href="#one-tree">Útes One Tree v roce 2024</a></li>
                  <li><a href="#teplo-a-ztrata">Teplo a velikost ztráty</a></li>
                </ul>
              </li>
              <li>
                <a href="#zasazene-skupiny">Zasažené druhy, ryby a pobřeží</a>
                <ul>
                  <li><a href="#druhy-koralu">Druhy korálů</a></li>
                  <li><a href="#hloubka">Hloubka</a></li>
                  <li><a href="#ryby-a-rybolov">Ryby a rybolov</a></li>
                  <li><a href="#ochrana-pobrezi">Ochrana pobřeží před vlnami</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropa-a-svet">Evropa a svět</a>
                <ul>
                  <li><a href="#stredozemni-more">Středozemní moře</a></li>
                  <li><a href="#rude-more">Rudé moře</a></li>
                  <li><a href="#indicky-ocean">Scottův útes a Seychely</a></li>
                  <li><a href="#kiritimati-a-karibik">Kiritimati a Karibik</a></li>
                </ul>
              </li>
              <li>
                <a href="#doba-obnovy">Doba obnovy</a>
                <ul>
                  <li><a href="#pokryv-a-druhy">Pokryv a druhová skladba</a></li>
                </ul>
              </li>
              <li>
                <a href="#ochrana-koralu">Co ztrátu zmenší</a>
                <ul>
                  <li><a href="#zasahy-proti-hvezdicim">Zásahy proti hvězdicím</a></li>
                  <li><a href="#rezervace-a-voda">Rezervace a stav vody</a></li>
                  <li><a href="#vysazovani">Vysazování korálů</a></li>
                </ul>
              </li>
              <li><a href="#vyvoj-ve-svete">Vývoj ve světě od 80. let</a></li>
              <li><a href="#prehledove-studie">Přehledové studie a rozdíly výsledků</a></li>
              <li><a href="#podil-oteplovani">Podíl oteplování</a></li>
              <li><a href="#vyhled">Výhled do konce století</a></li>
              <li><a href="#nejistoty">Na čem spolehlivost odpovědi závisí</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          V severní části Velkého bariérového útesu u Austrálie zakrývali živí koráli v roce 2024 v průměru 39,8 %
          mořského dna. Po mořském vedru z počátku téhož roku to o rok později bylo 30,0 %. Čtvrtina živých korálů
          tak zmizela mezi dvěma prohlídkami, což je na severu největší roční úbytek od začátku sledování v roce 1986.
          Předtím se tatáž část útesu sedm let zotavovala z hodnoty 13,6 %.{" "}
          <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>
        </p>
        <p>
          Bělení zasahuje útesy ve všech tropických mořích a živých korálů je dnes na světě asi o sedminu méně než v letech 1980–2009. O velikosti ztráty nejvíc rozhoduje, kolik tepla se ve vodě nahromadí a které druhy na
          útesu rostou. O návratu rozhoduje klid mezi vedry. Pokud se útes vrátí, trvá mu to zpravidla 6 až 12 let, zatímco obvyklý odstup mezi dvěma těžkými vyběleními téhož místa se od začátku 80. let zkrátil z 27
          na 6 let. Podíl oteplování způsobeného člověkem je vyčíslený pro teplo ve vodě: ze 71 oblastí, kde koráli
          v posledních letech zbělali, by bez něj hrozilo bělení jen v jediné.{" "}
          <SourceLink id={gcrmn}>(světový pokryv, GCRMN 2026)</SourceLink>{" "}
          <SourceLink id={robinson}>(doba obnovy, Robinson a kol. 2019)</SourceLink>{" "}
          <SourceLink id={hughesScience}>(odstup vybělení, Hughes a kol. 2018)</SourceLink>{" "}
          <SourceLink id={pershing}>(podíl oteplování, Pershing a kol. 2026)</SourceLink>
        </p>
        <p>
          Česko korálové útesy nemá, a české měření tohoto důsledku proto neexistuje. Výklad začíná u Velkého
          bariérového útesu, který má nejdelší souvislý záznam ze stovek míst. Na něm je vidět, jak se ztráta pozná, jak
          vzniká a kdy se útes vrátí. Potom výsledek porovnáme s Evropou a s dalšími moři.
        </p>

        <h2 id="velky-utes">Velký bariérový útes v letech 2024–2026</h2>
        <p>
          Vedro roku 2024 zasáhlo všechny tři části útesu, výsledek se ale mezi nimi lišil. Nejvíc ztratil jih, téměř
          třetinu živých korálů, a nejméně střed. O rok později se sever začal vracet, zatímco jih zůstal na nižší
          hodnotě než před vedrem. Graf ukazuje, že úbytek následoval po letech růstu. Ve všech třech částech přitom
          v roce 2025 rostlo víc korálů než v nejhorším roce předchozího desetiletí.{" "}
          <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>{" "}
          <SourceLink id={aims2026}>(AIMS, zpráva 2025/26)</SourceLink>
        </p>
        <CoralFigure
          id="graf-tri-oblasti"
          file="tri-oblasti"
          height={424}
          alt="Pokryv živých korálů ve třech částech Velkého bariérového útesu. Na severu 13,6 % v roce 2017, 39,8 % v roce 2024, 30,0 % v roce 2025 a 35,1 % v roce 2026. Ve středu 11,2 % v roce 2012, potom 33,2, 28,6 a 31,6 %. Na jihu 11,8 % v roce 2011, potom 38,9, 26,9 a 26,4 %."
        >
          Svislá osa udává, kolik procent dna zakrývají živí tvrdí koráli. Každá skupina ukazuje nejnižší rok, stav před
          vedrem 2024 a dvě prohlídky po něm. Svislé úsečky jsou 95% intervaly věrohodnosti, tedy rozmezí, v němž
          průměr oblasti podle výpočtu leží s pravděpodobností 95 %. Přerušovaná čára je dlouhodobý průměr. Zdroj:{" "}
          <SourceLink id={ceccarelli}>Ceccarelli a kol. 2026 (CC BY 4.0)</SourceLink>,{" "}
          <SourceLink id={aims2025}>AIMS 2024/25</SourceLink> a <SourceLink id={aims2026}>AIMS 2025/26</SourceLink>.
        </CoralFigure>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="tri-oblasti-podklad">
              <caption>Pokryv živých korálů na Velkém bariérovém útesu v procentech plochy dna</caption>
              <thead>
                <tr>
                  <th scope="col">Část</th>
                  <th scope="col">Nejnižší rok</th>
                  <th scope="col">2024</th>
                  <th scope="col">2025</th>
                  <th scope="col">2026</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Sever</th><td>13,6 (2017)</td><td>39,8 (34,8–44,2)</td><td>30,0 (26,6–33,8)</td><td>35,1 (30,9–38,8)</td></tr>
                <tr><th scope="row">Střed</th><td>11,2 (2012)</td><td>33,2 (29,7–37,1)</td><td>28,6 (25,5–31,7)</td><td>31,6 (28,3–35,1)</td></tr>
                <tr><th scope="row">Jih</th><td>11,8 (2011)</td><td>38,9 (33,9–44,0)</td><td>26,9 (23,1–30,9)</td><td>26,4 (22,9–30,2)</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="tri-oblasti-podklad">
            V závorkách u let 2024 až 2026 jsou 95% intervaly věrohodnosti. Změna mezi roky 2025 a 2026 leží ve středu
            a na jihu uvnitř nejistoty. <SourceLink id={ceccarelli}>(nejnižší roky)</SourceLink>{" "}
            <SourceLink id={aims2025}>(2024 a 2025)</SourceLink> <SourceLink id={aims2026}>(2026)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Většinu úbytku badatelé připisují vedru, další vlivy se ale podílely také. Na přelomu let 2023 a 2024 prošla
          severem tropická cyklona Jasper a po ní se nad útes rozlila sladká voda z řek. Střed zasáhla v lednu cyklona
          Kirrily. Na jihu navíc koráli trpěli nemocemi a okusovaly je hvězdice. Pozdější ztrátě nejlépe odpovídal rozsah vybělení viděný z letadla, lépe než samotné teplo změřené družicí. Čtvrtina proto vyjadřuje celkový úbytek za rok
          a samotnému teplu připadá její největší, ale přesně neoddělený díl.{" "}
          <SourceLink id={ceccarelli}>(rozbor příčin)</SourceLink>
        </p>

        <h3 id="zaznam-pokryvu">Záznam živých korálů</h3>
        <p>
          Ztrátu poznáme díky tomu, že se pozorovatelé vracejí na stejné útesy a postupují pokaždé stejně. Australský ústav
          mořských věd (AIMS) je táhne na desce za pomalu jedoucím člunem kolem okraje útesu. Po každých dvou minutách
          člun zastaví a pozorovatel zapíše, jakou část dna pod sebou viděl zakrytou živými tvrdými korály. Této
          veličině se říká pokryv. Průměr všech úseků dává hodnotu pro jeden útes. V roce 2025 takto prohlédli 124
          útesů ze zhruba tří tisíc.{" "}
          <SourceLink id={aimsMethod}>(AIMS, popis metody)</SourceLink>{" "}
          <SourceLink id={ceccarelli}>(počet útesů)</SourceLink>
        </p>
        <p>
          Pokryv měří plochu, nikoli počet korálů. Vybělený korál je stále živý, a do pokryvu se tedy počítá, dokud
          neodumře. Prohlídka krátce po vedru proto ztrátu podhodnotí a teprve další rok ukáže, kolik kolonií přežilo.
          Tentýž útes se v záznamu objevuje opakovaně, za sezonu nejvýš jednou. Údaj neříká, které druhy ubyly. Pozorovatel se dívá od hladiny, takže korály v hloubce desítek metrů nezachytí. Tyto otázky řeší potápěči na menším počtu stálých míst. <SourceLink id={aimsMethod}>(AIMS, meze metody)</SourceLink>
        </p>
        <p>
          Průměr za celou oblast vypočítal model, který bere ohled na to, že každý rok loď navštíví jiný výběr útesů.
          Kdyby se jeden rok jelo hlavně na zdravé útesy, prostý průměr by ukázal růst, který se nestal. Model proto
          sleduje změny na jednotlivých útesech a jejich nejistotu přenáší do intervalu. Na severu ubylo korálů na 22
          z 31 útesů a ztráty na nich sahaly od 11 do 71 %. Průměr tedy skrývá útesy téměř bez změny i útesy, které
          přišly o většinu korálů. <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>
        </p>

        <h3 id="kontrola-vypoctem">Kontrola výpočtem</h3>
        <p>
          Hlavní výsledek si lze přepočítat z výroční zprávy AIMS, kde jsou obě hodnoty pro sever vypsané v textu
          i v grafu. Od 39,8 odečteme 30,0 a dostaneme 9,8 procentního bodu, tedy necelou desetinu plochy dna. Tento
          rozdíl vydělíme výchozí hodnotou 39,8 a vyjde nám 24,6 %. Studie uvádí 24,8 %, protože počítala
          s nezaokrouhlenými čísly. První údaj říká, kolik dna o korály přišlo, druhý, jaká část živých korálů zmizela.{" "}
          <SourceLink id={aims2025}>(AIMS, zpráva 2024/25, oddíl o severní části)</SourceLink>{" "}
          <SourceLink id={ceccarelli}>(24,8 %, Ceccarelli a kol. 2026)</SourceLink>
        </p>

        <h2 id="ctyri-desetileti">Čtyři desetiletí ztrát a návratů</h2>
        <p>
          Velké ztráty zažil útes už dřív a jejich hlavní příčina byla jiná. Mezi lety 1985 a 2012 klesl průměrný pokryv
          z 28,0 na 13,8 %. Téměř polovinu ztrát tehdy způsobily tropické cyklony, které kolonie rozlámaly, a o něco
          menší díl přemnožené hvězdice živící se korály. Na bělení připadala desetina. Odhad vznikl z prohlídek 214
          útesů. <SourceLink id={death}>(De’ath a kol. 2012)</SourceLink>
        </p>
        <p>
          Od roku 2016 se poměr obrátil a ztráty řídí hlavně teplo. Hromadné bělení zasáhlo útes v letech 2016, 2017,
          2020, 2022 a 2024. V prvním z těchto roků ubyly mezi březnem a listopadem na celém útesu tři desetiny živých
          korálů a na severních 700 kilometrech polovina. Hvězdice v roce 2024 přidaly k úbytku jen malý díl. <SourceLink id={hughesNature}>(Hughes a kol. 2018, ztráty 2016)</SourceLink>{" "}
          <SourceLink id={henley}>(Henley a kol. 2024, roky bělení)</SourceLink>{" "}
          <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>
        </p>
        <p>
          Přesto rok 2024 začínal na severu s nejvyšším pokryvem za celé sledování. Rychlý návrat umožnilo několik let
          bez silných cyklon a rychle rostoucí koráli rodu <em>Acropora</em>, česky větevníci. Tvoří ploché desky
          a husté keře a zásadně ovlivňují oba směry vývoje. Připadalo na ně 40 až 78 % přírůstků a 42 až 71 %
          úbytků podle části útesu. Vysoký pokryv tak stál na druzích, které teplo zabíjí nejdřív.{" "}
          <SourceLink id={ceccarelli}>(podíl větevníků)</SourceLink>
        </p>

        <h3 id="ostrov-lizard">Ostrov Lizard</h3>
        <p>
          Ostrov Lizard na severu ukazuje celý koloběh na jednom místě. Na osmi chráněných stanovištích klesl pokryv
          z 39,6 % v roce 2014 na 12 % v roce 2017. Do roku 2023 vzrostl na 51 %, tedy nad výchozí hodnotu. Dvě místa
          v laguně se přitom na původní stav nedostala. Propad měl více příčin. Ostrov v letech 2014 a 2015 zasáhly dvě
          cyklony a po nich přišly dva roky hromadného bělení.{" "}
          <SourceLink id={anderson}>(Anderson 2025)</SourceLink>{" "}
          <SourceLink id={madin}>(průběh do roku 2017, Madin a kol. 2018)</SourceLink>
        </p>
        <p>
          V roce 2024 přišel ostrov o obnovené korály znovu. Snímky z dronu z března a června ukázaly, že na dvou
          sledovaných útesech zbělalo 97 % živé plochy a z ní v průměru 92 % do tří měsíců odumřelo. Šlo hlavně o mladé
          deskovité větevníky, kteří vyrostli po roce 2017. Návrat pokryvu tedy útes na další vedro nepřipravil. Proč
          korál v teplé vodě hyne, vysvětluje jeho soužití s řasami.{" "}
          <SourceLink id={raoult}>(Raoult a kol. 2025)</SourceLink>
        </p>

        <h2 id="teplo-a-koral">Co teplo s korálem udělá</h2>
        <h3 id="souziti-s-rasami">Soužití s řasami</h3>
        <p>
          Korálová kolonie je společenství drobných živočichů, polypů, na společné vápenné kostře. V jejich tkáni žijí
          jednobuněčné řasy. Řasa vyrábí ze světla cukry a většinu jich předává polypům, od nich dostává úkryt a živiny.
          Řasy dávají korálu barvu i podstatnou část potravy. V příliš teplé vodě se toto soužití rozpadá. Korál řasy
          ztratí a pod průhlednou tkání vysvitne bílá kostra. Vybělený korál žije, ale hladoví.{" "}
          <SourceLink id={radecker}>(Rädecker a kol. 2021)</SourceLink>
        </p>
        <p>
          Hladovění začíná dřív, než korál zbělá. Prokázal to pokus s kolonií z Rudého moře, jejíž části badatelé drželi
          ve vodě o teplotě 29,1 a 32,9 °C. Desátý den, ještě před viditelným vybělením, dostával korál v teplejší vodě
          od řas o čtvrtinu méně uhlíku a řasy si ho o třetinu víc nechávaly. Teprve potom řas začalo ubývat. Teplo tak
          změní řasu z dodavatele potravy ve spotřebitele a rozhoduje čas, po který tento stav trvá.{" "}
          <SourceLink id={radecker}>(Rädecker a kol. 2021)</SourceLink>
        </p>
        <CoralFigure
          id="schema-cesta"
          file="cesta"
          height={560}
          alt="Schéma. Voda aspoň o 1 °C teplejší než obvyklý nejteplejší měsíc rozruší soužití korálu s řasami a korál zbělá. Když teplo ustoupí, řasy se vrátí a kolonie přežije. Když teplo trvá, kolonie odumře. Útes se obnoví z přeživších kolonií a larev asi za 6 až 12 let, pokud mezitím nepřijde další vedro. Jinak zůstane chudý nebo zaroste řasami."
        >
          Schéma ukazuje dvě místa, kde se cesta dělí. První rozhoduje o jednotlivé kolonii, druhé o celém útesu.
          Šipky označují pořadí dějů, jejich délka nemá význam. Podklady:{" "}
          <SourceLink id={radecker}>Rädecker a kol. 2021</SourceLink>,{" "}
          <SourceLink id={skirving}>Skirving a kol. 2020</SourceLink> a{" "}
          <SourceLink id={robinson}>Robinson a kol. 2019</SourceLink>.
        </CoralFigure>
        <p>
          Mrtvou kostru brzy porostou řasy a tenké větve se začnou lámat na suť. O uvolněné místo potom soupeří korálové larvy s mořskými řasami. Schéma proto rozlišuje přežití kolonie a obnovu útesu. V obou
          případech je na začátku teplo, a potřebujeme tedy míru, která zachytí jeho sílu i trvání.{" "} <SourceLink id={byrne}>(osud mrtvých kolonií, Byrne a kol. 2025)</SourceLink>
        </p>

        <h3 id="stupnotydny">Nahromaděné teplo</h3>
        <p>
          Korálům vadí překročení teplot, na které jsou na svém místě zvyklí. Za hranici se proto bere průměrná teplota
          nejteplejšího měsíce v roce, zjištěná pro každé místo zvlášť. Družice měří teplotu hladiny každý den a do
          součtu vstoupí dny, kdy je voda aspoň o 1 °C nad touto hranicí. Sečte se překročení za posledních dvanáct
          týdnů. Jednotkou je stupňotýden, tedy jeden týden s vodou o jeden stupeň teplejší.{" "}
          <SourceLink id={skirving}>(Skirving a kol. 2020)</SourceLink>{" "}
          <Link href="/pozorovani/tepelny-obsah-oceanu/#mereni-profilu">Jak se měří teplota vody v různých hloubkách</Link>
        </p>
        <p>
          Vezměme místo, kde má nejteplejší měsíc v průměru 28 °C. Čtyři týdny s vodou o teplotě 30 °C tam přinesou osm
          stupňotýdnů, protože čtyřikrát sečteme překročení o dva stupně. Stejný výsledek dá osm týdnů při 29 °C.
          Americký Národní úřad pro oceán a atmosféru (NOAA) používá čtyři stupňotýdny jako hranici, od které hrozí
          výrazné bělení, a osm jako hranici rozsáhlého odumírání. Čísla v tomto odstavci kromě obou hranic jsou náš
          ilustrační příklad. <SourceLink id={skirving}>(hranice výstrahy)</SourceLink>
        </p>

        <h3 id="one-tree">Útes One Tree v roce 2024</h3>
        <p>
          Jak rychle teplo přejde v úhyn, je vidět na útesu One Tree v jižní části Velkého bariérového útesu. Leží asi
          sto kilometrů od pevniny a půl století je přísnou rezervací. Potápěči tam v roce 2024 sledovali 462
          označených kolonií po dobu 161 dnů a teplotu měřila čidla přímo na útesu. Osm stupňotýdnů voda překročila
          začátkem února, kdy už byly dvě třetiny kolonií bílé. V dubnu jich bylo vybělených 370, tedy čtyři z pěti.{" "}
          <SourceLink id={byrne}>(Byrne a kol. 2025)</SourceLink>
        </p>
        <CoralFigure
          id="graf-one-tree"
          file="one-tree-2024"
          height={520}
          alt="Nahoře nahromaděné teplo na útesu One Tree v roce 2024: 4 stupňotýdny 16. ledna, 8 stupňotýdnů 4. února a nejvíc 14,6 stupňotýdne 9. března. Dole stav 370 vybělených kolonií: v květnu 44 % mrtvých, 44 % stále vybělených a 12 % zotavených, v červenci 53 % mrtvých, 31 % vybělených a 16 % zotavených."
        >
          Obě části mají společnou vodorovnou osu od ledna do července. Nahoře je nahromaděné teplo ve
          stupňotýdnech, body jsou zveřejněné hodnoty a tečkovaná čára je jen spojuje. Dole je stav kolonií, které do
          dubna zbělaly, v procentech. Květnový podíl stále vybělených jsme dopočítali do sta. Jde o spočítané
          kolonie, rozpětí se u nich neuvádí. Zdroj:{" "}
          <SourceLink id={byrne}>Byrne a kol. 2025 (CC BY 4.0)</SourceLink>.
        </CoralFigure>
        <p>
          Úhyn přišel se zpožděním. Teplo vyvrcholilo 9. března, ale mrtvé kolonie přibývaly ještě v červenci, kdy jich
          bylo přes polovinu a třetina zůstávala bílá i v chladné vodě. Zotavila se jen každá šestá. Vzdálenost od
          pevniny a zákaz rybolovu korály před vedrem neochránily. Kdyby prohlídka skončila v dubnu, zapsala by
          vybělený, ale téměř celý živý útes. <SourceLink id={byrne}>(Byrne a kol. 2025)</SourceLink>
        </p>

        <h3 id="teplo-a-ztrata">Teplo a velikost ztráty</h3>
        <p>
          Se stoupajícím teplem ztráta roste rychle a už od poměrně nízkých hodnot. Na Velkém bariérovém útesu to
          v roce 2016 ukázalo srovnání 63 útesů prohlédnutých před vedrem a osm měsíců po něm. Kde se nahromadily nejvýš
          tři stupňotýdny, pokryv se téměř nezměnil. Při čtyřech zmizely asi dvě pětiny korálů a při osmi dvě třetiny.
          Odumírání tak začínalo níž, než odpovídá běžně užívané hranici osmi stupňotýdnů.{" "}
          <SourceLink id={hughesNature}>(Hughes a kol. 2018)</SourceLink>
        </p>
        <CoralFigure
          id="graf-teplo-a-ztraty"
          file="teplo-a-ztraty"
          height={330}
          alt="Úbytek živých korálů na Velkém bariérovém útesu za osm měsíců roku 2016. Při 0 až 3 stupňotýdnech téměř žádný, při 4 asi 40 %, při 8 asi 66 % a nad 9 víc než 80 %."
        >
          Vodorovná osa udává nahromaděné teplo, svislá úbytek pokryvu proti stavu před vedrem v procentech. Sloupce
          jsou hodnoty ze vztahu, který autoři proložili měřením na 63 útesech. Číselné rozpětí pro jednotlivé stupně
          v textu studie neuvádějí, a graf je proto nemá. Zdroj:{" "}
          <SourceLink id={hughesNature}>Hughes a kol. 2018</SourceLink>.
        </CoralFigure>
        <p>
          Stejný směr potvrzuje světový soubor 15 066 prohlídek z let 2014–2017, v němž Austrálie tvoří jen část. V Indickém i Tichém oceánu pravděpodobnost úhynu s teplem zřetelně rostla. V Karibiku se takový
          vztah neukázal. Autoři se domnívají, že jej zakryla nemoc, která tam v týchž letech zabíjela korály i mimo nejteplejší vodu. <SourceLink id={eakin}>(Eakin a kol. 2026)</SourceLink>
        </p>
        <p>
          Teplo samo ovšem velikost ztráty neurčí. Některé vnější útesy v roce 2024 nastřádaly přes sedm stupňotýdnů
          téměř bez úhynu, zatímco některé útesy blíž pevnině přišly při šesti až o 70 % korálů. U ostrova Lizard stačilo
          nejvýš šest stupňotýdnů, aby odumřely devět desetin vybělené plochy. Rozdíl z velké části vysvětluje to, které
          druhy na místě rostly. <SourceLink id={ceccarelli}>(vnější a pobřežní útesy)</SourceLink>{" "}
          <SourceLink id={raoult}>(ostrov Lizard)</SourceLink>
        </p>

        <h2 id="zasazene-skupiny">Zasažené druhy, ryby a pobřeží</h2>
        <h3 id="druhy-koralu">Druhy korálů</h3>
        <p>
          Při stejném teple na stejném místě přežívají některé rody mnohem častěji než jiné. Na útesu One Tree odumřely
          téměř všechny vybělené kolonie větevníků, ale jen necelá třetina kolonií rodu <em>Porites</em>, který roste
          pomalu v mohutných bochnících. Rod <em>Pavona</em> většinou vůbec nezbělal. Tvar kolonie přitom není
          spolehlivým vodítkem. Bochníkovitá <em>Goniopora</em> hynula často, protože oslabené kolonie napadla nemoc.{" "}
          <SourceLink id={byrne}>(Byrne a kol. 2025)</SourceLink>
        </p>
        <CoralFigure
          id="graf-rody"
          file="rody"
          height={330}
          alt="Podíl vybělených kolonií mrtvých v červenci 2024 na útesu One Tree: Seriatopora 100 %, Acropora 95 %, Goniopora 73 %, Isopora 63 %, Porites 31 %, Pocillopora 23 %."
        >
          Délka pruhu udává, kolik procent vybělených kolonií daného rodu bylo v červenci 2024 mrtvých. Pod názvem je
          počet sledovaných kolonií. U málo početných rodů může jediná kolonie změnit výsledek o několik procentních
          bodů. Jde o spočítané kolonie z jednoho útesu. Zdroj:{" "}
          <SourceLink id={byrne}>Byrne a kol. 2025 (CC BY 4.0)</SourceLink>.
        </CoralFigure>
        <p>
          Vedro proto útes přestaví, i když jej nezabije celý. V roce 2016 se skladba korálů výrazně změnila na 29 %
          z téměř čtyř tisíc útesů Velkého bariérového útesu, tedy všude, kde teplo přesáhlo šest stupňotýdnů. Ubyly
          keře a desky, které na útesu tvoří úkryty, a zůstaly nízké a bochníkovité tvary. Mladý útes po obnově má navíc
          větevníků hodně, a může tedy být zranitelnější než ten, který tu stál před ztrátou.{" "}
          <SourceLink id={hughesNature}>(Hughes a kol. 2018)</SourceLink>{" "}
          <SourceLink id={raoult}>(Raoult a kol. 2025)</SourceLink>
        </p>

        <h3 id="hloubka">Hloubka</h3>
        <p>
          Hlubší voda ztrátu zmenší, ale neodstraní. Na severu Velkého bariérového útesu bylo v květnu 2016 v pěti
          metrech vybělených nebo čerstvě mrtvých 69 % kolonií, ve čtyřiceti metrech 40 %. Podíl čerstvě mrtvých klesal
          na polovinu. Chladnější voda, která k hlubším svahům na začátku léta vystupuje, podle měření ustala dřív, než
          vedro skončilo. Hluboké svahy tak mohou uchovat část kolonií jako zdroj larev, úplným útočištěm ale nejsou.{" "}
          <SourceLink id={frade}>(Frade a kol. 2018)</SourceLink>
        </p>

        <h3 id="ryby-a-rybolov">Ryby a rybolov</h3>
        <p>
          Lidé žijící z rybolovu pocítí změnu útesu hlavně ve složení úlovku. Na Seychelách zahynulo po vedru roku 1998
          přes devadesát procent korálů. Z 21 sledovaných útesů se dvanáct vrátilo ke korálům a devět zarostlo mořskými
          řasami. O devatenáct let později žilo na lovených útesech s obnovenými korály 594 kilogramů ryb na hektar, na
          zarostlých 395 kilogramů. Před vedrem to bylo průměrně 308 kilogramů.{" "}
          <SourceLink id={hamilton}>(Hamilton a kol. 2022)</SourceLink>{" "}
          <SourceLink id={robinson}>(ztráta v roce 1998, Robinson a kol. 2019)</SourceLink>
        </p>
        <p>
          Ryb tedy celkem neubylo, ačkoli koráli zmizeli. Rybolov se udržel díky druhům z nižších pater potravního řetězce, které se živí hlavně řasami, a jeho výnosy víc kolísají. Výsledek platí pro místní pestrý rybolov na
          jednom souostroví. Otevřenou práci, která by jinde stejně dlouho sledovala ryby na týchž útesech před bělením a po něm, jsme nenašli. <SourceLink id={hamilton}>(Hamilton a kol. 2022)</SourceLink>
        </p>

        <h3 id="ochrana-pobrezi">Ochrana pobřeží před vlnami</h3>
        <p>
          Živý útes roste vzhůru a láme vlny dřív, než dorazí ke břehu. Kolik tím ušetří, je znám výpočet, nikoli
          záznam škod. Kdyby útesy na světě ztratily horní metr výšky, vycházejí roční škody při záplavách z moře víc
          než dvojnásobné. Dnes podle modelu útesy odvracejí škody přes čtyři miliardy amerických dolarů ročně v cenách
          roku 2011. <SourceLink id={beck}>(Beck a kol. 2018)</SourceLink>
        </p>
        <p>
          Jedno vybělení ovšem metr výšky neubere. Kostra zůstane stát a postupně ji rozrušují vlny, houby a ryby.
          Pobřeží je ohrožené tam, kde se koráli dlouho nevracejí a útes se zmenšuje rychleji, než roste. Pro ryby
          i pro ochranu břehu je proto důležité totéž co pro samotné korály: zda se útes stihne obnovit. Podmínky
          obnovy se mezi moři výrazně liší.{" "}
          <SourceLink id={cornwall}>(přírůstek a ubývání útesu, Cornwall a kol. 2021)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <h3 id="stredozemni-more">Středozemní moře</h3>
        <p>
          Evropští koráli při mořských vedrech také hynou, často ale bez předchozího vybělení. U španělských ostrovů
          Columbretes badatelé od roku 2002 sledovali 243 kolonií druhu <em>Cladocora caespitosa</em>, který ve
          Středozemním moři staví malé útesy. Tkáň na nich při vedrech odumírala přímo. U 38 % zasažených kolonií se
          přesto po letech objevili živí polypi, kteří přečkali zmenšení uvnitř kostry. Skoro úplně se obnovila jen malá část kolonií a trvalo to přes deset let. <SourceLink id={kersting}>(Kersting a Linares 2019)</SourceLink>
        </p>
        <p>
          Úhyn postihuje celé Středozemní moře a netýká se jen tvrdých korálů. V letech 2015–2019 jej zaznamenalo 58 %
          z 985 prohlídek v jedenácti zemích. Hynuly i rohovitky, houby a mlži, dohromady padesát skupin organismů.
          Častější byl tam, kde trvalo mořské vedro déle. Evropa tedy nepřichází o tropické útesy, ztrácí ale jiné
          dlouhověké živočichy, kteří na dně tvoří úkryty.{" "}
          <SourceLink id={garrabou}>(Garrabou a kol. 2022)</SourceLink>
        </p>

        <h3 id="rude-more">Rudé moře</h3>
        <p>
          Severní Rudé moře dosud ztratilo menší díl korálů než moře jako celek, od vedra ale osvobozené není. V celém Rudém
          moři a Adenském zálivu klesl průměrný pokryv mezi lety 2021 a 2024 z 36,9 na 21,0 %. Na severu byl úbytek
          mírný. Autoři to spojují s chladnější vodou, menším zatížením od lidí a s korály, kteří teplo lépe snášejí.
          V roce 2024 tam přesto poprvé zaznamenali těžké hromadné bělení a tepelná zátěž v severní a střední části
          dosáhla patnácti stupňotýdnů. Útočiště tedy ztrátu zmenšuje, dokud vedro nepřekročí i jeho hranici.{" "}
          <SourceLink id={gcrmn}>(GCRMN 2026, kapitola Rudé moře)</SourceLink>{" "}
          <SourceLink id={pershing}>(tepelná zátěž, Pershing a kol. 2026)</SourceLink>
        </p>

        <h3 id="indicky-ocean">Scottův útes a Seychely</h3>
        <p>
          Odlehlý útes se může vrátit i bez larev odjinud, pokud dostane čas. Scottův útes u severozápadní Austrálie leží
          daleko od ostatních útesů. V roce 1998 ztratil asi tři čtvrtiny korálů a za dvanáct let se z větší části
          obnovil. Vedro v roce 2016 mu vzalo znovu tři čtvrtiny. Obě ztráty dělilo osmnáct let, takže koráli stihli
          dorůst. <SourceLink id={thomas}>(Thomas a kol. 2024)</SourceLink>
        </p>
        <p>
          Seychely ukazují, že po stejné ráně může každý útes skončit jinak. Dvanáct útesů, které zůstaly korálové, mělo
          v roce 1994 průměrný pokryv kolem 27 % a stejné hodnoty znovu dosáhlo až v roce 2014. Šest se jich obnovilo
          za sedm až dvanáct let, dalších šest zaostávalo. Rychlejší byly útesy s větším počtem mladých kolonií a méně
          zatížené živinami. Dva roky po dosažení původního průměru přišlo vedro roku 2016 a velkou část korálů
          znovu zahubilo. <SourceLink id={robinson}>(Robinson a kol. 2019)</SourceLink>
        </p>

        <h3 id="kiritimati-a-karibik">Kiritimati a Karibik</h3>
        <p>
          Při krajním teple zmizí téměř všechno a na místním stavu útesu záleží jen u odolných druhů. Na atolu
          Kiritimati uprostřed Tichého oceánu se v letech 2015 a 2016 nahromadilo asi 25 stupňotýdnů a pokryv se
          zmenšil o 89 %. Z kolonií rodu <em>Platygyra</em> přežilo na nejméně narušených místech 95 %, u hustě
          osídleného pobřeží 4 %. Úplný návrat považují badatelé za málo pravděpodobný.{" "}
          <SourceLink id={baum}>(Baum a kol. 2023)</SourceLink>
        </p>
        <p>
          Karibik naopak ukazuje, že ztráta nemusí pocházet hlavně z tepla. Pokryv tam mezi lety 1980 a 2024 klesl
          z 19,5 na 11,0 %. Velký díl připadá na nemoci korálů a na vymizení ježovek, které spásaly řasy. Odstup mezi
          těžkými vyběleními se v západním Atlantiku do roku 2016 nezkracoval. Teprve pozdější vedra tam dosáhla mimořádné
          síly. Přehled výsledků v tabulce proto u každého místa uvádí, co se vlastně měřilo.{" "}
          <SourceLink id={gcrmn}>(GCRMN 2026, kapitola Karibik)</SourceLink>{" "}
          <SourceLink id={hughesScience}>(Hughes a kol. 2018)</SourceLink>{" "}
          <SourceLink id={pershing}>(Pershing a kol. 2026)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="srovnani-ztrat-podklad">
              <caption>Ztráty po mořských vedrech podle toho, co studie měřila</caption>
              <thead>
                <tr>
                  <th scope="col">Místo a období</th>
                  <th scope="col">Nejvyšší teplo</th>
                  <th scope="col">Co se měřilo</th>
                  <th scope="col">S čím se srovnává</th>
                  <th scope="col">Výsledek</th>
                </tr>
              </thead>
              <tbody>
                <tr><th scope="row">Velký útes, sever 2024–2025</th><td>neuvádíme, liší se podle útesu</td><td>pokryv dna</td><td>rok 2024</td><td>−24,8 % <SourceLink id={ceccarelli}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Velký útes, celek 2016</th><td>0 až víc než 9 stupňotýdnů</td><td>pokryv dna</td><td>březen a listopad 2016</td><td>−30,0 % <SourceLink id={hughesNature}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Ostrov Lizard 2024</th><td>asi 6 stupňotýdnů</td><td>odumřelá část vybělené plochy</td><td>březen a červen 2024</td><td>92 % <SourceLink id={raoult}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">One Tree 2024</th><td>14,6 stupňotýdne</td><td>mrtvé z vybělených kolonií</td><td>duben a červenec 2024</td><td>53 % <SourceLink id={byrne}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Kiritimati 2015–2016</th><td>asi 25 stupňotýdnů</td><td>pokryv dna</td><td>stav před vedrem</td><td>−89,3 ± 7,1 % <SourceLink id={baum}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Scottův útes 1998 a 2016</th><td>neuvádíme</td><td>pokryv dna</td><td>stav před vedrem</td><td>asi −75 % pokaždé <SourceLink id={thomas}>(zdroj)</SourceLink></td></tr>
                <tr><th scope="row">Středozemní moře 2015–2019</th><td>počet dnů mořského vedra</td><td>prohlídky se zjištěným úhynem</td><td>všech 985 prohlídek</td><td>58 % <SourceLink id={garrabou}>(zdroj)</SourceLink></td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="srovnani-ztrat-podklad">
            Znaménko minus označuje úbytek plochy živých korálů, hodnoty bez znaménka jsou podíly mrtvých kolonií,
            plochy nebo prohlídek. Mezi řádky s různou měřenou veličinou velikost ztráty porovnávat nelze.
          </figcaption>
        </figure>

        <h2 id="doba-obnovy">Doba obnovy</h2>
        <p>
          Útes se vrací dvěma cestami. Přeživší kolonie dorůstají do uvolněného místa a na holý podklad se usazují larvy,
          z nichž vyrostou nové. Oba děje potřebují roky a pokaždé záleží na tom, kolik kolonií přežilo. Měření
          z míst, kde se útes skutečně vrátil, se shodují na 6 až 12 letech. Kde se do sledovaného konce nevrátil,
          vychází z rychlosti růstu 17 až 29 let.{" "}
          <SourceLink id={anderson}>(ostrov Lizard)</SourceLink>{" "}
          <SourceLink id={johns}>(Velký útes, Johns a kol. 2014)</SourceLink>{" "}
          <SourceLink id={robinson}>(Seychely)</SourceLink>{" "}
          <SourceLink id={thomas}>(Scottův útes)</SourceLink>
        </p>
        <CoralFigure
          id="graf-doba-obnovy"
          file="doba-obnovy"
          height={420}
          alt="Roky do obnovení pokryvu: ostrov Lizard 6, sever Velkého útesu 7, pět míst Velkého útesu 7 až 10, šest útesů na Seychelách 7 až 12, Scottův útes 12, dalších šest útesů na Seychelách 17 až 29 podle výpočtu. Odstup mezi těžkými vyběleními: 27 let na začátku 80. let a 5,9 roku v roce 2016."
        >
          Obě části mají stejnou vodorovnou osu v letech. Nahoře je doba od velké ztráty do návratu pokryvu na původní
          hodnotu, úsečky ukazují rozdíl mezi nejrychlejším a nejpomalejším místem. Plné značky jsou pozorované
          návraty, přerušovaná úsečka je výpočet pro útesy, které se dosud neobnovily. Dole je obvyklý odstup mezi
          dvěma těžkými vyběleními. Zdroje:{" "}
          <SourceLink id={anderson}>Anderson 2025</SourceLink>, <SourceLink id={ceccarelli}>Ceccarelli a kol. 2026</SourceLink>,{" "}
          <SourceLink id={johns}>Johns a kol. 2014</SourceLink>, <SourceLink id={robinson}>Robinson a kol. 2019</SourceLink>,{" "}
          <SourceLink id={thomas}>Thomas a kol. 2024</SourceLink> a{" "}
          <SourceLink id={hughesScience}>Hughes a kol. 2018</SourceLink>.
        </CoralFigure>
        <p>
          Klid mezi vedry je dnes kratší než většina těchto dob. Ze záznamů pro sto míst v 54 zemích plyne, že těžké
          vybělení, tedy víc než třetina bílých kolonií, se na začátku 80. let vracelo jednou za 27 let. V roce 2016 to
          bylo jednou za necelých šest let. Rychlý návrat severu Velkého bariérového útesu tak spadá k dolní hranici
          pozorovaných dob a další vedro jej zastihlo hned po něm.{" "}
          <SourceLink id={hughesScience}>(Hughes a kol. 2018)</SourceLink>
        </p>

        <h3 id="pokryv-a-druhy">Pokryv a druhová skladba</h3>
        <p>
          Obnovená plocha neznamená obnovené společenstvo. Ze šesti sledovaných společenstev na Velkém bariérovém útesu
          se pokryv vrátil v pěti, původní skladba druhů jen ve čtyřech a trvalo to déle. V okamžiku, kdy plocha dosáhla
          výchozí hodnoty, odpovídala skladba původní zhruba ze tří čtvrtin.{" "}
          <SourceLink id={johns}>(Johns a kol. 2014)</SourceLink>
        </p>
        <p>
          Podobně dopadl ostrov Lizard, kde v roce 2023 pokryv převyšoval výchozí stav, ale počet korálových čeledí
          zůstával nižší. Pomalu rostoucí druhy potřebují k návratu desítky let. Údaj 6 až 12 let tedy popisuje návrat
          plochy rychle rostoucích korálů. Návrat původního společenstva trvá déle a dočkala se ho jen část sledovaných míst. <SourceLink id={anderson}>(Anderson 2025)</SourceLink>{" "}
          <SourceLink id={hughesNature}>(pomalé druhy, Hughes a kol. 2018)</SourceLink>
        </p>

        <h2 id="ochrana-koralu">Co ztrátu zmenší</h2>
        <p>
          Teplotu moře místní správa neovlivní. Může však zmenšit ostatní ztráty, zvýšit počet přeživších kolonií
          a pomoci návratu. Účinek se u jednotlivých opatření podařilo změřit velmi rozdílně.
        </p>
        <h3 id="zasahy-proti-hvezdicim">Zásahy proti hvězdicím</h3>
        <p>
          Nejlépe doložená je ochrana před hvězdicí zvanou trnová koruna. Přemnožené hvězdice spásají živou tkáň
          korálů a na Velkém bariérovém útesu patřily k hlavním příčinám ztrát. Potápěči je hubí jednotlivě vpichem
          octa nebo žlučové soli. Na napadených útesech bez zásahu ubývalo za rok 3,6 % korálů. Kde zasahovali často,
          pokryv se udržel nebo mírně rostl, podobně jako na útesech bez přemnožení.{" "}
          <SourceLink id={matthews}>(Matthews a kol. 2024)</SourceLink>
        </p>
        <CoralFigure
          id="graf-ochrana"
          file="ochrana"
          height={320}
          alt="Roční změna pokryvu živých korálů: bez přemnožení hvězdic +1,1 % (0,2 až 2,0), hodně zásahů +0,54 % (−0,6 až 1,7), málo zásahů −1,6 % (−3,0 až −0,26), žádný zásah −3,6 % (−5,4 až −1,8)."
        >
          Vodorovná osa udává odhad roční změny pokryvu v procentech, svislá čára uprostřed označuje stav beze změny.
          Body jsou střední odhady a úsečky 90% intervaly věrohodnosti. „Hodně“ a „málo“ zásahů dělí medián, tedy
          prostřední hodnota počtu zásahů na napadených útesech. Zdroj:{" "}
          <SourceLink id={matthews}>Matthews a kol. 2024 (CC BY 4.0)</SourceLink>.
        </CoralFigure>
        <p>
          Srovnávané útesy se nelišily jen zásahy. Potápěči vyráželi přednostně na místa cenná pro přírodu nebo pro
          cestovní ruch a do výsledku mohly promluvit cyklony i bělení, které od sebe nejde úplně oddělit. Interval pro
          časté zásahy sahá i pod nulu. Doložené je tedy zastavení úbytku, nikoli jistý růst. Při vedru, jaké přišlo
          v roce 2024, navíc hvězdice tvořily jen malou část ztrát.{" "}
          <SourceLink id={matthews}>(Matthews a kol. 2024)</SourceLink>{" "}
          <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>
        </p>

        <h3 id="rezervace-a-voda">Rezervace a stav vody</h3>
        <p>
          Samotné vyhlášení rezervace korály před bělením neochrání. Srovnání více než tří tisíc míst v 73 zemích
          nenašlo v rozsahu vybělení rozdíl mezi chráněným a nechráněným mořem. Odpovídá to zkušenosti z útesu One Tree. Na Seychelách se chráněné útesy dokonce obnovovaly pomaleji než lovené, což autory překvapilo. Rezervace omezuje rybolov a stavby, teplou vodu nezastaví.{" "}
          <SourceLink id={johnson}>(Johnson a kol. 2022)</SourceLink>{" "}
          <SourceLink id={byrne}>(One Tree)</SourceLink>{" "} <SourceLink id={robinson}>(Seychely)</SourceLink>
        </p>
        <p>
          Místní stav útesu ovšem rozhoduje o tom, kolik vybělených korálů přežije. Na 223 místech bylo při čtyřech
          stupňotýdnech odumírání desetkrát vyšší tam, kde už předtím rostlo mnoho mořských řas. Kiritimati přidává, že odolné druhy hynou víc
          u osídleného břehu. Obě práce porovnávají různá místa, nikoli stejný útes před opatřením a po něm, takže neříkají, o kolik by přežití zlepšilo omezení znečištění nebo rybolovu.{" "}
          <SourceLink id={donovan}>(Donovan a kol. 2021)</SourceLink>{" "}
          <SourceLink id={baum}>(Baum a kol. 2023)</SourceLink>
        </p>

        <h3 id="vysazovani">Vysazování korálů</h3>
        <p>
          Vysazování dokáže obnovit malou plochu rychleji než příroda. Na indonéském útesu rozbitém rybolovem
          výbušninami vzrostl díky kovovým rámům s korálovými úlomky pokryv za čtyři roky ze 17 na 56 %. Šlo ale
          převážně o větevnaté druhy, které vedro snášejí špatně. Z 299 vysazených míst po celém světě jich 57 % do
          pěti let zažilo tepelný stres, při němž hrozí bělení. Vysazování tedy léčí jinou škodu než teplo a jeho
          výsledek závisí na příštím vedru.{" "}
          <SourceLink id={lange}>(Lange a kol. 2024)</SourceLink>{" "}
          <SourceLink id={mula}>(Mulà a kol. 2025)</SourceLink>
        </p>

        <h2 id="vyvoj-ve-svete">Vývoj ve světě od 80. let</h2>
        <p>
          Tepelná zátěž útesů roste s každou další vlnou světového bělení. V letech 1997–1999 zasáhly aspoň čtyři
          stupňotýdny pětinu míst s korálovým útesem, v letech 2014–2017 dvě třetiny. Při čtvrté vlně to během jediného
          roku, od února 2024 do února 2025, bylo 77 % míst. Podle NOAA vlna skončila v polovině roku 2025 a zahrnula
          nejméně 83 zemí. <SourceLink id={eakin}>(Eakin a kol. 2026)</SourceLink>{" "}
          <SourceLink id={spady}>(Spady a kol. 2026)</SourceLink>{" "}
          <SourceLink id={noaa}>(NOAA 2026)</SourceLink>
        </p>
        <CoralFigure
          id="graf-svet"
          file="svet"
          height={500}
          alt="Nahoře podíl míst s korálovým útesem, kde se nahromadily aspoň 4 stupňotýdny: 20,9 % v letech 1997 až 1999, 37,2 % v letech 2009 až 2011 a 65,8 % v letech 2014 až 2017. Aspoň 8 stupňotýdnů: 2,5, 9,5 a 23,6 %. Dole světový pokryv živých korálů: 30,2 % v letech 1980 až 2009, 27,3 % v letech 2020 až 2024 a 25,8 % v roce 2024."
        >
          Nahoře je podíl čtverců o straně 5 km s korálovým útesem, kde teplo podle družic překročilo danou hranici.
          Dole je odhad průměrného pokryvu živých korálů na světě v procentech plochy dna, úsečka u roku 2024 je
          rozpětí 24,6 až 27,0 %. U delších období souhrn studie rozpětí průměru neuvádí. Zdroje:{" "}
          <SourceLink id={eakin}>Eakin a kol. 2026 (CC BY 4.0)</SourceLink> a{" "}
          <SourceLink id={gcrmn}>GCRMN 2026</SourceLink>.
        </CoralFigure>
        <p>
          Živých korálů ubylo méně, než by odpovídalo růstu tepla, protože se útesy mezi vedry vracely. Průměrný pokryv
          klesl z 30,2 % v letech 1980–2009 na 25,8 % v roce 2024. Z těchto dvou čísel nám vychází úbytek o 15 %,
          tedy zhruba o sedminu. Každá ze čtyř světových vln ubrala 7 až 10 % korálů. Po třetí z nich pokryv o 6 %
          vzrostl a teprve čtvrtá jej stlačila na nejnižší hodnotu záznamu.{" "}
          <SourceLink id={gcrmn}>(GCRMN 2026)</SourceLink>{" "}
          <SourceLink id={eakin}>(rozsah třetí vlny, Eakin a kol. 2026)</SourceLink>
        </p>
        <p>
          Světový průměr zakrývá opačný vývoj v různých mořích. V Karibiku pokryv klesl téměř na polovinu, v západní části Indického oceánu a v jižní Asii vzrostl. Tamní záznamy ale začínají v době, kdy už byly útesy poškozené. Austrálie se propadla do roku 2014 a potom až do vedra roku 2024 rostla. Obraz ovlivňuje i samotná evidence. Zpráva spojuje téměř 37 tisíc míst, z první doby je však údajů málo a část útesů už tehdy korály ztratila. Skutečný úbytek proto může být větší, než ukazuje průměr.{" "}
          <SourceLink id={gcrmn}>(GCRMN 2026)</SourceLink>{" "}
          <SourceLink id={death}>(pokles Velkého útesu do roku 2012)</SourceLink>
        </p>
        <p>
          Část korálů se s teplem možná vyrovnává lépe než dřív. Na 3 351 místech začínalo v letech 1998–2006 bělení
          v průměru při 28,1 °C, v následujícím desetiletí při 28,7 °C. Posun mohl vzniknout přizpůsobením, ale také
          tím, že citlivé druhy a kolonie už zahynuly. Obě možnosti vypadají v záznamu stejně a rozlišilo by je
          sledování týchž kolonií během několika veder.{" "}
          <SourceLink id={sully}>(Sully a kol. 2019)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie a rozdíly výsledků</h2>
        <p>
          Systematický přehled výpočtů budoucnosti útesů ukazuje, jak moc záleží na zvolené metodě. Autoři v březnu
          2023 prošli 2 705 záznamů v databázi Web of Science a vybrali 79 studií. Společně číselně porovnat šlo jen
          výsledky osmi z nich. Práce, které pouze sčítají překročení teplotní hranice, vycházely hůř než modely
          s růstem a dědičností korálů. Přizpůsobení počítala zhruba každá osmá studie. Podmínky, za nichž přehled
          platí, jsou tedy důležitější než jeho průměr.{" "}
          <SourceLink id={klein}>(Klein a kol. 2024)</SourceLink>
        </p>
        <p>
          Pro dobu obnovy po bělení jsme otevřeně dostupný systematický přehled nenašli. Rozmezí 6 až 12 let proto
          skládáme z pěti jednotlivých míst. Dvě z nich leží na Velkém bariérovém útesu a jejich záznamy se zčásti
          překrývají. Nezávislé na nich jsou Seychely a Scottův útes. Všechny práce popisují hlavně útesy, které se
          vrátily, a rozmezí tak může být příznivější než skutečnost ve světě.{" "}
          <SourceLink id={johns}>(Johns a kol. 2014)</SourceLink>{" "}
          <SourceLink id={robinson}>(Robinson a kol. 2019)</SourceLink>
        </p>
        <p>
          Největší rozpor se týká toho, zda útesy schopnost návratu ztrácejí. Podle rozboru z roku 2018 se rychlost
          obnovy na Velkém bariérovém útesu mezi lety 1992 a 2010 snížila o 84 %. O několik let později přitom pokryv na severu za sedm let vzrostl téměř na trojnásobek. Výsledky si nemusí odporovat. V prvním období útes zatěžovaly cyklony, bělení i splachy z pevniny, druhé bylo z velké části klidnější a prosadili se v něm rychle rostoucí větevníci. Pro naši odpověď z toho plyne, že rychlost návratu není
          stálá vlastnost útesu. Závisí na tom, co se děje v letech po ztrátě.{" "}
          <SourceLink id={ortiz}>(Ortiz a kol. 2018)</SourceLink>{" "}
          <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>
        </p>

        <h2 id="podil-oteplovani">Podíl oteplování</h2>
        <p>
          Teplo, které korály v posledních letech vybělilo, by se bez oteplení způsobeného člověkem téměř nikde
          nenahromadilo. Zjistil to výpočet pro 71 oblastí s hlášeným bělením v letech 2018–2025. Nejvyšší tepelná
          zátěž by v něm dosáhla čtyř stupňotýdnů jen v jediné z nich, ve středním Kurošiu u Japonska. V 51 oblastech by
          nedosáhla ani jednoho. <SourceLink id={pershing}>(Pershing a kol. 2026)</SourceLink>
        </p>
        <p>
          Klima bez lidského vlivu autoři odvodili z naměřených denních teplot hladiny. Třináct klimatických modelů
          a dva postupy založené na samotném měření určily, o kolik se teplota v každém místě posunula s oteplením Země
          od let 1850–1900. O tento posun badatelé skutečné teploty snížili. Střídání teplých a chladných let, například
          při El Niñu, v upraveném záznamu zůstalo. Stupňotýdny potom spočítali podruhé stejným postupem jako z původních
          teplot. <SourceLink id={pershing}>(Pershing a kol. 2026, postup)</SourceLink>{" "}
          <Link href="/pozorovani/tepelny-obsah-oceanu/#enso-pacifik">El Niño a teplo v Tichém oceánu</Link>
        </p>
        <CoralFigure
          id="graf-podil"
          file="podil-oteplovani"
          height={480}
          alt="Nejvyšší tepelná zátěž v letech 2018 až 2025 v deseti oblastech. Jižní Karibik 23,4 stupňotýdne ve skutečnosti a 0,9 bez oteplení, severní a střední Rudé moře 15,0 a 0,3, severní Velký útes 12,9 a 1,1, střední Kurošio 17,4 a 5,4. V ostatních oblastech leží hodnota bez oteplení nejvýš na 1,6."
        >
          Vodorovná osa udává nejvyšší tepelnou zátěž ve stupňotýdnech. Prázdné kroužky jsou výpočet pro klima bez
          oteplení způsobeného člověkem, plné body skutečnost podle měření teploty hladiny. Deset oblastí jsme vybrali
          tak, aby pokryly místa z článku a jedinou výjimku. Tabulka studie u hodnot rozpětí neuvádí, a graf je proto
          neukazuje. Graf končí u tepla, počet odumřelých korálů v něm není. Zdroj:{" "}
          <SourceLink id={pershing}>Pershing a kol. 2026, doplňková tabulka S1 (CC BY 4.0)</SourceLink>.
        </CoralFigure>
        <p>
          Nezávislý doklad poskytují samotní koráli. Podle chemického složení jejich kostry lze odhadnout teplotu
          moře v dobách, kdy ji nikdo neměřil. V Korálovém moři u Velkého bariérového útesu bylo v lednu až březnu 2024
          nejtepleji za čtyři sta let, o 1,73 °C nad průměrem let 1618–1899. Modely bez lidského vlivu žádné dlouhodobé
          oteplování tohoto moře nedávají, se započteným lidským vlivem ano.{" "}
          <SourceLink id={henley}>(Henley a kol. 2024)</SourceLink>{" "}
          <Link href="/mechanismy/pohlcovani-a-presun-tepla-oceanem/#pres-hladinu">Jak oceán přijímá teplo přes hladinu</Link>
        </p>
        <p>
          Doložená cesta končí u tepla ve vodě. Žádná z použitých prací nevyčíslila, kolik ze ztráty čtvrtiny korálů na
          severu Velkého bariérového útesu připadá na oteplování. K tomu by bylo potřeba přepočítat úhyn pro klima bez
          lidského vlivu a oddělit přitom cyklony, sladkou vodu a hvězdice. Můžeme říct, že bez oteplení by severní část
          podle výpočtu dostala jeden stupňotýden místo třinácti. Při tak malé zátěži v roce 2016 koráli téměř
          neubývali. <SourceLink id={pershing}>(tabulka S1)</SourceLink>{" "}
          <SourceLink id={hughesNature}>(ztráty při nízké zátěži)</SourceLink>
        </p>
        <p>
          Vliv oteplování se neprokázal všude. Kurošio by vysokou zátěž zažilo i bez něj. Na Čagoských ostrovech pokryv
          v letech 2005 a 2010 neklesl, ačkoli teplo připomínalo ničivý rok 1998. V Karibiku velkou část ztrát
          způsobily nemoci. Oteplování tedy vysvětluje, proč hranice nebezpečného tepla padá na tolika místech současně,
          a skutečná ztráta potom záleží na druzích a na dalších vlivech.{" "}
          <SourceLink id={pershing}>(Kurošio a Čagoské ostrovy)</SourceLink>{" "}
          <SourceLink id={eakin}>(nemoci v Karibiku)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          Pro Velký bariérový útes vychází do roku 2040 pokles průměrného pokryvu na 17 % bez ohledu na to, kterým
          směrem se emise vydají. Do té doby se totiž scénáře v teplotě málo liší. Model sleduje růst, rozmnožování
          a úhyn korálů na víc než 3 800 útesech při vedrech, cyklonách a přemnožení hvězdic. Teplotu mu dodalo deset
          klimatických modelů. Rozpětí je velmi široké a sahá od téměř mrtvého útesu po dnešní stav.{" "}
          <SourceLink id={bozec}>(Bozec a kol. 2025)</SourceLink>{" "}
          Kolik tepla může oceán pohltit při různých emisích, počítá projekce{" "}
          <Link href="/projekce/ohrev-svetoveho-oceanu/">Kolik dalšího tepla může oceán pohltit do roku 2100?</Link>
        </p>
        <CoralFigure
          id="graf-vyhled"
          file="vyhled"
          height={350}
          alt="Vypočtený průměrný pokryv živých korálů na Velkém bariérovém útesu. Zpětný výpočet pro roky 2008 až 2023: 25,4 % s rozpětím 13,8 až 37,1. Rok 2040 napříč scénáři: 17 % (0 až 39). Střední emise v roce 2050: 16 % (0 až 40), v roce 2100: 8 % (0 až 26)."
        >
          Svislá osa udává průměrný pokryv celého útesu v procentech. První bod je zpětný výpočet pro minulost, který lze
          porovnat s měřením, ostatní jsou projekce. Svislé úsečky zahrnují 95 % výsledků modelu. Střední emise označují
          scénář SSP2-4.5. Zdroj: číselné údaje z práce <SourceLink id={bozec}>Bozec a kol. 2025</SourceLink>.
        </CoralFigure>
        <p>
          Po roce 2050 už na emisích záleží. Při středních emisích (SSP2-4.5), které ve studii odpovídají oteplení Země
          asi o 2,7 °C, vychází pro rok 2100 pokryv 8 % a na většině útesů pod 5 %. Při nízkých (SSP1-2.6) a velmi
          nízkých emisích (SSP1-1.9) útes v druhé polovině století roste. Na současnou úroveň se vrátí jen při velmi
          nízkých, s oteplením kolem 1,4 °C. Při vysokých a velmi vysokých emisích (SSP3-7.0 a SSP5-8.5) koráli do konce
          století téměř zmizí. <SourceLink id={bozec}>(Bozec a kol. 2025)</SourceLink>
        </p>
        <p>
          Výpočet už počítá s tím, že se koráli teplu přizpůsobují. Odolnější kolonie v modelu přežívají a část své
          odolnosti předávají potomkům. Jak by výsledek dopadl bez dědičné odolnosti, studie samostatně neuvádí.
          Naznačují to výpočty bez přizpůsobení, které jsou podle systematického přehledu zpravidla horší. Pro 183 útesů
          v různých mořích například vychází, že při velmi vysokých emisích (RCP8.5) by se jich v roce 2050 zmenšovalo
          94 %. Při nízkých emisích (RCP2.6) by jich v roce 2100 dál rostlo 63 %.{" "}
          <SourceLink id={bozec}>(Bozec a kol. 2025)</SourceLink>{" "}
          <SourceLink id={cornwall}>(Cornwall a kol. 2021)</SourceLink>{" "}
          <SourceLink id={klein}>(Klein a kol. 2024)</SourceLink>
        </p>
        <p>
          Pro středomořské korály jsme otevřenou projekci pokryvu nebo úhynu nenašli. Chybí k ní dlouhodobá měření
          obnovy na více místech, protože souvislý záznam máme jen z Columbretes. Tropické výsledky na Evropu přenést
          nelze, jelikož tamní druhy hynou jiným způsobem.{" "}
          <SourceLink id={kersting}>(Kersting a Linares 2019)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Nejpevnější částí odpovědi je pozorovaný úbytek na Velkém bariérovém útesu a to, že s teplem roste. Slabším
          místem je evidence v ostatních mořích, kde jsou záznamy kratší a nerovnoměrné. Srovnání dob obnovy stojí na
          několika útesech. U podílu oteplování je vyčíslené teplo, nikoli odumřelí koráli. Ve výhledu nejvíc záleží na
          tom, jak rychle se koráli dokážou přizpůsobit.{" "}
          <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>{" "}
          <SourceLink id={pershing}>(Pershing a kol. 2026)</SourceLink>{" "}
          <SourceLink id={bozec}>(Bozec a kol. 2025)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot</summary>
          <p>
            <strong>Odhad okem.</strong> Pozorovatel za člunem řadí pokryv do kategorií a jeho odhady bývají nižší než podrobná měření na stálých místech. Obě metody ukazují stejný vývoj, a změna mezi roky je proto spolehlivější než samotná výše pokryvu.{" "}
            <SourceLink id={aimsMethod}>(AIMS, popis metody)</SourceLink>
          </p>
          <p>
            <strong>Výběr útesů.</strong> Ročně se prohlédne asi stovka útesů a jejich seznam se mění. Průměr oblasti
            proto dává model a jeho interval zachycuje výběr i rozdíly mezi útesy. Intervaly pro roky 2024 a 2025 se na
            severu nepřekrývají, změna mezi roky 2025 a 2026 leží u středu a jihu uvnitř nejistoty.{" "}
            <SourceLink id={aims2025}>(AIMS 2024/25)</SourceLink> <SourceLink id={aims2026}>(AIMS 2025/26)</SourceLink>
          </p>
          <p>
            <strong>Teplo z družice.</strong> Družice měří teplotu svrchní vrstvy vody ve čtverci o straně 5 km. V laguně
            nebo na hlubším svahu může být jinak. Na One Tree proto teplotu měřila čidla přímo u kolonií. Ukázala vyšší teploty než družice a výstražných hranic dosáhla o několik dnů dřív.{" "}
            <SourceLink id={skirving}>(Skirving a kol. 2020)</SourceLink>{" "}
            <SourceLink id={byrne}>(Byrne a kol. 2025)</SourceLink>
          </p>
          <p>
            <strong>Souběh příčin.</strong> Cyklony, sladká voda, nemoci a hvězdice působily v týchž letech jako vedro.
            Rozbor z let 1985–2012 jejich podíly odhadl, pro rok 2024 takové rozdělení v procentech zveřejněné není.{" "}
            <SourceLink id={death}>(De’ath a kol. 2012)</SourceLink>{" "}
            <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>
          </p>
          <p>
            <strong>Světový průměr.</strong> Z počátku záznamu je údajů málo a výchozí období zahrnuje i útesy, které už byly poškozené. Úbytek od té doby proto zpráva považuje za spíše podhodnocený. Data končí rokem 2024,
            takže plný dopad poslední vlny v nich ještě není.{" "}
            <SourceLink id={gcrmn}>(GCRMN 2026)</SourceLink>
          </p>
          <p>
            <strong>Klima bez člověka.</strong> Posun teploty odhadlo patnáct postupů, studie ale v tabulce oblastí
            jejich rozdíl neuvádí. Rozdíly mezi skutečností a výpočtem jsou ve většině oblastí mnohonásobné, takže
            hlavní závěr na malé odchylce nestojí. U oblastí blízko čtyř stupňotýdnů by na ní záležet mohlo.{" "}
            <SourceLink id={pershing}>(Pershing a kol. 2026)</SourceLink>
          </p>
          <p>
            <strong>Přizpůsobení.</strong> Model pro Velký bariérový útes předpokládá, že třetina rozdílů v odolnosti
            je dědičná. S jinou hodnotou by výsledek vyšel jinak. Druhým velkým vlivem je
            rozdíl mezi klimatickými modely, a proto rozpětí pro rok 2040 sahá od nuly po 39 %.{" "}
            <SourceLink id={bozec}>(Bozec a kol. 2025)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Severní část Velkého bariérového útesu ztratila mezi roky 2024 a 2025 čtvrtinu živých korálů. Pokryv dna
            klesl z 39,8 na 30,0 %, zatímco v roce 2017 činil 13,6 %. Šlo o ztrátu po sedmi letech růstu a v roce 2026 už
            bylo korálů znovu víc. Hlavní příčinou bylo mořské vedro, k němuž se přidaly cyklony a sladká voda z řek.
            V letech 1985–2012 přitom útes ztrácel korály hlavně kvůli cyklonám a hvězdicím.{" "}
            <SourceLink id={ceccarelli}>(Ceccarelli a kol. 2026)</SourceLink>{" "}
            <SourceLink id={aims2026}>(AIMS 2025/26)</SourceLink>{" "}
            <SourceLink id={death}>(De’ath a kol. 2012)</SourceLink>
          </p>
          <p>
            Teplo rozruší soužití korálu s řasami, korál zbělá a při delším vedru vyhladoví. Na Velkém bariérovém útesu
            ubyly v roce 2016 při čtyřech stupňotýdnech asi dvě pětiny korálů a při osmi dvě třetiny. Stejný směr má
            vztah v Indickém i Tichém oceánu, v Karibiku jej zřejmě zakryla nemoc korálů. Nejčastěji hynou rychle rostoucí
            větevníci. Ve Středozemním moři koráli odumírají i bez vybělení. Změna útesu se přenáší na složení úlovků
            a při dlouhodobém ubývání také na ochranu pobřeží.{" "}
            <SourceLink id={hughesNature}>(Hughes a kol. 2018)</SourceLink>{" "}
            <SourceLink id={eakin}>(Eakin a kol. 2026)</SourceLink>{" "}
            <SourceLink id={kersting}>(Kersting a Linares 2019)</SourceLink>{" "}
            <SourceLink id={hamilton}>(Hamilton a kol. 2022)</SourceLink>{" "}
            <SourceLink id={beck}>(Beck a kol. 2018)</SourceLink>
          </p>
          <p>
            Útes se zotaví, když přežije dost kolonií a další vedro přijde dost pozdě. Plocha korálů se na sledovaných
            místech vracela za 6 až 12 let, původní skladba druhů déle. Systematický přehled, který by tuto dobu určil pro celý svět, jsme nenašli. Těžké vybělení se přitom v roce 2016 vracelo už
            po necelých šesti letech. Hubení hvězdic úbytek na napadených útesech zastavilo. Rezervace samy rozsah
            bělení nezmenšily a vysazování obnovilo jen malé plochy. Na světě je dnes živých korálů asi o sedminu
            méně než v letech 1980–2009.{" "}
            <SourceLink id={robinson}>(Robinson a kol. 2019)</SourceLink>{" "}
            <SourceLink id={johns}>(Johns a kol. 2014)</SourceLink>{" "}
            <SourceLink id={hughesScience}>(Hughes a kol. 2018)</SourceLink>{" "}
            <SourceLink id={matthews}>(Matthews a kol. 2024)</SourceLink>{" "}
            <SourceLink id={johnson}>(Johnson a kol. 2022)</SourceLink>{" "}
            <SourceLink id={lange}>(Lange a kol. 2024)</SourceLink>{" "}
            <SourceLink id={gcrmn}>(GCRMN 2026)</SourceLink>
          </p>
          <p>
            Bez oteplení způsobeného člověkem by v letech 2018–2025 hrozilo bělení jen v jedné ze 71 zasažených
            oblastí. Tento výsledek platí pro teplo ve vodě. Kolik odumřelých korálů na oteplování připadá, žádná z použitých prací nevyčíslila. Chybí k tomu výpočet úhynu v klimatu bez lidského vlivu. Pro Velký bariérový útes vychází
            pokles do roku 2040 při všech scénářích emisí. Návrat k dnešnímu stavu do konce století umožňují jen velmi
            nízké emise.{" "}
            <SourceLink id={pershing}>(Pershing a kol. 2026)</SourceLink>{" "}
            <SourceLink id={bozec}>(Bozec a kol. 2025)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
