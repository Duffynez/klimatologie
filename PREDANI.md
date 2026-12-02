---
projekt: Klimatologie.eu
jazyk_webu: cs
repozitar: https://github.com/Duffynez/klimatologie
web: https://klimatologie.eu/
vetev: main
overeno_k: "2026-12-02"
revize_obsahu: 8ee3941104cb8e5b96ce696b36bfa3bba2f267c8
---

# Předání projektu Klimatologie.eu další AI

Klimatologie.eu je český vzdělávací web pro lidi bez odborné průpravy. Čtenář má pochopit, co vědci zjistili, jak k tomu z měření došli a jak si výsledek může sám prověřit. Poznávací sílu vědy ukazujeme na konkrétních případech. Co přístroj skutečně zachytil? Jak vzniklo číslo v grafu? Které nezávislé měření by odhalilo chybu? Jaký nový důkaz vedl k opravě vysvětlení? Tři závazné cíle a rozcestník pravidel jsou v [AGENTS.md](AGENTS.md).

## Jak začít v novém chatu

1. Zjisti, v jaké kopii pracuješ. Projekt má několik pracovních stromů Gitu na různých větvích. `git rev-parse --show-toplevel`, `git status --short --branch` a `git worktree list` ukážou kořen, místní změny a další kopie. Pro srovnání s GitHubem obnov `origin/main` pomocí `git fetch origin`.
2. Podle zadání vyber příslušný standard v [AGENTS.md](AGENTS.md). U konkrétního článku otevři položku v katalogu, soubor stránky a připojenou článkovou komponentu. Jejich rozdílné úlohy popisuje [architektura webu](docs/ARCHITECTURE.md).
3. Datum a revize v záhlaví platí pro tento přehled. Novější změny vypíše `git log --oneline REVIZE..origin/main`, kde za `REVIZE` dosaď hodnotu `revize_obsahu` ze záhlaví. Historii jednoho souboru v aktuální větvi ukáže `git log --follow -- cesta/k/souboru`.

## Co je v projektu

Počty odpovídají výše uvedené revizi. Plný článek je zde text připojený na veřejné stránce. U projekcí a důsledků jsou v přehledu také stručně zpracovaná témata.

| Část webu | Stav a důležité rozlišení | Kde začít |
| --- | --- | --- |
| Úvod | Heslo „Klima, které můžete zkoumat sami.“ Klikací kreslená krajina zpřístupňuje všech 17 pozorování v pěti oblastech. Každé má vlastní nákres měření, jednu až dvě vysvětlující věty, článek a zdroje. Pod krajinou jsou zásady projektu, rozcestník a knihovna. | [Stránka](app/page.tsx), [komponenta krajiny](app/components/ObservationLandscape.tsx), [data a popisky](app/data/landscape.ts), [kresby](public/media/krajina-pozorovani/) |
| Pozorování | 17 témat, všech 17 má plný článek. Vymezují měřenou veličinu, ukazují vznik výsledku a srovnávají měření. Odkazy vedou i na konkrétní oddíly metod. | [Katalog](app/data/evidence.ts), [připojení článků](app/pozorovani/%5Bslug%5D/page.tsx), [standard](OBSERVATIONS.md) |
| Metody | 45 metod v pěti skupinách, všech 45 má plný článek. Metoda vysvětluje princip, kalibraci či zpracování, omezení a skutečný příklad, který může čtenář zopakovat. U přístrojů využívá schéma i doloženou fotografii. | [Katalog](app/data/methods.ts), [připojení článků](app/metody/%5Bslug%5D/page.tsx), [standard](METHODS.md) |
| Mechanismy | 23 plných článků. Osm hlavních otázek přímo odpovídá výsledkům pozorování, dalších 15 rozvíjí vysvětlení. Dlaždice odkazují na související pozorování. Soupeřící hypotézy se porovnávají podle jejich předpovědí a testů. U spolupůsobících procesů se sleduje příčinná návaznost. | [Katalog a příznak `isMainQuestion`](app/data/mechanisms.ts), [připojení článků](app/mechanismy/%5Bslug%5D/page.tsx), [standard](MECHANISMS.md) |
| Projekce | 16 témat v šesti kategoriích s výběrem pro svět, regiony a Česko. Plný článek mají `globalni-otepleni` a `cetnost-mimoradne-horkych-dnu`. U čísla vždy záleží na scénáři či úrovni oteplení, období, území a referenci. | [Katalog](app/data/projections.ts), [stránka tématu](app/projekce/%5Bslug%5D/page.tsx), [společná pravidla obsahu](CONTENT.md) a [jazyka](STYLE.md) |
| Důsledky | 16 témat v sedmi skupinách a třech oblastech. Vlastní plný článek mají **Vedra a návštěvy pohotovostí**. Ostatní dlaždice otevírají detail přímo v rozcestníku. Ke klimatickému jevu je potřeba samostatný doklad o následku, třeba záznamy o návštěvách nemocnic. | [Katalog](app/data/consequences.ts), [rozcestník](app/dusledky/page.tsx), [stránka článku](app/dusledky/vedra-a-zdravi/page.tsx), [standard](CONSEQUENCES.md) |
| Historie | 65 milníků. Věda jich má 43, politika 12, společnost a kultura 10. Filtry kombinují oblast a důležitost. Dalších 24 starších kotev vede k pramenům vyřazených událostí a do počtu milníků nevstupuje. | [Události a starší kotvy](app/data/history.ts), [časová osa](app/components/HistoryTimeline.tsx), [standard](HISTORY.md) |
| Zdroje | 1 249 karet s jedinečným ID. Karta spojuje bibliografii s DOI, otevřeným plným textem, daty či oprávněnou archivní kopií podle typu záznamu. | [Sestavení katalogu](app/data/sources.ts), [zdroje článků](app/data/articleSources.ts), [pravidla](CONTENT.md), [archiv a audity](docs/SOURCES-AND-ARCHIVE.md) |

