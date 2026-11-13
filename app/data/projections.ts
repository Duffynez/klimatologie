export type ProjectionReference = {
  slug: string;
  label: string;
  anchor?: string;
};

type ProjectionTopic = {
  id: string;
  title: string;
  summary: string;
  observations?: readonly ProjectionReference[];
  mechanisms?: readonly ProjectionReference[];
  consequence?: { id: string; label: string };
  needed?: string;
};

type ProjectionGroup = {
  id: string;
  title: string;
  topics: readonly ProjectionTopic[];
};

export const modelEvaluationReferences = {
  observations: [
    { slug: "gmst", label: "Teplotní výkyv po erupci Pinatuba", anchor: "pinatubo" },
    { slug: "slunecni-zareni", label: "Měřené změny slunečního příkonu", anchor: "pozorovani" },
  ],
  mechanisms: [
    { slug: "sopecne-aerosoly", label: "Příčina ochlazení po erupci", anchor: "jak-mechanismus-funguje" },
    { slug: "slunecni-promenlivost", label: "Reakce klimatu na sluneční cyklus", anchor: "mechanismus" },
  ],
} satisfies Record<"observations" | "mechanisms", readonly ProjectionReference[]>;

export const projectionGroups: readonly ProjectionGroup[] = [
  {
    id: "teplota-a-atmosfera",
    title: "Teplota a atmosféra",
    topics: [
      {
        id: "globalni-teplota",
        title: "Globální teplota do roku 2100",
        summary: "Jak se podle vývoje emisí mění víceletý průměr globální teploty? Kdy může oteplení vůči období 1850–1900 dosáhnout 1,5 °C nebo 2 °C?",
        observations: [
          { slug: "gmst", label: "Globální teplota u povrchu", anchor: "pozorovani" },
          { slug: "tepelny-obsah-oceanu", label: "Přírůstek energie v klimatickém systému", anchor: "souvislost-s-bilanci" },
        ],
        mechanisms: [
          { slug: "energeticka-bilance-zeme", label: "Přebytek energie a oteplování", anchor: "nerovnovaha-a-teplota" },
          { slug: "radiacni-pusobeni-sklenikovych-plynu", label: "Vliv CO₂ na tepelné záření", anchor: "mechanismus" },
        ],
      },
      {
        id: "rozlozeni-oteplovani",
        title: "Rozložení oteplování na Zemi",
        summary: "Jak se liší změna povrchové teploty nad pevninou a oceánem, mezi zeměpisnými šířkami a mezi ročními obdobími?",
        observations: [
          { slug: "gmst", label: "Povrchová teplota nad pevninou a oceánem", anchor: "globalni-vypocet" },
          { slug: "ubytek-arktickeho-ledu", label: "Odraz slunečního záření v Arktidě", anchor: "odrazivost-arktidy" },
        ],
        mechanisms: [
          { slug: "odrazivost-snehu-a-ledu-jako-zpetna-vazba", label: "Zpětná vazba sněhu a ledu", anchor: "mechanismus" },
          { slug: "pohlcovani-a-presun-tepla-oceanem", label: "Přesun tepla v Jižním oceánu", anchor: "jak-mechanismus-funguje" },
        ],
      },
      {
        id: "vlny-veder",
        title: "Vlny veder, tropické noci a vlhké horko",
        summary: "Jak se mění četnost, délka a intenzita veder a kolik nocí zůstává teplých? Jak výsledky ovlivní započtení vlhkosti vzduchu?",
        observations: [
          { slug: "vlny-veder", label: "Hranice a délka vlny veder", anchor: "hranice-a-trvani" },
          { slug: "narust-vlhkosti", label: "Vlhkost atmosféry", anchor: "pozorovani" },
        ],
        mechanisms: [{ slug: "mechanismy-vln-veder", label: "Oteplování, proudění a půdní voda", anchor: "mechanismus" }],
        consequence: { id: "vedra-a-zdravi", label: "Vedra a návštěvy pohotovostí" },
      },
      {
        id: "mrazy-a-studene-vlny",
        title: "Studené vlny a mrazy",
        summary: "Jak se mění nejnižší denní teploty, počet mrazových dnů a délka období mezi posledním jarním a prvním podzimním mrazem?",
        observations: [{ slug: "vlny-veder", label: "Denní teplotní záznamy a prahy", anchor: "hranice-a-trvani" }],
        needed: "Pro srovnání jsou potřeba historické ukazatele mrazů a studených vln.",
      },
      {
        id: "teplota-stratosfery",
        title: "Teplota atmosféry podle výšky",
        summary: "Jak se mění teplota v dolní atmosféře a ve stratosféře při různém vývoji skleníkových plynů a ozonu?",
        observations: [{ slug: "stratosfericke-ochlazovani", label: "Teplota stratosféry v antarktickém jaře", anchor: "antarkticke-jaro" }],
        mechanisms: [{ slug: "zmeny-ozonu-ve-stratosfere", label: "Vliv ozonu a CO₂ nad Antarktidou", anchor: "jak-mechanismus-funguje" }],
      },
      {
        id: "vlhkost-atmosfery",
        title: "Vlhkost atmosféry",
        summary: "Jak se mění množství vodní páry a jak se vyvíjí relativní vlhkost u povrchu a ve vyšších vrstvách?",
        observations: [{ slug: "narust-vlhkosti", label: "Množství vodní páry a relativní vlhkost", anchor: "pozorovani" }],
        mechanisms: [{ slug: "vodni-para-jako-zpetna-vazba", label: "Zpětná vazba vodní páry", anchor: "mechanismus" }],
      },
      {
        id: "oblacnost-a-zareni",
        title: "Oblačnost a záření",
        summary: "Jak se při oteplování mění množství a výška oblaků, sluneční záření u povrchu a tepelná energie unikající do vesmíru?",
        observations: [{ slug: "oblaka-a-radiacni-bilance", label: "Družicová měření záření a oblaků", anchor: "vysledky" }],
        mechanisms: [{ slug: "oblaka-a-jejich-klimaticke-zpetne-vazby", label: "Zpětná vazba oblaků", anchor: "mechanismus" }],
      },
    ],
  },
  {
    id: "srazky-a-voda",
    title: "Srážky a voda na pevnině",
    topics: [
      {
        id: "sezonni-srazky",
        title: "Sezónní srážky a monzuny",
        summary: "Jak se mění úhrny v jednotlivých ročních obdobích a začátek, délka nebo vydatnost monzunových dešťů?",
        observations: [{ slug: "srazky-a-privalove-srazky", label: "Měření a výpočet úhrnů srážek", anchor: "ukazatele" }],
        mechanisms: [{ slug: "termodynamika-a-dynamika-srazek", label: "Rozdíly mezi oblastmi a obdobími", anchor: "oblasti-a-obdobi" }],
        needed: "Pro monzuny jsou potřeba regionální záznamy dešťů a proudění.",
      },
      {
        id: "silne-srazky",
        title: "Přívalové a vícedenní srážky",
        summary: "Jak se mění četnost a velikost vysokých úhrnů za hodinu, den nebo několik dní? Jaké časové měřítko model zachytí?",
        observations: [{ slug: "srazky-a-privalove-srazky", label: "Hodinové, denní a vícedenní úhrny", anchor: "ukazatele" }],
        mechanisms: [{ slug: "termodynamika-a-dynamika-srazek", label: "Proč se intenzita liší od úhrnu", anchor: "mechanismus" }],
      },
      {
        id: "sucho",
        title: "Sucho a půdní vlhkost",
        summary: "Jak dlouho mohou trvat období s málem srážek, suchou půdou nebo nízkými průtoky a kde se mohou překrývat?",
        observations: [{ slug: "srazky-a-privalove-srazky", label: "Pozorované úhrny srážek", anchor: "pozorovani" }],
        mechanisms: [{ slug: "mechanismy-vln-veder", label: "Vztah výparu, teploty a půdní vody", anchor: "energie-a-voda" }],
        needed: "Sucho v půdě a řekách vyžaduje také měření půdní vlhkosti a průtoků.",
      },
      {
        id: "prutoky-a-podzemni-voda",
        title: "Odtok, průtoky a podzemní voda",
        summary: "Jak se mění množství a sezónní průběh vody, která odtéká řekami nebo doplňuje podzemní zásoby?",
        observations: [{ slug: "snehova-pokryvka-a-permafrost", label: "Vývoj zásoby vody ve sněhu v povodí", anchor: "mereni-kaweah" }],
        mechanisms: [{ slug: "vznik-a-zanik-snehove-pokryvky-na-sousi", label: "Tání sněhu a načasování odtoku", anchor: "mechanismus" }],
        consequence: { id: "snih-a-letni-prutoky", label: "Zimní sníh a letní průtoky v Česku" },
        needed: "Pro výsledek je třeba doplnit měření průtoků a podzemních vod a popis vodní bilance povodí.",
      },
      {
        id: "ricni-a-privalove-povodne",
        title: "Říční a přívalové povodně",
        summary: "Jak se může měnit četnost vysokých průtoků a zaplavování po přívalovém dešti? Jak do výpočtu vstupuje stav půdy a tvar povodí?",
        observations: [{ slug: "srazky-a-privalove-srazky", label: "Srážková měření pro výpočet odtoku", anchor: "ukazatele" }],
        consequence: { id: "povoden-v-krnove", label: "Rozliv povodně v Krnově" },
        needed: "Pro ověření odtoku jsou potřeba měřené průtoky při povodních a vysvětlení, jak se srážka mění v odtok.",
      },
    ],
  },
  {
    id: "proudeni-a-boure",
    title: "Proudění vzduchu, bouře a souběh extrémů",
    topics: [
      {
        id: "vitr-a-drahy-nizi",
        title: "Větry a dráhy tlakových níží",
        summary: "Jak se mění průměrná rychlost větru a kudy v různých ročních obdobích procházejí tlakové níže?",
        mechanisms: [{ slug: "vnitrni-promenlivost-atmosfery-a-oceanu", label: "Přirozené kolísání proudění" }],
        needed: "Historické srovnání vychází z měření větru, map tlaku a záznamů drah tlakových níží.",
      },
      {
        id: "el-nino-a-la-nina",
        title: "El Niño a La Niña",
        summary: "Co modely ukazují o budoucím kolísání teploty rovníkového Pacifiku a jak se mohou měnit srážky během těchto epizod?",
        observations: [{ slug: "gmst", label: "Teplotní výkyvy v globálním záznamu", anchor: "zpomaleni-2002-2012" }],
        mechanisms: [{ slug: "vnitrni-promenlivost-atmosfery-a-oceanu", label: "Výměna energie mezi atmosférou a oceánem" }],
        needed: "Pro přímé srovnání je třeba doplnit záznamy teplot a srážek v rovníkovém Pacifiku.",
      },
      {
        id: "tropicke-cyklony",
        title: "Tropické cyklony",
        summary: "Jak se podle oceánské oblasti mění počet cyklon, jejich dráhy, síla větru a množství srážek?",
        needed: "Podkladem jsou historické dráhy a záznamy intenzity spolu s vysvětlením vzniku a zesilování cyklon.",
      },
      {
        id: "vichrice-mirnych-sirek",
        title: "Vichřice mírných šířek",
        summary: "Jak se mohou měnit silné nárazy větru a srážky při tlakových nížích v Evropě a dalších oblastech mírných šířek?",
        needed: "Podkladem jsou měření nárazů větru, dráhy tlakových níží a výklad vzniku vichřic.",
      },
      {
        id: "bourky-kroupy-a-tornada",
        title: "Silné bouřky, kroupy a tornáda",
        summary: "Jak se mění podmínky pro silné bouřky a kde modely dokážou přímo zachytit jednotlivé jevy?",
        observations: [{ slug: "srazky-a-privalove-srazky", label: "Radarová měření srážek", anchor: "radar" }],
        needed: "Pro kroupy a tornáda je třeba doplnit vlastní záznamy a vysvětlit podmínky jejich vzniku.",
      },
      {
        id: "soubeh-extremu-a-pozary",
        title: "Souběh extrémů a počasí příznivé pro požáry",
        summary: "Jak často může nastat vedro současně se suchem a silným větrem? Jak se promění četnost povodní s více příčinami?",
        observations: [
          { slug: "vlny-veder", label: "Pozorované vlny veder", anchor: "pozorovani" },
          { slug: "srazky-a-privalove-srazky", label: "Pozorované srážkové extrémy", anchor: "pozorovani" },
        ],
        mechanisms: [{ slug: "mechanismy-vln-veder", label: "Souběh oteplování a vysychání půdy", anchor: "mechanismus" }],
        needed: "Pro společné vyhodnocení jsou potřeba časově sladěné záznamy jednotlivých jevů.",
      },
    ],
  },
  {
    id: "ocean",
    title: "Oceán",
    topics: [
      {
        id: "teplo-v-oceanu",
        title: "Teplota a obsah tepla v oceánu",
        summary: "Jak rychle se ohřívá voda u hladiny a kolik tepla přibývá v různých částech oceánu a v různých hloubkách?",
        observations: [{ slug: "tepelny-obsah-oceanu", label: "Rozložení ohřevu podle hloubky", anchor: "hloubkovy-obraz" }],
        mechanisms: [{ slug: "pohlcovani-a-presun-tepla-oceanem", label: "Přenos a ukládání tepla v Jižním oceánu", anchor: "jak-mechanismus-funguje" }],
      },
      {
        id: "morske-vlny-veder",
        title: "Mořské vlny veder",
        summary: "Jak často a na jak dlouho může teplota mořské hladiny překračovat hranici určenou z místních historických dat?",
        observations: [{ slug: "gmst", label: "Jak se měří teplota mořské hladiny", anchor: "mereni-oceanu" }],
        needed: "Pro porovnání s modelem jsou potřeba denní teploty hladiny a vymezení mořské vlny veder.",
      },
      {
        id: "oceanske-proudeni",
        title: "Oceánské proudění v Atlantiku a dalších oceánech",
        summary: "Jak se může měnit přenos tepla oceánem? Příkladem je atlantická meridionální cirkulace (AMOC), soustava proudů, která přenáší vodu mezi severem a jihem i mezi povrchem a hloubkou.",
        observations: [{ slug: "tepelny-obsah-oceanu", label: "Příjem a ukládání tepla v Jižním oceánu", anchor: "jizni-ocean" }],
        mechanisms: [{ slug: "pohlcovani-a-presun-tepla-oceanem", label: "Příklad přenosu tepla prouděním", anchor: "jak-mechanismus-funguje" }],
        needed: "Pro Atlantik je třeba doplnit měření transportu vody a výklad toho, co pohání tamní cirkulaci.",
      },
      {
        id: "slanost-vrstveni-a-kyslik",
        title: "Slanost, vrstvení a kyslík v oceánu",
        summary: "Jak se mění slanost, promíchávání vody mezi hloubkami a koncentrace rozpuštěného kyslíku?",
        observations: [{ slug: "tepelny-obsah-oceanu", label: "Profily teploty a slanosti", anchor: "mereni-profilu" }],
        mechanisms: [{ slug: "pohlcovani-a-presun-tepla-oceanem", label: "Promíchávání vrstev vody", anchor: "zanorovani" }],
        needed: "Pro vývoj kyslíku jsou potřeba jeho vlastní měření a výklad výměny s atmosférou a spotřeby v oceánu.",
      },
      {
        id: "okyselovani-oceanu",
        title: "Okyselování oceánu",
        summary: "Jak se podle vývoje emisí mění pH u hladiny a v hloubce a kde se změny projevují dříve?",
        observations: [{ slug: "acidifikace-oceanu", label: "Pozorovaný vývoj pH a chemie mořské vody", anchor: "pozorovani" }],
        mechanisms: [{ slug: "pohlcovani-co2-oceanem-a-uhlicitanova-chemie", label: "Jak přísun CO₂ snižuje pH", anchor: "mechanismus" }],
      },
    ],
  },
  {
    id: "snih-led-a-permafrost",
    title: "Sníh, led a permafrost",
    topics: [
      {
        id: "arkticky-morsky-led",
        title: "Arktický mořský led",
        summary: "Jak se mění průměrná zářijová plocha ledu? Kdy v simulacích poprvé klesá pod milion km² a jak často se taková září opakují?",
        observations: [{ slug: "ubytek-arktickeho-ledu", label: "Měsíční plocha ledu z družic", anchor: "plocha-pro-prisouzeni" }],
        mechanisms: [
          { slug: "vznik-tani-a-pohyb-morskeho-ledu", label: "Růst, tání a pohyb ker", anchor: "jak-mechanismus-funguje" },
          { slug: "odrazivost-snehu-a-ledu-jako-zpetna-vazba", label: "Odrazivost sněhu a ledu", anchor: "mechanismus" },
        ],
        consequence: { id: "ledni-medvedi-na-sousi", label: "Lední medvědi na souši" },
      },
      {
        id: "antarkticky-morsky-led",
        title: "Antarktický mořský led",
        summary: "Jak se v jednotlivých částech Jižního oceánu může měnit sezónní plocha ledu a v čem se výsledky modelů liší?",
        observations: [{ slug: "tepelny-obsah-oceanu", label: "Změny teploty v Jižním oceánu", anchor: "jizni-ocean" }],
        mechanisms: [{ slug: "pohlcovani-a-presun-tepla-oceanem", label: "Proudění a ukládání tepla kolem Antarktidy", anchor: "jak-mechanismus-funguje" }],
        needed: "Pro srovnání s projekcí je třeba doplnit družicový záznam antarktického ledu.",
      },
      {
        id: "snehova-sezona",
        title: "Sněhová sezóna a led na řekách a jezerech",
        summary: "Jak se mění délka sezóny, množství vody uložené ve sněhu a doba zamrznutí řek a jezer?",
        observations: [{ slug: "snehova-pokryvka-a-permafrost", label: "Plocha, trvání a vodní hodnota sněhu", anchor: "vlastnosti-snehu" }],
        mechanisms: [{ slug: "vznik-a-zanik-snehove-pokryvky-na-sousi", label: "Přibývání a ubývání sněhu", anchor: "mechanismus" }],
        needed: "Pro zamrzání řek a jezer jsou potřeba záznamy ledových jevů na sladké vodě.",
      },
      {
        id: "silne-snezeni-a-ledovka",
        title: "Silné sněžení, ledovka a laviny",
        summary: "Jak se mění četnost silného sněžení a mrznoucího deště? Jak se mohou měnit podmínky pro laviny v různých nadmořských výškách?",
        observations: [{ slug: "snehova-pokryvka-a-permafrost", label: "Staniční měření deště a sněhu", anchor: "skupenstvi-srazek" }],
        mechanisms: [{ slug: "vznik-a-zanik-snehove-pokryvky-na-sousi", label: "Teplota, skupenství srážek a sníh", anchor: "mechanismus" }],
        needed: "Pro ledovku a laviny jsou potřeba vlastní záznamy a popis podmínek jejich vzniku.",
      },
      {
        id: "horske-ledovce",
        title: "Horské ledovce",
        summary: "Kolik hmoty mohou ztratit ledovce v jednotlivých pohořích a jak se může měnit jejich příspěvek k hladině moře?",
        observations: [{ slug: "ustup-ledovcu", label: "Změna hmotnosti a ústup ledovců", anchor: "pozorovani" }],
        mechanisms: [{ slug: "hmotnostni-bilance-horskych-ledovcu", label: "Sněžení, tání a roční bilance", anchor: "rocni-bilance" }],
      },
      {
        id: "ledove-prikrovy",
        title: "Ledové příkrovy Grónska a Antarktidy",
        summary: "Jak se může měnit hmotnost obou příkrovů? Co ve výpočtu určuje sněžení, tání povrchu a odtok ledu do moře?",
        observations: [{ slug: "nestabilita-prikrovu", label: "Změna hmotnosti z družicových měření", anchor: "pozorovani" }],
        mechanisms: [{ slug: "hmotnostni-bilance-a-dynamika-ledovych-prikrovu", label: "Povrchová bilance a odtok ledu", anchor: "jak-mechanismus-funguje" }],
      },
      {
        id: "permafrost",
        title: "Rozmrzání permafrostu",
        summary: "Jak se mění teplota dlouhodobě zmrzlé půdy a jak hluboko může v létě rozmrzat její svrchní vrstva?",
        observations: [{ slug: "snehova-pokryvka-a-permafrost", label: "Teplota permafrostu ve vrtech", anchor: "teplota-permafrostu" }],
        mechanisms: [{ slug: "prenos-tepla-do-pudy-a-tani-permafrostu", label: "Přenos tepla, sníh a voda v půdě", anchor: "jak-mechanismus-funguje" }],
        consequence: { id: "permafrost-a-stavby", label: "Rozmrzající půda pod stavbami" },
      },
    ],
  },
  {
    id: "hladina-a-pobrezi",
    title: "Hladina moře a pobřeží",
    topics: [
      {
        id: "globalni-hladina-more",
        title: "Globální hladina moře",
        summary: "O kolik se může zvednout globální hladina a jak k tomu přispívají rozpínání oceánu, tání pevninského ledu a změny zásob vody na pevnině?",
        observations: [{ slug: "gmsl", label: "Kontrola bilance globální hladiny", anchor: "bilance-hladiny" }],
        mechanisms: [
          { slug: "tepelna-roztaznost-morske-vody", label: "Tepelná roztažnost vody" },
          { slug: "bilance-globalni-hladiny-more", label: "Příspěvky ke změně hladiny" },
        ],
      },
      {
        id: "mistni-hladina-more",
        title: "Místní hladina vůči pevnině",
        summary: "Jak se bude hladina měnit v konkrétním přístavu, když se mění výška mořské hladiny i výška samotné pevniny?",
        observations: [{ slug: "gmsl", label: "Měření hladiny na pobřežních stanicích", anchor: "pobrezni-mereni" }],
        mechanisms: [{ slug: "bilance-globalni-hladiny-more", label: "Proč se změna mezi pobřežími liší" }],
      },
      {
        id: "extremni-hladiny-a-pobrezi",
        title: "Extrémní hladiny, zaplavování a eroze pobřeží",
        summary: "Jak se mění četnost překročení kritické výšky vody? Jak se do projekce promítají příliv, bouře a pohyb pobřežních sedimentů?",
        observations: [{ slug: "gmsl", label: "Pozorování hladiny vůči souši", anchor: "pobrezni-mereni" }],
        needed: "Pro jednotlivá pobřeží jsou potřeba záznamy extrémních hladin, vln a vývoje pobřežní čáry.",
      },
    ],
  },
  {
    id: "uhlik-a-ovzdusi",
    title: "Skleníkové plyny, uhlík a ovzduší",
    topics: [
      {
        id: "sklenikove-plyny",
        title: "Koncentrace CO₂, metanu a oxidu dusného",
        summary: "Jak se předpokládané emise těchto plynů promítají do jejich množství v atmosféře v příštích desetiletích?",
        observations: [{ slug: "atmosfericka-koncentrace-co2", label: "Měřený vývoj koncentrace CO₂", anchor: "pozorovani" }],
        mechanisms: [{ slug: "puvod-rustu-atmosferickeho-co2", label: "Zdroje a pohlcování CO₂", anchor: "mechanismus" }],
        needed: "Pro metan a oxid dusný je třeba doplnit samostatná měření, zdroje a způsoby odbourávání.",
      },
      {
        id: "uhlikovy-cyklus",
        title: "Uhlík v atmosféře, pevnině a oceánu",
        summary: "Kolik vypuštěného CO₂ může zůstat ve vzduchu a kolik převezmou oceán, vegetace a půda? Jak bilanci ovlivní uhlík uvolněný z rozmrzající půdy?",
        observations: [
          { slug: "atmosfericka-koncentrace-co2", label: "Měřená koncentrace CO₂ v atmosféře", anchor: "pozorovani" },
          { slug: "acidifikace-oceanu", label: "Změna zásoby uhlíku pod hladinou", anchor: "zasoba-uhliku" },
        ],
        mechanisms: [{ slug: "puvod-rustu-atmosferickeho-co2", label: "Bilance zdrojů a pohlcování CO₂", anchor: "mechanismus" }],
      },
      {
        id: "aerosoly-a-ovzdusi",
        title: "Aerosoly, přízemní ozon a ovzduší",
        summary: "Jak se při různých emisích a změnách počasí mohou vyvíjet jemné částice a přízemní ozon? Kde se mohou měnit podmínky pro prachové bouře?",
        observations: [{ slug: "stopy-v-oblacich", label: "Měřený vliv částic na oblačnost", anchor: "vysledky" }],
        mechanisms: [{ slug: "prumyslove-aerosoly-a-oblaka", label: "Jak částice mění kapky a záření" }],
        needed: "Pro kvalitu ovzduší jsou potřeba i měření koncentrací u země a výklad chemie přízemního ozonu.",
      },
    ],
  },
  {
    id: "stabilizace-a-dlouhodoby-vyvoj",
    title: "Stabilizace klimatu a vývoj po roce 2100",
    topics: [
      {
        id: "uhlikovy-rozpocet",
        title: "Zbývající uhlíkový rozpočet",
        summary: "Kolik CO₂ lze podle výpočtu ještě vypustit při zvolené teplotní hranici a pravděpodobnosti jejího dodržení?",
        observations: [{ slug: "gmst", label: "Pozorovaný vývoj globální teploty", anchor: "pozorovani" }],
        mechanisms: [
          { slug: "puvod-rustu-atmosferickeho-co2", label: "Emise a akumulace CO₂", anchor: "mechanismus" },
          { slug: "radiacni-pusobeni-sklenikovych-plynu", label: "Vliv CO₂ na tepelné záření", anchor: "mechanismus" },
        ],
      },
      {
        id: "cista-nula-co2",
        title: "Teplota po dosažení čisté nuly CO₂",
        summary: "Jak se může měnit globální teplota poté, co se lidské emise CO₂ vyrovnají jeho odstraňování lidskou činností?",
        observations: [{ slug: "tepelny-obsah-oceanu", label: "Pozorovaný přírůstek tepla v oceánu", anchor: "pozorovani" }],
        mechanisms: [
          { slug: "energeticka-bilance-zeme", label: "Bilance energie a reakce oceánu", anchor: "nerovnovaha-a-teplota" },
          { slug: "puvod-rustu-atmosferickeho-co2", label: "Pohlcování CO₂ pevninou a oceánem", anchor: "mechanismus" },
        ],
      },
      {
        id: "prekroceni-teplotni-hranice",
        title: "Dočasné překročení teplotní hranice",
        summary: "Jak se liší průběh oteplování při dřívějším snížení emisí a při pozdějším odstraňování CO₂ z atmosféry? Jak rychle reagují oceán a led?",
        observations: [
          { slug: "gmst", label: "Globální teplotní záznam", anchor: "pozorovani" },
          { slug: "tepelny-obsah-oceanu", label: "Rozložení tepla podle hloubky", anchor: "hloubkovy-obraz" },
        ],
        mechanisms: [
          { slug: "puvod-rustu-atmosferickeho-co2", label: "Výměna uhlíku mezi vzduchem, pevninou a oceánem", anchor: "mechanismus" },
          { slug: "pohlcovani-a-presun-tepla-oceanem", label: "Přenos tepla pod hladinu", anchor: "zanorovani" },
        ],
      },
      {
        id: "klima-po-roce-2100",
        title: "Oceán, led a hladina moře v dalších staletích",
        summary: "Jak dlouho se mohou měnit oceán, ledové příkrovy a hladina moře poté, co se povrchová teplota ustálí?",
        observations: [
          { slug: "tepelny-obsah-oceanu", label: "Obsah tepla v oceánu", anchor: "pozorovani" },
          { slug: "nestabilita-prikrovu", label: "Hmotnost ledových příkrovů", anchor: "pozorovani" },
        ],
        mechanisms: [
          { slug: "pohlcovani-a-presun-tepla-oceanem", label: "Ukládání tepla pod hladinou", anchor: "zanorovani" },
          { slug: "hmotnostni-bilance-a-dynamika-ledovych-prikrovu", label: "Odtok ledu a ústup příkrovu", anchor: "linie-ukotveni" },
        ],
      },
      {
        id: "body-zvratu",
        title: "Body zvratu, náhlé a obtížně vratné změny",
        summary: "Za jakých podmínek se může urychlit ústup ledových příkrovů nebo prudce změnit proudění v Atlantiku? Jak se zkoumají prahy a krajní průběhy?",
        observations: [{ slug: "nestabilita-prikrovu", label: "Změny po rozpadu ledového šelfu Larsen B", anchor: "larsen-b" }],
        mechanisms: [{ slug: "hmotnostni-bilance-a-dynamika-ledovych-prikrovu", label: "Podmínky zesilující ústup ledu", anchor: "linie-ukotveni" }],
        needed: "Pro další případy je třeba vymezit samostatné důkazy a podmínky, například pro proudění v Atlantiku a změny tropických lesů.",
      },
    ],
  },
  {
    id: "ziva-priroda",
    title: "Sezónní jevy v živé přírodě",
    topics: [
      {
        id: "kveteni-a-tah-ptaku",
        title: "Kvetení a tah ptáků",
        summary: "Jak lze z projekcí teploty a dalších podmínek odhadnout změnu doby kvetení nebo tahu u vybraných druhů?",
        observations: [{ slug: "fenologicke-posuny", label: "Záznamy kvetení a ptačího tahu", anchor: "pozorovani" }],
        mechanisms: [{ slug: "biologicke-mechanismy-fenologickych-zmen", label: "Vliv teploty, délky dne a potravy", anchor: "jak-mechanismus-funguje" }],
        consequence: { id: "hnizdeni-a-potrava", label: "Hnízdění sýkor a dostupnost potravy" },
      },
    ],
  },
];
