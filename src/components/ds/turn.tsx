"use client";

import { Mic, MicOff, Pause, Play, X } from "lucide-react";

// The speaking dock: the bottom of the conversation screen. It shows whose turn
// it is with colour + words + icon (never colour alone), and that the child is heard.

export type Turn = "examiner" | "you" | "thinking" | "paused";

const COPY: Record<Turn, { text: (name: string) => string; bg: string; fg: string }> = {
  you: { text: () => "Your turn — I'm listening", bg: "var(--cc-mint)", fg: "var(--cc-ink)" },
  examiner: { text: (n) => `${n} is speaking`, bg: "var(--cc-ink)", fg: "#ffffff" },
  thinking: { text: (n) => `${n} is thinking…`, bg: "var(--cc-ink)", fg: "#ffffff" },
  paused: { text: () => "Paused", bg: "var(--cc-sand)", fg: "var(--cc-ink)" },
};

export function SpeakingDock({
  turn,
  level,
  examinerName = "Mrs Lim",
  onPause,
  onEnd,
}: {
  turn: Turn;
  /** Loudness of the child's voice, 0–1 (moves the sound bars). */
  level: number;
  examinerName?: string;
  onPause?: () => void;
  onEnd?: () => void;
}) {
  const c = COPY[turn];
  const listening = turn === "you";
  const bars = [0.35, 0.6, 0.85, 1, 0.75, 0.5, 0.9, 0.4];
  return (
    <div
      className="rounded-t-[2rem] px-5 pb-6 pt-4 transition-colors duration-300"
      style={{ background: c.bg, color: c.fg, paddingBottom: "max(24px, env(safe-area-inset-bottom, 0px))" }}
    >
      <p role="status" aria-live="polite" className="text-center font-display text-xl font-semibold">
        {c.text(examinerName)}
      </p>
      <div className="mt-3 grid grid-cols-[48px_1fr_48px] items-center">
        <button
          type="button"
          onClick={onPause}
          aria-label={turn === "paused" ? "Resume" : "Pause"}
          className="grid size-12 place-items-center rounded-full bg-white/25"
        >
          {turn === "paused" ? <Play size={20} strokeWidth={2.6} aria-hidden /> : <Pause size={20} strokeWidth={2.6} aria-hidden />}
        </button>
        <div className="relative grid place-items-center justify-self-center">
          {listening && (
            <span
              aria-hidden
              className="absolute inset-0 rounded-full bg-white/50"
              style={{ animation: "cc-pulse-ring 1.6s ease-out infinite" }}
            />
          )}
          <span
            className="relative grid size-20 place-items-center rounded-full bg-white text-ink shadow-[0_0_0_8px_rgb(255_255_255/0.2)]"
            role="img"
            aria-label={listening ? "Microphone on" : "Microphone waiting"}
          >
            {turn === "paused" ? <MicOff size={32} strokeWidth={2.4} aria-hidden /> : <Mic size={32} strokeWidth={2.4} aria-hidden />}
          </span>
        </div>
        <button
          type="button"
          onClick={onEnd}
          aria-label="I'm done"
          className="grid size-12 place-items-center rounded-full bg-white/25"
        >
          <X size={22} strokeWidth={2.6} aria-hidden />
        </button>
      </div>
      <div className="mt-3 flex h-6 items-center justify-center gap-1" aria-hidden>
        {bars.map((b, i) => (
          <span
            key={i}
            className="w-1.5 rounded-full"
            style={{
              background: "currentColor",
              opacity: listening ? 0.9 : 0.35,
              height: `${listening ? Math.max(20, Math.min(100, level * b * 130)) : 20}%`,
              transition: "height 90ms linear",
            }}
          />
        ))}
      </div>
      <p className="mt-1 text-center text-sm font-semibold opacity-80">
        {listening ? (level > 0.08 ? "Hearing you" : "Listening…") : turn === "paused" ? "Tap play to carry on" : "Listen, then it's your turn"}
      </p>
    </div>
  );
}

/** Chat bubble for the live captions and transcript. */
export function Bubble({ who, name, children }: { who: "examiner" | "you"; name: string; children: React.ReactNode }) {
  const you = who === "you";
  return (
    <div
      className={`max-w-[85%] rounded-[1.25rem] px-4 py-2.5 ${
        you ? "self-end rounded-br-md bg-teal-soft text-ink" : "self-start rounded-bl-md bg-surface text-ink shadow-card"
      }`}
    >
      <p className="font-display text-xs font-semibold text-ink-soft">{name}</p>
      <p className="leading-snug">{children}</p>
    </div>
  );
}

