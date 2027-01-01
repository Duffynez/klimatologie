import ArticleFigure from "@/app/components/ArticleFigure";
import { FigureSource, FileList } from "./FileLinks";
import { Equation, InlineMath } from "./Equation";
import { SourceLink } from "./SourceLink";

export function SpatialAveragesArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <h2 id="postup">Jak z měření sestavíme mapu a průměr území</h2>
        <p className="article-prose__intro">
          Prostorové zpracování přiřazuje měřeným údajům místo a skládá je do mapy
          sledované veličiny. Plošné průměrování pak spojuje hodnoty z této mapy
          podle velikosti území, které zastupují. Z místních měření tak získáváme
          údaj pro region, polokouli nebo celou Zemi. Postup vysvětlíme na měsíčních
          změnách teploty vzduchu v souboru CRUTEM5, který připravují britská
          Climatic Research Unit a Met Office Hadley Centre{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021)</SourceLink>.
        </p>
        <p>
          Plošné průměrování používá pozorování{" "}
          <a href="/pozorovani/gmst/#plosne-vazeni">globální teploty u povrchu</a>.
          Jak se může globální průměrná teplota vyvíjet při různých emisích, počítá projekce{" "}
          <a href="/projekce/globalni-otepleni/">O kolik se může Země oteplit do poloviny a konce století?</a>
        </p>

        <h3>Proč záleží na rozmístění stanic</h3>
        <p>
          Meteorologické stanice jsou rozmístěné nerovnoměrně. Kdyby každá dostala
          při výpočtu stejnou váhu, hustě měřené oblasti by výsledné číslo
          ovlivňovaly víc než stejně velké oblasti s několika stanicemi.
          Při určování průměrné změny teploty území však potřebujeme, aby vliv
          jednotlivých částí odpovídal jejich ploše. Proto nejprve sestavíme
          hodnoty pro vymezené části mapy a teprve z nich počítáme územní průměr{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, princip mřížky CRUTEM5, oddíl 4)</SourceLink>.
        </p>
        <p>
          Začínáme měsíčními průměry teploty na stanicích. Ke každému údaji patří
          poloha stanice a měsíc, za který byl vypočten. Prostorový výstup CRUTEM5
          začíná v roce 1850, přičemž dostupné stanice se v čase mění.
          Část záznamů přebírá už s úpravami změn stanoviště či měření od národních
          služeb a výzkumných týmů. Přípravu takových vstupů rozebírá článek o{" "}
          <a href="/metody/kontrola-kvality-a-homogenizace/">kontrole kvality a homogenizaci</a>.{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, původ a příprava staničních údajů)</SourceLink>
        </p>

        <h3>Každé místo porovnáváme s jeho obvyklou teplotou</h3>
        <p>
          Jednotlivá místa mají různou obvyklou teplotu. Pro sledování její změny
          proto nejprve porovnáme každou stanici s jejím vlastním dlouhodobým
          průměrem. V CRUTEM5 se tento průměr vztahuje k období 1961–1990 a počítá
          se zvlášť pro každý kalendářní měsíc. Lednovou teplotu porovnáváme
          s lednovým průměrem, červencovou s červencovým. Získaný rozdíl se nazývá{" "}
          <strong>teplotní anomálie</strong>. Říká, o kolik byl daný měsíc
          v místě teplejší nebo chladnější než jeho zvolené referenční období{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, výpočet anomálií)</SourceLink>.
        </p>
        <Equation tex={String.raw`d = T - N`} />
        <p>
          Symbol <InlineMath tex="T" /> označuje měsíční teplotu stanice,{" "}
          <InlineMath tex="N" /> její průměr pro tentýž kalendářní měsíc v referenčním
          období a <InlineMath tex="d" /> výslednou anomálii. Teploty i jejich rozdíl
          zde vyjadřujeme ve stupních Celsia. Odečtením místního průměru odstraníme
          stálý rozdíl mezi obvykle teplejšími a chladnějšími místy. Společně pak
          můžeme zpracovávat jejich odchylky od místních podmínek{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, metoda teplotních anomálií)</SourceLink>.
        </p>

        <h3>Stanice spojíme do buněk mapy</h3>
        <p>
          CRUTEM5 rozděluje povrch pravidelnou sítí rovnoběžek a poledníků.
          Každá buňka zabírá 5° zeměpisné šířky a 5° zeměpisné délky.
          Pro vybraný měsíc vezmeme anomálie všech použitelných stanic uvnitř
          buňky, sečteme je a vydělíme počtem stanic. Tak vznikne jeden odhad
          anomálie pro celou buňku. Stanice přispívá do buňky, ve které leží{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, standardní mřížka, oddíl 4.1)</SourceLink>.
        </p>
        <p>
          Výsledkem je mapa měsíčních odchylek, v níž každá vyplněná buňka nese
          jednu hodnotu. Buňka bez použitelné stanice zůstává v tomto provedení
          prázdná. Prázdné místo má jiný význam než nula: nula označuje teplotu
          rovnou místnímu referenčnímu průměru. Při následném průměrování proto
          vybíráme buňky, pro které hodnota skutečně existuje{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, pokrytí standardní mřížky)</SourceLink>.
        </p>

        <ArticleFigure plain
          src="/media/spatial-averages/workflow.svg"
          width={760}
          height={1160}
          alt="Postup zpracování: měsíční teploty stanic, odchylky od místních průměrů, hodnoty buněk a plošně vážený průměr.">
          Čtyři kroky základního postupu. Teploty nejprve převedeme na odchylky
          od místních průměrů. Stanice uvnitř jedné buňky pak poskytnou společný
          odhad a buňky přispějí do výsledku podle své plochy. Šipky ukazují
          návaznost operací.
          <FigureSource>
            Vlastní schéma podle{" "}
            <SourceLink id="DOI_10_1029_2019jd032352">metodiky CRUTEM5</SourceLink>.
          </FigureSource>
        </ArticleFigure>

        <h3 id="plosne-vazeni">Váhu buňky určuje plocha</h3>
        <p>
          Buňky vymezené stejným počtem stupňů nemají všude stejnou plochu.
          Poledníky se směrem k pólům sbíhají, takže se buňky v tomto směru zužují.
          Aby každý kilometr čtvereční přispíval stejně, násobíme anomálii každé
          buňky její plochou. Součiny sečteme a vydělíme součtem použitých ploch.
          Tento postup se nazývá <strong>plošně vážený průměr</strong>.{" "}
          <SourceLink id="WEB_NCAR_Area_Weighted_Average">(americké Národní centrum pro výzkum atmosféry NCAR,  výpočet plošného průměru)</SourceLink>
        </p>
        <Equation tex={String.raw`\bar d = \frac{\sum_i A_i d_i}{\sum_i A_i}`} />
        <p>
          Značka <InlineMath tex={String.raw`\bar d`} /> je výsledná průměrná
          anomálie v °C. Index <InlineMath tex="i" /> rozlišuje jednotlivé buňky,{" "}
          <InlineMath tex="d_i" /> je jejich anomálie v °C a <InlineMath tex="A_i" />{" "}
          plocha v km². Znak <InlineMath tex={String.raw`\sum`} /> znamená součet
          přes vybrané buňky. Ve jmenovateli sčítáme přesně stejné plochy, jejichž
          hodnoty jsme použili v čitateli. Výsledek tak vyjadřuje průměrnou
          odchylku nad zastoupenou částí území{" "}
          <SourceLink id="WEB_NCAR_Area_Weighted_Average">(NCAR, váhy a chybějící hodnoty)</SourceLink>.
        </p>
        <p>
          U pravidelné sítě 5° × 5° lze výpočet zkrátit. Na kulové Zemi je plocha
          celé buňky úměrná kosinu zeměpisné šířky jejího středu. Kosinus je zde
          geometrický faktor, který vyjadřuje zmenšování buněk směrem k pólům.
          Místo ploch v km² tedy stačí použít tyto bezrozměrné váhy, protože
          společný převodní faktor by se v podílu vykrátil{" "}
          <SourceLink id="WEB_NCAR_Area_Weighted_Average">(NCAR, plošné a kosinové váhy)</SourceLink>. Pro nepravidelné buňky
          nebo výběr oříznutý hranicí území použijeme plochy skutečně zahrnutých
          částí, aby každý kilometr čtvereční dál přispíval stejně.
        </p>

        <h3>Co výsledná mapa a průměr znamenají</h3>
        <p>
          Mapa ukazuje, kde se teplota v daném měsíci lišila od místního průměru
          z let 1961–1990. Územní průměr tuto prostorovou informaci shrnuje do
          jediného čísla. Opakováním výpočtu pro další měsíce vzniká časový záznam
          změny teploty oblasti. U CRUTEM5 jde o teplotu vzduchu nad pevninou.
          Výpočet společného ukazatele pro pevninu a oceán potřebuje také měření
          vody u hladiny, jak vysvětluje článek o{" "}
          <a href="/pozorovani/gmst/#plosne-vazeni">globální teplotě u povrchu</a>.{" "}
          <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, spojení pevniny a oceánu)</SourceLink>
        </p>
        <p>
          Stejný princip plošného průměru používáme také u jiných veličin.
          Z mapy měsíčních srážkových úhrnů v milimetrech dostaneme průměrnou
          výšku srážek nad územím. Z mapy tepelného toku ve wattech na metr
          čtvereční dostaneme jeho průměr za plochu. Vždy potřebujeme hodnotu
          představující danou buňku a její plochu. Způsob, jakým vytvoříme samotnou
          mapu, se přizpůsobuje vlastnostem zpracovávané veličiny{" "}
          <SourceLink id="WEB_NCAR_Area_Weighted_Average">(NCAR, obecný výpočet pro prostorová pole)</SourceLink>.
        </p>

        <h3 id="interpolace">Jak odhadujeme hodnoty mezi měřenými místy</h3>
        <p>
          Dosud jsme pracovali s mapou, v níž jsou vyplněné pouze buňky obsahující
          stanice. Další možností je využít vztahy mezi místy a odhadnout teplotu
          také v mezerách. Tento postup se nazývá <strong>prostorová interpolace</strong>.
          Opírá se o to, že teplotní výkyvy zasahují širší oblasti. Změna
          zaznamenaná na jednom místě proto obsahuje informaci o změně v jeho okolí{" "}
          <SourceLink id="DOI_10_1029_jd092id11p13345">(Hansen a Lebedeff 1987, podobnost změn mezi stanicemi)</SourceLink>.
        </p>
        <p>
          Prostorová analýza souboru teplot HadCRUT5 popisuje tuto podobnost statistickým
          vztahem. Určuje, jak silně spolu teplotní odchylky souvisejí a jak
          tato souvislost slábne se vzdáleností. Vztah nastavuje z měsíčních
          map za období 1961–1990, zvlášť pro pevninu a oceán. Z nich určí
          typickou velikost výkyvů a vzdálenost, s níž podobnost slábne.
          Vznikne tím podklad pro odhad toho, kolik informace o hledané buňce
          poskytují jednotlivé okolní buňky{" "}
          <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, nastavení prostorového vztahu, příloha A.2)</SourceLink>.
        </p>
        <p>
          Výpočet potom spojí dostupné anomálie podle této informační váhy.
          Bere přitom v úvahu také nejistotu vstupů a podobnost okolních údajů
          mezi sebou. Když blízká místa zachycují téměř stejný výkyv, jejich
          informace se z velké části opakuje. Výpočet tuto vzájemnou podobnost
          zahrne do vah, aby shluk údajů nepůsobil jako stejný počet nezávislých
          pozorování. Výstupem je odhad anomálie
          v hledané buňce a jeho nejistota. Použitá metoda se nazývá regrese
          s Gaussovým procesem a patří do stejné rodiny prostorových postupů
          jako kriging{" "}
          <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, prostorová analýza, oddíl 3.3 a příloha A)</SourceLink>.
        </p>
        <p>
          HadCRUT5 takto přepočítává i buňky s pozorováním a ponechává oblasti,
          kde mají data pro odhad dostatečnou oporu. Z rozšířené mapy se pak
          znovu počítá plošný průměr. Váhy zde mají dvě odlišné úlohy:
          při interpolaci určují, jak pozorování pomůže odhadnout jednu buňku,
          při průměrování určují, jak velké území tato buňka zastupuje{" "}
          <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, výsledná pole a výběr pokrytých oblastí)</SourceLink>.
        </p>

        <h3 id="dalsi-veliciny">Mapy vlhkosti, srážek a teplotních extrémů</h3>
        <p>
          Spojování místních údajů do buněk a plošné vážení využívá také
          pozorování <a href="/pozorovani/narust-vlhkosti/#prostorove-zpracovani">vlhkosti atmosféry</a>.
          HadISDH vytváří měsíční buňky, mezery ponechává prázdné a při
          oblastním průměrování zohledňuje rozdílnou plochu buněk{" "}
          <SourceLink id="DOI_10_5194_cp_10_1983_2014">(Willettová a kol. 2014, oddíl 4)</SourceLink>.
        </p>
        <p>
          U extrémů záleží také na pořadí operací. HadEX3 nejprve z denních
          měření na každé stanici vypočítá roční ukazatel. Teprve potom jej
          odhaduje v mřížce pomocí okolních stanic, jejich vzdálenosti
          a rozmístění. Do mapy tak vstupují již určené počty horkých dnů
          nebo srážková maxima. Konkrétní postup rozebírají pozorování{" "}
          <a href="/pozorovani/vlny-veder/#mapy-ukazatelu">vln veder</a> a{" "}
          <a href="/pozorovani/srazky-a-privalove-srazky/#prostorove-zpracovani">srážek</a>.{" "}
          <SourceLink id="DOI_10_1029_2019jd032263">(Dunn a kol. 2020, sestavení map HadEX3)</SourceLink>
        </p>
        <h3 id="ocean">Povrch oceánu a jeho objem</h3>
        <p>
          Při výpočtu <a href="/pozorovani/gmsl/#plosne-vazeni">průměrné hladiny moře</a>{" "}
          zastupuje každá buňka část oceánské plochy. Její váha odpovídá velikosti
          této plochy. Součet vážených odchylek se vydělí celkovou zastoupenou
          plochou a výsledkem je průměrná změna výšky hladiny{" "}
          <SourceLink id="WEB_NASA_SSH_Indicators_User_Guide_2025">(příručka NASA-SSH, oddíl GMSL)</SourceLink>.
        </p>
        <p>
          U <a href="/pozorovani/tepelny-obsah-oceanu/#soucet-tepla">obsahu tepla</a>{" "}
          potřebujeme zahrnout také hloubku. Oceán proto rozdělíme do prostorových
          buněk a z profilů odhadneme teplotní odchylku v každé z nich.
          Objem buňky, hustota vody a její měrná tepelná kapacita převedou tuto
          odchylku na změnu energie. Příspěvky v joulech potom sečteme za vymezenou
          vrstvu oceánu. Výsledkem je celková změna obsahu tepla této vrstvy{" "}
          <SourceLink id="DOI_10_1029_2012gl051106">(Levitus a kol. 2012)</SourceLink>.
        </p>
        <h3 id="chemie-oceanu">Jak vznikne mapa chemických vlastností vody</h3>
        <p>
          Globální sledování <a href="/pozorovani/acidifikace-oceanu/#prostorove-zpracovani">acidifikace oceánu</a>{" "}
          vyžaduje i odhad mezi lodními trasami. CMEMS-LSCE odvozuje povrchové
          pCO₂ z měření SOCAT a dalších známých vlastností oceánu, například teploty
          a salinity. Z odhadnutého pCO₂ a samostatně odhadnuté alkalinity pak
          chemický výpočet určí pH pro každou buňku. Teprve z hotové mapy lze
          počítat průměr vybrané oblasti s vahami podle plochy.
          Odhad hodnot v mapě a její plošné zprůměrování jsou tedy dva navazující kroky{" "}
          <SourceLink id="DOI_10_5194_essd_16_121_2024">(Chau a kol. 2024, oddíly 3 a 5)</SourceLink>.
        </p>
        <h3 id="atmosfericky-co2">Globální CO₂ ze zeměpisných šířek</h3>
        <p>
          Americký úřad pro oceán a atmosféru NOAA při výpočtu <a href="/pozorovani/atmosfericka-koncentrace-co2/#prostorove-zpracovani">globálního CO₂</a>{" "}
          vybírá stanice sledující dobře promíchaný vzduch při mořském povrchu.
          Jejich časové záznamy převede na společné okamžiky.
          Pro každý okamžik proloží hodnotami stanic křivku závislosti na zeměpisné
          šířce. Z této křivky pak vypočte průměr s vahami odpovídajícími ploše
          jednotlivých šířkových pásem. Hustší skupina stanic tak pomáhá určit
          místní část křivky, ale nedostává kvůli svému počtu větší podíl
          na ploše Země{" "}
          <SourceLink id="WEB_NOAA_Global_Means_Method">(NOAA: výpočet globálních průměrů)</SourceLink>.
        </p>

        <h3 id="rozsah-ledu">Rozsah a plocha mořského ledu</h3>
        <p>
          Plošné zpracování může místo průměru počítat součet.
          U mořského ledu začínáme mapou koncentrace, tedy podílu ledu
          v každé buňce. Sea Ice Index pro rozsah započítá celou plochu
          buňky, pokud koncentrace dosahuje alespoň 15 %.
          Při výpočtu plochy ledu násobí plochu takto vybrané buňky
          ještě její koncentrací. Ta se do součinu zadává jako podíl od 0 do 1.
          Stejná mapa tak poskytne dvě různé veličiny.
          Zacházení s oblastí kolem pólu a časové průměrování vysvětluje
          pozorování <a href="/pozorovani/ubytek-arktickeho-ledu/#rozsah-a-cas">arktického mořského ledu</a>.{" "}
          <SourceLink id="WEB_National_Snow_and_Ice_Data_C_uzivatelske_prirucce_Sea_Ice_Index_v4_48d7d043">(Sea Ice Index v4, popis zpracování)</SourceLink>
        </p>
        <h3 id="hmotnost-ledovcu">Součet změn hmotnosti ledovců</h3>
        <p>
          U ledovců potřebujeme před součtem doplnit místa bez každoročních
          měření. Dussaillant a kolegové odhadují roční kolísání podle okolních
          měřených ledovců. Váhy odvozují ze vzdálenosti a z toho, jak spolu
          změny na různě vzdálených ledovcích souvisejí. Takto vzniklý průběh
          upraví podle dlouhodobé změny z výškových map.
          Z místních bilancí na jednotku plochy pak spočtou průměr oblasti
          vážený plochou ledovců a vynásobí ho celkovou zaledněnou plochou oblasti.
          Součet oblastí dává změnu hmotnosti ledovců celého světa.
          Použití tohoto postupu sleduje pozorování{" "}
          <a href="/pozorovani/ustup-ledovcu/#globalni-soucet">horských ledovců</a>.{" "}
          <SourceLink id="DOI_10_5194_essd_17_1977_2025">(Dussaillant a kol. 2025, oddíl 2.2)</SourceLink>
        </p>
        <h3 id="permafrost">Průměr změn teploty permafrostu</h3>
        <p>
          Vrty jsou rozmístěny nerovnoměrně, a proto samotný průměr všech
          naměřených změn dává velkou váhu hustě sledovaným místům.
          Biskaborn a kolegové nejprve omezili tento vliv seskupením blízkých
          vrtů. Při sestavení společného výsledku pak regionálním průměrům
          přidělili váhy podle plochy permafrostu v příslušných oblastech.
          Postup měření i výběr hloubek popisuje{" "}
          <a href="/pozorovani/snehova-pokryvka-a-permafrost/#teplota-vrtu">sledování teploty permafrostu</a>.{" "}
          <SourceLink id="DOI_10_1038_s41467_018_08240_4">(Biskaborn a kol. 2019, metody)</SourceLink>
        </p>

        <h3>Vývoj globálních výpočtů</h3>
        <p>
          Hansen a Lebedeff v roce 1987 doložili podobnost změn teploty mezi
          stanicemi a použili ji ke skládání regionálního a globálního záznamu.
          Správnost prostorového odhadu zkoumali také na úplných polích
          klimatického modelu, ze kterých vybírali pouze místa skutečných stanic.
          Získali tak možnost porovnat výsledek řídkého výběru se známým celkem{" "}
          <SourceLink id="DOI_10_1029_jd092id11p13345">(původní studie z roku 1987)</SourceLink>.
        </p>
        <p>
          Dnešní produkty rozvíjejí různé varianty tohoto úkolu. CRUTEM5 zachovává
          jednoduché průměrování stanic uvnitř buněk a poskytuje také alternativu,
          která více rozšiřuje zastoupení polárních stanic. HadCRUT5 spojuje
          pevninská a oceánská data a zveřejňuje jak verzi s prostorovou analýzou,
          tak verzi bez doplňování mezer. Volba produktu tak současně určuje,
          jak se z dostupných měření sestavuje mapa{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, varianty CRUTEM5)</SourceLink>{" "}
          <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, varianty HadCRUT5)</SourceLink>.
        </p>

        <h2 id="nejistoty">Nejistoty a ověření</h2>
        <p>
          Výsledek nejvíce ovlivňuje pokrytí území, kvalita vstupů a způsob
          odhadu v mezerách. Osborn a kol. porovnali dvě prostorová uspořádání
          CRUTEM5. Lepší zastoupení polárních stanic zvýšilo odhad oteplení
          pevniny mezi obdobími 1861–1900 a 2015–2019 z přibližně 1,6 na 1,7 °C.
          Porovnání ukazuje význam prostorové volby při zachování závěru
          o oteplování{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, porovnání standardní a alternativní mřížky)</SourceLink>.
        </p>
        <details className="method-details">
          <summary>Podrobný rozbor nejistot</summary>
          <p>
            Průměr dostupných buněk přímo popisuje pokrytou část mapy.
            Použijeme-li jej pro celé území, přibývá nejistota z chybějících
            oblastí. Pokud se vyvíjejí jinak než měřená část, může být odhad
            celku posunutý. Samotné plošné vážení tento rozdíl nedoplní.
            HadCRUT5 proto samostatně vyčísluje vliv neúplného pokrytí{" "}
            <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, oddíl 3.5)</SourceLink>.
          </p>
          <p>
            Velikost buňky udává prostorové členění výstupu. Síť 5° × 5°
            neznamená, že máme ve všech jejích částech stejně podrobné měření.
            Nejistotu hodnoty ovlivňuje také počet a rozmístění stanic uvnitř
            buňky. Společná chyba několika vstupů se průměrováním neodstraní
            stejně účinně jako nezávislé náhodné odchylky{" "}
            <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, chyby buněk CRUTEM5)</SourceLink>{" "}
            <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, přenos nejistot do územních průměrů)</SourceLink>.
          </p>
          <p>
            Interpolace závisí na přijatém popisu prostorových vztahů.
            HadCRUT5 nastavuje jeho parametry z 360 měsíčních map let 1961–1990.
            To je nastavení metody, nikoli její ověření na nezávislých údajích.
            Použitý vztah představuje typické kolísání a jeho parametry se
            nemění podle regionu a ročního období. V místech se slabou oporou
            v pozorování výstup vyřazuje. Nejistotu zachycuje souborem 200
            možných podob mapy a doplňujícím odhadem vlivu zbývajících mezer{" "}
            <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, příloha A a oddíl 3.5)</SourceLink>.
          </p>
          <p>
            Porovnání dvou mřížek CRUTEM5 mění prostorové zpracování týchž
            staničních podkladů. Rozdíl přibližně 0,1 °C tedy není obecnou chybou
            každého plošného průměru. Morice a kol. navíc porovnali HadCRUT5
            se soubory GISTEMP, NOAAGlobalTemp a dalšími analýzami. Nejbližší výsledky
            našli v hustě měřených oblastech, větší rozdíly v řídce pokrytých
            regionech. Ani tyto analýzy nejsou zcela nezávislé, protože sdílejí
            část stanic a oceánských pozorování. Shoda prověřuje zejména vliv
            rozdílného zpracování společně s rozdíly vstupních souborů{" "}
            <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, srovnání mřížek)</SourceLink>{" "}
            <SourceLink id="DOI_10_1029_2019jd032361">(Morice a kol. 2021, porovnání analýz, oddíl 4.3)</SourceLink>.
          </p>
        </details>

        <h2 id="priklad">Příklad: šestnáct buněk nad Evropou</h2>
        <p>
          Spočítáme průměr anomálií CRUTEM5 za leden 2024 pro buňky mezi
          45° a 65° severní šířky a mezi 5° a 25° východní délky.
          Použijeme standardní mřížku verze 5.2.0.0 staženou 30. října 2026.
          Všech šestnáct buněk má v tomto měsíci hodnotu. Začínáme tedy u veřejné
          mapy již zpracovaných teplotních anomálií a opakujeme krok plošného
          průměrování{" "}
          <SourceLink id="DATA_CRUTEM_5_2_0_0_Grids">(data CRUTEM5, zdrojový soubor)</SourceLink>.
        </p>
        <p>
          Vybraný obdélník slouží jako přesně vymezená ukázka, nejde o oficiální
          průměr Evropy. Každou hodnotu CRUTEM5 vážíme plochou celé její buňky,
          stejně jako při základním průměrování této mřížky. I pobřežní buňky
          obsahují odhad teploty vzduchu ze stanic na pevnině. V tomto výpočtu
          je nespojujeme s teplotou moře ani neořezáváme podle podílu souše{" "}
          <SourceLink id="DOI_10_1029_2019jd032352">(Osborn a kol. 2021, význam mřížky a plošné průměrování)</SourceLink>.
        </p>
        <ArticleFigure plain
          src="/media/spatial-averages/january-2024.svg"
          width={800}
          height={1000}
          alt="Šestnáct buněk CRUTEM5 za leden 2024. Jižní pás má kladnější anomálie, severní pás je zčásti chladnější než průměr let 1961 až 1990.">
          Čísla a barvy označují lednovou anomálii v °C vůči období 1961–1990.
          Červená znamená teplejší a modrá chladnější měsíc. Osy vymezují
          zeměpisnou délku a šířku. Obdélníkové zobrazení používá stejné
          rozestupy stupňů, skutečná plocha buněk se však k severu zmenšuje.
          <FigureSource>
            Vlastní graf z dat{" "}
            <SourceLink id="DATA_CRUTEM_5_2_0_0_Grids">CRUTEM5, licence OGL v3</SourceLink>.
          </FigureSource>
        </ArticleFigure>
        <p>
          V každém šířkovém pásu leží čtyři stejně velké buňky. Nejdříve proto
          můžeme spočítat jejich obyčejný průměr a potom vážit čtyři vzniklé
          pásy. Jejich plocha je úměrná kosinu šířky středu. Tabulka ukazuje
          průměry pásů a tyto váhy, zaokrouhlené pro čtení.
        </p>
        <div className="method-data-output method-data-output--compact method-data-output__table-wrap" role="region" tabIndex={0} aria-label="Průměry a váhy čtyř šířkových pásů">
          <table>
            <thead><tr><th>Pás severní šířky</th><th>Průměrná odchylka</th><th>Plošná váha</th></tr></thead>
            <tbody>
              <tr><td>45–50°</td><td>+2,8239 °C</td><td>0,67559</td></tr>
              <tr><td>50–55°</td><td>+2,1089 °C</td><td>0,60876</td></tr>
              <tr><td>55–60°</td><td>+0,2904 °C</td><td>0,53730</td></tr>
              <tr><td>60–65°</td><td>−0,5658 °C</td><td>0,46175</td></tr>
            </tbody>
          </table>
        </div>
        <p>
          První pás přispívá do váženého součtu přibližně
          2,8239 × 0,67559 = 1,9078 °C. Stejně vynásobíme další tři průměry
          jejich vahami. Součet těchto příspěvků vychází 3,0863 °C a součet
          vah 2,2834. Jejich podíl dává výslednou odchylku:
        </p>
        <Equation tex={String.raw`\bar d = \frac{3{,}0863}{2{,}2834}\,^\circ\mathrm{C} \approx +1{,}35\,^\circ\mathrm{C}`} />
        <p>
          Plošný průměr vybraných buněk byl tedy přibližně o 1,35 °C vyšší
          než jejich referenční lednová hodnota. Kdybychom všech šestnáct buněk
          vážili stejně, dostali bychom přibližně +1,16 °C.
          Rozdíl 0,19 °C vzniká tím, že jižní, v tomto měsíci teplejší pásy
          zabírají větší plochu než severní. Výpočty používají nezaokrouhlené
          vstupy, které jsou dostupné v doplňku.
        </p>
        <details className="method-details">
          <summary>Data a postup pro zopakování</summary>
          <p>Z těchto souborů zopakujete vážený průměr šestnácti buněk nad Evropou.</p>
          <FileList files={[
            { href: "/data/methods/spatial-averages/cells.csv", label: "Tabulka šestnácti buněk" },
            { href: "/data/methods/spatial-averages/reproduce.py", label: "Skript výpočtu" },
            { href: "/data/methods/spatial-averages/results.json", label: "Uložený výsledek" },
            { href: "/data/methods/spatial-averages/crutem5-anomalies-original.nc", label: "Původní soubor CRUTEM5" },
            { href: "/data/methods/spatial-averages/extract.py", label: "Skript výběru buněk" },
            { href: "/data/methods/spatial-averages/provenance.json", label: "Původ, verze a kontrolní otisky" },
            { href: "/data/methods/spatial-averages/README.txt", label: "Doprovodný návod" },
          ]} />
          <p>
            Tabulka šestnácti buněk zachovává jejich hranice a nezaokrouhlené vstupy.
            Skript pro Python z ní bez dalších knihoven vypočte výsledky
            a porovná je s uloženým výsledkem.
            Vstupní veličina má v původním souboru jednotku kelvin. Protože jde
            o rozdíl teplot, její číselná hodnota je stejná i ve stupních Celsia.
          </p>
          <p>
            Výběr buněk lze zkontrolovat z původního souboru NetCDF.
            Postup a oprávnění k datům shrnuje doprovodný návod.
            Zdrojový soubor byl sestaven 22. října 2026 a obsahuje měsíce
            od ledna 1850 do září 2026. Výběr ponechává pouze leden 2024.
          </p>
          <p>
            Kosinové váhy lze ověřit přímo z geometrie koule. Plocha buňky
            mezi dvěma rovnoběžkami a dvěma poledníky je:
          </p>
          <Equation tex={String.raw`A = R^2 \Delta\lambda (\sin\varphi_2 - \sin\varphi_1)`} />
          <p>
            Symbol <InlineMath tex="A" /> označuje plochu v km²,{" "}
            <InlineMath tex="R" /> poloměr koule v km,{" "}
            <InlineMath tex={String.raw`\Delta\lambda`} /> rozdíl délek krajních
            poledníků v radiánech a <InlineMath tex={String.raw`\varphi_1`} />{" "}
            a <InlineMath tex={String.raw`\varphi_2`} /> jižní a severní šířku.
            Radián je úhlová jednotka, v níž celý kruh měří{" "}
            <InlineMath tex={String.raw`2\pi`} />. Symbol <InlineMath tex={String.raw`\pi`} />{" "}
            je poměr obvodu kruhu k jeho průměru. Funkce sinus vyjadřuje
            výškovou polohu rovnoběžky na kouli. Pro stejně široké pásy
            lze rozdíl sinusů rozložit na společný faktor a kosinus šířky
            středu. Společný faktor i poloměr se ve váženém průměru vykrátí.
            Skript kontroluje shodu obou výpočtů s přesností číselného výpočtu.
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion">
          <p>
            Prostorové zpracování spojuje místní údaje do mapy. Plošný průměr
            pak přiděluje jednotlivým částem vliv podle zastoupeného území.
            Díky tomu můžeme sledovat změnu rozsáhlé oblasti i ze sítě,
            v níž jsou měření rozmístěná nerovnoměrně. Odhadování mezer
            využívá doložené vztahy mezi místy a rozšiřuje pokrytí mapy.
          </p>
          <p>
            Metoda umožňuje sestavovat mapy teploty, srážek a dalších veličin,
            odhadovat hodnoty mezi měřenými místy a určovat regionální i globální
            průměry. Konkrétní provedení CRUTEM5 zpracovává měsíční odchylky
            teploty vzduchu na síti 5° × 5° od roku 1850. Zde uložená verze
            sahá do září 2026. Výstupem jsou mapy a průměry změn v °C vůči
            období 1961–1990{" "}
            <SourceLink id="DATA_CRUTEM_5_2_0_0_Grids">(data CRUTEM5, rozsah)</SourceLink>.
          </p>
        </div>
      </div>
    </article>
  );
}
