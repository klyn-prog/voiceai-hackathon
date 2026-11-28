"use client";

import Link from "next/link";
import { useState } from "react";
import { SgScene } from "@/components/art/sg-scenes";
import { ThemeTag } from "@/components/ds/badge";
import { CountdownTimer } from "@/components/ds/timer";
import { buttonStyles } from "@/components/ui";
import { appConfig } from "@/config/app";
import { fakePhoto } from "@/prototype/data";

export function DrillScreen() {
  const [timerKey, setTimerKey] = useState(0);
  const [seconds, setSeconds] = useState<number>(appConfig.drill.prepSeconds);
  const [timeUp, setTimeUp] = useState(false);
  const [notesOpen, setNotesOpen] = useState(false);

  return (
    <main className="mx-auto max-w-md pb-12">
      {/* Full-bleed photo */}
      <figure className="relative">
        <SgScene scene={fakePhoto.scene} className="aspect-[5/3] w-full" />
        <figcaption className="absolute inset-x-0 top-0 bg-gradient-to-b from-ink/85 to-transparent px-4 pb-10 pt-3 text-white">
          <span className="block text-sm font-bold opacity-90">Look carefully at this photo</span>
          <span className="block text-lg font-extrabold">{fakePhoto.title}</span>
        </figcaption>
        <span className="absolute bottom-3 left-3 rounded-pill bg-white/90 px-2 py-0.5 text-xs font-bold text-ink-soft">
          Placeholder picture · real photos in Phase 3
        </span>
      </figure>

      <div className="px-4">
        <div className="mt-5 flex justify-center">
          <CountdownTimer
            key={timerKey}
            seconds={seconds}
            amberAt={appConfig.drill.amberWarningSeconds}
            onDone={() => setTimeUp(true)}
            size={170}
          />
        </div>

        <p className="mt-4 text-center text-ink-soft">
          Think about: <strong className="text-ink">What is happening? Why? Has something like this happened to you?</strong>
        </p>
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          {fakePhoto.themes.map((t) => (
            <ThemeTag key={t} theme={t} />
          ))}
        </div>

        {/* Optional notes */}
        <div className="mt-5 rounded-card border border-line bg-surface p-4">
          <button
            type="button"
            className="flex w-full items-center justify-between font-extrabold"
            aria-expanded={notesOpen}
            onClick={() => setNotesOpen((o) => !o)}
          >
            <span>📝 My notes (optional)</span>
            <span aria-hidden>{notesOpen ? "▲" : "▼"}</span>
          </button>
          {notesOpen && (
            <textarea
              aria-label="My notes"
              rows={4}
              placeholder="Jot down ideas, e.g. neighbours · mid-autumn · lanterns"
              className="mt-3 w-full rounded-2xl border-2 border-line p-3 outline-none focus:border-coral"
            />
          )}
        </div>

        <div className="mt-5 space-y-3">
          <Link href="/prototype/live" className={buttonStyles.primary}>
            {timeUp ? "Time's up — start talking ▶" : "I'm ready — start talking ▶"}
          </Link>
          <button
            type="button"
            className={buttonStyles.quiet}
            onClick={() => {
              setSeconds(appConfig.drill.amberWarningSeconds + 5);
              setTimerKey((k) => k + 1);
            }}
          >
            Demo: jump to the last minute
          </button>
        </div>
      </div>
    </main>
  );
}
