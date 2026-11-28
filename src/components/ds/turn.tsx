// Shows the child clearly whose turn it is, and that they are being heard.
// Uses words + icons + shape, never colour alone.

export type Turn = "examiner" | "you" | "thinking" | "paused";

const TURN_COPY: Record<Turn, { icon: string; text: string; cls: string }> = {
  examiner: { icon: "🗣️", text: "Mrs Lim is speaking", cls: "bg-surface text-ink border-line" },
  you: { icon: "🎙️", text: "Your turn — I'm listening", cls: "bg-teal text-white border-teal" },
  thinking: { icon: "💭", text: "Mrs Lim is thinking…", cls: "bg-surface text-ink border-line" },
  paused: { icon: "⏸️", text: "Paused", cls: "bg-cream text-ink border-line" },
};

export function TurnBanner({ turn, examinerName = "Mrs Lim" }: { turn: Turn; examinerName?: string }) {
  const c = TURN_COPY[turn];
  return (
    <div
      role="status"
      aria-live="polite"
      className={`flex items-center justify-center gap-2 rounded-pill border-2 px-5 py-3 text-lg font-extrabold transition-colors ${c.cls}`}
    >
      <span aria-hidden>{c.icon}</span>
      {c.text.replace("Mrs Lim", examinerName)}
    </div>
  );
}

/**
 * Microphone indicator. `level` is the loudness of the child's voice, 0–1.
 * The bars move when sound is heard, so children can see the app hears them.
 */
export function MicIndicator({ level, active }: { level: number; active: boolean }) {
  const bars = [0.5, 0.8, 1, 0.8, 0.5];
  return (
    <div className="flex items-center gap-3" aria-label={active ? "Microphone is on" : "Microphone is off"} role="img">
      <div className="relative grid size-16 place-items-center">
        {active && (
          <span
            aria-hidden
            className="absolute inset-0 rounded-full bg-teal"
            style={{ animation: "cc-pulse-ring 1.6s ease-out infinite" }}
          />
        )}
        <span
          aria-hidden
          className={`relative grid size-16 place-items-center rounded-full text-2xl ${
            active ? "bg-teal text-white" : "border-2 border-dashed border-ink-soft bg-surface text-ink-soft"
          }`}
        >
          {active ? "🎙️" : "🔇"}
        </span>
      </div>
      <div className="flex h-10 items-center gap-1" aria-hidden>
        {bars.map((b, i) => (
          <span
            key={i}
            className={`w-2 rounded-pill ${active ? "bg-teal" : "bg-line"}`}
            style={{
              height: `${active ? Math.max(15, Math.min(100, level * b * 140)) : 15}%`,
              transition: "height 90ms linear",
            }}
          />
        ))}
      </div>
      <span className="text-sm font-bold text-ink-soft">{active ? (level > 0.08 ? "Hearing you" : "Listening…") : "Mic off"}</span>
    </div>
  );
}
