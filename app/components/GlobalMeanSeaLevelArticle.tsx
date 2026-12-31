import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

export function GlobalMeanSeaLevelArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="co-pozorujeme">Co pozorujeme</h2>
        <p className="article-prose__intro">
          Globální střední hladina moře vyjadřuje průměrnou změnu výšky světového oceánu. Jednotlivá pobřeží a jednotlivé
          části oceánu se mohou vyvíjet odlišně. Globální hodnota vzniká plošným průměrem přes oceán. Výsledek se uvádí v
          milimetrech nebo centimetrech vůči přesně určenému počátku.
        </p>

        <p>
          Takto vymezenou veličinu používají práce založené na pobřežních stanicích i na družicích. Church a White
          sestavili globální vývoj z dlouhých pobřežních záznamů, zatímco Ablain a kol. popsali výpočet z družicových
          měření. Gregory a kol. vymezili globální střední hladinu jako průměr vážený plochou přes spojený povrch
          světového oceánu. Stejné vymezení používají také rekonstrukce Frederikse a kol. od roku 1900 a družicová analýza
          Hamlingtona a kol.{" "}
          <SourceLink id="DOI_10_1007_s10712_011_9119_1">Church &amp; White, 2011</SourceLink>,{" "}
          <SourceLink id="DOI_10_5194_essd_11_1189_2019">Ablain et al., 2019</SourceLink>,{" "}
          <SourceLink id="DOI_10_1007_s10712_019_09525_z">Gregory et al., 2019</SourceLink>,{" "}
          <SourceLink id="DOI_10_1038_s41586_020_2591_3">Frederikse et al., 2020</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_s43247_024_01761_5">Hamlington et al., 2024</SourceLink>
        </p>

        <p>
          Plošné vážení je podstatné. Jeden centimetr změny v malé zátoce nemá v globálním průměru stejnou váhu jako jeden
          centimetr nad rozsáhlou částí Tichého oceánu. Družicový výpočet proto nejprve rozdělí oceán na stejně vymezené
          plochy a teprve potom jejich hodnoty zprůměruje. U staršího období, kdy jsou k dispozici hlavně body na pobřeží,
          je nutné průběh mezi stanicemi statisticky odhadnout. Zveřejněný výsledek proto vždy patří ke konkrétní metodě a
          její nejistotě.
        </p>

        <p>
          Nula grafu je dohoda, nikoli zvláštní fyzická výška. Datový soubor může nastavit první rok na nulu, odečíst
          průměr z celého období nebo použít vlastní výškovou referenci. Změna nuly posune celou křivku nahoru či dolů, ale
          nezmění rozdíl mezi dvěma měsíci ani sklon za stejné období. Proto lze porovnávat tempo změny mezi soubory, i
          když se jejich svislé osy na první pohled neshodují.
        </p>

        <figure className="article-figure article-figure--wide">
          <Image
            className="article-figure__media"
            src="/media/sea-level/nasa-global-mean-sea-level-1993-2025.png"
            alt="Družicové měření globální střední hladiny moře od roku 1993 do roku 2025"
            width={3840}
            height={2160}
            sizes="(max-width: 900px) 100vw, 900px"
            unoptimized
          />
          <figcaption>
            Globální střední hladina moře z navazujících družicových misí od roku 1993 do konce roku 2025. Světlá křivka
            ponechává pravidelné kolísání během roku. Vodorovné čáry po jednom centimetru usnadňují čtení celkové změny.
            Graf vyjadřuje rozdíl vůči počátku záznamu, nikoli absolutní výšku oceánu. Zdroj:{" "}
            <SourceLink id="WEB_NASA_NASA_Scientific_Visualization_Studio_Global_Mean_def00bc2">NASA Scientific Visualization Studio</SourceLink>.
            Použití podle <SourceLink id="WEB_NASA_Guidelines_for_using_NASA_Images_and_Media_Guide_e6f9e9e4">pravidel NASA pro média</SourceLink>.
          </figcaption>
        </figure>

        <h2 id="historie">Historie měření</h2>
        <p>
          Nejstarší dlouhé záznamy vznikaly kvůli plavbě, stavbě přístavů a předpovědi přílivu. V Amsterdamu se dochovaly
          pravidelné odečty od roku 1682. Ve Stockholmu začala měření v roce 1774 u Slussenu, od roku 1889 na ně
          navazují měření na Skeppsholmenu. Pozorovatelé zapisovali výšku vody na stupnici v
          určených hodinách nebo při vysoké a nízké vodě. Tyto záznamy jsou cenné svou délkou, ale jejich četnost, poloha
          stupnice a návaznost na dnešní přístroje se musí ověřovat jednotlivě.{" "}
          <SourceLink id="WEB_Permanent_Service_for_Mean_S_PSMSL_amsterdamska_mereni_od_roku_1682_a5054f03">PSMSL: dlouhý amsterdamský záznam</SourceLink> a{" "}
          <SourceLink id="WEB_SMHI_Stockholm_1774_1889">SMHI: historie stockholmských měření</SourceLink>
        </p>

        <p>
          Zásadní změnu přinesl samopisný vodočet. Zařízení uvedené do provozu v Sheernessu nejpozději v září 1831
          zapisovalo hladinu jako souvislou čáru na papír. Pracovalo na podobném principu jako přístroj, který téhož roku popsal
          inženýr Henry Palmer: pohyb plováku v šachtě spojené s řekou se přenášel na zapisovací ústrojí. Záznam zachytil celý
          průběh hladiny, nikoli jen několik ručních odečtů. Z denního záznamu tak bylo možné vypočítat
          průměr a současně dohledat mezery nebo neobvyklé výkyvy. Historické souvislosti,
          konstrukci raných přístrojů a digitalizaci dochovaných měření v ústí Temže podrobně popisují Inayatillah a kol.{" "}
          <SourceLink id="DOI_10_1038_s41597_022_01223_7">Inayatillah et al., 2022</SourceLink> a{" "}
          <SourceLink id="DOI_10_1098_rstl_1831_0013">Palmer, 1831</SourceLink>
        </p>

        <p>
          Jednotlivé přístavy dlouho uchovávaly údaje v odlišných výškových soustavách a formátech. Permanent Service for
          Mean Sea Level, zkráceně PSMSL, vznikla v roce 1933 a začala shromažďovat měsíční a roční průměry z celého světa.
          Její hlavní soubor dnes propojuje každou stanici s historií místní nuly a s výškovými body na souši. Díky tomu lze
          spojit starší a novější přístroj bez umělého skoku. Založení služby i způsob vedení revidované místní reference
          popisuje přímo dokumentace PSMSL.{" "}
          <SourceLink id="WEB_Permanent_Service_for_Mean_S_About_PSMSL_7904d751">PSMSL: historie služby</SourceLink> a{" "}
          <SourceLink id="WEB_Permanent_Service_for_Mean_S_Revised_Local_Reference_RLR_Definition_25cc4b55">PSMSL: definice RLR</SourceLink>
        </p>

        <p>
          První pokusy o měření výšky oceánu z vesmíru přinesly družice v 70. letech. Seasat v roce 1978 ověřil, že radar
          může sledovat povrch oceánu z oběžné dráhy, jeho mise však trvala jen 105 dní. Přesný a dlouhodobý globální
          záznam začal až misí TOPEX/Poseidon, vypuštěnou 10. srpna 1992. Pravidelná měření použitá v dnešních globálních
          souborech začínají na počátku roku 1993.{" "}
          <SourceLink id="WEB_NASA_NASA_JPL_Seasat_b80d8dde">NASA/JPL: Seasat</SourceLink>,{" "}
          <SourceLink id="WEB_NASA_TOPEX_POSEIDON_PO_DAAC_JPL_NASA_b5a07e8b">NASA: TOPEX/Poseidon</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_11_1189_2019">Ablain et al., 2019: záznam od ledna 1993</SourceLink>
        </p>

        <p>
          TOPEX/Poseidon následovaly Jason-1, Jason-2, Jason-3 a Sentinel-6 Michael Freilich. Nová družice vždy určitou
          dobu letěla současně se svou předchůdkyní ve stejné nebo těsně související dráze. Překryv dovolil změřit rozdíl
          mezi přístroji dříve, než starší mise skončila. Sentinel-6B, vypuštěný 16. listopadu 2025, pokračuje ve stejné
          návaznosti. Dlouhý záznam tedy nevytváří jeden satelit, ale kalibrovaná posloupnost misí.{" "}
          <SourceLink id="WEB_NASA_Happy_30th_Anniversary_to_TOPEX_Poseidon_Ocean_S_16a22cc4">NASA/JPL: návaznost misí</SourceLink> a{" "}
          <SourceLink id="WEB_NASA_Sentinel_6B_Extends_Global_Ocean_Height_Record_N_4996a256">NASA: Sentinel-6B</SourceLink>
        </p>

        <figure className="article-figure article-figure--wide">
          <Image
            className="article-figure__media"
            src="/media/sea-level/noaa-san-francisco-tide-station.jpg"
            alt="Historická budova pobřežního vodočtu v San Francisku"
            width={960}
            height={376}
            sizes="(max-width: 900px) 100vw, 900px"
            unoptimized
          />
          <figcaption>
            Pobřežní měřicí stanice v San Francisku. Uvnitř historické budovy pracoval plovák v uklidňovací šachtě.
            Současná stanice používá elektronická čidla. Každý přístroj měří moře vůči bodům na molu a pevnině, proto jde
            o relativní hladinu v jednom místě. Fotografie:{" "}
            <SourceLink id="WEB_NOAA_What_is_a_tide_gauge_ecb1078b">NOAA Ocean Service</SourceLink>.
            Dílo federální vlády USA je veřejnou doménou.
          </figcaption>
        </figure>

        <h2 id="jak-se-meri">Jak se hladina měří</h2>
        <h3 id="pobrezni-mereni">Pobřežní stanice</h3>
        <p>
          Klasický přístroj vedl vodu úzkým otvorem do šachty, kde vlny zeslábly a plovák sledoval pomalejší pohyb hladiny.
          Dnešní stanice obvykle měří dobu návratu zvukového nebo mikrovlnného impulzu.{" "}
          <SourceLink id="WEB_NOAA_What_is_a_tide_gauge_ecb1078b">NOAA: jak pracuje pobřežní vodočet</SourceLink>{" "}
          Na stanicích NOAA se odečty pořízené po sekundách zprůměrují za několik minut a odlehlé hodnoty se vyřadí.
          Z hodinových výšek se potom počítá střední hladina za měsíc nebo delší období. Příliv se tím nemaže z
          původních dat. Jeho střídání se při dostatečně dlouhém průměrování z velké části vyrovná.{" "}
          <SourceLink id="2025_NOAA_Water_Level_Specifications">NOAA: zpracování odečtů</SourceLink> a{" "}
          <SourceLink id="2026_NOAA_Tidal_Datums">NOAA: výpočet střední hladiny</SourceLink>
        </p>

        <p>
          Jinou možností je odvodit místní hladinu z tlaku vody nad ponořeným čidlem. Převod a potřebné opravy
          vysvětluje <Link href="/metody/mereni-tlaku-a-hydrostaticke-vysky/#hladina">měření tlaku a hydrostatické výšky</Link>.
        </p>

        <p>
          Čidlo samo nestačí. Technik pravidelně přenáší jeho nulu geodetickým měřením na několik stabilních bodů v okolí.
          Když bouře, stavba mola nebo výměna zařízení posune přístroj, lze změnu odhalit a starou a novou část správně
          navázat. Připojení k více bodům zároveň ukáže, zda se některý z nich sám nepohnul.{" "}
          <SourceLink id="2013_NOAA_Radar_Installation">NOAA: výškové připojení čidla</SourceLink> a{" "}
          <SourceLink id="2026_NOAA_Tidal_Datums">NOAA: připojení k více bodům</SourceLink>{" "}
          PSMSL historii místní nuly používá pro soubor RLR, jehož název znamená <em>Revised Local Reference</em>, česky
          revidovaná místní reference. Pouze stanice s doloženou návazností místní nuly jsou vhodné pro dlouhodobé
          porovnání.{" "}
          <SourceLink id="WEB_Permanent_Service_for_Mean_S_Revised_Local_Reference_RLR_Definition_25cc4b55">PSMSL: definice RLR</SourceLink>
        </p>

        <p>
          Pobřežní stanice zaznamená pohyb moře vůči souši. Klesne-li molo o tři milimetry a poloha vodní hladiny v prostoru
          zůstane stejná, přístroj přesto ukáže tří-milimetrový vzestup. Současné sítě proto doplňují vodočet přijímačem
          družicové navigace, který měří svislý pohyb pevniny. Pro globální rekonstrukci lze také použít geologické modely
          a srovnání stanice s družicovou hladinou v okolním oceánu. Význam této opravy rozebírají Wöppelmann a Marcos a
          její vliv na globální odhad přímo testovali Hamlington a kol.{" "}
          <SourceLink id="DOI_10_1002_2015rg000502">Wöppelmann &amp; Marcos, 2016</SourceLink> a{" "}
          <SourceLink id="DOI_10_1002_2016jc011747">Hamlington et al., 2016</SourceLink>
        </p>

        <p>
          Cestu od radarového signálu přes kalibraci a výškové body až k porovnání údajů podrobně vysvětluje
          <Link href="/metody/pobrezni-mereni-hladiny-a-vyskova-reference/#princip"> pobřežní měření hladiny a výšková reference</Link>.
          Součástí je výpočet se skutečnými daty ze San Franciska a rozlišení pohybu vody od pohybu pevniny.
        </p>

        <h3 id="druzicova-mereni">Družice</h3>
        <p>
          Radarový výškoměr vyšle k oceánu krátký mikrovlnný impulz a změří dobu, za kterou se odraz vrátí. Z této doby
          vznikne vzdálenost mezi anténou a mořskou hladinou. Současně musí být velmi přesně určena poloha družice vůči
          Zemi. Výška moře se vypočte jako výška družice nad referenčním povrchem Země minus změřená vzdálenost k oceánu.{" "}
          <SourceLink id="WEB_NASA_How_do_satellites_measure_sea_level_change_NASA_702bb114">NASA Sea Level: družicová altimetrie</SourceLink>{" "}
          Výsledek za jednu sekundu měření má přesnost lepší než ±4 centimetry. Globální průměr je přesnější díky
          velkému počtu opakovaných měření. Složky jeho nejistoty se proto uvádějí v milimetrech.{" "}
          <SourceLink id="DOI_10_5194_os_19_431_2023">Guérou et al., 2023, úvod</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_11_1189_2019">Ablain et al., 2019, tab. 1</SourceLink>{" "}
          Podrobný postup včetně skutečného výpočtu z dat Jasonu-3 vysvětluje
          <Link href="/metody/radarova-a-laserova-altimetrie/#vyska-hladiny"> radarová a laserová altimetrie</Link>.
        </p>

        <p>
          Radarový impulz při cestě zpomaluje vodní pára a elektricky nabité částice v atmosféře. Výpočet proto používá
          měření mikrovlnného radiometru na družici, informace o ionosféře, tlak vzduchu a model přílivu. Opravuje také vliv
          vln na tvar odraženého signálu. Poloha družice se určuje několika nezávislými systémy: navigačními družicemi,
          pozemními rádiovými majáky a laserovým měřením vzdálenosti. Každá z těchto oprav je zveřejněnou součástí
          metodiky, nikoli dodatečným posouváním výsledku podle očekávaného vývoje.{" "}
          <SourceLink id="DOI_10_1007_s10712_016_9389_8">Ablain et al., 2017</SourceLink> a{" "}
          <SourceLink id="WEB_NASA_Sentinel_6B_Extends_Global_Ocean_Height_Record_N_4996a256">NASA: měřicí systém Sentinel-6</SourceLink>
        </p>

        <h3>Kontrola družic pobřežními stanicemi</h3>
        <p>
          Pobřežní stanice a družice neměří tutéž místní veličinu, ale v čase se mohou vzájemně kontrolovat. Průměr vhodně
          vybraných stanic se porovnává s družicovou změnou v jejich okolí. Pokud rozdíl postupně narůstá, může ukázat
          pomalý posun přístroje, dráhy nebo některé opravy. Ablain a kol. zahrnuli porovnání s nezávislými odhady z
          pobřežních stanic do rozboru stability a nejistot družicového záznamu.{" "}
          <SourceLink id="DOI_10_5194_essd_11_1189_2019">Ablain et al., 2019</SourceLink>
        </p>

        <h2 id="vznik-vysledku">Jak vzniká globální výsledek</h2>
        <h3 id="rekonstrukce">Z pobřežních stanic</h3>
        <p>
          Archiv nejprve převede jednotlivé odečty na měsíční průměry a zachová značky chybějících nebo podezřelých dat.
          Výzkumný tým vybere stanice s dostatečně dlouhým a navázaným záznamem, opraví doložený svislý pohyb pevniny a
          vyjádří každou stanici jako změnu vůči jejímu vlastnímu základu. Tím se odstraní nesrovnatelnost místních nul.
          Zachová se pouze změna v čase.
        </p>

        <p>
          Stanice nejsou rozmístěny rovnoměrně. Nejvíce dlouhých záznamů leží v Evropě a Severní Americe, zatímco jižní
          polokoule a dlouhá oceánská pobřeží jsou zastoupena méně. Prostý průměr všech stanic by proto přisoudil hustě
          měřeným oblastem nepřiměřenou váhu. Rekonstrukce rozdělují oceán na oblasti se společným průběhem, používají
          prostorové vzory z kratšího období s lepším pokrytím nebo sestavují mnoho statisticky přípustných variant.
        </p>

        <p>
          Jednotlivé metody vedou k mírně odlišným hodnotám, zejména v první polovině 20. století. Church a White použili
          prostorové vzory odvozené z družicových měření. Dangendorf a kol. spojili dvě metody. Pomalé změny převzali
          z jedné, rychlejší výkyvy z druhé, každou tedy použili v časovém měřítku, kde funguje nejlépe. Frederikse
          a kol. vytvořili 5 000 možných průběhů odpovídajících dostupným stanicím a zveřejnili jejich rozptyl. Rozdíl mezi metodami je součástí nejistoty historického globálního
          výsledku, ne důvodem vybrat jedinou křivku bez srovnání.{" "}
          <SourceLink id="DOI_10_1007_s10712_011_9119_1">Church &amp; White, 2011</SourceLink>,{" "}
          <SourceLink id="DOI_10_1038_s41558_019_0531_8">Dangendorf et al., 2019</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_s41586_020_2591_3">Frederikse et al., 2020</SourceLink>
        </p>

        <h3 id="plosne-vazeni">Z družicových měření</h3>
        <p>
          Družice během přibližně desetidenního cyklu opakovaně protne oceán po předem určených drahách. Z opravených
          výšek se vytvoří mapa odchylek hladiny. <Link href="/metody/prostorove-zpracovani-a-plosne-prumery/#ocean">Hodnota každé buňky se při průměrování násobí plochou oceánu, kterou
          zastupuje</Link>. NASA ve svém ukazateli používá měření zhruba mezi 66° jižní a 66° severní šířky. Polární oblasti mimo
          dráhu družic nejsou přímo pokryty.{" "}
          <SourceLink id="DOI_10_5067_nsind_gmsv1">NASA SSH: popis globálního výpočtu</SourceLink>
        </p>

        <p>
          Na přechodu mezi misemi se nejprve změří jejich vzájemný rozdíl a záznamy se navážou. Zvláštní pozornost vyžaduje
          první přístroj TOPEX/Poseidon. Po letech se ukázalo, že jedna jeho provozní větev vykazovala pomalý posun.
          Beckley a kol. v roce 2017 porovnáním s pobřežními stanicemi ukázali, že posun pravděpodobně způsobovala oprava
          z interního kalibračního režimu přístroje. Když ji vypustili, většina posunu zmizela. Některé současné
          produkty první roky opravují, jiné je při výpočtu zrychlení raději vynechávají. Tato
          volba musí být uvedena u výsledku.{" "}
          <SourceLink id="DOI_10_1002_2017jc013090">Beckley et al., 2017</SourceLink> a{" "}
          <SourceLink id="WEB_Copernicus_Sea_level_Copernicus_b943a537">Copernicus: popis ukazatele</SourceLink>
        </p>

        <p>
          Část produktů přidává opravu dlouhodobého pohybu oceánského dna po zániku dávných ledových příkrovů. Běžně se
          označuje GIA, z anglického <em>glacial isostatic adjustment</em>. Oprava nemění samotné radarové měření. Převádí
          změnu průměrné výšky hladiny na změnu objemu oceánu při stálé ploše pánví. NASA nabízí záznam i bez této opravy,
          zatímco studie Hamlingtona a kol. ji pro svůj výpočet použila. U přesného čísla proto uvádíme konkrétní datový
          soubor, nikoli jen slovo „družice“.
        </p>

        <h2 id="nejistota">Nejistota měření</h2>
        <p>
          Nejistota globálního výsledku má několik podob. Jednotlivý bod ovlivňuje šum radarového odrazu a krátkodobý stav
          oceánu. Celý záznam může ovlivnit pomalý posun dráhy, radiometru nebo propojení dvou misí. Výpočet dlouhodobého
          sklonu navíc závisí na délce zvoleného období. Proto nestačí připojit ke každému měsíci stejnou chybovou úsečku.
          Je nutné popsat také chyby, které spolu v čase souvisejí.{" "}
          Přenos společných vlivů do výsledku vysvětluje <Link href="/metody/vycisleni-a-prenos-nejistoty/#spolecne-vlivy">metoda vyčíslování nejistoty</Link>.
        </p>

        <p>
          Ablain a kol. sestavili pro období 1993–2017 úplnou matici těchto časových souvislostí. Pro sklon za celé období
          odhadli 3,35 ± 0,40 mm za rok a pro změnu tempa 0,12 ± 0,07 mm za rok za rok. Obě rozpětí představují 90% interval
          spolehlivosti. Guérou a kol. výpočet aktualizovali do roku 2021 a zúžili nejistotu sklonu na ±0,30 mm za rok a
          nejistotu změny tempa na ±0,05 mm za rok za rok. Neznamená to, že je hladina každý rok o přesně stejné číslo
          výše. Jednotka „milimetr za rok za rok“ říká, o kolik se během dalšího roku změní roční tempo. Jde o odhad
          dlouhodobého průběhu přes měsíční a meziroční výkyvy.{" "}
          <SourceLink id="DOI_10_5194_essd_11_1189_2019">Ablain et al., 2019</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_os_19_431_2023">Guérou et al., 2023</SourceLink>
        </p>

        <figure className="article-figure article-figure--wide">
          <Image
            className="article-figure__media"
            src="/media/sea-level/hamlington-global-mean-sea-level-1993-2023.png"
            alt="Družicový vývoj globální střední hladiny moře s proloženou zrychlující křivkou"
            width={1000}
            height={596}
            sizes="(max-width: 900px) 100vw, 900px"
            unoptimized
          />
          <figcaption>
            Modrá čára je družicový záznam globální střední hladiny. Červená čára je kvadratické proložení, jehož sklon se
            v čase mění. Rámeček uvádí průměrný sklon 3,3 ± 0,3 mm za rok, změnu tempa 0,077 ± 0,061 mm za rok za rok a
            odhad sklonu 2,1 ± 1,0 mm za rok na začátku oproti 4,5 ± 1,0 mm za rok na konci. Intervaly jsou 90%. Obrázek 1
            z práce <SourceLink id="DOI_10_1038_s43247_024_01761_5">Hamlington et al., 2024</SourceLink>,{" "}
            převzato beze změny,{" "}
            licence <SourceLink id="WEB_Creative_Commons_BY_NC_ND_4_0">CC BY-NC-ND 4.0</SourceLink>.
          </figcaption>
        </figure>

        <h2 id="data">Zveřejňovaná data</h2>
        <h3>PSMSL: jednotlivé pobřežní stanice</h3>
        <p>
          PSMSL zveřejňuje měsíční a roční průměry, souřadnice, historii místní nuly i poznámky ke každé stanici. Pro
          dlouhodobé porovnání je určen soubor RLR. Kompletní archiv lze stáhnout jako ZIP. V jednotlivých textových
          souborech jsou hodnoty, značky chybějících měsíců a informace o kvalitě. Jde o místní relativní hladinu, nikoli o
          hotový globální průměr.{" "}
          <SourceLink id="WEB_Permanent_Service_for_Mean_S_Complete_PSMSL_Data_Set_05055002">Stáhnout kompletní archiv PSMSL</SourceLink>
        </p>
        <p>
          Začátek souboru RLR se může lišit od nejstaršího měření v daném městě.
          <SourceLink id="WEB_Permanent_Service_for_Mean_S_Data_and_Station_Information_for_STOCKHOLM_52369772"> Stockholm v archivu RLR</SourceLink>{" "}
          začíná v roce 1889, zatímco historické odečty výšky hladiny u Slussenu sahají do roku 1774.
        </p>

        <h3>Frederikse et al.: globální rekonstrukce 1900–2018</h3>
        <p>
          Datový balíček k práci z roku 2020 obsahuje globální i oceánské rekonstrukce, jednotlivé pravděpodobné varianty a
          tabulky nejistot. Lze jej stáhnout ve formátu NetCDF a tabulkových souborech. Zveřejněn je také zdrojový kód.
          Tento soubor je vhodný pro dlouhodobý vývoj před družicemi. Čísla jsou roční a jejich nejistota je v první části
          období větší kvůli menšímu počtu stanic.{" "}
          <SourceLink id="DOI_10_5281_zenodo_3862995">Stáhnout data ze Zenodo</SourceLink> a{" "}
          <SourceLink id="WEB_GitHub_GitHub_thomasfrederikse_sealevelbudget_20c_4d484230">výpočetní kód</SourceLink>
        </p>

        <h3>NASA SSH: družicový globální průměr od roku 1993</h3>
        <p>
          Zkratka SSH znamená anglické <em>sea-surface height</em>, tedy výšku mořské hladiny. NASA zveřejňuje textový
          soubor vytvořený z jednoduchých mřížkových map této výšky. Obsahuje datum, globální průměr a doplňující varianty
          zpracování. Datový portál uvádí verzi, datum aktualizace i trvalý identifikátor 10.5067/NSIND-GMSV1. Popis produktu
          neuvádí odstranění sezónního kolísání a výslovně upozorňuje, že chybí oprava GIA. Přesná čísla se proto
          mohou lišit od grafu v primární studii, která tuto opravu přidala.{" "}
          <SourceLink id="DOI_10_5067_nsind_gmsv1">Otevřít data NASA SSH</SourceLink>{" "}
          Katalog a dokumentace jsou veřejné, stažení souborů z archivu vyžaduje bezplatný účet Earthdata.
        </p>

        <h3>Copernicus: globální i regionální družicové mapy</h3>
        <p>
          Copernicus Climate Change Service zveřejňuje denní a měsíční mapy na mřížce 0,25° od roku 1993. Uživatel může
          stáhnout výšku hladiny, její odchylku i nejistotu pro jednotlivé buňky. Současný klimatický ukazatel používá
          stejný základ, odstraňuje pravidelné roční kolísání a pro přehledový graf data vyhlazuje. Globální křivku v CSV a
          mapu regionálních sklonů ve formátu NetCDF, určeném pro vícerozměrná vědecká data, lze stáhnout přímo. CSV je
          běžná textová tabulka, kterou otevře i tabulkový procesor.{" "}
          <SourceLink id="WEB_Copernicus_Sea_level_gridded_data_from_satellite_observatio_0b1348c4">Copernicus Climate Data Store</SourceLink>,{" "}
          <SourceLink id="WEB_Copernicus_globalni_data_CSV_e4635f0c">globální data CSV</SourceLink> a{" "}
          <SourceLink id="WEB_Copernicus_regionalni_data_NetCDF_a6fb7ddf">regionální data NetCDF, aktualizace do srpna 2025</SourceLink>
        </p>

        <p>
          Odkazovaný regionální soubor nyní pokrývá 21. únor 1999 až 2. srpen 2025. Převzatá mapa níže zachycuje
          starší vydání do května 2025. Při opakování výpočtu je proto potřeba zachovat také vydání dat, nejen
          začátek období.
        </p>

        <h2 id="srovnani">Srovnání výsledků</h2>
        <p>
          Pobřežní rekonstrukce a družice se překrývají od roku 1993. Church a White pro období 1993–2009 odhadli z
          družic 3,2 ± 0,4 mm za rok a z pobřežních dat 2,8 ± 0,8 mm za rok. Rozpětí se překrývají. Shoda je důležitá,
          protože oba postupy mají jiné hlavní slabiny: pobřežní výpočet je prostorově řídký a družicový výpočet musí
          dlouhodobě udržet stabilitu několika navazujících přístrojů.{" "}
          <SourceLink id="DOI_10_1007_s10712_011_9119_1">Church &amp; White, 2011</SourceLink>
        </p>

        <p>
          Ani družicové skupiny nezpracovávají data úplně stejně. Ablain a kol. porovnali šest tehdejších globálních
          produktů. Na meziročních měřítkách, tedy v rozmezí jednoho až pěti let, se lišily o 1 až 2 mm. Odhady
          dlouhodobého sklonu se pohybovaly v rozmezí ±0,15 mm za rok. Část chyb je však společná všem produktům,
          protože používají stejné dráhy a podobné atmosférické opravy. Malý rozptyl mezi křivkami proto není úplnou mírou nejistoty.{" "}
          <SourceLink id="DOI_10_5194_essd_11_1189_2019">Ablain et al., 2019</SourceLink>
        </p>

        <p>
          Rozdílné aktuální číslo tedy nemusí znamenat rozdílné měření. Nejprve je třeba zkontrolovat počáteční nulu,
          poslední zahrnutý měsíc, ponechání či odstranění sezónního cyklu, vyhlazení, opravu GIA a zacházení s prvními roky
          TOPEX/Poseidon. Teprve při shodném období a shodných volbách lze porovnat jednotlivé milimetry přímo.
        </p>

        <figure className="article-figure article-figure--wide">
          <Image
            className="article-figure__media"
            src="/media/sea-level/copernicus-regional-sea-level-trends-1999-2025.png"
            alt="Mapa regionálních změn hladiny oceánu od února 1999 do května 2025"
            width={3103}
            height={2399}
            sizes="(max-width: 900px) 100vw, 900px"
            unoptimized
          />
          <figcaption>
            Průměrná roční změna hladiny v jednotlivých částech oceánu od února 1999 do května 2025. Červená znamená
            vzestup, modrá pokles. Stupnice sahá od −10 do +10 mm za rok. Mapa ukazuje, proč globální průměr nelze použít
            jako předpověď pro konkrétní pobřeží. Zdroj a kredit: C3S/ECMWF/CMEMS,{" "}
            <SourceLink id="WEB_Copernicus_Sea_level_Copernicus_b943a537">Copernicus Climate Change Service</SourceLink>.
            Vytvořeno s použitím informací služby Copernicus Climate Change Service 2026. Evropská komise ani ECMWF
            nenesou odpovědnost za další použití.
          </figcaption>
        </figure>

        <h3 id="bilance-hladiny">Kontrola pomocí hmotnosti a objemu vody</h3>
        <p>
          Změnu hladiny lze porovnat také se součtem jejích příspěvků.
          <Link href="/metody/druzicova-gravimetrie/#hmotnost-oceanu"> Družicová gravimetrie</Link>{" "}
          určuje změnu hmotnosti oceánu. Další část vzestupu vzniká rozpínáním vody při oteplování.
          K jejímu výpočtu slouží profily
          <Link href="/metody/odporova-termometrie-a-termistory/#termistory"> teploty</Link>{" "}
          a <Link href="/metody/konduktometrie/#salinita">salinity</Link>, z nichž se odvodí hustota vody.
          V globálním součtu této objemové změně dominuje teplota,
          zatímco změny salinity jsou důležité také pro rozdíly mezi oblastmi.{" "}
          <SourceLink id="DOI_10_1038_s41586_020_2591_3">(Frederikse a kol. 2020)</SourceLink>
        </p>
        <p>
          Příspěvky vyjádřené v milimetrech se sečtou a porovnají s pozorovanou
          změnou hladiny za stejné období a oblast. Shoda v mezích vyčíslené nejistoty
          ukazuje, zda měřené změny hmotnosti a objemu vysvětlují pozorovaný vzestup.{" "}
          <SourceLink id="DOI_10_1038_s41586_020_2591_3">(porovnání bilance hladiny)</SourceLink>
        </p>
        <p>
          Pro roky 1993–2018 publikovali Frederikse a kolegové teplotní příspěvek 1,19 mm za rok
          s 90% intervalem 0,99–1,44 a hmotnostní příspěvek 1,97 mm za rok s intervalem 1,63–2,33.
          Horních 2 000 metrů oceánu zpracovali z map teploty a slanosti, hlubší část doplnili rekonstrukcí.
          Hmotnostní řada spojuje od roku 2003 gravimetrii se staršími odhady ledu a pevninské vody.
          Součet činí 3,16 mm za rok s intervalem 2,78–3,57, pobřežní rekonstrukce 3,35 s intervalem 2,91–3,82
          a družicové měření 3,32 s intervalem 2,87–3,79 mm za rok. Jde o lineární trendy stejného období,
          nikoli rozdíl dvou jednotlivých měření. Nejistoty zahrnují také společné vazby mezi opravami a příspěvky.{" "}
          <SourceLink id="DOI_10_1038_s41586_020_2591_3">(Frederikse a kol. 2020, tab. 1 a metody)</SourceLink>
        </p>

        <h3 id="objem-2004-2007">Souběžná kontrola tří měřicích systémů v letech 2004–2007</h3>
        <p>
          Leuliette a Miller porovnali za leden 2004 až prosinec 2007 teplotní a slanostní profily Argo,
          gravitační měření GRACE a radarové výškoměry Jason-1 a Envisat.
          Vyřadili profily s chybným tlakem a dalšími příznaky špatné kvality.
          Změnu objemu přepočítali z hustoty v horních 900 metrech, kde bylo pokrytí dostatečné i v tropech.
          Rozdíly vůči dlouhodobé prostorové mapě rozdělili do buněk 5° × 5° a vyřadili hodnoty vzdálené od průměru
          buňky více než tři směrodatné odchylky. Po kontrole zůstalo 242 305 profilů. Měsíční mapy pak vytvořili
          interpolací, která mezery doplnila podle prostorové souvislosti údajů.{" "}
          <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009, oddíl 2.2)</SourceLink>
        </p>
        <p>
          Srovnání omezili především na oceán mezi 66° jižní a severní šířky.
          Výškoměry vynechaly pás do 200 km od pobřeží a oblasti s více než polovičním pokrytím ledem.
          Gravimetrie vynechala pás do 300 km od pobřeží, kde se signál oceánu obtížně odděluje od souše.
          Družicová data zahrnují opravy atmosféry, přílivu a pomalé odezvy pevné Země na dávné zalednění.
          Výpočet tak nesrovnává neupravené signály ani úplně totožné pokrytí všemi přístroji.{" "}
          <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009, oddíly 2.1–2.3)</SourceLink>
        </p>
        <p>
          Lineární trend objemového příspěvku činil 0,8 ± 0,8 mm za rok, hmotnostního 0,8 ± 0,5 mm za rok.
          Jejich publikovaný součet 1,5 ± 1,0 mm za rok se zaokrouhlením liší od součtu uvedených zaokrouhlených složek.
          Jason-1 zaznamenal 2,4 ± 1,1 a Envisat 2,7 ± 1,5 mm za rok.
          Všechna rozpětí jsou 95% intervaly z proložení trendu spolu s ročním cyklem.
          Autoři při odhadu těchto intervalů předpokládali nezávislost jednotlivých časových vzorků.
          Čtyři roky mají výraznou meziroční proměnlivost a širokou nejistotu, nejde o dlouhodobé klimatické tempo.{" "}
          <SourceLink id="DOI_10_1029_2008GL036010">(Leuliette a Miller 2009, tab. 1)</SourceLink>
          <a href="/media/tepelna-roztaznost/leuliette-2009-tabulka-1.csv"> Veřejný přepis tabulky trendů</a>.
        </p>

        <h2 id="pozorovani">Pozorování</h2>
        <p>
          Pobřežní stanice dokládají, že globální střední hladina stoupala už před začátkem družicového měření. Frederikse
          a kol. pro roky 1900–2018 odhadli průměrný sklon 1,56 ± 0,33 mm za rok. Nejistota představuje 90% rozpětí. Vývoj
          nebyl rok od roku rovnoměrný a starší část má širší interval kvůli menšímu počtu stanic. Rekonstrukce
          Churcha a Whitea, Dangendorfa a kol. a Frederikse a kol. částečně využívají stejné pobřežní záznamy. Liší se
          v jednotlivých desetiletích, ale všechny ukazují
          vyšší globální střední hladinu na konci 20. století než na jeho začátku.{" "}
          <SourceLink id="DOI_10_1007_s10712_011_9119_1">Church &amp; White, 2011</SourceLink>,{" "}
          <SourceLink id="DOI_10_1038_s41586_020_2591_3">Frederikse et al., 2020</SourceLink>,{" "}
          <SourceLink id="DOI_10_1038_s41558_019_0531_8">Dangendorf et al., 2019</SourceLink>
        </p>

        <p>
          Družice poskytují téměř globální a pravidelně opakované měření od roku 1993. Po uzavření roku 2025 byla globální
          střední hladina podle vyhodnocení NASA přibližně o deset centimetrů výše než na počátku družicového záznamu.
          Průběžný datový soubor NASA SSH zveřejňuje přesnější hodnoty po jednotlivých týdnech, může obsahovat
          i sezónní kolísání a při novém zpracování se může o několik milimetrů změnit i ve starší
          části. Proto zde celkovou změnu uvádíme za uzavřený rok a zaokrouhlenou na centimetry.{" "}
          <SourceLink id="WEB_NASA_NASA_Analysis_Shows_La_Nina_Limited_Sea_Level_Ri_3e8936b8">NASA: roční změna 2025</SourceLink> a{" "}
          <SourceLink id="DOI_10_5067_nsind_gmsv1">NASA SSH, verze 1</SourceLink>
        </p>

        <p>
          Změnilo se také tempo. Hamlington a kol. odhadli pro období 1993–2023 průměrný sklon 3,3 ± 0,3 mm za rok. Sklon
          pro začátek záznamu vyšel 2,1 ± 1,0 mm za rok a pro jeho konec 4,5 ± 1,0 mm za rok. Odpovídající změna tempa byla
          0,08 ± 0,06 mm za rok za rok. Všechny nejistoty jsou 90% intervaly a výpočet zahrnuje chyby měření, návaznost
          misí i časově související výkyvy.{" "}
          <SourceLink id="DOI_10_1038_s43247_024_01761_5">Hamlington et al., 2024</SourceLink>
        </p>

        <h3 id="pokles-2010-2011">Krátkodobý pokles v letech 2010–2011</h3>
        <p>
          Mezi březnem 2010 a květnem 2011 klesla družicově měřená globální hladina přibližně o 5 mm.
          Boening a kolegové porovnali radarové výškoměry, gravimetrii GRACE a profily Argo v horních 900 metrech.
          Ze záznamů odstranili pravidelný roční cyklus a vyhladili krátké výkyvy.
          Oceánská hmotnost podle GRACE klesla přibližně o 1 800 gigatun, tedy 1 800 miliard tun.
          Teplotní příspěvek se během epizody měnil, ale mezi jejím začátkem a koncem zůstal téměř stejný.
          GRACE současně zaznamenala přírůstek zásob vody zejména v Austrálii, na severu Jižní Ameriky a v jihovýchodní Asii.{" "}
          <SourceLink id="DOI_10_1029_2012gl053055">(Boening a kol. 2012, obr. 2–3)</SourceLink>
        </p>
        <p>
          Studie uvádí nejistotu 1,6 mm pro jednu hodnotu hladiny vyhlazenou přes 60 dní.
          U součtu hmotnostního a objemového příspěvku ukazuje chybové úsečky 2,5 mm.
          Tato čísla nejsou nejistotou celého pětimilimetrového rozdílu mezi začátkem a koncem epizody.
          Odhady oceánské a pevninské hmotnosti navíc sdílejí gravitační měření, zatímco výškoměry a Argo přinášejí jiné vstupy.{" "}
          <SourceLink id="DOI_10_1029_2012gl053055">(Boening a kol. 2012, oddíl 2 a popisek obr. 2)</SourceLink>
        </p>

        <h3>Rozdíly mezi roky a oblastmi</h3>
        <p>
          Jednotlivé roky se od dlouhodobého průběhu výrazně odchylují. NASA vyčíslila přírůstek v roce 2024 na 5,9 mm,
          zatímco v roce 2025 na 0,8 mm. Jeden pomalý rok proto neruší změnu zjištěnou za tři desetiletí a jeden rychlý rok
          ji sám neurčuje. Pro sklon a změnu tempa se používá celý záznam s uvedenou nejistotou.{" "}
          <SourceLink id="WEB_NASA_NASA_Analysis_Shows_La_Nina_Limited_Sea_Level_Ri_3e8936b8">NASA: roční změna 2025</SourceLink>
        </p>

        <p>
          Globální průměr současně nepopisuje všechny části oceánu. Mapa Copernicus pro únor 1999 až květen 2025 obsahuje
          rozsáhlé oblasti se sklonem o několik milimetrů za rok vyšším i nižším než globální hodnota. Místy se rozdíl
          blíží ±5 mm za rok.{" "}
          <SourceLink id="WEB_Copernicus_Sea_level_Copernicus_b943a537">Copernicus: ukazatel hladiny moře</SourceLink>{" "}
          Pobřežní výsledek navíc mění svislý pohyb souše. Pro konkrétní město je proto nutný místní
          vodočet a místní pohyb pevniny, zatímco globální střední hladina odpovídá na otázku, jak se mění oceán jako celek.
        </p>

        <div className="article-observation-summary">
          <p className="eyebrow">Shrnutí pozorování</p>
          <p>
            V rekonstrukci pro roky 1900–2018 stoupala globální střední hladina moře v průměru přibližně o
            1,56 milimetru za rok.
            Od začátku roku 1993 do konce roku 2025 se zvýšila přibližně o deset centimetrů.
            Průměrné tempo za roky 1993–2023 činilo 3,3 milimetru za rok a během tohoto období vzrostlo přibližně z
            2,1 na 4,5 milimetru za rok. Jednotlivé roky kolem dlouhodobého růstu výrazně kolísají: v roce 2024 hladina
            stoupla o 5,9 milimetru a v roce 2025 o 0,8 milimetru. Také jednotlivé části oceánu se mění různou rychlostí.
            Jejich dlouhodobý průběh se místy liší od globální hodnoty přibližně o pět milimetrů za rok oběma směry.
          </p>
        </div>

        <aside className="article-related" aria-label="Související mechanismus">
          <p>Jak rozlišujeme příčiny změny vysvětluje článek <Link href="/mechanismy/bilance-globalni-hladiny-more/">Proč stoupá globální hladina moře?</Link> Porovnává rozpínání vody a její přísun z pevniny s měřenou výškou hladiny.</p>
          <p>Laboratorní základ objemového přepočtu rozebírá článek <Link href="/mechanismy/tepelna-roztaznost-morske-vody/">Proč se objem mořské vody mění s teplotou a slaností?</Link> Ukazuje kontrolovaná srovnání, přesnost rovnice hustoty i její použití po vrstvách oceánu.</p>
          <p>Další vzestup při různých emisích počítá projekce <Link href="/projekce/vzestup-hladiny/">O kolik může hladina moře stoupnout do roku 2150?</Link> Co vyšší hladina znamená pro pobřežní města při vysokém přílivu, sleduje článek <Link href="/dusledky/priliv-v-pobreznich-ulicich/">Příliv v pobřežních ulicích</Link>.</p>
        </aside>

        <h2 id="prameny">Prameny, data a licence</h2>
        <p>
          K odborným pracím uvádíme DOI a veřejný plný text bez předplatného. Článek Ablaina a kol. z roku 2017
          je v univerzitním repozitáři součástí disertace, na stranách PDF 153–177. Datové portály vedou
          k původnímu poskytovateli. Stažení mřížkových dat z Climate Data Store i souborů z archivu NASA vyžaduje bezplatný účet
          u příslušného poskytovatele.
          Záznamy zdrojů tohoto článku nepoužívají kopie na Google Drivu.
        </p>
        <div className="article-sources">
          <section>
            <h3>Definice a primární práce</h3>
            <ul>
              <li><SourceLink id="DOI_10_1029_2008GL036010">Leuliette a Miller (2009): souběžná kontrola Argo, GRACE a výškoměrů</SourceLink> – veřejný plný text, výběr dat v oddílu 2 a 95% intervaly trendů v tabulce 1.</li>
              <li><SourceLink id="DOI_10_1029_2012gl053055">Boening a kol. (2012): pokles hladiny během La Niña</SourceLink> – veřejná konečná publikovaná verze, přístroje a zpracování v oddílu 2, porovnání na obrázcích 2–3.</li>
              <li><SourceLink id="DOI_10_1007_s10712_019_09525_z">Gregory et al. (2019): terminologie místní a globální hladiny</SourceLink> – otevřený článek a PDF.</li>
              <li><SourceLink id="DOI_10_1007_s10712_011_9119_1">Church &amp; White (2011): globální rekonstrukce od konce 19. století</SourceLink> – otevřený článek a PDF.</li>
              <li><SourceLink id="DOI_10_1038_s41558_019_0531_8">Dangendorf et al. (2019): rekonstrukce globální hladiny 1900–2015 a její zrychlení od 60. let</SourceLink> – veřejný plný text v institucionálním repozitáři.</li>
              <li><SourceLink id="DOI_10_1038_s41586_020_2591_3">Frederikse et al. (2020): globální hladina od roku 1900</SourceLink> – článek, data a kód jsou dostupné samostatně.</li>
              <li><SourceLink id="DOI_10_1038_s43247_024_01761_5">Hamlington et al. (2024): tempo a jeho změna v družicovém období</SourceLink> – otevřený článek a PDF, text i obrázky pod licencí <SourceLink id="WEB_Creative_Commons_BY_NC_ND_4_0">CC BY-NC-ND 4.0</SourceLink>.</li>
            </ul>
          </section>

          <section>
            <h3>Historie měření</h3>
            <ul>
              <li><SourceLink id="WEB_Permanent_Service_for_Mean_S_PSMSL_amsterdamska_mereni_od_roku_1682_a5054f03">Spencer, Woodworth a Pugh (1988), PSMSL: doplňkové dlouhé záznamy hladiny</SourceLink> – tabulky včetně amsterdamských měření od roku 1682, popis oprav a odkazy na původní práce.</li>
              <li><SourceLink id="DOI_10_1038_s41597_022_01223_7">Inayatillah et al. (2022): digitalizace historických měření v ústí Temže</SourceLink> – otevřený článek, PDF a data.</li>
              <li><SourceLink id="WEB_Permanent_Service_for_Mean_S_About_PSMSL_7904d751">PSMSL: mezinárodní služba založená v roce 1933</SourceLink>.</li>
              <li><SourceLink id="WEB_NASA_TOPEX_POSEIDON_PO_DAAC_JPL_NASA_b5a07e8b">NASA: mise TOPEX/Poseidon</SourceLink> – stručná karta mise.</li>
            </ul>
          </section>

          <section>
            <h3>Měření, návaznost a nejistota</h3>
            <ul>
              <li><SourceLink id="DOI_10_1007_s10712_016_9389_8">Ablain et al. (2017): družicová altimetrie v globálním a regionálním měřítku</SourceLink>.</li>
              <li><SourceLink id="DOI_10_1002_2017jc013090">Beckley et al. (2017): posun měření TOPEX/Poseidon a jeho příčina</SourceLink> – článek volně čitelný u vydavatele.</li>
              <li><SourceLink id="DOI_10_5194_essd_11_1189_2019">Ablain et al. (2019): úplný rozpočet nejistot</SourceLink> – otevřený článek, PDF a data.</li>
              <li><SourceLink id="DOI_10_5194_os_19_431_2023">Guérou et al. (2023): aktualizovaný družicový výsledek a nejistoty</SourceLink> – otevřený článek a PDF.</li>
              <li><SourceLink id="DOI_10_1002_2015rg000502">Wöppelmann &amp; Marcos (2016): svislý pohyb pevniny</SourceLink>.</li>
              <li><SourceLink id="DOI_10_1002_2016jc011747">Hamlington et al. (2016): vliv svislého pohybu pevniny na globální výpočet</SourceLink> – veřejný plný text v univerzitním repozitáři.</li>
              <li><SourceLink id="WEB_Permanent_Service_for_Mean_S_Revised_Local_Reference_RLR_Definition_25cc4b55">PSMSL: dokumentace revidované místní reference</SourceLink>.</li>
            </ul>
          </section>

          <section>
            <h3>Stažení dat</h3>
            <ul>
              <li><SourceLink id="WEB_Permanent_Service_for_Mean_S_Complete_PSMSL_Data_Set_05055002">PSMSL: kompletní měsíční a roční pobřežní data</SourceLink> – ZIP a textové soubory.</li>
              <li><SourceLink id="DOI_10_5281_zenodo_3862995">Frederikse et al.: rekonstrukce 1900–2018</SourceLink> – NetCDF a tabulky.</li>
              <li><SourceLink id="DOI_10_5067_nsind_gmsv1">NASA SSH Global Mean Sea Level, verze 1</SourceLink> – průběžně aktualizovaný textový soubor, metadata a návod.</li>
              <li><SourceLink id="WEB_Copernicus_Sea_level_gridded_data_from_satellite_observatio_0b1348c4">Copernicus: globální družicové mapy hladiny</SourceLink> – NetCDF po bezplatném přihlášení.</li>
              <li><SourceLink id="DOI_10_17882_58344">Ablain et al.: matice nejistot globálního družicového záznamu</SourceLink> – volně stažitelná vědecká data.</li>
            </ul>
          </section>

          <section>
            <h3>Obrázky a licence</h3>
            <ul>
              <li>Graf 1993–2025: <SourceLink id="WEB_NASA_NASA_Scientific_Visualization_Studio_Global_Mean_def00bc2">NASA Scientific Visualization Studio</SourceLink>, použití podle pravidel NASA.</li>
              <li>Pobřežní stanice: <SourceLink id="WEB_NOAA_What_is_a_tide_gauge_ecb1078b">NOAA Ocean Service</SourceLink>, veřejná doména USA.</li>
              <li>Graf tempa: obrázek 1 v <SourceLink id="DOI_10_1038_s43247_024_01761_5">Hamlington et al. (2024)</SourceLink>, převzato beze změny, licence <SourceLink id="WEB_Creative_Commons_BY_NC_ND_4_0">CC BY-NC-ND 4.0</SourceLink>.</li>
              <li>Regionální mapa: <SourceLink id="WEB_Copernicus_Sea_level_Copernicus_b943a537">C3S/ECMWF/CMEMS</SourceLink>, licence Copernicus s uvedeným kreditem a vyloučením odpovědnosti.</li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
