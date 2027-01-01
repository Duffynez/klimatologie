import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import { StudyCardsTable } from "./StudyCardsTable";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";
import { SourceLink } from "./SourceLink";

const media = "/media/projekce/sucho-a-pudni-vlhkost";
const observation = "/pozorovani/srazky-a-privalove-srazky/";
const mechanism = "/mechanismy/termodynamika-a-dynamika-srazek/";
const heatMechanism = "/mechanismy/mechanismy-vln-veder/";
const cook = "DOI_10_1029_2019EF001461";
const lindenlaub = "DOI_10_5194_esd_17_81_2026";
const lu = "DOI_10_1038_s41598_019_41196_z";
const rakovec = "DOI_10_1029_2021EF002394";
const samaniego = "DOI_10_1038_s41558_018_0138_5";
const trnka = "DOI_10_1016_j_agwat_2022_107460";
const swann = "DOI_10_1073_pnas_1604581113";
const hari = "DOI_10_1038_s41598_020_68872_9";
const rehor = "DOI_10_3390_atmos12070913";
const ipcc = "DOI_10_1017_9781009157896_013";

const dataFiles = [
  { href: `${media}/data.json`, label: "Převzaté hodnoty použité v grafech, s odkazem na původní práce" },
  { href: `${media}/graf.py`, label: "Vykreslení grafů" },
];

type FigureProps = { id: string; file: string; height: number; alt: string; children: ReactNode };

function Figure({ id, file, height, alt, children }: FigureProps) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      width={440}
      height={height}
      src={`${media}/${file}.svg`}
      alt={alt}>
      {children}{" "}
      <FigureFiles files={[
        { href: `${media}/data.json`, label: "data" },
        { href: `${media}/graf.py`, label: "skript" },
      ]} />
    </ArticleFigure>
  );
}

