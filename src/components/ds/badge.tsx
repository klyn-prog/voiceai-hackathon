import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { themeById, type ThemeId } from "@/config/themes";

const TONES = {
  neutral: "bg-surface text-ink",
  coral: "bg-coral text-white",
  mint: "bg-mint text-ink",
  sun: "bg-sun text-ink",
  ink: "bg-ink text-white",
  violet: "bg-violet text-white",
} as const;

export type BadgeTone = keyof typeof TONES;

export function Badge({ children, tone = "neutral", icon }: { children: ReactNode; tone?: BadgeTone; icon?: ReactNode }) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-pill px-2.5 py-1 font-display text-sm font-semibold ${TONES[tone]}`}>
      {icon && <span aria-hidden className="inline-flex">{icon}</span>}
      {children}
    </span>
  );
}

/** A small tag in the theme's own colour. */
export function ThemeTag({ theme }: { theme: ThemeId }) {
  const t = themeById(theme);
  return (
    <span
      className="inline-flex items-center rounded-pill px-2.5 py-0.5 font-display text-xs font-semibold"
      style={{ background: t.color, color: t.ink }}
    >
      {t.label}
    </span>
  );
}

/** A habit badge for the trophy case, e.g. "Gave a reason". */
export function HabitBadge({ label, Icon, earned = true, color = "var(--cc-sun)" }: {
  label: string;
  Icon: LucideIcon;
  earned?: boolean;
  color?: string;
}) {
  return (
    <div className={`flex w-20 flex-col items-center gap-1.5 text-center text-xs font-semibold ${earned ? "text-ink" : "text-ink-soft"}`}>
      <span
        aria-hidden
        className={`grid size-16 place-items-center rounded-2xl ${earned ? "text-ink" : "border-[3px] border-dashed border-line bg-cream text-ink-soft"}`}
        style={earned ? { background: color, boxShadow: "inset 0 -4px 0 rgb(0 0 0 / 0.12)" } : undefined}
      >
        <Icon size={28} strokeWidth={2.4} />
      </span>
      {label}
      <span className="sr-only">{earned ? "(earned)" : "(not earned yet)"}</span>
    </div>
  );
}
