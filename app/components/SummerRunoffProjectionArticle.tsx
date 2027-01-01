import type { ReactNode } from "react";
import { FigureSource, FileList } from "./FileLinks";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { StudyCardsTable } from "./StudyCardsTable";
import { SourceLink } from "./SourceLink";

const media = "/media/projekce/letni-prutok";
const observation = "/pozorovani/snehova-pokryvka-a-permafrost/";
const mechanism = "/mechanismy/vznik-a-zanik-snehove-pokryvky-na-sousi/";
const jenicek2021 = "DOI_10_1016_j_ejrh_2021_100899";
const jenicekLedvinka = "DOI_10_5194_hess_24_3475_2020";
const jenicek2016 = "DOI_10_5194_hess_20_859_2016";
const vlach = "DOI_10_3390_w12123575";
const muelchiRegime = "DOI_10_5194_hess_25_3071_2021";
const muelchiLow = "DOI_10_5194_hess_25_3577_2021";
const weingartner = "DOC_Weingartner_Schwanbeck_2020_Niedrigwasser";
const marx = "DOI_10_5194_hess_22_1017_2018";

type FigureFile = { href: string; label: string };
type FigureProps = { id: string; file: string; height: number; alt: string; files?: FigureFile[]; children: ReactNode };

const figureFiles: FigureFile[] = [
  { href: `${media}/data.json`, label: "data" },
  { href: `${media}/graf.py`, label: "skript" },
];

