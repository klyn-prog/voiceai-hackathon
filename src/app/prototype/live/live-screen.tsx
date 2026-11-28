"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SgScene } from "@/components/art/sg-scenes";
import { MicIndicator, TurnBanner, type Turn } from "@/components/ds/turn";
import { ExamRoom } from "@/components/examiner/examiner";
import { buttonStyles } from "@/components/ui";
import { getPersona, type ExaminerState } from "@/config/personas";
import { fakePhoto, fakeTranscript } from "@/prototype/data";

type Phase = { turn: Turn; examiner: ExaminerState; line: number };

/**
 * PROTOTYPE ONLY: acts out a pretend conversation so you can see every state.
 * In Phase 3 the same screen is driven by the real voice connection.
 */
export function LiveScreen() {
  const persona = getPersona();
  const [phase, setPhase] = useState<Phase>({ turn: "thinking", examiner: "thinking", line: -1 });
  const [shownWords, setShownWords] = useState(0);
  const [paused, setPaused] = useState(false);
  const [finished, setFinished] = useState(false);
  const [mouth, setMouth] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const [showPhoto, setShowPhoto] = useState(false);
  const raf = useRef<number>(0);

  // Step through the script.
  useEffect(() => {
    if (paused || finished) return;
    const next = phase.line + 1;
    if (phase.turn === "thinking") {
      const t = setTimeout(() => {
        if (next >= fakeTranscript.length) return setFinished(true);
        const speaker = fakeTranscript[next].speaker;
        setShownWords(1);
        setPhase({
          line: next,
          turn: speaker === "examiner" ? "examiner" : "you",
          examiner: speaker === "examiner" ? "speaking" : "listening",
        });
      }, phase.line < 0 ? 900 : 1100);
      return () => clearTimeout(t);
    }
    // Reveal the current line word by word (like live captions).
    const words = fakeTranscript[phase.line].text.split(" ");
    if (shownWords < words.length) {
      const t = setTimeout(() => setShownWords((w) => w + 1), phase.turn === "examiner" ? 170 : 210);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setPhase((p) => ({ ...p, turn: "thinking", examiner: "thinking" })), 700);
    return () => clearTimeout(t);
  }, [phase, shownWords, paused, finished]);

  // Fake mouth movement and mic loudness.
  useEffect(() => {
    const tick = (now: number) => {
      const speaking = !paused && phase.turn === "examiner";
      const listening = !paused && phase.turn === "you";
      setMouth(speaking ? 0.35 + 0.65 * Math.abs(Math.sin(now / 90) * Math.sin(now / 230)) : 0);
      setMicLevel(listening ? 0.25 + 0.6 * Math.abs(Math.sin(now / 120) * Math.cos(now / 310)) : 0);
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [phase.turn, paused]);

  const current = phase.line >= 0 ? fakeTranscript[phase.line] : null;
  const caption = current ? current.text.split(" ").slice(0, shownWords).join(" ") : "";
  const turn: Turn = paused ? "paused" : phase.turn;

  return (
    <main className="mx-auto flex min-h-[calc(100dvh-40px)] max-w-md flex-col">
      <div className="relative">
        <ExamRoom persona={persona} state={paused ? "idle" : phase.examiner} mouth={mouth} className="aspect-[4/3] w-full" />
        <button
          type="button"
          onClick={() => setShowPhoto(true)}
          className="absolute left-3 top-3 overflow-hidden rounded-xl border-2 border-white shadow-lift"
          aria-label="Look at the photo again"
        >
          <SgScene scene={fakePhoto.scene} className="h-14 w-20" />
        </button>
      </div>

      <div className="flex grow flex-col gap-4 px-4 py-4">
        <TurnBanner turn={finished ? "paused" : turn} examinerName={persona.name} />

        {/* Live captions */}
        <div className="min-h-28 rounded-card border border-line bg-surface p-4" aria-live="polite">
          {finished ? (
            <p className="text-lg font-extrabold">That&apos;s the end of our chat. Well done, Mei! 🎉</p>
          ) : current ? (
            <>
              <p className="mb-1 text-sm font-bold text-ink-soft">{current.speaker === "examiner" ? persona.name : "You"}</p>
              <p className="text-lg leading-snug">{caption}</p>
            </>
          ) : (
            <p className="text-ink-soft">{persona.intro}</p>
          )}
        </div>

        <div className="flex justify-center">
          <MicIndicator level={micLevel} active={!paused && !finished && phase.turn === "you"} />
        </div>

        <div className="mt-auto space-y-3">
          {finished ? (
            <Link href="/prototype/feedback" className={buttonStyles.primary}>
              See my feedback ⭐
            </Link>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <button type="button" className={buttonStyles.secondary} onClick={() => setPaused((p) => !p)}>
                {paused ? "▶ Resume" : "⏸ Pause"}
              </button>
              <button type="button" className={buttonStyles.secondary} onClick={() => setFinished(true)}>
                I&apos;m done
              </button>
            </div>
          )}
          <p className="text-center text-xs text-ink-soft">Prototype: this conversation plays by itself.</p>
        </div>
      </div>

      {showPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="The photo"
          className="fixed inset-0 z-50 grid place-items-center bg-ink/80 p-4"
          onClick={() => setShowPhoto(false)}
        >
          <div className="w-full max-w-md">
            <SgScene scene={fakePhoto.scene} className="aspect-[4/3] w-full rounded-card" />
            <button type="button" className={`${buttonStyles.secondary} mt-3`} onClick={() => setShowPhoto(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
