import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";

export function AtmosphericCo2Article() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="co-pozorujeme">Co pozorujeme</h2>
        <p className="article-prose__intro">
          Atmosférický oxid uhličitý popisujeme podílem molekul CO₂ v suchém vzduchu. Měří se v odebraných vzorcích,
          průběžně v nasávaném vzduchu a z dálky podle pohlcování světla. Výsledek v ppm udává, kolik molekul CO₂
          připadá na milion molekul suchého vzduchu.
        </p>

        <p>
          Charles David Keeling v roce 1957 popsal odběr venkovního vzduchu do skleněných baněk, oddělení CO₂ od
          ostatních plynů a jeho přesné manometrické stanovení. Ukázal přitom, že vzorky ovlivněné okolní vegetací
          mají jinou hodnotu než vzduch přicházející z volné atmosféry. O tři roky později zveřejnil
          první souvislá pozorování z observatoře Mauna Loa a z jižního pólu. Právě spojení dobře zvoleného místa,
          opakovaného měření a referenčních plynů umožnilo oddělit místní výkyvy, pravidelné střídání během roku a
          změnu mezi jednotlivými roky.{" "}
          <SourceLink id="WEB_SCRIPPS_Keeling_Variations_1957">
            Keeling, 1957
          </SourceLink>{" "}
          a{" "}
          <SourceLink id="DOI_10_1111_j_2153_3490_1960_tb01300_x">
            Keeling, 1960
          </SourceLink>
        </p>

        <p>
          Jedna stanice zachycuje změnu v čase na jednom místě. Síť stanic navíc ukazuje prostorové rozdíly. NOAA
          proto odebírá vzduch na ostrovech, pobřežích, lodích, vysokých věžích i v letadlech. K výsledkům z baněk
          zveřejňuje místo a dobu odběru, použitou stupnici a příznaky kvality. Andrews a kol. podrobně popsali jednu část
          této sítě, měření na vysokých věžích, včetně přístrojů, kalibrace a rozpočtu nejistoty. Způsob výběru a
          zpracování globálního produktu NOAA je veřejný spolu s výslednými tabulkami.{" "}
          <SourceLink id="WEB_NOAA_CCGG_Reference_Network">
            NOAA Global Greenhouse Gas Reference Network
          </SourceLink>,{" "}
          <SourceLink id="WEB_NOAA_Carbon_Cycle_Greenhouse_Gases_NOAA_Global_Monito_611ed2c8">
            NOAA: odběry včetně lodí
          </SourceLink>,{" "}
          <SourceLink id="DOI_10_15138_wkgj_f215">NOAA: popis dat z baněk</SourceLink>,{" "}
          <SourceLink id="DOI_10_5194_amt_7_647_2014">Andrews et al., 2014</SourceLink> a{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f">
            NOAA: globální zpracování a data
          </SourceLink>
        </p>

        <p>
          Dnešní laboratoře navazují jednotlivá měření na společnou stupnici Světové meteorologické organizace.
          Její současná verze WMO CO₂ X2019 vychází z devatenácti tlakových lahví se vzduchem, jejichž hodnoty byly
          opakovaně určeny absolutní manometrickou metodou. Hall a kol. popsali vznik stupnice, její rozsah od
          přibližně 250 do 800 ppm i zpětné přepočítání starších kalibrací. Díky této návaznosti lze porovnávat
          vzorky odebrané různými pracovišti a v různých letech.{" "}
          <SourceLink id="DOI_10_5194_amt_14_3015_2021">Hall et al., 2021</SourceLink>
        </p>

        <p>
          Družice měří příbuznou, ale jinak vymezenou veličinu. OCO-2 zaznamenává spektrum slunečního světla, které
          prošlo atmosférou, odrazilo se od povrchu a vrátilo se k přístroji. Z něj se počítá XCO₂, tedy průměr přes
          celý sloupec vzduchu. Eldering a kol. popsali první soubor těchto měření a Wunch a kol. jej porovnali s
          pozemními spektrometry sítě TCCON.{" "}
          <SourceLink id="DOI_10_5194_amt_10_549_2017">Eldering et al., 2017</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_amt_10_2209_2017">Wunch et al., 2017</SourceLink>
        </p>

        <h2 id="historie">Historie měření</h2>
        <p>
          V 19. století se CO₂ zachycoval v zásaditém roztoku a jeho množství se určovalo chemickou analýzou. Jules
          Reiset odebíral v letech 1871–1880 vzduch u severního pobřeží Francie a v roce 1880 popsal použitý postup
          i výsledky v <em>Comptes rendus de l&apos;Académie des sciences</em>. Chemická měření byla pomalejší než
          dnešní přístroje a výsledek citlivě závisel na místě odběru, počasí i čistotě laboratorního postupu.{" "}
          <SourceLink id="WEB_biodiversitylibrary_org_Digitalizovany_puvodni_svazek_6958270a">
            Reiset, 1880, původní svazek
          </SourceLink>{" "}
          a{" "}
          <SourceLink id="DOI_10_3402_tellusb_v38i2_15083">
            From &amp; Keeling, 1986, k místu a letům odběru
          </SourceLink>
        </p>

        <p>
          Guy Stewart Callendar v roce 1958 znovu prošel třicet rozsáhlejších souborů měření z let 1866–1956.
          Porovnával použitou metodu, místo odběru a rozptyl hodnot a navrhl odhad 290 ppm pro rok 1900. Jeho práce
          je důležitá také tím, že ukazuje hranici starých chemických údajů: jednotlivé výsledky nelze spojit bez
          znalosti odběru a kontroly přístroje. Pozdější rozbor Froma a Keelinga znovu vyhodnotil původní záznamy
          ze západní Evropy a Reisetova měření porovnal s moderním sezónním průběhem.{" "}
          <SourceLink id="DOI_10_3402_tellusa_v10i2_9231">Callendar, 1958</SourceLink> a{" "}
          <SourceLink id="DOI_10_3402_tellusb_v38i2_15083">
            From &amp; Keeling, 1986
          </SourceLink>
        </p>

        <p>
          Zásadní změnu přineslo spojení nedisperzního infračerveného analyzátoru s referenčními plyny, jejichž
          obsah CO₂ Keeling určoval manometricky. Přístroj mohl vzduch měřit opakovaně během dne a referenční plyn
          odhaloval posun jeho odezvy. Pravidelná měření začala na jižním pólu v roce 1957 a na Mauna Loa v březnu
          1958.{" "}
          <SourceLink id="DOI_10_1111_j_2153_3490_1960_tb01300_x">(Keeling, 1960, tabulka 1)</SourceLink>{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">
            (NOAA: data z Mauna Loa)
          </SourceLink>{" "}
          Keeling a kol. později popsali výběr stabilního okolního vzduchu, kalibraci a výsledky z Mauna Loa
          za roky 1964–1971.{" "}
          <SourceLink id="DOI_10_1111_j_2153_3490_1976_tb00701_x">
            Keeling et al., 1976
          </SourceLink>
        </p>

        <figure className="article-figure">
          <Image
            className="article-figure__media"
            src="/media/atmospheric-co2/mauna-loa-1958.jpg"
            alt="Letecký pohled na observatoř Mauna Loa v roce 1958"
            width={2817}
            height={2156}
            sizes="(max-width: 850px) 100vw, 770px"
            unoptimized
          />
          <figcaption>
            Observatoř Mauna Loa v roce 1958, kdy zde začalo pravidelné měření atmosférického CO₂. Stanice leží
            přibližně 3 400 metrů nad mořem. Nad okolní inverzní vrstvou často zachytává vzduch přenášený přes
            rozsáhlou část Tichého oceánu. Fotografie: NOAA Global Monitoring Laboratory, galerie observatoře
            Mauna Loa. Dílo federální vlády USA.{" "}
            <SourceLink id="WEB_NOAA_Mauna_Loa_Observatory_NOAA_Global_Monitoring_Lab_fe0040dc">Původ fotografie</SourceLink>
          </figcaption>
        </figure>

        <p>
          NOAA zahájila vlastní pravidelné odběry na Niwot Ridge v Coloradu v roce 1967 a průběžná měření na
          základních observatořích v roce 1973. Síť se postupně rozšířila na ostrovy, pobřeží, lodě, vysoké věže,
          letadla a vnitrozemské stanice. Vzorky z různých míst se analyzují vůči stejné kalibrační stupnici, takže
          se vedle změny v čase dá sledovat i prostorové rozložení.{" "}
          <SourceLink id="WEB_NOAA_Carbon_Cycle_Greenhouse_Gases_NOAA_Global_Monito_611ed2c8">
            NOAA: síť odběrů vzduchu do baněk
          </SourceLink>{" "}
          a <SourceLink id="WEB_NOAA_CCGG_InSitu_Observations">průběžná měření NOAA</SourceLink>
        </p>

        <p>
          Starší atmosféru zpřístupnil vzduch uzavřený v polárním ledu. Stauffer a kol. v roce 1984 popsali
          drcení malých vzorků ledu ve vakuu, odstranění vodní páry a měření uvolněného CO₂ infračerveným laserovým
          spektrometrem. Novější záznam z antarktického Law Dome propojil led, vzduch v pórech nad ledem a přímá
          měření posledních desetiletí. Rubino a kol. jej v roce 2019 znovu zpracovali s aktualizovanou kalibrací a
          modelem stáří vzduchu. Lüthi a kol. mezitím rozšířili antarktická měření až na 800 000 let.{" "}
          <SourceLink id="DOI_10_3189_1984aog5_1_160_164">Stauffer et al., 1984</SourceLink>,{" "}
          <SourceLink id="DOI_10_5194_essd_11_473_2019">Rubino et al., 2019</SourceLink> a{" "}
          <SourceLink id="DOI_10_1038_nature06949">Lüthi et al., 2008</SourceLink>
        </p>

        <p>
          Od roku 2009 přibyla pravidelná družicová pozorování XCO₂ z japonské mise GOSAT{" "}
          <SourceLink id="DOI_10_5194_amt_10_549_2017">(Eldering et al., 2017, úvod)</SourceLink> a od září 2014
          z mise NASA OCO-2. Družice výrazně rozšířily počet míst, nad nimiž lze CO₂ sledovat, současně však přinesly jiný
          typ výsledku: průměr přes výšku atmosféry získaný z naměřeného spektra. Měření zakrytá oblačností nebo
          silně ovlivněná aerosoly neprojdou kontrolou kvality, a proto družicová mapa nemá v každém průletu hodnotu
          pro každé místo.{" "}
          <SourceLink id="DOI_10_5194_amt_10_59_2017">
            Crisp et al., 2017
          </SourceLink>
        </p>

        <h2 id="co-se-meri">Co se skutečně měří</h2>
        <h3 id="stanicni-mereni">Vzduch nasávaný na stanici</h3>
        <p>
          Stanice vede okolní vzduch potrubím do analyzátoru. Současný systém NOAA na Mauna Loa používá{" "}
          <Link href="/metody/absorpcni-spektroskopie/#opticka-dutina">absorpční spektroskopii v optické dutině</Link>: laser prochází měřicí komorou a přístroj sleduje, jak rychle po vypnutí
          zdroje světlo zaniká na vlnové délce pohlcované CO₂. Od dubna 2019 tím nahradil starší infračervený
          analyzátor. Vzduch se před měřením vysuší a přístroj pravidelně dostává referenční plyn z tlakové lahve.{" "}
          <SourceLink id="WEB_NOAA_Carbon_Cycle_Greenhouse_Gases_NOAA_Global_Monito_66691a03">
            NOAA: podrobný popis měření
          </SourceLink>
        </p>

        <h3 id="odber-do-banek">Vzorek odebraný do baňky</h3>
        <p>
          Na odběrném místě se venkovním vzduchem naplní dvojice skleněných baněk. Zaznamená se čas, poloha a
          okolnosti odběru a uzavřené baňky putují do centrální laboratoře. Tatáž porce vzduchu se tam může
          analyzovat na CO₂ i na desítky dalších plynů a izotopů. Dvojice vzorků slouží také jako kontrola, zda se
          při odběru nebo přepravě nestala chyba.
          Při rozboru metanu a dalších plynů se uplatňuje také <Link href="/metody/plynova-chromatografie/#princip">plynová chromatografie</Link>,
          která složky vzduchu před měřením odděluje. Její místo mezi analyzátory ukazuje{" "}
          <SourceLink id="WEB_NOAA_Aircraft_Analysis">popis laboratorní sestavy NOAA</SourceLink>.
        </p>

        <figure className="article-figure article-figure--sample">
          <Image
            className="article-figure__media"
            src="/media/atmospheric-co2/noaa-air-flasks.jpg"
            alt="Dvojice skleněných baněk NOAA používaných pro odběr okolního vzduchu"
            width={300}
            height={399}
            sizes="300px"
            unoptimized
          />
          <figcaption>
            Skleněné baňky NOAA pro odběr okolního vzduchu. V síti se vzorky zpravidla odebírají v párech a
            odesílají do laboratoře v Boulderu. Fotografie a popis: NOAA Global Monitoring Laboratory, „Surface
            Flasks“. Dílo federální vlády USA.
          </figcaption>
        </figure>

        <h3 id="vzduch-v-ledu">Vzduch uzavřený v ledu</h3>
        <p>
          Z ledového jádra se oddělí přesně zvážený kus ledu, jeho bubliny se otevřou drcením nebo tavením ve
          vakuové aparatuře a uvolněný vzduch se analyzuje proti standardům. Stáří vzduchu je mladší než okolní
          led, protože sníh zůstává před uzavřením bublinek po určitou dobu propustný. Jediný vzorek navíc obsahuje
          směs vzduchu uzavřeného během určitého časového rozmezí.{" "}
          <SourceLink id="DOI_10_5194_essd_11_473_2019_supplement">(Rubino et al., 2019, doplněk S1)</SourceLink>{" "}
          <SourceLink id="DOI_10_5194_cp_16_503_2020">(Fourteau et al., 2020, oddíl 1)</SourceLink>{" "}
          Bereiter a kol. ukázali podrobně celý suchý
          postup: vzorek se v chlazené vakuové komoře rozmělní, uvolněný vzduch se převede do analyzátoru a výsledek
          se porovná se standardním plynem.{" "}
          <SourceLink id="DOI_10_5194_amt_6_251_2013">Bereiter et al., 2013</SourceLink>
        </p>

        <p>
          Rychlost hromadění sněhu určuje, jak dlouho zůstávají póry propojené a jak široké rozpětí stáří se v
          jedné vrstvě setká. Law Dome má vysoký přírůstek sněhu, a proto jeho měření zachycují změny posledních
          dvou tisíciletí podrobněji a překrývají se s přímým pozorováním atmosféry. Ve velmi pomalu narůstajícím
          ledu Východní Antarktidy je rozmezí stáří širší a rychlé změny se více vyhladí. Rubino a kol. tento vliv
          zahrnuli do stáří plynu pro Law Dome. Fourteau a kol. jej samostatně vyčíslili pro několik vrtů s velmi
          malým přírůstkem sněhu.{" "}
          <SourceLink id="DOI_10_5194_essd_11_473_2019">Rubino et al., 2019</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_cp_16_503_2020">Fourteau et al., 2020</SourceLink>
        </p>

        <p>
          Celý postup odběru, uvolnění plynu a datování vysvětluje metoda{" "}
          <Link href="/metody/ledova-jadra-a-analyza-uzavreneho-vzduchu/#rozbor-vzduchu">ledových jader a analýzy uzavřeného vzduchu</Link>.
          Obsahuje také dvě skutečná měření z Law Dome, na kterých lze rozlišit
          datum ledu od data analyzovaného vzduchu.
        </p>

        <h3 id="druzicova-mereni">Světlo prošlé atmosférou</h3>
        <p>
          <Link href="/metody/absorpcni-spektroskopie/#druzicove-spektrum">OCO-2 měří sluneční světlo ve třech úzkých částech spektra</Link>: v jednom pásmu kyslíku a ve dvou pásmech
          CO₂. Z hloubky absorpčních čar, tlaku, vodní páry, oblačnosti, aerosolů a odrazivosti povrchu výpočet
          odvodí množství CO₂ ve sloupci vzduchu. Kyslíkové pásmo pomáhá určit celkové množství suchého vzduchu,
          vůči němuž se CO₂ vyjádří.{" "}
          <SourceLink id="DOI_10_5194_amt_5_99_2012">(O&apos;Dell et al., 2012)</SourceLink>{" "}
          Výstupem jednoho úspěšného výpočtu je XCO₂ pro úzkou stopu družice.{" "}
          <SourceLink id="DOI_10_5194_amt_10_549_2017">Eldering et al., 2017</SourceLink>
        </p>

        <h2 id="vznik-zaznamu">Jak vzniká zveřejněný záznam</h2>
        <h3>1. Každé měření dostane místo, čas a způsob odběru</h3>
        <p>
          Datový záznam začíná údajem analyzátoru nebo výsledkem laboratorního rozboru. Spolu s hodnotou se ukládá
          stanice, výška odběru, čas, použitý přístroj, tlaková lahev i provozní stav. U baněk se přidává identita
          obou nádob a okolnosti odběru. Bez těchto údajů nelze později správně použít novou kalibraci ani dohledat
          neobvyklý výsledek.
        </p>

        <h3>2. Výsledek se vztáhne k suchému vzduchu</h3>
        <p>
          Proměnlivé množství vodní páry by měnilo podíl všech ostatních plynů. NOAA proto na Mauna Loa vede
          vzorek přes studenou past, v níž voda zkondenzuje, a zveřejňuje molární zlomek v suchém vzduchu. Jiné
          systémy mohou vodní páru měřit a její vliv odstranit výpočtem. Použitý postup musí být uveden v
          dokumentaci dat.
        </p>

        <h3 id="kalibrace">3. Signál přístroje se porovná s referenčními plyny</h3>
        <p>
          Analyzátor nečte ppm přímo z jedné fyzikální vlastnosti. Měří elektrický nebo optický signál a jeho vztah
          k množství CO₂ určuje pomocí několika tlakových lahví. Ty tvoří kalibrační řetězec od pracovních lahví na
          stanici přes laboratorní standardy až k primárním standardům stupnice WMO CO₂ X2019. Změní-li se hodnota
          některého standardu po nové kalibraci, lze s uloženými údaji přepočítat i starší měření. Tans, Crotwell
          a Thoning popsali přenos stupnice pomocí laserové spektroskopie. Hall a kol. následně doložili revizi
          primárních standardů na stupnici X2019.{" "}
          <SourceLink id="DOI_10_5194_amt_10_2669_2017">Tans et al., 2017</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_amt_14_3015_2021">Hall et al., 2021</SourceLink>
        </p>

        <h3 id="kontrola-dat">4. Provozní vlivy se označí příznakem kvality</h3>
        <p>
          Záznam obsahuje i chvíle, kdy stanici ovlivní vzduch z bezprostředního okolí, porucha průtoku nebo práce
          na přístroji. NOAA původní hodnoty uchovává a přidává jim příznaky. Pro svůj záznam okolního vzduchu na
          Mauna Loa <Link href="/metody/kontrola-kvality-a-homogenizace/#atmosfericky-co2">vybírá stabilní období a zohledňuje denní proudění po svahu i proměnlivost během hodiny</Link>. Výzkumník si může
          pro jinou otázku zvolit jiný výběr. Příznak není skryté smazání naměřené hodnoty.
        </p>

        <h3 id="casovy-zaznam">5. Z jednotlivých stanic vzniknou denní a měsíční hodnoty</h3>
        <p>
          Průběžný přístroj dodává mnoho výsledků za hodinu, baňky obvykle několik vzorků za měsíc. Program proto
          zveřejňuje vedle jednotlivých měření také hodinové, denní nebo měsíční průměry. U Mauna Loa je červená
          křivka v převzatém grafu měsíční průměr a černá křivka tentýž záznam po <Link href="/metody/analyza-casovych-zmen-a-extremu/#sezonni-prubeh">odhadu a odečtení pravidelně se
          opakujícího sezónního průběhu</Link>.
        </p>

        <h3 id="prostorove-zpracovani">6. Globální hodnota se vypočte z více zeměpisných šířek</h3>
        <p>
          Globální produkt NOAA používá stanice, které sledují vzduch nad mořským povrchem nebo jeho blízké
          pozadí. Pro každou stanici se nejprve proloží hladký průběh v čase. Ve 48 okamžicích každého roku se
          hodnoty stanic uspořádají podle zeměpisné šířky, mezi nimi se vypočte plynulý průběh a ten se plošně
          zprůměruje. Globální číslo proto není prostým aritmetickým průměrem všech dostupných vzorků. NOAA na
          stejné stránce zveřejňuje výsledné tabulky, poznámky ke změnám i datovou citaci s verzí.{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f">
            NOAA: data globálního průměru
          </SourceLink>{" "}
          Podrobnější princip rozebírá <Link href="/metody/prostorove-zpracovani-a-plosne-prumery/#atmosfericky-co2">prostorový výpočet CO₂</Link>. <SourceLink id="WEB_NOAA_Global_Means_Method">(NOAA: metodika výpočtu)</SourceLink>
        </p>

        <h3 id="nejistota">7. Nejistota a verze zůstávají součástí výsledku</h3>
        <p>
          Nejistota zahrnuje opakovatelnost analýzy, návaznost referenčních plynů, spojení různých přístrojů i
          prostorový výpočet. NOAA u ročního globálního průměru zveřejňuje nejistotu a poslední rok označuje jako
          předběžný, dokud neskončí nové kalibrace a kontroly. Změna kalibrační stupnice může upravit starší
          hodnoty o desetiny ppm. Proto má citace obsahovat také verzi nebo datum stažení.{" "}
          Vliv rozmístění stanic a opakování výpočtu s pozměněnými vstupy vysvětluje <Link href="/metody/vycisleni-a-prenos-nejistoty/#atmosfericky-co2">metoda přenosu nejistoty</Link>. <SourceLink id="WEB_NOAA_MBL_Reference_Method">(NOAA: nejistota referenčního záznamu)</SourceLink>
        </p>

        <h2 id="data">Zveřejňovaná data</h2>
        <p>
          Následující zdroje zpřístupňují odlišné části pozorování. Pro graf jedné stanice je vhodný Mauna Loa,
          pro globální průměr produkt z více povrchových míst, pro jednotlivé vzorky ObsPack a pro starou atmosféru
          archivy ledových jader.
        </p>

        <div className="article-data-list">
          <section className="article-data-item">
            <h3>Mauna Loa: NOAA a Scripps</h3>
            <p>
              Nejdelší souvislé přímé měření atmosférického CO₂. Scripps zahájil pozorování v březnu 1958, NOAA
              měří na stejné observatoři nezávisle od roku 1974. Obě instituce zveřejňují měsíční a roční hodnoty.
              Souběh slouží jako dlouhodobá kontrola.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">Data NOAA ke stažení</SourceLink>
              {" · "}
              <SourceLink id="WEB_scrippsco2_ucsd_edu_Mauna_Loa_Observatory_Hawaii_Scripps_CO2_4d2260fe">
                Data Scripps ke stažení
              </SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>Globální průměr NOAA</h3>
            <p>
              Měsíční a roční globální hodnoty z povrchových míst sledujících mořské pozadí. Záznam začíná rokem
              1979. Tabulky obsahují hodnotu, dlouhodobý průběh a zveřejněnou nejistotu. Poslední úplný rok může
              být ještě předběžný.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f">
                Popis a soubory CSV
              </SourceLink>
              {" · "}
              <SourceLink id="DOI_10_15138_9n0h_zh07">Datová citace a verze</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>Jednotlivé stanice a ObsPack</h3>
            <p>
              NOAA zpřístupňuje jednotlivé baňky, průběžná měření observatoří, letadla a vysoké věže. ObsPack
              spojuje data mnoha institucí do jednotného formátu. K datovým souborům připojuje údaje o původu,
              kalibrační stupnici a způsobu výběru měření. Úplnou dokumentaci uchovávají poskytovatelé dat.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NOAA_Carbon_Cycle_Greenhouse_Gases_NOAA_Global_Monito_f7a76e45">
                Výběr měření CO₂
              </SourceLink>
              {" · "}
              <SourceLink id="WEB_NOAA_ObsPack_NOAA_Global_Monitoring_Laboratory_ae6fb64e">ObsPack</SourceLink>
              {" · "}
              <SourceLink id="DOI_10_5194_essd_6_375_2014">Popis formátu, Masarie et al., 2014</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>WMO Global Atmosphere Watch</h3>
            <p>
              Světové datové centrum pro skleníkové plyny shromažďuje měření členských laboratoří. Roční WMO
              Greenhouse Gas Bulletin zveřejňuje vlastní globální průměr, počet použitých stanic a nejistotu.
              Tento výpočet používá širší soubor stanic než globální produkt NOAA.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_World_Meteorological_Organiz_WDCGG_World_Data_Centre_for_Greenhouse_Gases_824b544d">WDCGG data</SourceLink>
              {" · "}
              <SourceLink id="WEB_World_Meteorological_Organiz_WMO_Greenhouse_Gas_Bulletin_No_21_d093105c">
                WMO Bulletin č. 21
              </SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>Vzduch z ledových jader</h3>
            <p>
              NOAA/NCEI spravuje původní tabulky jednotlivých vrtů i složený záznam posledních 800 000 let.
              Metadata uvádějí použitá jádra, stáří vzduchu, původní publikace a verzi souboru. Časové rozlišení se
              mezi vrty liší a musí se číst společně s daty.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NOAA_NOAA_WDS_Paleoclimatology_Antarctic_Ice_Cores_Re_1183d28b">
                Složený záznam NOAA/NCEI
              </SourceLink>
              {" · "}
              <SourceLink id="DOI_10_1002_2014gl061957">
                Revize Bereiter et al., 2015
              </SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>OCO-2</h3>
            <p>
              NASA zveřejňuje jednotlivé úspěšné výpočty XCO₂ i zjednodušené soubory Lite. Datové centrum nyní
              nabízí zpětně zpracovaný referenční produkt XCO₂ ve verzi 11.3r. Starší 11.2r zůstává součástí
              dokumentovaného záznamu. Kvalitativní příznak odděluje doporučená měření od výsledků ovlivněných
              oblačností, aerosoly nebo povrchem.{" "}
              <SourceLink id="DOI_10_5194_amt_10_549_2017">Eldering et al., 2017, oddíl 4.3</SourceLink>
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NASA_OCO_2_Data_Center_bd5da22f">
                Datové centrum OCO-2
              </SourceLink>
              {" · "}
              <SourceLink id="WEB_NASA_Validation_9ba2b44b">
                Kontrola verze 11.2
              </SourceLink>
            </p>
          </section>
        </div>

        <h2 id="srovnani">Srovnání dat</h2>
        <p>
          Záznam Mauna Loa odpovídá jedné přesně udržované stanici. Jeho výhodou je délka, časté měření a souběh
          dvou nezávislých programů. Jeho číslo však zastupuje vzduch zachycený nad subtropickým severním Tichým
          oceánem, nikoli plošný průměr celé planety. Globální produkt NOAA začíná později, protože potřebuje
          dostatek stanic v různých zeměpisných šířkách.
        </p>

        <figure className="article-figure article-figure--scroll-mobile">
          <div className="article-figure__scroll">
            <Image
              className="article-figure__media"
              src="/media/atmospheric-co2/noaa-mauna-loa-co2-monthly.png"
              alt="Měsíční molární zlomek oxidu uhličitého na observatoři Mauna Loa od roku 1958"
              width={800}
              height={600}
              sizes="(max-width: 850px) 720px, 770px"
              unoptimized
            />
          </div>
          <div className="article-figure__key" aria-label="Vysvětlení grafu Mauna Loa">
            <p>
              <strong>Červená křivka:</strong> měsíční hodnoty včetně pravidelného průběhu uvnitř roku.
            </p>
            <p>
              <strong>Černá křivka:</strong> dlouhodobý průběh po odhadu sezónního kolísání.
            </p>
          </div>
          <figcaption>
            Atmosférický CO₂ na Mauna Loa od roku 1958. Graf spojuje měření Scripps Institution of Oceanography a
            NOAA Global Monitoring Laboratory. Verze grafu: 6. července 2026. Zdroj:{" "}
            <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_f1c52261">NOAA GML</SourceLink>,
            převzato beze změny. Dílo federální vlády USA.
          </figcaption>
        </figure>

        <p>
          Globální graf NOAA má stejnou jednotku, ale jiný zeměpisný význam. Vychází z více povrchových stanic a
          každou část Země zastupuje podle zeměpisné šířky, nikoli podle počtu odebraných baněk. Oba grafy proto
          ukazují podobný dlouhodobý průběh a pravidelné kolísání, jejich hodnoty v jednom měsíci se však mohou
          lišit.
        </p>

        <figure className="article-figure article-figure--scroll-mobile">
          <div className="article-figure__scroll">
            <Image
              className="article-figure__media"
              src="/media/atmospheric-co2/noaa-global-co2-monthly.png"
              alt="Globální měsíční průměr molárního zlomku oxidu uhličitého od roku 1979"
              width={800}
              height={600}
              sizes="(max-width: 850px) 720px, 770px"
              unoptimized
            />
          </div>
          <div className="article-figure__key" aria-label="Vysvětlení globálního grafu NOAA">
            <p>
              <strong>Červené body:</strong> globální měsíční průměry povrchového vzduchu.
            </p>
            <p>
              <strong>Černá křivka:</strong> tentýž výpočet po odhadu sezónního kolísání.
            </p>
          </div>
          <figcaption>
            Globální měsíční průměr CO₂ vypočtený NOAA z povrchových míst sledujících mořské pozadí. Poslední rok
            je předběžný. Verze grafu: 6. července 2026. Zdroj:{" "}
            <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_f1c52261">NOAA GML</SourceLink>,
            datová citace Lan, Tans a Thoning,
            DOI 10.15138/9N0H-ZH07. Převzato beze změny.
          </figcaption>
        </figure>

        <p>
          Také dva globální produkty mohou dát pro stejný rok odlišné číslo. NOAA uvádí pro rok 2024 hodnotu
          422,79 ± 0,09 ppm ve verzi z října 2026, zatímco WMO z širší sítě stanic 423,9 ± 0,2 ppm. Rozdíl vzniká výběrem stanic,
          prostorovým výpočtem a přesným vymezením produktu. Pro změnu mezi roky je proto správné používat stále
          stejný produkt a uvést jeho verzi, místo aby se hodnoty z NOAA a WMO spojily do jednoho pokračování.{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f">NOAA, globální data</SourceLink> a{" "}
          <SourceLink id="WEB_World_Meteorological_Organiz_WMO_Greenhouse_Gas_Bulletin_No_21_d093105c">
            WMO Bulletin č. 21
          </SourceLink>
        </p>

        <h2 id="pozorovani">Pozorování</h2>
        <p>
          Číselné údaje z přímých měření v tomto oddílu vycházejí z tabulek NOAA vytvořených 9. října 2026,
          které jsme ověřili 2. listopadu 2026. NOAA soubory průběžně přepočítává, a novější verze se proto může
          mírně lišit. Použité globální tabulky zůstávají dostupné v archivních kopiích:{" "}
          <SourceLink id="DATA_NOAA_GL_CO2_Annual_2026_10">roční hodnoty</SourceLink> a{" "}
          <SourceLink id="DATA_NOAA_GL_CO2_Monthly_2026_10">měsíční hodnoty</SourceLink>.
        </p>
        <p>
          Souvislé měření na Mauna Loa i globální výpočet z více povrchových stanic zaznamenávají v celém svém
          rozsahu růst atmosférického CO₂. Na Mauna Loa vzrostl roční průměr NOAA z 315,98 ± 0,12 ppm v roce 1959
          na 427,35 ± 0,12 ppm v roce 2025. Rozdíl činí 111,37 ppm, tedy přibližně 35 % výchozí hodnoty. Rok 1958
          zde není vhodný pro stejný rozdíl, protože neobsahuje všech dvanáct měsíců.{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">
            NOAA: roční průměry na Mauna Loa
          </SourceLink>
        </p>

        <p>
          Globální roční záznam NOAA začíná hodnotou 336,85 ± 0,10 ppm v roce 1979. Pro rok 2025 uvádí
          425,62 ± 0,05 ppm, zatím jako předběžnou hodnotu. Rozdíl mezi těmito dvěma roky je 88,77 ppm.
          Měsíční tabulka v této verzi končí červencem 2026 s globálním průměrem 426,10 ppm. Měsíční číslo se
          nesrovnává přímo s ročním průměrem.{" "}
          <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f">
            NOAA: globální roční a měsíční hodnoty
          </SourceLink>
        </p>

        <p>
          Na obou moderních grafech je dlouhodobá změna překryta pravidelným kolísáním během roku. Velikost a
          načasování tohoto kolísání se mezi stanicemi liší. Keeling už v prvních zveřejněných měřeních rozlišil
          sezónní průběh a rozdíly mezi zeměpisnými šířkami. Dnešní síť umožňuje totéž kontrolovat v jednotlivých
          veřejných záznamech. V jednom okamžiku proto nemá povrchový vzduch na všech místech přesně stejný molární
          zlomek CO₂. Globální průměr tento prostorový obraz shrnuje do jednoho čísla.{" "}
          <SourceLink id="DOI_10_1111_j_2153_3490_1960_tb01300_x">Keeling, 1960</SourceLink> a{" "}
          <SourceLink id="WEB_NOAA_Carbon_Cycle_Greenhouse_Gases_NOAA_Global_Monito_f7a76e45">
            jednotlivá měření NOAA
          </SourceLink>
        </p>

        <p>
          Ledová jádra prodlužují pozorování do období před přístroji. Složený antarktický záznam použitý v grafu
          NOAA se během posledních 800 000 let pohybuje přibližně mezi 170 a 300 ppm.{" "}
          <SourceLink id="WEB_NOAA_NOAA_WDS_Paleoclimatology_Antarctic_Ice_Cores_Re_1183d28b">
            (NOAA/NCEI: složený záznam)
          </SourceLink>{" "}
          Samostatně vyznačený moderní roční průměr pro rok 2024 je 422,8 ppm.{" "}
          <SourceLink id="WEB_NOAA_ClimateDashboard_atmospheric_carbon_dioxide_imag_5eb9863d">
            (NOAA Climate.gov)
          </SourceLink>{" "}
          Bod pro rok 2024 pochází z přímého měření, zatímco fialová křivka pochází ze vzduchu uzavřeného v ledu. Graf tedy porovnává dvě metody a dvě velmi odlišná časová rozlišení.
        </p>

        <p>
          Převzatý graf NOAA odkazuje na práci Lüthiho a kol. z roku 2008. Současný archiv NOAA/NCEI místo jejího
          původního složeného souboru nabízí revizi Bereitera a kol. z roku 2015. Autoři v nejhlubší části jádra
          odhalili chybu při uvolňování vzduchu z ledu, která v nejstarších vzorcích dosahovala 10,1 ± 2,4 ppm, a
          dotčené hodnoty opravili. Graf je vhodný pro pohled na celý rozsah. Pro výpočet konkrétní hodnoty nebo
          časového intervalu je určena revidovaná tabulka.{" "}
          <SourceLink id="DOI_10_1002_2014gl061957">
            Bereiter et al., 2015
          </SourceLink>
        </p>

        <figure className="article-figure article-figure--scroll-mobile article-figure--scroll-wide">
          <div className="article-figure__scroll">
            <Image
              className="article-figure__media"
              src="/media/atmospheric-co2/noaa-co2-800000-years.png"
              alt="Oxid uhličitý ze vzduchu v antarktickém ledu za posledních 800 tisíc let a moderní průměr roku 2024"
              width={1400}
              height={1200}
              sizes="(max-width: 850px) 980px, 770px"
              unoptimized
            />
          </div>
          <div className="article-figure__key" aria-label="Vysvětlení grafu ledových jader">
            <p>
              <strong>Fialová křivka:</strong> CO₂ ze vzduchu uzavřeného v antarktických ledových jádrech.
            </p>
            <p>
              <strong>Růžový bod:</strong> globální roční průměr z přímých povrchových měření pro rok 2024.
            </p>
          </div>
          <figcaption>
            Atmosférický CO₂ za posledních 800 000 let. Vodorovná osa směřuje od dávné minulosti vlevo k
            současnosti vpravo. Graf: NOAA Climate.gov, zveřejněno 30. dubna 2025. Ledová data podle Lüthi et al.
            (2008) z archivu NOAA/NCEI, moderní hodnota NOAA GML. Převzato beze změny. Dílo federální vlády USA.
          </figcaption>
        </figure>

        <p>
          OCO-2 od roku 2014 zachycuje XCO₂ v úzkých stopách po celé Zemi. Po filtraci oblačnosti, aerosolů a
          problematických odrazů lze sledovat rozdíly mezi oblastmi i jejich změnu v čase. Validační stránka NASA,
          aktualizovaná 18. března 2026, uvádí pro verzi 11.2 přesnost i náhodný rozptyl menší než 0,85 ppm při
          porovnání s pozemní sítí TCCON. Jde o výsledek kontroly verze 11.2, nikoli automaticky o hodnocení novějšího
          produktu 11.3r ani o nejistotu globálního povrchového průměru.{" "}
          <SourceLink id="WEB_NASA_Validation_9ba2b44b">
            OCO-2: kontrola verze 11.2
          </SourceLink>
        </p>

        <h3 id="uhlik-a-kyslik">Izotopy uhlíku a souběžná změna kyslíku</h3>
        <p>
          Vzorky vzduchu poskytují vedle množství CO₂ také jeho izotopové složení.
          Izotopy jsou atomy téhož prvku s různou hmotností. U uhlíku lze například porovnat
          zastoupení stabilního uhlíku 13 a uhlíku 12. Rozbor vysvětluje
          {" "}<Link href="/metody/hmotnostni-a-izotopova-spektrometrie/#princip">hmotnostní a izotopová spektrometrie</Link>.
          Výsledek se zapisuje jako δ¹³C: odchylka poměru ¹³C/¹²C od referenčního materiálu
          na stupnici VPDB, vyjádřená v promile. Zápornější hodnota znamená menší podíl uhlíku 13
          vůči uhlíku 12. <SourceLink id="DOI_10_1029_2019GB006170">(Graven a kol. 2020, oddíl 2)</SourceLink>
        </p>
        <p>
          Záznam sestavený z přímých měření a vzduchu v ledu ukazuje pokles globálního δ¹³C
          atmosférického CO₂ z přibližně −6,6 ‰ v roce 1850 na −8,4 ‰ v roce 2015.
          Jde o změnu poměru dvou druhů atomů, zatímco koncentrace CO₂ v ppm vyjadřuje množství
          celého plynu ve vzduchu. Obě měření tak popisují různé vlastnosti stejného vzorku.
          {" "}<SourceLink id="DOI_10_1029_2019GB006170">(Graven a kol. 2020, obr. 1 a 3)</SourceLink>
        </p>
        <p>
          Další řada sleduje kyslík společně s CO₂. Kyslíkové změny jsou malé vzhledem k jeho
          celkovému zastoupení, proto se přesně měří poměr O₂ k dusíku N₂ vůči referenčnímu vzduchu.
          Keeling, Piper a Heimann v roce 1996 proložili sezónní průběhy z Alertu, La Jolly a mysu Grim
          a spojili je do odhadu pro obě polokoule. Mezi roky 1991 a 1994 vzrostl jejich globální odhad
          CO₂ o 3,2 ± 0,26 ppm. Poměr O₂/N₂ současně klesl o 42 ± 6 jednotek „per meg“.
          Jedna taková jednotka je miliontina referenčního poměru O₂/N₂. Není to pokles
          koncentrace kyslíku o 42 ppm. Uvedená rozpětí zahrnují nejistotu průměrů a dlouhodobé kalibrace.
          {" "}<SourceLink id="DOI_10_1038_381218a0">(Keeling a kol. 1996, obr. 2)</SourceLink>
        </p>
        <p>
          Staniční záznamy O₂/N₂ a CO₂ dále zveřejňuje
          {" "}<SourceLink id="DATA_SCRIPPS_O2">Scripps O₂ Program</SourceLink>.
          Tři historické stanice samy nepokrývají celou atmosféru. Globální výsledek vznikl
          jejich zpracováním a předpoklady o zastoupení polokoulí, které původní práce popisuje.
          Izotopový a kyslíkový záznam umožňují srovnávat pozorované změny složení vzduchu
          s předpověďmi různých zdrojů CO₂.
        </p>

        <h3 id="zmena-infracerveneho-zareni">CO₂ a změna infračerveného záření</h3>
        <p>
          S růstem koncentrace lze porovnat také záření přicházející z atmosféry
          k povrchu. Feldman a kolegové zpracovali měření jednotlivých
          infračervených pásem v Oklahomě a na severu Aljašky za roky 2000–2010.
          Vybrali bezoblačné podmínky. Pomocí měřených teplotních a vlhkostních
          profilů a výpočtu přenosu záření oddělili příspěvek CO₂.
          Ten při růstu koncentrace o 22 ppm vzrostl na obou místech přibližně
          o 0,20 W/m² za deset let. Autoři uvádějí nejistotu odhadu trendu
          ±0,06 v Oklahomě a ±0,07 na Aljašce ve stejných jednotkách.{' '}
          <SourceLink id="DOI_10_1038_nature14240">(Feldman a kol. 2015, obr. 2 a 4 a metody)</SourceLink>
        </p>
        <p>
          Výsledek popisuje místní tok záření k povrchu za jasné oblohy.
        </p>
        <h3 id="odchazejici-spektrum">Záření odcházející do vesmíru</h3>
        <p>
          Spektra přístroje AIRS na družici Aqua za roky 2003–2021 ukazují
          pokles odcházejícího záření například mezi 13,89 a 14,08 mikrometru,
          v části pásma CO₂. V jiných částech spektra záření rostlo.
          Spektrum rozděluje záření podle vlnové délky, mikrometr je
          miliontina metru.{' '}
          <SourceLink id="DOI_10_1029_2023GL103947">(Raghuraman a kol. 2023, obr. 1)</SourceLink>
        </p>
        <p>
          Použitý produkt převádí družicová měření na toky energie.
          Zohledňuje směr vyzařování a statisticky doplňuje rozsahy,
          které přístroj nepokrývá. Uvedený úsek pásma CO₂ spadá
          do měřeného rozsahu.{' '}
          <SourceLink id="DATA_AIRS_SPECTRAL_OLR">(NASA: spektrální toky AIRS)</SourceLink>{' '}
          <SourceLink id="DOI_10_1029_2023GL103947">(Raghuraman a kol. 2023, oddíl 2)</SourceLink>
        </p>

        <div className="article-observation-summary">
          <p className="eyebrow">Shrnutí pozorování</p>
          <p>
            Koncentrace oxidu uhličitého na Mauna Loa vzrostla z 315,98 ppm v roce 1959 na 427,35 ppm v roce 2025.
            Přírůstek 111,37 ppm odpovídá přibližně 35 % hodnoty na začátku tohoto období. Globální povrchový průměr
            se mezi roky 1979 a 2025 zvýšil z 336,85 na 425,62 ppm. Dlouhodobý růst je doprovázen pravidelným sezónním
            kolísáním a rozdíly mezi zeměpisnými šířkami. Během předchozích 800 000 let se koncentrace zachycená v
            antarktickém ledu pohybovala přibližně mezi 170 a 300 ppm. Globální průměr roku 2024 dosáhl 422,8 ppm a
            ležel nad celým tímto historickým rozsahem.
          </p>
        </div>

        <aside className="article-related-mechanism" aria-label="Navazující vysvětlení">
          <p>Původ přibývajícího uhlíku rozebírá článek <Link href="/mechanismy/puvod-rustu-atmosferickeho-co2/">Proč v atmosféře přibývá CO₂?</Link> Porovnává oceán, pevninu a fosilní paliva pomocí izotopů, kyslíku a uhlíkové bilance.</p>
          <p><strong>Navazující vysvětlení:</strong>{' '}
            <Link href="/mechanismy/radiacni-pusobeni-sklenikovych-plynu/">Proč další CO₂ mění tepelné záření Země</Link>
            {' '}rozebírá historické hypotézy a jejich testy.
            Význam pro celkové oteplování vysvětluje{' '}
            <Link href="/mechanismy/energeticka-bilance-zeme/#lidske-pusobeni">příběh lidského působení na energetickou bilanci</Link>.
          </p>
          <p>Kolik z vypuštěného CO₂ zůstane ve vzduchu při různých emisích, rozebírá projekce <Link href="/projekce/podil-co2-v-atmosfere/">Jaká část vypuštěného CO₂ zůstane v atmosféře?</Link></p>
        </aside>

        <h2 id="prameny">Prameny, data a licence</h2>
        <p>
          Všechny odborné práce, metodické dokumenty a datové soubory použité v tomto článku lze otevřít bez
          předplatného. U studií vede záznam v databázi na DOI i na veřejný plný text a u dat a institucionálních
          dokumentů přímo na stránku vydavatele nebo do jeho repozitáře.
        </p>
        <div className="article-source-groups">
          <section>
            <h3>Izotopy a kyslík</h3>
            <ul>
              <li><SourceLink id="DOI_10_1029_2019GB006170">Graven, Keeling a Rogelj 2020</SourceLink>: definice a záznamy izotopů uhlíku, včetně historických dat.</li>
              <li><SourceLink id="DOI_10_1038_381218a0">Keeling, Piper a Heimann 1996</SourceLink>: společná změna CO₂ a O₂/N₂ v letech 1991–1994, původní měření, zpracování a nejistoty.</li>
              <li><SourceLink id="DATA_SCRIPPS_O2">Scripps O₂ Program: veřejná data</SourceLink>: staniční řady a popis použití, CC BY 4.0.</li>
            </ul>
          </section>
          <section>
            <h3>Historické a primární práce</h3>
            <ul>
              <li><SourceLink id="DOI_10_1038_nature14240">Feldman a kol. 2015</SourceLink>: měření a výpočet příspěvku CO₂ k záření na povrch. Plný text obsahuje popis přístrojů, použitých dat programu ARM a zpracování.</li>
              <li><SourceLink id="DOI_10_1029_2023GL103947">Raghuraman a kol. 2023</SourceLink>: změny odcházejícího spektra za roky 2003–2021.</li>
              <li>
                Reiset, J. (1880): <em>Recherches sur la proportion de l&apos;acide carbonique dans l&apos;air</em>,
                Comptes rendus, 90, 1144–1148.{" "}
                <SourceLink id="WEB_biodiversitylibrary_org_Digitalizovany_puvodni_svazek_6958270a">
                  Digitalizovaný původní svazek
                </SourceLink>
              </li>
              <li>
                Keeling, C. D. (1957): <em>Variations in concentration and isotopic abundances of atmospheric carbon
                dioxide</em>, Proceedings of the Conference on Recent Research in Climatology, s. 43–49.{" "}
                <SourceLink id="WEB_SCRIPPS_Keeling_Variations_1957">
                  Veřejný úplný text u Scripps
                </SourceLink>
              </li>
              <li>
                Callendar, G. S. (1958): <em>On the Amount of Carbon Dioxide in the Atmosphere</em>, Tellus, 10,
                243–248.{" "}
                <SourceLink id="DOI_10_3402_tellusa_v10i2_9231">
                  DOI 10.3402/tellusa.v10i2.9231
                </SourceLink>
              </li>
              <li>
                Keeling, C. D. (1960): <em>The Concentration and Isotopic Abundances of Carbon Dioxide in the
                Atmosphere</em>, Tellus, 12, 200–203.{" "}
                <SourceLink id="DOI_10_1111_j_2153_3490_1960_tb01300_x">
                  DOI 10.1111/j.2153-3490.1960.tb01300.x
                </SourceLink>
              </li>
              <li>
                Keeling, C. D. et al. (1976): <em>Atmospheric carbon dioxide variations at Mauna Loa Observatory,
                Hawaii</em>, Tellus, 28, 538–551.{" "}
                <SourceLink id="DOI_10_1111_j_2153_3490_1976_tb00701_x">
                  DOI 10.1111/j.2153-3490.1976.tb00701.x
                </SourceLink>
              </li>
              <li>
                Stauffer, B. et al. (1984): <em>Atmospheric CO₂ Concentration During the Last Glaciation</em>,
                Annals of Glaciology, 5, 160–164.{" "}
                <SourceLink id="DOI_10_3189_1984aog5_1_160_164">
                  DOI 10.3189/1984AoG5-1-160-164
                </SourceLink>
              </li>
              <li>
                From, E. &amp; Keeling, C. D. (1986): <em>Reassessment of late 19th century atmospheric carbon dioxide
                variations in the air of western Europe and the British Isles</em>, Tellus B, 38, 87–105.{" "}
                <SourceLink id="DOI_10_3402_tellusb_v38i2_15083">
                  DOI 10.3402/tellusb.v38i2.15083
                </SourceLink>
              </li>
              <li>
                Lüthi, D. et al. (2008): <em>High-resolution carbon dioxide concentration record 650,000–800,000
                years before present</em>, Nature, 453, 379–382.{" "}
                <SourceLink id="DOI_10_1038_nature06949">
                  DOI 10.1038/nature06949
                </SourceLink>
              </li>
              <li>
                Bereiter, B. et al. (2015): <em>Revision of the EPICA Dome C CO₂ record from 800 to 600 kyr before
                present</em>, Geophysical Research Letters, 42, 542–549.{" "}
                <SourceLink id="DOI_10_1002_2014gl061957">
                  DOI 10.1002/2014GL061957
                </SourceLink>
              </li>
              <li>
                Rubino, M. et al. (2019): <em>Revised records of atmospheric trace gases over the last 2000 years
                from Law Dome, Antarctica</em>, Earth System Science Data, 11, 473–492.{" "}
                <SourceLink id="DOI_10_5194_essd_11_473_2019">
                  DOI 10.5194/essd-11-473-2019
                </SourceLink>
              </li>
            </ul>
          </section>

          <section>
            <h3>Metodické práce</h3>
            <ul>
              <li>
                Andrews, A. E. et al. (2014): přístroje a nejistoty měření CO₂ na vysokých věžích NOAA.{" "}
                <SourceLink id="DOI_10_5194_amt_7_647_2014">
                  DOI 10.5194/amt-7-647-2014
                </SourceLink>
              </li>
              <li>
                Bereiter, B. et al. (2013): suché uvolnění a měření CO₂ ze vzduchu uzavřeného v ledu.{" "}
                <SourceLink id="DOI_10_5194_amt_6_251_2013">
                  DOI 10.5194/amt-6-251-2013
                </SourceLink>
              </li>
              <li>
                Tans, P. P., Crotwell, A. M. &amp; Thoning, K. W. (2017): kalibrace měření CO₂ a přenos stupnice.{" "}
                <SourceLink id="DOI_10_5194_amt_10_2669_2017">
                  DOI 10.5194/amt-10-2669-2017
                </SourceLink>
              </li>
              <li>
                Hall, B. D. et al. (2021): revize kalibrační stupnice WMO CO₂ X2019.{" "}
                <SourceLink id="DOI_10_5194_amt_14_3015_2021">
                  DOI 10.5194/amt-14-3015-2021
                </SourceLink>
              </li>
              <li>
                Fourteau, K. et al. (2020): stáří vzduchu a vyhlazení rychlých změn v pomalu narůstajícím ledu.{" "}
                <SourceLink id="DOI_10_5194_cp_16_503_2020">
                  DOI 10.5194/cp-16-503-2020
                </SourceLink>
              </li>
              <li>
                Eldering, A. et al. (2017) a Wunch, D. et al. (2017): získání a pozemní ověření XCO₂ z OCO-2.{" "}
                <SourceLink id="DOI_10_5194_amt_10_549_2017">
                  Eldering et al.
                </SourceLink>
                {" · "}
                <SourceLink id="DOI_10_5194_amt_10_2209_2017">
                  Wunch et al.
                </SourceLink>
              </li>
              <li>
                O&apos;Dell, C. W. et al. (2012): výpočet XCO₂ z pásem CO₂ a kyslíku.{" "}
                <SourceLink id="DOI_10_5194_amt_5_99_2012">
                  DOI 10.5194/amt-5-99-2012
                </SourceLink>
              </li>
            </ul>
          </section>

          <section>
            <h3>Data ke stažení</h3>
            <ul>
              <li><SourceLink id="DATA_AIRS_SPECTRAL_OLR">NASA: spektrální toky AIRS</SourceLink>. Veřejný produkt odvozený z družicových měření, stažení může vyžadovat bezplatný účet Earthdata.</li>
              <li>
                NOAA GML: globální měsíční a roční CO₂, verze 2026-10, soubory vytvořené 9. října 2026.{" "}
                <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f">
                  Aktuální tabulky a metodika
                </SourceLink>
                {" · "}
                <SourceLink id="DATA_NOAA_GL_CO2_Annual_2026_10">Použité roční hodnoty (archiv)</SourceLink>
                {" · "}
                <SourceLink id="DATA_NOAA_GL_CO2_Monthly_2026_10">Použité měsíční hodnoty (archiv)</SourceLink>
                {" · "}
                <SourceLink id="DOI_10_15138_9n0h_zh07">Datová citace</SourceLink>
              </li>
              <li>
                NOAA GML a Scripps: přímá měření na Mauna Loa.{" "}
                <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_8f52d95b">NOAA</SourceLink>
                {" · "}
                <SourceLink id="WEB_scrippsco2_ucsd_edu_Mauna_Loa_Observatory_Hawaii_Scripps_CO2_4d2260fe">
                  Scripps
                </SourceLink>
              </li>
              <li>
                NOAA GML: <SourceLink id="WEB_NOAA_CCGG_Reference_Network">rozsah referenční sítě</SourceLink>
                {" a "}<SourceLink id="WEB_NOAA_CCGG_InSitu_Observations">historie průběžných měření</SourceLink>.
              </li>
              <li>
                NOAA GML: jednotlivá měření a sjednocené soubory ObsPack.{" "}
                <SourceLink id="WEB_NOAA_Carbon_Cycle_Greenhouse_Gases_NOAA_Global_Monito_f7a76e45">
                  Výběr dat
                </SourceLink>
                {" · "}
                <SourceLink id="WEB_NOAA_ObsPack_NOAA_Global_Monitoring_Laboratory_ae6fb64e">ObsPack</SourceLink>
              </li>
              <li>
                WMO: <em>Greenhouse Gas Bulletin No. 21</em>, globální hodnoty za rok 2024.{" "}
                <SourceLink id="WEB_World_Meteorological_Organiz_WMO_Greenhouse_Gas_Bulletin_No_21_d093105c">
                  Bulletin a PDF
                </SourceLink>
              </li>
              <li>
                NOAA/NCEI: složený záznam CO₂ z antarktických ledových jader za 800 000 let.{" "}
                <SourceLink id="WEB_NOAA_NOAA_WDS_Paleoclimatology_Antarctic_Ice_Cores_Re_1183d28b">
                  Data a metadata
                </SourceLink>
              </li>
              <li>
                NASA/JPL: referenční soubory OCO-2 XCO₂ Lite v11.3r.{" "}
                <SourceLink id="WEB_NASA_OCO_2_Data_Center_bd5da22f">
                  Datové centrum
                </SourceLink>
              </li>
            </ul>
          </section>

          <section>
            <h3>Obrázky a práva k použití</h3>
            <ul>
              <li>
                Fotografie observatoře Mauna Loa z roku 1958 pochází z{" "}
                <SourceLink id="WEB_NOAA_Mauna_Loa_Observatory_NOAA_Global_Monitoring_Lab_fe0040dc">
                  galerie NOAA GML
                </SourceLink>
                .
              </li>
              <li>
                Fotografie odběrových baněk a její popis pocházejí ze stránky{" "}
                <SourceLink id="WEB_NOAA_Education_Behind_The_Scenes_NOAA_GML_2bef52ec">
                  NOAA GML: Surface Flasks
                </SourceLink>
                .
              </li>
              <li>
                Grafy Mauna Loa a globálního průměru byly převzaty beze změny z{" "}
                <SourceLink id="WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_f1c52261">NOAA GML Trends in CO₂</SourceLink>.
                Datum verze je vytištěno přímo v obrazu.
              </li>
              <li>
                Graf 800 000 let zveřejnila NOAA Climate.gov 30. dubna 2025.{" "}
                <SourceLink id="WEB_NOAA_ClimateDashboard_atmospheric_carbon_dioxide_imag_5eb9863d">
                  Původní soubor, popis a datové zdroje
                </SourceLink>
              </li>
              <li>
                Uvedené materiály NOAA jsou díly federální vlády USA a jsou převzaty jako volná díla, pokud u
                konkrétního souboru není uvedeno jinak. Loga a názvy institucí nevyjadřují podporu tohoto webu.{" "}
                <SourceLink id="WEB_NOAA_Podminky_pouziti_NOAA_17f3c88c">Pravidla NOAA</SourceLink>
              </li>
            </ul>
          </section>
        </div>
      </div>
    </article>
  );
}
