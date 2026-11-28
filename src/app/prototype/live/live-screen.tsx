"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SgScene } from "@/components/art/sg-scenes";
import { Bubble, SpeakingDock, type Turn } from "@/components/ds/turn";
import { ExamRoom } from "@/components/examiner/examiner";
import { buttonStyles } from "@/components/ui";
import { getPersona, type ExaminerState } from "@/config/personas";
import { fakePhoto, fakeTranscript } from "@/prototype/data";

type Phase = { turn: Turn; examiner: ExaminerState; line: number };

/**
 * PROTOTYPE ONLY: acts out a pretend conversation so you can see every state.
 * Layout chosen by the user: the exam room on top, chat bubbles and the speaking dock below.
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
  const chatEnd = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    chatEnd.current?.scrollIntoView({ block: "end" });
  }, [phase.line, shownWords]);

  // The last two finished lines, plus the line being spoken now.
  const done = fakeTranscript.slice(Math.max(0, phase.line - 2), Math.max(0, phase.line));
  const current = phase.line >= 0 ? fakeTranscript[phase.line] : null;
  const caption = current ? current.text.split(" ").slice(0, shownWords).join(" ") : "";
  const turn: Turn = paused ? "paused" : phase.turn;
  const nameOf = (s: "examiner" | "child") => (s === "examiner" ? persona.name : "You");

  return (
    <main className="mx-auto flex h-[calc(100dvh-36px)] max-w-md flex-col">
      <div className="relative shrink-0">
        <ExamRoom persona={persona} state={paused ? "idle" : phase.examiner} mouth={mouth} className="aspect-[4/3] max-h-[42dvh] w-full" />
        <button
          type="button"
          onClick={() => setShowPhoto(true)}
          className="absolute left-3 top-3 overflow-hidden rounded-xl border-[3px] border-white shadow-lift"
          aria-label="Look at the photo again"
        >
          <SgScene scene={fakePhoto.scene} className="h-14 w-20" />
        </button>
      </div>

      {/* Chat */}
      <div className="flex min-h-0 grow flex-col gap-2.5 overflow-y-auto px-4 py-4" aria-live="polite">
        {phase.line < 0 && !finished && <Bubble who="examiner" name={persona.name}>{persona.intro}</Bubble>}
        {done.map((l, i) => (
          <Bubble key={`${phase.line}-${i}`} who={l.speaker === "examiner" ? "examiner" : "you"} name={nameOf(l.speaker)}>
            {l.text}
          </Bubble>
        ))}
        {current && !finished && (
          <Bubble who={current.speaker === "examiner" ? "examiner" : "you"} name={nameOf(current.speaker)}>
            {caption}
          </Bubble>
        )}
        {finished && (
          <div className="mt-2 flex flex-col items-center gap-3 text-center">
            <p className="font-display text-xl font-bold">That&apos;s the end of our chat. Well done, Mei!</p>
            <Link href="/prototype/feedback" className={buttonStyles.primary}>
              See my feedback
            </Link>
          </div>
        )}
        <div ref={chatEnd} />
      </div>

      {!finished && (
        <SpeakingDock
          turn={turn}
          level={micLevel}
          examinerName={persona.name}
          onPause={() => setPaused((p) => !p)}
          onEnd={() => setFinished(true)}
        />
      )}

      {showPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="The photo"
          className="fixed inset-0 z-50 grid place-items-center bg-ink/85 p-4"
          onClick={() => setShowPhoto(false)}
        >
          <div className="w-full max-w-md">
            <SgScene scene={fakePhoto.scene} className="aspect-[5/3] w-full rounded-card" />
            <button type="button" className={`${buttonStyles.secondary} mt-3`} onClick={() => setShowPhoto(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </main>
  );
}
