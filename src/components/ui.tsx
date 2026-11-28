import Link from "next/link";
import type { ReactNode } from "react";
import { appConfig } from "@/config/app";

export function Page({ children, narrow = true }: { children: ReactNode; narrow?: boolean }) {
  return (
    <main className={`mx-auto w-full ${narrow ? "max-w-md" : "max-w-2xl"} px-4 pb-16 pt-6`}>{children}</main>
  );
}

export function Brand() {
  return (
    <Link href="/" className="inline-flex items-center gap-2 text-xl font-extrabold text-coral">
      <span aria-hidden className="grid size-9 place-items-center rounded-2xl bg-coral text-white">C</span>
      {appConfig.name}
    </Link>
  );
}

export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <section className={`rounded-3xl border border-line bg-surface p-5 shadow-sm ${className}`}>{children}</section>;
}

export function H1({ children }: { children: ReactNode }) {
  return <h1 className="mb-2 mt-6 text-2xl font-extrabold leading-tight">{children}</h1>;
}

export function Lead({ children }: { children: ReactNode }) {
  return <p className="mb-5 text-ink-soft">{children}</p>;
}

const buttonBase =
  "inline-flex min-h-12 w-full items-center justify-center rounded-2xl px-5 py-3 text-base font-bold transition disabled:opacity-60";
export const buttonStyles = {
  primary: `${buttonBase} bg-coral text-white hover:brightness-110`,
  secondary: `${buttonBase} border-2 border-coral bg-surface text-coral hover:bg-coral-soft`,
  quiet: `${buttonBase} text-ink-soft underline underline-offset-4`,
  danger: `${buttonBase} border-2 border-ink bg-surface text-ink hover:bg-amber-soft`,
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
      <span className="mb-1 block font-bold">{label}</span>
      {hint && <span className="mb-2 block text-sm text-ink-soft">{hint}</span>}
      {children}
    </label>
  );
}

export const inputStyles =
  "block min-h-12 w-full rounded-2xl border-2 border-line bg-surface px-4 py-3 text-lg outline-none focus:border-coral";

export function Notice({ children, tone = "info" }: { children: ReactNode; tone?: "info" | "success" }) {
  return (
    <p
      role="status"
      className={`mb-4 rounded-2xl px-4 py-3 font-semibold ${tone === "success" ? "bg-teal-soft text-teal" : "bg-amber-soft text-ink"}`}
    >
      {tone === "success" ? "✓ " : "ℹ︎ "}
      {children}
    </p>
  );
}

export function Loading() {
  return (
    <Page>
      <p className="mt-16 text-center text-ink-soft" role="status">
        Loading…
      </p>
    </Page>
  );
}
