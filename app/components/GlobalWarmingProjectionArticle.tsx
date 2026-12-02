import Image from "next/image";
import Link from "next/link";
import estimates from "../../public/media/projekce/globalni-otepleni/spm1.json";
import pathways from "../../public/media/projekce/globalni-otepleni/scenare-cmip7.json";
import { SourceLink } from "./SourceLink";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import styles from "./ProjectionFigure.module.css";

const mediaPath = "/media/projekce/globalni-otepleni";
const assessment = "DOI_10_1017_9781009157896_006";
const table = "DOI_10_1017_9781009157896_001";
const ceda = "DOI_10_5285_98af2184e13e4b91893ab72f301790db";
const atlas = "DOI_10_1017_9781009157896_021";
const cmip7 = "DOI_10_5194_gmd_19_2627_2026";
const fairData = "DOI_10_5281_zenodo_20713982";
const periods = ["mid", "late"] as const;
const degrees = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function AssessedPeriods() {
  return (
    <details className="method-details">
      <summary>Odhady IPCC pro polovinu a konec století včetně rozpětí</summary>
      <figure className="article-figure" id="odhady-dvacetileti">
        <div className={styles.panels}>
          {periods.map(period => (
            <Image key={period} className="article-figure__media" width={366} height={280} unoptimized
              src={`${mediaPath}/otepleni-${period}.svg`}
              alt={`Oteplení v letech ${estimates.periods[period]} pro pět emisních scénářů. Přesné hodnoty jsou v tabulce pod grafem.`} />
          ))}
        </div>
        <figcaption>
          V obou grafech se oteplení počítá vůči průměru let 1850–1900. Bod je nejlepší odhad pro daný scénář.
          Vodorovná úsečka vyznačuje prostředních 90 % odhadu při těchto emisích. Obě období mají stejnou stupnici.
          Graf Klimatologie.eu podle <SourceLink id={table}>tabulky SPM.1 zprávy IPCC (2021)</SourceLink>.
        </figcaption>
      </figure>
        <table className={styles.table}>
          <caption>Oteplení ve °C vůči letům 1850–1900. V závorce je velmi pravděpodobné rozpětí.</caption>
          <thead><tr><th scope="col">Emise</th>{periods.map(p => <th key={p} scope="col">{estimates.periods[p]}</th>)}</tr></thead>
          <tbody>{estimates.scenarios.map(s => (
            <tr key={s.id}>
              <th scope="row">{s.emissions}<small>{s.id}</small></th>
              {periods.map(p => <td key={p}>{degrees.format(s[p].best)}<small>({degrees.format(s[p].low)}–{degrees.format(s[p].high)})</small></td>)}
            </tr>
          ))}</tbody>
        </table>
        <a href={`${mediaPath}/spm1.json`} download>Stáhnout hodnoty grafu (JSON)</a>
    </details>
  );
}

const fairScenarios: Record<string, string> = {
  VL: "Velmi nízké emise", LN: "Nízké, později čisté odčerpávání", L: "Nízké emise",
  ML: "Střední s pozdějším poklesem", M: "Střední emise", H: "Vysoké emise",
  HL: "Vysoké s pozdním obratem",
};

function FairTable() {
  const years = [2050, 2080, 2100];
  return (
    <details className="method-details">
      <summary>Sedm emisních drah a rozpětí výsledků modelu FaIR</summary>
      <table className={`${styles.table} ${styles.pathwayTable}`}>
        <caption>Oteplení ve °C oproti letům 1850–1900. Za mediánem je v závorce rozpětí od 5. do 95. percentilu.</caption>
        <thead><tr><th scope="col">Emise</th>{years.map(year => <th scope="col" key={year}>{year}</th>)}</tr></thead>
        <tbody>{pathways.scenarios.map(s => (
          <tr key={s.id}><th scope="row">{fairScenarios[s.id]}<small>{s.id}</small></th>
            {years.map(year => {
              const i = pathways.years.indexOf(year);
              return <td key={year}>{degrees.format(s.median[i])}<small><span>({degrees.format(s.p05[i])}–</span><wbr /><span>{degrees.format(s.p95[i])})</span></small></td>;
            })}
          </tr>
        ))}</tbody>
      </table>
      <p>Každý údaj patří ke kroku modelu v označeném roce. Pro každé z 841 nastavení jsme podle postupu autorů
        odečetli jeho vlastní výchozí teplotu. Z modelových výstupů na ročních časových hranicích 1850 až 1901
        autoři počítají průměr pro období 1850–1900. Ze změn teploty jsme pak pro každou dráhu a rok vypočítali
        prostřední hodnotu a obě meze. <SourceLink id={fairData}>(Sanderson a kol. 2026, vydání 1.1.1)</SourceLink></p>
      <a className="text-link" href={`${mediaPath}/prubehy.py`} download>Stáhnout postup výpočtu všech tří časových průběhů (Python)</a>
    </details>
  );
}

