"use client";

import Link from "next/link";
import { Mic } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Chip } from "@/components/art/chip";
import { SgScene } from "@/components/art/sg-scenes";
import { Bubble, SpeakingDock, type Turn } from "@/components/ds/turn";
import { ExamRoom } from "@/components/examiner/examiner";
import { buttonStyles } from "@/components/ui";
import { getPersona, type ExaminerState } from "@/config/personas";
import { RealtimeVoice, type VoiceStatus } from "@/lib/voice/realtime-client";
import { fakePhoto } from "@/prototype/data";

type Line = { speaker: "examiner" | "child"; text: string };

/** The real conversation: talk to Mrs Lim with your voice, powered by Inworld. */
export function TalkScreen() {
  const persona = getPersona();
  const voice = useRef<RealtimeVoice | null>(null);
  const [status, setStatus] = useState<VoiceStatus | "idle">("idle");
  const [lines, setLines] = useState<Line[]>([]);
  const [partial, setPartial] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [paused, setPaused] = useState(false);
  const [mouth, setMouth] = useState(0);
  const [micLevel, setMicLevel] = useState(0);
  const chatEnd = useRef<HTMLDivElement>(null);

  async function start() {
    setError(null);
    setLines([]);
    setPartial("");
    voice.current?.stop();
    const v = new RealtimeVoice({
      onStatus: setStatus,
      onLine: (speaker, text) => {
        if (speaker === "examiner") setPartial("");
        setLines((l) => [...l, { speaker, text }]);
      },
      onExaminerPartial: setPartial,
      onError: setError,
    });
    voice.current = v;
    try {
      await v.start();
    } catch (e) {
      setError((e as Error).message);
      setStatus("error");
      v.stop();
    }
  }

  function end() {
    if (status === "ended") return;
    voice.current?.finish();
  }

  // Mouth and mic levels from the real audio.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = voice.current;
      setMouth(v ? v.examinerLevel() : 0);
      setMicLevel(v && !paused ? v.micLevel() : 0);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [paused]);

  useEffect(() => () => voice.current?.stop(), []);
  useEffect(() => {
    if (status === "ended") voice.current?.stop();
  }, [status]);
  useEffect(() => {
    chatEnd.current?.scrollIntoView({ block: "end" });
  }, [lines, partial]);

  const turn: Turn = paused ? "paused" : status === "you" ? "you" : status === "examiner" ? "examiner" : "thinking";
  const examinerState: ExaminerState =
    status === "examiner" ? "speaking" : status === "you" ? "listening" : status === "thinking" ? "thinking" : "idle";

  return (
    <main className="mx-auto flex h-dvh max-w-md flex-col">
      <div className="relative shrink-0">
        <ExamRoom persona={persona} state={examinerState} mouth={status === "examiner" ? Math.max(mouth, 0.1) : 0} className="aspect-[4/3] max-h-[42dvh] w-full" />
        <div className="absolute left-3 top-3 overflow-hidden rounded-xl border-[3px] border-white shadow-lift">
          <SgScene scene={fakePhoto.scene} className="h-14 w-20" />
        </div>
        <Link href="/prototype/home" className="absolute right-3 top-3 rounded-pill bg-ink px-3 py-1 font-display text-sm font-semibold text-white">
          Exit
        </Link>
      </div>

      <div className="flex min-h-0 grow flex-col gap-2.5 overflow-y-auto px-4 py-4" aria-live="polite">
        {status === "idle" && (
          <div className="m-auto flex flex-col items-center gap-3 text-center">
            <Chip mood="hello" size={90} decorative />
            <h1 className="font-display text-2xl font-bold">Ready to talk to {persona.name}?</h1>
            <p className="text-ink-soft">
              Look at the photo, then answer her questions out loud. Your voice is only used live and is never recorded.
            </p>
            <button type="button" onClick={start} className={buttonStyles.primary}>
              <Mic size={20} strokeWidth={2.6} aria-hidden /> Start talking
            </button>
          </div>
        )}
        {status === "connecting" && (
          <div className="m-auto flex flex-col items-center gap-2 text-ink-soft">
            <Chip mood="thinking" size={72} decorative />
            Connecting to {persona.name}…
          </div>
        )}
        {lines.map((l, i) => (
          <Bubble key={i} who={l.speaker === "examiner" ? "examiner" : "you"} name={l.speaker === "examiner" ? persona.name : "You"}>
            {l.text}
          </Bubble>
        ))}
        {partial && (
          <Bubble who="examiner" name={persona.name}>
            {partial}
          </Bubble>
        )}
        {error && (
          <div className="flex flex-col items-center gap-3 rounded-card bg-sun-soft p-4 text-center">
            <p className="font-semibold">{error}</p>
            <button type="button" onClick={start} className={buttonStyles.primary}>
              Try again
            </button>
          </div>
        )}
        {status === "ended" && (
          <div className="mt-2 flex flex-col items-center gap-3 text-center">
            <Chip mood="cheering" size={80} decorative />
            <p className="font-display text-xl font-bold">Well done! That was a great chat.</p>
            <Link href="/prototype/feedback" className={buttonStyles.primary}>
              See my feedback
            </Link>
          </div>
        )}
        <div ref={chatEnd} />
      </div>

      {(status === "you" || status === "examiner" || status === "thinking") && (
        <SpeakingDock
          turn={turn}
          level={micLevel}
          examinerName={persona.name}
          onPause={() => {
            setPaused((p) => {
              voice.current?.setMuted(!p);
              return !p;
            });
          }}
          onEnd={end}
        />
      )}
    </main>
  );
}
