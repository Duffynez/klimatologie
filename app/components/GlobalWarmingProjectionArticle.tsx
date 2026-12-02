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
          V obou grafech se oteplení počítá vůči průměru let 1850–1900. Bod je nejlepší odhad pro daný scénář.
          Vodorovná úsečka vyznačuje prostředních 90 % odhadu při těchto emisích. Obě období mají stejnou stupnici.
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
        <p id="odhad" className="article-prose__intro">
          V letech 2011–2020 bylo u povrchu Země v průměru o 1,09 °C tepleji než v letech 1850–1900.
          Víme to z <Link href="/pozorovani/gmst/#pozorovani">měření teploty</Link> vzduchu na pevnině a povrchové
          vody v oceánech. Vůči stejnému období let 1850–1900 počítá Mezivládní panel pro změnu klimatu (IPCC)
          také budoucí oteplení. Když tedy pro konec století čteme údaj 1,8 °C, první stupeň z této změny už
          teploměry zachytily. <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021)</SourceLink> <SourceLink id={table}>(IPCC 2021, A.1.2 a tab. SPM.1)</SourceLink>
        </p>
        <p>
          Pro další vývoj si vezměme dvě možnosti. V první svět rychle snižuje emise oxidu uhličitého (CO₂).
          Ve druhé polovině století už lidé odebírají z atmosféry tolik CO₂, kolik ho do ní vypouštějí.
          Ve druhé možnosti emise rostou tak rychle, že kolem roku 2050 svět vypouští za rok zhruba dvojnásobek
          toho, co na začátku projekce v roce 2015. Takovým zadáním se říká emisní scénáře. Zahrnují i další
          látky, třeba metan. Pro složení atmosféry odpovídající každému scénáři pak vědci počítají, jak se
          bude měnit teplota povrchu. <SourceLink id={table}>(IPCC 2021, rámeček SPM.1)</SourceLink>
        </p>
        <p>
          Pro polovinu století se počítá průměr za roky 2041–2060. Jednotlivé mimořádně teplé nebo chladné roky pak
          mají na výsledek menší vliv. Při nízkých emisích vychází nejlepší odhad na <strong>1,7 °C</strong>,
          při velmi vysokých na <strong>2,4 °C</strong> nad průměrem let 1850–1900. Teď se podívejme o čtyřicet let dál.
          Pro období 2081–2100 se první odhad posunul jen na <strong>1,8 °C</strong>. Druhý se zvýšil
          na <strong>4,4 °C</strong>. <SourceLink id={table}>(IPCC 2021, tab. SPM.1)</SourceLink>
        </p>
        <WarmingFigure />
        <h2 id="emise">Proč se rozdíl mezi oběma scénáři zvětšuje</h2>
        <p>
          Oxid uhličitý vypuštěný letos se v ovzduší přidává k tomu, který v něm zůstal z dřívějších let.
          Část plynu pohltí pevnina a oceán. Část zůstane v atmosféře, kde ovlivňuje, kolik tepla Země
          vyzáří do vesmíru. Při vyšší koncentraci CO₂ zpočátku uniká méně energie, než kolik jí Země přijímá
          od Slunce. Přebytečná energie se ukládá hlavně v oceánu a teplota u povrchu roste. Tento děj popisujeme
          v článku o <Link className="text-link" href="/mechanismy/energeticka-bilance-zeme/#lidske-pusobeni-princip">energetické bilanci Země</Link>. <SourceLink id="DOI_10_1017_9781009157896_009">(Forster a kol. 2021)</SourceLink>
        </p>
        <p>
          Pro oteplení způsobené CO₂ je proto důležité, kolik ho lidé vypustí celkem. Dokud jsou emise kladné,
          i rok s nižšími emisemi tento součet zvětší. Podle nejlepšího odhadu IPCC připadá na každých dalších
          tisíc miliard tun vypuštěného CO₂ přibližně 0,45 °C oteplení. Pravděpodobné rozpětí je 0,27 až 0,63 °C.
          Při velmi vysokých emisích stačí světu na vypuštění stejného množství CO₂ méně let. Při klesajících
          emisích se tato doba prodlužuje. Proto se v průběhu desetiletí zvětšuje i rozdíl mezi teplotami
          v obou scénářích. <SourceLink id={table}>(IPCC 2021, D.1.1 a obr. SPM.4)</SourceLink>
        </p>
        <p id="zastaveni-emisi">
          Co by se s teplotou stalo, kdyby lidé přestali CO₂ vypouštět úplně? Andrew MacDougall a jeho kolegové
          nechali v osmnácti klimatických modelech nejprve růst koncentraci CO₂. Pak v každém z nich emise naráz
          zastavili. Ostatní vnější vlivy ponechali po celý pokus stejné. O padesát let později se v jednom modelu
          povrch ochladil o 0,36 °C, v jiném se oteplil o 0,29 °C. Uprostřed všech osmnácti výsledků vyšlo
          ochlazení o pouhých 0,05 °C. <SourceLink id="DOI_10_5194_bg_17_2987_2020">(MacDougall a kol. 2020, pokus A1 a tab. 5)</SourceLink>
        </p>
        <p>
          Proč se teplota v tolika modelech změnila jen málo? Po zastavení emisí oceán a pevnina dál odebíraly
          CO₂ z atmosféry. Jak ho ubývalo, mohlo ze Země unikat do vesmíru víc tepelného záření. To povrch
          ochlazovalo. Oceán ale zároveň odváděl teplo z povrchu do hloubky pomaleji než dřív. U povrchu tak
          zůstávalo víc energie. Tam, kde se oba účinky zhruba vyrovnaly, se teplota udržela blízko hodnoty,
          které dosáhla při zastavení emisí. <SourceLink id="DOI_10_5194_bg_17_2987_2020">(MacDougall a kol. 2020, oddíl 4.1)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf-nulove-emise" src={`${mediaPath}/nulove-emise.svg`} height={270}
          alt="Padesát let po zastavení emisí CO₂ sahají změny teploty v osmnácti modelech od −0,36 do +0,29 °C. Prostřední hodnota je −0,05 °C."
          dataHref={`${mediaPath}/nulove-emise.json`} dataLabel="Stáhnout výsledky 18 modelů (JSON)">
          V pokusu se před zastavením emisí uvolnilo přibližně 3 670 miliard tun CO₂. Každá tenká čára
          spojuje tři výsledky jednoho modelu. Nula označuje teplotu při zastavení emisí. Bod u značky 50 ukazuje
          průměr za 40. až 59. rok po jejich zastavení. Silná čára prochází prostředními hodnotami.
          Graf Klimatologie.eu podle <SourceLink id="DOI_10_5194_bg_17_2987_2020">tabulky 5 studie MacDougall a kol. (2020, CC BY 4.0)</SourceLink>.
        </ProjectionStudyFigure>

        <h2 id="starsi-projekce">Jak dopadl odhad z roku 1988</h2>
        <p>
          V roce 1988 zveřejnil James Hansen se spolupracovníky tři křivky globální teploty pro nadcházející
          desetiletí. Všechny spočítali stejným modelem.
          Měnili mimo jiné předpoklad, jak rychle bude v atmosféře přibývat skleníkových plynů.
          Prostřední scénář tehdy považovali za nejpravděpodobnější. Když později Zeke Hausfather s kolegy
          porovnali jeho výsledek s měřením za roky 1988–2017, ukázalo se, že v modelu teplota stoupala
          asi o polovinu rychleji než ve skutečnosti. <SourceLink id="DOI_10_1029_JD093iD08p09341">(Hansen a kol. 1988)</SourceLink> <SourceLink id="DOI_10_1029_2019GL085378">(Hausfather a kol. 2020, obr. 3)</SourceLink>
        </p>
        <p>
          Velkou část rozdílu vysvětlilo to, co se předpokládalo o metanu a některých plynech používaných
          jako chladiva. Jejich množství v ovzduší rostlo pomaleji než v Hansenově scénáři a jejich účinek
          na únik tepla do vesmíru byl proto slabší. Hausfatherův tým pak přepočítal oteplení v modelu
          i v měřeních na každý dodatečný watt na metr čtvereční. Mohl tak porovnat, jak silně se povrch
          ohřál při stejné změně toku energie. V tomto srovnání se výsledek Hansenova modelu s měřením
          v mezích nejistoty shodoval. <SourceLink id="DOI_10_1029_2019GL085378">(Hausfather a kol. 2020, obr. 3)</SourceLink>
        </p>
        <p>
          Celkem vědci prověřili sedmnáct starších projekcí. Deset jich v mezích nejistoty vystihlo, jak rychle
          se po jejich vydání oteplovalo. Když u všech sedmnácti porovnali oteplení připadající na stejnou změnu
          toku energie, s pozorováním se jich shodovalo čtrnáct. <SourceLink id="DOI_10_1029_2019GL085378">(Hausfather a kol. 2020, obr. 2)</SourceLink>
        </p>
        <h2 id="kontrola-mereni">Co už teploměry říkají o konci století</h2>
        <p>
          I dnešní modely mohou spočítat, jak se Země oteplovala v letech, pro která máme měření.
          V letech 1981–2017 ukázaly teploměry růst asi o 0,19 °C za desetiletí. Katarzyna Tokarska a její
          kolegové pro každý model spočítali, jak rychle v něm teplota rostla v témže období.
          Kde rostla rychleji, vycházelo zpravidla větší oteplení
          i do konce století. Z tohoto vztahu mohli vyčíst, které budoucí teploty lépe odpovídají tempu,
          jež už teploměry zaznamenaly. <SourceLink id="DOI_10_1126_sciadv_aaz9549">(Tokarska a kol. 2020, obr. 5 a 6)</SourceLink>
        </p>
        <p id="vysledek-ipcc">
          IPCC porovnal takto zpřesněné výpočty s dalším odhadem založeným na tom, jak citlivě povrch reaguje na
          přibývající CO₂ a jak rychle teplo proniká do oceánu. Oba postupy dostaly stejnou váhu. Ve středním scénáři
          zůstávají roční emise CO₂ do poloviny století zhruba na počáteční úrovni. Pro konec století pak vyšlo
          oteplení o 2,7 °C vůči letům 1850–1900. I při těchto emisích ale zůstává
          například nejistota v tom, kolik tepla přijme hluboký oceán. Velmi pravděpodobné rozpětí proto sahá
          od 2,1 do 3,5 °C. <SourceLink id={assessment}>(Lee a kol. 2021, obr. 4.11 a tab. 4.5)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Jak se počítá odhad 2,7 °C a jeho rozpětí?</summary>
          <p>
            Claudia Tebaldi a její kolegové srovnali 38 modelů pro stejný scénář se středními emisemi.
            Pro roky 2081–2100 jim původně vycházelo oteplení o 2,39 °C vůči období 1986–2005.
            Když využili i naměřené tempo oteplování, střední odhad klesl na 2,00 °C a horní mez z 3,50 na 2,80 °C.
            V tomto grafu se oteplení počítá od teplejšího výchozího období než v hlavním grafu s pěti scénáři.
            <SourceLink id="DOI_10_5194_esd_12_253_2021"> (Tebaldi a kol. 2021, tab. A6)</SourceLink>
          </p>
          <ProjectionStudyFigure id="graf-mereni" src={`${mediaPath}/mereni-a-modely.svg`} height={270}
            alt="Pro konec století střední odhad po zapojení měření klesl z 2,39 na 2,00 °C vůči letům 1986–2005. Horní mez klesla z 3,50 na 2,80 °C."
            dataHref={`${mediaPath}/mereni-a-modely.json`} dataLabel="Stáhnout hodnoty a meze (JSON)">
            Kruh označuje odhad ze samotných modelů, kosočtverec odhad po zapojení měření. Úsečky ukazují
            prostředních 90 % výsledného rozdělení. Graf Klimatologie.eu podle <SourceLink id="DOI_10_5194_esd_12_253_2021">tabulky A6 studie Tebaldi a kol. (2021, CC BY 4.0)</SourceLink>.
          </ProjectionStudyFigure>
          <p>
            IPCC spojil výsledky několika takových výpočtů s odhadem z jednoduššího modelu výměny tepla mezi
            povrchem a hlubokým oceánem. Pro střední emise dostal na konci století přibližně 1,8 °C oteplení
            vůči rokům 1995–2014. Tehdy už bylo o 0,85 °C tepleji než v letech 1850–1900. Po přičtení této změny
            a zaokrouhlení vychází 2,7 °C v hlavním grafu. Úsečka u tohoto bodu vyznačuje prostředních 90 % odhadu
            pro daný scénář. Vypovídá o reakci klimatu za předpokladu těchto emisí. <SourceLink id={assessment}>(Lee a kol. 2021, oddíl 4.3.4 a tab. 4.5)</SourceLink>
          </p>
        </details>
        <p id="shrnuti">
          Děti narozené kolem roku 2050 by při nízkých emisích slavily čtyřicítku na Zemi v průměru
          asi o desetinu stupně teplejší, než byla v době jejich narození. Při velmi vysokých emisích by se
          za stejnou část jejich života planeta oteplila přibližně o dva stupně. <SourceLink id={table}>(IPCC 2021, tab. SPM.1)</SourceLink>
        </p>
      </div>
    </article>
  );
}
