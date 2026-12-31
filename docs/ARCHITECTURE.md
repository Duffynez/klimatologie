# Architektura Klimatologie.eu

Tento dokument popisuje současný technický stav repozitáře. Odborný obsah článků se řídí soubory `CLAUDE.md` a `CONTENT.md`. Vlastní standardy mají [pozorování](../OBSERVATIONS.md), [metody](../METHODS.md), [mechanismy](../MECHANISMS.md), [projekce](../PROJECTIONS.md) a [důsledky](../CONSEQUENCES.md). Společný jazyk a srozumitelný výklad stanovuje [STYLE.md](../STYLE.md). Podklady pro konkrétní úkol vybíráme podle [CLAUDE.md](../CLAUDE.md).

## 1. Základní charakter projektu

Klimatologie.eu je staticky exportovaná aplikace napsaná v Reactu a TypeScriptu. Používá konvence Next.js App Routeru, ale sestavení zajišťuje Vinext nad Vite.

- React 19 vykresluje stránky a interaktivní komponenty.
- TypeScript drží strukturu katalogů a zdrojů.
- Vinext převádí adresář `app` na statický export.
- `next.config.ts` nastavuje `output: "export"` a koncové lomítko adres.
- Obrázky Next.js se neoptimalizují serverem, protože na GitHub Pages žádný aplikační server neběží.
- Výsledný web je v `dist/client`.
- Veškerý odborný obsah je součástí repozitáře. Za běhu se nenačítá z CMS ani databáze.

Projekt nemá produkční backend, přihlášení uživatelů ani serverovou databázi. Lokální adresáře jako `db`, `drizzle`, `worker` nebo `build`, pokud se v pracovním počítači objeví, nejsou součástí verzovaného webu, dokud je Git výslovně nesleduje.

## 2. Cesta požadavku stránkou

Každá stránka prochází společným kořenovým rozvržením v `app/layout.tsx`:

```text
app/layout.tsx
  -> SiteHeader
  -> konkrétní route z app/**/page.tsx
  -> SiteFooter
  -> Cloudflare Web Analytics beacon
```

`app/layout.tsx` také nastavuje:

- český jazyk dokumentu;
- výchozí titul a popis;
- Open Graph obrázek;
- favicon;
- základní adresu `https://klimatologie.eu`.

Hlavní navigace není odvozena automaticky ze složek. Je to ručně udržované pole `navigation` v `app/components/SiteHeader.tsx`. Přidání nové hlavní sekce proto vyžaduje změnu routy i navigace.

## 3. Přehled adres

