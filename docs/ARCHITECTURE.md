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

Prvním prvkem každé stránky je odkaz „Přeskočit na obsah“ (`.skip-link`). Je vidět až při zaměření klávesnicí a vede na `<main id="obsah">`, který kořenové rozvržení vykresluje jednou pro celý web. Stránky proto vlastní `<main>` nepřidávají a `id="obsah"` jinde nepoužívají.

Přístupnost hlídají tato společná místa:

- Barvy `--coral`, `--source-book` a `--source-politics` v `app/globals.css` slouží i jako barva drobného textu. Vůči pozadí `--paper` i `--white` proto musí mít kontrast aspoň 4,5 : 1.
- Pravidlo `@media (prefers-reduced-motion: reduce)` v `app/globals.css` vypíná plynulé rolování a zkracuje animace a přechody. Skript, který roluje s `behavior: "smooth"`, musí stejné nastavení respektovat sám.
- Prvek s viditelným textem pojmenovává tento text. `aria-label` přidáváme jen tehdy, když viditelný text celý obsahuje. Čistě ozdobné znaky skrýváme pomocí `aria-hidden`.
- Posuvná oblast grafu nebo tabulky má `tabIndex={0}`, roli a název. Roli `region` dostane jen tehdy, když je její název na stránce jedinečný. Opakovaný obecný název patří k roli `group`. Oblastem, kterým článek tyto atributy nezapsal, je po načtení doplní `WideContent.tsx` (oddíl Široký obsah na telefonu).

Tyto zásady kontroluje `tests/accessibility.test.mjs`.

Hlavní navigace není odvozena automaticky ze složek. Je to ručně udržované pole `navigation` v `app/components/SiteHeader.tsx`. Přidání nové hlavní sekce proto vyžaduje změnu routy i navigace. Položka sekce, ve které čtenář je, má atribut `aria-current="page"` a tmavý text s podtržením. Platí to pro rozcestník i pro každou stránku pod ním, úvodní stránka označí Úvod. Stránky mimo sekce (`/zacnete-tady/`, `/hledat/`) a stránka 404 neoznačí nic. Adresu stránky zjišťuje `usePathname`, kterou Vinext 0.0.50 dovolí jen v klientské komponentě. `SiteHeader` je proto klientská komponenta. Při statickém exportu se předvykreslí, takže označení je už v HTML každé stránky. Stránku 404 hlavička pozná podle značky `data-not-found` z `app/not-found.tsx`, protože ji GitHub Pages zobrazí i na adrese uvnitř sekce. Označení hlídá `tests/directories.test.mjs`. Odkazy „Začněte tady“ na `/zacnete-tady/` a „Hledat“ na `/hledat/` stojí v hlavičce mimo seznam navigace, aby osm odkazů na telefonu dál tvořilo mřížku 4 × 2. Na počítači jsou na konci řádku za navigací, do šířky 900 px vpravo vedle názvu webu s dotykovou výškou 40 px (třídy `.site-start-link` a `.site-search-link` v `app/globals.css`). Odkaz Začněte tady má podobu orámovaného tlačítka a na své stránce nese `aria-current="page"`. Mezi 901 a 1 000 px se hlavička vejde na jeden řádek díky menším mezerám a z odkazu Hledat zůstane jen lupa, popisek dál čtou čtečky. Patička (`SiteFooter.tsx`) opakuje celé menu: Začněte tady, sedm sekcí ze seznamu `app/data/sections.ts` a Hledat, na telefonu ve třech sloupcích s dotykovou výškou 44 px. Hlídá to `tests/menu.test.mjs` a `tests/uvod.test.mjs`.

### Vnitřní adresy

Vnitřní adresa stránky končí lomítkem, i když za ní následuje kotva nebo dotaz: `/pozorovani/`, `/metody/dendrochronologie/#kalibrace`, `/zdroje/#ID`, `/hledat/?q=permafrost`. Web se exportuje s `trailingSlash: true` a každá stránka je složka se souborem `index.html`. Adresu bez lomítka GitHub Pages přesměruje kódem 301, což je krok navíc při každém kliknutí i pro vyhledávače. Lomítko nemají adresy souborů (`/media/…/graf.svg`, `/data/…/data.csv`, `/sitemap.xml`).

Adresy vznikají na těchto místech:

- citace skládají `/zdroje/#ID` v `SourceLink.tsx` a v citacích a seznamu zdrojů na ose v `app/historie/page.tsx`;
- dlaždice skládají `/sekce/slug/` v `TopicCatalog.tsx` a v rozcestnících sekcí. Vlastnost `basePath` je předpona bez koncového lomítka (`/metody`);
- hlavní menu má adresy v poli `navigation` v `SiteHeader.tsx`;
- katalogy v `app/data` nesou hotové adresy v polích `href` a `articleHref`;
- články mají doslovné adresy v atributech `href` a v konstantách na začátku souboru, například `const observation = "/pozorovani/gmst/";`. Kotva se ke konstantě připojuje bez dalšího lomítka: `` href={`${observation}#pinatubo`} ``.

Skript `scripts/fix-trailing-slashes.mjs` projde `app/**/*.{ts,tsx}`. S přepínačem `--check` vypíše adresy bez lomítka a skončí kódem 1, s přepínačem `--write` je opraví. Opravuje jen doslovné adresy v atributech `href`, v datových polích adres a v konstantách, které se používají výhradně jako `href`. Adresy, jejichž cestu skládá kód z proměnných, vypíše k ruční kontrole a nemění je. Výsledek nad sestaveným webem hlídá `tests/trailing-slash.test.mjs`.

### Široký obsah na telefonu

Obrázek, graf ani tabulka nesmí na telefonu skončit oříznuté bez možnosti posunu. Platí tři pravidla:

- **Obrázky, převzaté grafy a mapy se zmenší na šířku okna.** Stará se o to základní pravidlo `img { max-width: 100%; height: auto }` a třída `.article-figure__media`. Obrázku nedáváme pevnou šířku v pixelech ani `min-width` ve stylu prvku. Třídy `article-figure--scroll-mobile` a `article-figure--scroll-wide` a obal `.article-figure__scroll` zůstaly v článcích bez vlastního účinku, obal proto nemá `tabIndex`, roli ani název. Větu „Ťuknutím obrázek otevřete v plné velikosti.“ nahradila značka lupy u každého zvětšitelného obrázku.
- **Vysvětlující schémata se ukážou celá a čtou se v prohlížeči obrázků.** Schémata v Mechanismech mají v `ArticleFigure` vlastnost `schema`, která obrázku zapíše značku `data-schema` a poměr stran do proměnné `--image-ratio`. Stejně se chovají tři grafy v Pozorování v obalech `figureScroll` a `graphScroll`, jejichž obal nese značku `data-figure-scroll`. Společné pravidlo v bloku `obrazky` na konci `app/globals.css` dává šířku `min(100%, max(85vh × poměr stran, --schema-min-width))`. Schéma se tak na telefonu vejde na šířku sloupce. Na počítači se zmenšuje na výšku okna, ale nejvýš na 770 px šířky, aby nejmenší text měl aspoň 11 px. Článek s drobnějším písmem ve schématech nastaví `--schema-min-width` ve svém modulu (energetická bilance 880 px). Čitelné přiblížení s posunem nabízí prohlížeč obrázků. Atributy `tabIndex`, `role` a `aria-label`, které články takovému obalu zapsaly, `WideContent.tsx` po načtení odebere, protože obal se už neposouvá.
- **Tabulky jsou v posuvném obalu.** Do šířky 700 px určuje šířku sloupce délka jeho textu, nejvýš 10rem (`.method-data-output` v `app/globals.css`, `.studyTable` a `.tableScroll > .table` v `ProjectionFigure.module.css`). Text se tak neláme po jednom slově a krátké číselné tabulky se vejdou bez posunu. Názvy řádků zapisujeme jako `<th scope="row">` v prvním sloupci, při posunu pak zůstávají na místě.
- **Srovnávací tabulka Důsledků je na telefonu řada karet.** `ConsequenceTable.tsx` doplní buňkám `data-label` s názvem sloupce a všem částem tabulky role, aby ji čtečky poznaly i po změně zobrazení. Do šířky 700 px je každý řádek samostatná karta a tabulka se neposouvá do stran.
- **Text v buňkách je vlevo, vpravo jsou jen číselné sloupce.** Výchozí zarovnání v CSS je vlevo a platí i bez JavaScriptu. Klientská komponenta `app/components/TableAlign.tsx`, kterou vkládá `app/layout.tsx`, po načtení projde tabulky v `<main>`. Sloupci, jehož každá neprázdná buňka v těle tabulky je číslo s případnou jednotkou, rozsahem nebo nejistotou, doplní na buňky i záhlaví `data-align="right"`. Vpravo je zarovnají jen styly, které atribut znají (`.method-data-output` v `app/globals.css` a `.table` v `ProjectionFigure.module.css`). První sloupec s názvy řádků a tabulky se spojenými buňkami přes řádky zůstávají vlevo. Rozpoznání čísla je v `app/components/tableAlign.ts`, hlídá je `tests/styly.test.mjs`.

Posuvné obaly jsou zapsané ručně v jednotlivých článcích a mají různé třídy. Společné chování proto dodává klientská komponenta `app/components/WideContent.tsx`, kterou vkládá `app/layout.tsx`. Po načtení, při změně šířky okna a po donačtení obrázků projde `<main>` a každému prvku, který se opravdu posouvá do stran:

- nastaví `data-scroll-edge` na `start`, `middle` nebo `end`. Pravidla v `app/globals.css` podle něj maskou zeslabí okraj, za kterým obsah pokračuje. Na konci posunu náznak zmizí;
- doplní `tabindex="0"`, roli `group` a název z nadpisu tabulky, popisku nebo alternativního textu, pokud je článek nezapsal sám;
- nastaví proměnné `--scroll-window` (šířka okna obalu, na kterou se láme `<caption>`) a `--scroll-surface` (barva podkladu pro přilepený první sloupec).

Když se obal posouvat přestane, doplněné atributy zase odebere. Na počítači proto nepřibývají zbytečné zastávky klávesnice.

#### Zvětšení obrázku

Stejná komponenta označí atributem `data-zoomable` každý obrázek ve `<figure>`, který nese informaci a dá se zobrazit větší. Platí to pro vektorový obrázek vždy a pro rastrový, když je jeho soubor aspoň o desetinu širší než zobrazení v článku. Vynechává obrázek bez alternativního textu (ozdobný), obrázek v ovládacím prvku, v interaktivní pomůcce (`data-interactive-aid`) a v odkazu na jinou stránku. Další obrázek lze vyjmout atributem `data-no-zoom` na některém předkovi. Soubory článků se kvůli tomu nemění, komponenta zachytává kliknutí v `<main>`.

