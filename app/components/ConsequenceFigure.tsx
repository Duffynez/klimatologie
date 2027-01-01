import type { ReactNode } from "react";
import ArticleFigure from "./ArticleFigure";
import { FigureFiles, FigureSource, FileList } from "./FileLinks";

type FileLink = { href: string; label: string };

type ConsequenceFigureProps = {
  id: string;
  /** Složka článku v `public`, například `/media/dusledky/povodne`. */
  media: string;
  /** Jméno souboru SVG bez přípony. */
  file: string;
  height: number;
  alt: string;
  /** Zdroj a licence údajů. Větu o tom, kdo obrázek sestavil, doplní komponenta. */
  source: ReactNode;
  /** Obrázek stojí na vlastním výpočtu, pod obrázkem přibude odkaz na jeho výsledky. */
  ownCalculation?: boolean;
  /** Další soubory, které patří právě k tomuto obrázku. */
  files?: FileLink[];
  /** Co obrázek ukazuje a jak ho číst. */
  children: ReactNode;
};

/** Graf článku v Důsledcích: návod ke čtení, na vlastním řádku zdroj a nakonec „data · skript“. */
export function ConsequenceFigure({
  id, media, file, height, alt, source, ownCalculation = false, files = [], children,
}: ConsequenceFigureProps) {
  return (
    <ArticleFigure
      id={id}
      className="article-figure max-w-xl"
      imageClassName="article-figure__media h-auto"
      src={`${media}/${file}.svg`}
      width={440}
      height={height}
      alt={alt}
    >
      {children}
      <FigureSource>{source} Obrázek sestavila Klimatologie.eu.</FigureSource>
      <FigureFiles
        files={[
          { href: `${media}/data.json`, label: "data" },
          ...(ownCalculation ? [{ href: `${media}/vypocty.json`, label: "výpočty" }] : []),
          ...files,
          { href: `${media}/graf.py`, label: "skript" },
        ]}
      />
    </ArticleFigure>
  );
}

/** Úplný seznam souborů článku. Stojí jednou, na konci článku za shrnutím. */
export function ConsequenceFiles({ children, files }: {
  /** Jedna věta o tom, co jde soubory zopakovat. */
  children: ReactNode;
  files: { href: string; label: ReactNode; note?: ReactNode }[];
}) {
  return (
    <details className="method-details" id="data-a-postup">
      <summary>Data a postup pro zopakování</summary>
      <p>{children}</p>
      <FileList files={files} />
    </details>
  );
}
