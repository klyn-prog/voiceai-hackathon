import Link from "next/link";
import type { ReactNode } from "react";
import { SCENES, SgScene } from "@/components/art/sg-scenes";
import { ThemeArt } from "@/components/art/theme-art";
import { Badge, HabitBadge, ThemeTag } from "@/components/ds/badge";
import { ProgressBar, StreakBadge, XpBar } from "@/components/ds/progress";
import { ReadingFontToggle } from "@/components/ds/reading-font-toggle";
import { StarRating } from "@/components/ds/stars";
import { StoryCard, type Rarity } from "@/components/ds/story-card";
import { CountdownTimer } from "@/components/ds/timer";
import { ExamRoom } from "@/components/examiner/examiner";
import { Brand, Card, buttonStyles, inputStyles } from "@/components/ui";
import { getPersona } from "@/config/personas";
import { THEMES } from "@/config/themes";
import { fakeCards, fakeNewCard } from "@/prototype/data";
import { AnimationDemos, ExaminerStates, TurnDemos } from "./demos";

export const metadata = { title: "ChitChamp design system" };

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="mb-10">
      <h2 className="mb-1 text-xl font-extrabold">{title}</h2>
      {note && <p className="mb-3 text-sm text-ink-soft">{note}</p>}
      {children}
    </section>
  );
}

const COLOURS: { name: string; v: string; text: string; use: string }[] = [
  { name: "Cream", v: "--cc-cream", text: "text-ink", use: "Page background" },
  { name: "Ink", v: "--cc-ink", text: "text-white", use: "Main text (14.7:1)" },
  { name: "Ink soft", v: "--cc-ink-soft", text: "text-white", use: "Secondary text (7.4:1)" },
  { name: "Coral", v: "--cc-coral", text: "text-white", use: "Main buttons (5.6:1)" },
  { name: "Coral soft", v: "--cc-coral-soft", text: "text-coral-ink", use: "Highlights" },
  { name: "Teal", v: "--cc-teal", text: "text-white", use: "Your turn, strengths (6.1:1)" },
  { name: "Sun", v: "--cc-sun", text: "text-ink", use: "XP & stars (8.7:1 with ink)" },
  { name: "Amber", v: "--cc-amber", text: "text-ink", use: "Timer's last minute" },
  { name: "Violet", v: "--cc-violet", text: "text-white", use: "Story Vault, Epic (7.7:1)" },
  { name: "Sky", v: "--cc-sky", text: "text-white", use: "Rare cards (6.8:1)" },
];

const RARITIES: Rarity[] = ["common", "rare", "epic", "legendary"];