Za každý zvětšitelný obrázek komponenta vloží tlačítko se značkou lupy (`data-zoom-mark`, název „Zvětšit obrázek: …“ z alternativního textu) a posune ho do pravého dolního rohu obrázku. Dotyková plocha má 44 × 44 px. Značka je u obrázků stejná na telefonu i na počítači a nahrazuje dřívější větu pod obrázkem. U obrázku v odkazu není zastávkou klávesnice, z klávesnice ho otevírá odkaz.

Kliknutí na obrázek, na značku nebo na odkaz kolem obrázku otevře prohlížeč obrázků `app/components/ImageLightbox.tsx` (styly v `ImageLightbox.module.css`). Prohlížeč je překryvná vrstva s `role="dialog"`:

- ukáže obrázek v největší velikosti, která se vejde do okna, pod ním popisek z `<figcaption>` (bez něj alternativní text) a odkaz na původní soubor;
- přibližuje dvěma prsty, kolečkem, dvojím ťuknutím, tlačítky a klávesami + a −, posouvá tažením a šipkami. Přiblížení mění skutečné rozměry prvku `<img>`, vektorový obrázek proto zůstává ostrý. Při větším přiblížení rastru načte větší kopii a nakonec původní soubor z `data-full`;
- vysoké schéma, které by se celé vešlo jen menší než v článku, otevře rovnou přiblížené od horního okraje. Celek vrátí tlačítko „Celý obrázek“;
- zavírá se křížkem, klávesou Escape, ťuknutím mimo obrázek a tlačítkem Zpět. Otevření přidá do historie záznam s kotvou `#zvetseny-obrazek` a návrat z něj ohlásí událost `hashchange`. Událost `popstate` použít nejde, stránky článků ji pro změny v rámci téže stránky zastavují (`ArticleContents.tsx`);
- fokus začíná na křížku, klávesa Tab zůstává uvnitř a po zavření se fokus vrátí na značku nebo odkaz obrázku;
- obrázek je světlý ostrov (`light-island`), ostatní barvy bere z palety. Animaci otevření má jen při `prefers-reduced-motion: no-preference`.

Bez JavaScriptu zůstává odkaz kolem obrázku tam, kde ho článek má. Kliknutí s klávesou Ctrl, Cmd nebo Shift nechává komponenta odkazu.

Pravidla hlídají `tests/wide-content.test.mjs` a `tests/obrazky.test.mjs`.

### Odkazy bez přednačítání

Web nepoužívá komponentu `Link`. Všechny vnitřní odkazy jsou obyčejné značky `<a>` a web žádná data na pozadí nestahuje.

Důvod je v hostingu. GitHub Pages posílá soubory `.rsc` s hlavičkou `content-type: application/octet-stream`. Vinext 0.0.50 vyžaduje `text/x-component`, jinou odpověď zahodí a načte celou stránku znovu. `Link` by proto data cílové stránky stahoval zbytečně: při přednačítání to bylo na každé stránce 2 MB navíc (po kompresi asi 490 kB) a při kliknutí další soubor před běžným načtením stránky, u knihovny zdrojů 400 kB.

Import `next/link` zakazuje pravidlo `no-restricted-imports` v `eslint.config.mjs` a hlídá ho `tests/prefetch.test.mjs`. Pravidlo ESLintu `@next/next/no-html-link-for-pages` je proto vypnuté.

Od Vinextu 1.4.9 se data stránek ukládají jako `index.txt` vedle `index.html`. Zda by s nimi `Link` na GitHub Pages fungoval, jsme neověřovali, pravidlo proto platí dál.

Přenos se měří v prohlížeči nad hotovým sestavením: počítají se požadavky na `.rsc` a `index.txt` po načtení, odrolování stránky a kliknutí na odkaz. Očekávaný počet je nula.

## 3. Přehled adres

| Adresa | Zdroj stránky | Zdroj obsahu |
| --- | --- | --- |
| `/` | `app/page.tsx` | Pod nadpisem jedna až dvě věty o tom, co web je, a tlačítko Začněte tady. Následuje klikací krajina klimatických pozorování, pod ní rozcestník s dlaždicí Začněte tady a všemi sedmi sekcemi (seznam `siteSections` v `app/data/sections.ts`) a zásady projektu. |
| `/zacnete-tady/` | `app/zacnete-tady/page.tsx` | Čtenářské cesty přes hotové články z `app/data/readingPaths.ts`. Názvy a adresy kroků se berou z katalogů. |
| `/hledat/` | `app/hledat/page.tsx` | Hledání přes celý web. Index sestavuje `app/hledat/searchIndex.ts` z katalogů, ze slov čtenářů v `app/data/searchSynonyms.ts` a z nadpisů oddílů v `app/data/searchHeadings.json`. |
| `/pozorovani/` | `app/pozorovani/page.tsx` | `app/data/evidence.ts`. Dlaždice `QuestionTile` ve skupinách s nadpisem a počtem, skupiny určuje pole `category` katalogu. |
| `/pozorovani/[slug]/` | `app/pozorovani/[slug]/page.tsx` | Katalog `evidence.ts` a ručně připojené komponenty `*Article.tsx`. |
| `/metody/` | `app/metody/page.tsx` | `app/data/methods.ts`. |
| `/metody/[slug]/` | `app/metody/[slug]/page.tsx` | Katalog metod; hotové články se připojují ručně. |
| `/mechanismy/` | `app/mechanismy/page.tsx` | `app/data/mechanisms.ts`. |
| `/mechanismy/[slug]/` | `app/mechanismy/[slug]/page.tsx` | Plné články připojené podle slugu a obecné detailní stránky ostatních témat. |
| `/projekce/` | `app/projekce/page.tsx` | `app/data/projections.ts`. Kategorie a dlaždice vykresluje stejná komponenta `TopicCatalog` jako u metod. |
| `/projekce/uzemi/[scope]/` | `app/projekce/uzemi/[scope]/page.tsx` | Tři statické výběry podle území. Stejný rozcestník v `ProjectionDirectory` zachovává tematické skupiny. Štítek stránky má tvar „Projekce / Území“. Článek patří do výběru svého hlavního území (`area`) a do výběrů dalších území z pole `furtherAreas`. |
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

### Stránka „Začněte tady“

Stránka `/zacnete-tady/` nabízí novému čtenáři sedm cest přes hotové články. Každá cesta drží pořadí metoda, pozorování, mechanismus, projekce a důsledek. První, „Nejkratší cesta“, metody vynechává a začíná pozorováním, aby nový čtenář nezačínal nejtechničtějším textem. Ostatních šest začíná metodou záměrně a stránka to u nich uvádí. Data jsou v `app/data/readingPaths.ts`: cesta má kotvu `id`, název, úvodní větu a kroky. Krok obsahuje jen sekci, slug položky katalogu (u důsledků ID tématu) a jednu větu o obsahu článku. Název a adresu doplní funkce `resolveReadingStep` z katalogu. Když položka neexistuje nebo nemá hotový článek, funkce vyhodí chybu a sestavení se zastaví.

Pod krátkým úvodem má stránka přehled cest s kotvami. U každé cesty uvádí počet článků a přibližnou dobu čtení, u kroku jeho délku. Délky počítá skript `scripts/build-article-lengths.mjs` ze zdrojových souborů článků do verzovaného `app/data/articleLengths.json`: sčítá slova výkladu bez oddílu pramenů, bez bloků `<details>` a bez atributů značek, příběhy hypotéz v mechanismech počítá. Doba čtení vychází z 200 slov za minutu a zaokrouhluje ji funkce `readingTime`, do hodiny po pěti minutách, potom po půlhodinách.

Tatáž data používá blok „Kam dál“: funkce `readingPathPositions` vrátí pro článek všechny cesty, ve kterých je krokem, jeho pořadí a další krok.

Vzhled seznamu kroků je v modulu `app/zacnete-tady/page.module.css`. Kroky jsou obyčejné odkazy `<a>`, aby stránka nepřednačítala data desítek článků. Stránka není v seznamu sekcí hlavní navigace. Odkaz na ni je v hlavičce vedle odkazu Hledat, na úvodní stránce pod hlavním nadpisem a jako první dlaždice rozcestníku a v patičce. Obsah hlídá `tests/start-here.test.mjs`, délky a návaznost kroků v článcích `tests/cesty.test.mjs`.

### Hledání přes celý web

Stránka `/hledat/` hledá v prohlížeči, bez serveru. Index má jeden záznam pro každou položku katalogů pozorování, metod, mechanismů, projekcí a důsledků a pro každý milník historie, dnes 188 záznamů a asi 175 kB. Vzniká při sestavení ve třech krocích:

1. `app/hledat/searchIndex.ts` vezme z katalogů `app/data/*.ts` adresu, název a popis, který se ve výsledku zobrazí. Z dalších polí (kategorie, delší shrnutí, rozlišující důkazy, otázka a příklad důsledku, odstavce milníku) uloží jen slova, která v názvu a popisu ještě nejsou. Podle nich se hledá, ale nezobrazují se.
2. Nadpisy oddílů článků nejsou v katalozích, ale v komponentách `*Article.tsx`. Skript `scripts/build-search-index.mjs` je vytáhne ze zdrojových souborů do verzovaného `app/data/searchHeadings.json`. Článek k adrese přiřadí podle větví `slug === "…"` v routách `app/<sekce>/[slug]/page.tsx` a podle složek `app/dusledky/<id>/page.tsx`. Do indexu se dostanou nadpisy `h2` a ty nadpisy `h3`, které mají kotvu. Nadpisy opakované ve čtyřech a více článcích (Shrnutí, Nejistoty a ověření) se vynechají.
3. Slova čtenářů jsou v `app/data/searchSynonyms.ts`. Ke každému článku tam podle jeho adresy stojí 3 až 8 výrazů, pod kterými ho laik hledá a které článek v názvu ani popisu nemá: lidové názvy, synonyma, známé zkratky, anglický název jevu a u metod to, co se měří (hurikán, Golfský proud, skleníkový efekt, věčně zmrzlá půda). Výraz musí odpovídat tomu, o čem článek opravdu je. Do záznamu jdou jako vlastní pole `a`, nezobrazují se. Nový článek potřebuje vlastní záznam, jinak neprojde `tests/hledani.test.mjs`. Slova společná celé sekci (prognóza u projekcí, dopady u důsledků) jsou v témže souboru a hledají se s vahou dalších slov.

Po přidání článku nebo po změně nadpisu či kotvy oddílu je potřeba spustit `node scripts/build-search-index.mjs` a změněný JSON uložit do stejného commitu. Volba `--check` soubor jen ověří. Zastaralý soubor zachytí `tests/site-search.test.mjs`.

