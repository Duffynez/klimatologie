import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { SourceLink } from "../components/SourceLink";
import { pageMetadata } from "../lib/pageMetadata";
import styles from "./page.module.css";

export const metadata: Metadata = pageMetadata({
  title: "O projektu",
  description: "Proč Matouš Brunát staví Klimatologie.eu, co podle Karla Poppera a Carla Sagana odlišuje vědu a jak se tím web řídí.",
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
            Jmenuji se Matouš Brunát a Klimatologie.eu stavím už sedm let. Chci pomáhat lidem, aby se v tématu
            klimatu vyznali. Motivují mě k tomu i dezinformace v politice a na sociálních sítích.
          </p>
          <p>
            Miluju, co nám věda nabízí, a hlavně její důslednost. Takovou jinde nenajdeme. Mluví mi z duše kniha
            Carla Sagana <cite>The Demon-Haunted World</cite> s podtitulem „věda jako svíčka ve tmě“. Sagan v ní píše, že věda
            je víc než soubor poznatků. Je to způsob myšlení, který má v sobě zabudovanou opravu vlastních
            chyb <SourceLink id="1995_Sagan_Demon_Haunted_World">(Sagan 1995, kap. 2)</SourceLink>.
          </p>

          <h2 id="co-odlisuje-vedu">Co odlišuje vědu</h2>
          <p>
            Graf a odborná slova může použít kdokoli. Podle čeho tedy poznáme vědecké tvrzení od tvrzení, které se za vědu
            jen vydává? Filosofové této otázce říkají problém demarkace, tedy vymezení hranice vědy.
          </p>
          <p>
            Karl Popper si všiml, že potvrzení se dá najít skoro pro každou teorii, pokud ho hledáme. Větší cenu má
            předpověď, která riskuje. Jako příklad uvedl Einsteinovu teorii gravitace. Plynulo z ní, že Slunce ohýbá světlo hvězd,
            a měření při zatmění ji mohlo vyvrátit. Popper proto navrhl, že vědecká teorie musí být vyvratitelná: musí být
            možné říct, jaké pozorování by ukázalo, že neplatí. Vyvratitelná teorie ještě nemusí být pravdivá.
            Dává nám ale možnost chybu najít <SourceLink id="1963_Popper_Conjectures_and_Refutations">(Popper 1963, s. 33–39)</SourceLink>.
          </p>
          <p>
            Horoskop takovou možnost obvykle nedává. Popper astrologům vytýkal, že předpovídají tak neurčitě, aby se
            předpověď nemohla nesplnit. Podobně kritizoval teorie, které jejich zastánci po každém neúspěchu dodatečně
            upraví tak, aby znovu vyhověly <SourceLink id="1963_Popper_Conjectures_and_Refutations">(Popper 1963, s. 33–39)</SourceLink>.
          </p>

          <h2 id="priklad-z-klimatu">Jak vypadá riskantní předpověď o klimatu</h2>
          <p>
            V roce 1967 Syukuro Manabe a Richard Wetherald spočítali, co s teplotou vzduchu udělá větší množství oxidu uhličitého.
            Povrch a spodní vrstva atmosféry se ve výpočtu oteplily. Stratosféra, tedy vrstva nad nimi, se naopak
            ochladila <SourceLink id="1967_Manabe_Wetherald">(Manabe a Wetherald 1967, s. 250–251)</SourceLink>.
            Kdyby oteplování způsobovalo silnější Slunce, horní stratosféra by se měla také
            ohřívat <SourceLink id="DOI_10_1029_2008JD010114">(Rind a kol. 2008)</SourceLink>.
          </p>
          <p>
            Měření tedy mohla předpověď vyvrátit. Balony a družice ale mezi lety 1979 a 2018 zaznamenaly oteplení spodní atmosféry a
            ochlazení stratosféry <SourceLink id="DOI_10_1175_jcli_d_19_0998_1">(Steinerová a kol. 2020)</SourceLink>.
            K ochlazení přispěl i úbytek ozonu, hlavně v dolní
            stratosféře <SourceLink id="DOI_10_1073_pnas_1305332110">(Santer a kol. 2013)</SourceLink>.
            Jak vědci jednotlivé příčiny rozlišují, popisuje
            článek o <a href="/mechanismy/energeticka-bilance-zeme/#lidske-pusobeni-vyskovy-test">energetické bilanci Země</a>.
          </p>

          <h2 id="meze-vyvratitelnosti">Kde vyvratitelnost nestačí</h2>
          <p>
            Popperovo pravidlo hranici vědy samo nevyřeší. Vyvratitelné je i tvrzení, které už měření dávno
            vyvrátila, a přesto ho někdo opakuje. Filosofové se dodnes neshodli na jednom obecném kritériu. U konkrétních
            případů, co věda je a co není, se přitom shodují mnohem
            častěji <SourceLink id="WEB_SEP_Hansson_Pseudo_Science">(Hansson 2025)</SourceLink>.
          </p>
          <p>
            Proto záleží i na tom, jak s tvrzením zacházíme. Sagan doporučuje hledat nezávislé potvrzení, zvažovat víc než
            jedno vysvětlení, nelpět na vlastní domněnce a nespoléhat na
            autoritu <SourceLink id="1995_Sagan_Demon_Haunted_World">(Sagan 1995, kap. 12)</SourceLink>.
          </p>

          <h2 id="jak-vznikaji-clanky">Jak se tím řídí tento web</h2>
          <p>Stejná pravidla platí i pro články tady. Nemusíte věřit mně ani tomuto webu, tvrzení si můžete ověřit.</p>
          <ul className={styles.rules}>
            <li>
              <strong>Původní zdroje.</strong> Důležitá tvrzení dokládáme studií, měřením nebo daty, ze kterých pocházejí.
              Souhrnná zpráva jako jediný doklad nestačí. Citace vede do <a href="/zdroje/">katalogu zdrojů</a>.
            </li>
            <li>
              <strong>Postup měření.</strong> Sekce <a href="/metody/">Metody</a> ukazuje, jak výsledky vznikají a kde se v nich může objevit chyba.
            </li>
            <li>
              <strong>Více vysvětlení.</strong> Sekce <a href="/mechanismy/">Mechanismy</a> porovnává možné příčiny a pozorování, která mezi nimi rozhodují.
            </li>
            <li>
              <strong>Nejistota.</strong> U výsledků píšeme, jak přesné jsou a kde se odhady liší.
            </li>
          </ul>
          <p>Pokud jste tu poprvé, vyberte si některou ze <a href="/zacnete-tady/">čtenářských cest</a>.</p>

          <h2 id="autor">Kontakt</h2>
          <p>
            Opravování chyb patří k vědě i k tomuto webu. Když nějakou najdete, napište mi
            na <a href={`mailto:${email}`}>{email}</a>. Uveďte prosím adresu stránky a větu nebo číslo, kterých se chyba týká.
          </p>

          <h2 id="podpora">Podpora webu</h2>
          <p>Pokud vám web pomohl a chcete ho podpořit, můžete poslat libovolnou částku na účet. Budu za to vděčný.</p>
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
