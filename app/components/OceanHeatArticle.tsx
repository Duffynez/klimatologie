import Image from "next/image";
import Link from "next/link";
import { SourceLink } from "./SourceLink";
import oceanTransportStyles from "./OceanHeatTransportArticle.module.css";
import ensoStyles from "./InternalVariabilityArticle.module.css";

export function OceanHeatArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2>Co pozorujeme</h2>
        <p className="article-prose__intro">
          Obsah tepla v oceánu vyjadřuje, jak se vůči zvolenému základu změnilo množství tepla ve vymezeném
          objemu mořské vody. Vychází z teplot vody změřených na mnoha místech a v mnoha hloubkách. Výsledek v
          joulech říká, o kolik se obsah tepla v dané oblasti a vrstvě zvětšil nebo zmenšil. Stejnou veličinu takto
          vymezují a počítají například práce Levituse a kol., Chenga a kol. a současný soubor IAPv4.{" "}
          <SourceLink id="DOI_10_1029_2012gl051106">Levitus et al., 2012</SourceLink>,{" "}
          <SourceLink id="DOI_10_1126_sciadv_1601545">Cheng et al., 2017</SourceLink> a{" "}
          <SourceLink id="DOI_10_5194_essd_16_3517_2024">Cheng et al., 2024</SourceLink>
        </p>

        <p>
          Každá zveřejněná hodnota proto potřebuje čtyři údaje: oblast, horní a dolní hranici hloubky, období a
          referenční stav. Samotné číslo „300 ZJ“ úplnou informací není. Může označovat globální součet do 700
          metrů, součet do 2 000 metrů nebo jinak vymezenou část oceánu. Stejně důležitá je verze dat, protože
          nové profily a opravy starších měření mohou změnit i dříve zveřejněné hodnoty.
        </p>

        <p>
          Jednotlivé výpočty se liší hlavně tím, jak zacházejí s nerovnoměrným pokrytím oceánu a s vlastnostmi
          historických přístrojů. Domingues a kol. v roce 2008 použili pro horních 700 metrů postup, který měl
          omezit chybu vznikající v řídce měřených oblastech. Boyer a kol. v roce 2016 ponechali vstupní profily
          stejné a samostatně měnili prostorový výpočet, opravy sond XBT a referenční pole. Ishii a kol. v roce
          2017 pak pomocí dobře pokrytého období zkoumali, jak přesný výsledek lze čekat od tehdejšího rozmístění
          měření. Všechny tři práce převádějí teplotní odchylky v jednotlivých hloubkách na změnu obsahu tepla a
          sčítají je přes přesně vymezenou část oceánu.{" "}
          <SourceLink id="DOI_10_1038_nature07080">Domingues et al., 2008</SourceLink>,{" "}
          <SourceLink id="DOI_10_1175_jcli_d_15_0801_1">Boyer et al., 2016</SourceLink> a{" "}
          <SourceLink id="DOI_10_2151_sola_2017_030">Ishii et al., 2017</SourceLink>
        </p>

        <p>
          Levitus a kol. v roce 2012 zveřejnili samostatné globální hodnoty pro vrstvy 0–700 a 0–2 000 metrů a
          výslovně popsali, že se při výpočtu od každé teploty odečítá referenční průměr. Cheng a kol. v roce
          2017 znovu vyhodnotili chybu způsobenou řídkým historickým měřením. Čtvrtá verze datového souboru
          Institutu fyziky atmosféry Čínské akademie věd, označovaná IAPv4, zachovává stejnou cestu od teplotních
          profilů ke globálnímu součtu, ale používá novější kontrolu dat, opravy přístrojů a prostorový výpočet.{" "}
          <SourceLink id="DOI_10_5194_essd_16_3517_2024">Cheng et al., 2024</SourceLink>
        </p>

        <p>
          Rozdíly mezi těmito pracemi jsou vidět i v jednotlivých ročních hodnotách. Vznikají výběrem vstupních
          měření, zacházením se starými přístroji, referenčním stavem i způsobem odhadu neměřených oblastí.
          Společné mají to podstatné: vstupem jsou teploty naměřené ve vodním sloupci, výstupem je změna vůči
          určenému základu a globální číslo je součtem přes přesně uvedenou hloubku.
        </p>

        <h2>Historie měření</h2>
        <p>
          Jeden z prvních systematických souborů s velkým geografickým rozsahem vznikl během expedice lodi HMS
          <em> Challenger</em>. Její posádka v letech 1873–1876 zapisovala teplotu hlubokého oceánu na jednotlivých
          stanicích a v různých hloubkách. Původní zpráva zachovává tabulky i popis těchto pozorování. Šlo o
          jednotlivé průřezy oceánem, nikoli o pravidelné globální sledování.{" "}
          <SourceLink id="WEB_escholarship_org_Report_on_the_Deep_Sea_Temperature_Observations_8c66444c">
            Zpráva expedice Challenger
          </SourceLink>
        </p>

        <p>
          Athelstan Spilhaus v roce 1938 popsal mechanický batytermograf, který při ponořování kreslil souvislý
          záznam teploty proti tlaku v horní části oceánu. Přístroj zrychlil získávání profilů z lodí. Od roku
          1967 se ve velkém používal jednorázový batytermograf, anglicky <em>eXpendable BathyThermograph</em> neboli
          XBT. Sonda se vypustila z plující lodi, měřila teplotu během pádu a hloubka se dopočítala z času a
          předpokládané rychlosti klesání. XBT byl hlavním zdrojem podpovrchových teplot přibližně do roku 2002.{" "}
          <SourceLink id="WEB_elischolar_library_yale_edu_A_bathythermograph_d06b1b5c">
            Spilhaus, 1938
          </SourceLink>
          ,{" "}
          <SourceLink id="WEB_NOAA_XBT_Corrections_in_the_World_Ocean_Database_6adbe6ee">
            NOAA/NCEI: výpočet hloubky XBT z času pádu
          </SourceLink>{" "}
          a{" "}
          <SourceLink id="WEB_NOAA_Global_Ocean_Heat_Content_CDR_f355b1a3">
            NOAA/NCEI: historie měření XBT
          </SourceLink>
        </p>

        <p>
          Mezinárodní program Argo začal rozmísťovat autonomní plováky v roce 1999. Regionální síť se rozšířila
          na globální rozmístění v roce 2004 a cíle 3 000 aktivních plováků dosáhla v roce 2007. Argo tím výrazně
          zlepšilo pravidelnost měření v otevřeném oceánu do hloubky přibližně 2 000 metrů. Data jsou zveřejňována
          bez omezení v rychlé provozní podobě i po podrobnější odborné kontrole.{" "}
          <SourceLink id="DOI_10_5670_oceanog_2009_36">Roemmich et al., 2009</SourceLink>
        </p>

        <p>
          Proměna přístrojů je zároveň hranicí toho, co lze z různých období vyčíst. Starší měření jsou soustředěna
          podél lodních tras a často sahají jen do několika set metrů. Argo pokrývá od poloviny prvního desetiletí
          21. století většinu otevřeného oceánu, ale běžné plováky neklesají pod 2 000 metrů a jejich pokrytí je
          slabší pod mořským ledem, u pobřeží a v mělkých mořích. Současný soubor IAPv4 proto začíná rokem 1940,
          jeho autoři však údaje považují za podstatně spolehlivější až přibližně od roku 1957.{" "}
          <SourceLink id="DOI_10_5194_essd_16_3517_2024">Cheng et al., 2024</SourceLink>
        </p>

        <h2 id="mereni-profilu">Co se skutečně měří</h2>
        <p>
          Základním pozorováním je teplotní profil: <Link href="/metody/odporova-termometrie-a-termistory/#termistory">teplota vody</Link> zaznamenaná na jednom místě v jednotlivých hloubkách.
          Moderní přístroje současně měří <Link href="/metody/mereni-tlaku-a-hydrostaticke-vysky/#hloubka">tlak, z něhož se odvozuje hloubka</Link>, a často také
          <Link href="/metody/konduktometrie/#salinita"> elektrickou vodivost, z níž se spolu s teplotou a tlakem počítá salinita</Link>.
          Jeden profil popisuje jediný čas a místo. Globální
          součet vzniká až následným spojením mnoha profilů.
        </p>

        <p>
          Plovák Argo většinu desetidenního cyklu unáší proud v hloubce okolo 1 000 metrů. Poté klesne přibližně
          do 2 000 metrů a při pomalém návratu k hladině zaznamenává tlak, teplotu a vodivost. Na hladině určí
          svou polohu a odešle data družici. Stejný cyklus opakuje obvykle čtyři až pět let.{" "}
          <SourceLink id="WEB_International_Argo_Program_How_do_floats_work_a29220d7">Argo: popis měřicího cyklu</SourceLink>
        </p>

        <figure className="article-figure article-figure--instrument">
          <Image
            className="article-figure__media"
            src="/media/ocean-heat/argo-float-deployment.jpg"
            alt="Autonomní plovák Argo spouštěný z boku výzkumné lodi do oceánu."
            width={1184}
            height={1071}
            unoptimized
          />
          <figcaption>
            Plovák Argo při vypuštění z lodi. Po ponoření pořizuje opakované profily teploty, tlaku a vodivosti.
            Foto: Tomas Szumski / Marine Institute. Zdroj: Argo Program. Argo dovoluje použití fotografie na
            webech při uvedení programu a fotografa.{" "}
            <SourceLink id="WEB_International_Argo_Program_Photos_13d900af">
              Původní fotografie a podmínky použití
            </SourceLink>
          </figcaption>
        </figure>

        <p>
          Lodní sonda, která přímo měří vodivost, teplotu a tlak a označuje se zkratkou CTD, může při spouštění na
          kabelu dosáhnout až ke dnu. Poskytuje velmi přesný profil, ale loď změří jen trasu a čas své výpravy.
          Jednorázová sonda XBT umožnila pořizovat více profilů z obchodních i výzkumných lodí, měřila však jen
          teplotu a její hloubka byla odvozena z rychlosti pádu. Každý přístroj tak přináší jiný druh pokrytí i
          jiný soubor možných chyb.
        </p>

        <p>
          Družice sledují například teplotu samotné hladiny nebo výšku mořské hladiny. Teplotu vody v celém
          sloupci do 2 000 metrů z nich přímo odečíst nelze. Družicové údaje mohou pomoci při kontrole a
          prostorovém dopočtu, ale historické globální výpočty obsahu tepla stojí především na teplotních profilech
          pořízených přímo v oceánu. Rozlišení obou typů pozorování je důležité: mapa nebo globální číslo už je
          zpracovaným výsledkem, nikoli odečtem jediného přístroje.
        </p>

        <h2>Jak vzniká globální výpočet</h2>

        <h3 id="kontrola-dat">1. Profil dostane místo, čas a původ</h3>
        <p>
          U každého měření se uchovává poloha, datum, použitý přístroj, naměřené hodnoty a značky z kontroly
          kvality. Světová oceánská databáze WOD převádí data z tisíců výprav a programů do společného formátu,
          vyhledává duplicity a připojuje kontrolní příznaky. Původní naměřené hloubky zachovává a vedle nich
          nabízí hodnoty převedené na společné standardní hloubky. Současné vydání WOD23 a jeho původ popisují
          Garcia a kol. Podrobný postup kontroly a formáty doplňuje technická dokumentace NOAA.{" "}
          <SourceLink id="DOI_10_1038_s41597_026_06957_2">Garcia et al., 2026</SourceLink>,{" "}
          <SourceLink id="DOI_10_25923_z885_h264">Mishonov et al., 2024</SourceLink> a{" "}
          <SourceLink id="WEB_NOAA_World_Ocean_Database_3d4b1d70">
            datový portál World Ocean Database
          </SourceLink>
        </p>

        <h3 id="opravy-pristroju">2. Zohlední se vlastnosti jednotlivých přístrojů</h3>
        <p>
          Historické přístroje se nechovaly stejně. U sond XBT se hloubka neurčovala tlakem, ale rovnicí popisující
          pád sondy. Porovnání XBT s lodními profily odhalilo odchylky teploty i vypočtené hloubky, které se navíc
          měnily s typem sondy a obdobím. Gouretski a Koltermann tento problém doložili přímým porovnáním
          přístrojů v roce 2007. Cheng a kol. v roce 2016 shrnuli výsledky dalších porovnání a popsali oddělené
          chyby teploty i vypočtené hloubky. Současné postupy proto používají opravy určené pro konkrétní typ
          přístroje a období.{" "}
          <SourceLink id="DOI_10_1029_2006gl027834">
            Gouretski &amp; Koltermann, 2007
          </SourceLink>
          ,{" "}
          <SourceLink id="DOI_10_1175_bams_d_15_00031_1">Cheng et al., 2016</SourceLink> a{" "}
          <SourceLink id="WEB_NOAA_XBT_Corrections_in_the_World_Ocean_Database_6adbe6ee">
            přehled oprav NOAA/NCEI
          </SourceLink>{" "}
          Kontrolu profilů a opravy přístrojových odchylek rozlišuje <Link href="/metody/kontrola-kvality-a-homogenizace/#oceanske-profily">metoda kontroly a sjednocování dat</Link>.
        </p>

        <h3>3. Teplota se porovná se stejným místem a částí roku</h3>
        <p>
          Běžná teplota oceánu se mění s polohou, hloubkou i roční dobou. Zpracování proto porovnává lednové
          měření v určité hloubce s dlouhodobým lednovým průměrem pro stejné místo a hloubku, nikoli s jedním
          průměrem celého oceánu. Výsledkem je teplotní odchylka vůči referenčnímu stavu. Levitus a kol. tento
          krok popisují jako nutnou součást definice: bez odečtení referenčního průměru by výsledek závisel i na
          použité teplotní stupnici.{" "}
          <SourceLink id="DOI_10_1029_2012gl051106">Levitus et al., 2012</SourceLink>
        </p>

        <h3 id="prostorove-zpracovani">4. Pozorování se rozmístí do trojrozměrné mapy</h3>
        <p>
          Profily jsou v prostoru i čase nerovnoměrné. Autoři proto rozdělí oceán na buňky a odhadnou teplotní
          odchylku také v buňkách bez přímého měření. Odhad využívá okolní profily a předem popsanou prostorovou
          souvislost teplot. Starší období vyžadují více takového dopočtu než období Argo. Výběr postupu není
          drobnost: při společném experimentu sedmi výzkumných skupin vyšla pro horních 700 metrů jako největší
          průměrný zdroj rozdílů právě metoda prostorového výpočtu.{" "}
          <SourceLink id="DOI_10_1175_jcli_d_15_0801_1">Boyer et al., 2016</SourceLink>
        </p>

        <h3 id="soucet-tepla">5. Buňky se převedou na jouly a sečtou</h3>
        <p>
          V každé buňce se teplotní odchylka spojí s objemem vody, hustotou a měrnou tepelnou kapacitou mořské
          vody. Tím vznikne změna obsahu tepla v joulech. Součet všech buněk v určené vrstvě dává hodnotu pro
          oceánskou pánev nebo pro celý světový oceán. NOAA výslovně upozorňuje, že globální výsledek je součet,
          nikoli prostý průměr teplot.{" "}
          <SourceLink id="WEB_NOAA_World_Ocean_Database_3d4b1d70">
            NOAA/NCEI: popis výpočtu
          </SourceLink>{" "}
          Rozdíl mezi plošným průměrem a součtem energie vysvětluje <Link href="/metody/prostorove-zpracovani-a-plosne-prumery/#ocean">prostorové zpracování oceánu</Link>.
        </p>

        <h3 id="nejistota">6. K výsledku se připojí nejistota</h3>
        <p>
          Nejistotu vytváří přesnost přístrojů, opravy historických měření, řídké pokrytí, prostorový dopočet,
          volba referenčního stavu a další kroky zpracování. Různé datové soubory nezahrnují vždy stejné položky.
          IAPv4 například započítává chybu přístrojů, pokrytí a prostorového výpočtu, ale jeho zveřejněný interval
          zatím nezahrnuje volbu referenčního pole, svislé spojování hodnot ani všechny opravy přístrojů a kontrolu
          kvality. Autoři tuto hranici své nejistoty uvádějí přímo v metodice.{" "}
          <SourceLink id="DOI_10_5194_essd_16_3517_2024">Cheng et al., 2024</SourceLink>{" "}
          Jak se tyto příspěvky vztahují k výslednému intervalu, vysvětluje <Link href="/metody/vycisleni-a-prenos-nejistoty/#ocean">vyčíslení nejistoty oceánských záznamů</Link>.
        </p>

        <p>
          Rozsah intervalu kolem křivky odpovídá konkrétnímu modelu nejistoty. Úplný popis proto tvoří jeho šířka
          i seznam zahrnutých a nezahrnutých zdrojů chyby. Při porovnávání dvou grafů je potřeba číst obojí.
        </p>

        <h2>Zveřejňovaná data</h2>
        <p>
          Veřejně dostupné zdroje mají dvě odlišné úrovně. Archivy WOD a Argo obsahují jednotlivé profily.
          Produkty NOAA a IAP už poskytují zkontrolované, prostorově doplněné hodnoty a globální součty. Stažení
          hotového grafu proto není totéž jako stažení původních měření, z nichž byl vypočten.
        </p>

        <div className="article-data-list">
          <section className="article-data-item">
            <h3>World Ocean Database 2023</h3>
            <p>
              Archiv jednotlivých profilů z lodí, plováků, bójí a dalších platforem. Současné hlavní vydání
              WOD23 obsahuje přibližně 18,6 milionu profilů vodního sloupce a 3,6 miliardy jednotlivých měření.
              Zahrnuje pozorování pořízená v letech 1772–2022 a NOAA jej doplňuje čtvrtletními aktualizacemi.
              Portál umožňuje výběr podle místa, času, přístroje a veličiny.{" "}
              <SourceLink id="DOI_10_1038_s41597_026_06957_2">Garcia et al., 2026</SourceLink>
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NOAA_World_Ocean_Database_3d4b1d70">
                Popis a stažení WOD23
              </SourceLink>{" "}
              ·{" "}
              <SourceLink id="DOI_10_25923_z885_h264">Metodická dokumentace</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>Argo</h3>
            <p>
              Profily teploty, tlaku a slanosti z autonomních plováků. První regionální sítě vznikly v roce 1999,
              pravidelné pokrytí otevřeného oceánu je nejúplnější přibližně od roku 2005 a běžná měřicí hloubka
              dosahuje 2 000 metrů. K dispozici jsou rychlá provozní data i později zkontrolované verze.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_International_Argo_Program_Data_from_GDACs_b2737bdf">Stažení profilů Argo</SourceLink>{" "}
              ·{" "}
              <SourceLink id="DOI_10_5670_oceanog_2009_36">Popis programu</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>Globální obsah tepla podle NOAA</h3>
            <p>
              Americký Národní úřad pro oceán a atmosféru, zkráceně NOAA, zveřejňuje hotové hodnoty od roku 1955
              do současnosti pro 0–700 a 0–2 000 metrů, světový oceán i jednotlivé oceánské pánve. Součástí jsou
              tříměsíční, roční a pětileté výpočty, mřížková data, dokumentace algoritmu a archivované verze.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="WEB_NOAA_Global_Ocean_Heat_Content_CDR_f355b1a3">
                Data a dokumentace NOAA
              </SourceLink>{" "}
              · <SourceLink id="DOI_10_7289_v53f4mvp">Trvalý záznam datového souboru</SourceLink>
            </p>
          </section>

          <section className="article-data-item">
            <h3>IAPv4</h3>
            <p>
              Měsíční teplota a obsah tepla na mřížce 1° × 1° od roku 1940 do hloubky 6 000 metrů. Autoři
              označují období přibližně od roku 1957 za spolehlivější. Verze popsaná v roce 2024 používá přes
              17,6 milionu teplotních profilů do září 2023 a odděleně nabízí teplotu i vypočtený obsah tepla.
            </p>
            <p className="article-data-item__links">
              <SourceLink id="DOI_10_12157_iocas_20240117_001">
                Stažení obsahu tepla
              </SourceLink>{" "}
              ·{" "}
              <SourceLink id="DOI_10_5194_essd_16_3517_2024">
                Metoda a vyhodnocení IAPv4
              </SourceLink>
            </p>
            <p>
              Pro kontrolu globálních hodnot je dostupná také <SourceLink id="DATA_IAP_v42_Monthly_OHC_2026">textová
              měsíční tabulka IAPv4.2</SourceLink>, aktualizovaná v lednu 2026. Původní adresa
              ústavu se při kontrole 24. prosince 2026 čtenářům neotevřela, proto nabízíme i shodnou kopii
              v Internet Archive. Tabulka používá jednotku 10²² J a referenční
              období 2006–2015. Graf níže přebírá výpočet ze studie Pan a kol., 2026, s referencí 1981–2010.
              Tabulka je samostatně aktualizovaný soubor a její hodnoty se od grafu liší i po sjednocení reference.
            </p>
          </section>
        </div>

        <h2 id="srovnani">Srovnání výpočtů</h2>
        <p>
          Křivky různých výzkumných skupin často vycházejí ze stejných archivů profilů, ale jinak vybírají data,
          opravují přístroje a doplňují prázdná místa. Boyer a kol. v roce 2016 drželi vstupní měření stejná a
          měnili postupně prostorový výpočet, opravy XBT a referenční pole. Ishii a kol. o rok později posuzovali
          přesnost globálního výpočtu při tehdejším skutečném rozmístění měření. Tak lze rozlišit část rozdílu
          vznikající při zpracování od části dané samotným pokrytím oceánu.{" "}
          <SourceLink id="DOI_10_1175_jcli_d_15_0801_1">Boyer et al., 2016</SourceLink>
          {" "}a <SourceLink id="DOI_10_2151_sola_2017_030">Ishii et al., 2017</SourceLink>
        </p>

        <p>
          Současná práce Pan a kol. porovnává několik výpočtů pro horních 2 000 metrů. Zde uvádíme tři
          z nich. Institut fyziky atmosféry Čínské akademie věd, v grafu označený IAP/CAS, vytváří prostorovou mapu z pozorovaných profilů. Italský
          Institut mořských věd používá oceánskou reanalýzu, tedy spojení měření s numerickým modelem. Služba
          Copernicus Marine počítá obsah tepla přímo z profilů plováků Argo, které v jednotlivých buňkách
          zprůměruje s různou vahou. Všechny tři výsledky ukazují pokračující přírůstek mezi roky 2024 a 2025, jejich
          absolutní hodnoty však nelze položit přes sebe bez sjednocení referenčního stavu a metodiky.{" "}
          <SourceLink id="DOI_10_1007_s00376_026_5876_0">Pan et al., 2026</SourceLink>{" "}
          Spojení oceánského modelu s měřenými profily vysvětluje <Link href="/metody/asimilace-dat-a-reanalyzy/#ocean">oddíl o oceánských reanalýzách</Link>.
        </p>

        <p>
          S ukládáním tepla v oceánu souvisí také radiační bilance celé Země,
          tedy rozdíl mezi přijatou sluneční energií a zářením odcházejícím
          do vesmíru. Jak vzniká její družicový záznam a jakou úlohu v něm
          mají oceánská měření, vysvětluje článek o{' '}
          <Link href="/metody/mereni-radiacnich-toku/#druzicova-bilance">měření radiačních toků</Link>.
          U produktu CERES EBAF slouží odhad ukládání tepla k nastavení
          dlouhodobého průměru bilance, takže tento průměr není nezávislou
          kontrolou oceánských dat.{" "}
          <SourceLink id="DOI_10_1175_JCLI_D_17_0208_1">(Loeb a kol. 2018)</SourceLink>
        </p>

        <h2 id="pozorovani">Pozorování</h2>
        <p className="article-prose__intro">
          Globální výpočty z teplotních profilů ukazují dlouhodobý přírůstek obsahu tepla v horních 2 000
          metrech oceánu. Směr změny se objevuje ve všech současných datových souborech, i když se jejich roční
          hodnoty a uvedené nejistoty liší. Nejnovější úplný rok v tomto článku je 2025.
        </p>

        <p>
          Graf níže ukazuje jediný konkrétní výpočet: IAP/CAS pro vrstvu od hladiny do 2 000 metrů. Sloupce jsou
          roční hodnoty, černá křivka měsíční hodnoty a zelené úsečky 95% intervaly nejistoty ve vybraných letech.
          Nula odpovídá průměru let 1981–2010. Modré sloupce proto znamenají méně a červené více tepla než tento
          průměr. Barva sama neoznačuje příčinu změny.
        </p>

        <p>
          Hodnota 300 ZJ v tomto grafu tedy neznamená, že horní část oceánu obsahuje celkem 300 ZJ. Znamená, že
          vrstva od hladiny do 2 000 metrů obsahuje přibližně o 300 ZJ více tepla než v průměru let 1981–2010.
          Měřítko lze převést také na teplotu. Japonská meteorologická agentura ve svém samostatném globálním
          výpočtu uvádí, že přírůstek 63,9 ZJ za desetiletí odpovídá zvýšení průměrné teploty vrstvy 0–2 000 metrů
          o 0,022 °C za desetiletí. Ve stejném přibližném poměru představuje 300 ZJ průměrné zvýšení teploty této
          celé vrstvy asi o 0,10 °C. Jde o průměr přes světový oceán a všechny zahrnuté hloubky. Změna na
          jednotlivých místech může být větší, menší nebo může mít opačné znaménko.{" "}
          <SourceLink id="WEB_data_jma_go_jp_Japan_Meteorological_Agency_Global_ocean_heat_co_b8363b79">
            Japan Meteorological Agency
          </SourceLink>
        </p>

        <figure className="article-figure article-figure--scroll-mobile">
          <div
            className="article-figure__scroll"
            tabIndex={0}
            aria-label="Časový graf obsahu tepla, na úzké obrazovce vodorovně posuvný"
          >
            <Image
              className="article-figure__media"
              src="/media/ocean-heat/pan-2026-ohc-upper-2000m.png"
              alt="Roční a měsíční změna obsahu tepla v horních dvou tisících metrech oceánu podle IAP/CAS od roku 1958 do roku 2025."
              width={835}
              height={430}
              unoptimized
            />
          </div>
          <div className="article-figure__key" aria-label="Vysvětlení grafu">
            <p>
              <strong>OHC anomaly:</strong> změna obsahu tepla vůči průměru 1981–2010.
            </p>
            <p>
              <strong>ZJ:</strong> zettajoule, 10<sup>21</sup> joulů.
            </p>
            <p>
              <strong>IAP/CAS:</strong> Institute of Atmospheric Physics, Chinese Academy of Sciences.
            </p>
            <p>
              <strong>Zelené úsečky:</strong> autory uvedený 95% interval nejistoty.
            </p>
          </div>
          <figcaption>
            Globální změna obsahu tepla v horních 2 000 metrech oceánu, 1958–2025. Výřez z obr. 1a. Popisky v
            původním grafu zůstaly anglicky. Zdroj: Pan et al., 2026. Ořez je úpravou podle licence{" "}
            <SourceLink id="WEB_Creative_Commons_Deed_Attribution_4_0_International_Creative_Comm_f3dd853d">CC BY 4.0</SourceLink>.{" "}
            <SourceLink id="DOI_10_1007_s00376_026_5876_0">
              Původní článek a celý obrázek
            </SourceLink>
          </figcaption>
        </figure>

        <p>
          Pro číselné porovnání let 1958 a 2025 použijeme veřejnou měsíční tabulku IAPv4.2 z ledna 2026. Za každý
          rok zprůměrujeme dvanáct hodnot sloupce pro 0–2 000 metrů. Tabulka používá jednotku 10²² J, takže pro
          převod na zettajouly výsledek násobíme deseti. Vůči jejímu průměru let 2006–2015 vychází rok 1958 na
          −254,8 ZJ a rok 2025 na +188,9 ZJ. Jejich rozdíl je přibližně 443,7 ZJ, zaokrouhleně 444 ZJ. Při stejném
          orientačním převodu to odpovídá zvýšení průměrné teploty vrstvy 0–2 000 metrů asi o 0,15 °C. Změna
          referenčního období by obě hodnoty posunula stejně, jejich rozdíl by zůstal zachován.{" "}
          <SourceLink id="DATA_IAP_v42_Monthly_OHC_2026">IAPv4.2, původní číselná tabulka</SourceLink>
        </p>

        <p>
          Rok 2025 je v tomto výpočtu nejvyšším rokem od začátku zobrazeného období. IAP/CAS uvádí proti roku 2024
          přírůstek přibližně 23 ± 8 ZJ v horních 2 000 metrech, což ve stejném měřítku představuje asi 0,008 °C
          průměrovaných přes celou vrstvu. Výsledky italské reanalýzy a služby Copernicus Marine rovněž ukazují,
          že se obsah tepla mezi roky 2024 a 2025 dále zvětšil. Tento údaj popisuje meziroční rozdíl konkrétních
          produktů, nikoli přímo změřené množství jediným přístrojem.{" "}
          <SourceLink id="DOI_10_1007_s00376_026_5876_0">Pan et al., 2026</SourceLink>
        </p>

        <p>
          Delší výpočet IAPv4 dovoluje oddělit dvě hloubkové vrstvy. Pro roky 1955–2023 autoři uvádějí průměrný
          přírůstek 4,4 ± 0,2 ZJ za rok v horních 700 metrech a 2,0 ± 0,1 ZJ za rok mezi 700 a 2 000 metry. Součet
          pro 0–2 000 metrů je 6,4 ± 0,3 ZJ za rok. Uvedené intervaly mají v této práci 90% hladinu spolehlivosti.
          Výsledek tedy není omezen pouze na vodu těsně pod hladinou. Zároveň stále popisuje horní 2 000 metrů,
          nikoli celý oceán až ke dnu.{" "}
          <SourceLink id="DOI_10_5194_essd_16_3517_2024">Cheng et al., 2024</SourceLink>
        </p>

        <p>
          Globální součet zachycuje celkový výsledek, zatímco jednotlivé oblasti se mění různým směrem a rychlostí.
          Následující mapa zobrazuje vývoj vrstvy 0–2 000 metrů v letech 1993–2024. Oranžová místa měla kladný
          trend, modrá záporný a šedé oblasti změnu, která v tomto výpočtu nebyla statisticky významná. Jednotkou
          je watt na metr čtvereční, tedy průměrná rychlost změny za celé zobrazené období.
        </p>

        <figure className="article-figure">
          <Image
            className="article-figure__media"
            src="/media/ocean-heat/noaa-ohc-trend-1993-2024.png"
            alt="Mapa trendu obsahu tepla v oceánu od hladiny do dvou tisíc metrů v letech 1993 až 2024, s kladnými hodnotami oranžově a zápornými modře."
            width={1400}
            height={1200}
            unoptimized
          />
          <figcaption>
            Změna obsahu tepla ve vrstvě 0–2 000 metrů, 1993–2024. Oranžová označuje kladný a modrá záporný trend.
            Šedé oblasti nemají v tomto výpočtu statisticky významnou změnu. Vizualizace: NOAA Climate.gov. Data:
            Pacific Marine Environmental Laboratory (PMEL) / John Lyman. Nezměněný materiál NOAA, veřejná doména.{" "}
            <SourceLink id="WEB_content_drupal_climate_gov_Climate_Change_Ocean_Heat_Content_a227e082">
              Původní mapa a popis
            </SourceLink>
          </figcaption>
        </figure>

        <p>
          Na mapě jsou vedle rozsáhlých oblastí s přírůstkem také oblasti s poklesem. Globální hodnota může růst,
          pokud kladné změny po sečtení převáží záporné. Tento prostorový obraz je samostatnou částí pozorování:
          jedna globální křivka zachycuje celkový součet, mapa ukazuje, kde se tento součet skládá.
        </p>

        <p>
          Voda pod 2 000 metry se sleduje jinou a řidší sítí. Hlavním zdrojem jsou opakované lodní profily až ke
          dnu a novější plováky Deep Argo. Johnson a Purkey spojili obě měření a počítali trendy z místních záznamů,
          jejichž délka se liší. Průměrné počáteční roky se podle hloubky pohybují mezi 1986 a 1989, koncové mezi
          2015 a 2017. Z těchto trendů vypočetli globální přírůstek 21,6 ± 6,5 terawattu ve vrstvě
          2 000–4 000 metrů a 12,9 ± 1,8 terawattu mezi 4 000 a 6 000 metry. Terawatt zde vyjadřuje průměrnou
          rychlost přibývání tepla, nikoli jeho celkové množství. Mapy současně obsahují oblasti s ochlazením.
          Kladný je součet přes celý oceán. Tento výsledek je veden odděleně, protože má jiné období, pokrytí i
          nejistotu než výpočty horních 2 000 metrů.{" "}
          <SourceLink id="DOI_10_1029_2024gl111229">
            Johnson &amp; Purkey, 2024
          </SourceLink>
        </p>

        <h3 id="enso-pacifik">El Niño a La Niña: povrch a voda pod ním</h3>
        <p>Teplota povrchu rovníkového Pacifiku střídá výrazné teplé a chladné výkyvy. Jejich průběh lze sledovat indexem ONI. Ten je tříměsíčním průměrem teplotní odchylky v oblasti Niño3.4, mezi 5° jižní a 5° severní šířky a 170° až 120° západní délky. Níže používáme verzi ERSSTv6 a odchylky od obvyklé teploty stejné části roku. Referenční třicetiletá období NOAA aktualizuje po pěti letech. Tabulka začíná rokem 1950, náš graf vybírá roky 1996–1999. <SourceLink id="WEB_NOAA_ONI_ERSSTV6">(NOAA, ONI)</SourceLink></p>
        <p>ONI zachycuje povrchovou část výkyvu. O vodě pod hladinou vypovídají teplotní profily. Pozorovací soustava budovaná během programu TOGA v letech 1985–1994 umožnila událost 1997–1998 sledovat společně nad vodou i pod ní. Bóje TAO zaznamenávaly vítr, povrchovou teplotu a teploty v různých hloubkách. V publikovaných řezech se porovnávají pětidenní průměry z rovníkového pásu. <SourceLink id="DOI_10_1126_science_283_5404_950">(McPhaden 1999, obrázky 1 a 2)</SourceLink></p>
        <figure className="article-figure">
          <div className={ensoStyles.figureScroll} tabIndex={0} role="region" aria-label="Graf teplotních výkyvů Pacifiku, posuvný do stran">
            <a href="/media/enso-mechanismus/oni-1996-1999.svg" aria-label="Otevřít graf ONI v plné velikosti"><Image className="article-figure__media" src="/media/enso-mechanismus/oni-1996-1999.svg" width={1200} height={540} alt="Index ONI v letech 1996–1999. Teplý vrchol dosahuje +2,4 °C za listopad 1997 až leden 1998, o rok později odchylka činí −1,5 °C." unoptimized /></a>
          </div>
          <figcaption>Vodorovná osa udává prostřední měsíc tříměsíčního průměru, svislá teplotní odchylku v °C. Oranžová plocha je nad referenčním průměrem, modrá pod ním. Výřez zachycuje jednu silnou událost a následné ochlazení, nikoli dlouhodobý trend. Zdrojová tabulka neuvádí interval spolehlivosti jednotlivých hodnot. <SourceLink id="WEB_NOAA_ONI_ERSSTV6">NOAA CPC, ERSSTv6</SourceLink>, výřez stažený 13. listopadu 2026. <a href="/media/enso-mechanismus/oni-1996-1999.csv">Číselná data</a>, <a href="/media/enso-mechanismus/oni-provenance.json">původ a zpracování</a>, <a href="/media/enso-mechanismus/graf.py">reprodukční skript</a>. Vlastní graf, CC BY 4.0.</figcaption>
        </figure>
        <p>Za listopad 1997 až leden 1998 činí v této verzi ONI +2,4 °C. Za listopad 1998 až leden 1999 už −1,5 °C. Hodnoty vyjadřují odchylku od sezonního základu, nikoli rozdíl dvou absolutních teplot. NOAA dnes pro operativní sledování ENSO používá relativní index RONI. Zde zůstáváme u výslovně označené historické řady ONI. <SourceLink id="WEB_NOAA_ONI_ERSSTV6">(NOAA, datová tabulka a dokumentace)</SourceLink></p>
        <p>Meinen a McPhaden z teplotních profilů odvodili také objem vody nad 20 °C v pásu 5° S–5° N, 120° E–80° W. Během události 1997–1998 se tento objem zmenšil téměř o čtvrtinu. Jde o objem v části Pacifiku, ne o úbytek tepla z celého oceánu. Studie používá rozbor BMRC, který není totožný s dnešní řadou GODAS. <SourceLink id="DOI_10_1175_MEINEN_MCPHADEN_2000">(Meinen a McPhaden 2000, obrázek 4)</SourceLink></p>
        <p>Dnešní veřejné odhady zásoby teplé vody spojují teplotní profily bójí, plováků Argo a dalších měření s oceánským modelem GODAS. Poskytovatel zpřístupňuje měsíční objemy, jejich odchylky i dokumentaci a odkazuje na historický archiv BMRC. Význam tohoto spojení měření s modelem vysvětluje metoda <Link href="/metody/asimilace-dat-a-reanalyzy/#ocean">asimilace dat a reanalýzy</Link>. <SourceLink id="WEB_NOAA_PACIFIC_WWV">(NOAA, WWV)</SourceLink></p>

        <h3 id="jizni-ocean">Pomalý ohřev hladiny a příjem tepla v Jižním oceánu</h3>
        <p>Armour a kolegové porovnali povrchové teploty z dat NOAA ERSST v3b za roky 1950–2012. Jižně od 50° jižní šířky vyšel trend 0,02 °C za deset let, mezi 40° a 50° jižní šířky 0,11 °C a pro celý světový oceán 0,08 °C. Jde o rychlost změny průměrné teploty hladiny, nikoli o teplotu vody ani o obsah tepla celého sloupce. Graf přebírá zaokrouhlené hodnoty z textu studie. <SourceLink id="DOI_10_1038_ngeo2731">(Armour a kol. 2016, úvod a metody)</SourceLink></p>
        <figure className={`article-figure ${oceanTransportStyles.explanatoryFigure}`}>
          <div className={oceanTransportStyles.figureScroll} tabIndex={0} role="region" aria-label="Graf povrchových trendů, na úzké obrazovce posuvný do stran">
            <a href="/media/pohlcovani-a-presun-tepla-oceanem/povrchove-trendy.png" aria-label="Otevřít graf povrchových trendů v plné velikosti"><Image className="article-figure__media" src="/media/pohlcovani-a-presun-tepla-oceanem/povrchove-trendy.png" width={1440} height={780} alt="Za roky 1950–2012 činil povrchový trend jižně od 50° jižní šířky 0,02 stupně za deset let, v pásu 40–50° 0,11 stupně a v celém oceánu 0,08 stupně." unoptimized /></a>
          </div>
          <figcaption>Délka sloupců udává trend povrchové teploty v °C za deset let. Šedý sloupec je celosvětové porovnání. Studie u těchto tří zaokrouhlených údajů neuvádí jednotlivé intervaly nejistoty, proto je nedokreslujeme. Vlastní graf, CC BY 4.0. <SourceLink id="DOI_10_1038_ngeo2731">Zdroj hodnot</SourceLink>, <a href="/media/pohlcovani-a-presun-tepla-oceanem/armour2016-sst.csv">CSV</a> a <SourceLink id="MEDIA_OCEAN_HEAT_TRANSPORT_2026">postup zpracování</SourceLink>.</figcaption>
        </figure>
        <p>Pro období 1982–2012 autoři přidali podpovrchové teploty EN4 a Ishii a vyhodnocení toků přes hladinu OAFlux. Největší ohřev vodního sloupce ležel v pásu kolem 40–50° jižní šířky. V rychleji se ohřívajících severnějších oblastech přitom změna povrchového toku směřovala k větším ztrátám energie. V jižnějších oblastech s pomalým ohřevem či ochlazením naopak příjem přes hladinu rostl. Mapy změny povrchového toku a ukládání tepla se tedy nepřekrývaly. <SourceLink id="DOI_10_1038_ngeo2731">(Armour a kol. 2016, obrázek 1)</SourceLink></p>
        <p>OAFlux kombinuje meteorologické údaje s výpočtem výměny tepla a radiačními produkty, nejde o přímé měření toku v každém bodě mapy. V tomto porovnání chyběly hodnoty pod mořským ledem. Podpovrchové rekonstrukce se shodovaly v hlavním rozložení změn, jejich přesná velikost závisela také na řidším pokrytí starších měření. Uvedené historické trendy nepřenášíme automaticky na každé pozdější období. <SourceLink id="DOI_10_1038_ngeo2731">(Armour a kol. 2016, metody)</SourceLink></p>
        <p>Polohu hluboce promíchané vrstvy určovali Sallée a kolegové z lodních profilů a Argo podle změn hustoty vody. Nejhlubší zimní vrstvy ležely při severním okraji proudu obtékajícího Antarktidu. V některých oblastech přesáhl rozdíl mezi zimní a letní hloubkou 400 metrů. To umožňuje porovnat místo hlubokého promíchávání s místem pomalého a rychlého oteplování. <SourceLink id="DOI_10_1002_jgrc_20157">(Sallée a kol. 2013, oddíly 2–3)</SourceLink></p>

        <h3 id="hloubkovy-obraz">Jak se liší rozložení ohřevu</h3>
        <p>
          Rozdíly mezi oceány zachycoval už rozbor Barnetta a kolegů z roku 2005.
          Z měření teplotních profilů zpracovali změny od roku 1960 pro jednotlivé
          hloubky a oceánské oblasti. Jejich rozložení porovnali s prostorovým
          vzorem z klimatického modelu a určili sílu jeho projevu v měřeních.
          V Atlantiku zasahoval takto zjištěný ohřev do 700 metrů
          a hlouběji. V severním Pacifiku se soustředil převážně do horních
          100 metrů, pod nimi se objevovala také ochlazující se vrstva.
          Obrázek 1 původní práce ukazuje sílu tohoto projevu podle hloubky,
          zprůměrovanou za čtyři desetiletí.
          Jejich použití při rozlišování příčin popisuje{' '}
          <Link href="/mechanismy/energeticka-bilance-zeme/#prirozena-hypoteza">test přirozeného kolísání a lidských vlivů</Link>.{' '}
          <SourceLink id="DOI_10_1126_science_1112418">(Barnett a kol. 2005)</SourceLink>
        </p>

        <h3 id="souvislost-s-bilanci">Kolik energie přibylo v celé Zemi</h3>
        <p>
          Oceánský přírůstek lze porovnat se součtem energie ve všech hlavních
          částech klimatického systému. Von Schuckmannová a kolegové spojili
          výpočty pro oceán, pevninu, atmosféru a energii spotřebovanou na tání
          ledu. Pro roky 1971–2020 získali přírůstek 381 ± 61 zettajoulů,
          s přibližně 95% intervalem spolehlivosti. Asi 89 % připadlo na oceán,
          6 % na pevninu, 4 % na tání ledu a 1 % na atmosféru.
          V přepočtu na plochu celé Země a dobu sledování činí průměrný
          přírůstek 0,48 ± 0,10 W/m². Watt vyjadřuje jeden joule za sekundu,
          tato hodnota tedy říká, jak rychle energie přibývala na metr
          čtvereční celé planety.{' '}
          <SourceLink id="DOI_10_5194_essd_15_1675_2023">(von Schuckmannová a kol. 2023, oddíl 6)</SourceLink>{' '}
          <SourceLink id="DATA_GCOS_EHI_1960_2020">Veřejný popis dat inventury</SourceLink>, stažení vyžaduje registraci.
        </p>

        <h3 id="porovnani-se-zarenim">Porovnání oceánského ohřevu a záření</h3>
        <p>
          Družicové přístroje CERES sledují záření, které Země odráží
          a vyzařuje do vesmíru. Po odečtení od dopadajícího slunečního
          záření získáme čistý příjem energie. Loeb a kolegové porovnali
          jeho časové změny s rychlostí ukládání tepla v horních
          2 000 metrech oceánu. Od poloviny roku 2005 do poloviny roku 2019
          rostl družicový čistý příjem o 0,50 ± 0,47 W/m² za deset let
          a oceánský tok o 0,43 ± 0,40 W/m² za deset let.
          Oba toky jsou vztažené k ploše celé Země a obě rozmezí představují
          90% intervaly spolehlivosti. Zachycují slučitelné zrychlování
          přírůstku energie.{' '}
          <SourceLink id="DOI_10_1029_2021GL093047">(Loeb a kol. 2021, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Nezávisle se zde porovnávají časové změny. Průměrná úroveň
          družicového produktu CERES EBAF je nastavena podle inventury
          energie, a není proto dalším nezávislým odhadem jejího přírůstku.
          Kolísání a trend družicového záznamu se však oceánskému průběhu
          nepřizpůsobují.{' '}
          <SourceLink id="DOI_10_1175_JCLI_D_17_0208_1">(Loeb a kol. 2018)</SourceLink>{' '}
          <SourceLink id="DOI_10_1029_2021GL093047">(Loeb a kol. 2021)</SourceLink>
        </p>
        <p>
          Družice umožňují odlišit také dopadající a pohlcené sluneční
          záření. V delším období od září 2002 do března 2020 dopadající
          sluneční záření mírně ubývalo, s trendem −0,053 W/m²
          za deset let. Pohlcený sluneční tok naopak rostl
          o 0,65 ± 0,17 W/m² za deset let, s 90% intervalem spolehlivosti.
          V součtu tedy ubývalo záření odraženého zpět do vesmíru.
          Současně rostlo odcházející tepelné záření, ale pomaleji než
          pohlcená sluneční energie. Čistý příjem energie proto rostl.{' '}
          <SourceLink id="DOI_10_1029_2021GL093047">(Loeb a kol. 2021, oddíl 3.2)</SourceLink>{' '}
          <SourceLink id="DATA_CERES_PRP_2021">Data k rozboru radiačních změn</SourceLink>, soubor má asi 6,5 GB.
        </p>

        <p>
          Pro celé roky 2001–2020 vyhodnotili družicový záznam také
          Raghuraman a kolegové. Trend čistého příjmu činil
          +0,38 ± 0,24 W/m² za deset let. Uvedený 95% interval
          spolehlivosti zahrnuje nejistotu měření i odhadu trendu
          z kolísavého průběhu. Hodnota popisuje zrychlování přísunu
          energie, nikoli jeho průměrnou velikost. Jde o jiné období
          a vymezení nejistoty než v porovnání s oceánem za roky
          2005–2019 výše.{' '}
          <SourceLink id="DOI_10_1038_s41467_021_24544_4">(Raghuraman a kol. 2021, obr. 1 a 4)</SourceLink>
        </p>

        <div className="article-observation-summary">
          <p className="eyebrow">Shrnutí pozorování</p>
          <p>
            Globální obsah tepla v oceánu dlouhodobě roste od hladiny do hloubky 2 000 metrů. Mezi roky 1958 a 2025
            se podle veřejné tabulky IAPv4.2 v této vrstvě zvýšil přibližně o 444 zettajoulů, což odpovídá zvýšení její průměrné teploty asi o
            0,15 °C. Přírůstek probíhal v horních 700 metrech i mezi 700 a 2 000 metry. V letech 1955–2023 připadalo
            v průměru 4,4 zettajoulu ročně na horní a 2,0 zettajoulu ročně na hlubší z těchto vrstev. Rok 2025 dosáhl
            nejvyšší hodnoty celého záznamu a proti roku 2024 přibylo přibližně 23 zettajoulů. Jednotlivé části oceánu
            se mění různými směry a rychlostmi, ale jejich globální součet roste. Kladná celková změna pokračuje také
            pod hloubkou 2 000 metrů. V rozboru místních záznamů s průměrnými počátky v letech 1986–1989 a konci
            v letech 2015–2017 činil součet pro vrstvy 2–6 kilometrů přibližně 34,5 terawattu. V Jižním oceánu se v rozboru let 1982–2012 prostorově lišilo zesilování příjmu přes hladinu a ukládání tepla do vody.
          </p>
        </div>

        <aside className="article-related-mechanism" aria-label="Navazující vysvětlení">
          <p className="eyebrow">Navazující vysvětlení</p>
          <p>Proč se rovníkový Pacifik střídavě otepluje a ochlazuje a proč záleží na vodě pod hladinou, vysvětluje mechanismus <Link href="/mechanismy/vnitrni-promenlivost-atmosfery-a-oceanu/">El Niño a La Niña</Link>.</p>
          <p>Jak přibývání tepla v oceánu souvisí s rozdílem mezi přijatým a odevzdaným zářením Země, vysvětluje článek <Link href="/mechanismy/energeticka-bilance-zeme/#porovnani">Proč v klimatickém systému přibývá energie</Link>.</p>
          <p>Kolik tepla může oceán pohltit při různých emisích, počítá projekce <Link href="/projekce/ohrev-svetoveho-oceanu/">Kolik dalšího tepla může oceán pohltit do roku 2100?</Link> Budoucnost rovníkového Pacifiku rozebírá projekce <Link href="/projekce/pacificke-pasaty/">Jak se může změnit El Niño a proudění nad rovníkovým Pacifikem?</Link></p>
          <p>Na měření teploty moře navazují také projekce <Link href="/projekce/atlanticka-cirkulace/">Jak může zeslábnout proudění, které v Atlantiku přenáší teplo na sever?</Link> a <Link href="/projekce/nejsilnejsi-tropicke-cyklony/">Jaká část tropických cyklon dosáhne v teplejším světě nejvyšších kategorií?</Link></p>
          <p>Co mořské teplo působí korálům, sleduje článek <Link href="/dusledky/beleni-a-obnova-koralu/">Bělení a obnova korálových útesů</Link>.</p>
        </aside>

        <aside className="article-related-mechanism" aria-label="Vysvětlení prostorového rozložení tepla">
          <p className="eyebrow">Navazující vysvětlení</p>
          <p>Rozdíl mezi místem příjmu a ukládání tepla rozebírá mechanismus <Link href="/mechanismy/pohlcovani-a-presun-tepla-oceanem/">Proč se teplo v Jižním oceánu ukládá jinde, než přichází?</Link> Porovnává místní promíchávání s přenosem energie prouděním.</p>
        </aside>

        <h2>Prameny, data a licence</h2>
        <p>Rovníkový Pacifik dokládají <SourceLink id="DOI_10_1126_science_283_5404_950">McPhaden 1999</SourceLink>, <SourceLink id="DOI_10_1175_MEINEN_MCPHADEN_2000">Meinen a McPhaden 2000</SourceLink>, <SourceLink id="WEB_NOAA_ONI_ERSSTV6">NOAA ONI</SourceLink> a <SourceLink id="WEB_NOAA_PACIFIC_WWV">NOAA WWV</SourceLink>. <SourceLink id="MEDIA_ENSO_MECHANISM_2026">Podklady grafu a licence</SourceLink>.</p>
        <p>Regionální rozbor doplňují <SourceLink id="DOI_10_1038_ngeo2731">Armour a kol. 2016</SourceLink> a <SourceLink id="DOI_10_1002_jgrc_20157">Sallée a kol. 2013</SourceLink>. Vstupní údaje zpřístupňují <SourceLink id="DATA_NOAA_ERSST_V3B">NOAA ERSST v3b</SourceLink>, <SourceLink id="DATA_METOFFICE_EN4">Met Office EN4</SourceLink> a <SourceLink id="DATA_WHOI_OAFLUX">WHOI OAFlux</SourceLink>.</p>
        <p>
          K odborným pracím uvádíme veřejný plný text bez předplatného. Pokud má práce DOI, odkazujeme i na něj. Datové portály vedou
          k původnímu poskytovateli. U IAP lze pro kontrolu globálních hodnot použít přímo textovou tabulku,
          zatímco úplné mřížkové soubory mají objem několika gigabajtů. Záznamy zdrojů tohoto článku nepoužívají
          kopie na Google Drivu.
        </p>
        <div className="article-source-groups">
          <section>
            <h3>Historické a primární práce</h3>
            <ul>
              <li><SourceLink id="DOI_10_1126_science_1112418">Barnett a kol. 2005</SourceLink>: rozložení změn teploty podle hloubky a oceánské oblasti od roku 1960, obr. 1.</li>
              <li>
                <SourceLink id="WEB_escholarship_org_Report_on_the_Deep_Sea_Temperature_Observations_8c66444c">
                  Report on the Deep-Sea Temperature Observations of Ocean-Water
                </SourceLink>
                , pozorování expedice HMS Challenger z let 1873–1876.
              </li>
              <li>
                Spilhaus, A. F. (1938):{" "}
                <SourceLink id="WEB_elischolar_library_yale_edu_A_bathythermograph_d06b1b5c">
                  A bathythermograph
                </SourceLink>
                .
              </li>
              <li>
                Domingues, C. M. et al. (2008):{" "}
                <SourceLink id="DOI_10_1038_nature07080">
                  Improved estimates of upper-ocean warming and multi-decadal sea-level rise
                </SourceLink>
                .
              </li>
              <li>
                Gouretski, V. V. &amp; Koltermann, K. P. (2007):{" "}
                <SourceLink id="DOI_10_1029_2006gl027834">
                  How much is the ocean really warming?
                </SourceLink>
                .
              </li>
              <li>
                Levitus, S. et al. (2012):{" "}
                <SourceLink id="DOI_10_1029_2012gl051106">
                  World ocean heat content and thermosteric sea level change (0–2000 m), 1955–2010
                </SourceLink>
                .
              </li>
              <li>
                Cheng, L. et al. (2017):{" "}
                <SourceLink id="DOI_10_1126_sciadv_1601545">
                  Improved estimates of ocean heat content from 1960 to 2015
                </SourceLink>
                .
              </li>
              <li>
                Johnson, G. C. &amp; Purkey, S. G. (2024):{" "}
                <SourceLink id="DOI_10_1029_2024gl111229">
                  Refined estimates of global ocean deep and abyssal decadal warming trends
                </SourceLink>
                .
              </li>
              <li>
                Garcia, H. E. et al. (2026):{" "}
                <SourceLink id="DOI_10_1038_s41597_026_06957_2">
                  World Ocean Database 2023: A Foundational Data Resource for and by the Global Ocean and Coastal Communities
                </SourceLink>
                .
              </li>
              <li>
                Pan, Y. et al. (2026):{" "}
                <SourceLink id="DOI_10_1007_s00376_026_5876_0">
                  Ocean Heat Content Sets Another Record in 2025
                </SourceLink>
                .
              </li>
              <li><SourceLink id="DOI_10_5194_essd_15_1675_2023">Von Schuckmannová a kol. 2023</SourceLink>: inventura energie Země a <SourceLink id="DATA_GCOS_EHI_1960_2020">popis jejích dat</SourceLink>, stažení po registraci.</li>
              <li><SourceLink id="DOI_10_1038_s41467_021_24544_4">Raghuraman a kol. 2021</SourceLink>: družicové trendy v letech 2001–2020. Oddíly Data availability a Code availability odkazují na veřejné podklady a výpočetní kód.</li>
              <li><SourceLink id="DOI_10_1029_2021GL093047">Loeb a kol. 2021</SourceLink>: porovnání oceánu a družic, <SourceLink id="DATA_CERES_PRP_2021">data k rozboru radiačních změn</SourceLink>.</li>
              <li><SourceLink id="DOI_10_1175_JCLI_D_17_0208_1">Loeb a kol. 2018</SourceLink>: dokumentace a kalibrace produktu CERES EBAF.</li>
            </ul>
          </section>

          <section>
            <h3>Metodické práce</h3>
            <ul>
              <li>
                Roemmich, D. et al. (2009):{" "}
                <SourceLink id="DOI_10_5670_oceanog_2009_36">
                  The Argo Program: Observing the Global Ocean with Profiling Floats
                </SourceLink>
                .
              </li>
              <li>
                Cheng, L. et al. (2016):{" "}
                <SourceLink id="DOI_10_1175_bams_d_15_00031_1">
                  XBT Science: Assessment of Instrumental Biases and Errors
                </SourceLink>
                .
              </li>
              <li>
                Boyer, T. P. et al. (2016):{" "}
                <SourceLink id="DOI_10_1175_jcli_d_15_0801_1">
                  Sensitivity of Global Upper-Ocean Heat Content Estimates to Mapping Methods, XBT Bias
                  Corrections, and Baseline Climatologies
                </SourceLink>
                .
              </li>
              <li>
                Ishii, M. et al. (2017):{" "}
                <SourceLink id="DOI_10_2151_sola_2017_030">
                  Accuracy of Global Upper Ocean Heat Content Estimation Expected from Present Observational Data
                  Sets
                </SourceLink>
                .
              </li>
              <li>
                Cheng, L. et al. (2024):{" "}
                <SourceLink id="DOI_10_5194_essd_16_3517_2024">
                  IAPv4 ocean temperature and ocean heat content gridded dataset
                </SourceLink>
                .
              </li>
            </ul>
          </section>

          <section>
            <h3>Data ke stažení</h3>
            <ul>
              <li>
                <SourceLink id="WEB_NOAA_World_Ocean_Database_3d4b1d70">
                  World Ocean Database 2023
                </SourceLink>
                : jednotlivé profily a metadata.
              </li>
              <li>
                <SourceLink id="WEB_International_Argo_Program_Data_from_GDACs_b2737bdf">
                  Globální datová centra Argo
                </SourceLink>
                : rychlé i odborně zkontrolované profily.
              </li>
              <li>
                <SourceLink id="WEB_NOAA_Global_Ocean_Heat_Content_CDR_f355b1a3">
                  Globální obsah tepla podle NOAA
                </SourceLink>
                : hotové globální a oblastní hodnoty od roku 1955.
              </li>
              <li>
                <SourceLink id="WEB_data_jma_go_jp_Japan_Meteorological_Agency_Global_ocean_heat_co_b8363b79">
                  Globální obsah tepla a průměrná teplota podle JMA
                </SourceLink>
                : aktuální hodnoty pro vrstvu 0–2 000 metrů a textový soubor ke stažení.
              </li>
              <li>
                <SourceLink id="DOI_10_12157_iocas_20240117_001">IAPv4 OHC</SourceLink>: měsíční
                mřížková data po hloubkových vrstvách.
              </li>
              <li>
                <SourceLink id="DATA_IAP_v42_Monthly_OHC_2026">IAPv4.2, tabulka z ledna 2026</SourceLink>: měsíční
                globální součty, veřejná kopie v Internet Archive.
              </li>
              <li>
                <SourceLink id="DOI_10_57760_sciencedb_35026">
                  Data použitá pro vyhodnocení roku 2025
                </SourceLink>
                .
              </li>
            </ul>
          </section>

          <section>
            <h3>Obrázky a práva k použití</h3>
            <ul>
              <li>
                Fotografie plováku: Tomas Szumski / Marine Institute / Argo Program.{" "}
                <SourceLink id="WEB_International_Argo_Program_Photos_13d900af">
                  Argo dovoluje použití na webech při uvedení kreditu
                </SourceLink>
                .
              </li>
              <li>
                Graf 1958–2025: Pan et al. (2026), výřez z obr. 1a,{" "}
                <SourceLink id="WEB_Creative_Commons_Deed_Attribution_4_0_International_Creative_Comm_f3dd853d">CC BY 4.0</SourceLink>.
              </li>
              <li>
                Mapa 1993–2024: NOAA Climate.gov / PMEL, nezměněný materiál NOAA ve veřejné doméně.{" "}
                <SourceLink id="WEB_NOAA_NOAA_s_National_Ocean_Service_About_Us_4ba21b52">
                  Podmínky NOAA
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
