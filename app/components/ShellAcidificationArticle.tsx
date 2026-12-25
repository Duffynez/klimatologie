import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SourceLink } from "./SourceLink";

const media = "/media/dusledky/okyselovani-more-a-schranky";
const hatchery = "DOI_10_5670_oceanog_2015_38";
const hatchery2009 = "DOI_10_4319_lo_2012_57_3_0698";
const buffering = "DOI_10_1525_elementa_306";
const netarts = "DOI_10_3389_fmars_2020_590236";
const saturationData = "DOI_10_1594_PANGAEA_934173";
const firstShell = "DOI_10_1371_journal_pone_0128376";
const pastCo2 = "DOI_10_1073_pnas_0913804107";
const scallop2013 = "DOI_10_5194_bg_10_6161_2013";
const scallop2017 = "DOI_10_5194_bg_14_529_2017";
const species = "DOI_10_1130_G30210A_1";
const juveniles = "DOI_10_1101_2021_09_21_461261";
const baltic = "DOI_10_1126_sciadv_1602411";
const thau = "DOI_10_1029_2025EF005992";
const willapa = "DOI_10_1093_icesjms_fsx150";
const seagrass = "DOI_10_1007_s00442_021_04949_0";
const breeding = "DOI_10_1111_eva_13289";
const sydney = "DOI_10_1111_gcb_14818";
const pteropods = "DOI_10_1016_j_ecss_2016_08_043";
const pteropodsWorld = "DOI_10_5670_oceanog_2023_210";
const repair = "DOI_10_1038_s41467_017_02692_w";
const tatoosh = "DOI_10_1098_rspb_2016_0392";
const belgium = "DOI_10_1111_gcb_15417";
const challenger = "DOI_10_1038_s41598_020_58501_w";
const mediterranean = "DOI_10_1038_s43247_023_00947_7";
const review2013 = "DOI_10_1111_gcb_12179";
const review2022 = "DOI_10_1002_smll_202107407";
const review2024 = "DOI_10_1038_s41467_024_47064_3";
const virus = "DOI_10_1186_1297_9716_42_27";
const production = "DATA_Eurostat_Akvakultura";
const trade = "DATA_Eurostat_Comext_Ustrice";
const economy = "DOI_10_1080_09640568_2016_1162705";
const vulnerability = "DOI_10_1002_ece3_6149";
const phProjection = "DATA_Projekce_pH_Oceanu_2026";
const ownData = "DATA_Dusledky_Okyselovani_Schranky_2026";

