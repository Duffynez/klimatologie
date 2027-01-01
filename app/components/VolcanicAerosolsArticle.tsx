import ArticleFigure from "@/app/components/ArticleFigure";
import { HypothesisDiagram, type MechanismHypothesis } from "./HypothesisDiagram";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { HypothesisStory } from "./HypothesisStory";
import { SourceLink } from "./SourceLink";
import styles from "./VolcanicAerosolsArticle.module.css";

const media = "/media/sopecne-aerosoly";
const hypotheses: readonly MechanismHypothesis[] = [
  {
    id: "popel", name: "Déletrvající ochlazení způsobuje především sopečný popel",
    prediction: "Pevné úlomky hornin musí zůstat hlavní příčinou zastínění i v měsících, kdy ochlazení pokračuje. S úbytkem popela má slábnout také účinek.",
    test: "Pod čerstvým oblakem porovnáme naměřenou teplotu s předpovědí počasí. Po Pinatubu sledujeme trvání částicové vrstvy a rozborem vzorků a spekter určujeme její složení.",
    observation: "Popel po Mount St. Helens v roce 1980 výrazně změnil místní teplotu na krátkou dobu. Dlouhodobou vrstvu po Pinatubu však tvořily hlavně kapky kyseliny sírové a vody, vedle přetrvávajícího jemného popela.",
    verdict: "Sám nestačí",
    explanation: "Krátký místní účinek je skutečný. Složení a trvání pozdější vrstvy neodpovídají představě, že dlouhodobější ochlazení způsobuje převážně popel.", state: "insufficient",
  },
  {
    id: "sirne-kapky", name: "Povrch ochlazují sirné kapky vzniklé ve stratosféře",
    prediction: "Po přeměně sirných plynů má přetrvávat vrstva kapalných částic. Její rozptyl světla zvýší odraz do vesmíru, zatímco pohlcování záření ohřeje samotnou vrstvu. Povrch a spodní stratosféra mají reagovat opačně.",
    test: "Určíme složení částic, změříme změnu odcházejícího záření a porovnáme teploty s výpočty s erupcí a bez ní. Zvláštní zkouškou je předpověď vydaná před hlavním ochlazením.",
    observation: "Po Pinatubu měření potvrdila sirné kapky i ochlazující změnu energetické bilance. Povrch a troposféra se ochladily, spodní stratosféra se přechodně oteplila. Výpočty zahrnující aerosoly tuto odezvu lépe vystihují.",
    verdict: "Obstála, dnes přijímaná",
    explanation: "Shodují se důkazy o částicích, přenosu energie i následné teplotní odezvě. Jde o hlavní vysvětlení globálního ochlazení po erupcích typu Pinatuba.", state: "supported",
  },
];

function Graphic({ name, alt, children }: { name: string; alt: string; children: React.ReactNode }) {
  return <ArticleFigure id={name + "-schema"} className={`article-figure ${styles.explanatoryFigure}`}
    schema
    link={`${media}/${name}.png`}
    linkLabel="Otevřít grafiku v plné velikosti"
    src={`${media}/${name}.png`}
    width={name === "popel" ? 1036 : 1086}
    height={name === "popel" ? 1518 : 1448}
    alt={alt}>
    {children} Výšky, částice a přístroje jsou schematické.
    <FigureSource>Vlastní vysvětlující ilustrace vytvořená pomocí AI, CC BY 4.0.</FigureSource>
    <FigureFiles files={[{ href: `${media}/podklady.txt`, label: "podklady" }]} />
  </ArticleFigure>;
}

