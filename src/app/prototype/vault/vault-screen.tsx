"use client";

import { Mic, Plus } from "lucide-react";
import { useState } from "react";
import { ThemeIllustration } from "@/components/art/theme-art";
import { ProgressBar } from "@/components/ds/progress";
import { NewCardReveal, StoryCard, type StoryCardData } from "@/components/ds/story-card";
import { TabBar } from "@/components/ds/tab-bar";
import { buttonStyles } from "@/components/ui";
import { getPersona } from "@/config/personas";
import { THEMES } from "@/config/themes";
import { fakeCards, fakeNewCard } from "@/prototype/data";

/** One binder: collected Story Cards, plus an empty slot for every theme that still needs a story. */
export function VaultScreen() {
  const persona = getPersona();
  const [cards, setCards] = useState<StoryCardData[]>(fakeCards);
  const [reveal, setReveal] = useState<StoryCardData | null>(null);
  const covered = new Set(cards.flatMap((c) => c.themes));
  const missing = THEMES.filter((t) => !covered.has(t.id));

  function tellStory() {
    if (!cards.some((c) => c.id === fakeNewCard.id)) setCards((c) => [fakeNewCard, ...c]);
    setReveal(fakeNewCard);
  }

  return (
    <main className="mx-auto max-w-md px-4 pb-36 pt-5">
      <h1 className="font-display text-[1.9rem] font-bold leading-none">Story Vault</h1>
      <p className="mt-1 font-medium text-ink-soft">Real stories from your life, ready for the exam.</p>
      <div className="mt-4">
        <ProgressBar value={covered.size} max={THEMES.length} label="Themes with a story" showValue color="var(--cc-violet)" />
      </div>

      <div className="mt-5 grid grid-cols-2 justify-items-center gap-3">
        {cards.map((c) => (
          <StoryCard key={c.id} card={c} width={164} />
        ))}
        {missing.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={tellStory}
            className="relative flex w-[164px] flex-col items-center justify-end overflow-hidden rounded-card border-[3px] border-dashed p-3 text-center"
            style={{ height: 164 * 1.4, borderColor: t.color }}
            aria-label={`${t.label}: no story yet. Tell ${persona.name} a story about ${t.storyPrompt}.`}
          >
            <ThemeIllustration theme={t.id} className="absolute inset-x-0 top-3 h-1/2 w-full opacity-45" />
            <span className="relative font-display text-lg font-semibold leading-tight">{t.label}</span>
            <span className="relative mt-1 inline-flex items-center gap-1 rounded-pill bg-ink px-3 py-1 font-display text-sm font-semibold text-white">
              <Plus size={14} strokeWidth={3} aria-hidden /> Add a story
            </span>
          </button>
        ))}
      </div>

      <button type="button" onClick={tellStory} className={`${buttonStyles.teal} mt-6`}>
        <Mic size={20} strokeWidth={2.6} aria-hidden /> Tell {persona.name} a story
      </button>
      <p className="mt-2 text-center text-xs text-ink-soft">Prototype: skips straight to the new card.</p>

      {reveal && <NewCardReveal card={reveal} onClose={() => setReveal(null)} />}
      <TabBar active="vault" />
    </main>
  );
}
