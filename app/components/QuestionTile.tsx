import type { ReactNode } from "react";

type QuestionTileProps = {
  title: string;
  summary: string;
  category?: string;
  categoryId?: string;
  href?: string;
  id?: string;
  /** Druhá kotva na odkazu uvnitř dlaždice, například pro starší adresu téhož tématu. */
  linkId?: string;
  children?: ReactNode;
};

export function QuestionTile({ title, summary, category, categoryId, href, id, linkId, children }: QuestionTileProps) {
  const content = (
    <>
      {category && <p className="mechanism-tile__category" id={categoryId}>{category}</p>}
      <h3>{title}</h3>
      <p>{summary}</p>
    </>
  );

  return (
    <article className="mechanism-tile" id={id}>
      {href ? (
        <a className="mechanism-tile__content" id={linkId} href={href}>{content}</a>
      ) : (
        <div className="mechanism-tile__content" id={linkId}>{content}</div>
      )}
      {children}
    </article>
  );
}
