import Link from "next/link";

export const metadata = { title: "ChitChamp prototype" };

const SCREENS = [
  ["/prototype/home", "Home"],
  ["/prototype/themes", "Themes"],
  ["/prototype/drill", "Photo"],
  ["/prototype/live", "Talk"],
  ["/prototype/feedback", "Feedback"],
  ["/prototype/vault", "Vault"],
  ["/prototype/progress", "Progress"],
] as const;

/** Every prototype screen shows a clear "fake data" strip with quick links between screens. */
export default function PrototypeLayout({ children }: LayoutProps<"/prototype">) {
  return (
    <div className="min-h-dvh">
      <div className="sticky top-0 z-40 bg-ink text-white" style={{ paddingTop: "env(safe-area-inset-top, 0px)" }}>
        <div className="mx-auto flex max-w-md items-center gap-1 overflow-x-auto px-3 py-1.5 font-display text-sm font-semibold">
          <Link href="/prototype" className="shrink-0 rounded-pill bg-sun px-2.5 py-0.5 text-ink">
            Prototype · fake data
          </Link>
          {SCREENS.map(([href, label]) => (
            <Link key={href} href={href} className="shrink-0 rounded-pill px-2 py-0.5 hover:bg-white/15">
              {label}
            </Link>
          ))}
        </div>
      </div>
      {children}
    </div>
  );
}
