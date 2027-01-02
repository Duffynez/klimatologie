# Začněte tady: mapa webu pro toho, kdo ho rozšiřuje

Krátký vstup pro člověka i AI. Říká, kde co je, jak postupovat u běžného úkolu a na čem se nejčastěji chybuje. Závazná pravidla jsou v [CLAUDE.md](../CLAUDE.md), podrobnosti v odkazovaných dokumentech.

## Web v pěti větách

1. Statický web v Reactu a TypeScriptu. Sestavuje ho Vinext (konvence Next.js App Routeru nad Vite) a běží na GitHub Pages bez serveru.
2. Článek je ručně psaná komponenta `app/components/<Nazev>Article.tsx`. Text, citace i obrázky jsou v JSX.
3. Katalog v `app/data` určuje název, adresu, skupinu a popisek dlaždice. Sám článek nevytvoří, komponentu je nutné připojit ve stránce sekce.
4. Citace `<SourceLink id="…">` vede na kartu zdroje v centrálním katalogu.
5. Hledání, obsah článku, blok „Kam dál“, doby čtení, mapa webu a strukturovaná data vznikají samy z článků a katalogů.

## Čtyři příkazy

```bash
pnpm article ledovce                 # najde články podle slova
pnpm article /pozorovani/gmst/       # soubory článku, vazby a co mu chybí
pnpm source forster 2026             # najde zdroj v katalogu, s ID vypíše záznam a kdo ho cituje
pnpm generate                        # obnoví odvozené soubory (nadpisy, vazby, délky, velikosti, obrázky)
pnpm check                           # lint, typy, zdroje, sestavení a testy, stručný výpis
```

Náhled při práci spustí `pnpm dev` na `http://localhost:3000/`. Závislosti nainstaluje `pnpm install --frozen-lockfile`.

## Kde co je

| Sekce | Katalog | Kde se článek připojuje |
| --- | --- | --- |
| Pozorování | `app/data/evidence.ts` a krajina na úvodu `app/data/landscape.ts` | větev podle slugu v `app/pozorovani/[slug]/page.tsx` |
| Metody | `app/data/methods.ts` | větev v `app/metody/[slug]/page.tsx` |
| Mechanismy | `app/data/mechanisms.ts` | větev v `app/mechanismy/[slug]/page.tsx` |
| Projekce | `app/data/projections.ts` včetně `projectionArticleSlugs` a data `updated` | řádek v `app/projekce/[slug]/page.tsx` |
| Důsledky | `app/data/consequences.ts` s polem `articleHref` | vlastní složka `app/dusledky/<id>/` s `page.tsx` a `layout.tsx` |
| Historie | `app/data/history.ts` | bez článků, kartu vykreslí `app/historie/page.tsx` |
| Zdroje | `app/data/articleSources.ts`, starší v `app/data/sources.ts` | karta vznikne sama |

