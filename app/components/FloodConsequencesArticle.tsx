import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { SourceLink } from "./SourceLink";

const mapMedia = "/media/dusledky/povoden-v-krnove";
const media = "/media/dusledky/povodne";

const own = "DATA_Dusledky_Povodne_2026";
const chmuFinal = "DOC_CHMU_Povoden_Zari_2024_Zaver";
const chmuEarly = "DOC_CHMU_Povoden_Zari_2024_Predbezna";
const chmuHydro = "DATA_CHMU_Hydrologie_Historicka";
const chmuRain = "DATA_CHMU_Denni_Srazky";
const sercl = "DOI_10_59984_mz_2025_06_02";
const mv = "DOC_MV_Povodne_2024_Vyhodnoceni";
const mmr = "DOC_MMR_Strategie_Obnovy_2024";
const seventh = "WEB_CNN_Prima_Sedma_Obet_2025";
const krnovHouses = "DOC_Krnov_Mestske_Domy_2024";
const csu = "DATA_CSU_Povodne_Krnov_2024";
const extent = "DATA_VUV_Rozliv_Povodne_2024";
const puncochar = "DOC_Puncochar_2015_Prevence_Povodni";
const parliament = "DOC_PSP_Povodne_1997";
const vuv2013 = "DOC_VUV_Povodne_2013_Ekonomicke_Dopady";
const eurostat = "DATA_Eurostat_HICP_HDP_Povodne";
const petrucci = "DOI_10_3390_w11081682";
const petrucciReview = "DOI_10_5194_nhess_22_71_2022";
const brazdil2022 = "DOI_10_3390_atmos13050688";
const brazdil2021 = "DOI_10_5194_nhess_21_1355_2021";
const rhein = "DOI_10_5194_nhess_25_581_2025";
const warning = "DOI_10_5194_nhess_23_973_2023";
const waite = "DOI_10_1186_s12889_016_4000_2";
const golitaleb = "DOI_10_3389_fpsyt_2022_890671";
const yang = "DOI_10_1136_bmj_2023_075081";
const jongman2015 = "DOI_10_1073_pnas_1414439112";
const jongman2012 = "DOI_10_5194_nhess_12_3733_2012";
const thieken2005 = "DOI_10_1029_2005WR004177";
const chinh = "DOI_10_3390_w8010006";
const hudson = "DOI_10_5194_nhess_14_1731_2014";
const kreibich2005 = "DOI_10_5194_nhess_5_117_2005";
const pairs2017 = "DOI_10_1002_2017EF000606";
const pairs2022 = "DOI_10_1038_s41586_022_04917_5";
const podri = "WEB_Povodi_Odry_Nadrze_2024";
const hanze = "DOI_10_5194_essd_16_5145_2024";
const paprotny2018 = "DOI_10_1038_s41467_018_04253_1";
const paprotny2025 = "DOI_10_1126_sciadv_adt7068";
const barredo = "DOI_10_5194_nhess_9_97_2009";
const gerl = "DOI_10_1371_journal_pone_0159791";
const merz = "DOI_10_5194_nhess_10_1697_2010";
const miersch = "DOI_10_1126_sciadv_aef7703";
const athanase = "DOI_10_1038_s43247_024_01847_0";
const tradowsky = "DOI_10_1007_s10584_023_03502_7";
const smiley = "DOI_10_1038_s41467_022_31056_2";
const dottori = "DOI_10_1038_s41558_022_01540_0";
const valencia = "DOI_10_1016_j_remle_2025_500459";

const czechFloods = [
  ["Červenec 1997", "60", "62,6", "150", "3,2"],
  ["Srpen 2002", "16", "75,1", "146", "2,8"],
  ["Jaro 2006", "9", "6,2", "11", "0,2"],
  ["Léto 2009", "15", "8,5", "14", "0,2"],
  ["Květen až srpen 2010", "8", "15,2", "25", "0,4"],
  ["Červen 2013", "15", "15,4", "24", "0,4"],
  ["Září 2024", "7", "68,1", "68", "0,8"],
];

const regions2002and2013 = [
  ["Praha", "34,2", "3,8"],
  ["Jihočeský kraj", "20,0", "2,0"],
  ["Středočeský kraj", "18,1", "4,1"],
  ["Ústecký kraj", "14,9", "3,5"],
  ["Celé Česko", "92,9", "15,4"],
];

const floodDefinitions = [
  ["Česko, 1997–2024", "Sedm velkých povodní podle úředního přehledu", "Škody v cenách roku 2024", "Září 2024 proti červenci 1997", "68 proti 150 mld. Kč (140 až 177 podle cenového indexu)", own, "vlastní přepočet"],
  ["Česko, 2000–2019", "Povodně popsané v novinách", "Zemřelí", "Vývoj v čase", "112 zemřelých, pokles není průkazný", brazdil2021, "Brázdil a kol. 2021"],
  ["Devět území Evropy a Středomoří, 1980–2018", "Povodně s alespoň jedním úmrtím", "Zemřelí", "Vývoj v čase", "Bez vzestupu i poklesu", petrucci, "Petrucci a kol. 2019"],
  ["Evropa, 37 zemí a území, 1950–2016", "Povodně z databáze HANZE", "Škody vztažené k majetku v zaplaveném území", "Změna za rok", "Pokles o 2,3 %, od roku 1970 neprůkazný", paprotny2018, "Paprotny a kol. 2018"],
  ["Evropa, 31 zemí, 1970–2006", "Povodně z databází EM-DAT a NATHAN", "Škody vztažené k počtu obyvatel a bohatství země", "Vývoj v čase", "Bez zjistitelného trendu", barredo, "Barredo 2009"],
  ["Evropa, 1950–2020", "1 729 povodní z databáze HANZE a modelu", "Škody", "Skutečné klima proti klimatu roku 1950", "O 8 % vyšší", paprotny2025, "Paprotny a kol. 2025"],
  ["Střední Evropa, září 2024", "Vrchol průtoku, jaký přichází nejvýš jednou za 25 let", "Vrchol průtoku", "Klima bez vlivu člověka proti skutečnému", "O 14 až 22 % nižší podle modelu", miersch, "Miersch a kol. 2026"],
  ["Houston, srpen 2017", "Voda na pozemku podle modelu záplavy", "Zaplavené pozemky s domy", "Klima bez vlivu člověka proti skutečnému", "O 32 až 51 % méně", smiley, "Smiley a kol. 2022"],
  ["35 zemí, 2000–2019", "Povodně ze světového registru velkých povodní", "Úmrtí ze všech příčin do 60 dnů", "Dny po povodni proti ostatním dnům", "O 2,1 % vyšší (0,6 až 3,6 %)", yang, "Yang a kol. 2023"],
  ["Česko, konec 21. století", "Říční povodně podle modelu", "Průměrná roční škoda v cenách roku 2015", "Oteplení o 3 °C proti letům 1981–2010", "1,9 proti 0,4 mld. eur (1,0 až 3,2 proti 0,3 až 0,7)", dottori, "Dottori a kol. 2023"],
];

type FloodFigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function FloodFigure({ id, file, height, alt, children }: FloodFigureProps) {
  return (
    <ProjectionStudyFigure
      id={id}
      src={`${media}/${file}.svg`}
      height={height}
      alt={alt}
      dataHref={`${media}/data.json`}
      dataLabel="převzatá data s původem (JSON)"
    >
      {children} Obrázek sestavila Klimatologie.eu. Ke stažení:{" "}
      <a className="text-link" href={`${media}/graf.py`} download>skript grafu (Python)</a>,{" "}
      <a className="text-link" href={`${media}/vypocty.json`} download>vlastní výpočty (JSON)</a> a
    </ProjectionStudyFigure>
  );
}

