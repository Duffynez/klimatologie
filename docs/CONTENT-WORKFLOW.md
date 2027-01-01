# Postup práce s obsahem

Tento dokument popisuje, které soubory je potřeba změnit při přidání nebo úpravě obsahu. Výběr odborných a redakčních pravidel podle úkolu určuje [CLAUDE.md](../CLAUDE.md). Společným standardem jazyka a vysvětlování je [STYLE.md](../STYLE.md).

Během práce používejte tři příkazy:

- `pnpm article <adresa>` vypíše soubory článku a co mu ještě chybí k připojení. Výraz místo adresy článek najde.
- `pnpm source <slova nebo ID>` hledá v katalogu zdrojů. Katalog má přes 1,5 MB, nečtěte ho celý.
- `pnpm generate` obnoví všechny soubory odvozené z článků a médií. Spusťte ho po každé změně článku, nadpisu, odkazu, obrázku nebo souboru s daty a změněné soubory přidejte do commitu. Skripty `build-*.mjs`, které zmiňují další oddíly, spouští všechny najednou.

## 1. Než začne práce

1. Použijte příslušná pravidla podle rozcestníku v CLAUDE.md.
2. Ověřte, zda už téma, slug nebo zdrojové ID v repozitáři neexistuje.
3. Zkontrolujte aktuální stav Gitu a nezasahujte do cizích rozpracovaných změn.
4. Oddělte rešerši od publikace. Zdroj musí skutečně dokládat tvrzení, ke kterému bude připojen.

## 2. Úprava existujícího článku

U pozorování najděte článek v `app/components/*Article.tsx` podle mapování v `app/pozorovani/[slug]/page.tsx`. Hlavička článku a datum jsou v route, nikoliv uvnitř článkové komponenty. Obsah a stavbu pozorovacího článku stanovuje [OBSERVATIONS.md](../OBSERVATIONS.md).

Při změně:

