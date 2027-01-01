# Standard článku o projekci

Tento dokument je závazný pro psaní a redakci článků v části Projekce na Klimatologie.eu. Projekce je výpočet budoucího vývoje za stanovené podmínky. Článek o projekci odpovídá na otázku, jak se určitá veličina změní, pokud lidstvo vypustí dané množství skleníkových plynů nebo pokud se Země oteplí o danou hodnotu. Čtenář se z něj má dozvědět, co vychází, z čeho výpočet vychází, jak obstál proti dosavadním měřením a nakolik se na výsledek dá spolehnout.

Standard vznikl z hodnocení prvních pěti projekcí ze 7. prosince 2026. Hodnocení nenašlo věcné chyby v číslech. Našlo devět opakovaných chyb ve stavbě článku a v práci se zdroji. [Oddíl 10](#10-zakázané-postupy) je výslovně zakazuje a [oddíl 11](#11-kontrolní-seznam) převádí celý standard na kroky, které jdou před zveřejněním ověřit.

## 1. Společné standardy platí celé

Článek o projekci plní všechny obecné standardy webu. Tento dokument k nim přidává požadavky, které plynou z povahy projekce, a žádný z nich neruší ani nezmírňuje. Kde žádá víc než obecný standard, platí přísnější požadavek. Splnění tohoto dokumentu proto nenahrazuje kontrolu podle následujících podkladů:

| Podklad | Co pro projekci stanovuje |
| --- | --- |
| [CLAUDE.md](CLAUDE.md) | Tři hlavní cíle webu, pravidla s nejvyšší prioritou a společné zásady. Projekce je jednou z vrstev poznání, které společné zásady ukládají rozlišovat. |
| [STYLE.md](STYLE.md) | Jazyk, pořadí výkladu, úlohu odstavce, práci s pojmy a veličinami, podobu hlavičky, rozbor nejistot s limitem 600 slov a dvě samostatné redakční kontroly. |
| [CONTENT.md](CONTENT.md) | Primární literaturu, katalog zdrojů, otevřenou dostupnost plných textů, citování přes `SourceLink` a sazbu rovnic. |
| [docs/CONTENT-WORKFLOW.md](docs/CONTENT-WORKFLOW.md) | Technické připojení článku, katalogový záznam, ukládání grafů a dokončení změny. |

Projekce se o měření a příčinný výklad opírá, ale znovu je celé nevykládá. Vznik měřeného záznamu rozvádí článek v Pozorování podle [OBSERVATIONS.md](OBSERVATIONS.md), příčinu změny článek v Mechanismech podle [MECHANISMS.md](MECHANISMS.md) a měřicí či výpočetní postup článek v Metodách podle [METHODS.md](METHODS.md). Z nich převezmeme to, co čtenář potřebuje k pochopení projekce, a odkážeme přímo na příslušný oddíl. Budoucí dopad na lidi, přírodu a hospodářství patří do Důsledků podle [CONSEQUENCES.md](CONSEQUENCES.md).

## 2. Co je projekce a co v ní rozlišujeme

Projekce říká, co vyjde z výpočtu při určitém zadání. Budoucí emise nezná nikdo, a proto se počítá několik možných vývojů vedle sebe. Každý výsledek tedy platí za podmínky, kterou uvedeme přímo u čísla. Podmínkou bývá scénář emisí, úroveň globálního oteplení nebo řízený pokus, v němž badatelé změní jediný vstup. Slovo předpověď pro takový výsledek nepoužíváme, protože předpověď tvrdí, co nastane.

V každém článku rozlišíme čtyři věci. Čtenář má u každého čísla poznat, ke které patří.

1. **Zadání výpočtu.** Scénář popisuje předpokládaný vývoj emisí, koncentrací a využití půdy. Vysvětlíme, kdo jej sestavil, co předpokládá a čím se liší od sousedního scénáře. Scénář je předpoklad, nikoli výsledek a nikoli odhad pravděpodobného vývoje. Pokud původní práce některému scénáři pravděpodobnost nepřisuzuje, nepřisuzujeme ji ani my.
2. **Nástroj výpočtu.** Popíšeme, jaký model nebo statistický postup výsledek spočítal, které děje obsahuje a které mu chybějí. U společného srovnání více modelů uvedeme, kolik modelů a výpočtů do něj vstoupilo a co měly předepsáno shodně.
3. **Výsledek a jeho rozpětí.** Uvedeme střední hodnotu, rozpětí a to, co rozpětí vyjadřuje. Rozdíl mezi nejnižším a nejvyšším modelem, dvě směrodatné odchylky a interval 5 až 95 % jsou tři různé údaje a nelze je zaměňovat.
4. **Zdroj nejistoty.** Výsledky se liší ze tří důvodů. Neznáme budoucí emise, modely popisují stejné děje různě a klima samo kolísá i bez vnějšího zásahu. Řekneme, který z těchto důvodů v daném období a pro danou veličinu převažuje, pokud to původní práce vyčíslila.

Stejně důsledně oddělujeme projekci od toho, co už bylo naměřeno. Dosavadní trend z měření není projekce a oddíl o něm tak nenazveme. Shodu naměřeného trendu s projekcí smíme vyslovit, jen pokud ji dokládá práce, která obojí porovnala nebo příčinu trendu určila.

## 3. Hlavní myšlenka článku

Článek o projekci má jednu hlavní myšlenku. Tvoří ji odpověď na otázku z nadpisu a důvod, proč tato odpověď vychází právě tak. Před psaním ji zapíšeme jednou větou, která obsahuje výsledek, jeho rozpětí a podmínku, za které platí. Příkladem je věta: „Grónský příkrov zvedne mezi lety 2015 a 2100 hladinu moře o 3,2 cm při nízkých emisích a o 9,0 cm při velmi vysokých, v obou případech s rozpětím zhruba poloviny hodnoty na obě strany, a výpočty přitom dosavadní úbytek ledu podceňují.“ Když takovou větu napsat nejde, není hotová rešerše nebo je otázka článku položená příliš široce.

Z hlavní myšlenky odvodíme osnovu. Osnovu tvoří řetěz tvrzení, v němž každé další potřebuje to předchozí, například: veličina se už mění, mění se z této příčiny, modely tuto příčinu počítají tímto způsobem, při různých emisích vychází toto, proti měření obstály takto, a proto lze výsledku věřit v tomto rozsahu. Seznam studií, seznam témat ani pořadí kapitol souhrnné zprávy osnovou nejsou. Každý oddíl odpovídá na dílčí otázku, bez které by hlavní odpověď byla neúplná nebo neověřitelná, a končí zjištěním, na které naváže další oddíl.

Oddíl, který s otázkou z nadpisu souvisí jen volně, do článku nepatří. Příbuzná otázka dostane vlastní článek a z tohoto na ni odkážeme jednou větou. Článek o oteplení do konce století tak neprochází postupně všechna témata, která s budoucí teplotou souvisejí. Vybere ta, která mění odpověď nebo důvěru v ni.

Myšlenku ověříme dvěma zkouškami. Při první přečteme pouze nadpis článku, mezititulky a shrnutí. Samy musí dát odpověď a naznačit cestu k ní. Při druhé u každého oddílu jednou větou řekneme, co by v hlavní odpovědi chybělo, kdybychom jej vypustili. Oddíl, u něhož takovou větu nenajdeme, vypustíme nebo přesuneme.

## 4. Rozsah

Projekce patří k dlouhým článkům webu. Vykreslený článek má včetně popisků grafů a rozbalovacích částí **nejméně 4 000 slov, z toho nejméně 3 200 slov v hlavním textu**. Horní mez stanovená není. Měřítkem je délka článků v Pozorování, jejichž střední délka při hodnocení činila 4 354 slov.

Délka vzniká z povinných částí podle oddílu 5, nikoli z delších odstavců. Krátký článek o projekci je téměř vždy článek, kterému něco chybí. Při hodnocení to byla intenzita jevu vedle jeho četnosti, srovnání s měřením, druhá nezávislá studie, mapa nebo projekce pro Česko. Když text dolní mez nesplňuje, hledáme proto chybějící krok výkladu, chybějící srovnání nebo nevysvětlený pojem. Rozsah nedoháníme opakováním, obecnými výhradami ani výčtem dalších studií bez vlastní úlohy.

Hlavní text nese celý argument. Do rozbalovacích částí patří rozbor nejistot podle [STYLE.md, oddílu 6](STYLE.md#6-přesnost-předpoklady-a-zdroje), tabulky s čísly grafů a postup vlastního výpočtu. Článek má kromě rozboru nejistot nejvýše tři další rozbalovací části a žádná z nich neobsahuje krok, bez kterého by hlavní text nedával smysl.

## 5. Závazná stavba článku

Následující části určují povinné obsahové úlohy a jejich pořadí. Mezititulky pojmenují konkrétní obsah oddílu podle [STYLE.md, oddílu 7](STYLE.md#7-členění-příklady-obrazy-a-podrobnosti). Rozsáhlou část lze rozdělit do více oddílů, například podle území nebo období. Žádnou nelze vynechat. Pokud pro některou část neexistuje otevřený původní zdroj, řekneme to na jejím místě jednou větou a uvedeme, jaké měření nebo výpočet chybí.

### 5.1 Název a úvod s odpovědí

Název článku je konkrétní otázka zakončená otazníkem. Ptá se na veličinu, území a období, které článek skutečně pokrývá. Otázka „kde“ zavazuje k mapě nebo srovnání oblastí, otázka „kolik“ k číslu s rozpětím a otázka „kdy“ k časovému průběhu.

**První odstavec článku obsahuje odpověď.** Uvede hlavní výsledek s rozpětím a podmínkou, tedy scénářem nebo úrovní oteplení, obdobím a výchozím stavem, vůči kterému se změna počítá. Číslo bez podmínky odpovědí není. Odstavec dokládáme zdroji jako ostatní text. Úvod nezačíná definicí, popisem metody ani větou, která ohlašuje, co článek vysvětlí.

Druhý odstavec, nejvýše třetí, řekne, proč odpověď není jediné číslo a kudy k ní výklad povede. Kde to téma dovolí, přiblíží úvod veličinu na skutečném příkladu z dat, například na jedné stanici, jednom roce nebo jednom člověku narozeném v určitém roce. Příklad musí používat stejnou definici a stejné výchozí období jako hlavní výsledek, jinak čtenáře svádí k mylnému srovnání.

### 5.2 Výchozí stav podle měření

Ukážeme, co se s veličinou děje dosud. Uvedeme, čím a odkdy se měří, jakou má hodnotu v posledním období a jak se dosud změnila. Vznik záznamu nerozvádíme a odkážeme na příslušný oddíl pozorovacího článku. Odkaz vede na stejnou veličinu, o které projekce mluví. Pokud takové pozorování na webu chybí, uvedeme to a potřebné měření stručně vysvětlíme zde.

Tento oddíl dává projekci měřítko. Čtenář si má umět budoucí změnu porovnat s tím, co už nastalo, a proto zde zavedeme jednotku a výchozí období, které potom drží celý článek podle oddílu 7.

### 5.3 Co veličinu řídí

Stručně vysvětlíme děj, kvůli kterému se má veličina změnit. Stačí rozsah, který čtenář potřebuje, aby rozuměl, proč výsledek závisí na emisích, a proč se modely mohou rozcházet. Úplný příčinný výklad patří do Mechanismů. Odkaz vede na mechanismus, který působí stejným směrem, jakým článek vykládá. Výklad fyziky dokládáme původními pracemi stejně jako čísla.

### 5.4 Jak se projekce počítá

Před prvním výsledkem vysvětlíme, jak vznikl. Projdeme zadání, nástroj a výstup podle oddílu 2. U scénářů uvedeme jejich označení, český název podle oddílu 7 a hlavní předpoklad. U modelů vysvětlíme, co do nich vstupuje jako předepsaný údaj a co samy počítají. U společného srovnání modelů uvedeme jeho název, počet zapojených modelů a to, co si týmy mohly zvolit samy.

Podle [STYLE.md, oddílu 5](STYLE.md#5-výpočty-a-postupy) vysvětlíme také převod surového výstupu na zveřejněné číslo. Patří sem odečtení kontrolního výpočtu, vyjádření vůči výchozímu období, průměrování přes modely a výběr období, za které se výsledek uvádí. Na jednom výpočtu nebo jednom bodu grafu ukážeme, jak číslo vzniklo. Tento oddíl doprovází schéma nebo jiná grafika podle oddílu 8.

### 5.5 Co vychází

Jádro článku ukáže výsledek v těch rozměrech, na které se otázka ptá. Podle tématu jde o rozdíl mezi scénáři, vývoj v čase, rozložení v prostoru a rozdíl mezi četností a intenzitou jevu. Každý rozměr má vlastní oddíl nebo pododdíl a vlastní graf či mapu.

Výklad postupuje od hlavního výsledku k jeho členění. Nejprve řekneme, co vychází pro celek, potom co výsledek mění a nakonec kde se obraz liší. Čísla uvádíme ve sjednocené podobě podle oddílu 7. U každého výsledku je zřejmé, zda jde o průměr souboru modelů, výsledek jednoho modelu, zúžený odhad opřený o měření, nebo vlastní výpočet webu.

Když článek pokrývá delší horizont než do roku 2100 nebo málo pravděpodobný vývoj s velkými následky, zařadíme jej jako samostatný oddíl za hlavní výsledek. Uvedeme číslo, podmínku a původní práci. Zmínka, že takový vývoj některá zpráva připouští, bez čísla a bez místa ve zdroji nestačí.

### 5.6 Česko a střední Evropa

Článek řekne, co výsledek znamená pro Česko. Hledáme nejprve původní práci s projekcí pro české území, potom pro střední Evropu a nakonec údaj, který lze pro tuto oblast vyčíst ze světového nebo evropského souboru. U celosvětové veličiny, jakou je průměrná teplota nebo objem ledových příkrovů, vysvětlíme, jak se světový výsledek do českých podmínek promítá, pokud to původní práce dokládají.

Pokud projekce pro Česko neexistuje nebo není otevřeně dostupná, řekneme to jednou větou. Dosavadní český trend můžeme uvést jako měření podle oddílu 5.2. Jako projekci jej neoznačíme.

### 5.7 Jak výpočty odpovídají dosavadním měřením

Každý článek má samostatný oddíl, který porovná výpočty s tím, co už bylo naměřeno. Tento oddíl nese třetí hlavní cíl webu. Ukazuje, že projekci lze zkoušet stejně jako jiné vědecké tvrzení. Obsahuje alespoň jedno z následujících srovnání a přednostně obě:

- **Stejné modely proti měření za uplynulé období.** Uvedeme, jakou veličinu a které roky práce porovnala, co vyšlo a zda modely změnu podceňují, přeceňují, nebo zachycují v mezích nejistoty.
- **Starší projekce proti pozdějšímu vývoji.** Uvedeme, kdy byla projekce zveřejněna, co předpokládala o emisích, co se skutečně stalo a jak autoři srovnání oddělili chybu modelu od chyby v předpokládaných emisích.

Řekneme také, co z výsledku plyne pro hlavní odpověď. Pokud modely dosavadní změnu podceňují, čtenář se má dozvědět, kterým směrem to posouvá důvěru v budoucí čísla. Pokud měření umožnila rozpětí modelů zúžit, vysvětlíme, na jakém vztahu zúžení stojí. Srovnání ukážeme grafem, v němž jsou měření a výpočty ve stejné jednotce a vůči stejnému výchozímu období.

### 5.8 Kde se studie rozcházejí

Hlavní číslo má oporu nejméně ve dvou nezávislých původních pracích podle oddílu 6. V tomto oddíle je postavíme vedle sebe. Vysvětlíme, v čem se jejich postupy liší, co mají společné a zda se výsledky v mezích nejistoty shodují. Shoda prací, které sdílejí stejné modely nebo stejná vstupní data, má menší váhu než shoda nezávislých postupů, a čtenář se má dozvědět, o který případ jde.

Při rozporu neřadíme studie za sebe. Pojmenujeme, čeho se rozpor týká, čím jej autoři vysvětlují a jaké měření nebo výpočet by jej rozhodl. Odstavec o rozporu končí tím, co z něj plyne pro odpověď článku. U sporného odhadu uvedeme vedle jeho předpokladů také zveřejněné výhrady jiných autorů. Studie, které se liší definicí, výchozím rokem nebo scénářem, uvedeme v jedné srovnávací tabulce podle oddílu 7 a rozdíl ukážeme grafem.

### 5.9 Nejistoty

Před shrnutím stojí krátký souvislý odstavec o tom, na čem spolehlivost projekce závisí. Pojmenuje hlavní vlivy podle oddílu 2 a jejich význam pro závěr. Řekne také, které děje modely neobsahují a kterým směrem by jejich zahrnutí mohlo výsledek posunout, pokud to původní práce uvádějí. Oddíl má vždy nadpis „Na čem spolehlivost odpovědi závisí“. Za odstavcem následuje rozbalovací „Podrobný rozbor nejistot“ s limitem 600 slov podle [STYLE.md, oddílu 6](STYLE.md#6-přesnost-předpoklady-a-zdroje). Intervaly u konkrétních výsledků zůstávají ve výkladu u svých čísel.

### 5.10 Shrnutí

Shrnutí má nadpis „Shrnutí“ a stojí v rámečku s jednotnou sazbou. Obstojí při samostatném čtení. Odpoví na otázku z nadpisu hlavním výsledkem s rozpětím a podmínkou, připomene, co výsledek řídí, a řekne, jak výpočty obstály proti měření a nakolik se na odpověď dá spolehnout. Pokrývá všechny hlavní oddíly článku, nikoli jen první z nich. Neobsahuje číslo ani tvrzení, které ve výkladu chybí, a jeho čísla se shodují s tabulkami a grafy. Podstatná tvrzení mají citaci.

### 5.11 Podklady a propojení

Za shrnutím následuje oddíl „Zdroje a data“ vykreslený z katalogu. Obsahují právě ty zdroje, které článek cituje, včetně dat všech grafů. Katalogový popis, odkaz na pozorování a odkaz na mechanismus upravíme až podle hotového textu. Popis říká totéž co první odstavec článku a neslibuje nic, co v článku není.

## 6. Zdroje

Pro projekce platí [první pravidlo webu](CONTENT.md#primární-literatura) bez výjimky. Týká se čísel i výkladu.

- **Původní práce u každého tvrzení.** Hlavní výsledek, výklad fyziky i údaj uvedený jen pro souvislost dokládáme prací, ve které vznikl. Žádný odstavec nestojí pouze na zprávě IPCC nebo jiném souhrnu.
- **Souhrnná zpráva jako hodnocení.** Zprávu IPCC citujeme tam, kde uvádíme, jak obor výsledky souhrnně posoudil, a tam, kde zpráva sama provedla výpočet, který jinde zveřejněný není. V obou případech vedle ní rozebereme původní práce, ze kterých vychází. Odkaz obsahuje kapitolu a oddíl, obrázek nebo tabulku. Odkaz na celou kapitolu nestačí.
- **Žádné citace z druhé ruky.** Číslo, které studie sama přebírá v úvodu nebo v přehledu literatury, dohledáme v práci, kde vzniklo, a citujeme tu.
- **Dvě nezávislé práce pro hlavní číslo.** Každý hlavní výsledek opřeme o druhou původní práci s jiným postupem, jiným souborem modelů nebo jinými daty. Když druhá práce neexistuje, napíšeme to přímo u výsledku a omezíme podle toho závěr i shrnutí.
- **Vlastní výpočty webu.** U čísla, které jsme spočítali sami z veřejných dat, uvedeme, z kolika modelů, běhů nebo hodnot vychází, jak velkou nejistotu má a kde si čtenář stáhne data i skript. Výsledek jednoho běhu modelu za vlastnost modelu nevydáváme.
- **Zdroj, který text nepoužívá, do podkladů nepatří.** Práci, kterou jsme při rešerši našli a která by odpověď zpřesnila, do výkladu zapojíme, nebo ji z katalogu článku vyřadíme.

## 7. Jednotná čísla

Čísla z různých studií se v článku objevují ve stejné jednotce, vůči stejnému výchozímu období a pod stejnými názvy scénářů. Sjednocení je práce autora. Upozornění, že další studie počítá jinak, ji nenahrazuje, protože srovnání pak zůstává na čtenáři.

Před psaním zvolíme a v oddíle 5.2 zavedeme:

- **Jednu jednotku pro každou veličinu.** Příspěvek k hladině moře uvádíme například v celém článku v centimetrech. Výsledky v jiných jednotkách převedeme a původní hodnotu ponecháme v tabulce nebo v datech grafu.
- **Jedno výchozí období.** Změny vyjadřujeme vůči jednomu období, u globální teploty vůči letům 1850–1900. Výsledek s jiným výchozím obdobím převedeme, pokud převod dokládá měření nebo sama studie, a uvedeme použitý rozdíl se zdrojem. Dvacetiletý průměr a hodnotu pro jediný rok nezaměňujeme.
- **Jednu definici jevu.** Když studie definují sucho, vedro nebo zhroucení proudění různě, zvolíme pro hlavní výklad jednu definici. Ostatní výsledky uvedeme jako odpověď na příbuznou otázku a řekneme, čím se liší.
- **Jedny názvy scénářů.** Používáme názvy z následující tabulky a při prvním použití uvedeme označení v závorce.

| Označení | Název v článku |
| --- | --- |
| SSP1-1.9 | velmi nízké emise |
| SSP1-2.6, RCP2.6 | nízké emise |
| SSP2-4.5, RCP4.5 | střední emise |
| SSP3-7.0 | vysoké emise |
| SSP5-8.5, RCP8.5 | velmi vysoké emise |

Názvy scénářů SSP odpovídají dělení v šesté hodnoticí zprávě IPCC. Starší scénáře RCP řadíme ke stejnému názvu podle shodné hodnoty radiačního působení na konci století. Scénář RCP a scénář SSP se stejným číslem nejsou totožné, protože se liší průběhem emisí jednotlivých plynů a aerosolů. Když článek spojuje výsledky obou generací, řekne to a uvede, jak velký rozdíl mezi nimi původní práce zjistily. U scénáře mimo tabulku uvedeme jeho označení a hlavní předpoklad slovy.

Kód scénáře nepatří do prvního odstavce článku, tam stačí český název. Při prvním výskytu kód vysvětlíme slovy, například „střední emise, scénář SSP2-4.5“. Článek, který výklad kódů sám neobsahuje, odkáže na [tabulku scénářů v projekci globálního oteplení](https://klimatologie.eu/projekce/globalni-otepleni/#pet-scenaru).

**Rozpětí zapisujeme slovy a všude stejně.** Rozpětí od 5. do 95. percentilu je „prostředních 90 % výpočtů“, rozpětí od 17. do 83. percentilu „prostřední dvě třetiny výpočtů“. Při prvním výskytu použijeme celé znění a percentily nebo název z původní práce („velmi pravděpodobné rozpětí“) uvedeme v závorce, potom píšeme krátce „rozpětí“. Když rozpětí nevzniklo z počtu výpočtů, ale z odhadu pravděpodobnosti, napíšeme to, například „s pravděpodobností 90 % leží mezi“. Jiná rozpětí, třeba dvě směrodatné odchylky nebo nejnižší a nejvyšší model, pojmenujeme stejně konkrétně. Znak ± patří hlavně do tabulek a u každého použití je v téže větě, popisku nebo tabulce řečeno, co znamená.

Čísla, která sjednotit nelze, patří do jedné srovnávací tabulky v hlavním textu. Tabulka má sloupce pro studii, výsledek s rozpětím, veličinu a její definici, výchozí období, scénář, cílové období a význam rozpětí. Výsledek stojí hned za názvem studie. Tabulku vkládáme komponentou `StudyCardsTable`, která ji na telefonu ukáže jako karty bez posouvání do stran. Do jednoho grafu ani do jedné věty nedáváme vedle sebe hodnoty, které vznikly podle různých definic, jako by šlo o tutéž veličinu. Prahovou hodnotu z jedné studie nevynášíme proti průběhu, který jiná studie měřila nebo počítala jinak.

## 8. Grafy a grafiky jsou povinné

**Každý odhad, na kterém stojí odpověď článku nebo některého jeho oddílu, ukazujeme grafem, mapou nebo jinou grafikou.** Pravidlo nemá výjimku. Pokud původní práce vhodný obrázek nemá, pokud jej licence nedovoluje převzít nebo pokud by čtenáři bez odborné průpravy nebyl srozumitelný, postavíme vlastní graf z čísel, která práce zveřejnila v tabulkách, datových přílohách nebo veřejných archivech. Vlastní graf je u projekcí běžný postup, nikoli nouzové řešení. Odhad, ke kterému se nedostaneme k číslům ani takto, neneseme jako hlavní výsledek.

Článek má proto nejméně tyto obrazy:

1. **Hlavní výsledek.** Graf odpovědi na otázku z nadpisu se všemi scénáři nebo úrovněmi oteplení, o kterých článek mluví, a s rozpětím u každé hodnoty.
2. **Způsob výpočtu.** Schéma nebo graf k oddílu 5.4, který ukáže cestu od zadání k výsledku nebo vznik jednoho čísla.
3. **Každý další rozměr výsledku.** Průběh v čase jako časový graf, rozložení v prostoru jako mapa nebo graf podle oblastí, vývoj po roce 2100 jako samostatný graf.
4. **Srovnání s měřením.** Graf k oddílu 5.7 s měřením a výpočty ve stejné jednotce.
5. **Srovnání studií.** Graf rozpětí jednotlivých prací k oddílu 5.8. Když jej kvůli nesouměřitelným definicím postavit nelze, nahradí jej srovnávací tabulka podle oddílu 7 a článek řekne proč.

Při psaní osnovy navíc určíme místo, které si čtenář nejhůř představí, a obraz dáme tam. Bývá jím rozpor mezi studiemi, rozdíl mezi četností a intenzitou nebo vztah, o který se opírá zúžení rozpětí. Graf pouze u nejjednoduššího čísla požadavek nesplní.

Každý graf projekce splňuje tyto podmínky:

- **Ukazuje rozpětí.** Vedle střední hodnoty je vždy vidět rozptyl výsledků. Popisek říká, co rozpětí vyjadřuje podle oddílu 2 a z kolika modelů nebo výpočtů vzniklo.
- **Odlišuje měření od výpočtu.** Naměřená část průběhu a vypočtená část mají jiný styl čáry nebo značky a rozdíl je vysvětlen slovy. Barva sama nestačí.
- **Drží značení.** Stejný scénář má na celém webu stejnou barvu a stejný český název jako v textu: velmi nízké emise modrou `#2f6fa8`, nízké zelenomodrou `#096e73`, střední okrovou `#a56a12`, vysoké oranžovou `#c2571a` a velmi vysoké cihlovou `#8f2d1a`. Tyto barvy nedáváme jiné veličině, která by se se scénářem dala splést. Měření kreslíme tmavě a plnou čarou, výpočet barvou scénáře. Osy mají veličinu, jednotku a výchozí období.
- **Dá se přečíst bez textu.** Popisek vysvětlí osy, barvy, značky a to, co má čtenář porovnávat, podle [STYLE.md, oddílu 7](STYLE.md#7-členění-příklady-obrazy-a-podrobnosti). Alternativní text sdělí hlavní hodnoty slovy.
- **Je zapojen do výkladu.** Odstavec před grafem připraví, co v něm hledat, a odstavec za ním z něj vyvodí další krok. Graf nenahrazuje vysvětlení a text neopakuje všechna jeho čísla.
- **Dá se zkontrolovat.** U vlastního grafu nabídneme ke stažení data s původem každé hodnoty a skript, který graf vykreslil. Pod grafem je to jeden tichý řádek „data · skript“ (`FigureFiles`), úplný seznam souborů s formátem a velikostí má článek jednou v rozbalovací části „Data a postup pro zopakování“ (`FileList`). Zdroj uvádí původní práce, jejich licenci a to, že graf sestavila Klimatologie.eu, na vlastním řádku popisku (`FigureSource`). Hodnotu odečtenou z obrázku studie takto označíme a uvedeme přesnost odečtu.

Schémata a ilustrace způsobu výpočtu se řídí stejnými pravidly jako vysvětlující grafika v [MECHANISMS.md](MECHANISMS.md#vysvětlující-grafika-a-orientace-v-příběhu), včetně ověření popisků a čísel proti zdrojům a uvedení případného použití AI. Technické uložení a připojení grafů popisuje [docs/CONTENT-WORKFLOW.md, oddíly 7 a 9](docs/CONTENT-WORKFLOW.md#7-projekce-a-důsledky).

## 9. Odstavce

Pro odstavce platí [STYLE.md, oddíl 3](STYLE.md#3-pořadí-odstavce-a-tempo). U projekcí k němu přidáváme tato pravidla, protože se právě proti nim v hotových článcích chybovalo nejčastěji.

**Každý odstavec má své místo.** Odstavec přidává jeden krok řetězu z oddílu 3 a stojí tam, kde čtenář tento krok potřebuje. Jeho úlohu poznáme podle toho, že jej nelze vypustit ani přesunout, aniž by sousední odstavce přestaly navazovat. Odstavec, který lze beze ztráty přesunout kamkoli, v řetězu místo nemá a je třeba zjistit, které tvrzení má vlastně podpírat.

**Odstavec začíná tvrzením.** První věta řekne, co odstavec k výkladu přidává, a naváže na předchozí krok. Studie potom tvrzení dokládají uvnitř odstavce. Odstavec nezačíná jménem autora, názvem studie ani rokem vydání. Výjimkou je místo, kde je sama práce předmětem výkladu, například historicky první projekce v oddíle 5.7.

**Odstavec nese nejvýše pět čísel.** Do počtu patří každá hodnota, kterou má čtenář udržet v hlavě, včetně rozpětí a letopočtů vymezujících období. Jedno až dvě čísla nesou myšlenku odstavce. Ostatní patří do tabulky nebo grafu, na které odstavec odkáže. Věta, která vyjmenuje výsledek pro čtyři scénáře, je tabulka přepsaná do věty a jako tabulku ji také vysázíme.

**Výklad má jeden hlas.** Píšeme věcně a o výsledcích studií ve třetí osobě. První osobu množného čísla používáme pro vlastní výpočet nebo graf webu, aby čtenář poznal, co spočítali autoři studie a co my. Čísla v textu nezvýrazňujeme tučně. Řečnickou otázkou odstavec otevřeme jen tehdy, když na ni tentýž odstavec odpoví.

**Nový pojem dostane vysvětlení a čas.** Jednotku, statistickou veličinu nebo zkratku vysvětlíme při prvním použití na konkrétní hodnotě z článku. Vzorem je vysvětlení sverdrupu v článku o atlantické cirkulaci a směrodatné odchylky v článku o suchu.

## 10. Zakázané postupy

Následující postupy se v prvních projekcích opakovaly. V článku o projekci jsou zakázané. U každého je uvedeno, co platí místo něj.

1. **Odpověď až uprostřed článku.** Hlavní výsledek stojí v prvním odstavci podle oddílu 5.1.
2. **Výklad studii po studii.** Oddíl i odstavec vede tvrzení, studie je dokládají podle oddílů 3 a 9.
3. **Čísla v jednotkách, obdobích a definicích jednotlivých studií.** Čísla sjednotíme nebo je uvedeme v jedné srovnávací tabulce podle oddílu 7.
4. **Odstavec přeplněný čísly.** Odstavec má nejvýše pět čísel podle oddílu 9.
5. **Hlavní výsledek na jediné studii nebo na IPCC, číslo z druhé ruky, odkaz bez místa.** Platí oddíl 6.
6. **Článek bez srovnání s měřením nebo bez rozboru nejistot.** Obojí je povinnou částí podle oddílů 5.7 a 5.9.
7. **Odhad bez grafu a graf jen u nejjednoduššího čísla.** Platí oddíl 8.
8. **Nadpis, shrnutí, katalogový popis nebo podklady, které neodpovídají textu.** Mezititulek pojmenuje to, co oddíl skutečně obsahuje. Shrnutí pokrývá celý článek podle oddílu 5.10. Katalog upravíme podle oddílu 5.11.
9. **Dva způsoby psaní v jedné sekci.** Všechny projekce mají stavbu podle oddílu 5 a hlas podle oddílu 9.

Zakázané je také:

- vydávat dosavadní trend z měření za projekci nebo spojit jej s projekcí bez práce, která vztah dokládá,
- přisoudit scénáři pravděpodobnost, kterou mu původní práce nedává,
- srovnávat v grafu nebo ve větě hodnoty vzniklé podle různých definic,
- uvést vlastní výpočet bez počtu běhů či hodnot a bez nejistoty,
- začít článek větou, která pouze ohlašuje jeho obsah.

## 11. Kontrolní seznam

Seznam je povinnou součástí obsahové kontroly. Položku, kterou článek nesplňuje, opravíme. Nesplněnou položku nelze nahradit poznámkou při odevzdání.

### Před psaním

- [ ] Odpověď na otázku z nadpisu je zapsaná jednou větou s rozpětím a podmínkou.
- [ ] Osnova je řetěz tvrzení a u každého oddílu je zapsáno, co by bez něj v odpovědi chybělo.
- [ ] Je zvolená jedna jednotka, jedno výchozí období, jedna definice jevu a názvy scénářů podle oddílu 7.
- [ ] Každé hlavní číslo má druhou nezávislou původní práci, nebo je připravená věta, že neexistuje.
- [ ] Je dohledaná práce, která porovnává výpočty s měřením.
- [ ] Je dohledaná projekce pro Česko nebo střední Evropu, nebo je připravená věta, že chybí.
- [ ] Je sestaven seznam grafů podle oddílu 8 včetně místa, které si čtenář nejhůř představí, a pro každý graf jsou k dispozici čísla.

### Stavba a myšlenka

- [ ] První odstavec obsahuje hlavní výsledek s rozpětím, podmínkou, obdobím a výchozím stavem.
- [ ] Článek má všechny části podle oddílů 5.1 až 5.11, nebo na místě chybějící části říká, který podklad chybí.
- [ ] Nadpis, mezititulky a shrnutí přečtené samostatně dávají odpověď a cestu k ní.
- [ ] Každý mezititulek pojmenovává to, co jeho oddíl obsahuje.
- [ ] Článek má nejméně 4 000 slov a z toho nejméně 3 200 v hlavním textu.
- [ ] Kromě rozboru nejistot má článek nejvýše tři rozbalovací části.

### Odstavce a čísla

- [ ] U každého odstavce lze jednou větou říct, jaký krok přidává, a nelze jej beze ztráty přesunout.
- [ ] Žádný odstavec nezačíná jménem autora nebo názvem studie mimo výjimku z oddílu 9.
- [ ] Žádný odstavec nemá víc než pět čísel.
- [ ] Všechna čísla téže veličiny mají stejnou jednotku a výchozí období, ostatní jsou v jedné srovnávací tabulce.
- [ ] U každého rozpětí je řečeno, co vyjadřuje.
- [ ] Názvy scénářů odpovídají tabulce v oddíle 7 a jsou v celém článku stejné.
- [ ] První osoba množného čísla označuje jen vlastní výpočty a grafy webu.

### Zdroje

- [ ] Žádný odstavec nestojí jen na IPCC nebo jiném souhrnu.
- [ ] Žádné číslo není citované přes práci, která je sama přebírá.
- [ ] Každý odkaz na souhrnnou zprávu obsahuje oddíl, obrázek nebo tabulku.
- [ ] Vlastní výpočty mají uvedený počet modelů, běhů nebo hodnot a nejistotu.
- [ ] Sporný odhad má vedle sebe zveřejněné výhrady.
- [ ] Všechny zdroje splňují dostupnost podle [CONTENT.md](CONTENT.md).

### Grafy

- [ ] Každý odhad, na kterém stojí odpověď článku nebo oddílu, má graf, mapu nebo grafiku.
- [ ] Článek má graf hlavního výsledku, grafiku způsobu výpočtu, graf srovnání s měřením a graf nebo tabulku srovnání studií.
- [ ] Každý graf ukazuje rozpětí a odlišuje měření od výpočtu.
- [ ] Žádný graf nesrovnává hodnoty vzniklé podle různých definic.
- [ ] Scénáře mají ve všech grafech stejné barvy a názvy jako v textu.
- [ ] Vlastní grafy mají ke stažení data s původem a skript.

### Před zveřejněním

- [ ] Před shrnutím je krátký odstavec o nejistotách a rozbalovací rozbor do 600 slov.
- [ ] Shrnutí je v rámečku pod nadpisem „Shrnutí“, pokrývá všechny hlavní oddíly a říká, nakolik se na výsledek dá spolehnout.
- [ ] Čísla ve shrnutí, v textu, v tabulkách a v grafech se shodují.
- [ ] Katalogový popis odpovídá prvnímu odstavci a podklady obsahují právě citované zdroje.
- [ ] Odkazy na pozorování a mechanismus vedou na stejnou veličinu a stejný směr příčiny.
- [ ] Proběhly obě samostatné redakční kontroly podle [STYLE.md, oddílu 9](STYLE.md#9-dvě-samostatné-redakční-kontroly).

## 12. Redakční kontrola a připojení k webu

Obsah a čtivost kontrolujeme odděleně podle [STYLE.md, oddílu 9](STYLE.md#9-dvě-samostatné-redakční-kontroly). Obsahová kontrola projde kontrolní seznam z oddílu 11 a sleduje hlavní odpověď zpět k původním pracím, jejich datům a měřením, se kterými byly výpočty porovnány. Kontrola čtivosti projde řetěz tvrzení z oddílu 3 očima čtenáře bez odborné průpravy. Při odevzdání uvedeme konkrétní nalezené a opravené problémy.

Při úpravě staršího článku o projekci jej uvedeme do souladu s celým tímto standardem, nikoli jen s částí, které se úprava týká. Technické připojení článku, katalogový záznam a ukládání grafů popisuje [docs/CONTENT-WORKFLOW.md](docs/CONTENT-WORKFLOW.md#7-projekce-a-důsledky), kontroly a nasazení [docs/DEVELOPMENT.md](docs/DEVELOPMENT.md).