export default function DesignSystemPage() {
  const persona = getPersona();
  const byRarity = RARITIES.map((r) => [...fakeCards, fakeNewCard].find((c) => c.rarity === r)!);

  return (
    <main className="mx-auto max-w-3xl px-4 pb-20 pt-6">
      <div className="flex items-center justify-between">
        <Brand />
        <Link href="/prototype" className="font-bold text-coral underline underline-offset-4">
          Clickable prototype →
        </Link>
      </div>
      <h1 className="mb-1 mt-6 text-3xl font-extrabold">Design system</h1>
      <p className="mb-8 text-ink-soft">
        Every colour, font and building block in ChitChamp, defined once in <code>src/app/theme.css</code>. Friendly
        and playful for 11–12 year olds, but not babyish.
      </p>

      <Section title="Reading font" note="Nunito by default. Lexend (dyslexia-friendly) can be switched on per device.">
        <div className="max-w-md">
          <ReadingFontToggle />
        </div>
        <div className="mt-4 space-y-1">
          <p className="text-3xl font-extrabold">Heading — Let&apos;s chat!</p>
          <p className="text-xl font-bold">Sub-heading — Look at the photo carefully</p>
          <p>Body text — I think the residents are having a gathering because there are tables with food.</p>
          <p className="text-sm text-ink-soft">Small text — Rubric-inspired feedback, not an official mark.</p>
        </div>
      </Section>

      <Section title="Colours" note="All text colours pass WCAG AA contrast. Right/wrong is never shown by colour alone.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {COLOURS.map((c) => (
            <div key={c.name} className="overflow-hidden rounded-2xl border border-line bg-surface">
              <div className={`flex h-16 items-end p-2 font-extrabold ${c.text}`} style={{ background: `var(${c.v})` }}>
                Aa
              </div>
              <div className="p-2 text-xs">
                <p className="font-extrabold">{c.name}</p>
                <p className="text-ink-soft">{c.use}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      <Section title="Shape & spacing" note="Soft rounded corners, generous white space, 48px minimum tap targets.">
        <div className="flex flex-wrap items-end gap-3">
          {["0.75rem", "1rem", "1.5rem", "2rem"].map((r) => (
            <div key={r} className="grid size-20 place-items-center border-2 border-coral bg-coral-soft text-xs font-bold" style={{ borderRadius: r }}>
              {r}
            </div>
          ))}
          {[4, 8, 12, 16, 24, 32].map((s) => (
            <div key={s} className="flex flex-col items-center text-xs font-bold text-ink-soft">
              <div className="bg-teal" style={{ width: s, height: s }} />
              {s}px
            </div>
          ))}
        </div>
      </Section>

      <Section title="Buttons & inputs">
        <div className="grid max-w-md gap-3">
          <button className={buttonStyles.primary}>Primary — Start ▶</button>
          <button className={buttonStyles.secondary}>Secondary — Pause</button>
          <button className={`${buttonStyles.primary} bg-teal`}>Teal — Try the demo</button>
          <button className={buttonStyles.danger}>Careful — Delete permanently</button>
          <button className={buttonStyles.quiet}>Quiet link button</button>
          <button className={buttonStyles.primary} disabled>
            Disabled
          </button>
          <input className={inputStyles} placeholder="Text input" aria-label="Example text input" />
        </div>
      </Section>

      <Section title="Cards">
        <div className="grid gap-3 sm:grid-cols-2">
          <Card>
            <p className="font-extrabold">Plain card</p>
            <p className="text-ink-soft">White surface, soft border and shadow.</p>
          </Card>
          <div className="rounded-card border-2 border-teal bg-teal-soft p-5">
            <p className="font-extrabold text-teal">🌟 Strength card</p>
            <p>Used for &quot;what you did well&quot;.</p>
          </div>
          <div className="rounded-card border-2 border-amber-line bg-sun-soft p-5">
            <p className="font-extrabold text-gold-ink">💡 Tip card</p>
            <p>Used for the one thing to improve. Never red.</p>
          </div>
          <div className="rounded-card bg-violet-soft p-5">
            <p className="font-extrabold text-violet">📚 Story Vault card</p>
            <p>Used for story chats.</p>
          </div>
        </div>
      </Section>

      <Section title="Badges & tags">
        <div className="flex flex-wrap gap-2">
          <Badge>Neutral</Badge>
          <Badge tone="coral">Coral</Badge>
          <Badge tone="teal" icon="✓">
            Done
          </Badge>
          <Badge tone="sun" icon="⭐">
            +10 XP
          </Badge>
          <Badge tone="violet">Story</Badge>
          {THEMES.slice(0, 4).map((t) => (
            <ThemeTag key={t.id} theme={t.id} />
          ))}
        </div>
        <div className="mt-4 flex flex-wrap gap-2">
          <HabitBadge label="Gave a reason" icon="💬" />
          <HabitBadge label="Used an example" icon="📖" />
          <HabitBadge label="Full sentences" icon="✍️" />
          <HabitBadge label="7-day streak" icon="🔥" earned={false} />
        </div>
      </Section>

      <Section title="Progress, XP & streak">
        <div className="grid max-w-md gap-4">
          <XpBar level={4} xp={340} xpForNext={500} />
          <ProgressBar value={6} max={15} label="Talking time today" showValue tone="teal" />
          <ProgressBar value={7} max={10} label="Themes with a story" showValue />
          <div>
            <StreakBadge days={5} />
          </div>
        </div>
      </Section>

      <Section title="Star bands" note="Friendly levels with words, not exact marks.">
        <div className="space-y-2">
          {([1, 2, 3, 4, 5] as const).map((v) => (
            <div key={v}>
              <StarRating value={v} />
            </div>
          ))}
        </div>
      </Section>

      <Section title="Countdown timer" note="Big and calm. Turns amber in the last minute — never red, never flashing.">
        <div className="flex flex-wrap gap-6">
          <CountdownTimer seconds={300} running={false} size={170} />
          <CountdownTimer seconds={300} running={false} amberAt={400} size={170} />
        </div>
      </Section>

      <Section title="Whose turn it is & microphone" note="Words + icons + shape, so it's clear without relying on colour.">
        <div className="max-w-md">
          <TurnDemos />
        </div>
      </Section>

      <Section
        title="Examiner: Mrs Lim (placeholder art)"
        note="Four animation states. Later replaced by an illustrator's Rive animation without code changes elsewhere."
      >
        <ExaminerStates />
        <div className="mt-4 overflow-hidden rounded-card border border-line">
          <ExamRoom persona={persona} state="listening" className="w-full" />
        </div>
      </Section>

      <Section title="Story Cards" note="Collectible cards with a rarity frame, label and icon. Tap to flip.">
        <div className="flex flex-wrap gap-4">
          {byRarity.map((c) => (
            <StoryCard key={c.id} card={c} width={190} />
          ))}
        </div>
      </Section>

      <Section title="Celebrations" note="Short and skippable. With 'reduce motion' on, they appear without movement.">
        <div className="max-w-md">
          <AnimationDemos />
        </div>
      </Section>

      <Section title="Theme pictures (placeholders)">
        <div className="grid grid-cols-5 gap-2">
          {THEMES.map((t) => (
            <figure key={t.id} className="text-center text-xs font-bold">
              <ThemeArt theme={t.id} className="aspect-square w-full rounded-2xl" />
              <figcaption className="mt-1">{t.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Singapore backgrounds" note="Original flat illustrations: no logos or copyrighted characters.">
        <div className="grid gap-3 sm:grid-cols-2">
          {SCENES.map((s) => (
            <figure key={s.id}>
              <SgScene scene={s.id} className="aspect-[5/3] w-full rounded-card" />
              <figcaption className="mt-1 text-sm font-bold">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </main>
  );
}
