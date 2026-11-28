import Link from "next/link";
import { BookOpen, House, Mic, Trophy, UserRound } from "lucide-react";

export type TabId = "home" | "vault" | "progress" | "me";

const TABS: { id: TabId; label: string; href: string; Icon: typeof House }[] = [
  { id: "home", label: "Home", href: "/prototype/home", Icon: House },
  { id: "vault", label: "Vault", href: "/prototype/vault", Icon: BookOpen },
  { id: "progress", label: "Progress", href: "/prototype/progress", Icon: Trophy },
  { id: "me", label: "Me", href: "/prototype/home", Icon: UserRound },
];

/**
 * Bottom tab bar: the active tab is a coral pill with its label, and a raised
 * ink mic button in the middle starts practice from anywhere.
 * Hidden during a drill or conversation so nothing distracts.
 */
export function TabBar({ active }: { active: TabId }) {
  const left = TABS.slice(0, 2);
  const right = TABS.slice(2);
  const tab = (t: (typeof TABS)[number]) => {
    const on = t.id === active;
    return (
      <Link
        key={t.id}
        href={t.href}
        aria-current={on ? "page" : undefined}
        aria-label={t.label}
        className={
          on
            ? "flex items-center justify-center gap-1.5 rounded-pill bg-coral px-3 py-2 font-display text-sm font-semibold text-white"
            : "grid place-items-center py-2 text-ink-soft"
        }
      >
        <t.Icon size={on ? 18 : 22} strokeWidth={2.4} aria-hidden />
        {on && t.label}
      </Link>
    );
  };
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-30 mx-auto max-w-md rounded-t-[1.75rem] bg-surface px-3 pt-3 shadow-[0_-6px_20px_rgb(22_26_58/0.07)]"
      style={{ paddingBottom: "max(14px, env(safe-area-inset-bottom, 0px))" }}
    >
      <div className="grid grid-cols-[1.3fr_1fr_72px_1fr_1fr] items-center gap-1">
        {left.map(tab)}
        <Link
          href="/prototype/themes"
          aria-label="Practise: pick a theme and start talking"
          className="-mt-11 grid size-16 place-items-center justify-self-center rounded-full bg-ink text-white shadow-[0_0_0_6px_var(--cc-surface)]"
        >
          <Mic size={28} strokeWidth={2.4} aria-hidden />
        </Link>
        {right.map(tab)}
      </div>
    </nav>
  );
}
