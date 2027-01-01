import ArticleFigure from "@/app/components/ArticleFigure";
import type { ReactNode } from "react";

type Props = {
  id: string;
  src: string;
  height: number;
  alt: string;
  dataHref: string;
  dataLabel: string;
  children: ReactNode;
};

export function ProjectionStudyFigure({ id, src, height, alt, dataHref, dataLabel, children }: Props) {
  return (
    <ArticleFigure id={id} className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      src={src}
      width={440}
      height={height}
      alt={alt}>
      {children} <a className="text-link" href={dataHref} download>{dataLabel}</a>
    </ArticleFigure>
  );
}
