import Link from "next/link";
import type { ReactNode } from "react";
import { ThemeIllustration } from "@/components/art/theme-art";
import { themeById, type ThemeId } from "@/config/themes";

/**
 * A big solid pill card with an illustration running off the right edge.
 * The main building block of the home screen.
 */
export function Pill({
  href,
  kicker,
  title,
  bg,
  ink,
  art,
  compact = false,
}: {
  href: string;
  kicker?: string;
  title: string;
  bg: string;
  ink: string;
  art?: ReactNode;
  compact?: boolean;
}) {
  return (
    <Link
      href={href}
      className={`relative flex flex-col justify-center overflow-hidden rounded-pill px-6 transition-transform active:scale-[0.98] ${
        compact ? "h-20" : "h-24"
      }`}
      style={{ background: bg, color: ink }}
    >
      {kicker && <span className="relative font-display text-sm font-semibold">{kicker}</span>}
      <span className={`relative max-w-[58%] font-display font-bold leading-none ${compact ? "text-xl" : "text-[1.6rem]"}`}>
        {title}
      </span>
      {art && <span className="pointer-events-none absolute -right-2 top-1/2 h-[124%] w-[44%] -translate-y-1/2">{art}</span>}
    </Link>
  );
}

/** A pill for one exam theme, in that theme's colour. */
export function ThemePill({ theme, href, kicker }: { theme: ThemeId; href: string; kicker?: string }) {
  const t = themeById(theme);
  return (
    <Pill
      href={href}
      kicker={kicker}
      title={t.label}
      bg={t.color}
      ink={t.ink}
      compact
      art={<ThemeIllustration theme={theme} className="h-full w-full" />}
    />
  );
}

/** A square-ish tile for the theme picker grid. */
export function ThemeTile({ theme, href }: { theme: ThemeId; href: string }) {
  const t = themeById(theme);
  return (
    <Link
      href={href}
      className="relative flex aspect-[1/0.92] items-end overflow-hidden rounded-card p-3 transition-transform active:scale-[0.97]"
      style={{ background: t.color }}
    >
      <ThemeIllustration theme={theme} className="absolute inset-0 h-full w-full" />
      <span className="relative rounded-pill bg-cream px-2.5 py-0.5 font-display text-sm font-semibold text-ink shadow-[0_0_0_2px_var(--cc-ink)]">
        {t.label}
      </span>
    </Link>
  );
}
