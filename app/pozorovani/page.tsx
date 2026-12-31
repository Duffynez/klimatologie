import type { Metadata } from "next";
import Link from "next/link";
import { PageLead } from "../components/PageLead";
import { evidenceTopics } from "../data/evidence";
import { pageMetadata } from "../lib/pageMetadata";

export const metadata: Metadata = pageMetadata({
  title: "Pozorování",
  description: "Co se na klimatu měří a co měření ukazují: teplota, srážky, oceán, led, sníh a živá příroda. S postupem měření a veřejnými daty.",
  path: "/pozorovani/",
});

export default function EvidenceIndex() {
  return (
    <div className="page-shell">
      <PageLead eyebrow="Co pozorujeme" title="Měřitelné stopy změny klimatu." />
      <div className="topic-grid topic-grid--full">
        {evidenceTopics.map((topic) => (
          <Link className="topic-card" href={`/pozorovani/${topic.slug}`} key={topic.slug} prefetch={false}>
            <div className="topic-card__topline">
              <span>{topic.category}</span>
            </div>
            <h2>{topic.title}</h2>
            <p>{topic.summary}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