| Co hledám | Soubor |
| --- | --- |
| Hlavička, patička, menu | `app/components/SiteHeader.tsx`, `app/components/SiteFooter.tsx`, názvy sekcí `app/data/sections.ts` |
| Nadpis a datum článku | stránka sekce, komponenta `PageLead`. U projekcí datum v katalogu. |
| Obrázek s popiskem | `ArticleFigure`, v projekcích `ProjectionStudyFigure`, v důsledcích `ConsequenceFigure` |
| Soubory ke stažení | `app/components/FileLinks.tsx` |
| Hypotézy v mechanismech | `HypothesisDiagram`, `HypothesisStory` |
| Interaktivní pomůcka | `InteractiveAid`, `AidLayout`, výpočet v `app/lib/aids`, pravidla v [MECHANISMS.md](../MECHANISMS.md#interaktivní-pomůcky) |
| Rovnice | `Equation` a `InlineMath` |
| Barvy a společný vzhled | `app/globals.css`, místní styly v CSS modulu u komponenty |
| Grafy, data a skripty článku | `public/media/<téma>/`, u projekcí `public/media/projekce/<slug>/`, u důsledků `public/media/dusledky/<id>/` |
| Titulek a popis pro vyhledávače | `app/lib/pageMetadata.ts` |

## Nový článek krok za krokem

1. Přečtěte společná pravidla [CONTENT.md](../CONTENT.md) a [STYLE.md](../STYLE.md) a standard sekce: [OBSERVATIONS.md](../OBSERVATIONS.md), [METHODS.md](../METHODS.md), [MECHANISMS.md](../MECHANISMS.md), [PROJECTIONS.md](../PROJECTIONS.md) nebo [CONSEQUENCES.md](../CONSEQUENCES.md).
2. Příkazem `pnpm article <výraz>` ověřte, že téma na webu ještě není. Jako konstrukční vzor si otevřete jeden hotový článek stejné sekce.
3. Zdroje vyhledejte přes `pnpm source`. Chybějící založte podle [SOURCES-AND-ARCHIVE.md](SOURCES-AND-ARCHIVE.md).
4. Přidejte položku katalogu, komponentu a připojení podle tabulky výše. Podrobnosti pro každou sekci má [CONTENT-WORKFLOW.md](CONTENT-WORKFLOW.md).
5. Doplňte 3 až 8 slov čtenářů do `app/data/searchSynonyms.ts` a odkaz na článek z textu jiného, souvisejícího článku.
6. Spusťte `pnpm generate` a `pnpm article <adresa>`. Příkaz vypíše, co ještě chybí.
7. Přidejte obsahový test `tests/<slug>.test.mjs` a spusťte `pnpm check`.
8. Prohlédněte stránku na počítači, na telefonu a v tmavém režimu ([DEVELOPMENT.md, oddíl 5](DEVELOPMENT.md#5-vizuální-kontrola)).
9. Změnu slučte do `main` a ověřte na živém webu ([DEVELOPMENT.md, oddíl 7](DEVELOPMENT.md#7-nasazení-na-github-pages)).

## Jiné běžné úkoly

| Úkol | Co stačí |
| --- | --- |
| Úprava textu článku | `pnpm article <adresa>` najde soubor. Změňte i datum poslední úpravy, potom `pnpm generate` a `pnpm check`. |
| Oprava nebo nový zdroj | `pnpm source <ID nebo slova>` ukáže řádek katalogu a články, které zdroj citují. |
| Nový milník | [CONTENT-WORKFLOW.md, oddíl 6](CONTENT-WORKFLOW.md#6-historický-milník) |
| Změna společné komponenty nebo vzhledu | oddíl [ARCHITECTURE.md](ARCHITECTURE.md) podle obsahu na začátku souboru. Ve stejném commitu upravte i jeho popis. |
| Zvláštnosti jednoho článku | jeho odstavec v [ARTICLE-NOTES.md](ARTICLE-NOTES.md) |

## Na čem se nejčastěji chybuje

- **Zveřejněné adresy, ID zdrojů a kotvy se nemění.** Vedou na ně odkazy odjinud.
- **Vnitřní odkaz je obyčejné `<a>` s lomítkem na konci**, i před kotvou: `/metody/dendrochronologie/#kalibrace`. Komponentu `Link` zakazuje lint.
- **Odvozené soubory se neupravují ručně.** Jsou to `searchHeadings.json`, `articleTextLinks.json`, `articleLengths.json`, `fileSizes.json`, `imageVariants.json`, `sourceArchive.ts` a složka `public/media-web/`.
- **Velké soubory se nečtou celé.** `articleSources.ts` má 1,5 MB, `tests/rendered-html.test.mjs` přes 8 000 řádků. Hledejte v nich.
- **Každý nadpis `h2` má `id`.** Bez něj chybí v obsahu článku.
- **Popisek dlaždice je i popisem stránky.** Nesmí se opakovat a má předepsanou délku (`tests/popisky.test.mjs`).
- **Metoda a pozorování na sebe odkazují oběma směry**, vždy na konkrétní oddíl.
- **Barva se zapisuje proměnnou z palety.** Pevná barva neprojde testem tmavého režimu, pokud není na světlém ostrově `light-island`.
- **Testy čtou sestavený web v `dist/client`.** Po změně nejdřív `pnpm build`, jinak test hodnotí starý stav.
- **Mezery před jednotkami se píšou obyčejné.** Pevné doplní sestavení.
