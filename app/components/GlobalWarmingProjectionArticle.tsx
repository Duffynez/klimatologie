import Image from "next/image";
import Link from "next/link";
import estimates from "../../public/media/projekce/globalni-otepleni/spm1.json";
import { SourceLink } from "./SourceLink";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import styles from "./ProjectionFigure.module.css";

const mediaPath = "/media/projekce/globalni-otepleni";
const assessment = "DOI_10_1017_9781009157896_006";
const table = "DOI_10_1017_9781009157896_001";
const periods = ["mid", "late"] as const;
const degrees = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function WarmingFigure() {
  return (
    <>
      <figure className="article-figure" id="graf">
        <div className={styles.panels}>
          {periods.map(period => (
            <Image key={period} className="article-figure__media" width={366} height={280} unoptimized
              src={`${mediaPath}/otepleni-${period}.svg`}
              alt={`Oteplení v letech ${estimates.periods[period]} pro pět emisních scénářů. Přesné hodnoty jsou v tabulce pod grafem.`} />
          ))}
        </div>
        <figcaption>
          O kolik se změní průměrná teplota celé Země vůči letům 1850–1900. Bod označuje nejlepší odhad,
          vodorovná úsečka velmi pravděpodobné rozpětí při daných emisích. Obě období mají stejnou stupnici.
          Graf Klimatologie.eu podle <SourceLink id={table}>tabulky SPM.1 zprávy IPCC (2021)</SourceLink>.
        </figcaption>
      </figure>
      <details className="method-details">
        <summary>Číselné hodnoty pro všech pět scénářů</summary>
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
    </>
  );
}