- zachovejte povinný obsah a rozlišení jednotlivých vrstev poznání, pořadí výkladu při redakci přizpůsobte srozumitelné návaznosti podle [STYLE.md](../STYLE.md) a struktury příslušného tematického standardu.
- citace připojte přes `SourceLink` se stabilním ID.
- vnitřní odkazy na stránky pište s koncovým lomítkem, i před kotvou: `/metody/dendrochronologie/`, `/pozorovani/gmst/#pinatubo`, `/zdroje/#ID`. Adresu bez lomítka hosting přesměrovává. Nálezy vypíše `node scripts/fix-trailing-slashes.mjs --check`, přepínač `--write` je opraví. Podrobnosti jsou v [ARCHITECTURE.md](ARCHITECTURE.md#vnitřní-adresy).
- zkontrolujte, že každý použitý zdroj existuje v katalogu.
- neponechávejte v databázi odstraněný zdroj, pokud jej nepoužívá jiný článek, historie nebo stránka.
- při změně obrázku upravte soubor v `public/media`, alternativní text, popisek, zdroj a licenci.
- při změně názvu nebo shrnutí ověřte také katalogový záznam v `app/data`.
- každému nadpisu `h2` dejte `id`: krátké, bez diakritiky, v článku jedinečné, například `<h2 id="nejistoty">`. Zveřejněné `id` neměňte. Vlastní obsah do článku nepište, sestaví ho společná komponenta z nadpisů, viz [ARCHITECTURE.md](ARCHITECTURE.md#obsah-článku). Pododdíly `h3` se v obsahu objeví všechny. Nadpisu `h3` bez `id` odvodí kotvu web z jeho textu. Vlastní `id` mu dejte, když na něj má vést trvalý odkaz odjinud.
- po přidání článku nebo po změně nadpisu či kotvy oddílu spusťte `node scripts/build-search-index.mjs`. Skript obnoví nadpisy pro hledání a pro obsah článku v `app/data/searchHeadings.json`, soubor patří do stejného commitu. Platí pro články všech sekcí.
- po přidání článku doplňte do `app/data/searchSynonyms.ts` 3 až 8 slov, pod kterými ho čtenář hledá (lidový název, synonymum, zkratka). Bez záznamu neprojde `tests/hledani.test.mjs`.
- po přidání článku nebo po větší změně jeho délky spusťte `node scripts/build-article-lengths.mjs`. Skript obnoví délky pro doby čtení na stránce `/zacnete-tady/` v `app/data/articleLengths.json`, soubor patří do stejného commitu. Drobná úprava textu soubor nezneplatní, `tests/cesty.test.mjs` hlásí až rozdíl nad 150 slov.
- po přidání článku nebo po přidání, odebrání či přesunu odkazu na jiný článek spusťte `node scripts/build-article-links.mjs`. Skript obnoví vazby pro blok „Kam dál“ v `app/data/articleTextLinks.json`, soubor patří do stejného commitu. Platí pro články všech sekcí.
- při každé úpravě článku aktualizujte datum v route podle [STYLE.md, oddílu 7](../STYLE.md#7-členění-příklady-obrazy-a-podrobnosti), včetně změn vysvětlení a jazyka.

## 3. Nové pozorování

Článek připravte podle [OBSERVATIONS.md](../OBSERVATIONS.md). Následující kroky popisují jeho technické připojení k webu.

### Krok 1: katalog

Přidejte položku do pole `evidenceTopics` v `app/data/evidence.ts`.

- `slug` je část veřejné adresy a po zveřejnění se nemění.
- `title` je název dlaždice.
- `category` je název skupiny v rozcestníku. Použijte některou ze stávajících.
- Pozorování zařaďte také do krajiny na úvodní stránce: záznam v `app/data/landscape.ts` s výsledkem, dvěma popisky nákresu a zdroji, značka `ko-a-<drawing>` v `public/media/krajina-pozorovani/krajina.svg` a nákres `<symbol id="ko-f-<drawing>">` v `mereni.svg` ve stejné složce. Každé pozorování tam musí mít vlastní kresbu, jinak neprojde `tests/rendered-html.test.mjs`.
- `summary` musí popsat, co stránka vysvětlí. Je i popisem stránky pro vyhledávače, nesmí se proto opakovat u jiného článku. Délku a podobu popisků všech sekcí hlídá `tests/popisky.test.mjs`.
- `status` je interní stav, i když se nyní na dlaždici nezobrazuje.

Tím vznikne dlaždice a statická adresa, nikoliv plný článek.

### Krok 2: zdroje

Založte všechny nové záznamy v centrálním katalogu podle `docs/SOURCES-AND-ARCHIVE.md`. Ověřte DOI, veřejný plný text, autory, rok, název, datovou verzi a oprávnění obrázků.

### Krok 3: média

Uložte zveřejňovaná média do samostatné složky `public/media/<slug-nebo-tema>/`. Obrázek s popiskem vložte komponentou `ArticleFigure` ([ARCHITECTURE.md, oddíl Obrázek s popiskem](ARCHITECTURE.md#obrázek-s-popiskem)), samostatný obrázek komponentou `ArticleImage`. Rastrový obrázek uložte v původní podobě a spusťte `node scripts/build-image-variants.mjs`, který pro zobrazení vytvoří zmenšenou kopii ve WebP ([ARCHITECTURE.md, oddíl Zmenšené kopie obrázků](ARCHITECTURE.md#zmenšené-kopie-obrázků)). K videu přiložte české titulky ve formátu WebVTT, i když je bez zvuku. Nepoužívejte vzdálený obrázek jako jedinou kopii zveřejněného vizuálu. U každého obrázku uchovejte dohledatelný zdroj a licenci v článku nebo v databázi zdrojů.

### Krok 4: komponenta článku

Vytvořte `app/components/<Nazev>Article.tsx`. Použijte existující plné pozorovací články jako konstrukční vzor, nikoliv jako textovou šablonu, která se mechanicky překládá.

### Krok 5: připojení k adrese

V `app/pozorovani/[slug]/page.tsx`:

1. importujte komponentu.
2. přidejte větev pro nový slug.
3. nastavte štítek `eyebrow={"Pozorování / " + topic.category}`, nadpis a datum podle STYLE.md v `PageLead`. Perex vedle nadpisu nepřidávejte, viz [STYLE.md, oddíl 7](../STYLE.md#7-členění-příklady-obrazy-a-podrobnosti).
4. vložte článkovou komponentu.
5. zachovejte návratový odkaz na katalog.

### Krok 6: vyhledávání a testy

- Mapu webu `sitemap.xml` a strukturovaná data stránky vytváří sestavení samo ([DEVELOPMENT.md, oddíl 8](DEVELOPMENT.md#8-doména-sitemap-a-indexace)). Ruční krok není potřeba.
- Obsahový test nového článku založte ve vlastním souboru `tests/<slug>.test.mjs`. Do dlouhého `tests/rendered-html.test.mjs` nové články nepřidávejte.
- Odkaz na metodu veďte na konkrétní oddíl a do článku o metodě doplňte odkaz zpět na oddíl pozorování. Výjimky s důvodem jsou v `scripts/context-links.mjs`.
- Spusťte povinné kontroly z `docs/DEVELOPMENT.md`.
- Zkontrolujte stránku na počítači a mobilu.

## 4. Nová metoda

1. Přidejte metodu do `measurementMethods` v `app/data/methods.ts` a použijte existující kategorii z `methodCategories`, případně vědomě rozšiřte i seznam kategorií.
2. Připravte zdroje podle `METHODS.md` a `docs/SOURCES-AND-ARCHIVE.md`.
3. Vytvořte komponentu `app/components/<Nazev>Article.tsx`.
4. Importujte ji v `app/metody/[slug]/page.tsx` a přidejte větev pro slug.
5. Doplňte `PageLead` s datem podle STYLE.md, bez perexu.
6. Do vlastního souboru `tests/<slug>.test.mjs` přidejte test, který rozlišuje plný článek od obecné katalogové stránky.
7. Odkazy na pozorování veďte na konkrétní oddíl a v pozorování doplňte odkaz zpět.

Bez kroků 3 a 4 vznikne pouze klikací dlaždice a jednoduchá detailní stránka se shrnutím.

Při úpravě samotného katalogu měníme názvy, vymezení a zařazení témat, a ověříme statický export. Mapa webu se doplní sama. Taková změna nezakládá plné články a neoznačuje je jako hotové. Při rozdělení položky zachováme původní adresu s odkazy na nástupnická témata, jako u `/metody/titrace-a-coulometrie/`.

Při psaní zachováme vymezení z katalogu. Absorpční spektroskopie se zaměřuje na plyny a spektrofotometrie na roztoky. Radarové měření srážek a vnitřní struktury sněhu a ledu, lidarové měření atmosféry a vegetace, altimetrie a sledování pohybu povrchu mají samostatná témata. Pozemní měření vodní páry pomocí GNSS odlišujeme od rádiových zákrytů. Společné principy propojíme odkazy a každé téma rozvine vlastní cestu od vstupu k výsledku podle `METHODS.md`.

## 5. Nový mechanismus

Položka v `app/data/mechanisms.ts` dnes automaticky vytváří dlaždici a obecnou detailní stránku. Musí obsahovat:

- stabilní slug.
- název a kategorii.
- stručné vymezení mechanismu.
- rozlišující důkazy, které musí vysvětlení objasnit.

Vymezení vážeme na konkrétní vlastnosti našich pozorování. Rozlišující důkazy mají ukázat, jak se ověří příčinné kroky a podíl jednotlivých procesů. Samotná shoda měřicích metod tuto úlohu nenahrazuje. Podrobný standard stanovuje [MECHANISMS.md](../MECHANISMS.md).

Každou novou adresu ověříme ve statickém exportu. Do mapy webu se dostane sama. Při přejmenování zachováme slug. Při rozdělení tématu ponecháme původní adresu jako rozcestník na nástupnická témata. Samotná úprava katalogu nezakládá plné články.

Plný mechanismový článek tvoří samostatná komponenta připojená větví podle slugu v `app/mechanismy/[slug]/page.tsx`. Při přidání článku založte zdroje, ověřte média, připojte komponentu, nastavte datum v `PageLead` a doplňte test plného obsahu. Zachovejte automatické adresy ostatních katalogových položek. Článek propojte s konkrétními pozorováními a metodami. Zpětný odkaz v pozorovacím článku ponechte oddělený od popisu měřených výsledků, například jako navazující vysvětlení po shrnutí. Nevkládejte do samotného pozorování kauzální argument.

Pokud článek podle [MECHANISMS.md](../MECHANISMS.md#2-úvodní-diagram-hypotéz-a-jejich-předpovědí) používá standardní diagram předpovědí a testů, vložte komponentu `app/components/HypothesisDiagram.tsx`. Ta vykreslí stručný návod a jednotný diagram. Předejte jí jednu až tři položky typu `MechanismHypothesis`, jedinečné `captionId`, obsahový popisek a případné vysvětlení jednotek v `context`. Položka obsahuje kotvu v článku, název, rozlišující předpověď, popis testu v povinném poli `test`, výsledek testů, slovní hodnocení, jeho vysvětlení a stav `rejected`, `insufficient`, `unresolved` nebo `supported`. Kotvy a pořadí musí odpovídat oddílům článku. Pokud článek větve nenazývá hypotézami, předejte jejich označení ve vlastnosti `label`, například `label="Proces"`. Příklad připojení je v `EnergyHypothesisDiagram.tsx`.

Každý celý příběh hypotézy obalte komponentou `HypothesisStory` z `app/components/HypothesisStory.tsx`. Předejte `id` shodné s kotvou diagramu, pořadí `number`, název `title` a případně stejné označení `label` jako v diagramu. U jediného příběhu `number` vynechte. Nadpis `h3` vytváří komponenta, do `children` patří vlastní příběh včetně obrázků a testů. Původní kotvy pododdílů zachovejte. Chování sbalování stanovuje [MECHANISMS.md](../MECHANISMS.md#3-příběhy-hypotéz-od-vzniku-po-dnešní-hodnocení).

## 6. Historický milník

1. Ověřte výběr, význam, datum, obsah a oporu tvrzení podle [HISTORY.md](../HISTORY.md).
2. Založte nebo použijte úplné bibliografické záznamy v centrálním katalogu.
3. Do `app/data/history.ts` přidejte stabilní `id`, rok události `year`, význam data `dateMeaning` a český název události `title`. Neopisujte sem název publikace místo vysvětlení události.
4. Zvolte jednu hlavní `category` z `historyCategories`: `observations`, `methods`, `mechanisms`, `politics` nebo `culture`. První tři oblasti patří do nadřazené větve Věda, politická do Politiky a kulturní do větve Společnost a kultura. Větev určuje `historyCategories[category].branch`, u milníku ji nezadávejte samostatně. Rozhoduje hlavní přínos milníku podle [HISTORY.md](../HISTORY.md), nikoli typ dokumentu nebo kategorie vydavatele. Filtr nabízí pouze větve se zpracovanými milníky.
5. Každému milníku přiřaďte `importance` 1, 2 nebo 3 podle [HISTORY.md](../HISTORY.md#důležitost). Stupeň 1 je nejvyšší. Každý odstavec v `paragraphs` obsahuje text a `references`. Citace má `sourceId` a podle potřeby ověřený `locator`. Pozdější ověření nebo oprava může potřebovat jiný zdroj než původní práce.
6. Přidejte vhodné odkazy v `relatedLinks` na existující pozorování, metody či mechanismy.
7. Zachovejte chronologické pořadí. Událost musí spadat právě do jednoho intervalu v `historyPeriods`. Zveřejněné ID a kotvu neměňte při opravě data. Při vyřazení přesuňte ID, název a ID pramenů do `historyLegacyLinks`, aby starší odkaz zachoval cestu k pramenům. Vyřazený záznam se nezapočítává mezi milníky.
8. Ověřte obsah a čtivost odděleně, potom zdroje, statický export, všechny filtry, reset a mobilní zobrazení podle [DEVELOPMENT.md](DEVELOPMENT.md).

Autor, název a rok vydání publikace zůstávají pouze v katalogu zdrojů. Datum události je samostatný údaj: například pokus z roku 1774 může být doložen knihou vydanou v roce 1786.

## 7. Projekce a důsledky

Téma projekce přidejte do `app/data/projections.ts`. Kategorie, název otázky a krátký popis se zobrazí ve stejné dlaždici jako u metod. Na stránce tématu se zobrazí delší popis a odkazy na pozorování, mechanismus a zdroj projekce. Slug již publikovaného tématu zachovejte také kvůli odkazům na kotvu dlaždice.

Plný článek zpracujte podle [standardu pro projekce](../PROJECTIONS.md). Text článku připojte na stávající stránce podle slugu. Slug hotového článku zapište do `projectionArticleSlugs` v `app/data/projections.ts`. Stránka tématu podle něj skryje stručný popis. V katalogu upravte popis v poli `description` (u projekce bez článku se zobrazuje pod hlavičkou) a datum poslední úpravy v poli `updated`. Popis, odkazy `observation` a `mechanism` i seznam zdrojů v `source`, `dataSource` a `furtherSources` upravte až podle hotového textu, jak žádá [PROJECTIONS.md, oddíl 5.11](../PROJECTIONS.md#511-podklady-a-propojení).

Grafy jsou u projekce povinné podle [PROJECTIONS.md, oddílu 8](../PROJECTIONS.md#8-grafy-a-grafiky-jsou-povinné). Podklady každého vlastního grafu ukládejte do `public/media/projekce/<slug>/`: číselná data s původem každé hodnoty (JSON nebo CSV), skript, který graf vykreslil, a výsledný soubor SVG. Graf vložte přes `ProjectionStudyFigure` nebo značkou `figure` s třídou `article-figure` a v popisku nabídněte stažení dat i skriptu. Shrnutí vysázejte v bloku `method-conclusion` pod nadpisem „Shrnutí“ a rozbor nejistot v bloku `details` s třídou `method-details`.

Do pole `area` uveďte území, pro které platí výsledek. Celosvětové součty, průměry a mapy patří pod „Celý svět“. U regionální studie uveďte konkrétní oblast a při prvním použití ji přiřaďte v `scopeByArea` k výběru „Regiony světa“. Pro výsledek z českého území zvolte „Česko“. Dlaždice pak automaticky dostane také malý obrys českých hranic. Když článek s jiným hlavním územím obsahuje i výsledek spočítaný pro Česko, doplňte pole `furtherAreas: [czechResult]`. Když Česku věnuje oddíl bez vlastní hodnoty, doplňte `furtherAreas: [czechSection]`. Článek se pak zobrazí i ve výběru Česko a dlaždice to řekne („Evropa, s výsledkem pro Česko“). Zařazení ověřte v textu článku, ne jen v popisku. Podkladem obrysu je [mapa státních hranic Natural Earth v měřítku 1 : 50 milionům](https://www.naturalearthdata.com/downloads/50m-cultural-vectors/50m-admin-0-countries-2/).

Téma důsledků zařaďte do příslušné oblasti a skupiny v `app/data/consequences.ts`. Krátký název z pole `title` se zobrazí na dlaždici i v nadpisu podrobností. Do pole `description` patří vysvětlení. Dlaždice je stejná jako u mechanismů. Název skupiny tvoří její štítek a pod názvem tématu se zobrazí volitelná otázka z pole `question`, jinak text z pole `description`. Připojte odkazy na konkrétní pozorování a mechanismus, u doloženého příkladu také výsledek a zdroje z katalogu. Zveřejněná ID témat a skupin zachovejte kvůli přímým odkazům.

Plný článek zpracujte podle [standardu pro důsledky](../CONSEQUENCES.md). Text uložte do článkové komponenty a připojte ji na stránce `app/dusledky/<id>/page.tsx` s titulkem a datem. Vedle stránky založte `app/dusledky/<id>/layout.tsx` podle sousedního článku a zapište do něj adresu článku. Rozvržení přidá obsah článku. V ostatních sekcích ho přidává společné rozvržení sekce. Adresu `/dusledky/<id>/` zapište do pole `articleHref` u tématu. Dlaždice pak otevře přímo článek. Starší adresa `/dusledky/#<id>` dopadne na tutéž dlaždici. Odkaz zpět z článku vede na dlaždici `/dusledky/#tema-<id>`.

Grafy jsou povinné i u důsledku podle [CONSEQUENCES.md, oddílu 9](../CONSEQUENCES.md#9-grafy-a-mapy-jsou-povinné). Podklady každého vlastního grafu nebo mapy ukládejte do `public/media/dusledky/<id>/`: číselná data s původem každé hodnoty (CSV, JSON nebo GeoJSON), skript, který graf vykreslil, a výsledný soubor SVG nebo PNG. Graf vložte komponentou `ConsequenceFigure`, která pod návod ke čtení doplní řádek se zdrojem a řádek „data · skript“. Srovnávací tabulku s větami v buňkách vložte komponentou `ConsequenceTable`, na telefonu se zobrazí jako karty. Shrnutí vysázejte v bloku `method-conclusion` pod nadpisem „Shrnutí“ a rozbor nejistot v bloku `details` s třídou `method-details`. Za shrnutí patří `ConsequenceFiles` s úplným seznamem souborů. Popis tématu, příklad a odkazy v `app/data/consequences.ts` upravte až podle hotového textu, jak žádá [CONSEQUENCES.md, oddíl 6.15](../CONSEQUENCES.md#615-dlaždice-a-propojení).

Název a adresa článku pojmenují důsledek, nikoli jednu místní událost. Pravidlo stanovuje [CONSEQUENCES.md, oddíl 1](../CONSEQUENCES.md#1-téma-a-pořadí-výkladu). Když se dříve zveřejněný článek stane podčástí širšího článku, původní adresa zůstane ve statickém exportu jako stránka, která přesměruje na nový článek a zachová kotvu. Vzorem je `app/dusledky/povoden-v-krnove/page.tsx`. Kotvy převzatých oddílů v novém článku zachovejte. Původní ID tématu zapište do `legacyTopicIds` v `app/data/consequences.ts`, aby dál fungovaly odkazy `/dusledky/#id` a `/dusledky/#tema-id`. Přesměrovací adresu do sitemapy nezapisujte a doplňte ji do seznamu výjimek `pagesOutsideSitemap` v `tests/site-integrity.test.mjs`.

### Blok „Kam dál“ u nového článku

Blok „Kam dál“ na konci článku se skládá sám z katalogů a z odkazů v textu, popis je v [ARCHITECTURE.md](ARCHITECTURE.md#blok-kam-dál-na-konci-článku). U nového článku kterékoli z pěti sekcí proto stačí tři kroky:

1. Před odkaz zpět na přehled sekce vložte komponentu `NextSteps` se sekcí a slugem. V routách `app/<sekce>/[slug]/page.tsx` je to řádek `<NextSteps section="metody" slug={slug} />`, ve stránce důsledku `<NextSteps section="dusledky" slug="<id>" />` s názvem složky článku. V routě pozorování blok předejte komponentě článku: `<NovyArticle beforeSources={<NextSteps section="pozorovani" slug={slug} />} />`. Komponenta přijímá prop `beforeSources?: ReactNode` a vykreslí `{beforeSources}` těsně před `<h2 id="prameny">Zdroje a data</h2>`.
2. Vazby do bloku nezapisujte zvlášť. Článek propojte s navazujícími články běžným redakčním odkazem v textu tam, kde na ně výklad skutečně navazuje. U projekce a důsledku vyplňte v katalogu pole `observation` a `mechanism`, u mechanismu pole `observations`. Vazba z katalogu má v bloku přednost a zobrazí se u obou článků. Odkaz v textu stačí z jedné strany, zpětný odkaz vazbu posílí. Jen když spolu dva články věcně zjevně sousedí a odkaz se do textu žádného z nich nehodí, zapište dvojici s důvodem do tabulky `editorialLinks` v `app/data/articleLinks.ts`. Pořadí odkazů v textu určuje pořadí ve skupině, když je kandidátů víc než čtyři.
3. Spusťte `node scripts/build-article-links.mjs` a změněný `app/data/articleTextLinks.json` přidejte do commitu. Po sestavení zkontroluje blok `tests/next-steps.test.mjs`. Článek bez jediné vazby test odmítne. Propojte ho s navazujícím článkem, nebo ho s důvodem zapište do seznamu `withoutBlock` v testu.

Nový rozcestník nebo přesměrovací stránku, která není článkem, zapište s důvodem do seznamu `notArticles` v témže testu.

### Čtenářské cesty

Stránka `/zacnete-tady/` vede čtenáře přes hotové články. Po dokončení nového článku zvažte, zda patří do některé cesty v `app/data/readingPaths.ts` nebo zda s ním vznikl úplný řetězec pro novou cestu. Stránka má čtyři až sedm cest a každá má nejméně čtyři kroky. První cesta je krátká, metody vynechává a začíná pozorováním. Ostatní začínají metodou. Do kroku zapište sekci, slug a jednu větu o tom, co se čtenář v článku dozví. Věta popisuje obsah článku podle jeho hotového textu a nepřináší nové věcné tvrzení ani číslo, které by potřebovalo citaci. Název článku se bere z katalogu. Při změně názvu cesty zachovejte její `id`, protože je kotvou na stránce a vedou na ni odkazy z bloku „Kam dál“. Článek zařazený do cesty ukáže v bloku „Kam dál“ sám řádek s cestou, pořadím a dalším krokem. Počet článků a doby čtení stránka počítá z `app/data/articleLengths.json`.

## 8. Citace v textu

Pro souvislý odborný výklad používejte:

```tsx
<SourceLink id="DOI_10_xxx">(Autor a kol. rok)</SourceLink>
```

Do odborného odstavce nevkládejte ručně externí URL. Čtenář má nejprve přejít na kartu zdroje, kde vidí úplnou identitu dokumentu a oddělené odkazy na DOI, plný text, data nebo archivní kopii.

## 9. Obrázky a grafy

Před zveřejněním ověřte:

- že obrázek je čitelný v reálné šířce článku.
- že popisek vysvětluje osy, barvy, panely a zkratky potřebné k přečtení.
- že alternativní text popisuje obsah, nikoliv pouze název souboru.
- že zdroj a licence odpovídají konkrétní verzi obrázku.
- že čtenář pozná, zda jde o měření, rekonstrukci, model nebo ilustraci.
- že graf projekce ukazuje rozpětí výsledků a splňuje další podmínky z [PROJECTIONS.md, oddílu 8](../PROJECTIONS.md#8-grafy-a-grafiky-jsou-povinné).
- že graf důsledku odlišuje záznam od odhadu a splňuje další podmínky z [CONSEQUENCES.md, oddílu 9](../CONSEQUENCES.md#9-grafy-a-mapy-jsou-povinné).
- že obrázek není zaměněn za důkaz tvrzení, které ve skutečnosti nezobrazuje.
- že soubor funguje po statickém exportu a na živé adrese.

## 10. Dokončení a zveřejnění změny

Rozsah kontroly odpovídá zadání a dotčeným souborům. U samotné redakční dokumentace zkontrolujeme zachování požadavků, návaznost odkazů a diff. Build webu není nutný. Změnu i tak sloučíme do `main` podle [docs/DEVELOPMENT.md, oddílu 7](DEVELOPMENT.md#7-nasazení-na-github-pages).

Při zveřejnění článku nebo jiné změny webu ověříme příslušné body:

1. text prošel oddělenou kontrolou obsahu a čtivosti podle [STYLE.md](../STYLE.md) a příslušného odborného standardu.
2. všechny citace mají existující záznam.
3. tvrzení dokládá primární literatura podle [CONTENT.md](../CONTENT.md#primární-literatura) a odborné práce mají DOI, pokud existuje, a legálně otevřitelný plný text.
4. nepoužité záznamy byly bezpečně posouzeny a případně odstraněny.
5. obrázky a odkazy fungují.
6. stránka nepřetéká na počítači ani mobilu.
7. prošly povinné kontroly podle [docs/DEVELOPMENT.md](DEVELOPMENT.md).
8. sestavená `dist/client/sitemap.xml` obsahuje každou novou veřejnou adresu.
9. commit obsahuje pouze související změny.
10. změna je sloučená do `main`, GitHub Pages dokončil nasazení a změna je ověřená na živém webu.