Stránka předá index klientské komponentě `app/components/SiteSearch.tsx` jako vlastnost, takže se stahuje jen na stránce hledání. Čisté funkce hledání jsou v `app/components/siteSearch.ts`, který nemá žádné importy, aby šel načíst v testech bez sestavení. Hledání nerozlišuje velikost písmen ani diakritiku a dolní a horní indexy převádí na číslice (CO₂ odpovídá CO2). Slovo dotazu se shodne se slovem textu, které jím začíná, nebo se slovem se stejným zkráceným tvarem (ledovec, ledovce i ledovců dají `ledovc`). Desetinné číslo je jedno slovo, takže lze hledat „1,5 °C“. Všechna slova dotazu musí být nalezena, spojovací slova (se, na, proč, jak) se vynechají, pokud v dotazu zůstane jiné slovo. U shody v nadpisu oddílu vede odkaz na jeho kotvu, milník historie na `/historie/#milnik-<id>`.

Výsledky tvoří jeden seznam řazený podle síly shody bez ohledu na sekci: název, slova čtenářů, popis, další slova, nadpis oddílu. Víceslovný dotaz nalezený pohromadě v názvu nebo ve slovech čtenářů má přednost. Název milníku historie se počítá níž než název a slova čtenářů článku. Při stejné síle rozhoduje pořadí sekcí a katalogu. Každý výsledek nese štítek sekce. Od šesti výsledků ve více sekcích stránka nabízí tlačítka, která seznam zúží na jednu sekci. Seskupení podle sekcí jsme opustili, protože nejlepší shodu z pozdější sekce posouvalo pod slabší shody ze sekcí dřívějších. Když dotaz tvoří název sekce, stojí nad výsledky odkaz na její rozcestník.

Když dotaz nic nenajde, zkusí `correctedSearchQuery` opravit překlep: jen slovo o šesti a více znacích, které web vůbec nezná, a jen na slovo lišící se jednou úpravou (záměna, prohození sousedních písmen, písmeno navíc nebo chybějící) a stejným prvním písmenem. Stránka pak napíše, pro který výraz výsledky ukazuje. Bez opravy stránka spočítá, kolik zdrojů dotazu odpovídá v knihovně, a odkáže na `/zdroje/?q=…`. Počítá `app/hledat/sourceCount.ts` stejnými funkcemi jako knihovna. Komponenta ho načítá dynamickým importem až při hledání bez výsledku, katalog zdrojů se tedy s každou návštěvou stránky nestahuje.

Dotaz je v adrese jako `?q=…`, vybraná sekce jako `&sekce=metody`. Komponenta adresu přepisuje přes `history.replaceState`, takže výsledek lze sdílet a po návratu z článku tlačítkem Zpět se obnoví. Výsledky se vykreslují až v prohlížeči, proto si stránka při odchodu uloží polohu rolování do `sessionStorage` a po návratu ji obnoví, až když jsou výsledky vykreslené. Kdo přijde bez dotazu, má kurzor rovnou v poli. Bez dotazu a u dotazu bez výsledku stránka nabízí sedm sekcí webu s názvem, otázkou a popisem z `app/data/sections.ts`. Tento seznam je už ve statickém HTML spolu s větou v `noscript`, že hledání vyžaduje JavaScript. Pod výsledky je odkaz do knihovny zdrojů s předvyplněným dotazem (`/zdroje/?q=…`), kde se hledají studie, autoři a DOI.

### Blok „Kam dál“ na konci článku

Každý článek pozorování, metod, mechanismů, projekcí a důsledků má blok „Kam dál“. V metodách, mechanismech, projekcích a důsledcích stojí za článkem před odkazem zpět na přehled sekce. V pozorováních stojí uvnitř článku mezi shrnutím a oddílem „Zdroje a data“, aby čtenář po dočtení závěru viděl další krok a nemusel přejít seznam zdrojů. Je-li článek krokem některé čtenářské cesty, stojí v bloku jako první řádek „Cesta Teplota vzduchu a horké dny, krok 4 ze 7. Další krok: …“ s odkazem na cestu na stránce `/zacnete-tady/` a na další krok. Další krok se bere přímo z `app/data/readingPaths.ts`, nezávisí tedy na odkazech v textu. Článek ve více cestách uvádí všechny, cesty se stejným dalším krokem sdílejí jeden odkaz. Poslední krok cesty vede zpět na přehled cest.

Pod tím blok nabízí navazující články ve skupinách podle sekcí. Štítek skupiny tvoří název sekce a její otázka z `app/data/sections.ts`, například „Pozorování: co se změnilo?“ nebo „Mechanismy: proč se to děje?“, takže se sekce jmenuje stejně jako v menu, na úvodu a v rozcestnících. Články stejné sekce tvoří poslední skupinu se štítkem „Související metody“ a obdobně. Zobrazí se jen skupiny, které pro článek existují, v každé nejvýš čtyři odkazy. Blok nepřináší žádné věcné tvrzení, jen názvy sekcí, cest a článků z katalogu, a odkazuje vždy na celý článek, ne na kotvu oddílu.

Vazby se nezapisují ručně v článcích. Modul `app/data/articleLinks.ts` skládá jeden obousměrný graf ze tří zdrojů:

1. Vazby z katalogů: pole `observation` a `mechanism` u projekcí (`projections.ts`) a u důsledků s článkem (`consequences.ts`) a pole `observations` u mechanismů (`mechanisms.ts`).
2. Redakční odkazy v textu článků. Skript `scripts/build-article-links.mjs` je vytáhne ze zdrojových souborů `*Article.tsx` do verzovaného `app/data/articleTextLinks.json`. Ke každému článku ukládá adresy článků, na které jeho text odkazuje, v pořadí prvního výskytu. Článek k adrese přiřadí stejně jako skript pro hledání.
3. Redakční doplňkové vazby v tabulce `editorialLinks` v `articleLinks.ts`. Jsou to ručně zadané dvojice článků, které spolu tematicky sousedí, ale jejich text na sebe neodkazuje. Každá dvojice má v tabulce důvod. Zapisují se jen věcně zjevná sousedství, běžnou cestou zůstává odkaz v textu.

Vazba zapsaná u jednoho článku se zobrazí u obou konců. Uzly grafu jsou jen hotové články: položky katalogů, u projekcí slugs z `projectionArticleSlugs` a u důsledků témata s `articleHref`. Odkaz na rozcestník po rozdělené položce se zahodí, původní ID důsledku se převede přes `legacyTopicIds`. Když má skupina víc než čtyři kandidáty, vybírá funkce `nextSteps` podle síly vazby: nejdřív vazba z katalogu, potom odkaz v textu oběma směry, potom pořadí, v jakém text článku na druhý článek odkazuje, a nakonec pořadí v katalogu. Samotná redakční doplňková vazba je nejslabší, takže v plné skupině žádný odkaz z textu nevytlačí.

Komponenta `app/components/NextSteps.tsx` s modulem `NextSteps.module.css` blok vykreslí. Dostane sekci a slug, u důsledků název složky článku. Je vložená před odkaz zpět ve větvích rout `app/<sekce>/[slug]/page.tsx` a ve stránkách `app/dusledky/<id>/page.tsx`. Routa pozorování ji místo toho předává komponentě článku v propu `beforeSources` a článek ho vykreslí těsně před `<h2 id="prameny">`. Selektory modulu začínají třídou `.block`, aby je uvnitř článku nepřebila pravidla `.article-prose`. Pro stránku, která není hotovým článkem (rozcestník po rozdělené položce, přesměrování), nevykreslí nic. Odkazy jsou obyčejné `<a>`. Dnes má blok všech 123 článků a 36 z nich je krokem některé cesty. Odkaz na předchozí a další článek v sekci blok nemá, protože katalogy řadí položky podle oblastí a kategorií, ne podle doporučeného pořadí čtení. To nabízí stránka „Začněte tady“.

Po přidání článku nebo po změně odkazů v textu je potřeba spustit `node scripts/build-article-links.mjs` a změněný JSON uložit do stejného commitu. Volba `--check` soubor jen ověří. Zastaralý soubor i obsah bloku hlídá `tests/next-steps.test.mjs`: každý článek má právě jeden blok aspoň s jednou skupinou, blok neodkazuje sám na sebe a všechny jeho odkazy vedou na existující články. Test `tests/chain-links.test.mjs` blok při počítání redakčních odkazů vynechává.

### Obsah článku

Každý článek pozorování, metod, mechanismů, projekcí a důsledků má obsah sestavený z nadpisů oddílů. Článek ho nepíše. Komponenta `ArticleFrame` v `app/components/ArticleContents.tsx` čte nadpisy z verzovaného `app/data/searchHeadings.json`, tedy ze stejného souboru jako hledání. Obsah vypisuje nadpisy `h2` a pod nimi odsazeně všechny nadpisy `h3` oddílu. Položky stojí v pořadí článku. Za oddíly článku následují oddíly, které přidává stránka: v Projekcích „Zdroje a data“ a jako poslední „Kam dál“, pokud článek blok navazujících článků má (`nextSteps` z `app/data/articleLinks.ts`). U pozorování stojí položka „Kam dál“ před položkou „Zdroje a data“, stejně jako blok na stránce. Položka oddílu s `id="shrnuti"` je tučně a odděluje ji linka, aby čtenář snadno našel krátkou verzi článku.

Podmínkou je `id` u každého nadpisu `h2` v článku. Kotva je krátká, bez diakritiky a v článku jedinečná. Zveřejněnou kotvu neměníme, vedou na ni odkazy. Po změně nadpisu nebo kotvy je potřeba spustit `node scripts/build-search-index.mjs`, jinak obsah neodpovídá článku.

Nadpis `h3` vlastní `id` mít nemusí. Nadpisu bez `id` odvodí kotvu funkce `headingAnchor` v `app/components/articleHeadingIds.ts` z kotvy oddílu a z textu nadpisu, například `postup-jak-elektronika-zmeri-odpor`. Předpona oddílu brání shodě s jiným `id` stránky, shodné názvy v jednom oddíle dostanou pořadové číslo. Odvozená kotva se změní, když se změní text nadpisu. Nadpisu, na který má vést trvalý odkaz odjinud, proto dáme vlastní `id` přímo v článku. Seznam odvozených kotev nese obal článku v atributu `data-heading-ids`. Nadpisům na stránce je přidělí až prohlížeč funkcí `assignHeadingIds` po oživení stránky, protože soubory článků se kvůli obsahu nemění. Adresu otevřenou přímo s odvozenou kotvou tatáž funkce dohledá a stránku na nadpis posune. Prohlížeči bez JavaScriptu CSS odkazy na odvozené kotvy nezobrazí. Cíl uvnitř zavřeného bloku `details` se před posunem otevře (`revealTarget`).

