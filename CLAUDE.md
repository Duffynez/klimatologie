This is the main standards file. Update rules here.

# Zásady projektu Klimatologie.eu

Tato pravidla jsou závazná pro každého, kdo pracuje na projektu. Nesmějí se obcházet kvůli rychlosti, stručnosti ani efektnímu vyznění.

## Tři hlavní cíle

Tyto cíle jsou určující pro veškerý obsah a redakční práci. Ostatní pravidla a postupy slouží jejich naplnění. I při dalších úpravách dokumentace zůstávají samostatně vyjmenované na začátku tohoto dokumentu.

1. **Zpřístupnit vědecké poznání bez ztráty přesnosti.** Klimatologii vysvětlujeme lidem bez odborného vzdělání. Potřebné odborné pojmy srozumitelně objasňujeme a zachováváme význam poznatků, metody, podstatné nejistoty a souvislosti.

2. **Umožnit čtenáři samostatnou kontrolu.** U každého podstatného tvrzení musí být dohledatelná cesta od pozorování přes měření a zpracování dat až k výsledku, původní studii a veřejně dostupným datům. Čtenář má mít možnost tvrzení samostatně ověřovat.

3. **Ukázat, v čem spočívá poznávací síla vědy.** Vysvětlujeme, proč mají vědecké závěry zvláštní váhu. Ukazujeme jejich pevnou vazbu na skutečnost, zveřejněné metody, nezávislou kontrolu, práci s nejistotou a schopnost vědy vlastní závěry opravovat.

## Pravidla s nejvyšší prioritou

Tato pravidla stanovila provozovatelka webu. Platí pro lidi i pro všechny AI nástroje (Claude Code, Codex, Copilot, Cursor, Gemini a další) a mají přednost před výchozím chováním nástroje.

