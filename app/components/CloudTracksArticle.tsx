import type { ReactNode } from "react";
import ArticleFigure from "@/app/components/ArticleFigure";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";
import styles from "./CloudTracksArticle.module.css";

const media = "/media/stopy-v-oblacich";

export function CloudTracksArticle({ beforeSources }: { beforeSources?: ReactNode }) {
  return <article className="article-layout"><div className="article-prose">
    <h2 id="co-pozorujeme">Co je stopa v oblaku</h2>
    <p className="article-prose__intro">Lodní stopa je protáhlá oblast oblačnosti s odlišnými vlastnostmi, která sleduje pohyb lodních emisí v atmosféře. Často ji vidíme jako jasnější pruh v nízkém oblaku nad oceánem. Podobné pruhy a rozsáhlejší oblasti lze rozpoznat také po větru od některých průmyslových zdrojů. Vedle jejich jasu sledujeme počet a velikost kapek i množství kapalné vody (<SourceLink id="DOI_10_1175_Durkee_2000_TIOSPA">Durkee a kol. 2000</SourceLink>, <SourceLink id="DOI_10_1038_s41586_019_1423_9">Toll a kol. 2019</SourceLink>).</p>
    <p>Počet kapek vyjadřujeme například na centimetr krychlový vzduchu. Jejich velikost udáváme v mikrometrech, tedy miliontinách metru. Často se uvádí <em>efektivní poloměr</em>: souhrnná velikost, která při průměrování přikládá větším kapkám větší váhu podle jejich průřezu. Nejde o poloměr jediné vyfotografované kapky (<SourceLink id="DOI_10_1175_Durkee_2000_TIOSPA">Durkee a kol. 2000, oddíl 4a1</SourceLink>). Najdeme jej i v družicových produktech (<SourceLink id="WEB_NASA_CERES_SSF_Ed4A_DQS">NASA: přehled kvality dat CERES SSF</SourceLink>).</p>
    <p>Odrazivost neboli albedo je podíl dopadajícího slunečního záření, který se vrací vzhůru. Pozorování z vesmíru zahrnuje také vliv vzduchu nad oblakem. Níže proto pracujeme s odrazivostí oblačné oblasti, jak se jeví na horním okraji atmosféry. Rozdíl 1 procentního bodu by znamenal například změnu odrazivosti z 35 % na 36 % (<SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023, dodatek A1</SourceLink>).</p>
    <ArticleFigure
      link={media + "/atlantic-2018-nasa.jpg"}
      linkLabel="Otevřít snímek lodních stop"
      src={media + "/atlantic-2018-nasa.jpg"}
      width={720}
      height={480}
      alt="Družicový snímek Atlantiku západně od Portugalska a Španělska. Nízkou oblačnost protínají jasnější, zakřivené a vzájemně se křížící lodní stopy.">
      Atlantik západně od Pyrenejského poloostrova, 16. ledna 2018. Přístroj MODIS na družici Aqua, zobrazení v přirozených barvách. Jasné pruhy jsou změny oblačnosti, nikoli pěnové brázdy na hladině. Snímek sám neukazuje počet kapek ani velikost klimatického účinku.
          <FigureSource>
            Jeff Schmaltz, LANCE/EOSDIS Rapid Response, NASA Earth Observatory. Snímek NASA je volně použitelný s uvedením původu. <SourceLink id="IMAGE_NASA_ship_tracks_2018">NASA 2018</SourceLink>
          </FigureSource>
    </ArticleFigure>

    <h2 id="historie">Historie pozorování stop v oblacích</h2>
    <p>Neobvyklé čáry se objevovaly už na družicových snímcích v šedesátých letech. Samotné snímky ale neříkaly, jak se uvnitř pruhu změnily kapky. Přímá letecká měření tuto možnost rozšířila. V červnu 1994 se u Kalifornie uskutečnila kampaň MAST, která spojila lodě, letadla, vzducholoď a družice. Během sledování 42 lodí vznikla rozpoznatelná stopa u poloviny z nich. Soubor tak zahrnoval i důležité případy bez stopy (<SourceLink id="DOI_10_1175_Durkee_2000_TIOSPA">Durkee a kol. 2000</SourceLink>).</p>
    <p>Družice později umožnily hledat stopy soustavně na velkých plochách. Yuan a kolegové zpracovali snímky přístroje MODIS na družici Aqua za roky 2003–2020 pomocí automatického rozpoznávání. Jejich ukazatelem je podíl obrazových bodů nízké oblačnosti přiřazených ke stopám. Tento podíl se liší od počtu lodí i od celkového podílu oblohy pokrytého oblaky (<SourceLink id="DOI_10_1126_sciadv_abn7988">Yuan a kol. 2022</SourceLink>).</p>

    <h2 id="mereni">Jak z přístrojů získáme srovnatelné údaje</h2>
    <p>Letadlo může přímo protnout stopu a potom okolní oblak. Optické sondy zaznamenávají jednotlivé kapky procházející měřeným objemem vzduchu a rozdělují je podle velikosti. Další přístroje určují částice v emisích, množství kapalné vody, teplotu a vlhkost. Opakované průlety pomáhají odlišit úzkou stopu od proměn celého oblaku (<SourceLink id="DOI_10_1175_Hobbs_2000_EFSWRT">Hobbs a kol. 2000, přístroje a postup</SourceLink>).</p>
    <p>Družice jednotlivé kapky nerozliší. Zaznamenává záření v různých spektrálních pásmech. Některá pásma jsou citlivá především na množství rozptylující vody, jiná také na velikost kapek. Naměřené kombinace se porovnávají s výpočty průchodu záření oblakem. Tak vzniká odhad velikosti kapek pro celý obrazový bod (<SourceLink id="DOI_10_1029_2012JD017655">Zhang a kol. 2012, oddíly 1 a 2.1</SourceLink>). V produktech programu CERES se k němu využívají měření MODIS, zatímco radiační přístroj CERES přispívá měřením záření potřebným k určení energetických toků (<SourceLink id="WEB_NASA_CERES_SSF_Ed4A_DQS">NASA: přehled kvality dat CERES SSF</SourceLink>). Principy rozebírají metody <a href="/metody/opticke-a-multispektralni-snimkovani/#spektralni-pasma">multispektrálního snímkování</a> a <a href="/metody/mereni-radiacnich-toku/#druzicova-bilance">měření radiačních toků</a>.</p>
    <p>Pro dlouhodobé porovnání je třeba sjednotit prostor i čas. Diamondova analýza používá měsíční produkt CERES SSF1deg Edition 4A v síti 1° × 1°. Sleduje oblast od 18° do 8° jižní šířky a od 13° západní do 8° východní délky. Zdejší lodní koridor prochází rozsáhlou nízkou oblačností. V grafu níže jsou vybrány měsíce září až listopad a tříleté průměry (<SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023</SourceLink>).</p>
    <p>Výsledek neporovnává jen průměr „před rokem 2020“ a „po něm“. Nejdříve se z okolí lodního koridoru odhadne, jaké by byly jeho oblaky bez místních lodních emisí. Statistický postup využívá polohu a podle zvoleného modelu také teplotu moře, vítr a uspořádání teploty ve spodní atmosféře. Teprve rozdíl mezi pozorovaným koridorem a tímto odhadem se porovnává mezi obdobími. Odhad bez lodí tedy není druhým přímým měřením (<SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023, dodatky A2–A4</SourceLink>).</p>

    <h2 id="data">Která data lze otevřít</h2>
    <p><SourceLink id="DATA_Diamond_2023_7864530">Diamondův veřejný archiv, verze 20230426</SourceLink>, obsahuje zpracované vstupy CERES a výsledné mapy pro roky 2002–2022. Zvlášť ukládá pozorovanou hodnotu, odhad bez lodí a simulace používané k vyčíslení nejistoty. Soubory rozlišují celoroční průměr a září až listopad. Název s rokem 2020 znamená období 2020–2022, nikoli jediný rok. Kód analýzy zveřejňuje <SourceLink id="CODE_Diamond_2023_8165409">archiv verze příslušné k publikaci</SourceLink>.</p>
    <p>Pro zdejší graf zpřístupňujeme přepis čísel z doplňkové tabulky S1 a skript pro jeho vykreslení. Přepis obsahuje sedm tříletých odhadů pro každou ze dvou veličin a jejich 95% intervaly spolehlivosti. Není to původní řada jednotlivých družicových měření. Popis podkladů uvádí původ, výběr a význam sloupců (<SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023, doplněk</SourceLink>).</p>
    <FileList files={[
      { href: media + "/diamond-2023-table-s1.csv", label: "Přepis čísel z doplňkové tabulky S1" },
      { href: media + "/reproduce.py", label: "Skript pro vykreslení grafu" },
      { href: media + "/podklady.txt", label: "Popis původu, výběru, sloupců a licence" },
    ]} />

    <h2 id="vysledky">Co měření ukazují</h2>
    <p>V jednotlivých stopách se počet kapek a jejich velikost mohou výrazně lišit od okolí. Například v jednom případu kampaně MAST se koncentrace zvýšila přibližně ze 70 na 150 kapek v cm³ a efektivní poloměr klesl z asi 9 na 4–6 µm. Jsou to místní hodnoty konkrétního oblaku, nikoli průměr všech lodních stop (<SourceLink id="DOI_10_1175_Durkee_2000_TIOSPA">Durkee a kol. 2000, oddíl 4d</SourceLink>).</p>
    <p>V atlantském koridoru byl během září až listopadu 2017–2019 efektivní poloměr o 0,46 µm menší než v odhadu bez lodí. V letech 2020–2022 byl menší už jen o 0,16 µm. Obě odhadovaná zmenšení mají 95% interval, který nezasahuje k nule. Rozdíl vůči okolním podmínkám tedy zůstal zachován, ale zeslábl (<SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023, tabulka S1</SourceLink>).</p>
    <ArticleFigure id="graf-koridor" className={`article-figure ${styles.graphFigure}`}
      scroll={{ className: styles.graphScroll, tabIndex: 0, role: "region", "aria-label": "Graf kapek a odrazivosti, na úzké obrazovce posuvný do stran" }}
      link={media + "/diamond-2023.png"}
      linkLabel="Otevřít graf změn kapek a odrazivosti v plné velikosti"
      src={media + "/diamond-2023.png"}
      width={2160}
      height={1224}
      alt="Dva panely porovnávají lodní koridor s odhadem bez lodí v sedmi tříletých obdobích od 2002–2004 do 2020–2022. Zmenšení poloměru je ve všech obdobích nenulové a naposledy nejslabší. Zvýšení odrazivosti je v posledním období také nejmenší, jeho interval však zahrnuje nulu.">
      Září až listopad v jádru koridoru jihovýchodního Atlantiku, vymezeného v analýze mezi 18° a 8° jižní šířky. Body jsou publikované odhady rozdílu „koridor minus odhad bez lodí“, úsečky jejich 95% intervaly spolehlivosti. Vlevo záporná hodnota znamená menší kapky, vpravo kladná vyšší odrazivost. Oranžové období 2020–2022 následuje po změně pravidel pro palivo. Graf zobrazuje statisticky zpracované družicové údaje.
          <FigureSource>
            Překreslení Klimatologie.eu podle tabulky S1, CC BY 4.0. <SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023</SourceLink>
          </FigureSource>
          <FigureFiles files={[{ href: media + "/diamond-2023-table-s1.csv", label: "data" }, { href: media + "/reproduce.py", label: "skript" }]} />
    </ArticleFigure>
    <p>Odhad zvýšení odrazivosti klesl mezi těmito obdobími z 0,83 na 0,36 procentního bodu. U druhé hodnoty je ale 95% interval od −0,004 do +0,71 procentního bodu, takže zahrnuje i nulový rozdíl. Pozorujeme proto jasnější změnu velikosti kapek než změnu odrazivosti. Ani jeden z těchto ukazatelů není přímo změnou teploty oceánu nebo celé Země (<SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023, tabulka S1</SourceLink>).</p>
    <p>Výsledek pro kapalnou vodu je pestřejší. Toll a spoluautoři porovnávali oblaka u průmyslových zdrojů a požárů s okolím a s dřívějšími soubory lodních a sopečných stop. Zjistili místní přírůstky i úbytky vody. Vrstvovitá oblaka nad pevninou se v průměru nechovala stejně jako lodní stopy nad oceánem. Proto nelze každému pozorovanému zmenšení kapek automaticky připsat stejnou změnu celého oblaku (<SourceLink id="DOI_10_1038_s41586_019_1423_9">Toll a kol. 2019</SourceLink>).</p>

    <h2 id="porovnani">Jak se jednotlivé postupy doplňují</h2>
    <p>Letadlo přímo vzorkuje kapky, ale jen v omezeném prostoru a čase. Družice pokrývá rozsáhlé oblasti, velikost kapek však odvozuje ze záření. Shoda obou postupů podporuje existenci změny uvnitř stop. Jejich konkrétní číselné rozdíly nesrovnáváme jako tutéž veličinu v témže oblaku: kalifornské průlety z roku 1994 a atlantské tříleté průměry zachycují jiná místa, období i prostorové měřítko (<SourceLink id="DOI_10_1175_Durkee_2000_TIOSPA">Durkee a kol. 2000</SourceLink>, <SourceLink id="DOI_10_5194_acp_22_641_2022">Christensen a kol. 2022</SourceLink>).</p>
    <p>Automatické rozpoznávání stop a analýza celého koridoru odpovídají na různé otázky. První hledá rozpoznatelné pruhy, druhá také změny, které nemusí být na snímku nápadné. Družicové studie přitom částečně sdílejí přístrojovou rodinu MODIS a předpoklady odvozování vlastností kapek. Jejich shoda proto nemá stejnou nezávislost jako porovnání družice s odběrem přímo v oblaku (<SourceLink id="DOI_10_1126_sciadv_abn7988">Yuan a kol. 2022</SourceLink>, <SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023</SourceLink>).</p>
    <p>Hlavní nejistoty souvisejí s výběrem viditelných stop, s družicovým odhadem kapek a se statistickým srovnáním s okolím. Časový vývoj jedné oblasti proto nepředstavuje univerzální údaj pro všechny oblaky (<SourceLink id="DOI_10_5194_acp_22_641_2022">Christensen a kol. 2022</SourceLink>).</p>
    <details className="method-details"><summary>Podrobný rozbor nejistot</summary>
      <p>Rozpoznatelná lodní stopa zvýhodňuje situace s výrazným kontrastem. Méně nápadné změny mohou chybět v počtu stop, i když se vlastnosti kapek změnily. Automatický detektor navíc může některé pruhy přehlédnout nebo chybně přiřadit (<SourceLink id="DOI_10_1126_sciadv_abn7988">Yuan a kol. 2022</SourceLink>).</p>
      <p>Odvození velikosti kapek ze záření závisí na předpokladech o oblaku. CERES například počítá s jedinou vrstvou tvořenou buď vodou, nebo ledem (<SourceLink id="WEB_NASA_CERES_SSF_Ed4A_DQS">NASA: přehled kvality dat CERES SSF, s. 6</SourceLink>). Výsledek může posunout také střídání tenkých a hustých míst uvnitř jednoho obrazového bodu nebo členitý tvar oblaku, jehož části se navzájem osvětlují a stíní (<SourceLink id="DOI_10_1029_2012JD017655">Zhang a kol. 2012, oddíl 2</SourceLink>). Proto nelze družicový efektivní poloměr bez rozmyslu zaměnit s jednoduchým průměrem všech kapek změřených letadlem.</p>
      <p>V atlantské analýze pocházejí vlastnosti oblačnosti z dopoledního přeletu Terry přibližně v 10.30 místního času. Přepočet radiačních toků mění polohu Slunce během dne, ale předpokládá zachování těchto vlastností oblaku. Nezachycuje tak celý jeho denní vývoj. Publikované intervaly vyjadřují nejistotu zvoleného statistického postupu, nejsou součtem všech myslitelných chyb (<SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023, dodatek A</SourceLink>).</p>
    </details>

    <h2 id="shrnuti">Shrnutí</h2>
    <div className="article-observation-summary"><p>V některých oblacích za loděmi a průmyslovými zdroji pozorujeme odlišný jas, počet a velikost kapek i množství kapalné vody. Letecká měření lodních stop ukazují více menších kapek než v okolí. V koridoru jihovýchodního Atlantiku zeslábl mezi obdobími 2017–2019 a 2020–2022 zářijový až listopadový rozdíl efektivního poloměru vůči odhadu bez lodí z −0,46 na −0,16 µm. Odhad zvýšení odrazivosti současně klesl z 0,83 na 0,36 procentního bodu, u druhé hodnoty však 95% interval zahrnuje nulu. Množství kapalné vody se v různých stopách mění oběma směry.</p></div>

    {beforeSources}

    <h2 id="prameny">Zdroje a data</h2>
    <div className="article-source-groups">
      <section><h3>Měření a jeho vyhodnocení</h3><ul>
        <li><SourceLink id="DOI_10_1175_Durkee_2000_TIOSPA">Durkee a kol. 2000: kampaň MAST a změny kapek</SourceLink></li>
        <li><SourceLink id="DOI_10_1175_Hobbs_2000_EFSWRT">Hobbs a kol. 2000: přístroje a měření emisí</SourceLink></li>
        <li><SourceLink id="DOI_10_1029_2012JD017655">Zhang a kol. 2012: družicový odhad velikosti kapek a jeho zkreslení</SourceLink></li>
        <li><SourceLink id="WEB_NASA_CERES_SSF_Ed4A_DQS">NASA: přehled kvality dat CERES SSF Edition 4A</SourceLink></li>
        <li><SourceLink id="DOI_10_1126_sciadv_abn7988">Yuan a kol. 2022: globální výskyt lodních stop</SourceLink></li>
        <li><SourceLink id="DOI_10_5194_acp_23_8259_2023">Diamond 2023: atlantský koridor, včetně doplňkových tabulek</SourceLink></li>
        <li><SourceLink id="DOI_10_1038_s41586_019_1423_9">Toll a kol. 2019: pozorované změny kapalné vody</SourceLink></li>
        <li><SourceLink id="DOI_10_5194_acp_22_641_2022">Christensen a kol. 2022: porovnání experimentů a jejich omezení</SourceLink></li>
      </ul></section>
      <section><h3>Data a obrazové podklady</h3><ul>
        <li><SourceLink id="DATA_Diamond_2023_7864530">Diamond: archiv zpracovaných dat, verze 20230426</SourceLink> a <SourceLink id="CODE_Diamond_2023_8165409">archiv kódu</SourceLink></li>
        <li><SourceLink id="IMAGE_NASA_ship_tracks_2018">NASA: snímek Atlantiku ze 16. ledna 2018</SourceLink></li>
        <li>Číselné podklady grafu, vykreslovací skript a popis původu a licence jsou v oddíle <a href="#data">Která data lze otevřít</a>, CC BY 4.0</li>
      </ul></section>
    </div>
  </div></article>;
}