| Adresa | Zdroj stránky | Zdroj obsahu |
| --- | --- | --- |
| `/` | `app/page.tsx` | Klikací krajina klimatických pozorování, zásady projektu, rozcestník a knihovna zdrojů. |
| `/pozorovani/` | `app/pozorovani/page.tsx` | `app/data/evidence.ts`. |
| `/pozorovani/[slug]/` | `app/pozorovani/[slug]/page.tsx` | Katalog `evidence.ts` a ručně připojené komponenty `*Article.tsx`. |
| `/metody/` | `app/metody/page.tsx` | `app/data/methods.ts`. |
| `/metody/[slug]/` | `app/metody/[slug]/page.tsx` | Katalog metod; hotové články se připojují ručně. |
| `/mechanismy/` | `app/mechanismy/page.tsx` | `app/data/mechanisms.ts`. |
| `/mechanismy/[slug]/` | `app/mechanismy/[slug]/page.tsx` | Plné články připojené podle slugu a obecné detailní stránky ostatních témat. |
| `/projekce/` | `app/projekce/page.tsx` | `app/data/projections.ts`. Kategorie a dlaždice vykresluje stejná komponenta `TopicCatalog` jako u metod. |
| `/projekce/uzemi/[scope]/` | `app/projekce/uzemi/[scope]/page.tsx` | Tři statické výběry podle území. Stejný rozcestník v `ProjectionDirectory` zachovává tematické skupiny a čísla dlaždic. |
| `/projekce/[slug]/` | `app/projekce/[slug]/page.tsx` | Popis tématu nebo celý článek s odkazy na pozorování, mechanismus a zdroj projekce. |
| `/dusledky/` | `app/dusledky/page.tsx` | Tematické oblasti, otázky a příklady v `app/data/consequences.ts`. |
| `/dusledky/vedra-a-zdravi/` | `app/dusledky/vedra-a-zdravi/page.tsx` | Článek o návštěvách pohotovostí a výjezdech záchranky za veder s deseti obrazy ze složky `public/media/dusledky/vedra-a-zdravi/`, propojený s dlaždicí přes `articleHref`. |
| `/dusledky/umrti-v-horkych-dnech/` | `app/dusledky/umrti-v-horkych-dnech/page.tsx` | Úmrtí v horkých dnech: srpen 2015, česká vedra od roku 1994, cesta od horka k úmrtí, ohrožené skupiny, Evropa a svět, účinek ochrany, vývoj, podíl člověka a výhled. Dvanáct vlastních grafů, výpočet úmrtí po letech 2005–2026 z týdenních dat Eurostatu a teplot ČHMÚ. |
| `/dusledky/povodne/` | `app/dusledky/povodne/page.tsx` | Povodně a jejich následky: září 2024 v Česku s oddílem o Krnově, české povodně od roku 1997 v cenách roku 2024, oběti a duševní zdraví, Evropa a svět, ochrana, vývoj od roku 1950, vliv oteplování a výhled. Data a skripty grafů jsou v `public/media/dusledky/povodne/`, mapa rozlivu v `public/media/dusledky/povoden-v-krnove/`. |
| `/dusledky/priliv-v-pobreznich-ulicich/` | `app/dusledky/priliv-v-pobreznich-ulicich/page.tsx` | Zaplavování ulic při přílivu: Benátky od roku 1983, čidla na silnicích Severní Karolíny, doprava, obchody a domy, osm vodočtů světa, bariéry, podíl člověka a výhled. |
| `/dusledky/povoden-v-krnove/` | `app/dusledky/povoden-v-krnove/page.tsx` | Původní adresa samostatného článku o Krnově. Přesměruje na `/dusledky/povodne/` a zachová kotvu, bez kotvy vede na oddíl `#krnov`. Není v sitemapě. Původní ID tématu převádí na rozcestníku `legacyTopicIds` v `app/data/consequences.ts`. |
| `/dusledky/jarni-mraz-v-sadech/` | `app/dusledky/jarni-mraz-v-sadech/page.tsx` | Jarní mráz a úroda: české sady v letech 2024 a 2026, doba květu, ovocné druhy, réva, cukrovka a pšenice, Štýrsko a Michigan, kropení, vývoj od roku 1961, podíl člověka a výhled. Jedenáct vlastních grafů, výpočty z teplot a fenologie ČHMÚ a z modelů CMIP6. Dlaždice zachovává původní ID tématu. |
| `/dusledky/horko-sucho-a-vynos-psenice/` | `app/dusledky/horko-sucho-a-vynos-psenice/page.tsx` | Pokus se suchem a závlahou v Praze-Ruzyni, české výnosy 1961–2026 podle teploty a vláhy května a června, horko při kvetení, půda, závlaha, podíl změny klimatu a výhled. Data a skripty grafů jsou v `public/media/dusledky/horko-sucho-a-vynos-psenice/`. |
| `/dusledky/snih-a-letni-prutoky/` | `app/dusledky/snih-a-letni-prutoky/page.tsx` | Vydra v létě 2025, deset českých horských řek po zimách s málo a hodně sněhem, Alpy, Pád, Kalifornie, nádrže, vývoj od roku 1981, lidský vliv na sníh a výhled. |
| `/dusledky/sucho-a-odumirani-smrku/` | `app/dusledky/sucho-a-odumirani-smrku/page.tsx` | Česká kůrovcová kalamita 2018–2021 v evidenci těžby, pokusy se suchem, rozdíly mezi porosty, Evropa, smíšený les, podíl oteplování a výhled. |
| `/dusledky/posun-jara-a-souhra-druhu/` | `app/dusledky/posun-jara-a-souhra-druhu/page.tsx` | Rozcházející se načasování jara: české světlé období bylin v roce 2018, lužní les na Dyji, sýkory a housenky, srnčata, květy a opylovači, podíl člověka a výhled. Původní ID tématu `hnizdeni-a-potrava` převádí `legacyTopicIds` v `app/data/consequences.ts`. |
| `/dusledky/nizka-voda-a-ricni-plavba/` | `app/dusledky/nizka-voda-a-ricni-plavba/page.tsx` | Nízká voda na Labi od roku 1888 a náklad v roce 2018, ponor lodí, Rýn, Dunaj, Mississippi a Amazonie, přehrady a jezy, podíl oteplování a výhled. Původní ID tématu `nizka-voda-a-plavba-na-labi` převádí `legacyTopicIds`. |
| `/dusledky/permafrost-a-stavby/` | `app/dusledky/permafrost-a-stavby/page.tsx` | Domy, potrubí a silnice na tajícím permafrostu: prohlídka domů a mapa propadů v Point Lay, Špicberky, Alpy a ruská města, větraný prostor a chladicí trubky, vývoj, podíl oteplování a výhled škod. |
| `/dusledky/okyselovani-more-a-schranky/` | `app/dusledky/okyselovani-more-a-schranky/page.tsx` | Úhyn larev v oregonské líhni v roce 2008, nasycení vody a první schránka, rozdíly mezi druhy, plovoucí plži, Balt a Severní moře, úprava vody a šlechtění, schránky ze sbírek, podíl lidských emisí a výhled. Původní ID tématu `okyselovani-more-a-ustrice` převádí `legacyTopicIds`. |
| `/dusledky/zvirata-bez-morskeho-ledu/` | `app/dusledky/zvirata-bez-morskeho-ledu/page.tsx` | Úbytek mořského ledu a zvířata na něm závislá: vážení medvědů u Hudsonova zálivu, období bez ledu od roku 1979, mláďata tuleňů, mroži a tučňáci, rozdíly mezi pěti oblastmi, umělé závěje, podíl člověka a výhled. Původní ID tématu `ledni-medvedi-na-sousi` převádí `legacyTopicIds`. |
| `/dusledky/vytapeni-a-chlazeni-domu/` | `app/dusledky/vytapeni-a-chlazeni-domu/page.tsx` | Plyn v únoru 2024 a 2025, denostupně, energie českých domácností, nevytopené a přehřáté byty, Evropa, zateplení a stínění, podíl oteplování a výhled. |
| `/historie/` | `app/historie/page.tsx` | `app/data/history.ts` a zdroje podle ID. |
| `/zdroje/` | `app/zdroje/page.tsx` | Spojené pole `sources` z `app/data/sources.ts`. |

