import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

export function SnowPermafrostArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2>Co pozorujeme</h2>
        <p className="article-prose__intro">
          Sníh na souši pozorujeme jako plochu, dobu trvání, výšku a množství vody uložené ve sněhové pokrývce.
          U permafrostu sledujeme teplotu půdy nebo horniny v určené hloubce a největší hloubku, do níž během
          roku rozmrzne aktivní vrstva. Výsledkem je několik samostatně označených údajů, u nichž musí být uvedeno
          místo, období, jednotka a způsob měření.
        </p>

        <p>
          Toto vymezení odpovídá způsobu, jakým jsou pozorování zveřejňována v hlavních odborných souborech. Rozsah
          sněhu nad severní polokoulí popisují <SourceLink id="DOI_10_5194_essd_7_137_2015">Estilow,
          Young a Robinson, 2015</SourceLink> a vodní hodnotu a hmotnost sněhu{" "}
          <SourceLink id="DOI_10_1038_s41597_021_00939_2">Luojus et al., 2021</SourceLink>.
          Teplotu permafrostu a hloubku aktivní vrstvy shromažďuje celosvětová pozorovací síť Global Terrestrial Network for Permafrost (GTN-P).
          Její databázi popsali{" "}
          <SourceLink id="DOI_10_5194_essd_7_245_2015">Biskaborn et al., 2015</SourceLink>.
          Globální změnu teploty vrtů vyhodnotili{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019</SourceLink> a
          opakované měření sezónního rozmrzání koordinuje program Circumpolar Active Layer Monitoring (CALM),
          původně zaměřený na oblasti kolem severního pólu a později rozšířený i do hor a Antarktidy.{" "}
          <SourceLink id="DOI_10_1080_1088937x_2021_1988001">Nelson, Shiklomanov a Nyland, 2021</SourceLink>
        </p>

        <h3 id="vlastnosti-snehu">Sníh: plocha, trvání a množství vody</h3>
        <p>
          Rozsah sněhu udává, kolik území splnilo v daném dni, týdnu nebo měsíci podmínku „pokryto sněhem“. Družicová
          mapa je rozdělena na buňky a každá buňka dostane označení sníh, bez sněhu, případně podíl pokrytý sněhem.
          Rozsah vznikne součtem ploch označených buněk. Doba trvání se počítá z počtu dnů mezi objevením a zmizením
          sněhu nebo z celkového počtu dnů se sněhem. Výsledek tedy závisí i na prostorovém rozlišení, četnosti snímků
          a hranici, od které se buňka považuje za zasněženou.
        </p>

        <p>
          Výška sněhu říká, jak silná je vrstva od země k povrchu. Vodní hodnota navíc zahrnuje hustotu: dvacet
          centimetrů lehkého čerstvého sněhu může obsahovat méně vody než deset centimetrů starého zhutněného sněhu.
          V terénu se proto odebere svislý válec sněhu o známé ploše, změří se jeho délka a hmotnost a z nich se určí
          výška i vodní hodnota. Ve velkých oblastech vodní hodnotu odhadují
          družicové mikrovlnné přístroje. Jednotnou definici SWE uvádí{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_WMO_OSCAR_nbsp_nbsp_Details_for_Variable_Snow_wa_142b8371">Světová meteorologická organizace</SourceLink>.
        </p>

        <figure className="article-figure">
          <Image
            className="article-figure__media"
            src="/media/snow-permafrost/usgs-snow-core-measurement.jpg"
            alt="Pracovník měří skládacím metrem vyjmutý sněhový válec na ledovci Sperry v Montaně, vpravo stojí jádrový vrták"
            width={1000}
            height={667}
            sizes="(max-width: 900px) 100vw, 900px"
            unoptimized
          />
          <figcaption>
            Měření sněhu na ledovci Sperry v americké Montaně. Pracovník měří délku sněhového válce vyjmutého ze sněhu,
            vpravo stojí jádrový vrták. Z délky, průřezu a hmotnosti válce se určí hustota sněhu a množství vody.
            Zdroj fotografie:{" "}
            <SourceLink id="WEB_U_S_Geological_Survey_Snow_core_measurement_04ddf039">USGS</SourceLink>, fotografie
            vlády USA, volné dílo.
          </figcaption>
        </figure>

        <p>
          Jedno místo nereprezentuje celou krajinu. Na sněhoměrné trase se proto odběr opakuje v předem určených
          a označených bodech.{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">(WMO, 2024, svazek II, oddíl 2.4.1.2)</SourceLink>
        </p>

        <p>
          Odběr vzorku, výpočet množství vody a kontrolu výsledku podrobně vysvětluje metoda
          <Link href="/metody/mereni-vysky-hustoty-a-vodni-hodnoty-snehu/#vyska-a-hustota"> měření výšky, hustoty a vodní hodnoty sněhu</Link>.
          Obsahuje také výpočet ze čtyř skutečných odběrů v arktickém sněhovém profilu.
        </p>

        <p>
          Padající sníh lze zachytit také do
          <Link href="/metody/srazkomery-a-disdrometry/#pouziti"> srážkoměru</Link>.
          Ten určí vodu přinesenou srážkami za daný interval.{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_Guide_to_Instruments_and_Methods_of_Observation_93c4c4a4">(WMO, 2024, svazek I, oddíl 6.1.1)</SourceLink>{" "}
          Vodní hodnota sněhové pokrývky naproti tomu udává vodu, která je ve sněhu na zemi uložená v okamžiku měření.{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">(WMO, 2024, svazek II, kapitola 2)</SourceLink>{" "}
          Tato zásoba závisí kromě sněžení také na tání, odtoku a přenosu větrem.
          Oba údaje proto při sledování sněhu odpovídají na odlišné otázky.
        </p>

        <h3>Permafrost: teplota a sezónní rozmrzání</h3>
        <p>
          Permafrost je půda nebo hornina, jejíž teplota zůstává nejméně dva roky po sobě na 0 °C nebo níže.
          Může být ve zmrzlé rašelině, štěrku i pevné skále a
          může obsahovat mnoho ledu, málo ledu nebo žádný viditelný led.{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">(WMO, 2024, svazek II, oddíly 4.1.2 a 4.1.3)</SourceLink>{" "}
          Ve vrtu se proto uvádí teplota v přesné
          hloubce. Pro porovnání více let se často volí hloubka, kde už roční kolísání nepřesahuje přibližně 0,1 °C.
          Tato hloubka se nazývá hloubka nulového ročního kolísání.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019</SourceLink>{" "}
          Čidla v menších hloubkách naopak zachycují, jak se teplota během roku mění a kam až sahá letní tání.{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">(WMO, 2024, svazek II, oddíl 4.2.1.1)</SourceLink>
        </p>

        <p>
          Tloušťka aktivní vrstvy je největší svislá vzdálenost mezi povrchem a rozhraním, kam v daném roce proniklo
          tání. V zemině se obvykle zjišťuje na konci léta sondou zasouvanou až k tvrdé zmrzlé vrstvě. V kamenité půdě,
          kde sonda neprojde, se používají trubice naplněné kapalinou nebo teplotní čidla v několika hloubkách.
          Opakování na stejné síti bodů omezuje vliv náhodného výběru místa. Protokol sítě{" "}
          <SourceLink id="WEB_National_Snow_and_Ice_Data_C_Circumpolar_Active_Layer_Monitoring_CALM_Program_28cfbc3c">CALM</SourceLink> používá podle lokality
          čtvercové sítě o straně přibližně 100 až 1 000 metrů nebo transekty, tedy trasy s opakovaným měřením ve stejných bodech.
        </p>

        <h2>Historie pozorování</h2>
        <h3>Sníh</h3>
        <p>
          Pravidelné místní záznamy výšky sněhu vznikaly u meteorologických stanic, ale pro vodní zásobu bylo třeba
          měřit také hustotu. James E. Church zavedl roku 1909 na Mount Rose v Nevadě odběr celého sněhového sloupce
          přenosnou trubicí a váhou. Jeho postup se stal základem sněhoměrných tras, na nichž se během zimy opakovaně
          měří stejné body. Historii metody a její rozšíření v západních Spojených státech popisuje{" "}
          <SourceLink id="WEB_nrcs_usda_gov_historie_programu_Snow_Survey_f7dd6c0d">historie programu Snow Survey</SourceLink>{" "}
          americké služby pro ochranu přírodních zdrojů (NRCS).
        </p>

        <p>
          Souvislý obraz celé severní polokoule přinesly meteorologické družice. Americká Národní správa pro oceán
          a atmosféru (NOAA) začala v říjnu 1966
          vytvářet týdenní mapy sněhové pokrývky z viditelných snímků. Zpočátku se kreslily ručně. Při převodu do
          digitální podoby odpovídá buňka na 60° severní šířky přibližně 191 kilometrům. Přístroje, podkladové mapy
          i pracovní postup se v dalších desetiletích měnily. Soubor
          Rutgers Global Snow Lab zachoval původní mapy a spojil je s denním systémem Interactive Multisensor Snow and
          Ice Mapping System (IMS), který soustřeďuje údaje z více přístrojů a funguje od roku 1997.
          Do dlouhodobého souboru jeho mapy vstupují od června 1999.
          Podrobný popis vzniku, kontrol a změn publikovali{" "}
          <SourceLink id="DOI_10_5194_essd_7_137_2015">Estilow, Young a Robinson, 2015</SourceLink>.
        </p>

        <p>
          Množství vody ve sněhu začaly nad kontinenty soustavně mapovat pasivní mikrovlnné radiometry. Záznam
          GlobSnow využívá mikrovlnná měření družice Nimbus-7 od roku 1979 a měření navazujících družic. Družicový
          signál se v něm spojuje s výškou sněhu naměřenou stanicemi. Tím vznikají mapy SWE pro nezaledněnou pevninu
          od 35° severní šířky s výjimkou horských oblastí. Starší družice měřila obden, od podzimu 1987 jsou podklady
          denní. Verzi 3 a celý výpočet popsali{" "}
          <SourceLink id="DOI_10_1038_s41597_021_00939_2">Luojus et al., 2021</SourceLink>.
        </p>

        <h3>Permafrost</h3>
        <p>
          Teploty zmrzlé půdy se dlouho měřily v jednotlivých vrtech pro stavby, doly a místní výzkum. Příkladem jsou
          čtyři vrty v Utqiaġviku na Aljašce, v nichž pracovníci laboratoře Naval Arctic Research Laboratory měřili
          teplotu v letech 1950–1961. Americká geologická služba USGS v roce 2025 zveřejnila digitalizované původní
          hodnoty, kalibrační tabulky i opravené teploty. Oprava zahrnuje převod elektrického odporu na teplotu,
          kontrolu v ledové lázni a odstranění zjevných odlehlých hodnot. Skeny původních listů jsou podle popisu
          poskytovány na vyžádání.{" "}
          <SourceLink id="DOI_10_5066_p9wrgci3">USGS: Permafrost ground temperature 1950–1961</SourceLink>
        </p>

        <p>
          Mezinárodně srovnatelné sledování aktivní vrstvy začalo vznikat v roce 1991 jako program CALM. Jeho smyslem
          bylo dlouhodobě a jednotným postupem sledovat, jak aktivní vrstva reaguje na klima. Údaje o vegetaci, krajině
          a půdě získávaly větší váhu až v pozdějších fázích programu. Druhou část
          systému tvoří vrty s teplotními čidly. Obě větve byly spojeny v síti Global Terrestrial Network for Permafrost,
          která spravuje údaje o teplotě permafrostu a tloušťce aktivní vrstvy. Vývoj sítě shrnují{" "}
          <SourceLink id="DOI_10_5194_essd_7_245_2015">Biskaborn et al., 2015</SourceLink> a{" "}
          <SourceLink id="DOI_10_1080_1088937x_2021_1988001">Nelson, Shiklomanov a Nyland, 2021</SourceLink>.
        </p>

        <p>
          Mezinárodní polární rok 2007–2009 rozšířil počet vrtů a sjednotil část jejich odečtů. Právě roky 2007–2016
          proto umožnily jednotné globální vyhodnocení: autoři shromáždili údaje ze 154 vrtů a pro výpočet trendu
          vybrali 123 dostatečně dlouhých záznamů. Některé místní
          záznamy jsou mnohem delší: například soubor severoaljašských vrtů zahrnuje měření od roku 1973.{" "}
          <SourceLink id="DOI_10_5194_essd_6_201_2014">Clow, 2014</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019</SourceLink>
        </p>

        <h2>Jak vzniká zveřejněný záznam</h2>
        <h3 id="rozsah-snehu">Mapa rozsahu sněhu</h3>
        <p>
          Viditelné a blízké infračervené snímky rozeznávají sníh podle toho, jak odráží různé vlnové délky světla.
          Princip měření a porovnání pásem podrobněji vysvětluje metoda{" "}
          <Link href="/metody/opticke-a-multispektralni-snimkovani/#spektralni-indexy">optického a multispektrálního snímkování</Link>.
          Novější systém IMS dává analytikovi vedle několika družic také mikrovlnná data, hlášení stanic a předchozí
          mapu. Analytik vychází z mapy předchozího dne a označí buňky se sněhem a ledem. Ke kontrole má k dispozici
          pozemní údaje. Denní produkt
          je od roku 1997 dostupný v rozlišení přibližně 24 km, od roku 2004 také 4 km a od roku 2014 také 1 km.{" "}
          <SourceLink id="WEB_NSIDC_IMS_User_Guide_G02156">(U.S. National Ice Center: příručka k datům IMS)</SourceLink>{" "}
          Data uchovává Národní středisko pro data o sněhu a ledu (NSIDC).
        </p>

        <p>
          Mraky zakrývají povrch a polární noc omezuje viditelné snímky. Analytik proto používá více zdrojů a někdy
          přenese hranici sněhu z předchozího dne. Les, hory a roztříštěná jarní pokrývka mohou v jedné buňce skrýt
          malé zasněžené plochy. Historická týdenní mapa zachycovala poslední dostupný pohled na povrch během
          týdne, nikoli průměr všech sedmi dnů.
        </p>

        <p>
          Spojení starých a nových map vyžaduje výslovnou kontrolu. Historická buňka se označovala za zasněženou,
          pokud sníh pokrýval alespoň polovinu její pevniny. Autoři dlouhodobého souboru přepočítali jemnější IMS
          na původní hrubou síť a porovnali souběžná měření z června 1997 až května 1999. Nejlepší návaznost vyšla
          při hranici 42 % zasněžených pevninských bodů IMS v hrubé buňce. Od června 1999 používají pondělní mapy
          IMS, aby časově navázali na konec staršího mapovacího týdne. Rozsah sněhu pak získají součtem skutečných
          ploch buněk. Toto sjednocení omezuje skok při změně systému, ale samo neodstraní všechny změny citlivosti
          družicového pozorování. <SourceLink id="DOI_10_5194_essd_7_137_2015">Estilow et al., 2015, oddíl 3</SourceLink>
        </p>

        <h3 id="vodni-hodnota">Vodní hodnota a hmotnost sněhu</h3>
        <p>
          <Link href="/metody/pasivni-mikrovlnna-radiometrie/#snih">Pasivní mikrovlnný radiometr</Link>{" "}
          měří přirozené záření povrchu na několika frekvencích. Sněhová zrna záření
          rozptylují a rozdíl mezi kanály souvisí s množstvím sněhu. GlobSnow v3 kombinuje kanály kolem 19 a 37 GHz
          se staniční výškou sněhu. Gigahertz vyjadřuje miliardu kmitů za sekundu. Model nejprve přizpůsobí velikost
          zrn tak, aby co nejlépe vysvětlil záření a naměřenou výšku. Nejde o přímé měření jednotlivých zrn.
          Potom odhadne SWE v buňkách o rozměru 25 × 25 km. Používá přitom stálou hustotu sněhu 240 kg/m³.
          U mokrého sněhu mikrovlnný odhad nefunguje a výpočet se opírá pouze o výšku dopočítanou mezi stanicemi.
          Součet SWE násobené plochou buněk dává hmotnost sněhu.{" "}
          <SourceLink id="DOI_10_1038_s41597_021_00939_2">Luojus et al., 2021, popis algoritmu a ověření</SourceLink>
        </p>

        <p>
          Denní mapy se ověřovaly pomocí nezávislých sněhoměrných tras z Kanady, Finska a Ruska. Pro roky
          1980–2016 vyšla chyba označovaná RMSE 52,6 mm SWE. U hodnot pod 150 mm činila 32,7 mm. RMSE je odmocnina
          průměru čtverců rozdílů od kontrolních měření: vyjadřuje velikost odchylek a větším chybám dává větší váhu.
          Hluboký sníh bývá podhodnocen, protože mikrovlnný signál postupně přestává růst. Hustý les mění záření
          a horské oblasti se kvůli složitému terénu a nedostatku stanic vynechávají.
        </p>

        <p>
          Měsíční produkt navíc obsahuje variantu opravenou podle sněhoměrných tras. Tyto trasy pak už nemohou
          současně sloužit jako nezávislý důkaz přesnosti téže opravy. Oprava je pro daný kalendářní měsíc stejná
          ve všech letech a je{" "}
          <SourceLink id="DOI_10_1594_pangaea_911944">v archivu PANGAEA</SourceLink> dostupná pro únor až květen.
          Čísla z ověření denních map proto nelze vydávat za
          nezávislé ověření opravené měsíční hmotnosti. Omezení výslovně rozebírají{" "}
          <SourceLink id="DOI_10_1038_s41597_021_00939_2">Luojus et al., 2021, oddíly Technical Validation a Usage Notes</SourceLink>.
        </p>

        <h3 id="teplota-vrtu">Teplota ve vrtu</h3>
        <p>
          Do vrtu se spustí kabel s elektrickými teploměry v přesně změřených hloubkách. V některých vrtech zůstává
          kabel trvale a zapisovač ukládá hodnoty několikrát denně. Jinde se přenosná sonda spouští při pravidelné
          návštěvě. Po vrtání je třeba počkat, než se teplota okolní horniny vrátí k původnímu stavu. Zveřejněný údaj
          musí uvádět hloubku čidla, datum, kalibraci a odhad nejistoty. Čidlo obvykle měří elektrický odpor,
          který se převádí na teplotu pomocí kalibrace. Princip tohoto převodu
          vysvětluje <Link href="/metody/odporova-termometrie-a-termistory/#termistory">měření termistory</Link>.
          Clow popisuje porovnání každého přístroje s referenčním
          platinovým teploměrem v řízené lázni i změnu převodního výpočtu po modernizaci laboratoře v 90. letech.
          U starších aljašských vrtů také upozorňuje, že zveřejněná teplota ještě obsahuje zbytkový vliv vrtání.{" "}
          <SourceLink id="DOI_10_5194_essd_6_201_2014">Clow, 2014, oddíly 1 a 2.2.2</SourceLink>
        </p>

        <p id="rekonstrukce">
          Rozložení teplot po hloubce uchovává také stopu starších změn povrchu.
          Její měření a vyhodnocení vysvětluje metoda{" "}
          <Link href="/metody/rekonstrukce-teploty-z-vrtu/#rekonstrukce">rekonstrukce teploty z vrtů</Link>.
          Taková rekonstrukce může doplnit historii před začátkem pravidelných měření.{" "}
          <SourceLink id="DOI_10_5194_essd_6_201_2014">(Clow 2014, klimatické využití vrtů)</SourceLink>
        </p>

        <p>
          Pro dlouhodobé porovnání se používá roční průměr v hloubce, kde je sezónní kolísání malé. Jednotlivé vrty
          mají odlišnou hloubku, a proto Biskaborn et al. vybírali čidlo nejblíže hloubce s ročním kolísáním nejvýše
          0,1 °C. Prostřední hodnota těchto hloubek byla 12 metrů. V každém vrtu pak porovnávali stále stejnou hloubku. Pro trend
          požadovali nejméně pět ročních průměrů, alespoň jeden z let 2007–2009 a jeden z let 2015–2016.
          Kratší záznamy někdy prodloužili vypočteným trendem o jeden až tři roky. Blízké vrty seskupili,
          zohlednili kvalitu záznamu a deset geografických oblastí vážili podle jejich plochy permafrostu.
          Tento krok rozebírá metoda <Link href="/metody/prostorove-zpracovani-a-plosne-prumery/#permafrost">prostorového zpracování teplot permafrostu</Link>.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019, metody</SourceLink>
        </p>

        <p>
          Kalibrace určuje přesnost jednotlivé teploty, stálost přístroje přesnost její změny. V globálním souboru
          uváděli autoři přesnost čidel od 0,01 do 0,25 °C. Stálá kalibrační odchylka se při rozdílu dvou teplot
          odečte, měnící se chyba čidla však může trend zkreslit. Přenosné sondy lze znovu kontrolovat v lázni.
          Čidla trvale zamrzlá ve vrtu se kontrolují hůře a podezřelá měření se vyřazují.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019, kontrola kvality</SourceLink>
        </p>

        <h3 id="aktivni-vrstva">Hloubka aktivní vrstvy</h3>
        <p>
          Postup terénního měření, porovnání přístrojů a opakovatelný výpočet z jednotlivých bodů
          rozvádí metoda <Link href="/metody/mereni-hloubky-sezonniho-rozmrzani/#sonda">Měření hloubky sezónního rozmrzání</Link>.
        </p>
        <p>
          Mechanická sonda se na konci období tání zatlačí svisle do půdy, dokud nenarazí na zmrzlé rozhraní. Odečtená
          vzdálenost se zapíše v každém bodu sítě a z bodů se vypočítá průměr i rozpětí. Pokud tání pokračuje po dni
          návštěvy, jednorázové měření může roční maximum podhodnotit. Teplotní čidla s průběžným záznamem
          umožňují odhadnout hloubku i okamžik maxima. Mrazová trubice je naplněná vodou a uchová značku největší hloubky,
          nikoli její datum.{" "}
          <SourceLink id="WEB_World_Glacier_Monitoring_Ser_WMO_2024_a75c9125">(WMO, 2024, svazek II, oddíly 4.3.5 a 4.3.6)</SourceLink>{" "}
          Obě metody nemusí měřit přesně stejný objem půdy jako
          sonda. V běžné síti 100 × 100 metrů se měří 121 bodů a v každém se vpich dvakrát až třikrát opakuje.
          Přesnost jednotlivého měření sondou je přibližně 2 cm. Průměrování více bodů omezuje náhodné rozdíly,
          neodstraní však společnou chybu způsobenou například příliš časnou návštěvou.{" "}
          <SourceLink id="DOI_10_1038_s43247_026_03824_1">Streletskiy et al., 2026, terénní metody</SourceLink>
        </p>

        <p>
          Sonda měří vzdálenost od současného povrchu. Pokud podzemní led taje a terén sesedá, může se rozhraní
          rozmrzání posouvat dolů, aniž se naměřená vzdálenost od klesajícího povrchu výrazně zvětší. Na vybraných
          místech se proto současně geodeticky měří výška povrchu vůči stálému bodu. Tak lze odlišit tloušťku
          aktivní vrstvy od skutečného prohlubování tání vůči původnímu terénu.{" "}
          <SourceLink id="DOI_10_1080_1088937x_2021_1988001">Nelson et al., 2021, měření sesedání</SourceLink>
        </p>

        <p>
          Místa se výrazně liší půdou, sněhem, vegetací, vodou i ledem v podloží. Změna průměru vybrané sítě vrtů nebo
          sond proto popisuje tato monitorovací místa, nikoli každý metr arktické pevniny. Program CALM
          zveřejňuje{" "}
          <SourceLink id="WEB_GWU_CALM_North_Summary_Table">souhrnnou tabulku</SourceLink> s ročními hodnotami
          jednotlivých míst. U sítě U1 v Utqiaġviku (dříve Barrow) jsou veřejné také{" "}
          <SourceLink id="WEB_GTN_P_Barrow_ALT_dataset_14">hloubky v jednotlivých bodech</SourceLink>.
          Na takových datech lze rozdíl mezi prostorovou proměnlivostí a změnou v čase znovu zkontrolovat.
        </p>

        <h2>Zveřejňovaná data</h2>
        <div className="article-data-list">
          <section className="article-data-item">
            <h3>NOAA Climate Data Record of Northern Hemisphere Snow Cover Extent</h3>
            <p>
              Týdenní mapy od 4. října 1966. Starší část vychází z ručně interpretovaných družicových map,
              novější z pondělních analýz IMS. Název CDR označuje dlouhodobý klimatický datový záznam.
              Data, dokumentace i verze jsou veřejné. Měsíční hodnoty soubor neobsahuje. Dopočítává je z týdenních map
              Rutgers Global Snow Lab a zveřejňuje je v samostatné tabulce. V letech 1968, 1969 a 1971
              v ní dohromady chybí devět měsíců.
            </p>
            <p>
              <SourceLink id="WEB_NOAA_Snow_Cover_Extent_Northern_Hemisphere_CDR_85362472">Popis produktu</SourceLink>{" · "}
              <SourceLink id="DOI_10_7289_v5n014g9">Týdenní mapy ke stažení a trvalý identifikátor</SourceLink>{" · "}
              <SourceLink id="WEB_Rutgers_Monthly_NH_Snow_Extent">Měsíční hodnoty Rutgers</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>NOAA Interactive Multisensor Snow and Ice Mapping System</h3>
            <p>
              Denní mapy sněhu a ledu severní polokoule od února 1997. Produkt kombinuje družicové snímky, mikrovlnná
              měření, hlášení stanic a ruční kontrolu. K dispozici jsou mřížky o velikosti 24, 4 a 1 km podle období.
            </p>
            <p>
              <SourceLink id="WEB_National_Snow_and_Ice_Data_C_IMS_Daily_Northern_Hemisphere_Snow_and_Ice_Analy_254b6e7e">Popis a metodika IMS</SourceLink>{" · "}
              <SourceLink id="DOI_10_7265_n52r3pmc">Archiv NSIDC a soubory ke stažení</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>GlobSnow v3</h3>
            <p>
              Produkt popsaný studií pokrývá roky 1979–2018 na nezaledněné pevnině od 35° severní šířky mimo
              horské oblasti. Souhrnná hmotnost sněhu se z něj počítá jen pro území severně od 40°.
              Odkazovaný archiv PANGAEA poskytuje měsíční mapy v souborech z let 1979–2018 a jejich
              opravenou variantu pro únor až květen. Denní mapy jsou odlišný výstup. Jejich archiv odkazuje
              metodická studie Luojuse et al.
            </p>
            <p>
              <SourceLink id="DOI_10_1594_pangaea_911944">Data v úložišti PANGAEA</SourceLink>{" · "}
              <SourceLink id="WEB_GitHub_GitHub_fmidev_GlobSnow3_0_1859ddbe">Zdrojový kód interpolace a výpočtu hmotnosti a trendů</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>ESA Snow Climate Change Initiative v3.1</h3>
            <p>
              Klimatická datová iniciativa (Climate Change Initiative, CCI) Evropské kosmické agentury (ESA)
              poskytuje mapy vodní hodnoty sněhu od ledna 1979 do května 2022 vytvořené z pasivních mikrovlnných měření a
              staniční výšky sněhu. Před podzimem 1987 vznikají obden, potom denně, převážně v zimní části roku.
              Verze 3.1 používá hustotu proměnlivou v prostoru i čase, zatímco GlobSnow v3 počítal se stálou hodnotou{" "}
              <SourceLink id="DOI_10_1038_s41597_021_00939_2">(Luojus et al., 2021)</SourceLink>.
              Jde o jeden z podkladů dlouhodobého porovnání v Arctic Report Card 2025{" "}
              <SourceLink id="DOI_10_25923_cfhv_c239">(Mudryk et al., 2025, oddíl Methods and data)</SourceLink>,
              nikoli o měření roku 2025.
            </p>
            <p>
              <SourceLink id="DOI_10_5285_9d9bfc488ec54b1297eca2c9662f9c81">Data ke stažení z CEDA Archive</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>Global Terrestrial Network for Permafrost</h3>
            <p>
              Mezinárodní databáze teploty permafrostu a tloušťky aktivní vrstvy. Portál umožňuje vybrat stanici,
              zobrazit její metadata a stáhnout dostupná pozorování. Pokrytí a délka záznamu se mezi místy liší.
              Starší archiv metadat má záznam v úložišti PANGAEA. Samotné soubory však leží mimo něj
              a odkaz na ně 24. prosince 2026 nefungoval. Metadata stanic proto hledejte přímo v portálu GTN-P.
            </p>
            <p>
              <SourceLink id="WEB_International_Permafrost_Ass_Global_Terrestrial_Network_for_Permafrost_GTN_P_f5ca4a29">Datový portál GTN-P</SourceLink>{" · "}
              <SourceLink id="DOI_10_1594_pangaea_884711">Vrty použité v globálním vyhodnocení 2007–2016</SourceLink>{" · "}
              <SourceLink id="DOI_10_1594_pangaea_842821">Záznam archivu metadat v PANGAEA</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>Circumpolar Active Layer Monitoring</h3>
            <p>
              Síť od roku 1991 soustřeďuje měření největší roční hloubky rozmrzání. Katalog NSIDC odkazuje na
              provozovatele dat. Skutečné pokrytí je nutné kontrolovat pro každou lokalitu. Ke studii z roku 2026
              je zveřejněn také doprovodný soubor CSV: 3 500 řádků pro 140 kódů lokalit a roky 2000–2024, včetně
              prázdných hodnot. Je to výběr pro grafy a mapy, nikoli úplný export všech 156 míst analyzovaných studií.
              Sloupec ALT udává tloušťku aktivní vrstvy v centimetrech, TREND její změnu v centimetrech za rok
              a METHOD_PLAIN použitou měřicí metodu.
            </p>
            <p>
              <SourceLink id="WEB_National_Snow_and_Ice_Data_C_Circumpolar_Active_Layer_Monitoring_CALM_Program_28cfbc3c">Katalog CALM v NSIDC</SourceLink>{" · "}
              <SourceLink id="WEB_International_Permafrost_Ass_Circumpolar_Active_Layer_Monitoring_Network_CALM_34543ac5">Popis monitorovací sítě</SourceLink>{" · "}
              <SourceLink id="DOI_10_6084_m9_figshare_32885756">Doprovodná data studie 2026, verze 1</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>ESA Permafrost Climate Change Initiative v5.0</h3>
            <p>
              Roční mapy modelované teploty půdy, tloušťky aktivní vrstvy a podílu plochy s permafrostem v buňce
              pro pevninu severně od 30° v letech 1997–2023, v rozlišení 1 km. Fyzikální model CryoGrid počítá
              teplotní poměry v půdě. Pro roky 2003–2023 využívá družicovou teplotu povrchu a meteorologické údaje
              ERA5, které spojují měření s modelem počasí. Starší část 1997–2002 vychází z ERA5 a je opravena podle
              pozdějšího společného období. Jde o plošný modelový odhad, nikoli přímé měření teploty v každé buňce.
            </p>
            <p>
              <SourceLink id="DOI_10_5285_5675b0be944f45a8af0e7ddbeb47a011">Teplota půdy</SourceLink>{" · "}
              <SourceLink id="DOI_10_5285_a6fbedd8ee5b472c8e84e55f746c1704">Aktivní vrstva</SourceLink>{" · "}
              <SourceLink id="DOI_10_5285_d235665772ec4b558e9a89ac85595e71">Rozsah permafrostu</SourceLink>
            </p>
          </section>
        </div>

        <h2>Co lze mezi soubory porovnávat</h2>
        <p>
          Plocha sněhu a jeho hmotnost odpovídají na rozdílné otázky. Velká plocha s tenkým sněhem může obsahovat méně
          vody než menší plocha s hlubokým a hustým sněhem. V zimě může být téměř celé sledované území zasněžené a
          rozdíly se projeví hlavně v SWE. Na jaře se naopak rychle mění hranice sněhu a plocha je citlivá na okamžik
          tání. Graf rozsahu proto nelze přepočítat na hmotnost bez dalších měření.
        </p>

        <p>
          Dlouhý soubor NOAA/Rutgers zachovává historické mapy vytvořené různými družicemi a postupy. To je jeho
          přednost i omezení. Elias Chereque et al. v roce 2025 zjistili, že rostoucí citlivost rozpoznávání sněhu
          vytvořila umělé přírůstky v období nástupu sněhu, zejména od září do listopadu. Porovnali záznam s výpočtem
          sněhu řízeným třemi meteorologickými rekonstrukcemi a s nezávislým družicovým souborem japonské agentury
          JAXA. Pokles prahu, od kterého systém sníh rozpozná, zjistili od září do února. Autoři navrhli upravené
          odhady trendů. Neznamená to, že byl automaticky opraven celý veřejný archiv NOAA. Na jaře jejich model
          hůře vystihuje tání, takže tato práce sama neověřuje přesnost květnových a červnových trendů níže.{" "}
          <SourceLink id="DOI_10_1126_sciadv_adv7926">Elias Chereque et al., 2025</SourceLink>
        </p>

        <p>
          Také permafrost má dvě odlišné úrovně výsledků. Vrty a sondy jsou přímá místní pozorování. Souvislá mapa ESA
          Permafrost CCI dopočítává prostor mezi nimi fyzikálním modelem a družicovými údaji o povrchu. Mapa umožňuje
          jednotné plošné srovnání, zatímco vrt zachovává skutečně naměřenou teplotu v hloubce. Článek proto označuje
          modelované mapy a přímá pozorování zvlášť.
        </p>

        <p>
          Vrty nejsou rozmístěny rovnoměrně. V databázi z roku 2015 bylo 73 % vrtů mělčích než 25 metrů.{" "}
          <SourceLink id="DOI_10_5194_essd_7_245_2015">Biskaborn et al., 2015</SourceLink>{" "}
          Sibiř, střední Kanada, Antarktida, Himálaj a Andy mají řídké pokrytí a v některých záznamech jsou mezery
          způsobené obtížemi při práci v terénu.
          Globální průměr Biskaborna et al. proto používá prostorové vážení a uvádí nejistotu.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019, diskuse a metody</SourceLink>{" "}
          Novější regionální
          měření, například z Aljašky do roku 2024, lze přidat jako aktuální stav regionu, nikoli jako prodloužení
          stejného globálního průměru za rok 2016.
        </p>

        <h2 id="pozorovani">Pozorování</h2>
        <h3 id="jarni-rozsah-snehu">Jarní rozsah sněhu v Arktidě</h3>
        <p>
          NOAA Arctic Report Card vyhodnocuje zasněženou pevninu severně od 60° severní šířky bez Grónska.
          Z trendu za roky 1967–2025 vychází pokles květnového rozsahu přibližně o 15 %, tedy −2,5 % za desetiletí,
          a červnového o 50 %, tedy −8,7 % za desetiletí. Jde o shrnutí dlouhodobého trendu,
          nikoli prosté odečtení dvou krajních let. Graf pod textem nezobrazuje tato procenta přímo:
          každý měsíc převádí na standardizovanou odchylku vůči období 1991–2020.{" "}
          <SourceLink id="DOI_10_25923_cfhv_c239">NOAA Arctic Report Card 2025</SourceLink>
        </p>

        <figure className="article-figure article-figure--scroll-mobile article-figure--scroll-wide">
          <div className="article-figure__scroll" tabIndex={0} aria-label="Posouvatelný graf jarního rozsahu sněhu">
            <Image
              className="article-figure__media"
              src="/media/snow-permafrost/noaa-arctic-snow-extent-1967-2025.png"
              alt="Květnové a červnové odchylky rozsahu sněhu v severoamerické a euroasijské Arktidě v letech 1967 až 2025"
              width={1600}
              height={759}
              sizes="(max-width: 900px) 1200px, 1000px"
              unoptimized
            />
          </div>
          <figcaption>
            Standardizované odchylky rozsahu sněhu v květnu (a) a červnu (b) v letech 1967–2025. Nula je průměr let
            1991–2020 a svislá osa vyjadřuje, kolikrát je rozdíl velký vůči běžnému kolísání v tomto období
            (směrodatné odchylce), nikoli plochu v km². Černá patří
            severoamerické a červená euroasijské části Arktidy. Kolečka jsou jednotlivé roky, silné čáry pětileté
            klouzavé průměry a plný bod rok 2025. Zdroj:{" "}
            <SourceLink id="DOI_10_25923_cfhv_c239">Mudryk et al., NOAA Arctic Report Card 2025, obr. 1</SourceLink>.
            Převzato bez úprav podle <SourceLink id="WEB_NOAA_Using_Content_FAQ">podmínek použití obsahu NOAA</SourceLink>.
          </figcaption>
        </figure>

        <p>
          Doba tání se v téže zprávě porovnává z týdenních map. V letech 2010–2024 začínalo květnové a červnové tání
          v severoamerické i euroasijské části Arktidy přibližně o jeden až dva týdny dříve než v letech 1967–1981.
          Jde o rozdíl mezi dvěma určenými obdobími, nikoli o údaj, že se každý rok přidává stejný počet dnů.{" "}
          <SourceLink id="DOI_10_25923_cfhv_c239">Mudryk et al., 2025, obr. 2</SourceLink>
        </p>

        <h3 id="jarni-hmotnost-snehu">Hmotnost sněhu během jara</h3>
        <p>
          Podle Arctic Report Card byla dubnová hmotnost sněhu v roce 2025 nad průměrem 1991–2020 v severoamerické
          i euroasijské Arktidě. V červnu už rozsah zasněžené plochy klesl pod průměr. Z toho však neplyne, že na
          všech zbývajících zasněžených místech bylo málo vody. Z trendů hmotnosti za období 1981–2025 vychází
          dubnový pokles přibližně o 3 %, který není statisticky průkazný. Květnový činí 13 % a červnový 33 %.{" "}
          <SourceLink id="DOI_10_25923_cfhv_c239">Mudryk et al., 2025</SourceLink>
        </p>

        <p>
          Zpráva porovnává čtyři datové produkty: Snow CCI, meteorologické rekonstrukce MERRA-2 a ERA5-Land
          a sněhový model Crocus řízený údaji ERA5. Snow CCI v3.1 končí rokem 2022.
          Zpráva tyto produkty označuje za nezávislé.{" "}
          <SourceLink id="DOI_10_25923_cfhv_c239">Mudryk et al., 2025, popisek obr. 5 a oddíl Methods and data</SourceLink>{" "}
          ERA5-Land i Crocus však vycházejí z téže rekonstrukce ERA5. Shodu produktů proto nečteme jako shodu čtyř zcela
          nezávislých měření. Jejich rozpětí ukazuje rozdíly postupů, ale nezachytí chybu společnou jejich vstupům.
        </p>

        <figure className="article-figure article-figure--scroll-mobile article-figure--scroll-wide">
          <div className="article-figure__scroll" tabIndex={0} aria-label="Posouvatelný graf dubnové hmotnosti sněhu">
            <Image
              className="article-figure__media"
              src="/media/snow-permafrost/noaa-arctic-snow-mass-1981-2025.png"
              alt="Dubnové odchylky hmotnosti sněhu v severoamerické a euroasijské Arktidě v letech 1981 až 2025"
              width={1500}
              height={1500}
              sizes="(max-width: 900px) 1100px, 900px"
              unoptimized
            />
          </div>
          <figcaption>
            Jediný panel porovnává dubnovou hmotnost sněhu v severoamerické (černá) a euroasijské (červená) Arktidě
            v letech 1981–2025. Svislá osa je standardizovaná odchylka od průměru 1991–2020, definovaná u předchozího
            grafu. Kolečka jsou roční hodnoty, silné čáry pětileté průměry a barevná pásma rozpětí dostupných
            datových produktů, nikoli úplný interval nejistoty. Plný bod označuje rok 2025. Graf ukazuje
            duben. Květnová a červnová procenta v textu pocházejí z odděleného měsíčního vyhodnocení stejné zprávy.
            Zdroj: <SourceLink id="DOI_10_25923_cfhv_c239">Mudryk et al., NOAA Arctic Report Card 2025, obr. 4</SourceLink>.
            Převzato bez úprav podle <SourceLink id="WEB_NOAA_Using_Content_FAQ">podmínek NOAA</SourceLink>.
          </figcaption>
        </figure>

        <p>
          GlobSnow vyjadřuje výsledek také jako hmotnost. Na nezaledněné pevnině severně od 40° mimo hory dosahovala v
          letech 1980–2018 průměrná roční nejvyšší hmotnost sněhu 3 062 ± 35 Gt. Maximum měsíčních hodnot připadá
          na březen. Gigatuna (Gt)
          je miliarda tun. Na Severní Ameriku připadalo
          1 128 ± 31 Gt a na Eurasii 1 934 ± 35 Gt. V březnu klesala severoamerická hmotnost tempem −46 ± 42 Gt za
          desetiletí, zatímco euroasijská změna byla vzhledem k nejistotě zanedbatelná. Značka ± zachovává nejistoty
          uvedené autory. Výsledky opraveného měsíčního produktu nezahrnují hory a popisují jiné území a období než
          Arctic Report Card. Čísla uvádí{" "}
          <SourceLink id="DOI_10_1038_s41597_021_00939_2">Luojus et al., 2021</SourceLink>. Přebírají je z původního
          rozboru Pulliainena a kolegů z roku 2020 v časopise Nature, jehož plné znění není volně dostupné. Mapy,
          ze kterých rozbor vychází, jsou{" "}
          <SourceLink id="DOI_10_1594_pangaea_911944">veřejné v archivu PANGAEA</SourceLink>.
        </p>

        <h3 id="horske-snehove-zasoby">Horská zásoba vody na západě Severní Ameriky</h3>
        <p>
          Mote a kolegové v roce 2005 porovnávali vodní hodnotu sněhu kolem 1. dubna s měřením počasí.
          Pro mapu trendů za roky 1950–1997 použili 824 opakovaně měřených profilů, z nichž 75 % vykazovalo pokles.
          Profily nevzorkují rovnoměrně celou plochu hor. Podíl míst proto není podílem území.
          Regionální průměry také závisí na zastoupení nadmořských výšek a změnách míst měření.
          <SourceLink id="DOI_10_1175_bams_86_1_39"> (Mote a kol. 2005, obr. 1 a tabulka 1)</SourceLink>
        </p>
        <p>
          Zvláštní porovnání průměrů 1945–1955 a 1990–1997 uvádí tabulka 1 původní práce.
          <a href="/media/snehova-pokryvka-mechanismy/mote-2005-tabulka-1.csv"> Její číselný přepis</a> zachovává čtyři oblasti,
          změny měřené i modelované zásoby a změny srážek. Procenta jsou rozdílem pozdějšího a dřívějšího průměru,
          vyděleným dřívějším průměrem a vynásobeným stem. Nejde o trend za desetiletí.
          Přepis umožňuje zkontrolovat publikované srovnání, nenahrazuje původní jednotlivé odběry.
        </p>

        <h3 id="skupenstvi-srazek">Kdy stanice hlásí déšť a kdy sníh</h3>
        <p>
          Jennings a kolegové zpracovali 17,8 milionu hlášení z 11 924 pozemních stanic severní polokoule
          od 1. ledna 1978 do 25. února 2007. Zprávy obsahují pozorované skupenství a teplotu,
          z teploty rosného bodu a tlaku se dopočítává relativní vlhkost.
          Chybějící tlak autoři doplnili z meteorologické analýzy MERRA-2. Smíšené srážky a fyzikálně nevěrohodné vlhkosti vyřadili.
          Výsledek popisuje četnost hlášení, protože soubor neobsahuje množství vody v jednotlivých srážkách.
          <SourceLink id="DOI_10_1038_s41467_018_03629_7"> (Jennings a kol. 2018, metody)</SourceLink>
        </p>
        <p>
          Pro každou stanici rozdělili záznamy do teplotních pásem širokých 1 °C a spočítali podíl sněhových hlášení.
          Proložená křivka dovolila u 6 883 stanic určit teplotu stejně častého deště a sněhu.
          Průměr činil 1,0 °C a 95 % stanic mělo hodnotu od −0,4 do 2,4 °C. Rozpětí vyjadřuje prostorové rozdíly.
          Data jsou uložena v archivu <SourceLink id="DOI_10_5061_dryad_c9h35">Dryad</SourceLink>, který pro stažení
          vyžaduje přihlášení. Stejné soubory lze bez přihlášení stáhnout z{" "}
          <SourceLink id="WEB_Zenodo_5012332_Jennings_Data">kopie na Zenodo</SourceLink>.
          Soubor označený file2 obsahuje zpracovaná hlášení,
          file3 staniční prahy a file6 kód jejich výpočtu v R. Hodnota NA označuje stanici s nedostatkem dat pro proložení.
          Čtenář tak může začít malou tabulkou prahů, nebo zopakovat jejich výpočet z přibližně 1,21 GB hlášení.
        </p>

        <h3 id="mereni-kaweah">Průběh zásoby v povodí Kaweah</h3>
        <p>
          Musselman a kolegové použili pro sezony 2008–2010 tři automatické stanice s měřením zatížení sněhové podušky,
          sedm tras ručních odběrů a 24 ultrazvukových snímačů výšky na čtyřech místech.
          Terénní průzkum zahrnoval také 1 494 navštívených bodů a 26 jam s odběrem hustoty po 10 cm.
          Sněhová poduška poskytuje vodní hodnotu, ultrazvuk vzdálenost k povrchu sněhu. Jejich rozdílné veličiny se nesmějí zaměnit.
          <SourceLink id="DOI_10_5194_tc_11_2847_2017"> (Musselman a kol. 2017, oddíl 2.4)</SourceLink>
        </p>
        <p>
          Obrázek 3 původní práce zveřejňuje průběh vodní hodnoty na stanicích Giant Forest, Big Meadows a Farewell Gap
          ve výškách 1 951, 2 317 a 2 896 metrů. Obrázek 4 zachycuje výšku sněhu a rozdíly sousedních čidel.
          Tyto záznamy slouží ke kontrole vypočtené sezony, nikoli k odvození dlouhodobého trendu.
          <a href="/media/snehova-pokryvka-mechanismy/podklady.txt"> Podklady článku</a> odkazují také na veřejné doplňkové tabulky.
          Úplné modelové vstupy a výstupy studie poskytuje na vyžádání, proto samotný otevřený článek neumožňuje zopakovat celý výpočet.
        </p>

        <h3 id="zasoba-v-povodich">Březnová zásoba v povodích severní polokoule</h3>
        <p>
          Gottlieb a Mankin v roce 2024 shromáždili pro období 1981–2020 pět plošných sněhových produktů a soubor pozemních měření.
          Plošné produkty kombinují družicová měření, stanice či modely. Jednotlivé soubory mohou sdílet vstupní měření.
          Autoři vyhodnotili 169 povodí mimo Grónsko. Vyloučili také buňky, v nichž byla březnová zásoba ve více než polovině let nulová.
          Pro kontrolu statistické rekonstrukce použili 2 961 stanic mimo její učící soubor.
          <SourceLink id="DOI_10_1038_s41586_023_06794_y"> (Gottlieb a Mankin 2024, metody)</SourceLink>
        </p>
        <p>
          Zpracování rozlišuje původní sněhové produkty, rekonstrukci zásoby z počasí a odhad příčin změny.
          Medián chyby při kontrole na vynechaných stanicích činil přibližně 22 %. Podle{" "}
          <SourceLink id="DOI_10_5281_zenodo_10035276">zveřejněného kódu autorů</SourceLink> jde o podíl z rozpětí
          mezi nejvyšší a nejnižší březnovou zásobou dané stanice.
          Chyba je zde odmocninou průměru čtverců odchylek, nikoli nejistotou jednoho hemisférického trendu.
          Plný text nabízí pod obrázky soubory Source Data a v oddílu Data availability odkazy na vstupní databáze.
          Při samostatné kontrole je nutné zachovat uvedené období, masku území a verze produktů.
          <SourceLink id="DOI_10_1038_s41586_023_06794_y"> (Gottlieb a Mankin 2024)</SourceLink>
        </p>

        <h3 id="odrazivost-snehu-a-ledu">Mapy sněhu a ledu převedené na sluneční bilanci</h3>
        <p>
          Flanner a kolegové zpracovali změny sněhu a mořského ledu na severní polokouli v letech 1979–2008.
          Použili mapy přítomnosti sněhu NOAA/Rutgers, koncentraci ledu NASA Team a odrazivost z produktů MODIS MCD43C3 Collection 5 a APP-x.
          Odrazivost mořského ledu popsali sezonními hodnotami podle typu ledu.
          Podklady převedli na síť o velikosti buňky 1° a výsledky vážili plochou. Jednotlivé vstupy nepokrývají celé období stejnými přístroji,
          například údaje MODIS pocházejí z let 2000–2008. Starší změny se proto neměří zpětně přístrojem MODIS.
          <SourceLink id="DOI_10_1038_ngeo1062"> (Flanner a kol. 2011, metody)</SourceLink>
        </p>
        <p>
          Z map autoři vypočítali změnu bilance slunečního záření nad atmosférou. Čtyři popisy přenosu záření atmosférou
          kombinovali se třemi velikostmi rozdílu odrazivosti pokryté a odkryté plochy.
          Průměrný výsledek dvanácti variant zahrnujících oblaka činí 0,45 W/m² většího příjmu, vztaženého k celé severní polokouli.
          Jde o lineární trend násobený 30 lety, nikoli o roční přírůstek nebo přímé měření celého radiačního toku.
          Přibližně polovina vypočtené změny připadá na sníh a polovina na mořský led.
          Rozpětí variant v tabulce 2 je 0,26–0,72 W/m². Vyjadřuje citlivost na vstupní předpoklady, nikoli statistický interval spolehlivosti.
          <SourceLink id="DOI_10_1038_ngeo1062"> (Flanner a kol. 2011, tab. 2)</SourceLink>
        </p>
        <p>
          Veřejný text popisuje datové produkty a výpočet. <a href="/media/albedo-snehu-a-ledu/flanner-2011-tabulka-2.csv">Přepis dvanácti hodnot v CSV</a>{" "}
          a <a href="/media/albedo-snehu-a-ledu/vypocty.mjs">krátký skript</a> umožňují ověřit uvedený průměr.
          <a href="/media/albedo-snehu-a-ledu/podklady.txt"> Podklady</a> uvádějí také rozdíl mezi spodní hodnotou v tabulce a v souvislém textu studie.
          Tato kontrola tabulky nenahrazuje opakování celého radiačního výpočtu z původních map.
        </p>

        <h3 id="teplota-permafrostu">Teplota permafrostu ve vrtech</h3>
        <p>
          Z celkem 154 vrtů použili Biskaborn et al. pro trend 123 míst. Prostorově vážené tempo oteplování
          za období 2007–2016 vyšlo 0,29 ± 0,12 °C za desetiletí. Jde o sklon přímky proložené ročními teplotami
          a přepočtený na deset let, nikoli o prostý rozdíl prvního a posledního měření. Číslo za ± zde vyjadřuje
          polovinu 95% intervalu spolehlivosti vypočteného odhadu. Tento interval nenahrazuje chybějící pozorování
          v málo sledovaných oblastech.
        </p>

        <p>
          V souvislém arktickém permafrostu, který zabírá více než 90 % plochy daného území, vyšlo oteplování
          0,39 ± 0,15 °C za desetiletí. V oblastech s méně souvislým permafrostem činilo 0,20 ± 0,10 °C a v horách
          0,19 ± 0,05 °C za desetiletí. Pro Antarktidu je záznam kratší a pokrytí řídké. Autoři tam rozdíl teplot
          svým statistickým testem nepotvrdili. V pěti vrtech během sledování teplota v hloubce 10 metrů přesáhla
          0 °C. Takové měření dokládá změnu v dané hloubce, nikoli rozmrznutí celého tělesa permafrostu.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019</SourceLink>
        </p>

        <figure className="article-figure article-figure--scroll-mobile article-figure--scroll-wide">
          <div className="article-figure__scroll" tabIndex={0} aria-label="Posouvatelná globální mapa teploty permafrostu">
            <Image
              className="article-figure__media"
              src="/media/snow-permafrost/biskaborn-global-permafrost-2007-2016.png"
              alt="Globální mapy teploty permafrostu a její změny ve vrtech mezi lety 2007 a 2016"
              width={2002}
              height={1382}
              sizes="(max-width: 900px) 1300px, 1000px"
              unoptimized
            />
          </div>
          <figcaption>
            Měření sítě GTN-P. Mapy (a) a (b) ukazují průměrnou roční teplotu půdy v letech 2014–2016 na severní
            polokouli a v Antarktidě ve 129 vrtech. Barvu hodnoty udává čtverec u každého vrtu. Mapy (c) a (d)
            ukazují trend ze 123 vrtů za období 2007–2016 v °C za desetiletí. Barvu změny udává kolečko.
            Modré pozadí vyznačuje souvislý a fialové méně souvislý
            permafrost, nikoli teplotu naměřenou ve vrtu. Zdroj:{" "}
            <SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019, obr. 2</SourceLink>,
            licence <SourceLink id="WEB_Creative_Commons_Deed_Attribution_4_0_International_Creative_Comm_f3dd853d">CC BY 4.0</SourceLink>.
            Mapový podklad World Borders má podle původního popisku licenci CC BY-SA 3.0. Obrázek převzat bez úprav.
          </figcaption>
        </figure>

        <h3 id="hluboke-profily">Hluboké profily a jejich opakované měření</h3>
        <p>
          Vrty v Prudhoe Bay umožnily porovnat teplotu od povrchu až pod zmrzlou vrstvu.
          V devíti vrtech s malým zbytkovým vlivem vrtání se přibližně v 600 metrech měnil sklon teplotního profilu.
          V horních přibližně 160 metrech naměřené teploty vybočovaly k vyšším hodnotám oproti přímce prodloužené z hlubší části.
          V 50 metrech činila průměrná odchylka asi 1 °C. Jde o porovnání hloubek při měření, nikoli o přímo pozorovanou stoletou časovou řadu.
          <SourceLink id="DOI_10_3133_ofr82535"> (Lachenbruch a kol. 1982, obr. 3 a tab. 2)</SourceLink>
        </p>
        <p>
          Pozdější soubor 23 severoaljašských vrtů zahrnuje opakovaná měření z let 1973–2013.
          Předběžné vyhodnocení ukázalo od konce osmdesátých let oteplení ve 20 metrech o 2–3 °C podle lokality.
          U většiny vrtů zbytková porucha způsobená vrtáním do roku 1989 klesla přibližně na 0,1 °C nebo méně.
          Zpracování a kalibraci popisuje <SourceLink id="DOI_10_5194_essd_6_201_2014">Clow (2014)</SourceLink>.
        </p>

        <h3 id="snih-a-teplota-pudy">Půda pod sněhovými závějemi</h3>
        <p>
          U sněhového plotu v Barrow se v letech 1999–2005 měřily teploty v 5, 30 a 50 centimetrech na devíti místech,
          kontrolu tvořila tři místa na okolní tundře. Pod závějemi byla půda v zimě o 2–14 °C teplejší, v létě zpravidla o 2–3 °C chladnější než kontrola.
          Na většině ovlivněných míst půda v 50 centimetrech, zpočátku celoročně zmrzlá, později v létě rozmrzala.
          <SourceLink id="DOI_10_1657_Hinkel_Hurd_2006"> (Hinkel a Hurd 2006, obr. 4 a 8)</SourceLink>
        </p>
        <p>
          Výšková měření mezi roky 2000 a 2004 zachytila podél jižního profilu průměrný pokles povrchu o 4,3 cm a podél severního o 6,1 cm.
          Prostřední profil měl téměř nulovou průměrnou změnu, přesto na něm místy půda klesala a jinde se zvedala.
          V terénu přibývaly a zvětšovaly se tůně. <SourceLink id="DOI_10_1657_Hinkel_Hurd_2006">(Hinkel a Hurd 2006, obr. 6 a diskuse)</SourceLink>
        </p>
        <p>
          <Link href="/mechanismy/prenos-tepla-do-pudy-a-tani-permafrostu/">Proč permafrost rozmrzá</Link> vysvětluje navazující článek:
          porovnává hluboké profily, opakované měření a sněhový pokus jako zkoušky různých cest přenosu tepla.
        </p>

        <h3>Novější regionální měření a aktivní vrstva</h3>
        <p>
          Aljašské vrty pokračují za konec globálního vyhodnocení. V roce 2024 zaznamenalo 9 z 20 dlouhodobě
          sledovaných míst nejvyšší teplotu za celou dobu svého měření. Ve studeném permafrostu severní Aljašky se teplota v
          posledních čtyřech desetiletích zvyšovala o 0,3 až 0,7 °C za desetiletí. V teplejším permafrostu vnitrozemí se zvyšovala o
          0,02 až 0,3 °C za desetiletí. Jde o regionální měření v hloubce 20 metrů na severu a 15 metrů ve vnitrozemí,
          nikoli o novou globální hodnotu.{" "}
          <SourceLink id="WEB_NOAA_Arctic_Terrestrial_Carbon_Cycling_NOAA_Arctic_4138f338">Natali et al., NOAA Arctic Report Card 2024</SourceLink>
        </p>

        <p>
          Arctic Report Card původ vrtných dat podrobně nepopisuje. Tempa po skupinách pojmenovaných vrtů uvádí
          tabulka 5.2 v ročním přehledu{" "}
          <SourceLink id="DOI_10_1175_BAMS_D_24_0101_1">Smith et al., 2024</SourceLink>, který také odkazuje na databázi
          GTN-P a na přehled míst Aljašské univerzity. Do roku 2023 v něm vychází 0,4 až 0,8 °C za desetiletí
          na severu Aljašky a 0,1 až 0,3 °C za desetiletí ve vnitrozemí a na jižním úpatí Brooksova pohoří.
        </p>

        <figure className="article-figure article-figure--scroll-mobile article-figure--scroll-wide">
          <div className="article-figure__scroll" tabIndex={0} aria-label="Posouvatelná mapa a graf aljašských vrtů">
            <Image
              className="article-figure__media"
              src="/media/snow-permafrost/noaa-alaska-permafrost-2024.jpg"
              alt="Mapa aljašských vrtů a grafy teplot permafrostu v severní Aljašce a vnitrozemí do roku 2024"
              width={1600}
              height={2249}
              sizes="(max-width: 900px) 1100px, 900px"
              unoptimized
            />
          </div>
          <figcaption>
            Nahoře jsou polohy dlouhodobých vrtů na Aljašce: žluté trojúhelníky označují sever, oranžové vnitrozemí.
            Barvy podkladu rozlišují, jak souvisle je permafrost v krajině zastoupen. Horní část grafu pod mapou
            ukazuje průměrnou roční teplotu v hloubce 15 m ve vnitrozemí (Interior), dolní část v hloubce 20 m
            na severu (North Slope). V každé z obou částí patří jedna barva jednomu vrtu. Ve druhé části se tytéž
            barvy opakují pro jiné vrty. Vodorovná osa
            zachycuje roky přibližně 1978–2024 a svislá teplotu ve °C. Zápornější hodnota znamená chladnější půdu. Různý
            začátek křivek ukazuje, že vrty nemají shodně dlouhý záznam. Zdroj:{" "}
            <SourceLink id="WEB_NOAA_Arctic_Terrestrial_Carbon_Cycling_NOAA_Arctic_4138f338">NOAA Arctic Report Card 2024</SourceLink>.
            Graf připravila Christina Shintani. Převzato bez úprav podle{" "}
            <SourceLink id="WEB_NOAA_Using_Content_FAQ">podmínek NOAA</SourceLink>.
          </figcaption>
        </figure>

        <p>
          Aktivní vrstva se mezi místy výrazně liší. Strand et al. vyhodnotili roky 2000–2018 a pro pět severských
          lokalit ve Švédsku, Grónsku a na Špicberkách zjistili průměrný trend 0,5 cm za rok. Často uváděných
          0,8 cm za rok z jejich širšího arktického srovnání je průměr pouze 37 lokalit se statisticky průkazným
          trendem. Není to průměr celé sítě CALM: místa bez průkazného trendu do tohoto čísla nevstupují.{" "}
          <SourceLink id="DOI_10_1002_ppp_2088">Strand et al., 2021</SourceLink>
        </p>

        <p>
          Novější <SourceLink id="DOI_10_1038_s43247_026_03824_1">studie Streletského a kolegů z roku 2026</SourceLink>{" "}
          analyzuje období 2000–2024. Z 316 registrovaných míst vybrala 156 s alespoň deseti roky měření a návštěvou
          nejméně jednou v letech 2019–2024. Vyloučila místa narušená například požárem nebo se vznikající trvale
          nezamrzlou vrstvou. Statisticky průkazné zvětšení aktivní vrstvy zjistila u 55 % arktických a 38 %
          antarktických míst, v evropských a asijských vysokých horách u více než 90 %. Jde o podíly sledovaných
          lokalit, nikoli procenta rozlohy permafrostu. Prostorové mezery přetrvávají a po roce 2022 výrazně ubylo
          hlášení z Ruska. Také regionální průměry této práce zahrnují jen statisticky průkazné trendy, což je
          třeba při srovnání čísel zachovat.
        </p>

        <div className="article-observation-summary">
          <p className="eyebrow">Shrnutí pozorování</p>
          <p>
            Na arktické pevnině severně od 60° bez Grónska odpovídá trend za roky 1967–2025 zmenšení květnového
            rozsahu sněhu přibližně o 15 % a červnového o 50 %. Jarní tání v letech 2010–2024 začínalo přibližně o jeden až dva týdny dříve než
            v letech 1967–1981. Trend za roky 1981–2025 odpovídá poklesu květnové hmotnosti sněhu o 13 % a červnové o 33 %.
            Teplota permafrostu ve sledované globální síti rostla v období 2007–2016 průměrným tempem 0,29 °C
            za desetiletí. V roce 2024 dosáhlo 9 z 20 dlouhodobě sledovaných míst na Aljašce nejvyšší teploty svého
            záznamu. Vyhodnocení aktivní vrstvy za roky 2000–2024 zjistilo její průkazné zvětšení u 55 %
            sledovaných arktických a 38 % antarktických lokalit, v evropských a asijských vysokých horách u více
            než 90 % míst.
          </p>
        </div>

        <p>
          <Link href="/mechanismy/vznik-a-zanik-snehove-pokryvky-na-sousi/">Proč se mění množství sněhu a délka sněhové sezóny?</Link>{" "}
          Navazující mechanismus porovnává změny srážek, skupenství a přísunu energie pomocí těchto měření.
        </p>
        <p>
          <Link href="/mechanismy/odrazivost-snehu-a-ledu-jako-zpetna-vazba/">Jak úbytek sněhu a ledu mění příjem sluneční energie?</Link>{" "}
          Samostatné vysvětlení propojuje měřenou pokrývku, odraz světla a následný ohřev.
        </p>

        <p>Výhled sněhové pokrývky počítá projekce <Link href="/projekce/snih-v-ceskych-horach/">O kolik se může zkrátit sněhová sezona v horách?</Link> Řekám, které sníh zásobuje, se věnuje projekce <Link href="/projekce/letni-prutok/">Jak se do konce století změní letní průtok řek napájených sněhem?</Link> Množství uhlíku z rozmrzající půdy odhaduje projekce <Link href="/projekce/permafrost-a-uhlik/">Kolik uhlíku se může uvolnit z rozmrzajícího permafrostu?</Link></p>
        <p>Co menší zásoba sněhu znamená pro řeky v létě, sleduje článek <Link href="/dusledky/snih-a-letni-prutoky/">Zimní sníh a letní průtoky řek</Link>. Jak rozmrzání půdy poškozuje domy, silnice a potrubí, ukazuje článek <Link href="/dusledky/permafrost-a-stavby/">Stavby na rozmrzající půdě</Link>.</p>

        <h2>Prameny a data</h2>
        <div className="article-source-groups">
          <section>
            <h3>Sněhová pokrývka</h3>
            <ul>
              <li><SourceLink id="DOI_10_5194_essd_7_137_2015">Estilow et al., 2015: A long-term Northern Hemisphere snow cover extent data record</SourceLink></li>
              <li><SourceLink id="DOI_10_1038_s41597_021_00939_2">Luojus et al., 2021: GlobSnow v3.0 Northern Hemisphere snow water equivalent dataset</SourceLink></li>
              <li><SourceLink id="DOI_10_1126_sciadv_adv7926">Elias Chereque et al., 2025: Determining the cause of inconsistent onset-season trends in the Northern Hemisphere snow cover extent record</SourceLink></li>
              <li><SourceLink id="DOI_10_25923_cfhv_c239">Mudryk et al., 2025: Terrestrial Snow Cover, NOAA Arctic Report Card</SourceLink></li>
              <li><SourceLink id="DOI_10_1175_bams_86_1_39">Mote a kol., 2005: Declining Mountain Snowpack in Western North America</SourceLink></li>
              <li><SourceLink id="DOI_10_1038_s41467_018_03629_7">Jennings a kol., 2018: prostorové rozdíly skupenství srážek</SourceLink></li>
              <li><SourceLink id="DOI_10_5194_tc_11_2847_2017">Musselman a kol., 2017: měření sněhu v povodí Kaweah a modelové oteplení</SourceLink></li>
              <li><SourceLink id="DOI_10_1038_s41586_023_06794_y">Gottlieb a Mankin, 2024: březnová zásoba v povodích a příčiny změn</SourceLink></li>
              <li><SourceLink id="DOI_10_1038_ngeo1062">Flanner a kol., 2011: mapy pokrývky a radiační bilance severní polokoule</SourceLink></li>
            </ul>
          </section>

          <section>
            <h3>Permafrost</h3>
            <ul>
              <li><SourceLink id="DOI_10_5194_essd_7_245_2015">Biskaborn et al., 2015: The new database of the Global Terrestrial Network for Permafrost</SourceLink></li>
              <li><SourceLink id="DOI_10_1038_s41467_018_08240_4">Biskaborn et al., 2019: Permafrost is warming at a global scale</SourceLink></li>
              <li><SourceLink id="DOI_10_3133_ofr82535">Lachenbruch a kol., 1982: Thermal regime of permafrost at Prudhoe Bay, Alaska</SourceLink></li>
              <li><SourceLink id="DOI_10_1657_Hinkel_Hurd_2006">Hinkel a Hurd, 2006: Permafrost Destabilization and Thermokarst Following Snow Fence Installation</SourceLink></li>
              <li><SourceLink id="DOI_10_1080_1088937x_2021_1988001">Nelson et al., 2021: Cool, CALM, collected: the Circumpolar Active Layer Monitoring program and network</SourceLink></li>
              <li><SourceLink id="DOI_10_1002_ppp_2088">Strand et al., 2021: Active layer thickening and controls on interannual variability in the Nordic Arctic compared to the circum-Arctic</SourceLink></li>
              <li><SourceLink id="DOI_10_5194_essd_6_201_2014">Clow, 2014: Temperature data acquired from the DOI/GTN-P Deep Borehole Array on the Arctic Slope of Alaska, 1973–2013</SourceLink></li>
              <li><SourceLink id="DOI_10_1038_s43247_026_03824_1">Streletskiy et al., 2026: Long-term monitoring of active layer thickness confirms global permafrost degradation</SourceLink></li>
              <li><SourceLink id="WEB_NOAA_Arctic_Terrestrial_Carbon_Cycling_NOAA_Arctic_4138f338">Natali et al., 2024: Arctic Terrestrial Carbon Cycling, NOAA Arctic Report Card</SourceLink></li>
              <li><SourceLink id="DOI_10_1175_BAMS_D_24_0101_1">Smith et al., 2024: Permafrost, State of the Climate in 2023</SourceLink></li>
            </ul>
          </section>

          <section>
            <h3>Datové portály</h3>
            <ul>
              <li><SourceLink id="DOI_10_7289_v5n014g9">NOAA/Rutgers Snow Cover Extent CDR, týdenní mapy</SourceLink></li>
              <li><SourceLink id="WEB_Rutgers_Monthly_NH_Snow_Extent">Rutgers Global Snow Lab: měsíční rozsah sněhu</SourceLink></li>
              <li><SourceLink id="DOI_10_1594_pangaea_911944">GlobSnow v3 SWE</SourceLink></li>
              <li><SourceLink id="DOI_10_5285_9d9bfc488ec54b1297eca2c9662f9c81">ESA Snow CCI v3.1 SWE</SourceLink></li>
              <li><SourceLink id="DOI_10_5061_dryad_c9h35">Jennings a kol., 2019: staniční údaje a výpočetní postup v Dryadu</SourceLink></li>
              <li><SourceLink id="WEB_International_Permafrost_Ass_Global_Terrestrial_Network_for_Permafrost_GTN_P_f5ca4a29">GTN-P: teplota permafrostu a aktivní vrstva</SourceLink></li>
              <li><SourceLink id="DOI_10_1594_pangaea_884711">GTN-P: globální vrtná data 2007–2016</SourceLink></li>
              <li><SourceLink id="WEB_National_Snow_and_Ice_Data_C_Circumpolar_Active_Layer_Monitoring_CALM_Program_28cfbc3c">CALM: Circumpolar Active Layer Monitoring</SourceLink></li>
              <li><SourceLink id="WEB_European_Space_Agency_Permafrost_019b533c">ESA Permafrost CCI</SourceLink></li>
              <li><SourceLink id="DOI_10_6084_m9_figshare_32885756">Streletskiy, 2026: doprovodná data CALM 2000–2024</SourceLink></li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
