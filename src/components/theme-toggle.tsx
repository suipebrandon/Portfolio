"use client";

import { useSyncExternalStore } from "react";
import { Icon } from "./icons";

const root = () => document.documentElement;
const isLight = () => root().dataset.theme === "light";

const subscribe = (changed: () => void) => {
  const observer = new MutationObserver(changed);
  observer.observe(root(), { attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
};

export function ThemeToggle() {
  const light = useSyncExternalStore(subscribe, isLight, () => false);
  const label = light ? "Switch to dark mode" : "Switch to light mode";

  const toggle = () => {
    const next = light ? "dark" : "light";
    root().dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Private browsing can block storage. The switch still works for this visit.
    }
  };

  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={toggle}
      aria-label={label}
      title={label}
    >
      <Icon name={light ? "moon" : "sun"} />
    </button>
  );
}