function Figure({ id, file, height, alt, files = figureFiles, children }: FigureProps) {
  return (
    <ProjectionStudyFigure id={id} src={`${media}/${file}.svg`} height={height} alt={alt} files={files}>
      {children}
    </ProjectionStudyFigure>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Výsledky studií, které počítají jinou veličinu nebo vůči jinému období</caption>
      <thead>
        <tr>
          <th scope="col">Studie a území</th>
          <th scope="col">Výsledek</th>
          <th scope="col">Veličina</th>
          <th scope="col">Výchozí období</th>
          <th scope="col">Podmínka a cílové období</th>
          <th scope="col">Co vyjadřuje rozpětí</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Jeníček a kol. 2021<small>59 povodí v Česku</small></th>
          <td>−29 % a −68 %</td>
          <td>Největší zásoba vody ve sněhu</td>
          <td>1980–2005</td>
          <td>Nízké a velmi vysoké emise, 2070–2099</td>
          <td>Mezi 17 klimatickými řetězci −13 až −76 %, nízké emise mají jediný řetězec</td>
        </tr>
        <tr>
          <th scope="row">Jeníček a kol. 2021<small>59 povodí v Česku</small></th>
          <td>Průtok v mnoha povodích beze změny nebo mírně vyšší, nedostatek vody v suchých variantách výrazně roste</td>
          <td>Průtok v červnu až říjnu a nedostatek vody v létě</td>
          <td>1980–2005</td>
          <td>Všechny řetězce, 2070–2099</td>
          <td>Studie čísla uvádí jen v obrázcích</td>
        </tr>
        <tr>
          <th scope="row">Muelchi a kol. 2021a<small>93 povodí ve Švýcarsku</small></th>
          <td>−6 % a −35 %</td>
          <td>Průměrný průtok v červnu až srpnu</td>
          <td>1981–2010</td>
          <td>Nízké a velmi vysoké emise, 2070–2099</td>
          <td>Rozdíly mezi povodími, od nejnižší po nejvyšší hodnotu −26 až +4 % a −59 až −16 %</td>
        </tr>
        <tr>
          <th scope="row">Muelchi a kol. 2021a<small>93 povodí ve Švýcarsku</small></th>
          <td>−7 %, −13 % a −23 %</td>
          <td>Průměrný průtok v červnu až srpnu</td>
          <td>1981–2010</td>
          <td>Globální oteplení o 1,5, 2 a 3 °C</td>
          <td>Průměr povodí, rozpětí v textu neuvedeno</td>
        </tr>
        <tr>
          <th scope="row">Muelchi a kol. 2021b<small>93 povodí ve Švýcarsku</small></th>
          <td>−40 %</td>
          <td>Nejmenší sedmidenní průtok v květnu až říjnu</td>
          <td>1981–2010</td>
          <td>Velmi vysoké emise, 2070–2099</td>
          <td>Průměr povodí, nejhlubší pokles −74 %, ve třech vysokohorských povodích růst</td>
        </tr>
        <tr>
          <th scope="row">Marx a kol. 2018<small>Evropa, řeky nad 1 000 km²</small></th>
          <td>Alpská oblast +22 až +45 %, kontinentální −4 až −19 %</td>
          <td>Průtok překročený v 90 % dní roku (Q90)</td>
          <td>1971–2000</td>
          <td>Globální oteplení o 1,5, 2 a 3 °C</td>
          <td>Souhrn 45 výpočtů, podíl klimatických a hydrologických modelů na nejistotě v tabulce 4 studie</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function SummerRunoffProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          V horských povodích Česka se do let 2070–2099 zmenší největší zimní zásoba vody ve sněhu v průměru o 29 %
          při nízkých emisích a o 68 % při velmi vysokých emisích, vždy oproti letům 1980–2005. Průtok od června
          do října se přitom v mnoha povodích nemění nebo mírně roste, protože většina klimatických výpočtů přidává
          trochu srážek. Výrazně ale roste letní nedostatek vody v řekách ve variantách se suchým létem.
          O letní vodě v českých horských řekách rozhoduje hlavně letní déšť, sníh jeho nedostatek jen zčásti
          tlumí <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 3.1 až 3.3)</SourceLink>.
        </p>
        <p>
          Kde léto živí vysoko položený sníh a ledovce, ubývá letní vody mnohem víc. Ve švýcarských povodích klesne
          průměrný průtok v červnu až srpnu o 6 % při nízkých emisích a o 35 % při velmi vysokých emisích, v obou
          případech v letech 2070–2099 oproti letům 1981–2010 <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíl 4.1)</SourceLink>.
        </p>
        <p>
          Jedno číslo proto odpověď nedává. Sníh a letní průtok spojuje podzemní voda, kterou jarní tání doplní
          a která potom v létě mezi dešti napájí řeky. Jak velký díl letní vody na sněhu závisí, se liší podle
          nadmořské výšky. Výklad proto vede od měření přes to, jak sníh a déšť letní průtok řídí, k výpočtu
          projekce a k jejím výsledkům pro Česko a pro Alpy. Hlavní česká čísla pocházejí z jediné modelové studie.
          Scénář nízkých emisí v ní stojí na jediném klimatickém výpočtu, a proto jeho výsledek neukazuje rozdíly
          mezi modely <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.3 a tabulka 2)</SourceLink>.
        </p>

        <h2 id="vychozi-stav">Nejmenší průtoky horských řek se přesouvají ze zimy do léta</h2>
        <p>
          Průtok je objem vody, který proteče profilem řeky za sekundu. Vodoměrné stanice ho měří denně a z jejich
          záznamů lze poznat, kdy v roce bývá v řece nejméně vody. Vojtěch Vlach a jeho kolegové prošli denní průtoky
          ve 15 málo ovlivněných povodích v příhraničních horách Česka a sousedních částí Německa z let 1968 až 2019.
          Zjišťovali, zda nejmenší průtoky roku přicházejí převážně v zimě, nebo v létě. V osmi povodích se během
          sledovaného období převaha nejmenších průtoků přesunula ze zimy do léta{" "}
          <SourceLink id={vlach}>(Vlach a kol. 2020, obr. 2 a tabulka 3)</SourceLink>.
        </p>
        <p>
          Posun byl nejvýraznější v povodích s průměrnou nadmořskou výškou 800 až 1 000 m. Povodí nad 1 000 m zůstala
          téměř beze změny a autoři to spojují s nízkou teplotou a vydatnější sněhovou pokrývkou <SourceLink id={vlach}>(Vlach a kol. 2020, oddíl 2.2, tabulky 3 až 5, obr. 4)</SourceLink>.
        </p>
        <p>
          Období, kdy průtok
          klesne pod hranici překračovanou v 95 % dní, přichází v posledním třicetiletí záznamu v průměru o 28 dní
          dřív než v prvním. Nejmenší průtoky od dubna do listopadu přitom průkazně klesaly jen v pěti povodích. Měření tedy ukazují hlavně změnu ročního rytmu, méně
          jednoznačně úbytek letní vody <SourceLink id={vlach}>(Vlach a kol. 2020, oddíl 2.2, tabulky 3 až 5, obr. 4)</SourceLink>.
        </p>
        <p>
          Jak velký díl řek pochází ze sněhu, měřením přímo zjistit nejde. Kapka vody v řece neprozradí, zda spadla
          jako sníh, nebo jako déšť. Michal Jeníček a Ondřej Ledvinka proto použili hydrologický model nastavený
          podle měření v 59 horských povodích Česka z let 1980 až 2014. Model sledoval každou dávku vody od sněžení
          po odtok. Z tajícího sněhu podle něj pochází 17 až 42 % ročního odtoku, v průměru 26 %. Jako sníh přitom
          spadne v průměru jen asi pětina srážek <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020, abstrakt a oddíl 3.2)</SourceLink>.
        </p>
        <p>
          Zásobu sněhu vyjadřuje jeho vodní hodnota, tedy výška vody v milimetrech, která by vznikla roztáním celé
          pokrývky. Jak se měří, popisuje <a className="text-link" href={`${observation}#vodni-hodnota`}>oddíl o vodní hodnotě sněhu</a>.
          V českých povodích této studie se průměrná největší roční zásoba pohybuje od 35 do 664 mm podle polohy
          a výšky povodí <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020, oddíl 2.1 a tabulka 1)</SourceLink>.
        </p>
        <p>
          Celý článek vyjadřuje změny v procentech hodnoty výchozího období. Letním průtokem rozumíme
          průměrný průtok v červnu až srpnu. Nízké průtoky a nedostatek vody jsou jiné veličiny. Kde je studie
          počítají, řekneme to a jejich čísla shrneme ve <a href="#rozdily-studii">srovnávací tabulce</a>.
        </p>

        <h2 id="co-ridi">Sníh plní podzemní vodu, léto živí hlavně déšť</h2>
        <p>
          Sníh dává řekám víc vody, než odpovídá jeho podílu na srážkách. V zimě se z krajiny vypaří málo vody
          a rostliny ji téměř neodebírají. Při jarním tání bývá půda nasycená, takže velká část tající vody odteče
          do řek nebo prosákne do podzemí. V létě se naopak velká část deště vrátí výparem do ovzduší.
          V modelovém pokusu, v němž místo sněhu pršelo, ubylo podzemní vody doplněné od prosince do května
          v 56 z 59 povodí <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020, oddíly 3.3 a 4, obr. 8)</SourceLink>.
        </p>
        <p>
          Podzemní voda se do řek vrací pomalu a v létě tvoří jejich základní odtok. To je voda, která v řece teče
          i po týdnech bez deště. Po zimách chudých na sníh, tedy v nejchudší čtvrtině let, měl model nižší letní
          základní odtok ve 42 z 59 povodí. Větší letní nedostatek vody měl ve 47 povodích. Nedostatek vody je
          objem, o který průtok v létě klesne pod hranici překračovanou v 90 % dní daného měsíce{" "}
          <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020, oddíly 2.4 a 3.2, obr. 5)</SourceLink>.
        </p>
        <p>
          Letní srážky ale rozhodují víc. Když bylo léto podprůměrně deštivé, měl podprůměrný základní odtok
          téměř každý tok, 58 z 59 povodí. Podprůměrná zásoba sněhu vedla k podprůměrnému základnímu odtoku jen
          ve 40 povodích. Graf ukazuje obě skupiny výsledků vedle sebe{" "}
          <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020, oddíl 3.2, obr. 7)</SourceLink>.
        </p>
        <Figure id="snih-a-dest" file="snih-a-dest" height={420} alt="Sloupcový graf počtu povodí z 59: nižší letní základní odtok po zimě chudé na sníh 42, větší letní nedostatek vody 47, podprůměrný základní odtok při malé zásobě sněhu 40, při malých letních srážkách 58, větší nedostatek vody při dešti místo sněhu 34">
          Počet z 59 českých horských povodí, v nichž model ukázal daný vztah v letech 1980–2014. Modré sloupce
          popisují vliv sněhu, hnědý vliv letních srážek. Obrys patří pokusu, v němž model nechal místo sněhu pršet.
          <FigureSource>
            Graf sestavila Klimatologie.eu z čísel v oddílech 3.2 a 3.3 studie{" "}
          <SourceLink id={jenicekLedvinka}>Jeníček a Ledvinka 2020 (CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Pokus s deštěm místo sněhu ukazuje totéž z jiné strany. Autoři v modelu posouvali teplotu, nad kterou
          srážky padají jako déšť. Srážky a teploty přitom zůstaly stejné. Letní nedostatek vody vzrostl jen
          v 34 z 59 povodí. V červnu se zvětšil v 80 % povodí, v červenci a srpnu už jen zhruba v polovině.
          Sníh tedy letní vodu v českých horách podporuje, ale nenahradí chybějící letní déšť{" "}
          <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020, oddíl 3.3, obr. 8)</SourceLink>.
        </p>
        <p>
          Měření z vyšších hor dávají sněhu větší váhu. Michal Jeníček s kolegy ze Švýcarska porovnal ve 14 povodích
          naměřené průtoky z let 1971 až 2012 se zásobou sněhu odvozenou z měřené výšky sněhové pokrývky.
          V povodích nad 2 000 m snížil úbytek největší zásoby sněhu o 10 % nejmenší červencový průtok o 6 až 9 %{" "}
          <SourceLink id={jenicek2016}>(Jeníček a kol. 2016, abstrakt a oddíl 2)</SourceLink>.
        </p>
        <p>
          V níže položených švýcarských povodích stejný úbytek sněhu snížil červencové minimum jen o 2 až 5 %.
          V letech s podprůměrnou zásobou sněhu kleslo červencové minimum ve vyšších a středních polohách na 70 až
          90 % obvyklé hodnoty. Čím výš povodí leží, tím víc letní vody závisí na zimním sněhu. Proč se sníh
          s oteplením mění, vysvětluje <a className="text-link" href={`${mechanism}#teplota-a-tani`}>článek o vzniku
          a zániku sněhové pokrývky</a>. Cestu tající vody přes podzemí do řeky zatím samostatný článek v Mechanismech nemá{" "}
          <SourceLink id={jenicek2016}>(Jeníček a kol. 2016, abstrakt a oddíl 4)</SourceLink>.
        </p>

        <h2 id="vypocet">Projekce vede pro každé povodí denní účet vody</h2>
        <p>
          Projekce průtoku vychází ze scénáře budoucích emisí. Scénář je předpoklad, jak se bude vyvíjet množství
          skleníkových plynů v ovzduší, nikoli odhad pravděpodobného vývoje. Česká studie použila tři scénáře
          z páté hodnoticí zprávy Mezivládního panelu pro změnu klimatu (IPCC): nízké emise (RCP2.6), střední emise (RCP4.5) a velmi vysoké emise
          (RCP8.5). Scénáře se liší tím, jak rychle a jak hluboko by emise klesaly{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.3)</SourceLink>.
        </p>
        <p>
          Scénář vstupuje do globálního klimatického modelu. Ten počítá celou planetu v hrubé síti a jeho výsledky
          dostane jako okrajové podmínky regionální model, který počítá Evropu podrobněji. Autoři vzali z evropského srovnávacího projektu regionálních modelů EURO-CORDEX dvojice ze čtyř globálních a šesti regionálních modelů. Vzniklo
          17 takzvaných klimatických řetězců. Pro nízké emise byl k dispozici jeden, pro střední deset a pro
          velmi vysoké šest <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.3 a tabulka 2)</SourceLink>.
        </p>
        <p>
          Výstupy klimatických modelů se od měření soustavně odchylují. Autoři proto denní srážky a teploty každého řetězce statisticky opravili podle měření stanic
          Českého hydrometeorologického ústavu (ČHMÚ). Oprava probíhala zvlášť pro teplou a pro chladnou část roku.
          Opravené řady poháněly hydrologický model <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 2.1 a 2.3)</SourceLink>.
        </p>
        <Figure id="postup" file="vypocet" height={640} alt="Pět kroků: emisní scénář, 17 řetězců globálních a regionálních modelů, oprava podle měření stanic, hydrologický model HBV-light a rozdíl ukazatelů mezi lety 2070–2099 a 1980–2005">
          Cesta od emisního scénáře ke změně průtoku v jednom povodí.
          <FigureSource>
            Schéma sestavila Klimatologie.eu podle
          oddílu 2 studie <SourceLink id={jenicek2021}>Jeníček a kol. 2021</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Hydrologický model HBV-light vede pro každé povodí den po dni účet vody. Povodí rozdělí na pásma po
          100 m výšky. Podle teploty rozhodne, zda srážky padají jako sníh, nebo jako déšť, kdy sníh taje, kolik
          vody pojme půda a kolik jí odteče přes podzemní zásobník do řeky. Model nemá fyzikální popis každého
          děje. Jeho parametry se nastaví tak, aby výpočet co nejlépe odpovídal měření <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.2)</SourceLink>.
        </p>
        <p>
          Autoři ho nastavili na
          letech 1980 až 1997 podle průtoků a zásoby sněhu a ověřili na letech 1998 až 2014. Nastavení zopakovali
          stokrát a dál použili prostřední výsledek <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.2)</SourceLink>.
        </p>
        <p>
          Z denních výpočtů vznikají ukazatele: největší zásoba vody ve sněhu v zimě, den, kdy sníh zmizí, průtok
          v červnu až srpnu, základní odtok, nejmenší týdenní průtok a letní nedostatek vody. Pro každý ukazatel se
          spočítá průměr let 2070 až 2099 a porovná s průměrem let 1980 až 2005. Například ve variantě nejchudší na
          sníh klesne největší zásoba vody ve sněhu ze 147 na 35 mm. Úbytek tedy činí 76 % původní hodnoty{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.4, tabulky 3 a 4)</SourceLink>.
        </p>
        <p>
          Švýcarská studie Reguly Muelchiové a kolegů postupovala podobně, s jinými nástroji. Použila národní
          klimatické scénáře CH2018 odvozené z řetězců EURO-CORDEX, statisticky převedené na síť 2 × 2 km.
          Pro každý scénář měla víc řetězců než česká studie, pro velmi vysoké emise 20. Průtok počítal model
          PREVAH ve 93 povodích a plochu ledovců v něm autoři každých pět let zmenšovali podle samostatné projekce
          ledovců <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíl 2 a tabulka 1)</SourceLink>.
        </p>

        <h2 id="snih">V českých horách ubude sněhu a tání skončí dřív</h2>
        <p>
          Úbytek sněhu vychází ve všech klimatických řetězcích a jeho velikost řídí oteplení. Při velmi vysokých
          emisích se povodí do konce století oteplí o 3,7 °C, při nízkých přibližně o 1 °C. Největší zásoba vody
          ve sněhu klesne v průměru o 29 %, respektive o 68 %{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 3.1 a 4.3)</SourceLink>.
        </p>
        <Figure id="graf" file="hlavni-vysledek" height={520} alt="Dva panely. Česko: zásoba vody ve sněhu −29 % při nízkých a −68 % při velmi vysokých emisích, rozpětí řetězců −76 až −13 %. Švýcarsko: letní průtok −6 % při nízkých a −35 % při velmi vysokých emisích, rozpětí mezi povodími −26 až +4 % a −59 až −16 %">
          Změna v letech 2070–2099. Panel A: největší roční zásoba vody ve sněhu v 59 českých horských povodích
          oproti letům 1980–2005, průměr povodí a řetězců daného scénáře. Šedý pruh ukazuje rozpětí mezi
          nejbohatším a nejchudším řetězcem ze všech 17. Panel B: průměrný průtok v červnu až srpnu ve 93 švýcarských
          povodích oproti letům 1981–2010, tenká čára sahá od povodí s největším poklesem po povodí s nejmenším poklesem nebo růstem. Pro střední emise uvádějí obě
          studie čísla jen v obrázcích.
          <FigureSource>
            Graf sestavila Klimatologie.eu z čísel studií{" "}
          <SourceLink id={jenicek2021}>Jeníček a kol. 2021 (oddíly 3.1 a 5)</SourceLink> a{" "}
          <SourceLink id={muelchiRegime}>Muelchi a kol. 2021a (oddíl 4.1, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Rozdíly mezi řetězci jsou velké. Úbytek zásoby sahá od 13 % v řetězci nejbohatším na sníh po 76 %
          v nejchudším. Podíl srážek, které padají jako sníh, klesne při velmi vysokých emisích asi o 60 %{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 3.1 a 5)</SourceLink>.
        </p>
        <p>
          Sníh zmizí dřív. Při nízkých emisích roztaje v průměru o 17 dní dřív, při velmi vysokých o 38 dní.
          Sněhová pokrývka vydrží kratší dobu, o 22, respektive o 82 dní. Jak se zkracuje samotná sněhová sezona, rozebírá projekce{" "}
          <a className="text-link" href="/projekce/snih-v-ceskych-horach/">o sněhové sezoně v horách</a>.{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Dřívější tání mění roční rytmus řek. Nejvyšší průtoky přicházejí v průměru o měsíc dřív. V zimě teče
          víc vody, na jaře méně a jarní pokles je největší při velmi vysokých emisích. Měření v příhraničních
          horách popsaná výše ukazují podobný směr, nejmenší průtoky se v nich přesouvají ze zimy do léta. Žádná z citovaných prací
          ale neověřila, zda měřený posun odpovídá velikosti projekce{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 3.2)</SourceLink>{" "}
          <SourceLink id={vlach}>(Vlach a kol. 2020, diskuse)</SourceLink>.
        </p>

        <h2 id="cesko">Letní průtok v Česku závisí na letním dešti</h2>
        <p>
          Menší zásoba sněhu se v českých horách do letního průtoku promítá slabě. V mnoha povodích se průtok
          od června do října nemění nebo mírně roste. Autoři to vysvětlují tím, že většina řetězců počítá s mírným
          přírůstkem srážek. Pro průměrný objem letního průtoku podle nich sníh není rozhodující{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 3.2 a 3.3)</SourceLink>.
        </p>
        <p>
          Aby autoři oddělili vliv sněhu od vlivu deště, vybrali dvě varianty budoucího klimatu, obě se
          suchým létem. Jedna je ze všech řetězců nejchudší na sníh, druhá patří k nejbohatším. Ve variantě chudé na sníh
          klesne zásoba vody ve sněhu ze 147 na 35 mm, ve variantě bohaté na sníh jen ze 176 na 153 mm. Srážky
          v teplé části roku ubudou v obou variantách. Graf ukazuje, jak velký je rozdíl ve sněhu a jak malý v dešti{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.4 a tabulka 4)</SourceLink>.
        </p>
        <Figure id="dve-varianty" file="dve-varianty" height={430} alt="Ve variantě chudé na sníh klesne zásoba vody ve sněhu ze 147 na 35 mm a srážky v květnu až říjnu z 612 na 556 mm, ve variantě bohaté na sníh zásoba ze 176 na 153 mm a srážky z 612 na 574 mm">
          Dva klimatické řetězce, které autoři vybrali pro rozbor letního sucha. Šedý sloupec ukazuje roky
          1980–2005, barevný roky 2070–2099.
          <FigureSource>
            Graf sestavila Klimatologie.eu z tabulky 4 studie{" "}
          <SourceLink id={jenicek2021}>Jeníček a kol. 2021</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          V obou suchých variantách letní nedostatek vody i jeho trvání výrazně rostou. Letní průtok, základní odtok
          i nejmenší týdenní průtok vycházejí ve variantě chudé na sníh v průměru nižší. Rozdíl je ale malý a mění
          se povodí od povodí. Nedostatek vody přibývá nejvíc ve výše položených povodích, kde dnes padá větší díl
          srážek jako sníh{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 3.3 a závěry, obr. 7)</SourceLink>.
        </p>
        <p>
          Seřazení všech řetězců podle sněhu a letních srážek dává stejný obraz. Při stejně nízkých letních srážkách
          vycházel menší nedostatek vody tam, kde zůstalo víc sněhu. Autoři z toho vyvozují, že sníh může letní nízké
          průtoky zčásti zvýšit, ale letní srážky jsou zřetelně důležitější. Česká odpověď proto závisí hlavně na
          tom, jak deštivá budou léta. Právě ve srážkách se výpočty výrazně rozcházejí. Jejich změna se mezi
          řetězci a povodími liší od úbytku o 12 % po přírůstek o 28 %{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 3.3 a 4.4, obr. 8)</SourceLink>.
        </p>
        <p>
          Výsledek má jedno omezení, které podle autorů míří k menšímu letnímu průtoku. Výpar se v modelu počítá
          jednoduchým vzorcem z teploty a autoři do budoucích výpočtů nezahrnuli jeho růst s oteplením. Tím chtěli
          oddělit vliv sněhu. Skutečný budoucí úbytek letního průtoku proto může být větší, než model ukazuje.
          Druhou nezávislou projekci letního průtoku pro česká horská povodí s otevřeným plným textem jsme nenašli.
          Česká čísla proto stojí na jediné studii{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 4.2)</SourceLink>.
        </p>

        <h2 id="alpy">Kde léto živí sníh a ledovce, průtok klesne</h2>
        <p>
          Ve Švýcarsku dodává sníh a led velkou část letní vody a projekce tam ukazuje zřetelný úbytek. Při velmi
          vysokých emisích klesá letní průtok ve všech 93 povodích, v rozmezí od 16 do 59 %. Na směru změny se
          tam shodují řetězce ve všech povodích kromě jednoho. Při nízkých emisích je průměrný pokles 6 %
          a aspoň 90 % výpočtů se na něm shoduje ve 34 povodích <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíl 4.1)</SourceLink>.
        </p>
        <p>
          Pokles je větší ve vyšších polohách. Nad 1 500 m klesne letní průtok při velmi vysokých emisích o 41 %,
          níže o 31 %. Ve stejných povodích se ale zvětší zimní průtok, nad 1 500 m v průměru o 77 %.
          Voda tedy z léta zčásti přechází do zimy. Za celý rok ubude průtoku při velmi vysokých emisích v průměru
          jen o 8 % <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíly 4.1 a 4.1.6)</SourceLink>.
        </p>
        <Figure id="vyska" file="vyska" height={500} alt="Při velmi vysokých emisích klesne letní průtok o 31 % pod 1 500 m a o 41 % nad 1 500 m, zimní vzroste o 27 a 77 %. Při nízkých emisích letní průtok klesne o 4 a 9 %, zimní vzroste o 5 a 24 %">
          Průměrná změna průtoku švýcarských povodí v letech 2070–2099 oproti letům 1981–2010 podle nadmořské
          výšky povodí. Obrys označuje povodí pod 1 500 m, plný sloupec povodí výše.
          <FigureSource>
            Graf sestavila
          Klimatologie.eu z oddílu 4.1.6 studie <SourceLink id={muelchiRegime}>Muelchi a kol. 2021a (CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Příčina poklesu se s výškou mění. V níže položených povodích podle autorů ubývá letní vody kvůli menším
          letním srážkám a většímu výparu. Ve vysokých Alpách k tomu přistupuje úbytek sněhu a ústup ledovců, které
          dnes letnímu průtoku dominují. V zaledněném povodí Rosegbach se vrchol průtoku při velmi vysokých emisích
          posune z července či srpna na červen. Ve sněhovém povodí Plessur se posune z června na květen{" "}
          <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíly 4.2 a 5, obr. 5)</SourceLink>.
        </p>
        <p>
          Letní změna se od přirozeného kolísání oddělí dřív než ostatní. Při velmi vysokých emisích se letní
          průtok průkazně odliší od výchozího období v 73 z 93 povodí. Nejdříve se to stane v třicetiletí 2014 až 2043.
          Povodí, kde k tomu dojde před rokem 2065, leží až na jedno výše než 1 500 m{" "}
          <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, obr. 6 a 7)</SourceLink>.
        </p>

        <h2 id="urovne-otepleni">Změna roste s globálním oteplením</h2>
        <p>
          Výsledky podle scénářů lze převést na úrovně globálního oteplení, tedy o kolik je Země teplejší než před
          průmyslovou revolucí. Švýcarská studie hledala v každém řetězci třicetiletí, kdy oteplení dosáhne
          1,5, 2 a 3 °C. Letní průtok se v průměru švýcarských povodí zmenší o 7 % při oteplení o 1,5 °C
          a o 23 % při 3 °C. Zimní průtok se naopak zvětší{" "}
          <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíly 3.4 a 4.4, obr. 8)</SourceLink>.
        </p>
        <Figure id="urovne" file="urovne-otepleni" height={450} alt="Ve Švýcarsku klesne letní průtok o 7 % při oteplení o 1,5 °C, o 13 % při 2 °C a o 23 % při 3 °C. Podle evropské studie vzroste nízký průtok Q90 v alpské oblasti o 22,2, 29,6 a 44,8 % a v kontinentální oblasti klesne o 4,1, 4,5 a 19,1 %">
          Panel A: průměrný průtok v červnu až srpnu, průměr 93 švýcarských povodí oproti letům 1981–2010.
          Panel B: průtok překročený v 90 % dní roku, souhrn 45 výpočtů oproti letům 1971–2000 pro alpskou
          a kontinentální oblast Evropy. Obě veličiny jsou různé, proto jsou v samostatných panelech.
          <FigureSource>
            Graf sestavila
          Klimatologie.eu z čísel studií <SourceLink id={muelchiRegime}>Muelchi a kol. 2021a (oddíl 4.4)</SourceLink>{" "}
          a <SourceLink id={marx}>Marx a kol. 2018 (tabulka 2, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Evropská studie Andrease Marxe a kolegů ukazuje, kam se při oteplení posouvají nízké průtoky na celém
          kontinentu. Spojila několik klimatických a hydrologických modelů do 45 výpočtů pro řeky s povodím větším než 1 000 km². Nízký průtok popisuje hodnotou Q90. To je průtok,
          který řeka během roku překročí v 90 % dní <SourceLink id={marx}>(Marx a kol. 2018, abstrakt a oddíl 2)</SourceLink>.
        </p>
        <p>
          V alpské oblasti nízký průtok Q90 roste, při oteplení o 3 °C o 45 %. Autoři to přičítají změně
          v hromadění a tání sněhu, která zvyšuje nízké průtoky v zimě. V kontinentální oblasti nízký průtok
          klesá, při oteplení o 3 °C o 19 %. Oblasti studie převzala z rozdělení Evropy v páté hodnoticí zprávě IPCC. Rozdíl mezi dvěma
          nižšími úrovněmi oteplení autoři kvůli kolísání mezi roky spolehlivě rozlišit nedokázali{" "}
          <SourceLink id={marx}>(Marx a kol. 2018, oddíly 2.3 a 3.1, tabulka 2)</SourceLink>.
        </p>

        <p>
          Co dosud naměřily stanice na českých horských řekách, popisuje mezi důsledky článek{" "}
          <a className="text-link" href="/dusledky/snih-a-letni-prutoky/">Zimní sníh a letní průtoky řek</a>. Co nízký stav vody znamená pro lodní dopravu, sleduje článek{" "}
          <a className="text-link" href="/dusledky/nizka-voda-a-ricni-plavba/">Nízká voda a říční plavba</a>.
        </p>

        <h2 id="srovnani-s-merenim">Ve švýcarských sněhových povodích má měření stejný směr jako projekce</h2>
        <p>
          Ve Švýcarsku lze projekci postavit vedle dlouhého záznamu měření. Rolf Weingartner a Jan Schwanbeck
          prošli pro Spolkový úřad pro životní prostředí průtoky na 53 státních stanicích z let 1961 až 2018.
          Ve sněhových povodích dosahoval nejmenší sedmidenní průtok v létě kolem roku 2018 jen 72 % hodnoty kolem
          roku 1961. V ledovcových povodích naopak vzrostl. Výsledky podle typu povodí stojí na 37 z těchto stanic,
          jejichž povodí má plochu do 1 000 km²{" "}
          <SourceLink id={weingartner}>(Weingartner a Schwanbeck 2020, oddíly 4.1 až 4.6)</SourceLink>.
        </p>
        <Figure id="srovnani" file="srovnani-s-merenim" height={440} alt="Měření 1961–2018: letní minimum průtoku vzrostlo o 65 % v ledovcových povodích a kleslo o 28 až 32 % ve sněhových a dešťových povodích a v Juře. Projekce pro velmi vysoké emise: pokles ve švýcarských povodích v průměru o 40 % do let 2070–2099">
          Panel A ukazuje měření, panel B výpočet. Měřený údaj porovnává hodnotu kolem roku 2018 s hodnotou kolem
          roku 1961 v červnu až srpnu. Zpráva ho udává jako medián, jen u ledovcových povodí způsob výpočtu neuvádí.
          Výpočet je průměr švýcarských povodí a porovnává léta 2070–2099 s léty
          1981–2010 v květnu až říjnu, a obě čísla proto nejsou totožná veličina.
          <FigureSource>
            Graf sestavila Klimatologie.eu
          z čísel prací <SourceLink id={weingartner}>Weingartner a Schwanbeck 2020</SourceLink> a{" "}
          <SourceLink id={muelchiLow}>Muelchi a kol. 2021b (oddíl 4.1, CC BY 4.0)</SourceLink>.
          </FigureSource>
        </Figure>
        <p>
          Projekce pro velmi vysoké emise počítá ve švýcarských povodích s poklesem nejmenšího průtoku letního
          pololetí v průměru o 40 %. Ve třech vysokohorských povodích ale tento průtok roste, protože v květnu přibude
          vody. U níže položených povodí autoři uvádějí, že pokles odpovídá měřeným změnám a změna klimatu ho dál
          zesiluje. Na obou pracích se podíleli stejní hydrologové. Měření a výpočet ale stojí
          na odlišných datech, takže jejich shoda ve směru změny je skutečnou kontrolou{" "}
          <SourceLink id={muelchiLow}>(Muelchi a kol. 2021b, oddíly 4.1 a 5.1)</SourceLink>.
        </p>
        <p>
          Evropská studie zkoušela své modely přímo. Výpočty poháněné globálními klimatickými modely porovnala
          s měřením na 357 stanicích v letech 1966 až 1995. Všechny hydrologické modely nízký průtok Q90
          nadhodnocovaly, nejméně model mHM. Modely tedy v minulosti počítaly v řekách v době sucha víc vody,
          než změřily stanice <SourceLink id={marx}>(Marx a kol. 2018, oddíl 2.1, obr. 1)</SourceLink>.
        </p>
        <p>
          Česká studie ověřila model na letech, které se do nastavení nepočítaly. V letech ověření bylo v průměru
          o 0,7 °C tepleji než v letech nastavení a největší zásoba sněhu byla téměř stejná. Model tedy obstál
          v mírně teplejším klimatu, ne však v klimatu bez sněhu. Číselné hodnoty shody uvádějí obě české práce
          jen v obrázcích a příloze{" "}
          <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020, oddíly 2.2 a 3.1)</SourceLink>{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 2.2)</SourceLink>.
        </p>
        <p>
          Pro Česko zatím chybí práce, která by porovnala měřený vývoj letních průtoků s výpočty pro uplynulé
          období. Měřený posun nejmenších průtoků ze zimy do léta má stejný směr jako projekce. Bez takového
          srovnání však nelze říct, zda modely českou změnu zachycují ve správné velikosti{" "}
          <SourceLink id={vlach}>(Vlach a kol. 2020, oddíl 3)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Studie se shodují na úbytku sněhu, v létě rozhoduje poloha povodí a déšť</h2>
        <p>
          Studie se liší tím, co počítají, a proto je nelze sloučit do jednoho čísla. Česká studie a švýcarské studie
          shodně ukazují úbytek sněhu, dřívější tání a víc vody v zimě. Liší se v létě. V českých horách sníh tvoří
          menší díl letní vody a výsledek závisí hlavně na budoucích letních srážkách. Ve švýcarských výpočtech
          letních srážek v nižších polohách ubývá, a ve vysokých polohách navíc mizí sníh a ledovce. Tabulka
          shrnuje čísla, která mají jinou veličinu nebo jiné výchozí období{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021)</SourceLink>{" "}
          <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíl 5)</SourceLink>.
        </p>
        <StudyTable />
        <p>
          Nezávislost důkazů je omezená. Obě české práce sdílejí stejná povodí, stejný model a část autorů. Jsou
          to dva pohledy na jeden výpočetní systém. Obě švýcarské projekce sdílejí model PREVAH i scénáře CH2018.
          Evropská studie používá jiné klimatické i hydrologické modely a velká povodí. Švýcarská měření ze 14 povodí
          a měření z českého pohraničí představují data nezávislá na projekcích{" "}
          <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020)</SourceLink>{" "}
          <SourceLink id={muelchiLow}>(Muelchi a kol. 2021b, oddíl 2)</SourceLink>{" "}
          <SourceLink id={jenicek2016}>(Jeníček a kol. 2016)</SourceLink>.
        </p>
        <p>
          Také starší švýcarské výpočty dávaly jinou odpověď. Dřívější studie podle autorů počítala ve vysokých
          polohách s růstem ročního průtoku až o 50 %, nová studie s poklesem. Autoři rozdíl vysvětlují novějšími
          klimatickými scénáři a tím, že nová studie nechává ledovce během století postupně zmenšovat. Odpověď
          tedy závisí na tom, jak výpočet zachází s ledovci, které v českých horách nejsou{" "}
          <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíl 5)</SourceLink>.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Úbytek sněhu a dřívější tání plynou z teploty a vycházejí ve všech řetězcích. Letní průtok v českých horách
          závisí hlavně na letních srážkách, v nichž se modely shodují nejméně. Nejistotu dále zvyšuje jednoduchý
          výpočet výparu, který podle autorů může budoucí letní úbytek podhodnocovat. Scénář nízkých emisí stojí
          v české studii na jediném řetězci. Ve Švýcarsku je směr letního poklesu jistější. V níže položených povodích
          odpovídá podle autorů projekce měření. V ledovcových povodích naopak naměřená letní minima dosud rostla{" "}
          <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 4.2 a 4.4)</SourceLink>{" "}
          <SourceLink id={muelchiLow}>(Muelchi a kol. 2021b, oddíl 5.1)</SourceLink>{" "}
          <SourceLink id={weingartner}>(Weingartner a Schwanbeck 2020, oddíl 4.2.2)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Klimatické řetězce.</strong> Česká studie má 17 řetězců, ale rozdělené nerovnoměrně. Rozdíl
            mezi nízkými a velmi vysokými emisemi proto zčásti odráží i výběr modelů. Změna srážek se mezi řetězci
            a povodími liší od −12 do +28 %, a právě srážky rozhodují o letním průtoku. Švýcarská studie má pro každý scénář
            víc řetězců a rozdíly mezi nimi ukazuje u měsíčních průtoků{" "}
            <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, tabulka 2 a oddíl 4.4)</SourceLink>{" "}
            <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a, oddíl 3.2)</SourceLink>.
          </p>
          <p>
            <strong>Hydrologický model.</strong> HBV-light i PREVAH jsou zjednodušené modely nastavené na měření.
            V budoucím klimatu pracují mimo podmínky, na kterých byly nastaveny. Evropská studie ukázala, že výběr
            hydrologického modelu přispívá k nejistotě méně než výběr klimatického modelu, ale zanedbat ho nelze.
            V alpské oblasti byl jeho podíl místy dokonce větší, protože modely různě počítají sníh, půdní vlhkost
            a výpar{" "}
            <SourceLink id={marx}>(Marx a kol. 2018, oddíl 3.3, tabulka 4)</SourceLink>.
          </p>
          <p>
            <strong>Výpar.</strong> Česká studie počítá výpar z teploty a jeho budoucí růst nezahrnula, aby oddělila
            vliv sněhu. Výsledek tak popisuje citlivost povodí na změnu sněhu a srážek, nikoli úplnou předpověď.
            Autoři výslovně uvádějí, že letní úbytek průtoku může být ve skutečnosti větší{" "}
            <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 4.2)</SourceLink>.
          </p>
          <p>
            <strong>Měření.</strong> Pro Česko neexistuje plošný soubor měřených srážek a teplot, a studie proto
            pracuje se stanicemi uvnitř povodí nebo v jejich blízkosti. Zásobu sněhu stanice měří jednou týdně.
            Švýcarská měřená zásoba sněhu je odvozena z výšky pokrývky a modelu hustoty sněhu{" "}
            <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíly 2.1 a 4)</SourceLink>{" "}
            <SourceLink id={jenicek2016}>(Jeníček a kol. 2016, oddíl 2)</SourceLink>.
          </p>
          <p>
            <strong>Měřené trendy.</strong> Švýcarská zpráva hodnotí trendy testem Mann-Kendall a jako průkazné bere
            změny s hladinou významnosti do 5 %. Změnu mezi lety 1961 a 2018 udává jako medián, a to podle prvního výskytu
            ve zprávě z povodí s výrazným nebo průkazným trendem. U letního růstu v ledovcových povodích způsob výpočtu
            neuvádí.
            Česká měření ze 15 povodí ukazují průkazný pokles letních minim jen v pěti z nich. Krátké záznamy
            a kolísání mezi roky ztěžují rozlišení trendu{" "}
            <SourceLink id={weingartner}>(Weingartner a Schwanbeck 2020, oddíly 3.1 a 4.2.2)</SourceLink>{" "}
            <SourceLink id={vlach}>(Vlach a kol. 2020, tabulka 5)</SourceLink>.
          </p>
          <p>
            <strong>Výběr povodí.</strong> Měření v Česku i ve Švýcarsku pocházejí z povodí vybraných jako málo
            ovlivněná člověkem. Popisují proto přirozenou odezvu krajiny, nikoli průtok v regulované řece pod přehradou{" "}
            <SourceLink id={vlach}>(Vlach a kol. 2020, oddíl 2.1)</SourceLink>{" "}
            <SourceLink id={jenicek2016}>(Jeníček a kol. 2016, oddíl 2)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Ze souborů lze znovu nakreslit všechny grafy článku a u každého čísla dohledat práci, ze které pochází.</p>
          <FileList files={[
            { href: `${media}/data.json`, label: "data grafů s původem každé hodnoty" },
            { href: `${media}/graf.py`, label: "skript, který kreslí grafy" },
          ]} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            V horských povodích Česka se do let 2070–2099 zmenší největší zásoba vody ve sněhu o 29 % při nízkých
            a o 68 % při velmi vysokých emisích a sníh roztaje o 17 až 38 dní dřív. Průtok od června do října se
            přesto v mnoha povodích nemění nebo mírně roste, protože většina výpočtů přidává srážky. Ve variantách se
            suchým létem však nedostatek vody v řekách výrazně roste, nejvíc ve vyšších polohách. Sníh letní vodu
            podporuje, rozhodující je ale letní déšť{" "}
            <SourceLink id={jenicek2021}>(Jeníček a kol. 2021)</SourceLink>{" "}
            <SourceLink id={jenicekLedvinka}>(Jeníček a Ledvinka 2020)</SourceLink>.
          </p>
          <p>
            Ve švýcarských povodích, kde léto živí sníh a ledovce, klesne letní průtok o 6 % při nízkých a o 35 %
            při velmi vysokých emisích, nad 1 500 m až o 41 %. V zimě vody přibude{" "}
            <SourceLink id={muelchiRegime}>(Muelchi a kol. 2021a)</SourceLink>.
          </p>
          <p>
            Měření z let 1961–2018 ukazují ve sněhových povodích Švýcarska stejný směr jako projekce, úbytek
            letních minim o 28 až 32 %. Evropské modely v minulosti nízké průtoky spíše nadhodnocovaly{" "}
            <SourceLink id={weingartner}>(Weingartner a Schwanbeck 2020)</SourceLink>{" "}
            <SourceLink id={marx}>(Marx a kol. 2018)</SourceLink>.
          </p>
          <p>
            Úbytek sněhu a dřívější tání vycházejí ve všech výpočtech. Velikost změny letního průtoku v Česku je nejistá,
            protože stojí na jediné studii, na nejistých letních srážkách a na zjednodušeném výparu, který může
            úbytek podhodnocovat. České srovnání výpočtů s měřeným vývojem letních průtoků zatím chybí{" "}
            <SourceLink id={jenicek2021}>(Jeníček a kol. 2021, oddíl 4)</SourceLink>{" "}
            <SourceLink id={vlach}>(Vlach a kol. 2020)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
