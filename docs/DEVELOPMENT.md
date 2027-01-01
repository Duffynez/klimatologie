# Vývoj, testování a nasazení

## 1. Požadavky

- Node.js nejméně `22.13.0`;
- pnpm 10;
- Git;
- přístup pro push do repozitáře `Duffynez/klimatologie`, pouze pokud se má změna nasadit.

Instalace musí respektovat uzamčené verze:

```bash
pnpm install --frozen-lockfile
```

Bez vědomého důvodu neměňte `pnpm-lock.yaml` ani verze závislostí.

## 2. Vývojový server

```bash
pnpm dev
```

Výchozí adresa je `http://localhost:3000/`. Pokud je port obsazený, lze Vinextu předat jiný port podle aktuální syntaxe jeho CLI.

Vývojový server slouží pro kontrolu rozvržení a interakcí. Není to podoba nasazení: produkce je statický export.

## 3. Jednotlivé kontroly

### Lint

```bash
pnpm lint
```

Spustí ESLint s pravidly Next.js Core Web Vitals a TypeScriptu. Adresáře s buildem jsou ignorované.

### Kontrola typů

```bash
pnpm typecheck
```

Spustí `tsc --noEmit` nad celým projektem. Soubory nevytváří, jen hlásí typové chyby.

### Strukturální audit zdrojů

```bash
pnpm audit:sources
```

Kontroluje vazby mezi odbornými články, historickou osou a centrálním katalogem. Podrobnosti jsou v `docs/SOURCES-AND-ARCHIVE.md`.

### Produkční build

```bash
pnpm build
```

Vinext analyzuje klientské a serverové části, předvykreslí známé adresy a uloží statický web do `dist/client`. Potom `scripts/finish-build.mjs` doplní mapu webu a strukturovaná data (oddíl 8).

### Obsahové testy

```bash
pnpm test
```

Tento příkaz nejprve znovu vytvoří produkční build (`pnpm build`) a potom spustí všechny soubory `tests/*.test.mjs`. Nad už hotovým sestavením lze testy pustit samostatně příkazem `pnpm test:built`, jeden soubor příkazem `node --test tests/<soubor>.test.mjs`. Nový okruh testů patří do vlastního souboru `tests/<téma>.test.mjs`, spustí se automaticky.

Obsahový test nového článku patří do `tests/<slug>.test.mjs`. Testy katalogů počítají položky z katalogu, nový článek proto žádné číslo v testech měnit nemusí.

`tests/docs.test.mjs` hlídá tuto dokumentaci: odkazy a kotvy v souborech `.md`, existenci uvedených souborů a příkazů a to, že `pnpm generate` spouští všechny skripty `build-*.mjs`.

`tests/soubory.test.mjs` hlídá seznamy souborů ke stažení a shodu `app/data/fileSizes.json` se soubory v `public`.

`tests/rendered-html.test.mjs` obsahuje pojistky jednotlivých článků a katalogů. Testy kontrolují například:

- existenci katalogů a hlavních sekcí;
- počet a strukturu pozorování, metod a mechanismů;
- propojení článkových citací s katalogem;
- povinné části hotových článků;
- nepřítomnost starých placeholderů;
- pravidla závěrečného shrnutí pozorování;
- zdrojové a obrazové vazby důležitých článků.

`tests/site-integrity.test.mjs` kontroluje celý sestavený web najednou:

- každý vnitřní odkaz a každá kotva ve všech stránkách vede na existující stránku, soubor a `id`, včetně odkazů `/zdroje/#ID`;
- sestavená `sitemap.xml` odpovídá sestaveným stránkám. Každá adresa ze sitemapy existuje a každá sestavená stránka v sitemapě je. Záměrné výjimky, například přesměrování `/dusledky/povoden-v-krnove/` a chybová stránka, vyjmenovává seznam `pagesOutsideSitemap` na začátku souboru.

`tests/accessibility.test.mjs` kontroluje odkaz „Přeskočit na obsah“ a jeho cíl, pravidlo pro omezený pohyb, kontrast barev `--coral`, `--source-book` a `--source-politics`, název značky v hlavičce, filtry Historie bez odlišného `aria-label` a jedinečné názvy oblastí `region` v článcích Mechanismů.

