"use client";

import { useSyncExternalStore } from "react";

// Dyslexia-friendly reading mode, remembered on this device.

function subscribe(cb: () => void) {
  window.addEventListener("cc-font-change", cb);
  return () => window.removeEventListener("cc-font-change", cb);
}
const getSnapshot = () => document.documentElement.dataset.font === "lexend";
const getServerSnapshot = () => false;

export function ReadingFontToggle() {
  const on = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  function toggle() {
    const next = !on;
    if (next) document.documentElement.dataset.font = "lexend";
    else delete document.documentElement.dataset.font;
    try {
      if (next) localStorage.setItem("cc_font", "lexend");
      else localStorage.removeItem("cc_font");
    } catch {
      // Private browsing: it still works until the page is closed.
    }
    window.dispatchEvent(new Event("cc-font-change"));
  }

  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      onClick={toggle}
      className="flex w-full items-center justify-between gap-3 rounded-2xl border-2 border-line bg-surface px-4 py-3 text-left"
    >
      <span>
        <span className="block font-display font-semibold">Easy-read font</span>
        <span className="block text-sm text-ink-soft">A dyslexia-friendly font with more space between letters</span>
      </span>
      <span
        aria-hidden
        className={`relative h-8 w-14 shrink-0 rounded-pill transition-colors ${on ? "bg-teal" : "bg-line"}`}
      >
        <span
          className={`absolute top-1 grid size-6 place-items-center rounded-full bg-white text-xs font-display font-semibold transition-all ${
            on ? "left-7 text-teal" : "left-1 text-ink-soft"
          }`}
        >
          {on ? "✓" : ""}
        </span>
      </span>
    </button>
  );
}