export function VolcanicAerosolsArticle() {
  return <article className="article-layout"><div className="article-prose">
    <h2 id="co-vysvetlujeme">Co se po erupci Pinatuba stalo s teplotou</h2>
    <p className="article-prose__intro">Filipínská sopka Pinatubo vybuchla nejsilněji 15. června 1991. V následujících měsících družice zaznamenaly <a href="/pozorovani/stratosfericke-ochlazovani/#pinatubo">oteplení spodní stratosféry</a>, vrstvy vzduchu nad většinou oblaků. U <a href="/pozorovani/gmst/#pinatubo">zemského povrchu</a> se teplota vyvíjela opačně. Z měření teploty na pevnině a na hladině oceánů sestavuje americká kosmická agentura NASA celosvětový průměr. Ten byl v roce 1992 o 0,18 °C nižší než v roce 1991. V tomto rozdílu se projevil i tehdejší vývoj počasí a oceánů (<SourceLink id="WEB_NASA_Data_GISS_GISS_Surface_Temperature_Analysis_GIST_4f73fdd3">NASA GISTEMP v4</SourceLink>, <SourceLink id="DOI_10_1073_pnas_2525500123">Li a kol. 2026</SourceLink>).</p>
    <p>Co dokázalo změnit teplotu i daleko od Filipín? Sopka vyvrhla popel, který mohl zastínit povrch, a vypustila také plyny obsahující síru. Z těch mohou ve vzduchu vzniknout drobné kapky. Abychom pochopili, který druh částic měl větší vliv na ochlazení, potřebujeme vědět, co zůstalo ve výšce měsíce po výbuchu a co se přitom dělo se slunečním světlem.</p>

    <h2 id="hypotezy">Dvě hypotézy a jejich předpovědi</h2>
    <HypothesisDiagram hypotheses={hypotheses} captionId="volcanic-hypotheses-caption"
      context={<p>Drobným pevným částicím a kapalným kapkám rozptýleným ve vzduchu se souhrnně říká aerosol. Po erupci se ve vzduchu mohou zároveň vznášet pevné úlomky hornin i kapky roztoku kyseliny sírové ve vodě. Ty zde označujeme jako sirné kapky.</p>}
      caption={<>Obě vysvětlení připouštějí, že po erupci dopadá na povrch méně světla. Odlišit je pomáhá složení vrstvy, její trvání a to, jak se mění teplota vzduchu v ní a pod ní.</>} />

    <h2 id="pribehy">Jak se hledal původ sopečného ochlazení</h2>
    <HypothesisStory id="popel" number={1} title="Déletrvající ochlazení způsobuje především sopečný popel">
      <p>V létě roku 1783 ležel nad částí Evropy neobvyklý zákal. Benjamin Franklin o rok později vyslovil domněnku, že zákal i následná studená zima mohou souviset s erupcí na Islandu. William Humphreys v roce 1913 zkoumal, jak by částice vysoko v atmosféře mohly omezit přísun sluneční energie k povrchu. Vědci tehdy mluvili o „sopečném prachu“. Jeho složení se dalo určit teprve měřením (<SourceLink id="DOI_10_1029_1998RG000054">Robock 2000, úvod</SourceLink>, <SourceLink id="DOI_10_1029_91GL02788">Hansen a kol. 1992, s. 215</SourceLink>).</p>
      <p>Sopečný popel tvoří drobné pevné úlomky horninového materiálu, které výbuch vynese do vzduchu. Mezi většími částicemi, které výzkumné letadlo zachytilo po erupci na Islandu v roce 2010, převažovaly křemičité minerály. Když na úlomky dopadne sluneční světlo, část ho pohltí a část rozptýlí do jiných směrů. Povrch pod hustým oblakem se tak za dne méně ohřívá. Pro vysvětlení dlouhodobějšího ochlazení je rozhodující, zda ve výšce vydrží dost popela, aby sluneční světlo zeslaboval ještě po měsících (<SourceLink id="DOI_10_1029_1998RG000054">Robock 2000, oddíly 2 a 5.1</SourceLink>, <SourceLink id="DOI_10_5194_acp_11_2245_2011">Schumann a kol. 2011, oddíl 3.2</SourceLink>).</p>
      <Graphic name="popel" alt="Popel rozptyluje a pohlcuje světlo, větší úlomky postupně vypadávají. Test teplot pod oblakem Mount St. Helens ukázal místní denní ochlazení i noční oteplení. Rozbory dlouhodobé vrstvy po Pinatubu však určily hlavně kapky kyseliny sírové a vody.">Číselný rozdíl až 8 °C se vztahuje k místnímu krátkému účinku oblaku Mount St. Helens, nikoli k průměru Země. Schéma částic není mikroskopický snímek (<SourceLink id="DOI_10_1126_science_216_4546_628">Robock a Mass 1982</SourceLink>, <SourceLink id="BOOK_Self_1996_Pinatubo">Self a kol. 1996</SourceLink>).</Graphic>
      <h4 id="test-popel-teplota" className={styles.testHeading}>Jak se pod oblakem popela lišily den a noc?</h4>
      <p>Po výbuchu sopky Mount St. Helens 18. května 1980 přecházel oblak popela nad meteorologickými stanicemi na západě USA. Proudění vzduchu nad oblastí se zpočátku měnilo jen málo. Alan Robock a Clifford Mass proto mohli porovnat teploty se stejnou hodinou předchozího dne. Jako druhé měřítko použili předpověď počasí, která s výbuchem nepočítala. Podle obou porovnání bylo pod hustým oblakem odpoledne místy až o 8 °C chladněji, než by odpovídalo počasí bez popela <SourceLink id="DOI_10_1126_science_216_4546_628">(Robock a Mass 1982)</SourceLink>.</p>
      <p>V noci tytéž částice ovlivňovaly hlavně tepelné záření. Nízko ležící oblak část záření od povrchu pohltil a sám vyzařoval i směrem k zemi. Povrch proto ztrácel teplo pomaleji. U některých stanic bylo v noci až o 8 °C tepleji, než vědci odhadli pro počasí bez oblaku. Denní ochlazení bylo patrné jediný den, noční oteplení přetrvalo nejméně dvě noci. Popel tedy dokázal výrazně změnit místní teplotu i rozdíl mezi dnem a nocí <SourceLink id="DOI_10_1126_science_216_4546_628">(Robock a Mass 1982)</SourceLink>.</p>
      <h4 id="test-popel-slozeni" className={styles.testHeading}>Z čeho byl zákal, který po Pinatubu vydržel měsíce?</h4>
      <p>U Mount St. Helens prošel čerstvý oblak nad jednotlivými stanicemi. Po Pinatubu mohli vědci sledovat, která jeho složka se udrží ve výšce a rozšíří se dál. Hlavní oblak popela ještě 17. června rozeznali na snímcích meteorologické družice. V dalších dnech jeho obrysy splývaly s okolím. Jiné družicové přístroje přitom dál sledovaly oxid siřičitý, plyn uvolněný při erupci, a později i dlouho přetrvávající vrstvu částic <SourceLink id="BOOK_Self_1996_Pinatubo">(Self a kol. 1996, rozptyl oblaku popela a plynu)</SourceLink>.</p>
      <p>Stopy popela se našly i po měsících. Ještě v březnu 1992 zachytili výzkumníci při letu spodní stratosférou drobná minerální zrna obalená kyselinou. Většinu zákalu ale tvořily kapky. Přes 90 % částic zachycených v sopečných oblacích byl roztok kyseliny sírové ve vodě. Podíl kyseliny v kapkách pomohlo určit <a href="#test-kapky">měření infračerveného záření</a> <SourceLink id="BOOK_Self_1996_Pinatubo">(Self a kol. 1996, vznik a šíření aerosolů)</SourceLink>.</p>
      <p>Popel tedy dokáže vysvětlit prudké denní ochlazení v místech, přes která přejde čerstvý oblak. V měsících, kdy v zákalu převládaly kapky, už záleželo především na tom, jak na světlo působila kapalina <SourceLink id="DOI_10_1029_1998RG000054">(Robock 2000)</SourceLink>.</p>
    </HypothesisStory>

    <HypothesisStory id="sirne-kapky" number={2} title="Povrch ochlazují sirné kapky vzniklé ve stratosféře">
      <p>V době výbuchu Pinatuba už měli vědci zkušenost s erupcemi Agungu v roce 1963 a El Chichónu v roce 1982. Ze složení a velikosti částic zjištěných po těchto erupcích dokázali odhadovat, kolik slunečního světla sopečným zákalem projde. Po výbuchu Pinatuba tak mohli předpovědět vývoj teploty ještě předtím, než ochlazení dosáhlo vrcholu (<SourceLink id="DOI_10_1029_91GL02788">Hansen a kol. 1992, úvod</SourceLink>, <SourceLink id="DOI_10_1029_1998RG000054">Robock 2000</SourceLink>).</p>
      <p>Při výbuchu uniká také oxid siřičitý (SO₂). Dostane-li se tento plyn do stratosféry, během několika týdnů z něj chemickými reakcemi vzniká kyselina sírová. Její páry spolu s vodní párou tvoří nové kapky nebo kondenzují na povrchu částic, které už ve vzduchu jsou. Velké úlomky popela ze stratosféry rychle vypadnou, drobné kapky v ní vydrží mnohem déle. Navíc se nacházejí nad většinou dešťových oblaků, takže je srážky hned nespláchnou. Účinně je déšť a sníh odstraňují teprve po sestupu do troposféry (<SourceLink id="DOI_10_1029_1998RG000054">Robock 2000, oddíl 2</SourceLink>, <SourceLink id="DOI_10_1029_94JD03325">Zhao a kol. 1995, s. 7317–7319 a 7326</SourceLink>, <SourceLink id="DOI_10_5194_acp_15_9129_2015">Niemeier a Timmreck 2015, oddíl 3.2.2</SourceLink>).</p>
      <p>Kapky posílají část dopadajícího slunečního světla zpět do vesmíru. Povrch pod nimi pak dostává méně energie. Samotné kapky však pohlcují část infračerveného záření, které k nim přichází od Slunce i ze zahřátého povrchu a atmosféry pod nimi. Kapky předávají pohlcenou energii okolnímu vzduchu. Vrstva s kapkami se tak může ohřát, i když dole teplota klesá (<SourceLink id="DOI_10_1029_1998RG000054">Robock 2000, oddíl 3</SourceLink>, <SourceLink id="DOI_10_5194_gmd_11_2633_2018">Sukhodolov a kol. 2018, oddíl 3.4</SourceLink>).</p>
      <Graphic name="sirne-kapky" alt="SO₂ se chemicky mění na kyselinu sírovou, která s vodou vytváří kapky. Ty zvyšují odraz světla do vesmíru a ochlazují povrch. Pohlcování části záření ohřívá spodní stratosféru. Tři testy sledují složení částic, změnu energetické bilance a teplotní odezvu.">Chemická šipka zkracuje řadu reakcí, není úplnou rovnicí. Uvedených 4,3 W/m² je pokles čistého příjmu energie v srpnu 1991 vůči průměru srpnů 1985–1989, vztažený k pásu 40° jižní až 40° severní šířky (<SourceLink id="DOI_10_1126_science_259_5100_1411">Minnis a kol. 1993, s. 1412</SourceLink>, <SourceLink id="BOOK_Self_1996_Pinatubo">Self a kol. 1996</SourceLink>).</Graphic>
      <h4 id="test-kapky" className={styles.testHeading}>Podle čeho se dají sirné kapky poznat?</h4>
      <p>Různé látky pohlcují různé vlnové délky světla. Kent Palmer a Dudley Williams v roce 1975 nechali viditelné i infračervené záření procházet roztoky kyseliny sírové o známých koncentracích. Změřili, kolik záření roztok odrazí a kolik ho projde. Z toho určili, jak se světlo v roztoku láme a pohlcuje. Tyto vlastnosti se pak daly při hledání kyseliny ve stratosféře použít jako měřítko nezávislé na pozorování sopky <SourceLink id="DOI_10_1364_AO_14_000208">(Palmer a Williams 1975)</SourceLink>.</p>
      <p>U zákalu po Pinatubu vědci zjišťovali, které vlnové délky infračerveného záření při průchodu vrstvou zeslábly. Měření odpovídalo kapkám, v nichž kyselina sírová tvořila 59–77 % hmotnosti a zbytek připadal na vodu. Přístroje na letadlech a balonech navíc zaznamenaly počet a velikost částic. Teprve s údaji o velikosti a počtu kapek lze z vlastností jejich roztoku vypočítat, jak silně zeslabí světlo celá vrstva <SourceLink id="BOOK_Self_1996_Pinatubo">(Self a kol. 1996, vznik aerosolů)</SourceLink>.</p>
      <h4 id="test-zareni" className={styles.testHeading}>Kolik energie se po erupci vrátilo do vesmíru?</h4>
      <p>Silnější odraz slunečního světla Zemi ubírá energii. Záleží ale také na tom, kolik energie ve stejnou dobu odchází jako tepelné záření. Patrick Minnis a jeho kolegové proto v družicovém experimentu ERBE, zaměřeném na energetickou bilanci Země, sledovali odražené sluneční záření i celkové záření mířící do vesmíru. Odečtením první hodnoty od druhé získali tepelné vyzařování Země a její atmosféry. Výsledek za každý měsíc po výbuchu srovnali s průměrem téhož měsíce v letech 1985–1989. Tím omezili vliv pravidelného střídání ročních období. Princip přístroje popisuje článek o <a href="/metody/mereni-radiacnich-toku/">měření radiačních toků</a> <SourceLink id="DOI_10_1126_science_259_5100_1411">(Minnis a kol. 1993)</SourceLink>.</p>
      <p>V srpnu 1991 se od pásu mezi 40° jižní a 40° severní šířky odráželo více slunečního světla než v předchozích srpnech. Tento přírůstek převážil změnu tepelného záření. Čistý příjem energie na horní hranici atmosféry byl v průměru za celý pás o 4,3 W/m² nižší. Na každý metr čtvereční tak připadalo každou sekundu o 4,3 joulu energie méně než obvykle. Běžné kolísání kolem průměru za srovnávací období bylo menší. Jeho míra, směrodatná odchylka, činila 1,5 W/m² <SourceLink id="DOI_10_1126_science_259_5100_1411">(Minnis a kol. 1993, obrázek 2 a s. 1412)</SourceLink>.</p>
      <h4 id="test-teplota" className={styles.testHeading}>Podařilo se předpovědět, kdy a kde se ochladí?</h4>
      <p>V lednu 1992 zveřejnil James Hansen s kolegy předpověď dalšího vývoje. Do modelu zadali odhad síly zákalu podle tehdejších měření a zkušenosti s erupcí El Chichónu. Model pak vypočítal, jak se změní teplota. Největší ochlazující vliv erupce očekávali koncem roku 1992. Zároveň počítali s tím, že se zřejmě rozvíjí jev El Niño, při kterém se otepluje tropický Tichý oceán. El Niño dočasně zvyšuje i celosvětovou průměrnou teplotu a podle autorů mohl posunout její minimum do roku 1993 <SourceLink id="DOI_10_1029_91GL02788">(Hansen a kol. 1992)</SourceLink>.</p>
      <p>V letech 1992 i 1993 zůstala průměrná teplota u povrchu nižší než v roce výbuchu <SourceLink id="WEB_NASA_Data_GISS_GISS_Surface_Temperature_Analysis_GIST_4f73fdd3">(NASA GISTEMP v4)</SourceLink>. Družice umožnily zvlášť sledovat i teplotu dvou vrstev vzduchu nad sebou. Ve stratosféře s kapkami vědci očekávali oteplení, v troposféře mezi ní a povrchem ochlazení. Yaowei Li a jeho kolegové v roce 2026 zpracovali teploty odvozené z družicových měření v letech 1986–2024. Aby v záznamech rozpoznali účinek erupce, odečetli dlouhodobý trend a odhadli příspěvky jevu El Niño, změn sluneční aktivity i pravidelného střídání větrů ve stratosféře nad rovníkem. Oteplení nahoře i ochlazení dole překračovaly běžné kolísání, jehož velikost odhadovali z pozorování i z dlouhých modelových výpočtů <SourceLink id="DOI_10_1073_pnas_2525500123">(Li a kol. 2026, obrázky 1–3)</SourceLink>.</p>
      <p>O kolik by byl povrch teplejší bez erupce? Roberto Bilbao a jeho kolegové spustili v šesti klimatických modelech dvě skupiny výpočtů se stejnými výchozími podmínkami odvozenými z měření před výbuchem. V jedné skupině zadali později zjištěný vývoj sopečného zákalu. Ve druhé ponechali jen zákal odpovídající dlouhodobému průměru. Porovnání provedli pro Pinatubo i pro starší erupce Agungu a El Chichónu. Při zahrnutí erupcí výpočty celkově lépe vystihly pozorované povrchové teploty. Po Pinatubu se to projevilo zvlášť zřetelně u teploty hladiny severního Atlantiku <SourceLink id="DOI_10_5194_esd_15_501_2024">(Bilbao a kol. 2024, oddíly 2, 3.1, 3.2 a 3.5)</SourceLink>.</p>
      <p>Největší rozdíl mezi oběma výpočty pro Pinatubo nastal ve druhém roce. V průměru šesti modelů byl vzduch u povrchu Země se sopečnými částicemi o 0,35 °C chladnější než v kontrolní variantě. Průběh ochlazení v jednotlivých modelech ukazuje obrázek 3 studie. Pro největší ochlazení uvádějí autoři směrodatnou odchylku mezi modely 0,06 °C. Odhad 0,35 °C tedy porovnává dva možné průběhy téhož roku. Úvodních 0,18 °C vyjadřuje rozdíl mezi dvěma skutečnými roky, kdy se vedle množství částic měnil také stav oceánu a atmosféry <SourceLink id="DOI_10_5194_esd_15_501_2024">(Bilbao a kol. 2024)</SourceLink>.</p>
    </HypothesisStory>

    <h2 id="jak-mechanismus-funguje">Proč účinek přetrvá a potom odezní</h2>
    <p>Popel dobře vysvětluje zastínění krajiny pod čerstvým oblakem. Dlouhodobější ochlazení po Pinatubu ale nejlépe vysvětlují kapky kyseliny sírové a vody. Jejich složení odpovídalo rozborům částic, družice naměřily větší odraz slunečního záření a povrch se ochladil, zatímco vzduch ve výšce se ohřál. Také Mezivládní panel pro změnu klimatu (IPCC) přisuzuje ochlazující účinek velkých erupcí bohatých na síru především částicím, které vzniknou ze sirných plynů ve stratosféře <SourceLink id="DOI_10_1017_9781009157896_009">(IPCC AR6, oddíl 7.3.4.6)</SourceLink>.</p>
    <h3 id="proc-stratosfera">Kam se po erupci dostane síra</h3>
    <p>O dosahu erupce se zčásti rozhoduje už při výstupu oblaku. Zůstanou-li částice v troposféře, déšť a sníh je mohou poměrně rychle odnést na zem. Když se velké množství oxidu siřičitého dostane až do stratosféry, mají kapky čas vzniknout a vítr je může roznést na obě polokoule. Po erupci Pinatuba obepnul zákal Zemi v tropických šířkách asi za tři týdny. Do vyšších zeměpisných šířek postupoval pomaleji a celosvětového rozsahu dosáhl přibližně za rok (<SourceLink id="DOI_10_1029_1998RG000054">Robock 2000, oddíl 2</SourceLink>, <SourceLink id="BOOK_Self_1996_Pinatubo">Self a kol. 1996</SourceLink>).</p>
    <p>Záleží také na tom, do jak velkých kapek se kyselina s vodou rozdělí. Když kapky přibírají páry a spojují se, rostou. Velké kapky při stejném množství síry rozptylují světlo méně účinně a navíc rychleji klesají. Dvě erupce se stejným množstvím uvolněné síry proto mohou mít rozdílný účinek (<SourceLink id="DOI_10_1029_94JD03325">Zhao a kol. 1995, s. 7316–7317</SourceLink>, <SourceLink id="DOI_10_5194_acp_15_9129_2015">Niemeier a Timmreck 2015, oddíly 2.1 a 3.1</SourceLink>).</p>
    <p>Jak se účinek mění s dávkou síry, ukázala modelová studie z roku 2015. Zkoumala umělé vypouštění oxidu siřičitého do stratosféry, které na rozdíl od erupce probíhá nepřetržitě. Vznik, růst a klesání kapek se ale řídí stejnými ději. Při větších dávkách vznikaly ve výpočtech větší kapky. Při desetinásobné dávce, 50 místo 5 milionů tun síry ročně, připadal na každou tunu síry zhruba poloviční ochlazující vliv. Ani dvojnásobné množství síry z erupce proto nemusí přinést dvojnásobné ochlazení. Také IPCC uvádí u velkých erupcí náznaky, že jejich vliv na energetickou bilanci neroste úměrně s hustotou zákalu (<SourceLink id="DOI_10_5194_acp_15_9129_2015">Niemeier a Timmreck 2015, oddíl 3.1</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_009">IPCC AR6, oddíl 7.3.4.6</SourceLink>).</p>
    <h3 id="zpozdeni">Proč teplota u povrchu klesá se zpožděním</h3>
    <p>Částice mohou začít odrážet sluneční světlo, jakmile se ve vzduchu vytvoří. Teplota oceánu reaguje pomaleji. Voda v povrchové vrstvě už obsahuje zásobu tepla, promíchává se a předává teplo vzduchu nad hladinou i hlubší vodě. Menší přísun sluneční energie se proto do teploty hladiny a okolního vzduchu promítá postupně. To pomáhá vysvětlit odstup mezi srpnovým měřením záření a vrcholem ochlazení ve druhém roce modelových výpočtů <SourceLink id="DOI_10_5194_esd_15_501_2024">(Bilbao a kol. 2024, oddíl 3.1)</SourceLink>. Tepelnou setrvačností oceánu vysvětlují také Li a jeho kolegové, proč se ochlazení troposféry po Pinatubu dalo v měřeních rozpoznat později než oteplení stratosféry <SourceLink id="DOI_10_1073_pnas_2525500123">(Li a kol. 2026)</SourceLink>.</p>
    <p>Když po Pinatubu klesla teplota troposféry, družicová měření zaznamenala i úbytek vodní páry. Protože pára pohlcuje tepelné záření, může při jejím úbytku více energie z nižších vrstev unikat do vesmíru. Brian Soden a jeho kolegové vyzkoušeli, jak tento děj zesiluje počáteční ochlazení. V modelu zadali stejnou sopečnou vrstvu a měnili pouze to, zda úbytek páry může ovlivnit průchod tepelného záření. Od června 1991 do prosince 1995 byla spodní troposféra ve výpočtu s touto vazbou v průměru o 0,31 °C chladnější než bez erupce. Po potlačení vazby vyšlo ochlazení o 0,19 °C. První výsledek byl bližší družicovým měřením <SourceLink id="DOI_10_1126_science_296_5568_727">(Soden a kol. 2002)</SourceLink>.</p>
    <h3 id="odezneni">Proč je změna v oceánu patrná déle</h3>
    <p>Kapky postupně klesají nebo je proudění odnese zpět do nižších vrstev, odkud je odstraní srážky. Čím méně kapek ve stratosféře zbývá, tím více sluneční energie opět dopadá na povrch. Oceánu ale trvá déle, než dřívější ztrátu tepla doplní. Ve výpočtech šesti modelových týmů byl ve svrchních 300 metrech oceánu úbytek uloženého tepla proti variantě bez erupce patrný ještě na konci desetiletých simulací (<SourceLink id="DOI_10_1029_1998RG000054">Robock 2000</SourceLink>, <SourceLink id="DOI_10_5194_esd_15_501_2024">Bilbao a kol. 2024</SourceLink>).</p>

    <p>U Pinatuba dobře známe hlavní příčinu poklesu teploty i to, proč byl dočasný. Méně přesně lze předem určit, o kolik se po konkrétní erupci ochladí jednotlivé oblasti. Záleží na výšce a složení zákalu i na tom, jak při erupci proudí vzduch a jak teplý je oceán.</p>
    <details className="method-details">
      <summary>Podrobný rozbor nejistot</summary>
      <p><strong>Jak oddělit erupci od El Niña?</strong> Roční průměry se mění i s teplotou tropického Tichého oceánu. Z delších záznamů vědci odhadují, jak teplota v různých výškách na výkyvy v oceánu obvykle reaguje. Po odečtení tohoto příspěvku lze lépe posoudit průběh sopečného ochlazení <SourceLink id="DOI_10_1073_pnas_2525500123">(Li a kol. 2026)</SourceLink>.</p>
      <p><strong>Co se děje v jednotlivých oblastech?</strong> Změna proudění vzduchu může na některá místa přinést teplejší vzduch, i když celosvětový průměr teploty klesá. Šest modelových systémů se lépe shodlo na změně záření než na změnách proudění po jednotlivých erupcích <SourceLink id="DOI_10_5194_esd_15_501_2024">(Bilbao a kol. 2024)</SourceLink>.</p>
      <p><strong>Jak záleží na složení sopečných plynů?</strong> Podmořská erupce Hunga Tonga v roce 2022 vnesla do stratosféry mimořádné množství vodní páry. Li a jeho kolegové po ní zjistili ochlazení stratosféry. Změnu teploty troposféry v prvních dvou letech přitom nedokázali spolehlivě odlišit od přirozených výkyvů <SourceLink id="DOI_10_1073_pnas_2525500123">(Li a kol. 2026)</SourceLink>.</p>
      <p><strong>Jaké měření by změnilo vysvětlení?</strong> U další erupce bohaté na síru mohou vědci z počtu, velikosti a složení částic předem odhadnout, kolik světla se bude odrážet do vesmíru. Kdyby nezávislá měření při prokázané vrstvě kapek opakovaně ukázala podstatně slabší odraz, bylo by třeba přezkoumat výpočet jejich působení na světlo. Pokud by odraz předpovědi odpovídal a rozdíl se objevil až u teploty, bylo by třeba znovu prověřit reakci oceánu a atmosféry.</p>
    </details>

    <h2 id="shrnuti">Shrnutí</h2>
    <div className="method-conclusion">
      <p>Velká erupce může dočasně ochladit zemský povrch, když vynese dost oxidu siřičitého až do stratosféry. Z něj tam vznikají kapky kyseliny sírové a vody. Po Pinatubu vědci určili jejich složení a družice změřily, že vrstva vrací část slunečního světla zpět do vesmíru. Na povrch tak dopadalo méně energie a postupně se ochladil. Vrstva kapek se přitom sama ohřívala pohlcováním části záření. Jak kapek ubývalo, ochlazující účinek erupce slábl.</p>
    </div>
    <aside className="article-related-mechanism" aria-label="Navazující pozorování a mechanismy"><p>Průběh změny najdete v <a href="/pozorovani/gmst/#pinatubo">teplotě povrchu</a> a <a href="/pozorovani/stratosfericke-ochlazovani/#pinatubo">teplotě stratosféry</a>. Souvislost mezi příjmem energie a dlouhodobým oteplováním rozebírá <a href="/mechanismy/energeticka-bilance-zeme/">energetická bilance Země</a>. Proměnlivou dodávku energie ze Slunce řeší <a href="/mechanismy/slunecni-promenlivost/">sluneční cyklus</a>.</p></aside>

    <h2 id="prameny">Zdroje a data</h2>
    <div className="article-source-groups">
      <section><h3>Popel, kapky a fyzikální základ</h3><ul>
        <li><SourceLink id="DOI_10_1029_1998RG000054">Robock 2000</SourceLink>: historie, složení sopečného oblaku a fyzika radiačního účinku.</li>
        <li><SourceLink id="DOI_10_1126_science_216_4546_628">Robock a Mass 1982</SourceLink>: původní test teplot pod oblakem Mount St. Helens.</li>
        <li><SourceLink id="DOI_10_5194_acp_11_2245_2011">Schumann a kol. 2011</SourceLink>: složení popela zachyceného letadlem po erupci na Islandu v roce 2010.</li>
        <li><SourceLink id="DOI_10_1364_AO_14_000208">Palmer a Williams 1975</SourceLink>: laboratorní měření optických vlastností roztoků kyseliny sírové.</li>
        <li><SourceLink id="BOOK_Self_1996_Pinatubo">Self a kol. 1996</SourceLink>: podrobná odborná kapitola o měřeních Pinatuba, včetně složení a vývoje aerosolů a odkazů na jednotlivé kampaně.</li>
        <li><SourceLink id="DOI_10_1029_94JD03325">Zhao a kol. 1995</SourceLink>: modelový výpočet vzniku, růstu a klesání kapek po Pinatubu.</li>
        <li><SourceLink id="DOI_10_5194_acp_15_9129_2015">Niemeier a Timmreck 2015</SourceLink>: závislost velikosti kapek a jejich ochlazujícího vlivu na dávce síry v modelu.</li>
      </ul></section>
      <section><h3>Testy záření a teploty</h3><ul>
        <li><SourceLink id="DOI_10_1126_science_259_5100_1411">Minnis a kol. 1993</SourceLink>: ERBE, oblastní radiační změna a porovnání s dřívějším kolísáním.</li>
        <li><SourceLink id="DOI_10_1029_91GL02788">Hansen a kol. 1992</SourceLink>: předpověď přechodného ochlazení zveřejněná před jeho hlavním vrcholem.</li>
        <li><SourceLink id="DOI_10_5194_gmd_11_2633_2018">Sukhodolov a kol. 2018</SourceLink>: vývoj částic a oteplení stratosféry po Pinatubu v modelu, porovnané s měřením.</li>
        <li><SourceLink id="DOI_10_1126_science_296_5568_727">Soden a kol. 2002</SourceLink>: test zesílení odezvy změnou vodní páry.</li>
        <li><SourceLink id="DOI_10_5194_esd_15_501_2024">Bilbao a kol. 2024</SourceLink>: šest předpovědních systémů, tři erupce a porovnání s měřením.</li>
        <li><SourceLink id="DOI_10_1073_pnas_2525500123">Li a kol. 2026</SourceLink>: výšková teplotní stopa Pinatuba, požárů a Hunga Tonga.</li>
        <li><SourceLink id="DOI_10_1017_9781009157896_009">IPCC AR6, kapitola 7</SourceLink>: hodnocení sopečných aerosolů v oddílu 7.3.4.6.</li>
      </ul></section>
      <section><h3>Data a obrazové podklady</h3><ul>
        <li><SourceLink id="WEB_NASA_Data_GISS_GISS_Surface_Temperature_Analysis_GIST_4f73fdd3">NASA GISTEMP v4</SourceLink>: veřejná měsíční globální povrchová teplota.</li>
        <li><SourceLink id="DATA_Li_2026_VOLCANIC_TEMPERATURE">Li a kol.: data a výpočetní kód</SourceLink>: zpracované družicové teploty a modelové podklady k detekčnímu testu.</li>
        <li><a href="/pozorovani/gmst/#pinatubo">Pozorovací graf 1988–1996</a>.</li>
        <li>Vlastní grafiky popela a sirných kapek jsou vytvořené pomocí AI, CC BY 4.0.</li>
      </ul>
      <FileList files={[
        { href: "/data/pinatubo/temperatures.csv", label: "Pozorovací graf 1988–1996: měsíční hodnoty" },
        { href: "/data/pinatubo/provenance.json", label: "Pozorovací graf 1988–1996: původ dat" },
        { href: "/data/pinatubo/reproduce.py", label: "Pozorovací graf 1988–1996: skript" },
        { href: `${media}/podklady.csv`, label: "Číselné podklady vysvětlujících grafik", note: "Jde o přepis výsledků studií, nikoli o surová měření." },
        { href: `${media}/podklady.txt`, label: "Zdroje a význam čísel v grafikách" },
      ]} /></section>
    </div>
  </div></article>;
}
