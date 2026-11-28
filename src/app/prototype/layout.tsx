import Link from "next/link";

export const metadata = { title: "ChitChamp prototype" };

const SCREENS = [
  ["/prototype/home", "Home"],
  ["/prototype/drill", "Photo"],
  ["/prototype/live", "Talk"],
  ["/prototype/feedback", "Feedback"],
  ["/prototype/vault", "Vault"],
] as const;

/** Every prototype screen shows a clear "fake data" ribbon and quick links between screens. */
export default function PrototypeLayout({ children }: LayoutProps<"/prototype">) {
  return (
    <div className="min-h-dvh">
      <div className="sticky top-0 z-40 border-b border-line bg-sun-soft/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-2 overflow-x-auto px-3 py-1.5 text-sm font-bold">
          <Link href="/prototype" className="shrink-0 rounded-pill bg-sun px-2.5 py-0.5 text-ink">
            Prototype · fake data
          </Link>
          {SCREENS.map(([href, label]) => (
            <Link key={href} href={href} className="shrink-0 rounded-pill px-2 py-0.5 text-gold-ink underline-offset-4 hover:underline">
              {label}
            </Link>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
