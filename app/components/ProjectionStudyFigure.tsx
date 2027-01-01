import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";
import { FigureFiles, FigureSource } from "./FileLinks";

type Props = {
  id: string;
  src: string;
  height: number;
  alt: string;
  /** Zdroj a licence grafu na vlastním tichém řádku za návodem ke čtení. */
  source?: ReactNode;
  /** Soubory ke grafu s krátkými popisky, obvykle „data“ a „skript“. */
  files?: { href: string; label: string }[];
  /** Starší zápis jediného souboru. Bez `dataLabel` se ukáže jako „data“ na řádku souborů. */
  dataHref?: string;
  /** S vlastním popiskem navazuje odkaz na větu v `children`. Nové články používají `files`. */
  dataLabel?: string;
  children: ReactNode;
};

/** Graf projekce v jednotné šířce. Popisek: návod ke čtení, zdroj a licence, řádek souborů. */
export function ProjectionStudyFigure({ id, src, height, alt, source, files, dataHref, dataLabel, children }: Props) {
  const fileRow = files ?? (dataHref && !dataLabel ? [{ href: dataHref, label: "data" }] : []);
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      src={src}
      width={440}
      height={height}
      alt={alt}>
      {children}
      {dataHref && dataLabel && <> <a href={dataHref} download>{dataLabel}</a></>}
      {source && <FigureSource>{source}</FigureSource>}
      {fileRow.length > 0 && <FigureFiles files={fileRow} />}
    </ArticleFigure>
  );
}
