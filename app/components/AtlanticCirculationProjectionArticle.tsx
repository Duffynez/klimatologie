import Image from "next/image";
import Link from "next/link";
import study from "../../public/media/projekce/atlanticka-cirkulace/sila-proudeni.json";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/atlanticka-cirkulace";
const weijer = "DOI_10_1029_2019GL086075";
const smeed = "DOI_10_1002_2017GL076350";
const baker = "DOI_10_1038_s41586_024_08544_0";
const westen = "DOI_10_1126_sciadv_adk1189";
const drijfhout = "DOI_10_1088_1748_9326_adfa3b";
const sv = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

function StrengthFigure() {
  const base = study.projections.referenceMean;
  return (
    <>
      <figure id="graf" className="article-figure max-w-xl">
        <Image className="article-figure__media h-auto" width={440} height={330} unoptimized
          src={`${media}/sila-proudeni.svg`}
          alt="Měření RAPID ukazují 18,8 Sv v letech 2004–2008, 15,9 Sv v letech 2008–2012 a 16,3 Sv v letech 2012–2017. Projekce pro roky 2091–2100 vycházejí na 11,4 Sv při nízkých emisích a 9,4 Sv při velmi vysokých emisích. Svislá čára označuje hranici zhroucení 6 Sv." />
        <figcaption>
          Síla atlantické cirkulace na 26° severní šířky v milionech krychlových metrů vody za sekundu (Sv).
          Kruhy jsou průměry přímých měření pole RAPID za tři období. Kosočtverce ukazují projekci
          pro roky 2091–2100 ze srovnání modelů zúženého podle měření. Úsečka je 95% předpovědní interval. Projekci
          jsme vynesli jako průměr měření z let 2005–2014 ({sv.format(base)} Sv) zmenšený o zeslabení, které
          odhadla studie. Svislá přerušovaná čára označuje hranici 6 Sv, pod kterou studie o možném zhroucení
          považují proudění za zhroucené. Graf Klimatologie.eu podle čísel z
          prací <SourceLink id={smeed}>Smeed a kol. (2018)</SourceLink> a <SourceLink id={weijer}>Weijer a kol. (2020)</SourceLink>,
          obě CC BY 4.0.
        </figcaption>
      </figure>
      <details className="method-details">
        <summary>Číselné hodnoty a postup výpočtu</summary>
        <table className={styles.table}>
          <caption>Zeslabení mezi lety 2005–2014 a 2091–2100 podle studie Weijer a kol. (2020)</caption>
          <thead>
            <tr>
              <th scope="col">Scénář</th>
              <th scope="col">Zeslabení</th>
              <th scope="col">Rozpětí</th>
              <th scope="col">Síla v grafu</th>
            </tr>
          </thead>
          <tbody>
            {study.projections.rows.map(row => (
              <tr key={row.scenario}>
                <th scope="row">{row.label}<small>{row.scenario}</small></th>
                <td>{row.decline} Sv ({row.percent} %)</td>
                <td>{sv.format(row.declineLow)}–{sv.format(row.declineHigh)} Sv</td>
                <td>{sv.format(base - row.decline)} Sv</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Hodnoty zeslabení a jejich rozpětí pocházejí z oddílu 4 studie Weijer a kol. Průměr měření z let 2005–2014
          uvádí stejná studie v oddílu 2.2. Průměry měření za tři období jsou z oddílu 3 studie Smeed a kol.
          Úplný záznam měření RAPID je volně ke stažení v <SourceLink id="DOI_10_5285_3bb1f764_5e6c_4b27_e063_7086abc03b0b">datovém
          archivu BODC</SourceLink>. <a className="text-link" href={`${media}/sila-proudeni.json`} download>Stáhnout data grafu s původem (JSON)</a>
          {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafu (Python)</a>
        </p>
      </details>
    </>
  );
}

export function AtlanticCirculationProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p className="article-prose__intro">
          V horní části Atlantiku proudí teplá a slaná voda od rovníku na sever. V Labradorském a Irmingerově
          moři a v mořích mezi Grónskem a Norskem odevzdá v zimě teplo do ovzduší. Ochlazená slaná voda je hustší
          než voda pod ní, a proto klesá do hloubky. Jako hluboká voda se pak v hloubkách tisíců metrů vrací na jih.
          Oceánografové tento okruh nazývají atlantická meridionální překlápějící cirkulace, zkráceně AMOC.
          „Meridionální“ znamená, že voda proudí ve směru poledníků, tedy mezi jihem a severem. Okruh přenáší
          na sever teplo, které pak ohřívá ovzduší nad severním Atlantikem. Jak se tento přenos tepla projevuje
          v oceánu, popisuje náš <Link className="text-link" href="/mechanismy/pohlcovani-a-presun-tepla-oceanem/#prenos-proudenim">článek
          o přenosu tepla oceánem</Link>. Tato projekce vysvětluje, jak vědci sílu proudění měří, proč modely
          očekávají její pokles a co víme o možnosti, že by se proudění zhroutilo. <SourceLink id={smeed}>(Smeed a kol. 2018)</SourceLink> <SourceLink id={drijfhout}>(Drijfhout a kol. 2025)</SourceLink>
        </p>

        <h2 id="mereni">Jak se měří síla atlantické cirkulace?</h2>
        <p>
          Sílu proudění vyjadřuje objem vody, který za sekundu proteče na sever horní částí oceánu a v hloubce se
          vrací zpět. Jednotkou je sverdrup (Sv), tedy milion krychlových metrů vody za sekundu. Od dubna 2004 ji
          na 26° severní šířky nepřetržitě měří mezinárodní pole přístrojů RAPID. Napříč celým oceánem od Baham
          po africký šelf u Kanárských ostrovů stojí kotvy s čidly teploty, slanosti a tlaku. Z rozdílů hustoty
          vody mezi oběma okraji oceánu vědci vypočítají proudění v otevřeném oceánu. Proud ve Floridském
          průlivu sleduje podmořský kabel, jehož údaje se pravidelně kalibrují měřením z lodí. Proudění vyvolané
          větrem u hladiny dopočítají z údajů o větru. Součet těchto částí dává sílu
          cirkulace. <SourceLink id={smeed}>(Smeed a kol. 2018, oddíl 2)</SourceLink> <SourceLink id="DOI_10_5285_3bb1f764_5e6c_4b27_e063_7086abc03b0b">(Moat a kol. 2025, data RAPID)</SourceLink>
        </p>
        <p>
          David Smeed a jeho kolegové rozdělili prvních třináct let měření na tři období. Do března 2008 činil
          průměr 18,8 Sv. V letech 2008–2012 klesl na 15,9 Sv a v letech 2012–2017 činil 16,3 Sv. Pokles o 2,9 Sv
          mezi prvními dvěma obdobími je větší, než odpovídá přesnosti měření. Roční průměr podle autorů
          známe s přesností asi 0,9 Sv. Nejvíce zeslábl návrat vody v hloubkách 3000–5000 metrů, který byl
          v posledních devíti letech o 30 % slabší než v prvních čtyřech. Autoři zároveň upozorňují, že
          záznam je krátký. Pokles proto může být součástí kolísání, které se opakuje v řádu desetiletí, a sám
          neprokazuje dlouhodobý trend. <SourceLink id={smeed}>(Smeed a kol. 2018, oddíl 3)</SourceLink>
        </p>
        <p>
          Pro dobu před rokem 2004 přímá měření celého průřezu oceánem chybějí. Jens Terhaar a jeho kolegové
          proto hledali veličinu, která sílu proudění prozrazuje nepřímo. V 24 klimatických modelech ověřili,
          že teplo, které oceán severně od dané zeměpisné šířky odevzdá do ovzduší, sleduje změny cirkulace na
          této šířce, pokud se průměruje přes deset a více let. Vztah pak použili na odhady toků tepla
          z reanalýz, tedy z výpočtů, které spojují meteorologická měření s modelem atmosféry. Desetiletý průměr
          síly proudění na 26,5° severní šířky podle nich v letech 1963–2017 nezeslábl. Jiné nepřímé odhady
          založené na teplotě hladiny docházejí k opačnému závěru, jak ukážeme v části o <a className="text-link" href="#varovne-signaly">varovných
          signálech</a>. Dlouhodobý vývoj v minulém století tedy zůstává nejistý. <SourceLink id="DOI_10_1038_s41467_024_55297_5">(Terhaar a kol. 2025)</SourceLink>
        </p>

        <h2 id="modely">Jak modely počítají sílu proudění?</h2>
        <p>
          Klimatický model rozdělí oceán na trojrozměrnou síť buněk a v každé počítá rychlost proudu. Pro sílu
          cirkulace vědci na zvolené zeměpisné šířce sečtou, kolik vody teče na sever napříč celou šířkou
          Atlantiku, a postupují přitom od hladiny do hloubky. Součet nejprve roste, protože nahoře převažuje
          proudění na sever. V hloubce, kde se voda vrací na jih, začne klesat. Největší hodnota tohoto součtu
          udává, kolik vody se v Atlantiku „překlápí“, a odpovídá veličině, kterou měří pole RAPID. <SourceLink id={weijer}>(Weijer a kol. 2020, oddíl 2.1)</SourceLink>
        </p>
        <p>
          Wilbert Weijer a jeho kolegové porovnali touto cestou 27 modelů nejnovějšího mezinárodního srovnání
          CMIP6 s měřením RAPID. Pro roky 2005–2014 vyšel průměr modelů na 17,7 ± 0,8 Sv, měření ukazují
          17,4 ± 0,4 Sv. Shoda průměru však zakrývá velké rozdíly. Jednotlivé modely dávaly od 9,6 do 23 Sv.
          Právě tento rozptyl později autorům pomohl zúžit projekci. <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 2.2 a 3.1)</SourceLink>
        </p>

        <h2 id="proc-slabne">Proč by mělo proudění slábnout?</h2>
        <p>
          Voda v severním Atlantiku klesá do hloubky, jen pokud je hustší než voda pod ní. Hustotu zvyšuje nízká
          teplota a vysoká slanost. Teplejší ovzduší ochlazuje hladinu méně a více srážek nebo tající led přidávají
          sladkou vodu, která slanost snižuje. Obojí dělá povrchovou vodu lehčí a omezuje její klesání. Když
          klesá méně vody, slábne i proudění, které ji na sever přivádí. <SourceLink id="DOI_10_1029_2005GL023209">(Gregory a kol. 2005)</SourceLink>
        </p>
        <p>
          Jonathan Gregory a jeho kolegové v roce 2005 nechali v jedenácti modelech růst koncentraci CO₂ o 1 %
          ročně, až se za 140 let zčtyřnásobila. Cirkulace ve všech modelech postupně slábla, a to o 10 až 50 %.
          V žádném se náhle nezhroutila. V doplňkových pokusech pak autoři zjišťovali, zda zeslabení způsobuje
          hlavně změna toku tepla, nebo sladké vody přes hladinu. Ve všech modelech převážil vliv tepla. Studie
          také ukázala, že modely se silnější výchozí cirkulací slábly více. Tento vztah se později stal
          základem zúženého odhadu z modelů CMIP6. <SourceLink id="DOI_10_1029_2005GL023209">(Gregory a kol. 2005)</SourceLink>
        </p>
        <p>
          Slábnoucí proudění se může samo posilovat. Atlantický okruh přivádí na sever slanou vodu z tropů. Když
          zeslábne, přinese jí méně, voda na hladině se osladí a ještě hůře klesá. Sybren Drijfhout a jeho kolegové
          v modelech CMIP6 zjistili, že právě takové oslazení hladiny bylo hlavní příčinou zániku hlubokého
          promíchávání v severním Atlantiku. Začátek procesu ale podle nich nejspíš spustilo oteplení hladiny.
          Tato zpětná vazba je důvodem, proč se vědci ptají, zda může proudění překročit bod zvratu, za kterým
          by se samo nevrátilo. <SourceLink id={drijfhout}>(Drijfhout a kol. 2025)</SourceLink>
        </p>

        <h2 id="projekce">O kolik proudění zeslábne do konce století?</h2>
        <p>
          Projekce počítají budoucí klima podle scénářů, které popisují možný vývoj emisí skleníkových plynů.
          Nízký scénář SSP1-2.6 předpokládá rychlé snižování emisí, velmi vysoký SSP5-8.5 jejich další růst.
          Podrobněji je představuje <Link className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">projekce
          globálního oteplení</Link>. V sedmnácti modelech, které poskytly výsledky pro více scénářů, byla
          cirkulace v letech 2081–2100 v průměru o 24 % slabší než v letech 1850–2014 při nízkých emisích,
          o 29 % při středních (SSP2-4.5), o 32 % při vysokých (SSP3-7.0) a o 39 % při velmi vysokých emisích.
          Modely CMIP6 tak předpovídají výraznější pokles než jejich předchůdci CMIP5. <SourceLink id={weijer}>(Weijer a kol. 2020, obr. 3 a oddíl 4)</SourceLink>
        </p>
        <p>
          Průměr modelů lze zpřesnit pomocí měření. Weijer a jeho kolegové zjistili, že ve většinové skupině
          modelů, která zahrnovala tři čtvrtiny z nich, platí jednoduchý vztah. Čím silnější cirkulaci model
          počítá pro léta 2005–2014, tím více do konce století zeslábne. Do tohoto vztahu pak dosadili sílu
          naměřenou polem RAPID. Takovému postupu se říká vynořující se omezení (emergent constraint). Měřená
          veličina nemůže sama o sobě říct, jak se bude proudění vyvíjet, ale ukazuje, které modely jsou
          blíže skutečnosti. Mezi lety 2005–2014 a 2091–2100 tak vychází zeslabení o 6 Sv (34 %) při nízkých
          emisích s rozpětím 2,5–9 Sv. Při velmi vysokých emisích vychází 8 Sv (45 %) s rozpětím 6–11 Sv. Menší
          skupina modelů, která uvedenému vztahu neodpovídá, předpovídá zeslabení nejvýše o 5 Sv (28 %). <SourceLink id={weijer}>(Weijer a kol. 2020, obr. 2 a oddíl 4)</SourceLink>
        </p>
        <StrengthFigure />
        <p>
          Graf ukazuje, že i při nízkých emisích by se proudění do konce století podle tohoto odhadu zeslabilo
          asi o třetinu. Rozdíl mezi scénáři je menší než nejistota každého z nich. Ve všech případech však
          vychází proudění silnější než hranice 6 Sv, pod kterou ho studie o možném zhroucení považují za
          zhroucené. Hodnocení Mezivládního panelu pro změnu klimatu (IPCC) z roku 2021 dospělo ke stejnému
          směru. Pokles v 21. století označilo za velmi pravděpodobný ve všech scénářích. <SourceLink id="DOI_10_1017_9781009157896_011">(IPCC 2021, kapitola 9)</SourceLink>
        </p>

        <h2 id="zhrouceni">Může se proudění zhroutit?</h2>
        <p>
          Zhroucením vědci označují přechod do stavu, kdy proudění zeslábne pod zhruba 6 Sv a v severním Atlantiku
          přestane vznikat hluboká voda. Největší překlápění pak leží mělčeji než 200 metrů pod hladinou.
          V takovém stavu by podle modelů přenášel na 26° severní šířky jen 20–40 % dnešního množství tepla.
          Kvůli zpětné vazbě slanosti popsané výše by se proudění nemuselo obnovit, ani kdyby příčina oslabení
          pominula. Zda k tomu může dojít, zkoumají vědci pokusy popsanými dále. <SourceLink id={drijfhout}>(Drijfhout a kol. 2025)</SourceLink> <SourceLink id={baker}>(Baker a kol. 2025)</SourceLink>
        </p>

        <h3 id="pokusy-se-sladkou-vodou">Co ukazují pokusy s přidanou sladkou vodou?</h3>
        <p>
          Stabilitu proudění zkoumají vědci tak, že do severního Atlantiku v modelu uměle přidávají sladkou vodu.
          V mezinárodním srovnání vedeném Laurou Jacksonovou přidávali v osmi modelech CMIP6 po dobu 50 až 100 let
          0,3 Sv sladké vody severně od 50° severní šířky. Autoři sami označují toto množství za nerealisticky
          velké. Cirkulace zeslábla ve všech modelech. Po zastavení přítoku se v polovině modelů obnovila,
          ve druhé polovině zůstala slabá. Neobnovila se tam, kde předtím na 45° severní šířky klesla pod 5 Sv.
          O návratu tedy rozhodoval stav, do kterého se proudění dostalo. <SourceLink id="DOI_10_5194_gmd_16_1975_2023">(Jackson a kol. 2023)</SourceLink>
        </p>
        <p>
          René van Westen a jeho kolegové přidávali sladkou vodu do modelu CESM velmi pomalu, aby mohli sledovat,
          kdy proudění překročí bod zvratu. Kolem 1758. roku simulace cirkulace náhle ztratila stabilitu. Z asi 10 Sv
          klesla během sta let na 2 Sv, přestože přítok sladké vody mezitím vzrostl jen nepatrně. K tomu byl
          potřeba přítok asi 0,6 Sv, tedy podle autorů asi osmdesátkrát více, než dnes odtéká z tajícího
          Grónska. Autoři však upozorňují, že jejich model je pravděpodobně stabilnější než skutečný oceán,
          protože má chyby ve srážkách, hlavně nad Indickým oceánem. <SourceLink id={westen}>(van Westen a kol. 2024)</SourceLink>
        </p>

        <h3 id="varovne-signaly">Lze blížící se zvrat poznat z měření?</h3>
        <p>
          Systém, který se blíží bodu zvratu, se po náhodném vychýlení vrací do původního stavu pomaleji. Jeho
          kolísání proto sílí a sousední hodnoty si jsou podobnější. Peter a Susanne Ditlevsenovi hledali tyto
          znaky v teplotě hladiny subpolárního Atlantiku v letech 1870–2020, kterou použili jako nepřímý ukazatel
          síly proudění. Od teploty této oblasti odečetli dvojnásobek změny průměrné teploty hladiny celé
          Země, aby oddělili vliv globálního oteplení. Ze statistického modelu odhadli, že ke zvratu dojde
          v letech 2025–2095 s 95% spolehlivostí. Výsledek však platí jen za předpokladu, že ukazatel věrně
          sleduje proudění a že se podmínky mění rovnoměrně. Při odečtení jednonásobku globální změny místo
          dvojnásobku se odhad posune asi o 25 let později. <SourceLink id="DOI_10_1038_s41467_023_39810_w">(Ditlevsen a Ditlevsen 2023)</SourceLink>
        </p>
        <p>
          Van Westen a jeho kolegové navrhli jiný ukazatel. Sleduje, kolik sladké vody proudění přenáší přes
          jižní okraj Atlantiku na 34° jižní šířky. V jejich modelu dosáhl tento přenos nejnižší hodnoty asi
          25 let před zvratem, s rozpětím 9–41 let. Reanalýzy ukazují, že se přenos za posledních čtyřicet let
          měnil podobným směrem, jaký modely CMIP6 očekávají v tomto století při vysokých emisích. Záznamy
          jsou ale příliš krátké, aby z nich šlo určit, jak daleko je bod zvratu. <SourceLink id={westen}>(van Westen a kol. 2024)</SourceLink>
        </p>

        <h3 id="modely-cmip6">Co ukazují modely CMIP6?</h3>
        <p>
          Jonathan Baker a jeho kolegové zkoumali 34 modelů CMIP6 v krajním pokusu, kdy se koncentrace CO₂ náhle
          zčtyřnásobí. Po 90 letech byla cirkulace o 20 až 81 % slabší, v průměru o 54 %. V žádném modelu se však
          nezhroutila a ustálila se na slabší síle, která se mezi modely výrazně lišila. Autoři to vysvětlují větry nad Jižním oceánem kolem Antarktidy. Ty vytahují hlubokou vodu k hladině
          a stejné množství vody musí jinde opět klesnout, buď v Atlantiku, nebo v Tichém oceánu. Aby se atlantický
          okruh zhroutil, musela by klesání převzít silná cirkulace v Tichém oceánu. V modelech sice vzniká,
          ale je na to příliš slabá. Autoři proto považují zhroucení v tomto století za nepravděpodobné.
          Zároveň upozorňují, že pokud modely podceňují vznik cirkulace v Tichém oceánu, podceňují i riziko
          zhroucení. <SourceLink id={baker}>(Baker a kol. 2025)</SourceLink>
        </p>
        <p>
          Drijfhout a jeho kolegové prošli projekce CMIP6, které některé týmy prodloužily do let 2300 až 2500.
          Při velmi vysokých emisích proudění po roce 2100 kleslo pod 6 Sv ve všech těchto modelech, v některých
          i při středních nebo nízkých emisích. Sílu přitom počítali jen pod povrchovou promíchanou vrstvou.
          Zhroucení vždy předcházel zánik hlubokého zimního promíchávání
          v Labradorském a Irmingerově moři a v mořích mezi Grónskem a Norskem kolem poloviny tohoto století.
          V měřeních hloubka promíchávání za posledních pět až deset let ve všech těchto oblastech klesá. Autoři
          uvádějí, že může jít o přirozené kolísání, ale pokles odpovídá i tomu, co modely předpovídají. <SourceLink id={drijfhout}>(Drijfhout a kol. 2025)</SourceLink>
        </p>
        <p>
          Obě studie se tedy shodují, že proudění slábne. Liší se v tom, kdy a zda by zeslabení přešlo ve
          zhroucení. Baker a kolegové posuzují stav do 90 let po náhlé změně CO₂, Drijfhout a kolegové období
          po roce 2100. IPCC v roce 2021 uvedl se střední spolehlivostí, že pokles nepřejde ve zhroucení před
          rokem 2100. Pozdější studie ukazují, že odpověď závisí na procesech v Jižním oceánu a v oblastech
          hlubokého promíchávání, které jednotlivé modely zachycují různě. <SourceLink id="DOI_10_1017_9781009157896_011">(IPCC 2021, kapitola 9)</SourceLink>
        </p>

        <h2 id="dusledky">Co by slabší proudění změnilo?</h2>
        <p>
          Katinka Bellomová a její kolegové rozdělili 30 modelů podle toho, jak výrazně v nich po zčtyřnásobení CO₂
          slábne atlantický okruh. V deseti modelech s největším zeslabením klesla cirkulace v průměru o 11,3 Sv
          (54 %), v deseti s nejmenším o 4,8 Sv (29 %). Na každý stupeň globálního oteplení se v první skupině
          oteplila hladina subpolárního severního Atlantiku (50–70° severní šířky) o 0,41 °C, ve druhé o 1,32 °C.
          Slabší proudění tedy oteplování této oblasti brzdí. Podle autorů ochlazuje spíše Evropu než Severní
          Ameriku, posouvá tropický srážkový pás k jihu a proud vzduchu ve výškách k pólu. Autoři proto řadí
          chování cirkulace mezi hlavní zdroje rozdílů mezi modely. Ty se projevují i v regionálních projekcích,
          například v <Link className="text-link" href="/projekce/otepleni-evropy/">projekci oteplení Evropy</Link>. <SourceLink id="DOI_10_1038_s41467_021_24015_w">(Bellomo a kol. 2021, tab. 1)</SourceLink>
        </p>
        <p>
          Zhroucení by mělo výrazně větší důsledky. V modelu van Westena a kolegů se během zhroucení severozápadní
          Evropa ochlazovala o více než 1 °C za desetiletí. Únorová teplota v norském Bergenu klesala asi
          o 3,5 °C za desetiletí. U některých pobřeží Atlantiku stoupla hladina moře o více než 70 cm jen
          v důsledku změny proudění. Jde o výsledek jediného modelu v pokusu s velkým přítokem sladké vody.
          V prodloužených projekcích Drijfhouta a kolegů kleslo teplo, které oceán severně od 45° severní šířky
          odevzdá ovzduší, pod pětinu dnešní hodnoty. <SourceLink id={westen}>(van Westen a kol. 2024)</SourceLink> <SourceLink id={drijfhout}>(Drijfhout a kol. 2025)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem závisí spolehlivost projekce?</h2>
        <p>
          Přímá měření celého průřezu oceánem trvají teprve dvacet let a neodliší spolehlivě dlouhodobý pokles
          od kolísání. Projekce proto stojí na modelech, které se v síle proudění a v jeho stabilitě výrazně liší.
          Zúžený odhad zeslabení závisí na výběru skupiny modelů. Odhady možného zhroucení se rozcházejí podle
          toho, zda vycházejí z nepřímých ukazatelů v měřeních, nebo z modelů s jejich známými chybami.
        </p>
        <details className="method-details">
          <summary>Rozbor hlavních nejistot</summary>
          <p>
            <strong>Krátká měření.</strong> Pole RAPID měří od roku 2004. Smeed a kolegové doložili pokles mezi
            obdobími 2004–2008 a 2008–2012, ale nevyloučili, že jde o kolísání trvající desetiletí. Starší vývoj
            známe jen nepřímo. Odhad z toků tepla přes hladinu pokles od 60. let neukazuje, odhad z teploty
            hladiny naopak ukazuje známky blížícího se zvratu. Oba postupy předpokládají, že vztah odvozený
            v modelech nebo zvolený ukazatel věrně zastupuje skutečné proudění. <SourceLink id={smeed}>(Smeed a kol. 2018)</SourceLink> <SourceLink id="DOI_10_1038_s41467_024_55297_5">(Terhaar a kol. 2025)</SourceLink> <SourceLink id="DOI_10_1038_s41467_023_39810_w">(Ditlevsen a Ditlevsen 2023)</SourceLink>
          </p>
          <p>
            <strong>Zúžení podle měření.</strong> Vztah mezi dnešní silou a budoucím zeslabením platí jen pro
            většinovou skupinu modelů, kterou autoři vybrali shlukovou analýzou. Menší skupina předpovídá slabší
            pokles. Uvedená rozpětí 2,5–9 Sv a 6–11 Sv odrážejí rozptyl kolem přímky, nikoli celou nejistotu
            modelů. <SourceLink id={weijer}>(Weijer a kol. 2020, oddíly 3.2 a 4)</SourceLink>
          </p>
          <p>
            <strong>Stabilita modelů.</strong> Van Westen a kolegové upozorňují, že modely CMIP6 mají chyby ve
            srážkách nad Indickým oceánem. Kvůli nim přenáší cirkulace přes jižní okraj Atlantiku sladkou vodu
            jiným směrem, než ukazují měření. Modely tak mohou být stabilnější než skutečný oceán. Baker
            a kolegové naopak ukazují, že zhroucení brání proces v Jižním oceánu, který modely zachycují. Jejich
            závěr ale stojí na idealizovaných pokusech a v části analýzy jen na sedmi modelech. <SourceLink id={westen}>(van Westen a kol. 2024)</SourceLink> <SourceLink id={baker}>(Baker a kol. 2025)</SourceLink>
          </p>
          <p>
            <strong>Sladká voda z Grónska.</strong> Pokusy s přidanou sladkou vodou používají množství, která
            jejich autoři sami označují za velká nebo nerealistická. Ukazují, jak se modely chovají, pokud
            proudění zeslábne pod určitou mez. Nepředpovídají, kdy k tomu dojde. <SourceLink id="DOI_10_5194_gmd_16_1975_2023">(Jackson a kol. 2023)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion"><p>
          Měření na 26° severní šířky ukazují od roku 2004 průměrnou sílu atlantické cirkulace kolem 17 Sv
          a pokles po roce 2008, jehož dlouhodobost zatím nelze potvrdit. Modely CMIP6 zúžené podle těchto měření
          předpovídají do let 2091–2100 zeslabení asi o 6 Sv (34 %) při nízkých a o 8 Sv (45 %) při velmi
          vysokých emisích. Zhroucení pod 6 Sv v tomto století většina modelových studií nepředpokládá,
          prodloužené projekce a statistické rozbory měření však ukazují, že při vysokých emisích může nastat
          později, nebo podle některých odhadů i dříve. <SourceLink id={weijer}>(Weijer a kol. 2020)</SourceLink> <SourceLink id={drijfhout}>(Drijfhout a kol. 2025)</SourceLink> <SourceLink id="DOI_10_1038_s41467_023_39810_w">(Ditlevsen a Ditlevsen 2023)</SourceLink>
        </p></div>
      </div>
    </article>
  );
}
