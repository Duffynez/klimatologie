export type MethodCategory =
  | "Přímá měření"
  | "Laboratorní analýza"
  | "Dálkový průzkum"
  | "Přírodní archivy"
  | "Zpracování dat a vyhodnocování výsledků";

export type MeasurementMethod = {
  slug: string;
  title: string;
  category: MethodCategory;
  summary: string;
};

export const measurementMethods: MeasurementMethod[] = [
  {
    slug: "odporova-termometrie-a-termistory",
    title: "Odporová termometrie a termistory",
    category: "Přímá měření",
    summary: "Teplotu vzduchu, vody, půdy i sněhu měří čidlo, jehož elektrický odpor se s teplotou mění.",
  },
  {
    slug: "hygrometrie",
    title: "Hygrometrie",
    category: "Přímá měření",
    summary: "Vlhkost vzduchu, tedy množství vodní páry v něm, měří čidla na stanicích i na balonových sondách.",
  },
  {
    slug: "radiosondaz",
    title: "Radiosondáž",
    category: "Přímá měření",
    summary: "Teplotu, vlhkost, tlak a vítr vysoko nad zemí měří sonda, kterou balon vynáší do výšky kolem 30 kilometrů.",
  },
  {
    slug: "mereni-tlaku-a-hydrostaticke-vysky",
    title: "Měření tlaku a hydrostatické výšky",
    category: "Přímá měření",
    summary: "Hloubku v oceánu, výšku hladiny nebo výšku ve vzduchu lze určit z tlaku, který odpovídá tíze vody či vzduchu nad čidlem.",
  },
  {
    slug: "konduktometrie",
    title: "Konduktometrie",
    category: "Přímá měření",
    summary: "Slanost mořské vody se určuje podle toho, jak dobře voda vede elektrický proud, spolu s její teplotou a tlakem.",
  },
  {
    slug: "srazkomery-a-disdrometry",
    title: "Srážkoměry a disdrometry",
    category: "Přímá měření",
    summary: "Množství deště a sněhu měří srážkoměr, velikost a rychlost jednotlivých kapek a vloček měří disdrometr.",
  },
  {
    slug: "pobrezni-mereni-hladiny-a-vyskova-reference",
    title: "Pobřežní měření hladiny a výšková reference",
    category: "Přímá měření",
    summary: "Výšku mořské hladiny u pobřeží měří vodočet vůči pevným značkám na souši, takže ukazuje i její dlouhodobý vzestup nebo pokles.",
  },
  {
    slug: "mereni-vysky-hustoty-a-vodni-hodnoty-snehu",
    title: "Měření výšky, hustoty a vodní hodnoty sněhu",
    category: "Přímá měření",
    summary: "Kolik vody je uloženo ve sněhu, se zjišťuje změřením jeho výšky a zvážením odebraného vzorku.",
  },
  {
    slug: "terenni-mereni-bilance-ledovcu",
    title: "Terénní měření bilance ledovců",
    category: "Přímá měření",
    summary: "Kolik sněhu a ledu na ledovci přibylo nebo ubylo, ukazují tyče ukotvené v ledu, sněhové sondy a odběry sněhu.",
  },
  {
    slug: "mereni-hloubky-sezonniho-rozmrzani",
    title: "Měření hloubky sezónního rozmrzání",
    category: "Přímá měření",
    summary: "Jak hluboko v létě rozmrzne půda nad trvale zmrzlou vrstvou, se měří kovovou sondou nebo teploměry ve vrtu.",
  },
  {
    slug: "standardizovane-fenologicke-pozorovani",
    title: "Standardizované fenologické pozorování",
    category: "Přímá měření",
    summary: "Kdy raší listy, kvetou květy a dozrávají plody, zapisují pozorovatelé podle společných pravidel, aby šla místa i roky porovnat.",
  },
  {
    slug: "plynova-chromatografie",
    title: "Plynová chromatografie",
    category: "Laboratorní analýza",
    summary: "Množství metanu, oxidu dusného a dalších plynů ve vzduchu zjišťuje přístroj, který směs nejprve rozdělí na jednotlivé složky.",
  },
  {
    slug: "absorpcni-spektroskopie",
    title: "Absorpční spektroskopie plynů",
    category: "Laboratorní analýza",
    summary: "Množství CO₂, metanu a vodní páry ve vzduchu se měří podle toho, kolik světla vybraných vlnových délek vzorek pohltí.",
  },
  {
    slug: "hmotnostni-a-izotopova-spektrometrie",
    title: "Hmotnostní a izotopová spektrometrie",
    category: "Laboratorní analýza",
    summary: "Koloběh vody, původ uhlíku a minulé klima se zkoumají podle poměru lehčích a těžších atomů téhož prvku ve vzorku.",
  },
  {
    slug: "spektrofotometrie",
    title: "Spektrofotometrie roztoků",
    category: "Laboratorní analýza",
    summary: "Kyselost mořské vody se přesně měří podle barvy přidaného barviva, tedy podle toho, kolik světla roztok pohltí.",
  },
  {
    slug: "potenciometrie",
    title: "Potenciometrie",
    category: "Laboratorní analýza",
    summary: "Kyselost vody, tedy pH, se měří z elektrického napětí mezi dvěma elektrodami ponořenými do vzorku.",
  },
  {
    slug: "titrace",
    title: "Titrace",
    category: "Laboratorní analýza",
    summary: "Kolik kyseliny dokáže mořská voda vázat, se zjišťuje tak, že se do vzorku po dávkách přidává kyselina známé koncentrace.",
  },
  {
    slug: "coulometrie",
    title: "Coulometrie",
    category: "Laboratorní analýza",
    summary: "Množství uhlíku rozpuštěného v mořské vodě se určuje z elektrického náboje, který se spotřebuje při chemické reakci.",
  },
  {
    slug: "opticke-a-multispektralni-snimkovani",
    title: "Optické a multispektrální snímkování",
    category: "Dálkový průzkum",
    summary: "Rozsah sněhu, ledovců a zeleně ukazují družicové snímky pořízené zvlášť v několika pásmech viditelného a infračerveného světla.",
  },
  {
    slug: "fotogrammetrie-a-porovnavani-vyskovych-modelu",
    title: "Fotogrammetrie a porovnávání výškových modelů",
    category: "Dálkový průzkum",
    summary: "Výšku povrchu ledovce a změnu jeho objemu lze vypočítat ze snímků téhož místa pořízených z různých směrů a v různých letech.",
  },
  {
    slug: "mereni-radiacnich-toku",
    title: "Měření radiačních toků",
    category: "Dálkový průzkum",
    summary: "Kolik energie povrch Země zářením přijímá a kolik vydává, měří přístroje na pozemních stanicích a na družicích.",
  },
  {
    slug: "pasivni-infracervena-radiometrie",
    title: "Pasivní infračervená radiometrie",
    category: "Dálkový průzkum",
    summary: "Teplotu pevniny, hladiny oceánu a oblaků měří družice podle tepelného záření, které tyto povrchy samy vydávají.",
  },
  {
    slug: "pasivni-mikrovlnna-radiometrie",
    title: "Pasivní mikrovlnná radiometrie",
    category: "Dálkový průzkum",
    summary: "Plochu mořského ledu sledují družice podle mikrovln, které voda a led samy vydávají, a to i v noci a přes oblaka.",
  },
  {
    slug: "aktivni-radarove-mereni",
    title: "Radarové měření srážek a struktury sněhu a ledu",
    category: "Dálkový průzkum",
    summary: "Kde a jak silně prší a jaké vrstvy se skrývají v ledovci, ukazuje radar podle vln, které vyšle a které se k němu vrátí.",
  },
  {
    slug: "lidar-a-laserove-mereni-vzdalenosti",
    title: "Lidarové měření atmosféry a vegetace",
    category: "Dálkový průzkum",
    summary: "Výšku oblaků, vrstvy drobných částic ve vzduchu a výšku lesa měří přístroj podle návratu krátkých laserových záblesků.",
  },
  {
    slug: "radarova-a-laserova-altimetrie",
    title: "Radarová a laserová altimetrie",
    category: "Dálkový průzkum",
    summary: "Výšku hladiny moře a povrchu ledu měří družice podle doby, za kterou se k ní vrátí vyslaný radarový nebo laserový signál.",
  },
  {
    slug: "radarova-interferometrie-a-sledovani-pohybu-povrchu",
    title: "Radarová interferometrie a sledování pohybu povrchu",
    category: "Dálkový průzkum",
    summary: "Rychlost tečení ledovců a pomalé poklesy a zdvihy souše se měří porovnáním radarových snímků téhož místa z různých dnů.",
  },
  {
    slug: "druzicova-gravimetrie",
    title: "Družicová gravimetrie",
    category: "Dálkový průzkum",
    summary: "Úbytek ledu v Grónsku a Antarktidě a změny zásob vody na pevnině měří dvojice družic podle změn zemské přitažlivosti.",
  },
  {
    slug: "radiove-zakryty-gnss",
    title: "Rádiové zákryty GNSS",
    category: "Dálkový průzkum",
    summary: "Teplotu a hustotu vzduchu v různých výškách lze vypočítat z toho, jak atmosféra ohýbá a zpožďuje signál navigačních družic.",
  },
  {
    slug: "pozemni-mereni-vodni-pary-pomoci-gnss",
    title: "Pozemní měření vodní páry pomocí GNSS",
    category: "Dálkový průzkum",
    summary: "Množství vodní páry nad stanicí se určuje z toho, o kolik se při průchodu vzduchem zpozdí signál navigačních družic.",
  },
  {
    slug: "ledova-jadra-a-analyza-uzavreneho-vzduchu",
    title: "Ledová jádra a analýza uzavřeného vzduchu",
    category: "Přírodní archivy",
    summary: "Složení vzduchu a teplotu za statisíce let uchovává led z vrtů v ledovcích, v jehož bublinkách zůstal dávný vzduch.",
  },
  {
    slug: "sedimentarni-jadra-a-stratigrafie",
    title: "Sedimentární jádra a stratigrafie",
    category: "Přírodní archivy",
    summary: "Minulé změny klimatu a oceánu se čtou z vrstev usazenin na dně moří a jezer, které se odeberou a seřadí podle stáří.",
  },
  {
    slug: "dendrochronologie",
    title: "Dendrochronologie",
    category: "Přírodní archivy",
    summary: "Letokruhy stromů umožňují určit stáří dřeva na rok přesně a odhadnout teplotu nebo vláhu v době, kdy strom rostl.",
  },
  {
    slug: "koralova-sclerochronologie",
    title: "Korálová sclerochronologie",
    category: "Přírodní archivy",
    summary: "Minulou teplotu a složení mořské vody lze vyčíst z růstových vrstev korálových koster a z jejich chemického složení.",
  },
  {
    slug: "krapniky-a-jeskynni-sedimenty",
    title: "Krápníky a jeskynní sedimenty",
    category: "Přírodní archivy",
    summary: "Minulé srážky a průsak vody do podzemí zaznamenávají vrstvy krápníků, u kterých se určuje stáří a chemické složení.",
  },
  {
    slug: "pylova-analyza-a-mikrofosilie",
    title: "Pylová analýza a mikrofosilie",
    category: "Přírodní archivy",
    summary: "Jaké rostliny kdysi v krajině rostly a jaké tam bylo klima, ukazují pylová zrna uchovaná v usazeninách na dně jezer.",
  },
  {
    slug: "izotopova-paleotermometrie",
    title: "Izotopová paleotermometrie",
    category: "Přírodní archivy",
    summary: "Teplotu dávných moří lze odhadnout z poměru lehčích a těžších atomů kyslíku ve schránkách mořských organismů.",
  },
  {
    slug: "chemicke-a-biologicke-paleoteplomery",
    title: "Chemické a biologické paleoteploměry",
    category: "Přírodní archivy",
    summary: "Minulou teplotu moře lze odhadnout z látek, které si vytvořily řasy, a ze složení schránek zachovaných v usazeninách.",
  },
  {
    slug: "radiometricke-a-expozicni-datovani",
    title: "Radiometrické a expoziční datování",
    category: "Přírodní archivy",
    summary: "Stáří dřeva, krápníků, korálů a ledovcem odkrytých skal se určuje z radioaktivních atomů a ze stop kosmického záření.",
  },
  {
    slug: "rekonstrukce-teploty-z-vrtu",
    title: "Rekonstrukce teploty z vrtů",
    category: "Přírodní archivy",
    summary: "Jak se v minulých staletích měnila teplota zemského povrchu, lze odvodit z dnešních teplot v různých hloubkách vrtu.",
  },
  {
    slug: "kontrola-kvality-a-homogenizace",
    title: "Kontrola kvality a homogenizace",
    category: "Zpracování dat a vyhodnocování výsledků",
    summary: "Chybné údaje a skoky způsobené výměnou přístroje nebo přesunem stanice se hledají a opravují, aby šla různá období porovnat.",
  },
  {
    slug: "prostorove-zpracovani-a-plosne-prumery",
    title: "Prostorové zpracování a plošné průměry",
    category: "Zpracování dat a vyhodnocování výsledků",
    summary: "Průměr pro region nebo celou Zemi vzniká z měření na jednotlivých místech tak, že každá část mapy dostane váhu podle své plochy.",
  },
  {
    slug: "analyza-casovych-zmen-a-extremu",
    title: "Analýza časových změn a extrémů",
    category: "Zpracování dat a vyhodnocování výsledků",
    summary: "Jak rychle se teplota nebo srážky mění a jak často překračují zvolenou hranici, se počítá z dlouhých záznamů denních měření.",
  },
  {
    slug: "vycisleni-a-prenos-nejistoty",
    title: "Vyčíslení a přenos nejistoty",
    category: "Zpracování dat a vyhodnocování výsledků",
    summary: "Jak přesný je naměřený nebo vypočtený výsledek, říká nejistota, která se skládá z nejistot všech vstupních údajů.",
  },
  {
    slug: "asimilace-dat-a-reanalyzy",
    title: "Asimilace dat a reanalýzy",
    category: "Zpracování dat a vyhodnocování výsledků",
    summary: "Souvislé mapy minulého počasí od 19. století vznikají spojením dobových měření s fyzikálním modelem atmosféry.",
  },
];

export const methodCategories: MethodCategory[] = [
  "Přímá měření",
  "Laboratorní analýza",
  "Dálkový průzkum",
  "Přírodní archivy",
  "Zpracování dat a vyhodnocování výsledků",
];

export function methodBySlug(slug: string) {
  return measurementMethods.find((method) => method.slug === slug);
}
