# Standard metodického článku

Tento dokument je závazný pro články o měřicích a analytických metodách, přírodních archivech a zpracování dat na Klimatologie.eu. Čtenář má pochopit, jak metoda funguje, jak vzniká její výsledek a co umožňuje zjistit.

Oddíl A určuje povinný obsah, oddíl B jeho uspořádání pro čtenáře. Obsahový seznam není osnovou článku. Společná pravidla vysvětlování stanovuje [STYLE.md](STYLE.md), odborné a citační zásady [CONTENT.md](CONTENT.md). Výběr podkladů pro konkrétní úkol řídí [CLAUDE.md](CLAUDE.md).

## A. Povinný obsah

### A1. Vymezení, princip a průběh

Vymezíme metodu a rozsah článku. Pro podrobné vysvětlení zvolíme jedno reprezentativní provedení a odlišíme jeho vlastnosti od vlastností společných celé metodě. Rozsah musí umožnit souvisle vysvětlit celý postup.

Vysvětlíme fyzikální, chemický, biologický, matematický nebo statistický vztah, který umožňuje získat hledanou informaci. Popíšeme rozhodující kroky od vstupu k výsledku, jejich účel a potřebné předpoklady:

- U přístrojových metod měřicí uspořádání, vznik a záznam signálu, kalibraci a převod na výslednou veličinu.
- U přírodních archivů vznik a uchování záznamu, výběr místa, odběr a přípravu vzorku, měřenou vlastnost, určení stáří a vztah k rekonstruované veličině.
- U zpracování dat původ, stav, pokrytí a výběr vstupních dat, návazné operace a vznik výsledku. Uvedeme, jaké období, území nebo soubor vzorků data pokrývají.

Rozlišujeme měření, převzaté vstupy, výpočet a interpretaci. Již zpracované hodnoty označujeme podle jejich skutečného významu. Rozlišujeme také metodu, přístroj, měřicí platformu, pozorovací síť a datový produkt.

### A2. Kalibrace, vztahy a zpracování