`generateStaticParams` u pozorování, metod, mechanismů a projekcí vytvoří adresy pro všechny položky příslušného katalogu už při buildu. Neznámý slug skončí přes `notFound()`.

## 4. Katalog není totéž co článek

To je nejdůležitější vlastnost současné architektury.

### Hlavička rozcestníků

Hlavička `PageLead` na všech stránkách, tedy na rozcestnících, v článcích i na historické ose, obsahuje jen štítek sekce, nadpis a případně datum. Komponenta nepřijímá potomky, takže vysvětlující odstavec ani kotvové odkazy vedle nadpisu nelze přidat. Redakční pravidlo stanovuje [STYLE.md, oddíl 7](../STYLE.md#7-členění-příklady-obrazy-a-podrobnosti). Projekce bez vlastního článku zobrazují katalogový popis `description` jako běžný odstavec pod hlavičkou. Výběr projekcí podle území je samostatný řádek pod hlavičkou.

### Pozorování

`app/data/evidence.ts` určuje:

- slug;
- název;
- oblast, například atmosféru nebo oceán;
- krátké shrnutí;
- stav položky.

Záznam vytvoří dlaždici a statickou adresu, ale plný článek vznikne teprve tehdy, když:

1. existuje komponenta, například `GmstArticle.tsx`;
2. je importována v `app/pozorovani/[slug]/page.tsx`;
3. route obsahuje větev pro její slug, úvod, datum a samotnou komponentu.

Všech současných sedmnáct pozorování má vlastní komponentu. Obecná náhradní stránka na konci routy zůstává jako pojistka pro budoucí katalogovou položku bez plného článku.

### Metody

`app/data/methods.ts` obsahuje 45 témat v pěti skupinách: přímá měření, laboratorní analýza, dálkový průzkum, přírodní archivy a zpracování dat a vyhodnocování výsledků. Katalog vytváří všechny jejich adresy. Plné články mají témata Odporová termometrie a termistory, Hygrometrie, Radiosondáž, Měření tlaku a hydrostatické výšky, Konduktometrie, Srážkoměry a disdrometry, Pobřežní měření hladiny a výšková reference, Měření výšky, hustoty a vodní hodnoty sněhu, Terénní měření bilance ledovců, Měření hloubky sezónního rozmrzání, Standardizované fenologické pozorování, Plynová chromatografie, Absorpční spektroskopie plynů, Hmotnostní a izotopová spektrometrie, Spektrofotometrie roztoků, Potenciometrie, Titrace, Coulometrie, Optické a multispektrální snímkování, Fotogrammetrie a porovnávání výškových modelů, Měření radiačních toků, Pasivní infračervená radiometrie, Pasivní mikrovlnná radiometrie, Radarové měření srážek a struktury sněhu a ledu, Lidarové měření atmosféry a vegetace, Radarová a laserová altimetrie, Radarová interferometrie a sledování pohybu povrchu, Družicová gravimetrie, Rádiové zákryty GNSS, Pozemní měření vodní páry pomocí GNSS, Ledová jádra a analýza uzavřeného vzduchu, Sedimentární jádra a stratigrafie, Dendrochronologie, Korálová sclerochronologie, Krápníky a jeskynní sedimenty, Pylová analýza a mikrofosilie, Izotopová paleotermometrie, Chemické a biologické paleoteploměry, Radiometrické a expoziční datování, Rekonstrukce teploty z vrtů, Kontrola kvality a homogenizace, Prostorové zpracování a plošné průměry, Analýza časových změn a extrémů, Vyčíslení a přenos nejistoty a Asimilace dat a reanalýzy. Všech 45 katalogových témat má plný článek. Připojení případného dalšího tématu vyžaduje stejnou ruční vazbu jako u pozorování.

Titrace a coulometrie mají samostatné položky `/metody/titrace/` a `/metody/coulometrie/`. Původní adresa `/metody/titrace-a-coulometrie/` zůstává ve statickém exportu jako rozcestník na oba postupy, ale nezapočítává se mezi položky katalogu. Ostatní zavedené slugs zůstávají zachované i při zpřesnění názvu. Sitemap obsahuje všechny adresy metod včetně tohoto rozcestníku.

### Mechanismy

Úvodní diagram hotových mechanismů sjednocuje `HypothesisDiagram.tsx` a jeho CSS modul. Společná komponenta obsahuje návod, sémantický seznam hypotéz a čtyři kroky každé větve. Článková komponenta `EnergyHypothesisDiagram.tsx` dodává konkrétní obsah, podmínky a kotvy pro energetickou bilanci. Diagram funguje bez klientského JavaScriptu, rozložení přizpůsobuje CSS. Samotné příběhy obaluje klientská komponenta `HypothesisStory.tsx` s vlastním CSS modulem. Používá nativní `details` se zachovanými kotvami nadpisů, výchozí HTML obsahuje celé otevřené příběhy. JavaScript doplňuje sbalení z konce příběhu s návratem k nadpisu a otevření cílového příběhu při navigaci na jeho nadpis nebo vnitřní kotvu.

`app/data/mechanisms.ts` obsahuje 23 témat s pěti tematickými kategoriemi. Všech 23 témat má plné články s komponentami `EarthEnergyBalanceArticle.tsx`, `GreenhouseRadiationArticle.tsx`, `CarbonDioxideOriginArticle.tsx`, `SolarVariabilityArticle.tsx`, `VolcanicAerosolsArticle.tsx`, `HeatWaveMechanismsArticle.tsx`, `PhenologyMechanismsArticle.tsx`, `AnthropogenicAerosolsArticle.tsx`, `OzoneStratosphereArticle.tsx`, `PermafrostMechanismsArticle.tsx`, `OceanHeatTransportArticle.tsx`, `IceSheetMechanismsArticle.tsx`, `WaterVapourFeedbackArticle.tsx`, `GlacierMechanismsArticle.tsx`, `SnowCoverMechanismsArticle.tsx`, `SeaIceMechanismsArticle.tsx`, `AlbedoFeedbackArticle.tsx`, `CloudFeedbackArticle.tsx`, `OceanAcidificationMechanismArticle.tsx`, `SeaLevelBudgetArticle.tsx`, `PrecipitationMechanismsArticle.tsx`, `InternalVariabilityArticle.tsx` a `ThermalExpansionArticle.tsx`, připojenými v `app/mechanismy/[slug]/page.tsx`. Další plné články vyžadují stejnou ruční vazbu komponenty a routy jako u metod.

Článek o bilanci horských ledovců zachovává adresu `/mechanismy/hmotnostni-bilance-horskych-ledovcu/`. Dvě hypotézy spojují čtyři testy se sezonní bilancí, energetickými měřeními a historií čel. Je obousměrně propojený s doplněným pozorováním horských ledovců a metodou terénní bilance. Schémata, jejich generátor, přepis tabulky Sarennes a početní příklady jsou v `public/media/horske-ledovce-mechanismy/`.


Článek o antarktickém jarním ochlazení zachovává adresu `/mechanismy/zmeny-ozonu-ve-stratosfere/`. Porovnává příspěvek růstu CO₂ s úbytkem ozonu, obsahuje dvě AI ilustrace a veřejný přepis antarktické části tabulky Ivy a kol. (2016). Je obousměrně propojený s doplněným antarktickým oddílem pozorování teploty stratosféry, radiosondáží a absorpční spektroskopií.

Článek o aerosolech zachovává adresu `/mechanismy/prumyslove-aerosoly-a-oblaka/`. Dvě hypotézy o lodních stopách doplňují AI ilustrace. Je obousměrně propojený s novým pozorováním `/pozorovani/stopy-v-oblacich/`, metodou optického snímkování a měřením radiačních toků. Pozorování v `CloudTracksArticle.tsx` obsahuje původní snímek NASA a reprodukovatelný graf přepsaných výsledků tabulky S1 studie Diamond (2023), uložený s podklady v `public/media/stopy-v-oblacich/`.

Článek o vlnách veder zachovává adresu `/mechanismy/mechanismy-vln-veder/`. Má dvě hypotézy a rozlišuje vznik jedné události od dlouhodobé změny její pravděpodobnosti a teploty. Je obousměrně propojený s pozorováním vln veder a mechanismem působení skleníkových plynů. Výšková pozorování mají obousměrný odkaz na radiosondáž. Vlastní kvalitativní SVG vytváří `scripts/generate-heatwave-schematics.mjs`, jejich zdroje, číselné podklady a výslovně vymyšlený početní příklad jsou v `public/media/mechanismy-vln-veder/`.

Rozcestník `/mechanismy/` člení témata na Hlavní otázky a Další otázky. Hlavní otázky označuje `isMainQuestion` v katalogu. Označení patří plnému článku, jehož otázka přímo vystihuje výsledek navázaného pozorování. Dlaždice uvádí tematickou kategorii, otázku a stručný popis `cardSummary`. Volitelné pole `observations` přidává odkazy na související pozorování nebo jejich konkrétní oddíly. Delší `summary` a rozlišující důkazy používají detailní stránky.

Článek „Proč v klimatickém systému přibývá energie“ je obousměrně propojený s pozorováním globální teploty, teploty stratosféry, koncentrace CO₂, obsahu tepla v oceánu a metodou měření radiačních toků. Zachovává adresu `/mechanismy/energeticka-bilance-zeme/`. Článek „Proč další CO₂ mění tepelné záření Země“ zachovává adresu `/mechanismy/radiacni-pusobeni-sklenikovych-plynu/`. Je obousměrně propojený s prvním mechanismem, pozorováním CO₂ a metodami absorpční spektroskopie a měření radiačních toků. Jeho dvě hypotézy používají společný `HypothesisDiagram`. Vlastní CSS modul upravuje jen ilustrační tabulku pohlcování. Článek „Proč v atmosféře přibývá CO₂?“ je propojený s pozorováním CO₂, acidifikací oceánu a hmotnostní a izotopovou spektrometrií. Obsahuje tři příběhy, tři vlastní ilustrační grafiky a veřejné číselné podklady. Zpětné odkazy v pozorováních jsou oddělené jako navazující vysvětlení.

Článek o mořském ledu zachovává adresu `/mechanismy/vznik-tani-a-pohyb-morskeho-ledu/`. Dvě hypotézy a čtyři testy rozlišují plošný a objemový vývoz, místní tání a dlouhodobé příčiny změn. Je obousměrně propojený s pozorováním arktického ledu a mikrovlnnou radiometrií. Schémata, původní export tabulky sedmi bójí a reprodukční výpočet jsou v `public/media/morsky-led-mechanismy/`.

Sníh na souši a mořský led mají samostatná témata. Původní adresa `/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/` zůstává jako rozcestník na obě nástupnické stránky a do počtu 23 témat se nezapočítává. Zpětné vazby oblaků a odrazivosti sněhu a ledu mají vlastní položky. Rozsah ostatních témat a jejich rozlišujících důkazů určuje katalog. Přejmenované položky o vlhkosti, aerosolech z lidské činnosti a hustotě mořské vody si zachovávají původní slugs. Sitemap obsahuje všech 23 témat i zachovaný rozcestník.

### Projekce a důsledky

Dlaždice projekce vede na vlastní stránku tématu. Její HTML `id` odpovídá slugu, takže původní odkazy na `/projekce/#slug` vedou přímo k příslušné dlaždici. Rozcestník důsledků používá stejnou dlaždici `QuestionTile` a stejnou mřížku jako rozcestník mechanismů. Oblasti tvoří oddíly s počtem témat, název skupiny je štítkem dlaždice a kotvu skupiny nese štítek její první dlaždice. U důsledků otevírá odkaz `/dusledky/#id` příslušné téma na úvodní stránce. Výběr řídí CSS pomocí `:target`. Odkaz zpět míří na konkrétní dlaždici s kotvou `#tema-id`. Krátký skript se načte před spuštěním Vinextu a při změně kotvy ponechá navigaci prohlížeči. Tím zabrání opakovanému načítání téže stránky na GitHub Pages.

U důsledku s vlastním článkem vede dlaždice přímo na adresu uvedenou v `articleHref`. Na tuto adresu odkazuje také krátké vysvětlení pod původní kotvou.

## 5. Článkové komponenty

Plné odborné články jsou komponenty `app/components/*Article.tsx`. Route jim dodává:

- nadřazenou kategorii;
- nadpis stránky;
- datum poslední úpravy ve formátu podle [STYLE.md](../STYLE.md);
- odkaz zpět do katalogu.

Samotná článková komponenta obvykle obsahuje:

- jednotlivé výkladové kapitoly;
- obrázky a popisky;
- citace přes `SourceLink`;
- závěrečné shrnutí;
- přehled použitých pramenů a dat.

Články nejsou Markdown. Text, struktura i citace jsou JSX. Výhodou je přesná kontrola rozvržení a komponent; nevýhodou je nutnost při editaci zachovat validní TSX.

Rovnice zapisujeme v TeXu přes `Equation` a `InlineMath` ze souboru `app/components/Equation.tsx`. KaTeX při sestavení vytvoří vizuální sazbu i sémantický MathML. Prohlížeč dostane hotové HTML, styly a lokálně přibalená písma. Samostatné rovnice jsou vystředěné bez rámečku a pozadí. Pole v atributu `tex` odděluje části dlouhé rovnice, mezi nimiž se může na menší obrazovce zalomit řádek. Čísla, zlomky ani jednotlivé členy se uvnitř části nelámou.

## 6. Datové katalogy

| Soubor | Co je jeho zdrojem pravdy |
| --- | --- |
| `evidence.ts` | Seznam pozorování a jejich veřejné slugs. |
| `methods.ts` | Seznam metod, jejich kategorií a slugs. |
| `mechanisms.ts` | Seznam mechanismů, kategorií a rozlišujících důkazů. |
| `history.ts` | Výběr milníků a jejich stručné vysvětlení. Bibliografii neduplikuje, odkazuje na ID zdroje. |
| `sources.ts` | Typ `Source`, základní zdroje, spojení katalogů a funkce pro odkazy. |
| `articleSources.ts` | Většina zdrojů odborných článků a jejich stav otevřeného přístupu. |
| `sourceArchive.ts` | Generované mapování z ID zdroje na soubor na Google Drivu. |

Slugs a ID jsou veřejná rozhraní. Změna slugu rozbije adresu a sitemapu. Změna ID zdroje rozbije citace, kotvy `/zdroje#ID`, historické milníky a případné archivní mapování.

## 7. Systém zdrojů

Živý katalog vzniká ve čtyřech krocích:

```text
ruční sourceRecords v sources.ts
              +
rawArticleSources v articleSources.ts
              |
              v
articleOpenAccessSources doplní availability a openAccessUrl
              |
              v
sources.ts spojí obě pole
              |
              v
sourceArchiveFiles případně doplní Drive ID neotevřeným archivovaným zdrojům
```

`SourceLink` a `Citation` vyhledávají záznam přes `sourceById`. Pokud ID neexistuje, vykreslí viditelné upozornění o chybějícím zdroji. Testy mají takovou chybu zachytit ještě před nasazením.

`SourceCard` odvozuje tlačítka z polí záznamu:

- `externalUrl` vede na DOI nebo původní zdroj;
- `openAccessUrl` vede na veřejný plný text nebo veřejná data; odkaz pouze na metadata musí mít přesný popisek přes `openAccessLinkLabel` podle `docs/SOURCES-AND-ARCHIVE.md`;
- `driveFileId` přidá otevření a stažení archivní kopie;
- `archiveRelation` rozliší kopii samotného zdroje od souvisejícího materiálu;
- `category` určuje barevnou kategorii, nikoliv odbornou důležitost.

Podrobný popis je v `docs/SOURCES-AND-ARCHIVE.md`.

## 8. Historická osa

`app/data/history.ts` drží údaje o události: stabilní `id`, `year`, význam data `dateMeaning`, český `title`, hlavní oblast `category`, povinnou důležitost `importance` 1–3, odstavce s citacemi a související místní odkazy. `historyBranches` pojmenovává nadřazené větve Věda, Politika a Společnost a kultura. Identifikátor `culture` zůstává zachovaný. `historyCategories` určuje názvy a vysvětlení oblastí a jejich nadřazenou větev v poli `branch`. Pozorování, Metody a Mechanismy patří pod Vědu a odkazují na odpovídající katalog webu. Větev milníku se odvozuje od oblasti, neukládá se u něj podruhé. Rok události se neodvozuje od roku vydání pramene. ID zůstává stejné i při opravě data.

Bibliografie se nadále načítá výhradně z centrálního katalogu. Každý odstavec má `references` s `sourceId` a případným `locator` pro stranu, oddíl či obrázek. Volitelné `sourceNotes` uchovávají technické poznámky k vydání nebo datům uvnitř rozbalovacích pramenů. Volitelné `image` připojí obrázek s rozměry, alternativním textem, vysvětlujícím popiskem, kreditem a ID zdroje. Jedna událost může mít dobový i navazující zdroj.

Serverová stránka `app/historie/page.tsx` kontroluje identitu, chronologii, klasifikaci, důležitost a existenci pramenů. Chybná položka zastaví sestavení, nevynechá se potichu. Vykreslí obsah karet a předá jej klientské komponentě `HistoryTimeline.tsx` jako React obsah. Celý zdrojový katalog ani textová data se neimportují do klientské komponenty.

`historyImportances` pojmenovává stupně Zásadní (1), Důležitý (2) a Doplňující (3). Server předává klientovi názvy a hodnoty filtrů, klasifikaci a důležitost milníků a vykreslené karty. `historyFilters.ts` obsahuje společné pravidlo pro průnik vybraných důležitostí, větve a oblasti, přepínání jednotlivých stupňů a rozpoznání odkazu na milník. Pole `importances` ve stavu filtrů obsahuje libovolnou podmnožinu stupňů 1, 2 a 3. Prázdné pole znamená žádné výsledky.

`HistoryTimeline` nabízí tři nezávislá nativní zaškrtávací políčka důležitosti. Jejich počty označují jednotlivé stupně v aktivní větvi a oblasti. Vybrat všechny stupně mění pouze důležitosti a ostatní filtry zachová. Po hydrataci bez odkazu na milník nebo uložených filtrů začíná stupněm 1. Výběr ukládá do parametrů URL `vetev`, `oblast` a `dulezitost`, takže přežije návrat ze zdroje a lze jej sdílet. Prázdné `dulezitost=` znamená žádný vybraný stupeň. `useSyncExternalStore` sleduje adresu včetně navigace Zpět/Vpřed. Změny filtrů přes `replaceState` zachovávají stav routeru a odstraňují starou kotvu milníku, aby nepřepsala nový výběr. Statické HTML obsahuje všechny milníky se všemi políčky zaškrtnutými. Serverový snímek zajišťuje shodnou hydrataci a úplné čtení bez JavaScriptu.

Filtr větve nabízí Všechny, Vědu, Politiku a Společnost a kulturu. Po volbě Vědy zpřístupní podfiltr Pozorování, Metody a Mechanismy. Přepnutí větve zruší oblast, zachová důležitost. Počty u voleb respektují ostatní filtry. Tlačítko Zobrazit celou osu obnoví všechny větve a důležitosti. Přímý odkaz `milnik-ID` při načtení i při změně kotvy zruší všechna omezení a posune stránku k cíli. Komponenta uchovává celé karty v DOM a mění jejich viditelnost a odkazy na neprázdná období. Prázdné větve se nenabízejí. Každá událost patří do jedné oblasti, vazby na další části webu vyjadřují související odkazy.

`historyLegacyLinks` zachovává ID, názvy a odkazy na prameny vyřazených událostí. Samostatná oznámení mimo osu se zobrazí pomocí CSS `:target` pouze při návštěvě původní kotvy, i bez JavaScriptu. Nejsou milníky a nevstupují do filtrování ani počtů.

Na mobilu je ovládání filtrů po hydrataci sbalené. Tlačítko s `aria-expanded` a `aria-controls` stále uvádí aktuální výběr, počet výsledků zůstává viditelný. Na počítači i bez JavaScriptu jsou ovládací prvky rozbalené. Interakce mají popisky, stav zaškrtnutí nebo stisknutí, oznámení počtu a prázdný stav. Oblasti jsou rozlišeny barvou, důležitost číslem a slovním označením. Rozvržení a mobilní úpravy jsou v `HistoryTimeline.module.css`. Obsahový standard je [HISTORY.md](../HISTORY.md).

## 9. Interaktivní části

Úvodní `ObservationLandscape.tsx` propojuje místa v krajině s nákresy jednotlivých měření. Soubor `app/data/landscape.ts` přiřazuje pozorováním z katalogu jejich polohu, výsledek s obdobím, popisky nákresu a ID zdrojů. Obě vektorové kresby jsou v `public/media/krajina-pozorovani/`. Stránka vykreslí výchozí pozorování ledovců už do statického HTML. Po výběru dalšího tématu si prohlížeč pro danou kartu pamatuje poslední pozorování v každé oblasti.

Většina webu je serverově vyrenderovaný statický obsah. Hlavní klientskou komponentou je `SourceLibrary.tsx`, označená `"use client"`. V prohlížeči udržuje:

- textové hledání bez rozlišení diakritiky;
- filtr kategorie;
- filtr období;
- řazení podle roku;
- počet viditelných záznamů.

Filtrování nemění databázi ani URL a nic neodesílá na server.

### Interaktivní pomůcky v článcích

Pomůcky v odborných článcích mají společný rámec `InteractiveAid.tsx` s CSS modulem `InteractiveAid.module.css`. Rámec je serverová komponenta. Vykreslí nadpis, označení druhu (`data`, `model`, `example`), návod a popisek se zdroji. Dovnitř patří malý klientský ostrov označený `"use client"`, pojmenovaný podle článku a končící na `Aid.tsx`. Obsahové požadavky stanovuje [MECHANISMS.md, bod 7 oddílu o grafice](../MECHANISMS.md#vysvětlující-grafika-a-orientace-v-příběhu).

- Výpočet je čistá funkce v samostatném modulu `app/lib/aids/<název>.ts` bez Reactu. Jednotkový test v `tests/aids/` ji porovná s hodnotami z původní práce nebo z článku.
- Data pomůcky leží v `public/media/<slug>/` jako CSV spolu s `podklady.txt` a skriptem, který je ze zdroje připravil. Komponenta je importuje z generovaného modulu v `app/data/aids/`, stránka je nestahuje za běhu.
- Ostrov vykreslí výchozí stav už na serveru: graf jako SVG s `viewBox` kreslené přímo v Reactu a výsledek větou v `<output aria-live="polite">`. Bez JavaScriptu zůstane čitelný graf i věta.
- Ovládání používá nativní `<input type="range">`, `<select>` a `<button aria-pressed>` se štítky. Dotykové plochy mají aspoň 44 px. Barvu doplňuje text nebo tvar čáry. Nic nezávisí na najetí myší.
- Pomůcka nic nespouští sama, nemění URL, nic neukládá a neodesílá.

## 10. Vzhled a média

Společný vzhled určuje `app/globals.css`, místní úpravy používají také CSS moduly u komponent, například diagramů hypotéz a obrázku slunečního ohřevu. Globální třída může ovlivnit více stránek, proto po její změně kontrolujeme všechny dotčené typy obrazovek. Článkový CSS modul omezuje změnu na příslušný článek.

Veřejná média jsou v `public`. Cesta `/media/sea-level/graf.png` odpovídá souboru `public/media/sea-level/graf.png`. Média jsou verzována spolu s webem a musí mít v článku popis, zdroj a oprávnění k použití podle redakčního standardu.

## 11. SEO, doména a analytika

- `public/CNAME` připojuje GitHub Pages k `klimatologie.eu`.
- `public/robots.txt` povoluje procházení a odkazuje na sitemapu.
- `public/sitemap.xml` je ručně udržovaný seznam veřejných adres.
- `public/googleb035ba2ec16f4455.html` ověřuje vlastnictví URL-prefix property v Google Search Console.
- DNS ověření doménové property Google Search Console leží mimo repozitář.
- Cloudflare Web Analytics se načítá jedním veřejným beacon skriptem v `app/layout.tsx`.

Přidání nové veřejné detailní adresy vyžaduje aktualizaci sitemap XML. Samotné `generateStaticParams` sitemapu neupraví.

## 12. Co se edituje ručně a co se generuje

| Cesta | Režim |
| --- | --- |
| `app/**`, kromě `app/data/sourceArchive.ts` | Ručně spravovaný zdroj webu. |
| `public/**` | Ručně vybraná veřejná média a infrastrukturní soubory. |
| `tests/**` | Ručně spravované pojistky. |
| `app/data/sourceArchive.ts` | Generuje `pnpm sync:drive-archive`. |
| `audits/**` | Výstupy konkrétního archivního auditu; jsou verzované jako záznam procesu. |
| `source-archive/**` | Lokální stažené soubory; Git je ignoruje. |
| `.vinext/**`, `dist/**`, `.next/**`, `outputs/**`, `work/**` | Dočasné nebo sestavené výstupy; Git je ignoruje. |
| `node_modules/**` | Lokální závislosti; Git je ignoruje. |

Auditní JSON není automaticky živým obrazem současného katalogu. Obsahuje počty a rozhodnutí z okamžiku posledního spuštění. Po změně zdrojů se může od aktuálního webu lišit, dokud neproběhne nový audit.

## 13. Build a nasazení

`pnpm build` vytvoří statický export všech známých tras. Workflow `.github/workflows/deploy-pages.yml` se spouští při pushi do `main`:

```text
checkout
  -> pnpm 10
  -> Node 22
  -> pnpm install --frozen-lockfile
  -> pnpm build
  -> upload dist/client
  -> deploy-pages
```

Workflow záměrně neprovádí `pnpm lint`, `pnpm audit:sources` ani celou testovací sadu. Tyto kontroly musí proběhnout před pushem. Podrobnosti jsou v `docs/DEVELOPMENT.md`.

## 14. Známé konstrukční dluhy

Dokumentace má také popsat místa, kde architektura není ideální:

- pozorovací route obsahuje dlouhou ruční posloupnost podmínek podle slugu;
- plné články a jejich hlavičky nejsou propojené jedním registrem;
- zdroje jsou z historických důvodů rozdělené mezi dva ruční soubory;
- sitemap se udržuje ručně;
- témata důsledků jsou v `app/data/consequences.ts`, plné články mají vlastní stránku a článkovou komponentu.
- auditní manifesty se po každé změně katalogu neobnovují automaticky;
- jeden globální CSS soubor má velký rozsah dopadu.

Tyto body nejsou důvodem k okamžitému přepisu. Jsou upozorněním pro budoucí změny: nová abstrakce má vzniknout až tehdy, když skutečně zjednoduší správu a zachová stabilní adresy a ID.

Článek „Jak sluneční cyklus ovlivňuje klima?“ je propojený s novým pozorováním slunečního příkonu (`SolarIrradianceArticle.tsx`), teplotou stratosféry a měřením radiačních toků. Obsahuje dva příběhy, dvě vysvětlující grafiky a veřejné číselné podklady. Pozorování přikládá nezměněná denní data SORCE TIM v20, CSV průměrů, metadata, skript reprodukce a datový graf.

Oblačné zpětné vazby mají tři příběhy současně působících procesů, tři AI ilustrace a šest testů. CloudFeedbackArticle.tsx je obousměrně propojen s novým pozorováním CloudRadiationArticle.tsx na /pozorovani/oblaka-a-radiacni-bilance/ a třemi metodami. Pozorování obsahuje graf z veřejného přepisu tabulky CERES EBAF 4.0. Podklady a reprodukční skript jsou v public/media/oblaka-a-radiacni-bilance/, ilustrace a prompty v public/media/oblaka-a-jejich-klimaticke-zpetne-vazby/.

Srážkové mechanismy v `PrecipitationMechanismsArticle.tsx` mají tři souběžná vysvětlení, šest testů a tři AI ilustrace. Obousměrně navazují na pozorování srážek, srážkoměry a reanalýzy. Podklady a zadání grafik jsou v `public/media/termodynamika-a-dynamika-srazek/`.
