import Image from "next/image";
import Link from "next/link";
import estimates from "../../public/media/projekce/globalni-otepleni/spm1.json";
import { SourceLink } from "./SourceLink";
import styles from "./GlobalWarmingProjectionArticle.module.css";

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
          Když říkáme, že se Země oteplila o jeden stupeň, porovnáváme dvě období. Z měření nad pevninou a oceánem
          víme, že v letech 2011–2020 bylo u povrchu Země v průměru o 1,09 °C tepleji než v letech 1850–1900.
          Právě k tomuto staršímu období se vztahují i údaje o budoucím oteplení. Část změny už tedy známe
          z <Link href="/pozorovani/gmst/#pozorovani">pozorování globální teploty</Link>. <SourceLink id={table}>(IPCC 2021, oddíl A.1.2 a tab. SPM.1)</SourceLink>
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
          Takovému zadání říkají scénář. Vezměme prostřední z pěti scénářů IPCC, označený SSP2-4.5. V něm svět
          do poloviny století vypouští každý rok zhruba tolik CO₂ jako na začátku projekce. Modely pak počítají,
          jak se při odpovídajícím složení atmosféry mění tok energie, kolik tepla přijímá oceán a jak se vyvíjí teplota u povrchu.
          Pro polovinu století vědci průměrují teplotu za roky 2041–2060, pro konec století za roky 2081–2100.
          Jednotlivé horké či chladné roky tak mají na výsledek menší vliv. <SourceLink id={table}>(IPCC 2021, rámeček SPM.1 a tab. SPM.1)</SourceLink>
        </p>
        <p>
          I při stejných emisích vychází některým modelům větší oteplení než jiným. Vodítko k tomu, jak velkou změnu čekat,
          dává minulost. Vědci spočítali i oteplení za dobu, pro kterou máme měření. Z toho, jak dobře jednotlivé výpočty
          zachytily naměřený růst teploty, získali užší rozpětí budoucího oteplení. Druhý odhad sestavili s jednodušším
          modelem výměny tepla mezi povrchem a hlubokým oceánem. Z dřívějších výzkumů převzali dva odhady. První říká,
          o kolik se Země oteplí do chvíle, kdy postupně rostoucí koncentrace CO₂ dosáhne dvojnásobku. Druhý říká, kam až
          teplota vystoupá, pokud koncentrace na dvojnásobku zůstane a také hluboký oceán má čas se prohřát. <SourceLink id={assessment}>(Lee a kol. 2021, oddíl 4.3.4 a obr. 4.11)</SourceLink>
        </p>
        <p>
          Oběma postupům dal IPCC stejnou váhu. Zprůměroval jejich dva střední odhady a stejně spojil i obě dolní a obě
          horní hranice. Ve scénáři se středními emisemi vychází pro konec století další oteplení asi o 1,8 °C oproti
          letům 1995–2014. V těchto letech už ale bylo o 0,85 °C tepleji než v letech 1850–1900. Po započtení obou částí
          vychází přibližně <strong>2,7 °C nad průměrem let 1850–1900</strong>. Tuto hodnotu v grafu najdete na řádku
          „Střední“ pro období 2081–2100. <SourceLink id={assessment}>(Lee a kol. 2021, tab. 4.5)</SourceLink>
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
