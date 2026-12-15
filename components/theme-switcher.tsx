"use client";

import { useSyncExternalStore } from "react";

// Preview-only: flips between the design directions in app/themes.css.
const THEMES = [
  { id: "afterglow", short: "Current", long: "" },
  { id: "console", short: "A", long: " · Console" },
  { id: "gallery", short: "B", long: " · Gallery" },
  { id: "sunlit", short: "C", long: " · Sunlit" },
];

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ["data-theme"],
  });
  return () => observer.disconnect();
}

const readTheme = () => document.documentElement.dataset.theme ?? "afterglow";

function applyTheme(id: string) {
  const root = document.documentElement;
  if (id === "afterglow") root.removeAttribute("data-theme");
  else root.setAttribute("data-theme", id);
  try {
    localStorage.setItem("theme", id);
  } catch {}
  const url = new URL(window.location.href);
  url.searchParams.set("theme", id);
  window.history.replaceState(null, "", url);
}

export function ThemeSwitcher() {
  const theme = useSyncExternalStore(subscribe, readTheme, () => "afterglow");

  return (
    <div
      className="theme-switcher"
      role="group"
      aria-label="Design direction preview"
    >
      <span>Direction</span>
      {THEMES.map((t) => (
        <button
          key={t.id}
          type="button"
          aria-pressed={theme === t.id}
          onClick={() => applyTheme(t.id)}
        >
          {t.short}
          {t.long && <span className="ts-long">{t.long}</span>}
        </button>
      ))}
    </div>
  );
}
