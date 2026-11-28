import { Chip } from "@/components/art/chip";
import { CardsArt, PhotoArt } from "@/components/art/home-art";
import { ThemeIllustration } from "@/components/art/theme-art";
import { Pill } from "@/components/ds/pills";
import { StreakBadge } from "@/components/ds/progress";
import { TabBar } from "@/components/ds/tab-bar";
import { THEMES } from "@/config/themes";
import { coveredThemes, fakeChild } from "@/prototype/data";

export default function PrototypeHome() {
  const c = fakeChild;
  return (
    <main className="mx-auto max-w-md px-4 pb-36 pt-5">
      <header className="flex items-center justify-between">
        <div>
          <h1 className="font-display text-[1.9rem] font-bold leading-none">Hi {c.nickname}!</h1>
          <p className="mt-1 font-medium text-ink-soft">Ready for a chat?</p>
        </div>
        <StreakBadge days={c.streakDays} />
      </header>

      <div className="mt-6 flex flex-col gap-3">
        <Pill
          href="/prototype/drill"
          kicker="5 minutes"
          title="Photo Drill"
          bg="var(--cc-coral-bright)"
          ink="var(--cc-ink)"
          art={<PhotoArt className="h-full w-full" />}
        />
        <Pill
          href="/prototype/vault"
          kicker={`${coveredThemes.length} of ${THEMES.length} themes`}
          title="Story Vault"
          bg="var(--cc-violet)"
          ink="#ffffff"
          art={<CardsArt className="h-full w-full" />}
        />
        <Pill
          href="/prototype/themes"
          kicker={`${THEMES.length} themes`}
          title="Pick a theme"
          bg="var(--cc-mint)"
          ink="var(--cc-ink)"
          art={<ThemeIllustration theme="environment" className="h-full w-full" />}
        />
        <Pill
          href="/prototype/progress"
          kicker={`Level ${c.level} · ${c.xp} XP`}
          title={`${c.xpForNext - c.xp} XP to go`}
          bg="var(--cc-sun)"
          ink="var(--cc-ink)"
          compact
          art={
            <span className="flex h-full items-center justify-end pr-6">
              <Chip mood="cheering" size={72} decorative />
            </span>
          }
        />
      </div>

      <p className="mt-6 text-center text-sm font-medium text-ink-soft">
        Talking time today: {c.minutesToday} of {c.minutesLimit} minutes
      </p>

      <TabBar active="home" />
    </main>
  );
}
