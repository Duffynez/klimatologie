import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import { Equation, InlineMath } from "./Equation";
import { HypothesisDiagram, type MechanismHypothesis } from "./HypothesisDiagram";
import { HypothesisStory } from "./HypothesisStory";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { InteractiveAid } from "./InteractiveAid";
import { PermafrostProfileAid } from "./PermafrostProfileAid";
import { PermafrostWaveAid } from "./PermafrostWaveAid";
import { SourceLink } from "./SourceLink";
import styles from "./PermafrostMechanismsArticle.module.css";

const media = "/media/permafrost-mechanismy";
const hypotheses: readonly MechanismHypothesis[] = [
  {
    id: "teplo-z-hloubky",
    name: "Oteplování přichází z hloubky",
    prediction: "Zvýšení přísunu tepla pod permafrostem má nejprve změnit hlubokou část teplotního profilu. Stálý přísun zdola udržuje teplotní rozdíl s hloubkou, ale sám nevytvoří nové oteplení soustředěné u povrchu.",
    test: "Změříme teplotu až pod zmrzlou vrstvu a tepelnou vodivost vzorků. Spočítáme tok tepla zdola a porovnáme očekávaný profil s měřením v horní části vrtů.",
    observation: "V Prudhoe Bay se doložil přísun tepla zdola. Horních přibližně 160 metrů však bylo teplejších, než odpovídalo pokračování hlubokého profilu k povrchu.",
    verdict: "Skutečný zdroj tepla, který sám nestačí",
    explanation: "Vnitřní teplo Země pomáhá určit spodní hranici permafrostu. Samo nevysvětluje pozorovaný průběh oteplování jeho horní části.",
    state: "insufficient",
  },
  {
    id: "teplo-od-povrchu",
    name: "Oteplování začíná změnou podmínek u povrchu",
    prediction: "Změna teploty povrchu se vedením tepla šíří dolů, s hloubkou slábne a zpožďuje se. Silnější sníh při stejném počasí omezí zimní ochlazování půdy. Tání ledu spotřebuje část dodané energie.",
    test: "Vypočítáme profil po oteplení povrchu, vrty znovu změříme v dalších letech a porovnáme půdu pod sněhovou závějí s okolní tundrou.",
    observation: "Výpočet zachytil mělkou teplotní odchylku. Pozdější vrtná měření doložila další oteplení. Pod sněhovými závějemi byla půda v zimě teplejší a dříve zmrzlá vrstva v létě rozmrzala.",
    verdict: "Podpořené vysvětlení sledovaných změn",
    explanation: "Rozhodují změny přísunu i úniku tepla u povrchu. Sníh, voda a vlastnosti půdy určují, kolik energie se dostane do hloubky a co tam způsobí.",
    state: "supported",
  },
];

type TestPanel = { title: string; prediction: string; test: string; result: string };
function Graphic({ name, alt, tests, source, children }: { name: string; alt: string; tests: TestPanel[]; source: ReactNode; children: ReactNode }) {
  return <ArticleFigure
    className={`article-figure ${styles.explanatoryFigure}`}
    schema
    link={`${media}/${name}.svg`}
    linkLabel="Otevřít schéma v plné velikosti"
    src={`${media}/${name}.svg`}
    width={1100}
    height={660}
    alt={alt}
    after={<div className={styles.testPanels}>{tests.map(test => <section className={styles.testPanel} key={test.title}>
      <h4>{test.title}</h4>
      <dl><dt>Předpověď</dt><dd>{test.prediction}</dd><dt>Zkouška</dt><dd>{test.test}</dd><dt>Výsledek</dt><dd>{test.result}</dd></dl>
    </section>)}</div>}>{children} Barvy rozlišují popsané děje, délky šipek nevyjadřují měřený tok tepla.
      <FigureSource>{source} Vlastní kvalitativní schéma Klimatologie.eu připravené s pomocí AI, CC BY 4.0.</FigureSource>
      <FigureFiles files={[{ href: `${media}/podklady.txt`, label: "podklady" }]} />
    </ArticleFigure>;
}