**Jedno téma napříč webem.** Odporový teploměr převádí odpor čidla na teplotu. Z řady denních teplot lze určit, kdy nastala vlna veder. Článek o mechanismu testuje, kolik ze zesílení veder vysvětlují změny proudění a jak se vedro změní, když nad vyschlou půdou zeslábne výpar. Projekce odhaduje, jak často teplota překročí určenou hranici při daném oteplení. K posouzení zdravotních důsledků potřebujeme ještě nemocniční údaje, například denní počty pacientů ošetřených s přehřátím. [Metoda](app/components/ResistanceThermometryArticle.tsx) · [Pozorování](app/components/HeatWavesArticle.tsx) · [Mechanismus](app/components/HeatWaveMechanismsArticle.tsx) · [Projekce](app/components/HotDayFrequencyProjectionArticle.tsx) · [Důsledek](app/components/HeatEmergencyVisitsArticle.tsx)

## Jak připravit a ověřit změnu

- **Text a důkazy.** Před psaním si urči otázku, veličinu, území a období. Číslo i jeho význam ověř v legálně otevřeném plném textu původní práce nebo ve veřejných datech. U změny uveď, vůči čemu se počítá. Vysvětli postup, podstatnou nejistotu a také to, zda srovnávané práce sdílejí data. Po věcné kontrole přečti text zvlášť kvůli srozumitelnosti. Pod nadpis článku patří datum poslední úpravy, včetně jazykové redakce. [Styl a redakční kontrola](STYLE.md) · [Práce s obsahem](CONTENT.md)
- **Soubor a adresa.** Web tvoří React a TypeScript se strukturou Next.js App Routeru. Sestavuje jej Vinext nad Vite. Texty jsou v `app/components/`, stránka příslušné sekce vybírá článek a zajišťuje jeho hlavičku. Nové téma vyžaduje kontrolu skutečného připojení, zpětných odkazů a případné nové adresy v ruční sitemapě. Zachovej zveřejněné slugy, kotvy a ID zdrojů. [Postup připojení](docs/CONTENT-WORKFLOW.md) · [Mapa odkazů mezi pozorováními a metodami](docs/OBSERVATION-METHOD-LINKS.md) · [Sitemap](public/sitemap.xml)
- **Citace a média.** V odstavci použij `SourceLink` s ID, na historické ose také `Citation`. Čtenář se přes `/zdroje#ID` dostane na kartu s odkazy k původní práci a dostupným datům. U datového grafu uchovej v `public/media/` vstupní data a postup výpočtu. U převzatých obrázků a fotografií dolož původ a oprávnění k použití. Příklad reprodukovatelného grafu obsahuje CSV, skript i výsledné SVG. [Komponenta citace](app/components/SourceLink.tsx) · [Příklad podkladů](public/media/projekce/cetnost-mimoradne-horkych-dnu/)
- **Archiv.** Otevřené studie odkazují k vydavateli nebo repozitáři. Google Drive slouží pro oprávněné archivní kopie, zejména u historických a institucionálních pramenů. Soubor `app/data/sourceArchive.ts` generuje `pnpm sync:drive-archive` z manifestů. Soubory v `audits/` zachycují stav auditu k jeho datu. [Postup práce se zdroji a archivem](docs/SOURCES-AND-ARCHIVE.md)
- **Vývoj a vydání.** Používá se Node.js od 22.13 a pnpm 10. Závislosti nainstaluje `pnpm install --frozen-lockfile`, vývojový server spustí `pnpm dev`. Při změně webu spusť `pnpm lint`, `pnpm audit:sources` a `pnpm test`. Poslední příkaz sestaví `dist/client` a ověří výsledné HTML. Zkontroluj také mobil, počítač a cíle důležitých odkazů. U samotné dokumentace ověř text, odkazy a diff. Push do `main` spouští GitHub Pages. Workflow provede sestavení a nasazení, obsahové testy běží lokálně. Po vydání porovnej SHA běhu a zkontroluj změněnou funkci na veřejné adrese. [Vývoj a nasazení](docs/DEVELOPMENT.md) · [Obsahové testy](tests/rendered-html.test.mjs) · [Workflow](.github/workflows/deploy-pages.yml)

