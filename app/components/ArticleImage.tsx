import type { ImgHTMLAttributes } from "react";
import variants from "@/app/data/imageVariants.json";

type Variant = { src: string; width: number; height: number; fullWidth?: number };

const imageVariants = variants as Record<string, Variant>;

type ArticleImageProps = Omit<ImgHTMLAttributes<HTMLImageElement>, "src" | "alt" | "width" | "height"> & {
  src: string;
  alt: string;
  width?: number | string;
  height?: number | string;
  /** Obrázek nad ohybem stránky: načte se hned a s vyšší prioritou. */
  priority?: boolean;
  /** Zůstává kvůli starším článkům, na výsledek nemá vliv. */
  unoptimized?: boolean;
};

/**
 * Adresa zmenšené kopie obrázku ve WebP. Když kopie neexistuje, vrátí původní adresu.
 * Kopie vytváří `scripts/build-image-variants.mjs`.
 */
export function displayImageSrc(src: string) {
  return imageVariants[src]?.src ?? src;
}

/**
 * Obrázek v článku. U rastrového obrázku z `public/media` a `public/data` zobrazí
 * zmenšenou kopii ve WebP a původní soubor ponechá v `data-full`, odkud ho otevírá
 * zvětšení po kliknutí. Vektorové a vzdálené obrázky vykreslí beze změny.
 */
export default function ArticleImage({
  src,
  alt,
  width,
  height,
  priority = false,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars -- vlastnost se do <img> nepředává
  unoptimized: _unoptimized,
  loading,
  decoding,
  ...rest
}: ArticleImageProps) {
  const variant = imageVariants[src];
  const shown = variant && variant.src !== src ? variant : undefined;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- statický export, kopie obrázků připravuje vlastní skript
    <img
      {...rest}
      src={shown ? shown.src : src}
      alt={alt}
      width={variant ? variant.width : width}
      height={variant ? variant.height : height}
      loading={loading ?? (priority ? "eager" : "lazy")}
      decoding={decoding ?? "async"}
      fetchPriority={priority ? "high" : rest.fetchPriority}
      data-full={shown ? src : undefined}
      data-full-width={shown?.fullWidth}
    />
  );
}