Komponentu připojují rozvržení, stránky článků se nemění:

- `app/pozorovani/[slug]/layout.tsx`, `app/metody/[slug]/layout.tsx`, `app/mechanismy/[slug]/layout.tsx` a `app/projekce/[slug]/layout.tsx` předají adresu složenou ze slugu. Rozvržení projekcí přidává oddíl „Zdroje a data“, který za článek vkládá stránka.
- každý článek důsledků má vlastní `app/dusledky/<id>/layout.tsx` s pevnou adresou.

Stránka, která má v indexu méně než dva nadpisy s kotvou, se vykreslí beze změny. Tak se chovají zachované rozcestníky na původních adresách.

`ArticleFrame` obalí stránku prvkem s třídou `page-shell` a s mřížkou z modulu `ArticleContents.module.css`. Vnitřní `.page-shell` ze stránky se rozpustí pomocí `display: contents`, takže blok obsahu stojí mezi hlavičkou článku a jeho textem, ačkoli je v HTML před nimi. Přímými potomky `.page-shell` ve stránce proto zůstávají `PageLead` a `<article className="article-layout">`. Obsah má tři podoby se stejnými položkami. Seznam všem vykresluje `ContentsList` v `ArticleContentsList.tsx`:

- sbalený blok `details` „Obsah článku“ pod hlavičkou článku. Zobrazuje se do šířky okna 1 180 px a v prohlížeči bez JavaScriptu.
- sloupec vpravo vedle textu od šířky 1 180 px, přilepený pod hlavičku webu, s odkazem „Nahoru“ na `#obsah`. Zapíná ho podmínka `@media (scripting: enabled)`. Klientská komponenta `ArticleContentsRail.tsx` v něm zvýrazní právě čtený oddíl nebo pododdíl pomocí `aria-current` a sloupec skryje, dokud vedle něj stojí obrázek nebo tabulka širší než sloupec textu. Od šířky 1 840 px se sloupec vejde vedle celé stránky a neskrývá se.
- plovoucí tlačítko „Obsah“ vpravo dole do šířky okna 1 180 px, tedy na telefonu, tabletu a v užším okně (`ArticleContentsSheet.tsx`). Objeví se, až sbalený blok odjede z okna. Otevře panel se seznamem, se zvýrazněným právě čteným oddílem a s položkou „Nahoru“. Panel je nativní modální `dialog`: zavírá ho křížek, klepnutí mimo panel i klávesa Escape a prohlížeč v něm drží fokus. Po výběru položky se panel zavře, stránka přejde na oddíl a fokus dostane cílový nadpis. Tlačítko má nejméně 44 × 44 px a respektuje bezpečné okraje displeje (`env(safe-area-inset-*)`). Pohyb panelu je jen uvnitř podmínky `prefers-reduced-motion: no-preference`. Zapíná ho stejná podmínka `scripting` jako sloupec.

Pododdíly každého oddílu jsou ve vnořeném prvku `details` se šipkou vpravo na řádku oddílu. Obsah s nejvýš 16 položkami je ukazuje rovnou (`openPartsLimit` v `ArticleContents.tsx`). Delší obsah je ukáže až po klepnutí na šipku, aby seznam na telefonu nebyl vyšší než zhruba jedna obrazovka. Sloupec a panel navíc samy rozbalí oddíl, který čtenář právě čte.

Rozvržení vkládá také krátký skript, který změnu kotvy na stránce článku nechá prohlížeči. Bez něj by router Vinextu po kliknutí na odkaz obsahu znovu stahoval data téže stránky. Stránky důsledků mají stejný skript v `LocalFragmentNavigation`.

Pravidla pro `.frame :is(h2, h3)[id]` v modulu nastavují odstup cíle kotvy: 106 px pod přilepenou hlavičkou webu, 16 px do šířky 620 px, kde hlavička přilepená není. Obsah hlídá `tests/article-contents.test.mjs`: každý článek má jeden sbalený obsah a jeden sloupec, každý odkaz vede na `id` téže stránky, každý nadpis `h2` článku má `id` a `id` se na stránce neopakují. Pododdíly, odvozené kotvy, položky Shrnutí a Kam dál, sbalení dlouhého obsahu a plovoucí tlačítko hlídá `tests/obsah.test.mjs`.

### Stránka 404

Neexistující adresu i volání `notFound()` vykreslí `app/not-found.tsx` ve společné hlavičce a patičce z `app/layout.tsx`. Stránka obsahuje odkaz na úvod, odkaz na hledání a dlaždice všech sedmi sekcí s názvem, otázkou a jednou větou. Styly má ve vlastním modulu `app/not-found.module.css`. Sekce bere ze společného seznamu `app/data/sections.ts`, stejně jako rozcestník na úvodní stránce, takže obě místa popisují sekci stejnými slovy. Při přidání nebo přejmenování sekce upravíme tento seznam spolu s menu v `SiteHeader`.

Vinext z této stránky při statickém exportu sám vytvoří `dist/client/404.html`. Samostatný krok po sestavení není potřeba. GitHub Pages tento soubor vrací se stavem 404 na každé neexistující adrese v libovolné hloubce, proto musí všechny odkazy i cesty ke stylům a skriptům začínat lomítkem.

Vinext 0.0.50 u `not-found.tsx` nečte export `metadata`. Hlavičku převezme z kořenového layoutu a sám doplní `<meta name="robots" content="noindex">`. Titulek záložky proto po načtení nastaví klientská komponenta `app/components/DocumentTitle.tsx`. Stránka 404 nemá vlastní adresu a do sitemapy nepatří. Výsledný soubor kontroluje `tests/not-found.test.mjs`.

## 4. Katalog není totéž co článek

To je nejdůležitější vlastnost současné architektury.

### Hlavička rozcestníků

