"use client";

import { useEffect, useRef, useState } from "react";
import { ThemeArt } from "@/components/art/theme-art";
import { ThemeTag } from "@/components/ds/badge";
import { themeById, type ThemeId } from "@/config/themes";

export type Rarity = "common" | "rare" | "epic" | "legendary";

// Rarity is shown by frame colour AND a word AND a different icon shape.
export const RARITY: Record<Rarity, { label: string; icon: string; frame: string; text: string }> = {
  common: { label: "Common", icon: "●", frame: "var(--cc-rarity-common)", text: "text-ink" },
  rare: { label: "Rare", icon: "◆", frame: "var(--cc-rarity-rare)", text: "text-sky" },
  epic: { label: "Epic", icon: "★", frame: "var(--cc-rarity-epic)", text: "text-violet" },
  legendary: { label: "Legendary", icon: "♛", frame: "var(--cc-rarity-legendary)", text: "text-gold-ink" },
};

export type StoryCardData = {
  id: string;
  title: string;
  summary: string;
  themes: ThemeId[];
  rarity: Rarity;
  details: { who: string; what: string; where: string; feelings: string; lesson: string };
};

function RarityPill({ rarity }: { rarity: Rarity }) {
  const r = RARITY[rarity];
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-pill bg-surface px-2 py-0.5 text-xs font-display font-semibold ${r.text}`}
      style={{ boxShadow: `inset 0 0 0 2px ${r.frame}` }}
    >
      <span aria-hidden>{r.icon}</span>
      {r.label}
    </span>
  );
}

function Frame({ rarity, children }: { rarity: Rarity; children: React.ReactNode }) {
  const frame = RARITY[rarity].frame;
  const legendary = rarity === "legendary";
  return (
    <div
      className="relative h-full overflow-hidden rounded-card p-1.5 shadow-card"
      style={{
        background: legendary
          ? "linear-gradient(135deg, #f5d36b, #c98a00 40%, #ffe9a8 60%, #c98a00)"
          : frame,
      }}
    >
      <div className="relative flex h-full flex-col overflow-hidden rounded-[1.2rem] bg-surface">{children}</div>
    </div>
  );
}

/** A collectible Story Card. Tap to flip and see the story details. */
export function StoryCard({ card, width = 220 }: { card: StoryCardData; width?: number }) {
  const [flipped, setFlipped] = useState(false);
  const main = themeById(card.themes[0]);
  const compact = width < 200;
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      aria-label={`Story Card: ${card.title}. ${RARITY[card.rarity].label}. ${flipped ? "Showing details. Tap to see the front." : "Tap to see the details."}`}
      className="cc-flip block text-left"
      data-flipped={flipped}
      style={{ width, height: width * 1.4 }}
    >
      <div className="cc-flip-inner h-full">
        {/* Front */}
        <div className="cc-flip-face cc-flip-front h-full">
          <Frame rarity={card.rarity}>
            <div className={`relative shrink-0 overflow-hidden ${compact ? "h-[38%]" : "h-[44%]"}`}>
              <ThemeArt theme={main.id} className="h-full w-full" />
              {/* Shimmer for special cards — over the picture only, never over words */}
              {(card.rarity === "epic" || card.rarity === "legendary") && (
                <span
                  aria-hidden
                  className="pointer-events-none absolute -top-1/2 left-0 h-[200%] w-1/4 bg-white/35"
                  style={{ animation: "cc-shine 3.5s ease-in-out infinite" }}
                />
              )}
              <div className="absolute left-2 top-2">
                <RarityPill rarity={card.rarity} />
              </div>
            </div>
            <div className={`flex min-h-0 grow flex-col gap-1 ${compact ? "p-2.5" : "p-3"}`}>
              <h3 className={`line-clamp-3 font-display font-bold leading-tight ${compact ? "text-[0.95rem]" : "text-[1.05rem]"}`}>
                {card.title}
              </h3>
              <p className={`text-sm leading-snug text-ink-soft ${compact ? "line-clamp-2" : "line-clamp-3"}`}>
                {card.summary}
              </p>
              <div className="mt-auto flex flex-wrap gap-1 pt-1">
                {card.themes.slice(0, compact ? 1 : 2).map((t) => (
                  <ThemeTag key={t} theme={t} />
                ))}
              </div>
            </div>
          </Frame>
        </div>
        {/* Back */}
        <div className="cc-flip-face cc-flip-back h-full">
          <Frame rarity={card.rarity}>
            <div
              className={`flex h-full flex-col overflow-y-auto ${compact ? "gap-1 p-2.5 text-xs" : "gap-1.5 p-3 text-sm"}`}
            >
              <p className="font-display font-bold">{card.title}</p>
              {(
                [
                  ["Who", card.details.who],
                  ["What", card.details.what],
                  ["Where", card.details.where],
                  ["Feelings", card.details.feelings],
                  ["Lesson", card.details.lesson],
                ] as const
              ).map(([k, v]) => (
                <p key={k} className="leading-snug">
                  <span className="font-display font-semibold text-coral-ink">{k}: </span>
                  {v}
                </p>
              ))}
              <p className="mt-auto text-xs font-bold text-ink-soft">Tap to flip back</p>
            </div>
          </Frame>
        </div>
      </div>
    </button>
  );
}

/** "New card!" reveal. Short, skippable, and calm when reduce-motion is on. */
export function NewCardReveal({ card, onClose }: { card: StoryCardData; onClose: () => void }) {
  const closeRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`New Story Card: ${card.title}`}
      className="fixed inset-0 z-50 grid place-items-center bg-ink/85 p-4"
      onClick={onClose}
    >
      <div className="flex flex-col items-center gap-4" onClick={(e) => e.stopPropagation()}>
        <p className="font-display text-3xl font-bold text-white" style={{ animation: "cc-rise 400ms var(--cc-ease) both" }}>
          ✨ New Story Card! ✨
        </p>
        <div style={{ animation: "cc-pop 650ms var(--cc-ease) both" }}>
          <StoryCard card={card} width={240} />
        </div>
        <p className="font-bold text-white">
          {RARITY[card.rarity].icon} {RARITY[card.rarity].label} card added to your Story Vault
        </p>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          className="cc-press min-h-[52px] rounded-pill bg-sun px-7 font-display text-lg font-semibold text-ink [--cc-press-edge:#c98a00]"
        >
          Awesome — continue
        </button>
      </div>
    </div>
  );
}
