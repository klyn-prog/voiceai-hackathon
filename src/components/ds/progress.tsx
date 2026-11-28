import { Flame } from "lucide-react";

export function ProgressBar({
  value,
  max = 100,
  label,
  showValue = false,
  color = "var(--cc-ink)",
  hideLabel = false,
}: {
  value: number;
  max?: number;
  label: string;
  showValue?: boolean;
  color?: string;
  hideLabel?: boolean;
}) {
  const pct = Math.max(0, Math.min(100, (value / max) * 100));
  return (
    <div>
      {!hideLabel && (
        <div className="mb-1 flex justify-between font-display text-sm font-semibold">
          <span>{label}</span>
          {showValue && (
            <span className="text-ink-soft">
              {value} / {max}
            </span>
          )}
        </div>
      )}
      <div
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
        className="h-2.5 overflow-hidden rounded-pill bg-ink/10"
      >
        <div className="h-full rounded-pill transition-[width] duration-700 ease-out" style={{ width: `${pct}%`, background: color }} />
      </div>
    </div>
  );
}

export function StreakBadge({ days }: { days: number }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-pill bg-ink py-1.5 pl-2 pr-3 font-display text-sm font-semibold text-white"
      aria-label={`${days}-day streak`}
    >
      <Flame size={16} strokeWidth={2.6} className="text-sun" aria-hidden />
      {days}
    </span>
  );
}