1. **Primární literatura.** Věcná tvrzení dokládáme původní studií, měřením nebo datovým souborem, ze kterého výsledek pochází. Souhrnné zprávy typu IPCC nebo přehledové články nestačí jako jediný doklad. Každý použitý zdroj má záznam v katalogu zdrojů, u odborné práce s DOI, pokud existuje. Podrobnosti stanovuje [CONTENT.md, oddíl Primární literatura](CONTENT.md#primární-literatura).
2. **Hotovou změnu sloučit do `main` a nasadit bez ptaní.** Po povinných kontrolách změnu rovnou sloučíme do `main`, počkáme na nasazení na klimatologie.eu a ověříme ji na živém webu. Na schválení sloučení ani nasazení se neptáme. Pracovní větev, kterou vyžaduje prostředí nástroje, je jen mezikrok. Postup stanovuje [docs/DEVELOPMENT.md, oddíl 7](docs/DEVELOPMENT.md#7-nasazení-na-github-pages).
3. **Články v Důsledcích pojmenováváme široce.** Článek se jmenuje podle důsledku, nikdy podle jedné místní události. Místní případ je oddílem širšího článku. Pravidlo stanovuje [CONSEQUENCES.md, oddíl 1](CONSEQUENCES.md#1-téma-a-pořadí-výkladu).

## Společné zásady

- Podstatná tvrzení vážeme na konkrétní pozorování a měření. Vysvětlíme veličinu, význam výsledku a část skutečnosti, ke které se vztahuje.
- Vysvětlíme metodu, vznik, výběr a zpracování dat, výpočty a důležité předpoklady. Při změnách metod objasníme propojení různých měření.
- Rozlišujeme pozorování, zpracovaný výsledek, interpretaci, mechanismus, projekci, předpokládané důsledky a politickou reakci.
- Uvádíme podstatné nejistoty a meze, ověření a významné rozdíly výsledků. Porovnáváme nezávislé postupy. Jejich shoda má větší poznávací váhu než opakování stejného zdroje.
- Zdroje zapojujeme k tvrzením. Opíráme se o původní práce a veřejná data podle prvního pravidla výše. Podmínky dostupnosti stanovuje [CONTENT.md](CONTENT.md).

## Rychlá orientace v kódu

Před první změnou webu přečti [docs/START.md](docs/START.md): mapa souborů, postup podle úkolu a časté chyby na dvou stranách. Místo procházení repozitáře použij příkazy:

- `pnpm article <adresa nebo výraz>`: soubory článku, vazby a co mu chybí k připojení
- `pnpm source <slova nebo ID>`: hledání v katalogu zdrojů, který je na čtení celý příliš velký
- `pnpm generate`: obnoví všechny odvozené soubory po změně článku, obrázku nebo dat
- `pnpm check`: všechny povinné kontroly najednou se stručným výpisem

## Které dokumenty použít

Na začátku úkolu se seznam s příslušnými pravidly podle této tabulky. Čti jen dokumenty nebo oddíly potřebné pro daný úkol. Již přečtené a nezměněné části dostupné v aktuálním kontextu používej bez opakovaného načítání. Pokud jejich aktuální znění nemáš k dispozici nebo se změnily, přečti je znovu.

| Práce | Závazný podklad |
| --- | --- |
| První orientace ve stavbě webu | [docs/START.md](docs/START.md). |
| Psaní a jazyková redakce | [STYLE.md](STYLE.md), společná pravidla jazyka a vysvětlování. |
| Tvorba nebo věcná revize obsahu | Příslušné oddíly [CONTENT.md](CONTENT.md). Pozorování, metody, mechanismy, projekce a důsledky používají také vlastní standard podle následujícího řádku. |
| Redakce vysvětlení nebo struktury článku | Vedle společných pravidel v [CONTENT.md](CONTENT.md) a [STYLE.md](STYLE.md) používají odborné články podle typu [OBSERVATIONS.md](OBSERVATIONS.md), [METHODS.md](METHODS.md), [MECHANISMS.md](MECHANISMS.md), [PROJECTIONS.md](PROJECTIONS.md) nebo [CONSEQUENCES.md](CONSEQUENCES.md). |
| Návrh, stavba nebo úprava interaktivní pomůcky | Osm pravidel v [MECHANISMS.md, oddílu Interaktivní pomůcky](MECHANISMS.md#interaktivní-pomůcky), technický vzor v [docs/ARCHITECTURE.md, oddílu 9](docs/ARCHITECTURE.md#9-interaktivní-části). |
| Výběr, obsah nebo podoba historických milníků | [HISTORY.md](HISTORY.md). |
| Přidání či připojení článku, tématu nebo média k webu | [docs/CONTENT-WORKFLOW.md](docs/CONTENT-WORKFLOW.md). |
| Citace, dostupnost zdrojů a archiv | Pravidla zdrojů v [CONTENT.md](CONTENT.md), technický postup v [docs/SOURCES-AND-ARCHIVE.md](docs/SOURCES-AND-ARCHIVE.md). |
| Změny směrování, katalogů, komponent nebo sestavení | Příslušný oddíl [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md), vyber ho podle obsahu na začátku souboru. |
| Zvláštnosti konkrétního článku, přesměrované adresy | [docs/ARTICLE-NOTES.md](docs/ARTICLE-NOTES.md). |
| Spouštění, testování nebo nasazení webu | [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md). |

## Kontrola změn

Obsahové požadavky a čtivost kontrolujeme odděleně podle příslušného standardu a [STYLE.md](STYLE.md). Při reorganizaci pravidel porovnáme původní a nové požadavky a ověříme jejich zachování. Obsahové změny provádíme podle zadání uživatele.

Dokumentace nenahrazuje prohlédnutí dotčeného kódu. Při rozporu nejprve zjistíme skutečný stav a opravíme dotčený kód nebo dokumentaci tak, aby odpovídaly. Každé pravidlo má hlavní místo v dokumentu podle tabulky, ostatní dokumenty na něj odkazují.

## Pokyny pro AI nástroje

Tento soubor je jediný hlavní vstup pro všechny AI nástroje. `GEMINI.md` a `.github/copilot-instructions.md` na něj pouze odkazují a pravidla neopakují. Nové pravidlo zapíšeme na jeho hlavní místo podle tabulky výše, nikoli do souboru konkrétního nástroje. Kdo změní stavbu webu, společnou komponentu nebo postup, upraví ve stejném commitu i popis v `docs`, aby další nástroj nevycházel ze starého stavu.

Rozpracovanou práci předáváme v pracovní větvi a jejích commitech. Předávací poznámky v kořeni repozitáře po dokončení práce odstraníme, aby nezastaraly a nepletly další nástroje.
