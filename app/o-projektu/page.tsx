import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { SourceLink } from "../components/SourceLink";
import { pageMetadata } from "../lib/pageMetadata";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "O projektu",
  description: "Proč vznikl web Klimatologie.eu, jak poznat vědu od jejího napodobení a proč od tvrzení v článcích vedou odkazy k původním studiím a datům.",
  path: "/o-projektu/",
});

const email = "mates.brunat@gmail.com";
// Stejné číslo účtu nese QR kód v public/media/o-projektu/qr-platba.svg (formát SPD, IBAN).
// Při změně účtu je nutné vytvořit i nový kód. Shodu hlídá tests/o-projektu.test.mjs.
const account = "3141592007/5500";
const iban = "CZ74 5500 0000 0031 4159 2007";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <PageLead eyebrow="Klimatologie.eu" title="O projektu" />
      <div className="article-layout">
        <div className="article-prose">
          <p>
            Pod skoro každou zprávou o vedru nebo povodni se v diskusi dřív nebo později objeví graf. Podle jednoho se
            otepluje, podle druhého se neděje nic. Oba mají osy, čísla a dole drobným písmem zdroj. Kdo klimatologii
            nestudoval, vidí dva obrázky, které se tváří stejně vážně, a podobně na něj působí politik, který se v
            televizi odvolává na „studie“. Tahle zaměnitelnost je pro nás silnou motivací a Klimatologie.eu kvůli ní
            stavíme už sedm let.
          </p>
          <p>
            Filosofové pro tu potíž mají název, problém demarkace: podle čeho poznat vědu od něčeho, co si od ní
            půjčilo jen kostým. Karl Popper si všiml, že potvrzení se dá sehnat skoro pro každou teorii, když ho
            člověk hledá. Počítat se podle něj mají jen ta, která přišla po riskantní předpovědi. Například z
            Einsteinovy teorie plynulo, že Slunce ohýbá světlo hvězd v pozadí, a pozorování při zatmění mohlo jeho
            teorii vyvrátit. Astrologové oproti tomu předpovídali tak neurčitě, že se splést nemohli <SourceLink
            id="1963_Popper_Conjectures_and_Refutations">(Popper 1963, s. 33–39)</SourceLink>. Když tedy nastane něco,
            co podle dobré teorie nastat nemá, teorii to vyloučí. Vědecky řečeno, teorie musí být falsifikovatelná:
            musí být předem jasné, jaké pozorování by ji vyvrátilo.
          </p>
          <p>
            Kdyby se spolu s povrchem dlouhodobě oteplovala i stratosféra, vyloučilo by to vysvětlení oxidem
            uhličitým. Podle výpočtu z roku 1967 oteplí větší množství oxidu uhličitého povrch a spodní vrstvu
            atmosféry, stratosféru nad ní ale ochladí <SourceLink id="1967_Manabe_Wetherald">(Manabe a Wetherald 1967,
            s. 250–251)</SourceLink>. Silnější Slunce by horní stratosféru naopak ohřívalo <SourceLink
            id="DOI_10_1029_2008JD010114">(Rind a kol. 2008)</SourceLink>. V letech 1979 až 2018 se spodní atmosféra
            oteplila a stratosféra ochladila <SourceLink id="DOI_10_1175_jcli_d_19_0998_1">(Steinerová a kol.
            2020)</SourceLink>. Předpověď z roku 1967 každopádně mohla dopadnout špatně a nedopadla.
          </p>
          <p>
            Hranici vědy tím ale vyřešenou nemáme. Na obecném pravidle se filosofové dodnes neshodli, i když u
            konkrétních případů se shodnou mnohem snáz <SourceLink id="WEB_SEP_Hansson_Pseudo_Science">(Hansson
            2025)</SourceLink>. Samotná falsifikovatelnost nestačí, protože vyvratitelné je i tvrzení, které už měření
            vyvrátila a někdo ho opakuje dál. Vyvracet stejná tvrzení pořád dokola přitom nemáme čas ani prostředky.
            Na tvrzení samotném se věda tedy poznat nedá. Záleží i na tom, co s ním lidé udělají, když přestane
            odpovídat realitě.
          </p>
          <p>
            V devadesátých letech si dvě měření neodpovídala dost nápadně. Družicový záznam teploty spodní atmosféry
            ukazoval mnohem slabší oteplování než teploměry na zemi a tenhle rozpor sloužil ke zpochybňování
            klimatických modelů i oteplování způsobeného člověkem <SourceLink id="2006_CCSP_Lower_Atmosphere">(Karl a
            kol. 2006, s. III)</SourceLink>. Roku 1998 zjistili Frank Wentz a Matthias Schabel z jiného týmu, že
            družice postupně klesají a že pokles dráhy o pouhý kilometr vyrobí v záznamu ochlazování, které ve vzduchu
            není. Autoři záznamu opravu přijali a v článku z roku 2000 přiznali i další chybu, kterou našli sami a
            která působila opačným směrem <SourceLink id="DOI_10_1175_Christy_2000_MTTDCA">(Christy a kol.
            2000)</SourceLink>. Trend se tím změnil jen málo. Do roku 2006 se ale v družicových i balonových datech
            našly a opravily další chyby a výrazný rozpor v celosvětovém průměru zmizel <SourceLink
            id="2006_CCSP_Lower_Atmosphere">(Karl a kol. 2006, s. III)</SourceLink>.
          </p>
          <p>
            Tvrzení, že družice oteplování neukazují, tím neskončilo. Fyzik S. Fred Singer napsal na začátku roku
            2012, šest let poté, že data z družic a balonů takové oteplování, jaké ukazují pozemní stanice, „vůbec
            neukazují“ <SourceLink id="2012_Singer_Fake">(Singer 2012)</SourceLink>. To je ono vyvrácené tvrzení,
            které někdo opakuje dál. Na českém webu Klimaskeptik.cz je stránka, podle které meteorologické balony
            žádné oteplování nezaznamenaly, a hned za tím věta: „Satelity rovněž, ale pak byly opraveny, aby
            oteplování ukazovaly“ <SourceLink id="WEB_Klimaskeptik_Nepravdy">(Klimaskeptik.cz, bez data)</SourceLink>.
            Oprava, kterou jeden tým našel a druhý přijal, tu slouží jako přitěžující okolnost.
          </p>
          <p>
            Carl Sagan o vědě napsal, že je to způsob myšlení, nejen soubor poznatků, a že má opravu chyb zabudovanou
            v sobě <SourceLink id="1995_Sagan_Demon_Haunted_World">(Sagan 1995, kap. 2)</SourceLink>. Na družicích je
            vidět, že ta oprava neproběhne sama od sebe. Někdo musí chybu hledat a někdo jiný ji přijmout. K tomu sedí
            i Saganovy rady, jak posoudit cizí tvrzení: chtít nezávislé potvrzení, mít po ruce víc než jedno
            vysvětlení a na autoritu moc nedat <SourceLink id="1995_Sagan_Demon_Haunted_World">(Sagan 1995, kap.
            12)</SourceLink>. Ani tenhle spor autorita nerozhodla. Rozhodly věci jako výška družice nad zemí.
          </p>
          <p>
            Jenže o výšce družice se z grafu v diskusi nikdo nedozví. Web je proto postavený tak, aby se čtenář k
            takovým věcem dostal. Od důležitých tvrzení vede odkaz k původní studii nebo k datům v <a
            href="/zdroje/">katalogu zdrojů</a>. <a href="/metody/">Metody</a> popisují, jak se co měří, protože číslo
            bez postupu se zkontrolovat nedá. <a href="/mechanismy/">Mechanismy</a> stavějí vedle sebe vysvětlení,
            která si konkurují, a pozorování, která mezi nimi rozhodují. U výsledků stojí, jak jsou nejisté, i když by
            bez toho zněly přesvědčivěji. A dnes to ani nemusíte kontrolovat sami. Můžete na naše data pustit umělou
            inteligenci, ať naše postupy kriticky zkontroluje.
          </p>
          <p>
            Má to důsledek, který se týká i nás. Z vašeho pohledu je tenhle web jen další graf v diskusi, o něco delší
            a s více poznámkami pod čarou. Kdybychom chtěli, abyste mu věřili, protože působí učeně, chtěli bychom po
            vás totéž co ten politik v televizi. Který z těch dvou grafů platí, vám říct můžeme, jenže vám to moc
            nepomůže, dokud si to nemůžete ověřit bez nás. Každý odkaz na zdroj je proto místo, kde se dá web nachytat
            při chybě, a za sedm let jich přibylo hodně. Kdyby se vám to povedlo, adresa je hned pod tímto textem.
          </p>
          <p className={styles.signature}>Hlavní autor: Matouš Brunát</p>

          <h2 id="autor">Kontakt</h2>
          <p>
            Pište na <a href={`mailto:${email}`}>{email}</a>. Nejvíc pomohou zprávy o chybách. Stačí adresa stránky a
            věta nebo číslo, které nesedí.
          </p>

          <h2 id="podpora">Podpora</h2>
          <p>
            Pokud vám web k něčemu byl a chcete, aby přibývaly další články, můžete poslat libovolnou částku na účet.
            Děkujeme.
          </p>
          <div className={styles.support}>
            <img src="/media/o-projektu/qr-platba.svg" width={180} height={180} alt={`QR platba na účet ${account}, částku doplníte v bankovní aplikaci.`} />
            <dl className={styles.account}>
              <dt>Číslo účtu</dt>
              <dd>{account}</dd>
              <dt>IBAN</dt>
              <dd>{iban}</dd>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}
