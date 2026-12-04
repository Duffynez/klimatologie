import Link from "next/link";
import { ProjectionStudyFigure } from "./ProjectionStudyFigure";
import { SourceLink } from "./SourceLink";

const media = "/media/projekce/sucho-a-pudni-vlhkost";
const cook = "DOI_10_1029_2019EF001461";
const rakovec = "DOI_10_1029_2021EF002394";
const hari = "DOI_10_1038_s41598_020_68872_9";
const swann = "DOI_10_1073_pnas_1604581113";
const rehor = "DOI_10_3390_atmos12070913";
const ismn = "DOI_10_5194_hess_25_5749_2021";

export function SoilMoistureDroughtProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="vlhkost-pudy">Co se měří, když mluvíme o vlhkosti půdy?</h2>
        <p className="article-prose__intro">
          Vlhkost půdy je množství vody v pórech mezi zrnky zeminy. Udává se nejčastěji jako objem vody v daném
          objemu půdy. Říká, kolik vody zůstalo v půdě pro rostliny. Půdu doplňuje déšť a tající sníh. Vodu z ní odebírá výpar z povrchu, rostliny, které ji
          kořeny nasávají a listy vypouštějí jako páru, a odtok do potoků a podzemní vody. O suchu v půdě tedy
          rozhoduje rozdíl mezi přísunem a odběrem.
        </p>
        <p>
          Přímo se vlhkost měří čidly zakopanými v půdě. Mezinárodní síť ISMN v roce 2021 shromažďovala měření
          z 2 842 stanic v 71 sítích. Každá stanice měří nejméně ve svrchních 10 centimetrech, hlouběji až
          do dvou metrů jich je mnohem méně. Data procházejí automatickou kontrolou, která podezřelé hodnoty
          označí, ale nesmaže. <SourceLink id={ismn}>(Dorigo a kol. 2021, oddíly 2 a 4)</SourceLink> Družice vidí
          vlhkost na celé souši, ale jen v nejsvrchnější vrstvě. Jak se z mikrovlnného záření půdy odvozuje
          její vlhkost, popisuje náš článek
          o <Link className="text-link" href="/metody/pasivni-mikrovlnna-radiometrie/#snih">pasivní mikrovlnné radiometrii</Link>.
        </p>
        <p>
          Pro budoucnost žádné měření neexistuje. Klimatické modely proto vodu v půdě počítají. Každý model dělí
          souš na pole a v každém poli vede účet vody v několika vrstvách půdy. Přičítá srážky a tání sněhu
          a odečítá výpar, odběr vody rostlinami a odtok. Výsledkem je vlhkost svrchní vrstvy i celé půdy,
          jak ji model zachycuje. Hloubka a počet vrstev se mezi modely liší. <SourceLink id={cook}>(Cook a kol. 2020, oddíl 2.1)</SourceLink>
        </p>

        <h2 id="vypar">Proč může půda vysychat, i když srážek neubývá?</h2>
        <p>
          Teplejší vzduch pojme více vodní páry. Čím je vzduch teplejší a sušší, tím více vody by se z mokrého
          povrchu odpařilo. Toto množství se nazývá potenciální výpar. Skutečný výpar je menší, protože ho
          omezuje voda, která je v půdě k dispozici, a průduchy v listech, kterými rostliny páru vypouštějí.
          Když potenciální výpar roste a srážky zůstávají stejné, půda během teplé části roku ztrácí více
          vody, než jí přibude. <SourceLink id={swann}>(Swann a kol. 2016, úvod a obr. 2)</SourceLink> Jak suchá půda zpětně zesiluje vedro, vysvětluje
          článek o <Link className="text-link" href="/mechanismy/mechanismy-vln-veder/#energie-a-voda">mechanismech vln veder</Link>.
        </p>
        <p>
          Rostliny přitom na vyšší koncentraci CO₂ reagují tím, že průduchy více přivírají. Stejné množství CO₂
          tak přijmou s menší ztrátou vody. Abigail Swannová a její kolegové v sedmi modelech zemského systému
          zvlášť spočítali účinek CO₂ na záření a na rostliny. Potenciální výpar s rostoucím CO₂ stoupal, ale
          skutečný výpar zůstával přibližně stejný. Proto závisí na zvoleném ukazateli, jak velkou část souše
          označíme za vysychající. Index sucha založený na potenciálním výparu ukazoval vyšší sucho na více
          než 70 % souše. Rozdíl srážek a skutečného výparu, tedy voda, která zbývá pro půdu a řeky, ubýval
          asi na 37 % souše. <SourceLink id={swann}>(Swann a kol. 2016, obr. 1, 2 a 4)</SourceLink> Světová projekce
          v tomto článku proto vychází z vlhkosti půdy a odtoku, které modely počítají včetně odezvy rostlin.
        </p>

        <h2 id="postup">Jak vznikla světová projekce?</h2>
        <p>
          Benjamin Cook a jeho kolegové porovnali výpočty 13 klimatických modelů ze společného projektu CMIP6.
          Každý model nejprve spočítal klima let 1850–2014 a potom čtyři varianty budoucnosti do roku 2100.
          Varianty se označují zkratkou SSP a liší se vývojem emisí, od rychlého snižování (SSP1-2.6) po
          velmi vysoké emise (SSP5-8.5). Autoři převedli všechny modely na stejnou síť polí o straně 1,5°.
          Výpočty jednoho modelu nejprve zprůměrovali, aby měl každý model ve výsledku stejnou váhu.
          Porovnávali roky 2071–2100 s obdobím 1851–1880. <SourceLink id={cook}>(Cook a kol. 2020, oddíly 2.1 a 2.2)</SourceLink>
        </p>
        <p>
          Jak velké oteplení se za těmito scénáři skrývá? Prostřední model vychází pro roky 2071–2100 na
          globální oteplení o 2,1 °C při nízkých emisích (SSP1-2.6), o 3,0 °C při středních (SSP2-4.5),
          o 3,9 °C při vysokých (SSP3-7.0) a o 4,9 °C při velmi vysokých (SSP5-8.5), vždy vůči letům
          1851–1880. <SourceLink id={cook}>(Cook a kol. 2020, obr. 1)</SourceLink> Kdy by svět jednotlivých teplot
          dosáhl, ukazuje <Link className="text-link" href="/projekce/globalni-otepleni/#graf">projekce globálního oteplení</Link>.
        </p>
        <p>
          Vlhkost půdy autoři sledovali ve dvou vrstvách: ve svrchních 10 centimetrech a v celé půdě, jak ji
          každý model zahrnuje. Rok rozdělili na teplou část od dubna do září a chladnou od října do března.
          Protože modely počítají vlhkost půdy různým způsobem, nevyjadřovali změnu v procentech. Odečetli
          průměr výchozího období a rozdíl vydělili tím, jak moc vlhkost v tomto období kolísala z roku na rok
          (směrodatnou odchylkou). Posun o jednu směrodatnou odchylku tedy znamená, že průměrný budoucí rok
          je sušší o tolik, o kolik se dříve běžně lišil suchý rok od průměrného. <SourceLink id={cook}>(Cook a kol. 2020, oddíl 2.2)</SourceLink>
        </p>
        <p>
          Za průkaznou považovali změnu tam, kde je průměrný posun modelů velký vůči jejich vzájemným rozdílům
          a vůči přirozenému kolísání. Použili míru shody podle Knuttiho a Sedláčka a hranici 0,90. V místech
          pod touto hranicí mohou modely ukazovat sušší i vlhčí budoucnost. <SourceLink id={cook}>(Cook a kol. 2020, oddíl 2.2)</SourceLink>
        </p>

        <h2 id="oblasti">Kde půda vysychá?</h2>
        <p>
          Na konci století modely průkazně vysušují půdu v teplé části roku v západní části Severní Ameriky,
          ve Střední Americe, v Evropě a ve Středomoří, v Amazonii, na jihu Afriky, v Číně, v jihovýchodní
          Asii a v Austrálii. Vysychání se objevuje už při nízkých a středních emisích, při vysokých je
          mnohem silnější. I při nízkých emisích (SSP1-2.6) se v teplé části roku posouvá průměrná vlhkost
          půdy v západní Severní Americe a v Evropě o jednu až dvě směrodatné odchylky k suššímu stavu. <SourceLink id={cook}>(Cook a kol. 2020, souhrn a obr. 3)</SourceLink>
        </p>
        <p>
          Graf ukazuje, jak velkou část souše zasahuje průkazný úbytek vody podle jednotlivých veličin.
          Jde o scénář SSP3-7.0 a teplou část roku. Srážek průkazně ubývá na čtvrtině souše. Svrchní vrstva
          půdy vysychá na 58,1 % souše a celá půda na 43,4 %. Odtok do řek ubývá na zhruba třetině souše.
          Rozdíl mezi srážkami a půdou je přímým projevem rostoucího výparu z předchozího oddílu. <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.6 a obr. 6)</SourceLink>
        </p>
        <ProjectionStudyFigure id="graf" src={`${media}/plocha-vysychani.svg`} height={262}
          alt="Průkazný úbytek srážek zasahuje 25,1 % souše, vlhkosti svrchních 10 cm půdy 58,1 %, vlhkosti celé půdy 43,4 %, povrchového odtoku 35,5 % a celkového odtoku 32,3 %."
          dataHref={`${media}/plocha-vysychani.json`} dataLabel="Stáhnout čísla grafu s původem (JSON)">
          Délka sloupce udává podíl souše bez Antarktidy a Grónska, kde modely CMIP6 shodně počítají úbytek
          v měsících duben až září. Porovnává se období 2071–2100 s lety 1851–1880 ve scénáři SSP3-7.0.
          Hnědý sloupec jsou srážky, modré sloupce voda v půdě a v řekách. Graf Klimatologie.eu podle čísel
          z <SourceLink id={cook}>oddílu 3.6 studie Cook a kol. (2020)</SourceLink>. <a className="text-link" href={`${media}/graf.py`} download>Stáhnout postup kreslení (Python)</a>.
        </ProjectionStudyFigure>
        <p>
          Velikost zasažené plochy závisí na emisích. Svrchní vrstva půdy v teplé části roku průkazně
          vysychá na 47,7 % souše při nízkých emisích a na 62,1 % při velmi vysokých. Celá půda vysychá
          na menší ploše než její svrchní vrstva. Autoři to vysvětlují tím, že hlubší vrstvy si vodu déle
          pamatují z předchozích měsíců a více je ovlivňují rostliny, které při vyšší koncentraci CO₂ hospodaří
          s vodou úsporněji. <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.6 a závěry)</SourceLink>
        </p>
        <p>
          Úbytek vody se projevuje i v řekách. Ve Středomoří klesá povrchový odtok v teplé části roku
          při nízkých emisích o 10 až 20 %. Při vysokých a velmi vysokých emisích ubývá ve velké části oblasti
          o více než 30 až 60 %. <SourceLink id={cook}>(Cook a kol. 2020, obr. 4)</SourceLink>
        </p>

        <h3 id="extremni-sucho">Jak často přijde mimořádně suchý rok?</h3>
        <p>
          Průměrný posun ještě neříká, jak často přijde rok, který byl dříve výjimečný. Autoři proto
          v každém poli určili hranici, pod kterou ležel v letech 1851–1880 jen nejsušší desetina let.
          Takový rok tedy přicházel s pravděpodobností 10 %. Pak spočítali, jak často modely stejnou hranici
          podkročí v letech 2071–2100. <SourceLink id={cook}>(Cook a kol. 2020, oddíl 2.2)</SourceLink>
        </p>
        <p>
          Při nízkých emisích se riziko takového sucha v západní Severní Americe, v Amazonii, na jihu Afriky,
          v Evropě a ve Středomoří více než zdvojnásobí. Z 10 % se tedy stane více než 20 %, zhruba každý
          pátý rok. Při vyšších emisích roste riziko u vlhkosti půdy a odtoku v některých oblastech o 200 až
          300 %, tedy na trojnásobek až čtyřnásobek. Mimořádně suchý rok by tam připadal na tři až čtyři
          roky z deseti. <SourceLink id={cook}>(Cook a kol. 2020, oddíl 3.7 a obr. 7 a 8)</SourceLink>
        </p>

        <h2 id="evropa">Jak dlouhá mohou být sucha v Evropě?</h2>
        <p>
          Jediný suchý rok je jen část obrazu. V letech 2018 až 2020 trvalo sucho v Evropě několik let po sobě.
          Oldřich Rakovec a jeho kolegové spočítali vlhkost půdy v kořenové zóně pro celou Evropu od roku 1766
          do roku 2020. Použili hydrologický model mHM a jako vstup rekonstrukce teploty a srážek pro starší
          období a měřená data pro posledních sedmdesát let. Sucho určili jako stav, kdy vlhkost půdy klesne
          pod hranici, kterou v daném místě podkročilo jen nejsušších 20 % měsíčních hodnot. <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíly 2.1 a 2.4)</SourceLink>
        </p>
        <p>
          Sucho 2018–2020 zasáhlo v průměru 35,6 % Evropy a v jednotlivých místech trvalo v průměru
          12,2 měsíce. Patří mezi tři nejrozsáhlejší a nejdelší sucha za 255 let, spolu se suchy 1857–1860
          a 1920–1922. Odchylka teploty vzduchu od dlouhodobého průměru během něj dosáhla 2,8 °C a srážek
          spadlo asi o 20 % méně. <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 3 a obr. 1 a 2)</SourceLink>
        </p>
        <p>
          Tentýž model autoři spustili s výstupy pěti globálních modelů starší generace CMIP5 pro roky
          2021–2099. Použili scénář středních emisí RCP4.5 a vysokých RCP8.5. Sucha, která v projekci trvají
          déle než sucho 2018–2020, trvají v průměru asi 40 měsíců při středních emisích a zhruba dvojnásobek
          při vysokých. Jejich průměrný rozsah vychází na 41 % a 43 % Evropy. Častější výskyt takových
          událostí autoři potvrdit nemohli. Ukazuje se hlavně delší trvání. <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 3 a obr. 4)</SourceLink>
        </p>

        <h3 id="stredni-evropa">Dvě suchá léta po sobě ve střední Evropě</h3>
        <p>
          Ve střední Evropě byla zvlášť výjimečná dvě suchá léta 2018 a 2019. Vittal Hari a jeho kolegové
          posuzovali sucho podle indexu SPEI. Ten porovnává srážky s potenciálním výparem, tedy příjem vody
          s tím, kolik by jí teplé a suché počasí mohlo odebrat. Vlhkost půdy přímo nepočítá. Za suché
          považovali léto (červen až srpen), jehož index patří k nejnižší desetině. V obou letech byla suchem
          zasažena téměř polovina střední Evropy. Takovou dvojici suchých let rekonstrukce od roku 1766
          neobsahuje. Druhá v pořadí byla léta 1949–1950 s asi třetinou plochy. <SourceLink id={hari}>(Hari a kol. 2020, oddíl Výsledky a obr. 2)</SourceLink>
        </p>
        <p>
          Autoři pak porovnali výpočty 11 modelů CMIP5 s lidským vlivem a bez něj. V letech 2051–2100 by
          při vysokých emisích (RCP8.5) dvouletá sucha zasahující nejméně třetinu střední Evropy přicházela
          sedmkrát častěji než ve výpočtech jen s přírodními vlivy. Při středních emisích (RCP4.5) by jich
          bylo zhruba o polovinu méně než při vysokých. Při nízkých emisích (RCP2.6) by byla vzácná. <SourceLink id={hari}>(Hari a kol. 2020, obr. 3)</SourceLink>
        </p>

        <h3 id="cesko">Co ukazuje vodní bilance půdy v Česku?</h3>
        <p>
          Dosavadní vývoj v Česku sledovali Jan Řehoř a jeho kolegové modelem SoilClim. Ten z denních údajů
          stanic o teplotě, srážkách a dalších veličinách počítá vodní bilanci půdy ve čtvercích o straně
          500 metrů. Za sucho považovali den, kdy nasycení půdy vodou v hloubce do jednoho metru kleslo pod
          hranici, kterou v daném místě a dni podkročila jen nejsušší desetina let 1961–2010. <SourceLink id={rehor}>(Řehoř a kol. 2021, oddíly 2.2 a 2.3)</SourceLink>
        </p>
        <p>
          V letech 1961–2020 se podíl území Česka zasaženého suchem v dubnu až červnu průkazně zvětšoval,
          podle nastavení modelu asi o 3,5 až více než 4 procentní body za deset let. Ve zbytku roku byl
          vývoj většinou neprůkazný. Výsledek odpovídá tomu, co projekce očekávají pro Evropu: vysychání se
          soustřeďuje do teplé části roku. <SourceLink id={rehor}>(Řehoř a kol. 2021, oddíl 3.1 a tab. 1)</SourceLink> Jak
          sucho v roce 2018 dopadlo na sklizeň, popisuje článek
          o <Link className="text-link" href="/dusledky/horko-sucho-a-vynos-psenice/#rok-2018">horku, suchu a výnosu pšenice</Link>.
        </p>

        <p>
          Výsledky projekcí jsou nejisté hlavně v tom, jak rostliny reagují na CO₂ a jak se liší svrchní
          a hlubší vrstvy půdy. Závisejí také na volbě výchozího období a ukazatele sucha. Směr změny
          v teplé části roku v Evropě a ve Středomoří se přitom napříč studiemi shoduje.
        </p>
        <details className="method-details">
          <summary>Nejistoty a meze projekcí</summary>
          <p>
            Modely CMIP5 a CMIP6 ukazují podobné rozložení vysychání a zvlhčování. To je slučitelné se
            spolehlivým výsledkem, ale také se společnými slabinami obou generací. Autoři jmenují zachycení
            vegetace, srážek a toho, zda modely správně reagují na oteplení ve srovnání s měřením. Proti
            měření zatím CMIP6 nepřinesl zřetelné zlepšení teploty a srážek. <SourceLink id={cook}>(Cook a kol. 2020, obr. 5 a závěry)</SourceLink>
          </p>
          <p>
            Volba výchozího období mění hlavně výsledek pro srážky. Když autoři porovnali konec století
            s lety 1985–2014 místo let 1851–1880, část úbytku srážek ve Střední Americe, v Amazonii a ve
            Středomoří při nízkých a středních emisích přestala být průkazná. Úbytek vlhkosti půdy a odtoku
            průkazný zůstal. <SourceLink id={cook}>(Cook a kol. 2020, obr. 11 a 12)</SourceLink>
          </p>
          <p>
            Rozdíl mezi svrchní a hlubší půdou neplatí všude stejně. Pokud modely přeceňují úsporu vody
            rostlinami při vyšším CO₂, hlubší půda by mohla vysychat více, než ukazují. Pokud ji podceňují,
            mohou vysychání přeceňovat. Ukazatele, které tuto odezvu nezahrnují, vykazují sucho na větší
            části souše. <SourceLink id={swann}>(Swann a kol. 2016)</SourceLink>
          </p>
          <p>
            Evropské a středoevropské výsledky vycházejí ze starší generace modelů CMIP5. Studie Rakovce
            a kolegů použila jen pět modelů a dva scénáře. Studie Hariho a kolegů nepočítá vlhkost půdy,
            ale klimatickou vodní bilanci, a výstupy modelů nekorigovala. Jejich index však posuzuje každý
            model podle jeho vlastního rozdělení hodnot. Protože vychází z potenciálního výparu, nezahrnuje
            úsporu vody rostlinami a může sucho spíše nadhodnocovat. <SourceLink id={rakovec}>(Rakovec a kol. 2022, oddíl 2.1)</SourceLink> <SourceLink id={hari}>(Hari a kol. 2020, Metody)</SourceLink> <SourceLink id={swann}>(Swann a kol. 2016)</SourceLink>
          </p>
          <p>
            Český výsledek je modelový výpočet z měřených meteorologických dat, nikoli přímé měření vlhkosti
            půdy. Různá nastavení modelu včetně verze s reanalýzou ERA5-Land vedla ke shodnému směru změny
            v dubnu až červnu, lišila se však velikostí trendu. <SourceLink id={rehor}>(Řehoř a kol. 2021, oddíly 3.5 a 4.2)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion"><p>
          S oteplením roste výpar, a půda proto vysychá na větší ploše souše, než na jaké ubývá srážek.
          Ve scénáři vysokých emisí počítají modely CMIP6 na konci století průkazné vysychání svrchní vrstvy
          půdy v teplé části roku na 58,1 % souše, zatímco úbytek srážek na 25,1 %. Evropa a Středomoří patří
          k oblastem, kde se dříve výjimečně suchý rok stane častějším už při nízkých emisích. Evropské
          výpočty navíc ukazují delší vícelá sucha. Čím nižší emise, tím menší plocha a vzácnější
          mimořádná sucha. <SourceLink id={cook}>(Cook a kol. 2020)</SourceLink> <SourceLink id={rakovec}>(Rakovec a kol. 2022)</SourceLink>
        </p></div>
      </div>
    </article>
  );
}