`tests/dark-mode.test.mjs` kontroluje nad zdrojovým CSS tmavou sadu barev: že každá barevná proměnná palety má tmavou hodnotu, že textové barvy mají v tmavé sadě na všech plochách kontrast aspoň 4,5 : 1, že tmavý režim zapíná jediný blok v `app/globals.css`, že obrázky článků zůstávají na světlé kartě a že v souborech CSS nepřibývají pevné barvy mimo paletu.

`tests/start-here.test.mjs` kontroluje stránku `/zacnete-tady/`: počet cest a kroků, že každý krok vede na hotový článek se stejným názvem, že cesty pokrývají všech pět odborných sekcí a že na stránku vede odkaz z úvodní stránky a z patičky.

`tests/cesty.test.mjs` kontroluje délky a návaznost čtenářských cest: shodu `app/data/articleLengths.json` s články (s tolerancí 150 slov), počet článků a dobu čtení u cesty a délku u kroku, přehled cest před první cestou, krátkou první cestu bez metod, řádek cesty s pořadím a dalším krokem v bloku „Kam dál“ každého kroku a redakční doplňkové vazby. Když test hlásí zastaralé délky, spusťte `node scripts/build-article-lengths.mjs` a změněný JSON přidejte do commitu.

`tests/site-search.test.mjs` kontroluje hledání přes celý web: čisté funkce hledání (diakritika, tvary slov, pořadí výsledků), shodu `app/data/searchHeadings.json` s nadpisy v článcích, existenci všech adres a kotev z indexu v sestavení, stránku `/hledat/` a odkaz „Hledat“ v hlavičce. Když test hlásí zastaralý soubor nadpisů, spusťte `node scripts/build-search-index.mjs` a změněný JSON přidejte do commitu. Skript nepotřebuje sestavený web a běží pod sekundu. `tests/hledani.test.mjs` hlídá slova čtenářů v `app/data/searchSynonyms.ts` (záznam pro každý článek, žádný klíč navíc), řazení podle síly shody, opravu překlepu a texty sekcí na stránce `/hledat/`.

`tests/next-steps.test.mjs` kontroluje blok „Kam dál“ na konci článků: shodu `app/data/articleTextLinks.json` s odkazy v textu článků, přítomnost právě jednoho bloku aspoň s jednou skupinou v každém článku pěti sekcí, štítky a pořadí skupin, nejvýš čtyři odkazy ve skupině, existenci cílových článků a umístění bloku před odkazem zpět, v pozorováních za shrnutím a těsně před oddílem „Zdroje a data“. Když test hlásí zastaralý soubor vazeb, spusťte `node scripts/build-article-links.mjs` a změněný JSON přidejte do commitu.

`tests/chain-links.test.mjs` kontroluje odkazy v řetězci sekcí. Počítá jen odkazy uvnitř `<main>` článku. Hlídá, že na každou projekci a každý důsledek vede odkaz z textu jiného článku a že počet pozorování a mechanismů s odkazem do Projekcí, projekcí s odkazem do Důsledků a důsledků s odkazem do Projekcí neklesne pod dosažený stav zapsaný v testu. U Pozorování se počítá skupina Projekce v bloku „Kam dál“, protože nahradila samostatný rámeček s odkazy.

`tests/trailing-slash.test.mjs` kontroluje koncová lomítka vnitřních odkazů. V sestaveném webu nesmí žádný odkaz vést na stránku adresou bez lomítka; záměrné výjimky vyjmenovává seznam `allowedWithoutSlash` na začátku souboru. Zdrojové soubory kontroluje spuštěním `node scripts/fix-trailing-slashes.mjs --check`. Když test selže, spusťte stejný skript s přepínačem `--write` a adresy, které vypíše k ruční kontrole, opravte v kódu.

