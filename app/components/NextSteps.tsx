import { nextSteps, type ArticleSection } from "../data/articleLinks";
import styles from "./NextSteps.module.css";

// Blok „Kam dál“ na konci článku: navazující články po řetězci sekcí. Skupiny i odkazy
// skládá `nextSteps` z katalogů a z redakčních odkazů v textu (app/data/articleLinks.ts).
// Blok nepřináší žádné věcné tvrzení, jen štítky skupin a názvy článků z katalogu.
// Odkazy jsou obyčejné <a>, aby stránka nepřednačítala data dalších článků.
// Atributy data-next-steps čte tests/next-steps.test.mjs.
export function NextSteps({ section, slug }: {
  section: ArticleSection;
  /** Slug položky katalogu, u důsledků složka článku v app/dusledky/. */
  slug: string;
}) {
  const groups = nextSteps(section, slug);
  if (groups.length === 0) return null;

  return (
    <nav className={styles.block} aria-labelledby="kam-dal" data-next-steps>
      <h2 className={styles.title} id="kam-dal">Kam dál</h2>
      <div className={styles.groups}>
        {groups.map((group) => (
          <div key={group.section} data-next-steps-group={group.section}>
            <h3 className={styles.label}>{group.label}</h3>
            <ul className={styles.links}>
              {group.links.map((link) => (
                <li key={link.href}><a href={link.href}>{link.title}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  );
}
