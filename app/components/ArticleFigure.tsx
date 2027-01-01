import type { AnchorHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from "react";
import ArticleImage from "@/app/components/ArticleImage";

type DataAttributes = { [name: `data-${string}`]: string | undefined };

type ArticleFigureProps = Omit<HTMLAttributes<HTMLElement>, "children"> & {
  /** Adresa původního obrázku v `public`. Zmenšenou kopii doplní `ArticleImage`. */
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  sizes?: string;
  /** Obrázek nad ohybem stránky. */
  priority?: boolean;
  /** Třída obrázku. Výchozí `article-figure__media` dává rámeček a bílý podklad. */
  imageClassName?: string;
  /** Obrázek bez výchozí třídy, tedy bez rámečku. */
  plain?: boolean;
  imageStyle?: CSSProperties;
  /**
   * Posuvný obal kolem obrázku. `true` použije třídu `article-figure__scroll`,
   * objekt předá obalu vlastní atributy.
   */
  scroll?: boolean | (HTMLAttributes<HTMLDivElement> & DataAttributes);
  /** Odkaz kolem obrázku, obvykle na soubor v plné velikosti. */
  link?: string | AnchorHTMLAttributes<HTMLAnchorElement>;
  /** Přístupný název odkazu kolem obrázku. */
  linkLabel?: string;
  /** Obsah mezi obrázkem a popiskem, například klíč k barvám nebo panely testů. */
  after?: ReactNode;
  /** Popisek pod obrázkem. */
  children: ReactNode;
};

/**
 * Obrázek s popiskem. Jediné místo, kde vzniká blok `<figure>` s rastrovým nebo
 * vektorovým obrázkem, volitelným posuvným obalem, odkazem na plnou velikost
 * a popiskem `<figcaption>`.
 */
export default function ArticleFigure({
  src,
  alt,
  width,
  height,
  sizes,
  priority,
  imageClassName = "article-figure__media",
  plain = false,
  imageStyle,
  scroll,
  link,
  linkLabel,
  after,
  className = "article-figure",
  children,
  ...figure
}: ArticleFigureProps) {
  let media: ReactNode = (
    <ArticleImage
      className={plain ? undefined : imageClassName}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      style={imageStyle}
    />
  );

  if (link) {
    const anchor = typeof link === "string" ? { href: link } : link;
    media = <a aria-label={linkLabel} {...anchor}>{media}</a>;
  }

  if (scroll) {
    const frame = scroll === true ? { className: "article-figure__scroll" } : scroll;
    media = <div {...frame}>{media}</div>;
  }

  return (
    <figure className={className} {...figure}>
      {media}
      {after}
      <figcaption>{children}</figcaption>
    </figure>
  );
}