`tests/image-variants.test.mjs` kontroluje zmenšené kopie obrázků ([ARCHITECTURE.md, oddíl Zmenšené kopie obrázků](ARCHITECTURE.md#zmenšené-kopie-obrázků)): že `app/data/imageVariants.json` odpovídá obrázkům v `public/media` a `public/data`, že články zobrazují kopii a ne původní soubor, že rastrové obrázky jedné stránky nepřesáhnou 1,5 MB a že každé video má české titulky. Když test hlásí chybějící nebo zastaralou kopii, spusťte `node scripts/build-image-variants.mjs` a vzniklé soubory přidejte do commitu.

Testy nejsou náhradou odborné kontroly. Mohou potvrdit přítomnost citace, ale ne to, že studie skutečně podporuje větu.

## 4. Doporučené pořadí před commitem

```bash
pnpm generate
pnpm check
```

`pnpm generate` obnoví všechny soubory odvozené z článků a médií. `pnpm check` spustí najednou lint, kontrolu typů, audit zdrojů, sestavení a testy, trvá asi minutu a vypíše jen výsledek a podstatu chyb. Celé výpisy uloží do `outputs/check/`. Po chybě opakujte jen kontrolu, která neprošla, například `node --test tests/<soubor>.test.mjs`. Testy čtou sestavený web, po změně v `app` nebo `public` proto nejdřív spusťte `pnpm build`.

Jednotlivé kontroly lze spustit i zvlášť:

```bash
pnpm lint
pnpm typecheck
pnpm audit:sources
pnpm test
```

`pnpm test` už build obsahuje. Samostatný `pnpm build` má smysl při diagnostice nebo když potřebujete pouze export.

`pnpm generate` spouští tyto skripty, každý lze pustit i samostatně:

| Skript | Obnoví | Kdy je potřeba |
| --- | --- | --- |
| `scripts/build-search-index.mjs` | `app/data/searchHeadings.json` pro hledání a obsah článku | nový článek, změna nadpisu nebo kotvy |
| `scripts/build-article-links.mjs` | `app/data/articleTextLinks.json` pro blok „Kam dál“ | nový článek, změna odkazů mezi články |
| `scripts/build-article-lengths.mjs` | `app/data/articleLengths.json` pro doby čtení | nový článek, větší změna délky |
| `scripts/build-file-sizes.mjs` | `app/data/fileSizes.json` pro seznam souborů ke stažení | nový nebo změněný soubor s daty či skript v `public` |
| `scripts/build-image-variants.mjs` | `app/data/imageVariants.json` a `public/media-web/` | nový nebo změněný rastrový obrázek |

Stejné čtyři kontroly spouští i workflow na GitHubu u každého pull requestu a před každým nasazením (oddíl 7). Místní spuštění chybu odhalí dřív, než nasazení zastaví.

Potom zkontrolujte:

```bash
git diff --check
git status --short
git diff
```

Do commitu zahrňte pouze soubory související s úkolem. Lokální logy, buildy a cizí rozpracované změny se nesmějí přidávat.

## 5. Vizuální kontrola

Každou uživatelsky viditelnou změnu zkontrolujte v prohlížeči.

### Počítač

- hlavička a navigace se vejdou nebo se chovají podle existujícího návrhu;
- nadpis, datum a první obsah mají správnou hierarchii;
- text a obrázky se nepřekrývají;
- obrázky mají nenulové přirozené rozměry a nejsou rozbité;
- odkazy na zdroje vedou na správné karty;
- stránka nemá vodorovné přetékání.

### Mobil

- nejdelší nadpis se vejde do šířky;
- do šířky 620 px má navigace dva řádky po čtyřech odkazech, žádný není za okrajem a hlavička není přilepená, od 621 do 900 px je navigace v jednom řádku pod názvem webu;
- odkazy navigace jsou vysoké aspoň 40 px;
- nadpis, datum a začátek výkladu mají přiměřené rozestupy;
- obrázky, popisky, zdrojové karty a tlačítka se vejdou;
- nevzniká vodorovný posun celé stránky.

### Tmavý režim

Web se v zařízení s tmavým nastavením zobrazí v tmavé sadě barev ([docs/ARCHITECTURE.md, oddíl 10](ARCHITECTURE.md#paleta-a-tmavý-režim)). Každý nový nebo změněný článek, graf a komponentu proto zkontrolujte také v tmavém režimu. V prohlížeči ho zapnete v nástrojích pro vývojáře (Rendering, „Emulate CSS media feature prefers-color-scheme“), v Playwrightu volbou `colorScheme: "dark"` v kontextu.

- text je všude čitelný: žádný tmavý text na tmavé ploše ani světlý text na světlé ploše;
- graf, ilustrace a fotografie leží na světlé kartě s okrajem a mají stejné barvy jako ve světlém režimu, legenda zůstává čitelná;
- graf SVG s průhledným pozadím má pod sebou bílou plochu. Obrázek mimo `.article-prose` a `.article-figure__media` ji sám nedostane a potřebuje třídu `light-island` na obalu;
- interaktivní pomůcka s vlastními barvami je celá na světlém ostrově, nebo bere všechny barvy z proměnných palety;
- tabulky, rozbalovací bloky, vzorce a zvýrazněné rámečky nemají bílé ani téměř bílé pozadí;
- stisknutá tlačítka, fokus a najetí myší jsou vidět;
- světlý režim se úpravou nezměnil.

Kontrast v tmavém režimu ověřte nástrojem axe-core (pravidlo `color-contrast`) nad stránkou otevřenou s `colorScheme: "dark"`. Pevnou barvu v CSS modulu nahraďte proměnnou, jinak neprojde `tests/dark-mode.test.mjs`.

### Zdroje

U každého nového či změněného zdroje ověřte kartu na `/zdroje/#ID`:

- správné bibliografické údaje;
- správnou barevnou kategorii;
- DOI;
- veřejný plný text nebo data;
- nepřítomnost Google Drive tlačítka u otevřené vědecké práce;
- správné označení archivní kopie nebo souvisejícího materiálu.

## 6. Statický export a jeho důsledky

Produkce nemůže spoléhat na běžící Node server. Proto:

- každá dynamická adresa musí být známá přes `generateStaticParams`;
- serverové API route nejsou součástí současného návrhu;
- vzdálená optimalizace obrázků je vypnutá;
- vyhledávání ve zdrojích probíhá pouze v prohlížeči;
- nová adresa musí být dostupná jako soubor statického exportu;
- koncové lomítko adres je součástí konfigurace. Vnitřní odkazy se proto píší s lomítkem (`/metody/x/`, `/zdroje/#ID`), jinak je GitHub Pages přesměrovává kódem 301. Pravidlo popisuje [ARCHITECTURE.md, oddíl Vnitřní adresy](ARCHITECTURE.md#vnitřní-adresy).

## 7. Nasazení na GitHub Pages

Každá hotová změna webu, včetně změny dokumentace, se po kontrolách podle oddílu 4 rovnou sloučí do `main`, nasadí a ověří na veřejném webu. O schválení sloučení ani nasazení nežádáme. Pokud prostředí nástroje vyžaduje pracovní větev, po kontrolách ji sloučíme do `main` (pull request s okamžitým sloučením nebo přímý merge) a pracovní větev tím pro daný úkol končí. Pokud uživatel v zadání výslovně omezí práci na místní změny nebo kontrolu bez úprav, respektujte toto omezení.

Workflow `.github/workflows/deploy-pages.yml` se spouští:

- automaticky po pushi do `main`;
- u každého pull requestu, jen jako kontrola bez nasazení;
- ručně přes `workflow_dispatch`.

Build job používá Ubuntu, Node 22 a pnpm 10. Po `pnpm install --frozen-lockfile` spustí postupně `pnpm lint`, `pnpm typecheck`, `pnpm audit:sources`, `pnpm build` a nad hotovým sestavením `pnpm test:built`. Web se sestavuje jen jednou. Když kterýkoli krok selže, job skončí chybou, artefakt se nenahraje a nasazení neproběhne. Na živém webu zůstane předchozí verze.

Po úspěšných kontrolách job nahraje `dist/client` a zjistí aktuální revizi větve `main`. Jen pokud se shoduje se sestavenou revizí, předá job `deploy` artefakt GitHub Pages. Opožděný běh se starší revizí tak nepřepíše novější vydání.

Běh z pull requestu provede stejné kontroly a sestavení, ale artefakt nenahrává a job `deploy` přeskočí. Oprávnění k zápisu do GitHub Pages má pouze job `deploy`. Výsledek kontrol je vidět u pull requestu ještě před sloučením.

Úspěšné nasazení znamená, že prošel lint, kontrola typů, strukturální audit zdrojů, sestavení a testy. Neznamená, že proběhla odborná kontrola obsahu ani vizuální kontrola podle oddílu 5.

Po pushi:

1. ověřte, že workflow běží pro správný commit;
2. počkejte na dokončení jobů `build` a `deploy`; když `build` selže, nasazení neproběhlo, opravte chybu podle výpisu selhaného kroku a pushněte opravu;
3. otevřete přesnou živou adresu;
4. ověřte nový text nebo funkci, nikoliv jen HTTP 200;
5. zkontrolujte odpovídající zdrojové karty a obrázky;
6. při podezření na cache porovnejte konkrétní nový text a commit, neprovádějte bezmyšlenkovité opakované pushování.

## 8. Doména, sitemap a indexace

`public/CNAME` obsahuje `klimatologie.eu`. DNS je spravované mimo Git a nesmí se měnit kvůli běžnému nasazení obsahu.

Mapu webu a strukturovaná data vytváří `scripts/finish-build.mjs`. Příkaz `pnpm build` ho spouští hned po `vinext build`, nad hotovým `dist/client`. V `public` žádný soubor sitemapy není a při novém článku není potřeba žádný ruční krok.

- **`sitemap.xml`** obsahuje každou sestavenou stránku, jejíž kanonická adresa vede na ni samu a která nemá `noindex` ani přesměrování. Chybová stránka, přesměrování `/dusledky/povoden-v-krnove/` a staré adresy rozdělených článků (`/metody/titrace-a-coulometrie/`, `/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/`) se tak vynechají samy.
- **Strukturovaná data** jsou blok JSON-LD (schema.org) v hlavičce každé stránky ze sitemapy. Článek, tedy stránka s `og:type` `article`, dostane popis `Article` s názvem, popisem, adresou, sekcí, datem poslední úpravy z hlavičky článku a seznamem `citation`. Seznam tvoří zdroje, na jejichž karty text článku odkazuje, s názvem, autory, rokem a DOI podle karty na stránce `/zdroje/`. Ostatní stránky dostanou popis `WebPage` nebo `CollectionPage`, stránka O projektu popis `AboutPage`, úvodní stránka popis `WebSite` s hledáním. Všechny stránky kromě úvodní mají drobečkovou cestu `BreadcrumbList`.

Skript čte jen sestavené HTML. Titulek a popis bere z metadat stránky, proto je stačí udržovat v `pageMetadata`. Vývojový server strukturovaná data ani sitemapu nevytváří.

`tests/site-integrity.test.mjs` hlídá, že sitemapa odpovídá sestaveným stránkám a že v `public` nezůstal ruční soubor. `tests/structured-data.test.mjs` hlídá, že každá stránka ze sitemapy má právě jeden blok, že článek uvádí název, adresu, sekci a datum a že seznam citací odpovídá odkazům na zdroje v textu.

Po nasazení ověřte `https://klimatologie.eu/sitemap.xml`. Sitemapu není nutné znovu odesílat Search Console po každé změně, pokud její URL zůstává stejná.

`public/robots.txt` odkazuje na tuto sitemapu. Soubor `public/googleb035ba2ec16f4455.html` je ověření Google Search Console a nemá se bez důvodu přejmenovávat ani odstraňovat.

## 9. Analytika

Cloudflare Web Analytics je vložený v `app/layout.tsx` jako externí beacon skript. Měření není součástí React komponent jednotlivých stránek. Odstranění nebo duplikování skriptu v článku by vedlo k chybějícím nebo zdvojeným návštěvám.

### Vlastní události

Cloudflare Web Analytics počítá jen zobrazení stránek. Vlastní události ani dotazy v adrese nezaznamenává. Kliknutí na zdroje a data a hledání bez výsledku proto měří samostatná vrstva:

- `app/lib/measurement.ts` určuje, co se měří, a drží adresu příjemce `eventEndpoint`;
- `app/components/Measurement.tsx` je vložený v `app/layout.tsx`, zachytává kliknutí na celém webu a událost odesílá;
- `SiteSearch.tsx` a `SourceLibrary.tsx` hlásí hledání bez výsledku, dvě sekundy po posledním stisku klávesy.

| Událost | Kdy vzniká |
| --- | --- |
| `citace/<ID zdroje>` | kliknutí v článku na odkaz na kartu zdroje |
| `zdroj-otevren/<ID zdroje>` | kliknutí na studii, data nebo archivní kopii v kartě zdroje |
| `data/<cesta souboru>` | kliknutí na soubor s daty, skriptem nebo podklady v `/data/` a `/media/` |
| `hledani-bez-vysledku/web/<dotaz>` | hledání na `/hledat/`, které nic nenašlo |
| `hledani-bez-vysledku/zdroje/<dotaz>` | hledání v knihovně zdrojů bez dalších filtrů, které nic nenašlo |

S událostí odchází jen její název a cesta stránky. Neodchází identifikátor čtenáře, cookie, velikost obrazovky ani odkazující stránka. Úspěšná hledání se neměří. Dotaz se zaznamená malými písmeny, nejvýš 60 znaků, a text podobný e-mailu nebo dlouhému číslu se zahodí. Čtenář se zapnutým Do Not Track nebo Global Privacy Control se neměří. Stejná událost se z jedné stránky odešle nejvýš jednou.

Událost se posílá jako požadavek na obrázek na adresu `eventEndpoint` s parametry `p` (název), `e=true` a `t` (cesta stránky). Tomu odpovídá příjem služby GoatCounter, web posílá na `https://klimatologie.goatcounter.com/count`. Přehled událostí je na `https://klimatologie.goatcounter.com`, účet spravuje provozovatelka. Prázdný `eventEndpoint` měření vypne. Pravidla hlídá `tests/measurement.test.mjs`.

Dashboard analytiky ani účet nejsou součástí repozitáře. Do Gitu se neukládají přihlašovací údaje.

## 10. Archivní příkazy

Tyto příkazy nejsou součástí běžného vývoje stránky:

```bash
pnpm audit:downloads
pnpm download:sources
pnpm verify:source-archive
pnpm sync:drive-archive
```

Mohou používat síť, měnit verzované manifesty nebo pracovat s několika gigabajty dat. Před použitím přečtěte `docs/SOURCES-AND-ARCHIVE.md` a po použití zkontrolujte celý diff.

## 11. Rychlá diagnostika

### Citace ukazuje „chybějící zdroj“

- zkontrolujte přesnou shodu ID;
- ověřte, že záznam je v `sources.ts` nebo `articleSources.ts`;
- spusťte `pnpm audit:sources`.

### Dlaždice existuje, ale článek je prázdný

- katalog vytvořil adresu, ale článková komponenta není připojena v dynamické route;
- zkontrolujte import a větev podle slugu.

### Zdroj nemá tlačítko plného textu

- zkontrolujte `articleOpenAccessSources`;
- ověřte, že URL je veřejný plný text;
- u dat očekávejte text „Otevřít veřejná data“.

### Otevřený zdroj ukazuje Google Drive

- zkontrolujte `availability: "open-access"`;
- zkontrolujte, zda se záznam správně transformuje přes mapu otevřeného přístupu;
- neupravujte generovaný archivní soubor ručně.

### GitHub Pages má starý obsah

- ověřte, že commit je skutečně na `main`;
- zkontrolujte konkrétní workflow run a jeho SHA;
- počkejte na dokončení deploy jobu;
- na živé stránce hledejte konkrétní nový text.
