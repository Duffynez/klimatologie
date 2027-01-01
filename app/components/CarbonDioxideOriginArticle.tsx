import ArticleFigure from "@/app/components/ArticleFigure";
import { Equation } from "./Equation";
import { HypothesisDiagram, type MechanismHypothesis } from "./HypothesisDiagram";
import { HypothesisStory } from "./HypothesisStory";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { InteractiveAid } from "./InteractiveAid";
import { CarbonDioxideOriginAid } from "./CarbonDioxideOriginAid";
import { SourceLink } from "./SourceLink";
import styles from "./CarbonDioxideOriginArticle.module.css";

const media = "/media/puvod-rustu-atmosferickeho-co2";
const hypotheses: readonly MechanismHypothesis[] = [
  {
    id: "ocean", name: "Hlavním čistým zdrojem je oceán",
    prediction: "Oceán musí za sledované období odevzdávat do atmosféry více uhlíku, než z ní přijímá. Rozhoduje součet přes celou hladinu, ne jednotlivá oblast.",
    test: "Z měření CO₂ ve vodě a vzduchu odhadneme směr a velikost výměny. Opakované odběry v hloubce pak ověří, zda v oceánu přibývá uhlík přijatý z atmosféry.",
    observation: "V desetiletí 2015–2024 převládalo pohlcování. Rozbory vody za roky 1994–2007 nezávisle doložily růst odhadované zásoby uhlíku přidaného lidskou činností o 34 ± 4 miliardy tun.",
    verdict: "Pro současný růst neobstála",
    explanation: "Oceán v uvedených obdobích část přísunu do atmosféry zachycoval. Místní uvolňování CO₂ přitom skutečně probíhá.", state: "rejected",
  },
  {
    id: "pevnina", name: "Převažuje úbytek uhlíku z pevninské biosféry",
    prediction: "Pevninské ekosystémy musí být velkým čistým zdrojem. Rozklad a hoření by kromě CO₂ přidávaly také spotřebu kyslíku nad účinek fosilních paliv.",
    test: "Společně vyhodnotíme CO₂ a kyslík. Výsledek porovnáme s oddělenými odhady emisí z využívání půdy a pohlcování vegetací a půdami.",
    observation: "Kyslíkový test ukázal pro roky 1991–1994 čisté ukládání na pevnině. V bilanci 2015–2024 převyšovalo pohlcování 2,4 ± 0,8 emise z využití půdy 1,4 ± 0,7 miliardy tun uhlíku ročně.",
    verdict: "Skutečný příspěvek, nedostatečné vysvětlení",
    explanation: "Odlesňování přidává CO₂ a počasí mění jeho meziroční růst. Celkovou současnou změnu však převaha pevninského uvolňování nevysvětluje.", state: "insufficient",
  },
  {
    id: "fosilni-uhlik", name: "Převládají fosilní emise, část přísunu pohltí příroda",
    prediction: "Ve vzduchu musí být zjistitelná příměs starého uhlíku z paliv. Fosilní emise a změny využití půdy po odečtení pohlcování musí vysvětlit atmosférický přírůstek.",
    test: "Izotopy uhlíku porovnáme s očekávanou příměsí z paliv. Z emisních statistik, pozorování a výpočtů sestavíme uhlíkovou bilanci a zkontrolujeme její součet.",
    observation: "Radiouhlíkový test v USA zjistil fosilní přísun i jeho velikost. Globální bilance 2015–2024 dává po odečtení pohlcování přibližně 5,6 miliardy tun uhlíku ročně, v souladu s růstem v atmosféře.",
    verdict: "Obstála, dnes přijímaná",
    explanation: "Vysvětluje původ uhlíku, jeho množství i současné ukládání na souši a v oceánu. Zahrnuje rovněž emise z využívání půdy.", state: "supported",
  },
];

function Graphic({ name, alt, children }: { name: string; alt: string; children: React.ReactNode }) {
  return (
    <ArticleFigure id={`${name}-schema`} className={`article-figure ${styles.explanatoryFigure}`}
      schema
      link={`${media}/${name}.png`}
      linkLabel="Otevřít vysvětlující grafiku v plné velikosti"
      src={`${media}/${name}.png`}
      alt={alt}
      width={1122}
      height={1402}>
      {children} Krajina a přístroje jsou ilustrace.
    <FigureSource>Vlastní vysvětlující ilustrace vytvořená pomocí AI, CC BY 4.0.</FigureSource>
    <FigureFiles files={[{ href: `${media}/podklady.csv`, label: "data" }, { href: `${media}/podklady.txt`, label: "podklady" }]} />
  </ArticleFigure>
  );
}