function Figure({ id, file, height, alt, ownCalculation = false, children }: {
  id: string;
  file: string;
  height: number;
  alt: string;
  ownCalculation?: boolean;
  children: ReactNode;
}) {
  return (
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" width={440} height={height} unoptimized src={`${media}/${file}.svg`} alt={alt} />
      <figcaption>
        {children}{" "}
        <a className="text-link" href={`${media}/data.json`} download>Stáhnout data s původem hodnot (JSON)</a>
        {ownCalculation && (
          <>
            {" · "}<a className="text-link" href={`${media}/vypocty.json`} download>Stáhnout vlastní výpočty (JSON)</a>
            {" · "}<a className="text-link" href={`${media}/vypocet.py`} download>Stáhnout skript výpočtů (Python)</a>
          </>
        )}
        {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafů (Python)</a>
      </figcaption>
    </figure>
  );
}

function Contents() {
  return (
    <details className="method-details">
      <summary>Obsah článku</summary>
      <nav aria-label="Části článku">
        <ul>
          <li>
            <a href="#lihen">Ústřičí líheň v Oregonu</a>
            <ul>
              <li><a href="#uhyn-larev">Úhyn larev</a></li>
              <li><a href="#voda-v-nadrzi">Voda v nádrži</a></li>
              <li><a href="#ctyri-skupiny">Čtyři skupiny larev</a></li>
            </ul>
          </li>
          <li>
            <a href="#cesta">Jak oxid uhličitý oslabí schránku</a>
            <ul>
              <li><a href="#mene-uhlicitanu">Méně uhličitanů ve vodě</a></li>
              <li><a href="#prvni-schranka">První schránka</a></li>
              <li><a href="#zkouska">Zkouška 64 směsí vody</a></li>
            </ul>
          </li>
          <li>
            <a href="#dopady">Koho okyselení zasáhne</a>
            <ul>
              <li><a href="#larvy">Larvy mlžů</a></li>
              <li><a href="#dospeli">Dospělí živočichové</a></li>
              <li><a href="#druhy">Rozdíly mezi druhy</a></li>
              <li><a href="#plovouci-plzi">Plovoucí plži</a></li>
              <li><a href="#lide">Lidé, kteří z moře žijí</a></li>
            </ul>
          </li>
          <li>
            <a href="#evropa-a-svet">Evropa a svět</a>
            <ul>
              <li><a href="#balt">Balt a Severní moře</a></li>
              <li><a href="#pacifik">Pobřeží Severní Ameriky</a></li>
              <li><a href="#studena-more">Studená moře</a></li>
              <li><a href="#srovnani">Srovnání případů</a></li>
            </ul>
          </li>
          <li>
            <a href="#ochrana">Co ztráty zmenšuje</a>
            <ul>
              <li><a href="#uprava-vody">Úprava vody v líhni</a></li>
              <li><a href="#slechteni">Šlechtění</a></li>
              <li><a href="#morska-trava">Mořská tráva</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyvoj">Změny za poslední století</a>
            <ul>
              <li><a href="#sbirky">Schránky ze sbírek</a></li>
              <li><a href="#vynosy">Výnosy evropských chovů</a></li>
            </ul>
          </li>
          <li><a href="#prehledove-studie">Přehledové studie</a></li>
          <li>
            <a href="#podil-cloveka">Podíl lidských emisí</a>
            <ul>
              <li><a href="#podil-na-vode">Podíl na změně vody</a></li>
              <li><a href="#podil-na-zivocisich">Podíl na schránkách a larvách</a></li>
              <li><a href="#konec-retezce">Chybějící krok k úlovkům a výnosům</a></li>
            </ul>
          </li>
          <li>
            <a href="#vyhled">Výhled do konce století</a>
            <ul>
              <li><a href="#vyhled-voda">Voda</a></li>
              <li><a href="#vyhled-thau">Středomořský chov v budoucí vodě</a></li>
              <li><a href="#vyhled-hospodarstvi">Hospodářské odhady</a></li>
            </ul>
          </li>
          <li><a href="#nejistoty">Nejistoty</a></li>
          <li><a href="#shrnuti">Shrnutí</a></li>
        </ul>
      </nav>
    </details>
  );
}

function CaseTable() {
  return (
    <figure className="method-data-output">
      <div className="method-data-output__table-wrap">
        <table aria-describedby="srovnani-podklad">
          <caption>Okyselení a život se schránkami v osmi případech</caption>
          <thead>
            <tr>
              <th scope="col">Místo a období</th>
              <th scope="col">Druh</th>
              <th scope="col">Co se srovnává</th>
              <th scope="col">Výsledek</th>
              <th scope="col">Typ dokladu</th>
              <th scope="col">Zdroj</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Oregon, líheň, 2008</th>
              <td>ústřice velká</td>
              <td>výroba larev proti obvyklé sezoně</td>
              <td>asi čtvrtina</td>
              <td>provozní záznam</td>
              <td><SourceLink id={hatchery}>Barton a kol. 2015</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Washington, zátoka Dabob</th>
              <td>ústřice velká</td>
              <td>larvy ze stejného vytření ve vodě z hloubky a od hladiny</td>
              <td>ve vodě z hloubky mnohem horší růst i přežití, procento studie neuvádí</td>
              <td>pozorování v líhni</td>
              <td><SourceLink id={hatchery}>Barton a kol. 2015</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Washington, zátoka Willapa, 2010–2012</th>
              <td>ústřice velká</td>
              <td>volně žijící larvy ve dvou částech zátoky</td>
              <td>stejné přežití, usazování stejné nebo vyšší v kyselejší části</td>
              <td>měření v přírodě</td>
              <td><SourceLink id={willapa}>Ruesink a kol. 2018</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Německo, Kielský fjord a Sylt</th>
              <td>slávka jedlá</td>
              <td>délka první schránky při 2&nbsp;400 a 390 µatm CO₂</td>
              <td>−24&nbsp;% v Baltu, −38&nbsp;% v Severním moři</td>
              <td>laboratorní pokus</td>
              <td><SourceLink id={baltic}>Thomsen a kol. 2017</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Norsko, Austevoll</th>
              <td>hřebenatka velká</td>
              <td>larvy přeživší 14 dní při 1&nbsp;294 a 465 µatm CO₂</td>
              <td>3,1 proti 18,2&nbsp;%</td>
              <td>laboratorní pokus</td>
              <td><SourceLink id={scallop2017}>Andersen a kol. 2017</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Francie, laguna Thau, 2022–2023</th>
              <td>slávka středomořská</td>
              <td>přežití v teplejší a kyselejší vodě proti dnešní</td>
              <td>téměř nula proti 61&nbsp;%, účinek tepla a kyselosti nejde oddělit</td>
              <td>pokus s vodou z laguny</td>
              <td><SourceLink id={thau}>Pernet a kol. 2025</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Belgie, 1904–2016</th>
              <td>slávka jedlá</td>
              <td>množství schránky ve sbírkách</td>
              <td>+57&nbsp;%</td>
              <td>muzejní sbírky</td>
              <td><SourceLink id={belgium}>Telesca a kol. 2021</SourceLink></td>
            </tr>
            <tr>
              <th scope="row">Západní pobřeží USA, 2011 a 2013</th>
              <td>plovoucí plž <i>Limacina helicina</i></td>
              <td>vážně rozpuštěné schránky dnes a v předprůmyslové vodě</td>
              <td>56 až 58 proti 36 až 39&nbsp;% u pobřeží</td>
              <td>měření a výpočet z křivky</td>
              <td><SourceLink id={pteropods}>Feely a kol. 2016</SourceLink></td>
            </tr>
          </tbody>
        </table>
      </div>
      <figcaption id="srovnani-podklad">
        Případy se liší druhem, stářím zvířat i tím, co se měřilo. Procenta proto nejde řadit podle
        velikosti. µatm je jednotka množství CO₂ rozpuštěného ve vodě, dnešnímu vzduchu odpovídá asi 430.
        Tabulku sestavila Klimatologie.eu.
      </figcaption>
    </figure>
  );
}

export function ShellAcidificationArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p>
          Líheň Whiskey Creek v americkém Oregonu vyrobila v roce 2008 asi 2,5 miliardy ústřičích larev.
          V obvyklé sezoně jich bývá zhruba čtyřikrát víc. Larvy hynuly už od předchozího léta. Pomohlo
          až zjištění, že do nádrží přitéká voda chudá na uhličitany, ze kterých mlži stavějí
          schránku.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 148–149)</SourceLink>
        </p>
        <p>
          Okyselování moře nejvíc ohrožuje první dny života mlžů, kdy larva staví schránku z malé zásoby energie.
          V pokusech s vodou, jaká se zhruba čeká na konci století při velmi vysokých emisích, klesá tvorba schránek
          měkkýšů průměrně o 40&nbsp;%. O velikosti ztráty rozhodují stáří živočicha, místní voda a původ
          populace. Lidské emise oxidu uhličitého měřitelně zhoršily vodu v oregonské zátoce i jinde. Kolik ústřic,
          slávek nebo ryb kvůli tomu už chybí, žádná práce, kterou jsme našli, nevyčíslila.{" "}
          <SourceLink id={review2013}>(Kroeker a kol. 2013)</SourceLink>{" "}
          <SourceLink id={netarts}>(Fairchild a Hales 2021)</SourceLink>
        </p>
        <p>
          Česko moře nemá, takže české měření tohoto důsledku neexistuje. Nejbližší doklady pocházejí
          z Baltu a Severního moře. Článek začíná v líhni, kde jsou ztráty nejlépe zapsané,
          pokračuje k volně žijícím druhům a k ochraně chovů a končí podílem člověka a výhledem.
        </p>

        <Contents />

        <h2 id="lihen">Ústřičí líheň v Oregonu</h2>
        <h3 id="uhyn-larev">Úhyn larev</h3>
        <p>
          Hromadný úhyn začal v červenci 2007 a trval do října. Nic podobného líheň za třicet let provozu
          nezažila. Whiskey Creek leží u zátoky Netarts a vodu do nádrží čerpá přímo z ní. Dodává larvy pěstitelům, kteří je nechají usadit na staré lastury a pak
          vysadí do moře. Výpadek proto pocítili i ti, kdo sami žádnou líheň nemají.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 148–149)</SourceLink>
        </p>
        <Figure
          id="graf-lihen"
          file="lihen-2008"
          height={196}
          ownCalculation
          alt="Dva vodorovné pruhy. V roce 2008 líheň vyrobila 2,5 miliardy larev. Obvyklá sezona odpovídá asi 10 miliardám."
        >
          Délka pruhu udává počet larev připravených k usazení za sezonu. Studie uvádí výrobu roku 2008 a její podíl, asi 25&nbsp;%.
          Obvyklou hodnotu jsme z nich dopočítali, rozptyl mezi sezonami studie neuvádí. Graf sestavila
          Klimatologie.eu podle <SourceLink id={hatchery}>(Barton a kol. 2015)</SourceLink>.
        </Figure>
        <p>
          Podezření padlo nejdřív na bakterii <i>Vibrio tubiashii</i>, která larvy ústřic zabíjí. Líheň ji z vody
          odstranila, úhyn ale pokračoval. V létě 2008 pak pokusy přímo v provozu ukázaly, že larvy přežívají
          a rostou lépe, když se do vody přidá soda. Ta snižuje kyselost a doplňuje uhličitany. Chyběla tedy
          vhodná voda, nejen ochrana před nákazou.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 148–149)</SourceLink>
        </p>
        <p>
          Číslo o výrobě pochází z evidence líhně, kterou zveřejnili její provozovatelé spolu s vědci. Počítá larvy
          velké natolik, aby se daly prodat. Nezachycuje, kolik ústřic z nich nakonec vyrostlo. Podobný propad
          se může zopakovat, protože nevhodná voda do zátoky přitéká dál. Od té doby ji však líheň sleduje a
          upravuje.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015)</SourceLink>
        </p>

        <h3 id="voda-v-nadrzi">Voda v nádrži</h3>
        <p>
          Výroba larev klesala tím víc, čím méně uhličitanů měla voda v den vytření. Vědci to v létě 2009
          změřili na skupinách larev z běžného provozu. Vhodnost vody vyjadřuje <strong>nasycení
          aragonitem</strong>, tedy tím druhem uhličitanu vápenatého, ze kterého larvy staví první schránku. Při hodnotě 1 se
          aragonit ani netvoří, ani nerozpouští. Nad jedničkou je stavba snazší, pod ní se nechráněná schránka
          rozpouští.{" "}
          <SourceLink id={hatchery2009}>(Barton a kol. 2012)</SourceLink>
        </p>
        <p>
          Bod, ve kterém skupina larev přestala přibývat na hmotě, si čtenář může dopočítat. Studie udává
          přímku se směrnicí 1,22 a průsečíkem −2,13. Stačí vydělit druhé číslo prvním, vynechat znaménko a vyjde nasycení asi 1,75. Autoři v pozdější práci uvádějí pro ziskovou výrobu
          mez 1,7. Vztah vysvětluje zhruba polovinu rozdílů mezi skupinami, zbytek připadá na jiné vlivy.{" "}
          <SourceLink id={hatchery2009}>(Barton a kol. 2012)</SourceLink>{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 149)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Voda pod touto mezí je v zátoce běžná. Hodinová měření z let 2014 až 2019 ji zachytila v 58&nbsp;%
          času. Pod jedničku nasycení kleslo v 6&nbsp;%. Nejhorší bývá pozdní léto, kdy vytrvalý severní vítr přivede do zátoky studenou vodu z hloubky, bohatou na oxid uhličitý.
          Během jediného dne vodu dál mění mořská tráva a řasy, které oxid uhličitý ve dne spotřebovávají a v noci vydechují.{" "}
          <SourceLink id={netarts}>(Fairchild a Hales 2021)</SourceLink>{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 147 a 153)</SourceLink>
        </p>

        <h3 id="ctyri-skupiny">Čtyři skupiny larev</h3>
        <p>
          Řízený pokus proběhl ve stejné líhni o několik let později. Vědci rozdělili zárodky ze
          čtyř vytření do vody přímo ze zátoky a do vody upravené sodou. Vše ostatní zůstalo stejné. Graf
          ukazuje nasycení vody i podíl zárodků, které přežily první dva dny.{" "}
          <SourceLink id={buffering}>(Gimenez a kol. 2018)</SourceLink>
        </p>
        <Figure
          id="graf-ctyri-skupiny"
          file="ctyri-skupiny"
          height={420}
          alt="Čtyři data vytření na společné ose. 5. srpna 2014 přežilo v neupravené vodě 8 % a v upravené 89 % zárodků, 12. srpna 2014 39 a 54 %, 28. května 2015 82 a 79 %, 5. června 2015 86 a 96 %. Nasycení neupravené vody bylo 2,3, 1,3, 3,2 a 1,9, upravené 4,9 až 6,0."
        >
          Vodorovná osa řadí skupiny podle data. Nahoře je nasycení vody bez jednotky, dole procento přeživších zárodků. Úsečky ukazují střední
          chybu, tedy nejistotu průměru z opakovaných nádob. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={buffering}>(Gimenez a kol. 2018, tab. 3)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Úprava vody zachránila první skupinu téměř celou. U dalších tří byl rozdíl malý nebo žádný. Nejhůř přitom dopadly larvy při nasycení 2,3, nikoli při nejnižší hodnotě 1,3. Samotné nasycení tedy
          výsledek nevysvětlí. Autoři soudí, že první skupina pocházela od oslabených rodičů nebo čelila další
          zátěži, a chudou vodu proto nezvládla.{" "}
          <SourceLink id={buffering}>(Gimenez a kol. 2018)</SourceLink>
        </p>

        <h2 id="cesta">Jak oxid uhličitý oslabí schránku</h2>
        <p>
          Mezi komínem a prázdnou lasturou leží několik kroků a na každém se následek může zmenšit. Schéma je
          řadí za sebou. Poslední rámeček je čárkovaný, protože pokles sklizně a změny v potravní síti
          zatím měření dokládají jen zčásti.
        </p>
        <Figure
          id="graf-cesta"
          file="cesta"
          height={470}
          alt="Schéma šesti kroků: víc CO₂ ve vzduchu, kyselejší voda s méně uhličitany, dražší stavba první schránky, menší nebo mrtvé larvy, méně násady a slabší schránky, menší sklizeň a změny v potravní síti. Účinek mění místní voda, soda v nádrži, původ rodičů a dostatek potravy."
        >
          Šipky vedou od příčiny k následku. Čárkovaná spojení vpravo ukazují, co jednotlivé kroky zesiluje nebo
          tlumí. Schéma sestavila Klimatologie.eu, licence CC BY 4.0.
        </Figure>

        <h3 id="mene-uhlicitanu">Méně uhličitanů ve vodě</h3>
        <p>
          Živočichovi vadí hlavně úbytek uhličitanů, který kyselost doprovází. Oxid uhličitý se v moři mění
          na slabou kyselinu. Ta uvolní vodíkové ionty a ty se spojí s uhličitany, takže jich pro stavbu schránky
          zbude méně. Chemii podrobně vysvětluje článek{" "}
          <Link href="/mechanismy/pohlcovani-co2-oceanem-a-uhlicitanova-chemie/">o pohlcování oxidu uhličitého oceánem</Link>.
          Že se to skutečně děje, dokládá{" "}
          <Link href="/pozorovani/acidifikace-oceanu/">dlouhodobé měření kyselosti</Link>.
        </p>
        <p>
          U pobřeží se k této pomalé změně přidávají rychlejší vlivy. Říční voda kyselost hůř tlumí, rozkládající se řasy vodu dál okyselují a voda vystupující z hloubky
          dokáže změnit poměry v zátoce během jednoho až dvou dnů. Pokles způsobený člověkem všechny tyto výkyvy posouvá níž. Voda, která dřív
          jen občas sahala k hranici, ji dnes překračuje častěji.{" "}
          <SourceLink id={netarts}>(Fairchild a Hales 2021)</SourceLink>
        </p>

        <h3 id="prvni-schranka">První schránka</h3>
        <p>
          Nejcitlivější okamžik trvá jen několik hodin. Ústřičí zárodek se za necelý den promění
          v larvu, jejíž hmotu tvoří z větší části schránka. Hlavní stavba podle autorů proběhne asi v šestihodinovém okně.
          Larva v té době ještě nepřijímá potravu a žije ze zásoby, kterou dostala ve vajíčku.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 150)</SourceLink>{" "}
          <SourceLink id={firstShell}>(Waldbusser a kol. 2015, PLOS ONE)</SourceLink>
        </p>
        <p>
          Chudší voda stavbu zdraží. Místo, kde schránka vzniká, je u mladé larvy od okolní vody málo oddělené.
          Tělo proto musí vynaložit víc energie, aby si tam udrželo vhodné prostředí. Když zásoba dojde dřív, než larva začne jíst, zůstane malá, znetvořená nebo zahyne. Pokus
          s kalifornskou slávkou potvrdil, že růst první schránky řídí právě nasycení. Na samotném pH závisely jiné pochody, například dýchání.{" "}
          <SourceLink id={firstShell}>(Waldbusser a kol. 2015, PLOS ONE)</SourceLink>
        </p>

        <h3 id="zkouska">Zkouška 64 směsí vody</h3>
        <p>
          Kyselost, oxid uhličitý a nasycení se v přírodě mění společně, takže nejde poznat, co z toho larvám
          škodí. Vědci proto smíchali vodu, ve které se tyto veličiny rozešly. Některé nádoby měly hodně oxidu
          uhličitého, a přitom i dost uhličitanů. Všech 64 výsledků zveřejnili a graf z nich vychází.{" "}
          <SourceLink id={saturationData}>(Waldbusser a kol. 2015, data)</SourceLink>
        </p>
        <Figure
          id="graf-nasyceni"
          file="nasyceni"
          height={500}
          ownCalculation
          alt="Dva bodové grafy podílu normálně vyvinutých larev podle nasycení vody aragonitem. U ústřice velké je při nasycení pod 0,7 normálních průměrně 24 % larev a od 1,4 výš 91 %. U slávky středomořské 3 % a 86 %. Pokusy s málo i hodně CO₂ leží při stejném nasycení podobně vysoko."
        >
          Vodorovná osa udává nasycení, svislá podíl larev s rovným zámkem a hladkou schránkou po 48 hodinách.
          Každý bod je průměr tří nádob, svislé úsečky ukazují směrodatnou odchylku. Graf sestavila
          Klimatologie.eu z dat <SourceLink id={saturationData}>(Waldbusser a kol. 2015)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          Rozhoduje nasycení. V nejchudší vodě se normálně vyvinula jen čtvrtina ústřičích larev, v dobře
          nasycené přes devět desetin. Slávky na tom byly v chudé vodě ještě hůř a správně se nevyvinula téměř žádná. Hranice obou skupin jsme v grafu zvolili sami, na 0,7 a 1,4. Při posunu mezí by se průměry mírně změnily,
          prudký zlom v okolí jedničky by zůstal.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Samotný oxid uhličitý tak silně neškodil. V nádobách s nasycením nejméně 1,4 se při jeho vysokém obsahu
          normálně vyvinulo 90&nbsp;% ústřic a při nízkém 92&nbsp;%. Proto líhním pomáhá soda, i když oxid
          uhličitý z vody neodstraní. V moři se ovšem obě veličiny většinou nerozcházejí a s přibývajícím oxidem uhličitým nasycení klesá.{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>

        <h2 id="dopady">Koho okyselení zasáhne</h2>
        <h3 id="larvy">Larvy mlžů</h3>
        <p>
          Larvy několika jedlých druhů hynou v kyselejší vodě několikrát častěji. Graf spojuje čtyři pokusy ze Spojených států a Norska.
          Každý srovnává vodu blízkou dnešní s vodou, která obsahuje asi třikrát až čtyřikrát víc
          oxidu uhličitého. Tak vysoké hodnoty dnes na čas nastávají v některých zátokách. V otevřeném oceánu do konce století průměrně nenastanou ani při velmi vysokých emisích.{" "}
          <SourceLink id={pastCo2}>(Talmage a Gobler 2010)</SourceLink>{" "}
          <SourceLink id={scallop2013}>(Andersen a kol. 2013)</SourceLink>{" "}
          <SourceLink id={scallop2017}>(Andersen a kol. 2017)</SourceLink>
        </p>
        <Figure
          id="graf-skupiny"
          file="skupiny"
          height={490}
          alt="Horní část: larvy přeživší při dnešním a vysokém CO₂. Mlž Mercenaria mercenaria 20 a 6 %, hřebenatka Argopecten irradians 43 a 5,4 %, hřebenatka velká 45 a 12 % v prvním pokusu a 18,2 a 3,1 % ve druhém. Dolní část: první schránka slávky jedlé se zkrátí o 24 % u zvířat z Kielského fjordu a o 38 % u zvířat ze Severního moře."
        >
          Prázdné pruhy znamenají vodu blízkou dnešní, plné vodu s vysokým obsahem CO₂. Pokusy trvaly různě dlouho, proto se délky pruhů mezi
          druhy srovnávat nedají. Rozptyl mezi nádobami graf neukazuje. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={pastCo2}>(Talmage a Gobler 2010)</SourceLink>{" "}
          <SourceLink id={scallop2013}>(Andersen a kol. 2013)</SourceLink>{" "}
          <SourceLink id={scallop2017}>(Andersen a kol. 2017)</SourceLink>{" "}
          <SourceLink id={baltic}>(Thomsen a kol. 2017)</SourceLink>.
        </Figure>
        <p>
          Tři nezávislé laboratoře tedy došly ke stejnému směru. Velikost se liší a malá změna nemusí stačit.
          V novějším norském pokusu se přežití hřebenatek při zhruba dvojnásobku dnešního oxidu uhličitého průkazně
          nezměnilo. Propad přišel až u nejvyšší hodnoty.{" "}
          <SourceLink id={scallop2017}>(Andersen a kol. 2017)</SourceLink>
        </p>

        <h3 id="dospeli">Dospělí živočichové</h3>
        <p>
          Odrostlé ústřice snesou mnohem víc než larvy. Francouzští vědci chovali pětiměsíční zvířata
          23 dní v patnácti různě kyselých vodách. Růst se prudce zhoršil až pod pH 7 a při 6,6 se zastavil, tedy hluboko pod vším, co se
          v otevřeném oceánu čeká. Dospělý mlž má schránku krytou povlakem, přijímá potravu a prostředí pro stavbu si umí lépe udržet.{" "}
          <SourceLink id={juveniles}>(Lutier a kol. 2021)</SourceLink>
        </p>
        <p>
          Jednu slabinu ale našli i u nich. Schránka se ztenčovala plynule s každým poklesem pH a žádná bezpečná
          mez se neukázala. Tenčí lastura hůř odolá dravcům. Ústřice tedy může dál růst, a přesto být snazší
          kořistí. Přežití mezi dravci v moři ale autoři sami nezkoušeli.{" "}
          <SourceLink id={juveniles}>(Lutier a kol. 2021)</SourceLink>
        </p>

        <h3 id="druhy">Rozdíly mezi druhy</h3>
        <p>
          Ne každá schránka v kyselejší vodě slábne. V jednom pokusu vědci šedesát dní chovali osmnáct druhů. Deset jich tvořilo méně vápence, sedm při některé z vyšších hladin naopak víc a slávka jedlá se nezměnila.
          Víc stavěli například krab, humr a kreveta. Mezi citlivé patřily ústřice, hřebenatka a několik
          plžů.{" "}
          <SourceLink id={species}>(Ries a kol. 2009)</SourceLink>
        </p>
        <p>
          Silnější krunýř ještě neznamená zdravější zvíře. Energie vložená do vápence může chybět jinde. Autoři rozdíly vysvětlují
          tím, jak dobře si druh dokáže upravit tekutinu v místě stavby, zda má schránku krytou a jaký druh
          vápence používá. {" "}
          <SourceLink id={species}>(Ries a kol. 2009)</SourceLink>{" "}
          Korály navíc ohrožuje teplo, kterému se věnuje článek{" "}
          <Link href="/dusledky/beleni-a-obnova-koralu/">Bělení a obnova korálových útesů</Link>.
        </p>

        <h3 id="plovouci-plzi">Plovoucí plži</h3>
        <p>
          Nejviditelnější stopy ve volném moři nesou drobní plži, kteří celý život plavou ve vodě a slouží za
          potravu rybám. Mají tenkou aragonitovou schránku bez silné ochrany. Vědci je v letech 2011 a 2013 sbírali u západního pobřeží Spojených států. Podle vztahu, který na nich změřili, mělo blízko
          břehu vážně rozpuštěnou schránku víc než polovina jedinců. Dál od břehu to byla asi třetina.{" "}
          <SourceLink id={pteropods}>(Feely a kol. 2016, tab. 2)</SourceLink>{" "}
          <SourceLink id={pteropodsWorld}>(Bednaršek a kol. 2023)</SourceLink>
        </p>
        <p>
          Poškozená schránka přitom neznamená mrtvého plže. Živočichové z polárních moří dokážou díry zevnitř
          zalepit novou vrstvou. Kolik jich na následky rozpouštění opravdu uhyne, je podle světového přehledu
          značně nejisté, protože to měřila jediná práce. Doklad, že plovoucích plžů kvůli
          okyselení ubylo, jsme nenašli.{" "}
          <SourceLink id={repair}>(Peck a kol. 2018)</SourceLink>{" "}
          <SourceLink id={pteropodsWorld}>(Bednaršek a kol. 2023, s. 135)</SourceLink>
        </p>

        <h3 id="lide">Lidé, kteří z moře žijí</h3>
        <p>
          Nejdřív to pocítili majitelé menších farem, kteří larvy kupují. Whiskey Creek byla hlavním dodavatelem mnoha
          nezávislých pěstitelů a celé odvětví na severozápadě Spojených států hlásilo po roce 2007 vážný nedostatek
          násady. Chov mlžů tam živí přes tři tisíce lidí, většinou na venkově. V roce 2009 se na
          západním pobřeží prodali měkkýši za 117 milionů dolarů v tehdejších cenách.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 147–149)</SourceLink>
        </p>
        <p>
          Kolik z těchto peněz výpadek larev vzal, studie neuvádí. Ztráta se navíc projeví se zpožděním, protože ústřice rostou do prodejní velikosti déle než jednu sezonu. Zasažené farmy si mohly koupit larvy jinde nebo vysadit méně.
        </p>
        <p>
          Česka se tento důsledek dotýká jen přes obchod. V roce 2025 se sem dovezlo 112 tun živých
          a chlazených ústřic za 0,8 milionu eur. Skoro všechny přišly z Francie a Nizozemska. Studii o vlivu okyselení na jejich cenu nebo množství jsme nenašli.{" "}
          <SourceLink id={trade}>(Eurostat, zahraniční obchod)</SourceLink>
        </p>

        <h2 id="evropa-a-svet">Evropa a svět</h2>
        <h3 id="balt">Balt a Severní moře</h3>
        <p>
          Slávky v Kielském fjordu žijí už dnes ve vodě, jaká v otevřeném oceánu může převládnout nejdřív koncem století. Od července do září 2012 tam
          průměrný obsah oxidu uhličitého dosahoval 1&nbsp;087 mikroatmosfér, více než dvojnásobku hodnoty ve vzduchu.
          Přesto se na jednu zkušební desku usadilo přes tisíc larev. Místní populace tedy v těchto podmínkách
          prospívá.{" "}
          <SourceLink id={baltic}>(Thomsen a kol. 2017)</SourceLink>
        </p>
        <p>
          Důvodem je zřejmě dědičná odolnost. Ve stejné kyselé vodě se larvám z Kielu zkrátila první schránka o čtvrtinu,
          larvám ze Severního moře u ostrova Sylt o víc než třetinu. Baltské larvy také častěji přežily. Výběr odolných rodičů ale
          přežití další generace nezlepšil, pomohl jen tvorbě schránky. Přizpůsobení tedy má své meze.{" "}
          <SourceLink id={baltic}>(Thomsen a kol. 2017)</SourceLink>
        </p>
        <p>
          Balt sám se od oceánu liší. Má méně soli, jeho voda kyselost hůř tlumí a v létě do fjordu vystupuje voda z hloubky
          bohatá na oxid uhličitý.{" "}
          <SourceLink id={baltic}>(Thomsen a kol. 2017)</SourceLink>{" "}
          Proto z něj nejde odečíst, jak budou slávky žít jinde. Jak se
          pH má měnit v mořích nejblíž Česku, ukazuje{" "}
          <Link href="/projekce/okyselovani-oceanu/#cesko">projekce okyselování oceánu</Link>.
        </p>

        <h3 id="pacifik">Pobřeží Severní Ameriky</h3>
        <p>
          Podobnou potíž jako v Oregonu objevila i druhá velká líheň u zátoky Dabob ve státě Washington. Čerpala
          vodu ze dvou hloubek. Larvám ze stejného vytření se ve vodě od dna s nasycením 0,47 vedlo mnohem
          hůř než ve vodě od hladiny s nasycením 1,64. Na schránkách byly vidět vady odpovídající
          rozpouštění. Jde o nezávislé potvrzení, i když jen z provozu.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 153–154)</SourceLink>
        </p>
        <p>
          Ve volné přírodě se ale stejný účinek najít nepodařilo. V zátoce Willapa vědci tři roky sledovali larvy
          ústřic ve dvou částech s různou vodou. Východní strana měla nasycení 1,37, západní 1,79. Přežití bylo stejné
          a na kyselejší straně se larev usadilo stejně nebo víc. Mnohem víc rozhodovala teplota.
          Mezi teplým a studeným rokem se úspěch rozmnožování lišil asi stokrát.{" "}
          <SourceLink id={willapa}>(Ruesink a kol. 2018)</SourceLink>
        </p>
        <p>
          Oba výsledky se nevylučují. Líheň potřebuje, aby přežila velká část larev, a každé zhoršení vidí v účtech. V přírodě jich
          do usazení zahyne přes devadesát procent z mnoha příčin a účinek vody se v nich může ztratit. Neznamená to, že žádný není. Práci, která by ho v tak proměnlivém
          prostředí změřila, jsme nenašli.{" "}
          <SourceLink id={willapa}>(Ruesink a kol. 2018)</SourceLink>
        </p>

        <h3 id="studena-more">Studená moře</h3>
        <p>
          Největší podíl poškozených plovoucích plžů připadá na polární oblasti. Studená voda pohltí víc oxidu uhličitého
          a uhličitanů má málo už od přírody. Podle světového přehledu se vážné rozpouštění týká v Arktidě až
          60&nbsp;% a v Jižním oceánu až 40&nbsp;% jedinců. V teplejších oblastech to bývá 10 až 30&nbsp;%.
          Čísla vznikla dosazením údajů o vodě do vztahu, který byl změřen na plžích z několika oblastí, nikoli sčítáním po celém světě.{" "}
          <SourceLink id={pteropodsWorld}>(Bednaršek a kol. 2023, s. 134)</SourceLink>
        </p>

        <h3 id="srovnani">Srovnání případů</h3>
        <p>
          Nejsilnější účinky pocházejí z líhní a laboratoří, nejslabší z volné přírody. Rozdíl plyne
          i z toho, že pokus drží všechno ostatní stejné, zatímco v moři působí teplota, potrava, nemoci
          a dravci zároveň.
        </p>
        <CaseTable />

        <h2 id="ochrana">Co ztráty zmenšuje</h2>
        <h3 id="uprava-vody">Úprava vody v líhni</h3>
        <p>
          Líhně se nejdřív naučily vodu měřit. Od roku 2009 načasovala Whiskey Creek vytření na příznivé hodiny, hlavně na odpoledne, kdy mořská tráva a řasy ze zátoky oxid uhličitý odčerpají. V roce 2011 přibylo zařízení, které do vody dávkuje sodu. Podle provozovatelů
          se tím vrátilo 30 až 50&nbsp;% dříve ztracené výroby. Jde o údaj z praxe bez kontrolní skupiny.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015, s. 150, 153 a 156)</SourceLink>
        </p>
        <p>
          Řízený pokus účinek potvrdil jen zčásti. Do druhého dne pomohla soda dvěma skupinám
          larev ze čtyř a do usazení třem. U jedné skupiny měla naopak více usazených larev neupravená voda. Autoři to
          připisují výjimečnému květu jedovatých řas, ale označují to za domněnku. Úprava je tedy užitečná pojistka,
          ne záruka.{" "}
          <SourceLink id={buffering}>(Gimenez a kol. 2018)</SourceLink>
        </p>
        <p>
          Ochrana platí jen uvnitř nádrže. Jakmile se mladé ústřice přestěhují do zátoky, žijí ve stejné vodě jako
          divoké. Líheň ale pokryje právě nejcitlivější dny. Kolik provoz stojí, citované práce neuvádějí, a proto přínos
          nejde porovnat s cenou.
        </p>

        <h3 id="slechteni">Šlechtění</h3>
        <p>
          Ústřice vybírané po generace kvůli růstu mají v líhni náskok i v kyselé vodě. V pokusu z nich
          do 22. dne dorostlo do usazení asi o 82&nbsp;% víc larev než z divokých rodičů. Platilo to pro průměr obou zkoušených vod. V prvních
          dvou dnech ovšem kyselá voda uškodila oběma skupinám stejně, normálních larev ubylo asi
          o 13&nbsp;%.{" "}
          <SourceLink id={breeding}>(Durland a kol. 2021)</SourceLink>
        </p>
        <p>
          Podobnou stopu nesou i ústřice z farem v australských ústích řek. Vyšlechtěné rodiny tam v kyselejší vodě stavěly
          schránku pravidelněji než divoké. Šlechtění však může zúžit dědičnou rozmanitost a divokým
          populacím nepomůže. Zda zlepšený růst vydrží až do sklizně, tyto práce nesledovaly.{" "}
          <SourceLink id={sydney}>(Fitzer a kol. 2019)</SourceLink>
        </p>

        <h3 id="morska-trava">Mořská tráva</h3>
        <p>
          Porost mořské trávy umí vodu na část dne zlepšit. V kalifornském pokusu s nejhustším porostem stouplo denní pH až
          o 0,4 a dvouměsíční ústřice zvětšily schránku asi o 40&nbsp;% víc než bez trávy. U ročních byl rozdíl jen asi
          5&nbsp;%. Rychleji rostoucí schránky byly zároveň tenčí. V noci tráva nepomáhá, protože sama dýchá.{" "}
          <SourceLink id={seagrass}>(Ricart a kol. 2021)</SourceLink>
        </p>
        <p>
          Pokus proběhl v nádržích o objemu 200 litrů, kde voda zůstává s trávou déle než v otevřené zátoce. Skutečný přínos bude záviset
          na proudění a ročním období. Žádné z místních opatření navíc nemění příčinu. Úbytek uhličitanů v celém oceánu
          může zastavit jen konec růstu oxidu uhličitého ve vzduchu.{" "}
          <SourceLink id={seagrass}>(Ricart a kol. 2021)</SourceLink>
        </p>

        <h2 id="vyvoj">Změny za poslední století</h2>
        <h3 id="sbirky">Schránky ze sbírek</h3>
        <p>
          Staré schránky v muzeích dovolují porovnat dnešní živočichy s těmi, kteří žili v méně kyselém moři.
          Našli jsme čtyři taková srovnání s otevřeným plným textem. Nesahají stejně daleko a týkají se různých druhů. Tři
          ukazují tenčí nebo lehčí schránky, jedno silnější.
        </p>
        <Figure
          id="graf-sbirky"
          file="sbirky"
          height={330}
          ownCalculation
          alt="Belgické slávky mají proti roku 1904 o 57 % víc schránky. Kalifornské slávky z ostrova Tatoosh jsou o 24 % tenčí než v 60. a 70. letech a o 22 % tenčí než v letech 663–1008. Schránky dírkonošců jsou ve Středozemním moři o 7 až 35 % lehčí a v rovníkovém Pacifiku o 10 až 76 % tenčí."
        >
          Nula znamená stejnou schránku jako v minulosti. U slávek z ostrova Tatoosh jsme údaj studie, o kolik byly staré schránky
          silnější, převedli na pokles proti minulosti. Všechny hodnoty vycházejí z měření schránek. Nejistotu jednotlivých srovnání popisují citované studie. Graf sestavila Klimatologie.eu podle{" "}
          <SourceLink id={belgium}>(Telesca a kol. 2021)</SourceLink>{" "}
          <SourceLink id={tatoosh}>(Pfister a kol. 2016)</SourceLink>{" "}
          <SourceLink id={mediterranean}>(Pallacks a kol. 2023)</SourceLink>{" "}
          <SourceLink id={challenger}>(Fox a kol. 2020)</SourceLink>.
        </Figure>
        <p>
          Největší slávky u ostrova Tatoosh ve státě Washington mají dnes asi o čtvrtinu tenčí schránku než
          jejich předchůdci před půl stoletím. Srovnání se starými indiánskými skládkami lastur vychází podobně. U menších
          slávek se však za poslední desetiletí nezměnilo nic. Autoři považují pokles pH za pravděpodobné vysvětlení,
          přímo ho ale od potravy a dalších vlivů neoddělili.{" "}
          <SourceLink id={tatoosh}>(Pfister a kol. 2016)</SourceLink>
        </p>
        <p>
          Na belgickém pobřeží se stal pravý opak. Slávky tam od roku 1904 přidaly na schránce víc než polovinu.
          Vědci to spojují s úbytkem jednoho druhu dravce a přibýváním jiných, kteří lastury drtí. Pobřežní voda tam navíc podle měření od konce
          osmdesátých let dál nekyselela, nejspíš kvůli živinám z řek. Příklad ukazuje, že místní poměry mohou vliv
          oceánu úplně překrýt.{" "}
          <SourceLink id={belgium}>(Telesca a kol. 2021)</SourceLink>
        </p>
        <p>
          Dírkonošci jsou jednobuněční živočichové s vápenatou schránkou menší než zrnko písku. Ve Středozemním moři jejich
          schránky za 20. století zlehčily o 7 až 35&nbsp;% podle druhu a místa. Autoři to přičítají hlavně
          oxidu uhličitému. V rovníkovém Pacifiku srovnání se vzorky lodi Challenger z 19. století ukázalo ještě
          větší ztenčení, ale jen na několika schránkách a bez oddělení vlivu tepla.{" "}
          <SourceLink id={mediterranean}>(Pallacks a kol. 2023)</SourceLink>{" "}
          <SourceLink id={challenger}>(Fox a kol. 2020)</SourceLink>
        </p>

        <h3 id="vynosy">Výnosy evropských chovů</h3>
        <p>
          Ve sklizni evropských ústřic zatím stopa okyselení vidět není. Největší evropský producent je Francie. Její chovy vyprodukovaly v roce 2008 téměř 104 tisíc tun ústřic. O sedm let později to bylo
          64 tisíc a v roce 2024 opět 80 tisíc.{" "}
          <SourceLink id={production}>(Eurostat, produkce akvakultury)</SourceLink>
        </p>
        <Figure
          id="graf-francie"
          file="francie"
          height={320}
          ownCalculation
          alt="Sloupce pro roky 2008 až 2024. Produkce klesla ze 104 tisíc tun v roce 2008 na 80 tisíc v roce 2010 a 64 tisíc v roce 2015. V roce 2018 to bylo 92 tisíc a v roce 2024 80 tisíc tun. V letech 2018, 2023 a 2024 se změnil způsob sběru dat."
        >
          Svislá osa udává živou hmotnost včetně lastur. Čárkované čáry označují roky, ve kterých Eurostat hlásí
          změnu sběru dat. Hodnoty před nimi a po nich nejsou plně srovnatelné. Graf sestavila Klimatologie.eu z dat{" "}
          <SourceLink id={production}>(Eurostat)</SourceLink>, licence CC BY 4.0.
        </Figure>
        <p>
          První propad souvisí s nemocí. V letech 2008 a 2009 hynuly na francouzském pobřeží mladé ústřice a vědci
          v nich našli zhoubný herpesvirus. Když přefiltrovaný výtažek z nakažených zvířat vpíchli zdravým, začala hynout také.
          Po ozáření, které virus ničí, neškodil. Pokles výnosů tedy nelze vydávat za následek
          kyselejší vody.{" "}
          <SourceLink id={virus}>(Schikorski a kol. 2011)</SourceLink>
        </p>
        <p>
          Oregonský a francouzský případ vypadají zvenčí stejně, protože v obou zmizely mladé ústřice. Příčiny se liší. V Oregonu pomohla
          změna vody, ve Francii úhyn přenášel virus. Proto samotný pokles výroby nikdy nestačí jako
          důkaz okyselení.{" "}
          <SourceLink id={hatchery}>(Barton a kol. 2015)</SourceLink>{" "}
          <SourceLink id={virus}>(Schikorski a kol. 2011)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          Často citovaný souhrn 228 studií řadí měkkýše mezi nejcitlivější skupiny. Tvorba schránky u nich klesla
          průměrně o 40&nbsp;%, vývoj larev o 25&nbsp;% a růst o 17&nbsp;%. Souhrn bral pokusy s poklesem pH nejvýš o půl
          jednotky. U korýšů a ostnokožců, mezi které patří ježovky, průkazný účinek na tvorbu schránky nenašel. Larvy měkkýšů přežívaly hůř než
          dospělí.{" "}
          <SourceLink id={review2013}>(Kroeker a kol. 2013)</SourceLink>
        </p>
        <p>
          Novější přehled 985 studií zní mírněji. Tvorbu vápence okyselení průkazně zhoršilo jen asi
          ve třech z deseti pozorování a růst larev ve čtyřech z deseti. Autoři soudí, že většina druhů se s vodou
          odpovídající konci století vyrovná. I oni však mezi zranitelné řadí larvy mlžů. Rozdíl vzniká hlavně tím, co se počítá. Jeden souhrn průměruje
          velikost změny, druhý sčítá případy.{" "}
          <SourceLink id={review2022}>(Leung a kol. 2022)</SourceLink>
        </p>
        <p>
          Třetí přehled ukázal, že hodně záleží na síle okyselení. Při úrovni odpovídající mírnějším emisím se
          průměrné vlastnosti bezobratlých jedním směrem průkazně neposunuly. Při velmi vysokých klesly přežití, růst i tvorba schránek. Už při mírnější úrovni se
          ale jednotlivé druhy vychylovaly na obě strany a v průměru se to vyrušilo.{" "}
          <SourceLink id={review2024}>(Alter a kol. 2024)</SourceLink>
        </p>
        <p>
          Všechny tři souhrny stojí převážně na krátkých pokusech v nádržích a zčásti na stejných studiích, takže nejde o tři nezávislá potvrzení. Málokterý trval přes celý život
          živočicha a přes víc generací. Shodují se tedy v tom, kdo je nejcitlivější. Kolik jedinců v moři skutečně
          ubude, z nich vyčíst nejde.
        </p>

        <h2 id="podil-cloveka">Podíl lidských emisí</h2>
        <h3 id="podil-na-vode">Podíl na změně vody</h3>
        <p>
          Lidské emise prokazatelně zhoršily vodu i v zátoce, ze které čerpá oregonská líheň. Vědci od naměřených hodnot
          odečetli uhlík, který moře přijalo od roku 1850. Nasycení by bez něj bylo asi o 0,3 vyšší a pH
          o 0,1. Zdánlivě malý posun má velký následek, protože zátoka leží blízko meze. Voda s nasycením
          pod 1,5 je díky němu častější skoro o 240&nbsp;%.{" "}
          <SourceLink id={netarts}>(Fairchild a Hales 2021)</SourceLink>
        </p>
        <p>
          Letní výstup vody z hloubky je přirozený a přicházel by i bez člověka. Emise ho nezpůsobily, jen k němu
          přidaly další oxid uhličitý. U líhně tedy působí obojí společně. Jinde převažují místní vlivy, třeba živiny
          z polí, které se do podílu klimatické změny počítat nemají.{" "}
          <SourceLink id={netarts}>(Fairchild a Hales 2021)</SourceLink>
        </p>

        <h3 id="podil-na-zivocisich">Podíl na schránkách a larvách</h3>
        <p>
          Dál než k vodě došly dva druhy studií. První dosazuje předprůmyslovou vodu do vztahu změřeného na dnešních
          plovoucích plžích. Druhý larvy v takové vodě skutečně chová. Graf ukazuje oba a odlišuje výpočet od
          pokusu.
        </p>
        <Figure
          id="graf-podil"
          file="podil-cloveka"
          height={500}
          ownCalculation
          alt="Horní část, výpočet: vážně rozpuštěnou schránku by v předprůmyslové vodě mělo u pobřeží 39 a 36 % plovoucích plžů, v době plaveb 58 a 56 %. Dál od břehu 8 a 12 % proti 34 a 37 %. Dolní část, pokus: larev mlže Mercenaria mercenaria přežilo 40 % v předprůmyslové vodě a 20 % v dnešní, hřebenatek Argopecten irradians 74 a 43 %."
        >
          Svislé osy udávají procenta. Prázdné sloupce autoři spočítali z křivky s 95% pásem spolehlivosti, které v tabulce
          číslem neuvádějí. Plné sloupce jsou průměry čtyř nádob při 250 a 390 ppm CO₂. Graf sestavila
          Klimatologie.eu podle{" "}
          <SourceLink id={pteropods}>(Feely a kol. 2016, tab. 2)</SourceLink>{" "}
          <SourceLink id={pastCo2}>(Talmage a Gobler 2010)</SourceLink>.
        </Figure>
        <p>
          Blízko amerického břehu přidaly emise vážné rozpouštění asi u pětiny plovoucích plžů. Přes třetinu by ho
          podle výpočtu měla i v předprůmyslové vodě. Dál od břehu je lidský podíl větší, protože tam dřív voda škodila jen málokterým. Výsledek si může čtenář
          ověřit. Do vzorce −66,29 krát přirozený logaritmus nasycení plus 61,21 stačí dosadit 1,05 a vyjde 58&nbsp;%.{" "}
          <SourceLink id={pteropods}>(Feely a kol. 2016)</SourceLink>{" "}
          <SourceLink id={ownData}>(vlastní výpočet)</SourceLink>
        </p>
        <p>
          Larvy dvou jedlých mlžů přežívaly v předprůmyslové vodě asi 1,7krát až dvakrát častěji než v dnešní. Rostly rychleji a schránka jim
          vyšla silnější. Pokus je cenný tím, že nemluví o budoucnosti, ale o změně, která
          už nastala. Provedla ho jediná laboratoř na dvou druzích a při stálé teplotě. Pro ústřice velké podobné
          srovnání s otevřeným plným textem nemáme.{" "}
          <SourceLink id={pastCo2}>(Talmage a Gobler 2010)</SourceLink>
        </p>

        <h3 id="konec-retezce">Chybějící krok k úlovkům a výnosům</h3>
        <p>
          Doložená cesta končí u jednotlivých zvířat. Víme, že emise zhoršily vodu, a víme, že taková voda larvám
          a tenkým schránkám škodí. Práci, která by spočítala, o kolik kvůli tomu ubylo divokých mlžů, plovoucích plžů nebo
          sklizených ústřic, jsme ale nenašli. Ani úhyn v Oregonu v letech 2007 a 2008 nemá vyčíslený podíl.
        </p>
        <p>
          Procenta z předchozích kroků přitom nejde přenést na úlovek. Poloviční počet larev v nádrži neznamená poloviční počet dospělých v moři,
          protože přeživším zbude víc místa a potravy. K odpovědi by byl potřeba model celé populace s předprůmyslovou
          a dnešní vodou, ověřený na dlouhém záznamu z přírody. Takovou práci jsme pro mlže nenašli.
        </p>

        <h2 id="vyhled">Výhled do konce století</h2>
        <p>
          Budoucnost schránek závisí na tom, kolik oxidu uhličitého ještě přidáme. Horní část grafu ukazuje, jak
          se podle emisí změní voda v celém oceánu. Dolní část přináší výsledek čtrnáctiměsíčního pokusu, který budoucí vodu zkoušel na chovaných mlžích ve Středomoří.
        </p>
        <Figure
          id="graf-vyhled"
          file="vyhled"
          height={480}
          alt="Horní část: pokles pH hladiny oceánu proti letům 1870–1899 o 0,11 v letech 2015–2024 a na konci století o 0,16 při nízkých, 0,26 při středních, 0,36 při vysokých a 0,44 při velmi vysokých emisích. Dolní část: ústřic přežilo 84 % v dnešní vodě a ve vodě let 2050 a 2075, 77 % ve vodě roku 2100. Slávek přežilo 61 % v dnešní vodě a v budoucí téměř žádná."
        >
          V panelu A jsou průměry 14 modelů proti letům 1870–1899, krátké úsečky spojují nejnižší a nejvyšší model. V panelu B je pod sloupci uvedeno, o kolik byla voda teplejší a kyselejší než dnes. Graf sestavila
          Klimatologie.eu podle{" "}
          <SourceLink id={phProjection}>(vlastní projekce pH)</SourceLink>{" "}
          <SourceLink id={thau}>(Pernet a kol. 2025)</SourceLink>, licence CC BY 4.0.
        </Figure>

        <h3 id="vyhled-voda">Voda</h3>
        <p>
          Při velmi vysokých emisích (scénář SSP5-8.5) klesne pH hladiny do let 2080 až 2099 o 0,44 proti konci
          19. století. Při nízkých (SSP1-2.6) o 0,16, takže velká část poklesu už proběhla. Rozdíl mezi oběma cestami
          je větší než celá dosavadní změna. Podrobnosti včetně rozpětí modelů rozebírá projekce{" "}
          <Link href="/projekce/okyselovani-oceanu/">Jak se bude měnit pH povrchového oceánu při různých emisích CO₂?</Link>{" "}
          <SourceLink id={phProjection}>(vlastní projekce pH)</SourceLink>
        </p>
        <p>
          Voda v zátokách a u pobřeží průměr oceánu přesně nesleduje. Kde voda už dnes kolísá kolem meze, přibude
          nevhodných dnů i při malém poklesu. V Baltu nebo u ústí řek bude hodně záležet na živinách a sladké vodě. Pro jednotlivé chovy
          proto světové číslo udává směr, nikoli předpověď.
        </p>

        <h3 id="vyhled-thau">Středomořský chov v budoucí vodě</h3>
        <p>
          Slávky v budoucí vodě téměř všechny uhynuly, ústřice vydržely. Francouzští vědci chovali oba druhy
          přes čtrnáct měsíců ve vodě z laguny Thau. Tu průběžně ohřívali a okyselovali podle vysokých emisí (scénář
          SSP3-7.0) pro roky 2050, 2075 a 2100. Zvířata žila z přirozené potravy a s přirozeným střídáním ročních dob.{" "}
          <SourceLink id={thau}>(Pernet a kol. 2025)</SourceLink>
        </p>
        <p>
          I přeživší ústřice za to platily. Ve vodě roku 2100 přibraly o 40&nbsp;% méně hmoty a včas dozrála
          jen necelá polovina, kdežto v dnešní vodě přes devadesát procent. Potomků nakonec bylo podobně jako
          od rodičů z dnešní vody. Slávek hynulo hodně i v dnešní vodě, protože léto 2023 bylo v laguně velmi teplé
          a voda dosáhla 30,7&nbsp;°C.{" "}
          <SourceLink id={thau}>(Pernet a kol. 2025)</SourceLink>
        </p>
        <p>
          Pokus neumí říct, co z toho způsobilo teplo a co kyselost. Obojí měnil zároveň. Slávky v budoucí vodě hynuly hlavně v nejteplejších měsících, což ukazuje spíš na teplo. Autoři sami upozorňují, že ztráty slávek mohou být horním odhadem. Chovatelé by
          navíc mohli přejít na jiný druh, hlubší vodu nebo dřívější sklizeň.{" "}
          <SourceLink id={thau}>(Pernet a kol. 2025, s. 4 a 15)</SourceLink>
        </p>

        <h3 id="vyhled-hospodarstvi">Hospodářské odhady</h3>
        <p>
          Evropské chovy a lov měkkýšů by mohly na konci století přicházet o 0,7 až 1 miliardu dolarů ročně.
          Odhad počítá s velmi vysokými emisemi (scénář RCP8.5) a s tím, že tvorba schránek i sklizeň
          klesnou stejně o 40&nbsp;%. Nejvíc by ztratila Francie. Cenovou hladinu práce jednoznačně neuvádí, výrobní údaje bere
          z let 2001 až 2010.{" "}
          <SourceLink id={economy}>(Narita a Rehdanz 2017)</SourceLink>
        </p>
        <p>
          Tento předpoklad je nejslabším místem odhadu. Pomalejší stavba schránky neznamená stejně menší úlovek a dospělí
          mlži jsou odolnější než larvy. Výpočet také nepočítá s úpravou vody ani šlechtěním. Částka proto ukazuje
          spíš, kolik je v sázce, než kolik Evropa skutečně ztratí.{" "}
          <SourceLink id={economy}>(Narita a Rehdanz 2017)</SourceLink>
        </p>
        <p>
          Ve světě budou nejhůř připravené chudší země. Srovnání zranitelnosti chovů při stejném scénáři řadí
          na přední místa patnáct rozvojových států. Rozhoduje v nich slabá správa a chov druhů s úzkými nároky.
          Největší potíže čekají autoři po roce 2060. Hodnotili okyselení, teplo i dostupnost potravy
          dohromady, podíl samotné kyselosti tedy z jejich pořadí vyčíst nejde.{" "}
          <SourceLink id={vulnerability}>(Stewart-Sinclair a kol. 2020)</SourceLink>
        </p>

        <h2 id="nejistoty">Nejistoty</h2>
        <p>
          Nejpevnější je chemie vody a citlivost larev, kterou nezávisle potvrdilo několik laboratoří. Méně jisté
          je, nakolik se stejný účinek projeví ve volném moři. Nejslabším místem zůstává krok od poškozených
          larev a schránek k početnosti druhů, úlovkům a cenám.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <h3>Záznam z líhně</h3>
          <p>
            Obvyklou výrobu líhně studie uvádí jen nepřímo jako podíl. Naše hodnota deseti miliard má proto stejnou
            nepřesnost jako slovo „asi“ u uvedených 25&nbsp;%. Údaje zveřejnili lidé, kteří líheň provozují a na výsledku
            mají zájem. Souvislost s vodou ale potvrdilo i měření z roku 2009 a řízený pokus z let 2014 a 2015. Všechny tři
            práce pocházejí ze stejné líhně a zčásti od stejných autorů. Nezávislou oporu dávají pokusy ze státu New York, z Norska a z Německa.{" "}
            <SourceLink id={hatchery}>(Barton a kol. 2015)</SourceLink>{" "}
            <SourceLink id={buffering}>(Gimenez a kol. 2018)</SourceLink>
          </p>
          <h3>Pokusy v nádobách</h3>
          <p>
            Larvy v laboratoři mají stálou teplotu, dost potravy a žádné dravce. Mnoho starších pokusů drží kyselost
            stálou, ačkoli u pobřeží během dne kolísá. Vysoké hodnoty kolem 1&nbsp;500 mikroatmosfér navíc v otevřeném oceánu
            do konce století nenastanou ani při velmi vysokých emisích. Některé kontrolní skupiny měly nízké
            přežití, u norských hřebenatek jen 18&nbsp;%.{" "}
            <SourceLink id={scallop2017}>(Andersen a kol. 2017)</SourceLink>
          </p>
          <h3>Vlastní výpočet z 64 směsí</h3>
          <p>
            Hranice pásem jsme zvolili až po prohlédnutí dat a mají jen přehledně popsat zlom. V nejnižším pásmu je šest pokusů s ústřicí a třináct
            se slávkou. Každý druh pocházel z jediného chovu, takže výsledek neříká nic o rozdílech mezi
            populacemi. Teplota byla u obou druhů jiná.{" "}
            <SourceLink id={saturationData}>(Waldbusser a kol. 2015, data)</SourceLink>
          </p>
          <h3>Muzejní schránky</h3>
          <p>
            Ze starší doby zbývá málo kusů a nevíme, zda představují celou populaci. U ostrova Tatoosh jde o 11 schránek ze skládek
            a 5 archivních proti 31 dnešním. Vzorky z lodi Challenger čítají jen jednotlivé schránky. Tloušťku mění také teplota, potrava,
            dravci a místo, odkud mlž pochází.{" "}
            <SourceLink id={tatoosh}>(Pfister a kol. 2016)</SourceLink>{" "}
            <SourceLink id={challenger}>(Fox a kol. 2020)</SourceLink>
          </p>
          <h3>Podíl lidských emisí</h3>
          <p>
            Množství uhlíku od člověka se v pobřežní vodě neměří přímo, odhaduje se z vlastností vody. U amerického pobřeží
            činí nejistota odhadu asi 10 mikromolů na kilogram při hodnotách zhruba od 37 do 63. V zátoce Netarts autoři odečetli
            jedno stálé číslo pro celé období. Skutečný příspěvek v jednotlivých dnech se mohl lišit.{" "}
            <SourceLink id={pteropods}>(Feely a kol. 2016)</SourceLink>{" "}
            <SourceLink id={netarts}>(Fairchild a Hales 2021)</SourceLink>
          </p>
          <h3>Výběr literatury</h3>
          <p>
            Použili jsme jen práce s volně přístupným plným textem nebo daty. U studie se 64 směsmi vody je otevřený datový soubor, samotný
            článek nikoli, proto z něj přebíráme pouze data. Pokus s dospělými ústřicemi citujeme podle veřejné verze před
            recenzí.{" "}
            <SourceLink id={juveniles}>(Lutier a kol. 2021)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Oregonská líheň přišla v roce 2008 asi o tři čtvrtiny larev, když do ní přitékala voda chudá na uhličitany.
            Rozhodující je nasycení vody aragonitem. V pokusech se 64 směsmi vody se pod hodnotou 0,7 normálně vyvinula
            čtvrtina ústřičích larev, nad 1,4 přes devět desetin.{" "}
            <SourceLink id={hatchery}>(Barton a kol. 2015)</SourceLink>{" "}
            <SourceLink id={saturationData}>(Waldbusser a kol. 2015, data)</SourceLink>
          </p>
          <p>
            Nejcitlivější jsou larvy mlžů v prvních dnech života a plovoucí plži s tenkou schránkou. Odrostlé ústřice vydrží
            mnohem víc, jen mají tenčí lasturu. Krabi a humři v pokusu stavěli dokonce silnější krunýř. Slávky z Baltu snášejí
            kyselou vodu lépe než slávky ze Severního moře.{" "}
            <SourceLink id={juveniles}>(Lutier a kol. 2021)</SourceLink>{" "}
            <SourceLink id={species}>(Ries a kol. 2009)</SourceLink>{" "}
            <SourceLink id={baltic}>(Thomsen a kol. 2017)</SourceLink>
          </p>
          <p>
            Líhně se brání měřením vody, sodou a šlechtěním. Volně žijící druhy tuto možnost nemají. U divokých ústřic v americké zátoce ani ve výnosech evropských chovů se přitom vliv kyselosti zatím neprojevil zřetelně. Pokles francouzské produkce po roce 2008 souvisí s virem.{" "}
            <SourceLink id={hatchery}>(Barton a kol. 2015)</SourceLink>{" "}
            <SourceLink id={willapa}>(Ruesink a kol. 2018)</SourceLink>{" "}
            <SourceLink id={virus}>(Schikorski a kol. 2011)</SourceLink>
          </p>
          <p>
            Lidské emise zhoršily vodu a podle výpočtu přidaly vážné rozpouštění asi u pětiny plovoucích plžů blízko
            amerického břehu. Podíl na úlovcích a sklizni vyčíslený není. Při velmi vysokých emisích bude pokles pH na konci století čtyřikrát větší než dnešní, při nízkých asi o polovinu větší.{" "}
            <SourceLink id={pteropods}>(Feely a kol. 2016)</SourceLink>{" "}
            <SourceLink id={phProjection}>(vlastní projekce pH)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