Hlavička `PageLead` v článku obsahuje jen štítek sekce, nadpis a případně datum. Rozcestník sekce článek není a používá `DirectoryLead` ze stejného souboru: štítek je název sekce, nadpis její otázka a pod ním jedna věta o sekci, vše z `app/data/sections.ts`. Pod větou je řádek `section-order` s pořadím pěti sekcí a vyznačenou aktuální. Pod hlavičkou rozcestníku stojí řádek odkazů na skupiny s počty článků (`CatalogGroupNav` v `TopicCatalog.tsx`). Štítek článku ve tvaru „Sekce / Skupina“ komponenta sama vykreslí jako odkazy: název sekce vede na rozcestník a název skupiny na nadpis skupiny v rozcestníku. Stránky štítek dál předávají jako text. Adresy sekcí a kotvy skupin sestavuje `app/lib/sectionLinks.ts` z katalogů. Kotvu skupiny odvozuje z jejího názvu funkce `groupAnchor` v `app/lib/groupAnchor.ts`, kterou používá i rozcestník pro `id` nadpisu. U důsledků se bere `id` oblasti nebo skupiny z katalogu. Skupina, kterou rozcestník jako nadpis nemá, zůstává textem. Jiný štítek, například název sekce na rozcestníku, zůstává textem celý. Potomky komponenty (`children`) používají jen přehledové stránky pro větu o sekci, článek je nepředává. Redakční pravidlo pro článek stanovuje [STYLE.md, oddíl 7](../STYLE.md#7-členění-příklady-obrazy-a-podrobnosti). Projekce bez vlastního článku zobrazují katalogový popis `description` jako běžný odstavec pod hlavičkou. Výběr projekcí podle území je samostatný řádek pod hlavičkou s popiskem „Území:“ a počtem článků u každé volby.

### Pozorování

`app/data/evidence.ts` určuje:

- slug;
- název;
- krátké shrnutí;
- stav položky.

Skupinu pozorování určuje pole `category` v `evidence.ts` (Atmosféra, Oceán a hladina moře, Sníh a led, Živá příroda, Extrémy). Katalog z něj skládá `evidenceGroups` v pořadí prvního výskytu. Stejné dělení používá rozcestník `/pozorovani/`, štítek nad nadpisem článku i hledání. Krajina na úvodní stránce má vlastní dělení podle míst v kresbě (`app/data/landscape.ts`). Název skupiny je nadpisem oddílu rozcestníku, dlaždice ho neopakuje. Stejné téma má ve všech sekcích stejný název skupiny: Sníh a led (v Projekcích Sníh, led a zmrzlá půda), Oceán a hladina moře, Živá příroda, Extrémy.

Záznam vytvoří dlaždici a statickou adresu, ale plný článek vznikne teprve tehdy, když:

1. existuje komponenta, například `GmstArticle.tsx`;
2. je importována v `app/pozorovani/[slug]/page.tsx`;
3. route obsahuje větev pro její slug, úvod, datum a samotnou komponentu.

Všech současných sedmnáct pozorování má vlastní komponentu. Obecná náhradní stránka na konci routy zůstává jako pojistka pro budoucí katalogovou položku bez plného článku.

### Metody

`app/data/methods.ts` obsahuje 45 témat v pěti skupinách: přímá měření, laboratorní analýza, dálkový průzkum, přírodní archivy a zpracování dat a vyhodnocování výsledků. Katalog vytváří všechny jejich adresy. Plné články mají témata Odporová termometrie a termistory, Hygrometrie, Radiosondáž, Měření tlaku a hydrostatické výšky, Konduktometrie, Srážkoměry a disdrometry, Pobřežní měření hladiny a výšková reference, Měření výšky, hustoty a vodní hodnoty sněhu, Terénní měření bilance ledovců, Měření hloubky sezónního rozmrzání, Standardizované fenologické pozorování, Plynová chromatografie, Absorpční spektroskopie plynů, Hmotnostní a izotopová spektrometrie, Spektrofotometrie roztoků, Potenciometrie, Titrace, Coulometrie, Optické a multispektrální snímkování, Fotogrammetrie a porovnávání výškových modelů, Měření radiačních toků, Pasivní infračervená radiometrie, Pasivní mikrovlnná radiometrie, Radarové měření srážek a struktury sněhu a ledu, Lidarové měření atmosféry a vegetace, Radarová a laserová altimetrie, Radarová interferometrie a sledování pohybu povrchu, Družicová gravimetrie, Rádiové zákryty GNSS, Pozemní měření vodní páry pomocí GNSS, Ledová jádra a analýza uzavřeného vzduchu, Sedimentární jádra a stratigrafie, Dendrochronologie, Korálová sclerochronologie, Krápníky a jeskynní sedimenty, Pylová analýza a mikrofosilie, Izotopová paleotermometrie, Chemické a biologické paleoteploměry, Radiometrické a expoziční datování, Rekonstrukce teploty z vrtů, Kontrola kvality a homogenizace, Prostorové zpracování a plošné průměry, Analýza časových změn a extrémů, Vyčíslení a přenos nejistoty a Asimilace dat a reanalýzy. Všech 45 katalogových témat má plný článek. Připojení případného dalšího tématu vyžaduje stejnou ruční vazbu jako u pozorování.

Titrace a coulometrie mají samostatné položky `/metody/titrace/` a `/metody/coulometrie/`. Původní adresa `/metody/titrace-a-coulometrie/` zůstává ve statickém exportu jako krátký ukazatel na oba postupy (věta, že téma je rozdělené, a dvě dlaždice), ale nezapočítává se mezi položky katalogu. Stránka má `noindex` a kanonickou adresu `/metody/`, proto není v sitemapě. Ostatní zavedené slugs zůstávají zachované i při zpřesnění názvu. Sitemap obsahuje všechny adresy článků o metodách.

### Mechanismy

Úvodní diagram hotových mechanismů sjednocuje `HypothesisDiagram.tsx` a jeho CSS modul. Společná komponenta obsahuje návod, sémantický seznam hypotéz a čtyři kroky každé větve. Hodnocení stojí v HTML hned za názvem, tři zbývající kroky jsou v prvku `details`. Od šířky 821 px a v tisku ho CSS drží otevřený (`::details-content`) a hodnocení řadí na konec řádku, na užší obrazovce se rozbaluje klepnutím. Prohlížeč bez podpory `::details-content` ukáže rozbalovací podobu i na široké obrazovce. Článková komponenta `EnergyHypothesisDiagram.tsx` dodává konkrétní obsah, podmínky a kotvy pro energetickou bilanci. Diagram funguje bez klientského JavaScriptu, rozložení přizpůsobuje CSS. Samotné příběhy obaluje klientská komponenta `HypothesisStory.tsx` s vlastním CSS modulem. Používá nativní `details` se zachovanými kotvami nadpisů, výchozí HTML obsahuje celé otevřené příběhy. JavaScript doplňuje sbalení z konce příběhu s návratem k nadpisu a otevření cílového příběhu při navigaci na jeho nadpis nebo vnitřní kotvu.

`app/data/mechanisms.ts` obsahuje 23 témat s pěti tematickými kategoriemi. Všech 23 témat má plné články s komponentami `EarthEnergyBalanceArticle.tsx`, `GreenhouseRadiationArticle.tsx`, `CarbonDioxideOriginArticle.tsx`, `SolarVariabilityArticle.tsx`, `VolcanicAerosolsArticle.tsx`, `HeatWaveMechanismsArticle.tsx`, `PhenologyMechanismsArticle.tsx`, `AnthropogenicAerosolsArticle.tsx`, `OzoneStratosphereArticle.tsx`, `PermafrostMechanismsArticle.tsx`, `OceanHeatTransportArticle.tsx`, `IceSheetMechanismsArticle.tsx`, `WaterVapourFeedbackArticle.tsx`, `GlacierMechanismsArticle.tsx`, `SnowCoverMechanismsArticle.tsx`, `SeaIceMechanismsArticle.tsx`, `AlbedoFeedbackArticle.tsx`, `CloudFeedbackArticle.tsx`, `OceanAcidificationMechanismArticle.tsx`, `SeaLevelBudgetArticle.tsx`, `PrecipitationMechanismsArticle.tsx`, `InternalVariabilityArticle.tsx` a `ThermalExpansionArticle.tsx`, připojenými v `app/mechanismy/[slug]/page.tsx`. Další plné články vyžadují stejnou ruční vazbu komponenty a routy jako u metod.

Článek o bilanci horských ledovců zachovává adresu `/mechanismy/hmotnostni-bilance-horskych-ledovcu/`. Dvě hypotézy spojují čtyři testy se sezonní bilancí, energetickými měřeními a historií čel. Je obousměrně propojený s doplněným pozorováním horských ledovců a metodou terénní bilance. Schémata, jejich generátor, přepis tabulky Sarennes a početní příklady jsou v `public/media/horske-ledovce-mechanismy/`.


Článek o antarktickém jarním ochlazení zachovává adresu `/mechanismy/zmeny-ozonu-ve-stratosfere/`. Porovnává příspěvek růstu CO₂ s úbytkem ozonu, obsahuje dvě AI ilustrace a veřejný přepis antarktické části tabulky Ivy a kol. (2016). Je obousměrně propojený s doplněným antarktickým oddílem pozorování teploty stratosféry, radiosondáží a absorpční spektroskopií.

Článek o aerosolech zachovává adresu `/mechanismy/prumyslove-aerosoly-a-oblaka/`. Dvě hypotézy o lodních stopách doplňují AI ilustrace. Je obousměrně propojený s novým pozorováním `/pozorovani/stopy-v-oblacich/`, metodou optického snímkování a měřením radiačních toků. Pozorování v `CloudTracksArticle.tsx` obsahuje původní snímek NASA a reprodukovatelný graf přepsaných výsledků tabulky S1 studie Diamond (2023), uložený s podklady v `public/media/stopy-v-oblacich/`.

Článek o vlnách veder zachovává adresu `/mechanismy/mechanismy-vln-veder/`. Má dvě hypotézy a rozlišuje vznik jedné události od dlouhodobé změny její pravděpodobnosti a teploty. Je obousměrně propojený s pozorováním vln veder a mechanismem působení skleníkových plynů. Výšková pozorování mají obousměrný odkaz na radiosondáž. Vlastní kvalitativní SVG vytváří `scripts/generate-heatwave-schematics.mjs`, jejich zdroje, číselné podklady a výslovně vymyšlený početní příklad jsou v `public/media/mechanismy-vln-veder/`.

Rozcestník `/mechanismy/` člení témata do skupin podle pole `category`, stejně jako ostatní sekce. Pořadí skupin určuje `mechanismCategories` v katalogu. Hlavní otázky označuje `isMainQuestion` v katalogu. Označení patří plnému článku, jehož otázka přímo vystihuje výsledek navázaného pozorování. Hlavní otázky stojí ve skupině první a dlaždice je označuje štítkem „Hlavní otázka“. Dlaždice uvádí otázku a stručný popis `cardSummary`. Volitelné pole `observations` přidává pod nadpisek „Vysvětluje pozorování“ odkazy na související pozorování nebo jejich konkrétní oddíly. Delší `summary` a rozlišující důkazy používají detailní stránky.

Článek „Proč v klimatickém systému přibývá energie“ je obousměrně propojený s pozorováním globální teploty, teploty stratosféry, koncentrace CO₂, obsahu tepla v oceánu a metodou měření radiačních toků. Zachovává adresu `/mechanismy/energeticka-bilance-zeme/`. Článek „Proč další CO₂ mění tepelné záření Země“ zachovává adresu `/mechanismy/radiacni-pusobeni-sklenikovych-plynu/`. Je obousměrně propojený s prvním mechanismem, pozorováním CO₂ a metodami absorpční spektroskopie a měření radiačních toků. Jeho dvě hypotézy používají společný `HypothesisDiagram`. Vlastní CSS modul upravuje jen ilustrační tabulku pohlcování. Článek „Proč v atmosféře přibývá CO₂?“ je propojený s pozorováním CO₂, acidifikací oceánu a hmotnostní a izotopovou spektrometrií. Obsahuje tři příběhy, tři vlastní ilustrační grafiky a veřejné číselné podklady. Zpětné odkazy v pozorováních jsou oddělené jako navazující vysvětlení.

Článek o mořském ledu zachovává adresu `/mechanismy/vznik-tani-a-pohyb-morskeho-ledu/`. Dvě hypotézy a čtyři testy rozlišují plošný a objemový vývoz, místní tání a dlouhodobé příčiny změn. Je obousměrně propojený s pozorováním arktického ledu a mikrovlnnou radiometrií. Schémata, původní export tabulky sedmi bójí a reprodukční výpočet jsou v `public/media/morsky-led-mechanismy/`.

Sníh na souši a mořský led mají samostatná témata. Původní adresa `/mechanismy/energeticka-bilance-snehu-a-morskeho-ledu/` zůstává jako krátký ukazatel na obě nástupnické stránky ve stejné podobě jako u titrace a do počtu 23 témat se nezapočítává. Má `noindex` a kanonickou adresu `/mechanismy/`. Zpětné vazby oblaků a odrazivosti sněhu a ledu mají vlastní položky. Rozsah ostatních témat a jejich rozlišujících důkazů určuje katalog. Přejmenované položky o vlhkosti, aerosolech z lidské činnosti a hustotě mořské vody si zachovávají původní slugs. Sitemap obsahuje všech 23 témat, zachovanou starou adresu ne.

### Projekce a důsledky

Dlaždice projekce vede na vlastní stránku tématu. Její HTML `id` odpovídá slugu, takže původní odkazy na `/projekce/#slug` vedou přímo k příslušné dlaždici. Rozcestník důsledků používá stejnou dlaždici `QuestionTile` a stejnou mřížku jako rozcestník mechanismů. Oblasti tvoří oddíly s počtem témat, název skupiny je štítkem dlaždice a kotvu skupiny nese štítek její první dlaždice. Rozcestník důsledků nemá skryté karty témat. Starší adresa `/dusledky/#id` dopadne na dlaždici tématu, protože kotvu `id` nese odkaz uvnitř dlaždice. Odkaz zpět z článku míří na dlaždici s kotvou `#tema-id`. Krátký skript se načte před spuštěním Vinextu a při změně kotvy ponechá navigaci prohlížeči. Tím zabrání opakovanému načítání téže stránky na GitHub Pages.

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

Vlastní obsah článek nepíše. Každý jeho nadpis `h2` má `id` a obsah z nadpisů sestaví společná komponenta, viz [Obsah článku](#obsah-článku).

Články nejsou Markdown. Text, struktura i citace jsou JSX. Výhodou je přesná kontrola rozvržení a komponent; nevýhodou je nutnost při editaci zachovat validní TSX.

Rovnice zapisujeme v TeXu přes `Equation` a `InlineMath` ze souboru `app/components/Equation.tsx`. KaTeX při sestavení vytvoří vizuální sazbu i sémantický MathML. Prohlížeč dostane hotové HTML, styly a lokálně přibalená písma. Samostatné rovnice jsou vystředěné bez rámečku a pozadí. Pole v atributu `tex` odděluje části dlouhé rovnice, mezi nimiž se může na menší obrazovce zalomit řádek. Čísla, zlomky ani jednotlivé členy se uvnitř části nelámou.

## 6. Datové katalogy

| Soubor | Co je jeho zdrojem pravdy |
| --- | --- |
| `evidence.ts` | Seznam pozorování, jejich veřejné slugs a skupiny (`category`). |
| `methods.ts` | Seznam metod, jejich kategorií a slugs. |
| `mechanisms.ts` | Seznam mechanismů, kategorií a rozlišujících důkazů. |
| `history.ts` | Výběr milníků a jejich stručné vysvětlení. Bibliografii neduplikuje, odkazuje na ID zdroje. |
| `projections.ts` | Seznam projekcí, jejich území, navázané pozorování a mechanismus, zdroje a seznam slugs s hotovým článkem. |
| `consequences.ts` | Oblasti, skupiny a témata důsledků, navázané pozorování a mechanismus a adresa článku. |
| `articleLinks.ts` | Graf vazeb mezi články pro blok „Kam dál“. Skládá je z katalogů a z `articleTextLinks.json`, sám obsahuje jen malou tabulku redakčních doplňkových vazeb `editorialLinks`. |
| `articleTextLinks.json` | Generovaný seznam redakčních odkazů z textu článků na jiné články. |
| `articleLengths.json` | Generované délky výkladu článků ve slovech pro doby čtení na stránce `/zacnete-tady/`. |
| `sources.ts` | Typ `Source`, základní zdroje, spojení katalogů a funkce pro odkazy. |
| `articleSources.ts` | Většina zdrojů odborných článků a jejich stav otevřeného přístupu. |
| `sourceArchive.ts` | Generované mapování z ID zdroje na soubor na Google Drivu. |

Slugs a ID jsou veřejná rozhraní. Změna slugu rozbije adresu a sitemapu. Změna ID zdroje rozbije citace, kotvy `/zdroje/#ID`, historické milníky a případné archivní mapování.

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

`SourceLink` vyhledává záznam přes `sourceById`. Pokud ID neexistuje, vykreslí viditelné upozornění o chybějícím zdroji. Testy mají takovou chybu zachytit ještě před nasazením.

`SourceCard` odvozuje tlačítka z polí záznamu. Podobu karty sjednocuje `app/components/sourcePresentation.ts`, katalog se kvůli ní nemění:

- `externalUrl` vede na DOI nebo původní zdroj;
- `openAccessUrl` vede na veřejný plný text nebo veřejná data; odkaz pouze na metadata musí mít přesný popisek přes `openAccessLinkLabel` podle `docs/SOURCES-AND-ARCHIVE.md`;
- `driveFileId` přidá otevření a stažení archivní kopie;
- `archiveRelation` rozliší kopii samotného zdroje od souvisejícího materiálu;
- `category` určuje barevnou kategorii, nikoliv odbornou důležitost.

Tlačítka mají několik stálých popisků ve stálém pořadí (Číst plný text, Otevřít data, Otevřít obrázek, Otevřít zdroj, Záznam u vydavatele (DOI), Stránka zdroje, Archivní kopie, Stáhnout kopii). Vlastní popisek z katalogu se ukáže menším písmem pod tlačítkem a celý v atributu `title`. Štítek typu na kartě i filtr Typ zdroje používají krátký číselník odvozený z volného pole `type` (`sourceKind`), volný text typu zůstává na kartě pod autorem. Rok „přístup 2026“ karta ukáže jako „bez data, otevřeno 2026“.

Podrobný popis je v `docs/SOURCES-AND-ARCHIVE.md`.

## 8. Historická osa

`app/data/history.ts` drží údaje o události: stabilní `id`, `year`, význam data `dateMeaning`, český `title`, hlavní oblast `category`, povinnou důležitost `importance` 1–3, odstavce s citacemi a související místní odkazy. `historyBranches` pojmenovává nadřazené větve Věda, Politika a Společnost a kultura. Identifikátor `culture` zůstává zachovaný. `historyCategories` určuje názvy a vysvětlení oblastí a jejich nadřazenou větev v poli `branch`. Pozorování, Metody a Mechanismy patří pod Vědu a odkazují na odpovídající katalog webu. Větev milníku se odvozuje od oblasti, neukládá se u něj podruhé. Rok události se neodvozuje od roku vydání pramene. ID zůstává stejné i při opravě data.

Bibliografie se nadále načítá výhradně z centrálního katalogu. Každý odstavec má `references` s `sourceId` a případným `locator` pro stranu, oddíl či obrázek. Volitelné `sourceNotes` uchovávají technické poznámky k vydání nebo datům uvnitř rozbalovacích pramenů. Volitelné `image` připojí obrázek s rozměry, alternativním textem, vysvětlujícím popiskem, kreditem a ID zdroje. Jedna událost může mít dobový i navazující zdroj.

Serverová stránka `app/historie/page.tsx` kontroluje identitu, chronologii, klasifikaci, důležitost a existenci pramenů. Chybná položka zastaví sestavení, nevynechá se potichu. Vykreslí obsah karet a předá jej klientské komponentě `HistoryTimeline.tsx` jako React obsah. Celý zdrojový katalog ani textová data se neimportují do klientské komponenty.

`historyImportances` pojmenovává stupně Zásadní (1), Důležitý (2) a Doplňující (3). Server předává klientovi názvy a hodnoty filtrů, klasifikaci a důležitost milníků a vykreslené karty. `historyFilters.ts` obsahuje společné pravidlo pro průnik vybraných důležitostí, větve a oblasti, přepínání jednotlivých stupňů a rozpoznání odkazu na milník. `historySelectionForLocation` určí výběr z adresy: odkaz na milník zruší omezení jen tehdy, když by výběr z parametrů nebo výchozí výběr cíl skryl, a vrátí příznak `revealed`. Jsou tu také zastávky skoku po desetiletích (`historyDecadeStops`) a věta o počtu zobrazených a skrytých milníků (`historySelectionSentence`). Pole `importances` ve stavu filtrů obsahuje libovolnou podmnožinu stupňů 1, 2 a 3. Prázdné pole znamená žádné výsledky.

`HistoryTimeline` nabízí tři nezávislá nativní zaškrtávací políčka důležitosti. Jejich počty označují jednotlivé stupně v aktivní větvi a oblasti. Vybrat všechny stupně mění pouze důležitosti a ostatní filtry zachová. Po hydrataci bez odkazu na milník nebo uložených filtrů začíná stupněm 1. Výběr ukládá do parametrů URL `vetev`, `oblast` a `dulezitost`, takže přežije návrat ze zdroje a lze jej sdílet. Prázdné `dulezitost=` znamená žádný vybraný stupeň. `useSyncExternalStore` sleduje adresu včetně navigace Zpět/Vpřed. Změny filtrů přes `replaceState` zachovávají stav routeru a odstraňují starou kotvu milníku, aby nepřepsala nový výběr. Dokud odkaz odhaluje celou osu, klepnutí na vnitřní kotvu nejprve uloží úplný výběr do adresy, aby skok po ose výběr nezúžil. Cílová karta při příznaku `revealed` vysvětlí jednou větou, proč je vidět celá osa, a zvýrazní se přes CSS `:target`. Statické HTML obsahuje všechny milníky se všemi políčky zaškrtnutými. Serverový snímek zajišťuje shodnou hydrataci a úplné čtení bez JavaScriptu.

Filtr větve nabízí Všechny, Vědu, Politiku a Společnost a kulturu. Po volbě Vědy zpřístupní podfiltr Pozorování, Metody a Mechanismy. Přepnutí větve zruší oblast, zachová důležitost. Počty u voleb respektují ostatní filtry. Tlačítko Zobrazit celou osu obnoví všechny větve a důležitosti. Přímý odkaz `milnik-ID` při načtení i při změně kotvy zruší všechna omezení a posune stránku k cíli. Komponenta uchovává celé karty v DOM a mění jejich viditelnost a odkazy na neprázdná období. Prázdné větve se nenabízejí. Každá událost patří do jedné oblasti, vazby na další části webu vyjadřují související odkazy.

`historyLegacyLinks` zachovává ID, názvy a odkazy na prameny vyřazených událostí. Samostatná oznámení mimo osu se zobrazí pomocí CSS `:target` pouze při návštěvě původní kotvy, i bez JavaScriptu. Nejsou milníky a nevstupují do filtrování ani počtů.

Na mobilu je ovládání filtrů po hydrataci sbalené. Tlačítko s `aria-expanded` a `aria-controls` stále uvádí aktuální výběr, věta s počtem zobrazených a skrytých milníků a tlačítko Zobrazit celou osu zůstávají viditelné. Rozbalený panel má u dolního okraje obrazovky přilepené tlačítko „Zobrazit N milníků“, které panel zavře a odroluje k prvnímu milníku. Pod filtry je přilepený proužek `jumpNav` s odkazem Nahoru a skokem po desetiletích. První desetiletí období vede na kotvu období, ostatní na kotvu `desetileti-<rok>` u prvního zobrazeného milníku desetiletí. Výšku přilepené hlavičky webu komponenta měří a předává stylům jako `--history-sticky-top`. Karty na serveru skládá `app/historie/page.tsx`: rok je odkaz na `#milnik-<id>`, citace mají stejnou podobu jako v článcích (kulaté závorky, třída `article-reference`, upřesnění místa uvnitř závorky) a odkazy na navazující články tvoří blok Kam dál. Na počítači i bez JavaScriptu jsou ovládací prvky rozbalené. Interakce mají popisky, stav zaškrtnutí nebo stisknutí, oznámení počtu a prázdný stav. Oblasti jsou rozlišeny barvou, důležitost číslem a slovním označením. Rozvržení a mobilní úpravy jsou v `HistoryTimeline.module.css`. Obsahový standard je [HISTORY.md](../HISTORY.md).

## 9. Interaktivní části

Úvodní `ObservationLandscape.tsx` propojuje místa v krajině s nákresy jednotlivých měření. Soubor `app/data/landscape.ts` přiřazuje pozorováním z katalogu jejich polohu, výsledek s obdobím, popisky nákresu a ID zdrojů. Obě vektorové kresby jsou v `public/media/krajina-pozorovani/`. Stránka vykreslí výchozí pozorování ledovců už do statického HTML. Po výběru dalšího tématu si prohlížeč pro danou kartu pamatuje poslední pozorování v každé oblasti. Karta, značka i nabídka pozorování jen vybírají a stránku neposouvají. Pokyn k tomu stojí nad kresbou. Vybraná karta v sobě na počítači ukáže odkaz „Otevřít článek →“. Pod kresbou se u vybraného výsledku zobrazí odkaz „Článek: název →“ a odkaz „Ukázat nákres měření ↓“ na detail (`#detail-pozorovani`). Odkazy na článek vedou na jeho začátek a nesou název článku z katalogu `evidence.ts`, protože krajina používá kratší jména. Na oddíl s výsledky (`articleSection`, výchozí `#pozorovani`) vede jen druhý odkaz „Přejít na výsledky měření“ v detailu. Každá skupina má jediný název (`title`) pro kartu v kresbě, tlačítko pod kresbou i nabídku. Do šířky krajiny 600 px se rozbalovací nabídka nad kresbou nezobrazuje, protože tlačítka pod kresbou dělají totéž, a značky, tlačítka i odkazy mají dotykovou plochu aspoň 40 px. Změnu výběru oznamuje čtečkám skrytá oblast `role="status"`.

Většina webu je serverově vyrenderovaný statický obsah. Hlavní klientskou komponentou je `SourceLibrary.tsx`, označená `"use client"`. V prohlížeči udržuje:

- textové hledání bez rozlišení diakritiky, po slovech a se zkracováním českých koncovek (`sourceSearch.ts`);
- filtr typu zdroje;
- filtr období;
- řazení podle roku;
- počet nalezených záznamů.

Filtrování nemění databázi a nic neodesílá na server. Hledaný výraz a filtry zapisuje do adresy (`q`, `typ`, `obdobi`, `razeni`) přes `replaceState`, takže výsledek lze poslat odkazem a tlačítko Zpět vede rovnou na předchozí stránku.

Knihovna vykresluje karty po padesáti, další přidá tlačítko pod seznamem. Při příchodu z citace (`/zdroje/#ID`) ukáže jen citovaný zdroj s odkazem zpět (krok zpět v historii) a tlačítkem Zobrazit celou knihovnu. Krátký skript v `app/zdroje/page.tsx` do té doby seznam skryje. Celý katalog je ve stránce ještě jednou uvnitř `<noscript>`: bez JavaScriptu tak fungují kotvy z citací i zvýraznění přes `:target` a `scripts/finish-build.mjs` z těchto karet sestavuje strukturovaná data článků. `SourceLibrary.tsx` a `SourceCard.tsx` z `app/data/sources.ts` importují jen typ, aby se katalog nedostal i do skriptu stránky.

### Interaktivní pomůcky v článcích

Pomůcky v odborných článcích mají společný rámec `InteractiveAid.tsx` s CSS modulem `InteractiveAid.module.css`. Rámec je serverová komponenta. Vykreslí nadpis, označení druhu (`data`, `model`, `example`), návod (`instructions`), krátký popisek (`caption`) a na jeho konci rozbalovací část „Jak pomůcka počítá“ (`method`). Popisek říká jen to, co graf ukazuje a jak ho číst. Výpočet, data, předpoklady a meze, zdroje, soubory (`FigureFiles`) a licence (`FigureSource`) patří do rozbalovací části. Dovnitř patří malý klientský ostrov označený `"use client"`, pojmenovaný podle článku a končící na `Aid.tsx`. Obsahové požadavky stanovuje [MECHANISMS.md, bod 7 oddílu o grafice](../MECHANISMS.md#vysvětlující-grafika-a-orientace-v-příběhu).

- Výpočet je čistá funkce v samostatném modulu `app/lib/aids/<název>.ts` bez Reactu. Jednotkový test v `tests/aids/` ji porovná s hodnotami z původní práce nebo z článku.
- Data pomůcky leží v `public/media/<slug>/` jako CSV spolu s `podklady.txt` a skriptem, který je ze zdroje připravil. Komponenta je importuje z generovaného modulu v `app/data/aids/`, stránka je nestahuje za běhu.
- Ostrov vykreslí výchozí stav už na serveru: graf jako SVG s `viewBox` kreslené přímo v Reactu a výsledek větou v `<output aria-live="polite">`. Bez JavaScriptu zůstane čitelný graf i věta.
- Pořadí uvnitř ostrova určuje `AidLayout.tsx`: legenda, graf, posuvníky, výsledek, tlačítka a podrobnosti. Posuvníky stojí těsně pod grafem a nad vším, co při změně nastavení mění výšku. Při tažení se tak nehýbou a na telefonu 390 × 844 px je vidět graf, posuvník i výsledek. Posuvníky a skupiny tlačítek vkládají komponenty `AidSlider` a `AidChoices` z téhož souboru.
- Výsledek (`result`) je jedna věta z hodnot, které pomůcka počítá. Čtečka obrazovky ohlašuje jen ji. Další údaje k nastavení patří do `more`.
- Graf má na telefonu i na počítači nejvýš takovou výšku, aby se vešel do okna spolu s posuvníky a větou. Dva grafy vedle sebe mají pro telefon druhou sazbu do jednoho obrázku (`GreenhouseRadiationAid.tsx`).
- Ovládání používá nativní `<input type="range">` a `<button aria-pressed>` se štítky. Dotykové plochy mají aspoň 44 px. Barvu doplňuje text nebo tvar čáry. Nic nezávisí na najetí myší.
- Rozvržení, větu s výsledkem a úplnost rozbalovací části hlídá `tests/aids/rozvrzeni.test.mjs`.
- Pomůcka nic nespouští sama, nemění URL, nic neukládá a neodesílá.

## 10. Vzhled a média

Společný vzhled určuje `app/globals.css`, místní úpravy používají také CSS moduly u komponent, například diagramů hypotéz a obrázku slunečního ohřevu. Globální třída může ovlivnit více stránek, proto po její změně kontrolujeme všechny dotčené typy obrazovek. Článkový CSS modul omezuje změnu na příslušný článek.

Veřejná média jsou v `public`. Cesta `/media/sea-level/graf.png` odpovídá souboru `public/media/sea-level/graf.png`.

### Zmenšené kopie obrázků

Rastrové obrázky (PNG, JPEG) v `public/media` a `public/data` zůstávají v původní podobě. Na ně se vztahují kontrolní součty, popisy původu a odkazy „Otevřít v plné velikosti“. Pro zobrazení v článku vytváří `scripts/build-image-variants.mjs` ke každému z nich kopii ve formátu WebP, nejvýš 1 600 px širokou, ve složce `public/media-web/` pod stejnou cestou. Seznam kopií s rozměry drží `app/data/imageVariants.json`. Kopie, která by neušetřila aspoň desetinu velikosti, nevzniká a článek zobrazí originál. Kopie širší než 1 000 px dostane ještě menší kopii pro telefony, širokou 800 px, s příponou `.w800.webp`. Seznam ji vede v poli `small`.

Články vkládají obrázek komponentou `app/components/ArticleImage.tsx` s adresou původního souboru. Komponenta podle seznamu vykreslí kopii, doplní její rozměry a původní adresu zapíše do atributu `data-full`. Má-li kopie menší variantu, nabídne obě v atributu `srcset` se `sizes="(max-width: 600px) 100vw, 1200px"`. Telefon s hustotou displeje do 2 tak stáhne kopii 800 px, širší okno a hustší displej kopii 1 600 px. Hodnotu `sizes="auto"` nepoužíváme: prohlížeč při ní obrázku bez pevné šířky v CSS přisoudí vlastní šířku 300 px. Vlastnost `sizes` z článků do výběru nevstupuje. Prohlížeč obrázků (`ImageLightbox.tsx`) začíná kopií, kterou článek už načetl, a původní soubor stahuje až při velkém přiblížení. Komponentu `next/image` nepoužíváme. Adresu kopie pro jiné použití, například náhled videa, vrací funkce `displayImageSrc`.

### Obrázek s popiskem

Blok obrázku s popiskem vkládají články komponentou `app/components/ArticleFigure.tsx`. Vykreslí `<figure class="article-figure">`, obrázek přes `ArticleImage` a popisek `<figcaption>` ze svého obsahu. Ruční zápis `<figure>` s `<Image>` a `<figcaption>` pro tento případ nepoužíváme, aby se plošná změna dělala na jednom místě.

```tsx
<ArticleFigure src="/media/tema/graf.png" width={1600} height={900} alt="Co obrázek ukazuje.">
  Popisek se zdrojem a licencí.
</ArticleFigure>
```

| Vlastnost | Význam |
| --- | --- |
| `src`, `alt`, `width`, `height`, `sizes` | Obrázek. `src` je adresa původního souboru. |
| `className` | Třídy prvku `<figure>`, výchozí `article-figure`. Varianty se zapisují celé, například `article-figure article-figure--portrait`. |
| `id`, `style` a další atributy | Předají se prvku `<figure>`. |
| `scroll` | Obal kolem obrázku. `scroll` bez hodnoty dá `<div class="article-figure__scroll">`, objekt předá obalu vlastní atributy (třídu modulu). Obal s vlastními atributy dostane značku `data-figure-scroll` a obrázek proměnnou `--image-ratio`. Nový obsah obal nepotřebuje. |
| `schema` | Vysvětlující schéma s drobným textem. Ukáže se celé na šířku sloupce a na výšku okna se zmenší, jen dokud je text čitelný (oddíl Široký obsah na telefonu). |
| `link`, `linkLabel` | Odkaz kolem obrázku, obvykle na soubor v plné velikosti, a jeho přístupný název. Odkaz na tentýž obrázek vede na kopii ve WebP, pokud má stejné rozměry jako originál (funkce `fullSizeImageHref`), jinak na originál. S JavaScriptem kliknutí otevře prohlížeč obrázků. |
| `after` | Obsah mezi obrázkem a popiskem, například klíč k barvám nebo panely testů. |
| `plain` | Obrázek bez třídy `article-figure__media`, tedy bez rámečku a bílého podkladu. |
| `imageClassName`, `imageStyle` | Vlastní třída a styl obrázku. |

Figury bez obrázku, tedy s tabulkou, schématem postupu, vloženým SVG, videem nebo interaktivní pomůckou, zůstávají zapsané ručně.

Do složky `public/media-web/` se ručně nic neukládá. Po přidání nebo změně rastrového obrázku spusťte `node scripts/build-image-variants.mjs` a vzniklé soubory přidejte do commitu. Shodu hlídá `tests/image-variants.test.mjs`.
 Média jsou verzována spolu s webem a musí mít v článku popis, zdroj a oprávnění k použití podle redakčního standardu.

### Pevné mezery

Autor píše v komponentách obyčejné mezery. Modul `tieTextPlugin` ze `scripts/tie-text.mjs`, zapojený ve `vite.config.ts`, je při sestavení nahradí pevnými mezi číslem a jednotkou, kolem ±, mezi skupinami číslic a za jednopísmennou předložkou nebo spojkou. Mění jen text mezi značkami JSX v souborech `app/**/*.tsx`. Testy, které v sestaveném HTML hledají text, proto načítají stránky pomocí `tests/readBuilt.mjs`, který pevné mezery převede na obyčejné. Pravidla hlídá `tests/mezery.test.mjs`.

### Paleta a tmavý režim

Barvy rozvržení jsou proměnné v `app/globals.css` (`--paper`, `--white`, `--ink`, `--muted`, `--line`, `--sea`, `--coral`, barvy typů zdrojů `--source-*`, barvy časové osy `--history-*` a další). `--white` znamená plochu karty, ne bílou barvu: text na ploše vyplněné akcentem používá `--on-accent`, tmavý pruh se světlým textem `--band`, `--on-band` a `--on-band-muted`.

Tmavý režim se řídí nastavením zařízení, dokud si čtenář v patičce nevybere světlý nebo tmavý vzhled (`ThemeSwitch.tsx`). Volba je v úložišti prohlížeče pod klíčem `klimatologie.vzhled` a provádí ji `applyTheme` v `app/components/theme.ts`: změní podmínku tmavého bloku na `screen` nebo `not all`, pravidla se proto nepíší dvakrát. Týž skript na začátku `<body>` použije uloženou volbu před vykreslením stránky. Zapíná ho jediný blok `@media screen and (prefers-color-scheme: dark)` v `app/globals.css`, který předefinuje proměnné palety a nastaví `color-scheme: dark`. Smazáním nebo zakomentováním tohoto bloku se tmavý režim vypne celý. CSS moduly proto dotaz `prefers-color-scheme` nepoužívají a tmavé hodnoty berou jen z proměnných. Při tisku se tmavá sada nepoužije.

Pravidla pro nové styly:

- Barvu textu, pozadí, linky a stínu rozvržení zapisujeme proměnnou. Chybí-li vhodná, přidáme ji do světlé i tmavé sady v `app/globals.css`. Tmavá hodnota textu musí mít na všech plochách kontrast aspoň 4,5 : 1.
- Grafy, ilustrace, fotografie a složité kresby se nepřebarvují. Zůstávají na světlém podkladu jako „světlý ostrov“: pravidlo se světlou paletou na začátku `app/globals.css` platí pro `:root` a znovu pro `.light-island`, `.article-figure__media` a obrázky a videa uvnitř `.article-prose`. Uvnitř ostrova mají proměnné světlé hodnoty, takže i SVG kreslené přes `currentColor` nebo `var(--ink)` zůstane čitelné. Obrázek v článku dostane v tmavém režimu bílou kartu s okrajem sám. Kartu i obrázek pak šetrně ztlumí `filter: brightness(0.88)`, aby bílé plochy při čtení potmě neoslňovaly. Barvy čar a text zůstávají rozlišitelné, tmavé varianty grafů nevznikají. Stejné ztlumení má obrázek v prohlížeči obrázků.
- Interaktivní pomůcka nebo kresba v JSX, která má vlastní pevné barvy, dostane na obalu třídu `light-island`. Kresba krajiny na úvodu má pevné světlé barvy přímo ve svém modulu (scéna a detail), její okolí používá proměnné.
- Průhledný nádech `rgba(29, 93, 88, 0.055)` pod nadpisy zkoušek v článcích Mechanismů je povolený, protože text nad ním bere barvu z `--ink`.

Test `tests/dark-mode.test.mjs` hlídá úplnost tmavé sady, kontrast jejích dvojic, jediné místo zapnutí a počet pevných barev v jednotlivých souborech CSS. Nová pevná barva mimo paletu test shodí.

## 11. SEO, doména a analytika

- `public/CNAME` připojuje GitHub Pages k `klimatologie.eu`.
- `public/robots.txt` povoluje procházení a odkazuje na sitemapu.
- `sitemap.xml` a strukturovaná data JSON-LD vznikají při sestavení skriptem `scripts/finish-build.mjs`. V `public` soubor sitemapy není.
- `public/googleb035ba2ec16f4455.html` ověřuje vlastnictví URL-prefix property v Google Search Console.
- DNS ověření doménové property Google Search Console leží mimo repozitář.
- Cloudflare Web Analytics se načítá jedním veřejným beacon skriptem v `app/layout.tsx`.

Nová veřejná adresa se do sitemapy dostane sama, jakmile ji sestavení vytvoří s vlastní kanonickou adresou. Podrobnosti popisuje [DEVELOPMENT.md, oddíl 8](DEVELOPMENT.md#8-doména-sitemap-a-indexace).

### Metadata stránky a náhled při sdílení

Metadata každé stránky vyrábí funkce `pageMetadata` v `app/lib/pageMetadata.ts`. Z titulku, popisu a cesty sestaví titulek a popis stránky, kanonickou adresu s koncovým lomítkem, značky Open Graph (`og:title`, `og:description`, `og:url`, `og:type`, `og:site_name`, `og:image`) a kartu `summary_large_image`. Náhled nese titulek stránky bez přípony webu a stejný popis jako stránka. Články předávají `type: "article"`, rozcestníky a přehledy zůstávají `website`. Úvodní stránka předává jen cestu a ponechává výchozí titulek a popis z `app/layout.tsx`.

Vinext 0.0.50 skládá metadata layoutu a stránky po celých klíčích. Objekt `openGraph`, `twitter` nebo `alternates` ze stránky nahradí stejnojmenný objekt z layoutu celý. Stránka, která by zapsala jen část objektu `openGraph`, by proto ztratila obrázek náhledu. Každá nová routa volá `pageMetadata` a tyto objekty ručně neskládá. Kořenový layout kanonickou adresu ani `og:url` nenastavuje, protože by je zdědila stránka 404.

Výchozí obrázek náhledu je `public/og.jpg` o rozměru 1200 × 630 px. Jeho adresu, rozměry a alternativní text drží konstanta `shareImage` ve stejném souboru. Vlastní obrázek jednotlivých článků se nepoužívá, katalogy hlavní obrázek článku neevidují. Přesměrovací stránka `/dusledky/povoden-v-krnove/` má kanonickou adresu i `og:url` cílového článku a značku `noindex`. Výsledek na všech sestavených stránkách kontroluje `tests/share-preview.test.mjs`.

## 12. Co se edituje ručně a co se generuje

| Cesta | Režim |
| --- | --- |
| `app/**`, kromě `app/data/sourceArchive.ts`, `app/data/searchHeadings.json`, `app/data/articleTextLinks.json` a `app/data/articleLengths.json` | Ručně spravovaný zdroj webu. |
| `public/**` | Ručně vybraná veřejná média a infrastrukturní soubory. |
| `tests/**` | Ručně spravované pojistky. |
| `app/data/sourceArchive.ts` | Generuje `pnpm sync:drive-archive`. |
| `app/data/searchHeadings.json` | Generuje `node scripts/build-search-index.mjs` z nadpisů oddílů článků. Je verzovaný. Čte ho hledání i obsah článku. |
| `app/data/articleTextLinks.json` | Generuje `node scripts/build-article-links.mjs` z odkazů v textu článků. Je verzovaný. |
| `app/data/articleLengths.json` | Generuje `node scripts/build-article-lengths.mjs` z textu článků. Je verzovaný. |
| `audits/**` | Výstupy konkrétního archivního auditu; jsou verzované jako záznam procesu. |
| `source-archive/**` | Lokální stažené soubory; Git je ignoruje. |
| `.vinext/**`, `dist/**`, `.next/**`, `outputs/**`, `work/**` | Dočasné nebo sestavené výstupy; Git je ignoruje. |
| `node_modules/**` | Lokální závislosti; Git je ignoruje. |

Auditní JSON není automaticky živým obrazem současného katalogu. Obsahuje počty a rozhodnutí z okamžiku posledního spuštění. Po změně zdrojů se může od aktuálního webu lišit, dokud neproběhne nový audit.

## 13. Build a nasazení

`pnpm build` vytvoří statický export všech známých tras. Workflow `.github/workflows/deploy-pages.yml` se spouští při pushi do `main` a u každého pull requestu:

```text
checkout
  -> pnpm 10
  -> Node 22
  -> pnpm install --frozen-lockfile
  -> pnpm lint
  -> pnpm typecheck
  -> pnpm audit:sources
  -> pnpm build
  -> pnpm test:built (testy nad hotovým sestavením)
  -> upload dist/client (ne u pull requestu)
  -> deploy-pages (ne u pull requestu)
```

Selhání kterékoli kontroly nasazení zastaví. Běh z pull requestu kontroly jen provede a nic nenasazuje. Podrobnosti jsou v `docs/DEVELOPMENT.md`.

## 14. Známé konstrukční dluhy

Dokumentace má také popsat místa, kde architektura není ideální:

- pozorovací route obsahuje dlouhou ruční posloupnost podmínek podle slugu;
- plné články a jejich hlavičky nejsou propojené jedním registrem;
- zdroje jsou z historických důvodů rozdělené mezi dva ruční soubory;
- sitemap a strukturovaná data se odvozují ze sestaveného HTML, ne přímo z katalogů;
- témata důsledků jsou v `app/data/consequences.ts`, plné články mají vlastní stránku a článkovou komponentu.
- auditní manifesty se po každé změně katalogu neobnovují automaticky;
- jeden globální CSS soubor má velký rozsah dopadu.

Tyto body nejsou důvodem k okamžitému přepisu. Jsou upozorněním pro budoucí změny: nová abstrakce má vzniknout až tehdy, když skutečně zjednoduší správu a zachová stabilní adresy a ID.

Článek „Jak sluneční cyklus ovlivňuje klima?“ je propojený s novým pozorováním slunečního příkonu (`SolarIrradianceArticle.tsx`), teplotou stratosféry a měřením radiačních toků. Obsahuje dva příběhy, dvě vysvětlující grafiky a veřejné číselné podklady. Pozorování přikládá nezměněná denní data SORCE TIM v20, CSV průměrů, metadata, skript reprodukce a datový graf.

Oblačné zpětné vazby mají tři příběhy současně působících procesů, tři AI ilustrace a šest testů. CloudFeedbackArticle.tsx je obousměrně propojen s novým pozorováním CloudRadiationArticle.tsx na /pozorovani/oblaka-a-radiacni-bilance/ a třemi metodami. Pozorování obsahuje graf z veřejného přepisu tabulky CERES EBAF 4.0. Podklady a reprodukční skript jsou v public/media/oblaka-a-radiacni-bilance/, ilustrace a prompty v public/media/oblaka-a-jejich-klimaticke-zpetne-vazby/.

Srážkové mechanismy v `PrecipitationMechanismsArticle.tsx` mají tři souběžná vysvětlení, šest testů a tři AI ilustrace. Obousměrně navazují na pozorování srážek, srážkoměry a reanalýzy. Podklady a zadání grafik jsou v `public/media/termodynamika-a-dynamika-srazek/`.
