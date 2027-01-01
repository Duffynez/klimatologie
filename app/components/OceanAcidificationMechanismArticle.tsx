import ArticleFigure from "@/app/components/ArticleFigure";
import { Equation } from "./Equation";
import { HypothesisDiagram, type MechanismHypothesis } from "./HypothesisDiagram";
import { HypothesisStory } from "./HypothesisStory";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { InteractiveAid } from "./InteractiveAid";
import { OceanPhAid } from "./OceanPhAid";
import { SourceLink } from "./SourceLink";
import styles from "./OceanAcidificationMechanismArticle.module.css";

const media = "/media/okyselovani-oceanu-mechanismus";
const hypotheses: readonly MechanismHypothesis[] = [{
  id: "prisun-co2", name: "Příjem CO₂ z atmosféry",
  prediction: "Ve vodě, nad níž je ve vzduchu více CO₂, klesne pH a ubude uhličitanových iontů. Z růstu CO₂ ve vzduchu lze odhadnout i rychlost poklesu pH.",
  test: "V laboratoři porovnáme chemický výpočet s měřením plynu nad vodou. U Havaje porovnáme očekávaný pokles pH s odběry. V globálních mapách oddělíme vliv CO₂ od dalších změn vody.",
  observation: "Výpočet vystihl laboratorní měření v ověřeném rozsahu. U Havaje pH klesalo podobně rychle, jak předpovídal růst CO₂. V globálním průměru měl příjem CO₂ největší vliv.",
  verdict: "Hlavní příčina dlouhodobého poklesu pH",
  explanation: "Platí pro povrchový oceán jako celek. Místní tempo závisí také na teplotě vody, proudění a životě v moři.",
  state: "supported",
}];
const tests = [
  { title: "1. Rovnováha v laboratoři", prediction: "Ze složení vody lze určit, kolik CO₂ obsahuje plyn, který je s ní v rovnováze.", test: "Vědci změřili složení vody i plynu nad ní. Z rozboru vody pak vypočítali hodnotu, kterou mají naměřit v plynu.", result: "Při nižším obsahu CO₂ v plynu se výpočet od měření v průměru lišil o 0,07 %. Při vyšším obsahu činila odchylka 3,35 %." },
  { title: "2. Dlouhé měření u Havaje", prediction: "Podle růstu CO₂ ve vzduchu by pH povrchové vody mělo klesat asi o 0,016 jednotky za desetiletí.", test: "S předpovědí porovnáme pH vypočtené ze složení vody a pH změřené pomocí barviva.", result: "Z rozborů vody vyšel pokles o 0,019 jednotky za desetiletí. Optické měření za dvě kratší období ukázalo pokles o 0,014." },
  { title: "3. Rozbor globálních příčin", prediction: "Pokud pH klesá hlavně kvůli příjmu CO₂ ze vzduchu, měl by tento příjem změnit pH více než samotné oteplování vody.", test: "Z měsíčních map vědci odhadli, jak změnu kyselosti ovlivnily přísun CO₂, teplota a další změny ve vodě.", result: "V letech 1982–2021 měl největší vliv příjem CO₂ ze vzduchu. Oteplování pokles pH zesilovalo, úbytek uhlíku z jiných příčin jej tlumil." },
];

