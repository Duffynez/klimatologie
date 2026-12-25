import Link from "next/link";
import { SourceLink } from "./SourceLink";

const seattleDays = [
  { day: "5. června", maximum: "18,9", visits: 12 },
  { day: "6. června", maximum: "12,8", visits: 12 },
  { day: "7. června", maximum: "17,2", visits: 9 },
  { day: "26. června", maximum: "38,9", visits: 20 },
  { day: "27. června", maximum: "40,0", visits: 29 },
  { day: "28. června", maximum: "42,2", visits: 64 },
];

const hospitalDays = [
  { city: "Gaborone", other: { days: 417, visits: 25404 }, hot: { days: 42, visits: 2884 } },
  { city: "Karáčí", other: { days: 2714, visits: 427708 }, hot: { days: 68, visits: 11625 } },
];

const usVisitsByCause = [
  { cause: "Všechny návštěvy", change: "+7,8", interval: "+7,3 až +8,2" },
  { cause: "Potíže z horka", change: "+66,3", interval: "+60,2 až +72,7" },
  { cause: "Vybrané nemoci ledvin", change: "+30,4", interval: "+23,4 až +37,8" },
  { cause: "Duševní poruchy", change: "+7,9", interval: "+5,2 až +10,7" },
  { cause: "Nemoci srdce a cév", change: "−2,2", interval: "−3,7 až −0,6" },
  { cause: "Nemoci dýchací soustavy", change: "−5,0", interval: "−6,5 až −3,4" },
  { cause: "Epilepsie", change: "−3,3", interval: "−11,2 až +5,3" },
];

const oneDecimal = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });

export function HeatEmergencyVisitsArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <details className="method-details">
          <summary>Obsah článku</summary>
          <nav aria-label="Části článku">
            <ul>
              <li><a href="#cesko">Urgentní příjmy v Česku</a></li>
              <li><a href="#evropa">Evropské pohotovosti</a></li>
              <li><a href="#tri-nemocnice">Vlna veder v Seattlu</a></li>
              <li><a href="#gaborone-a-karaci">Prudké oteplení v Gaborone a Karáčí</a></li>
              <li>
                <a href="#diagnozy">Diagnózy a skupiny pacientů</a>
                <ul>
                  <li><a href="#singapur-a-chile">Přímé účinky horka v Singapuru a Chile</a></li>
                  <li><a href="#ledvinova-kolika">Močové kameny v Soulu</a></li>
                  <li><a href="#deti">Dětské pohotovosti</a></li>
                  <li><a href="#bez-domova">Akutní péče o lidi bez domova</a></li>
                  <li><a href="#diagnozy-usa">Návštěvy podle diagnózy v USA</a></li>
                </ul>
              </li>
              <li><a href="#cina-a-dalsi-zeme">Rozdíly mezi regiony a zeměmi</a></li>
              <li><a href="#prehledove-studie">Přehledové studie</a></li>
              <li><a href="#podil-otepleni">Podíl oteplování způsobeného člověkem</a></li>
              <li><a href="#shrnuti">Shrnutí</a></li>
            </ul>
          </nav>
        </details>
        <h2 id="cesko">Urgentní příjmy v Česku</h2>
        <p>
          Při vedrech v červnu 2026 hlásila Fakultní nemocnice Ostrava přibližně o pětinu více
          pacientů. Fakultní nemocnice Brno ve stejné době výraznější nárůst nezaznamenala.
          Také mezi pražskými nemocnicemi se hlášení lišila. Fakultní nemocnice Motol
          a Homolka uvedla nárůst o 10 až 15 %, Všeobecná fakultní nemocnice o 15 až 25 %.
          Ministerstvo zdravotnictví zveřejnilo odhady jednotlivých pracovišť. Neuvedlo, kolik
          pacientů tam přicházelo před vedry ani s jak dlouhým obdobím nemocnice nárůst porovnávaly.{" "}
          <SourceLink id="WEB_MZCR_Vedra_Urgentni_Prijmy_2026">(Ministerstvo zdravotnictví ČR, 2026)</SourceLink>
        </p>
        <p>
          Za rok 2025 vykázala Fakultní nemocnice Ostrava 47 115 třídění pacientů podle
          naléhavosti potíží u 34 795 různých pojištěnců. V tabulce
          se toto třídění označuje jako triáž s kódem 06720. Patří sem výkony,
          u kterých nemocnice ve stejný den u téhož pacienta nevykázala také převzetí od záchranky.
          V tabulce Ústavu zdravotnických informací a statistiky jsou oba údaje vedle sebe
          v buňkách O132 a P132. K ověření nárůstu při červnových vedrech bychom potřebovali počty
          po dnech. Tato tabulka je sčítá za celý rok.{" "}
          <SourceLink id="DATA_UZIS_Urgentni_Prijmy_2025">(ÚZIS, list Data, řádek 132)</SourceLink>
        </p>

        <h3 id="horko-a-zdravi">Přehřátí a dehydratace</h3>
        <p>
          V Česku vzrostl průměrný počet{" "}
          <Link href="/pozorovani/vlny-veder/#vedra-v-cesku">tropických dnů</Link> s teplotou
          alespoň 30 °C z pěti ročně v letech 1961–1990 na přibližně jedenáct v letech 1991–2020.
          Člověk při silném pocení ztrácí vodu a soli. Mohou se objevit slabost, závratě nebo
          nevolnost. Když se tělo nedokáže ochladit, může dojít k úpalu. Souvislost s počasím
          pak mohou zdravotníci zachytit v popisu potíží nebo v diagnóze. Dehydratace sama má
          ovšem i jiné příčiny.{" "}
          <SourceLink id="WEB_Cesky_hydrometeorologicky_us_Vlny_veder_v_historii_a_dnes_27ba4cfb">(ČHMÚ, 2026)</SourceLink>{" "}
          <SourceLink id="WEB_NIOSH_Heat_Related_Illnesses">(NIOSH, přehled onemocnění z horka)</SourceLink>
        </p>

        <h3 id="ceska-evidence">Celostátní údaje</h3>
        <p>
          Všeobecná zdravotní pojišťovna
          evidovala v roce 2024 s diagnózou „Účinky horka a světla“ 1 665 léčených pojištěnců,
          v roce 2025 jich bylo 1 277. Počet akutních hospitalizací přitom klesl ze 66 na 61.
          Tabulka nerozlišuje, zda pacienty ošetřila pohotovost, nebo jiný lékař. Z těchto dvou
          ročních součtů proto nevyčteme, kolik lidí přišlo na pohotovost za konkrétní vlny veder.{" "}
          <SourceLink id="WEB_VZP_Ucinky_Horka_2025">(VZP ČR, tabulka do roku 2024)</SourceLink>{" "}
          <SourceLink id="WEB_VZP_Ucinky_Horka_2026">(aktualizace s údaji za rok 2025)</SourceLink>
        </p>
        <p>
          Jinou část péče zachytil tým Tomáše Janoše. Spojil denní teploty s <strong>8 634 643
          výjezdy záchranky</strong> k pacientům v 76 okresech a v Praze v letech
          2010–2019. Nejmenší počet výjezdů vyšel v souhrnném modelu při průměrné denní teplotě
          7,9 °C. Teplotám nad tímto minimem autoři připsali přibližně 2,3 % všech výjezdů
          (95% interval přibližně 2,2 až 2,5 %). Patří sem i mírně teplé dny.
          Posádka mohla člověka ošetřit na místě, takže výjezd se nemusí objevit mezi návštěvami nemocnice.{" "}
          <SourceLink id="DOI_10_1093_ije_dyaf051">(Janoš a kol. 2025, obrázky 1 a 5)</SourceLink>
        </p>
        <p>
          Přímo návštěvy urgentních příjmů sledovali Christine Le Thi a její kolegové z OECD. Porovnali je při
          mimořádně teplém a obvyklém počasí. Sledovali přehřátí, dehydrataci a příliš nízkou
          hladinu sodíku v krvi. Pro Česko vyšel v nejteplejší desetině týdnů proti týdnům kolem
          středu teplotního rozdělení odhad <strong>o 0,9 návštěvy více na 100 000 obyvatel
          za týden</strong>. Týdenní průměry teplot v nejteplejší skupině ležely mezi 19,6 a
          24,8 °C, ve srovnávací skupině mezi 6,3 a 8,9 °C. Výsledek se týká vybraných diagnóz.
          Výsledková tabulka 4.1 označuje český údaj
          jako týdenní, zatímco tabulka 3.1 popisuje česká hlášení jako roční. Z publikovaných
          tabulek proto nelze samostatně sestavit českou týdenní řadu.{" "}
          <SourceLink id="DOI_10_1787_9119ebd1_en">(Le Thi a kol. 2025, tabulky 3.1, 3.3 a 4.1)</SourceLink>
        </p>

        <h2 id="evropa">Evropské pohotovosti</h2>
        <p>
          Z fakultní nemocnice ve Veroně máme denní počty návštěv místních obyvatel za teplé
          sezony v letech 2011 a 2012. Pro každý den vypočítal tým Laury Ghirardi z teploty
          a vlhkosti vzduchu také pocitovou teplotu. Ke dni návštěvy pak přiřadil její průměr
          za tento den a tři předchozí dny.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0141054">(Ghirardi a kol. 2015, metody)</SourceLink>
        </p>
        <h3 id="verona-a-palma">Verona a Palma</h3>
        <p>
          Ve veřejném souboru S1 jsou pro každý den tři řádky,
          po jednom pro každou věkovou skupinu. Sečteme-li návštěvy ve sloupci „visits“, dostaneme
          za 75 dnů se čtyřdenním průměrem nad 28,6 °C celkem 12 082 návštěv, tedy <strong>161,1 návštěvy
          denně</strong>. Za zbývajících 173 dnů vychází 24 990 návštěv, tedy <strong>144,5
          denně</strong>. Hodnoty pro rozdělení dnů jsou ve sloupci „tempapp_l03“.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0141054_s002">(denní data z Verony, příloha S1)</SourceLink>
        </p>
        <p>
          Hranici 28,6 °C autoři odhadli podle toho, kde začala celková návštěvnost s rostoucí
          pocitovou teplotou stoupat strměji. Zatímco denní průměry 161,1 a 144,5 porovnávají
          dvě skupiny dnů, jejich model vyjadřuje změnu na jeden stupeň. Nad hranicí 28,6 °C
          připadlo na každý další stupeň o 3,75 % více návštěv (90% interval 3,01 až 4,49 %).
          Při výpočtu autoři zohlednili také den v týdnu, měsíc a znečištění vzduchu prachem.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0141054">(Ghirardi a kol. 2015, obrázek 1 a tabulka 1)</SourceLink>
        </p>
        <p>
          V nemocnici Son Espases v Palmě na Mallorce porovnali pohotovost a intenzivní péči
          v letech 2016–2021. Za vlnu veder považovali alespoň dva dny po sobě s maximem
          nejméně 35 °C. Ke dnům veder připočetli i následující týden, aby zachytili opožděné
          potíže. Proti ostatním dnům vyšlo o 12 % více návštěv pohotovosti (95% interval
          7 až 18 %). U přijetí na intenzivní péči se průkazná změna neukázala. Odhad odpovídal
          poklesu o 2 %, ale interval sahal od poklesu o 17 % po nárůst o 14 %.{" "}
          <SourceLink id="DOI_10_1007_s00420_024_02082_y">(Bujosa Mateu a kol. 2024, tabulka 3)</SourceLink>
        </p>

        <h3 id="francie-a-londyn">Francie a Londýn</h3>
        <p>
          Loïc Josseran a jeho kolegové porovnali 18 dnů v červenci 2006, kdy alespoň v části
          Francie platila výstraha před vedrem, se 74 ostatními dny téhož léta. Na 49 pohotovostech
          připadalo na den výstrahy průměrně 4 558 návštěv oproti 4 511 jindy. Tento rozdíl za všechny
          věkové skupiny nebyl statisticky průkazný. U lidí ve věku 75 let a více už nárůst rozlišili.
          Denní průměr stoupl ze 446 na 477 návštěv a častěji se mezi diagnózami objevovalo přehřátí
          a dehydratace. Samotný součet všech návštěv by tuto změnu skryl.{" "}
          <SourceLink id="DOI_10_1186_1472_6947_9_14">(Josseran a kol. 2009, tabulky 2 a 4)</SourceLink>
        </p>
        <p>
          V Londýně porovnali Ines Corcuera Hotz a Shakoor Hajat teploty s 13,4 milionu návštěv
          pohotovostí od dubna 2007 do března 2012. Zohlednili roční dobu a obvyklé rozdíly mezi
          dny v týdnu. Při zvýšení teploty zprůměrované za den návštěvy a dva předchozí dny
          o 1 °C vzrostl odhadovaný denní počet návštěv ze všech příčin o 1,0 %
          (95% interval spolehlivosti 0,8 až 1,4 %). Delší řada tak zachytila i malou změnu
          celkové návštěvnosti, kterou je během jediné vlny veder těžší rozeznat.{" "}
          <SourceLink id="DOI_10_3390_ijerph17061957">(Corcuera Hotz a Hajat 2020, tabulka 2)</SourceLink>
        </p>

        <h2 id="tri-nemocnice">Vlna veder v Seattlu</h2>
        <p>
          Dne 28. června 2021 naměřili na letišti Seattle–Tacoma 42,2 °C. Ve třech nemocnicích
          v Seattlu porovnali lékaři sobotu až pondělí na vrcholu této{" "}
          <Link href="/pozorovani/vlny-veder/#severni-amerika-2021">vlny veder</Link>{" "}
          se stejnými dny v týdnu o tři týdny dříve. U dospělých hledali v diagnózách přímé
          účinky horka, dehydrataci a poruchy hospodaření těla s tekutinami a solemi.{" "}
          <SourceLink id="DATA_NOAA_Seattle_Tacoma_TMAX_2021_06">(denní měření na letišti)</SourceLink>{" "}
          <SourceLink id="DOI_10_1002_emp2_13098">(Wettstein a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(definice v tabulce S6)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="seattle-podklady">
              <caption>Návštěvy dospělých se sledovanými diagnózami ve třech nemocnicích v Seattlu, červen 2021</caption>
              <thead>
                <tr>
                  <th scope="col">Datum</th>
                  <th scope="col">Maximum na letišti (°C)</th>
                  <th scope="col">Návštěvy</th>
                </tr>
              </thead>
              <tbody>
                {seattleDays.map(({ day, maximum, visits }) => (
                  <tr key={day}>
                    <th scope="row">{day}</th>
                    <td>{maximum}</td>
                    <td>{visits}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="seattle-podklady">
            Počty návštěv lze odečíst v řádcích Saturday, Sunday a Monday ze sloupců „HRI ED
            Encounters“ v příloze studie. Teploty pocházejí ze sloupce TMAX v denních údajích
            stanice Seattle–Tacoma (USW00024233).{" "}
            <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(tabulka S4)</SourceLink>{" "}
            <SourceLink id="DATA_NOAA_Seattle_Tacoma_TMAX_2021_06">(teploty ve formátu CSV)</SourceLink>
          </figcaption>
        </figure>
        <p>
          Součtem prvních tří řádků dostaneme 33 návštěv se sledovanými diagnózami, za tři horké
          dny jich bylo 113. Celkový počet hodnocených návštěv dospělých ze všech příčin přitom
          vzrostl z 888 na 909. Podíl návštěv se sledovanými diagnózami se tak změnil z 3,7 %
          na 12,4 %. Když autoři srovnali vlnu veder s delší řadou od 1. do 25. června, jejich
          model odhadl nárůst o 21,7 návštěvy za den (95% interval 14,7 až 28,6).{" "}
          <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(tabulky S2 a S5)</SourceLink>
        </p>

        <h3 id="ctyri-staty">Hlášení za čtyři státy USA</h3>
        <p>
          Červnová vedra v roce 2021 zachytila také síť pohotovostí v Oregonu, Washingtonu,
          Idahu a na Aljašce.
          V hlášeních hledala jak zmínky o horku v důvodu návštěvy, tak diagnózy
          spojené s vysokou venkovní teplotou. Zpráva počítá návštěvy, nikoli
          jednotlivé osoby. Z 3 504 návštěv kvůli horku za květen a červen jich 2 779 připadlo
          na šest dnů od 25. do 30. června.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(Schramm a kol. 2021)</SourceLink>
        </p>
        <p>
          V den vrcholu 28. června zaznamenala všechna zapojená pracoviště 1 090 návštěv kvůli horku.
          Pro meziroční srovnání vybrali autoři jen pohotovosti s pravidelným a dostatečně úplným
          hlášením. V nich napočítali <strong>1 038 návštěv oproti devíti</strong> dne 28. června
          2019. Rok 2020 vynechali kvůli změnám ve vyhledávání péče za pandemie.{" "}
          <SourceLink id="DOI_10_15585_mmwr_mm7029e1">(denní graf CDC a výběr pracovišť)</SourceLink>
        </p>

        <h2 id="gaborone-a-karaci">Prudké oteplení v Gaborone a Karáčí</h2>
        <p>
          Nemocnice Princess Marina v botswanském Gaborone a Aga Khan v pákistánském Karáčí
          patřily mezi 18 nemocnic z pěti zemí, v nichž Naomi van der Linden a její kolegové
          sledovali návštěvnost po prudkém oteplení. Stejných 30 °C může přijít po chladném měsíci
          i po mnoha podobně teplých dnech. Autoři proto mimo jiné vybrali dny, kdy průměrná teplota
          za tři dny převýšila průměr za předchozích třicet dnů nejméně o 4 °C. Podle této hranice
          lze rozdělit i veřejné záznamy obou nemocnic.{" "}
          <SourceLink id="DOI_10_1371_journal_pone_0214242">(van der Linden a kol. 2019)</SourceLink>{" "}
          <SourceLink id="DOI_10_7910_DVN_QHPZOX">(denní údaje nemocnic)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="dve-nemocnice-podklady">
              <caption>Průměrný počet návštěv za den na jedné pohotovosti</caption>
              <thead>
                <tr><th scope="col">Město</th><th scope="col">Ostatní dny</th><th scope="col">Po oteplení</th></tr>
              </thead>
              <tbody>
                {hospitalDays.map(({ city, other, hot }) => (
                  <tr key={city}>
                    <th scope="row">{city}</th>
                    <td>{oneDecimal.format(other.visits / other.days)}</td>
                    <td>{oneDecimal.format(hot.visits / hot.days)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="dve-nemocnice-podklady">
            Vlastní přepočet z denních záznamů s údajem o návštěvnosti i teplotním rozdílu.
            V Gaborone připadlo na obě skupiny 417 a 42 dnů v letech 2015–2016, v Karáčí
            2 714 a 68 dnů v letech 2009–2016. Prázdné záznamy jsme vynechali, zaznamenanou nulu započítali.{" "}
            <SourceLink id="DOI_10_7910_DVN_QHPZOX">(původní tabulka v Harvard Dataverse)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V Gaborone například připadlo na 42 dnů po oteplení 2 884 návštěv. Podělením vyjde
          průměr 68,7 návštěvy za den. V obou nemocnicích přišlo po prudkém oteplení více lidí.
          Jde o prosté denní průměry. Svou roli mohl hrát také den v týdnu a dvě městské nemocnice
          zachycují jen část obyvatel svých zemí.
        </p>

        <h2 id="diagnozy">Diagnózy a skupiny pacientů</h2>
        <p>
          Ve Francii může lékař k hlavnímu důvodu ošetření zapsat až deset dalších diagnóz.
          Émile Falola a jeho kolegové prošli záznamy pohotovostí v evropské části Francie od
          1. června do 15. září 2023. Našli <strong>16 361 návštěv</strong>, při nichž lékař
          na kterémkoli místě uvedl přehřátí, dehydrataci nebo nízkou hladinu sodíku v krvi.
          Hlavní diagnózu bylo možné určit u 16 339 návštěv. U 4 314 z nich šlo o jiný zdravotní
          problém. Lékař mohl například u dítěte s průjmem zapsat střevní infekci jako hlavní
          diagnózu a dehydrataci jako vedlejší. Kdyby se počítala jen hlavní diagnóza,
          unikla by přibližně čtvrtina takto zachycených návštěv. Samotný zápis
          dehydratace ovšem neurčuje, jak velkou roli u daného pacienta sehrálo venkovní horko.{" "}
          <SourceLink id="WEB_SPF_Falola_Urgences_2023">(Falola a kol. 2025, oddíl o diagnózách)</SourceLink>
        </p>
        <p>
          U dětí mladších šesti let, které do tohoto francouzského výběru patřily, byla ve 47 %
          případů hlavní diagnózou dehydratace. Mezi lidmi ve věku 6 až 39 let připadlo 58,9 %
          na přehřátí. Od 60 let byla nejčastější nízká hladina sodíku v krvi (41,9 %).
          Tyto podíly popisují celé sledované léto. Když autoři vybrali pouze oblasti a dny,
          kdy v místě probíhala některá ze čtyř vln veder, zůstalo 2 242 návštěv.{" "}
          <SourceLink id="WEB_SPF_Falola_Urgences_2023">(hlavní diagnózy podle věku a výsledky za dny veder)</SourceLink>
        </p>

        <h3 id="singapur-a-chile">Přímé účinky horka v Singapuru a Chile</h3>
        <p>
          V Singapore General Hospital prošli lékaři záznamy své pohotovosti z let 2008–2020
          a vybrali pacienty s diagnózou, jako je vyčerpání z horka, mdloba z horka nebo úpal.
          Mezi více než 1,8 milionu záznamů našli 426 takových případů. Polovině pacientů
          bylo nejvýše 32 let. Ze 19 dnů, kdy
          s potížemi z horka přišli alespoň čtyři lidé, připadlo 12 na singapurský maraton
          nebo doprovodné závody.{" "}
          <SourceLink id="DOI_10_1177_20101058241232182">(Okada a kol. 2024, výsledky a obrázek 2)</SourceLink>
        </p>
        <p>
          V Chile sleduje ministerstvo zdravotnictví ošetření spojená s vystavením horku v síti
          pohotovostí po celé zemi. Uprostřed jihoamerického léta vykázala síť 2. ledna 2026
          celkem 35 takových ošetření, druhý den 78 a třetí den 53. Každý bod v denním grafu
          představuje skutečně vykázaná ošetření. K odhadu, kolik návštěv navíc přineslo počasí,
          bychom potřebovali znát také očekávaný počet za srovnatelných chladnějších dnů.{" "}
          <SourceLink id="WEB_MINSAL_Chile_Urgencias_Calor_2026">(chilské ministerstvo zdravotnictví, denní graf na straně 5)</SourceLink>
        </p>

        <h3 id="ledvinova-kolika">Močové kameny v Soulu</h3>
        <p>
          Na čtyřech pohotovostech v Soulu sledovali SeoYeon Lee a její kolegové 14 518 pacientů,
          kteří přišli s kameny v močových cestách
          v letech 2005–2013. Když se člověk vrátil během sedmi dnů, započítali jen první návštěvu.
          Při průměrné denní teplotě 29 °C oproti 13 °C vyšlo po započtení odezvy za dvacet dnů
          odhadované riziko návštěvy 2,54násobné (95% interval 1,67 až 3,87). Nárůst byl patrný už během
          prvních pěti dnů. Když člověk ztratí pocením více vody, než doplní, moč se zahustí
          a látky, které tvoří kameny, mohou snadněji krystalizovat. Z data ošetření víme, kdy
          už kámen působil potíže. Mohl vzniknout i dříve.{" "}
          <SourceLink id="DOI_10_3346_jkms_2016_31_5_750">(Lee a kol. 2016, tabulka 3 a obrázek 1)</SourceLink>
        </p>

        <h3 id="deti">Dětské pohotovosti</h3>
        <p>
          Ve dvou nemocnicích v kanadském městě London zaznamenali od června do srpna v letech
          2002–2019 celkem 95 454 dětských návštěv. Ošetření kvůli úrazům
          autoři do denních počtů nezahrnuli. Místní maximum 33,1 °C patřilo
          k nejteplejšímu procentu letních dnů. Ve srovnání s maximem 21 °C byl odhadovaný
          počet těchto návštěv při započtení odezvy až do sedmého dne o 22 % vyšší
          (95% interval 12 až 32 %). Nejzřetelněji se zvýšení projevilo druhý až pátý den po horku.{" "}
          <SourceLink id="DOI_10_1093_pch_pxaa096">(Wilk a kol. 2021, obrázek 1)</SourceLink>
        </p>
        <p>
          V USA spojil tým Aarona Bernsteina 3,8 milionu návštěv ze 47 dětských nemocnic
          od května do září let 2016–2018. Pro každou nemocnici porovnal denní maximum na hranici
          nejteplejších pěti procent místních dnů s teplotou, při níž model odhadoval nejnižší
          návštěvnost. Při započtení následků až do sedmého dne vyšlo u všech důvodů návštěvy
          zvýšení o 17 % (95% interval 12 až 21 %). U potíží z horka včetně dehydratace a poruch
          hospodaření se solemi činilo 83 % (31 až 157 %). I v týchž nemocnicích tedy záleží
          na tom, s jakými potížemi děti přišly.{" "}
          <SourceLink id="DOI_10_1289_EHP8083">(Bernstein a kol. 2022, obrázek 2)</SourceLink>
        </p>

        <h3 id="bez-domova">Akutní péče o lidi bez domova</h3>
        <p>
          Ve dvou nemocnicích v kalifornském okrese San Diego zaznamenával personál při příjmu
          také to, zda má pacient kde bydlet. Od května do září let 2012–2019 připadlo 24 688
          z 242 262 návštěv na lidi bez domova. Přiřadit jim teplotu podle trvalé adresy bývá
          obtížné. Tým Lary Schwarz proto dal při výpočtu místních teplot větší váhu oblastem,
          kde sčítání zachytilo více lidí bez domova. Při alespoň dvou dnech po sobě s maximem
          nad hranicí nejteplejšího procenta místních dnů vyšel oproti srovnávacím dnům poměr
          šancí na návštěvu 1,29 (95% interval 1,02 až 1,64). Tuto hranici splnily během osmi
          teplých sezon jen čtyři události.{" "}
          <SourceLink id="DOI_10_2105_AJPH_2021_306557">(Schwarz a kol. 2022, tabulka 2 a obrázek 1)</SourceLink>
        </p>
        <p>
          V Londýně sledovali jinou část péče. V letech 2011–2019 našli nejméně 148 177
          akutních přijetí na nemocniční lůžko se záznamem „bez stálé adresy“. Při denním maximu
          25 °C oproti 6 °C vyšlo přibližně o 36 % vyšší riziko přijetí (95% interval
          po zaokrouhlení 22 až 58 %). Do této skupiny se mohl dostat i člověk, který svou adresu
          nechtěl uvést.{" "}
          <SourceLink id="DOI_10_2105_AJPH_2023_307351">(Hajat a kol. 2023, obrázek 1)</SourceLink>
        </p>

        <h3 id="diagnozy-usa">Návštěvy podle diagnózy v USA</h3>
        <p>
          Shengzhi Sun a jeho kolegové spojili téměř 22 milionů návštěv dospělých pojištěnců
          v USA od května do září let 2010–2019 s teplotou v okrese bydliště. Ke dni návštěvy
          přiřadili pro srovnání stejné dny v týdnu téhož měsíce a roku. Pro každý okres pak
          porovnali dvě denní maxima. První bylo na hranici pěti procent nejteplejších dnů teplé
          sezony, druhé na hranici jednoho procenta nejchladnějších. Započítali den vedra
          i následujících pět dnů. U všech návštěv dohromady vyšel nárůst o 7,8 %. Při obvyklé
          četnosti návštěv v tomto souboru to podle autorů odpovídalo 8,4 návštěvy navíc
          na 100 000 lidí za den (95% interval 7,9 až 8,8).{" "}
          <SourceLink id="DOI_10_1136_bmj_2021_065653">(Sun a kol. 2021, metody a tabulka 1)</SourceLink>
        </p>
        <figure className="method-data-output method-data-output--compact heat-diagnoses-table">
          <div className="method-data-output__table-wrap">
            <table aria-describedby="diagnozy-usa-podklady">
              <caption>Rozdíl v riziku návštěvy mezi velmi horkým a chladným dnem v USA</caption>
              <thead>
                <tr><th scope="col">Důvod návštěvy</th><th scope="col">Změna (%)</th><th scope="col">95% interval (%)</th></tr>
              </thead>
              <tbody>
                {usVisitsByCause.map(({ cause, change, interval }) => (
                  <tr key={cause}><th scope="row">{cause}</th><td>{change}</td><td>{interval}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
          <figcaption id="diagnozy-usa-podklady">
            Každý řádek vztahuje změnu k návštěvám pro danou příčinu. Mezi potíže z horka autoři
            řadili i dehydrataci a poruchy hospodaření těla s vodou a solemi. Epilepsii zvolili
            předem jako kontrolu postupu. Její interval zahrnuje i nulovou změnu.{" "}
            <SourceLink id="DOI_10_1136_bmj_2021_065653">(tabulka 1, sloupec relativní změny při extrémním horku)</SourceLink>
          </figcaption>
        </figure>
        <p>
          V americkém souboru byla souvislost nejsilnější už v den vedra a část nárůstu přetrvala
          ještě jeden až dva dny. Studie přiřadila návštěvu k jediné hlavní diagnóze. Pacient se
          srdečním onemocněním ošetřený především pro dehydrataci se tedy mohl započítat mezi
          potíže z horka. Výsledky se vztahují na lidi s komerčním zdravotním pojištěním
          nebo s pojištěním v programu Medicare Advantage.{" "}
          <SourceLink id="DOI_10_1136_bmj_2021_065653">(výběr pojištěnců, diagnózy a obrázek 3)</SourceLink>
        </p>

        <h2 id="cina-a-dalsi-zeme">Rozdíly mezi regiony a zeměmi</h2>
        <p>
          V Číně sestavil tým Yu Wang denní součty ze 631 782 návštěv na 18 místech během čtyř
          letních období od roku 2014 do roku 2017. Při zvýšení průměrné denní teploty o 1 °C
          vyšlo v souhrnu o 1,07 % více návštěv (95% interval 0,46 až 1,67 %). Stejným postupem
          vyšel na jihu nárůst o 1,96 % (0,92 až 3,02 %) a na severu o 0,55 %
          (od poklesu o 0,64 % po nárůst o 1,76 %). V severních oblastech tedy data připouštějí
          i téměř stejnou návštěvnost při obou teplotách.{" "}
          <SourceLink id="DOI_10_1016_j_envint_2020_105486">(Wang a kol. 2020, tabulky 1 až 3)</SourceLink>
        </p>
        <p>
          Wenhua Yu se spoluautory porovnal také různé země. Ve více než 100 milionech letních návštěv
          z let 2000–2019 porovnali počasí v den návštěvy s počasím ve stejné dny v týdnu téhož měsíce a roku.
          Ve všech pěti sledovaných oblastech rostla za velmi horkých dnů šance na návštěvu.
          Soubor zahrnoval brazilské regiony, část Kanady, Nový Jižní Wales v Austrálii,
          Nový Zéland a šest městských oblastí Tchaj-wanu. Nejteplejších pět procent místních dnů
          přitom v každé oblasti znamenalo jinou teplotu. Souvislost se měnila i v čase.
          V Novém Jižním Walesu ve druhé části sledovaného období zeslábla, v brazilských
          regionech naopak zesílila.{" "}
          <SourceLink id="DOI_10_1038_s41467_026_73338_z">(Yu a kol. 2026, obrázky 3 až 5)</SourceLink>
        </p>

        <h2 id="prehledove-studie">Přehledové studie</h2>
        <p>
          V Seattlu se během tří horkých dnů zvýšil hlavně počet ošetření pro vybrané potíže.
          Wendy Jingyi Wu a její kolegové zkoumali, jak často nemocnice za veder zaznamenaly
          nárůst i v celkové návštěvnosti. V šesti odborných databázích hledali práce vydané
          anglicky od roku 2000 do srpna 2021. Vybrali 31 studií o dospělých na pohotovostech.
          V 18 pracích našli za veder nárůst návštěvnosti. V pěti se rozdíl v celkovém počtu nepodařilo
          spolehlivě rozlišit, přesto v nich přibylo pacientů v některých věkových skupinách nebo
          s určitými diagnózami. Zbývajících osm prací dny veder s ostatními dny takto nesrovnalo.{" "}
          <SourceLink id="DOI_10_1111_1742_6723_14317">(Wu a kol. 2023, oddíl o návštěvách pohotovostí)</SourceLink>
        </p>
        <p>
          Ali PoshtMashhadi a jeho kolegové v přehledu výzkumu z let 2012–2024 našli 42 prací
          o teplotě a neodkladné péči. Z nich 22 zkoumalo vlny veder. Přehled zahrnuje i práce
          o výjezdech záchranek, chladném počasí nebo běžném kolísání teploty. Za horkého počasí
          přibývali na pohotovostech také pacienti s úrazy nebo se zhoršením chronických nemocí.
          Část autorů počítala návštěvy během několikadenních veder,
          jiní odhadovali změnu na každý stupeň oteplení, podobně jako tým ve Veroně.{" "}
          <SourceLink id="DOI_10_1016_j_scitotenv_2025_178869">(PoshtMashhadi a kol. 2025, oddíly 3.3 a 3.4)</SourceLink>
        </p>

        <h3 id="starsi-pacienti">Starší pacienti a děti</h3>
        <p>
          Tým Antonia Pinta shromáždil 55 prací o využívání zdravotní péče lidmi od 60 let se
          zvýšenou zranitelností. Pro pohotovosti uvádí samostatný výpočet z 12 prací. Autoři
          statisticky spojili poměry, které jednotlivé týmy odhadly pro návštěvu za vlny veder
          vůči srovnávacím dnům. Jednička by znamenala stejnou pravděpodobnost návštěvy v obou
          obdobích. Společný odhad vyšel <strong>1,09</strong> (95% interval spolehlivosti
          1,06 až 1,13). Studie se však značně lišily ve výběru pacientů, diagnóz i v tom,
          jaké počasí už označily za vlnu veder. Rozmezí 1,06 až 1,13 vyjadřuje přesnost
          společného odhadu. Rozptyl mezi jednotlivými místy byl větší.{" "}
          <SourceLink id="DOI_10_3390_diseases14050176">(Pinto a kol. 2026, obrázek 5 a tabulka 3)</SourceLink>
        </p>
        <p>
          Vlivem horka na zdraví dětí se zabývá přehled Laury Schapiro a jejích kolegů.
          Zahrnuje 113 publikací. Z nich se 22 věnuje návštěvám pohotovostí nebo přijetím
          do nemocnice. Osm pochází z Austrálie a sedm z USA. Přehled vychází mimo jiné z obou popsaných studií dětských
          pohotovostí v Kanadě a USA.{" "}
          <SourceLink id="DOI_10_1016_j_joclim_2024_100335">(Schapiro a kol. 2024, oddíl 3.2.2)</SourceLink>{" "}
          Obě tyto původní práce započítaly návštěvy až do sedmého dne po horkém dni.{" "}
          <SourceLink id="DOI_10_1093_pch_pxaa096">(Wilk a kol. 2021)</SourceLink>{" "}
          <SourceLink id="DOI_10_1289_EHP8083">(Bernstein a kol. 2022)</SourceLink>
        </p>

        <h3 id="prehled-ledvinove-koliky">Ledvinová kolika</h3>
        <p>
          Práci ze Soulu zahrnula také metaanalýza týmu Hoimonty Mazumder. Z 26 studií o ledvinové
          kolice, tedy prudké bolesti často vyvolané močovým kamenem, bylo možné 23 použít pro
          výpočet účinku vyšší teploty. Na vzestup průměrné denní teploty o 1 °C připadlo
          v souhrnu zvýšení rizika o 2,4 % (95% interval 2,0 až 2,8 %). Autoři zahrnuli různé
          způsoby evidence včetně pohotovostí a hospitalizací. Výsledky jednotlivých studií
          se natolik lišily, že samotný společný odhad poskytuje málo informací o velikosti
          nárůstu v konkrétní nemocnici.{" "}
          <SourceLink id="DOI_10_1016_j_xkme_2025_101179">(Mazumder a kol. 2026, tabulka 1 a výsledky metaanalýzy)</SourceLink>
        </p>

        <h3 id="prehled-bezdomovectvi">Zdraví lidí bez domova</h3>
        <p>
          Jolly Noor a její kolegové našli 11 studií o zdravotních rizicích horka u lidí bez
          domova. Čtyři práce se věnovaly neodkladné péči. Patří k nim i studie ze San Diega
          a Londýna. V San Diegu se počítaly návštěvy lidí bez domova na dvou pohotovostech,
          v Londýně až přijetí na nemocniční lůžko. Každý z těchto údajů tak zachycuje jinou
          část péče.{" "}
          <SourceLink id="DOI_10_1007_s11524_025_00968_x">(Noor a kol. 2025, oddíl o neodkladné péči)</SourceLink>
        </p>

        <h2 id="podil-otepleni">Podíl oteplování způsobeného člověkem</h2>
        <p>
          <Link href="/mechanismy/mechanismy-vln-veder/#predpoved-2021">Opakovaná předpověď veder
          na severozápadě USA v červnu 2021</Link>{" "}
          ukázala, že lidské oteplování zesílilo vrchol teploty v průměru za oblast při hranici
          USA a Kanady o 1,3 °C (prostřední dvě třetiny odhadů 0,7 až 1,6 °C). Pro převod
          na zdravotní důsledky potřebujeme ještě vztah mezi teplotou a návštěvami.{" "}
          <SourceLink id="DOI_10_1038_s41467_024_48280_7">(Leach a kol. 2024)</SourceLink>{" "}
          <SourceLink id="DOI_10_5281_zenodo_10728125">(zpracovaná data a kód k obrázkům)</SourceLink>
        </p>
        <p>
          Michelle Young a její kolegové tento vztah odhadli pro jednotlivé regiony USA z hlášení
          pohotovostí za duben až říjen let 2018–2025. Pro každý den vypočítali, jaká teplota by
          byla v klimatu bez lidského oteplování stejně neobvyklá jako skutečně zaznamenaná teplota.
          Obě teploty pak dosadili do stejného vztahu mezi teplotou a návštěvností. Na severozápadě
          USA bylo 28. června 2021 mezi každými 100 000 návštěvami pohotovostí 6 763 návštěv kvůli
          horku. Z toho model připsal lidskému oteplování <strong>1 834 na 100 000 všech
          návštěv</strong> (95% predikční interval 1 677 až 1 996). Jde přibližně o 27 %
          tehdejší četnosti návštěv kvůli horku v regionu. Pro tři nemocnice v Seattlu studie
          samostatný odhad neuvádí.{" "}
          <SourceLink id="DOI_10_1007_s10584_026_04247_9">(Young a kol. 2026, obrázek 4B)</SourceLink>
        </p>
        <p>
          V australském státě Victoria se Yunfei Xing a jeho kolegové ptali na podíl mezi
          <strong> všemi návštěvami</strong> urgentních příjmů. Za teplá období od listopadu
          do března v letech 2014–2019 měli k dispozici přes 3,8 milionu návštěv ve 460 oblastech.
          Z rozdílu výpočtů pro skutečné klima a klima bez lidského oteplování připsali jeho vlivu
          0,21 % všech návštěv (95% interval 0,12 až 0,30 %). Americká čtvrtina se vztahuje
          k návštěvám kvůli horku v jediném mimořádném dni. Australský podíl zahrnuje všechny
          důvody návštěvy za několik sezon.{" "}
          <SourceLink id="DOI_10_1186_s12940_026_01289_5">(Xing a kol. 2026, tabulka 1 a příloha S7)</SourceLink>
        </p>
        <details className="method-details">
          <summary>Přepočet dat a meze srovnání</summary>
          <p>
            Některé původní práce čteme v několika přehledech. Například kalifornskou vlnu veder
            z roku 2006, kterou zkoumal tým Kim Knowlton, uvádějí ve svých tabulkách Wu i Pinto.
            Dětský přehled výslovně vychází z obou zde popsaných studií z Kanady a USA.
            Počty prací z těchto přehledů proto nelze sčítat jako nezávislá pozorování.
            V metaanalýze starších pacientů navíc autoři kombinovali poměry rizik, četností i šancí.
            Odhady se mezi studiemi lišily víc, než by vysvětlila samotná náhodná nepřesnost
            (ukazatel různorodosti I² = 94,4 %). Autoři také upozorňují, že studie s určitými
            výsledky mohly mít větší šanci na zveřejnění.{" "}
            <SourceLink id="DOI_10_1111_1742_6723_14317">(Wu, tabulka 3)</SourceLink>{" "}
            <SourceLink id="DOI_10_3390_diseases14050176">(Pinto, tabulka 3 a obrázek 5)</SourceLink>{" "}
            <SourceLink id="DOI_10_1016_j_joclim_2024_100335">(Schapiro, odkazy 26 a 27)</SourceLink>
          </p>
          <p>
            V souboru z Harvard Dataverse vyberte ve sloupci „hospital“ kód „marina“ pro Gaborone
            nebo „aku“ pro Karáčí. Ponechte řádky s číslem ve sloupcích „attendences“ (počet
            návštěv) i „EHIaccl“ (teplotní rozdíl). V každé nemocnici oddělte hodnoty „EHIaccl“
            alespoň 4 od ostatních. Součet návštěv vydělte počtem dnů v příslušné skupině.
            Karáčí má v souboru delší řadu. V Gaborone chybí také část teplotních údajů, takže
            malý počet dnů po oteplení omezuje přesnost srovnání.{" "}
            <SourceLink id="DOI_10_7910_DVN_QHPZOX">(data k opakování přepočtu)</SourceLink>
          </p>
          <p>
            Průměr za všechny dny dohromady vychází v našem přepočtu na 61,6 návštěvy denně
            v Gaborone a 157,9 v Karáčí. Studie uvádí 62 a 157. Pro Karáčí ovšem při stejné
            hranici 4 °C udává 104 dnů po oteplení a 2 690 ostatních, zatímco náš přepočet 68
            a 2 714. Příčinu tohoto rozdílu jsme nezjistili.{" "}
            <SourceLink id="DOI_10_1371_journal_pone_0214242">(van der Linden a kol. 2019, tabulky 2 a 3)</SourceLink>
          </p>
          <p>
            Ve Veroně autoři napočítali 74 dnů nad hranicí 28,8 °C, kterou odhadli pro
            návštěvy bez nejméně naléhavých případů. Ve veřejných datech leží nad touto hranicí
            i nad hranicí 28,6 °C shodně 75 dnů. Rozdíl jednoho dne studie nevysvětluje.{" "}
            <SourceLink id="DOI_10_1371_journal_pone_0141054">(Ghirardi a kol. 2015, výsledky)</SourceLink>{" "}
            <SourceLink id="DOI_10_1371_journal_pone_0141054_s002">(příloha S1)</SourceLink>
          </p>
          <p>
            Seattleský tým vyřadil z 2 103 návštěv 57 návštěv lidí mladších 18 let a 249 bez
            zařaditelné diagnózy. Součty jsou veřejné. K ověření diagnózy jednotlivce je třeba
            přístup k chráněným záznamům. Seattle leží ve sledované americké oblasti a část
            návštěv může být také v regionálním souboru. Americké práce proto nepředstavují tři
            nezávislé skupiny pacientů.{" "}
            <SourceLink id="DOI_10_1002_emp2_13098">(výběr záznamů v Seattlu)</SourceLink>{" "}
            <SourceLink id="DOI_10_1007_s10584_026_04247_9">(regionální sledování)</SourceLink>
          </p>
          <p>
            V mezinárodní práci se mezi zeměmi liší pokrytí i dostupnost péče. Například Kanada
            měla úplné řady pouze v některých provinciích a údaje z Brazílie pocházejí
            z nemocničního informačního systému veřejného zdravotnictví. Metody studie popisují jako
            srovnávací teplotu průměr maxim ve dnech návštěv, zatímco popisek obrázku 3 uvádí
            teplotu nejnižšího rizika. Zde proto využíváme směr vztahu napříč oblastmi.{" "}
            <SourceLink id="DOI_10_1038_s41467_026_73338_z">(Yu a kol. 2026, metody a obrázek 3)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Za červnových veder roku 2026 hlásila Fakultní nemocnice Ostrava asi o pětinu více
            pacientů. Fakultní nemocnice Brno ve stejné době výraznější změnu nezaznamenala.
            Nemocnice neuvedly výchozí počty ani období, s nímž srovnávaly. Jejich hlášení
            tak popisují zkušenost jednotlivých pracovišť. V českých datech sledovala OECD
            návštěvy s přehřátím, dehydratací nebo nízkou hladinou sodíku v krvi. Tyto návštěvy
            byly v součtu častější v nejteplejší desetině týdnů než v týdnech s obvyklou teplotou.{" "}
            <SourceLink id="WEB_MZCR_Vedra_Urgentni_Prijmy_2026">(hlášení českých nemocnic)</SourceLink>{" "}
            <SourceLink id="DOI_10_1787_9119ebd1_en">(OECD, tabulka 4.1)</SourceLink>
          </p>
          <p>
            Největší změnu někdy poznáme až podle toho, s čím lidé přišli. Ve třech nemocnicích
            v Seattlu napočítali za tři dny na vrcholu veder v červnu 2021 celkem 909 návštěv
            dospělých. Ve stejných dnech týdne o tři týdny dříve jich bylo 888. Návštěv tedy
            přibylo jen 21, zatímco počet ošetření pro přímé účinky horka, dehydrataci nebo
            poruchy rovnováhy tekutin a solí vzrostl z 33 na 113.{" "}
            <SourceLink id="DATA_Wettstein_2024_Seattle_Supplement">(Wettstein a kol., tabulky S2 a S4)</SourceLink>
          </p>
          <p>
            V přehledu studií o dospělých našel tým Wendy Wu 23 prací, které přímo porovnávaly
            dny veder s ostatními dny. V 18 z nich za veder vzrostl i celkový počet návštěv.
            Ve zbývajících pěti se nárůst projevil jen u některých skupin pacientů nebo diagnóz.
            Záleží také na tom, kolik dní po vedru ještě započítáme. Ve dvou nemocnicích
            v kanadském městě London byl nárůst
            dětských návštěv z jiných příčin než kvůli úrazu nejzřetelnější
            od druhého do pátého dne po horkém dni.{" "}
            <SourceLink id="DOI_10_1111_1742_6723_14317">(Wu a kol. 2023)</SourceLink>{" "}
            <SourceLink id="DOI_10_1093_pch_pxaa096">(Wilk a kol. 2021, obrázek 1)</SourceLink>
          </p>
          <p>
            Na severozápadě USA vědci pro 28. červen 2021 odhadli i příspěvek oteplování
            způsobeného člověkem. Vypočítali, jak časté by byly návštěvy kvůli horku při teplotě,
            která by byla v klimatu bez lidského oteplování stejně neobvyklá jako teplota naměřená
            toho dne. Bez tohoto oteplování by podle modelu byl podíl návštěv kvůli horku mezi
            všemi návštěvami pohotovostí v regionu asi o 27 % nižší. Pro obdobný výpočet v Česku
            bychom potřebovali znát vztah mezi
            místní teplotou a denními počty návštěv podle diagnózy i to, jak vysokých teplot by
            tu vedra dosahovala bez lidského vlivu.{" "}
            <SourceLink id="DOI_10_1007_s10584_026_04247_9">(Young a kol. 2026, obrázek 4B)</SourceLink>
          </p>
        </div>
      </div>
    </article>
  );
}
