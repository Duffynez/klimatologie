import type { AnchorHTMLAttributes, CSSProperties, HTMLAttributes, ReactNode } from "react";
import ArticleImage, { fullSizeImageHref } from "@/app/components/ArticleImage";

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
  /**
   * Vysvětlující schéma s drobným textem (Mechanismy). Ukáže se celé na šířku obalu a na výšku okna se
   * zmenší, jen dokud zůstane text čitelný (pravidlo `img[data-schema]` v app/globals.css).
   */
  schema?: boolean;
  /** Odkaz kolem obrázku, obvykle na soubor v plné velikosti. Prohlížeč obrázků ho zachytí. */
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
  schema = false,
  link,
  linkLabel,
  after,
  className = "article-figure",
  children,
  ...figure
}: ArticleFigureProps) {
  // Schéma a obrázek v obalu `scroll` s vlastní třídou (grafy v Pozorování) se omezují i výškou okna. Šířku z výšky umí CSS
  // spočítat jen z poměru stran, proto ho obrázek dostává v proměnné (pravidlo v app/globals.css).
  const ratio = Number(width) / Number(height);
  const ratioStyle = (schema || (scroll && scroll !== true)) && ratio > 0 && Number.isFinite(ratio)
    ? ({ "--image-ratio": Number(ratio.toFixed(4)), ...imageStyle } as CSSProperties)
    : imageStyle;

  let media: ReactNode = (
    <ArticleImage
      className={plain ? undefined : imageClassName}
      src={src}
      alt={alt}
      width={width}
      height={height}
      sizes={sizes}
      priority={priority}
      style={ratioStyle}
      data-schema={schema ? "" : undefined}
    />
  );

  if (link) {
    const anchor = typeof link === "string" ? { href: link } : link;
    // Odkaz na tentýž obrázek vede na kopii ve WebP, pokud má plné rozměry (místo PNG o 2 MB).
    // S JavaScriptem kliknutí otevře prohlížeč obrázků, odkaz zůstává pro čtenáře bez něj.
    const href = anchor.href === src ? fullSizeImageHref(src) : anchor.href;
    media = <a aria-label={linkLabel} {...anchor} href={href}>{media}</a>;
  }

  if (scroll) {
    const frame = scroll === true ? { className: "article-figure__scroll" } : scroll;
    // Značka pro společné pravidlo v app/globals.css, které ruší pevnou nejmenší šířku z modulů článků.
    media = <div {...frame} data-figure-scroll={scroll === true ? undefined : ""}>{media}</div>;
  }

  return (
    <figure className={className} {...figure}>
      {media}
      {after}
      <figcaption>{children}</figcaption>
    </figure>
  );
}