export function OceanAcidificationMechanismArticle() {
  return <article className="article-layout"><div className="article-prose">
    <h2 id="co-vysvetlujeme">Jak se změnila voda u hladiny</h2>
    <p className="article-prose__intro">
      Mezi lety 1982 a 2021 kleslo průměrné pH povrchové mořské vody přibližně o 0,06 jednotky.
      Tento odhad vychází z <a href="/pozorovani/acidifikace-oceanu/#globalni-povrch">map sestavených z oceánských měření</a>, které pokrývají 96 % povrchu oceánu bez trvalého ledu.
      Nižší pH znamená, že ve vodě přibylo vodíkových iontů, částic s kladným elektrickým nábojem. Voda se tak okyseluje, i když dál zůstává mírně zásaditá{" "}
      <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, tab. 1 a obr. 2)</SourceLink>.
    </p>
    <p>
      Na jednom místě se pH mění i během roku. Záleží na tom, jak je voda teplá, co k hladině přinášejí proudy a kolik uhlíku z vody odeberou řasy při fotosyntéze{" "}
      <SourceLink id="DOI_10_1073_pnas_0906044106">(Dore a kol. 2009, obr. 3)</SourceLink>.{" "}
      Vedle těchto místních změn působí na celý povrch oceánu rostoucí množství oxidu uhličitého (CO₂) v atmosféře
      (<SourceLink id="DOI_10_1073_pnas_0906044106">Dore a kol. 2009, s. 12235</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC 2021, oddíl 5.3.2.2</SourceLink>).{" "}
      Jak velkou část dlouhodobého poklesu pH můžeme vysvětlit tím, že se tento plyn rozpouští v moři?
    </p>

    <h2 id="hypotezy">Jedno vysvětlení a tři zkoušky</h2>
    <HypothesisDiagram label="Vysvětlení" hypotheses={hypotheses} captionId="ocean-acidification-hypotheses-caption"
      context={<p>Představme si dva vzorky téže mořské vody při stejné teplotě. Nad jedním z nich zvýšíme množství CO₂ ve vzduchu a u obou necháme vodu a vzduch dosáhnout rovnováhy. Rozdíl v konečném pH pak připadá na přidaný CO₂.</p>}
      caption={<>V otevřeném oceánu se voda pohybuje a její teplota se mění. Třetí zkouška proto sleduje, jak velký je účinek přísunu CO₂ vedle těchto dalších vlivů.</>} />

    <h2 id="pribehy">Jak se přísun CO₂ projeví ve vodě</h2>
    <HypothesisStory id="prisun-co2" label="Vysvětlení" title="Příjem CO₂ z atmosféry">
      <p>
        Roger Revelle a Hans Suess se v roce 1957 ptali, kolik CO₂ ze spalování paliv může přijmout oceán.
        V mořské vodě je už rozpuštěno obrovské množství uhlíku. Pro příjem dalšího CO₂ podle nich záleží na tom, kolik uhlíku ve vodě zůstane v podobě rozpuštěného plynu. Právě v této podobě může uhlík přes hladinu opět uniknout do vzduchu{" "}
        <SourceLink id="DOI_10_1111_j_2153_3490_1957_tb01849_x">(Revelle a Suess 1957, s. 24–26)</SourceLink>.
      </p>

      <h4 id="vymena">Kdy přechází více CO₂ do vody než zpět do vzduchu</h4>
      <p>
        Molekuly CO₂ přecházejí přes hladinu oběma směry. Když jich za stejnou dobu do vody vstoupí tolik, kolik jich z ní unikne, je voda s okolním vzduchem v rovnováze.
        Když CO₂ ve vzduchu přibude, více molekul vstupuje do vody, než se jich vrací zpět. Jak v ní rozpuštěného CO₂ přibývá, zesiluje i tok zpět do vzduchu.
        Pokud se teplota ani množství CO₂ ve vzduchu dále nemění, oba toky se postupně znovu vyrovnají. O tom, kolik uhlíku mezitím ve vodě přibude, rozhodují i jeho chemické přeměny{" "}
        <SourceLink id="DOI_10_1111_j_2153_3490_1957_tb01849_x">(Revelle a Suess 1957, s. 20 a 24–25)</SourceLink>.
      </p>

      <h4 id="chemie">Proč přibývá vodíkových iontů a ubývá uhličitanů</h4>
      <p>
        Když rozpuštěný CO₂ reaguje s vodou, vzniká hydrogenuhličitan (HCO₃⁻) a uvolňuje se vodíkový ion (H⁺).
        Hydrogenuhličitan je jednou z podob, v nichž uhlík ve vodě zůstává. V rovnici značí H₂O vodu a CO₂* rozpuštěný oxid uhličitý spolu s malým množstvím kyseliny uhličité.
        Dvojitá šipka říká, že reakce může probíhat oběma směry.
      </p>
      <Equation tex={String.raw`\mathrm{CO_2^* + H_2O \rightleftharpoons H^+ + HCO_3^-}`} label="Rozpuštěný oxid uhličitý, voda, vodíkový ion a hydrogenuhličitan" />
      <p>
        Ve vodě jsou také uhličitanové ionty (CO₃²⁻). Část uvolněných vodíkových iontů se na ně naváže, a tím vznikne další hydrogenuhličitan.
        V následující rovnici tomuto ději odpovídá směr zprava doleva.
      </p>
      <Equation tex={String.raw`\mathrm{HCO_3^- \rightleftharpoons H^+ + CO_3^{2-}}`} label="Rovnováha mezi hydrogenuhličitanem a uhličitanem" />
      <p>
        Reakce a jejich rovnováhu popisuje příručka pro měření CO₂ v mořské vodě{" "}
        <SourceLink id="WEB_NOAA_Dickson_et_al_2007_prirucka_standardnich_mericic_9661bd2a">(Dickson a kol. 2007, kap. 2, rovnice 2–9)</SourceLink>.{" "}
        Tím, že uhličitany část H⁺ navážou, tlumí změnu kyselosti. V nové rovnováze je přesto koncentrace vodíkových iontů vyšší než na začátku, a pH proto klesne.
        Zároveň ubude uhličitanových iontů, přestože rozpuštěného uhlíku celkem přibylo
        (<SourceLink id="DOI_10_1029_2023gb007765">Ma a kol. 2023, oddíl 1</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC 2021, úvod oddílu 5.3</SourceLink>).{" "}
        Ve schématu ukazují modré šipky výměnu CO₂ přes hladinu, oranžové jeho přeměny ve vodě.
        Zeleně jsou vyznačeny děje, které mění podmínky na jednotlivých místech.
      </p>
      <ArticleFigure
        className={`article-figure ${styles.explanatoryFigure}`}
        schema
        link={`${media}/mechanismus.svg`}
        linkLabel="Otevřít chemické schéma v plné velikosti"
        src={`${media}/mechanismus.svg`}
        width={1100}
        height={690}
        alt="Rostoucí CO₂ ve vzduchu podporuje jeho příjem přes hladinu. V povrchové vodě přibývá vodíkových iontů a klesá pH, zatímco část uhličitanů přechází na hydrogenuhličitany. Teplota, promíchávání a biologická činnost mění místní odezvu."
        after={<div className={styles.testPanels}>{tests.map(test => <section className={styles.testPanel} key={test.title}>
          <h4>{test.title}</h4><dl><dt>Předpověď</dt><dd>{test.prediction}</dd><dt>Zkouška</dt><dd>{test.test}</dd><dt>Výsledek</dt><dd>{test.result}</dd></dl>
        </section>)}</div>}>S přibývajícím CO₂ ve vzduchu ho víc přechází do vody. Ve vodě pak přibývá vodíkových iontů, klesá pH a ubývá uhličitanů. Šipky nevyjadřují měřená množství.
          <FigureSource>Chemie podle <SourceLink id="WEB_NOAA_Dickson_et_al_2007_prirucka_standardnich_mericic_9661bd2a">Dicksona a kol. (2007)</SourceLink>,
          rozlišení příspěvků podle <SourceLink id="DOI_10_1029_2023gb007765">Ma a kol. (2023)</SourceLink>. Vlastní kvalitativní schéma Klimatologie.eu připravené s pomocí AI, CC BY 4.0.</FigureSource>
          <FigureFiles files={[{ href: `${media}/podklady.txt`, label: "podklady" }]} />
        </ArticleFigure>

      <p>
        Jak velké tyto změny jsou, si můžete spočítat sami. Pomůcka řeší stejné rovnice pro dva vzorky téže vody, jaké popisuje úvodní myšlenkový pokus.
        Zkuste zvýšit CO₂ ve vzduchu a sledujte, které formy uhlíku ve vodě přibývá a které ubývá. Všimněte si také, že malá změna pH znamená znatelně víc vodíkových iontů.
        Proč tomu tak je, vysvětluje oddíl <a href="#velikost-zmeny">o stupnici pH</a>.
      </p>
      <p>
        Výchozí nastavení odpovídá růstu CO₂ ve vzduchu u Havaje v letech 1988–2007. Výsledkem je předpověď, kterou s odběry z oceánu porovnává <a href="#test-havaj">zkouška 2</a>.
      </p>
      <InteractiveAid
        id="pomucka-vzorek-vody"
        title="Přidejte CO₂ nad vzorek vody"
        kind="model"
        instructions={<>
          Prvním posuvníkem měníte množství CO₂ ve vzduchu nad druhým vzorkem, druhým teplotu obou vzorků. Posuvníky lze ovládat i šipkami na klávesnici.
          Tlačítko „Havaj 1988–2007“ vrátí výchozí nastavení.
        </>}
        caption={<>
          Graf ukazuje, o kolik procent se ve druhém vzorku vody liší množství čtyř látek od výchozího vzorku. Množství jednotlivých látek a pH obou vzorků uvádí tabulka.
        </>}
        method={<>
          <p>
            <strong>Výpočet.</strong> Počítáme rovnováhu mořské vody se vzduchem při stálé alkalinitě 2 303 µmol/kg a slanosti 35. Výpočet hledá pH, při kterém hydrogenuhličitany, uhličitany, boritany, hydroxidové a vodíkové ionty dají dohromady právě tuto alkalinitu.
            Rovnice podle <SourceLink id="WEB_NOAA_Dickson_et_al_2007_prirucka_standardnich_mericic_9661bd2a">Dicksona a kol. 2007, kap. 2</SourceLink>,
            konstanty kyseliny uhličité podle <SourceLink id="DOI_10_1016_s0304_4203_00_00022_0">Luekera a kol. 2000</SourceLink>.
            Číselné koeficienty jsme opsali z otevřeného programu <SourceLink id="DOI_10_5194_gmd_15_15_2022">PyCO2SYS (Humphreys a kol. 2022)</SourceLink> a 31. prosince 2026 jsme je porovnali s kapitolou 5 téže příručky. Výpočet dává její kontrolní hodnoty a od programu PyCO2SYS se pH liší nejvýše o 0,0001.
          </p>
          <p>
            <strong>Data.</strong> Alkalinita, slanost a teplota 25 °C jsou průměry odběrů na stanici ALOHA z <SourceLink id="WEB_HOT_Surface_CO2_Readme_2026">datového souboru programu HOT</SourceLink>.
            Růst CO₂ o 1,68 µatm za rok a tři sklony pH pocházejí z <SourceLink id="DOI_10_1073_pnas_0906044106">Dorea a kol. 2009, s. 12236</SourceLink>.
            Počáteční hodnotu 340 µatm jsme odhadli z ročního průměru <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">měření na Mauna Loa</SourceLink> za rok 1988 po přepočtu na vlhký vzduch. Ze studie Dorea a kol. tato hodnota nepochází.
            Při počáteční hodnotě 330 až 350 µatm a teplotě 20 až 30 °C vychází sklon 0,016 až 0,017 jednotky pH za desetiletí.
          </p>
          <p>
            <strong>Předpoklady a meze.</strong> Model předpokládá, že se voda se vzduchem vyrovná okamžitě. Nepočítá s prouděním, se změnami alkalinity a slanosti ani s životem v moři. Vynechává fosforečnany a křemičitany.
            Konstanty byly laboratorně ověřeny do 500 µatm, nad touto hranicí je výpočet méně spolehlivý.
          </p>
          <FigureSource>Vlastní pomůcka Klimatologie.eu připravená s pomocí AI, CC BY 4.0.</FigureSource>
          <FigureFiles files={[
            { href: `${media}/aloha-povrch-1988-2007.csv`, label: "odběry ALOHA" },
            { href: `${media}/vzorek-vody.mjs`, label: "spustitelný výpočet" },
            { href: `${media}/pyco2sys-kontrola.csv`, label: "kontrolní hodnoty" },
            { href: `${media}/podklady.txt`, label: "původ údajů" },
          ]} />
        </>}
      >
        <OceanPhAid />
      </InteractiveAid>

      <h4 className={styles.testHeading} id="test-laborator">Zkouška 1. Odpovídá výpočet z vody měření v plynu?</h4>
      <p>
        Známe-li teplotu a slanost vody, stačí k výpočtu rovnováhy dvě chemická měření.
        Jedním zjistíme, kolik uhlíku voda obsahuje dohromady v rozpuštěném CO₂, hydrogenuhličitanech a uhličitanech. Této veličině říkáme <strong>celkový rozpuštěný anorganický uhlík</strong>.
        Druhým měřením určíme <strong>alkalinitu</strong>, tedy schopnost vody neutralizovat přidanou kyselinu. Při <a href="/pozorovani/acidifikace-oceanu/#mereni-alkalinity">měření alkalinity</a> se ke vzorku přidává přesně odměřená kyselina. Podle změny pH se určí, kolik jí voda zneutralizovala.
        Samotné rozpuštění dalšího CO₂ zvyšuje množství uhlíku a mění poměr mezi jeho rozpuštěnými formami. Alkalinita přitom zůstává stejná{" "}
        <SourceLink id="WEB_NOAA_Dickson_et_al_2007_prirucka_standardnich_mericic_9661bd2a">(Dickson a kol. 2007, kap. 2 a postup 3b)</SourceLink>.
      </p>
      <p>
        Pokud rovnice správně popisují tyto přeměny uhlíku, mělo by se dát z rozboru vody určit i to, kolik CO₂ obsahuje plyn v rovnováze s vodou.
        Timothy Lueker, Andrew Dickson a Charles Keeling to v roce 2000 vyzkoušeli s mořskou vodou při různých teplotách a s plynnými směsmi o různém obsahu CO₂.
        Po ustavení rovnováhy obsah CO₂ v plynu přímo změřili. S tímto měřením porovnali hodnotu vypočtenou z uhlíku a alkalinity ve vodě.
        Rovnovážné konstanty, které v rovnicích určují poměr mezi formami uhlíku, převzali ze starších pokusů. Mohli tak ověřit, jak přesně s nimi výpočet předpoví nové měření{" "}
        <SourceLink id="DOI_10_1016_s0304_4203_00_00022_0">(Lueker a kol. 2000, oddíl 5 a tab. 3)</SourceLink>.
      </p>
      <p>
        Obsah CO₂ ve směsi vědci vyjádřili jeho dílčím tlakem, tedy částí celkového tlaku, která na CO₂ připadá. Po malé opravě na chování skutečného plynu se této veličině říká fugacita.
        Při fugacitě pod 500 mikroatmosfér, tedy 500 miliontin atmosféry, činila průměrná relativní odchylka výpočtu od měření 0,07 ± 0,50 %.
        Uvedené rozpětí je 95% interval spolehlivosti pro průměrnou odchylku. Zahrnuje i nulu. S některými jinými tehdy používanými konstantami se výpočet od měření lišil asi o 10 %.
        Zvolený soubor konstant tedy při tomto množství CO₂ dokázal vystihnout rovnováhu vody s plynem{" "}
        <SourceLink id="DOI_10_1016_s0304_4203_00_00022_0">(Lueker a kol. 2000, tab. 4)</SourceLink>.
      </p>

      <h4 className={styles.testHeading} id="test-havaj">Zkouška 2. Jak rychle klesalo pH u Havaje?</h4>
      <p>
        U Havaje mohli vědci postup obrátit. Znali růst CO₂ v atmosféře a ptali se, jak rychle by klesalo pH mořské vody, kdyby se s takovým vzduchem udržovala v rovnováze.
        Pro roky 1988–2007 tak John Dore a kolegové vypočítali očekávaný pokles o 0,016 ± 0,0003 jednotky pH za desetiletí.
        Na stanici ALOHA přitom téměř každý měsíc odebírali vzorky z horních 30 metrů oceánu. Mohli tedy očekávané tempo porovnat s tím, jak se voda za stejné období změnila{" "}
        <SourceLink id="DOI_10_1073_pnas_0906044106">(Dore a kol. 2009)</SourceLink>.
      </p>
      <p>
        Z naměřeného obsahu uhlíku a alkalinity vody vyšel pokles o 0,019 ± 0,002 jednotky pH za desetiletí.
        V letech 1992–1998 a 2003–2007 vědci navíc měřili pH pomocí barviva. Barvivo při různém pH mění barvu. Při <a href="/metody/spektrofotometrie/#princip">optickém měření</a> proto lze pH určit podle toho, kolik světla vzorek pohltí na dvou vybraných vlnových délkách.
        Měřili při 25 °C a výsledky přepočítali na teplotu při odběru. Z těchto měření vyšel pokles o 0,014 ± 0,002 jednotky za desetiletí{" "}
        <SourceLink id="DOI_10_1073_pnas_0906044106">(Dore a kol. 2009, s. 12236)</SourceLink>.
      </p>
      <p>
        Každý bod v grafu představuje jeden odhad. Čím dál vlevo od nuly leží, tím rychlejšímu poklesu pH odpovídá.
        Úsečka u každého bodu vyznačuje jednu standardní chybu odhadu sklonu na každou stranu, tedy statistickou nejistotu tempa za celé sledované období.
      </p>
      <ArticleFigure className={`article-figure ${styles.explanatoryFigure}`}
        schema
        link={`${media}/aloha-srovnani.svg`}
        linkLabel="Otevřít havajské srovnání v plné velikosti"
        src={`${media}/aloha-srovnani.svg`}
        width={1100}
        height={620}
        alt="Stanice ALOHA: očekávaný sklon pH −0,016 ± 0,0003 za desetiletí, výpočet z rozborů vody −0,019 ± 0,002 a samostatné optické měření −0,014 ± 0,002. Optické měření pokrývá kratší, přerušované období.">
        Změna pH za desetiletí na stanici ALOHA: očekávaná z růstu CO₂, vypočtená z rozborů vody a změřená opticky. Hodnoty jsou přepočtené z roku na desetiletí.
        <FigureSource>Hodnoty podle <SourceLink id="DOI_10_1073_pnas_0906044106">Dorea a kol. (2009, s. 12236 a obr. 1)</SourceLink>. Vlastní graf Klimatologie.eu připravený s pomocí AI, CC BY 4.0.</FigureSource>
        <FigureFiles files={[{ href: `${media}/aloha-trendy.csv`, label: "data" }, { href: `${media}/vypocty.mjs`, label: "skript" }, { href: `${media}/podklady.txt`, label: "podklady" }]} />
        </ArticleFigure>
      <p>
        Autoři ve svém porovnání nezjistili průkazný rozdíl mezi třemi odhady. Růst CO₂ ve vzduchu tak u Havaje vystihl i rychlost, jakou pH klesalo.
        Barvivo poskytlo samostatnou kontrolu, protože k odečtení pH z barvy vzorku vědci nepotřebovali znát jeho obsah uhlíku ani alkalinitu.
        Přepočet optického měření na teplotu v oceánu ovšem využívá empirické vztahy, tedy závislosti zjištěné dřívějším měřením. Také výpočet pH z uhlíku a alkalinity se opírá o konstanty určené pokusem.
        <a href="/pozorovani/acidifikace-oceanu/#aloha-povrch">Havajská pozorování</a> a <SourceLink id="WEB_hahana_soest_hawaii_edu_HOT_the_Hawaii_Ocean_Time_series_d7da8037">data programu Hawaii Ocean Time-series</SourceLink> uvádějí také období jednotlivých odběrů{" "}
        <SourceLink id="DOI_10_1073_pnas_0906044106">(Dore a kol. 2009)</SourceLink>.
      </p>

      <h4 className={styles.testHeading} id="test-globalni">Zkouška 3. Co určuje pokles pH v celém oceánu?</h4>
      <p>
        Jak dobře vystihne růst CO₂ ve vzduchu také změny jinde než u Havaje? Siv Lauvsetová a kolegové v roce 2015 odvodili pH povrchové vody z lodních měření CO₂ a z odhadů alkalinity podle teploty a slanosti.
        Ve 13 oblastech zjistili statisticky průkaznou dlouhodobou změnu. Podle délky místních záznamů hodnotili buď období 1981–2011, nebo 1991–2011. V šesti z nich pH klesalo tempem slučitelným s očekáváním podle samotného růstu CO₂ v atmosféře.
        V sedmi se tempo průkazně lišilo. K vysvětlení těchto rozdílů proto bylo třeba zjistit, co dalšího se ve vodě měnilo{" "}
        <SourceLink id="DOI_10_5194_bg_12_1285_2015">(Lauvset a kol. 2015, oddíl 3.2 a obr. 6)</SourceLink>.
      </p>
      <p id="dalsi-vlivy">
        Proud například může k hladině přinést hlubší vodu tak bohatou na rozpuštěný CO₂, že z ní plyn uniká do vzduchu. Jedna oblast tedy může CO₂ vydávat i v době, kdy ho oceán jako celek přijímá. Tak je tomu ve východním rovníkovém Pacifiku{" "}
        <SourceLink id="DOI_10_1038_19273">(Feely a kol. 1999, obr. 1)</SourceLink>.{" "}
        Také teplota působí dvěma cestami. Oteplení při stejném obsahu uhlíku mění chemickou rovnováhu a snižuje pH{" "}
        <SourceLink id="DOI_10_1073_pnas_0906044106">(Dore a kol. 2009, s. 12238)</SourceLink>.{" "}
        Zároveň klesá rozpustnost CO₂, takže voda může následně část plynu ztratit{" "}
        <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, oddíl 3.3)</SourceLink>.
      </p>
      <p>
        Do změn pH se promítá i život v moři. Při fotosyntéze odebírají řasy z vody CO₂ a pH v okolní vodě může stoupat.
        Dýcháním organismů a rozkladem organické hmoty se CO₂ do vody vrací a pH může opět klesat. Tyto sezonní výkyvy se překrývají s dlouhodobým okyselováním{" "}
        <SourceLink id="DOI_10_1073_pnas_0906044106">(Dore a kol. 2009, s. 12237 a 12239)</SourceLink>.
      </p>
      <h4 id="oddeleni-vlivu" className="article-minor-heading">Jak se jednotlivé vlivy oddělily</h4>
      <p>
        Velikost jednotlivých vlivů odhadli Danling Ma, Luke Gregor a Nicolas Gruber z <a href="/pozorovani/acidifikace-oceanu/#prostorove-zpracovani">měsíčních map povrchového oceánu</a> OceanSODA-ETHZ za roky 1982–2021.
        Mapy vycházejí z měření CO₂ a alkalinity z lodí. V místech bez odběrů se tyto veličiny odhadují podle vztahů k teplotě, slanosti a dalším vlastnostem, které známe z proměřených míst.
        Z takto doplněných údajů lze pro každé místo vypočítat pH. V průměru za celý zmapovaný oceán vyšel pokles o 0,0166 ± 0,0010 jednotky pH za desetiletí{" "}
        <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, oddíl 2.1 a tab. 1)</SourceLink>.
      </p>
      <p>
        Koncentrace uhlíku ve vodě se může změnit i bez výměny CO₂ se vzduchem. Déšť například povrchovou vodu zředí. Stejné množství uhlíku je pak rozpuštěno ve větším objemu vody.
        Autoři proto přepočítali koncentraci uhlíku a alkalinitu na společnou slanost. Mohli pak vyčíslit zvlášť účinek změn uhlíku a alkalinity, změn teploty i přibývání nebo úbytku sladké vody{" "}
        <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, oddíl 2.3)</SourceLink>.
      </p>
      <p>
        V celkové změně uhlíku se stále překrýval přísun CO₂ z atmosféry se změnami způsobenými prouděním a životem v moři. Kolik ho přibylo vlivem rostoucího CO₂ ve vzduchu, autoři odhadli z chemické rovnováhy.
        V modelu tento odhad upravili podle toho, jak rychle se voda stačí se vzduchem vyrovnávat. Když takto odhadnutý přírůstek odečetli od celkové změny uhlíku, získali takzvanou přirozenou složku.
        Patří k ní změny způsobené prouděním, rozpustností plynu i činností organismů. Také tato složka může reagovat na oteplování způsobené člověkem{" "}
        <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, oddíl 2.3)</SourceLink>.
      </p>
      <p>
        V globálním průměru zvýšil koncentraci vodíkových iontů nejvíc přísun CO₂ z atmosféry. Samotné oteplování vody vysvětlovalo přibližně 15 % celkového růstu koncentrace vodíkových iontů.
        Přirozené složky uhlíku však u hladiny ubylo, což působilo opačným směrem a z velké části účinek oteplování vyrovnalo.
        Celkový pokles pH se tak blížil poklesu očekávanému ze samotného přísunu CO₂{" "}
        <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, obr. 3 a oddíl 3.3)</SourceLink>.
      </p>
    </HypothesisStory>

    <h2 id="mechanismus">Co se mění spolu s kyselostí vody</h2>
    <p>
      U Havaje klesalo pH tempem předpovězeným z růstu CO₂ ve vzduchu. Příjem CO₂ vysvětluje hlavní část dlouhodobé změny také v globálním rozboru, který počítá i s oteplováním vody a dalšími vlivy. Oba výsledky odpovídají hodnocení Mezivládního panelu pro změnu klimatu (IPCC){" "}
      <SourceLink id="DOI_10_1017_9781009157896_007">(IPCC 2021, oddíl 5.3.2.2)</SourceLink>.
    </p>
    <h3 id="velikost-zmeny">Co znamená pokles o desetinu jednotky pH</h3>
    <p>
      Stupnice pH je logaritmická. Pokles o jednu jednotku odpovídá desetinásobnému růstu koncentrace vodíkových iontů. Stejný vztah platí i pro menší změnu.
      Od počátečního pH odečteme konečné pH a na tento rozdíl umocníme desítku. Vyjde nám poměr konečné a počáteční koncentrace. Koncentraci v rovnici označuje písmeno <i>c</i>.
    </p>
    <Equation tex={String.raw`\frac{c_{\text{H, konec}}}{c_{\text{H, začátek}}}=10^{\mathrm{pH}_{\text{začátek}}-\mathrm{pH}_{\text{konec}}}`} label="Přepočet rozdílu pH na poměr koncentrací vodíkových iontů" />
    <p>
      Například pokles z 8,2 na 8,1 dává rozdíl 0,1. Deset na mocninu 0,1 je přibližně 1,26, takže koncentrace vodíkových iontů po takovém poklesu vzroste asi o 26 %.
      Obě hodnoty pH přitom musí být na stejné stupnici. U mořské vody se používá několik stupnic podle toho, které vodíkové ionty se do koncentrace započítávají.
      Jak při porovnání vzorků zohlednit i teplotu, vysvětluje <a href="/pozorovani/acidifikace-oceanu/#stupnice-a-teplota">pozorování o stupnicích pH a teplotě vody</a>
      <SourceLink id="WEB_NOAA_Dickson_et_al_2007_prirucka_standardnich_mericic_9661bd2a">(Dickson a kol. 2007, kap. 2, oddíl 4.4)</SourceLink>.
    </p>

    <h3>Proč zbývá méně uhličitanů pro tvorbu schránek</h3>
    <p>
      Pokles pH provází úbytek uhličitanových iontů, protože část z nich navázala vodíkový ion a změnila se na hydrogenuhličitan.
      Méně uhličitanových iontů je tak k dispozici pro vznik aragonitu, jedné z forem uhličitanu vápenatého, z níž některé mořské organismy tvoří schránky.
      Tento posun chemické rovnováhy zachycují vedle pH také <a href="/pozorovani/acidifikace-oceanu/">údaje o nasycení vody aragonitem</a>
      (<SourceLink id="DOI_10_1029_2023gb007765">Ma a kol. 2023, oddíl 1 a obr. 2</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC 2021, oddíl 5.3.2.2</SourceLink>).
    </p>

    <h2 id="nejistoty">Jak přesně známe tempo a příčiny poklesu</h2>
    <p>
      Tempo poklesu pH známe nejlépe tam, kde se vzorky odebírají po celý rok a po mnoho let. Jinde musí mapy doplnit měsíce či celé oblasti bez měření.
      Další nejistota vzniká při rozdělování příčin. Čím pomaleji se voda vyrovnává se vzduchem, tím méně uhlíku můžeme za dané období připsat růstu atmosférického CO₂{" "}
      <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, oddíly 2.2–2.3)</SourceLink>.
    </p>
    <details className="article-details"><summary>Podrobný rozbor nejistot</summary>
      <p>
        Přesnost chemického výpočtu závisí i na rozsahu, v němž byly rovnice vyzkoušeny. Nad hranicí 500 mikroatmosfér v pokusu Luekera a kolegů vzrostla průměrná relativní odchylka na 3,35 ± 1,22 %.
        Rozpětí je opět 95% interval spolehlivosti průměrné odchylky. Havajské úsečky naproti tomu vyjadřují jednu standardní chybu tempa poklesu pH a globální odhad zahrnuje i nejistotu vstupních dat
        (<SourceLink id="DOI_10_1016_s0304_4203_00_00022_0">Lueker a kol. 2000, tab. 4</SourceLink>, <SourceLink id="DOI_10_1073_pnas_0906044106">Dore a kol. 2009</SourceLink>, <SourceLink id="DOI_10_1029_2023gb007765">Ma a kol. 2023, oddíl 2.2</SourceLink>).
      </p>
      <p>
        Výpočet pH z uhlíku a alkalinity zesiluje chyby jednotlivých měření. Vzorky pro ně navíc čekají na rozbor na pevnině a jejich složení se může během skladování změnit, zejména u hlubší vody bohaté na CO₂.
        Chyby na začátku nebo na konci záznamu by mohly zkreslit i odhad tempa poklesu. Barvivem se pH měří do několika hodin po odběru a výsledek nezávisí na kalibračních roztocích, ale na vlastnostech samotného barviva.
        Dore a kolegové proto doporučují používat oba postupy současně{" "}
        <SourceLink id="DOI_10_1073_pnas_0906044106">(Dore a kol. 2009, s. 12239)</SourceLink>.{" "}
        I optické měření má vlastní zdroj odchylky. Barvivo použité u Havaje obsahovalo příměsi a jejich vliv se v datech neopravoval{" "}
        <SourceLink id="WEB_HOT_Surface_CO2_Readme_2026">(Dore 2026, popis dat HOT, s. 1–2)</SourceLink>.
      </p>
      <p>
        Mapy OceanSODA a starší rozbory jednotlivých oblastí vycházejí zčásti ze stejných lodních měření. U globální mapy záleží navíc na modelovém odhadu, o kolik příjem CO₂ zaostává za rovnováhou se vzduchem.
        Když Ma a kolegové změnili odhad této nerovnováhy o ±30 %, zbytková přirozená složka uhlíku v jejich výpočtu stále klesala. Její přesná velikost na tomto předpokladu závisí{" "}
        <SourceLink id="DOI_10_1029_2023gb007765">(Ma a kol. 2023, oddíl 3.3)</SourceLink>.
      </p>
      <p>
        U pobřeží může pH výrazně ovlivnit říční voda, dýchání organismů či místní rozklad organické hmoty
        (<SourceLink id="DOI_10_1371_journal_pone_0028983">Hofmann a kol. 2011</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC 2021, oddíl 5.3.5.1</SourceLink>).{" "}
        Do hlubokého oceánu se uhlík přijatý na hladině dostává se zpožděním
        (<SourceLink id="DOI_10_1073_pnas_0906044106">Dore a kol. 2009, s. 12235 a 12239</SourceLink>, <SourceLink id="DOI_10_1017_9781009157896_007">IPCC 2021, oddíl 5.3.3.1</SourceLink>).{" "}
        K odhadu tempa pro taková místa jsou potřeba místní měření. Samotný pokles pH ani údaj o nasycení vody aragonitem neurčuje, jak rychle se bude tvořit nebo rozpouštět schránka konkrétního organismu.
        Polární plovoucí plži druhu <i>Limacina helicina</i> například dokázali poškozenou schránku zevnitř zesílit i ve vodě, která aragonitem nasycená není{" "}
        <SourceLink id="DOI_10_1038_s41467_017_02692_w">(Peck a kol. 2018)</SourceLink>.
      </p>
    </details>

    <h2 id="dalsi-overeni">Jaký výsledek by vysvětlení oslabil</h2>
    <p>
      Chemické vysvětlení by zpochybnil opakovaný pokus, v němž by voda při stejné teplotě, slanosti a alkalinitě přijala další CO₂ a její pH by po ustavení rovnováhy zůstalo stejné nebo vzrostlo.
      Odchylka od předpovědi by musela být větší než nejistota měření. Pro přehodnocení příčiny v oceánu by byly rozhodující dlouhé záznamy získané nezávislým měřením pH a uhlíku.
      Pokud by soustavně ukazovaly jiné tempo poklesu, než odpovídá příjmu CO₂ i po započtení teploty, proudění a biologických změn, bylo by třeba hledat další příčinu.
    </p>

    <h2 id="shrnuti">Shrnutí</h2>
    <div className="method-conclusion" id="zaver">
      <p>
      Povrchový oceán přijímá část CO₂, který přibývá ve vzduchu. Při reakci CO₂ s vodou vznikají vodíkové ionty. Část jich navážou uhličitany, takže změnu kyselosti zmírní. Koncentrace vodíkových iontů přesto vzroste a pH klesne.
      U Havaje růst atmosférického CO₂ vysvětlil i přibližnou rychlost poklesu. V globálním průměru byl přísun CO₂ v letech 1982–2021 hlavní příčinou okyselování povrchové vody. Na jednotlivých místech jeho účinek měnily i teplota, proudění a život v moři.
    </p></div>

    <p>Další vývoj pH při různých emisích počítá projekce <a href="/projekce/okyselovani-oceanu/">Jak se bude měnit pH povrchového oceánu při různých emisích CO₂?</a> Jak nižší pH působí na živočichy se schránkami, sleduje článek <a href="/dusledky/okyselovani-more-a-schranky/">Okyselování moře a život se schránkami</a>.</p>

    <h2 id="prameny">Zdroje a data</h2>
    <div className="article-source-groups">
      <section><h3>Chemie a laboratorní ověření</h3><ul>
        <li><SourceLink id="DOI_10_1111_j_2153_3490_1957_tb01849_x">Revelle a Suess 1957</SourceLink> – původní rozbor výměny uhlíku, veřejný sken, zejména s. 20 a 24–26.</li>
        <li><SourceLink id="DOI_10_1016_s0304_4203_00_00022_0">Lueker, Dickson a Keeling 2000</SourceLink> – plný text u UC San Diego, postup pokusu a jednotlivé výsledky v tabulkách 3–4.</li>
        <li><SourceLink id="WEB_NOAA_Dickson_et_al_2007_prirucka_standardnich_mericic_9661bd2a">Dickson a kol. 2007</SourceLink> – veřejná příručka, chemické vztahy v kapitole 2, měřicí postupy v kapitole 4 a rovnovážné konstanty s kontrolními hodnotami v kapitole 5.</li>
        <li><SourceLink id="DOI_10_5194_gmd_15_15_2022">Humphreys a kol. 2022</SourceLink> – otevřený článek o programu PyCO2SYS. Z jeho kódu jsme opsali koeficienty interaktivní pomůcky a pochází z něj kontrolní výpočet.</li>
      </ul></section>
      <section><h3>Oceánská měření a příčiny</h3><ul>
        <li><SourceLink id="DOI_10_1073_pnas_0906044106">Dore a kol. 2009</SourceLink> – veřejný plný text, havajská měření a jejich porovnání s očekáváním.</li>
        <li><SourceLink id="DOI_10_5194_bg_12_1285_2015">Lauvset a kol. 2015</SourceLink> – otevřený článek, regionální trendy a porovnání s atmosférickou změnou.</li>
        <li><SourceLink id="DOI_10_1029_2023gb007765">Ma, Gregor a Gruber 2023</SourceLink> – veřejný plný text, globální rozklad příčin v oddílech 2.3 a 3.3.</li>
        <li><SourceLink id="DOI_10_1038_19273">Feely a kol. 1999</SourceLink> – veřejný text u NOAA PMEL, měření úniku CO₂ v rovníkovém Pacifiku.</li>
        <li><SourceLink id="DOI_10_1371_journal_pone_0028983">Hofmann a kol. 2011</SourceLink> – otevřený článek, proměnlivost pH v různých pobřežních a oceánských prostředích.</li>
        <li><SourceLink id="DOI_10_1038_s41467_017_02692_w">Peck a kol. 2018</SourceLink> – otevřený článek, oprava schránek polárních plovoucích plžů.</li>
        <li><SourceLink id="DOI_10_1017_9781009157896_007">IPCC 2021, kapitola 5</SourceLink> – odborná syntéza, zejména oddíl 5.3.2.2.</li>
      </ul></section>
      <section><h3>Data a vlastní grafika</h3><ul>
        <li><SourceLink id="WEB_hahana_soest_hawaii_edu_HOT_the_Hawaii_Ocean_Time_series_d7da8037">Veřejná data programu HOT</SourceLink> – odběry a dokumentace. Graf zde přepisuje publikované trendy z roku 2009, nepřepočítává později rozšířený záznam.</li>
        <li><SourceLink id="WEB_HOT_Surface_CO2_Readme_2026">Popis dat HOT o povrchovém CO₂</SourceLink> – postup odběru, použité barvivo a výpočty.</li>
        <li><SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">NOAA: CO₂ na Mauna Loa</SourceLink> – roční průměr za rok 1988 pro počáteční hodnotu v pomůcce.</li>
        <li><SourceLink id="DOI_10_25921_m5wx_ja34">OceanSODA-ETHZ u NOAA NCEI</SourceLink> – zpracované měsíční mapy. Ma a kol. použili aktualizaci pokrývající roky 1982–2021.</li>
      </ul><FileList files={[
        { href: `${media}/aloha-trendy.csv`, label: "Čísla havajského grafu" },
        { href: `${media}/vypocty.mjs`, label: "Přepočet trendů" },
        { href: `${media}/aloha-povrch-1988-2007.csv`, label: "Odběry ALOHA 1988–2007" },
        { href: `${media}/vzorek-vody.mjs`, label: "Výpočet rovnováhy pro pomůcku" },
        { href: `${media}/pyco2sys-kontrola.csv`, label: "Kontrolní hodnoty výpočtu z programu PyCO2SYS" },
        { href: `${media}/grafika.mjs`, label: "Zdrojový kód obou obrázků" },
        { href: `${media}/podklady.txt`, label: "Původ a licence", note: "Vlastní grafika a kód CC BY 4.0." },
      ]} /></section>
    </div>
  </div></article>;
}