function RegionTable() {
  return (
    <StudyCardsTable>
      <caption>Kde se studie shodují na vysychání a kde ne</caption>
      <thead>
        <tr>
          <th scope="col">Oblast</th>
          <th scope="col">Cook a kol. 2020, 13 modelů CMIP6</th>
          <th scope="col">Lindenlaub a kol. 2026, 18 modelů CMIP6</th>
          <th scope="col">Lu a kol. 2019, 17 modelů CMIP5</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Středomoří</th>
          <td>Průkazné vysychání půdy a úbytek odtoku, už při nízkých emisích více než dvojnásobná četnost mimořádně suchého roku</td>
          <td>Největší posun k suchu ze všech oblastí, medián indexu při velmi vysokých emisích pod hranicí extrémního sucha</td>
          <td>Mezi oblastmi s největším nárůstem plochy silného sucha, změna vlhkosti půdy však převyšuje celkovou nejistotu výpočtů jen v malé části oblasti</td>
        </tr>
        <tr>
          <th scope="row">Střední, západní a východní Evropa</th>
          <td>Svrchní vrstva vysychá i tam, kde srážek přibývá, při nízkých emisích posun o jednu až dvě směrodatné odchylky v teplé části roku</td>
          <td>Vysychání slabší než ve Středomoří, ale stále zřetelné</td>
          <td>Patří do oblasti Evropa a Středomoří s největším nárůstem</td>
        </tr>
        <tr>
          <th scope="row">Západ Severní Ameriky</th>
          <td>Průkazné vysychání, při nízkých emisích dvoj- až trojnásobná četnost mimořádně suchého roku</td>
          <td>Studie tuto oblast v textu zvlášť nehodnotí</td>
          <td>Na jihozápadě USA vysychání místy převyšuje celkovou nejistotu výpočtů, mezi oblasti s největším nárůstem sucha ale západ Severní Ameriky nepatří</td>
        </tr>
        <tr>
          <th scope="row">Amazonie a jih Afriky</th>
          <td>Riziko mimořádně suchého roku roste až trojnásobně až čtyřnásobně</td>
          <td>Studie tuto oblast v textu zvlášť nehodnotí</td>
          <td>Jih Afriky a tropická Jižní Amerika mezi oblastmi s největším nárůstem</td>
        </tr>
        <tr>
          <th scope="row">Vysoké severní šířky</th>
          <td>Riziko mimořádně suchého roku klesá</td>
          <td>Šest ze sedmi oblastí s posunem k vlhku</td>
          <td>Severní Asie mezi oblastmi s nejmenším nárůstem</td>
        </tr>
        <tr>
          <th scope="row">Indie, východní Afrika, Argentina</th>
          <td>Riziko mimořádně suchého roku klesá</td>
          <td>Střední Afrika mezi oblastmi s posunem k vlhku</td>
          <td>Jižní Asie mezi oblastmi s nejmenším nárůstem</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

function StudyTable() {
  return (
    <StudyCardsTable>
      <caption>Studie použité v článku a jejich definice sucha</caption>
      <thead>
        <tr>
          <th scope="col">Studie</th>
          <th scope="col">Hlavní výsledek</th>
          <th scope="col">Veličina a definice</th>
          <th scope="col">Výchozí období</th>
          <th scope="col">Modely a scénáře</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <th scope="row">Cook a kol. 2020<small>celý svět</small></th>
          <td>Při vysokých emisích průkazné vysychání svrchní vrstvy na 58,1 % souše v dubnu až září</td>
          <td>Vlhkost svrchních 10 cm a celé půdy v modelu, změna v násobcích směrodatné odchylky. Mimořádně suchý rok je sušší než nejsušší desetina let výchozího období.</td>
          <td>1851–1880, kontrola s 1985–2014</td>
          <td>13 modelů CMIP6, čtyři scénáře SSP, 2071–2100</td>
        </tr>
        <tr>
          <th scope="row">Lindenlaub a kol. 2026<small>celý svět, 42 oblastí</small></th>
          <td>Extrémní sucho na 20–40 % zemědělských oblastí při velmi vysokých emisích</td>
          <td>Šestiměsíční index SPEI ze srážek a výparu referenční plochy, extrémní sucho pod −2</td>
          <td>1950–2014</td>
          <td>18 modelů CMIP6, tři scénáře SSP, 2080–2100</td>
        </tr>
        <tr>
          <th scope="row">Lu a kol. 2019<small>celý svět, 15 oblastí</small></th>
          <td>Plocha silného sucha z asi 11 % na 27–33 % souše</td>
          <td>Vlhkost svrchních 10 cm, silné sucho je měsíc pod desátým percentilem</td>
          <td>Práh z let 1900–2005, srovnání s 1976–2005</td>
          <td>17 modelů CMIP5, čtyři scénáře RCP, 2071–2100</td>
        </tr>
        <tr>
          <th scope="row">Samaniego a kol. 2018<small>Evropa</small></th>
          <td>Největší sucho za třicet let zasáhne 18,7 % Evropy při 1,5 K a 26,2 % při 3 K</td>
          <td>Vlhkost půdy do 2 m, sucho je index SMI pod 0,2</td>
          <td>1971–2000</td>
          <td>5 modelů CMIP5 a 4 hydrologické modely, úrovně oteplení 1,5 až 3 K</td>
        </tr>
        <tr>
          <th scope="row">Rakovec a kol. 2022<small>Evropa</small></th>
          <td>Sucha delší než 2018–2020 trvají při středních emisích průměrně asi 40 měsíců</td>
          <td>Sucho v kořenové zóně, index SMI pod 0,2</td>
          <td>1950–2020</td>
          <td>5 modelů CMIP5 s hydrologickým modelem mHM, střední a velmi vysoké emise, 2021–2099</td>
        </tr>
        <tr>
          <th scope="row">Trnka a kol. 2022<small>Česko</small></th>
          <td>Suchá plocha v červenci až září roste o 0,89 procentního bodu za deset let</td>
          <td>Podíl území, kde zásoba využitelné vody v půdě do 1 m klesne na polovinu nebo níž</td>
          <td>1956–2015</td>
          <td>5 regionálních modelů EURO-CORDEX a 5 modelů CMIP5, střední emise, 2021–2080</td>
        </tr>
        <tr>
          <th scope="row">Hari a kol. 2020<small>střední Evropa</small></th>
          <td>Při velmi vysokých emisích sedmkrát víc dvouletých such</td>
          <td>Letní index SPEI, dvouleté sucho je dvě léta po sobě se suchem na aspoň třetině území</td>
          <td>1766–2019 z měření, modely proti běhům jen s přirozenými vlivy</td>
          <td>11 modelů CMIP5, tři scénáře RCP, 2051–2100</td>
        </tr>
        <tr>
          <th scope="row">Řehoř a kol. 2021<small>Česko, minulost</small></th>
          <td>Plocha sucha v dubnu až červnu roste o 3,41 až 4,20 % území za deset let</td>
          <td>Vlhkost půdy do 1 m pod desátým percentilem, pět variant modelu SoilClim</td>
          <td>1961–2010</td>
          <td>Bez projekce, výpočet z měření 1961–2020</td>
        </tr>
        <tr>
          <th scope="row">Swann a kol. 2016<small>celý svět</small></th>
          <td>Podle PDSI sušší přes 70 % souše, podle srážek a výparu jen 37 %</td>
          <td>Index PDSI a rozdíl srážek a výparu</td>
          <td>Výchozí stav před zvýšením CO₂</td>
          <td>7 modelů zemského systému, idealizované zvýšení CO₂ na čtyřnásobek, v jednom modelu na dvojnásobek</td>
        </tr>
      </tbody>
    </StudyCardsTable>
  );
}

export function SoilMoistureDroughtProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p id="odpoved" className="article-prose__intro">
          Teplejší vzduch odebírá půdě a rostlinám více vody, takže půda může vysychat i tam, kde srážek neubývá.
          Ve srovnání 13 klimatických modelů vysychá na konci století při vysokých emisích svrchní vrstva půdy
          v teplé části roku na 58 % souše. Srážek přitom průkazně ubývá jen na čtvrtině souše. Nejvíc roste riziko
          mimořádně suchého roku na západě Severní Ameriky, v Amazonii, na jihu Afriky a v Evropě. V Evropě se dříve
          výjimečně suchý rok stává častějším už při nízkých emisích <SourceLink id={cook}>(Cook a kol. 2020, oddíly 3.3, 3.6 a 3.7)</SourceLink>.
        </p>
        <p>
          Článek vysvětluje, co vlastně znamená, že půda „vysychá“, jak se taková projekce počítá a proč se
          výsledky studií liší podle toho, co měří. Hlavní čísla pocházejí z jedné studie, která pro celý svět
          porovnala srážky, vlhkost půdy a odtok ve stejných modelech. Druhá a třetí světová studie používají
          jiný ukazatel sucha a jinou generaci modelů. Pro Evropu a Česko jsme vybrali studie, které vodu
          v půdě počítají podrobným hydrologickým modelem. Obsah projekce omezuje i to, co dnes dokážeme měřit.
          Dlouhé souvislé řady měření vlhkosti půdy na celé souši neexistují <SourceLink id={cook}>(Cook a kol. 2020, závěry)</SourceLink>.
        </p>

        <h2 id="vychozi-stav">Suchá půda se dnes většinou počítá, nikoli měří</h2>
        <p>
          Vlhkost půdy je množství vody v pórech mezi zrnky zeminy. Rozhoduje o tom, kolik vody mají rostliny
          k dispozici. Měří se čidly zakopanými v půdě a ze satelitu, který však vidí jen několik centimetrů pod
          povrchem. Měřicí stanice jsou řídké a jejich řady krátké. Studie o dlouhodobých změnách proto vlhkost
          půdy většinou počítají. Hydrologický model vezme naměřené srážky a teploty a den po dni z nich
          počítá, kolik vody do půdy přibylo a kolik z ní odešlo. Náš článek o měření vlhkosti půdy zatím chybí.
          Jak se měří srážky, které do výpočtu vstupují, ukazuje oddíl <a className="text-link" href={`${observation}#pozorovani`}>o pozorovaných srážkách</a>.
        </p>
        <p>
          Takto vypočítané řady sahají hluboko do minulosti. Oldřich Rakovec a jeho kolegové spočítali vodu
          v kořenové zóně evropských půd od roku 1766 do roku 2020. Za sucho považovali stav, kdy vlhkost půdy
          klesla pod pětinu svého obvyklého rozdělení. Sucho let 2018 až 2020 trvalo průměrně 12,2 měsíce
          a zasáhlo průměrně 35,6 % sledovaného území. Teplota byla v té době o 2,8 K nad průměrem, což je stejný rozdíl jako 2,8 °C, a srážek
          spadlo asi o 20 % méně <SourceLink id={rakovec}>(Rakovec a kol. 2022, abstrakt a oddíl 3)</SourceLink>.
        </p>
        <p>
          Trvání tohoto sucha je podle výpočtu druhé nejdelší od roku 1766. Delší bylo jen sucho let 1857 až 1860.
          Výpočet pro starší období stojí na rekonstruovaných teplotách a srážkách, od roku 1950 na staničních datech evropského souboru měření E-OBS. Ani v jednom případě nejde o přímé měření vlhkosti půdy <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 3)</SourceLink>.
        </p>
        <p>
          Pro Česko spočítali Miroslav Trnka a jeho kolegové vodu v půdě do hloubky jednoho metru z dat 268
          klimatologických a 787 srážkoměrných stanic. Sledovali podíl území, kde zásoba využitelné vody klesla na
          polovinu nebo níž. V letech 1956 až 2015 rostl tento podíl v dubnu až červnu o 0,57 procentního bodu
          za deset let. Trend je statisticky průkazný. V červenci až září vyšel trend vyšší, 1,93 bodu za deset
          let, ale kvůli velkému kolísání mezi roky průkazný nebyl <SourceLink id={trnka}>(Trnka a kol. 2022, obr. 3)</SourceLink>.
        </p>
        <p>
          Jaroslav Řehoř a jeho kolegové prověřili, jak výsledek závisí na nastavení modelu. Spočítali sucho v Česku
          za roky 1961 až 2020 v pěti variantách modelu SoilClim. Lišily se schématem výpočtu, údaji o půdě
          i meteorologickými vstupy. Pátá varianta stojí na reanalýze ERA5-Land, tedy na rekonstrukci počasí z
          měření pomocí modelu, a pokrývá až roky od 1981. Za sucho považovali stav, kdy vlhkost půdy do hloubky
          jednoho metru klesla pod
          desátý percentil let 1961 až 2010 pro daný den a místo <SourceLink id={rehor}>(Řehoř a kol. 2021, abstrakt a oddíl 2)</SourceLink>.
        </p>
        <p>
          Všechny varianty ukázaly v dubnu až červnu silný a statisticky průkazný nárůst plochy sucha. Ve čtyřech
          variantách se staničními daty činil 3,41 až 4,20 % území za deset let. V červenci až září byly trendy také
          kladné, průkazný však jen v jedné variantě. Největší rozsah sucha měla poslední dekáda 2011 až 2020, s výjimkou
          října až prosince. Rozdíly
          ve schématu výpočtu ovlivnily výsledek víc než rozdíly v údajích o půdě <SourceLink id={rehor}>(Řehoř a kol. 2021, tab. 1, oddíl 3 a závěry)</SourceLink>.
        </p>
        <p>
          Obě české studie tedy pro minulost ukazují nejzřetelnější nárůst sucha na jaře. Řehoř a kolegové to
          spojují s průkazným úbytkem srážek v dubnu až červnu, zatímco srážky v červenci až září rostly. Roční
          průměrná teplota v Česku rostla v letech 1961 až 2020 o 0,36 °C za deset let, roční úhrn srážek se téměř
          neměnil <SourceLink id={rehor}>(Řehoř a kol. 2021, diskuse)</SourceLink>.
        </p>

        <h2 id="co-ridi">O vysychání rozhoduje přísun vody a její odběr</h2>
        <p>
          Půda se chová jako nádrž. Doplňuje ji déšť a tající sníh. Vodu z ní odebírá výpar z povrchu, rostliny,
          které vodu nasávají kořeny a vypouštějí listy jako páru, a odtok do potoků a podzemní vody. Výpar
          a odběr vody rostlinami se dohromady nazývají evapotranspirace. Sucho v půdě tedy nevzniká jen
          nedostatkem srážek. Vzniká i tehdy, když odběr roste rychleji než přísun.
        </p>
        <p>
          Kolik vody může povrch odevzdat vzduchu, popisuje takzvaná potenciální evapotranspirace. Je to výpar
          z dobře zavlažené referenční plochy, například travního porostu. Závisí na teplotě, slunečním záření,
          vlhkosti vzduchu a větru. Teplejší vzduch pojme víc vodní páry, a proto z povrchu odebírá víc vody.
          Lukas Lindenlaub a jeho kolegové ukázali, že v 18 modelech roste potenciální evapotranspirace mnohem
          víc než srážky. Všech 18 modelů se při středních i velmi vysokých emisích shoduje, že celosvětová
          bilance mezi srážkami a potenciálním výparem klesá <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, abstrakt a oddíl 4.2)</SourceLink>.
        </p>
        <p>
          Benjamin Cook a jeho kolegové našli v modelech vysychání svrchní vrstvy půdy i v oblastech, kde srážek
          přibývá. Patří k nim sever a východ Evropy. Jako příčinu uvádějí rostoucí odběr vody výparem a rostlinami.
          Vysychání svrchní vrstvy je proto rozšířenější a shodnější než úbytek srážek <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.3)</SourceLink>.
        </p>
        <p>
          Proti tomu působí jeden děj, který vodu šetří. Při vyšší koncentraci CO₂ rostliny přivírají průduchy
          na listech, protože potřebný oxid uhličitý získají s menší ztrátou vody. Abigail Swannová a její
          kolegové porovnali sedm modelů zemského systému, v nichž koncentrace CO₂ stoupala o 1 % ročně až na
          čtyřnásobek. V jednom z nich se růst zastavil už na dvojnásobku. V průměru modelů se evapotranspirace
          téměř nezměnila, i když se oteplilo. Úspora vody
          v listech vyrovnala vyšší nárok teplejšího vzduchu <SourceLink id={swann}>(Swann a kol. 2016, abstrakt, obr. 2 a metody)</SourceLink>.
        </p>
        <p>
          Výsledek proto závisí na ukazateli. Index PDSI tu počítá odběr vody z teploty, energie, vlhkosti vzduchu
          a větru a s úsporou vody rostlinami nepočítá. Podle něj se v těchto modelech zhoršilo sucho na více než 70 % souše. Rozdíl srážek a výparu
          přímo z modelu, který úsporu obsahuje, ukázal zhoršení jen na 37 % souše. Obě veličiny se shodly na
          vysychání jihu Severní Ameriky, severovýchodu Jižní Ameriky a jihu Evropy <SourceLink id={swann}>(Swann a kol. 2016, obr. 1 a 4 a metody)</SourceLink>.
        </p>
        <p>
          Odkud se bere menší úhrn srážek v některých oblastech, vysvětluje
          oddíl <a className="text-link" href={`${mechanism}#oblasti-a-obdobi`}>o oblastech a obdobích se srážkami</a>.
          Samostatný článek o tom, jak teplota zvyšuje odběr vody z půdy, zatím nemáme. Opačný směr, tedy jak suchá
          půda zesiluje vedro, popisuje oddíl <a className="text-link" href={`${heatMechanism}#energie-a-voda`}>o energii a vodě na povrchu</a>.
          Pro projekci sucha jsou podstatné oba směry, protože se navzájem posilují.
        </p>

        <h2 id="vypocet">Klimatický model vede účet vody v každé vrstvě půdy</h2>
        <p>
          Pro budoucnost žádné měření neexistuje. Klimatický model proto rozdělí souš na pole a v každém poli
          vede účet vody v několika vrstvách půdy. Přičítá srážky a tání sněhu. Odečítá výpar, odběr vody
          rostlinami a odtok. Výsledkem je vlhkost svrchní vrstvy i celé půdy, jak ji model zachycuje. Hloubka
          půdy se mezi modely liší, například 3,57 m v modelu BCC a 12 m v modelu CNRM, kde se
          ale voda pohybuje jen do hloubky 8 m <SourceLink id={cook}>(Cook a kol. 2020, oddíly 2 a 3.3)</SourceLink>.
        </p>
        <Figure id="postup" file="vypocet" height={600} alt="Pět kroků od emisního scénáře přes vodní bilanci a změnu v násobcích směrodatné odchylky ke shodě modelů a výsledku">
