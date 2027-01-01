// Sestaví index pro stránku /hledat/ z katalogů, ze slov čtenářů a z verzovaných nadpisů oddílů.
// Běží při sestavení webu, do prohlížeče se dostane jen výsledné pole záznamů.

import { searchKeywords, type SearchEntry, type SearchHeading } from "../components/siteSearch";
import { consequenceAreas } from "../data/consequences";
import { evidenceTopics } from "../data/evidence";
import { historyEvents } from "../data/history";
import { climateMechanisms } from "../data/mechanisms";
import { measurementMethods } from "../data/methods";
import { projections } from "../data/projections";
import headingsByAddress from "../data/searchHeadings.json";
import { searchSynonyms, sectionSearchWords } from "../data/searchSynonyms";

type StoredHeading = [level: number, anchor: string, text: string];
const storedHeadings = headingsByAddress as unknown as Record<string, StoredHeading[]>;

// Nadpis, který se opakuje v mnoha článcích (Shrnutí, Nejistoty a ověření), čtenáři při hledání nepomůže.
const genericHeadingLimit = 4;
const headingUse = new Map<string, number>();
for (const headings of Object.values(storedHeadings)) {
  for (const text of new Set(headings.map((heading) => heading[2]))) {
    headingUse.set(text, (headingUse.get(text) ?? 0) + 1);
  }
}

function headingsFor(address: string): SearchHeading[] | undefined {
  const headings = (storedHeadings[address] ?? [])
    // Z nadpisů třetí úrovně bereme jen ty s kotvou, na které lze z výsledku odkázat. Drží to index malý.
    .filter(([level, anchor, text]) => (level === 2 || anchor) && (headingUse.get(text) ?? 0) < genericHeadingLimit)
    .map(([, anchor, text]): SearchHeading => [anchor, text]);
  return headings.length ? headings : undefined;
}

function entry(section: number, address: string, title: string, description: string, more: string[], year?: number): SearchEntry {
  const headings = headingsFor(address);
  // Slova čtenářů (lidové názvy, synonyma, zkratky) mají vlastní pole, při řazení stojí hned za názvem.
  const synonyms = (searchSynonyms[address] ?? []).join(";");
  const keywords = searchKeywords(more, [title, description, synonyms, ...(headings ?? []).map((heading) => heading[1])]);
  return {
    s: section,
    u: address,
    t: title,
    d: description,
    ...(year === undefined ? {} : { y: year }),
    ...(synonyms ? { a: synonyms } : {}),
    ...(keywords ? { k: keywords } : {}),
    ...(headings ? { h: headings } : {}),
  };
}

// První věty odstavce do zhruba 220 znaků. Zbytek textu milníku se hledá přes klíčová slova.
function leadSentences(text: string) {
  const sentences = text.match(/[^.!?]+[.!?]+(?:\s+|$)/g) ?? [text];
  let lead = "";
  for (const sentence of sentences) {
    if (lead && lead.length + sentence.length > 220) break;
    lead += sentence;
  }
  return lead.trim();
}

export function buildSearchEntries(): SearchEntry[] {
  return [
    ...evidenceTopics.map((topic) =>
      entry(0, "/pozorovani/" + topic.slug + "/", topic.title, topic.summary, [topic.category])),
    ...measurementMethods.map((method) =>
      entry(1, "/metody/" + method.slug + "/", method.title, method.summary, [method.category])),
    ...climateMechanisms.map((mechanism) =>
      entry(2, "/mechanismy/" + mechanism.slug + "/", mechanism.title, mechanism.cardSummary,
        [mechanism.category, mechanism.summary, mechanism.distinguishingEvidence])),
    ...projections.map((projection) =>
      entry(3, "/projekce/" + projection.slug + "/", projection.title, projection.summary,
        [projection.category, projection.area, projection.description, ...(sectionSearchWords.projekce ?? [])])),
    ...consequenceAreas.flatMap((area) => area.groups.flatMap((group) => group.topics.map((topic) =>
      entry(4, topic.articleHref ?? "/dusledky/#" + topic.id, topic.title, topic.description,
        [area.title, group.title, topic.question ?? "", topic.study?.title ?? "", topic.study?.summary ?? "", ...(sectionSearchWords.dusledky ?? [])])))),
    ...historyEvents.map((event) =>
      entry(5, "/historie/#milnik-" + event.id, event.title, leadSentences(event.paragraphs[0].text),
        event.paragraphs.map((paragraph) => paragraph.text), event.year)),
  ];
}