export function FloodConsequencesArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li>
                <a href="#zari-2024">Září 2024 v Česku</a>
                <ul>
                  <li><a href="#skody-2024">Komu škoda vznikla</a></li>
                  <li><a href="#domacnosti-a-site">Domy, elektřina a voda</a></li>
                </ul>
              </li>
              <li>
                <a href="#krnov">Krnov v září 2024</a>
                <ul>
                  <li><a href="#opava-a-opavice">Hladiny Opavy a Opavice</a></li>
                  <li><a href="#mapa-rozlivu">Mapa rozlivu</a></li>
                  <li><a href="#domy-v-zaplavenem-uzemi">Domy v zaplaveném území</a></li>
                  <li><a href="#mestske-domy">Městské domy a byty</a></li>
                </ul>
              </li>
              <li><a href="#cesta">Cesta od deště ke škodě</a></li>
              <li>
                <a href="#ceske-povodne">České povodně od roku 1997</a>
                <ul>
                  <li><a href="#srpen-2002-a-cerven-2013">Srpen 2002 a červen 2013</a></li>
                </ul>
              </li>
              <li>
                <a href="#skupiny">Koho a co povodeň zasáhne</a>
                <ul>
                  <li><a href="#obeti">Kde lidé umírají</a></li>
                  <li><a href="#dusevni-zdravi">Zdraví po povodni</a></li>
                </ul>
              </li>
              <li>
                <a href="#evropa">Evropa a svět</a>
                <ul>
                  <li><a href="#evropa-2024">Valencie v říjnu 2024</a></li>
                  <li><a href="#nemecko-2021">Varování v Německu v červenci 2021</a></li>
                  <li><a href="#svet">Bohaté a chudé země</a></li>
                  <li><a href="#srovnani-definic">Jak různé práce povodeň vymezují</a></li>
                </ul>
              </li>
              <li>
                <a href="#velikost-skod">Co rozhoduje o velikosti následků</a>
                <ul>
                  <li><a href="#vyse-skod">Voda v domě</a></li>
                  <li><a href="#ochrana">Co následky zmenší</a></li>
                  <li><a href="#dvojice-povodni">Dvě povodně na stejném místě</a></li>
                </ul>
              </li>
              <li><a href="#vyvoj">Vývoj od roku 1950</a></li>
              <li><a href="#prehledove-studie">Přehledové studie a rozdíly výsledků</a></li>
              <li>
                <a href="#vliv-oteplovani">Vliv oteplování</a>
                <ul>
                  <li><a href="#nize-boris">Déšť a řeky v září 2024</a></li>
                  <li><a href="#zapadni-evropa-2021">Západní Evropa v červenci 2021</a></li>
                  <li><a href="#houston-2017">Zaplavené domy v Houstonu</a></li>
                  <li><a href="#podil-na-ztratach">Podíl na evropských ztrátách</a></li>
                </ul>
              </li>
              <li><a href="#vyhled">Výhled pro Česko</a></li>
              <li><a href="#nejistoty">Nejistoty</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>

        <p>
          Povodeň v září 2024 připravila v Česku o život nejméně sedm lidí a způsobila škodu
          za 68 miliard korun. Od roku 1997, kdy začíná souvislý úřední přehled, byly dražší
          jen dvě povodně. Škody z července 1997 odpovídají v cenách roku 2024 přibližně
          150 miliardám a škody ze srpna 2002 asi 146 miliardám korun. V červenci 1997 navíc
          zemřelo 60 lidí.{" "}
          <SourceLink id={mmr}>(škody v roce 2024, kapitola 1)</SourceLink>{" "}
          <SourceLink id={seventh}>(sedmá oběť potvrzená v srpnu 2025)</SourceLink>{" "}
          <SourceLink id={puncochar}>(starší povodně, tabulka 1)</SourceLink>{" "}
          <SourceLink id={own}>(přepočet na ceny roku 2024)</SourceLink>
        </p>
        <p>
          Kolik lidí a majetku povodeň zasáhne, záleží na množství vody, na tom, co jí stojí
          v cestě, a na připravenosti lidí. Právě připravenost a ochrana v Evropě následky
          zmenšily nejvíc. Při povodních z řek a přívalových dešťů tam v letech 1985 až 2019
          zemřelo o necelou třetinu méně lidí než v letech 1950 až 1984, přestože v ohroženém
          území přibylo obyvatel i majetku. Oteplování způsobené člověkem působí opačným směrem. Bez něj by vrcholy
          řek v září 2024 vyšly podle modelů v průměru o 14 až 22 % nižší. O kolik víc domů
          kvůli tomu voda v Česku zaplavila, vyčíslené není.{" "}
          <SourceLink id={hanze}>(databáze evropských povodní)</SourceLink>{" "}
          <SourceLink id={paprotny2025}>(příčiny změn od roku 1950)</SourceLink>{" "}
          <SourceLink id={miersch}>(průtoky bez vlivu člověka)</SourceLink>
        </p>
        <p>
          Výklad začíná českou povodní ze září 2024 a jejím průběhem v Krnově. Pak ukáže,
          jak se z deště stává škoda, koho povodeň zasahuje, co následky zmenšuje, jak se
          vyvíjejí a jaký díl z nich připadá na oteplování.
        </p>

        <h2 id="zari-2024">Září 2024 v Česku</h2>
        <p>
          Povodeň začala deštěm, jaký v Česku dosud nikdo nezměřil. Tlaková níže Boris
          přinášela srážky do Jeseníků od 11. do 16. září. Stanice Švýcárna u Loučné nad Desnou
          jen 14. září zaznamenala 385,6 mm. Jeden milimetr znamená litr vody na metr
          čtvereční. Předchozí český rekord, 345,1 mm za den, vydržel od roku 1897.{" "}
          <SourceLink id={chmuEarly}>(předběžná zpráva, oddíl 1.3.2)</SourceLink>{" "}
          <Link href="/pozorovani/srazky-a-privalove-srazky/#pozorovani">Měření a mapování srážek</Link>
        </p>
        <p>
          Řeky na déšť odpověděly na velké části Moravy a Slezska. Hydrologové je sledují
          ve vodoměrných profilech, tedy v místech, kde se pravidelně měří výška hladiny.
          Každý profil má tři stupně povodňové aktivity a třetí znamená, že voda ohrožuje
          okolí. Z 366 profilů hlásné služby jej hladina překročila ve 186. Na přítocích Kladské
          Nisy, v povodí Opavy a na horní Moravě byly průtoky zřetelně vyšší než při stoleté
          povodni. Tak se označuje průtok, kterého řeka v daném místě dosáhne v průměru jednou
          za sto let.{" "}
          <SourceLink id={chmuFinal}>(závěrečná zpráva, oddíl 2.6)</SourceLink>{" "}
          <SourceLink id={chmuEarly}>(předběžná zpráva, oddíl 2.2)</SourceLink>
        </p>
        <p>
          O život přišlo nejméně sedm lidí. Ministerstvo vnitra v červnu 2025 evidovalo šest
          zemřelých a pět pohřešovaných. V srpnu 2025 policie podle rozboru DNA oznámila, že
          tělo nalezené v Polsku patří jednomu z pohřešovaných. Muže strhla voda v autě v Lipové-lázních
          už 14. září. Podrobnější úřední zpráva o sedmé oběti zveřejněná není, a proto ji
          dokládáme sdělením policie v tisku. Zbývající pohřešované k počtu nepřičítáme.{" "}
          <SourceLink id={mv}>(Ministerstvo vnitra, s. 5 a 6)</SourceLink>{" "}
          <SourceLink id={seventh}>(sdělení policie, ČTK)</SourceLink>
        </p>
        <p>
          Mnohem víc lidí voda ohrozila, aniž zemřeli. Do 27. září bylo evakuováno 19 173 lidí.
          Dalších 1 516 museli záchranáři z ohrožení vyprostit. Oba údaje popisují jinou
          situaci. Evakuovaný člověk opustil dům včas, zachráněného už voda obklopila.{" "}
          <SourceLink id={mv}>(Ministerstvo vnitra, s. 6)</SourceLink>
        </p>

        <h3 id="skody-2024">Komu škoda vznikla</h3>
        <p>
          Největší díl účtu za povodeň připadl státu, podnikům a obcím. Na domácnosti zbyla
          přibližně šestina. Částku 68 miliard korun tvoří 57,1 miliardy, které
          nahlásily kraje, a asi 11 miliard, které přidal zvláštní součet škod na státním majetku
          od Ministerstva financí. Graf ji rozděluje podle vlastníka zničeného nebo poškozeného
          majetku.{" "}
          <SourceLink id={mmr}>(Strategie obnovy území, kapitola 1)</SourceLink>
        </p>
        <FloodFigure
          id="graf-vlastnici"
          file="vlastnici"
          height={322}
          alt="Vodorovné sloupce se škodami v miliardách korun. Stát 25,7, podnikatelé 14,1, obce 12,8, domácnosti 10,9, kraje 3,8, spolky a jiné organizace 0,7."
        >
          Délka sloupce ukazuje odhad škody v miliardách korun v cenách roku 2024. Tmavý sloupec
          patří domácnostem, které úřední tabulka nazývá nepodnikající fyzické osoby. Součet
          položek dává 68,0 miliardy, od celku 68,1 miliardy se liší zaokrouhlením.{" "}
          <SourceLink id={mmr}>(rozdělení škod v kapitole 1)</SourceLink>
        </FloodFigure>
        <p>
          Součet je odhad nákladů na obnovu, nikoli sečtené účty. Obce a další postižení hlásí
          krajům, kolik bude stát oprava, a jeden majetek má být v součtu jen jednou podle
          svého vlastníka. Nezahrnuje ušlý výdělek, léčbu ani práci dobrovolníků. Mimo státní
          majetek vyšly nejdráž silnice a mosty za 11,5 miliardy, vodní stavby za 11,1 miliardy
          a bydlení za 9,3 miliardy korun. Kraje přitom nepostupovaly jednotně, a proto je celkový
          součet spolehlivější než jeho členění.{" "}
          <SourceLink id={mmr}>(postup a výhrady v kapitole 1, druhy majetku v kapitole 5)</SourceLink>
        </p>

        <h3 id="domacnosti-a-site">Domy, elektřina a voda</h3>
        <p>
          Následky pocítili i lidé, kterým voda do domu nevnikla. Bez elektřiny zůstalo až
          260 tisíc odběrných míst, bez dodávky pitné vody 28 340 domácností. Poškozeno bylo
          132 mostů. Na druhém konci stupnice stojí 131 domů, které statici určili
          k demolici.{" "}
          <SourceLink id={mv}>(Ministerstvo vnitra, s. 14)</SourceLink>
        </p>
        <p>
          Kolik domácností muselo svůj dům opustit na delší dobu, celostátní součty neuvádějí.
          Částečnou odpověď dává šetření organizace Člověk v tísni. Její pracovníci navštívili
          3 752 zasažených domácností a 1 169 z nich, necelou třetinu, označili za zcela
          neobyvatelné. Vybírali domácnosti, které potřebovaly pomoc. Podíl proto nelze přenést
          na všechny zaplavené domy.{" "}
          <SourceLink id={mmr}>(šetření v kapitole 8)</SourceLink>
        </p>

        <h2 id="krnov">Krnov v září 2024</h2>
        <p>
          Jak se z deště stala škoda v jednom městě, lze sledovat v Krnově. Řeky Opava a Opavice
          se tam stékají a město po povodni zveřejnilo vlastní soupis domů. K dispozici jsou
          také hodinová měření hladiny a mapa zaplaveného území. Každý z těchto záznamů pořídil
          někdo jiný, takže se navzájem doplňují.{" "}
          <SourceLink id={krnovHouses}>(Krnovské listy, strana 2)</SourceLink>{" "}
          <SourceLink id={chmuHydro}>(hodinová data ČHMÚ)</SourceLink>
        </p>

        <h3 id="opava-a-opavice">Hladiny Opavy a Opavice</h3>
        <p>
          O povodni v Krnově rozhodl déšť v horách nad městem. V Heřmanovicích pod Pradědem spadlo
          od 12. do 16. září 512 mm, v samotném Krnově 208 mm. Graf klade denní srážky a hladinu
          Opavy na společnou časovou osu, aby bylo vidět, jak rychle voda dorazila.{" "}
          <SourceLink id={chmuRain}>(denní srážky ČHMÚ)</SourceLink>{" "}
          <SourceLink id={own}>(součty za pět dnů)</SourceLink>
        </p>
        <FloodFigure
          id="graf-krnov"
          file="krnov"
          height={520}
          alt="Nahoře denní srážky, v Heřmanovicích postupně 48, 136, 283 a 42 milimetrů, v Krnově nejvýše 94. Dole hladina Opavy v Krnově, která stoupla ze 104 centimetrů 12. září na 595 centimetrů 15. září odpoledne a zůstala nad třetím stupněm do 16. září."
        >
          Sloupce ukazují srážky od osmi hodin ráno do osmi hodin následujícího dne. Tmavé
          patří Heřmanovicím, světlé Krnovu. Křivka dole je hodinová hladina Opavy na vodočtu
          v Krnově v centimetrech nad jeho nulou. Čárkované čáry označují třetí stupeň povodňové
          aktivity a hranici extrémní povodně. Hodnoty jsou naměřené, čas je letní středoevropský.
          Data ČHMÚ, CC BY 4.0.{" "}
          <SourceLink id={chmuHydro}>(hladina)</SourceLink>{" "}
          <SourceLink id={chmuRain}>(srážky)</SourceLink>{" "}
          <a className="text-link" href={`${media}/krnov-hladina.csv`} download>hodinová hladina (CSV)</a>{" "}
          <a className="text-link" href={`${media}/krnov-srazky.csv`} download>denní srážky (CSV)</a>
        </FloodFigure>
        <p>
          Hladina začala prudce stoupat v noci na 14. září a vrcholu dosáhla 15. září
          v 17.40 hodin. Vodočet tehdy ukazoval 595 cm, tedy 158 cm nad hranicí extrémní
          povodně. Opavice kulminovala o hodinu a dvacet minut dříve na 350 cm. Každý vodočet má
          vlastní nulu, a proto se obě čísla nedají porovnat mezi sebou ani s výškou vody
          v domě.{" "}
          <SourceLink id={chmuFinal}>(tabulka 6.2.1, řádky 265000 a 263000)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Krnov_Opava_271">(vodočet na Opavě)</SourceLink>{" "}
          <SourceLink id="WEB_CHMU_Krnov_Opavice_272">(vodočet na Opavici)</SourceLink>
        </p>
        <p>
          Povodeň byla větší než v roce 1997, přestože v průměru přes povodí spadlo méně vody.
          Ukazuje to průtok, tedy objem vody, který místem proteče za sekundu. ČHMÚ odhadl jeho
          vrchol na 455 metrů krychlových za sekundu, v červenci 1997 na 375. Srážky nad Krnovem
          přitom činily 284 mm oproti dřívějším 329 mm. V roce 1997 zůstal průtok vysoký déle.
          V září 2024 déšť v závěru zesílil a velká část vody dorazila najednou.{" "}
          <SourceLink id={chmuFinal}>(tabulka 10.2.2 a obr. 10.2.1)</SourceLink>
        </p>

        <h3 id="mapa-rozlivu">Mapa rozlivu</h3>
        <p>
          Vysoká hladina sama neříká, kam voda došla. V Krnově se úzké pruhy zaplaveného údolí
          podél obou řek spojily v zástavbě v širokou souvislou plochu. Mapa zachycuje nejzazší
          rozsah vody během celé povodně, takže jednotlivé čtvrti mohly být pod vodou v různou
          dobu.{" "}
          <SourceLink id={extent}>(vrstva skutečného rozlivu)</SourceLink>{" "}
          <SourceLink id={chmuFinal}>(závěrečná zpráva, obr. 9.15)</SourceLink>
        </p>
        <figure className="article-figure">
          <a href={mapMedia + "/rozliv.png"} aria-label="Otevřít mapu rozlivu v Krnově v plné velikosti">
            <Image className="article-figure__media" src={mapMedia + "/rozliv.png"} width={1800} height={1200}
              sizes="(max-width: 900px) 100vw, 780px" unoptimized
              alt="Modře vyznačené území se táhne podél Opavy a Opavice a pokrývá velkou souvislou část centra Krnova. Dva body označují vodočty před soutokem." />
          </a>
          <figcaption>
            Modrá výplň ukazuje zmapovaný rozliv na české straně hranice, body polohu obou vodočtů.
            Výřez zahrnuje centrum města a část obou údolí. Podklad © ČÚZK jsme převedli do odstínů
            šedi a překryli daty VÚV TGM a ČHMÚ.{" "}
            <SourceLink id="DATA_CUZK_ZTM10">(topografická mapa)</SourceLink>{" "}
            <SourceLink id={extent}>(původní rozliv)</SourceLink>{" "}
            <SourceLink id="WEB_Creative_Commons_Deed_Attribution_4_0_International_Creative_Comm_f3dd853d">(licence CC BY 4.0)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Hranici vody hydrologové složili z několika stop. Po povodni zaměřili místa, kam voda
          vystoupila, a využili snímky z letadel a družic. Snímek pořízený při poklesu hladiny
          však ukáže užší pruh vody než ve chvíli vrcholu. V Krnově proto rozliv také vypočítali
          podle terénu, koryt a polohy budov a výsledek porovnali se stopami v terénu.{" "}
          <SourceLink id={chmuFinal}>(kapitola 9)</SourceLink>{" "}
          <SourceLink id={extent}>(kategorie přesnosti)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Podklady k mapě</summary>
          <p>
            V původní vrstvě VÚV TGM vyberte výřez v souřadnicové soustavě S-JTSK
            (EPSG:5514) podle mezí uvedených ve skriptu. Obdélník na mapě měří 7,2 krát
            4,8 kilometru. Když v něm oříznete zaplavenou plochu a změříte ji, vyjde přibližně
            10,93 km². Toto číslo závisí na okrajích obrázku. Pro součet za obec by bylo třeba
            vést ořez po správní hranici Krnova.{" "}
            <a href={mapMedia + "/rozliv.geojson"}>Hranice rozlivu ve výřezu (GeoJSON)</a>{" "}
            <a href={mapMedia + "/rozliv.py"}>Postup pro ořez a vykreslení</a>
          </p>
        </details>

        <h3 id="domy-v-zaplavenem-uzemi">Domy v zaplaveném území</h3>
        <p>
          V zaplavené ploše stálo 1 881 krnovských domů. Český statistický úřad k tomu překryl
          hranici vody z leteckých snímků údaji o poloze a využití staveb. Napočítal 1 269
          rodinných a 612 bytových domů. Bytů s obyvateli v nich je 7 971, včetně bytů
          ve vyšších patrech, kam voda nedosáhla.{" "}
          <SourceLink id={csu}>(ČSÚ, postup a krnovský datový řádek)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Krnovský řádek ve veřejných datech</summary>
          <p>
            V mapové službě ČSÚ otevřete vrstvu 2 „Rozsah povodní dle leteckého měřického
            snímkování“ a vyberte obec Krnov (kód 597520). Sloupce <code>POC_RD</code> a{" "}
            <code>POC_BYTD</code> počítají rodinné a bytové domy. Ve sloupci <code>P_OBYBYT</code>{" "}
            je počet obydlených bytů v zahrnutých stavbách. Na kartě zdroje lze otevřít přímo
            tento řádek bez instalace mapového programu.{" "}
            <SourceLink id={csu}>(přímý výběr pro Krnov)</SourceLink>
          </p>
        </details>

        <h3 id="mestske-domy">Městské domy a byty</h3>
        <p>
          Poloha domu v zaplaveném území ještě neznamená zatopený byt. Ukazuje to soupis domů,
          které vlastní město. Voda zasáhla 81 ze 103 jeho bytových domů, přímo do bytů však
          vnikla jen v 58 případech. Zaplavený dům se v soupisu počítá jednou bez ohledu na počet
          bytů. Výšku vody město měřilo od podlahy sklepa a v průměru činila 160 cm.{" "}
          <SourceLink id={krnovHouses}>(způsob měření a počty domů)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="soupis-domu">
              <caption>Domy ve vlastnictví Krnova při povodni v září 2024</caption>
              <thead><tr><th scope="col">Druh domu</th><th scope="col">Zaplavené</th><th scope="col">Celkem</th></tr></thead>
              <tbody>
                <tr><th scope="row">Bytové</th><td>81</td><td>103</td></tr>
                <tr><th scope="row">Nebytové</th><td>2</td><td>2</td></tr>
                <tr><th scope="row">Ostatní</th><td>77</td><td>83</td></tr>
                <tr><th scope="row">Celkem</th><td>160</td><td>188</td></tr>
              </tbody>
            </table>
          </div>
          <figcaption id="soupis-domu">
            Do kategorie „ostatní“ město řadí také školy a sportoviště. Zaplaveno bylo 160
            ze 188 městských domů, po zaokrouhlení 85 %. Soukromé domy soupis neobsahuje.{" "}
            <SourceLink id={krnovHouses}>(původní soupis, str. 2)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Také dům se suchými byty mohl přestat sloužit. V domově pro seniory v Rooseveltově ulici
          voda zničila technické zázemí v suterénu. Zaplavila i obě městská prameniště, takže
          pitná voda podle vodárenské společnosti tekla znovu až 27. září. O tom, co voda v domě
          způsobí, tedy rozhoduje i to, zda jsou sklep, kotel a rozvody pod úrovní hladiny.{" "}
          <SourceLink id={krnovHouses}>(zprávy města a vodáren na téže straně)</SourceLink>
        </p>

        <h2 id="cesta">Cesta od deště ke škodě</h2>
        <p>
          Krnovské záznamy ukazují jednotlivé články řetězu, který spojuje počasí se škodou.
          Déšť se nejprve mění na odtok. Dokud půda přijímá vodu, část srážek se vsákne. Když
          je nasycená nebo prší rychleji, než voda stačí vsakovat, zbytek stéká po povrchu.
          Vrchol povodně pak závisí i na tom, zda se přítoky sejdou ve stejnou chvíli.{" "}
          <SourceLink id={chmuFinal}>(srážky a odtok v povodí Opavy, kapitola 10)</SourceLink>{" "}
          <SourceLink id={sercl}>(hydrologické vyhodnocení povodně)</SourceLink>
        </p>
        <FloodFigure
          id="graf-cesta"
          file="cesta"
          height={556}
          alt="Schéma šesti kroků pod sebou. Déšť v povodí, odtok, průtok a hladina, rozliv, domy, silnice a lidé v dosahu, škoda a oběti. U každého kroku stojí, co o něm rozhoduje a jaký záznam jej zachycuje."
        >
          Kroky následují shora dolů. Modré popisují vodu, oranžové to, co v jejím dosahu leží.
          Druhý řádek uvádí, co o kroku rozhoduje, třetí jaký záznam jej zachycuje. Čísla patří
          Krnovu v září 2024.{" "}
          <SourceLink id={chmuFinal}>(hladina)</SourceLink>{" "}
          <SourceLink id={csu}>(počet domů)</SourceLink>
        </FloodFigure>
        <p>
          Velikost změny se cestou mění. Když je půda plná vody, může o něco vydatnější déšť zvýšit
          průtok výrazně víc než o stejný podíl. V rovném zastavěném údolí pak několik
          decimetrů hladiny rozhoduje o celých ulicích, v sevřeném údolí se voda prohloubí
          a dalších domů zasáhne málo. Podíl zjištěný pro déšť proto neplatí pro
          průtok a podíl zjištěný pro průtok neplatí pro domy.{" "}
          <SourceLink id={miersch}>(srovnání změny srážek a průtoků)</SourceLink>{" "}
          <Link href="/mechanismy/termodynamika-a-dynamika-srazek/#mechanismus">Vodní pára, proudění a intenzita deště</Link>
        </p>

        <h2 id="ceske-povodne">České povodně od roku 1997</h2>
        <p>
          Září 2024 bylo podle škod třetí nejhorší českou povodní za 28 let. Porovnat jednotlivé
          události dovoluje až přepočet na stejné ceny, protože za korunu se v roce 1997 dalo
          pořídit víc než dnes. Přepočetli jsme je indexem spotřebitelských cen, který
          sleduje, jak zdražuje běžný nákup domácností. V roce 1997 měl hodnotu 63,6 a v roce 2024
          hodnotu 151,9. Škoda 62,6 miliardy korun z roku 1997 se tedy vynásobí podílem obou
          hodnot.{" "}
          <SourceLink id={puncochar}>(Punčochář 2015, tabulka 1)</SourceLink>{" "}
          <SourceLink id={eurostat}>(cenový index Eurostatu)</SourceLink>{" "}
          <SourceLink id={own}>(výpočet)</SourceLink>
        </p>
        <FloodFigure
          id="graf-skody"
          file="skody"
          height={400}
          alt="Sloupce škod v miliardách korun v cenách roku 2024. Rok 1997 150, rok 2002 146, rok 2006 11, rok 2009 14, rok 2010 25, rok 2013 24 a rok 2024 68. Pod roky stojí počty zemřelých 60, 16, 9, 15, 8, 15 a 7. Průměr na jeden rok období je 15,6 miliardy."
        >
          Výška sloupce je odhad škody v miliardách korun přepočtený na ceny roku 2024. Modrá
          čísla udávají počet zemřelých. Čárkovaná čára rozpočítává součet všech sedmi povodní
          na 28 let období a slouží jako obvyklá úroveň, se kterou lze jednotlivé roky
          porovnat.{" "}
          <SourceLink id={puncochar}>(roky 1997 až 2013)</SourceLink>{" "}
          <SourceLink id={mmr}>(rok 2024)</SourceLink>{" "}
          <SourceLink id={own}>(přepočet cen)</SourceLink>
        </FloodFigure>
        <p>
          Škoda ze září 2024 byla přibližně poloviční proti rokům 1997 a 2002. Pořadí nezávisí na tom, jaký index
          cen zvolíme. Ceny stavebních prací rostly rychleji než ceny běžného
          nákupu a škodu z roku 1997 zvyšují na 177 miliard. Širší ukazatel cen v celém hospodářství ji
          naopak snižuje na 140 miliard. Rozdíl se ještě zvětší, když škodu porovnáme s výkonem
          tehdejšího hospodářství. V roce 1997 odpovídala 3,2 % hrubého domácího produktu, v roce
          2024 jen 0,8 %.{" "}
          <SourceLink id={own}>(vlastní přepočty třemi indexy)</SourceLink>{" "}
          <SourceLink id={eurostat}>(indexy a hrubý domácí produkt)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="ceske-povodne-podklady">
              <caption>Zemřelí a škody při velkých povodních v Česku</caption>
              <thead><tr><th scope="col">Povodeň</th><th scope="col">Zemřelí</th><th scope="col">Škoda v tehdejších cenách (mld. Kč)</th><th scope="col">V cenách roku 2024 (mld. Kč)</th><th scope="col">Podíl na HDP (%)</th></tr></thead>
              <tbody>
                {czechFloods.map(([flood, deaths, nominal, real, share]) => (
                  <tr key={flood}><th scope="row">{flood}</th><td>{deaths}</td><td>{nominal}</td><td>{real}</td><td>{share}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="ceske-povodne-podklady">
            Původní tabulka cenovou úroveň neuvádí a částky bereme jako ceny roku, kdy povodeň
            nastala. Vynechává menší povodně, například z let 1998 a 2000. Rok 2010 spojuje dvě
            povodně. HDP je hrubý domácí produkt daného roku.{" "}
            <SourceLink id={puncochar}>(řádky 1997 až 2013)</SourceLink>{" "}
            <SourceLink id={mmr}>(škoda 2024)</SourceLink>{" "}
            <SourceLink id={seventh}>(zemřelí 2024)</SourceLink>{" "}
            <SourceLink id={own}>(poslední dva sloupce)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V počtu obětí byl výjimečný červenec 1997. Ministr životního prostředí tehdy Poslanecké
          sněmovně oznámil 50 lidí, kteří zahynuli přímo při povodni, a deset dalších, kteří
          zemřeli na její následky. Přes dva tisíce bytů voda zničila. Od té doby si žádná česká
          povodeň nevyžádala víc než šestnáct obětí. Počty v různých pramenech se však o jednotky
          liší podle toho, zda zahrnují i pozdější úmrtí.{" "}
          <SourceLink id={parliament}>(stenozáznam ze 4. září 1997)</SourceLink>{" "}
          <SourceLink id={puncochar}>(tabulka 1)</SourceLink>{" "}
          <SourceLink id={vuv2013}>(jiný součet pro rok 2002, oddíl 5.1)</SourceLink>
        </p>

        <h3 id="srpen-2002-a-cerven-2013">Srpen 2002 a červen 2013</h3>
        <p>
          Dvě povodně na stejných řekách mohou skončit velmi odlišným účtem. V srpnu 2002 a v červnu
          2013 zasáhla voda hlavně povodí Vltavy a Labe. Při druhé z nich byla škoda v Praze
          v přepočtu na stejné ceny přibližně devětkrát menší, v celém Česku šestkrát menší.{" "}
          <SourceLink id={vuv2013}>(VÚV TGM, tabulka 5.1)</SourceLink>{" "}
          <SourceLink id={own}>(přepočet cen)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="povodne-2002-2013-podklady">
              <caption>Škody v srpnu 2002 a v červnu 2013 (mld. Kč v cenách roku 2013)</caption>
              <thead><tr><th scope="col">Území</th><th scope="col">Srpen 2002</th><th scope="col">Červen 2013</th></tr></thead>
              <tbody>
                {regions2002and2013.map(([region, first, second]) => (
                  <tr key={region}><th scope="row">{region}</th><td>{first}</td><td>{second}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="povodne-2002-2013-podklady">
            Vybrali jsme čtyři kraje s nejvyšší škodou v roce 2002. Částky pro srpen 2002 jsme
            převedli indexem spotřebitelských cen. Celek zahrnuje i ostatní kraje. Od Punčochářova
            přehledu se pro rok 2002 v tehdejších cenách liší o dvě miliardy a důvod prameny
            neuvádějí.{" "}
            <SourceLink id={vuv2013}>(původní tabulka)</SourceLink>{" "}
            <SourceLink id={eurostat}>(cenový index)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Tabulka sama neříká, proč druhá povodeň stála méně. Menší mohla být voda, lepší
          ochrana, nebo obojí. Rozlišit tyto vlivy dovolují až práce, které u dvojic
          povodní sledovaly také průtoky a připravenost. Vracíme se k nim
          v <a href="#dvojice-povodni">oddílu o dvojicích povodní</a>.
        </p>

        <h2 id="skupiny">Koho a co povodeň zasáhne</h2>
        <h3 id="obeti">Kde lidé umírají</h3>
        <p>
          Nejvíc lidí při povodních utone, a to častěji venku než doma. V devíti územích Evropy
          a Středomoří včetně Česka se v letech 1980 až 2018 podařilo místo smrti zjistit
          u 1 270 obětí. Venku nebo v autě zahynulo 65 % z nich. Podobný obraz dávají české
          záznamy z let 2000 až 2019. Sedm obětí z deseti zemřelo v tekoucí vodě nebo v její
          blízkosti a 16 % ve zřícených budovách.{" "}
          <SourceLink id={petrucci}>(Petrucciová a kol. 2019, tabulky A1 až A5)</SourceLink>{" "}
          <SourceLink id={brazdil2021}>(Brázdil a kol. 2021, česká úmrtí)</SourceLink>
        </p>
        <FloodFigure
          id="graf-obeti"
          file="obeti-misto"
          height={262}
          alt="Dva vodorovné pruhy s podíly úmrtí. Devět území Evropy a Středomoří: 35 procent v budově a 65 procent venku. Údolí Ahru v červenci 2021: 65 procent v budově a 35 procent venku."
        >
          Každý pruh představuje všechna úmrtí se známým místem. Oranžová část patří budovám,
          modrá venkovním místům včetně silnic. U evropského souboru není místo známé u dalších
          1 196 úmrtí, v údolí Ahru u 25 ze 134. Podíly evropského souboru jsme dopočítali
          z počtů v tabulkách.{" "}
          <SourceLink id={petrucci}>(devět území)</SourceLink>{" "}
          <SourceLink id={rhein}>(údolí Ahru)</SourceLink>
        </FloodFigure>
        <p>
          Když voda přijde v noci a vystoupí o několik metrů, poměr se obrátí. V údolí německé
          řeky Ahr zemřely v červenci 2021 dvě třetiny obětí uvnitř budov, nejčastěji v přízemí.
          Čtyři z pěti zemřelých měli přes 60 let. Tři čtvrtiny zahynuly na místech, která
          nebyla zakreslená ani v mapě pro extrémní povodeň. Údaje pocházejí z vyšetřovacích
          spisů státního zastupitelství, kde je každé úmrtí popsané jednotlivě.{" "}
          <SourceLink id={rhein}>(Rheinová a Kreibichová 2025)</SourceLink>
        </p>
        <p>
          Častěji umírají muži. V českých záznamech z let 1991 až 2020 tvořili 74 % obětí povodní.
          V údolí Ahru byl naopak počet mužů a žen téměř stejný. V Česku mezi oběťmi
          přibývá seniorů. Jejich podíl vzrostl z necelých 5 % v letech 1961 až 1990
          na 19 %, zatímco podíl dětí klesl z 25 na 8 %. Autoři záznamy sestavili z novinových
          zpráv, takže část úmrtí v nich může chybět, hlavně ve starších letech.{" "}
          <SourceLink id={brazdil2022}>(Brázdil a kol. 2022)</SourceLink>{" "}
          <SourceLink id={rhein}>(Rheinová a Kreibichová 2025)</SourceLink>
        </p>

        <h3 id="dusevni-zdravi">Zdraví po povodni</h3>
        <p>
          Následky pro zdraví trvají déle než úklid. V jižní Anglii odpovídali lidé na dotazník
          přibližně rok po povodních ze zimy 2013 a 2014. Příznaky posttraumatické stresové
          poruchy, tedy vtíravé vzpomínky, úzkostné vyhýbání a trvalé napětí po otřesném zážitku,
          vykazovalo 36 % těch, kterým voda vnikla do domu. Mezi nezasaženými to bylo 8 %.{" "}
          <SourceLink id={waite}>(Waite a kol. 2017)</SourceLink>
        </p>
        <FloodFigure
          id="graf-dusevni-zdravi"
          file="dusevni-zdravi"
          height={380}
          alt="Skupiny tří sloupců s podíly dotázaných v procentech. Deprese 6, 10 a 20, úzkost 6, 11 a 28, posttraumatická stresová porucha 8, 15 a 36. Pořadí sloupců je bez zásahu, narušený život v místě a voda v domě."
        >
          Výška sloupce ukazuje podíl dotázaných, jejichž odpovědi odpovídaly dané poruše.
          Dotazník nenahrazuje vyšetření lékařem. Prostřední skupinu tvoří lidé, kterým voda do
          domu nevnikla, ale odřízla cestu nebo dodávky služeb. Na výzvu odpovědělo 23 %
          oslovených. CC BY 4.0.{" "}
          <SourceLink id={waite}>(podíly podle skupin)</SourceLink>
        </FloodFigure>
        <p>
          Zasaženi jsou tedy i lidé se suchým domem. Rozdíl zůstal také po započtení věku, pohlaví,
          vzdělání, zaměstnání a místa bydliště. Zaplavení lidé měli asi sedmkrát vyšší šanci
          posttraumatické poruchy než nezasažení, s rozpětím od čtyř do dvanácti. S hloubkou vody
          v domě šance dál rostla.{" "}
          <SourceLink id={waite}>(srovnání po započtení dalších vlivů)</SourceLink>
        </p>

        <h2 id="evropa">Evropa a svět</h2>
        <h3 id="evropa-2024">Valencie v říjnu 2024</h3>
        <p>
          Počet obětí nezávisí na rozloze povodně tolik jako na její rychlosti. Voda po níži Boris
          postupovala Českem několik dnů a předpověď na nebezpečí upozornila předem. Na konci října 2024
          zasáhla španělskou provincii Valencie přívalová povodeň, při níž voda stoupá během
          minut až hodin. Tamní soudní lékaři identifikovali 224 obětí, tedy přibližně třicetkrát
          víc, než kolik jich měla zářijová povodeň v Česku.{" "}
          <SourceLink id={valencia}>(Colorado a kol. 2025, úvod)</SourceLink>{" "}
          <SourceLink id={seventh}>(počet českých obětí)</SourceLink>{" "}
          <SourceLink id={chmuEarly}>(předpověď v září 2024, body 6 a 7 shrnutí)</SourceLink>
        </p>

        <h3 id="nemecko-2021">Varování v Německu v červenci 2021</h3>
        <p>
          Varování zmenší následky, jen když k lidem dojde a řekne jim, co mají dělat. V Německu
          se na to výzkumníci ptali obyvatel zaplavených míst v prvních měsících po povodni.
          V Porýní-Falci, kde leží údolí Ahru, žádné varování nedostalo 29 % dotázaných,
          v Severním Porýní-Vestfálsku 35 %. Z těch, které varování zastihlo, nečekalo 85 % tak
          silnou povodeň a 46 % nevědělo, jak se chránit.{" "}
          <SourceLink id={warning}>(Thiekenová a kol. 2023, výsledky šetření)</SourceLink>
        </p>
        <p>
          Podíly platí pro 1 315 lidí, kteří se o internetovém dotazníku dozvěděli a vyplnili jej.
          Šířil se hlavně přes Facebook a místní tisk, takže starší obyvatelé v něm mohou být
          zastoupeni méně. Přitom právě oni tvořili většinu obětí v údolí Ahru. Skutečný
          rozsah selhání proto dotazník mohl podcenit i přecenit.{" "}
          <SourceLink id={warning}>(způsob sběru odpovědí)</SourceLink>{" "}
          <SourceLink id={rhein}>(věk obětí)</SourceLink>
        </p>

        <h3 id="svet">Bohaté a chudé země</h3>
        <p>
          Stejná voda zabíjí víc tam, kde mají lidé méně prostředků. Na konci prvního desetiletí
          tohoto století připadalo ve světě v průměru asi 40 obětí na milion lidí, které povodeň
          zasáhla. Mezi zeměmi s nízkými a vysokými příjmy se tento podíl lišil sedmnáctkrát.
          Počty zasažených pocházejí z výpočtu rozlivu velkých řek, počty obětí z databáze
          pojišťovny.{" "}
          <SourceLink id={jongman2015}>(Jongman a kol. 2015)</SourceLink>
        </p>
        <p>
          Po povodni umírá víc lidí i na nemoci. V 761 oblastech ze 35 zemí stoupla v následujících
          60 dnech celková úmrtnost o 2,1 % s rozpětím 0,6 až 3,6 %. U nemocí dýchacích cest činil
          vzestup 4,9 %. Studie porovnávala dny po povodni s jinými dny v téže oblasti
          a zahrnovala i Česko. Samotná česká data ale rozdíl spolehlivě neprokázala. Bezprostřední
          oběti tedy nejsou celým účtem, česká velikost zbytku však zůstává neznámá.{" "}
          <SourceLink id={yang}>(Yang a kol. 2023, hlavní výsledky a tabulka 2)</SourceLink>
        </p>
        <p>
          V deltách velkých řek záleží na trvání povodně víc než na její hloubce. V Cần Thơ
          v deltě Mekongu voda v roce 2011 většinou nedosáhla ani metru, ale na některá místa se
          s přílivem opakovaně vracela. V 858 zasažených domácnostech a provozovnách škodu
          nejlépe vysvětloval počet hodin a dnů pod vodou. Závěry z krátké a hluboké
          záplavy v Krnově proto pro deltu neplatí a obráceně.{" "}
          <SourceLink id={chinh}>(Chinh a kol. 2016, obr. 3)</SourceLink>
        </p>

        <h3 id="srovnani-definic">Jak různé práce povodeň vymezují</h3>
        <p>
          Studie v tomto článku nepočítají totéž. Jedna sleduje každou povodeň s obětí, druhá
          vrchol řeky a třetí jen vodu na pozemcích s domy. Tabulka ukazuje, co které číslo
          znamená, aby se výsledky neporovnávaly přímo tam, kde to nejde.
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="definice-podklady">
              <caption>Vymezení povodně a výsledek v hlavních pracích</caption>
              <thead><tr><th scope="col">Místo a období</th><th scope="col">Vymezení povodně</th><th scope="col">Následek</th><th scope="col">Srovnání</th><th scope="col">Výsledek a rozpětí</th><th scope="col">Zdroj</th></tr></thead>
              <tbody>
                {floodDefinitions.map(([place, definition, consequence, comparison, result, source, label]) => (
                  <tr key={place + consequence}>
                    <th scope="row">{place}</th><td>{definition}</td><td>{consequence}</td><td>{comparison}</td><td>{result}</td>
                    <td><SourceLink id={source}>({label})</SourceLink></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="definice-podklady">
            Rozpětí v závorkách mají různý význam. U studie úmrtí po povodni jde o 95% interval
            spolehlivosti, u výhledu o prostřední polovinu výpočtů a u září 2024 o rozdíly mezi
            modely.
          </figcaption>
        </figure>

        <h2 id="velikost-skod">Co rozhoduje o velikosti následků</h2>
        <h3 id="vyse-skod">Voda v domě</h3>
        <p>
          Škodu v zaplaveném domě určuje hlavně hloubka vody, doba zaplavení a znečištění.
          Vyplynulo to z 1 697 rozhovorů v německých domácnostech po povodni v srpnu 2002.
          Zvlášť silně působil topný olej. Kde se dostal do vody, byla škoda na stavbě v poměru
          k ceně domu přibližně pětkrát vyšší.{" "}
          <SourceLink id={thieken2005}>(Thiekenová a kol. 2005, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Pro celé město rozhoduje, co v zaplavené ploše stojí. V anglickém Carlisle připadla
          v roce 2005 na metr čtvereční pod vodou téměř osmkrát vyšší škoda než v saském Eilenburgu
          v roce 2002. V Carlisle voda zasáhla hustší zástavbu s obchody a průmyslem. Rozloha
          rozlivu na mapě tedy velikost škody sama neprozradí.{" "}
          <SourceLink id={jongman2012}>(Jongman a kol. 2012, oddíl 5.2)</SourceLink>
        </p>

        <h3 id="ochrana">Co následky zmenší</h3>
        <p>
          Domácnost dokáže škodu snížit o tisíce eur i bez nových hrází. V Německu výzkumníci
          porovnali domácnosti, které měly opatření ještě před povodní, s podobnými domácnostmi
          bez něj. Ke každé hledali protějšek s podobným domem, podobně dlouhým
          varováním a zkušeností s povodní a u většiny opatření i s podobnou vodou v domě. Rozdíl pak
          nelze svést na to, že se lépe připravili lidé, kterým povodeň hrozila méně. Prosté srovnání bez tohoto kroku by přínos opatření
          nadhodnotilo.{" "}
          <SourceLink id={hudson}>(Hudson a kol. 2014, metoda a výsledky)</SourceLink>
        </p>
        <FloodFigure
          id="graf-opatreni"
          file="opatreni"
          height={470}
          alt="Čtyři opatření a jejich účinek v tisících eur na domácnost, vždy pro budovu a vybavení. Méně cenné využití spodních pater 14,4 a 6,7. Vodě odolné vybavení interiéru 11,3 a 5,2. Zábrany proti vodě 8,6 a minus 4,1. Stavební úprava budovy 3,0 a 1,7. Účinek posledních dvou opatření není průkazný."
        >
          Kroužek ukazuje, o kolik nižší škodu měla domácnost s opatřením, a to zvlášť na budově
          a na vybavení. Je to průměr pěti výpočtů, které se liší způsobem hledání podobných
          domácností. Vodorovná čára je 95% rozpětí, které jsme spočítali z průměru jejich směrodatných
          chyb. Povodně let 2002, 2005 a 2006. Cenovou úroveň tabulka neuvádí.{" "}
          <SourceLink id={hudson}>(tabulky výsledků)</SourceLink>
        </FloodFigure>
        <p>
          Nejvíc pomohlo mít v dolních patrech jen věci, které voda nezničí nebo které lze odnést.
          Škoda na budově pak byla v průměru o 14 tisíc eur nižší. U zábran proti vodě účinek
          tak jistý není. Při extrémní povodni v roce 2002 mnohé z nich voda přetekla. Starší
          rozbor této povodně, který srovnával domácnosti přímo, rovněž přisoudil zábranám menší
          přínos než úpravám interiéru a využití pater. Pracoval však s částí stejných rozhovorů,
          a proto není nezávislým potvrzením.{" "}
          <SourceLink id={hudson}>(Hudson a kol. 2014)</SourceLink>{" "}
          <SourceLink id={kreibich2005}>(Kreibichová a kol. 2005)</SourceLink>
        </p>
        <p>
          Velké nádrže umějí povodeň pod hrází téměř zastavit, dokud se nenaplní. Do přehrad
          Slezská Harta a Kružberk na Moravici přitékalo v září 2024 podle správce povodí až
          183 metrů krychlových za sekundu a pod nimi odtékalo jen 1,5. Vodočet ČHMÚ pod
          Kružberkem ukazoval v těch dnech rovněž jeden až dva metry krychlové. Horní tok Opavy
          nad Krnovem takovou nádrž nemá. Obě povodí ale nedostala stejně deště, a proto rozdíl
          mezi nimi neměří účinek přehrady.{" "}
          <SourceLink id={podri}>(Povodí Odry, září 2024)</SourceLink>{" "}
          <SourceLink id={chmuHydro}>(průtok pod Kružberkem)</SourceLink>
        </p>

        <h3 id="dvojice-povodni">Dvě povodně na stejném místě</h3>
        <p>
          Druhá povodeň na stejném místě bývá levnější, pokud není výrazně větší než první.
          Mezinárodní tým porovnal 26 takových dvojic z celého světa. Následky klesly v patnácti
          případech, vzrostly v pěti a ve zbylých šesti byly podobné. Kde byla druhá povodeň
          mnohem větší, následky téměř vždy vzrostly. Hráze a nádrže se totiž stavějí na určitou
          velikost povodně a nad ní přestávají chránit.{" "}
          <SourceLink id={pairs2022}>(Kreibichová a kol. 2022, obr. 2)</SourceLink>
        </p>
        <p>
          Jak může zlepšení vypadat, ukazuje Německo v letech 2002 a 2013. Druhá povodeň na Labi
          a Dunaji byla podle průtoků závažnější, a přesto se škoda snížila přibližně na polovinu.
          Zemřelo 14 lidí místo 21 a hráze se protrhly na 30 místech místo více než 130.
          Autoři zlepšení spojují s větším povědomím o nebezpečí, přípravou domácností a řízením
          záchranných prací. Podíly těchto změn neoddělili a dvojici vybrali záměrně jako úspěšný
          příklad.{" "}
          <SourceLink id={pairs2017}>(Kreibichová a kol. 2017, popis dvojic)</SourceLink>
        </p>

        <h2 id="vyvoj">Vývoj od roku 1950</h2>
        <p>
          Obětí povodní v Evropě ubylo, škod v penězích přibylo. Vyplývá to z databáze HANZE, která
          shromažďuje povodně s nejméně jednou obětí, dvěma sty zasažených lidí nebo škodou
          nad milion eur. Pro graf jsme její záznamy sečetli po desetiletích.{" "}
          <SourceLink id={hanze}>(databáze a její pravidla)</SourceLink>{" "}
          <SourceLink id={own}>(vlastní součty)</SourceLink>
        </p>
        <FloodFigure
          id="graf-vyvoj"
          file="vyvoj"
          height={600}
          alt="Nahoře počty zemřelých po desetiletích od roku 1950. Při povodních z řek a dešťů 1 143, 1 934, 1 041, 577, 1 143, 759 a 808. Při záplavách z moře 2 273 v padesátých a 357 v šedesátých letech, potom jen desítky. Dole škody v miliardách eur 24, 30, 28, 38, 42, 67 a 61."
        >
          Horní sloupce dělí zemřelé na oběti povodní z řek a přívalových dešťů a na oběti
          záplav z moře. Záplavy z moře způsobily hlavně bouře na Severním moři v letech 1953 a 1962.
          Dolní sloupce ukazují škody v cenách roku 2020. Záznamy zahrnují
          povodně ve 40 zemích, CC BY 4.0.{" "}
          <SourceLink id={hanze}>(databáze HANZE 2.1)</SourceLink>{" "}
          <SourceLink id={own}>(součty)</SourceLink>
        </FloodFigure>
        <p>
          Bez záplav z moře je pokles obětí mírnější. V letech 1950 až 1984 zemřelo při povodních
          z řek a přívalových dešťů 4 386 lidí, v letech 1985 až 2019 jich bylo 3 019. Jedna
          velká povodeň přitom změní celé desetiletí. Starší drobné povodně navíc v záznamech
          častěji chybějí, takže skutečný pokles může být větší.{" "}
          <SourceLink id={own}>(vlastní součty)</SourceLink>{" "}
          <SourceLink id={paprotny2018}>(chybějící starší povodně)</SourceLink>
        </p>
        <p>
          Růst škod neznamená, že jsou povodně ničivější. V zaplavovaném území přibylo domů
          a jejich hodnota vzrostla. Když tým Dominika Paprotného škody přepočetl na majetek,
          který v dosahu vody skutečně stál, klesaly v letech 1950 až 2016 v průměru o 2,3 %
          ročně. Od roku 1970 však už pokles průkazný není.{" "}
          <SourceLink id={paprotny2018}>(Paprotny a kol. 2018, tabulka 1)</SourceLink>
        </p>
        <p>
          Co za změnou stojí, lze odhadnout výpočtem, který pokaždé zastaví jediný vliv na úrovni
          roku 1950. Nová práce tak prošla 1 729 evropských povodní z let 1950 až 2020. Graf
          ukazuje výsledek pro počet obětí. Zranitelnost v něm znamená, jakou část lidí
          v zaplaveném území voda zabije. Snižují ji včasné varování, pevnější domy i rychlejší
          záchrana.{" "}
          <SourceLink id={paprotny2025}>(Paprotny a kol. 2025, metody)</SourceLink>
        </p>
        <FloodFigure
          id="graf-vlivy"
          file="vlivy"
          height={404}
          alt="Vodorovné sloupce od nulové čáry. Doprava rostou oběti kvůli více obyvatelům o 15,3 procenta, kvůli změnám krajiny a nádržím o 7,5 a kvůli změně klimatu o 1,1. Doleva klesají díky hrázím a dalším stavbám o 20,7 a díky menší zranitelnosti o 51,7 procenta."
        >
          Sloupec ukazuje, o kolik procent se počet obětí za celé období liší od výpočtu,
          v němž daný vliv zůstal na úrovni roku 1950. Vlivy nelze sčítat. Procenta jsme spočítali
          ze zveřejněných výsledků pro jednotlivé povodně. Rozpětí článek v číslech neuvádí,
          vliv změn krajiny však označuje za málo jistý. CC BY 4.0.{" "}
          <SourceLink id={paprotny2025}>(Paprotny a kol. 2025, obr. 3)</SourceLink>{" "}
          <SourceLink id={own}>(přepočet z dat)</SourceLink>
        </FloodFigure>
        <p>
          Nejvíc obětí tedy podle výpočtu odvrátila nižší zranitelnost. V Česku byl vývoj méně příznivý. Podle
          novinových záznamů zemřelo při povodních v letech 1961 až 1990 celkem 130 lidí a v letech
          1991 až 2020 už 217. Zvýšení autoři spojují s častými ničivými povodněmi z trvalých
          dešťů. Samotný červenec 1997 tvoří téměř třetinu druhého čísla. Uvnitř období 2000 až
          2019 počet obětí mírně klesal, pokles však není průkazný.{" "}
          <SourceLink id={brazdil2022}>(Brázdil a kol. 2022)</SourceLink>{" "}
          <SourceLink id={brazdil2021}>(Brázdil a kol. 2021)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie a rozdíly výsledků</h2>
        <p>
          Že při povodních umírají častěji muži, potvrzuje i systematický přehled 44 prací
          z let 2010 až 2020. Většina z 26 studií, které oběti počítaly, našla mezi zemřelými
          převahu mužů. Ve státech s nízkými příjmy bývají naopak ohroženější ženy. V tom, zda
          víc lidí umírá ve dne, nebo v noci, se práce neshodují. Autorka přehledu vedla i práci
          na evropské databázi obětí, nejde tedy o zcela nezávislé potvrzení.{" "}
          <SourceLink id={petrucciReview}>(Petrucciová 2022)</SourceLink>
        </p>
        <p>
          U duševního zdraví se studie shodují ve směru, nikoli ve velikosti. Metaanalýza spojila
          23 prací a posttraumatickou stresovou poruchu našla v průměru u 29 % lidí, kteří povodeň
          zažili. Rozpětí odhadu je široké, 19 až 40 %. Téměř celý rozptyl plyne ze skutečných rozdílů
          mezi studiemi, tedy z jiné povodně, jiného dotazníku a jiné doby od zaplavení. Průměr
          proto nelze přenést na lidi zasažené v Česku v září 2024. Srovnatelné
          české měření se dohledat nepodařilo.{" "}
          <SourceLink id={golitaleb}>(Golitaleb a kol. 2022)</SourceLink>
        </p>
        <p>
          Největší nejistotu mají výpočty škod v penězích. Přehled 47 modelů, které z hloubky
          vody a dalších údajů odhadují škodu, zjistil, že jejich autoři výsledek porovnali se
          skutečnou škodou jen ve 45 % případů. Skutečnou škodu navíc každý zapisuje jinak.
          Pojišťovna eviduje smluvené plnění, stát náklady na obnovu.{" "}
          <SourceLink id={gerl}>(Gerlová a kol. 2016)</SourceLink>{" "}
          <SourceLink id={merz}>(Merz a kol. 2010, oddíly 6.1 a 6.3)</SourceLink>
        </p>
        <p>
          Práce se rozcházejí i v tom, zda evropské škody po započtení růstu majetku klesají.
          Starší rozbor 31 zemí za roky 1970 až 2006 nenašel žádný trend. Novější databáze ukazuje
          pokles od roku 1950, ale od roku 1970 už ne průkazný. Rozdíl tak zčásti vysvětluje začátek
          sledovaného období. Pro odpověď článku z toho plyne, že pokles škod vztažených k majetku je
          doložený jen v delším pohledu a pro poslední desetiletí zůstává nejistý. Rozhodly by
          jednotně vedené záznamy škod s hodnotou majetku v každém rozlivu.{" "}
          <SourceLink id={barredo}>(Barredo 2009)</SourceLink>{" "}
          <SourceLink id={paprotny2018}>(Paprotny a kol. 2018, tabulka 1)</SourceLink>
        </p>

        <h2 id="vliv-oteplovani">Vliv oteplování</h2>
        <p>
          Teplejší vzduch pojme víc vodní páry, a při stejném proudění z něj proto může spadnout
          víc deště. Kolik vody tím přibylo konkrétní povodni, zjišťují badatelé srovnáním
          dvou výpočtů. Jeden popisuje dnešní klima, druhý klima bez skleníkových plynů, které
          přidal člověk. Dráha tlakové níže zůstává v obou stejná.{" "}
          <SourceLink id={athanase}>(Athanaseová a kol. 2024, metody)</SourceLink>{" "}
          <Link href="/mechanismy/termodynamika-a-dynamika-srazek/#mechanismus">Vodní pára, proudění a intenzita deště</Link>
        </p>

        <h3 id="nize-boris">Déšť a řeky v září 2024</h3>
        <p>
          Průtoky zesílilo oteplování víc než samotný déšť. Bez vlivu člověka by při stejné
          tlakové níži spadlo ve střední Evropě o 6 až 9 % méně srážek. Vrcholy řek by byly
          v průměru o 14 až 22 % nižší. Autoři vypočtené rozdíly deště a teploty přenesli na skutečná
          měření ze září 2024 a dvěma modely odtoku spočítali, kolik vody by řekami proteklo.
          Průměr pokrývá 484 povodí, kde průtok překročil hranici, na kterou řeka dosáhne v průměru
          jednou za 25 let.{" "}
          <SourceLink id={miersch}>(Miersch a kol. 2026)</SourceLink>
        </p>
        <FloodFigure
          id="graf-vliv-oteplovani"
          file="vliv-oteplovani"
          height={452}
          alt="Změna proti skutečnému klimatu v procentech podle dvou klimatických modelů. Déšť ve střední Evropě minus 9 a minus 6. Vrcholy řek v průměru 484 povodí minus 17 a minus 20. Opava v Krnově minus 12 a minus 18. Opavice v Krnově minus 11 a minus 18."
        >
          Čím víc vlevo kroužek leží, tím slabší by byla povodeň bez oteplování způsobeného
          člověkem. Prázdné a plné kroužky patří dvěma klimatickým modelům. Silná čára u průměru
          povodí spojuje výsledky dvou modelů odtoku, u krnovských řek 25 běhů jednoho klimatického
          modelu. Vše jsou výpočty. Hodnoty pro Krnov jsme přečetli z dat, která autoři
          zveřejnili, a vycházejí jen z jednoho modelu odtoku. CC BY 4.0.{" "}
          <SourceLink id={miersch}>(střední Evropa a data)</SourceLink>{" "}
          <SourceLink id={own}>(výpočet pro Krnov)</SourceLink>{" "}
          <a className="text-link" href={`${media}/krnov-prutoky-modely.csv`} download>vrcholy podle modelů (CSV)</a>
        </FloodFigure>
        <p>
          Pro Krnov z toho lze udělat názorný převod. Vrchol Opavy 455 metrů krychlových
          za sekundu by bez vlivu člověka klesl na 374 až 401. Podle vztahu mezi hladinou
          a průtokem, který ČHMÚ pro září 2024 použil, tomu odpovídá hladina o dva až tři
          decimetry nižší. Řeka by se tedy v Krnově vylila tak jako tak a průtok by se podobal
          červenci 1997. Převod je náš a předpokládá, že zeslabení průměrného denního průtoku
          platí i pro krátký vrchol.{" "}
          <SourceLink id={own}>(postup v bodě 6 skriptu)</SourceLink>{" "}
          <SourceLink id={chmuHydro}>(hladina a průtok)</SourceLink>{" "}
          <SourceLink id={miersch}>(data pro krnovské vodočty)</SourceLink>
        </p>
        <p>
          Další práce došla ke zvýšení srážek přibližně o 9 %. Použila však jeden ze dvou stejných
          klimatických modelů, takže shoda není zcela nezávislá. Obě práce navíc odpovídají na otázku,
          jak oteplení změnilo déšť z této konkrétní níže. Zda se kvůli němu podobné níže nad střední
          Evropou objevují častěji, neřeší.{" "}
          <SourceLink id={athanase}>(Athanaseová a kol. 2024, obr. 1)</SourceLink>{" "}
          <SourceLink id={miersch}>(srovnání obou postupů)</SourceLink>
        </p>

        <h3 id="zapadni-evropa-2021">Západní Evropa v červenci 2021</h3>
        <p>
          U menších řek je odhad vlivu člověka mnohem méně přesný. Pro déšť, který předcházel
          povodni na Ahru, vyšlo zesílení o 3 až 19 %. Pravděpodobnost takového deště vzrostla
          1,2krát až devětkrát. Povodí jsou malá, měření krátká a déšť se tam rok od roku hodně
          liší. Autoři proto vyhodnotili celou západní Evropu a pro samotné údolí Ahru
          vliv neurčili.{" "}
          <SourceLink id={tradowsky}>(Tradowsky a kol. 2023, abstrakt a oddíl 1)</SourceLink>
        </p>

        <h3 id="houston-2017">Zaplavené domy v Houstonu</h3>
        <p>
          Až k jednotlivým domům došel výpočet pro americký Houston. Hurikán Harvey tam v srpnu
          2017 zaplavil v okrese Harris přibližně 106 tisíc pozemků s domy. Bez změny klimatu by podle
          modelu záplavy zůstalo suchých 32 % z nich, pokud oteplení přidalo pětinu deště. Pokud
          přidalo 38 %, byla by to polovina. Podíl domů je tedy větší než podíl deště.{" "}
          <SourceLink id={smiley}>(Smiley a kol. 2022)</SourceLink>
        </p>
        <p>
          Houstonské číslo na Krnov přenést nejde. V okrese Harris má krajina i zástavba jiný tvar
          a podíl oteplení na dešti tam byl větší než v září 2024 ve střední Evropě. Příklad ale ukazuje, jaký výpočet v Česku chybí. Bylo by třeba pustit
          skutečnou a zeslabenou vlnu do modelu krnovských ulic a spočítat domy pod vodou v obou
          případech.{" "}
          <SourceLink id={smiley}>(model záplavy a jeho podmínky)</SourceLink>{" "}
          <SourceLink id={chmuFinal}>(model proudění v Krnově, kapitola 9)</SourceLink>
        </p>

        <h3 id="podil-na-ztratach">Podíl na evropských ztrátách</h3>
        <p>
          V součtu za celou Evropu je vliv dosavadní změny klimatu na škody malý. Klima od roku
          1950 zvýšilo škody i počet zasažených lidí o 8 % a počet obětí o 1 %. Na jihu Evropy, například
          v Bulharsku, Srbsku a Portugalsku, následky naopak zmenšilo, protože tam velkých průtoků
          ubylo.{" "}
          <SourceLink id={paprotny2025}>(Paprotny a kol. 2025, obr. 3 a 5)</SourceLink>
        </p>
        <p>
          Tento údaj neměří vliv člověka. Srovnává skutečné klima s klimatem kolem roku 1950
          a zahrnuje i přirozené kolísání. Pro 42 českých povodní ze stejných dat nám vyšlo zvýšení
          škod o 14 %. Sami autoři ale výsledkům pro Česko připisují nízkou jistotu, a proto na
          tomto čísle odpověď nestavíme.{" "}
          <SourceLink id={paprotny2025}>(míra jistoty podle zemí)</SourceLink>{" "}
          <SourceLink id={own}>(součet pro Česko)</SourceLink>
        </p>
        <p>
          Doložená cesta tedy v Česku končí u průtoku. Pro déšť i vrcholy řek ze září 2024 je vliv
          člověka vyčíslený. Pro rozliv, domy, škody a oběti ne. Z uvedených procent proto nelze
          odvodit, kolik ze 68 miliard korun připadá na oteplování.{" "}
          <SourceLink id={miersch}>(výsledky pro srážky a průtoky)</SourceLink>
        </p>

        <h2 id="vyhled">Výhled pro Česko</h2>
        <p>
          Bez nové ochrany by průměrná roční škoda z českých říčních povodní do konce století
          několikrát vzrostla. Pro globální oteplení o 1,5, 2 a 3 °C proti předindustriálnímu období ji
          vypočítal tým Společného výzkumného střediska Evropské komise. Spojil klimatické modely
          pro střední a velmi vysoké emise (RCP4.5 a RCP8.5) s modelem odtoku, mapami záplav
          a odhadem majetku. Průměrná roční škoda rozkládá vzácné velké povodně na všechny
          roky, v jednotlivém roce tedy obvykle nenastane.{" "}
          <SourceLink id={dottori}>(Dottori a kol. 2023, metody)</SourceLink>{" "}
          Jak se mají ve střední Evropě měnit nejvyšší denní úhrny srážek, rozebírá projekce{" "}
          <Link href="/projekce/nejdestivejsi-den/">Kolik může ve střední Evropě napršet za nejdeštivější den roku?</Link>
        </p>
        <FloodFigure
          id="graf-vyhled"
          file="vyhled"
          height={590}
          alt="Nahoře průměrná roční škoda v Česku v miliardách eur v cenách roku 2015. V letech 1981 až 2010 0,4, při oteplení o 1,5 stupně 1,0, o 2 stupně 1,3 a o 3 stupně 1,9 s rozpětím 1,0 až 3,2. Dole zasažení lidé v tisících za rok, 7, 10, 12 a 19."
        >
          Šrafované sloupce jsou střední výsledky modelů, svislá čára ukazuje jejich prostřední polovinu.
          Levý sloupec popisuje výpočet pro roky 1981 až 2010, nikoli sečtené skutečné škody.
          Ostatní platí pro konec století při uvedeném globálním oteplení a s hospodářským
          růstem podle Evropské komise.{" "}
          <SourceLink id={dottori}>(doplňkové tabulky S3 a S4)</SourceLink>
        </FloodFigure>
        <p>
          Růst škod nevzniká jen kvůli klimatu. Při oteplení o 3 °C vychází škoda přibližně čtyřapůlkrát
          vyšší než ve výpočtu pro roky 1981 až 2010, počet zasažených lidí asi 2,7krát. Do peněz se totiž promítá i předpoklad,
          že v zaplavovaném území bude dražší majetek. Výpočet zároveň předpokládá, že se ochrana
          nezlepší, což dosavadnímu vývoji v Evropě neodpovídá.{" "}
          <SourceLink id={dottori}>(předpoklady výpočtu)</SourceLink>{" "}
          <SourceLink id={paprotny2025}>(dosavadní účinek ochrany)</SourceLink>
        </p>
        <p>
          S novou ochranou by výsledek vypadal jinak. Nejúčinnější by v Česku byly plochy, kam se
          voda při povodni řízeně rozlije. Při oteplení o 3 °C by roční škodu snížily o 87 %
          s rozpětím 77 až 93 %. Zvýšení hrází by ji zmenšilo o 72 %. Úpravy budov vyšly
          ve středním výpočtu jen na 2 %, v části výpočtů však až na polovinu. Německá měření
          přitom ukazují, že jednotlivému domu pomohou znatelně.{" "}
          <SourceLink id={dottori}>(srovnání čtyř způsobů ochrany, doplňkové tabulky)</SourceLink>{" "}
          <SourceLink id={hudson}>(účinek opatření v domácnostech)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Spolehlivost odpovědi závisí na třech místech. Počty obětí jsou nejpevnější, liší se jen
          o jednotky podle toho, zda zahrnují pozdější úmrtí. Škody jsou odhady nákladů na obnovu
          a porovnávat je lze až po přepočtu cen, který pořadí povodní nezmění, ale jejich odstup
          ano. Nejslabší je spojení oteplování se škodou. U průtoku jej vyčíslují modely, u českých
          domů a obětí odhad chybí.{" "}
          <SourceLink id={puncochar}>(počty obětí a škody)</SourceLink>{" "}
          <SourceLink id={own}>(přepočty cen)</SourceLink>{" "}
          <SourceLink id={miersch}>(modely průtoku)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Rozbor nejistot měření a odhadů</summary>
          <p>
            <strong>Průtok a hladina.</strong> Při velké povodni teče voda i mimo koryto a samo koryto
            se mění. Vztah mezi hladinou a průtokem, změřený za běžných stavů, pak neplatí přesně.
            ČHMÚ proto vrchol Opavy v Krnově po výpočtech a kontrole odteklého množství opravil.
            Článek používá konečnou hodnotu. Náš převod zeslabeného průtoku na hladinu stojí na
            stejném vztahu a přebírá jeho chybu.{" "}
            <SourceLink id={chmuFinal}>(oddíl 2.5 a tabulka 6.2.1)</SourceLink>
          </p>
          <p>
            <strong>Rozliv a počty domů.</strong> ČSÚ vycházel z leteckých snímků, VÚV TGM a ČHMÚ
            z více druhů podkladů. Část snímků je společná, takže shoda obou map není nezávislým
            potvrzením. Soupis městských domů má jiný původ, zahrnuje však jen majetek města.{" "}
            <SourceLink id={csu}>(podklady ČSÚ)</SourceLink>{" "}
            <SourceLink id={krnovHouses}>(soupis města)</SourceLink>
          </p>
          <p>
            <strong>Škody.</strong> Součty sestavují kraje z hlášení a různé povodně hodnotily
            různé týmy. Chybí ušlý výdělek i zdravotní následky. Přepočet spotřebitelskými cenami
            předpokládá, že oprava silnice zdražovala stejně jako běžný nákup. Ceny staveb proto
            dávají pro rok 1997 škodu o pětinu vyšší. Přehled povodní také končí rokem 2013
            a pozdější menší povodně před rokem 2024 v něm nejsou. Obvyklá roční úroveň v grafu
            je tedy dolním odhadem.{" "}
            <SourceLink id={mmr}>(postup odhadu)</SourceLink>{" "}
            <SourceLink id={own}>(přepočty)</SourceLink>
          </p>
          <p>
            <strong>Oběti v delším období.</strong> České i evropské databáze čerpají ze zpráv
            v tisku a starších pramenů. Drobné události ze starší doby v nich chybějí častěji.
            Pokles v čase tím může být podceněný. Rozdělení na povodně z řek a z moře přebíráme
            z databáze HANZE. Smíšené události počítáme k moři.{" "}
            <SourceLink id={hanze}>(úplnost databáze)</SourceLink>{" "}
            <SourceLink id={brazdil2022}>(české záznamy)</SourceLink>
          </p>
          <p>
            <strong>Vliv člověka na povodeň.</strong> Výpočet drží dráhu tlakové níže beze změny,
            zanedbává tedy, že oteplení může měnit proudění. Rozdíly mezi modely nejsou úplným rozpětím
            nejistoty. Modely odtoku nepočítají s nádržemi a dalšími vodními stavbami. Vrchol denního průtoku Opavy
            v nich vychází vyšší než změřený, a proto používáme jen poměrnou změnu. Ta se u Krnova
            opírá o jeden model odtoku.{" "}
            <SourceLink id={miersch}>(metody a diskuse)</SourceLink>
          </p>
          <p>
            <strong>Výhled.</strong> Rozpětí vyjadřuje prostřední polovinu výsledků, čtvrtina
            výpočtů leží nad ním a čtvrtina pod ním. Zahrnuje rozdíly klimatických modelů, nikoli
            nejistotu map záplav, hodnoty majetku nebo hospodářského růstu. Přívalové povodně
            na malých potocích výpočet neobsahuje.{" "}
            <SourceLink id={dottori}>(metody)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Povodeň v září 2024 si v Česku vyžádala nejméně sedm životů a škodu 68 miliard korun.
            V cenách téhož roku to je asi polovina toho, co způsobily povodně v letech 1997
            a 2002. Domácnostem připadla šestina škod, víc nesly stát, podniky a obce. V Krnově
            hladina Opavy dosáhla 595 centimetrů. V zaplavené ploše tam stálo 1 881 domů, mezi
            městskými bytovými domy jich voda zasáhla 81 ze 103.{" "}
            <SourceLink id={seventh}>(oběti)</SourceLink>{" "}
            <SourceLink id={mmr}>(škody)</SourceLink>{" "}
            <SourceLink id={own}>(přepočet cen)</SourceLink>{" "}
            <SourceLink id={csu}>(domy v zaplavené ploše)</SourceLink>{" "}
            <SourceLink id={krnovHouses}>(městské domy)</SourceLink>
          </p>
          <p>
            O velikosti následků rozhoduje, kolik lidí a majetku je v dosahu vody, jak vysoko a jak
            rychle voda přijde a zda jsou na ni lidé připraveni. V evropském souboru zemřela většina obětí
            venku nebo v autě. V noci na Ahru to bylo naopak v domech. Rok po povodni mělo v Anglii
            příznaky posttraumatické poruchy 36 % lidí z vytopených domů proti 8 % nezasažených.
            Škodu v domě snížilo hlavně to, že v dolních patrech nebylo nic cenného.{" "}
            <SourceLink id={petrucci}>(oběti v Evropě)</SourceLink>{" "}
            <SourceLink id={rhein}>(oběti na Ahru)</SourceLink>{" "}
            <SourceLink id={waite}>(duševní zdraví)</SourceLink>{" "}
            <SourceLink id={hudson}>(ochrana domácností)</SourceLink>
          </p>
          <p>
            Obětí povodní z řek a přívalových dešťů v Evropě od poloviny 20. století ubylo téměř
            o třetinu, hlavně díky nižší zranitelnosti a lepším hrázím. Škody v penězích rostly
            s majetkem v zaplavovaném území. Zda klesají i po jeho započtení, není pro dobu
            po roce 1970 prokázané. Dobře připravená místa zvládla druhou povodeň lépe, výrazně
            větší voda však ochranu obvykle překonala. V Česku obětí mezi obdobími 1961 až 1990
            a 1991 až 2020 přibylo.{" "}
            <SourceLink id={hanze}>(databáze povodní)</SourceLink>{" "}
            <SourceLink id={paprotny2025}>(příčiny vývoje)</SourceLink>{" "}
            <SourceLink id={paprotny2018}>(škody podle majetku)</SourceLink>{" "}
            <SourceLink id={pairs2022}>(dvojice povodní)</SourceLink>{" "}
            <SourceLink id={brazdil2022}>(české oběti)</SourceLink>
          </p>
          <p>
            Bez oteplování způsobeného člověkem by v září 2024 spadlo o 6 až 9 % méně deště
            a vrcholy řek by byly v průměru o 14 až 22 % nižší. Opava by se v Krnově přesto vylila. Kolik domů by zůstalo suchých, nevíme. Chybí
            výpočet rozlivu zeslabené vlny v ulicích města. Při oteplení o 3 °C a bez nové ochrany by
            průměrná roční škoda v Česku vzrostla z 0,4 na 1,9 miliardy eur v cenách roku 2015.
            Plochy pro řízený rozliv by většině tohoto růstu zabránily.{" "}
            <SourceLink id={miersch}>(déšť a průtoky)</SourceLink>{" "}
            <SourceLink id={own}>(převod pro Krnov)</SourceLink>{" "}
            <SourceLink id={dottori}>(výhled a ochrana)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