Pět kroků výpočtu od emisního scénáře k podílu souše, na které půda průkazně vysychá.{" "}
          <FigureSource>Postup studie Cook a kol. (2020), oddíl 2. Míra shody R pochází z práce Knuttiho a Sedláčka (2013), na
          kterou studie odkazuje.</FigureSource>
        </Figure>
        <p>
          Cook a kolegové použili 13 modelů z mezinárodního porovnání klimatických modelů CMIP6.
          Jedenáct z nich spočítalo všechny čtyři scénáře. Scénáře popisují budoucí vývoj emisí od nízkých (scénář SSP1-2.6) přes střední
          (SSP2-4.5) a vysoké (SSP3-7.0) po velmi vysoké (SSP5-8.5). Podrobněji je popisuje{" "}
          <a className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">přehled scénářů</a>. Klimatická
          citlivost modelů, tedy oteplení po zdvojnásobení CO₂, se pohybuje od 2,6 do 5,6 K <SourceLink id={cook}>(Cook a kol. 2020, oddíl 2 a tab. 1)</SourceLink>.
        </p>
        <p>
          Výchozím obdobím jsou roky 1851 až 1880. Studie porovnává jejich průměr s průměrem let 2071 až 2100.
          V letech 2071 až 2100 je svět podle mediánu modelů teplejší o 2,1 K při nízkých, 3,0 K při středních,
          3,9 K při vysokých a 4,9 K při velmi vysokých emisích. Oteplení se mezi modely překrývá, hlavně
          u dvou vyšších scénářů <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.1)</SourceLink>.
        </p>
        <p>
          Vlhkost půdy se v modelech udává v různých jednotkách a různých hloubkách. Studie ji proto převádí na
          násobky směrodatné odchylky. Směrodatná odchylka udává, jak moc se vlhkost obvykle mění mezi roky ve
          výchozím období. Posun o jednu směrodatnou odchylku k suchu znamená, že průměrný budoucí rok je stejně suchý
          jako dříve poměrně suchý rok. Každý model má stejnou váhu, i když spočítal víc běhů. Pole modelů
          se před srovnáním převádějí na společnou síť 1,5° <SourceLink id={cook}>(Cook a kol. 2020, oddíl 2)</SourceLink>.
        </p>
        <p>
          Za průkaznou považuje studie změnu, u které je posun velký vůči rozdílům mezi modely i vůči kolísání
          mezi roky. Míra shody R musí dosáhnout aspoň 0,90. Hodnoceny jsou dvě poloviny roku, duben až září
          a říjen až březen. Na severní polokouli je duben až září teplá polovina roku <SourceLink id={cook}>(Cook a kol. 2020, oddíl 2)</SourceLink>.
        </p>

        <h2 id="plocha">Svrchní vrstva půdy vysychá na větší ploše, než ubývá srážek</h2>
        <Figure id="graf" file="plocha-vysychani" height={470} alt="Sloupcový graf podílu souše s průkazným úbytkem srážek, vlhkosti půdy a odtoku v dubnu až září 2071–2100 a vlhkosti svrchní vrstvy podle scénáře">
          Podíl souše, na které 13 modelů průkazně počítá úbytek, duben až září, 2071–2100 oproti 1851–1880.{" "}
          <FigureSource>Cook a kol. (2020), oddíl 3.6.</FigureSource>
        </Figure>
        <p>
          Při vysokých emisích ubývá v dubnu až září průkazně srážek na 25,1 % souše. Svrchních 10 cm půdy
          průkazně vysychá na 58,1 % souše, tedy na více než dvojnásobné ploše. Celá půda v modelu vysychá na
          43,4 % souše. Povrchový odtok ubývá na 35,5 % a celkový odtok na 32,3 % souše <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.6)</SourceLink>.
        </p>
        <p>
          Plocha vysychání svrchní vrstvy roste s emisemi. Při nízkých emisích je to 47,7 % souše, při velmi
          vysokých 62,1 %. Hodnotu pro střední emise studie uvádí jen v obrázku, proto ji graf neobsahuje. Plocha
          vysychání celé půdy se mezi scénáři prakticky nemění. Silnější emise tedy plochu vysychání celé půdy
          nerozšiřují <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.6)</SourceLink>.
        </p>
        <p>
          Proč celá půda vysychá na menší ploše než svrchní vrstva? Hlubší vrstvy reagují pomaleji a déle si pamatují
          dřívější srážky. Rostliny při vyšší koncentraci CO₂ šetří vodou a její odběr z hloubky klesá. Studie však
          upozorňuje, že tato úspora neplatí všude a pro všechny typy vegetace <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.3)</SourceLink>.
        </p>
        <p>
          V přepočtu na celý rok jsou úbytky vlhkosti půdy rozšířené na každém kontinentu. Roční odtok ubývá
          mimo jiné v Evropě. Ubývá ho i proto, že místo sněhu, který by odtekl při jarním tání, padá déšť <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.8)</SourceLink>.
        </p>

        <h2 id="intenzita">S emisemi roste hlavně síla vysychání</h2>
        <p>
          Ani nízké emise vysychání nezastaví. Při nízkých emisích se na velké části západu Severní Ameriky
          a Evropy posune průměrná vlhkost svrchní vrstvy v teplé části roku o jednu až dvě směrodatné odchylky
          k suchu. Takový průměrný rok by ve výchozím období patřil k sušším <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.3)</SourceLink>.
        </p>
        <Figure id="sila" file="intenzita" height={430} alt="Rozpětí úbytku povrchového odtoku ve Středomoří a násobky četnosti mimořádně suchého roku při nízkých a vyšších emisích">
          A: úbytek povrchového odtoku ve Středomoří v dubnu až září. B: kolikrát častěji nastane rok sušší než
          nejsušší desetina let 1851–1880.{" "}
          <FigureSource>Cook a kol. (2020), oddíly 3.6 a 3.7.</FigureSource>
        </Figure>
        <p>
          Rozdíl mezi scénáři se nejlépe ukáže ve Středomoří. Povrchový odtok tam v dubnu až září ubývá při
          nízkých emisích o 10 až 20 %. Při vysokých a velmi vysokých emisích ubývá o 30 až 60 % i víc. Plocha
          vysychání se tedy mezi scénáři mění méně než jeho síla <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.6)</SourceLink>.
        </p>
        <p>
          Studie počítala i mimořádně suchý rok. Je to rok sušší než nejsušší desetina let ve výchozím období.
          Ve výchozím klimatu tedy přicházel přibližně jednou za deset let. Na konci století roste jeho četnost
          v nejvíc postižených oblastech až o 200 až 300 %, tedy na trojnásobek až čtyřnásobek. Patří k nim
          západ Severní Ameriky, jih Afriky, Amazonie a Evropa <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.7)</SourceLink>.
        </p>
        <p>
          Už při nízkých emisích se četnost mimořádně suchého roku zvyšuje o více než 100 %, tedy více než
          dvojnásobně. Platí to pro části západu Severní Ameriky, Amazonie, jihu Afriky, Evropy a Středomoří.
          Na západě Severní Ameriky roste při nízkých emisích četnost mimořádného sucha půdy i povrchového odtoku
          o 100 až 200 % <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.7 a závěry)</SourceLink>.
        </p>
        <p>
          Mimořádně suché roky přibývají někdy i tam, kde se průměr posouvá k vlhku. Příkladem je odtok ve
          východní Africe. Souvisí to s tím, že se v modelech zvětšuje i kolísání mezi roky <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.7)</SourceLink>.
        </p>

        <h2 id="oblasti">Středomoří patří ve všech třech studiích k nejpostiženějším oblastem</h2>
        <p>
          Vysychání nepostihne celou souš stejně. Tři světové studie s různými ukazateli a dvěma generacemi modelů
          se shodují v tom, že Středomoří patří k nejvíc postiženým oblastem. Studie Cooka a Lua navíc shodně
          řadí mezi nejvíc postižené tropickou Jižní Ameriku a jih Afriky. Západ Severní Ameriky k nim přidává jen
          Cook. Lu nachází zřetelné vysychání místy na jihozápadě USA. Třetí studie tyto oblasti v textu zvlášť
          nehodnotí <SourceLink id={cook}>(Cook a kol. 2020, oddíly 3.3 a 3.7)</SourceLink> <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl 4.2)</SourceLink> <SourceLink id={lu}>(Lu a kol. 2019, oddíl Results)</SourceLink>.
        </p>
        <RegionTable />
        <p>
          Lindenlaub a kolegové rozdělili souš na 42 oblastí. Ve 32 z nich se klima posouvá k suchu. V sedmi
          oblastech se posouvá k vlhku a šest z nich leží ve vysokých zeměpisných šířkách. Ve Středomoří klesne
          medián indexu sucha při velmi vysokých emisích na konci století pod hodnotu −2. Rok, který byl dříve
          mezi nejsuššími 2,3 %, by se tak stal obvyklým <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl 4.2)</SourceLink>.
        </p>
        <p>
          Studie zvlášť sledovala 11 oblastí důležitých pro sklizně. Devět z nich se posouvá k suchu. Ve
          střední a západní Evropě, východní Evropě a západní Sibiři je vysychání slabší než ve Středomoří,
          ale stále zřetelné <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl 4.2 a diskuse)</SourceLink>.
        </p>
        <p>
          Kde vysychání nehrozí? Cook a kolegové našli pokles rizika mimořádně suchého roku ve vysokých severních
          šířkách, v Indii, ve východní Africe a v Argentině. Lu a jeho kolegové našli nejmenší nárůst sucha
          v jižní a jihovýchodní Asii, severní Asii a střední Africe <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.7)</SourceLink> <SourceLink id={lu}>(Lu a kol. 2019, oddíl Results)</SourceLink>.
        </p>

        <h2 id="extremni-sucho">Silné sucho zasáhne na konci století větší část souše než dnes</h2>
        <p>
          Druhá světová studie se ptá jinak. Lindenlaub a kolegové použili index SPEI. Ten porovnává srážky
          s potenciálním výparem za posledních šest měsíců a výsledek vyjadřuje vůči rozdělení let 1950 až 2014.
          Hodnota −2 a nižší znamená extrémní sucho. V referenčním období se vyskytovalo ve 2,3 % měsíců. Studie
          použila 18 modelů CMIP6, z každého vývojového pracoviště jeden <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl metod a tab. 1)</SourceLink>.
        </p>
        <Figure id="druha-studie" file="druha-studie" height={300} alt="Největší podíl plochy zemědělsky významných oblastí s extrémním suchem v letech 2080–2100 podle scénářů">
          Největší podíl plochy zemědělsky významných oblastí s extrémním suchem během roku, 2080–2100.{" "}
          <FigureSource>Lindenlaub a kol. (2026), abstrakt, oddíl 4.2 a závěry.</FigureSource>
        </Figure>
        <p>
          V zemědělsky významných oblastech zasáhne extrémní sucho na konci století při velmi vysokých emisích
          20 až 40 % plochy. Při středních emisích je to nejvýš 20 % a při nízkých nejvýš 10 %. Oteplení je
          v těchto scénářích 4,4, 2,7 a 1,8 °C. Největší plochu sucho zabírá na podzim severní polokoule <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, abstrakt a oddíl 4.2)</SourceLink>.
        </p>
        <p>
          Třetí studie pochází od J. Lua a jeho kolegů. Použila starší generaci modelů CMIP5 a vlhkost svrchních
          10 cm půdy. Silné sucho je měsíc, ve kterém vlhkost klesne pod desátý percentil let 1900 až 2005. Takový
          měsíc tedy dříve přicházel jednou za deset let. Studie porovnává roky 2071 až 2100 s lety 1976 až 2005
          v 17 modelech <SourceLink id={lu}>(Lu a kol. 2019, oddíl Methods)</SourceLink>.
        </p>
        <p>
          V průměru modelů zasahovalo silné sucho v letech 1976 až 2005 asi 11 % souše. Na konci století to je
          27 % při nízkých emisích a 33 % při velmi vysokých. Dva prostřední scénáře dávají 29 a 32 %. Rozdíl mezi
          scénáři je tedy menší než rozdíl proti dnešku <SourceLink id={lu}>(Lu a kol. 2019, obr. 3)</SourceLink>.
        </p>
        <p>
          Lu a kolegové rozložili nejistotu výsledku na části. Po celé století připadá přes 80 % nejistoty na
          rozdíly mezi modely. Do roku 2030 je druhým zdrojem přirozené kolísání a po něm volba scénáře. U teploty
          je to naopak, tam na konci století převažuje scénář. Směrodatná odchylka mezi 17 modely činí 10,4 %
          plochy, mezi čtyřmi scénáři jen 4,2 % <SourceLink id={lu}>(Lu a kol. 2019, oddíl Results)</SourceLink>.
        </p>

        <h2 id="evropa">Evropu čekají delší sucha a více suchých měsíců</h2>
        <p>
          Pro Evropu máme dvě studie, které počítají vodu v půdě podrobným hydrologickým modelem. Klimatické
          modely dodávají teploty a srážky. Hydrologický model z nich na jemné síti počítá vodu v půdě. Za sucho
          obě studie považují stav, kdy vlhkost klesne pod pětinu svého obvyklého rozdělení <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl metod)</SourceLink> <SourceLink id={samaniego}>(Samaniego a kol. 2018, oddíl Methods)</SourceLink>.
        </p>
        <Figure id="evropa-trvani" file="evropa-trvani" height={330} alt="Průměrné trvání sucha 2018–2020 a rozpětí trvání delších suchů v projekcích pro střední a velmi vysoké emise">
          Trvání sucha v kořenové zóně. Kosočtverec je výpočet z měřených dat za roky 2018–2020, čáry jsou rozpětí
          projekcí pro roky 2021–2099.{" "}
          <FigureSource>Rakovec a kol. (2022), oddíl 3 a obr. 4.</FigureSource>
        </Figure>
        <p>
          Rakovec a kolegové hledali v projekcích sucha delší než to v letech 2018 až 2020. Použili pět
          klimatických modelů CMIP5, z každého jeden běh. Při středních emisích (scénář RCP4.5) trvají taková sucha
          průměrně asi 40 měsíců, s rozpětím 25 až 60 měsíců. Při velmi vysokých emisích (RCP8.5) se jejich trvání
          téměř zdvojnásobí, s rozpětím 25 až 180 měsíců <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 3)</SourceLink>.
        </p>
        <p>
          Nejdelší sucho trvá v projekcích až 100 měsíců při středních a až 300 měsíců při velmi vysokých
          emisích. Při velmi vysokých emisích jsou sucha delší ve všech pěti modelech. Průměrně zasahují 41 %
          a 43 % území. Vyšší četnost takových suchů studie potvrdit nemohla, protože výpočty
          končí rokem 2100 <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 3)</SourceLink>.
        </p>
        <p>
          Na četnost se zaměřili Vittal Hari a jeho kolegové. Sledovali dvě suchá léta po sobě ve střední Evropě.
          Nepočítali vodu v půdě, ale index SPEI ze srážek a potenciálního výparu v červnu až srpnu. Léto je suché,
          když index klesne pod hodnotu, která přichází jednou za deset let. Dvouleté sucho vyžaduje, aby v obou
          letech zasáhlo aspoň třetinu území <SourceLink id={hari}>(Hari a kol. 2020, oddíl Methods)</SourceLink>.
        </p>
        <p>
          Léta 2018 a 2019 byla takovým dvouletým suchem bez obdoby za posledních 254 let. Suchem bylo zasaženo
          téměř 50 % území. Druhé největší dvouleté sucho v letech 1949 a 1950 zasáhlo asi 33 % <SourceLink id={hari}>(Hari a kol. 2020, oddíl Results a obr. 2)</SourceLink>.
        </p>
        <p>
          V 11 modelech CMIP5 je dvouletých such v letech 2051 až 2100 při velmi vysokých emisích sedmkrát víc než
          v bězích jen s přirozenými vlivy. Při středních emisích jich je téměř o polovinu méně než při velmi
          vysokých. Při nízkých emisích jich je zanedbatelně málo <SourceLink id={hari}>(Hari a kol. 2020, abstrakt a oddíl Results)</SourceLink>.
        </p>
        <Figure id="evropa-urovne" file="evropa-urovne" height={330} alt="Počet měsíců sucha za rok ve třech evropských oblastech při oteplení o 1,5, 2 a 3 K">
          Medián 60 výpočtů, práh sucha z let 1971–2000.{" "}
          <FigureSource>Samaniego a kol. (2018), tab. 1.</FigureSource>
        </Figure>
        <p>
          Luis Samaniego a jeho kolegové kombinovali pět klimatických modelů se čtyřmi hydrologickými modely.
          Výsledek vztáhli k úrovni globálního oteplení vůči letům 1881 až 1910. Ve Středomoří připadalo v letech
          1971 až 2000 na rok 2,1 měsíce sucha. Při oteplení o 3 K by to bylo 5,6 měsíce <SourceLink id={samaniego}>(Samaniego a kol. 2018, tab. 1)</SourceLink>.
        </p>
        <p>
          V kontinentální oblasti roste počet měsíců sucha z 2,0 na 3,9 za rok. V atlantské
          oblasti je to z 2,0 na 3,8. Studie uvádí pro počet měsíců v oblastech jen medián. Rozdělení
          jednotlivých výpočtů ukazuje pouze pro plochu a trvání sucha v celé Evropě <SourceLink id={samaniego}>(Samaniego a kol. 2018, tab. 1 a obr. 1)</SourceLink>.
        </p>
        <p>
          Největší sucho za třicet let zasáhne při oteplení o 1,5 K v mediánu 18,7 % území Evropy. Při 3 K je to
          26,2 %, tedy o 40 % víc. Nejistotu tohoto nárůstu studie udává jako ±24 %, tedy na obě strany od uvedené hodnoty <SourceLink id={samaniego}>(Samaniego a kol. 2018, abstrakt a obr. 1)</SourceLink>.
        </p>

        <h2 id="cesko">V Česku sucho přibývá hlavně v létě</h2>
        <p>
          Trnka a kolegové počítali vodu v půdě modelem SoilClim na síti 500 metrů. Pro roky 2021 až 2080 použili
          pět dvojic regionálních modelů z mezinárodního srovnání EURO-CORDEX a pět globálních modelů CMIP5 při středních emisích. Globální
          modely vybrali ze 40 modelů CMIP5 <SourceLink id={trnka}>(Trnka a kol. 2022, oddíl metod)</SourceLink>.
        </p>
        <p>
          Regionální modely dávají pro roky 2021 až 2080 oproti 1981 až 2010 oteplení o 1,5 °C a nárůst ročních
          srážek asi o 10 %. Letní srážky se v nich většinou nemění. Přesto všechny projekce ukazují delší a plošně
          rozsáhlejší epizody sucha. Deset nejhorších epizod je téměř dvakrát rozsáhlejších a delších <SourceLink id={trnka}>(Trnka a kol. 2022, oddíl výsledků)</SourceLink>.
        </p>
        <Figure id="cesko-trend" file="cesko" height={330} alt="Trend podílu území Česka se suchou půdou v letech 1956–2080 pro duben až červen a červenec až září při různé zásobě vody v půdě">
          Trend podílu území se zásobou využitelné vody na polovině nebo níž. Řada spojuje výpočet z měření
          1956–2015 a projekci 2021–2080 z pěti regionálních modelů. Bod je dnešní půda, pás rozpětí půdy
          s o 40 % nižší až vyšší zásobou vody.{" "}
          <FigureSource>Trnka a kol. (2022), obr. 8.</FigureSource>
        </Figure>
        <p>
          Spojená řada let 1956 až 2080 ukazuje v červenci až září růst suché plochy o 0,89 procentního bodu
          za deset let. Tento trend je statisticky průkazný. V dubnu až červnu vychází jen 0,07 bodu a průkazný
          není. Sucho tedy přibývá hlavně ve druhé polovině vegetačního období <SourceLink id={trnka}>(Trnka a kol. 2022, obr. 8)</SourceLink>.
        </p>
        <p>
          Autoři počítali i s půdou, která udrží více nebo méně vody. Půda, která udrží o 40 % víc vody, zmírní trend
          na 0,72 bodu za deset let, ale nezastaví ho. Půda s o 40 % menší zásobou vede k trendu 0,83 bodu. Podle
          závěrů studie ani vyšší zásoba vody v půdě klimatický signál nepřekryje <SourceLink id={trnka}>(Trnka a kol. 2022, obr. 8 a závěry)</SourceLink>.
        </p>
        <p>
          Když autoři použili výstupy globálních modelů přímo, vyšly trendy zhruba dvojnásobné a výrazné
          i v dubnu až červnu. Výsledek tedy citlivě závisí na tom, které modely a jaký postup převodu se použijí <SourceLink id={trnka}>(Trnka a kol. 2022, doplňkový obr. 2)</SourceLink>.
        </p>

        <p>
          Co sucho znamená pro úrodu, lesy a studny, sledují mezi důsledky články{" "}
          <a className="text-link" href="/dusledky/horko-sucho-a-vynos-psenice/">Horko, sucho a výnos pšenice</a>,{" "}
          <a className="text-link" href="/dusledky/sucho-a-odumirani-smrku/">Sucho a odumírání smrků</a> a{" "}
          <a className="text-link" href="/dusledky/sucho-a-voda-ve-studnich/">Sucho a voda ve studních</a>. Tento článek zůstává u vody v půdě.
        </p>

        <h2 id="srovnani-s-merenim">Vlhkost půdy v modelech zatím nelze dobře ověřit</h2>
        <p>
          Projekci lze ověřit jen nepřímo. Zkoumá se, zda modely správně vystihují dnešní klima a dosavadní změny.
          Lindenlaub a kolegové porovnali 18 modelů s reanalýzou ERA5 za roky 1980 až 2014. Reanalýza je
          rekonstrukce stavu atmosféry z měření pomocí předpovědního modelu <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl 4.1)</SourceLink>.
        </p>
        <Figure id="srovnani" file="srovnani-s-merenim" height={300} alt="Pásma korelace prostorového rozložení veličin mezi modely a reanalýzou ERA5">
          Korelace prostorového rozložení mezi modely a ERA5, 1980–2014. Hodnota 1 znamená stejný vzor.{" "}
          <FigureSource>Lindenlaub a kol. (2026), oddíl 4.1 a obr. 2.</FigureSource>
        </Figure>
        <p>
          Teplotu, sluneční záření, tlak a potenciální výpar vystihuje většina modelů velmi dobře, s korelací
          rozložení nad 0,8. U potenciálního výparu to platí pro 12 z 18 modelů. Srážky jsou slabší, s korelací
          0,6 až 0,8. Vlhkost svrchní vrstvy půdy a vítr mají u většiny modelů korelaci pod 0,6 <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl 4.1)</SourceLink>.
        </p>
        <p>
          Slabá shoda u vlhkosti půdy nemusí znamenat jen chybu modelů. Satelitní produkt vlhkosti půdy se s ERA5
          neshodoval lépe než modely. Autoři proto vlhkost půdy v modelech hodnotit nemohli. Navíc se srážkové soubory CRU a ERA5 výrazně liší, a tak studie modely podle srážek neřadila <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl 4.1 a závěry)</SourceLink>.
        </p>
        <p>
          Cook a kolegové uvádějí, že nová generace modelů není ve srovnání s měřením teploty a srážek zřetelně
          lepší než předchozí. Chybějí dlouhé řady měření vlhkosti půdy. Výpar, vegetace a srážky jsou měřením
          omezené jen slabě. Ve středomořských oblastech je však dosavadní pozorovaný úbytek srážek v souladu
          s modely <SourceLink id={cook}>(Cook a kol. 2020, závěry)</SourceLink>.
        </p>
        <p>
          Pro Evropu ukázali Rakovec a kolegové další slabinu. V historických bězích klimatických modelů nevzniklo
          žádné sucho tak silné jako sucho let 2018 až 2020. Nelze proto vyloučit, že modely taková sucha
          podceňují. To je naše interpretace, nikoli závěr studie <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 3)</SourceLink>.
        </p>
        <p>
          Lu a kolegové porovnali změnu vlhkosti půdy s celkovou nejistotou výpočtů. Ta spojuje přirozené kolísání,
          rozdíly mezi modely a rozdíly mezi scénáři. Poměr signálu k šumu je velikost změny dělená odmocninou
          z této nejistoty. Hodnota pod −1 znamená, že vysychání nejistotu převyšuje. Na konci století to platí jen
          ve velmi malé části Středomoří a Evropy, na jihozápadě USA a na jihu Afriky. Žádná oblast nedosáhla
          zřetelného zvlhčení <SourceLink id={lu}>(Lu a kol. 2019, oddíl Results)</SourceLink>.
        </p>

        <h2 id="rozdily-studii">Výsledky studií se liší hlavně tím, co nazývají suchem</h2>
        <p>
          Studie se liší hlavně tím, co nazývají suchem. Vlhkost svrchní vrstvy půdy reaguje rychle na výpar.
          Vlhkost celé půdy reaguje pomaleji. Index SPEI nepopisuje vodu v půdě, ale rozdíl srážek a potenciálního
          výparu. Proto se nedají čísla jednoduše porovnat. Rozdílná jsou i výchozí období a definice prahu.
        </p>
        <StudyTable />
        <p>
          Volba výchozího období má velký vliv. Cook a kolegové zopakovali výpočet s výchozím obdobím 1985 až 2014.
          Úbytek srážek ve Středomoří, Amazonii a Střední Americe pak při nízkých a středních emisích přestal být
          průkazný. Úbytek vlhkosti půdy a odtoku v budoucnu zůstal průkazný. Podle autorů samo snižování emisí
          nestačí a je potřeba se přizpůsobit <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.9)</SourceLink>.
        </p>
        <p>
          Starší generace modelů dává podobný obraz. Cook a kolegové porovnali výsledky se 17 modely CMIP5 a znaménko
          změny se většinou shoduje. Rozdíly jsou například v celkové vlhkosti půdy na Aljašce a v odtoku v Amazonii.
          Srážky ve východní Evropě v teplé části roku se v nové generaci mění v úbytek <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.5)</SourceLink>.
        </p>
        <p>
          Zpráva Mezivládního panelu pro změnu klimatu (IPCC) z roku 2021 tyto i další studie hodnotí souhrnně podle oblastí. Pro západní a střední Evropu,
          kam Česko patří, uvádí u zemědělského sucha při oteplení o 1,5 °C nízkou jistotu, protože signál je
          nejednotný. Při 2 °C a 4 °C uvádí střední jistotu nárůstu, hlavně v létě, podle vlhkosti svrchní vrstvy
          půdy a indexu SPEI. Celková vlhkost půdy v modelech CMIP6 tam dává nejednotné trendy <SourceLink id={ipcc}>(IPCC 2021, kapitola 11, tab. 11.18)</SourceLink>.
        </p>
        <p>
          Pro Středomoří uvádí zpráva při 2 °C vysokou jistotu nárůstu sucha a při 4 °C ho označuje za velmi
          pravděpodobný. Ve východní a severní Evropě je jistota při všech úrovních oteplení nízká. Zpráva
          souhrnně uvádí, že nárůst zemědělského sucha v projekcích silně ovlivňuje rostoucí výparný požadavek
          atmosféry <SourceLink id={ipcc}>(IPCC 2021, kapitola 11, souhrn oddílu o suchu a tab. 11.18)</SourceLink>.
        </p>
        <p>
          Nejdůležitější je, co mají výsledky společné. Studie s různými ukazateli, generacemi modelů a výchozími
          obdobími se shodují v tom, že sucho na souši přibývá, že Středomoří patří k nejpostiženějším oblastem
          a že s vyššími emisemi je sucho silnější. Shoda nezávislých postupů má větší váhu než opakování jedné studie.
        </p>

        <h2 id="nejistoty">Na čem spolehlivost odpovědi závisí</h2>
        <p>
          Směr změny je doložen několika nezávislými studiemi. Velikost změny je nejistější. Nejvíc ji ovlivňují
          rozdíly mezi modely, potom volba ukazatele sucha a výchozího období. Vlhkost půdy v modelech nelze
          dobře ověřit, protože chybějí dlouhé řady měření <SourceLink id={lu}>(Lu a kol. 2019, oddíl Results)</SourceLink> <SourceLink id={cook}>(Cook a kol. 2020, závěry)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            <strong>Rozdíly mezi modely.</strong> U plochy silného sucha připadá přes 80 % nejistoty na rozdíly
            mezi modely, a to po celé století. Modely se liší například hloubkou půdy.
            Celková vlhkost půdy je nejistější než vlhkost svrchní vrstvy a hydrologie modelů CMIP5 je
            zjednodušená <SourceLink id={lu}>(Lu a kol. 2019, oddíly Results a Discussion)</SourceLink> <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.3)</SourceLink>.
          </p>
          <p>
            <strong>Odezva rostlin na CO₂.</strong> Jak moc rostliny při vyšší koncentraci CO₂ šetří vodou, je
            nejisté. Ukazatele, které tuto úsporu neobsahují, mohou vysychání přeceňovat. Index SPEI ji neobsahuje,
            protože počítá potenciální výpar referenční plochy <SourceLink id={swann}>(Swann a kol. 2016, abstrakt)</SourceLink> <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl metod)</SourceLink>.
          </p>
          <p>
            <strong>Ukazatel a výchozí období.</strong> Index SPEI vyjadřuje vzácnost stavu, nikoli fyzikální
            množství vody v půdě. Ve stejné studii vlhkost půdy klesá v Evropě a Jižní Americe, v suchých oblastech
            však neklesá. Při jiném výchozím období se mění i průkaznost úbytku srážek <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, diskuse)</SourceLink> <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.9)</SourceLink>.
          </p>
          <p>
            <strong>Malý počet výpočtů pro Evropu.</strong> Projekce vícelých suchů stojí na pěti modelech, z každého
            jen na jednom běhu. Vyšší četnost studie potvrdit nemohla, protože výpočty končí rokem 2100 a sucha v nich
            trvají dlouho. V historických bězích nebylo žádné sucho tak intenzivní jako v letech 2018 až 2020 <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 3)</SourceLink>.
          </p>
          <p>
            <strong>Česká projekce.</strong> Model SoilClim nepočítá se zpětnou vazbou mezi půdou a atmosférou.
            Využití krajiny je v něm neměnné podle stavu z roku 2006. Projekce pokrývá jen střední emise
            a výsledky s globálními modely vycházejí asi dvakrát silnější <SourceLink id={trnka}>(Trnka a kol. 2022, diskuse a doplňkový obr. 2)</SourceLink>.
          </p>
          <p>
            <strong>Nesrovnalosti v jedné studii.</strong> Lindenlaub a kolegové uvádějí pro nízké emise oteplení
            1,8 °C v metodě a 2 °C v závěrech. Pro ověření modelů uvádějí roky 1980 až 2014 v jednom oddílu
            a 1950 až 2014 v závěrech. V článku používáme hodnoty z oddílů s metodou <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl metod, oddíl 4.1 a závěry)</SourceLink>.
          </p>
          <p>
            <strong>Měření.</strong> Srážkové soubory CRU a ERA5 se liší natolik, že studie modely podle srážek
            neřadila. Satelitní vlhkost půdy se s ERA5 neshodovala lépe než modely. Chybí tedy spolehlivé měřítko,
            podle kterého by se vlhkost půdy v modelech dala ověřit <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026, oddíl 4.1 a závěry)</SourceLink>.
          </p>
        </details>

        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Soubor s daty obsahuje hodnoty převzaté z uvedených studií a skript z nich znovu vykreslí všechny grafy článku.</p>
          <FileList files={dataFiles} />
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Ve 13 modelech CMIP6 vysychá na konci století při vysokých emisích svrchních 10 cm půdy v dubnu až září
            průkazně na 58,1 % souše. Srážek přitom průkazně ubývá jen na 25,1 % souše. Půda vysychá i tam, kde
            srážek přibývá, protože teplejší vzduch odebírá víc vody <SourceLink id={cook}>(Cook a kol. 2020)</SourceLink>.
          </p>
          <p>
            Plocha vysychání svrchní vrstvy roste od 47,7 % souše při nízkých po 62,1 % při velmi vysokých emisích.
            Ještě víc roste síla vysychání. Ve Středomoří ubývá v teplé části roku povrchový odtok o 10 až 20 % při
            nízkých a o 30 až 60 % při vysokých emisích <SourceLink id={cook}>(Cook a kol. 2020)</SourceLink>.
          </p>
          <p>
            Mimořádně suchý rok, který dříve přicházel jednou za deset let, je v Evropě a Středomoří už při nízkých
            emisích více než dvakrát častější. Nejvíc postižené oblasti počítají s trojnásobkem až čtyřnásobkem <SourceLink id={cook}>(Cook a kol. 2020)</SourceLink>.
          </p>
          <p>
            Nezávislé studie s jinými ukazateli a modely dávají stejný směr. Extrémní sucho podle indexu SPEI zasáhne
            při velmi vysokých emisích 20 až 40 % zemědělských oblastí. Plocha silného sucha svrchní vrstvy roste
            v modelech CMIP5 z 11 % na 27 až 33 % souše <SourceLink id={lindenlaub}>(Lindenlaub a kol. 2026)</SourceLink> <SourceLink id={lu}>(Lu a kol. 2019)</SourceLink>.
          </p>
          <p>
            V Evropě se vícelá sucha prodlužují a přibývá měsíců sucha za rok. V Česku dosud sucho přibývalo nejvíc na jaře.
            V projekci do roku 2080 roste suchá plocha hlavně v červenci až září, a to i při půdě s větší zásobou vody <SourceLink id={rakovec}>(Rakovec a kol. 2022)</SourceLink> <SourceLink id={samaniego}>(Samaniego a kol. 2018)</SourceLink> <SourceLink id={trnka}>(Trnka a kol. 2022)</SourceLink> <SourceLink id={rehor}>(Řehoř a kol. 2021)</SourceLink>.
          </p>
          <p>
            Velikost změny závisí hlavně na rozdílech mezi modely. Vlhkost půdy nelze v modelech dobře ověřit, protože
            chybějí dlouhé řady měření. Spolehlivost závěru o směru změny stojí na shodě nezávislých studií <SourceLink id={lu}>(Lu a kol. 2019)</SourceLink> <SourceLink id={cook}>(Cook a kol. 2020)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
