import type { ReactNode } from "react";
import { themeById, type ThemeId } from "@/config/themes";

const TONES = {
  neutral: "bg-cream text-ink border-line",
  coral: "bg-coral-soft text-coral-ink border-coral-soft",
  teal: "bg-teal-soft text-teal border-teal-soft",
  sun: "bg-sun-soft text-gold-ink border-sun-soft",
  violet: "bg-violet-soft text-violet border-violet-soft",
  sky: "bg-sky-soft text-sky border-sky-soft",
  leaf: "bg-leaf-soft text-leaf border-leaf-soft",
} as const;

export type BadgeTone = keyof typeof TONES;

export function Badge({
  children,
  tone = "neutral",
  icon,
}: {
  children: ReactNode;
  tone?: BadgeTone;
  icon?: ReactNode;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-pill border px-2.5 py-0.5 text-sm font-bold ${TONES[tone]}`}
    >
      {icon && <span aria-hidden>{icon}</span>}
      {children}
    </span>
  );
}

export function ThemeTag({ theme, muted = false }: { theme: ThemeId; muted?: boolean }) {
  const t = themeById(theme);
  return (
    <Badge tone={muted ? "neutral" : "teal"} icon={t.emoji}>
      {t.label}
    </Badge>
  );
}

/** A friendly "achievement" badge, e.g. "Gave a reason". */
export function HabitBadge({ label, icon, earned = true }: { label: string; icon: string; earned?: boolean }) {
  return (
    <div
      className={`flex w-24 flex-col items-center gap-1 text-center text-xs font-bold ${earned ? "text-ink" : "text-ink-soft"}`}
    >
      <span
        aria-hidden
        className={`grid size-14 place-items-center rounded-full border-4 text-2xl ${
          earned ? "border-sun bg-sun-soft" : "border-dashed border-line bg-surface grayscale"
        }`}
      >
        {icon}
      </span>
      {label}
      <span className="sr-only">{earned ? "(earned)" : "(not earned yet)"}</span>
    </div>
  );
}
