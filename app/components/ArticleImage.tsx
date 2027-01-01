import type { ImgHTMLAttributes } from "react";
import variants from "@/app/data/imageVariants.json";

type Variant = {
  src: string;
  width: number;
  height: number;
  fullWidth?: number;
  /** Menší kopie pro úzké obrazovky, vzniká u kopií širších než 1000 px. */
  small?: { src: string; width: number };
};

// Zobrazená šířka pro výběr ze `srcset`: na telefonu šířka okna, v širším okně větší kopie
// (schémata Mechanismů se zobrazují až 1180 px široká). Hodnotu `sizes="auto"` nepoužíváme:
// prohlížeč při ní obrázku bez pevné šířky v CSS přisoudí vlastní šířku 300 px.
// Vlastnost `sizes` z článků vznikla pro dřívější posuvné šířky a do výběru nevstupuje.
const variantSizes = "(max-width: 600px) 100vw, 1200px";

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
 * Adresa souboru pro odkaz „v plné velikosti“. Kopii ve WebP vrátí jen tehdy, když má
 * stejné rozměry jako původní soubor. Zmenšená kopie plnou velikostí není, proto u ní
 * zůstává adresa originálu.
 */
export function fullSizeImageHref(src: string) {
  const variant = imageVariants[src];
  if (!variant || variant.src === src) return src;
  return (variant.fullWidth ?? variant.width) <= variant.width ? variant.src : src;
}

/**
 * Obrázek v článku. U rastrového obrázku z `public/media` a `public/data` zobrazí
 * zmenšenou kopii ve WebP a původní soubor ponechá v `data-full`, odkud si ho bere
 * prohlížeč obrázků (`ImageLightbox.tsx`) při velkém přiblížení. Má-li kopie i menší
 * variantu, nabídne obě v `srcset` a prohlížeč si vybere podle zobrazené šířky.
 * Vektorové a vzdálené obrázky vykreslí beze změny.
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
  sizes,
  ...rest
}: ArticleImageProps) {
  const variant = imageVariants[src];
  const shown = variant && variant.src !== src ? variant : undefined;
  const srcSet = shown?.small ? `${shown.small.src} ${shown.small.width}w, ${shown.src} ${shown.width}w` : undefined;
  const imageSizes = srcSet ? variantSizes : sizes;

  return (
    // eslint-disable-next-line @next/next/no-img-element -- statický export, kopie obrázků připravuje vlastní skript
    <img
      {...rest}
      src={shown ? shown.src : src}
      srcSet={srcSet}
      sizes={imageSizes}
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
