import Image from "next/image";
import Link from "next/link";
import study from "../../public/media/projekce/ledove-prikrovy/prispevek-k-hladine.json";
import { SourceLink } from "./SourceLink";
import styles from "./ProjectionFigure.module.css";

const media = "/media/projekce/ledove-prikrovy";
const mechanism = "/mechanismy/hmotnostni-bilance-a-dynamika-ledovych-prikrovu";
const goelzer = "DOI_10_5194_tc_14_3071_2020";
const seroussi = "DOI_10_5194_tc_14_3033_2020";
const payne = "DOI_10_1029_2020GL091741";
const seroussi2300 = "DOI_10_1029_2024EF004561";
const aschwanden = "DOI_10_1126_sciadv_aav9396";
const roadmap = "DOI_10_5194_tc_15_5705_2021";
const deconto = "DOI_10_1038_s41586_021_03427_0";
const morlighem = "DOI_10_1126_sciadv_ado7794";
const bamber = "DOI_10_1073_pnas_1817205116";
const imbie = "DOI_10_5194_essd_15_1597_2023";
const ipcc = "DOI_10_1017_9781009157896_011";
const format = new Intl.NumberFormat("cs-CZ", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const cm = (value: number) => format.format(value).replace("-", "−");

function ContributionFigure() {
  return (
    <>
      <figure id="graf" className="article-figure max-w-xl">
        <Image className="article-figure__media h-auto" width={440} height={360} unoptimized
          src={`${media}/prispevek-k-hladine.svg`}
          alt="Grónsko přispěje k hladině moře v letech 2015–2100 průměrně 3,2 cm při nízkých emisích s rozpětím 1,5–4,9 cm a 9,0 cm při velmi vysokých emisích s rozpětím 4,0–14,0 cm. Výsledky pro Antarktidu sahají od −1,4 do 15,5 cm při nízkých emisích a od −7,8 do 30,0 cm při velmi vysokých emisích." />
        <figcaption>
          Příspěvek obou ledových příkrovů k průměrné světové hladině moře mezi lety 2015 a 2100 ve srovnání modelů
          ISMIP6. Kladná hodnota znamená vzestup hladiny, záporná pokles. U Grónska ukazuje kosočtverec průměr všech
          výpočtů a úsečka rozpětí dvou směrodatných odchylek. U Antarktidy sahá úsečka od nejnižšího po nejvyšší
          výsledek, protože studie průměr celého souboru neuvádí. Čísla udávají změnu oproti výpočtu s neměnným
          klimatem. Graf Klimatologie.eu podle čísel z
          prací <SourceLink id={goelzer}>Goelzer a kol. (2020)</SourceLink> a <SourceLink id={seroussi}>Seroussi a kol. (2020)</SourceLink>,
          obě CC BY 4.0.
        </figcaption>
      </figure>
      <details className="method-details">
        <summary>Číselné hodnoty a původ dat</summary>
        <table className={styles.table}>
          <caption>Příspěvek k hladině moře v letech 2015–2100 v centimetrech</caption>
          <thead>
            <tr>
              <th scope="col">Příkrov a scénář</th>
              <th scope="col">Průměr</th>
              <th scope="col">Rozpětí</th>
            </tr>
          </thead>
          <tbody>
            {study.greenland.rows.map(row => (
              <tr key={`g-${row.scenario}`}>
                <th scope="row">Grónsko, {row.label.toLowerCase()}<small>{row.scenario}, {row.runs} výpočtů</small></th>
                <td>{cm(row.mean)} ± {cm(row.twoSigma)} cm</td>
                <td>{cm(row.mean - row.twoSigma)} až {cm(row.mean + row.twoSigma)} cm</td>
              </tr>
            ))}
            {study.antarctica.rows.map(row => (
              <tr key={`a-${row.scenario}`}>
                <th scope="row">Antarktida, {row.label.toLowerCase()}<small>{row.scenario}</small></th>
                <td>–</td>
                <td>{cm(row.low)} až {cm(row.high)} cm</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p>
          Hodnoty pro Grónsko pocházejí z abstraktu a oddílu 4.3 studie Goelzer a kol., která je uvádí
          v milimetrech (90 ± 50 mm a 32 ± 17 mm). Rozpětí pro Antarktidu jsou z abstraktu a oddílu 6 studie
          Seroussi a kol. Dolní mez při velmi vysokých emisích udává abstrakt této studie jako −7,8 cm, její
          oddíly 5 a 6 jako −7,6 cm. <a className="text-link" href={`${media}/prispevek-k-hladine.json`} download>Stáhnout data grafu s původem (JSON)</a>
          {" · "}<a className="text-link" href={`${media}/graf.py`} download>Stáhnout skript grafu (Python)</a>
        </p>
      </details>
    </>
  );
}

export function IceSheetProjectionArticle() {
  return (
    <article className="article-layout">
      <div className="article-prose">
        <p className="article-prose__intro">
          Ledový příkrov je souvislá vrstva ledu, která pokrývá pevninu o rozloze kontinentu a místy je silná několik
          kilometrů. Na Zemi jsou dnes dva, grónský a antarktický. Jejich velikost vědci vyjadřují výškou, o kterou
          by voda z roztátého ledu zvedla průměrnou světovou hladinu moře. Grónský příkrov obsahuje led
          odpovídající 7,2 metru hladiny, antarktický 57,9 ± 0,9 metru. Družicová měření ukazují, že oba příkrovy
          dohromady ztratily v letech 1992–2020 led, který hladinu zvedl o 21,0 ± 1,9 milimetru. Tato projekce
          vysvětluje, jak vědci počítají další vývoj obou příkrovů, kolik ledu mohou ztratit do roku 2100 a
          v dalších staletích a proč je odhad pro Antarktidu nejistější než pro Grónsko. <SourceLink id={aschwanden}>(Aschwanden a kol. 2019)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.1)</SourceLink> <SourceLink id={imbie}>(Otosaka a kol. 2023)</SourceLink>
        </p>

        <h2 id="zisk-a-ztrata">Čím příkrov získává a ztrácí led?</h2>
        <p>
          Na povrchu příkrovu přibývá sníh, který se postupně mění v led. Část sněhu a ledu v létě roztaje
          a voda odteče do moře. Rozdíl mezi přírůstkem a úbytkem na povrchu se nazývá povrchová bilance. Led se
          zároveň vlastní vahou pomalu pohybuje k pobřeží. Tam se z ledovců, které ústí do moře, odlamují kry,
          nebo led přechází v plovoucí desky zvané šelfové ledovce. Příkrov ztrácí hmotu, když do moře odteče
          více vody a ledu, než kolik na povrchu přibude sněhu. Podrobně tyto děje popisuje
          náš <Link className="text-link" href={`${mechanism}/#bilance`}>článek o tom, proč Grónsko a Antarktida
          ztrácejí led</Link>. <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 1)</SourceLink>
        </p>
        <p>
          Oba příkrovy se liší tím, který děj u nich převažuje. V Grónsku je v létě dost teplo na rozsáhlé tání
          povrchu. Z úbytku grónského ledu v letech 1992–2018 připadlo podle měření asi 52 % na změny
          povrchové bilance a 48 % na rychlejší odtok ledu ledovci, které ústí do moře. V Antarktidě je
          chladněji a o úbytku tam rozhoduje hlavně oceán.
          Teplejší voda rozpouští šelfové ledovce zespodu. Ztenčený šelf hůře brzdí led, který se na něj tlačí
          z pevniny, a ten pak odtéká rychleji. <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 1)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíly 4.3 a 6)</SourceLink>
        </p>
        <p>
          Oteplení působí na příkrov i opačným směrem. Teplejší vzduch obsahuje více vodní páry, a nad
          Antarktidou proto v modelech přibývá sněžení. Ve východní Antarktidě může tento přírůstek převážit
          nad ztrátami u pobřeží. Projekce proto musí spočítat oba děje a jejich rozdíl. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 6)</SourceLink> <SourceLink id={payne}>(Payne a kol. 2021, oddíl 5)</SourceLink>
        </p>

        <h2 id="vypocet">Jak se počítá budoucí vývoj příkrovu?</h2>
        <p>
          Budoucí teplotu vzduchu, srážky a teplotu oceánu počítají klimatické modely podle scénářů vývoje emisí
          skleníkových plynů. Ledový příkrov v nich ale většinou není zastoupen jako těleso, které teče
          a mění tvar. K tomu slouží samostatné modely ledových příkrovů. Rozdělí led na síť buněk a v každé
          počítají jeho tloušťku, teplotu a rychlost pohybu. Údaje o počasí a oceánu převezmou z klimatického
          modelu. Výsledkem je změna objemu ledu, který leží na pevnině nad úrovní, při které by plaval. Jen
          tento led po přechodu do moře zvedne hladinu. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíly 2 a 4.1)</SourceLink>
        </p>
        <p>
          Modely ledu se mezi sebou liší, a tak je vědci porovnávají ve společném pokusu se stejným zadáním.
          Nejrozsáhlejší takové srovnání se nazývá ISMIP6 (Ice Sheet Model Intercomparison Project for CMIP6).
          Pro Grónsko dodalo výsledky 14 výzkumných skupin ve 21 verzích modelů, pro Antarktidu 13 skupin
          v 16 sadách výpočtů. Všechny počítaly období od ledna 2015 do konce roku 2100. Použily starší
          generaci scénářů, které se označují RCP (Representative Concentration Pathways, tedy reprezentativní
          směry vývoje koncentrací skleníkových plynů). Scénář RCP2.6 předpokládá rychlé snižování emisí, RCP8.5
          jejich další růst. Zhruba jim odpovídají novější scénáře SSP1-2.6 a SSP5-8.5, které
          představuje <Link className="text-link" href="/projekce/globalni-otepleni/#pet-scenaru">projekce
          globálního oteplení</Link>. <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíly 2 a 3)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 3.2)</SourceLink> <SourceLink id={payne}>(Payne a kol. 2021, oddíl 3)</SourceLink>
        </p>
        <p>
          Děje na okraji příkrovu jsou příliš drobné na to, aby je modely počítaly přímo, a proto je nahrazují
          zjednodušeným předpisem. V Grónsku modely dostaly předepsáno, kam nejdál může v daném roce sahat
          čelo každého ledovce ústícího do moře. Ústup vychází ze vztahu odvozeného z pozorování, který závisí
          na teplotě oceánu a na množství vody odtékající z tajícího povrchu. Autoři ho připravili ve třech
          variantách s nízkou, střední a vysokou citlivostí. Tání povrchu a sněžení nad Grónskem spočítal
          z údajů klimatických modelů podrobnější regionální model atmosféry MAR.
          V Antarktidě se tání na spodní straně šelfových ledovců počítá ze vztahu, ve kterém tání roste
          s druhou mocninou rozdílu mezi teplotou vody a bodem tání ledu. Sílu tohoto vztahu autoři nastavili
          dvěma způsoby. První vychází z měření tání kolem celé Antarktidy. Druhý vychází z měření u ledovce
          Pine Island v západní Antarktidě, kde led taje velmi rychle, a dává proto silnější odezvu na oteplení
          vody. <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 2)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 2.3)</SourceLink>
        </p>
        <p>
          Pro výklad výsledků je důležitý ještě jeden krok. Model příkrovu se i při neměnném klimatu pomalu
          vyvíjí, protože jeho výchozí stav přesně neodpovídá skutečnému ledu. Každá skupina proto spočítala
          také kontrolní výpočet s klimatem, které se po roce 2015 nemění, a jeho výsledek od projekce odečetla.
          Uváděná čísla tak vyjadřují jen vliv dalšího oteplování. Úbytek, ke kterému by došlo, i kdyby klima
          zůstalo jako dnes, v nich chybí. <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt a oddíl 2)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 2.5)</SourceLink>
        </p>

        <h2 id="gronsko">Kolik ledu ztratí Grónsko do roku 2100?</h2>
        <p>
          Heiko Goelzer a jeho kolegové shrnuli výsledky pro Grónsko. Příkrov ztrácí led v obou scénářích
          po celé století. Při velmi vysokých emisích (RCP8.5) zvedne do roku 2100 hladinu moře o 90 ± 50 mm,
          při nízkých (RCP2.6) o 32 ± 17 mm. První číslo je průměr všech výpočtů, druhé udává dvě směrodatné
          odchylky, tedy rozpětí, do kterého spadá naprostá většina výsledků. Nejvíce ledu ubývá na jihozápadě
          ostrova, kde o ztrátě rozhoduje tání povrchu. Stejná oblast ztrácí nejvíce ledu i podle dnešních
          měření. <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt a oddíl 4.3)</SourceLink>
        </p>
        <p>
          Autoři také rozložili, odkud se rozptyl výsledků bere. Při velmi vysokých emisích se výsledky
          jednotlivých modelů ledu při stejném zadání lišily v rozpětí asi 40 mm. Podobně velký rozdíl, 36 mm,
          vznikl podle toho, ze kterého ze šesti klimatických modelů pocházely údaje o počasí. Volba citlivosti
          ledovců na teplotu oceánu přidala 19 mm. Při nízké, střední a vysoké citlivosti vyšel v jedné sadě
          výpočtů příspěvek 97, 101 a 116 mm. Hlavní příčinou úbytku tedy zůstává tání povrchu, ústup ledovců
          v moři má menší váhu. <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt a oddíly 4.3 a 4.4)</SourceLink>
        </p>
        <p>
          Srovnání ISMIP6 vycházelo z klimatických modelů starší generace CMIP5. Antony Payne a jeho kolegové
          výpočty zopakovali se čtyřmi modely novější generace CMIP6. Grónsko v nich ztrácí ledu více. Výsledky
          s modely CESM2 a UKESM1-0-LL ležely celé nad rozpětím starších výpočtů a u druhého z nich byl příspěvek
          k hladině téměř dvojnásobný. Autoři to vysvětlují tím, že tyto čtyři modely reagují na skleníkové
          plyny větším oteplením. Více než 80 % příspěvku Grónska přitom pochází ze změn povrchové bilance,
          která závisí přímo na teplotě vzduchu. Výběr čtyř modelů je malý a všechny patří k těm
          s vysokou citlivostí klimatu, takže výsledek ukazuje spíše horní část možností. <SourceLink id={payne}>(Payne a kol. 2021, oddíly 4 a 5)</SourceLink>
        </p>
        <p>
          Nezávislý odhad poskytli Andy Aschwanden a jeho kolegové. Použili jediný model příkrovu se sítí
          jemnou až 450 metrů, který dobře vystihuje naměřené rychlosti ledovců. Spočítali s ním 500 výpočtů, ve kterých
          měnili jedenáct nejistých vlastností ledu, povrchu, oceánu a klimatu. Do roku 2100 jim vyšel příspěvek
          Grónska 5 až 19 cm při nízkých emisích a 14 až 33 cm při velmi vysokých. Rozpětí zde ohraničuje
          16. a 84. percentil, tedy prostřední dvě třetiny výpočtů. Hodnoty se počítají od roku 2008
          a jiným postupem než ve srovnání ISMIP6, takže obě sady čísel nelze přímo porovnávat. <SourceLink id={aschwanden}>(Aschwanden a kol. 2019, tab. 1)</SourceLink>
        </p>

        <h2 id="antarktida">Kolik ledu ztratí Antarktida do roku 2100?</h2>
        <p>
          Výsledky pro Antarktidu shrnula Hélène Seroussiová se spolupracovníky. Při velmi vysokých emisích sahají
          od poklesu hladiny o 7,8 cm po vzestup o 30,0 cm. Záporná hodnota znamená, že příkrov díky sněžení
          více ledu získal, než ztratil. Při nízkých emisích je rozpětí užší, od −1,4 do 15,5 cm. Průměr
          všech výpočtů autoři neuvádějí, protože výsledek silně závisí na tom, který klimatický model
          dodal údaje o počasí a oceánu. <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt a oddíl 6)</SourceLink>
        </p>
        <p>
          Obě hlavní části kontinentu se chovají odlišně. Západní Antarktida ztrácí led téměř ve všech
          výpočtech, nejvýše v míře odpovídající 18,0 cm hladiny. Příčinou je teplejší voda, která rozpouští
          šelfové ledovce. Východní Antarktida v mnoha výpočtech led získává, protože přírůstek sněhu převáží
          nad odtokem ledu. Její příspěvek sahá od −6,1 do 8,3 cm. Na příkladu klimatického modelu NorESM1-M
          je tento rozdíl dobře vidět. Ve východní Antarktidě přidalo sněžení led odpovídající 20 až 25 mm
          hladiny. Západní Antarktida ztratila podle modelu ledu 0 až 154 mm. Celý kontinent tak přispěl
          k hladině −26 až 166 mm. <SourceLink id={seroussi}>(Seroussi a kol. 2020, abstrakt a oddíl 4.3)</SourceLink>
        </p>
        <p>
          Velkou roli hraje volba klimatického modelu. S údaji z modelu HadGEM2-ES ztrácela Antarktida
          v průměru led odpovídající 96 mm hladiny, s údaji z modelu CCSM4 naopak v průměru 37 mm získala.
          Oba výsledky platí pro stejný scénář velmi vysokých emisí. Liší se tím, jak silně se v daném
          klimatickém modelu ohřívá oceán u pobřeží a kolik přibývá sněhu. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.4)</SourceLink>
        </p>
        <p>
          Druhým rozhodujícím vlivem je nastavení tání pod šelfovými ledovci. Když autoři použili nastavení
          podle měření u ledovce Pine Island, byl průměrný příspěvek k hladině dvanáctkrát větší než při
          nastavení podle měření kolem celého kontinentu. Právě tyto výpočty daly nejvyšší hodnoty až 30 cm.
          Samostatný pokus zkoumal, co se stane, když se šelfové ledovce rozpadnou kvůli tání na svém povrchu.
          Do roku 2100 to přidalo v průměru 28 mm. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíly 4.7 a 4.8)</SourceLink>
        </p>
        <ContributionFigure />
        <p>
          Graf ukazuje, v čem se oba příkrovy liší. U Grónska se rozpětí při nízkých a velmi vysokých emisích
          téměř nepřekrývají a o výsledku rozhoduje hlavně to, kolik skleníkových plynů lidstvo vypustí.
          U Antarktidy je rozpětí několikrát širší, zahrnuje i pokles hladiny a při obou scénářích se z velké
          části překrývá. Výpočty Payna a kolegů s novějšími klimatickými modely CMIP6 zůstaly pro Antarktidu
          uvnitř tohoto rozpětí. Přírůstek sněhu v nich opět vyrovnal větší ztráty způsobené oceánem. <SourceLink id={payne}>(Payne a kol. 2021, oddíly 4 a 5)</SourceLink>
        </p>

        <h2 id="srovnani-s-merenim">Jak výpočty odpovídají dosavadním měřením?</h2>
        <p>
          Projekci lze prověřit tím, že stejné modely spočítají nedávnou minulost a výsledek se porovná
          s měřením. Andy Aschwanden a jeho kolegové takto porovnali výpočty ISMIP6 s úbytkem ledu, který
          z družicových měření sestavil projekt IMBIE. Jak IMBIE spojuje měření výšky, gravitace a toku ledu,
          popisuje naše <Link className="text-link" href="/pozorovani/nestabilita-prikrovu/#pozorovani">pozorování
          ledových příkrovů</Link>. U Grónska výpočty úbytek ledu od roku 2000 soustavně podceňují. Naměřenému
          průběhu odpovídá až 95. percentil výpočtů, tedy hodnota, pod kterou leží 95 % z nich. U Antarktidy
          je rozptyl výpočtů mnohem větší než nejistota měření, a mnoho z nich tedy měření neodpovídá. <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 1 a obr. 1)</SourceLink>
        </p>
        <p>
          Část rozdílu vysvětluje odečtení kontrolního výpočtu, které z výsledků odstraní i úbytek probíhající
          už dnes. Autoři antarktického srovnání proto zkusili k projekci přičíst úbytek, který by nastal,
          kdyby Antarktida ztrácela led stejným tempem jako v měřeních IMBIE. To je 38 až 219 gigatun, tedy miliard tun ledu ročně,
          za roky 2015–2100 tedy 9 až 52 mm hladiny. Rozpětí projekce se tím posune na −6,7 až 35 cm.
          U Grónska odhadla dřívější práce, kterou Goelzer a kolegové citují, takový úbytek nejméně na 6 mm.
          Podle Aschwandena a kolegů je to příliš málo na to, aby se tím podcenění u Grónska vysvětlilo.
          Autoři proto doporučují budoucí projekce vybírat a vážit podle toho, jak dobře modely vystihnou
          naměřený úbytek. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 5)</SourceLink> <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 5)</SourceLink> <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 4.2)</SourceLink>
        </p>

        <h2 id="po-roce-2100">Co se stane po roce 2100?</h2>
        <p>
          Ledový příkrov reaguje na oteplení pomalu a jeho ústup pokračuje dlouho poté, co se klima přestane
          měnit. Rok 2100 proto zachycuje jen začátek odezvy. Seroussiová a kolegové prodloužili antarktické
          výpočty do roku 2300 s 16 modely ledu. Při velmi vysokých emisích zůstal příspěvek do roku 2100 pod
          30 cm, potom ale rychle rostl. Do roku 2200 dosáhl nejvýše 1,7 m a do roku 2300 nejvýše 4,4 m.
          Výsledky pro rok 2300 sahaly od −0,6 do 4,4 m. Ve 30 až 40 % výpočtů se do roku 2300 rozpadly
          velké části západní Antarktidy. Rozdíl mezi nízkými a velmi vysokými emisemi je v tomto století malý
          a začíná se projevovat kolem roku 2150. <SourceLink id={seroussi2300}>(Seroussi a kol. 2024, abstrakt a oddíly 4.2 a 5.1)</SourceLink>
        </p>
        <p>
          Ještě větší rozdíly vznikly ve výpočtech, ve kterých se šelfové ledovce rozpadaly kvůli tání na
          povrchu. Rozpad přidal do roku 2300 v průměru 1,1 m a nejvyšší příspěvek dosáhl 6,9 m. Polovina
          těchto výpočtů překročila půl metru už kolem roku 2160, bez rozpadu šelfů asi o sto let později.
          Hlavním zdrojem nejistoty zůstala volba modelu ledu, na druhém místě byl klimatický model. <SourceLink id={seroussi2300}>(Seroussi a kol. 2024, oddíly 4.4 a 5.1)</SourceLink>
        </p>
        <p>
          Pro Grónsko spočítali Aschwanden a kolegové vývoj na tisíc let. Do roku 2300 vychází příspěvek 17 až
          55 cm při nízkých emisích a 94 až 374 cm při velmi vysokých. Za tisíc let by Grónsko při nízkých
          emisích zvedlo hladinu o 0,59 až 1,88 m. Při velmi vysokých emisích o 5,23 až 7,28 m, což odpovídá
          téměř úplnému zániku příkrovu. V těchto dlouhých výpočtech se klima po roce 2500 už nemění
          a zůstává teplé. Výsledek tedy ukazuje, kam vede trvale teplé klima, a není předpovědí pro určitý
          rok. <SourceLink id={aschwanden}>(Aschwanden a kol. 2019, tab. 1 a oddíl Results)</SourceLink>
        </p>

        <h2 id="rychlejsi-rozpad">Může se Antarktida rozpadat rychleji?</h2>
        <p>
          Velká část západní Antarktidy leží na dně, které je pod úrovní moře a směrem do vnitrozemí se dále
          prohlubuje. V takovém uspořádání může ústup ledu sám sebe zesilovat. Když se místo, kde led začíná
          plavat, posune do hlubší vody, odtéká přes ně více ledu a ústup pokračuje. Tento děj se nazývá
          nestabilita mořského ledového příkrovu a vysvětluje ho
          náš <Link className="text-link" href={`${mechanism}/#linie-ukotveni`}>článek o mechanismech</Link>.
          Podle Morlighema a kolegů může postihnout i ledovec Thwaites v západní Antarktidě. <SourceLink id="DOI_10_1029_2006jf000664">(Schoof 2007)</SourceLink> <SourceLink id={morlighem}>(Morlighem a kol. 2024)</SourceLink>
        </p>
        <p>
          Spornější je druhý navržený děj, nestabilita ledových útesů. Kdyby se šelfový ledovec rychle rozpadl,
          zůstala by na okraji příkrovu svislá stěna ledu. Pokud je taková stěna příliš vysoká, led její váhu
          neunese a stěna se bortí. Za ní se odkryje další, ještě vyšší, a ústup se zrychluje. V přírodě
          tento řetězový děj zatím nikdo přímo nepozoroval. V modelech ledových příkrovů není běžně zastoupen
          a srovnání ISMIP6 ho povolilo jen v pokusech s rozpadem šelfů. <SourceLink id={morlighem}>(Morlighem a kol. 2024)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 3.1)</SourceLink>
        </p>
        <p>
          Robert DeConto a jeho kolegové bortění útesů do svého modelu zařadili. Z 196 nastavení modelu vybrali
          109, která vystihla úbytek antarktického ledu naměřený v letech 1992–2017 a zároveň výšku hladiny
          moře ve dvou teplých obdobích dávné minulosti. Při oteplení o 1,5 °C a 2 °C vyšel příspěvek Antarktidy
          do roku 2100 na 8 a 9 cm oproti roku 2000. Při oteplení o 3 °C to bylo 15 cm a při velmi vysokých
          emisích 34 cm s rozpětím 20 až 53 cm. Hlavní rozdíl nastává později. Do roku 2300 dává výpočet zhruba
          1 m při dodržení cílů Pařížské dohody a 9,6 m při velmi vysokých emisích. Autoři sami uvádějí, že
          použili jediný model a že bortění útesů je v něm popsáno vztahem, který fyzikálně není
          ustálený. <SourceLink id={deconto}>(DeConto a kol. 2021, tab. 1)</SourceLink>
        </p>
        <p>
          Mathieu Morlighem a jeho kolegové tuto možnost prověřili třemi podrobnými modely na ledovci Thwaites,
          u kterého dřívější studie očekávaly rychlý ústup tímto způsobem. Použili novější vztah pro bortění
          útesů odvozený z podrobných výpočtů toho, jak se led deformuje a láme. Podle něj je stěna stabilní až do výšky 135 m nad hladinou.
          V pokusu odstranili celý plovoucí šelf naráz a sledovali dalších sto let. Čelo ledovce zůstalo ve
          všech třech modelech blízko původní polohy, protože stěna přesáhla 135 m jen na několika místech.
          Ústup se zastavil i v druhém pokusu, ve kterém šelf zanikl až poté, co se ledovec padesát let
          stahoval do hlubší vody. K nezastavitelnému ústupu by se led musel odlamovat pětadvacetkrát
          rychleji. Autoři zdůrazňují, že tím neprokázali stabilitu západní Antarktidy. Nestabilita mořského
          příkrovu zůstává možná. <SourceLink id={morlighem}>(Morlighem a kol. 2024)</SourceLink>
        </p>
        <p>
          Protože se modely v těchto dějích rozcházejí, zkusili Jonathan Bamber a jeho kolegové jiný postup.
          V roce 2018 se podle pevně daného protokolu dotázali 22 odborníků na odhady příspěvku příkrovů
          a jejich odpovědím přidělili váhu podle toho, jak přesně odhadli kontrolní veličiny se známou
          hodnotou. Při oteplení o 2 °C do roku 2100 vyšel střední odhad příspěvku obou příkrovů 26 cm oproti
          roku 2000, s 90% rozpětím 3 až 81 cm. Při oteplení o 5 °C je střední odhad 51 cm a rozpětí 7 až
          178 cm. Horní mez je tedy mnohem výše než ve srovnání modelů. Vyjadřuje úsudek odborníků o dějích,
          které modely nezachycují, a nenahrazuje jejich fyzikální výpočet. <SourceLink id={bamber}>(Bamber a kol. 2019, tab. 1)</SourceLink>
        </p>
        <p>
          Hodnocení Mezivládního panelu pro změnu klimatu (IPCC) z roku 2021 zachází s touto nejistotou podobně.
          Vedle pravděpodobného rozpětí vzestupu hladiny uvádí zvlášť málo pravděpodobný vývoj s velkými
          dopady, ve kterém se antarktický led rozpadá rychleji. Jak se příspěvky příkrovů sčítají s ostatními
          zdroji vzestupu hladiny, shrnuje <Link className="text-link" href="/projekce/vzestup-hladiny/">projekce
          hladiny moře</Link>. <SourceLink id={ipcc}>(IPCC 2021, kapitola 9)</SourceLink>
        </p>

        <h2 id="nejistoty">Na čem závisí spolehlivost projekce?</h2>
        <p>
          U Grónska rozhoduje hlavně budoucí oteplení a způsob, jakým modely počítají tání povrchu. Směr změny
          je ve všech výpočtech stejný a liší se její velikost. U Antarktidy není do roku 2100 jisté ani to,
          zda příkrov k hladině přispěje, nebo ji mírně sníží. Výsledek závisí na oteplení oceánu u pobřeží,
          na nastavení tání pod šelfovými ledovci a na přírůstku sněhu. Čísla ze srovnání modelů navíc
          neobsahují úbytek, který probíhá už dnes, a nezahrnují děje, které by ústup mohly výrazně urychlit.
        </p>
        <details className="method-details">
          <summary>Rozbor hlavních nejistot</summary>
          <p>
            <strong>Výchozí stav a kontrolní výpočet.</strong> Modely nezačínají ze stavu, který přesně odpovídá
            skutečnému ledu. V kontrolních výpočtech s neměnným klimatem se objem ledu nad úrovní plavání
            změnil u Antarktidy o −130 až 142 mm hladiny a u Grónska o −50 až 15 mm. Odečtení kontrolního výpočtu
            tento posun odstraní, ale spolu s ním i skutečný úbytek, který by pokračoval při dnešním klimatu.
            Goelzer a kolegové označují výchozí stav za největší zdroj rozdílů mezi modely
            ledu. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.2)</SourceLink> <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíly 4.1 a 5)</SourceLink>
          </p>
          <p>
            <strong>Klimatické modely.</strong> Údaje o počasí a oceánu pocházejí z několika klimatických
            modelů, u Grónska ze šesti a při nízkých emisích z jediného. U Antarktidy se podle volby
            klimatického modelu mění i znaménko výsledku. Novější modely CMIP6 dávají pro Grónsko větší úbytek,
            vyzkoušeny však byly jen čtyři. <SourceLink id={goelzer}>(Goelzer a kol. 2020, oddíl 4.3)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.4)</SourceLink> <SourceLink id={payne}>(Payne a kol. 2021)</SourceLink>
          </p>
          <p>
            <strong>Styk ledu s oceánem.</strong> Tání pod šelfovými ledovci i ústup grónských ledovců v moři
            nahrazují zjednodušené předpisy. V Antarktidě změna nastavení tání zvětšila průměrný příspěvek
            dvanáctkrát. Goelzer a kolegové označují popis odlamování ledu za největší mezeru v poznání
            a svůj předpis ústupu ledovců za hrubý. <SourceLink id={seroussi}>(Seroussi a kol. 2020, oddíl 4.7)</SourceLink> <SourceLink id={goelzer}>(Goelzer a kol. 2020, abstrakt a oddíl 5)</SourceLink>
          </p>
          <p>
            <strong>Rozptyl uvnitř jednoho modelu.</strong> Každá skupina dodala nejvýše několik nastavení
            svého modelu. Rozpětí ISMIP6 proto nezahrnuje nejistotu vlastností ledu a podloží uvnitř
            jednotlivých modelů. Aschwanden a kolegové odhadují, že u Grónska může být při velmi vysokých
            emisích tato nejistota až 12,9 cm, zatímco rozdíly mezi modely ISMIP6 činí 3,4 cm. Rozpětí
            srovnání je podle nich příliš úzké. <SourceLink id={roadmap}>(Aschwanden a kol. 2021, oddíl 3.1)</SourceLink>
          </p>
          <p>
            <strong>Děje mimo modely.</strong> Bortění ledových útesů zahrnuje jen model DeConta a kolegů.
            Jeho výsledky závisejí na vztahu, který zatím nelze ověřit pozorováním, a pokusy na ledovci
            Thwaites ho nepotvrdily. Odhady odborníků připouštějí výrazně vyšší příspěvek než modely, opírají
            se ale o úsudek. <SourceLink id={deconto}>(DeConto a kol. 2021)</SourceLink> <SourceLink id={morlighem}>(Morlighem a kol. 2024)</SourceLink> <SourceLink id={bamber}>(Bamber a kol. 2019)</SourceLink>
          </p>
        </details>

        <h2 id="shrnuti">Shrnutí</h2>
        <div className="method-conclusion"><p>
          Ve společném srovnání modelů ISMIP6 zvedne grónský příkrov hladinu moře mezi lety 2015 a 2100
          o 32 ± 17 mm při nízkých emisích a o 90 ± 50 mm při velmi vysokých. Výsledky pro Antarktidu sahají
          při velmi vysokých emisích od −7,8 do 30,0 cm, protože přírůstek sněhu ve východní části působí proti
          ztrátám způsobeným oceánem v západní části. Tato čísla neobsahují úbytek probíhající už dnes
          a výpočty nedávný úbytek grónského ledu podceňují. Po roce 2100 se rozdíl mezi scénáři prudce
          zvětšuje. Antarktické výpočty dosahují do roku 2300 při velmi vysokých emisích až 4,4 m a Grónsko
          by při trvale vysokých emisích během tisíce let téměř zaniklo. <SourceLink id={goelzer}>(Goelzer a kol. 2020)</SourceLink> <SourceLink id={seroussi}>(Seroussi a kol. 2020)</SourceLink> <SourceLink id={seroussi2300}>(Seroussi a kol. 2024)</SourceLink> <SourceLink id={aschwanden}>(Aschwanden a kol. 2019)</SourceLink>
        </p></div>
      </div>
    </article>
  );
}