## Kdy se co dělalo

Data v tabulce pocházejí z historie hlavní větve. Krátké identifikátory lze otevřít příkazem `git show`.

| Období | Co v projektu vzniklo nebo se změnilo | Commity |
| --- | --- | --- |
| 2025-12-28 až 2026-01-17 | V prosinci vznikla první HTML stránka a přibyla vlastní doména. V lednu už web používal Jekyll a Markdown, měl tematickou navigaci, historii a soubor citací. | `67d7c5e`, `10c5df9`, `33b64d3`, `3e62906`, `65c7236` |
| 2026-07-27 až 2026-08-05 | Přestavba na dnešní aplikaci a statické nasazení. Přibyly články s měřeními, katalogy metod a mechanismů, projekce a důsledky. Knihovna soustředila citace, přístup k otevřeným studiím a archivní odkazy. | `bb73550`, `ca4df1f`, `09d3cc9`, `c1205e3`, `321d5eb` |
| 2026-08-23 až 2026-10-31 | Revize otevřených zdrojů pozorování, technická dokumentace a standardy výkladu. Metodické články dostaly reprodukovatelné příklady a obousměrné vazby na konkrétní pozorování. | `186aee3`, `86bcec7`, `a814088`, `cd5945e`, `a685f31` |
| 2026-10-31 až 2026-11-21 | Mechanismy se přepracovaly kolem pozorování a testů hypotéz. Otázky se rozdělily na hlavní a další. Po dokončení všech článků se z rozcestníku odstranily tečky označující hotové texty. Historická osa dostala filtry a větev společnosti a kultury. Samostatná rubrika Osobnosti byla vyřazena. | `61eddb4`, `3489639`, `42750e8`, `34afe12`, `9130e72` |
| 2026-11-21 až 2026-11-30 | Projekce a důsledky dostaly tematické rozcestníky. Přibyl výběr projekcí podle území, standard projekcí a první dva plné projekční články. | `bba2e54`, `afd3394`, `d00f61a`, `dfc345a` |
| 2026-12-02 | Projekce doplnily původní studie a grafy. Na úvod přišla klikací krajina. Opravily se filtry historie a proběhly audity zdrojů metod, například izotopové paleotermometrie, radiometrického datování a měření ve vrtech. Důsledky získaly standard a plný článek o vedrech s českými, evropskými i světovými zdravotnickými daty. | `9285c8d`, `b290a7a`, `072fc4c`, `0fb8f72`, `854f2ea`, `d76a729`, `8ee3941` |

## Otevřená práce a aktualizace předání

- **Obsah.** Ve snímku zbývá 14 projekčních témat a 15 témat důsledků se stručným zpracováním. Při výběru dalšího článku vycházej z aktuálního zadání a z dostupných původních dat.
- **Technická výchozí situace.** `pnpm audit:sources` na uvedené revizi prošel. Samostatná kontrola `pnpm exec tsc --noEmit --incremental false` našla v hlavním `app/` tři předání nepodporované vlastnosti `label` komponentě `Equation` a duplicitní klíč v mapě `articleOpenAccessSources`. Pokud nálezy řešíš, srovnej je se svou revizí. Při uložení dalších pracovních kopií pod `work/` může typová kontrola zahrnout i jiné větve. Rozlišíš je podle cest ve výstupu. [Článek s rovnicemi](app/components/OceanAcidificationMechanismArticle.tsx) · [Mapa otevřených zdrojů](app/data/articleSources.ts)
- **Obnova dokumentu.** Porovnej hlavní větev s `revize_obsahu` v záhlaví. Počty témat dávají pole `evidenceTopics`, `measurementMethods`, `climateMechanisms` a `projections`. Porovnej je s články připojenými v příslušné stránce `[slug]/page.tsx`. U důsledků projdi témata ve skupinách `consequenceAreas` a ověř adresy z `articleHref`. U historie počítej `historyEvents`, u zdrojů výsledné pole `sources`. Změň dotčený řádek, datum a revizi. Do časové osy připiš změnu, která ovlivní práci další AI.

Při předávání rozpracovaného úkolu doplň do zprávy pro další chat tyto čtyři údaje.

```yaml
vetev_nebo_commit: …
dotcene_soubory: []
provedena_kontrola_a_vysledek: …
dalsi_krok: …
```
