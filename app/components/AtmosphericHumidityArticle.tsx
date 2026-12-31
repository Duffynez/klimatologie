import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

export function AtmosphericHumidityArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="co-pozorujeme">Co pozorujeme</h2>
        <p className="article-prose__intro">
          Vlhkost atmosféry popisuje množství vodní páry ve vzduchu. U povrchu ji přístroje sledují v místě stanice,
          na lodi nebo bóji, radiosonda ji zaznamenává během letu vzhůru a družice či pozemní přijímače měří její
          množství v celém sloupci atmosféry. Výsledek proto vždy potřebuje název veličiny, místo nebo oblast, výšku a
          čas.
        </p>

        <p>
          U povrchu se pro dlouhodobé sledování používají především měrná a relativní vlhkost. Měrná vlhkost říká,
          kolik gramů vodní páry připadá na kilogram vlhkého vzduchu. Relativní vlhkost vyjadřuje, jak blízko je
          vzduch nasycení při své současné teplotě. Stejný vzduch proto může mít nezměněné množství vodní páry, ale po
          změně teploty jinou relativní vlhkost. Vymezení obou veličin i způsob jejich výpočtu z teploty a rosného bodu
          popisuje{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_Guide_to_Instruments_and_Methods_of_Observation_93c4c4a4">
            přístrojová příručka WMO
          </SourceLink>
          .
        </p>

        <p>
          Dai v roce 2006 sestavil globální přehled měrné a relativní vlhkosti z více než 15 000 meteorologických
          stanic a z lodních měření. Willett a kol. v roce 2008 vytvořili společný soubor HadCRUH pro pevninu i oceán. Následné práce
          oddělily podrobně zpracovaná měření nad pevninou a mořem do dnešního souboru HadISDH. Všechny tyto práce
          používají stejné základní rozlišení: množství vodní páry a míra nasycení vzduchu jsou dvě samostatně
          zveřejňované veličiny.{" "}
          <SourceLink id="DOI_10_1175_jcli3816_1">Dai, 2006</SourceLink>,{" "}
          <SourceLink id="DOI_10_1175_2008jcli2274_1">Willett et al., 2008</SourceLink>,{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">Willett et al., 2014</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_12_2853_2020">Willett et al., 2020</SourceLink>
        </p>

        <p>
          Radiosonda přidává třetí rozměr. Během výstupu měří tlak, teplotu a relativní vlhkost, takže pro každou
          dosaženou výšku vznikne samostatný údaj. Z těchto profilů lze také sečíst vodní páru mezi povrchem a zvolenou
          horní hladinou. Archiv IGRA uchovává původní profily i odvozené veličiny. Jeho současná dokumentace popisuje
          také původ dat, kontroly kvality a změny mezi verzemi. Přesnost dlouhodobého srovnání závisí na znalosti typu
          čidla a změn v provozu stanice.{" "}
          <SourceLink id="DOI_10_7289_v5x63k0q">IGRA, verze 2.2</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_amt_7_4463_2014">Dirksen et al., 2014</SourceLink>
        </p>

        <p>
          Nad oceány se od roku 1987 sleduje také celkové množství vodní páry mikrovlnnými radiometry na družicích.
          Výsledek se uvádí v kg/m². Protože jeden kilogram vody rozprostřený na jednom metru čtverečním vytvoří vrstvu
          vysokou jeden milimetr, stejné číslo lze zapsat také v milimetrech. Mears a kol. takto spojili měření
          jedenácti družicových přístrojů do vzájemně kalibrovaného záznamu od ledna 1988.{" "}
          <SourceLink id="DOI_10_1002_2018ea000363">Mears et al., 2018</SourceLink>
        </p>

        <figure className="article-figure">
          <Image
            className="article-figure__media"
            src="/media/atmospheric-humidity/nasa-water-vapor-noaa20.jpg"
            alt="Družice NOAA-20 nad Zemí, za ní prostorové zobrazení vodní páry a pod ním mapa jejího celkového množství ve sloupci"
            width={1024}
            height={576}
            sizes="(max-width: 850px) 100vw, 770px"
            unoptimized
          />
          <figcaption>
            Dva způsoby zobrazení téhož přeletu družice NOAA-20 v lednu 2021. Bílá struktura znázorňuje rozložení
            vlhkosti s výškou, barva na povrchu celkové množství vodní páry ve sloupci. Jde o prostorovou orientaci,
            nikoli o graf dlouhodobé změny. Výška i hustota bílé vrstvy jsou ve vizualizaci zvětšeny. Data: přístroj
            ATMS na NOAA-20. Vizualizace a kredit:{" "}
            <SourceLink id="WEB_NASA_NASA_Scientific_Visualization_Studio_3D_Water_Va_cbd0352b">
              NASA Scientific Visualization Studio
            </SourceLink>
            .
          </figcaption>
        </figure>

        <h2 id="historie">Historie měření</h2>
        <p>
          Horace-Bénédict de Saussure v roce 1783 vydal <em>Essais sur l&apos;hygrométrie</em>, rozsáhlý popis
          vlasového vlhkoměru, jeho kalibrace i pozorování v různých podmínkách. Odmaštěný lidský vlas se při změně
          vlhkosti prodlužoval nebo zkracoval a přes páku pohyboval ručičkou. Přístroj umožnil opakovatelně sledovat
          změny vlhkosti, jeho stupnice však vyjadřovala odezvu konkrétního materiálu.{" "}
          <SourceLink id="WEB_Google_Books_Essais_sur_l_hygrometrie_1er_Essai_Description_d_bb9f5517">
            de Saussure, 1783, digitalizovaný svazek
          </SourceLink>
        </p>

        <p>
          John Frederic Daniell v roce 1820 popsal kondenzační vlhkoměr. Jednu část přístroje ochlazoval odpařováním
          éteru a zaznamenal teplotu, při níž se na druhé baňce objevila rosa. Tím získal rosný bod, tedy veličinu
          založenou na pozorovaném okamžiku kondenzace. Dochovaný přístroj a odkaz na původní článek zveřejňuje
          Smithsonian Institution.{" "}
          <SourceLink id="WEB_Smithsonian_Institution_Danielluv_vlhkomer_Smithsonian_fe197e61">
            Daniellův vlhkoměr, Smithsonian
          </SourceLink>
        </p>

        <p>
          V první polovině 19. století se vyvinul psychrometr se dvěma teploměry. James Ivory v roce 1822 sestavil
          rovnici pro výpočet vlhkosti z jejich údajů. Ernst Ferdinand August ji od roku 1825 dále rozpracoval a rozšířil
          i název přístroje.{" "}
          <SourceLink id="DOI_10_1098_rsnr_2024_0030">Werritty, 2025</SourceLink>{" "}
          Baňka jednoho teploměru zůstává suchá, druhou obaluje navlhčený knot. Odpařování ochlazuje vlhký teploměr
          a z rozdílu obou teplot se společně s tlakem vypočte vlhkost. WMO tento princip dodnes popisuje a uvádí
          i referenční psychrometr.{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_Guide_to_Instruments_and_Methods_of_Observation_93c4c4a4">
            WMO, kapitola o měření vlhkosti
          </SourceLink>{" "}
          Z psychrometrů pochází pravděpodobně většina staničních údajů v souboru HadISDH a převážná část jeho lodních
          měření, u nichž je typ přístroje znám.{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">Willett et al., 2014</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_12_2853_2020">Willett et al., 2020</SourceLink>
        </p>

        <p>
          Měření ve volné atmosféře umožnily radiosondy. V roce 1930 vznikly přístroje, které rádiem předávaly údaje o
          tlaku, teplotě a vlhkosti během letu na balónu. V prosinci 1931 vypustil první finskou radiosondu Vilho
          Väisälä. Pravidelné výstupy se během dalších desetiletí staly součástí meteorologických sítí. Historii
          jednotlivých konstrukcí shrnuje přehled vývoje atmosférických pozorovacích systémů a vlastní měření dnes
          uchovává archiv IGRA.{" "}
          <SourceLink id="DOI_10_1175_amsmonographs_d_18_0006_1">Stith et al., 2018</SourceLink>{" "}
          a <SourceLink id="WEB_Vaisala_First_Finnish_Radiosonde_2017">Vaisala: první finská radiosonda</SourceLink>
        </p>

        <p>
          Další dva způsoby rozšířily měření celého sloupce atmosféry. Družicový radiometr SSM/I začal pravidelně
          pracovat v červenci 1987 a jeho nástupci poskytují mikrovlnná měření nad oceány. Bevis a kol. v roce 1992
          ukázali, že množství vodní páry lze určit také ze zpoždění rádiového signálu mezi navigační družicí a přesně
          zaměřeným přijímačem na zemi.{" "}
          <SourceLink id="WEB_NOAA_Special_Sensor_Microwave_Imager_SSM_I_Hydrologic_795cc7a4">NOAA SSM/I</SourceLink> a{" "}
          <SourceLink id="DOI_10_1029_92jd01517">Bevis et al., 1992</SourceLink>
        </p>

        <h2 id="jak-se-meri">Jak se vlhkost měří</h2>
        <h3 id="prizemni-mereni">Stanice, lodě a bóje</h3>
        <p>
          Princip čidel, jejich kalibraci a skutečný výpočet ze staničních dat podrobně vysvětluje
          článek <Link href="/metody/hygrometrie/#princip">Hygrometrie</Link>.
        </p>
        <p>
          Meteorologická stanice obvykle zaznamenává teplotu vzduchu a jeden přímý vlhkostní údaj: relativní vlhkost,
          rosný bod nebo rozdíl mezi suchým a vlhkým teploměrem. Moderní elektronické čidlo mění svou elektrickou
          kapacitu či odpor podle množství pohlcené vodní páry. Kondenzační vlhkoměr naopak ochlazuje zrcátko a měří
          teplotu, při které se na jeho povrchu vytvoří rosa nebo jinovatka. Z teploty, tlaku a jednoho takového údaje
          lze podle standardních vztahů vypočítat další vlhkostní veličiny.{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_Guide_to_Instruments_and_Methods_of_Observation_93c4c4a4">
            WMO Guide No. 8
          </SourceLink>
        </p>
        <p>
          Teplotu potřebnou pro převody poskytuje například <Link href="/metody/odporova-termometrie-a-termistory/#princip">odporový teploměr</Link>. V tomto měření je teplota pomocným vstupem pro výpočet vlhkosti.
        </p>

        <p>
          Čidlo potřebuje proudící okolní vzduch, ochranu před srážkami a slunečním zářením a známou výšku nad
          povrchem. Nad pevninou se běžně pracuje s měřením přibližně ve dvou metrech. Na lodích se výška přístroje
          mezi plavidly liší a s výměnou lodního parku se v čase měnila. HadISDH.marine proto používá informace o
          výšce a typu ventilace při korekci známých rozdílů.{" "}
          <SourceLink id="DOI_10_5194_essd_12_2853_2020">Willett et al., 2020</SourceLink>
        </p>

        <h3 id="radiosondy">Radiosonda</h3>
        <p>
          Malou sondu vynese balón obvykle do výšky přes 25 kilometrů. Přístroj během letu opakovaně vysílá tlak,
          teplotu, relativní vlhkost a polohu. Z každé sekundy letu tak vzniká bod s časem a výškou. Spojením bodů
          vznikne svislý profil. Ve studii Durre a kol. byly z teploty, tlaku a poklesu rosného bodu vypočteny také
          součty vodní páry mezi povrchem a tlakovou hladinou 500 hPa.{" "}
          <SourceLink id="DOI_10_1029_2008jd010989">Durre et al., 2009</SourceLink>
        </p>
        <p>
          Pro srovnání profilů potřebujeme také <Link href="/metody/mereni-tlaku-a-hydrostaticke-vysky/#tlak-v-atmosfere">vztah tlaku a výšky</Link>. Vysvětluje, co znamená společná tlaková hladina, na které pozorování porovnáváme.
        </p>
        <p>
          Přípravu sondy, určení její výšky a zpracování jednotlivých odečtů popisuje článek{" "}
          <Link href="/metody/radiosondaz/#princip">Radiosondáž</Link>. Obsahuje také skutečný výstup z Prahy-Libuše,
          na kterém lze sledovat cestu od zveřejněného souboru k výškovému profilu.
        </p>

        <figure className="article-figure article-figure--portrait">
          <Image
            className="article-figure__media"
            src="/media/atmospheric-humidity/noaa-rawinsonde-launch.jpg"
            alt="Vypuštěný meteorologický balón s padákem a malou radiosondou zavěšenou pod ním"
            width={1184}
            height={1796}
            sizes="(max-width: 600px) 100vw, 460px"
            unoptimized
          />
          <figcaption>
            Radiosonda krátce po vypuštění. Nahoře je balón, uprostřed padák a dole přístrojová skříňka, která během
            letu měří mimo jiné teplotu, tlak a relativní vlhkost a údaje vysílá přijímací stanici. Fotografie a popis:{" "}
            <SourceLink id="WEB_NOAA_NOAA_Photo_Library_NSSL_00df5c76">
              NOAA Photo Library, NSSL
            </SourceLink>
            . Dílo federální vlády USA.
          </figcaption>
        </figure>

        <p>
          Vlhkostní čidlo radiosondy reaguje pomaleji v chladném vzduchu a za dne jej ovlivňuje sluneční záření.
          Přesnost údajů se mezi typy čidel liší a relativní vlhkost pod přibližně 20 % se dříve do hlášení často
          vůbec neuváděla. V síti USA to platilo v letech 1973–1992.{" "}
          <SourceLink id="DOI_10_5194_essd_11_603_2019">Ferreira et al., 2019</SourceLink>{" "}
          Referenční síť GRUAN ke každému profilu připojuje korekce i nejistotu závislou na výšce. Dirksen a kol.
          u sondy Vaisala RS92 popsali například opravu suchého zkreslení způsobeného zářením a porovnání s
          přesnějšími mrazovými vlhkoměry.{" "}
          <SourceLink id="DOI_10_5194_amt_7_4463_2014">Dirksen et al., 2014</SourceLink>
        </p>

        <h3 id="ramanuv-lidar">Ramanův lidar</h3>
        <p>
          Výškové rozložení vodní páry lze sledovat také ze země Ramanovým lidarem.
          Ten rozlišuje světlo rozptýlené vodní párou a dusíkem. Princip a úlohu
          kalibrace této varianty vysvětluje článek o{" "}
          <Link href="/metody/lidar-a-laserove-mereni-vzdalenosti/#ramanuv-lidar">lidarovém měření</Link>.{" "}
          <SourceLink id="DOI_10_5194_amt_10_2745_2017">Davidová a kol., 2017</SourceLink>
        </p>

        <h3 id="mikrovlnna-mereni">Mikrovlnný radiometr na družici</h3>
        <p>
          Povrch oceánu a atmosféra vyzařují mikrovlnné záření. Radiometr měří jeho intenzitu v několika přesně
          zvolených frekvenčních pásmech, z nichž některá jsou citlivá na vodní páru. Výpočet hledá takové množství
          vodní páry, při kterém modelované záření nejlépe odpovídá měření. Nad nezamrzlým oceánem lze zároveň odhadnout
          vliv kapalné vody v oblacích, větru a teploty mořské hladiny.{" "}
          <SourceLink id="WEB_RSS_AMSR_Ocean_ATBD_2000">Wentz a Meissner, 2000</SourceLink> a{" "}
          <SourceLink id="DOI_10_1002_2018ea000363">Mears et al., 2018</SourceLink>
        </p>
        <p>
          Proč lze vodní páru rozlišit od ostatních příspěvků k záření a co výsledný údaj znamená, vysvětluje oddíl <Link href="/metody/pasivni-mikrovlnna-radiometrie/#vodni-para">mikrovlnné měření vodní páry nad oceánem</Link>.
        </p>

        <p>
          Jedna družice nepokrývá celé sledované období. Soubor Remote Sensing Systems proto převádí přístroje SSM/I,
          SSMIS, AMSR-E, WindSat a další na společnou kalibraci, porovnává jejich souběžná měření a teprve poté skládá
          denní a měsíční mapy. Výsledkem je pozorování celkové vodní páry nad nezamrzlými oceány od ledna 1988 v
          buňkách o velikosti jednoho stupně.{" "}
          <SourceLink id="WEB_Remote_Sensing_Systems_Remote_Sensing_Systems_e8e6fee6">
            RSS TPW Version 7 Release 1
          </SourceLink>
        </p>

        <h3 id="pozemni-gnss">Pozemní přijímač navigačních družic</h3>
        <p>
          Rádiový signál navigační družice se při průchodu atmosférou zpozdí. Zpracováním signálů více družic
          se určí společné zpoždění pro svislý směr nad stanicí. Tlak umožňuje vypočítat a odečíst jeho
          hydrostatickou část, spojenou s hmotností celého sloupce vzduchu. Zbývající mokrá část se pomocí
          vážené teploty sloupce převede na množství vodní páry. Celý postup vysvětluje článek
          <Link href="/metody/pozemni-mereni-vodni-pary-pomoci-gnss/#princip"> o pozemním měření vodní páry pomocí GNSS</Link>.{" "}
          <SourceLink id="DOI_10_1029_92jd01517">(Bevis a kol. 1992)</SourceLink>{" "}
          <SourceLink id="DOI_10_1029_2006JD007529">(Wang a kol. 2007)</SourceLink>
        </p>

        <h2 id="vznik-zaznamu">Jak vzniká zveřejněný záznam</h2>
        <h3>1. Z původního hlášení vzniknou vlhkostní veličiny</h3>
        <p>
          Pozemní a lodní hlášení obsahuje čas, polohu, teplotu, tlak a rosný bod nebo relativní vlhkost. HadISDH
          provádí převody už z jednotlivých hodinových hodnot. To je důležité, protože vztahy mezi teplotou, rosným
          bodem a relativní vlhkostí nejsou lineární. Měsíční průměr jedné veličiny proto nelze beze zbytku převést na
          měsíční průměr jiné.{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">Willett et al., 2014</SourceLink>
        </p>

        <h3 id="kontrola-dat">2. Automatické kontroly označí nepravděpodobná měření</h3>
        <p>
          Kontroluje se platnost polohy a času, fyzikálně možné meze, náhlé opakování stejné hodnoty, neobvyklý skok i
          soulad se sousedními stanicemi. Podezřelý údaj dostane příznak kvality a do klimatického výpočtu nevstoupí.
          Původní hlášení přitom zůstává oddělené od opraveného souboru, takže lze zpětně zjistit, co kontrola
          vyřadila.{" "}
          <SourceLink id="DOI_10_5194_cp_8_1649_2012">Dunn et al., 2012</SourceLink>
        </p>
        <p>
          Úlohu těchto testů a rozdíl proti následným úpravám dlouhodobého záznamu rozebírá <Link href="/metody/kontrola-kvality-a-homogenizace/#denni-a-hodinova-data">kontrola hodinových a denních dat</Link>.
        </p>

        <h3 id="homogenizace">3. Změny přístroje a stanice se hledají v sousedních záznamech</h3>
        <p>
          Přestěhování stanice, změna denní doby odečtu nebo výměna psychrometru za elektronické čidlo mohou vytvořit
          skok, který nepatří skutečné změně okolního vzduchu. U pevninských stanic HadISDH hledá takové zlomy
          statisticky, porovnáním stanice s okolními místy. Úplný digitální archiv o změnách provozu stanic totiž
          neexistuje. U lodí se samostatně opravuje výška měření a nedostatečné proudění vzduchu kolem některých
          přístrojů. Využívají se přitom dostupné záznamy o typu, umístění a výšce přístroje.{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">Pevnina</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_12_2853_2020">oceán</SourceLink>
        </p>
        <p>
          Jak rozdíl mezi dvěma stanicemi pomáhá najít místní skok, vysvětluje <Link href="/metody/kontrola-kvality-a-homogenizace/#porovnani-stanic">párové porovnávání záznamů</Link>.
        </p>

        <h3 id="prostorove-zpracovani">4. Měsíční hodnoty se ukládají do zeměpisné mřížky</h3>
        <p>
          HadISDH zprůměruje platná měření stanice nebo lodi za měsíc a poté je spojí v buňkách širokých pět stupňů
          zeměpisné délky i šířky. Zveřejňuje skutečné hodnoty i odchylky od průměru let 1991–2020. Prázdná buňka zůstane
          prázdná. HadISDH do ní nedopočítává chybějící pozorování. Globální průměr proto popisuje dostupné buňky mezi
          70° jižní a 70° severní šířky, nikoli rovnoměrně pozorovaný celý povrch.{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">Pevninská část</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_12_2853_2020">oceánská část</SourceLink>. Současné referenční období a
          verze uvádí <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_c9cc26f3">dokumentace HadISDH</SourceLink>.
        </p>
        <p>
          Rozdíl mezi spojením stanic do buněk a vážením buněk podle plochy vysvětluje <Link href="/metody/prostorove-zpracovani-a-plosne-prumery/#plosne-vazeni">výpočet plošného průměru</Link>. V metodě je rozveden na teplotě, zde se průměruje příslušná vlhkostní veličina.
        </p>

        <h3>5. Družicová měření se nejprve sjednotí mezi přístroji</h3>
        <p>
          Radiometry se liší oběžnou dráhou, frekvencemi i dobou místního přeletu. RSS porovnává současně pracující
          přístroje, opravuje vzájemné posuny a z výsledků vytváří mapy se stejnou mřížkou. Soubor vynechává místa
          s mořským ledem a měření při středně silném a silném dešti, který přesné určení vodní páry znemožňuje.{" "}
          <SourceLink id="DOI_10_1002_2018ea000363">Mears et al., 2018</SourceLink>{" "}
          Výpočet je sestaven pro oceán. Měření zasažená silným tepelným zářením pevniny se proto vyřazují.{" "}
          <SourceLink id="WEB_RSS_AMSR_Ocean_ATBD_2000">Wentz a Meissner, 2000, oddíl 4.3</SourceLink>
        </p>

        <h3 id="nejistota">6. Nejistota se počítá pro měření i pro nepozorovaná místa</h3>
        <p>
          U HadISDH se odděleně vyčísluje nejistota přístroje, zaokrouhlení starých hlášení, výpočtu referenčního
          průměru, úprav známých zkreslení, zastoupení jednotlivých dnů v měsíci a zeměpisného pokrytí. U družicového
          souboru přibývá nejistota kalibrace, převodového výpočtu a spojení jednotlivých radiometrů. Proto je vedle
          samotného čísla podstatná i verze souboru, maska dostupných míst a interval nejistoty.{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">Willett et al., 2014</SourceLink>,{" "}
          <SourceLink id="DOI_10_5194_essd_12_2853_2020">Willett et al., 2020</SourceLink> a{" "}
          <SourceLink id="DOI_10_1002_2018ea000363">Mears et al., 2018</SourceLink>
        </p>
        <p>
          Jak se dílčí nejistoty vyjadřují na společné stupnici a přenášejí do výsledku, vysvětluje <Link href="/metody/vycisleni-a-prenos-nejistoty/#slozky-nejistoty">metoda vyčíslení a přenosu nejistoty</Link>.
        </p>

        <h2 id="data">Zveřejňovaná data</h2>
        <p>
          Následující soubory zveřejňují přímo měřenou vlhkost nebo výsledek odvozený z konkrétního přístrojového
          signálu. Každý má jiný prostorový rozsah, počátek i časové rozlišení.
        </p>

        <div className="article-data-list">
          <section className="article-data-item">
            <h3>HadISDH.land</h3>
            <p>
              Měsíční vlhkost nad pevninou od ledna 1973. Verze 4.6.1.2024f vychází z hodinových hlášení více než
              5 600 stanic, po kontrolách a požadavku na dostatečnou délku však počet použitých stanic závisí na
              veličině a měsíci. Data mají mřížku 5° × 5°, referenční období 1991–2020 a zveřejněnou nejistotu.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_8e11a3a4">
                Stažení dat
              </SourceLink>
              {" · "}
              <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_fa0e4d55">
                Grafy a textové tabulky
              </SourceLink>
              {" · "}
              <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_c9cc26f3">
                Popis souboru a počet stanic
              </SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>HadISDH.marine a HadISDH.blend</h3>
            <p>
              Měsíční lodní měření nad oceány a jejich spojení s pevninou od ledna 1973. Konečné verze
              HadISDH.marine.1.6.1.2024f a HadISDH.blend.1.5.1.2024f končí prosincem 2024. Pokrytí je nejúplnější v
              severních oceánech a podstatně řidší jižně od 20° jižní šířky.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_453433f7">
                Oceánská data
              </SourceLink>
              {" · "}
              <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_9e8f60ef">
                Spojená data
              </SourceLink>
              {" · "}
              <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_c9cc26f3">
                Období konečné verze
              </SourceLink>
              {" · "}
              <SourceLink id="DOI_10_5194_essd_12_2853_2020">Pokrytí oceánů</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>IGRA 2.2</h3>
            <p>
              Archiv jednotlivých radiosondážních profilů z více než 2 800 stanic. Obsahuje tlak, teplotu, relativní
              vlhkost, pokles rosného bodu, vítr a odvozené veličiny. Nejstarší části archivu začínají rokem 1905,
              dostupnost vlhkosti je však u každé stanice a výšky jiná a často začíná mnohem později. Článek používá
              verzi 2.2, která od roku 2023 přijímá také novější hlášení ve formátu BUFR.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="DOI_10_7289_v5x63k0q">DOI a úplná dokumentace</SourceLink>
              {" · "}
              <SourceLink id="WEB_NOAA_Integrated_Global_Radiosonde_Archive_IGRA_ab0ea6c1">Stažení dat</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>GRUAN</h3>
            <p>
              Referenčně zpracované radiosondáže s korekcemi a nejistotou uvedenou u každé výšky. Síť je menší než
              IGRA, ale její postup je určen pro přesné porovnávání přístrojů a dlouhodobé sledování horní atmosféry.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_gruan_org_GRUAN_Homepage_Data_products_a7fb1534">
                Certifikované datové produkty
              </SourceLink>
              {" · "}
              <SourceLink id="DOI_10_5194_amt_7_4463_2014">Metodika</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>RSS Total Precipitable Water</h3>
            <p>
              Celkové množství vodní páry nad nezamrzlými oceány od ledna 1988. Klimatický produkt Version 7 Release
              1 spojuje mikrovlnné radiometry do měsíčních map 1° × 1° a zveřejňuje je v souborech NetCDF.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_Remote_Sensing_Systems_Remote_Sensing_Systems_e8e6fee6">
                Data, dokumentace a citace
              </SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>State of the Climate</h3>
            <p>
              Každoroční srovnání HadISDH, mikrovlnných radiometrů, pozemních GNSS přijímačů, rádiových zákrytů a
              atmosférických reanalýz. Zpráva uvádí stejnou základní periodu 1991–2020, přesné masky a období trendů,
              takže je možné porovnat, kde se nezávislé způsoby měření shodují a kde se rozcházejí.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
                State of the Climate in 2024
              </SourceLink>
            </p>
          </section>
        </div>

        <h2 id="srovnani">Srovnání dat</h2>
        <p>
          HadISDH sleduje vzduch přibližně ve dvou metrech nad pevninou a kolem deseti metrů nad oceánem. Družicové a
          GNSS soubory sčítají vodní páru v celé výšce atmosféry. Radiosonda mezi těmito pohledy ukazuje, ve kterých
          výškách se vodní pára nacházela.{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">State of the Climate in 2024, obr. 2.25</SourceLink>{" "}
          Každý z těchto údajů popisuje jinou část vzduchu. Shodný směr změny se proto vzájemně podporuje, číselné
          trendy však přímo neodečítáme ani neprůměrujeme.
        </p>

        <p>
          Shoda přitom není úplná. Allan a kol. zjistili, že v letech 1988–2014 množství vodní páry v celém sloupci
          rostlo o 1,02 ± 0,07 % za desetiletí. Měrná vlhkost u povrchu ze souboru HadISDH doplněného reanalýzou ERA5
          se ve stejném období průkazně neměnila, trend činil −0,04 ± 0,05 % za desetiletí. Interval zde vyjadřuje jednu
          směrodatnou chybu proložené přímky. Sloupcový údaj spojuje družicová měření nad oceány s ERA5.{" "}
          <SourceLink id="DOI_10_1029_2022jd036728">Allan et al., 2022, oddíl 3.1 a tabulka 2</SourceLink>
        </p>

        <p id="srovnani-s-reanalyzou">
          Pozorovací soubor ponechává nepozorovaná místa prázdná. <Link href="/metody/asimilace-dat-a-reanalyzy/#era5">Reanalýza</Link> kombinuje rozmanitá měření s
          výpočtovým modelem a vytváří souvislou mapu. Allan a kol. ukázali, že změna zeměpisného pokrytí může ovlivnit
          globální průměr HadISDH. Proto vedle čistě pozorovaných buněk porovnávali i variantu doplněnou reanalýzou.{" "}
          <SourceLink id="DOI_10_1029_2022jd036728">Allan et al., 2022</SourceLink>{" "}
          Zpráva za rok 2024 ukazuje ERA5 jak na celé ploše, tak pouze v místech pokrytých HadISDH.{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">State of the Climate in 2024, obr. 2.25</SourceLink>
        </p>

        <p>
          Relativní vlhkost nad oceánem je nejobtížnější součást srovnání. Lodní přístroje pracovaly v různých výškách
          a s různým prouděním vzduchu, pokrytí jižních oceánů je řídké a jednotlivé reanalýzy se v meziročním průběhu
          rozcházejí. Zpráva <em>State of the Climate in 2024</em> proto označuje nejistotu oceánské relativní
          vlhkosti za velkou a upozorňuje, že její dlouhodobý trend není spolehlivě určen.{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
            Willett et al., 2025, s. S55 a tabulka 2.6
          </SourceLink>
        </p>

        <h2 id="rozlozeni-zmen">Rozložení změn u povrchu</h2>
        <p>
          Mapa měrné vlhkosti odpovídá na otázku, kde se mezi lety 1973 a 2024 měnilo množství vodní páry v jednom
          kilogramu vzduchu. Zelené buňky mají kladný trend a hnědé záporný. Bílá místa nemají dostatek pozorování pro
          výpočet. Neznamenají nulovou změnu.
        </p>

        <figure className="article-figure article-figure--scroll-mobile">
          <div className="article-figure__scroll">
            <Image
              className="article-figure__media"
              src="/media/atmospheric-humidity/hadisdh-specific-humidity-trend-1973-2024.png"
              alt="Mapa trendu měrné vlhkosti HadISDH v letech 1973 až 2024 a souhrn trendů podle zeměpisné šířky"
              width={1000}
              height={500}
              sizes="(max-width: 700px) 720px, 770px"
              unoptimized
            />
          </div>
          <div className="article-figure__key" aria-label="Vysvětlení mapy měrné vlhkosti">
            <p>
              <strong>a) Mapa.</strong> Každý barevný čtverec je trend v jedné buňce 5° × 5° v g/kg za desetiletí.
              Ohraničené buňky mají devadesátiprocentní interval spolehlivosti celý na jedné straně nuly.
            </p>
            <p>
              <strong>b) Zeměpisné šířky.</strong> Tečky jsou jednotlivé buňky, černá čára jejich průměr v dané šířce.
              Šedé plochy ukazují dostupnou zeměpisnou plochu a její skutečně pozorovanou část.
            </p>
          </div>
          <figcaption>
            Lineární trend měrné vlhkosti u povrchu v souboru HadISDH.blend.1.5.1.2024f, 1973–2024. Výpočet používá
            pozorované buňky nad pevninou a z lodí. Intervaly zohledňují časovou závislost ročních hodnot. Zdroj:{" "}
            <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_17fcf283">
              Met Office Hadley Centre
            </SourceLink>
            . © British Crown copyright 2025, Met Office. Contains public sector information licensed under the{" "}
            <SourceLink id="WEB_The_National_Archives_Open_Government_Licence_4372b8a9">
              Open Government Licence v3.0
            </SourceLink>
            .
          </figcaption>
        </figure>

        <p>
          Relativní vlhkost odpovídá na jinou otázku: jak se změnila míra nasycení vzduchu při teplotě, kterou měl v
          okamžiku měření. Hnědé buňky na druhé mapě tedy označují pokles relativní vlhkosti, nikoli automaticky úbytek
          vodní páry. Právě proto jsou obě mapy zveřejněny vedle sebe a používají rozdílné jednotky.
        </p>

        <figure className="article-figure article-figure--scroll-mobile">
          <div className="article-figure__scroll">
            <Image
              className="article-figure__media"
              src="/media/atmospheric-humidity/hadisdh-relative-humidity-trend-1973-2024.png"
              alt="Mapa trendu relativní vlhkosti HadISDH v letech 1973 až 2024 a souhrn trendů podle zeměpisné šířky"
              width={1000}
              height={500}
              sizes="(max-width: 700px) 720px, 770px"
              unoptimized
            />
          </div>
          <div className="article-figure__key" aria-label="Vysvětlení mapy relativní vlhkosti">
            <p>
              <strong>a) Mapa.</strong> Barva udává změnu relativní vlhkosti v procentních bodech za desetiletí.
              Hnědá znamená pokles, zelená vzestup a bílá chybějící výpočet.
            </p>
            <p>
              <strong>b) Zeměpisné šířky.</strong> Černá čára shrnuje pozorované buňky v každém šířkovém pásu. Rozsah
              osy je jiný než u předchozí mapy, protože jednotkou jsou procentní body.
            </p>
          </div>
          <figcaption>
            Lineární trend relativní vlhkosti u povrchu v souboru HadISDH.blend.1.5.1.2024f, 1973–2024. Zdroj:{" "}
            <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_17fcf283">
              Met Office Hadley Centre
            </SourceLink>
            . © British Crown copyright 2025, Met Office. Contains public sector information licensed under the{" "}
            <SourceLink id="WEB_The_National_Archives_Open_Government_Licence_4372b8a9">
              Open Government Licence v3.0
            </SourceLink>
            .
          </figcaption>
        </figure>

        <h2 id="pozorovani">Pozorování</h2>
        <p className="article-prose__intro">
          Přímá měření u povrchu ukazují, že od roku 1973 vzrostlo množství vodní páry v pozorovaných částech pevniny i
          oceánu. Relativní vlhkost se vyvíjela odlišně: v globálním souhrnu pozemních stanic poklesla, zatímco nad
          oceány zůstává její dlouhodobá změna podstatně méně jistá. Družicová měření současně ukazují růst celkového
          množství vodní páry ve sloupci nad nezamrzlými oceány od roku 1988.
        </p>

        <p>
          Konečná verze HadISDH za období 1973–2024 uvádí pro pozorované pozemní buňky trend měrné vlhkosti{" "}
          <strong>+0,10 g/kg za desetiletí</strong> s devadesátiprocentním intervalem od +0,08 do +0,12 g/kg. Nad
          oceánem vychází stejná střední hodnota <strong>+0,10 g/kg za desetiletí</strong>, interval je širší: +0,07 až
          +0,12 g/kg. Čísla se vztahují k dostupným buňkám mezi 70° jižní a 70° severní šířky a zahrnují opravu časové
          závislosti ročních hodnot.{" "}
          <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_fa0e4d55">
            HadISDH.land 4.6.1.2024f
          </SourceLink> a{" "}
          <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_0790df63">
            HadISDH.marine 1.6.1.2024f
          </SourceLink>
        </p>

        <p>
          U relativní vlhkosti nad pevninou uvádí HadISDH v témže období trend{" "}
          <strong>−0,17 procentního bodu za desetiletí</strong>, s intervalem −0,28 až −0,07. Oceánský výsledek je
          −0,07 procentního bodu za desetiletí s intervalem −0,14 až 0,00. Oceánský interval dosahuje nuly a jednotlivé
          datové soubory se v průběhu relativní vlhkosti nad mořem neshodují natolik, aby zpráva za rok 2024 označila
          dlouhodobý oceánský trend za spolehlivě určený.{" "}
          <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_fa0e4d55">
            HadISDH.land 4.6.1.2024f
          </SourceLink>,{" "}
          <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_0790df63">
            HadISDH.marine 1.6.1.2024f
          </SourceLink> a{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
            State of the Climate in 2024
          </SourceLink>
        </p>

        <p>
          Rok 2024 měl v HadISDH průměrnou měrnou vlhkost nad pevninou o <strong>0,49 g/kg</strong> a nad oceánem o{" "}
          <strong>0,56 g/kg</strong> vyšší než průměr let 1991–2020. Obě hodnoty byly v daných souborech nejvyšší od
          začátku záznamu v roce 1973. Ostatní produkty uvedené ve <em>State of the Climate in 2024</em> rovněž
          označily rok 2024 za nejvyšší. Při zahrnutí variant reanalýz omezených na místa pokrytá HadISDH se
          odchylky měrné vlhkosti pohybovaly od 0,32 do 0,58 g/kg nad pevninou a od 0,35 do 0,73 g/kg nad oceánem.{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
            Willett et al., 2025, tabulka 2.6
          </SourceLink>
        </p>

        <p>
          Relativní vlhkost nad pevninou zůstala v roce 2024 u všech produktů kromě MERRA-2 pod průměrem let
          1991–2020. HadISDH uvádí odchylku <strong>−0,13 procentního bodu</strong>. Nad oceánem měla v témže souboru
          hodnotu +0,71 procentního bodu, zatímco ERA5 uváděla +0,03. Nejvyšší oceánskou relativní vlhkost za celý
          svůj záznam měl rok 2024 ve dvou souborech: v HadISDH a v japonské reanalýze JRA-3Q, kde odchylka činila
          +0,33 procentního bodu. U reanalýz ERA5 a MERRA-2 zpráva rekord neuvádí. Průběh oceánské relativní vlhkosti
          se mezi soubory v čase shoduje jen málo, a proto rekord ve dvou z nich sám nedokládá dlouhodobý růst.{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
            Willett et al., 2025, s. S55 a tabulka 2.6
          </SourceLink>
        </p>

        <p>
          Mikrovlnné radiometry nad nezamrzlými oceány poskytují další, přístrojově nezávislé pozorování. Mears a kol.
          pro období 1988–2017 vypočetli trend celkové vodní páry <strong>+0,436 kg/m² za desetiletí</strong>, tedy
          +1,49 % za desetiletí. Aktualizované srovnání ve zprávě za rok 2024 uvádí pro období 1991–2024{" "}
          <strong>+0,48 ± 0,07 kg/m² za desetiletí</strong>, neboli +1,64 ± 0,25 % za desetiletí.{" "}
          <SourceLink id="DOI_10_1002_2018ea000363">Mears et al., 2018</SourceLink> a{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
            State of the Climate in 2024, tabulka 2.8
          </SourceLink>
        </p>

        <p>
          Zpráva za rok 2024 porovnala také tři reanalýzy, rádiové zákryty GNSS a 166 pozemních přijímačů GNSS.
          Všechny soubory označily rok 2024 za rok s nejvyšším množstvím vodní páry ve sloupci ve svém období
          a prostorovém pokrytí. Globální odchylka mezi 60° jižní a 60° severní šířky podle reanalýz a rádiových
          zákrytů dosáhla přibližně pěti procent nad průměr let 1991–2020. Pozemní přijímače sledují sloupce nad
          jednotlivými stanicemi.
          Pro období 1991–2024 leží trendy tří reanalýz mezi 0,37 a 0,42 kg/m² za desetiletí. Družicový mikrovlnný
          výsledek nad oceány je uveden výše.{" "}
          <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
            State of the Climate in 2024, tabulka 2.8
          </SourceLink>
        </p>

        <p>
          Radiosondy poskytují delší místní profily, ale jejich globální využití omezuje výměna čidel a nerovnoměrné
          pokrytí. Durre a kol. po úpravě zdokumentovaných i nezaznamenaných zlomů zjistili v přibližně 300 stanicích
          severní polokoule mezi roky 1973 a 2006 trend vodní páry od povrchu do 500 hPa{" "}
          <strong>+0,45 mm za desetiletí</strong>. Výsledek se vztahuje pouze k pevninským oblastem zastoupeným těmito
          stanicemi a k vymezené části atmosféry.{" "}
          <SourceLink id="DOI_10_1029_2008jd010989">Durre et al., 2009</SourceLink>
        </p>

        <p>
          Zeměpisné mapy doplňují globální čísla. Měrná vlhkost v letech 1973–2024 rostla ve velké většině dobře
          pozorovaných buněk severní polokoule a v mnoha tropických oblastech. Jednotlivé záporné oblasti se vyskytují
          zejména tam, kde je pozorování řídké nebo místně odlišné. Relativní vlhkost nad pevninou naopak v rozsáhlých
          částech středních zeměpisných šířek klesala, zatímco v některých tropických a oceánských buňkách vzrostla.
          Bílé plochy na obou mapách zůstávají bez závěru.{" "}
          <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_17fcf283">
            Trendové mapy HadISDH.blend 1.5.1.2024f
          </SourceLink>
        </p>

        <h3 id="horni-troposfera">Vodní pára v horní troposféře</h3>
        <p>
          Změny ve výšce sledujeme také pomocí tepelného záření. Chung a kol. v roce 2014 porovnali dva
          družicové signály z let 1979–2005. Infračervené pásmo přístroje HIRS kolem vlnové délky
          6,7 mikrometru je citlivé na páru i teplotu horní troposféry. Mikrovlnné měření MSU a AMSU
          v pásmu kyslíku poskytuje samostatnou informaci o teplotě. Autoři použili záznamy propojené
          mezi družicemi a z mikrovlnného údaje odstranili příspěvek stratosféry. Ověření přístrojů
          a převod záření na veličiny popisují metody <Link href="/metody/pasivni-infracervena-radiometrie/#teplota-atmosfery">infračervené</Link>{" "}
          a <Link href="/metody/pasivni-mikrovlnna-radiometrie/#teplota-atmosfery">mikrovlnné radiometrie</Link>.{" "}
          <SourceLink id="DOI_10_1073_pnas_1409659111">(Chung a kol. 2014)</SourceLink>
        </p>
        <p>
          Tabulka uvádí změnu jasové teploty. To je teplota ideálního zářiče, který by v daném pásmu vydával
          stejně silné záření, nikoli teplota vzduchu v jediném bodě. Rozdíl obou signálů rostl.
          Výpočty přenosu záření spojily tento vývoj s přibýváním páry ve výšce.
          Značka ± zde označuje dvě standardní chyby lineárního trendu. Podklady jsou
          v <Link href="/media/vodni-para-jako-zpetna-vazba/chung2014.csv">CSV přepisu obrázku 1</Link>.{" "}
          <SourceLink id="DOI_10_1073_pnas_1409659111">(Chung a kol. 2014, obrázek 1)</SourceLink>
        </p>
        <div className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
          <table>
            <caption>Globální průměr, 1979–2005. Trend jasové teploty v K za desetiletí.</caption>
            <thead><tr><th scope="col">Pozorovaný signál</th><th scope="col">Trend ± dvě standardní chyby</th></tr></thead>
            <tbody>
              <tr><th scope="row">Infračervené pásmo páry HIRS</th><td>+0,04 ± 0,04</td></tr>
              <tr><th scope="row">Mikrovlnné měření MSU/AMSU</th><td>+0,17 ± 0,06</td></tr>
              <tr><th scope="row">Mikrovlnný minus infračervený signál</th><td>+0,13 ± 0,04</td></tr>
            </tbody>
          </table>
          </div>
        </div>
        <p>
          Jiný přístroj, AIRS na družici Aqua, umožnil porovnat odhady vlhkosti v různých výškách
          v letech 2003–2008. V globálním průměru měla teplejší zima 2006/2007 více páry než chladnější
          zima 2007/2008 ve všech sledovaných troposférických hladinách. Relativní vlhkost měla
          regionálně kladné i záporné změny. V globálním průměru se mezi hladinami 800 a 300 hPa
          měnila málo. Původní analýza používá měsíční produkt AIRS Level 3, verzi 5. Doplněný záznam
          HIRS je dnes dostupný jako <SourceLink id="DATA_NOAA_HIRS_UTH_V4">NOAA IR Sounder UTH v4</SourceLink>,
          tedy v novější verzi než použila studie z roku 2014.{" "}
          <SourceLink id="DOI_10_1029_2008GL035333">(Dessler a kol. 2008, obrázky 2 a 3)</SourceLink>
        </p>

        <div className="article-observation-summary">
          <p className="eyebrow">Shrnutí pozorování</p>
          <p>
            Od roku 1973 se měrná vlhkost vzduchu u povrchu zvyšovala nad pevninou i oceánem přibližně o 0,10 gramu
            vodní páry na kilogram vzduchu za desetiletí. Relativní vlhkost nad pevninou se ve stejném období snižovala
            přibližně o 0,17 procentního bodu za desetiletí. V roce 2024 byla měrná vlhkost nad pevninou o 0,49 g/kg a
            nad oceánem o 0,56 g/kg vyšší než průměr let 1991–2020 a dosáhla nejvyšších hodnot od roku 1973. Celkové
            množství vodní páry v atmosféře nad nezamrzlými oceány vzrostlo v letech 1991–2024 přibližně o 0,48 kg/m²
            za desetiletí a v roce 2024 dosáhlo nejvyšší hodnoty tohoto období.
          </p>
        </div>

        <p>Navazující mechanismus vysvětluje, <Link href="/mechanismy/vodni-para-jako-zpetna-vazba/">jak změny vodní páry ovlivňují oteplování</Link>. Porovnává historickou hypotézu vysušování s výsledky družicových měření a s ochlazením po Pinatubu.</p>

        <h2 id="prameny">Prameny, data a licence</h2>
        <p>Nový oddíl horní troposféry vychází z <SourceLink id="DOI_10_1073_pnas_1409659111">Chunga a kol. (2014)</SourceLink> a <SourceLink id="DOI_10_1029_2008GL035333">Desslera a kol. (2008)</SourceLink>. Karty zpřístupňují plné texty. Navazující data a dokumentaci nabízí <SourceLink id="DATA_NOAA_HIRS_UTH_V4">NOAA</SourceLink>, přepis publikovaných souhrnů je v <SourceLink id="MEDIA_WATER_VAPOUR_2026">podkladech vodní páry</SourceLink>.</p>
        <p>
          Všechny odborné práce, metodické dokumenty a datové soubory použité v tomto článku lze otevřít bez
          předplatného. U studií vede záznam v databázi na DOI i na veřejný plný text a u dat a institucionálních
          dokumentů přímo na stránku vydavatele nebo do jeho repozitáře. Číselné výsledky v článku používají poslední
          konečné a vzájemně sladěné verze HadISDH za rok 2024. Met Office už zveřejnil také předběžné verze za rok
          2025, u nich však upozorňuje na změnu vstupní staniční databáze a horší prostorové pokrytí nad pevninou.
        </p>
        <div className="article-source-groups">
          <section>
            <h3>Historické a primární práce</h3>
            <ul>
              <li>
                de Saussure, H.-B. (1783): <em>Essais sur l&apos;hygrométrie</em>, původní popis vlasového vlhkoměru.{" "}
                <SourceLink id="WEB_Google_Books_Essais_sur_l_hygrometrie_1er_Essai_Description_d_bb9f5517">
                  Digitalizovaný svazek
                </SourceLink>
              </li>
              <li>
                Daniell, J. F. (1820): původní kondenzační vlhkoměr a bibliografické údaje.{" "}
                <SourceLink id="WEB_Smithsonian_Institution_Danielluv_vlhkomer_Smithsonian_fe197e61">
                  Smithsonian Institution
                </SourceLink>
              </li>
              <li>
                Werritty, A. (2025): dějiny měření vlhkosti dvěma teploměry a vznik psychrometru.{" "}
                <SourceLink id="DOI_10_1098_rsnr_2024_0030">DOI 10.1098/rsnr.2024.0030</SourceLink>
              </li>
              <li>
                Bevis, M. et al. (1992): určení integrované vodní páry z GPS.{" "}
                <SourceLink id="DOI_10_1029_92jd01517">
                  DOI 10.1029/92JD01517
                </SourceLink>
              </li>
              <li>
                Dai, A. (2006): globální klimatologie povrchové vlhkosti z dat od prosince 1975 do jara 2005, trendy
                za roky 1976–2004.{" "}
                <SourceLink id="DOI_10_1175_jcli3816_1">DOI 10.1175/JCLI3816.1</SourceLink>
              </li>
              <li>
                Willett, K. M. et al. (2008): spojený pozemní a oceánský soubor HadCRUH.{" "}
                <SourceLink id="DOI_10_1175_2008jcli2274_1">
                  DOI 10.1175/2008JCLI2274.1
                </SourceLink>
              </li>
              <li>
                Durre, I. et al. (2009): radiosondážní změny vodní páry nad pevninou severní polokoule.{" "}
                <SourceLink id="DOI_10_1029_2008jd010989">
                  DOI 10.1029/2008JD010989
                </SourceLink>
              </li>
              <li>
                Willett, K. M. et al. (2014): vznik víceproměnného HadISDH nad pevninou.{" "}
                <SourceLink id="DOI_10_5194_cp_10_1983_2014">
                  DOI 10.5194/cp-10-1983-2014
                </SourceLink>
              </li>
              <li>
                Stith, J. L. et al. (2018): vývoj přístrojů a sítí pro pozorování atmosféry.{" "}
                <SourceLink id="DOI_10_1175_amsmonographs_d_18_0006_1">
                  DOI 10.1175/AMSMONOGRAPHS-D-18-0006.1
                </SourceLink>
              </li>
              <li>
                Vaisala (2017): <SourceLink id="WEB_Vaisala_First_Finnish_Radiosonde_2017">Radiosonde – The Invention That Made Vaisala</SourceLink>,
                historie prvního finského výstupu v prosinci 1931.
              </li>
              <li>
                Mears, C. A. et al. (2018): spojení družicových mikrovlnných radiometrů a vyčíslení nejistoty.{" "}
                <SourceLink id="DOI_10_1002_2018ea000363">
                  DOI 10.1002/2018EA000363
                </SourceLink>
              </li>
              <li>
                Willett, K. M. et al. (2020): vznik a nejistoty HadISDH.marine.{" "}
                <SourceLink id="DOI_10_5194_essd_12_2853_2020">
                  DOI 10.5194/essd-12-2853-2020
                </SourceLink>
              </li>
              <li>
                Allan, R. P. et al. (2022): porovnání povrchové, sloupcové a výškové vlhkosti v letech 1979–2020.{" "}
                <SourceLink id="DOI_10_1029_2022jd036728">
                  DOI 10.1029/2022JD036728
                </SourceLink>
              </li>
            </ul>
          </section>

          <section>
            <h3>Metody a nejistoty</h3>
            <ul>
              <li>
                WMO (2024): <em>Guide to Instruments and Methods of Observation</em>, svazek I, kapitola 4 o měření
                vlhkosti. Karta nabízí úplné veřejné PDF.{" "}
                <SourceLink id="WEB_World_Meteorological_Organiz_Guide_to_Instruments_and_Methods_of_Observation_93c4c4a4">
                  Příručka WMO No. 8
                </SourceLink>
              </li>
              <li>
                Dunn, R. J. H. et al. (2012): automatické kontroly hodinových pozemních hlášení HadISD.{" "}
                <SourceLink id="DOI_10_5194_cp_8_1649_2012">
                  DOI 10.5194/cp-8-1649-2012
                </SourceLink>
              </li>
              <li>
                Wentz, F. J. a Meissner, T. (2000): výpočet vodní páry, oblačné vody, větru a teploty hladiny
                z mikrovlnného záření nad oceánem.{" "}
                <SourceLink id="WEB_RSS_AMSR_Ocean_ATBD_2000">Popis algoritmu AMSR</SourceLink>
              </li>
              <li>
                Ferreira, A. P. et al. (2019): úplnost radiosondážních měření vlhkosti a změny čidel i způsobu hlášení.{" "}
                <SourceLink id="DOI_10_5194_essd_11_603_2019">DOI 10.5194/essd-11-603-2019</SourceLink>
              </li>
              <li>
                Dirksen, R. J. et al. (2014): korekce a nejistota referenčních radiosondáží GRUAN.{" "}
                <SourceLink id="DOI_10_5194_amt_7_4463_2014">
                  DOI 10.5194/amt-7-4463-2014
                </SourceLink>
              </li>
              <li>
                Durre, I. et al. (2016): Integrated Global Radiosonde Archive, verze 2, průběžně aktualizovaná data,
                dokumentace a popis verze 2.2.{" "}
                <SourceLink id="DOI_10_7289_v5x63k0q">DOI 10.7289/V5X63K0Q</SourceLink>
              </li>
            </ul>
          </section>

          <section>
            <h3>Data ke stažení</h3>
            <ul>
              <li>
                Met Office Hadley Centre: HadISDH.land, HadISDH.marine a HadISDH.blend, konečné verze do prosince
                2024.{" "}
                <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_c9cc26f3">
                  Hlavní stránka, dokumentace a rozcestník
                </SourceLink>
              </li>
              <li>
                NOAA/NCEI: Integrated Global Radiosonde Archive, verze 2.2.{" "}
                <SourceLink id="DOI_10_7289_v5x63k0q">DOI a dokumentace</SourceLink>
                {" · "}
                <SourceLink id="WEB_NOAA_Integrated_Global_Radiosonde_Archive_IGRA_ab0ea6c1">
                  Profily, měsíční hodnoty a odvozené parametry ke stažení
                </SourceLink>
              </li>
              <li>
                GRUAN: referenční profily tlaku, teploty, vlhkosti a větru s nejistotami.{" "}
                <SourceLink id="WEB_gruan_org_GRUAN_Homepage_Data_products_a7fb1534">Datové produkty</SourceLink>
                {" · "}
                <SourceLink id="DOI_10_5194_amt_7_4463_2014">Popis veličin a nejistot</SourceLink>
              </li>
              <li>
                Remote Sensing Systems: Total Precipitable Water, Version 7 Release 1.{" "}
                <SourceLink id="WEB_Remote_Sensing_Systems_Remote_Sensing_Systems_e8e6fee6">
                  Měsíční mapy a NetCDF
                </SourceLink>
              </li>
              <li>
                NOAA a American Meteorological Society: <em>State of the Climate in 2024</em>, oddíly o povrchové a
                sloupcové vlhkosti.{" "}
                <SourceLink id="WEB_NOAA_State_of_the_Climate_in_2024_tabulka_2_8_4784f00d">
                  Úplná kapitola Global Climate
                </SourceLink>
              </li>
            </ul>
          </section>

          <section>
            <h3>Obrázky a práva k použití</h3>
            <ul>
              <li>
                Vizualizace vodní páry a přístroje ATMS byla převzata z{" "}
                <SourceLink id="WEB_NASA_NASA_Scientific_Visualization_Studio_3D_Water_Va_cbd0352b">
                  NASA Scientific Visualization Studio
                </SourceLink>
                . Stránka požaduje kredit NASA&apos;s Scientific Visualization Studio.
              </li>
              <li>
                Fotografie radiosondy pochází z{" "}
                <SourceLink id="WEB_NOAA_NOAA_Photo_Library_NSSL_00df5c76">
                  NOAA Photo Library
                </SourceLink>
                . Kredit: NOAA Central Library, OAR/ERL/National Severe Storms Laboratory. Materiál NOAA je dílem
                federální vlády USA, pokud u položky není uvedeno jinak.
              </li>
              <li>
                Mapy trendů byly převzaty beze změny z{" "}
                <SourceLink id="WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_17fcf283">
                  Met Office Hadley Centre
                </SourceLink>
                . © British Crown copyright 2025, Met Office. Contains public sector information licensed under the{" "}
                <SourceLink id="WEB_The_National_Archives_Open_Government_Licence_4372b8a9">
                  Open Government Licence v3.0
                </SourceLink>
                .
              </li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