export function PermafrostMechanismsArticle() {
  return <article className="article-layout"><div className="article-prose">
    <h2 id="co-vysvetlujeme">Co se děje pod vrstvou, která v létě rozmrzá?</h2>
    <p className="article-prose__intro">
      Na konci léta vědci na tundře měří sondou, jak hluboko půda rozmrzla. Vrstva, která v létě rozmrzá a v zimě znovu promrzá, se nazývá <a href="/metody/mereni-hloubky-sezonniho-rozmrzani/">aktivní vrstva</a>.
      Pod ní bývá permafrost, tedy zemina nebo hornina, která zůstává nejméně dva roky po sobě při teplotě 0 °C nebo nižší <SourceLink id="DOI_10_1038_s41467_018_08240_4">(Biskaborn a kol. 2019, úvod)</SourceLink>. Tuto podmínku může splnit i suchá skála.
    </p>
    <p>
      Jak se mění teplota hlouběji? Tým Borise Biskaborna porovnal roční průměry teploty ve 123 vrtech s dostatečně dlouhým záznamem. Při výpočtu světového průměru dostaly větší váhu oblasti, kde permafrost zabírá větší plochu.
      Za období 2007–2016 vyšlo průměrné oteplení o <strong>0,29 °C za desetiletí</strong>. Nejistotu tohoto odhadu autoři vyjádřili 95% intervalem spolehlivosti od 0,17 do 0,41 °C za desetiletí.
      V pěti vrtech teplota v hloubce deseti metrů překročila 0 °C. Na těchto místech tak <a href="/pozorovani/snehova-pokryvka-a-permafrost/#teplota-permafrostu">měření teploty podloží</a> doložilo i rozmrznutí v hloubce čidla. Odkud může potřebné teplo přicházet? <SourceLink id="DOI_10_1038_s41467_018_08240_4">(Biskaborn a kol. 2019)</SourceLink>
    </p>

    <h2 id="hypotezy">Dvě hypotézy a jejich předpovědi</h2>
    <HypothesisDiagram hypotheses={hypotheses} captionId="permafrost-hypotheses-caption"
      context={<p>Oba zdroje tepla působí současně. Porovnáváme jejich schopnost vysvětlit oteplování horní části permafrostu v uvedených měřeních. Teplotní profil je sled teplot od povrchu do hloubky, nikoli časová řada jediného čidla.</p>}
      caption={<>Pro rozlišení je podstatné, ve které hloubce změna začíná a jak postupuje. Místní vrt a pokus ověřují fyzikální děj, globální četnost jeho projevů zjišťuje pozorovací síť.</>} />

    <h2 id="pribehy">Jak vrty a terénní pokusy odhalily cestu tepla</h2>
    <HypothesisStory id="teplo-z-hloubky" number={1} title="Oteplování přichází z hloubky">
      <p>
        Na severu Aljašky sahá permafrost místy stovky metrů hluboko. Pod ním leží teplejší horniny, ze kterých teplo postupuje vzhůru. Tento přirozený přísun tepla ze zemského nitra se nazývá geotermální tok. Pomáhá určit, jak hluboko může zmrzlá vrstva sahat.
        Kdyby však nynější oteplování začínalo hluboko pod permafrostem, muselo by se zvýšení teploty projevit nejdřív ve spodní části vrtu{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982)</SourceLink>.
      </p>
      <p>
        Po objevu ropy v šedesátých letech získali vědci v Prudhoe Bay na severu Aljašky přístup k hlubokým vrtům. Arthur Lachenbruch a jeho kolegové tak mohli zjistit, proč zde permafrost sahá tak hluboko.
        Ve studii z roku 1982 porovnali teploty ze 14 vrtů s laboratorním měřením. Na úlomcích hornin vynesených při vrtání zjišťovali, jak dobře zdejší materiál vede teplo <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 3–6)</SourceLink>.
      </p>
      <p>
        Při stejném rozdílu teplot mezi dvěma hloubkami projde dobře vodivou horninou za sekundu více tepla než špatně vodivou. Z vodivosti horniny a z toho, o kolik stupňů se teplota mění na metr hloubky, lze vypočítat tok tepla.
        Tam, kde má hornina stejnou vodivost a přísun tepla zdola je ustálený, roste teplota s hloubkou rovnoměrně{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, vedení tepla)</SourceLink>.
      </p>
      <Graphic name="teplo-z-hloubky" alt="Teplo z hlubších hornin proudí vzhůru přes spodní hranici permafrostu. Vrt měří celý profil. Oteplení omezené na horní část se od průběhu očekávaného při stálém přísunu zdola odlišuje."
        tests={[{ title: "Test 1 · Hluboký profil a vodivost", prediction: "Stálý tok zdola odpovídá hlubokému teplotnímu spádu. Nový zdroj pod permafrostem se projeví nejdříve dole.", test: "Porovnáme teploty ve vrtech a nezávisle měřenou vodivost materiálu.", result: "Tok zdola je přítomen. Přebytek tepla v horních asi 160 m vyžaduje další vysvětlení." }]}
        source={<>Směr vedení tepla a rozdíl mezi hlubokým průběhem a mělkou odchylkou podle <SourceLink id="DOI_10_3133_ofr82535">Lachenbrucha a kol. (1982, obr. 3 a tab. 2)</SourceLink>.</>}>
        Teplo z hlubších hornin proudí vzhůru přes spodní hranici permafrostu. Oteplení, které se omezuje na horní část vrtu, tomuto průběhu neodpovídá. Křivky jsou názorným schématem, nikoli překreslenými měřeními.
      </Graphic>

      <h4 id="test-hluboky-profil" className={styles.testHeading}>Test 1 · Hluboký profil a vodivost</h4>
      <p>
        Teplotu podloží zvýší už samotné vrtání. Vědci se proto opírali hlavně o devět vrtů, kde z tohoto ohřevu zbývalo při posledním měření podle odhadu nejvýše několik desetin stupně.
        Přibližně v 600 metrech teplota začala s hloubkou růst rychleji. Led vede teplo lépe než kapalná voda. Naměřený zlom tak odpovídal přechodu od sedimentů s ledem v pórech k hlubším sedimentům, jejichž póry vyplňovala voda{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 6–17)</SourceLink>.
      </p>
      <p>
        Pro Prudhoe Bay vyšel geotermální tok přibližně <strong>0,054 ± 0,008 W/m²</strong>. Každým čtverečním metrem podloží tak za sekundu prošlo vzhůru zhruba 0,054 joulu energie. Rozpětí ± 0,008 W/m² autoři uvedli jako opatrný odhad nejistoty.
        Podobný tok zjistili i jinde na aljašském pobřeží. Velkou hloubku zdejšího permafrostu vysvětlila dobrá vodivost sedimentů. K přenosu stejného množství tepla jim stačil menší rozdíl teplot na metr. Od studeného povrchu proto teplota rostla s hloubkou pomaleji{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, tab. 2 a s. 24–25)</SourceLink>.
      </p>
      <p>
        Vědci pak vzali téměř přímý úsek teplotního profilu ze zmrzlého podloží a prodloužili ho směrem k povrchu. V hloubce 50 metrů ukazovaly teploměry v průměru asi o 1 °C více, než vycházelo podle této přímky.
        Směrem dolů se rozdíl zmenšoval a v hloubce kolem 160 metrů už byl sotva patrný. Takový průběh odpovídá oteplení, které začalo u povrchu{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 18–19)</SourceLink>.
      </p>
      <p>
        Geotermální tok měl podle téže studie řádově podobnou velikost jako dlouhodobý přebytek tepla, který do půdy vstupoval shora. O tom, odkud přišlo oteplení, tedy vypovídalo hlavně místo, kde teplota vybočila z očekávaného průběhu{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 23)</SourceLink>.
      </p>
    </HypothesisStory>

    <HypothesisStory id="teplo-od-povrchu" number={2} title="Oteplování začíná změnou podmínek u povrchu">
      <p>
        Jak dlouho musí být zemský povrch teplejší, aby se změna projevila i sto metrů pod ním? Teplo proniká podložím postupně. Jedno teplé léto se projeví hlavně ve svrchní vrstvě, kdežto změna trvající desítky let ovlivní i větší hloubky.
        Lachenbruchův tým navázal na své práce ze šedesátých let. Spočítal, jaký teplotní profil by v Prudhoe Bay zanechaly tři různé průběhy oteplování povrchu{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 18–23)</SourceLink>.
      </p>
      <p>
        Povrch půdy může být teplejší i v letech, kdy se průměrná teplota vzduchu změnila jen málo. V zimě může silnější sněhová pokrývka zpomalit únik tepla z půdy do chladného vzduchu <SourceLink id="DOI_10_3133_ofr94694">(Lachenbruch 1994, s. 12–14)</SourceLink>.{" "}
        V létě záleží například na tom, kolik slunečního záření půda pohltí. Na permafrostu na Špicberkách bylo pohlcené sluneční záření v létě hlavním zdrojem energie na povrchu a pohánělo i rozmrzání půdy <SourceLink id="DOI_10_5194_tc_3_245_2009">(Westermann a kol. 2009, abstrakt a oddíl 5)</SourceLink>.
      </p>
      <Graphic name="teplo-od-povrchu" alt="V létě proudí teplo z teplejšího povrchu do půdy a část energie spotřebuje tání ledu. V zimě sněhová závěj omezuje únik tepla do chladného vzduchu, takže půda pod ní zůstává teplejší než okolní tundra."
        tests={[
          { title: "Test 2 · Výpočet změny od povrchu", prediction: "Dlouhé oteplování vytvoří teplou odchylku, která směrem do hloubky slábne.", test: "Porovnáme řešení vedení tepla s velikostí a dosahem odchylky ve vrtech.", result: "Změnu v Prudhoe Bay vystihl odhad oteplení povrchu asi o 1,8 °C v průběhu zhruba století." },
          { title: "Test 3 · Návrat do stejných vrtů", prediction: "Při pokračujícím oteplování se bude měnit i profil, který jsme už změřili.", test: "Po letech opakujeme teplotní měření a kontrolujeme kalibraci i odeznívání zásahu vrtáním.", result: "Na severu Aljašky vzrostla teplota ve 20 m od konce osmdesátých let do konce souboru v roce 2013 o 2–3 °C." },
          { title: "Test 4 · Sníh zachycený plotem", prediction: "Silnější sníh omezí zimní ztrátu tepla, ale může zdržet jarní ohřev. Rozhodne celoroční bilance.", test: "Srovnáme teploty pod závějí a na kontrolní tundře v letech 1999–2005.", result: "Zimní půda pod závějemi byla teplejší, letní zpravidla chladnější. V části dříve zmrzlé půdy začalo sezonní rozmrzání." },
        ]}
        source={<>Fyzika podle <SourceLink id="DOI_10_3133_ofr94694">Lachenbrucha (1994)</SourceLink>, ověření podle <SourceLink id="DOI_10_3133_ofr82535">Lachenbrucha a kol. (1982)</SourceLink>, <SourceLink id="DOI_10_5194_essd_6_201_2014">Clowa (2014)</SourceLink> a <SourceLink id="DOI_10_1657_Hinkel_Hurd_2006">Hinkela a Hurda (2006)</SourceLink>.</>}>
        V létě proudí teplo z povrchu do půdy a část ho spotřebuje tání ledu. V zimě sníh omezuje únik tepla do chladného vzduchu.
      </Graphic>

      <h4 id="test-povrchovy-vypocet" className={styles.testHeading}>Test 2 · Výpočet změny od povrchu</h4>
      <p>
        Vědci zadali do výpočtu tepelné vlastnosti místních sedimentů. V jedné variantě teplota povrchu náhle stoupla a pak se už neměnila. Ve druhé náhle a natrvalo vzrostl přísun tepla do půdy. Ve třetí teplota povrchu rostla rovnoměrně.
        Pro každou variantu spočítali, jak dlouho by oteplování muselo trvat, aby výsledek odpovídal velikosti i hloubce odchylky naměřené ve vrtech{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, rovnice 13–20)</SourceLink>.
      </p>
      <p>
        Z profilů odvodili, že průměrná teplota povrchu půdy vzrostla přibližně z −10,9 na −9,1 °C, tedy o 1,8 °C. Oteplovala se tak i zemina, která dál zůstávala zmrzlá.
        Aby v hloubce 160 metrů zbývala teplotní odchylka jen asi 0,1 °C, muselo by od náhlého zvýšení teploty uplynout 67 let. Pro trvale zvýšený přísun tepla vyšlo 90 let a pro rovnoměrný růst teploty 117 let. Všechny tři odhady ukazovaly na oteplení v průběhu zhruba jednoho století{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 19–22)</SourceLink>.
      </p>
      <p>
        Tento výpočet si můžete zopakovat v pomůcce pod tímto odstavcem. Začíná u náhlého skoku teploty před 67 lety. Když dobu zkrátíte, odchylka skončí mělčeji, než kde ji vrty ještě zachytily. Když ji prodloužíte, sahá naopak příliš hluboko.
        Hloubka, do které oteplení dosáhne, roste s odmocninou uplynulého času. Za čtyřnásobnou dobu se tedy dostane jen dvakrát hlouběji. Z hloubky odchylky proto lze zpětně odhadnout, jak dávno oteplování začalo.
      </p>
      <p>
        Zkuste také přepnout směr, odkud teplo přišlo. Kdyby ho přibývalo zdola, odchylka by s hloubkou rostla. Vrty ukázaly opak. Jiný průběh oteplování povrchu naproti tomu tvar křivky změní jen málo: s dobou, kterou pro něj uvádí studie, prochází křivka téměř stejnými místy.
      </p>
      <InteractiveAid id="pomucka-profil-vrtu" title="Jak hluboko už oteplení došlo?" kind="model"
        instructions="Posuvníky změňte dobu od začátku oteplování a velikost oteplení povrchu. Tlačítky vyberte průběh oteplování a směr, odkud teplo přišlo. Sledujte, zda křivka prochází kroužky, které vyznačují výsledek z vrtů."
        caption={<>
          Graf je svislý řez podložím: dolů přibývá hloubka a doprava oteplení proti původnímu stavu. Kroužky vyznačují jen dva údaje z vrtů, naměřený teplotní profil v grafu není. Čára pro teplo zdola ukazuje pouze tvar.
        </>}
        method={<>
          <p>
            <strong>Výpočet.</strong> Počítáme vedení tepla ve stejnorodém podloží pro tři průběhy oteplování povrchu, které porovnali <SourceLink id="DOI_10_3133_ofr82535">Lachenbruch a kol. (1982, rovnice 13–20 a s. 18–22)</SourceLink>.
            Čára pro teplo zdola odpovídá ustálenému stavu při větším přísunu tepla z hloubky a nezměněné teplotě povrchu. Její sklon jsme zvolili tak, aby v 50 metrech souhlasila s vrty.
          </p>
          <p>
            <strong>Data.</strong> Z téže studie přebíráme teplotní vodivost 0,0000016 m²/s, oteplení povrchu o 1,8 °C, doby 67, 90 a 117 let i oba údaje z vrtů.
          </p>
          <p>
            <strong>Předpoklady a meze.</strong> Model počítá pouze se svislým vedením tepla a se stálou teplotní vodivostí. Zanedbává tání ledu a skupenské teplo, sníh, vegetaci i vrstvy s různými vlastnostmi. Hodnoty proto uvádíme nejvýše na desetinu stupně a hloubku dosahu na pět metrů.
          </p>
          <FigureSource>Vlastní zpracování Klimatologie.eu připravené s pomocí AI, CC BY 4.0.</FigureSource>
          <FigureFiles files={[
            { href: `${media}/profil-vrtu.csv`, label: "tabulka hodnot" },
            { href: `${media}/profil-vrtu.mjs`, label: "spustitelný výpočet s rovnicemi" },
            { href: `${media}/podklady.txt`, label: "popis podkladů" },
          ]} />
        </>}>
        <PermafrostProfileAid />
      </InteractiveAid>
      <p>
        Výpočet i první odhad toku tepla vycházely z týchž vrtů. Dokládají, že oteplování od povrchu dokáže vysvětlit naměřený tvar profilu. Podobný výsledek ale daly různé průběhy oteplování.
        Při <a href="/metody/rekonstrukce-teploty-z-vrtu/">rekonstrukci teploty z vrtů</a> proto můžeme odhadnout dlouhodobé změny teploty půdy. Jednotlivá teplá léta už v takové hloubce nerozeznáme.
      </p>

      <h4 id="test-opakovane-vrty" className={styles.testHeading}>Test 3 · Návrat do stejných vrtů</h4>
      <p>
        Při další návštěvě téhož vrtu můžeme dlouhodobý vývoj teploty zachytit přímo. Složení hornin v dané hloubce zůstává stejné, takže rozdíl mezi dvěma měřeními nemůže způsobit střídání vrstev s různou vodivostí.
        Gary Clow zveřejnil měření z 23 hlubokých vrtů na severu Aljašky za období 1973–2013. Podle jeho předběžného vyhodnocení se půda ve 20 metrech od konce osmdesátých let do konce sledování oteplila přibližně o 2 až 3 °C podle místa{" "}
        <SourceLink id="DOI_10_5194_essd_6_201_2014">(Clow 2014, oddíly 1 a 3)</SourceLink>.
      </p>
      <p>
        Pro toto srovnání bylo důležité, že přebytečné teplo vnesené vrtáním postupně uniká do okolí. Do roku 1989 už u většiny vrtů zvyšovalo měřenou teplotu jen asi o 0,1 °C nebo méně. Pozdější naměřené oteplení bylo podstatně větší.
        U novějších přístrojů činila standardní nejistota teplotního měření asi 0,003 °C. K ní se může přidat například vliv proudění kapaliny uvnitř vrtu, která přenáší teplo mezi hloubkami. Jak čidlo měří teplotu, popisuje článek o <a href="/metody/odporova-termometrie-a-termistory/">odporové termometrii</a>
        <SourceLink id="DOI_10_5194_essd_6_201_2014">(Clow 2014, oddíly 2–3)</SourceLink>.
      </p>

      <h4 id="test-snehovy-plot" className={styles.testHeading}>Test 4 · Sníh zachycený plotem</h4>
      <p>
        V Barrow na severu Aljašky zachycoval plot sníh, který vítr odnášel z tundry. Kenneth Hinkel a John Hurd tak mohli porovnat místa, která zažívala stejné počasí, ale lišila se tloušťkou a trváním sněhové pokrývky.
        V letech 1999–2005 měřili na devíti místech u plotu a na třech místech v okolní tundře. Čidla uložili do půdy v hloubkách 5, 30 a 50 centimetrů <SourceLink id="DOI_10_1657_Hinkel_Hurd_2006">(Hinkel a Hurd 2006)</SourceLink>.
      </p>
      <p>
        Pod závějemi byla půda v zimě o 2 až 14 °C teplejší než na okolní tundře. Na jaře však sníh u plotu ležel o čtyři až osm týdnů déle. V létě tak půda pod závějemi bývala o 2 až 3 °C chladnější než půda na srovnávacích místech.
        Za celý rok převažoval vliv zimní sněhové izolace. V hloubce 50 centimetrů půda zpočátku zůstávala zmrzlá i v létě. Během šesti let začala v této hloubce na většině míst ovlivněných závějemi v létě rozmrzat. Někde také poklesl povrch a vznikly tůně. Rozdíly mezi místy zachycují <a href="/pozorovani/snehova-pokryvka-a-permafrost/#snih-a-teplota-pudy">záznamy pokusu</a>
        <SourceLink id="DOI_10_1657_Hinkel_Hurd_2006">(Hinkel a Hurd 2006, obr. 4 a 8)</SourceLink>.
      </p>
      <p>
        Na obou stranách plotu i na okolní tundře bylo stejné počasí. Rozdíl v teplotě půdy proto mohli vědci spojit s tím, kam vítr navál sníh. Kromě zimní ochrany před mrazem dodala tající závěj na jaře také vodu. Naměřený výsledek zahrnuje oba vlivy.
      </p>
      <p>
        Jak se vliv sněhu projevuje mimo tento pokus? V celosvětovém srovnání vrtů z úvodu se na severu v oblastech se souvislým permafrostem půda oteplovala spolu se vzduchem. Tam, kde permafrost pokrývá jen část území, dávali Boris Biskaborn a jeho kolegové oteplování půdy do souvislosti také s větší tloušťkou sněhu <SourceLink id="DOI_10_1038_s41467_018_08240_4">(Biskaborn a kol. 2019, změny tloušťky sněhu a obr. 4)</SourceLink>. Při výkladu rozdílů mezi vrty proto záleží i na místních údajích o sněhu a vlastnostech podloží <SourceLink id="DOI_10_1038_s43017_021_00240_1">(Smith a kol. 2022)</SourceLink>.
      </p>
    </HypothesisStory>

    <h2 id="jak-mechanismus-funguje">Co rozhoduje o hloubce rozmrzání?</h2>
    <p>
      Půda přijímá energii ze slunečního záření i z teplejšího vzduchu. Část energie povrch vyzáří, část se spotřebuje na vypařování vody a část pronikne do podloží. V zimě může teplo naopak proudit z půdy k chladnějšímu povrchu.
      <strong>Podloží se může dlouhodobě oteplovat dvěma cestami. Buď v létě přijme více tepla, nebo ho v zimě méně ztratí.</strong> <SourceLink id="DOI_10_3133_ofr94694">(Lachenbruch 1994, s. 12–21)</SourceLink>
    </p>

    <h3 id="vedeni-tepla">Proč hlubší vrstvy reagují později</h3>
    <p>
      Teplo se vedením šíří z teplejší části půdy do sousední chladnější části. Jak rychle se teplotní rozdíl vyrovná, závisí na dvou vlastnostech. Tepelná vodivost udává, jak snadno materiálem prochází teplo. Objemová tepelná kapacita říká, kolik energie potřebujeme k ohřátí jednoho metru krychlového o jeden stupeň.
      Podíl vodivosti a této kapacity se nazývá teplotní vodivost. Čím je větší, tím rychleji změna teploty proniká do hloubky <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 4 a 20–22)</SourceLink>.{" "}
      Záleží také na tom, jak dlouho výkyv trvá. Denní kolísání zasáhne jen svrchní vrstvu, střídání ročních období proniká hlouběji.
      Ve výpočtu pro suchou rašelinu u Barrow zbývaly v hloubce 13 centimetrů z ročního výkyvu asi tři čtvrtiny, z výkyvu s desetidenní periodou jen polovina <SourceLink id="DOI_10_3133_b1083A">(Lachenbruch 1959, s. 1 a 26–27)</SourceLink>.
    </p>
    <p>
      Představme si půdu, jejíž povrch je v nejteplejší části roku o 10 °C teplejší než v ročním průměru. Při pravidelném ročním kolísání a s tepelnými vlastnostmi z aljašského výpočtu by v hloubce čtyř metrů zbývalo asi 37 % tohoto výkyvu. Teplota by tam vystoupila jen o 3,7 °C nad místní roční průměr a maxima by dosáhla přibližně o 58 dní později.
      Výpočet předpokládá stejnorodé podloží, ve kterém se teplo šíří pouze vedením a led netaje{" "}
      <SourceLink id="DOI_10_3133_ofr82535">(Parametr podle Lachenbrucha a kol. 1982, rovnice 19b)</SourceLink>.
    </p>
    <p>
      V pomůcce pod tímto odstavcem můžete hloubku měnit. Každý další metr ubere z výkyvu stejný podíl a přidá stejné zpoždění. Když roční výkyv vyměníte za desetidenní nebo denní, zeslábne už v mnohem menší hloubce.
      Krátká teplá období se proto projeví jen u povrchu. Do hloubek, ve kterých vrty v Prudhoe Bay zachytily teplotní odchylku, se dostanou až změny trvající desítky let.
    </p>
    <InteractiveAid id="pomucka-teplotni-vlna" title="Kolik z výkyvu teploty zbude v hloubce?" kind="model"
      instructions="Posuvníkem změňte hloubku a tlačítky délku jednoho výkyvu. Porovnejte výšku obou křivek a polohu jejich vrcholů."
      caption={<>
          Graf ukazuje pravidelný výkyv teploty povrchu o 10 °C nad průměr a pod něj a jeho průběh ve zvolené hloubce během jedné periody. Nižší křivka znamená slabší výkyv, posun vrcholu doprava zpoždění.
      </>}
      method={<>
          <p>
            <strong>Výpočet.</strong> Teplotní vodivost 0,0000016 m²/s pochází z práce <SourceLink id="DOI_10_3133_ofr82535">Lachenbrucha a kol. (1982, rovnice 19b)</SourceLink>, vztahy uvádí samostatný rozbalovací výpočet hned za pomůckou.
          </p>
          <p>
            <strong>Předpoklady a meze.</strong> Model předpokládá stejnorodé podloží se stálou teplotní vodivostí a pouze svislé vedení tepla. Zanedbává tání ledu a skupenské teplo, sníh a vegetaci. Skutečná teplota povrchu se navíc nemění podle přesné sinusoidy.
          </p>
          <FigureSource>Vlastní zpracování Klimatologie.eu připravené s pomocí AI, CC BY 4.0.</FigureSource>
          <FigureFiles files={[
            { href: `${media}/vypocty.csv`, label: "číselné vstupy a výsledky pro roční výkyv" },
            { href: `${media}/vypocty.mjs`, label: "spustitelný výpočet pro roční výkyv" },
          ]} />
      </>}>
      <PermafrostWaveAid />
    </InteractiveAid>
    <details className="article-details">
      <summary>Výpočet zeslabení a zpoždění ročního cyklu</summary>
      <p>
        Uvažujeme stejnorodé podloží se stálými tepelnými vlastnostmi. Teplota na povrchu sleduje hladkou sinusovou křivku. S hloubkou se její výkyv zmenšuje.
        Amplituda je polovina rozdílu mezi nejvyšší a nejnižší teplotou cyklu. Hloubku označíme <InlineMath tex="z" /> v metrech,
        periodu <InlineMath tex="P" /> v sekundách a teplotní vodivost <InlineMath tex="\alpha" /> v m²/s. Veličina <InlineMath tex="d" /> je hloubka,
        v níž zbývá přibližně 37 % původní amplitudy. Zpoždění maxima označíme <InlineMath tex="\tau" />.
        V příkladu používáme <InlineMath tex={String.raw`\alpha=0{,}0000016\,\mathrm{m^2/s}`} />.
      </p>
      <Equation tex={[String.raw`d=\sqrt{\frac{\alpha P}{\pi}}`, String.raw`\frac{A(z)}{A(0)}=\exp\!\left(-\frac{z}{d}\right)`, String.raw`\tau=\frac{Pz}{2\pi d}`]} />
      <p>
        Pro rok o 365,25 dne vychází <InlineMath tex={String.raw`d\approx4{,}01\,\mathrm{m}`} />.
        V hloubce osmi metrů tak zbývá asi 14 % povrchové amplitudy a nejvyšší teplota přichází přibližně o 116 dní později než na povrchu.
        Odvození odpovídá rovnici vedení tepla použité v <SourceLink id="DOI_10_3133_ofr82535">Lachenbruchově práci</SourceLink>.
        <a href={`${media}/vypocty.csv`} download> Číselné vstupy a výsledky</a> a <a href={`${media}/vypocty.mjs`} download>spustitelný výpočet</a> umožňují příklad zopakovat.
      </p>
    </details>

    <h3 id="energie-na-tani">Proč se teplota při tání mění pomalu</h3>
    <p>
      Když půdní led dosáhne teploty tání, potřebuje k přeměně na vodu další energii. Teploměr tak může dlouho ukazovat téměř stejnou hodnotu, i když ledu kolem čidla ubývá. Energie potřebná k této přeměně se nazývá skupenské teplo tání.
      Na podzim se při zamrzání vody stejné množství energie uvolní a půda chladne pomaleji <SourceLink id="DOI_10_1038_s43017_021_00240_1">(Smith a kol. 2022, vliv půdního ledu)</SourceLink>.{" "}
      Spotřebou tepla na tání Biskaborn a jeho kolegové částečně vysvětlili, proč se podloží v oblastech s nesouvislým permafrostem oteplovalo pomaleji než v chladnějších oblastech se souvislým permafrostem <SourceLink id="DOI_10_1038_s41467_018_08240_4">(Biskaborn a kol. 2019, s. 5)</SourceLink>.{" "}
      V jemných pórech nebo v půdě obsahující soli může část vody zůstat kapalná i pod 0 °C <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 12 a 24–25)</SourceLink>.
    </p>
    <p>
      Představme si čtvereční metr terénu a pod ním půl metru silnou vrstvu půdy, jejíž objem tvoří ze 40 % led. Pod tímto čtvercem je tedy 0,2 m³ ledu. Pokud už má teplotu tání, potřebuje k roztání přibližně <strong>61 milionů joulů</strong>.
      Pro tento příklad jsme zvolili tloušťku vrstvy i podíl ledu. Z aljašské studie pochází údaj, že k roztání jednoho krychlového metru ledu je třeba asi 305 milionů joulů <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, rovnice 31c)</SourceLink>.
    </p>
    <Equation tex={String.raw`\frac{E}{S}=h\,\theta_{\mathrm{i}}\,L_{\mathrm{v}}\approx0{,}5\cdot0{,}4\cdot305=61\,\mathrm{MJ/m^2}`} />
    <p>
      Zde <InlineMath tex="E" /> znamená energii, <InlineMath tex="S" /> plochu, <InlineMath tex="h" /> tloušťku vrstvy v metrech,
      <InlineMath tex={String.raw`\theta_{\mathrm{i}}`} /> objemový podíl ledu a <InlineMath tex={String.raw`L_{\mathrm{v}}`} /> energii potřebnou k roztání jednoho m³ ledu.
      Jeden megajoule (MJ) je milion joulů. Pokud je půda zpočátku chladnější, část dodaného tepla ji teprve ohřeje k bodu tání. K odhadu, jak hluboko půda rozmrzne během léta, proto potřebujeme znát její výchozí teplotu i množství ledu.
    </p>

    <h3 id="snih-voda-a-povrch">Jak sníh a voda mění výsledek</h3>
    <p>
      Mezi krystalky sněhu je vzduch, který špatně vede teplo. Jak dobře sníh v zimě chrání půdu před chladem, proto závisí na jeho tloušťce i hustotě <SourceLink id="DOI_10_3133_b1083A">(Lachenbruch 1959, s. 10 a 28–30)</SourceLink>.{" "}
      Záleží také na tom, zda přikryje půdu už na podzim, nebo až po silných mrazech <SourceLink id="DOI_10_1038_s43017_021_00240_1">(Smith a kol. 2022, sněhová pokrývka)</SourceLink>.
    </p>
    <p>
      Na jaře sníh odráží sluneční světlo a část přijaté energie spotřebuje na vlastní tání. Na Špicberkách zimní sníh odrážel asi 80 % slunečního záření, půda bez sněhu v létě kolem 15 % <SourceLink id="DOI_10_5194_tc_3_245_2009">(Westermann a kol. 2009, oddíly 3.2 a 4.6)</SourceLink>.{" "}
      Po odtání sněhu může letní ohřívání půdy zpomalit také vrstva mechu. Na severu Aljašky vědci na některých pokusných plochách nahradili řídký porost mechovým kobercem silným asi 15 centimetrů. Povrch půdy pod ním byl v létě v průměru o 2,8 °C chladnější než na neupravených plochách a půda rozmrzala do hloubky asi o 15 % menší <SourceLink id="DOI_10_1657_Kade_Walker_2008">(Kade a Walker 2008)</SourceLink>.
    </p>
    <p>
      Proudící voda přenáší teplo i do míst, kam by samotným vedením dorazilo později. Po roztání ledu může půda sednout a v prohlubni může vzniknout tůň, jako u aljašského plotu. Na svahu může voda z rozmrzlé vrstvy naopak odtéct.
      Sesedání má důsledek i pro měření. Pokud povrch i hranice rozmrzlé vrstvy poklesnou stejně, sonda zarazená od povrchu naměří stejnou hloubku jako dřív <SourceLink id="DOI_10_1657_Hinkel_Hurd_2006">(Hinkel a Hurd 2006, měření poklesu)</SourceLink>. Teprve <a href="/metody/mereni-hloubky-sezonniho-rozmrzani/">měření vůči pevné výškové značce</a> ukáže, že rozmrzání postoupilo níž{" "}
      <SourceLink id="DOI_10_3133_ofr94694">(Přenos vody a tepla: Lachenbruch 1994)</SourceLink>.
    </p>

    <h3 id="nejistoty">Kde je odhad nejméně jistý</h3>
    <p>
      Při odhadu dalšího vývoje známe teplotu ve vrtech obvykle lépe než množství ledu mezi nimi. Hluboké čidlo navíc reaguje na změnu u povrchu se zpožděním a v některých oblastech je vrtů málo. I tam, kde se dlouhodobé oteplování podařilo změřit, proto zůstává otázkou, jak rychle bude rozmrzání na konkrétním místě postupovat <SourceLink id="DOI_10_1038_s43017_021_00240_1">(Smith a kol. 2022)</SourceLink>.
    </p>
    <details className="article-details" id="meze-vysvetleni">
      <summary>Podrobný rozbor nejistot</summary>
      <p>
        Odhad minulé teploty povrchu z jediného vrtu vychází z předpokladu, že známe tepelné vlastnosti podloží a že hlavní roli hraje vedení tepla ve svislém směru. V permafrostu bývá voda zmrzlá a nepohybuje se, takže předpoklad o vedení tepla obvykle vyhovuje. U jezera, řeky nebo moře ale může teplo přicházet také z boku. Kde podzemní voda proudí, přenáší teplo i ona <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 3–4 a 18)</SourceLink>.
        Jiné podmínky má permafrost, který po posunu pobřeží zaplavilo moře. Při jeho dlouhodobém rozmrzání může mít významnou úlohu i teplo ze zemského nitra{" "}
        <SourceLink id="DOI_10_3133_ofr82535">(Lachenbruch a kol. 1982, s. 26–32)</SourceLink>.
      </p>
      <p>
        Kdyby čidla na některém místě zaznamenala oteplení nejdříve pod permafrostem a teprve později blíž k povrchu, zatímco podmínky na povrchu by se neměnily, byl by důvod přezkoumat původ tepla. Pomohla by kontrola čidel, nové měření toku zdola i zjištění, kudy v okolí vrtu proudí voda.
      </p>
    </details>

    <h2 id="shrnuti">Shrnutí</h2>
    <div className="method-conclusion"><p>
      <strong>Když půda v létě přijímá více tepla nebo ho v zimě méně ztrácí, může rozmrzání časem postoupit až pod aktivní vrstvu.</strong> V Prudhoe Bay ukázaly teploty v různých hloubkách, že se podloží ohřívalo od povrchu. U sněhového plotu vědci pozorovali i změnu v půlmetrové hloubce. Závěj půdu chránila před zimními mrazy natolik, že tam časem začala v létě rozmrzat.
      Kde je v zemi hodně ledu, velká část dodaného tepla se spotřebuje na jeho tání. Teplota pak může zůstávat blízko nuly, i když ledu ubývá a povrch terénu klesá. Vedle teplot z vrtů proto záleží i na tom, kam se posunula hranice rozmrzlé půdy vůči pevné výškové značce.
    </p></div>

    <p>Množství uhlíku z rozmrzající půdy odhaduje projekce <a href="/projekce/permafrost-a-uhlik/">Kolik uhlíku se může uvolnit z rozmrzajícího permafrostu?</a> Jak rozmrzání půdy poškozuje domy, silnice a potrubí, ukazuje článek <a href="/dusledky/permafrost-a-stavby/">Stavby na rozmrzající půdě</a>.</p>

    <h2 id="prameny">Zdroje a data</h2>
    <div className="article-source-groups">
      <section><h3>Vrty, přenos tepla a terénní pokus</h3><ul>
        <li><SourceLink id="DOI_10_3133_ofr82535">Lachenbruch a kol. (1982): Thermal regime of permafrost at Prudhoe Bay, Alaska</SourceLink> — původní profily, tabulky, měření vodivosti a výpočty.</li>
        <li><SourceLink id="DOI_10_3133_ofr94694">Lachenbruch (1994): Permafrost, the active layer, and changing climate</SourceLink> — matematický a fyzikální výklad povrchové bilance a odezvy do hloubky.</li>
        <li><SourceLink id="DOI_10_5194_essd_6_201_2014">Clow (2014): Temperature data acquired from the DOI/GTN-P Deep Borehole Array, 1973–2013</SourceLink> — opakované profily a kontrola měření.</li>
        <li><SourceLink id="DOI_10_3133_b1083A">Lachenbruch (1959): Periodic heat flow in a stratified medium with application to permafrost problems</SourceLink> — výpočet útlumu teplotních výkyvů a vlivu sněhu na teplotu půdy.</li>
        <li><SourceLink id="DOI_10_5194_tc_3_245_2009">Westermann a kol. (2009): The annual surface energy budget of a high-arctic permafrost site on Svalbard, Norway</SourceLink> — roční měření záření, tání sněhu a toku tepla do půdy.</li>
        <li><SourceLink id="DOI_10_1657_Kade_Walker_2008">Kade a Walker (2008): Experimental Alteration of Vegetation on Nonsorted Circles</SourceLink> — pokus s odstraněním rostlin a přidáním mechu.</li>
        <li><SourceLink id="DOI_10_1657_Hinkel_Hurd_2006">Hinkel a Hurd (2006): Permafrost Destabilization and Thermokarst Following Snow Fence Installation</SourceLink> — uspořádání pokusu, teplotní řady, tabulky a měření terénu.</li>
      </ul></section>
      <section><h3>Širší ověření a data</h3><ul>
        <li><SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn a kol. (2019): Permafrost is warming at a global scale</SourceLink> — výběr vrtů, globální trend a nejistota.</li>
        <li><SourceLink id="DOI_10_1594_pangaea_884711">GTN-P (2018): roční teploty vrtů za období 2007–2016</SourceLink> — veřejná tabulka v PANGAEA s polohou, hloubkou a přesností měření.</li>
        <li><SourceLink id="DOI_10_1038_s43017_021_00240_1">Smith a kol. (2022): The changing thermal state of permafrost</SourceLink> — odborná syntéza ověřených dějů a otevřených otázek.</li>
      </ul></section>
    </div>
    <p>
      Starší studie zpřístupňují výsledky v tabulkách a grafech plných textů. Samostatnou úplnou strojovou řadu sněhového pokusu zde nemáme doloženou.
      Globální tabulku GTN-P lze stáhnout přímo. Naše dvě schémata neobsahují digitalizované terénní křivky,
      číselné příklady mají zveřejněné vstupy a jsou označené jako výpočty.
    </p>
    <h3>Soubory ke stažení</h3>
    <FileList files={[
        { href: `${media}/vypocty.csv`, label: "Číselné příklady: vstupy a výsledky" },
        { href: `${media}/vypocty.mjs`, label: "Číselné příklady: výpočet" },
        { href: `${media}/profil-vrtu.csv`, label: "Teplotní profil vrtu v pomůcce: hodnoty" },
        { href: `${media}/profil-vrtu.mjs`, label: "Teplotní profil vrtu v pomůcce: výpočet" },
        { href: `${media}/podklady.txt`, label: "Podklady schémat a pomůcek" },
      ]} />
  </div></article>;
}
