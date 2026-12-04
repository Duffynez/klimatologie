import Link from "next/link";
import type { ReactNode } from "react";

type QuestionTileProps = {
  title: string;
  summary: string;
  category?: string;
  categoryId?: string;
  href?: string;
  id?: string;
  children?: ReactNode;
};

export function QuestionTile({ title, summary, category, categoryId, href, id, children }: QuestionTileProps) {
  const content = (
    <>
      {category && <p className="mechanism-tile__category" id={categoryId}>{category}</p>}
      <h3>{title}</h3>
      <p>{summary}</p>
    </>
  );
  // Nativní odkaz na fragment otevře i sbalený příklad, ve kterém leží jeho cíl.
  const ContentLink = href?.startsWith("#") ? "a" : Link;

  return (
    <article className="mechanism-tile" id={id}>
      {href ? (
        <ContentLink className="mechanism-tile__content" href={href}>{content}</ContentLink>
      ) : (
        <div className="mechanism-tile__content">{content}</div>
      )}
      {children}
    </article>
  );
}
