import ArticleFigure from "@/app/components/ArticleFigure";
import { Equation } from "./Equation";
import { HypothesisDiagram, type MechanismHypothesis } from "./HypothesisDiagram";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { HypothesisStory } from "./HypothesisStory";
import { SourceLink } from "./SourceLink";
import styles from "./ThermalExpansionArticle.module.css";

const media = "/media/tepelna-roztaznost";
const hypotheses: readonly MechanismHypothesis[] = [{
  id: "zmena-hustoty",
  name: "Teplota a slanost mění hustotu vody",
  prediction: "Při stejném tlaku má ohřev běžné mořské vody snížit hustotu. Slanější vzorek má při stejné teplotě hustotu větší. Změny v oceánu mají po přepočtu vysvětlit objemový příspěvek k hladině.",
  test: "1. Nové vzorky porovnáme se starší rovnicí hustoty. 2. Přepočet oceánských profilů porovnáme s výškou a hmotností oceánu. 3. Přesnější laboratoř prověří malé odchylky rovnice.",
  observation: "1. U nových měření z roku 2009 činí směrodatná odchylka rozdílů od rovnice 0,0036 kg/m³. 2. Součet objemového a hmotnostního příspěvku za roky 2004–2007 souhlasí s výškoměry v rámci nejistot. 3. Studie z roku 2018 nachází systematický rozdíl až 0,015 kg/m³.",
  verdict: "Podpořený mechanismus, zpřesňovaný převod",
  explanation: "Laboratoř potvrzuje odezvu hustoty a oceánská měření její použití. Přesnost konkrétní rovnice vyžaduje další kontrolu složení vzorků a kalibrace.",
  state: "supported",
}];
const tests = [
  { title: "1. Nová měření proti starší rovnici", prediction: "Rovnice má vystihnout hustotu dalších vzorků při známé teplotě a slanosti.", test: "Millero a Huang porovnali 230 nových hodnot rozdílu hustot mořské a čisté vody s rovnicí z roku 1981.", result: "Směrodatná odchylka rozdílů činila 0,0036 kg/m³ v rozsahu 0–40 °C a praktické salinity do 40." },
  { title: "2. Kontrola oceánskou hladinou", prediction: "Objemový příspěvek z profilů a přísun vody mají společně odpovídat změně výšky.", test: "Leuliette a Miller spojili měření plováků Argo do 900 m, gravitaci z družic GRACE a radarové výškoměry za leden 2004 až prosinec 2007.", result: "Součet 1,5 ± 1,0 mm za rok je slučitelný s 2,4 ± 1,1 z Jasonu-1 i 2,7 ± 1,5 z Envisatu. Intervaly jsou 95%." },
  { title: "3. Přesnější kontrola hustoty", prediction: "Používaná rovnice se má vejít do své odhadované nejistoty i při přesnějším měření.", test: "Schmidt a kolegové porovnali standardní mořskou vodu s referenční vodou a opravili změny složení vzorků.", result: "Při atmosférickém tlaku nalezli hustoty až o 0,015 kg/m³ nižší než TEOS-10. Rozdíl místy překročil jeho odhad nejistoty." },
];

