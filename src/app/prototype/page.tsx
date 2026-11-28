import Link from "next/link";
import { Chip } from "@/components/art/chip";
import { appConfig } from "@/config/app";

const SCREENS: [string, string][] = [
  ["/prototype/home", "Home"],
  ["/prototype/themes", "Pick a theme"],
  ["/prototype/drill", "Photo + prep time"],
  ["/talk", "Talk to Mrs Lim (real voice)"],
  ["/prototype/live", "Live conversation (demo)"],
  ["/prototype/feedback", "Feedback"],
  ["/prototype/vault", "Story Vault"],
  ["/prototype/progress", "Progress"],
];

/** The prototype's front door, styled as the app's splash screen. */
export default function PrototypeSplash() {
  return (
    <main className="mx-auto flex min-h-[calc(100dvh-36px)] max-w-md flex-col items-center bg-coral-bright px-6 pb-10 pt-14 text-ink">
      <Chip mood="hello" size={170} />
      <h1 className="mt-3 font-display text-6xl font-bold lowercase tracking-tight text-cream [text-shadow:0_3px_0_var(--cc-ink)]">
        {appConfig.name}
      </h1>
      <p className="mt-1 font-display text-xl font-semibold">Talk like a champ</p>
      <p className="mt-4 max-w-xs text-center font-medium">
        A clickable preview of the main screens with pretend data. The voice examiner isn&apos;t connected yet.
      </p>
      <Link
        href="/prototype/home"
        className="cc-press mt-6 inline-flex min-h-[56px] w-full items-center justify-center rounded-pill bg-ink font-display text-xl font-semibold text-white [--cc-press-edge:#000]"
      >
        Start
      </Link>
      <nav aria-label="All prototype screens" className="mt-8 w-full">
        <p className="mb-2 text-center font-display font-semibold">Or jump to a screen</p>
        <ul className="flex flex-wrap justify-center gap-2">
          {SCREENS.map(([href, label]) => (
            <li key={href}>
              <Link href={href} className="inline-block rounded-pill bg-cream px-3 py-1.5 font-display text-sm font-semibold">
                {label}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/design" className="inline-block rounded-pill bg-ink px-3 py-1.5 font-display text-sm font-semibold text-white">
              Design system
            </Link>
          </li>
        </ul>
      </nav>
    </main>
  );
}
