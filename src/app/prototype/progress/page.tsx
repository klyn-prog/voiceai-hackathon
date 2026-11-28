import { Award, Flame, Lock, MessageCircle, NotebookPen, Sparkles } from "lucide-react";
import { HabitBadge } from "@/components/ds/badge";
import { ProgressBar } from "@/components/ds/progress";
import { TabBar } from "@/components/ds/tab-bar";
import { THEMES } from "@/config/themes";
import { fakeChild, fakeThemeProgress } from "@/prototype/data";

export default function PrototypeProgress() {
  const c = fakeChild;
  return (
    <main className="mx-auto max-w-md px-4 pb-36 pt-5">
      <h1 className="font-display text-[1.9rem] font-bold leading-none">My progress</h1>

      <section className="mt-5 flex items-center gap-3 rounded-[1.5rem] bg-coral p-4 text-white">
        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/20">
          <Flame size={28} strokeWidth={2.4} aria-hidden />
        </span>
        <div>
          <p className="font-display text-xl font-bold leading-tight">{c.streakDays}-day streak!</p>
          <p className="text-sm font-medium">Practise today to keep it going.</p>
        </div>
      </section>

      <dl className="mt-3 grid grid-cols-3 rounded-[1.5rem] bg-surface py-3 text-center shadow-card">
        {[
          ["chats", "14"],
          ["stories", "6"],
          [`${c.xp} XP`, `Lvl ${c.level}`],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="sr-only">{label}</dt>
            <dd className="font-display text-2xl font-bold leading-none">{value}</dd>
            <dd className="mt-1 text-xs font-semibold text-ink-soft">{label}</dd>
          </div>
        ))}
      </dl>

      <h2 className="mt-6 font-display text-xl font-semibold">By theme</h2>
      <ul className="mt-2 flex flex-col gap-3">
        {THEMES.slice(0, 6).map((t) => (
          <li key={t.id} className="grid grid-cols-[124px_1fr_40px] items-center gap-3">
            <span className="flex items-center gap-2 font-display text-[0.95rem] font-semibold">
              <span aria-hidden className="size-4 shrink-0 rounded-md" style={{ background: t.color }} />
              {t.label}
            </span>
            <ProgressBar value={fakeThemeProgress[t.id] ?? 0} label={`${t.label} practice`} color={t.color} hideLabel />
            <span className="text-right text-sm font-semibold text-ink-soft">{fakeThemeProgress[t.id] ?? 0}%</span>
          </li>
        ))}
      </ul>

      <h2 className="mt-6 font-display text-xl font-semibold">Trophy case</h2>
      <div className="mt-3 flex flex-wrap justify-between gap-y-4">
        <HabitBadge label="Gave a reason" Icon={MessageCircle} color="var(--cc-mint)" />
        <HabitBadge label="Used an example" Icon={NotebookPen} color="var(--cc-sun)" />
        <HabitBadge label="5-day streak" Icon={Flame} color="var(--cc-coral-bright)" />
        <HabitBadge label="First Epic card" Icon={Sparkles} color="#b8a6f5" />
        <HabitBadge label="10 chats" Icon={Award} earned={false} />
        <HabitBadge label="All themes" Icon={Lock} earned={false} />
      </div>
      <p className="mt-6 text-center text-sm text-ink-soft">Just you and your progress. No leaderboards.</p>

      <TabBar active="progress" />
    </main>
  );
}
