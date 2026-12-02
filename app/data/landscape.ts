export type LandscapePoint = readonly [number, number];

export type LandscapeObservation = {
  slug: string;
  title: string;
  drawing: string;
  point: LandscapePoint;
  metric: { title: string; value: string; context: string; period: string };
  description: string;
  imageDescription: string;
  annotations: { label: string; point: LandscapePoint }[];
  articleSection?: string;
  sources: { id: string; label: string }[];
};

export type LandscapeGroup = {
  id: string;
  title: string;
  shortTitle: string;
  initialSlug: string;
  observations: LandscapeObservation[];
};

export const landscapeGroups: LandscapeGroup[] = [
  {
    id: "radiation",
    title: "Záření a oblaka",
    shortTitle: "Záření",
    initialSlug: "oblaka-a-radiacni-bilance",
    observations: [
      {
        slug: "slunecni-zareni",
        title: "Sluneční záření",
        drawing: "sun",
        point: [155, 59],
        metric: {
          title: "Záření ze Slunce",
          value: "+0,90 W/m²",
          context: "Nad zemskou atmosférou",
          period: "rok 2015 oproti roku 2008",
        },
        description: "Družicový přístroj sleduje, kolik energie od Slunce dopadá každou sekundu na metr čtvereční plochy natočené přímo ke Slunci.",
        imageDescription: "Svazek rovnoběžných paprsků od slunečního disku míří na měřicí přístroj na družici nad zakřiveným okrajem Země.",
        annotations: [
          { label: "Dopadající sluneční záření", point: [143, 51] },
          { label: "Čidlo na družici", point: [260, 59] },
        ],
        sources: [
          { id: "DATA_SORCE_TIM_V20", label: "Denní měření SORCE/TIM" },
        ],
      },
      {
        slug: "oblaka-a-radiacni-bilance",
        title: "Oblaka a záření",
        drawing: "cloud",
        point: [322, 67],
        metric: {
          title: "Oblaka a energie Země",
          value: "−17,9 W/m²",
          context: "Čistý účinek oblaků na bilanci Země",
          period: "červenec 2005 – červen 2015",
        },
        description: "Z družic sledujeme, kolik slunečního světla se od Země odrazí a kolik energie odejde jako tepelné záření. Účinek oblaků zjišťujeme porovnáním s odhadem pro jasnou oblohu.",
        imageDescription: "Zlatá šipka ukazuje sluneční světlo odražené oblakem k vesmíru. Vlnité šipky ukazují odcházející tepelné záření.",
        annotations: [
          { label: "Odražené sluneční světlo", point: [148, 45] },
          { label: "Unikající tepelné záření", point: [259, 50] },
        ],
        articleSection: "vysledky",
        sources: [
          { id: "DOC_CERES_EBAF4_2018", label: "NASA CERES · tabulka 6-1" },
        ],
      },
      {
        slug: "stopy-v-oblacich",
        title: "Stopy lodí v oblacích",
        drawing: "tracks",
        point: [809, 164],
        metric: {
          title: "Poloměr kapek nad lodní trasou",
          value: "−0,46 µm",
          context: "Vůči odhadu bez lodí · JV Atlantik",
          period: "září–listopad 2017–2019",
        },
        description: "Ze světla odraženého oblaky odhadujeme velikost jejich kapek. Nad lodní trasou ji porovnáváme s okolními oblaky za podobného počasí.",
        imageDescription: "Na nízké oblačnosti nad lodí je úzká světlá stopa. Dva schematické výřezy porovnávají poloměry kapek v okolí a nad trasou.",
        annotations: [
          { label: "Kapky v okolních oblacích", point: [97, 48] },
          { label: "Kapky nad lodní trasou", point: [293, 46] },
        ],
        articleSection: "vysledky",
        sources: [
          { id: "DOI_10_5194_acp_23_8259_2023", label: "Družicová studie lodní trasy" },
          { id: "DATA_Diamond_2023_7864530", label: "Data použitá ve studii" },
        ],
      },
    ],
  },
  {
    id: "air",
    title: "Atmosféra",
    shortTitle: "Vzduch",
    initialSlug: "gmst",
    observations: [
      {
        slug: "gmst",
        title: "Teplota u povrchu",
        drawing: "temp",
        point: [585, 185],
        metric: {
          title: "Teplota u povrchu Země",
          value: "+1,09 °C",
          context: "Světový průměr 2011–2020",
          period: "oproti letům 1850–1900",
        },
        description: "Na souši měříme teplotu vzduchu a na moři teplotu povrchové vody. Změny teplot z různých míst pak skládáme do globálního průměru.",
        imageDescription: "Nad pevninou stojí stíněný teploměr. Na moři pluje bóje, jejíž čidlo leží pod hladinou.",
        annotations: [
          { label: "Vzduch nad pevninou", point: [103, 73] },
          { label: "Voda u mořské hladiny", point: [290, 126] },
        ],
        sources: [
          { id: "DOI_10_1017_9781009157896_001", label: "IPCC · oddíl A.1.2" },
          { id: "DATA_HadCRUT_5_2_0_0_Annual_Ensemble", label: "Data HadCRUT5" },
        ],
      },
      {
        slug: "stratosfericke-ochlazovani",
        title: "Teplota stratosféry",
        drawing: "strat",
        point: [615, 55],
        metric: {
          title: "Teplota dolní stratosféry",
          value: "−0,25 °C",
          context: "Za desetiletí · výška 13–22 km",
          period: "celá Země, 1979–2018",
        },
        description: "Vysoko nad povrchem sledujeme teplotu vzduchu ve stratosféře. Sonda pod balónem ji měří při výstupu, družice odhadují teplotu širší vrstvy vzduchu.",
        imageDescription: "Balón se zavěšenou sondou prochází vyznačeným výškovým pásmem. Družice nad ním snímá záření přicházející z širší vrstvy.",
        annotations: [
          { label: "Sonda pod balónem", point: [127, 72] },
          { label: "Vrstva přibližně 13–22 km", point: [279, 57] },
        ],
        sources: [
          { id: "DOI_10_1175_jcli_d_19_0998_1", label: "Steiner a kol. · porovnání měření teploty" },
        ],
      },
      {
        slug: "atmosfericka-koncentrace-co2",
        title: "Oxid uhličitý ve vzduchu",
        drawing: "co2",
        point: [540, 176],
        metric: {
          title: "CO₂ v suchém vzduchu",
          value: "337 → 423 ppm",
          context: "Molekul z milionu · globální průměr",
          period: "1979 a 2024",
        },
        description: "Ve vzorku suchého vzduchu sledujeme, kolik molekul oxidu uhličitého připadá na milion molekul vzduchu. Správnost měřítka kontrolujeme plynem se známým obsahem CO₂.",
        imageDescription: "Vzorek vzduchu a tlaková láhev s referenčním plynem mají samostatné přívody k témuž analyzátoru.",
        annotations: [
          { label: "Vzorek venkovního vzduchu", point: [81, 88] },
          { label: "Plyn známého složení", point: [286, 77] },
        ],
        sources: [
          { id: "WEB_NOAA_Trends_in_CO2_NOAA_Global_Monitoring_Laboratory_ff9ec92f", label: "NOAA · roční průměry CO₂" },
        ],
      },
      {
        slug: "narust-vlhkosti",
        title: "Vodní pára ve vzduchu",
        drawing: "vapour",
        point: [421, 170],
        metric: {
          title: "Vodní pára u povrchu",
          value: "+0,10 g/kg",
          context: "Za desetiletí na měřené pevnině",
          period: "1973–2024",
        },
        description: "Sledujeme, kolik gramů vodní páry je v kilogramu vzduchu. U země se toto množství určuje z teploty, vlhkosti a tlaku vzduchu.",
        imageDescription: "Stíněné čidlo na stanici a schematický výřez vzduchu. Molekuly vody jsou ve výřezu vyznačeny zlatě.",
        annotations: [
          { label: "Čidlo na stanici", point: [102, 82] },
          { label: "Vodní pára ve vzduchu", point: [288, 66] },
        ],
        sources: [
          { id: "WEB_Met_Office_Met_Office_Hadley_Centre_observations_datasets_fa0e4d55", label: "Met Office · data HadISDH pro pevninu" },
        ],
      },
    ],
  },
  {
    id: "ice",
    title: "Led a sníh",
    shortTitle: "Led a sníh",
    initialSlug: "ustup-ledovcu",
    observations: [
      {
        slug: "ustup-ledovcu",
        title: "Horské ledovce",
        drawing: "glacier",
        point: [250, 131],
        metric: {
          title: "Horské ledovce světa",
          value: "−273 miliard tun",
          context: "Průměrný roční úbytek",
          period: "2000–2023",
        },
        description: "Sledujeme, kolik ledu na horských ledovcích přibude nebo ubude. U měřicí tyče vidíme změnu v jednom místě, družice zachytí změny výšky napříč ledovcem.",
        imageDescription: "Řez horským ledovcem. Přerušovaná čára vyznačuje dřívější povrch, plná horní hrana modrého ledu pozdější povrch. U tyče je vyznačen rozdíl výšek.",
        annotations: [
          { label: "Dřívější povrch ledu", point: [99, 35] },
          { label: "Pozdější povrch ledu", point: [268, 94] },
        ],
        sources: [
          { id: "DOI_10_1038_s41586_024_08545_z", label: "Studie GlaMBIE" },
          { id: "DOI_10_5904_wgms_glambie_2024_07", label: "Data GlaMBIE" },
        ],
      },
      {
        slug: "nestabilita-prikrovu",
        title: "Ledové příkrovy",
        drawing: "icesheet",
        point: [938, 188],
        metric: {
          title: "Hmotnost ledových příkrovů",
          value: "−7 563 miliard tun",
          context: "Grónsko a Antarktida dohromady",
          period: "1992–2020",
        },
        description: "U Grónska a Antarktidy sledujeme, kolik ledu celý příkrov získá nebo ztratí. Družice měří výšku jeho povrchu a také nepatrné změny gravitační přitažlivosti související se změnou hmotnosti.",
        imageDescription: "Rozlehlá vrstva ledu leží na pevnině. Jedna dvojice družic sleduje gravitaci, jiná družice opakovaně určuje výšku ledového povrchu.",
        annotations: [
          { label: "Dvojice gravitačních družic", point: [121, 26] },
          { label: "Výška povrchu ledu", point: [293, 63] },
        ],
        sources: [
          { id: "DOI_10_5194_essd_15_1597_2023", label: "IMBIE · porovnání tří metod" },
        ],
      },
      {
        slug: "ubytek-arktickeho-ledu",
        title: "Arktický mořský led",
        drawing: "seaice",
        point: [832, 213],
        metric: {
          title: "Zářijový rozsah mořského ledu",
          value: "−76 100 km²",
          context: "Průměrná roční změna v Arktidě",
          period: "1979–2025",
        },
        description: "Sledujeme, jak velkou část arktických moří pokrývá plovoucí led. Do jeho rozsahu počítáme celou plochu každé části mapy, v níž led zabírá alespoň 15 %.",
        imageDescription: "Dvě stejně velké ukázkové plochy jsou rozdělené na dvacet dílků. Vlevo jsou ledem pokryté dva, vpravo tři. Do rozsahu mořského ledu vstupuje celá pravá plocha.",
        annotations: [
          { label: "10 % ledu · mimo rozsah", point: [75, 43] },
          { label: "15 % ledu · započtená oblast", point: [308, 111] },
        ],
        sources: [
          { id: "DOI_10_25923_mmxf_0r86", label: "NOAA · rozsah ledu, tabulka 1" },
        ],
      },
      {
        slug: "snehova-pokryvka-a-permafrost",
        title: "Sníh a zmrzlá půda",
        drawing: "snow",
        point: [334, 140],
        metric: {
          title: "Červnový rozsah sněhu",
          value: "Přibližně −50 %",
          context: "Arktická pevnina bez Grónska",
          period: "trend 1967–2025",
        },
        description: "Z map sledujeme, jak velká část pevniny zůstává pod sněhem. Ve vrtech pod povrchem měříme teplotu dlouhodobě zmrzlé půdy neboli permafrostu.",
        imageDescription: "Na povrchu leží světlá vrstva sněhu. Pod ní jsou v řezu půdou vyznačena tři teplotní čidla spuštěná do jednoho vrtu.",
        annotations: [
          { label: "Sníh na povrchu", point: [106, 64] },
          { label: "Teploměry ve vrtu", point: [282, 104] },
        ],
        sources: [
          { id: "DOI_10_25923_cfhv_c239", label: "NOAA · mapy a rozsah sněhu" },
          { id: "DOI_10_1038_s41467_018_08240_4", label: "Studie 123 vrtů v permafrostu" },
        ],
      },
    ],
  },
  {
    id: "land",
    title: "Počasí a živá příroda",
    shortTitle: "Souš",
    initialSlug: "fenologicke-posuny",
    observations: [
      {
        slug: "srazky-a-privalove-srazky",
        title: "Srážky a přívalové deště",
        drawing: "rain",
        point: [452, 171],
        metric: {
          title: "Růst nejvyšších denních srážek",
          value: "64 % stanic",
          context: "Z 8 326 stanic po celém světě",
          period: "záznamy z let 1900–2009",
        },
        description: "Srážkoměr zachytí vodu, která dopadla na známou plochu. Vedle celkových úhrnů sledujeme také množství srážek za nejdeštivější den každého roku.",
        imageDescription: "Kapky padají do otevřené sběrné nálevky. V průřezu přístrojem je vidět voda a stupnice v odměrné nádobě.",
        annotations: [
          { label: "Sběrná plocha srážkoměru", point: [142, 53] },
          { label: "Zachycená voda", point: [193, 109] },
        ],
        sources: [
          { id: "DOI_10_1175_jcli_d_12_00502_1", label: "Westra a kol. · denní maxima srážek" },
        ],
      },
      {
        slug: "vlny-veder",
        title: "Vlny veder",
        drawing: "hot",
        point: [554, 186],
        metric: {
          title: "Dny ve vlnách veder",
          value: "Alespoň 1 den navíc",
          context: "Za desetiletí ve většině sledovaných oblastí",
          period: "1950–2017",
        },
        description: "Počítáme, kolik dní v teplé části roku připadne na vlny veder. V tomto měření musí denní maximum překročit místní teplotní hranici alespoň tři dny po sobě.",
        imageDescription: "Příklad pěti po sobě jdoucích dní. Tři prostřední dny překročily místní teplotní hranici a jsou spojeny závorkou.",
        annotations: [
          { label: "Den pod místní hranicí", point: [54, 74] },
          { label: "Tři horké dny za sebou", point: [241, 108] },
        ],
        sources: [
          { id: "DOI_10_1038_s41467_020_16970_7", label: "Perkins-Kirkpatricková a Lewisová · regionální výsledky" },
        ],
      },
      {
        slug: "fenologicke-posuny",
        title: "Rašení a kvetení",
        drawing: "bloom",
        point: [511, 178],
        metric: {
          title: "Jaro a léto v evropské přírodě",
          value: "O 2,5 dne dříve",
          context: "Za desetiletí ve 21 zemích Evropy",
          period: "1971–2000",
        },
        description: "Na stejných místech se rok za rokem zapisuje, kdy rostliny raší, kvetou nebo plodí. Sledujeme, zda určitá fáze u téhož druhu přichází dříve, nebo později.",
        imageDescription: "Na jedné větvi je uzavřený pupen, na druhé otevřený květ. Šipka označuje pořadí pozorovaných fází.",
        annotations: [
          { label: "Uzavřený pupen", point: [97, 51] },
          { label: "První otevřený květ", point: [330, 54] },
        ],
        sources: [
          { id: "DOI_10_1111_j_1365_2486_2006_01193_x", label: "Menzelová a kol. · evropská pozorování" },
        ],
      },
    ],
  },
  {
    id: "ocean",
    title: "Oceán",
    shortTitle: "Oceán",
    initialSlug: "gmsl",
    observations: [
      {
        slug: "gmsl",
        title: "Hladina moře",
        drawing: "level",
        point: [786, 214],
        metric: {
          title: "Hladina světového oceánu",
          value: "+11,1 cm",
          context: "Změna průměrné výšky hladiny",
          period: "1993–2023",
        },
        description: "Na pobřeží sledujeme výšku hladiny vůči pevnině. Z opakovaných radarových měření z družic zjišťujeme, jak se mění průměrná výška světového oceánu.",
        imageDescription: "Na pobřeží stojí vodočet. Nad otevřeným mořem družice vysílá k hladině radarový impuls a zachytí jeho odraz.",
        annotations: [
          { label: "Pobřežní vodočet", point: [92, 101] },
          { label: "Radar na družici", point: [283, 37] },
        ],
        sources: [
          { id: "DOI_10_1038_s43247_024_01761_5", label: "Hamlington a kol. · výška hladiny" },
          { id: "DOI_10_5067_nsind_gmsv1", label: "Družicová měření NASA" },
        ],
      },
      {
        slug: "tepelny-obsah-oceanu",
        title: "Teplo v oceánu",
        drawing: "heat",
        point: [737, 246],
        metric: {
          title: "Teplo v horních 2 km oceánu",
          value: "+6,4 zettajoulu",
          context: "Průměrný roční přírůstek ve světovém oceánu",
          period: "1955–2023",
        },
        description: "Sledujeme, kolik tepla se ukládá v různých hloubkách oceánu. Změnu energie vypočítáme ze změn teploty a z množství vody v jednotlivých vrstvách.",
        imageDescription: "Plovák při výstupu oceánem zaznamenává teplotu vody. Vedle něj je hloubková stupnice od hladiny do dvou kilometrů.",
        annotations: [
          { label: "Teplotní čidlo plováku", point: [152, 76] },
          { label: "Hloubka měření", point: [279, 94] },
        ],
        sources: [
          { id: "DOI_10_5194_essd_16_3517_2024", label: "Teplotní profily a výpočet IAPv4" },
        ],
      },
      {
        slug: "acidifikace-oceanu",
        title: "pH mořské vody",
        drawing: "ph",
        point: [683, 229],
        metric: {
          title: "pH povrchové vody u Havaje",
          value: "−0,0019 za rok",
          context: "Stanice ALOHA v Tichém oceánu",
          period: "1988–2007",
        },
        description: "U Havaje se sleduje, jak se v čase mění pH povrchové mořské vody. Vědci je určují z chemického složení vzorků a část výsledků ověřují přímým měřením.",
        imageDescription: "Loď spouští pod hladinu odběrovou láhev. Napravo je ukázka přímého měření pH odebraného vzorku na laboratorním stole.",
        annotations: [
          { label: "Odběr mořské vody", point: [129, 108] },
          { label: "Stanovení pH vzorku", point: [304, 77] },
        ],
        sources: [
          { id: "DOI_10_1073_pnas_0906044106", label: "Dore a kol. · pH u Havaje" },
          { id: "WEB_hahana_soest_hawaii_edu_HOT_the_Hawaii_Ocean_Time_series_d7da8037", label: "Měření u stanice ALOHA" },
        ],
      },
    ],
  },
];
