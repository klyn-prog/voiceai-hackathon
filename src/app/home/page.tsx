import Link from "next/link";
import { redirect } from "next/navigation";
import { Lock } from "lucide-react";
import { Suspense } from "react";
import { CardsArt, PhotoArt } from "@/components/art/home-art";
import { ThemeIllustration } from "@/components/art/theme-art";
import { Avatar } from "@/components/avatar";
import { Pill } from "@/components/ds/pills";
import { ReadingFontToggle } from "@/components/ds/reading-font-toggle";
import { Brand, Loading, Page } from "@/components/ui";
import { getActiveChild } from "@/lib/session";
import { switchPlayer } from "../parent/actions";

/** The child's home screen. Activities open the prototype until Phases 3–4 make them real. */
export default function ChildHomePage() {
  return (
    <Suspense fallback={<Loading />}>
      <ChildHome />
    </Suspense>
  );
}

async function ChildHome() {
  const active = await getActiveChild();
  if (!active) redirect("/play");
  const { child } = active;

  return (
    <Page>
      <div className="flex items-center justify-between">
        <Brand />
        <form action={switchPlayer}>
          <button className="flex items-center gap-2 rounded-pill bg-surface py-1 pl-1 pr-3 font-display font-semibold shadow-card">
            <Avatar color={child.avatar} label="" initial={child.nickname[0]?.toUpperCase()} size={30} />
            Switch
          </button>
        </form>
      </div>
      <h1 className="mt-8 font-display text-[2rem] font-bold leading-none">Hi {child.nickname}!</h1>
      <p className="mb-6 mt-1 font-medium text-ink-soft">Ready for a chat? These open a preview for now.</p>
      <div className="flex flex-col gap-3">
        <Pill href="/prototype/drill" kicker="Preview" title="Photo Drill" bg="var(--cc-coral-bright)" ink="var(--cc-ink)" art={<PhotoArt className="h-full w-full" />} />
        <Pill href="/prototype/vault" kicker="Preview" title="Story Vault" bg="var(--cc-violet)" ink="#fff" art={<CardsArt className="h-full w-full" />} />
        <Pill href="/prototype/themes" kicker="Preview" title="Pick a theme" bg="var(--cc-mint)" ink="var(--cc-ink)" art={<ThemeIllustration theme="environment" className="h-full w-full" />} />
      </div>
      <div className="mt-6">
        <ReadingFontToggle />
      </div>
      <p className="mt-10 text-center">
        <Link href="/parent" className="inline-flex items-center gap-1 font-display font-semibold text-ink-soft underline underline-offset-4">
          <Lock size={16} strokeWidth={2.6} aria-hidden /> Parent area
        </Link>
      </p>
    </Page>
  );
}
