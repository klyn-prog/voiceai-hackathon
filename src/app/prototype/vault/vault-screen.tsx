"use client";

import { useState } from "react";
import { Examiner } from "@/components/examiner/examiner";
import { NewCardReveal, StoryCard, type StoryCardData } from "@/components/ds/story-card";
import { ProgressBar } from "@/components/ds/progress";
import { buttonStyles } from "@/components/ui";
import { getPersona } from "@/config/personas";
import { THEMES } from "@/config/themes";
import { coveredThemes, fakeCards, fakeNewCard } from "@/prototype/data";

export function VaultScreen() {
  const persona = getPersona();
  const [cards, setCards] = useState<StoryCardData[]>(fakeCards);
  const [reveal, setReveal] = useState<StoryCardData | null>(null);
  const covered = new Set([...coveredThemes, ...cards.flatMap((c) => c.themes)]);
  const missing = THEMES.filter((t) => !covered.has(t.id));
  const suggestion = missing[0];

  return (
    <main className="mx-auto max-w-md px-4 pb-16 pt-5">
      <h1 className="text-2xl font-extrabold">📚 Story Vault</h1>
      <p className="text-ink-soft">Your real-life stories, ready to use in the exam.</p>

      {/* Suggested chat */}
      <section className="mt-4 flex items-center gap-3 rounded-card bg-violet-soft p-4">
        <div className="shrink-0">
          <Examiner persona={persona} state="idle" size={80} />
        </div>
        <div className="grow">
          <p className="text-sm font-bold text-violet">Today&apos;s story chat</p>
          <p className="font-extrabold leading-snug">
            {suggestion ? `Tell ${persona.name} about ${suggestion.storyPrompt}` : "Tell me about your week!"}
          </p>
          <button
            type="button"
            className="mt-2 min-h-11 rounded-2xl bg-violet px-4 font-extrabold text-white"
            onClick={() => {
              if (!cards.some((c) => c.id === fakeNewCard.id)) setCards((c) => [fakeNewCard, ...c]);
              setReveal(fakeNewCard);
            }}
          >
            Start chat ▶
          </button>
          <p className="mt-1 text-xs text-ink-soft">Prototype: skips straight to the new card.</p>
        </div>
      </section>

      {/* Theme coverage map */}
      <section className="mt-5 rounded-card border border-line bg-surface p-4">
        <h2 className="mb-2 text-lg font-extrabold">Theme map</h2>
        <ProgressBar value={covered.size} max={THEMES.length} label="Themes with a story" showValue tone="teal" />
        <ul className="mt-4 grid grid-cols-2 gap-2">
          {THEMES.map((t) => {
            const has = covered.has(t.id);
            return (
              <li
                key={t.id}
                className={`flex items-center gap-2 rounded-2xl p-2 text-sm font-bold ${
                  has ? "bg-teal-soft text-teal" : "border-2 border-dashed border-line text-ink-soft"
                }`}
              >
                <span aria-hidden className="text-lg">
                  {t.emoji}
                </span>
                <span className="grow">{t.label}</span>
                <span aria-hidden>{has ? "✓" : "＋"}</span>
                <span className="sr-only">{has ? "has a story" : "no story yet"}</span>
              </li>
            );
          })}
        </ul>
      </section>

      {/* Card collection */}
      <section className="mt-5">
        <h2 className="mb-1 text-lg font-extrabold">My Story Cards ({cards.length})</h2>
        <p className="mb-3 text-sm text-ink-soft">Tap a card to flip it and see the details.</p>
        <div className="grid grid-cols-2 justify-items-center gap-3">
          {cards.map((c) => (
            <StoryCard key={c.id} card={c} width={168} />
          ))}
        </div>
      </section>

      <button type="button" className={`${buttonStyles.quiet} mt-4`} onClick={() => setReveal(fakeNewCard)}>
        Demo: show the &quot;new card&quot; reveal again
      </button>

      {reveal && <NewCardReveal card={reveal} onClose={() => setReveal(null)} />}
    </main>
  );
}
