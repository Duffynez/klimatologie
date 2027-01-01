import ArticleFigure from "@/app/components/ArticleFigure";
import { SourceLink } from "./SourceLink";
import { Equation, InlineMath } from "./Equation";
import example from "../../public/data/methods/hygrometry/example.json";
import { FigureSource, FileList } from "./FileLinks";

const dataPath = "/data/methods/hygrometry";

export function HygrometryArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="princip">Jak se měří vlhkost vzduchu</h2>
        <p className="article-prose__intro">
          Hygrometrie je měření vlhkosti plynů, tedy obsahu vodní páry v nich. V meteorologii se
          používá k měření vlhkosti vzduchu u země i ve vyšších vrstvách atmosféry. Vlhkoměr může
          vyjadřovat výsledek jako relativní vlhkost v procentech, rosný bod ve stupních Celsia nebo
          jinou vlhkostní veličinu. Každá popisuje přítomnost vodní páry jiným způsobem{" "}
          <SourceLink id="2013_NPL_Humidity">(NPL 2013, oddíly 1.1 a 2.2)</SourceLink>.{" "}
          Co měření u země ukazují, shrnuje pozorování <a href="/pozorovani/narust-vlhkosti/#prizemni-mereni">vlhkosti atmosféry</a>.
        </p>
        <p>
          Podrobně zde vysvětlíme kapacitní vlhkoměr, který převádí změnu elektrické vlastnosti
          citlivé vrstvy na údaj o relativní vlhkosti. Takové čidlo pracuje například na automatické
          meteorologické stanici. Nejprve proto potřebujeme porozumět tomu, co procentní údaj o vlhkosti
          znamená.
        </p>

        <h3>Relativní vlhkost a teplota</h3>
        <p>
          Vzduch je směs plynů a vodní pára tvoří jednu z jejích složek. Každý plyn přispívá k celkovému
          tlaku svým dílem. Příspěvek vodní páry se nazývá její <strong>dílčí tlak</strong>
          {" "}a značíme jej <em>e</em>. Při stejné teplotě je větší dílčí tlak spojen s větším
          množstvím páry v daném objemu vzduchu{" "}
          <SourceLink id="2021_NIST_Humidity_Calibration">(Meyer a kol. 2021, oddíl 3)</SourceLink>.
        </p>
        <p>
          Pro určení relativní vlhkosti tento tlak porovnáváme s tlakem páry při nasycení.
          Nasycení si můžeme představit jako rovnováhu nad vodní hladinou: do vzduchu se vypařuje
          stejné množství vody, jaké se z páry vrací do kapaliny. Tlak páry v tomto stavu
          označujeme <InlineMath tex={String.raw`e_s`} />. Závisí především na teplotě, s jejím růstem
          se zvyšuje. <SourceLink id="2021_NIST_Humidity_Calibration">Kalibrační metodika amerického
          Národního institutu pro standardy a technologie, NIST, oddíl 3</SourceLink>, popisuje
          tento vztah i menší vliv celkového tlaku vzduchu.
        </p>
        <p>
          <strong>Relativní vlhkost</strong> je podíl skutečného tlaku páry a tlaku při nasycení
          za téže teploty, vyjádřený v procentech. Značka RH pochází z anglického
          {" "}<em>relative humidity</em>:
        </p>
        <Equation tex={String.raw`\mathrm{RH} = 100\times\frac{e}{e_s}`} />
        <p>
          Oba tlaky, <em>e</em> i <InlineMath tex={String.raw`e_s`} />, dosazujeme ve stejných
          jednotkách, například v hektopascalech, značka hPa. Jejich podíl říká, jak velkou část
          hodnoty při nasycení skutečný tlak páry dosahuje. Násobení stem jej převede na procenta.
          Při nasycení se oba tlaky rovnají a RH je 100 %{" "}
          <SourceLink id="2021_NIST_Humidity_Calibration">(Meyer a kol. 2021, oddíl 3)</SourceLink>.
        </p>
        <p>
          Relativní vlhkost se proto může měnit i bez přidání nebo odebrání vody. Když vzduch
          ohřejeme za stálého celkového tlaku a se stejným obsahem páry, její dílčí tlak zůstane
          stejný. Tlak při nasycení však vzroste. Ve zlomku tak dělíme stejnou hodnotu větším číslem
          a RH klesá. Právě tato vazba vysvětluje, proč se vlhkost měří společně s teplotou.
          Popisuje ji také <SourceLink id="2013_NPL_Humidity">příručka britské Národní fyzikální
          laboratoře, NPL, oddíl 3.2</SourceLink>.
        </p>

        <h3>Čidlo, které přijímá vodu ze vzduchu</h3>
        <p>
          Kapacitní vlhkoměr využívá tenkou vrstvu polymeru, materiálu tvořeného dlouhými
          molekulárními řetězci. Tato vrstva přijímá vodu z okolního vzduchu a při vysychání ji zase
          uvolňuje. Po ustálení odpovídá obsah vody ve vrstvě vlhkosti jejího okolí. Abychom tuto změnu
          mohli měřit elektricky, je vrstva umístěna mezi dvěma vodivými elektrodami{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_prirucka_WMO_c_8_f7933a04">(WMO 2024, příručka č. 8, svazek I, oddíl 4.2.2)</SourceLink>.
        </p>
        <p>
          Elektrody oddělené izolační vrstvou tvoří <strong>kondenzátor</strong>, součástku schopnou
          uchovávat elektrický náboj. Kolik náboje se v ní uloží při daném napětí, vyjadřuje
          elektrická kapacita. Její jednotkou je farad, značka F. Kapacita závisí také na materiálu
          mezi elektrodami. Když polymer přijme vodu, změní se jeho chování v elektrickém poli,
          a tím i kapacita čidla. Elektronika měří právě tuto změnu.
          Princip shrnuje <SourceLink id="2013_NPL_Humidity">NPL v oddílu 3.1</SourceLink>{" "}
          <SourceLink id="2016_OpenStax_University_Physics_2">(Ling a kol. 2016, University Physics 2, oddíl 8.1)</SourceLink>.
        </p>
        <p>
          K získání vlhkosti zbývá určit, jaká RH jednotlivým odečtům kapacity odpovídá.
          Tento vztah zjišťujeme měřením ve známých podmínkách, tedy kalibrací. Protože odezvu
          polymeru ovlivňuje také teplota, patří ke čidlu i její měření. Převod pak může zohlednit
          současně kapacitu a teplotu{" "}
          <SourceLink id="DOI_10_1175_jtech_d_12_00232_1">(Ingleby a kol. 2013, oddíl 2d)</SourceLink>.
        </p>

        <h3>Kalibrace a převod na vlhkost</h3>
        <p>
          Při kalibraci vystavíme čidlo několika známým vlhkostem a zaznamenáme jeho odezvu.
          Počkáme vždy na ustálení, aby vrstva měla čas přijmout nebo uvolnit vodu. Měření podle
          zamýšleného použití opakujeme i při různých teplotách. Získáme tak vztah mezi odečtem
          přístroje a referenční vlhkostí včetně nejistoty tohoto vztahu. Pokud podle výsledku
          změníme nastavení přístroje, provádíme <strong>seřízení</strong>. Rozdíl mezi kalibrací
          a seřízením vymezuje <SourceLink id="2012_VIM_Calibration">mezinárodní metrologický
          slovník VIM, heslo 2.39</SourceLink>{" "}
          <SourceLink id="2021_NIST_Humidity_Calibration">(Meyer a kol. 2021, kalibrační postup)</SourceLink>.
        </p>
        <p>
          Známou vlhkost může připravit laboratorní generátor. NIST používá zařízení,
          v němž se vzduch nasytí vodní párou
          při měřené teplotě a tlaku. Tyto dvě veličiny určují referenční stav páry.
          Nižší vlhkosti zařízení vytváří změnou tlaku nebo smícháním známých průtoků vlhkého
          a suchého plynu. Teploměr v testovací komoře pak umožní vyjádřit výslednou relativní
          vlhkost při teplotě kalibrovaného čidla. Postup dokládá{" "}
          <SourceLink id="2021_NIST_Humidity_Calibration">metodika Meyera, Hermana a Millera
          z roku 2021</SourceLink>.
        </p>
        <p>
          Převodní vztah může mít podobu tabulky nebo rovnice uložené v elektronice vlhkoměru.
          Při dalším měření elektronika přečte kapacitu a teplotu a podle tohoto vztahu určí RH.
          Zohlednění teplotní závislosti samotného čidla se nazývá <strong>teplotní kompenzace</strong>.
          Jejím účelem je, aby přístroj rozlišil změnu kapacity způsobenou vlhkostí od změny způsobené
          teplotou materiálu. Chování kapacitních čidel popisují{" "}
          <SourceLink id="DOI_10_1175_jtech_d_12_00232_1">Ingleby a spoluautoři v oddílu 2d</SourceLink>.
        </p>

        <h3>Měření na meteorologické stanici</h3>
        <p>
          Pro soustavné venkovní měření se čidlo stává součástí sondy s ochranným filtrem.
          Převodník zpracovává jeho elektrický signál a záznamník ukládá vypočtenou vlhkost s časem
          měření. Tento způsob používá i americká síť klimatických referenčních stanic,
          anglicky <em>U.S. Climate Reference Network</em>, zkráceně USCRN.{" "}
          <SourceLink id="2026_USCRN_Instruments">Její seznam přístrojů</SourceLink> uvádí
          vlhkoměr Vaisala HMT337.
        </p>
        <p>
          Vlhkostní sonda USCRN je umístěna vedle teploměru v krytu, jehož plášť omezuje sluneční
          ohřev. Ventilátor krytem protahuje okolní vzduch. Čidla tak měří vzduch, který soustavně
          přichází zvenčí. Vlhkoměr je v prvním ze tří teplotních krytů. Uspořádání popisuje{" "}
          <SourceLink id="2026_USCRN_Measurements">dokumentace měření USCRN</SourceLink>.
          Teplotní sondy jsou podle{" "}
          <SourceLink id="2026_USCRN_Instruments">seznamu přístrojů</SourceLink> zpravidla
          1,5 metru nad zemí.
        </p>
        <ArticleFigure className="article-figure article-figure--portrait"
          src="/media/methods/hygrometry/noaa-uscrn-sensor-shields.jpg"
          alt="Pohled na měřicí stožár USCRN na Mauna Loa s bílými větranými kryty čidel, kabely a skříní elektroniky."
          width={480}
          height={640}
          sizes="(max-width: 700px) 100vw, 460px">
          Měřidla stanice USCRN na Mauna Loa. Vlhkoměr této sítě pracuje společně s teploměrem
          uvnitř jednoho z větraných krytů. Na fotografii vidíme jejich bílé pláště,
          vlastní čidla jsou schovaná uvnitř.{" "}
          <FigureSource>
            Foto:{" "}
          <SourceLink id="WEB_NOAA_MLO_USCRN_Photos">NOAA Mauna Loa Observatory</SourceLink>,
          {" "}<SourceLink id="WEB_NOAA_Using_Content_FAQ">volně použitelné dílo NOAA</SourceLink>.
          </FigureSource>
        </ArticleFigure>
        <figure className="method-flow">
          <div className="method-flow__track" aria-label="Postup kapacitního měření vlhkosti">
            <div><span>1</span><strong>Vzduch u sondy</strong><small>Pára projde filtrem k citlivé vrstvě.</small></div>
            <b aria-hidden="true">→</b>
            <div><span>2</span><strong>Polymer a elektrody</strong><small>Přijatá voda změní elektrickou kapacitu.</small></div>
            <b aria-hidden="true">→</b>
            <div><span>3</span><strong>Převod na vlhkost</strong><small>Elektronika použije kalibraci a teplotu čidla.</small></div>
            <b aria-hidden="true">→</b>
            <div><span>4</span><strong>Časový záznam</strong><small>Stanice uloží průměrnou RH za daný interval.</small></div>
          </div>
          <figcaption>
          Schéma kapacitního měření. Šipky postupně propojují přijetí vody, elektrický odečet a předání
          vypočtené vlhkosti záznamníku. Teplota vstupuje do převodu ve třetím kroku.{" "}
          <FigureSource>
            Vlastní schéma. Princip podle <SourceLink id="2013_NPL_Humidity">NPL, oddílu 3.1</SourceLink>,
            ukládání údajů podle <SourceLink id="2026_USCRN_Measurements">dokumentace USCRN</SourceLink>.
          </FigureSource>
        </figcaption>
        </figure>
        <p>
          USCRN zveřejňuje pětiminutové průměry RH. Každá taková hodnota popisuje vlhkost vzduchu
          u sondy za jeden časový úsek. Z pětiminutových hodnot vzniká také hodinový údaj.
          U úplné hodiny se stejně dlouhými intervaly sečteme všech dvanáct hodnot a vydělíme
          součet dvanácti. Způsob ukládání a průměrování stanovují{" "}
          <SourceLink id="2026_USCRN_Measurements">popis měření</SourceLink>
          {" "}a <SourceLink id="2026_USCRN_Hourly_Readme">dokumentace hodinových dat USCRN z 6. července 2017</SourceLink>.
        </p>

        <h3>Co z měření zjistíme o atmosféře</h3>
        <p>
          Relativní vlhkost říká, jak blízko je vzduch nasycení při své současné teplotě.
          Se znalostí teploty ji můžeme přepočítat na tlak vodní páry: z úvodního vztahu
          plyne, že RH vydělíme stem a vynásobíme tlakem při nasycení. Pro získaný tlak páry
          pak hledáme teplotu, při níž by právě nastalo nasycení. Tato teplota je{" "}
          <strong>rosný bod</strong>{" "}
          <SourceLink id="2013_NPL_Humidity">(NPL 2013, oddíly 2.2 a 10.2)</SourceLink>.{" "}
          Vyjadřuje, na kolik by se vzduch musel ochladit při
          nezměněném tlaku a obsahu páry, aby dosáhl nasycení vůči kapalné vodě{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_prirucka_WMO_c_8_f7933a04">(WMO 2024, příručka č. 8, svazek I, příloha 4.A)</SourceLink>.
        </p>
        <p>
          Pro sledování množství páry se používá také <strong>měrná vlhkost</strong>.
          Udává hmotnost vodní páry připadající na kilogram vlhkého vzduchu, obvykle v gramech
          na kilogram. K jejímu určení z RH potřebujeme vedle teploty i celkový tlak.
          Měrnou vlhkost a její vztah k tlaku páry vymezuje{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_prirucka_WMO_c_8_f7933a04">příručka Světové meteorologické organizace (WMO), svazek I, příloha 4.A</SourceLink>.
          Vztah relativní vlhkosti, tlaku a poměru hmotnosti vody a suchého vzduchu popisuje také{" "}
          <SourceLink id="2021_NIST_Humidity_Calibration">metodika NIST, oddíl 3</SourceLink>.
          Tyto převody umožňují sledovat změny obsahu vody i tehdy, když se současně mění teplota a s ní relativní vlhkost.
          Rozdíl mezi množstvím páry a relativní vlhkostí využívá mechanismus{" "}
          <a href="/mechanismy/vodni-para-jako-zpetna-vazba/#nasyceni">vlhkostní zpětné vazby</a>.
          Ukazuje, proč může při oteplování páry přibývat a procentní údaj přitom klesat.
        </p>
        <p>
          Dlouhodobé záznamy z mnoha stanic pak umožňují porovnávat vlhkost mezi oblastmi a obdobími.{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">Willettová a spoluautoři v metodice souboru
          HadISDH z roku 2014</SourceLink> popsali zpracování jednotlivých hlášení teploty a rosného
          bodu na několik vlhkostních veličin. Nejprve provedli převody pro jednotlivá hlášení
          a potom počítali měsíční a prostorové průměry. Toto pořadí zachovává vazbu mezi vlhkostí
          a teplotou ve stejném okamžiku. Protože převod není lineární, převést průměrné vstupy
          by obecně dalo jiný výsledek než zprůměrovat jednotlivě převedená měření.
          Na jejich klimatické využití navazuje článek{" "}
          <a href="/pozorovani/narust-vlhkosti/#prizemni-mereni">Vlhkost atmosféry</a>.
        </p>
        <p>
          <a href="/metody/radiosondaz/">Radiosondy</a> nesou vlhkoměry do výšky a doplňují
          staniční měření o svislé rozložení vlhkosti. Referenční síť měření ve volné atmosféře
          GRUAN používá podrobně popsané zpracování, které u sondy RS92 zahrnuje opravy slunečního
          ohřevu a opožděné reakce čidla. Postup zveřejnili{" "}
          <SourceLink id="DOI_10_5194_amt_7_4463_2014">Dirksen a spoluautoři</SourceLink>.
          Měření z různých výšek tak společně zachycují stav atmosféry nad stanicí.
        </p>
        <p>
          Další metody sledují celkovou vodní páru ve sloupci atmosféry, tedy její součet přes
          jednotlivé výšky. Patří k nim{" "}
          <a href="/metody/pozemni-mereni-vodni-pary-pomoci-gnss/">pozemní měření signálů
          globálních navigačních družicových systémů, GNSS</a>,
          {" "}a <a href="/metody/pasivni-mikrovlnna-radiometrie/">mikrovlnná radiometrie</a>.
          Jejich výsledky doplňují místní údaje vlhkoměrů. Při společném vyhodnocení proto
          rozlišujeme údaj z jedné výšky a obsah páry v celém sloupci{" "}
          <SourceLink id="DOI_10_1002_2018ea000363">(Mears a kol. 2018, metody</SourceLink>,{" "}
          <SourceLink id="DOI_10_1029_92jd01517">Bevis a kol. 1992, GPS meteorologie)</SourceLink>.
        </p>

        <h3>Vývoj elektrického měření</h3>
        <p>
          Mechanické vlhkoměry využívaly změnu délky vlasu nebo jiného materiálu při vlhnutí.{" "}
          <SourceLink id="1938_Dunmore_Hygrometer">Francis Dunmore v práci z roku 1938</SourceLink>
          {" "}popsal elektrický vlhkoměr s vrstvou obsahující sůl na skleněné trubici.
          Voda přijatá vrstvou měnila její elektrický odpor. Dva vodiče ji spojovaly s obvodem,
          který převáděl změnu odporu na frekvenci rádiově přenášeného signálu. Vlhkost tak bylo
          možné zaznamenávat během letu meteorologického balonu.
        </p>
        <p>
          Při popsaném letu elektrický přístroj zachytil výrazné změny vlhkosti, na které vlasový
          vlhkoměr reagoval slabě a přibližně o dvě minuty později. Balon za tu dobu vystoupal
          asi o 670 metrů. Rychlejší odezva umožnila podrobněji rozlišit vlhkost v jednotlivých
          výškách. Dunmoreovo čidlo měřilo odpor, zatímco zde popsané polymerní čidlo měří kapacitu.
          Obě provedení poskytují elektrický signál vhodný pro automatický a vzdálený záznam{" "}
          <SourceLink id="1938_Dunmore_Hygrometer">(Dunmore 1938, letové porovnání)</SourceLink>.
        </p>

        <h3>Další způsoby měření vlhkosti</h3>
        <h4>Psychrometr</h4>
        <p>
          Psychrometr zjišťuje vlhkost z ochlazování mokrého povrchu. Má dva teploměry, kolem
          kterých proudí vzduch. Jeden měří teplotu vzduchu, druhý je obalený navlhčeným knotem.
          Voda se z knotu odpařuje a odebírá teplo, takže mokrý teploměr se ochladí.
          Při stejné teplotě a proudění je v sušším vzduchu odpařování intenzivnější a rozdíl
          teplot větší. Za ustálených podmínek tento rozdíl umožňuje určit vlhkost{" "}
          <SourceLink id="2013_NPL_Humidity">(NPL 2013, oddíl 3.1)</SourceLink>.
        </p>
        <p>
          Při odpařování je u mokrého povrchu pára nasycená, zatímco v okolním vzduchu je její tlak nižší.
          Výpočet vychází z tlaku nasycené páry při teplotě mokrého povrchu a odečítá tento rozdíl.
          Jeho velikost určuje z ochlazení teploměru, celkového tlaku vzduchu a vztahu pro dané
          provedení psychrometru. Výsledkem je tlak páry v okolním vzduchu{" "}
          <SourceLink id="DOI_10_1175_jtech_d_12_00232_1">(Ingleby a kol. 2013, rovnice 3)</SourceLink>:
        </p>
        <Equation tex={[
          String.raw`e \approx e_s(T_w)`,
          String.raw`- A p(T-T_w)`,
        ]} />
        <p>
          <em>T</em> je teplota suchého teploměru a <InlineMath tex={String.raw`T_w`} /> teplota
          mokrého teploměru, obě ve °C. Jejich rozdíl vyjadřuje ochlazení odpařováním.
        </p>
        <p>
          <em>p</em> je celkový tlak vzduchu v hPa
          a <InlineMath tex={String.raw`e_s(T_w)`} /> tlak nasycené páry při teplotě mokrého povrchu,
          také v hPa. Výsledný dílčí tlak páry <em>e</em> proto také vychází v hPa.
        </p>
        <p>
          Součinitel <em>A</em> odpovídá konstrukci, větrání a stavu povrchu.
          Má jednotku K⁻¹. Kelvin, značka K, je zde jednotkou teplotního rozdílu a rozdíl
          jednoho kelvinu je stejně velký jako rozdíl jednoho stupně Celsia.
          Při násobení se jednotky teplotního rozdílu vykrátí a celý odečítaný člen vychází v hPa.
        </p>
        <p>
          Z vypočteného tlaku páry získáme RH úvodním vztahem: vydělíme jej tlakem při nasycení
          za teploty suchého teploměru a vynásobíme stem.{" "}
          <SourceLink id="DOI_10_1175_jtech_d_12_00232_1">Ingleby a spoluautoři, rovnice 3
          a tabulka 3</SourceLink>, dokládají použití vztahu a hodnoty součinitele pro různá
          provedení. Za mrazu volíme vztah podle toho, zda je knot mokrý, nebo pokrytý ledem.
        </p>

        <h4>Chlazené zrcátko</h4>
        <p>
          Vlhkoměr s chlazeným zrcátkem určuje přímo teplotu, při které se tvoří rosa.
          Přístroj zrcátko ochlazuje a pomocí světla sleduje vznik kapiček na jeho povrchu.
          Jejich objevení změní odraz světla. Regulace podle tohoto signálu nastavuje teplotu tak,
          aby se udržovala tenká rovnovážná vrstva rosy. Teploměr zrcátka pak udává rosný bod.
          Tento princip popisuje <SourceLink id="2013_NPL_Humidity">NPL v oddílu 3.1</SourceLink>.
        </p>
        <p>
          Rosnému bodu odpovídá určitý tlak nasycené páry. Tím získáme tlak páry v měřeném vzduchu
          a společně s teplotou vzduchu z něj vypočteme RH. Pod nulou se může na zrcátku vytvořit
          kapalná voda i led{" "}
          <SourceLink id="2013_NPL_Humidity">(NPL 2013, kapitola 12, heslo Dew point)</SourceLink>.{" "}
          Nad ledem nastává rovnováha při jiném tlaku páry než nad vodou
          stejné teploty. Teplotu rovnováhy s ledem označujeme jako <strong>bod ojínění</strong>{" "}
          a při převodu používáme vztah pro nasycení nad ledem{" "}
          <SourceLink id="2021_NIST_Humidity_Calibration">(Meyer a kol. 2021, oddíl 3)</SourceLink>.
        </p>

        <h4>Vyhřívaná kapacitní sonda</h4>
        <p>
          Některé kapacitní sondy se mírně zahřívají, aby na čidle nekondenzovala voda.
          Takové provedení HMT337 popisuje{" "}
          <SourceLink id="2013_Vaisala_HMT330">příručka Vaisala HMT330, verze K, strany 25 a 46</SourceLink>.
          Ohřev snižuje relativní vlhkost u čidla podle stejného vztahu, který jsme vysvětlili
          v úvodu. Přístroj proto nejprve určí tlak páry z RH a teploty zahřátého čidla.
          Potom jej porovná s tlakem při nasycení za teploty okolního vzduchu, měřené samostatným
          teploměrem. Výsledkem je RH okolí. Převod předpokládá, že ohřev změnil teplotu vzduchu
          u čidla bez přidání či odebrání vodní páry.
        </p>

        <h2 id="nejistoty">Nejistoty a ověření</h2>
        <p>
          Výsledek ovlivňují teplota u čidla, jeho čistota, rychlost odezvy a stálost kalibrace.
          Pomalá odezva tlumí krátké výkyvy, posun kalibrace ovlivní i dlouhodobý průměr.
          Terénní porovnání v Camborne ukázalo u zkoušeného psychrometru průměrně asi o jeden
          procentní bod nižší RH než u reference s chlazeným zrcátkem. U kapacitních čidel se
          projevily rozdíly mezi kusy i postupný posun k vyšším hodnotám.{" "}
          <SourceLink id="DOI_10_1175_jtech_d_12_00232_1">Výsledky Inglebyho a spoluautorů</SourceLink>
          {" "}se vztahují k testovaným přístrojům a podmínkám.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Podmínky u čidla</h3>
          <p>
            Teplota ovlivňuje RH i odezvu citlivé vrstvy. Porucha ventilace proto může změnit
            současně údaj vlhkoměru i sousedního teploměru. USCRN má v sestavě jediný vlhkoměr,
            zatímco <a href="/metody/odporova-termometrie-a-termistory/">teplotu</a> měří třemi
            čidly. Tuto odlišnost popisuje <SourceLink id="2026_USCRN_Measurements">dokumentace sítě</SourceLink>.
            Znečištění polymeru může snížit jeho citlivost. Vysoká vlhkost nebo orosení bývají
            u některých čidel spojeny s dlouhodobým posunem údaje{" "}
            <SourceLink id="WEB_World_Meteorological_Organiz_prirucka_WMO_c_8_f7933a04">(WMO 2024, příručka č. 8, svazek I, oddíly 4.2.4 a 4.2.5)</SourceLink>.{" "}
            U psychrometru znečištěný knot přivádí méně vody, teploměr se méně ochlazuje a RH vychází
            příliš vysoká. U zrcátka mohou nesprávný údaj způsobit usazeniny prachu a mořské soli{" "}
            <SourceLink id="DOI_10_1175_jtech_d_12_00232_1">(Ingleby a kol. 2013, oddíly 2b, 2c a 4)</SourceLink>.
          </p>
          <h3>Kalibrace a stálost odezvy</h3>
          <p>
            Kalibrační reference přispívá svou nejistotou k výsledku. Podle{" "}
            <SourceLink id="2021_NIST_Humidity_Calibration">metodiky NIST, oddílu 10</SourceLink>, se proto
            čidlo v komoře umisťuje blízko referenčního teploměru, přívody se při vysoké vlhkosti ohřívají
            a odečítá se až po ustálení. Údaj může záviset i na tom, zda bylo čidlo předtím ve vlhčím,
            nebo sušším vzduchu. Tato závislost se nazývá hystereze{" "}
            <SourceLink id="WEB_World_Meteorological_Organiz_prirucka_WMO_c_8_f7933a04">(WMO 2024, příručka č. 8, svazek I, oddíl 4.2.5)</SourceLink>.{" "}
            Odhalit ji může průchod od suchých podmínek k vlhkým a zpět.
            Další měření po nastavení převodu ověřují jeho použitelnost mimo body použité k nastavení.
          </p>
          <p>
            <SourceLink id="2026_USCRN_Instruments">USCRN uvádí každoroční kalibraci nebo ověření
            přístrojů</SourceLink> a průběžný dohled nad daty. Porovnání před údržbou a po ní
            pomáhá odhalit změnu odezvy. <SourceLink id="2013_NPL_Humidity">NPL</SourceLink> spojuje
            opakovanou kalibraci s posouzením podmínek provozu.
          </p>
          <h3>Terénní porovnání</h3>
          <p>
            <SourceLink id="DOI_10_1175_jtech_d_12_00232_1">Ingleby a spoluautoři</SourceLink>
            {" "}porovnávali v Camborne v roce 2008 psychrometry a kapacitní čidla HygroClip
            se dvěma přístroji Thygan s chlazeným zrcátkem. Zkouška sledovala chování po laboratorním
            nastavení. Reference měřila rosný bod jiným principem, převod na RH však používal
            společnou teplotu vzduchu. Porovnání tedy poskytlo další měření vlhkosti, ale sdílelo
            jeden vstup a zahrnovalo i vlastní chyby zrcátek.
          </p>
          <h3>Rozlišení, přesnost a rychlost</h3>
          <p>
            <SourceLink id="2013_Vaisala_HMT330">Příručka HMT330, verze K, strana 169</SourceLink>,
            uvádí pro senzory HUMICAP 180 rozsah 0–100 % RH. Při 15–25 °C udává přesnost
            ±1 procentní bod do 90 % RH a ±1,7 bodu nad touto hodnotou. Jde o specifikaci
            uvedeného provedení za těchto podmínek. U HUMICAP 180 a 180C trvá v klidném vzduchu
            dosažení 90 % změny osm sekund s mřížkou a čtyřicet sekund se slinutým filtrem.
            V chladu se odezva zpomaluje. Rychlé výkyvy tlumí čidlo i následné průměrování.
          </p>
          <p>
            Rozlišení veřejných údajů USCRN je jeden procentní bod. Plyne z toho, že{" "}
            <SourceLink id="2025_USCRN_Blue_Hill_Subhourly">soubor pětiminutových dat</SourceLink> uvádí
            vlhkost jen v celých procentech. Popisuje jemnost zápisu, nikoli celkovou nejistotu měření. Datový soubor neobsahuje úplné vyčíslení vlivů
            konkrétní sondy, takže z něj interval nejistoty jednotlivé hodiny neurčíme.
            Průměrování může omezit rychlé kolísání, trvalý posun kalibrace však zachová.
            Rozptyl naměřených hodnot navíc obsahuje skutečné změny vlhkosti{" "}
            <SourceLink id="2017_USCRN_Subhourly_Readme">(NOAA 2017, USCRN, formát pětiminutových dat)</SourceLink>.
          </p>
          <h3>Dlouhodobé záznamy</h3>
          <p>
            Výměny čidel, krytů nebo místa a času pozorování mohou narušit srovnatelnost měření.{" "}
            <a href="/metody/kontrola-kvality-a-homogenizace/">Kontrola kvality a homogenizace</a>
            {" "}takové změny hledá a posuzuje. <SourceLink id="DOI_10_5194_cp_10_1983_2014">HadISDH</SourceLink>
            {" "}odděluje nejistoty měření, zpracování a neúplného pokrytí. Shoda produktů se společnými
            stanicemi kontroluje především rozdíly zpracování, protože chyby původních přístrojů mohou sdílet.
          </p>
        </details>

        <h2 id="priklad">Příklad: hodinový průměr na Blue Hill</h2>
        <h3>Hodinová vlhkost na Blue Hill</h3>
        <p>
          Na stanici <strong>MA Blue Hill 0 W</strong> se dne <strong>1. ledna 2025</strong> mezi
          půlnocí a jednou hodinou místního standardního času pohybovaly zveřejněné pětiminutové
          průměry relativní vlhkosti od 80 do 87 %. Z těchto dvanácti údajů vypočítáme vlhkost
          za celou hodinu. Jde o stejné místo a období jako v článku
          o <a href="/metody/odporova-termometrie-a-termistory/">odporové termometrii</a>.
        </p>
        <p>
          Vstupy pocházejí z <SourceLink id="2025_USCRN_Blue_Hill_Subhourly">veřejného pětiminutového
          souboru USCRN za rok 2025</SourceLink>. Zveřejňuje jej americké Národní centrum pro
          informace o životním prostředí, NCEI, při úřadu pro oceán a atmosféru NOAA.
          Pracujeme s podobou dat převzatou 4. října 2026. Veřejné údaje už prošly kalibrací
          a průměrováním. Jednotlivé elektrické odečty a kalibrační koeficienty soubor neobsahuje,
          náš výpočet proto začíná u zveřejněných pětiminutových hodnot.
        </p>
        <p>
          Čas na řádku označuje konec intervalu. Údaj 00:05 tedy popisuje období 00:00–00:05.
          Vedle RH je příznak kvality, který označuje výsledek automatické kontroly dat.
          Všech dvanáct vybraných hodnot má příznak 0, tedy údaj bez označené chyby,
          a žádná nechybí. Význam sloupců stanovuje{" "}
          <SourceLink id="2017_USCRN_Subhourly_Readme">popis formátu subhourly01</SourceLink>.
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap" role="region" aria-label="Vlhkost na Blue Hill po pěti minutách" tabIndex={0}>
            <table>
              <thead><tr><th scope="col">Konec intervalu</th><th scope="col">RH (%)</th><th scope="col">Příznak kvality</th></tr></thead>
              <tbody>
                {example.rows.map((row) => (
                  <tr key={row.endLST}>
                    <th scope="row">{row.endLST.slice(0, 2)}:{row.endLST.slice(2)}</th>
                    <td>{row.relativeHumidityPercent}</td><td>{row.qualityFlag}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption>
          Dvanáct původních pětiminutových průměrů ze stanice Blue Hill, 1. ledna 2025.
          Časy jsou místní standardní, UTC − 5 hodin. Tabulka zobrazuje vybrané sloupce.{" "}
          <FigureSource>
            Zdroj: <SourceLink id="2025_USCRN_Blue_Hill_Subhourly">veřejná data NOAA/NCEI</SourceLink>.
          </FigureSource>
        </figcaption>
        </figure>
        <p>
          Každá hodnota zastupuje stejně dlouhých pět minut, takže všechny dostanou v průměru
          stejnou váhu. Jejich součet je 1 016. Vydělením počtem intervalů získáme:
        </p>
        <Equation tex={[
          String.raw`\text{Průměrná RH} = \frac{1\,016}{12}`,
          String.raw`= 84{,}666\ldots\,\%`,
        ]} />
        <p>
          Po zaokrouhlení na celá procenta vychází <strong>85 %</strong>.{" "}
          <SourceLink id="2025_USCRN_Blue_Hill_Hourly">Hodinový soubor NOAA</SourceLink> uvádí
          pro interval končící v 01:00 právě 85 %, rovněž s příznakem kvality 0.
          Z dvanácti kratších intervalů jsme tak získali stejný hodinový údaj, jaký zveřejňuje síť.
          Shoda ověřuje výběr a zprůměrování dat, oba soubory přitom pocházejí ze stejného vlhkoměru.
          Desetinná místa výpočtu vznikla dělením údajů zaokrouhlených na celá procenta.
        </p>
        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>
            Soubory umožňují zopakovat výpočet hodinového průměru relativní vlhkosti a porovnat jej s hodnotou NOAA.
          </p>
          <p>
            Stáhněte následující čtyři soubory do jedné složky. Skript vyžaduje Node.js 22 nebo novější
            a spustí se příkazem <code>node reproduce.mjs</code>. Nepotřebuje další knihovny ani síťové
            připojení. Vypíše počet hodnot, součet, průměr, zaokrouhlený výsledek a porovnání s NOAA.
          </p>
          <FileList
            files={[
              { href: `${dataPath}/blue-hill-five-minute.txt`, label: "Původních 12 řádků pětiminutových dat" },
              { href: `${dataPath}/blue-hill-hourly.txt`, label: "Původní řádek hodinových dat" },
              { href: `${dataPath}/example.json`, label: "Výběr dat, verze a kontrolní součty" },
              { href: `${dataPath}/reproduce.mjs`, label: "Výpočet a kontrola vstupů" },
            ]}
          />
          <p>
            Stanice má identifikační číslo 94785. Vybraná hodina odpovídá 05:00–06:00 světového času UTC.
            V pětiminutovém souboru je RH_AVG ve sloupci 16 a příznak kvality ve sloupci 17,
            v hodinovém souboru je RH_HR_AVG ve sloupci 27 a příznak ve sloupci 28.
            Hodnota −9999 označuje chybějící RH.
          </p>
          <p>
            Zachováváme všechny původní sloupce. Soubor pětiminutových dat má formát 05, hodinový formát
            03. Údaj CRX_VN 2.623 na vybraných řádcích označuje verzi programu záznamníku, nikoli verzi
            celého archivu. Kontrolní součty SHA-256 určují přesný obsah výřezů i původních ročních
            souborů. Pokud se soubor změní, skript skončí chybou.
          </p>
          <p>
            Roční soubor neuvádí sériové číslo, zapojení vyhřívání ani kalibrační list konkrétní sondy.
            Podrobnosti uspořádání pro tuto hodinu proto nelze určit jen podle názvu typu HMT337.
          </p>
          <p>
            Skript lze spustit i nad staženými ročními soubory, jejichž cesty předáte jako dva argumenty.
            Hlídá úplnost hodiny, časy v UTC i místním čase, verzi, rozsah RH a příznaky kvality.
            Chybějící nebo označený údaj nepřepočítává na nulu a odmítne i duplicitní interval.
            Jde o kontrolu této úplné hodiny, nikoli o náhradu všech pravidel NOAA pro neúplná data.
            Veřejné údaje přebíráme s uvedením původu podle{" "}
            <SourceLink id="WEB_NOAA_Using_Content_FAQ">podmínek NOAA</SourceLink>.
          </p>
        </details>

        <h3>Ilustrace vlivu teploty</h3>
        <p>
          Vliv ohřátí na relativní vlhkost ukazuje samostatný ilustrační příklad
          z <SourceLink id="2013_NPL_Humidity">příručky NPL, oddílu 3.2</SourceLink>.
          Vzduch s RH 50 % při 20 °C má po ohřátí na 21 °C za stálého tlaku a bez změny obsahu páry
          RH přibližně 47 %. Obsah vody zůstal stejný, ale zvýšil se tlak při nasycení, s nímž
          skutečný tlak páry porovnáváme. Proto procentní údaj klesl. Při sledování změn množství
          vodní páry tedy potřebujeme vedle RH znát i teplotu.
        </p>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Vlhkoměr využívá fyzikální změnu vyvolanou vodní párou, například změnu
            kapacity čidla nebo vznik kondenzace na ochlazovaném povrchu. Kalibrace ji
            propojí s vlhkostí vzduchu. Spolu s teplotou a tlakem lze určit také
            množství páry v místě měření.
          </p>
          <p>
            Hygrometrie umožňuje měřit relativní vlhkost a rosný bod a od nich odvozovat
            obsah vodní páry. Běžná kapacitní čidla, například řada HMT330, pokrývají
            relativní vlhkost 0–100 %. Měření na stanicích a radiosondách zachycují
            rozdíly mezi oblastmi i výškami a denní, sezonní i dlouhodobé změny
            vlhkosti{" "}
            <SourceLink id="2013_NPL_Humidity">(NPL 2013, měření vlhkosti</SourceLink>,{" "}
            <SourceLink id="2013_Vaisala_HMT330">Vaisala 2013, HMT330)</SourceLink>.
          </p>
        </div>
        

        <h2 id="zdroje">Zdroje a data</h2>
        <p>
          Principy a převody dokládá <SourceLink id="2013_NPL_Humidity">příručka NPL</SourceLink>,
          kalibrační postup <SourceLink id="2021_NIST_Humidity_Calibration">metodika NIST</SourceLink>{" "}
          a konstrukci i parametry sondy <SourceLink id="2013_Vaisala_HMT330">příručka Vaisala HMT330, verze K</SourceLink>.
          V záznamech zdrojů jsou přímé odkazy na úplná PDF. Čísla stran u příručky Vaisala označují tištěné
          stránky, například strana 169 je stranou 171 v PDF.
        </p>
        <p>
          Plné texty, odkazy a oba roční soubory NOAA byly znovu ověřeny 5. listopadu 2026.
          Vstupy příkladu zůstávají v podobě převzaté 4. října 2026.
        </p>
      </div>
    </article>
  );
}