export function ThermalExpansionArticle() {
  return <article className="article-layout"><div className="article-prose">
    <h2 id="co-vysvetlujeme">Jak může hladina stoupnout, když vody nepřibylo?</h2>
    <p className="article-prose__intro">
      Při ohřevu se běžná mořská voda roztahuje. Nad stejnou plochou pak stejná hmotnost vody vyplní o něco vyšší vodní sloupec.
      Thomas Frederikse s kolegy odhadli, že v letech 1993–2018 zvyšovalo tepelné rozpínání globální průměrnou hladinu o 1,19 mm za rok. Jejich 90% interval nejistoty sahá od 0,99 do 1,44 mm za rok.
      Jak vědci tento příspěvek odhadli, ukazuje <a href="/pozorovani/gmsl/#bilance-hladiny">rozbor měření hladiny</a>
      <SourceLink id="DOI_10_1038_s41586_020_2591_3">(Frederikse a kol. 2020, tab. 1)</SourceLink>.
    </p>
    <p>
      Představme si dva vzorky mořské vody, každý o hmotnosti jednoho kilogramu. Jestliže jeden zabere víc místa, má menší <strong>hustotu</strong>. Ta říká, kolik kilogramů vody připadá na metr krychlový.
      Abychom zjistili, co s objemem udělá ohřev nebo změna slanosti, porovnáváme vzorky při stejném tlaku. Vyšší tlak by totiž vodu sám stlačil.
      Jak hladina reaguje, když do oceánu přiteče další voda z pevniny, vysvětluje <a href="/mechanismy/bilance-globalni-hladiny-more/">bilance hladiny moře</a>
      <SourceLink id="TEOS10_MANUAL_2010">(IOC, SCOR a IAPSO 2010, oddíl 2)</SourceLink>.
    </p>

    <h2 id="hypotezy">Jedno vysvětlení a tři zkoušky</h2>
    <HypothesisDiagram label="Vysvětlení" hypotheses={hypotheses} captionId="thermal-expansion-hypothesis-caption"
      context={<p>Slanost vyjadřuje, kolik rozpuštěných solí voda obsahuje. V laboratoři můžeme měnit teplotu nebo slanost a měřit hustotu vody v kilogramech na metr krychlový (kg/m³). V oceánu nás zajímá, o kolik milimetrů za rok se kvůli takové změně posune hladina.</p>}
      caption={<>Jak dobře umíme hustotu vypočítat, ukáže porovnání s měřením nových vzorků. V oceánu můžeme výsledek zkontrolovat i podle výšky hladiny, pokud víme, jak se změnila hmotnost vody.</>} />

    <h2 id="pribehy">Jak vědci ověřili vztah mezi hustotou, teplotou a slaností</h2>
    <HypothesisStory id="zmena-hustoty" label="Vysvětlení" title="Teplota a slanost mění hustotu vody">
      <p>
        Když mořskou vodu ohřejeme, její molekuly se pohybují rychleji a mění se i jejich vzájemné uspořádání. Lawrie Skinner a jeho kolegové sledovali rozptyl rentgenového záření v čisté vodě. Zjistili, že se s rostoucí teplotou zvětšuje vzdálenost mezi nejbližšími molekulami{" "}
        <SourceLink id="DOI_10_1063_1_4902412">(Skinner a kol. 2014)</SourceLink>.{" "}
        Při slanosti běžné v oceánu pak stejný vzorek zabere za stejného tlaku víc místa.
        Na obrázku vlevo je před zahřátím i po něm stejné množství vody i rozpuštěných solí. Rozdíl mezi oběma objemy ukazuje, o kolik se voda při ohřevu roztáhla{" "}
        <SourceLink id="TEOS10_MANUAL_2010">(IOC, SCOR a IAPSO 2010, oddíly 2.18 a 3.42)</SourceLink>.
      </p>
      <p>
        Na pravé straně obrázku mají oba vzorky stejnou hmotnost, teplotu i tlak. Liší se jen tím, jak velkou část jejich hmotnosti tvoří rozpuštěné soli. Slanější voda má větší hustotu, a tak jí při téže hmotnosti odpovídá menší objem.
        Kdybychom do jediného vzorku přisypali sůl, vzrostla by i jeho hmotnost. To už by byl jiný pokus{" "}
        <SourceLink id="TEOS10_MANUAL_2010">(IOC, SCOR a IAPSO 2010, oddíly 2.18–2.19)</SourceLink>.
      </p>
      <ArticleFigure
        className={`article-figure ${styles.explanatoryFigure}`}
        schema
        link={`${media}/teplota-slanost.svg`}
        linkLabel="Otevřít schéma v plné velikosti"
        src={`${media}/teplota-slanost.svg`}
        width={1100}
        height={680}
        alt="Při stejné hmotnosti a tlaku zabírá ohřátá mořská voda větší objem. Při stejné teplotě zabírá slanější vzorek menší objem než méně slaný. V oceánu měříme teplotu, slanost a tlak po vrstvách a výsledek kontrolujeme výškou a hmotností oceánu."
        after={<div className={styles.testPanels}>{tests.map(test => <section className={styles.testPanel} key={test.title}>
          <h4>{test.title}</h4><dl><dt>Předpověď</dt><dd>{test.prediction}</dd><dt>Zkouška</dt><dd>{test.test}</dd><dt>Výsledek</dt><dd>{test.result}</dd></dl>
        </section>)}</div>}>Při stejné hmotnosti a tlaku zabírá teplejší voda větší objem, slanější voda menší. Rozdíly objemů jsou zvětšeny pro názornost. Tečky označují soli, ne skutečný počet částic.
          <FigureSource>Fyzikální vztahy podle <SourceLink id="TEOS10_MANUAL_2010">TEOS-10</SourceLink>, oceánská kontrola podle{" "}
          <SourceLink id="DOI_10_1029_2008GL036010">Leulietta a Millera (2009)</SourceLink>. Vlastní kvalitativní schéma Klimatologie.eu připravené s pomocí AI, CC BY 4.0.</FigureSource>
          <FigureFiles files={[{ href: `${media}/podklady.txt`, label: "podklady" }]} />
        </ArticleFigure>

      <h4 className={styles.testHeading} id="test-laborator">Zkouška 1. Jak dobře rovnice předpoví hustotu dalších vzorků?</h4>
      <p>
        Frank Millero a Alain Poisson v roce 1981 spojili dva soubory laboratorních měření. Nová měření ukázala odchylky starší rovnice například při teplotách nad 25 °C. Z celkem 467 naměřených hodnot proto odvodili rovnici, která popisovala hustotu mořské vody při tlaku jedné atmosféry a teplotách od 0 do 40 °C.
        Rovnici přizpůsobili právě těmto vzorkům. Její schopnost předpovědět hustotu mohlo prověřit až srovnání s dalšími měřeními{" "}
        <SourceLink id="DOI_10_1016_0198_0149_81_90122_9">(Millero a Poisson 1981)</SourceLink>.
      </p>
      <p>
        Millero a Huang takové srovnání zveřejnili v roce 2009. Ředěním a pomalým odpařováním připravili různě slané vzorky ze standardní mořské vody a z vody odebrané v Golfském proudu.
        Slanost zjistili podle toho, jak dobře vzorek vede elektrický proud. Přístroj předem seřídili podle standardní mořské vody se známou vodivostí.
        Výsledkem je <strong>praktická salinita</strong>, číslo bez jednotky. Hodnota 35 odpovídá u běžné mořské vody přibližně 35 gramům rozpuštěných solí na kilogram roztoku. Přesný převod závisí i na tom, které soli vzorek obsahuje{" "}
        <SourceLink id="DOI_10_5194_os_5_91_2009">(Millero a Huang 2009, oddíl 2)</SourceLink>.
      </p>
      <p>
        Hustotu měřili v trubici, kterou přístroj rozkmitá. Naplněná hustší vodou potřebuje na jeden kmit delší dobu. Přístroj kalibrovali vzduchem a čistou vodou. Starší rovnice používala pro hustotu čisté vody mírně odlišné hodnoty. Proto u nových měření i u starší rovnice porovnávali, o kolik je mořská voda hustší než čistá voda při téže teplotě.
        Pro 230 měření mezi 0 a 40 °C a s praktickou salinitou do 40 porovnali tento rozdíl s hodnotou vypočtenou z rovnice z roku 1981. Směrodatná odchylka rozdílů mezi měřením a výpočtem činila <strong>0,0036 kg/m³</strong>, tedy 3,6 gramu na metr krychlový.
        Tak malý rozptyl ukazuje, jak těsně se výsledky seskupily. Případná stejná chyba ve všech měřeních by se v rozptylu neprojevila{" "}
        <SourceLink id="DOI_10_5194_os_5_91_2009">(Millero a Huang 2009, obr. 2)</SourceLink>.
      </p>
      <p>
        Starší rovnice tak obstála na vzorcích, z nichž ji autoři neodvozovali. Obou prací se ale účastnil Frank Millero. Slanost starších vzorků vědci určili z chlorinity, tedy hlavně z obsahu chloridů, u nových z elektrické vodivosti{" "}
        <SourceLink id="DOI_10_5194_os_5_91_2009">(Millero a Huang 2009, oddíly 1–2)</SourceLink>.{" "}
        V roce 2009 autoři také odvodili nové rovnice. Pro jejich použití je důležitá oprava vydaná o rok později, která změnila koeficienty v tabulce 2
        (<SourceLink id="DOI_10_5194_os_5_91_2009">Millero a Huang 2009</SourceLink>, <SourceLink id="DOI_10_5194_os_6_379_2010">oprava z roku 2010</SourceLink>).
      </p>

      <h4 className={styles.testHeading} id="test-ocean">Zkouška 2. Odpovídá vypočtená změna objemu měřené hladině?</h4>
      <p>
        V oceánu můžeme změnu objemu ověřit dvěma cestami. Změříme-li teplotu a slanost v různých hloubkách, můžeme ze změn hustoty vypočítat, o kolik vodní sloupec zesílil nebo zeslábl.
        Takto vypočtená změna výšky se nazývá <strong>sterický příspěvek</strong>. Zahrnuje účinek teploty i slanosti. Když k němu připočteme příspěvek změny hmotnosti oceánu, měl by součet odpovídat změně hladiny naměřené z družic{" "}
        <SourceLink id="DOI_10_1007_s10712_019_09525_z">(Gregory a kol. 2019, N16–N19 a N26)</SourceLink>.
      </p>
      <p>
        Eric Leuliette a Laury Miller ověřili tento součet pro období od ledna 2004 do prosince 2007. Z plováků Argo získali 242 305 zkontrolovaných profilů, tedy měření teploty a slanosti v jednotlivých hloubkách.
        Pro každý profil vypočítali, jak se výška vodního sloupce lišila od dlouhodobé hodnoty pro dané místo. Z těchto rozdílů sestavili měsíční mapy. Hodnoty v místech bez měření odhadli z okolních profilů.
        Výpočet omezili na horních 900 metrů, protože ve větších hloubkách bylo tehdy měření méně{" "}
        <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009, oddíl 2)</SourceLink>.
      </p>
      <p>
        Z profilů vyšel růst hladiny o 0,8 ± 0,8 mm za rok. O kolik vody v oceánu přibylo, odhadli vědci ze změn zemské přitažlivosti měřených dvojicí družic GRACE. Tento příspěvek odpovídal 0,8 ± 0,5 mm za rok.
        Pro obě složky dohromady uvádí studie <strong>1,5 ± 1,0 mm za rok</strong>. Radarový výškoměr na družici Jason-1 naměřil za stejné období vzestup 2,4 ± 1,1 mm za rok, přístroj na Envisatu 2,7 ± 1,5 mm za rok.
        Autoři uvádějí 95% intervaly spolehlivosti. Pro součet sahá interval od 0,5 do 2,5 mm za rok a překrývá se s intervaly obou družicových výškoměrů. Čtyřletá měření tak připouštějí shodu, ale i rozdíl řádu milimetru za rok{" "}
        <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009, tab. 1)</SourceLink>.
      </p>
      <p>
        Každý přístroj sledoval jinou veličinu. Radar změřil vzdálenost k hladině, gravitační měření zachytilo přesuny hmoty a plováky zaznamenaly vlastnosti vody.
        Srovnání se týkalo převážně pásu mezi 66° jižní a 66° severní šířky. Rozsah vynechaných pobřežních a zaledněných oblastí se u jednotlivých přístrojů lišil.
        Podrobněji popisuje <a href="/pozorovani/gmsl/#objem-2004-2007">výběr měření a jeho vliv na výsledek</a> článek o pozorované hladině{" "}
        <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009)</SourceLink>.
      </p>

      <h4 className={styles.testHeading} id="test-presnost">Zkouška 3. Dokáže přesnější měření odhalit chybu rovnice?</h4>
      <p>
        Hannes Schmidt a jeho kolegové v roce 2018 zkoumali, zda by hustota mohla pomoci hlídat stálost standardní mořské vody, podle níž se kalibrují přístroje na měření slanosti.
        Stejnou trubici střídavě plnili mořskou a referenční vodou. Při odečtení obou hodnot se tak část chyby přístroje vyrušila. Opravili také vliv rozpuštěných plynů a látek, které při skladování přešly do vody ze skla.
        Při teplotách 5–35 °C a atmosférickém tlaku stanovili hustotu s nejistotou 0,002 kg/m³, tedy dva gramy na metr krychlový{" "}
        <SourceLink id="DOI_10_5194_os_14_15_2018">(Schmidt a kol. 2018, oddíly 2–3)</SourceLink>.
      </p>
      <p>
        Tyto údaje porovnali s mezinárodní soustavou rovnic pro vlastnosti mořské vody. Označuje se TEOS-10 podle anglického názvu Thermodynamic Equation of Seawater 2010. Podle nových měření vycházela hustota za atmosférického tlaku až o <strong>0,015 kg/m³ nižší</strong> než podle TEOS-10.
        Rozdíl rostl se slaností a místy překročil i nejistotu 0,008 kg/m³, kterou pro hustotu udávala soustava. Autoři dohledali možné zdroje posunu ve starších měřeních.
        Pro výpočet roztažnosti potřebujeme změnu hustoty mezi dvěma teplotami. Kdyby například rovnice nadhodnocovala hustotu studeného i ohřátého vzorku stejně, posun by v rozdílu hustot zmizel{" "}
        <SourceLink id="DOI_10_5194_os_14_15_2018">(Schmidt a kol. 2018, oddíl 5 a obr. 11–13)</SourceLink>.
      </p>
    </HypothesisStory>

    <h2 id="mechanismus">Jak velkou změnu objemu můžeme čekat?</h2>
    <h3 id="ohrev">Proč záleží na výchozí teplotě vody</h3>
    <p>
      Molekuly vody se k sobě přitahují a vytvářejí mezi sebou vodíkové vazby. Ty průběžně vznikají a zanikají. Některá uspořádání molekul zabírají více prostoru než jiná. Na teplotě záleží i proto, že mění zastoupení těchto uspořádání.
      Zvlášť dobře je to vidět u čisté vody blízko bodu mrazu. Když ji při atmosférickém tlaku zahřejeme z 0 na 4 °C, otevřenější uspořádání ustupují a voda se smršťuje. Největší hustotu má kolem 4 °C. U běžné mořské vody naproti tomu vidíme na grafu rozpínání už při ohřevu z 0 °C
      (<SourceLink id="DOI_10_1073_pnas_0706504104">Mallamace a kol. 2007, úvod</SourceLink>, <SourceLink id="DOI_10_1038_ncomms9998">Nilsson a Pettersson 2015</SourceLink>).
    </p>
    <p>
      Jak z hustoty zjistíme objem? Známe-li hmotnost vzorku v kilogramech, vydělíme ji počtem kilogramů, které připadají na metr krychlový. Dostaneme objem v metrech krychlových.
      V rovnici níže značí V objem, m hmotnost a řecké písmeno ρ (ró) hustotu. Chceme-li vypočítat roztažení téhož vzorku, použijeme jeho hmotnost dvakrát. Poprvé ji vydělíme hustotou před zahřátím, podruhé hustotou po něm{" "}
      <SourceLink id="TEOS10_MANUAL_2010">(IOC, SCOR a IAPSO 2010, oddíl 2.7)</SourceLink>.
    </p>
    <Equation tex={"V=\\frac{m}{\\rho}"} />
    <p>
      Obě křivky v grafu vycházejí z rovnice Millera a Poissona pro tlak jedné atmosféry. Na levé straně čteme, jak se s teplotou mění hustota vody při praktické salinitě 35. Vyznačený bod při 5 °C znamená, že jeden metr krychlový takové vody váží přibližně 1 027,675 kg.
      Vpravo zůstává teplota 15 °C a mění se slanost. Čáry jsou výpočet pro zadané podmínky. Stejné měřítko obou svislých os umožňuje porovnat velikost změn hustoty{" "}
      <SourceLink id="DOI_10_1016_0198_0149_81_90122_9">(Millero a Poisson 1981, s. 628–629)</SourceLink>.
    </p>
    <ArticleFigure className={`article-figure ${styles.explanatoryFigure}`}
      schema
      link={`${media}/hustota.svg`}
      linkLabel="Otevřít graf hustoty v plné velikosti"
      src={`${media}/hustota.svg`}
      width={1100}
      height={680}
      alt="Při praktické salinitě 35 klesá vypočtená hustota při ohřevu od 0 do 30 °C stále rychleji. Při 15 °C roste hustota s praktickou salinitou od 30 do 40. Křivky používají rovnici z roku 1981 při tlaku jedné atmosféry.">
      Levá křivka ukazuje, jak hustota klesá s teplotou, pravá, jak roste se slaností. Historická rovnice používá tehdejší teplotní stupnici IPTS-68 a praktickou salinitu.
      Příklad slouží k vysvětlení závislostí, pro současné oceánské výpočty používáme TEOS-10 včetně tlaku a složení.
      <FigureSource>Rovnice podle <SourceLink id="DOI_10_1016_0198_0149_81_90122_9">Millera a Poissona (1981)</SourceLink>. Vlastní výpočet a graf Klimatologie.eu s pomocí AI, CC BY 4.0.</FigureSource>
      <FigureFiles files={[{ href: `${media}/hustota-vypocet.csv`, label: "data" }, { href: `${media}/vypocty.mjs`, label: "výpočet" }, { href: `${media}/grafika.mjs`, label: "skript" }]} />
        </ArticleFigure>
    <p>
      Začněme s jedním metrem krychlovým, tedy s tisícem litrů vody. Při stálém tlaku jedné atmosféry a praktické salinitě 35 vychází pro ohřev z 5 na 6 °C zvětšení objemu o <strong>119 mililitrů</strong>.
      Vezmeme-li jiný vzorek o počátečním objemu tisíc litrů a stejné slanosti, tentokrát při 25 °C, ohřev na 26 °C přidá k objemu přibližně <strong>301 mililitrů</strong>.
      V obou případech jsme vodu ohřáli o jediný stupeň. V teplejší vodě však při tomto kroku hustota klesla více, jak ukazuje strmější část levé křivky. Počáteční hmotnosti a oba výsledky obsahují <a href={`${media}/priklady.json`} download>podklady k výpočtu</a>.
    </p>
    <h3 id="slanost">Kolik místa zabere kilogram slanější vody?</h3>
    <p>
      Rozpuštěné soli jsou ve vodě převážně ve formě iontů, elektricky nabitých částic. Ionty mění uspořádání molekul vody ve svém nejbližším okolí. Ukázala to počítačová simulace, kterou její autoři porovnali s měřením rozptylu neutronů{" "}
      <SourceLink id="DOI_10_1038_s41467_022_28538_8">(Zhang a kol. 2022)</SourceLink>.{" "}
      Po rozpuštění nelze jednoduše sečíst objemy, které měly suchá sůl a voda odděleně. V krystalech zabírá 58 gramů kuchyňské soli asi 27 ml. Když se při 25 °C rozpustí ve velkém množství vody, zvětší její objem jen asi o 18 ml{" "}
      <SourceLink id="DOI_10_1063_1_555660">(Rogers a Pitzer 1982, s. 18)</SourceLink>.
    </p>
    <p>
      Objem kilogramu mořské vody můžeme spočítat z hodnot hustoty, podle nichž je nakreslená pravá křivka grafu. Při 15 °C a tlaku jedné atmosféry zabere kilogram vody s praktickou salinitou 30 přibližně 978,4 ml. Při salinitě 35 vychází 974,7 ml{" "}
      <SourceLink id="DOI_10_1016_0198_0149_81_90122_9">(výpočet podle Millera a Poissona 1981)</SourceLink>.{" "}
      Slanější vzorek stejné hmotnosti tedy zabere asi o 3,7 ml méně. Jak hustota roste se slaností při stálé teplotě a tlaku, vyjadřuje v soustavě TEOS-10 součinitel slanostního smrštění{" "}
      <SourceLink id="TEOS10_MANUAL_2010">(IOC, SCOR a IAPSO 2010, oddíl 2.19)</SourceLink>.
    </p>
    <p>
      Když řeka přitéká do moře, dějí se obě věci najednou. Řeka přidává vodu, takže hmotnost oceánu roste. V okolí ústí zároveň klesá slanost, a proto i kilogram výsledné směsi při stejné teplotě a tlaku zabírá o něco víc místa než kilogram původní mořské vody.
      V bilanci hladiny počítáme zvlášť příspěvek přidané hmotnosti a zvlášť příspěvek změněné hustoty. Původní mořská voda se při míchání zředí, přitékající sladká voda se naopak osolí. V celosvětovém průměru se proto vliv těchto změn slanosti na objem téměř vyruší a rozhoduje přidaná hmotnost{" "}
      <SourceLink id="DOI_10_1007_s10712_019_09525_z">(Gregory a kol. 2019, N16, N18–N19 a dodatek 2)</SourceLink>.{" "}
      Při vypařování voda ubývá a soli zůstávají, takže slanost zbývající vody stoupá.
    </p>
    <h3 id="vrstvy">Jak změna objemu jednotlivých vrstev posune hladinu</h3>
    <p>
      Plovák Argo při výstupu k hladině měří teplotu, tlak a elektrickou vodivost{" "}
      <SourceLink id="DOI_10_5194_essd_15_383_2023">(Wong a kol. 2023, úvod a oddíl 2.2)</SourceLink>.{" "}
      Z tlaku určíme hloubku měření. Vodivost spolu s teplotou a tlakem umožní určit praktickou salinitu. Tento postup i převod na obsah solí popisuje článek o <a href="/metody/konduktometrie/#salinita">měření slanosti z elektrické vodivosti</a>.
      Při výpočtu hustoty vrstvy zachováme tlak v místě měření. I při stejné teplotě a slanosti je totiž voda pod vyšším tlakem stlačenější než u hladiny{" "}
      <SourceLink id="TEOS10_MANUAL_2010">(IOC, SCOR a IAPSO 2010, oddíly 2.3, 2.8, 2.15 a 3.32)</SourceLink>.
    </p>
    <p>
      Představme si vrstvu vody nad pevně vymezenou plochou. Když při stejné hmotnosti klesne její hustota, zabere voda větší objem a vrstva bude silnější.
      Pro malou změnu hustoty můžeme tuto změnu tloušťky přibližně vypočítat. V rovnici značí H původní tloušťku vrstvy v metrech, Δh její změnu v metrech, ρ původní hustotu a Δρ změnu hustoty při stejném tlaku. Znaménko minus vyjadřuje, že při poklesu hustoty tloušťka roste.
    </p>
    <Equation tex={"\\Delta h\\approx-H\\,\\frac{\\Delta\\rho}{\\rho}"} />
    <p>
      Náš chladnější vzorek se při ohřevu o jeden stupeň zvětšil o 119 ml. V nádobě se svislými stěnami a dnem o ploše jednoho metru čtverečního by proto hladina vystoupila přibližně o 0,12 mm. V oceánu se sčítají změny tloušťky všech vrstev nad sebou.
      Při výpočtu průměru pro celý oceán dostává každá oblast váhu podle své plochy. V místech, kde profily chybějí, musejí vědci změnu odhadnout, například z okolních měření{" "}
      <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009, oddíl 2.2)</SourceLink>.{" "}
      U konkrétního pobřeží navíc záleží na tom, kolik vody tam přinesou nebo odnesou mořské proudy
      (<SourceLink id="DOI_10_1007_s10712_019_09525_z">Gregory a kol. 2019, oddíl 2.4, N16–N17 a N20</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_011">IPCC 2021, oddíl 9.6.1</SourceLink>).
    </p>

    <h2 id="nejistoty">Kde je odhad změny objemu nejméně jistý?</h2>
    <p>
      V laboratoři můžeme oddělit vliv teploty, slanosti i tlaku. Opakovaná odchylka mezi měřením a výpočtem může ukázat, kde rovnice potřebuje zpřesnit. Příklad přináší <SourceLink id="DOI_10_5194_os_14_15_2018">Schmidt a kol. (2018)</SourceLink>.
      V oceánu bývá méně jisté, co se dělo mezi místy měření a pod nejhlubšími profily. Kdyby se odhad z profilů dlouhodobě rozcházel s tím, co po odečtení příspěvku hmotnosti ukazují výškoměry, bylo by potřeba prověřit také pokrytí oceánu a opravy družicových měření. Takové srovnání popisují <SourceLink id="DOI_10_1029_2008GL036010">Leuliette a Miller (2009)</SourceLink>.
    </p>
    <details className="article-details"><summary>Podrobný rozbor nejistot</summary>
      <p>
        <strong>Společná chyba měřítka.</strong> K měření slanosti používá řada laboratoří standardní mořskou vodu. Pokud se její složení v lahvi změní, může se stejná chyba slanosti opakovat u různých přístrojů. Porovnání s přesně změřenou hustotou pomáhá takovou změnu standardu odhalit{" "}
        <SourceLink id="DOI_10_5194_os_14_15_2018">(Schmidt a kol. 2018)</SourceLink>.
      </p>
      <p>
        <strong>Teplota a tlak v hloubce.</strong> Když se voda dostane z hloubky k hladině, tlak klesne. Přitom se může ochladit, i když si s okolím nevymění žádné teplo. TEOS-10 proto rozlišuje teplotu naměřenou v hloubce a teplotu přepočtenou na zvolený tlak. Pro výpočet záleží na tom, se kterou veličinou daná rovnice pracuje{" "}
        <SourceLink id="TEOS10_MANUAL_2010">(IOC, SCOR a IAPSO 2010, oddíly 2.18, 2.22 a 3.1)</SourceLink>.
      </p>
      <p>
        <strong>Krátké období oceánské zkoušky.</strong> Pro roky 2004–2007 oddělili autoři pravidelné sezonní kolísání od trendu. Jeho 95% intervaly odvodili za předpokladu, že měření v jednotlivých časech jsou nezávislá. Výškoměry i gravitační měření přitom vyžadují například opravu pomalých pohybů dna po ústupu někdejších ledovců. Chybu takové opravy samotné intervaly nevystihují.
        Čtyři roky navíc silně ovlivňují meziroční výkyvy. Studie uvádí součet 1,5 mm za rok a obě složky po 0,8 mm za rok. Rozdíl nejspíš vznikl zaokrouhlením, studie ho nevysvětluje{" "}
        <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009)</SourceLink>.
      </p>
      <p>
        <strong>Světový průměr a jednotlivá moře.</strong> V dlouhodobém průměru pro celý oceán má na změnu objemu vody hlavní vliv teplota. V jednotlivých oblastech může hrát významnou roli i změna slanosti, například tam, kde přibývá sladká voda. K určení příčiny místního vzestupu hladiny proto potřebujeme znát i přítok a proudění
        (<SourceLink id="DOI_10_1007_s10712_019_09525_z">Gregory a kol. 2019, N17 a dodatek 2</SourceLink>, <SourceLink id="DOI_10_1038_s41586_020_2591_3">Frederikse a kol. 2020</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_011">IPCC 2021, Box 9.1 a oddíl 9.6.1.3</SourceLink>).
      </p>
    </details>

    <h2 id="shrnuti">Shrnutí</h2>
    <div className="method-conclusion" id="zaver">
      <p>
      Při stejné hmotnosti, slanosti a tlaku zabere běžná mořská voda po zahřátí více místa. O kolik se roztáhne, závisí i na její počáteční teplotě. Porovnáme-li naopak dva kilogramové vzorky při téže teplotě a tlaku, slanější má větší hustotu a menší objem.
      V oceánu se změny objemu jednotlivých vrstev sčítají, takže hladina může stoupnout i bez přítoku vody. Z údajů plováků o teplotě, slanosti a tlaku lze odhadnout, jak velký tento vzestup byl. Výpočet pak můžeme ověřit podle toho, jak se současně změnily výška hladiny a hmotnost oceánu.
    </p></div>

    <p>Kolik má rozpínání vody přidat k budoucímu vzestupu hladiny, ukazuje projekce <a href="/projekce/vzestup-hladiny/#slozky">O kolik může hladina moře stoupnout do roku 2150?</a></p>

    <h2 id="prameny">Zdroje a data</h2>
    <div className="article-source-groups">
      <section><h3>Laboratorní měření a vlastnosti vody</h3><ul>
        <li><SourceLink id="DOI_10_1016_0198_0149_81_90122_9">Millero a Poisson 1981</SourceLink> – rovnice použitá v početním příkladu, veřejný reprint UNESCO na stranách 15–19 PDF. Koeficienty na s. 628–629 původního článku.</li>
        <li><SourceLink id="DOI_10_5194_os_5_91_2009">Millero a Huang 2009</SourceLink> – veřejný plný text a laboratorní data v přílohách A a B. Porovnání nových vzorků se starší rovnicí na obr. 2.</li>
        <li><SourceLink id="DOI_10_5194_os_6_379_2010">Millero a Huang 2010</SourceLink> – veřejná oprava koeficientů v tabulce 2 studie z roku 2009.</li>
        <li><SourceLink id="DOI_10_5194_os_14_15_2018">Schmidt a kol. 2018</SourceLink> – veřejný plný text a datový doplněk. Přístroje a nejistoty v oddílu 2, porovnání s TEOS-10 v oddílu 5.</li>
        <li><SourceLink id="TEOS10_MANUAL_2010">IOC, SCOR a IAPSO 2010: TEOS-10</SourceLink> – oficiální manuál, vztahy pro hustotu, teplotní roztažnost a slanostní smrštění.</li>
        <li><SourceLink id="DOI_10_1063_1_4902412">Skinner a kol. 2014</SourceLink> – vzdálenosti molekul v čisté vodě při −20 až 93 °C podle rozptylu rentgenového záření, veřejný autorský rukopis.</li>
        <li><SourceLink id="DOI_10_1073_pnas_0706504104">Mallamace a kol. 2007</SourceLink> – hustota vody a zastoupení otevřenějšího uspořádání molekul odvozené ze spekter, veřejný plný text.</li>
        <li><SourceLink id="DOI_10_1038_ncomms9998">Nilsson a Pettersson 2015</SourceLink> – otevřený odborný přehled vztahu molekulárního uspořádání a zvláštních vlastností vody.</li>
        <li><SourceLink id="DOI_10_1038_s41467_022_28538_8">Zhang a kol. 2022</SourceLink> – uspořádání molekul vody kolem rozpuštěných iontů, simulace porovnaná s rozptylem neutronů.</li>
        <li><SourceLink id="DOI_10_1063_1_555660">Rogers a Pitzer 1982</SourceLink> – kritické vyhodnocení měření objemu roztoků kuchyňské soli, veřejný reprint NIST.</li>
      </ul></section>
      <section><h3>Oceánská kontrola a rozsah závěrů</h3><ul>
        <li><SourceLink id="DOI_10_5194_essd_15_383_2023">Wong a kol. 2023</SourceLink> – měření plováků Argo a nejistota jejich údajů o slanosti.</li>
        <li><SourceLink id="DOI_10_1029_2008GL036010">Leuliette a Miller 2009</SourceLink> – veřejný plný text. Výběr a opravy dat v oddílu 2, trendy za leden 2004 až prosinec 2007 v tabulce 1.</li>
        <li><SourceLink id="DOI_10_1038_s41586_020_2591_3">Frederikse a kol. 2020</SourceLink> – veřejný plný text, dlouhodobější porovnání v úvodu tohoto článku, samostatné období 1993–2018.</li>
        <li><SourceLink id="DOI_10_1007_s10712_019_09525_z">Gregory a kol. 2019</SourceLink> – vymezení objemových a hmotnostních příspěvků i místní hladiny.</li>
        <li><SourceLink id="DOI_10_1017_9781009157896_011">IPCC 2021, kapitola 9</SourceLink> – odborná syntéza oceánských příspěvků a jejich nejistot, Box 9.1 a oddíl 9.6.1.</li>
      </ul></section>
      <section><h3>Čísla, výpočty a grafika</h3><FileList files={[
        { href: `${media}/hustota-vypocet.csv`, label: "Číselné body grafu hustoty" },
        { href: `${media}/priklady.json`, label: "Objemové příklady" },
        { href: `${media}/vypocty.mjs`, label: "Výpočet" },
        { href: `${media}/grafika.mjs`, label: "Kód obrázků" },
        { href: `${media}/leuliette-2009-tabulka-1.csv`, label: "Přepis trendů z tabulky 1 oceánské studie", note: "Jde o publikované výsledky, ne nový výpočet z původních signálů přístrojů." },
        { href: `${media}/podklady.txt`, label: "Původ podkladů, ověření a licence", note: "Vlastní grafika, výpočet a zpracování CC BY 4.0." },
      ]} /></section>
    </div>
  </div></article>;
}
