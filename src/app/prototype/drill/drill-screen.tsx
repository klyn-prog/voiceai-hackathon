"use client";

import Link from "next/link";
import { ChevronDown, ChevronUp, NotebookPen } from "lucide-react";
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
          <span className="block font-display text-sm font-semibold">Look carefully at this photo</span>
          <span className="block font-display text-xl font-bold">{fakePhoto.title}</span>
        </figcaption>
        <span className="absolute bottom-3 left-3 rounded-pill bg-cream px-2.5 py-0.5 text-xs font-semibold text-ink">
          Placeholder picture · real photos in Phase 3
        </span>
      </figure>

      <div className="px-4">
        <div className="mt-6 flex justify-center">
          <CountdownTimer
            key={timerKey}
            seconds={seconds}
            amberAt={appConfig.drill.amberWarningSeconds}
            onDone={() => setTimeUp(true)}
            size={180}
          />
        </div>

        <h2 className="mt-5 text-center font-display text-xl font-semibold">Think about…</h2>
        <ul className="mt-2 flex flex-col gap-2">
          {["What is happening?", "Why do you think so?", "Has this happened to you?"].map((q, i) => (
            <li key={q} className="flex items-center gap-3 rounded-pill bg-surface px-4 py-2.5 font-medium shadow-card">
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-ink font-display text-sm font-bold text-white">
                {i + 1}
              </span>
              {q}
            </li>
          ))}
        </ul>
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {fakePhoto.themes.map((t) => (
            <ThemeTag key={t} theme={t} />
          ))}
        </div>

        {/* Optional notes */}
        <div className="mt-5">
          <button
            type="button"
            className="flex w-full items-center justify-between rounded-pill bg-sun-soft px-5 py-3 font-display font-semibold"
            aria-expanded={notesOpen}
            onClick={() => setNotesOpen((o) => !o)}
          >
            <span className="inline-flex items-center gap-2">
              <NotebookPen size={18} strokeWidth={2.4} aria-hidden /> My notes (optional)
            </span>
            {notesOpen ? <ChevronUp size={20} aria-hidden /> : <ChevronDown size={20} aria-hidden />}
          </button>
          {notesOpen && (
            <textarea
              aria-label="My notes"
              rows={4}
              placeholder="Jot down ideas, e.g. neighbours · mid-autumn · lanterns"
              className="mt-3 w-full rounded-2xl border-[3px] border-line bg-surface p-3 outline-none focus:border-ink"
            />
          )}
        </div>

        <div className="mt-6 flex flex-col gap-3">
          <Link href="/prototype/live" className={buttonStyles.primary}>
            {timeUp ? "Time's up — start talking" : "I'm ready — start talking"}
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
