import { nextSteps, nextStepsAddress, type ArticleSection } from "../data/articleLinks";
import { outOf, readingPathPositions, type ReadingPathPosition } from "../data/readingPaths";
import { siteSection } from "../data/sections";
import styles from "./NextSteps.module.css";

// Blok „Kam dál“ na konci článku, v Pozorování mezi shrnutím a zdroji. Má dvě části:
//
// 1. Čtenářské cesty. Je-li článek krokem některé cesty ze stránky /zacnete-tady/, stojí v bloku
//    jako první řádek „Cesta …, krok 4 ze 7. Další krok: …“. Další krok se bere přímo
//    z app/data/readingPaths.ts, takže nezávisí na odkazech v textu článku.
// 2. Navazující články po řetězci sekcí. Skupiny i odkazy skládá `nextSteps` z katalogů,
//    z redakčních odkazů v textu a z doplňkových vazeb (app/data/articleLinks.ts).
//
// Blok nepřináší žádné věcné tvrzení, jen názvy sekcí, cest a článků z katalogu.
// Odkazy jsou obyčejné <a>, aby stránka nepřednačítala data dalších článků.
// Atributy data-next-steps čtou tests/next-steps.test.mjs a tests/cesty.test.mjs.
export function NextSteps({ section, slug }: {
  section: ArticleSection;
  /** Slug položky katalogu, u důsledků složka článku v app/dusledky/. */
  slug: string;
}) {
  const groups = nextSteps(section, slug);
  const address = nextStepsAddress(section, slug);
  const paths = address ? readingPathPositions(address) : [];
  if (groups.length === 0 && paths.length === 0) return null;

  // Cesty se stejným dalším krokem sdílejí jeden řádek „Další krok“, aby se odkaz neopakoval.
  const pathGroups: { next?: ReadingPathPosition["next"]; positions: ReadingPathPosition[] }[] = [];
  for (const position of paths) {
    const group = pathGroups.find((item) => item.next?.href === position.next?.href);
    if (group) group.positions.push(position);
    else pathGroups.push({ next: position.next, positions: [position] });
  }

  return (
    <nav className={styles.block} aria-labelledby="kam-dal" data-next-steps>
      <h2 className={styles.title} id="kam-dal">Kam dál</h2>
      {pathGroups.length > 0 && (
        <ul className={styles.paths} aria-label="Čtenářské cesty">
          {pathGroups.map(({ next, positions }) => (
            <li key={next?.href ?? "konec"}>
              {positions.map((path) => (
                <p className={styles.pathPosition} key={path.pathId} data-next-steps-path={path.pathId}>
                  <a href={`/zacnete-tady/#${path.pathId}`}>
                    {/cesta/i.test(path.pathTitle) ? path.pathTitle : `Cesta ${path.pathTitle}`}
                  </a>
                  {`, krok ${path.step} ${outOf(path.total)}.`}
                </p>
              ))}
              {next ? (
                <p className={styles.pathNext}>
                  Další krok:{" "}
                  <a href={next.href} data-next-steps-next>{next.title}&nbsp;&rarr;</a>
                </p>
              ) : (
                <p className={styles.pathNext}>
                  {positions.length > 1 ? "Poslední krok těchto cest." : "Poslední krok cesty."}{" "}
                  <a href="/zacnete-tady/" data-next-steps-back>Zpět na přehled cest</a>
                </p>
              )}
            </li>
          ))}
        </ul>
      )}
      <div className={styles.groups}>
        {groups.map((group) => (
          <div key={group.section} data-next-steps-group={group.section}>
            <h3 className={styles.label}>
              {group.sameSection ? group.label : (
                <>
                  <span className={styles.labelName}>{siteSection(group.section).name}</span>
                  <span className={styles.labelQuestion}>{group.label.slice(siteSection(group.section).name.length)}</span>
                </>
              )}
            </h3>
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
