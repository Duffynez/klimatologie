import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "O projektu",
  description: "Co je Klimatologie.eu, podle jakých zásad vznikají články, kdo je autorem webu a kam napsat, když v textu najdete chybu.",
  path: "/o-projektu/",
});

const email = "mates.brunat@gmail.com";

export default function AboutPage() {
  return (
    <div className="page-shell">
      <PageLead eyebrow="Klimatologie.eu" title="O projektu" />
      <div className="article-layout">
        <div className="article-prose">
          <p>
            Klimatologie.eu je český web o tom, co v klimatu pozorujeme, jak tato měření vznikají a co z nich
            vědci vyvozují. Je určený lidem bez odborného vzdělání. Potřebné pojmy proto vysvětlujeme přímo v článcích.
          </p>

          <h2 id="jak-vznikaji-clanky">Jak vznikají články</h2>
          <p>
            Důležitá tvrzení dokládáme původní studií, měřením nebo datovým souborem, ze kterého výsledek pochází.
            Souhrnná zpráva nám jako jediný doklad nestačí. Citace v článku vede na záznam
            v <a href="/zdroje/">katalogu zdrojů</a>, odkud si můžete otevřít původní práci nebo data.
          </p>
          <p>
            U výsledků popisujeme také postup, kterým vznikly, a jejich nejistotu. Rozlišujeme, co vědci naměřili,
            jak změny vysvětlují a co očekávají do budoucna. Proto má web oddělené sekce
            pro <a href="/pozorovani/">pozorování</a>, <a href="/metody/">metody</a>, <a href="/mechanismy/">mechanismy</a>, <a href="/projekce/">projekce</a> a <a href="/dusledky/">důsledky</a>.
          </p>
          <p>
            Pokud jste tu poprvé, vyberte si některou ze <a href="/zacnete-tady/">čtenářských cest</a>.
            Každá provede jedním tématem napříč sekcemi.
          </p>

          <h2 id="autor">Autor a kontakt</h2>
          <p>Autorem webu je Matouš Brunát.</p>
          <p>
            Našli jste chybu, nefunkční odkaz nebo nesrozumitelné místo? Napište
            na <a href={`mailto:${email}`}>{email}</a>. U chyby prosím uveďte adresu stránky a větu nebo číslo,
            kterých se týká.
          </p>
        </div>
      </div>
    </div>
  );
}
