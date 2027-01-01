import Image from "@/app/components/ArticleImage";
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
    <figure id={id} className="article-figure max-w-xl">
      <Image className="article-figure__media h-auto" src={src} width={440} height={height} alt={alt} unoptimized />
      <figcaption>
        {children} <a className="text-link" href={dataHref} download>{dataLabel}</a>
      </figcaption>
    </figure>
  );
}
