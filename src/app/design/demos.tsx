"use client";

import { useEffect, useState } from "react";
import { Celebration } from "@/components/ds/celebration";
import { NewCardReveal } from "@/components/ds/story-card";
import { MicIndicator, TurnBanner, type Turn } from "@/components/ds/turn";
import { Examiner } from "@/components/examiner/examiner";
import { buttonStyles } from "@/components/ui";
import { getPersona, type ExaminerState } from "@/config/personas";
import { fakeNewCard } from "@/prototype/data";

export function AnimationDemos() {
  const [celebrate, setCelebrate] = useState(false);
  const [reveal, setReveal] = useState(false);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <button type="button" className={buttonStyles.secondary} onClick={() => setCelebrate(true)}>
        Play celebration
      </button>
      <button type="button" className={buttonStyles.secondary} onClick={() => setReveal(true)}>
        Play new-card reveal
      </button>
      {celebrate && <Celebration message="🎉 +40 XP!" onDone={() => setCelebrate(false)} />}
      {reveal && <NewCardReveal card={fakeNewCard} onClose={() => setReveal(false)} />}
    </div>
  );
}

/** Shows the examiner in each animation state, with a talking mouth for "speaking". */
export function ExaminerStates() {
  const persona = getPersona();
  const [mouth, setMouth] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = (t: number) => {
      setMouth(0.3 + 0.7 * Math.abs(Math.sin(t / 90) * Math.sin(t / 230)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  const states: ExaminerState[] = ["idle", "listening", "thinking", "speaking"];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {states.map((s) => (
        <figure key={s} className="flex flex-col items-center rounded-card border border-line bg-surface p-2">
          <Examiner persona={persona} state={s} mouth={s === "speaking" ? mouth : 0} size={130} />
          <figcaption className="font-extrabold capitalize">{s}</figcaption>
        </figure>
      ))}
    </div>
  );
}

export function TurnDemos() {
  const turns: Turn[] = ["examiner", "you", "thinking", "paused"];
  const [level, setLevel] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = (t: number) => {
      setLevel(0.25 + 0.6 * Math.abs(Math.sin(t / 120) * Math.cos(t / 310)));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);
  return (
    <div className="space-y-3">
      {turns.map((t) => (
        <TurnBanner key={t} turn={t} />
      ))}
      <div className="flex flex-wrap gap-6 pt-2">
        <MicIndicator level={level} active />
        <MicIndicator level={0} active={false} />
      </div>
    </div>
  );
}
