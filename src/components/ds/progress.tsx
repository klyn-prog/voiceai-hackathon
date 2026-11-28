export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  tone = "coral",
}: {
  value: number;
  max?: number;
  label: string;
  showValue?: boolean;
  tone?: "coral" | "teal" | "sun";
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  const fill = { coral: "bg-coral", teal: "bg-teal", sun: "bg-sun" }[tone];
  return (
    <div>
      <div className="mb-1 flex justify-between text-sm font-bold">
        <span>{label}</span>
        {showValue && (
          <span className="text-ink-soft">
            {value} / {max}
          </span>
        )}
      </div>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-3.5 overflow-hidden rounded-pill bg-line"
      >
        <div
          className={`h-full rounded-pill ${fill} transition-[width] duration-700 ease-out`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export function XpBar({ level, xp, xpForNext }: { level: number; xp: number; xpForNext: number }) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="grid size-12 shrink-0 place-items-center rounded-2xl bg-sun text-center font-extrabold leading-none text-ink"
        aria-label={`Level ${level}`}
      >
        <span>
          <span className="block text-[0.6rem] uppercase tracking-wide">Lvl</span>
          {level}
        </span>
      </div>
      <div className="grow">
        <ProgressBar value={xp} max={xpForNext} label={`${xpForNext - xp} XP to level ${level + 1}`} tone="sun" />
      </div>
    </div>
  );
}

export function StreakBadge({ days }: { days: number }) {
  return (
    <div className="inline-flex items-center gap-2 rounded-pill bg-coral-soft px-3 py-1.5 font-extrabold text-coral-ink">
      <span aria-hidden>🔥</span>
      {days}-day streak
    </div>
  );
}