Kalibrace určuje vztah mezi údaji přístroje a referenčními hodnotami včetně příslušných nejistot a umožňuje získat výsledek měření. Seřízení označuje zásah do odezvy přístroje. Terminologii opíráme o [mezinárodní metrologický slovník VIM](https://jcgm.bipm.org/vim/en/2.39.html). Uvedeme použité reference a vysvětlíme jejich úlohu.

U rekonstrukcí objasníme, jak se stanovuje vztah mezi měřenou vlastností a rekonstruovanou veličinou. U výběru a vyřazování údajů, korekcí a dalších operací vysvětlíme účel a potřebné vstupy. Označíme empiricky určené vztahy, modelové předpoklady a volby parametrů.

Vysvětlíme význam použitých vztahů a operací. U každé rovnice objasníme **každý použitý symbol**, uvedeme jednotky veličin a podmínky použití. Čtenář má rozumět důvodu výpočtu a významu získaného údaje.

### A3. Výsledek, použití, historie a varianty

Vysvětlíme význam a způsob čtení výsledku včetně místa, období, vzorku nebo souboru dat, ke kterému se vztahuje.

Popíšeme konkrétní použití v klimatologii, vlastnosti a změny poznávané metodou, její podíl na výsledku a návazné využití jejích údajů. Uvedeme konkrétní měřicí či výzkumné programy a datové soubory. Propojíme článek s odpovídajícími pozorováními a dalšími částmi webu. Klimatické závěry zařadíme, pokud objasňují použití metody.

Obsah a stavbu navazujících článků o pozorování stanovuje [OBSERVATIONS.md](OBSERVATIONS.md).

Stručná historie doložená původními publikacemi zachytí vznik principu, první použitelné provedení a změny, které rozšířily možnosti metody. Důležité varianty porovnáme podle podstatných rozdílů a použití.

### A4. Nejistoty a ověření

Popíšeme hlavní vlivy na výsledek a jejich význam pro použitelnost metody. Odhady nejistoty a technické parametry vztáhneme ke konkrétnímu provedení a podmínkám. Údaje jednoho provedení nezobecňujeme na celou metodu.

Uvedeme konkrétní doložené ověření nebo porovnání s jiným přístrojem, postupem či daty a jeho výsledek. Podrobné doložení zahrne kontrolu stability, původ odhadů nejistoty a rozsah nezávislosti porovnání. Rozlišíme data použitá k nastavení vztahu či parametrů od dat použitých k ověření. Uvedeme společné reference, vstupy či části zpracování a případné mezery v ověření.

Podrobný rozbor podle povahy metody zahrne relevantní vlivy měření, výběru a pokrytí dat, zpracování a interpretačních předpokladů. Rozlišení, citlivost a mez detekce popíšeme podle skutečného významu. Rozlišení nezaměňujeme za nejistotu. Nevyčíslenou důležitou nejistotu věcně přiznáme bez vymyšleného odhadu.

Způsob umístění těchto informací stanovuje oddíl B. Hlavní vysvětlení zůstává souvislé, nejistoty mají krátké shrnutí a dostupné podrobné doložení.

### A5. Skutečný příklad a jeho opakovatelnost

Zařadíme alespoň jeden skutečný příklad s dohledatelnými vstupy, vysvětleným zpracováním a konkrétním výsledkem. Zachováme kroky rozhodující pro pochopení. Samotný převzatý graf nestačí. Kde je to přiměřené, umožníme zopakovat malý výpočet pomocí uvedených hodnot, tabulky nebo zveřejněného skriptu.

Zpřístupníme přesný zdroj dat, verzi nebo datum přístupu u průběžně měněných dat, vybraný vzorek či rozsah a nastavení potřebné k zopakování. Technické údaje mohou být v doplňku podle oddílu B.

Pokud nejsou nejnižší úrovně dat veřejné, jednou stručně vymezíme, od kterého kroku pracujeme s veřejnými daty. Předchozí kroky doložíme metodickou dokumentací. Příklad nemusí opakovat celý postup měření, jeho rozsah však musí být zřejmý. Doplňkové vytvořené hodnoty označíme jako ilustrační. Povinný skutečný příklad zůstává zachován.

### A6. Schéma, fotografie a údaje o článku

Článek obsahuje alespoň jedno popsané schéma principu nebo postupu. Podle metody znázorní měřicí uspořádání, práci se vzorkem nebo tok dat. Popisek vysvětlí části, šipky a značky.

U přístrojových metod přidáme také dohledatelnou fotografii měřidla v kontextu klimatologického měření, například na meteorologické stanici, při vypouštění sondy nebo na výzkumné lodi. Přednost má skutečné provedení vysvětlované v článku. Fotografii umístíme k odpovídající části výkladu. Má pomoci představit si přístroj, jeho umístění a práci s ním.

Krátký popisek vysvětlí viditelné součásti a jejich úlohu. Rozliší vlastní čidlo od krytu, nosné konstrukce nebo odběrových nádob. Typ přístroje, místo a dobu uvedeme pouze podle ověřeného původu snímku. Doplníme výstižný alternativní text, autora, odkaz na původní zdroj a ověřenou licenci nebo podmínky použití. Snímek uložíme na web, aby zobrazení nezáviselo na cizím serveru. Technický postup a kontrolu zobrazení stanovuje [docs/CONTENT-WORKFLOW.md, oddíl 9](docs/CONTENT-WORKFLOW.md#9-obrázky-a-grafy).

Datum pod nadpisem uvedeme podle [STYLE.md, oddílu 7](STYLE.md#7-členění-příklady-obrazy-a-podrobnosti). Vysvětlování pojmů a zkratek přímo v textu a pravidla obrazového doprovodu stanovuje [STYLE.md](STYLE.md).

### A7. Zdroje

Použijeme alespoň pět skutečně potřebných zdrojů. Jejich soubor doloží princip a jeho původ, současné provedení, kalibraci nebo jiné ověření správnosti, primární klimatologickou aplikaci a data skutečného příkladu. Jeden dokument může plnit více rolí. Minimální počet nenahrazuje doložení všech podstatných tvrzení.

Zahrneme původní práci, současný metodický popis, kalibrační či odborný standard nebo odpovídající veřejnou metodickou dokumentaci, primární klimatologickou aplikaci a konkrétní datový soubor. Citace doprovodí příslušná tvrzení a vysvětlíme přínos zdroje.

Požadavek legálně veřejného plného textu podle [CONTENT.md](CONTENT.md) platí i pro metodické dokumenty a normy. DOI, abstrakt nebo odkaz na placenou normu nestačí. Otevřená metodická dokumentace musí tvrzení skutečně dokládat a nesmí být vydávána za úplné znění normy. Odkazy před zveřejněním otevřeme a ověříme. U odborné práce uvedeme DOI, pokud existuje. Způsob otevření, legálního stažení a archivace materiálů určuje [docs/SOURCES-AND-ARCHIVE.md](docs/SOURCES-AND-ARCHIVE.md).

## B. Stavba článku

Článek má čtyři hlavní oddíly v závazném pořadí. Konkrétní nadpisy a pododdíly přizpůsobíme tématu. Délku určuje náročnost vysvětlení.

### 1. Jak metoda funguje

Hlavní a nejrozsáhlejší oddíl poskytne úplné vysvětlení metody, které čtenář pochopí bez pozdějšího příkladu a technických doplňků. Výklad postupuje takto:

1. **Definice.** První odstavec řekne, co metoda je a co umožňuje měřit nebo zjistit. Může mít několik vět. Definici nepředchází otázka, příběh ani výčet toho, čím metoda není. Jedna věta poblíž začátku odkáže na hlavní pozorování, které metodu využívá.
2. **Princip.** Vysvětlíme, proč sledovaný vztah poskytuje hledanou informaci. Potřebné pojmy a podmínky objasníme před použitím v dalším kroku.
3. **Průběh měření nebo analýzy.** Souvisle provedeme čtenáře od vstupu k výsledku. Části přístroje, práci se vzorkem, kalibraci, korekce a operace s daty představujeme v místě jejich úlohy. Vysvětlíme, co krok dělá, proč je potřebný a co poskytuje dál. Dokončíme jednu cestu k výsledku před přechodem k jiné.
4. **Význam výsledku a použití v klimatologii.** Objasníme celý výstup a navážeme jeho použitím.

Rozhodující vztahy, výpočty a význam veličin vysvětlíme už v tomto oddílu. Podrobné dosazování konkrétních dat patří až do příkladu. Kalibrace, potřebné korekce a podmínky fungování jsou součástí postupu. Opakované výhrady a výčty toho, co výsledek neprokazuje, do něj nevkládáme. Schéma umístíme k vysvětlovanému ději.

Úsek delší než zhruba 400 slov rozdělíme mezititulkem `h3` s vlastním `id`, pokud se v něm myšlenka skutečně mění. Mezititulek věcně pojmenuje obsah úseku.

Historii a varianty zařadíme stručně na konci tohoto oddílu, po dokončení hlavního vysvětlení. Pokud článek zahrnuje více samostatných postupů, každý vysvětlíme souvisle až k výsledku a teprve potom popíšeme jejich společné použití.

### 2. Nejistoty a ověření

Oddíl má nadpis `<h2 id="nejistoty">Nejistoty a ověření</h2>`. Rozbalovací rozbor se jmenuje „Podrobný rozbor nejistot“.

Jeden krátký souvislý odstavec shrne hlavní vlivy, jejich praktický význam a doložené ověření nebo porovnání včetně jeho výsledku. Podstatná omezení zůstanou viditelná zde. Naváže rozbalovací rozbor podle [STYLE.md, oddílu 6](STYLE.md#6-přesnost-předpoklady-a-zdroje), který stanovuje také jeho maximální délku. Vybereme rozhodující podrobnosti pro posouzení metody, úplnou technickou dokumentaci zpřístupníme citacemi.

Podmínky nutné k pochopení fungování zůstávají u příslušného kroku prvního oddílu. Rozbor spolehlivosti soustředíme sem.

### 3. Skutečný příklad s výpočtem nebo vyhodnocením

Oddíl má nadpis `<h2 id="priklad">` ve tvaru „Příklad: …“, který pojmenuje konkrétní případ.

Představíme vstupy, provedeme výpočet nebo vyhodnocení a vysvětlíme výsledek. Použijeme už objasněné pojmy a vztahy. Vyžaduje-li příklad nový rozhodující princip, doplníme jej do hlavního výkladu.

V souvislém příkladu ponecháme údaje potřebné k pochopení kroků, technické podrobnosti pro opakování mohou být v doplňku. Také případný doplňkový ilustrační výpočet patří do tohoto oddílu.

Data a skripty jsou v rozbalovacím bloku „Data a postup pro zopakování“. Má-li článek víc takových bloků, doplníme „: <čeho>“. Blok začne jednou větou, která řekne, co lze ze souborů zopakovat. Úplný seznam souborů s formátem a velikostí obsahuje jednou za článek komponenta `FileList`. Blok s jiným obsahem, například s doplňkovým výpočtem, dostane věcný název.

### 4. Shrnutí

Shrnutí tvoří dva krátké souvislé odstavce. První uzavře vysvětlení: spojí princip metody s poznáním, které zpřístupňuje, a s tvrzeními, která její výsledky podpírají.

Druhý odstavec samostatně odpoví, k čemu metoda jako celek slouží. Pojmenuje hlavní veličiny nebo jevy, které umožňuje měřit, určovat či rekonstruovat, a její hlavní použití. Uvede také podstatný časový, prostorový nebo měřicí rozsah konkrétními číselnými mezemi a jednotkami. Obecné výrazy jako „stovky až tisíce let“ nestačí. Čísla doloží zdrojem a vztáhne k celé metodě nebo k jasně označené variantě. Přibližné meze označí jako přibližné. Popíše možnosti celé metody, nikoli jen použitého záznamu, přístroje nebo konkrétního příkladu. Musí být srozumitelný i čtenáři, který si přečte pouze shrnutí, nemá však být úplným katalogem všech aplikací.

Oba odstavce navážou na vysvětlení a použití metody v hlavním textu. Neopakují celý postup ani rozbor nejistot a nepřinášejí nové pojmy nebo další výpočet. Podstatná tvrzení o využití a rozsahu musí mít oporu ve výkladu a jeho zdrojích.

Oba odstavce shrnutí vždy vložíme společně do samostatného obdélníkového rámečku pomocí existující třídy `method-conclusion`, jako v článku o odporové termometrii. Nadpis zůstane před rámečkem. Zachováme jednotný vzhled se světlým pozadím, barevnou horní hranou a dostatečným vnitřním odsazením.

### Doprovodné části

Citace patří k tvrzením, přehled zdrojů a dat může následovat za shrnutím v oddíle „Zdroje a data“. Jiný text za shrnutí nepatří.

Odkazy na navazující články mají jedno z dvou míst. Odkaz s vlastním vysvětlením patří k větě prvního oddílu, které se týká. Odkaz na projekci tvoří krátkou větu na konci výkladu o použití v klimatologii. Pouhé doporučení dalšího čtení patří do bloku Kam dál, kam je doplní tabulka `editorialLinks` v `app/data/articleLinks.ts`.

Zdroj a licenci obrázku oddělí v popisku komponenta `FigureSource`. Popisek začne tím, co obrázek ukazuje a jak jej číst.

Rozbalitelné doplňky slouží samostatné kontrole a opakování postupu. Mohou obsahovat potřebné odvození, identifikátory a koeficienty, technické specifikace, verze a předchozí úpravy dat nebo postup stažení. Rozbor nejistot má rozsah podle oddílu B.2 a neopakuje se v podkladech k příkladu. Přesun zachová zdroje a dohledatelnost. Základní princip a rozhodující kroky zůstávají v prvním oddílu.

## C. Redakční kontrola

Při obsahové kontrole projdeme požadavky oddílu A včetně doplňků. Potom povinně provedeme samostatnou redakci odstavců a vět podle [STYLE.md, oddílu 9](STYLE.md#9-dvě-samostatné-redakční-kontroly), včetně souvislého přečtení hlavního textu a uvedení konkrétních oprav při odevzdání.

Při této kontrole ověříme také definici na začátku, úplnost a návaznost hlavního výkladu, krátké shrnutí nejistot, pozdější umístění příkladu a věcný závěr podle oddílu B. Zvlášť prověříme věty, které přecházejí od vysvětlování fungování k posuzování spolehlivosti. Jejich umístění musí odpovídat úloze dané pasáže a oddílu B.

Hotový článek umožňuje sledovat vznik výsledku, rozumět jeho významu a dohledat jeho oporu. Samotná přítomnost všech oddílů tento cíl nezaručuje.
