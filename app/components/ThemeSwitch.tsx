"use client";

import { useEffect, useSyncExternalStore } from "react";
import { applyTheme, darkQuery, themeEvent, themeKey, type Theme } from "./theme";

const choices: { value: Theme; label: string }[] = [
  { value: "system", label: "Podle zařízení" },
  { value: "light", label: "Světlý" },
  { value: "dark", label: "Tmavý" },
];

// Volba platí i v prohlížeči, který ukládání nepovolí, jen se nepřenese na další stránku.
let unsaved: Theme | undefined;

function storedTheme(): Theme {
  let value: string | null = unsaved ?? null;
  try {
    value = localStorage.getItem(themeKey) ?? value;
  } catch {
    // Úložiště není dostupné.
  }
  return value === "light" || value === "dark" ? value : "system";
}

function subscribe(onChange: () => void) {
  // Událost storage ohlásí změnu v jiné kartě, vlastní událost změnu v této.
  const update = () => {
    applyTheme(storedTheme(), darkQuery);
    onChange();
  };
  window.addEventListener("storage", update);
  window.addEventListener(themeEvent, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(themeEvent, update);
  };
}

function choose(theme: Theme) {
  unsaved = theme;
  try {
    if (theme === "system") localStorage.removeItem(themeKey);
    else localStorage.setItem(themeKey, theme);
  } catch {
    // Úložiště není dostupné, volba platí do zavření stránky.
  }
  window.dispatchEvent(new Event(themeEvent));
}

/** Přepínač vzhledu v patičce. Bez JavaScriptu by nefungoval, proto ho CSS v tom případě skryje. */
export function ThemeSwitch() {
  const theme = useSyncExternalStore(subscribe, storedTheme, (): Theme => "system");

  // Styly, které přibyly až po úvodním skriptu, dostanou stejnou volbu.
  useEffect(() => applyTheme(storedTheme(), darkQuery), []);

  return (
    <fieldset className="theme-switch">
      <legend>Vzhled webu</legend>
      {choices.map(({ value, label }) => (
        <label key={value}>
          <input type="radio" name="vzhled" value={value} checked={theme === value} onChange={() => choose(value)} />
          <span>{label}</span>
        </label>
      ))}
    </fieldset>
  );
}
