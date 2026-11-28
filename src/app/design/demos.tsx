"use client";

import { useEffect, useState } from "react";
import { Celebration } from "@/components/ds/celebration";
import { NewCardReveal } from "@/components/ds/story-card";
import { SpeakingDock, type Turn } from "@/components/ds/turn";
import { Examiner } from "@/components/examiner/examiner";
import { buttonStyles } from "@/components/ui";
import { getPersona, type ExaminerState } from "@/config/personas";
import { fakeNewCard } from "@/prototype/data";

function useWobble(speed = 120) {
  const [v, setV] = useState(0);
  useEffect(() => {
    let raf = 0;
    const tick = (t: number) => {
      setV(0.3 + 0.6 * Math.abs(Math.sin(t / speed) * Math.cos(t / (speed * 2.6))));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [speed]);
  return v;
}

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
      {celebrate && <Celebration message="+40 XP!" onDone={() => setCelebrate(false)} />}
      {reveal && <NewCardReveal card={fakeNewCard} onClose={() => setReveal(false)} />}
    </div>
  );
}

/** The examiner in each animation state, with a talking mouth for "speaking". */
export function ExaminerStates() {
  const persona = getPersona();
  const mouth = useWobble(90);
  const states: ExaminerState[] = ["idle", "listening", "thinking", "speaking"];
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
      {states.map((s) => (
        <figure key={s} className="flex flex-col items-center rounded-card bg-surface p-2 shadow-card">
          <Examiner persona={persona} state={s} mouth={s === "speaking" ? mouth : 0} size={130} />
          <figcaption className="font-display font-semibold capitalize">{s}</figcaption>
        </figure>
      ))}
    </div>
  );
}

/** The speaking dock in each turn state. */
export function DockDemos() {
  const level = useWobble();
  const turns: Turn[] = ["you", "examiner", "thinking", "paused"];
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {turns.map((t) => (
        <div key={t} className="overflow-hidden rounded-[2rem]">
          <SpeakingDock turn={t} level={t === "you" ? level : 0} />
        </div>
      ))}
    </div>
  );
}
