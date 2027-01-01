// Kotvy pododdílů, které ve zdroji článku nemají vlastní id.
//
// Obsah článku vzniká při sestavení z app/data/searchHeadings.json. Nadpis h3 bez id v něm
// dostane kotvu odvozenou z kotvy oddílu a z textu nadpisu (headingAnchor). Samotnému nadpisu
// na stránce ji přidělí až prohlížeč funkcí assignHeadingIds, protože soubory článků se kvůli
// obsahu nemění. Přiděluje ji po oživení stránky Reactem. Dřívější zásah do HTML by React
// hlásil jako neshodu se serverem. Podrobnosti: docs/ARCHITECTURE.md, oddíl Obsah článku.

const maxLength = 56;

// „Jak elektronika změří odpor“ v oddíle „postup“ dá „postup-jak-elektronika-zmeri-odpor“.
// Předpona oddílu drží kotvu mimo ostatní id stránky a rozliší stejné nadpisy v různých oddílech.
export function headingAnchor(sectionId: string, text: string, taken: Set<string>) {
  let slug = text
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (slug.length > maxLength) slug = slug.slice(0, slug.lastIndexOf("-", maxLength) > 0 ? slug.lastIndexOf("-", maxLength) : maxLength);
  const base = `${sectionId}-${slug || "cast"}`;
  let anchor = base;
  for (let count = 2; taken.has(anchor); count++) anchor = `${base}-${count}`;
  taken.add(anchor);
  return anchor;
}

// Nadpis může stát v zavřeném rozbalovacím bloku details. Na skrytý prvek prohlížeč posunout
// neumí, proto se bloky kolem cíle nejdřív otevřou.
export function revealTarget(target: Element) {
  for (let parent = target.parentElement; parent; parent = parent.parentElement) {
    if (parent instanceof HTMLDetailsElement && !parent.open) parent.open = true;
  }
}

// Přidělí kotvy nadpisům h3 bez id. Plán je v atributu data-heading-ids obalu článku:
// kotva oddílu → kotvy jeho nadpisů h3 bez id v pořadí, v jakém v oddíle stojí. Oddíl, kde
// počet nesouhlasí, funkce vynechá, aby kotva neskončila u jiného nadpisu.
export function assignHeadingIds(frame: Element) {
  let plan: Record<string, string[]>;
  try {
    plan = JSON.parse(frame.getAttribute("data-heading-ids") || "{}");
  } catch {
    return;
  }
  const groups = new Map<string, Element[]>();
  let current: Element[] | undefined;
  for (const heading of frame.querySelectorAll("article h2, article h3")) {
    if (heading.tagName === "H2") {
      current = heading.id && plan[heading.id] ? [] : undefined;
      if (current) groups.set(heading.id, current);
    } else if (current && !heading.id) {
      current.push(heading);
    }
  }
  let wanted = "";
  try {
    wanted = decodeURIComponent(location.hash.slice(1));
  } catch {
    // Poškozená adresa: žádný cíl nehledáme.
  }
  for (const [section, headings] of groups) {
    const anchors = plan[section];
    if (headings.length !== anchors.length) continue;
    headings.forEach((heading, index) => {
      if (document.getElementById(anchors[index])) return;
      heading.id = anchors[index];
      // Adresa otevřená přímo s kotvou, kterou stránka dostala až teď: prohlížeč cíl při
      // načtení nenašel, posuneme na něj sami.
      if (anchors[index] === wanted) {
        revealTarget(heading);
        heading.scrollIntoView({ behavior: "instant" });
      }
    });
  }
}
