import { Fragment, type ReactNode } from "react";
import sizes from "@/app/data/fileSizes.json";

// Odkazy na soubory s daty a výpočty. Pod obrázkem stojí jeden tichý řádek (FigureFiles),
// úplný seznam s formátem a velikostí má článek jednou (FileList). Velikosti zapisuje
// scripts/build-file-sizes.mjs.

const fileSizes = sizes as Record<string, number>;

const formatNames: Record<string, string> = {
  py: "skript v Pythonu",
  mjs: "skript v JavaScriptu",
  txt: "text",
  md: "text",
};

export function fileFormat(href: string) {
  const extension = href.split(/[?#]/)[0].match(/\.([a-z0-9_]+)$/i)?.[1].toLowerCase() ?? "";
  return formatNames[extension] ?? extension.toUpperCase();
}

export function fileSize(href: string) {
  const bytes = fileSizes[href.split(/[?#]/)[0]];
  if (bytes === undefined) return undefined;
  const [value, unit] = bytes < 1_000_000 ? [Math.max(bytes / 1000, 0.1), "kB"] : [bytes / 1_000_000, "MB"];
  return `${value.toLocaleString("cs-CZ", { maximumFractionDigits: value < 10 ? 1 : 0 })}\u00a0${unit}`;
}

/** Zdroj a licence obrázku na vlastním řádku popisku, oddělené od návodu ke čtení. */
export function FigureSource({ children }: { children: ReactNode }) {
  return <span className="figure-source">{children}</span>;
}

/** Jeden tichý řádek pod obrázkem: „data · skript“. Patří na konec popisku. */
export function FigureFiles({ files }: { files: { href: string; label: string }[] }) {
  return (
    <span className="figure-files">
      {files.map(({ href, label }, index) => (
        <Fragment key={href}>
          {index > 0 && " · "}
          <a href={href} download>{label}</a>
        </Fragment>
      ))}
    </span>
  );
}

/** Seznam souborů ke stažení s popisem, formátem a velikostí. */
export function FileList({ files }: { files: { href: string; label: ReactNode; note?: ReactNode }[] }) {
  return (
    <ul className="file-list">
      {files.map(({ href, label, note }) => (
        <li key={href}>
          <a href={href} download>{label}</a>
          <span className="file-list__meta"> ({[fileFormat(href), fileSize(href)].filter(Boolean).join(", ")})</span>
          {note && <> {note}</>}
        </li>
      ))}
    </ul>
  );
}
