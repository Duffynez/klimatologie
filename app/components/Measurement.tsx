"use client";

import { useEffect } from "react";
import { eventEndpoint, eventRequestUrl, linkEvent, type MeasuredEvent } from "@/app/lib/measurement";

type PrivacyNavigator = Navigator & { globalPrivacyControl?: boolean };

function optedOut() {
  const browser = navigator as PrivacyNavigator;
  return browser.doNotTrack === "1" || browser.globalPrivacyControl === true;
}

const sent = new Set<string>();

/** Odešle událost. Stejná událost se z jedné stránky odešle nejvýš jednou. */
export function reportEvent(event: MeasuredEvent | null) {
  if (!event || !eventEndpoint || typeof window === "undefined" || optedOut()) return;
  const key = window.location.pathname + " " + event.name;
  if (sent.has(key)) return;
  sent.add(key);
  const pixel = new Image();
  // Odkazující stránku prohlížeč nepřipojí, adresa stránky jde jen v parametru `t`.
  pixel.referrerPolicy = "no-referrer";
  pixel.src = eventRequestUrl(eventEndpoint, event, window.location.pathname);
}

/** Zachytává kliknutí na zdroje a data na celém webu. Nic nevykresluje. */
export function Measurement() {
  useEffect(() => {
    if (!eventEndpoint) return;
    const onClick = (click: MouseEvent) => {
      const link = click.target instanceof Element ? click.target.closest("a[href]") : null;
      if (!link) return;
      const card = link.closest(".source-card[id]");
      reportEvent(linkEvent(link.getAttribute("href") ?? "", window.location.pathname, card?.id));
    };
    // Kliknutí prostředním tlačítkem hlásí událost auxclick.
    document.addEventListener("click", onClick);
    document.addEventListener("auxclick", onClick);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("auxclick", onClick);
    };
  }, []);

  return null;
}
