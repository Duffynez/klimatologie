type ArticleLink = { href: string; label: string };

export type ConsequenceTopic = {
  id: string;
  title: string;
  question?: string;
  description: string;
  articleHref?: string;
  observation: ArticleLink;
  mechanism: ArticleLink;
  study?: {
    title: string;
    summary: string;
    sources: { id: string; label: string }[];
  };
};

type ConsequenceArea = {
  id: string;
  title: string;
  groups: { id: string; title: string; topics: ConsequenceTopic[] }[];
};

const rainfall = {
  href: "/pozorovani/srazky-a-privalove-srazky/#ukazatele",
  label: "Jak se počítá množství srážek",
};
const rainDistribution = {
  href: "/mechanismy/termodynamika-a-dynamika-srazek/#oblasti-a-obdobi",
  label: "Jak počet deštivých dnů ovlivňuje celkové množství srážek",
};
const drySoilAndHeat = {
  href: "/mechanismy/mechanismy-vln-veder/#energie-a-voda",
  label: "Proč vysychání půdy zesiluje vedro",
};

// Původní ID témat, která se stala součástí širšího článku. Starší odkazy
// /dusledky/#id a /dusledky/#tema-id vedou na nástupnické téma.
export const legacyTopicIds: Record<string, string> = {
  "povoden-v-krnove": "povodne",
  "nizka-voda-a-plavba-na-labi": "nizka-voda-a-ricni-plavba",
  "hnizdeni-a-potrava": "posun-jara-a-souhra-druhu",
  "okyselovani-more-a-ustrice": "okyselovani-more-a-schranky",
  "ledni-medvedi-na-sousi": "zvirata-bez-morskeho-ledu",
};