export function GlobalWarmingProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="odhad">Jak se od měření dostaneme k teplotě na konci století?</h2>
        <p className="article-prose__intro">
          V letech 2011–2020 bylo u povrchu Země v průměru o 1,09 °C tepleji než v letech 1850–1900.
          Ke stejnému staršímu období se vztahují i údaje o budoucím oteplení. Když tedy pro konec století čteme
          údaj 2,7 °C, část této změny už teploměry zachytily. <SourceLink id={table}>(IPCC 2021, oddíl A.1.2 a tab. SPM.1)</SourceLink>
        </p>
        <p>
          Jak získáme jedno číslo pro celou planetu? Colin Morice a jeho kolegové při sestavování dat HadCRUT5 spojili měření
          teploty vzduchu na pevnině s měřením povrchové vody z lodí a bójí. U každého místa nejdřív určili,
          o kolik se jeho teplota lišila od místního dlouhodobého průměru pro stejný měsíc. Tak lze do jednoho výpočtu
          zahrnout tropické moře i horskou stanici. Při výpočtu světového průměru rozhoduje, jak velkou plochu daná
          oblast zastupuje. Podrobný postup ukazuje <Link href="/pozorovani/gmst/#pozorovani">pozorování globální teploty</Link>. <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021)</SourceLink>
        </p>
        <p>
          Kolik tepla ještě přibude, závisí mimo jiné na tom, kolik oxidu uhličitého vypustíme.
          Když jeho koncentrace vzroste, do vesmíru zpočátku uniká méně tepelného záření. Část energie, kterou Země přijímá
          od Slunce, se tak navíc ukládá především do oceánu. Povrch se postupně otepluje a s rostoucí teplotou
          vyzařuje více energie. Jak tento děj známe z měření, vysvětluje článek
          o <Link className="text-link" href="/mechanismy/energeticka-bilance-zeme/#lidske-pusobeni-princip">energetické bilanci Země</Link>. <SourceLink id="DOI_10_1017_9781009157896_009">(Forster a kol. 2021)</SourceLink>
        </p>
        <p>
          Aby se dal tento vývoj spočítat, vědci zvolí, jak se budou v čase měnit emise skleníkových plynů a dalších látek.
          Takovému zadání říkají scénář. Vezměme prostřední z pěti srovnávaných scénářů, označený SSP2-4.5. V něm svět
          do poloviny století vypouští každý rok zhruba tolik CO₂ jako na začátku projekce. Modely pak počítají,
          jak se při odpovídajícím složení atmosféry mění tok energie, kolik tepla přijímá oceán a jak se vyvíjí teplota u povrchu.
          Pro polovinu století vědci průměrují teplotu za roky 2041–2060, pro konec století za roky 2081–2100.
          Jednotlivé horké či chladné roky tak mají na výsledek menší vliv. <SourceLink id={table}>(IPCC 2021, rámeček SPM.1 a tab. SPM.1)</SourceLink>
        </p>
        <h3 id="kontrola-mereni">Jak teploměry pomáhají posoudit, které oteplení čekat?</h3>
        <p>
          I se stejným zadáním se některé modelové světy oteplují rychleji než jiné. Katarzyna Tokarska a její kolegové si všimli,
          že tyto rozdíly lze sledovat i zpětně. U každého modelu porovnali dvě čísla. První udávalo, jak rychle se v něm
          oteplovalo v letech 1981–2017. Druhé říkalo, jaké oteplení týž model očekává později v daném scénáři.
          Modely, které se oteplovaly rychleji v minulosti, zpravidla počítaly s větším oteplením i v budoucnu.
          Ze dvou souborů měření přitom vycházelo pro minulé období asi 0,19 °C za desetiletí. Podle této hodnoty mohli
          autoři určit, která část vypočtených budoucích teplot lépe odpovídá dosavadnímu vývoji. <SourceLink id="DOI_10_1126_sciadv_aaz9549">(Tokarska a kol. 2020, obr. 5 a 6)</SourceLink>
        </p>
        <p>
          Jak velký rozdíl to udělá? Claudia Tebaldi a její kolegové použili tento postup na 38 modelů se středními
          emisemi. Pro roky 2081–2100 jim původně vycházelo oteplení o 2,39 °C vůči letům 1986–2005. Po zapojení měření
          klesl střední odhad na 2,00 °C. Horní mez se posunula z 3,50 na 2,80 °C. Emise i sestava modelů zůstaly
          v obou výpočtech stejné. Dolní dvojice řádků grafu ukazuje, jak znalost minulých teplot změnila střed i rozpětí odhadu. <SourceLink id="DOI_10_5194_esd_12_253_2021">(Tebaldi a kol. 2021, tab. A6)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf-mereni" src={`${mediaPath}/mereni-a-modely.svg`} height={270}
          alt="Při středních emisích se po zapojení měření posunul odhad oteplení z 1,57 na 1,30 °C pro polovinu století a z 2,39 na 2,00 °C pro jeho konec. Výchozí období je 1986–2005."
          dataHref={`${mediaPath}/mereni-a-modely.json`} dataLabel="Stáhnout hodnoty a meze (JSON)">
          Kruh a kosočtverec ukazují střední odhad před zapojením měření a po něm. Úsečky vyznačují rozpětí od 5. do 95. percentilu.
          Všechny čtyři řádky se vztahují k průměru let 1986–2005. Graf Klimatologie.eu podle <SourceLink id="DOI_10_5194_esd_12_253_2021">tabulky A6 studie Tebaldi a kol. (2021, CC BY 4.0)</SourceLink>.
        </ProjectionStudyFigure>
        <h3 id="vysledek-ipcc">Jak z těchto výpočtů vzniklo výsledných 2,7 °C?</h3>
        <p>
          Při sestavování výsledné projekce porovnal Mezivládní panel pro změnu klimatu (IPCC) dvě cesty. Na jedné straně
          stály výpočty klimatických modelů zpřesněné několika postupy pomocí měření. Na druhé straně byl jednodušší
          model výměny tepla mezi povrchem a hlubokým oceánem. V něm vědci využili dva již dříve odvozené údaje
          o citlivosti klimatu na CO₂. Jeden říká, jak moc se Země ohřeje do chvíle, kdy postupně rostoucí koncentrace
          CO₂ dosáhne dvojnásobku. Druhý popisuje oteplení, pokud koncentrace na dvojnásobku zůstane tak dlouho, že se
          novým podmínkám přizpůsobí i hluboký oceán. <SourceLink id={assessment}>(Lee a kol. 2021, oddíl 4.3.4 a obr. 4.11)</SourceLink>
        </p>
        <p>
          Oběma cestám dal IPCC stejnou váhu. Zprůměroval jejich střední odhady a stejně spojil i dolní a horní meze.
          V prostředním scénáři vychází pro konec století oteplení asi o 1,8 °C vůči letům 1995–2014.
          Tehdy už bylo o 0,85 °C tepleji než v letech 1850–1900. Součet po zaokrouhlení dává <strong>2,7 °C
          nad průměrem let 1850–1900</strong>. V následujícím grafu to ukazuje řádek „Střední“ pro roky 2081–2100. <SourceLink id={assessment}>(Lee a kol. 2021, tab. 4.5)</SourceLink>
        </p>
        <WarmingFigure />
        <h2 id="emise">Proč se rozdíl mezi scénáři do konce století zvětší?</h2>
        <p>
          Ve scénáři s nízkými emisemi (SSP1-2.6) svět během století dosáhne čisté nuly u emisí CO₂. V tu chvíli
          lidé z atmosféry odebírají tolik CO₂, kolik ho do ní vypouštějí. Ve scénáři s velmi vysokými emisemi (SSP5-8.5)
          se naopak roční emise do poloviny století zhruba zdvojnásobí. Čím déle tyto dvě cesty trvají, tím více se liší
          celkové množství vypuštěného CO₂. V polovině století dělí střední odhady oteplení obou scénářů
          <strong> 0,7 °C</strong>. Na konci století už je mezi nimi <strong>2,6 °C</strong>. <SourceLink id={table}>(IPCC 2021, rámeček SPM.1, oddíl D.1 a tab. SPM.1)</SourceLink>
        </p>
        <h3 id="zastaveni-emisi">Proč může teplota po zastavení emisí zůstat blízko dosažené hodnoty?</h3>
        <p>
          V nízkém scénáři se teplota mezi polovinou a koncem století změní jen málo. Proč by po zastavení emisí CO₂
          neměla zase rychle klesnout? Andrew MacDougall a jeho kolegové oddělili účinek CO₂ od ostatních vlivů
          v pokusu s osmnácti modely. Nechali koncentraci CO₂ nejprve růst a vypočítali, kolik uhlíku bylo k takovému
          růstu potřeba vypustit. Jakmile součet dosáhl tisíce miliard tun uhlíku, přísun zastavili. Ostatní vnější
          vlivy včetně dalších skleníkových plynů ponechali po celý pokus na předindustriální úrovni. <SourceLink id="DOI_10_5194_bg_17_2987_2020">(MacDougall a kol. 2020, pokus A1)</SourceLink>
        </p>
        <p>
          V modelech začalo CO₂ v atmosféře ubývat, protože jej oceán a pevnina dál pohlcovaly. To působilo na povrch
          ochlazujícím směrem. Současně však oceán odebíral povrchu teplo pomaleji než před zastavením emisí.
          V blízkosti povrchu tak zůstávalo více tepla. Tam, kde se oba účinky téměř vyrovnaly, se teplota změnila
          jen málo. Kolem padesátého roku po zastavení emisí vyšel medián změny −0,05 °C vůči okamžiku zastavení.
          Jednotlivé modely sahaly od ochlazení o 0,36 °C po oteplení o 0,29 °C. Ve skutečném emisním scénáři se
          k tomuto účinku CO₂ přidávají také změny dalších látek v atmosféře. <SourceLink id="DOI_10_5194_bg_17_2987_2020">(MacDougall a kol. 2020, tab. 5 a oddíl 4.1)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf-nulove-emise" src={`${mediaPath}/nulove-emise.svg`} height={270}
          alt="Po zastavení emisí CO₂ se v části modelů povrch dál otepluje, v jiných chladne. Medián změny je po 25 letech −0,01 °C, po 50 letech −0,05 °C a po 90 letech −0,08 °C."
          dataHref={`${mediaPath}/nulove-emise.json`} dataLabel="Stáhnout výsledky 18 modelů (JSON)">
          Nula na svislé ose označuje globální teplotu při zastavení emisí. Každá tenká čára spojuje tři výsledky jednoho
          modelu. Zvýrazněná čára ukazuje medián. U značky 50 je průměr za 40. až 59. rok po zastavení emisí.
          Graf Klimatologie.eu podle <SourceLink id="DOI_10_5194_bg_17_2987_2020">tabulky 5 studie MacDougall a kol. (2020, CC BY 4.0)</SourceLink>.
        </ProjectionStudyFigure>
        <h3 id="starsi-projekce">Co ukázala měření po vydání starších projekcí?</h3>
        <p>
          Zeke Hausfather a jeho kolegové porovnali 17 dříve zveřejněných projekcí s teplotami naměřenými po jejich vydání.
          V deseti případech se vypočítané tempo oteplování v mezích nejistoty shodovalo s pozorovaným. Starší výpočty ovšem
          vycházely z tehdejších představ o tom, jak se změní složení atmosféry. Autoři proto porovnali, jak silný vliv
          člověka na tok záření původní model předpokládal a jaký dnes odvozujeme pro stejnou dobu. Potom spočítali, o kolik
          se Země v modelu i ve skutečnosti oteplila na každý watt tohoto působení na metr čtvereční. Tak našli shodu ve 14 ze 17 případů. Modely tedy
          dokázaly vystihnout teplotní odezvu i v některých případech, kdy se původní předpoklady o budoucím vývoji nenaplnily. <SourceLink id="DOI_10_1029_2019GL085378">(Hausfather a kol. 2020, obr. 2)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Jak číst rozpětí u jednoho scénáře?</summary>
          <p>
            I kdybychom budoucí emise znali, zůstává například nejistota v tom, jak rychle bude oceán přijímat teplo.
            Pro konec století při středních emisích proto IPCC vedle nejlepšího odhadu 2,7 °C uvádí velmi pravděpodobné
            rozpětí 2,1 až 3,5 °C. Jeho hranice odpovídají 5. a 95. percentilu, mezi nimi leží prostředních 90 % odhadu
            pro daný scénář. Jak pravděpodobné je, že svět půjde právě touto emisní cestou, IPCC v této tabulce nehodnotí. <SourceLink id={assessment}>(Lee a kol. 2021, tab. 4.5)</SourceLink>
          </p>
        </details>
        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Při nízkých emisích vychází pro roky 2041–2060 globální oteplení o 1,7 °C a pro roky 2081–2100 o 1,8 °C
            vůči průměru let 1850–1900. Při velmi vysokých emisích jsou odhady pro stejná období 2,4 °C a 4,4 °C.
            V prvním scénáři se tak mezi polovinou a koncem století globální teplota změní jen málo.
            Ve druhém za stejnou dobu přibudou další dva stupně. <SourceLink id={table}>(IPCC 2021, tab. SPM.1)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