export function CarbonDioxideOriginArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="co-vysvetlujeme">Jak si vysvětlujeme přibývání CO₂ v atmosféře</h2>
        <p className="article-prose__intro">
          Na havajské stanici Mauna Loa naměřili v roce 1959 průměrnou roční koncentraci oxidu uhličitého
          315,98 ppm. V roce 2025 už to bylo 427,35 ppm. Jednotka ppm udává, kolik molekul CO₂ připadá na milion
          molekul suchého vzduchu. Tentýž dlouhodobý růst zachycují i <a href="/pozorovani/atmosfericka-koncentrace-co2/#pozorovani">měření z jiných stanic a rozbory vzduchu uchovaného v ledu</a>{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">(NOAA, záznam Mauna Loa)</SourceLink>.
        </p>
        <p>
          Když se moře ohřeje nebo v lese zetlí dřevo, může se do vzduchu uvolnit CO₂. Jinde se v téže době
          CO₂ v moři rozpouští a rostoucí stromy ukládají uhlík do dřeva. Mohou oceán a pevnina dlouhodobě
          vydávat víc uhlíku, než kolik ho přijmou? Dalším možným zdrojem je uhlí, ropa a zemní plyn.
          Jejich spalováním se do ovzduší dostává uhlík, který do té doby zůstával v horninách.
        </p>

        <h2 id="hypotezy">Tři hypotézy a jejich předpovědi</h2>
        <HypothesisDiagram hypotheses={hypotheses} captionId="carbon-origin-hypotheses-caption"
          context={<p>Uhlík sledujeme při přechodu mezi vzduchem, vodou, rostlinami a půdou. Miliarda tun uhlíku označuje hmotnost samotného uhlíku, bez kyslíku v CO₂. Čistý zdroj více odevzdává, než přijímá. Čisté pohlcování znamená opačný rozdíl. Čísla za rok vyjadřují rychlost změny zásoby. Značka ± uvádí odhadovanou nejistotu výsledku.</p>}
          caption={<>Porovnáváme hlavní čistý přísun pro současný dlouhodobý růst. Jednotlivé procesy mohou působit současně. Druhá možnost zahrnuje i lidské odlesňování, třetí je zachovává jako dílčí zdroj. Starší testy mají vlastní uvedené období. Současné porovnání používá průměr let 2015–2024.</>} />

        <h2 id="pribehy">Jak se původ uhlíku zkoumal</h2>
        <HypothesisStory id="ocean" number={1} title="Hlavním čistým zdrojem je oceán">
          <p>
            Ve studené mořské vodě se za jinak stejných podmínek rozpustí více CO₂ než v teplé. Když se tedy
            povrch moře ohřeje, může část rozpuštěného plynu uniknout do vzduchu{" "}
            (<SourceLink id="DOI_10_5194_os_9_193_2013">Rödenbeck a kol. 2013, příloha A1.1</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, oddíl 5.4.4.1</SourceLink>). CO₂ se může
            uvolňovat také tam, kde k hladině vystupuje hlubší voda bohatá na uhlík z rozložených zbytků organismů.
            Nejvíce ho takto uniká v tropech, zejména podél rovníku{" "}
            (<SourceLink id="DOI_10_5194_os_9_193_2013">Rödenbeck a kol. 2013, oddíl 3.4</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, oddíl 3.6.2</SourceLink>).
          </p>
          <p>
            Oteplení moře zvažovali už v roce 1957 Roger Revelle a Hans Suess jako jednu z možných příčin tehdy
            odhadovaného růstu CO₂. Zároveň zkoumali, kolik CO₂ ze spalování paliv oceán pohltí. Ukázali, že chemické
            reakce v mořské vodě ovlivňují, jak velká část přijatého uhlíku v ní může zůstat{" "}
            <SourceLink id="DOI_10_1111_j_2153_3490_1957_tb01849_x">(Revelle a Suess 1957, s. 23–26)</SourceLink>. Kdyby oceán sám dodával do atmosféry uhlík, který v ní dlouhodobě přibývá, muselo by se přes jeho
            hladinu za celé sledované období uvolnit víc CO₂, než kolik ho moře přijalo.
          </p>
          <Graphic name="ocean" alt="Oceánská hypotéza a dvě kontroly přenosu uhlíku. Oteplení a přísun vody z hloubky mohou podporovat uvolňování CO₂. Celková výměna v letech 2015–2024 však směřovala do oceánu. Odhad jeho zásoby antropogenního uhlíku vzrostl mezi roky 1994 a 2007 o 34 ± 4 miliardy tun.">
            Horní část ukazuje možný zdroj, spodní panely výsledky dvou zkoušek. Korálová označuje uvolňování a tyrkysová pohlcování CO₂. Šipka uvnitř vody představuje proudění. „Místní propad“ znamená oblast, která CO₂ čistě přijímá. Šipky ukazují směr toku. První test odhaduje čistý tok přes hladinu v letech 2015–2024. Druhý sleduje přírůstek zásoby uhlíku z lidské činnosti v letech 1994–2007 (<SourceLink id="DOI_10_1126_science_aau5153">Gruber a kol. 2019</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026</SourceLink>).
          </Graphic>
          <h4 id="ocean-hladina" className={styles.testHeading}>Kterým směrem přechází CO₂ přes hladinu?</h4>
          <p>
            Na výzkumné lodi lze porovnat okolní vzduch se vzduchem, který se nechá ustálit v kontaktu se vzorkem
            povrchové vody{" "}
            <SourceLink id="DOI_10_5194_essd_8_383_2016">(Bakker a kol. 2016, s. 387)</SourceLink>. V obou se změří parciální tlak CO₂, tedy část celkového tlaku, kterou vytváří tento plyn.
            Je-li parciální tlak CO₂ vyšší u vzorku než v okolním vzduchu, moře na daném místě plyn uvolňuje. Při opačném rozdílu
            ho přijímá{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíl 3.6.2)</SourceLink>. Z rozdílu tlaků, rozpustnosti CO₂ a rychlosti větru se odhaduje, kolik plynu projde přes hladinu{" "}
            <SourceLink id="DOI_10_5194_os_9_193_2013">(Rödenbeck a kol. 2013, příloha A1.1)</SourceLink>. Pro celosvětový součet vědci doplňují mezery mezi lodními trasami mimo jiné podle teploty vody{" "}
            <SourceLink id="DOI_10_5194_essd_8_383_2016">(Bakker a kol. 2016, s. 404)</SourceLink>.
          </p>
          <p>
            V letech 2015–2024 pohltil světový oceán podle souhrnné bilance v průměru o 3,2 ± 0,4 miliardy tun
            uhlíku ročně více než před průmyslovou érou. Tehdy moře v součtu uvolňovalo do vzduchu část uhlíku,
            který do něj přinášely řeky, odhadem 0,65 ± 0,3 miliardy tun ročně. Dodatečný příjem je větší než tento
            původní výdej. I po jeho započtení tedy přes hladinu procházelo více CO₂ do oceánu než z něj do ovzduší{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíly 2.5.1, 3.6.2 a 3.8.1)</SourceLink>.
          </p>
          <h4 id="ocean-zasoba" className={styles.testHeading}>Kolik uhlíku přibylo pod hladinou?</h4>
          <p>
            Uhlík přijatý přes hladinu může s vodou postupovat do hloubky. Jestli se tam skutečně ukládá,
            lze zjistit opakovanými odběry. Takové vzorky měl tým Nicolase Grubera z výprav v 90. letech 20. století
            a z následujícího desetiletí. Vědci měřili anorganický uhlík rozpuštěný
            ve vodě, který zahrnuje CO₂ i jeho další chemické formy. Z dalších vlastností vody odhadli, jakou část
            změny lze připsat proudění a rozkladu organických zbytků. Tak mohli odlišit{" "}
            <a href="/pozorovani/acidifikace-oceanu/#zasoba-uhliku">přírůstek zásoby uhlíku z lidských emisí</a>{" "}
            <SourceLink id="DOI_10_1126_science_aau5153">(Gruber a kol. 2019)</SourceLink>.
          </p>
          <p>
            Za celé období 1994–2007 tak podle odhadu přibylo v oceánu 34 ± 4 miliardy tun uhlíku z lidské činnosti. Jeho rozložení v hloubce odpovídalo tomu, že vstoupil přes hladinu a dál ho nesla voda.
            Odběry tak dokládají ukládání části emisí už v dřívějším období. O celkovém směru výměny v letech
            2015–2024 vypovídají měření na hladině, která zahrnují také přirozené uvolňování CO₂{" "}
            (<SourceLink id="DOI_10_1126_science_aau5153">Gruber a kol. 2019, obr. 1 a tab. 2</SourceLink>, <SourceLink id="DATA_GRUBER_2019_OCEAN">mřížka změny zásoby u NOAA</SourceLink>).
          </p>
        </HypothesisStory>

        <HypothesisStory id="pevnina" number={2} title="Převažuje úbytek uhlíku z pevninské biosféry">
          <p>
            V lese najdeme uhlík ve dřevě a kořenech stejně jako v tělech dalších organismů a v odumřelé hmotě
            v půdě. Tyto zásoby sledujeme i v ostatních ekosystémech na souši, které dohromady tvoří pevninskou
            biosféru. Rostliny při fotosyntéze využívají světlo k tvorbě organických látek z CO₂ a vody. Dýcháním,
            rozkladem a při požárech se uhlík vrací do vzduchu{" "}
            (<SourceLink id="DOI_10_5194_acp_10_11707_2010">van der Werf a kol. 2010, požáry</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, oddíl 5.2.1.4 a obr. 5.12</SourceLink>). Pokud by na souši dlouhodobě převládal výdej,
            musely by se zásoby uhlíku v rostlinách a půdě zmenšovat{" "}
            <SourceLink id="DOI_10_2307_1942531">(Houghton a kol. 1983, s. 235–236)</SourceLink>.
          </p>
          <p>
            První soustavná měření Charlese Keelinga zachytila na severní polokouli výrazné sezonní kolísání{" "}
            <SourceLink id="DOI_10_1111_j_2153_3490_1960_tb01300_x">(Keeling 1960)</SourceLink>.{" "}
            Když během vegetačního období přijímají rostliny více uhlíku, než se ho vrací dýcháním a rozkladem,
            koncentrace CO₂ ve vzduchu klesá. Jakmile fotosyntéza zeslábne, může se poměr obrátit{" "}
            <SourceLink id="DOI_10_1146_annurev_energy_23_1_207">(Bender, Battle a Keeling 1998, s. 209 a 211)</SourceLink>. Už dříve Keeling v místních
            vzorcích vzduchu zachytil i CO₂ uvolněný rostlinami a půdou{" "}
            <SourceLink id="WEB_SCRIPPS_Keeling_Variations_1957">(Keeling 1957, s. 45)</SourceLink>. Samotná roční vlna však neříká, kolik uhlíku ve
            vegetaci a půdě zůstalo za celý rok.
          </p>
          <p>
            Množství uhlíku uvolněného po odlesnění se dá odhadnout ze změn v krajině. Tým Richarda Houghtona
            v roce 1983 spočítal pro 69 regionálních ekosystémů změny zásob po vykácení lesa, obdělávání půdy
            a opětovném zarůstání. Odhady vztáhl k ploše, na které tyto změny proběhly. Za rok 1980 tak vyšel
            čistý únik 1,8 až 4,7 miliardy tun uhlíku do vzduchu. Široké rozpětí odráželo hlavně nejistotu
            v tehdejší rozloze odlesnění{" "}
            <SourceLink id="DOI_10_2307_1942531">(Houghton a kol. 1983, s. 235–236)</SourceLink>. Uhlík ovšem mohou ukládat jiné lesy i půdy. O směru výměny mezi celou pevninou a ovzduším
            proto rozhoduje bilance všech ekosystémů{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíly 2.2 a 2.6)</SourceLink>.
          </p>
          <Graphic name="pevnina" alt="Pevnina současně uhlík uvolňuje a ukládá. Kyslíkový test za roky 1991–1994 odhadl čistý příjem 2,0 ± 0,9 miliardy tun uhlíku ročně. V bilanci 2015–2024 proti emisím z využití půdy 1,4 ± 0,7 stojí pohlcování 2,4 ± 0,8 miliardy tun uhlíku ročně.">
            Horní část porovnává uvolňování při hoření a rozkladu za přístupu kyslíku s ukládáním při růstu.
            Korálové šipky míří z ekosystému do vzduchu, tyrkysové k rostlinám. Spodní hodnoty představují
            čisté příspěvky v uvedených obdobích, údaj 2,4 není celá fotosyntéza (<SourceLink id="DOI_10_1038_381218a0">Keeling a kol. 1996</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026</SourceLink>).
          </Graphic>
          <h4 id="pevnina-kyslik" className={styles.testHeading}>Co o ukládání uhlíku prozrazuje kyslík ve vzduchu?</h4>
          <p>
            Při spalování paliv v ovzduší přibývá CO₂ a ubývá kyslíku. Když uhlík ze vzduchu přijímají rostliny
            při fotosyntéze, uvolňují kyslík zpět. Při dýchání a rozkladu za přístupu vzduchu se kyslík naopak
            spotřebovává. Přechod CO₂ do mořské vody takovou výměnu kyslíku nevyžaduje. Změny obou plynů proto pomáhají rozlišit, kolik uhlíku přijala pevnina a kolik oceán{" "}
            (<SourceLink id="DOI_10_1038_358723a0">Keeling a Shertz 1992, s. 723</SourceLink>, <SourceLink id="DOI_10_1146_annurev_energy_23_1_207">Bender, Battle a Keeling 1998</SourceLink>).
          </p>
          <p>
            Ralph Keeling a Stephen Shertz v roce 1992 ukázali, že přesná měření poměru kyslíku k dusíku ve vzduchu
            dokážou rozlišit nepatrný dlouhodobý pokles kyslíku i při jeho sezonním kolísání{" "}
            <SourceLink id="DOI_10_1038_358723a0">(Keeling a Shertz 1992)</SourceLink>. V roce 1996 pak Keeling, Stephen Piper a Martin Heimann porovnali{" "}
            <a href="/pozorovani/atmosfericka-koncentrace-co2/#uhlik-a-kyslik">změny CO₂ a kyslíku</a> ve vzorcích z Alertu, La Jolly a mysu Grim. Ze spotřeby jednotlivých paliv
            spočítali, kolik kyslíku by při jejich spálení mělo ubýt a kolik CO₂ by mělo přibýt. Pak hledali,
            jak velký příjem uhlíku na souši a v moři odpovídá naměřeným změnám obou plynů{" "}
            <SourceLink id="DOI_10_1038_381218a0">(Keeling a kol. 1996)</SourceLink>.
          </p>
          <p>
            V letech 1991–1994 ubývalo kyslíku pomaleji, než odpovídalo samotnému spalování. Při tehdejších předpokladech
            o výměně kyslíku s oceánem vysvětlovala rozdíl čistá tvorba organické hmoty na souši. Z obou plynů
            autoři odhadli, že pevnina přijala v průměru o 2,0 ± 0,9 miliardy tun uhlíku ročně více, než vydala{" "}
            <SourceLink id="DOI_10_1038_381218a0">(Keeling a kol. 1996, obr. 2)</SourceLink>.
          </p>
          <h4 id="pevnina-bilance" className={styles.testHeading}>Kolik uhlíku pevnina vydala a přijala v letech 2015–2024?</h4>
          <p>
            Pro roky 2015–2024 jsou vedle měření plynů k dispozici také dva odhady vycházející ze změn na souši.
            První zachycuje emise z kácení, obdělávání půdy a těžby dřeva po odečtení uhlíku uloženého
            při následném růstu. Druhý sleduje, jak růst rostlin, dýchání a zásoby uhlíku v půdě
            reagují na koncentraci CO₂, teplotu, srážky a dostupnost živin. Díky tomuto rozdělení se může projevit
            úbytek uhlíku po odlesnění, i když jinde vegetace uhlík získává{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíly 2.2 a 2.6)</SourceLink>.
          </p>
          <p>
            Emise ze změn využití půdy činily v tomto desetiletí v průměru 1,4 ± 0,7 miliardy tun uhlíku ročně.
            Vlivem změn prostředí přitom vegetace a půdy pohlcovaly 2,4 ± 0,8 miliardy tun ročně. Podle středních
            odhadů tak na souši zůstávala v průměru jedna miliarda tun uhlíku ročně navíc.
          </p>
          <p>
            Stejný rozdíl lze odhadnout také z měření vzduchu. Vědci podle proudění hledali, kde a v jakém množství
            by pevnina musela CO₂ přijímat nebo vydávat, aby vysvětlili koncentrace naměřené na stanicích.
            Vyšel jim čistý příjem 1,3 ± 0,3 miliardy tun uhlíku ročně. Z kyslíkové bilance vyšlo pro stejné období
            0,7 ± 0,8 miliardy tun ročně. Druhý odhad připouští i malý čistý výdej. Žádný z těchto výsledků však
            neukazuje tak velký úbytek uhlíku na souši, aby mohl vysvětlit dlouhodobý růst CO₂ ve vzduchu{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, tab. 7 a oddíly 2.7, 2.8 a 3.8.1)</SourceLink>.
          </p>
        </HypothesisStory>

        <HypothesisStory id="fosilni-uhlik" number={3} title="Převládají fosilní emise, část přísunu pohltí příroda">
          <p>
            Při spalování uhlí, ropy a zemního plynu se uhlík z paliv slučuje s kyslíkem a do ovzduší odchází
            jako CO₂. Kolik ho mohlo ve vzduchu přibýt, odhadoval už v roce 1938 Guy Stewart Callendar. Porovnal
            spotřebu paliv se staršími měřeními koncentrace a spočítal, že za předchozí půlstoletí lidé vypustili
            asi 150 miliard tun CO₂. Zde jde o hmotnost celého plynu včetně kyslíku. Ve vzduchu podle
            něj zůstaly přibližně tři čtvrtiny{" "}
            <SourceLink id="1938_Callendar">(Callendar 1938, s. 223)</SourceLink>. Pozdější měření atmosféry a oceánu tento podíl
            zpřesnila. Z emisí od roku 1959, včetně těch ze změn využití půdy, zůstalo ve vzduchu asi 44 %{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíl 3.9.1)</SourceLink>.
          </p>
          <p>
            Původ uhlíku lze zkoumat i přímo ve vzduchu. Atomy uhlíku se vyskytují v různě těžkých podobách,
            kterým říkáme izotopy. Nejběžnější je stabilní uhlík 12, vzácnější je stabilní uhlík 13.
            Při fotosyntéze rostliny o něco snáze přijímají lehčí uhlík 12. Stejnou stopu si uchovala fosilní paliva vzniklá z dávné organické
            hmoty. Jejich spalováním by se proto měl v atmosférickém CO₂ snižovat poměr uhlíku 13 k uhlíku 12.
            Mezi lety 1850 a 2015 tento poměr skutečně klesl, jak ukazují rozbory vzduchu z ledu a pozdější přímé odběry{" "}
            <SourceLink id="DOI_10_5194_gmd_10_4405_2017">(Graven a kol. 2017, oddíl 4)</SourceLink>. Stejným směrem jej však může změnit i uhlík
            uvolněný z dnešních rostlin{" "}
            <SourceLink id="DOI_10_1029_2019GB006170">(Graven, Keeling a Rogelj 2020, oddíly 2 a 5)</SourceLink>.
          </p>
          <p>
            Stáří obou zdrojů pomáhá rozlišit uhlík 14 neboli radiouhlík. V atmosféře průběžně vzniká a živé
            rostliny ho přijímají spolu s ostatním uhlíkem. Je však radioaktivní. Za miliony let v horninách se
            v palivech prakticky všechen rozpadl. Spalováním se proto do vzduchu přidává CO₂ s téměř nulovým
            obsahem uhlíku 14 a jeho podíl v okolním CO₂ se snižuje. Takové ředění rozpoznal už v roce 1955 Hans
            Suess porovnáním uhlíku v letokruzích. Dřevo z let 1936–1953 obsahovalo i po opravě o radioaktivní
            rozpad v průměru asi o 1,7 % méně uhlíku 14 než dřevo z 19. století{" "}
            (<SourceLink id="DOI_10_1111_j_2153_3490_1957_tb01849_x">Revelle a Suess 1957, s. 22–23 a tab. 5</SourceLink>, <SourceLink id="DOI_10_1029_2019GB006170">Graven a kol. 2020, oddíl 2</SourceLink>). Poměr izotopů lze měřit pomocí{" "}
            <a href="/metody/hmotnostni-a-izotopova-spektrometrie/">hmotnostní spektrometrie</a>.
          </p>
          <Graphic name="fosilni-uhlik" alt="Původ uhlíku z fosilních paliv a dvě zkoušky. Fosilní uhlík má rostlinnou izotopovou stopu a téměř neobsahuje radiouhlík. Test USA za rok 2010 odhadl 1,653 ± 0,030 miliardy tun uhlíku z fosilních zdrojů a cementu. Globální bilance 2015–2024 porovnává emise 9,8 a 1,4 s pohlcováním 3,2 a 2,4 a atmosférickým přírůstkem 5,6 miliardy tun uhlíku ročně.">
            Horní část vysvětluje přísun a mísení. Barevné oblaky znázorňují vzorky plynu, nejsou viditelným CO₂.
            Čísla dole přebírají publikované výsledky. U bilance jde o změny vůči přirozenému pozadí, nikoli
            o všechny výměny. Fosilní položka zahrnuje výrobu cementu i odečet jeho následného pohlcování CO₂.
            Význam nejistot a rozdílný rozsah obou testů rozvádí text (<SourceLink id="DOI_10_1073_pnas_1919032117">Basu a kol. 2020</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026</SourceLink>).
          </Graphic>
          <h4 id="fosilni-radiouhlik" className={styles.testHeading}>Dají se emise USA odhadnout ze vzorků vzduchu?</h4>
          <p>
            Vzorek vzduchu vypovídá i o emisích z míst, přes která vzduch před odběrem proudil. Sourish Basu
            a kolegové tuto souvislost využili pro odhad emisí USA za rok 2010. Z větší části měli vzorky ze
            severoamerické sítě amerického úřadu pro oceán a atmosféru (NOAA). Pomocí modelu proudění hledali
            takové rozložení emisí, při kterém by na stanice dorazil vzduch s naměřeným množstvím CO₂ i podílem radiouhlíku.
            Výpočet opakovali s různými výchozími mapami emisí, aby zjistili, nakolik výsledek určuje volba mapy{" "}
            <SourceLink id="DOI_10_1073_pnas_1919032117">(Basu a kol. 2020)</SourceLink>.
          </p>
          <p>
            Pro USA vyšel za rok 2010 odhad 1,653 ± 0,030 miliardy tun uhlíku z fosilních paliv a výroby cementu.
            Také při výrobě cementu se z vápence uvolňuje geologicky starý uhlík. Uvedená nejistota odpovídá jedné
            směrodatné odchylce a zachycuje náhodné chyby zahrnuté do výpočtu. Odhad ze vzorků vzduchu odpovídal
            podrobné americké evidenci emisí Vulcan a převyšoval několik jiných soupisů{" "}
            <SourceLink id="DOI_10_1073_pnas_1919032117">(Basu a kol. 2020, obr. 2–3)</SourceLink>.
          </p>
          <h4 id="fosilni-bilance" className={styles.testHeading}>Odpovídá světová bilance přírůstku CO₂ ve vzduchu?</h4>
          <p>
            Americká měření dávají odhad emisí jedné země. Pro vysvětlení růstu CO₂ v atmosféře jako celku
            potřebujeme znát přísun i pohlcování za celý svět. Jestliže lidé uhlíku
            vypouštějí víc, než kolik ho navíc pohltí oceán a pevnina, rozdíl by měl být měřitelný v atmosféře.
            Global Carbon Budget proto porovnává emise podle spotřeby paliv a změn využití půdy s odhady pohlcování
            z oceánských a pevninských měření a výpočtů. Atmosférický přírůstek se určuje přímo ze změn koncentrace
            CO₂. Kdyby se pohlcování pouze dopočítalo jako chybějící zbytek, vyšla by shoda automaticky{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíl 2)</SourceLink>.
          </p>
          <p>
            Tabulka uvádí průměrné roční hodnoty za období 2015–2024 podle vydání Global Carbon Budget 2025,
            které vyšlo v květnu 2026. První dva řádky sečteme a od výsledku odečteme pohlcování na dalších dvou
            řádcích. Výsledek můžeme porovnat s měřením v posledním řádku. U fosilních paliv a průmyslu je již
            odečten CO₂, který postupně vážou cementové materiály při chemické reakci zvané karbonatace{" "}
            (<SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, tab. 7</SourceLink>, <SourceLink id="DATA_GCB_2025">globální datová tabulka, verze 1.1</SourceLink>).
          </p>
          <div className={styles.tableScroll}>
            <table className={styles.budget}>
              <caption>Světová bilance 2015–2024. Miliardy tun uhlíku za rok, ± jedna směrodatná odchylka podle zdroje.</caption>
              <thead><tr><th scope="col">Příspěvek</th><th scope="col">Hodnota</th></tr></thead>
              <tbody>
                <tr><th scope="row">Fosilní paliva a průmysl, po odečtení karbonatace cementu</th><td>9,8 ± 0,5</td></tr>
                <tr><th scope="row">Emise ze změn využití půdy</th><td>1,4 ± 0,7</td></tr>
                <tr><th scope="row">Pohlcování oceánem</th><td>3,2 ± 0,4</td></tr>
                <tr><th scope="row">Pohlcování pevninou při změnách prostředí</th><td>2,4 ± 0,8</td></tr>
                <tr><th scope="row">Změřený přírůstek v atmosféře</th><td>5,6 ± 0,02</td></tr>
              </tbody>
            </table>
          </div>
          <Equation tex={String.raw`9{,}8 + 1{,}4 - 3{,}2 - 2{,}4 \approx 5{,}6`} />
          <p>
            Z 11,2 miliardy tun uhlíku, které lidé za rok v průměru vypustili, tak podle výpočtu zůstalo v atmosféře
            přibližně 5,6 miliardy tun. Přírůstek odvozený z měření atmosférického CO₂ činil za stejné desetiletí
            5,6 ± 0,02 miliardy tun uhlíku ročně{" "}
            <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026)</SourceLink>.
          </p>
          <p>
            Stejné porovnání lze udělat pro každý rok od roku 1959, kterým roční tabulka bilance začíná. V pomůcce
            pod tímto odstavcem si můžete zvolit vlastní období. Za celých 66 let zůstalo v atmosféře asi 44 %
            vypuštěného uhlíku, v desetiletí z tabulky přibližně polovina. Zkuste období zkrátit na jediný rok.
            Podíl pak kolísá zhruba od pětiny do tří čtvrtin. V žádném roce však v atmosféře nepřibylo víc uhlíku,
            než kolik lidé vypustili{" "}
            <SourceLink id="DATA_GCB_2025">(globální datová tabulka, verze 1.1, list Global Carbon Budget)</SourceLink>.
          </p>
          <p>
            Tento rozdíl ukazuje směr čistého toku. Kdyby oceán a pevnina dohromady uhlík do vzduchu přidávaly,
            muselo by ho v atmosféře přibývat víc, než odpovídá lidským emisím. Přibývá ho méně, a to i ve srovnání
            se samotnými emisemi z fosilních paliv a průmyslu. Oceán a pevnina si s atmosférou vyměňují velká
            množství uhlíku oběma směry. Po sečtení ho však z atmosféry odebírají.
          </p>
          <InteractiveAid id="pomucka-bilance-po-letech" title="Kolik jsme vypustili a kolik zůstalo ve vzduchu?" kind="data"
            instructions="Posuvníky vyberte první a poslední rok období. Tlačítky se vrátíte k celému záznamu nebo k desetiletí z tabulky a přepnete mezi ročními hodnotami a součtem za období. Sledujte, jak vysoko leží změřený přírůstek proti emisím."
            caption={<>
              Graf ukazuje roční hodnoty světové uhlíkové bilance za roky 1959–2024, po přepnutí jejich součet za zvolené období. Sloupce jsou emise, čára s body změřený přírůstek v atmosféře. Nejistoty graf nezobrazuje.
            </>}
            method={<>
              <p>
                <strong>Data.</strong> Roční hodnoty světové uhlíkové bilance za roky 1959–2024 pocházejí z <SourceLink id="DATA_GCB_2025">globální tabulky Global Carbon Budget 2025 (verze 1.1, list Global Carbon Budget)</SourceLink>.
                Postup popisují <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. (2026, oddíl 2)</SourceLink>.
                Emise z fosilních paliv a průmyslu vycházejí ze statistik spotřeby paliv a průmyslové výroby. Stejně jako v tabulce nad pomůckou je od nich odečten CO₂ vázaný karbonatací cementu. Emise ze změn využití půdy jsou průměrem tří výpočtů, které ze záznamů o změnách krajiny sčítají úbytky a přírůstky zásob uhlíku.
                Přírůstek v atmosféře není výsledkem modelu. Zdroj ho určuje ze změřené koncentrace CO₂: do roku 1980 ze stanic Mauna Loa a jižní pól, kde měřil program Scrippsova oceánografického ústavu, od roku 1980 z celosvětového průměru stanic úřadu NOAA.
              </p>
              <p>
                <strong>Výpočet.</strong> Pomůcka sčítá roční hodnoty za zvolené období. Změna koncentrace o 1 ppm odpovídá ve zdroji 2,124 miliardy tun uhlíku.
              </p>
              <p>
                <strong>Předpoklady a meze.</strong> Nejistoty podle zdroje odpovídají jedné směrodatné odchylce: fosilní emise ±5 %, změny využití půdy ±0,7 miliardy tun uhlíku ročně, přírůstek v atmosféře od roku 1980 kolem ±0,2, pohlcování oceánem v průměru ±0,4 a pevninou ±0,5 miliardy tun ročně.
                Graf nejistoty nezobrazuje. Součty proto uvádíme na celé miliardy tun, u období do pěti let na desetiny.
              </p>
              <FigureSource>Vlastní zpracování Klimatologie.eu připravené s pomocí AI, CC BY 4.0.</FigureSource>
              <FigureFiles files={[
            { href: `${media}/bilance-1959-2024.csv`, label: "tabulka ročních hodnot" },
            { href: `${media}/bilance-obdobi.mjs`, label: "spustitelný výpočet součtů za období" },
            { href: `${media}/podklady.txt`, label: "popis podkladů" },
          ]} />
            </>}>
            <CarbonDioxideOriginAid />
          </InteractiveAid>
        </HypothesisStory>

        <h2 id="mechanismus">Proč část emisí zůstává v atmosféře</h2>
        <p>
          Oceán v letech 2015–2024 uhlík v součtu přijímal. Na pevnině se část uhlíku vracela do vzduchu
          kvůli odlesňování, celkově však i zde převládalo ukládání. Izotopové složení uhlíku spolu se světovou
          bilancí ukazuje na spalování fosilních paliv jako hlavní příčinu růstu{" "}
          (<SourceLink id="DOI_10_1073_pnas_1919032117">Basu a kol. 2020</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, tab. 7</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, oddíl 5.2.1</SourceLink>). Spalováním se do výměny mezi vzduchem, vodou a organismy zapojuje uhlík, který byl
          miliony let uložený pod zemí. Moře a rostliny si každý rok vymění s atmosférou mnohem více uhlíku,
          než kolik ho lidé uvolní spalováním paliv. Jen rostliny na souši přijmou při fotosyntéze podle odhadů
          pro roky 2008–2010 asi 106 až 130 miliard tun uhlíku ročně, a většina se ho zase vrátí do vzduchu{" "}
          (<SourceLink id="DOI_10_5194_bg_17_1343_2020">Jung a kol. 2020, abstrakt</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, obr. 5.12</SourceLink>). Velikost této výměny však sama o sobě růst koncentrace
          nezastaví. Rozhoduje, kolik uhlíku oceán a pevnina po odečtení vlastního výdeje skutečně uloží{" "}
          (<SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, oddíl 3.6.2</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, oddíl 5.1.1</SourceLink>).
        </p>
        <h3>Co omezuje pohlcování v oceánu a na souši</h3>
        <p>
          Když ve vzduchu nad hladinou přibývá CO₂, zvětšuje se rozdíl parciálních tlaků, který podporuje
          rozpouštění plynu. Část CO₂ ve vodě chemicky reaguje. Uhlík je pak ve vodě rozpuštěný i v podobě
          hydrogenuhličitanových a uhličitanových iontů, tedy elektricky nabitých částic. Voda tím může pojmout
          více uhlíku, než kdyby všechen zůstával v podobě CO₂. Jak ale přibývá rozpuštěného CO₂, stoupá i jeho
          parciální tlak na straně vody a další příjem zpomaluje. Proudění může část uhlíku odnést do hloubky,
          takže povrchová voda může dál přijímat CO₂ ze vzduchu. Změny složení vody zachycují také{" "}
          <a href="/pozorovani/acidifikace-oceanu/">měření kyselosti oceánu</a>{" "}
          (<SourceLink id="DOI_10_1111_j_2153_3490_1957_tb01849_x">Revelle a Suess 1957</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, oddíl 5.2.1.3</SourceLink>).
        </p>
        <p>
          Na souši může vyšší koncentrace CO₂ podpořit fotosyntézu. Kolik uhlíku díky tomu uloží třeba les,
          záleží i na tom, zda mají stromy dost vody a živin. Když strom odumře a jeho dřevo se rozkládá, část
          uhlíku se vrací do ovzduší. Pro dlouhodobé pohlcování proto záleží na tom, o kolik se zásoba uhlíku
          v porostu a v půdě za danou dobu zvětší{" "}
          (<SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, oddíl 5.2.1.4</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, oddíl 2.6</SourceLink>).
        </p>
        <h3>Proč v některém roce přibude více CO₂ než v jiném</h3>
        <p>
          Sezonní pokles a opětovný růst CO₂ se v měřeních z Mauna Loa opakují{" "}
          <SourceLink id="DOI_10_1111_j_2153_3490_1976_tb00701_x">(Keeling a kol. 1976, s. 547)</SourceLink>. Velikost celoročního přírůstku
          se přitom rok od roku mění. V roce 2022 přibylo asi 1,9 ppm, v roce 2024 asi 3,3 ppm{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">(NOAA, roční přírůstky na Mauna Loa)</SourceLink>. Sucho oslabuje fotosyntézu více než dýchání ekosystémů, takže
          pevnina může přijmout méně CO₂. Požáry navíc mohou uvolnit uhlík uložený v předchozích letech. V ovzduší
          tak může přibýt více CO₂ i při stejné spotřebě paliv{" "}
          (<SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, oddíly 3.7.2 a 3.7.3</SourceLink>, <SourceLink id="DOI_10_5194_acp_10_11707_2010">van der Werf a kol. 2010</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, Cross-Chapter Box 5.1</SourceLink>). Mezi roky se mění
          také proudění v oceánu, a s ním množství CO₂, které uniká z tropického Pacifiku{" "}
          <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíl 3.6.2)</SourceLink>.
        </p>
        <p>
          Zvlášť nejistý je odhad, kolik uhlíku v konkrétním roce přijala pevnina. Například v roce 2024 přesáhl součet
          pohlcování a atmosférického přírůstku podle těchto odhadů emise asi o 1,7 miliardy tun uhlíku.
          I když se bilance v průměru za desetiletí uzavírá, v jednotlivém roce v ní může zůstat takto velký rozdíl{" "}
          <SourceLink id="DOI_10_5194_essd_18_3211_2026">(Friedlingstein a kol. 2026, oddíly 3.8–3.9)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            Některé odhady pohlcování vycházejí ze stejných stanic, emisních statistik nebo výpočtů proudění.
            Chyba ve společném vstupu se může projevit v několika výsledcích najednou. Rozbory mořské vody
            poskytují jiný druh kontroly, i u nich však záleží na tom, jak se oddělí vliv přirozených změn
            a jak se doplní neproměřené oblasti{" "}
            (<SourceLink id="DOI_10_1126_science_aau5153">Gruber a kol. 2019</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, oddíl 3.8</SourceLink>).
          </p>
          <p>
            Při výpočtu fosilních emisí z uhlíku 14 záleží i na jeho dalších zdrojích. Jeho množství v atmosféře
            ovlivňuje výměna se starší
            vodou a půdou, provoz jaderných zařízení a atmosférické zkoušky jaderných zbraní, které ve 20. století
            výrazně zvýšily obsah radiouhlíku. S těmito vlivy je třeba v izotopovém odhadu počítat{" "}
            <SourceLink id="DOI_10_1029_2019GB006170">(Graven a kol. 2020)</SourceLink>.
          </p>
          <p>
            Oceán si s atmosférou vyměňuje také kyslík. Oteplující se voda může část rozpuštěného kyslíku vydat do
            vzduchu. Přisouzení všeho tohoto kyslíku fotosyntéze na souši by nadhodnotilo množství uhlíku, které
            pevnina uložila. Současné odhady proto započítávají také kyslík uvolněný při oteplování oceánu.
            Starší odhad z let 1991–1994 vychází z tehdejších předpokladů o této výměně{" "}
            (<SourceLink id="DOI_10_1146_annurev_energy_23_1_207">Bender a kol. 1998</SourceLink>, <SourceLink id="DOI_10_5194_essd_18_3211_2026">Friedlingstein a kol. 2026, oddíl 2.8</SourceLink>).
          </p>
          <p>
            U radiouhlíkového odhadu amerických emisí zachycuje údaj ±0,030 miliardy tun zahrnuté náhodné chyby.
            Odlišný předpoklad o výměně uhlíku mezi vzduchem a vegetací však může posunout celý výsledek. Autoři
            proto zkoušeli také citlivost odhadu na tuto výměnu{" "}
            <SourceLink id="DOI_10_1073_pnas_1919032117">(Basu a kol. 2020)</SourceLink>.
          </p>
          <p>
            Kdyby opakované odhady z atmosféry dlouhodobě ukazovaly na podstatně menší fosilní emise, než vycházejí
            ze spotřeby paliv, bylo by nutné jejich příspěvek k růstu CO₂ přehodnotit. Vysvětlení založené hlavně
            na přírodním zdroji by navíc muselo doložit odpovídající úbytek uhlíku v oceánu nebo na souši
            a vysvětlit současně změny izotopů uhlíku i množství kyslíku ve vzduchu.
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            CO₂ v atmosféře dlouhodobě přibývá hlavně proto, že spalováním uhlí, ropy a zemního plynu uvolňujeme
            uhlík z geologických zásob. Jeho příměs lze rozpoznat podle izotopového složení CO₂ ve vzduchu.
            Další uhlík se uvolňuje například po vykácení lesa. Rozbory mořské vody a změny kyslíku ve vzduchu
            pomáhají určit, kolik uhlíku oceán a pevnina zase přijaly. V průměru let 2015–2024 takto pohltily
            zhruba polovinu lidských emisí. Druhá polovina zvýšila množství CO₂ v atmosféře.
          </p>
        </div>

        <aside className="article-related-mechanism" aria-label="Navazující vysvětlení">
          <p>Co přibývající CO₂ dělá se zářením, vysvětluje článek <a href="/mechanismy/radiacni-pusobeni-sklenikovych-plynu/">Proč další CO₂ mění tepelné záření Země?</a></p>
          <p>Kolik z vypuštěného CO₂ zůstane ve vzduchu při různých emisích, rozebírá projekce <a href="/projekce/podil-co2-v-atmosfere/">Jaká část vypuštěného CO₂ zůstane v atmosféře?</a></p>
        </aside>

        <h2 id="prameny">Zdroje a data</h2>
        <div className="article-source-groups">
          <section><h3>Historické kroky</h3><ul>
            <li><SourceLink id="1938_Callendar">Callendar 1938</SourceLink>: bilance spalování a atmosférického přibývání CO₂.</li>
            <li><SourceLink id="DOI_10_1111_j_2153_3490_1957_tb01849_x">Revelle a Suess 1957</SourceLink>: oceánská výměna, chemie mořské vody a možné příčiny růstu.</li>
            <li><SourceLink id="WEB_SCRIPPS_Keeling_Variations_1957">Keeling 1957</SourceLink>: CO₂ uvolněný rostlinami a půdou v místních vzorcích vzduchu.</li>
            <li><SourceLink id="DOI_10_1111_j_2153_3490_1960_tb01300_x">Keeling 1960</SourceLink> a <SourceLink id="DOI_10_1111_j_2153_3490_1976_tb00701_x">Keeling a kol. 1976</SourceLink>: složení vzduchu, sezonní vývoj a záznam z Mauna Loa.</li>
            <li><SourceLink id="DOI_10_2307_1942531">Houghton a kol. 1983</SourceLink>: změny zásob po využití půdy. Veřejný přetisk v příloze D zprávy ORNL/CDIAC-79 začíná na straně 118 souboru PDF.</li>
            <li><SourceLink id="DOI_10_1038_358723a0">Keeling a Shertz 1992</SourceLink> a <SourceLink id="DOI_10_1038_381218a0">Keeling, Piper a Heimann 1996</SourceLink>: přesná kyslíková měření a rozdělení propadů.</li>
          </ul></section>
          <section><h3>Nezávislé testy a výklad</h3><ul>
            <li><SourceLink id="DOI_10_5194_essd_8_383_2016">Bakker a kol. 2016</SourceLink>: soubor lodních měření CO₂ v povrchové vodě a jeho použití.</li>
            <li><SourceLink id="DOI_10_5194_os_9_193_2013">Rödenbeck a kol. 2013</SourceLink>: výpočet výměny CO₂ přes hladinu z lodních měření, větru a teploty vody.</li>
            <li><SourceLink id="DOI_10_5194_bg_17_1343_2020">Jung a kol. 2020</SourceLink>: odhad světové fotosyntézy z měření nad ekosystémy.</li>
            <li><SourceLink id="DOI_10_5194_acp_10_11707_2010">van der Werf a kol. 2010</SourceLink>: uhlík uvolněný požáry a jeho meziroční změny.</li>
            <li><SourceLink id="DOI_10_5194_gmd_10_4405_2017">Graven a kol. 2017</SourceLink>: sestavené záznamy izotopů uhlíku v atmosférickém CO₂ od roku 1850.</li>
            <li><SourceLink id="DOI_10_1126_science_aau5153">Gruber a kol. 2019</SourceLink>: odhad změny zásoby antropogenního uhlíku v oceánu, 1994–2007.</li>
            <li><SourceLink id="DOI_10_1073_pnas_1919032117">Basu a kol. 2020</SourceLink>: radiouhlíková kontrola emisí USA za rok 2010.</li>
            <li><SourceLink id="DOI_10_1029_2019GB006170">Graven, Keeling a Rogelj 2020</SourceLink>: fyzika, historie a záznamy izotopů uhlíku.</li>
            <li><SourceLink id="DOI_10_1146_annurev_energy_23_1_207">Bender, Battle a Keeling 1998</SourceLink>: vysvětlení kyslíkové bilance a jejích předpokladů.</li>
            <li><SourceLink id="DOI_10_1017_9781009157896_007">IPCC AR6, kapitola 5</SourceLink>: souhrnné hodnocení uhlíkového cyklu, původu růstu a zpětných vazeb.</li>
            <li><SourceLink id="DOI_10_5194_essd_18_3211_2026">Global Carbon Budget 2025</SourceLink>, Friedlingstein a kol. 2026: postupy a výsledky globální bilance, zejména tabulka 7 a oddíly 2.2, 2.5–2.8 a 3.6–3.9.</li>
          </ul></section>
          <section><h3>Pozorování, data a podklady grafik</h3><ul>
            <li><SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">NOAA: Mauna Loa</SourceLink>: tabulky přímého měření. Roční průměry odpovídají verzi v navazujícím pozorovacím článku.</li>
            <li><SourceLink id="DATA_GCB_2025">Datový doplněk Global Carbon Budget 2025</SourceLink>. Karta odkazuje na globální tabulku ve verzi 1.1 a na celé vydání s národními bilancemi.</li>
            <li><SourceLink id="DATA_GRUBER_2019_OCEAN">NOAA: oceánský uhlík 1994–2007</SourceLink>: původní zpracované výsledky Gruberova týmu a dokumentace.</li>
            <li><SourceLink id="DATA_SCRIPPS_O2">Scripps O₂: veřejná měření</SourceLink>: současné staniční záznamy CO₂ a poměru kyslíku k dusíku.</li>
            <li>Vlastní grafiky o oceánu, pevnině a fosilním uhlíku jsou vytvořené pomocí AI, CC BY 4.0.</li>
          </ul>
      <FileList files={[
        { href: `${media}/bilance-1959-2024.csv`, label: "Roční hodnoty světové bilance 1959–2024", note: "Převzaté z globální tabulky Global Carbon Budget 2025 pro pomůcku u testu světové bilance." },
        { href: `${media}/bilance-obdobi.mjs`, label: "Výpočet součtů za období" },
        { href: `${media}/podklady.csv`, label: "Přepis čísel použitých v článku a grafikách", note: "Přepis souhrnných výsledků nenahrazuje původní měření." },
        { href: `${media}/podklady.txt`, label: "Význam údajů, zdroje a licence" },
      ]} /></section>
        </div>
      </div>
    </article>
  );
}
