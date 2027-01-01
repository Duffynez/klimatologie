import ArticleFigure from "@/app/components/ArticleFigure";
import type { Metadata } from "next";
import { PageLead } from "../components/PageLead";
import { HistoryTimeline, type HistoryTimelineItem } from "../components/HistoryTimeline";
import styles from "../components/HistoryTimeline.module.css";
import { historyBranches, historyCategories, historyEvents, historyImportances, historyLegacyLinks, historyPeriods, type HistoryBranch, type HistoryCategory, type HistoryImportance, type HistoryParagraph } from "../data/history";
import { siteSection } from "../data/sections";
import { sourceById } from "../data/sources";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Historie",
  description: "Milníky poznání změny klimatu, klimatické politiky a společenského vnímání. Chronologická osa se třemi stupni důležitosti, filtry a prameny.",
  path: "/historie/",
});

const section = siteSection("historie");

// Citace má stejnou podobu jako v článcích: autor a rok v kulatých závorkách, třída article-reference.
// Upřesnění místa v prameni (strana, článek smlouvy) je součástí téže závorky.
function Reference({ id, locator }: { id: string; locator?: string }) {
  const source = sourceById(id);
  if (!source) throw new Error("Missing history source " + id);
  return (
    <a className={`article-reference article-reference--${source.category}`} href={"/zdroje/#" + source.id}
      title={`${source.author} (${source.yearLabel ?? source.year}): ${source.title}`}>
      ({source.citationLabel ?? `${source.author.split(" ").at(-1)} ${source.year}`}{locator ? ", " + locator : ""})
    </a>
  );
}

function MilestoneParagraph({ paragraph, lead = false }: { paragraph: HistoryParagraph; lead?: boolean }) {
  return (
    <p className={`${styles.paragraph}${lead ? ` ${styles.leadParagraph}` : ""}`}>
      {paragraph.text}{" "}
      <span className={styles.references}>
        {paragraph.references.map(reference => (
          <span key={reference.sourceId + "-" + (reference.locator ?? "")}>
            <Reference id={reference.sourceId} locator={reference.locator} />{" "}
          </span>
        ))}
      </span>
    </p>
  );
}