export const consequenceAreas: ConsequenceArea[] = [
  {
    id: "zdravi-a-sidla",
    title: "Zdraví a sídla",
    groups: [
      {
        id: "lidske-zdravi",
        title: "Lidské zdraví",
        topics: [
          {
            id: "vedra-a-zdravi",
            title: "Vedra a návštěvy pohotovostí",
            articleHref: "/dusledky/vedra-a-zdravi/",
            question: "O kolik víc lidí přichází za veder na pohotovost a s čím?",
            description: "Článek ukazuje Ostravsko v červnu 2026, českou záchranku podle věku, Evropu a svět, účinek výstrah, vývoj, podíl oteplování a výhled.",
            observation: { href: "/pozorovani/vlny-veder/#vedra-v-cesku", label: "Jak v Česku přibývá tropických dnů" },
            mechanism: { href: "/mechanismy/mechanismy-vln-veder/#predpoved-2021", label: "Jak oteplení zesílilo tuto vlnu veder" },
            study: {
              title: "Ostravsko 29. června 2026",
              summary: "Při 37,4 °C v Mošnově měla záchranka téměř 120 pacientů s kolapsem, závratí nebo dehydratací. V běžný den bývá kolapsů nejvýš deset.",
              sources: [
                { id: "DOC_ZZSMSK_Rekord_Cerven_2026", label: "Zpráva záchranky" },
                { id: "WEB_iROZHLAS_Kolapsy_Cerven_2026", label: "Běžný počet kolapsů" },
                { id: "DATA_CHMU_Denni_Maxima", label: "Měření ČHMÚ" },
              ],
            },
          },
          {
            id: "umrti-v-horkych-dnech",
            title: "Úmrtí v horkých dnech",
            articleHref: "/dusledky/umrti-v-horkych-dnech/",
            question: "Kolik lidí umírá kvůli horku a co o tom rozhoduje?",
            description: "V Česku umírá kvůli horku několik set lidí za běžné léto a přes tisíc za léta nejteplejší. Článek ukazuje, koho horko ohrožuje nejvíc, co následek zmenšuje a jaký podíl na něm má oteplení způsobené člověkem.",
            observation: { href: "/pozorovani/vlny-veder/#hranice-a-trvani", label: "Podle čeho se pozná vlna veder" },
            mechanism: { href: "/mechanismy/mechanismy-vln-veder/#teplotni-posun", label: "Proč může přibýt horkých dnů za sebou" },
            study: {
              title: "Třináct srpnových dnů v Česku",
              summary: "Od 3. do 15. srpna 2015 zemřelo v Česku 4 351 lidí. Denní počet úmrtí z přirozených příčin byl průměrně o 20,4 % vyšší, než vědci očekávali pro stejné dny bez vlny veder.",
              sources: [
                { id: "DATA_UZIS_Denni_Umrti", label: "Původní denní počty" },
                { id: "DOI_10_3390_ijerph14121562", label: "Srovnání vln veder v Česku" },
                { id: "DATA_Dusledky_Umrti_Horko_2026", label: "Odhad po letech 2005–2026" },
                { id: "DOI_10_1038_s44360_026_00209_8", label: "Podíl oteplování v českých městech" },
              ],
            },
          },
        ],
      },
      {
        id: "povodne-a-zivot-na-pobrezi",
        title: "Záplavy",
        topics: [
          {
            id: "povodne",
            title: "Povodně a jejich následky",
            articleHref: "/dusledky/povodne/",
            question: "Kolik obětí a škod způsobují povodně, co je zmenšuje a co přidává oteplování?",
            description: "V září 2024 zemřelo v Česku při povodni nejméně sedm lidí a škoda 68 miliard korun byla v cenách téhož roku asi poloviční proti rokům 1997 a 2002. O následcích rozhoduje, co stojí vodě v cestě a zda jsou lidé připravení. Bez oteplování způsobeného člověkem by vrcholy řek byly podle modelů v průměru o 14 až 22 % nižší.",
            observation: { href: "/pozorovani/srazky-a-privalove-srazky/#pozorovani", label: "Měření vydatných srážek" },
            mechanism: { href: "/mechanismy/termodynamika-a-dynamika-srazek/#mechanismus", label: "Co určuje intenzitu deště" },
            study: {
              title: "Krnov v září 2024",
              summary: "Opava dosáhla 595 cm a v zaplavené ploše stálo 1 881 domů. Voda zasáhla 81 ze 103 městských bytových domů, přímo zatopených bytů město evidovalo 58. Bez vlivu člověka by vrchol řeky vyšel o 12 až 18 % nižší.",
              sources: [
                { id: "DATA_CHMU_Hydrologie_Historicka", label: "Hodinová hladina Opavy" },
                { id: "DATA_CSU_Povodne_Krnov_2024", label: "Domy v zaplavené ploše" },
                { id: "DATA_VUV_Rozliv_Povodne_2024", label: "Mapa rozlivu" },
                { id: "DOC_Krnov_Mestske_Domy_2024", label: "Krnovský soupis domů" },
                { id: "DOI_10_1126_sciadv_aef7703", label: "Vliv oteplování na průtoky" },
              ],
            },
          },
          {
            id: "priliv-v-pobreznich-ulicich",
            title: "Příliv v pobřežních ulicích",
            articleHref: "/dusledky/priliv-v-pobreznich-ulicich/",
            question: "Jak často zaplaví ulici obyčejný příliv a proč takových dnů přibývá?",
            description: "V Benátkách přibylo dnů s vodou na nejnižších místech z 39 na 94 za rok. O počtu rozhoduje výška ulice nad obvyklým přílivem, takže i několik centimetrů moře navíc znamená desítky dnů. Bez vzestupu hladiny způsobeného člověkem by jich byla méně než polovina.",
            observation: { href: "/pozorovani/gmsl/#pobrezni-mereni", label: "Měření výšky moře na pobřeží" },
            mechanism: { href: "/mechanismy/bilance-globalni-hladiny-more/#mistni-hladina", label: "Proč se vzestup hladiny liší pobřeží od pobřeží" },
            study: {
              title: "Benátky od roku 1983",
              summary: "Hladina od 80 centimetrů, při níž začíná stát voda na náměstí svatého Marka, přicházela v letech 1983 až 1992 v 39 dnech za rok. V letech 2014 až 2023 to bylo 94 dnů. Se stejným počasím a neměnnou průměrnou hladinou by dnů nepřibylo.",
              sources: [
                { id: "DATA_GESLA_4_1", label: "Hodinová měření hladiny" },
                { id: "WEB_ISPRA_Acque_Alte", label: "Počet vysokých přílivů" },
                { id: "DOI_10_5194_nhess_21_2705_2021", label: "Záplavy a bouře v Benátkách" },
                { id: "DOI_10_1126_sciadv_adz3595", label: "Vliv člověka na vysokou hladinu" },
              ],
            },
          },
        ],
      },
      {
        id: "budovy-energie-a-doprava",
        title: "Budovy a doprava",
        topics: [
          {
            id: "vytapeni-a-chlazeni-domu",
            title: "Vytápění a chlazení domů",
            articleHref: "/dusledky/vytapeni-a-chlazeni-domu/",
            question: "Kolik energie ušetří teplejší zimy na topení a kolik přidají horká léta na chlazení?",
            description: "České domácnosti spotřebují na topení asi dvěstěkrát víc energie než na chlazení. Spotřebu určuje hlavně venkovní chlad, potom zateplení domu a nastavená teplota. Oteplování způsobené člověkem snížilo potřebu topit přibližně o desetinu.",
            observation: { href: "/pozorovani/gmst/#mereni-vzduchu", label: "Měření venkovní teploty na stanicích" },
            mechanism: { href: "/mechanismy/mechanismy-vln-veder/#mechanismus", label: "Jak se mění síla a trvání letních veder" },
            study: {
              title: "Plyn v únoru 2024 a 2025",
              summary: "V rekordně teplém únoru 2024 spotřebovaly české domácnosti a služby 2,3 miliardy kilowatthodin plynu. O rok později, při téměř obvyklé únorové teplotě, to bylo 3,3 miliardy.",
              sources: [
                { id: "DATA_Eurostat_NRG_CB_GASM", label: "Měsíční spotřeba plynu" },
                { id: "DATA_Eurostat_NRG_CHDD", label: "Denostupně podle měsíců" },
                { id: "DATA_Eurostat_NRG_D_HHQ", label: "Energie domácností podle účelu" },
                { id: "DATA_Dusledky_Vytapeni_Chlazeni_2026", label: "Vlastní výpočty a skripty" },
              ],
            },
          },
          {
            id: "nizka-voda-a-ricni-plavba",
            title: "Nízká voda a říční plavba",
            articleHref: "/dusledky/nizka-voda-a-ricni-plavba/",
            question: "Kolik nákladu lodě uvezou, když v řece klesne voda?",
            description: "V roce 2018 ležela hladina Labe v Ústí nad Labem 226 dnů na úrovni, při které velké lodě přestávají jezdit. Článek sleduje nízkou vodu na Labi od roku 1888, následky na Rýně, Dunaji, Mississippi a v Amazonii, účinek přehrad a podíl oteplování.",
            observation: { href: "/pozorovani/snehova-pokryvka-a-permafrost/#zasoba-v-povodich", label: "Březnová zásoba vody ve sněhu v povodích severní polokoule" },
            mechanism: rainDistribution,
            study: {
              title: "Kolik unese loď při malém ponoru",
              summary: "Nizozemští vědci sestavili ze 157 lodních osvědčení výpočet nákladu při různé hloubce. Tanker běžný na Rýně uveze při plném ponoru 2 679 tun, při nejmenším provozním ponoru 1,4 metru jen 318 tun.",
              sources: [
                { id: "DOI_10_18757_ejtir_2020_20_3_3981", label: "Náklad lodí při nízké vodě" },
                { id: "DOI_10_1016_j_crm_2023_100578", label: "Skutečné plavby na Rýně v letech 2010–2020" },
              ],
            },
          },
          {
            id: "permafrost-a-stavby",
            title: "Stavby na rozmrzající půdě",
            articleHref: "/dusledky/permafrost-a-stavby/",
            question: "Co se děje s domy, potrubím a silnicemi, když pod nimi rozmrzá půda?",
            description: "V aljašské obci Point Lay mělo v roce 2022 potíže kvůli změnám zmrzlé půdy 51 z 54 prohlédnutých domů. Rozhoduje množství ledu v půdě a to, zda ji stavba chladí, nebo ohřívá. Podíl oteplování na počtu poškozených domů vyčíslený není.",
            observation: { href: "/pozorovani/snehova-pokryvka-a-permafrost/#snih-a-teplota-pudy", label: "Rozmrzání a sesedání půdy na Aljašce" },
            mechanism: { href: "/mechanismy/prenos-tepla-do-pudy-a-tani-permafrostu/#jak-mechanismus-funguje", label: "Jak teplo proniká do zmrzlé půdy" },
            study: {
              title: "Domy a propady v aljašské obci Point Lay",
              summary: "Prohlídka v dubnu 2022 našla závažné potíže u 40 z 54 domů. Podle leteckých snímků se do deseti metrů od silnic a domů do roku 2019 propadlo 36 % povrchu, padesát až sto metrů od nich 9 %. Před stavbou obce to bylo na obou místech 5 až 6 %.",
              sources: [
                { id: "DOC_Peirce_2023_Point_Lay", label: "Prohlídka domů" },
                { id: "DOI_10_1088_2752_664X_adf1ac", label: "Studie v Point Lay" },
                { id: "DOI_10_18739_A2Z892H2J", label: "Data o změnách terénu" },
                { id: "DOI_10_1088_1748_9326_ac8ec2", label: "Lidský vliv na teplotu permafrostu" },
              ],
            },
          },
        ],
      },
    ],
  },
  {
    id: "voda-a-zemedelstvi",
    title: "Voda a zemědělství",
    groups: [
      {
        id: "voda-v-ceske-krajine",
        title: "Voda v české krajině",
        topics: [
          {
            id: "snih-a-letni-prutoky",
            title: "Zimní sníh a letní průtoky řek",
            articleHref: "/dusledky/snih-a-letni-prutoky/",
            question: "O kolik méně vody teče řekami po zimě s málo sněhem a jak dlouho to vydrží?",
            description: "Po zimě s málo sněhem teče českými horskými řekami v dubnu a květnu asi o polovinu méně vody než po zimě bohaté. V létě rozhoduje hlavně déšť. Článek ukazuje rekordně nízkou Vydru v roce 2025, rozdíly mezi horami, zkušenosti Alp a Kalifornie, účinek nádrží, lidský vliv na sníh a výhled.",
            observation: { href: "/pozorovani/snehova-pokryvka-a-permafrost/#zasoba-v-povodich", label: "Zásoba vody ve sněhu" },
            mechanism: { href: "/mechanismy/vznik-a-zanik-snehove-pokryvky-na-sousi/#teplota-a-tani", label: "Jak teplota mění sníh a dobu tání" },
            study: {
              title: "Deset českých horských řek v letech 1981–2025",
              summary: "Podle vlastního výpočtu z dat ČHMÚ je průtok po nejchudší čtvrtině zim v dubnu a květnu o 51 % nižší než po nejbohatší. Při stejném dešti je celé léto slabší o 12 %.",
              sources: [
                { id: "DATA_CHMU_Prutoky_Historicka", label: "Denní průtoky ČHMÚ" },
                { id: "DOI_10_5194_hess_24_3475_2020", label: "Studie 59 českých povodí" },
              ],
            },
          },
          {
            id: "sucho-a-voda-ve-studnich",
            title: "Sucho a voda ve studních",
            articleHref: "/dusledky/sucho-a-voda-ve-studnich/",
            question: "Kdy sucho vyprázdní studnu a kdo přijde o vodu první?",
            description: "V říjnu 2026 měly téměř tři čtvrtiny mělkých vrtů v Česku hladinu, jaká bývá jen asi v 15 % případů. Článek ukazuje cestu od suchého jara ke dnu studny, nejohroženější domy, zkušenosti Německa, Kalifornie a dalších zemí, podíl oteplování a výhled.",
            observation: rainfall,
            mechanism: drySoilAndHeat,
            study: {
              title: "Mělké vrty v letech 1971–2026",
              summary: "Podle vlastního výpočtu z dat ČHMÚ byla hladina v roce 2026 nízko v průměru v 58 % z 278 mělkých vrtů. V roce 2018 to bylo 55 %, v obyčejném roce kolem 15 %.",
              sources: [
                { id: "DATA_CHMU_Podzemni_Vody", label: "Denní hladiny podle vrtů" },
                { id: "DATA_Dusledky_Sucho_Studny_2026", label: "Výpočet a seznam vrtů" },
              ],
            },
          },
        ],
      },
      {
        id: "uroda-a-potraviny",
        title: "Úroda",
        topics: [
          {
            id: "jarni-mraz-v-sadech",
            title: "Jarní mráz a úroda",
            articleHref: "/dusledky/jarni-mraz-v-sadech/",
            question: "Kolik úrody vezme jarní mráz a co o tom rozhoduje?",
            description: "Po mrazech v dubnu 2024 sklidily české sady 35 % obvyklého množství ovoce. O ztrátě rozhoduje, zda mráz zastihne otevřený květ a zda má plodina náhradu. Oteplování kvetení uspíšilo a zároveň zmírnilo mrazivé noci, v Česku se oba vlivy přibližně vyrovnaly.",
            observation: { href: "/pozorovani/fenologicke-posuny/#terenni-pozorovani", label: "Jak se zaznamenává doba kvetení" },
            mechanism: { href: "/mechanismy/biologicke-mechanismy-fenologickych-zmen/#jak-mechanismus-funguje", label: "Co určuje, kdy se pupen otevře" },
            study: {
              title: "Kropený a nekropený sad v Polsku",
              summary: "Po mrazu 16. května 2015 daly kropené jabloně v jednom sadu 22,2 a 8,3 kilogramu na strom. Nekropené stromy v témže sadu daly 3,3 a 0,6 kilogramu.",
              sources: [{ id: "DOI_10_14597_infraeco_2017_3_2_086", label: "Průběh mrazu a sklizeň obou skupin stromů" }],
            },
          },
          {
            id: "horko-sucho-a-vynos-psenice",
            title: "Horko, sucho a výnos pšenice",
            articleHref: "/dusledky/horko-sucho-a-vynos-psenice/",
            question: "Kolik zrna berou pšenici horko a sucho a co ztrátu zmenší?",
            description: "V pražském pokusu vzalo sucho od kvetení 41 % výnosu, v celém Česku chybělo v roce 2018 asi 12 %. Nejvíc zrna ubírá souběh teplého a suchého května s červnem, rozhoduje i půda a závlaha. Podíl změny klimatu na české sklizni zatím nikdo nevyčíslil.",
            observation: { href: "/pozorovani/vlny-veder/#mereni-teploty", label: "Měření nejvyšších a nejnižších denních teplot" },
            mechanism: drySoilAndHeat,
            study: {
              title: "Pšenice Rebel v Praze-Ruzyni",
              summary: "V roce 2018 sklidili vědci z parcel, které od kvetení chránil před vydatnějším deštěm přístřešek, 4,12 tuny zrna na hektar. Na kontrolních parcelách stejné odrůdy byl výnos 7,03 tuny a se závlahou 8,19 tuny na hektar.",
              sources: [{ id: "DOI_10_3390_agronomy12122941", label: "Výnosy a teplota porostu jednotlivých variant" }],
            },
          },
        ],
      },
    ],
  },
  {
    id: "ziva-priroda",
    title: "Živá příroda",
    groups: [
      {
        id: "lesy-a-volne-zijici-zivocichove",
        title: "Na souši",
        topics: [
          {
            id: "sucho-a-odumirani-smrku",
            title: "Sucho a odumírání smrků",
            articleHref: "/dusledky/sucho-a-odumirani-smrku/",
            question: "Kolik smrků odumírá po suchých a teplých letech a proč některé porosty přežijí?",
            description: "V roce 2020 se v Česku vytěžilo 26,2 milionu m³ dřeva napadeného hmyzem, dvaadvacetkrát víc než v průměru let 2000–2014. Článek sleduje cestu od sucha přes oslabený strom ke kůrovci, srovnává porosty i země a ukazuje účinek smíšeného lesa, podíl oteplování a výhled.",
            observation: rainfall,
            mechanism: drySoilAndHeat,
            study: {
              title: "Kůrovcová kalamita 2018–2021 v Česku",
              summary: "Za čtyři roky se kvůli hmyzu vytěžilo 80,4 milionu m³ dřeva. V české krajině bez velké vichřice kůrovec za tutéž dobu zasáhl 40,6 % zásoby smrku.",
              sources: [
                { id: "DATA_CSU_Nahodila_Tezba", label: "Roční tabulka těžby ČSÚ" },
                { id: "DOI_10_1007_s10980_025_02125_w", label: "Studie české krajiny" },
              ],
            },
          },
          {
            id: "posun-jara-a-souhra-druhu",
            title: "Posun jara a souhra druhů",
            articleHref: "/dusledky/posun-jara-a-souhra-druhu/",
            question: "Co se stane, když se jaro rostlin a zvířat posune různě?",
            description: "Na jaře 2018 měly sasanky pod českými buky jen devět dní na světle místo obvyklých třiadvaceti. Podobně se rozcházejí sýkory a housenky. Opožděná mláďata na to doplácejí, početnost celých druhů se ale většinou drží.",
            observation: { href: "/pozorovani/fenologicke-posuny/#pozorovani", label: "Posuny sezónních jevů u rostlin a ptáků" },
            mechanism: { href: "/mechanismy/biologicke-mechanismy-fenologickych-zmen/#jak-mechanismus-funguje", label: "Jak prostředí mění načasování sezónních jevů" },
            study: {
              title: "Sýkory koňadry v parku Hoge Veluwe",
              summary: "V letech 2001 až 2020 potřebovala mláďata nejvíc potravy průměrně sedm dní po vrcholu housenek. Hnízda opožděná o 15 až 20 dní měla asi polovinu obvyklého počtu potomků, kteří později sami zahnízdili. Počet sýkor přitom kvůli nesouladu neklesal.",
              sources: [
                { id: "DOI_10_1098_rspb_2021_1337", label: "Studie hnízdění a potravy" },
                { id: "DOI_10_5061_dryad_f1vhhmgx6", label: "Data z Hoge Veluwe" },
                { id: "DOI_10_1126_science_1232870", label: "Nesoulad a růst populace" },
                { id: "DATA_CHMU_Fenologie", label: "Česká fenologická data" },
              ],
            },
          },
        ],
      },
      {
        id: "morsky-zivot",
        title: "Moře a mořský led",
        topics: [
          {
            id: "beleni-a-obnova-koralu",
            title: "Bělení a obnova korálových útesů",
            articleHref: "/dusledky/beleni-a-obnova-koralu/",
            question: "Kolik korálů útes po mořském vedru ztratí a stihne se obnovit, než přijde další?",
            description: "Severní část Velkého bariérového útesu ztratila po mořském vedru roku 2024 čtvrtinu živých korálů. Obnova útesů trvá zpravidla 6 až 12 let a těžká vybělení přicházejí v kratších odstupech.",
            observation: { href: "/pozorovani/tepelny-obsah-oceanu/#mereni-profilu", label: "Měření teploty vody v různých hloubkách" },
            mechanism: { href: "/mechanismy/pohlcovani-a-presun-tepla-oceanem/#pres-hladinu", label: "Jak oceán přijímá a ztrácí teplo na hladině" },
            study: {
              title: "Vybělené kolonie na útesu One Tree",
              summary: "Potápěči sledovali v roce 2024 v rezervaci na jihu Velkého bariérového útesu 462 kolonií po dobu 161 dnů. Do dubna jich zbělalo 370. V červenci bylo z vybělených kolonií 53 % mrtvých a 16 % zotavených.",
              sources: [
                { id: "DOI_10_1002_lol2_10456", label: "Studie útesu One Tree" },
                { id: "DOI_10_1007_s00338_026_02829_8", label: "Pokryv korálů na celém Velkém bariérovém útesu" },
              ],
            },
          },
          {
            id: "okyselovani-more-a-schranky",
            title: "Okyselování moře a život se schránkami",
            articleHref: "/dusledky/okyselovani-more-a-schranky/",
            question: "Komu kyselejší mořská voda poškodí schránku a jak se tomu brání chovy?",
            description: "Líheň v Oregonu vyrobila v roce 2008 jen čtvrtinu obvyklého počtu ústřičích larev, když do ní přitékala voda chudá na uhličitany. Článek sleduje ústřice, slávky, plovoucí plže i kraby, moře nejblíž Česku, ochranu líhní, podíl lidských emisí a výhled.",
            observation: { href: "/pozorovani/acidifikace-oceanu/#casovy-zaznam", label: "Dlouhodobá měření kyselosti mořské vody" },
            mechanism: { href: "/mechanismy/pohlcovani-co2-oceanem-a-uhlicitanova-chemie/#mechanismus", label: "Co se ve vodě mění s přibývajícím oxidem uhličitým" },
            study: {
              title: "Larvy v 64 směsích vody",
              summary: "Američtí vědci chovali larvy ústřic a slávek dva dny ve vodě s různým obsahem oxidu uhličitého a uhličitanů. V nejchudší vodě se normálně vyvinula čtvrtina ústřičích larev, v dobře nasycené přes devět desetin.",
              sources: [
                { id: "DOI_10_1594_PANGAEA_934173", label: "Data ze všech 64 pokusů" },
                { id: "DOI_10_5670_oceanog_2015_38", label: "Úhyn larev v oregonské líhni" },
              ],
            },
          },
          {
            id: "zvirata-bez-morskeho-ledu",
            title: "Lední medvědi a další zvířata bez mořského ledu",
            articleHref: "/dusledky/zvirata-bez-morskeho-ledu/",
            question: "Kterým zvířatům úbytek mořského ledu škodí a kdy ho zvládnou?",
            description: "Lední medvědi na souši u Hudsonova zálivu hubli průměrně o kilogram denně a období téměř bez ledu tam trvá skoro o čtyři týdny déle než v 80. letech. Na Svalbardu medvědi nezhubli. Článek přidává tuleně, mrože a tučňáky, ochranu mláďat, podíl člověka na ztrátě ledu a výhled.",
            observation: { href: "/pozorovani/ubytek-arktickeho-ledu/#pozorovani", label: "Úbytek arktického mořského ledu" },
            mechanism: { href: "/mechanismy/vznik-tani-a-pohyb-morskeho-ledu/#jak-mechanismus-funguje", label: "Jak mořský led vzniká, taje a pohybuje se" },
            study: {
              title: "Vážení medvědů u Hudsonova zálivu",
              summary: "V létě 2019, 2021 a 2022 vědci zvážili medvědy na souši dvakrát, s odstupem asi tří týdnů. Hmotnost klesla u 19 z 20 zvířat.",
              sources: [
                { id: "DOI_10_1038_s41467_023_44682_1", label: "Studie medvědů na souši" },
                { id: "DATA_Pagano_2024_Polar_Bears", label: "Data ke grafům studie" },
              ],
            },
          },
        ],
      },
    ],
  },
];