export function GlobalWarmingProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odhad" className="article-prose__intro">
          V letech 2016–2025 bylo u povrchu Země v průměru o 1,26 °C tepleji
          než v letech 1850–1900. Piers Forster a jeho kolegové k tomuto číslu dospěli porovnáním čtyř souborů
          měření teploty vzduchu nad pevninou a povrchové vody v oceánech. Když tedy pro konec
          století čteme odhad 2,7 °C oteplení, počítá se do něj i změna, kterou už zachytily teploměry.
          <Link className="text-link" href="/pozorovani/gmst/#pozorovani"> Jak se měří globální teplota.</Link>{" "}
          <SourceLink id="DOI_10_5194_essd_18_3889_2026">(Forster a kol. 2026, obr. 8)</SourceLink>
        </p>
        <p>
          Také záleží na tom, jak dlouhou dobu srovnáváme. Samotný rok 2024 byl podle týchž měření o 1,51 °C
          teplejší než předindustriální období. V roce 2025 odchylka klesla na 1,39 °C. Počasí a výměna tepla
          mezi oceánem a vzduchem dokážou světový průměr na rok i déle vychýlit. Pro otázku, v jakém klimatu
          budeme žít kolem roku 2050, proto vědci zpravidla počítají průměr za dvacet let. Mimořádně teplý rok
          se v něm projeví spolu s devatenácti dalšími. <SourceLink id="DOI_10_5194_essd_18_3889_2026">(Forster a kol. 2026, oddíl 7)</SourceLink>{" "}
          <SourceLink id={assessment}>(Lee a kol. 2021, oddíl 4.3)</SourceLink>
        </p>

        <h2 id="pet-scenaru">Kdy se pět možných průběhů oteplení začne rozcházet?</h2>
        <p>
          Uvažujme dva světy. V jednom začnou světové emise oxidu uhličitého (CO₂) klesat a ve druhé polovině
          století už lidé odeberou z ovzduší zhruba tolik CO₂, kolik ho vypustí. Ve druhém emise dál porostou
          a kolem roku 2050 budou přibližně dvojnásobné proti roku 2015. Pro každý takový scénář vědci určují
          i to, jak se změní množství metanu a dalších látek v atmosféře. Výpočet teploty pak odpovídá na otázku,
          jak by se Země oteplovala, kdyby se složení ovzduší měnilo právě tímto způsobem.
          <SourceLink id={table}> (IPCC 2021, rámeček SPM.1)</SourceLink>{" "}
          <SourceLink id="DOI_10_5194_gmd_9_3461_2016">(O’Neill a kol. 2016)</SourceLink>
        </p>
        <p>
          Prvnímu světu odpovídá modrá křivka nízkých emisí, druhému vínová křivka velmi vysokých emisí.
          Kolem roku 2030 dělí jejich střední odhady jen asi desetina stupně. Oba světy mají za sebou stejnou
          historii spalování uhlí, ropy a plynu. Během následujících desetiletí už jeden přidává do atmosféry
          podstatně víc CO₂ než druhý. Kolem roku 2070 proto modrá křivka dosahuje přibližně 1,8 °C oteplení,
          zatímco vínová už 3,3 °C. <SourceLink id={ceda}>(Fyfe a kol. 2021, data k obr. SPM.8a)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf" src={`${mediaPath}/prubeh-ipcc.svg`} height={300}
          alt="Pět scénářů má kolem roku 2030 podobné oteplení. Při nízkých emisích se během druhé poloviny století drží kolem 1,8 °C, při velmi vysokých dál roste."
          dataHref={`${mediaPath}/prubeh-ipcc.csv`} dataLabel="Stáhnout pět křivek včetně mezí (CSV)">
          Každý bod křivky pochází ze zveřejněného, dvacetiletým průměrováním vyhlazeného průběhu pro daný scénář.
          Archiv uvádí jeden bod pro každý rok od 2015 do 2099. Světlé pásmo ukazuje prostředních 90 % odhadu
          pro střední emise (SSP2-4.5). Meze pro ostatní scénáře jsou v datech. Graf Klimatologie.eu podle
          <SourceLink id={ceda}> dat IPCC pro obrázek SPM.8a</SourceLink>.
        </ProjectionStudyFigure>
        <p>
          Zbylé tři křivky ukazují, co se mezi těmito možnostmi snadno přehlédne. Při velmi nízkých emisích
          (SSP1-1.9) dosáhne oteplení kolem poloviny století asi 1,6 °C a později mírně klesá. Ve středním
          scénáři (SSP2-4.5) se růst zpomaluje, ale pokračuje. Pro vysoké emise (SSP3-7.0) vychází ještě
          kolem roku 2080 oteplování přibližně o čtyři desetiny stupně za deset let. Označení u čar dávají
          možnost najít v původních datech přesně ten scénář, který v grafu sledujeme.
          <SourceLink id={ceda}> (Fyfe a kol. 2021, panel a)</SourceLink>
        </p>
        <p>
          Pro srovnání dvou generací se hodí průměry za celá období. V letech 2041–2060 vychází při nízkých
          emisích nejlepší odhad na <strong>1,7 °C</strong> a při velmi vysokých na <strong>2,4 °C</strong>.
          Pro roky 2081–2100 je to <strong>1,8 °C</strong> a <strong>4,4 °C</strong>. Kdo se narodí kolem roku
          2050, zažije tak podle první z těchto projekcí do svých čtyřiceti let svět v průměru teplejší asi
          o desetinu stupně. Podle druhé přibudou během stejné části života dva stupně.
          <SourceLink id={table}> (IPCC 2021, tab. SPM.1)</SourceLink>
        </p>
        <AssessedPeriods />

        <h2 id="emise">Proč může teplota stoupat, i když už emise klesají?</h2>
        <p>
          Když elektrárna spálí uhlí, část uvolněného CO₂ postupně pohltí pevnina a oceán. Zbytek se přidá
          k oxidu uhličitému, který v ovzduší zůstal z dřívějších let. Vyšší koncentrace CO₂ zpomalí únik
          tepelného záření do vesmíru. Země tak po určitou dobu přijímá víc energie, než jí odevzdává.
          Největší díl přebytku pojme oceán. Záleží pak i na tom, jak rychle proudění zanáší teplejší vodu
          od hladiny do hloubky. Čím více energie zůstane u hladiny, tím více se může ohřát i vzduch nad ní.
          Tento děj podrobněji popisuje článek o <Link className="text-link" href="/mechanismy/energeticka-bilance-zeme/#lidske-pusobeni-princip">energetické bilanci Země</Link>.
          <SourceLink id="DOI_10_1017_9781009157896_009"> (Forster a kol. 2021, kapitola 7)</SourceLink>
        </p>
        <p>
          Pro oteplení způsobené CO₂ je proto důležitý součet emisí v průběhu let. Podle nejlepšího odhadu IPCC
          připadá na dalších tisíc miliard tun vypuštěného CO₂ přibližně 0,45 °C oteplení, s pravděpodobným
          rozpětím 0,27 až 0,63 °C. I když emise za rok klesnou na polovinu, stále zvětšují celkový součet.
          Teplota tak může dál stoupat i v době, kdy roční emise už řadu let klesají. Metan v ovzduší přetrvává
          kratší dobu. Když jeho emise výrazně klesnou, projeví se to na tempu oteplování rychleji. Proto při
          porovnání dvou drah záleží i na tom, co v nich lidé udělají s dalšími skleníkovými plyny.
          <SourceLink id={table}> (IPCC 2021, D.1.1 a D.1.7)</SourceLink>
        </p>

        <h2 id="stejny-scenar">Co se stane, když 32 modelů dostane stejný scénář?</h2>
        <p>
          Ponechme teď jen prostřední scénář, ve kterém roční emise CO₂ zůstávají přibližně do poloviny století
          poblíž výchozí úrovně. Každý tým dostane mimo jiné stejný předepsaný průběh koncentrace CO₂.
          Zemský povrch, atmosféru a oceán však počítá vlastním modelem. Model dělí atmosféru i oceán na vrstvy
          a každou vrstvu na síť polí. Pro každý časový krok počítá, kolik energie do pole vstoupí, kolik z něj
          odejde a kolik tepla přenese vzduch či voda do sousedních polí. Výsledkem je proměnlivá teplota
          na mnoha místech. Z ní lze spočítat průměr pro celou planetu.
          <SourceLink id="DOI_10_5194_gmd_9_3461_2016"> (O’Neill a kol. 2016)</SourceLink>{" "}
          <SourceLink id="DOI_10_5194_gmd_12_4823_2019">(Swart a kol. 2019, oddíl 2)</SourceLink>
        </p>
        <p>
          V Atlasu IPCC jsme našli 32 modelů, u nichž lze budoucí teploty až do roku 2100 porovnat se stejným
          výchozím obdobím. U každého jsme počítali oteplení od jeho vlastní průměrné teploty v letech
          1850–1900. Japonský model MIROC6 vychází pro polovinu století na <strong>1,6 °C</strong>, kanadský
          CanESM5 na <strong>3,1 °C</strong>. Do konce století oteplení v prvním vzroste na <strong>2,2 °C</strong>
          {" "}a ve druhém na <strong>4,2 °C</strong>. Mezi čárami je vidět i dalších třicet výpočtů. To dává
          oběma příkladům měřítko. <SourceLink id={atlas}>(Atlas IPCC, data CMIP6)</SourceLink>{" "}
          <SourceLink id="DOI_10_1038_s41597_022_01739_y">(Iturbide a kol. 2022)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf-modelu" src={`${mediaPath}/modely-ssp245.svg`} height={300}
          alt="Jeden běh každého z 32 modelů pro SSP2-4.5. V období 2081–2100 dosahuje japonský MIROC6 oteplení 2,17 °C a kanadský CanESM5 oteplení 4,16 °C."
          dataHref={`${mediaPath}/modely-ssp245.csv`} dataLabel="Stáhnout roční i dvacetileté hodnoty všech 32 modelů (CSV)">
          Každá čára patří jednomu modelu. Bod u roku 2050 zahrnuje roky 2041–2060, poslední bod roky 2081–2100.
          Šedě jsou ostatní modely se stejným zadáním. Výpočet a graf Klimatologie.eu z měsíčních dat modelářských
          skupin CMIP6, zpřístupněných v <SourceLink id={atlas}>Atlasu IPCC (CC BY 4.0)</SourceLink>.
        </ProjectionStudyFigure>
        <details className="method-details">
          <summary>Jak jsme vypočítali srovnatelné oteplení v jednotlivých modelech?</summary>
          <p>V Atlasu jsme spojili historický běh a běh SSP2-4.5 vždy pro stejný model a tutéž variantu simulace.
            Ze 34 takových dvojic končí CAMS-CSM1-0 a IITM-ESM už v prosinci 2099. Ostatních 32 má všech
            dvanáct měsíců ve výchozím období 1850–1900 i v souvislém úseku 1950–2100. Tato dvě období jsou
            v souboru ke stažení. Z tabulek pro vzduch nad pevninou i oceánem jsme převzali
            sloupec <i>world</i>. Při jeho výpočtu autoři přihlíželi k ploše jednotlivých polí, takže malé pole
            blízko pólu má ve světovém průměru menší váhu než stejně široké pole na rovníku.
            <SourceLink id="DOI_10_1038_s41597_022_01739_y"> (Iturbide a kol. 2022)</SourceLink></p>
          <p>Dvanácti měsíčním hodnotám jsme v každém roce dali stejnou váhu. Odečetli jsme průměr let 1850–1900
            pro daný model a pro graf pokaždé zprůměrovali dvacet po sobě jdoucích let. Soubor pod grafem obsahuje
            také hodnoty jednotlivých roků a označení použitých simulací. <SourceLink id={atlas}>(Atlas IPCC, soubory CMIP6_tas_landsea)</SourceLink></p>
        </details>
        <p>
          Proč reagují oba zvýrazněné modely na stejné složení atmosféry různě? Už samotné oteplení mění množství
          vody ve vzduchu a výšku i plochu oblaků. Nízká oblaka například odrážejí část slunečního světla.
          Jestliže se při oteplování jejich pokrývka nad oceánem zmenší, na hladinu dopadne víc energie a
          oteplení zesílí. Jednotlivý oblak bývá menší než pole modelu. Týmy proto musí vztah mezi vlhkostí,
          prouděním a oblačností uvnitř pole vyjádřit přibližně. Spolu s rozdíly v přenosu tepla do oceánu
          to dává i různé teploty při shodném zadání.
          <SourceLink id="DOI_10_5194_gmd_12_2727_2019"> (Tatebe a kol. 2019, oddíl 3.3)</SourceLink>{" "}
          <SourceLink id="DOI_10_1017_9781009157896_009">(Forster a kol. 2021, oddíly 7.4 a 7.5)</SourceLink>
        </p>
        <p>
          Výzkumné týmy si tento rozdíl prověřují i odděleně od budoucích emisních scénářů. V kontrolovaném
          pokusu náhle zvýší koncentraci CO₂, nechají model běžet a sledují, jak s růstem teploty znovu narůstá
          únik energie do vesmíru. Z tohoto vztahu odhadnou, o kolik by se povrch nakonec ohřál při trvale
          zdvojnásobené koncentraci. Pro MIROC6 tak získali odhad 2,6 °C, zatímco pro CanESM5 vyšlo 5,6 °C.
          V předchozím grafu má Země na oteplení jen část století a koncentrace plynů se pořád mění. Pokus
          se zdvojnásobením pomáhá vysvětlit, proč se čáry od sebe vzdalují.
          <SourceLink id="DOI_10_5194_gmd_12_2727_2019"> (Tatebe a kol. 2019, tab. 2)</SourceLink>{" "}
          <SourceLink id="DOI_10_5194_gmd_12_4823_2019">(Swart a kol. 2019, tab. 3)</SourceLink>
        </p>

        <h2 id="kontrola-mereni">Proč IPCC u středních emisí uvádí právě 2,7 °C?</h2>
        <p>
          Obě barevné čáry si můžeme ověřit alespoň na té části jejich průběhu, kterou už Země prošla.
          V letech 1981–2017 se podle teploměrů povrch oteploval přibližně o 0,19 °C za desetiletí. Katarzyna
          Tokarska a její kolegové spočítali totéž tempo v jednotlivých modelech. Ukázalo se, že modely,
          které se rychleji ohřívaly v tomto známém období, zpravidla vycházely teplejší i na konci století.
          Naměřené tempo tak pomohlo určit, která část širokého rozpětí budoucích teplot lépe odpovídá
          zkušenosti z posledních desetiletí. <SourceLink id="DOI_10_1126_sciadv_aaz9549">(Tokarska a kol. 2020, obr. 5 a 6)</SourceLink>
        </p>
        <p>
          Claudia Tebaldi a její kolegové ukázali velikost této opravy na 38 modelech středního scénáře.
          Vztáhli oteplení k průměru let 1986–2005, kdy už byla Země teplejší než v 19. století. Pro období
          2081–2100 dostali ze samotných modelů střední odhad 2,39 °C nad touto základnou. Po zapojení měřeného
          tempa klesl na 2,00 °C. Posunula se hlavně horní mez, z 3,50 na 2,80 °C. Teploměry tedy poskytly
          důvod přikládat nejteplejším výsledkům menší váhu. <SourceLink id="DOI_10_5194_esd_12_253_2021">(Tebaldi a kol. 2021, tab. A6)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Jak zapojení teploměrů posunulo odhad i jeho rozpětí</summary>
          <ProjectionStudyFigure id="graf-mereni" src={`${mediaPath}/mereni-a-modely.svg`} height={270}
            alt="Pro konec století střední odhad po zapojení měření klesl z 2,39 na 2,00 °C nad průměrem 1986–2005."
            dataHref={`${mediaPath}/mereni-a-modely.json`} dataLabel="Stáhnout hodnoty a meze (JSON)">
            Kruh označuje výsledek modelů před zapojením měření, kosočtverec po něm. Úsečky ukazují prostředních
            90 % výsledného rozdělení. Graf Klimatologie.eu podle <SourceLink id="DOI_10_5194_esd_12_253_2021">tabulky A6 studie Tebaldi a kol. (2021, CC BY 4.0)</SourceLink>.
          </ProjectionStudyFigure>
        </details>
        <p id="vysledek-ipcc">
          IPCC spojil takto zpřesněné výpočty s dalším odhadem. Ten vychází z toho, kolik tepla přijme oceán
          a jak citlivě povrch reaguje na zvýšení koncentrace CO₂. Oběma postupům dali autoři stejnou váhu.
          Pro období 2081–2100 ve středním scénáři jim vyšlo oteplení přibližně o 1,8 °C proti letům 1995–2014.
          Už v těch bylo o 0,85 °C tepleji než v letech 1850–1900. Po přepočtu na společný začátek a zaokrouhlení
          vychází <strong>2,7 °C s velmi pravděpodobným rozpětím 2,1 až 3,5 °C</strong>. Celé rozpětí platí pro
          jediný emisní scénář. <SourceLink id={assessment}>(Lee a kol. 2021, oddíl 4.3.4, obr. 4.11 a tab. 4.5)</SourceLink>
        </p>
        <p>
          Záleží i na tom, jak daleko do budoucnosti se díváme. Flavio Lehner a jeho kolegové vedle různých
          modelů porovnali i opakované běhy téhož modelu. Stačilo nepatrně změnit počáteční stav a ve výpočtu
          připadly teplejší a chladnější roky na jiné datum. Takové přirozené kolísání mělo na globální desetileté
          průměry největší relativní vliv zpočátku. V první polovině století nabývaly na významu rozdíly mezi
          modely. Zhruba od poloviny století pak v jejich srovnání převážilo to, jakou cestou se vydaly emise.
          Přesnější znalost oceánu a oblaků by tedy zúžila rozpětí kolem jedné křivky. O tom, po které křivce
          se svět bude pohybovat, rozhoduje také množství skleníkových plynů, které vypustíme.
          <SourceLink id="DOI_10_5194_esd_11_491_2020"> (Lehner a kol. 2020, obr. 1)</SourceLink>
        </p>

        <h2 id="nove-scenare">Jak by vypadalo století s pozdním obratem v emisích?</h2>
        <p>
          Mezinárodní týmy teď zkoumají také možnosti, které se do původních pěti křivek nevešly.
          V roce 2026 zveřejnili Detlef van Vuuren a jeho kolegové sedm emisních drah pro nové kolo společných
          výpočtů označované CMIP7. Jedna dvojice začíná podobným růstem emisí. V prvním světě zůstávají emise
          vysoké, zatímco druhý ve druhé polovině století prudce omezí vypouštění CO₂ a kolem roku 2100 dosáhne
          čisté nuly. Srovnáním obou průběhů můžeme zkoumat, kolik oteplení pozdní obrat ještě odvrátí a jakému
          teplu už lidé na obou drahách mezitím budou vystaveni.
          <SourceLink id={cmip7}> (van Vuuren a kol. 2026, tab. 1 a oddíl 3)</SourceLink>
        </p>
        <p>
          První výpočet provedli autoři modelem FaIR. Ten sleduje, jaká část vypuštěných plynů zůstane
          v atmosféře, o kolik se tím změní tok energie a jak se přebytečné teplo rozdělí mezi povrch a hlubší
          vrstvy oceánu. Celý svět počítá společně, takže stejný scénář může rychle projít mnoha nastaveními.
          Při výběru nastavení vědci využívají mimo jiné teplotní měření a to, kolik tepla už podle měření
          pohltil oceán. Pro každý ze sedmi průběhů jsou zveřejněny výsledky 841 nastavení téže verze modelu.
          Velké prostorové modely mají v projektu CMIP7 prověřit, jak se oteplení změní, když budou samy počítat
          mimo jiné příjem uhlíku vegetací a oceánem. <SourceLink id="DOI_10_5194_gmd_17_8569_2024">(Smith a kol. 2024)</SourceLink>{" "}
          <SourceLink id={cmip7}>(van Vuuren a kol. 2026)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf-cmip7" src={`${mediaPath}/scenare-cmip7.svg`} height={300}
          alt="Sedm drah ve FaIR od roku 2025 do 2100. Při vysokých emisích střední odhad dosahuje asi 3,5 °C. S pozdním obratem po vrcholu klesá asi na 2,9 °C."
          dataHref={`${mediaPath}/scenare-cmip7.json`} dataLabel="Stáhnout roční kroky a meze pro sedm drah (JSON)">
          Každá čára spojuje prostřední hodnoty (mediány) z 841 nastavení FaIR v2.2. Jde o předběžný výpočet
          pro návrh experimentů CMIP7. Hodnota u roku 2100 patří k tomuto časovému kroku modelu. Tabulka IPCC
          výše naproti tomu uvádí průměr za posledních dvacet let století. Výpočet a graf Klimatologie.eu podle
          <SourceLink id={fairData}> dat Sandersona a kol. (2026, vydání 1.1.1)</SourceLink>.
        </ProjectionStudyFigure>
        <p>
          Co vyšlo pro dvojici s pozdním obratem? Kolem roku 2050 dávají vysoké emise (H) i jejich pozdější
          omezení (HL) oteplení mezi 2,1 a 2,2 °C. Při trvale vysokých emisích střední odhad dál roste a v roce
          2100 dosáhne asi 3,5 °C. Na dráze s obratem vrcholí kolem roku 2080 poblíž 3 °C a do roku 2100 mírně
          klesne k 2,9 °C. Omezení emisí se v tomto pokusu do konce století projeví rozdílem přibližně šesti
          desetin stupně. Do doby, než se průběhy rozejdou, však obě populace zažívají několik desetiletí
          s podobným oteplením. <SourceLink id={fairData}>(Sanderson a kol. 2026, dráhy H a HL)</SourceLink>
        </p>
        <p>
          Rychlé snižování emisí mění i výšku vrcholu. Na velmi nízké dráze (VL) vystoupí střední odhad kolem
          poloviny století asi na 1,8 °C a v roce 2100 činí přibližně 1,6 °C. Na další dráze, v níž lidé
          přesunou velkou část úsilí do pozdějšího odčerpávání uhlíku (LN), se teplota kolem roku 2060 dostane
          téměř na 2 °C a v roce 2100 činí asi 1,7 °C. Rozdíl mezi teplotami na konci století je malý.
          Po cestě ale na druhé dráze čeká svět vyšší vrchol a delší teplejší období.
          <SourceLink id={cmip7}> (van Vuuren a kol. 2026, oddíl 3)</SourceLink>{" "}
          <SourceLink id={fairData}>(Sanderson a kol. 2026, dráhy VL a LN)</SourceLink>
        </p>
        <p>
          Ani při pevně zadané dráze není výška vrcholu nebo teplota v roce 2100 předem daná. Pro střední
          emise (M) vychází ve FaIR v roce 2100 prostřední hodnota na 3,0 °C. Prostředních 90 % nastavení
          sahá přibližně od 2,2 do 4,1 °C. Vysoká dráha nové sady také počítá s menšími emisemi než původní
          SSP5-8.5. Její nižší střední výsledek vypovídá i o změně zadání. Ani jedna z obou sad sama neurčuje,
          s jakou pravděpodobností se budou lidé podle jednotlivých scénářů chovat.
          <SourceLink id={fairData}> (Sanderson a kol. 2026)</SourceLink>{" "}
          <SourceLink id={cmip7}>(van Vuuren a kol. 2026, oddíl 2)</SourceLink>
        </p>
        <FairTable />

        <h2 id="zastaveni-emisi">Co by se s teplotou stalo po zastavení emisí CO₂?</h2>
        <p>
          Pokles teploty na některých křivkách vzbuzuje otázku, zda začne ochlazování hned, jak lidé přestanou
          vypouštět CO₂. Andrew MacDougall a jeho kolegové tento účinek oddělili od všeho ostatního.
          V osmnácti modelech nechali růst koncentraci CO₂, až celkové emise dosáhly přibližně 3 670 miliard
          tun CO₂. Pak emise naráz zastavili. Ostatní vnější vlivy ponechali stejné. Po padesáti letech byl v jednom
          modelu povrch o 0,36 °C chladnější než při zastavení, v jiném o 0,29 °C teplejší. Prostřední hodnota
          byla −0,05 °C, tedy blízko teplotě dosažené v okamžiku zastavení emisí.
          <SourceLink id="DOI_10_5194_bg_17_2987_2020"> (MacDougall a kol. 2020, pokus A1 a tab. 5)</SourceLink>
        </p>
        <p>
          V modelech dál působily dva děje. Oceán a pevnina odebíraly z ovzduší CO₂, takže ze Země mohlo
          snáze unikat tepelné záření. To povrch ochlazovalo. Hlubiny oceánu ale současně odváděly od hladiny
          méně tepla než dřív. Více energie tak zůstávalo u povrchu. Tam, kde se oba účinky přibližně vyrovnaly,
          se teplota udržela poblíž dosažené hodnoty. Nové scénáře s pozdějším poklesem teploty proto rozlišují
          dva kroky. Nejprve se vyrovná množství CO₂, které lidé vypouštějí a odebírají. Pokud ho pak po řadu
          let odčerpávají víc, začínají zmenšovat i součet svých dosavadních emisí.
          <SourceLink id="DOI_10_5194_bg_17_2987_2020"> (MacDougall a kol. 2020, oddíl 4.1)</SourceLink>{" "}
          <SourceLink id={cmip7}>(van Vuuren a kol. 2026)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Jak se teplota měnila 25, 50 a 90 let po zastavení emisí</summary>
          <ProjectionStudyFigure id="graf-nulove-emise" src={`${mediaPath}/nulove-emise.svg`} height={270}
            alt="Prostřední změna teploty padesát let po zastavení emisí je −0,05 °C. Rozpětí mezi modely sahá od −0,36 po +0,29 °C."
            dataHref={`${mediaPath}/nulove-emise.json`} dataLabel="Stáhnout výsledky pokusu (JSON)">
            Tenké čáry spojují dostupné dvacetileté průměry jednotlivých modelů. Nula označuje teplotu při
            zastavení emisí. Značka 50 představuje 40. až 59. rok po jejich zastavení. Silná čára prochází
            prostředními hodnotami. Graf Klimatologie.eu podle <SourceLink id="DOI_10_5194_bg_17_2987_2020">tabulky 5 studie MacDougall a kol. (2020, CC BY 4.0)</SourceLink>.
          </ProjectionStudyFigure>
        </details>

        <h2 id="starsi-projekce">Jak se dá projekce ověřit ještě za našeho života?</h2>
        <p>
          Příležitost poskytují výpočty, od jejichž zveřejnění už uplynulo několik desetiletí. James Hansen
          s kolegy v roce 1988 jedním modelem spočítal tři možné průběhy světové teploty. V prostředním scénáři
          vyšel růst teploty pro roky 1988–2017 asi o polovinu rychlejší, než později ukázala měření. Mezitím
          však také přibývalo méně metanu a některých plynů používaných jako chladiva, než tým předpokládal.
          Zeke Hausfather a jeho kolegové proto srovnali ohřev povrchu připadající na stejnou dodatečnou změnu
          toku energie. Při takovém srovnání se výsledek původního modelu v mezích nejistoty shodoval s měřením.
          <SourceLink id="DOI_10_1029_JD093iD08p09341"> (Hansen a kol. 1988)</SourceLink>{" "}
          <SourceLink id="DOI_10_1029_2019GL085378">(Hausfather a kol. 2020, obr. 3)</SourceLink>
        </p>
        <p>
          Celkem tak autoři prověřili sedmnáct historických projekcí. Deset jich v mezích nejistoty vystihlo
          naměřené tempo oteplování po zveřejnění. Při přepočtu na změnu toku energie se s měřením shodovalo
          čtrnáct. Stejná možnost kontroly platí pro dnešní křivky. Jakmile přibudou další desetiletí měření,
          budeme moci zvlášť porovnat, jak se skutečně měnilo složení atmosféry a jak silně na tuto změnu
          povrch zareagoval. <SourceLink id="DOI_10_1029_2019GL085378">(Hausfather a kol. 2020, obr. 2)</SourceLink>
        </p>
        <p id="shrnuti">
          Pro generaci narozenou dnes má význam výška oteplení i doba, po kterou potrvá. Při nízkých emisích
          vychází podle IPCC pro polovinu i konec století globální teplota blízko 1,8 °C nad průměrem let
          1850–1900. Ve středním scénáři mezi oběma obdobími přibude sedm desetin stupně, při velmi vysokých
          emisích dva stupně. Nové výpočty ukazují, co znamená odložit pokles emisí až do druhé poloviny století.
          I když se teplotu později podaří snížit, lidé mezitím několik desetiletí žijí v teplejším světě.
          <SourceLink id={table}> (IPCC 2021, tab. SPM.1)</SourceLink>{" "}
          <SourceLink id={cmip7}>(van Vuuren a kol. 2026)</SourceLink>
        </p>
      </div>
    </article>
  );
}
