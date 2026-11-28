import Link from "next/link";
import { SgScene } from "@/components/art/sg-scenes";
import { Avatar } from "@/components/avatar";
import { ProgressBar, StreakBadge, XpBar } from "@/components/ds/progress";
import { Examiner } from "@/components/examiner/examiner";
import { getPersona } from "@/config/personas";
import { fakeCards, fakeChild } from "@/prototype/data";

export default function PrototypeHome() {
  const c = fakeChild;
  const persona = getPersona();
  return (
    <main className="mx-auto max-w-md px-4 pb-16 pt-4">
      <header className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Avatar color="teal" label="" initial="M" size={44} />
          <div>
            <p className="text-sm font-bold text-ink-soft">Welcome back</p>
            <p className="text-xl font-extrabold leading-tight">Hi, {c.nickname}! 👋</p>
          </div>
        </div>
        <StreakBadge days={c.streakDays} />
      </header>

      <section className="mt-5 rounded-card bg-surface p-4 shadow-card">
        <XpBar level={c.level} xp={c.xp} xpForNext={c.xpForNext} />
      </section>

      {/* Main activity */}
      <Link
        href="/prototype/drill"
        className="relative mt-5 block overflow-hidden rounded-card bg-coral text-white shadow-lift"
      >
        <SgScene scene="hdb" className="absolute inset-0 h-full w-full opacity-25" />
        {/* Keeps white text readable (AA contrast) over the picture */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-coral via-coral/90 to-coral/40" />
        <div className="relative flex items-end gap-2 p-5">
          <div className="grow">
            <p className="text-sm font-bold uppercase tracking-wide opacity-90">Today&apos;s practice · ~5 min</p>
            <p className="mt-1 text-2xl font-extrabold leading-tight">📸 Photo Drill</p>
            <p className="mt-1 opacity-95">Look at a photo, then chat with {persona.name}.</p>
            <span className="mt-4 inline-flex min-h-12 items-center rounded-2xl bg-white px-5 font-extrabold text-coral">
              Start ▶
            </span>
          </div>
          <div className="-mb-5 shrink-0">
            <Examiner persona={persona} state="idle" size={110} />
          </div>
        </div>
      </Link>

      <Link
        href="/prototype/vault"
        className="mt-4 flex items-center gap-4 rounded-card border border-line bg-surface p-4 shadow-card"
      >
        <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-violet-soft text-3xl" aria-hidden>
          📚
        </span>
        <span className="grow">
          <span className="block text-lg font-extrabold">Story Vault</span>
          <span className="block text-sm text-ink-soft">
            {fakeCards.length} Story Cards · 3 themes still need a story
          </span>
        </span>
        <span aria-hidden className="text-2xl text-ink-soft">
          ›
        </span>
      </Link>

      <section className="mt-5 rounded-card border border-line bg-surface p-4">
        <ProgressBar
          value={c.minutesToday}
          max={c.minutesLimit}
          label="Talking time today"
          showValue
          tone="teal"
        />
        <p className="mt-2 text-sm text-ink-soft">You can practise up to {c.minutesLimit} minutes a day.</p>
      </section>
    </main>
  );
}
