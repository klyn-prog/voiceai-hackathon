import Link from "next/link";
import type { ReactNode } from "react";
import { Chip } from "@/components/art/chip";
import { appConfig } from "@/config/app";

export function Page({ children, narrow = true }: { children: ReactNode; narrow?: boolean }) {
  return (
    <main className={`mx-auto w-full ${narrow ? "max-w-md" : "max-w-2xl"} px-4 pb-16 pt-6`}>{children}</main>
  );
}

/** The ChitChamp logo: Chip + the lowercase wordmark in Fredoka Bold. */
export function Brand({ size = "md" }: { size?: "md" | "lg" }) {
  return (
    <Link
      href="/"
      className={`inline-flex items-center gap-2 font-display font-bold text-coral ${size === "lg" ? "text-4xl" : "text-2xl"}`}
      aria-label={`${appConfig.name} home`}
    >
      <Chip mood="hello" size={size === "lg" ? 52 : 36} decorative />
      <span className="lowercase tracking-tight">{appConfig.name}</span>
    </Link>
  );
}

/** A true card, for things you can tap or collect. Groups of text don't need one. */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-card bg-surface p-5 shadow-card ${className}`}>{children}</section>;
}

export function H1({ children }: { children: ReactNode }) {
  return <h1 className="mb-2 mt-6 text-[1.75rem] font-bold leading-tight">{children}</h1>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-ink-soft">{children}</p>;
}

const buttonBase =
  "inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-pill px-6 py-3 font-display text-[1.05rem] font-semibold disabled:opacity-60";
export const buttonStyles = {
  /** Coral, chunky, sinks when pressed. One per screen. */
  primary: `${buttonBase} cc-press bg-coral text-white`,
  /** Teal "you" button (e.g. tell a story). */
  teal: `${buttonBase} cc-press bg-teal text-white [--cc-press-edge:var(--cc-teal-edge)]`,
  /** Dark ink button for the strongest single action on a coloured screen. */
  ink: `${buttonBase} cc-press bg-ink text-white [--cc-press-edge:#000]`,
  secondary: `${buttonBase} border-[3px] border-ink bg-surface text-ink hover:bg-sun-soft`,
  quiet: `${buttonBase} text-ink-soft underline underline-offset-4 font-sans`,
  danger: `${buttonBase} border-[3px] border-ink bg-surface text-ink hover:bg-amber`,
};

export function ButtonLink({
  href,
  children,
  variant = "primary",
}: {
  href: string;
  children: ReactNode;
  variant?: keyof typeof buttonStyles;
}) {
  return (
    <Link href={href} className={buttonStyles[variant]}>
      {children}
    </Link>
  );
}

export function Field({
  label,
  hint,
  children,
}: {
  label: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <label className="mb-4 block">
      <span className="mb-1 block font-display text-lg font-semibold">{label}</span>
      {hint && <span className="mb-2 block text-sm text-ink-soft">{hint}</span>}
      {children}
    </label>
  );
}

export const inputStyles =
  "block min-h-[52px] w-full rounded-2xl border-[3px] border-line bg-surface px-4 py-3 text-lg outline-none focus:border-ink";

export function Notice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "success" }) {
  return (
    <p
      role="status"
      className={`mb-4 rounded-2xl px-4 py-3 font-semibold ${tone === "success" ? "bg-mint text-ink" : "bg-sun-soft text-ink"}`}
    >
      {tone === "success" ? "✓ " : "ℹ︎ "}
      {children}
    </p>
  );
}

export function Loading() {
  return (
    <Page>
      <div className="mt-16 flex flex-col items-center gap-3 text-ink-soft" role="status">
        <Chip mood="thinking" size={72} decorative />
        Loading…
      </div>
    </Page>
  );
}