export default function HistoryPage() {
  const ids = new Set<string>();
  const items: HistoryTimelineItem[] = historyEvents.map((event, index) => {
    if (!event.id || ids.has(event.id)) throw new Error("Duplicate or missing history ID: " + event.id);
    ids.add(event.id);
    if (!Number.isInteger(event.year) || (index > 0 && event.year < historyEvents[index - 1].year)) {
      throw new Error("Invalid history chronology: " + event.id);
    }
    if (!Object.hasOwn(historyCategories, event.category)) {
      throw new Error("Invalid history classification: " + event.id);
    }
    if (!Number.isInteger(event.importance) || !Object.hasOwn(historyImportances, event.importance)) {
      throw new Error("Invalid history importance: " + event.id);
    }
    const importance = historyImportances[event.importance];
    const category = historyCategories[event.category];
    if (!Object.hasOwn(historyBranches, category.branch)) {
      throw new Error("Invalid history branch: " + event.id);
    }
    if (historyPeriods.filter(period => event.year >= period.from && event.year <= period.to).length !== 1) {
      throw new Error("History event must belong to one period: " + event.id);
    }
    if (!event.title.trim() || !event.dateMeaning.trim() || !event.paragraphs.length ||
      [...event.paragraphs, ...(event.sourceNotes ?? [])].some(paragraph => !paragraph.text.trim() || !paragraph.references.length)) {
      throw new Error("Incomplete history event: " + event.id);
    }
    const references = [...event.paragraphs, ...(event.sourceNotes ?? [])].flatMap(paragraph => paragraph.references);
    if (event.image) references.push({ sourceId: event.image.sourceId });
    const sources = [...new Set(references.map(reference => reference.sourceId))].map(id => {
      const source = sourceById(id);
      if (!source) throw new Error("Missing history source " + id + " in " + event.id);
      return source;
    });

    return {
      id: event.id,
      year: event.year,
      branch: category.branch,
      category: event.category,
      importance: event.importance,
      content: (
        <article className={styles.milestone} data-history-branch={category.branch} data-history-category={event.category}
          aria-labelledby={"nazev-" + event.id}>
          <div className={styles.date}>
            <a className={styles.yearLink} href={"#milnik-" + event.id} title="Odkaz přímo na tento milník">
              <time dateTime={String(event.year)}>{event.year}</time>
            </a>
            <span>{event.dateMeaning}</span>
          </div>
          <div className={styles.body}>
            <p className={styles.meta}>
              <span className={styles.branchLabel}>{historyBranches[category.branch]}</span>
              {category.branch === "science" && <>
                <span aria-hidden="true">›</span>
                <span className={styles.categoryLabel}>{category.label}</span>
              </>}
              <span className={styles.importanceLabel} data-history-importance={event.importance}
                aria-label={"Důležitost " + event.importance + ": " + importance.label}
                title={importance.description}>
                {event.importance} · {importance.label}
              </span>
            </p>
            <h3 id={"nazev-" + event.id} className={styles.title}>{event.title}</h3>
            {event.paragraphs.map((paragraph, paragraphIndex) => (
              <MilestoneParagraph key={paragraphIndex} paragraph={paragraph} lead={paragraphIndex === 0} />
            ))}
            {event.image && (
              <ArticleFigure className={styles.figure} plain
                src={event.image.src}
                alt={event.image.alt}
                width={event.image.width}
                height={event.image.height}
                sizes="(max-width: 700px) 90vw, 680px">
                {event.image.caption}{" "}{event.image.credit}{" "}
                {event.image.license && <><a href={event.image.license.href}>{event.image.license.label}</a>.{" "}</>}
                <Reference id={event.image.sourceId} />
              </ArticleFigure>
            )}
            <details className={styles.sources}>
              <summary>Zdroje k milníku</summary>
              {event.sourceNotes && <div className={styles.sourceNote}>
                {event.sourceNotes.map((paragraph, index) => <MilestoneParagraph key={index} paragraph={paragraph} />)}
              </div>}
              <ul>
                {sources.map(source => (
                  <li key={source.id}>
                    {source.author} ({source.yearLabel ?? source.year}).{" "}
                    <a href={"/zdroje/#" + source.id}>{source.title}</a>. {source.publication}
                  </li>
                ))}
              </ul>
            </details>
            {event.relatedLinks.length > 0 && (
              <nav className={styles.related} aria-label={"Kam dál: " + event.title}>
                <span className={styles.relatedLabel}>Kam dál</span>
                {event.relatedLinks.map(link => (
                  <a key={link.href} href={link.href}>{link.label} <span aria-hidden="true">→</span></a>
                ))}
              </nav>
            )}
          </div>
        </article>
      ),
    };
  });

  const legacyNotices = historyLegacyLinks.map(legacy => {
    if (!legacy.id || ids.has(legacy.id) || !legacy.title.trim() || !legacy.sourceIds.length) {
      throw new Error("Invalid legacy history link: " + legacy.id);
    }
    ids.add(legacy.id);
    for (const sourceId of legacy.sourceIds) {
      if (!sourceById(sourceId)) throw new Error("Missing legacy history source: " + sourceId);
    }
    return (
      <aside key={legacy.id} id={"milnik-" + legacy.id} className={styles.legacyNotice}
        aria-labelledby={"byvaly-" + legacy.id}>
        <h2 id={"byvaly-" + legacy.id}>{legacy.title}</h2>
        <p>Tato událost už není součástí užšího výběru o změně klimatu. Její prameny zůstávají dostupné:{" "}
          {legacy.sourceIds.map(id => <span key={id}><Reference id={id} />{" "}</span>)}
        </p>
        <a href="#historicka-osa">Prohlédnout současnou osu →</a>
      </aside>
    );
  });

  return (
    <div className={`page-shell ${styles.page}`}>
      {/* Stejná hlavička jako u rozcestníků sekcí: název sekce, její otázka a jedna věta z app/data/sections.ts. */}
      <PageLead eyebrow={section.name} title={section.question} meta="2. prosince 2026">
        <p className="page-lead__description">{section.description}</p>
      </PageLead>
      {legacyNotices}
      <HistoryTimeline items={items} periods={historyPeriods}
        importances={Object.entries(historyImportances)
          .map(([value, importance]) => ({ value: Number(value) as HistoryImportance, ...importance }))}
        branches={Object.entries(historyBranches)
          .filter(([value]) => items.some(item => item.branch === value))
          .map(([value, label]) => ({ value: value as HistoryBranch, label }))}
        categories={Object.entries(historyCategories)
          .filter(([value]) => historyEvents.some(event => event.category === value))
          .map(([value, category]) => ({ value: value as HistoryCategory, ...category }))} />
    </div>
  );
}
