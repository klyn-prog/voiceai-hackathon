import Link from "next/link";
import type { ReactNode } from "react";
import { Award, BookOpen, Flame, House, Lightbulb, Lock, MessageCircle, Mic, NotebookPen, Trophy } from "lucide-react";
import { Chip, type ChipMood } from "@/components/art/chip";
import { CardsArt, PhotoArt } from "@/components/art/home-art";
import { SCENES, SgScene } from "@/components/art/sg-scenes";
import { ThemeIllustration } from "@/components/art/theme-art";
import { Badge, HabitBadge, ThemeTag } from "@/components/ds/badge";
import { Pill, ThemeTile } from "@/components/ds/pills";
import { ProgressBar, StreakBadge } from "@/components/ds/progress";
import { ReadingFontToggle } from "@/components/ds/reading-font-toggle";
import { StarRating } from "@/components/ds/stars";
import { StoryCard, type Rarity } from "@/components/ds/story-card";
import { CountdownTimer } from "@/components/ds/timer";
import { Bubble } from "@/components/ds/turn";
import { ExamRoom } from "@/components/examiner/examiner";
import { Brand, buttonStyles, inputStyles } from "@/components/ui";
import { getPersona } from "@/config/personas";
import { THEMES } from "@/config/themes";
import { fakeCards, fakeNewCard } from "@/prototype/data";
import { AnimationDemos, DockDemos, ExaminerStates } from "./demos";

export const metadata = { title: "ChitChamp design system" };

function Section({ title, note, children }: { title: string; note?: string; children: ReactNode }) {
  return (
    <section className="mb-12">
      <h2 className="mb-1 font-display text-2xl font-bold">{title}</h2>
      {note && <p className="mb-4 max-w-2xl text-ink-soft">{note}</p>}
      {children}
    </section>
  );
}

const CORE: { name: string; v: string; fg: string; use: string }[] = [
  { name: "Coral", v: "--cc-coral", fg: "#fff", use: "Do this: buttons, active tab (white text 5.1:1)" },
  { name: "Coral block", v: "--cc-coral-bright", fg: "var(--cc-ink)", use: "Brand: splash, Chip, big panels (ink 5.0:1)" },
  { name: "Ink", v: "--cc-ink", fg: "#fff", use: "Text, mic button, strong contrast (15.6:1)" },
  { name: "Cream", v: "--cc-cream", fg: "var(--cc-ink)", use: "Page background" },
  { name: "Mint", v: "--cc-mint", fg: "var(--cc-ink)", use: "You: your turn, strengths (8.3:1)" },
  { name: "Teal", v: "--cc-teal", fg: "#fff", use: "You: teal buttons (6.1:1)" },
  { name: "Sun", v: "--cc-sun", fg: "var(--cc-ink)", use: "Rewards: XP, stars, streak (9.5:1)" },
  { name: "Violet", v: "--cc-violet", fg: "#fff", use: "Story Vault (5.6:1)" },
];

const RARITIES: Rarity[] = ["common", "rare", "epic", "legendary"];
const MOODS: { mood: ChipMood; label: string; use: string }[] = [
  { mood: "hello", label: "Hello", use: "Splash, home, logo" },
  { mood: "listening", label: "Listening", use: "Your turn" },
  { mood: "thinking", label: "Thinking", use: "Loading, preparing feedback" },
  { mood: "cheering", label: "Cheering", use: "Celebrations, new cards" },
];

export default function DesignSystemPage() {
  const persona = getPersona();
  const byRarity = RARITIES.map((r) => [...fakeCards, fakeNewCard].find((c) => c.rarity === r)!);

  return (
    <main className="mx-auto max-w-3xl px-4 pb-24 pt-6">
      <div className="flex items-center justify-between">
        <Brand />
        <Link href="/prototype" className="font-display font-semibold text-coral underline underline-offset-4">
          Prototype →
        </Link>
      </div>
      <h1 className="mb-1 mt-8 font-display text-4xl font-bold">Design system</h1>
      <p className="mb-10 max-w-2xl text-ink-soft">
        Look v2: solid colour blocks on cream, deep ink instead of grey, chunky Fredoka headings and Chip the mascot.
        Every value lives in <code>src/app/theme.css</code>.
      </p>

      <Section title="Chip, the mascot" note="A speech bubble with big eyes: the chit-chat champ. Each mood has its own colour.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {MOODS.map((m) => (
            <figure key={m.mood} className="flex flex-col items-center gap-1 rounded-card bg-surface p-4 text-center shadow-card">
              <Chip mood={m.mood} size={110} />
              <figcaption className="font-display font-semibold">{m.label}</figcaption>
              <span className="text-sm text-ink-soft">{m.use}</span>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Type" note="Fredoka Bold for the logo, headings and buttons. DM Sans for reading. Lexend is the easy-read option.">
        <div className="mb-4 max-w-md">
          <ReadingFontToggle />
        </div>
        <div className="flex flex-col gap-2">
          <p className="font-display text-5xl font-bold lowercase tracking-tight text-coral">chitchamp</p>
          <p className="font-display text-3xl font-bold">Heading — Great chat, Mei!</p>
          <p className="font-display text-xl font-semibold">Sub-heading — Pick a theme to talk about</p>
          <p>Body — I think the residents are having a gathering because there are tables with food.</p>
          <p className="text-sm text-ink-soft">Small — Practice feedback, not an official mark.</p>
        </div>
      </Section>

      <Section title="Colour" note="Solid blocks, no tints or gradients. Text is always white or ink, whichever passes AA contrast.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {CORE.map((c) => (
            <div key={c.name} className="flex aspect-square flex-col justify-end rounded-card p-3" style={{ background: `var(${c.v})`, color: c.fg, boxShadow: c.name === "Cream" ? "inset 0 0 0 2px var(--cc-line)" : undefined }}>
              <span className="font-display text-lg font-semibold">{c.name}</span>
              <span className="text-xs">{c.use}</span>
            </div>
          ))}
        </div>
        <h3 className="mb-2 mt-6 font-display text-lg font-semibold">Theme colours</h3>
        <div className="flex flex-wrap gap-2">
          {THEMES.map((t) => (
            <ThemeTag key={t.id} theme={t.id} />
          ))}
        </div>
      </Section>

      <Section title="Buttons & inputs" note="Pill-shaped and chunky: the main buttons sink when pressed. One main button per screen.">
        <div className="grid max-w-md gap-3">
          <button className={buttonStyles.primary}>Start practice</button>
          <button className={buttonStyles.teal}>
            <Mic size={20} strokeWidth={2.6} aria-hidden /> Tell Mrs Lim a story
          </button>
          <button className={buttonStyles.ink}>Collect +40 XP</button>
          <button className={buttonStyles.secondary}>Maybe later</button>
          <button className={buttonStyles.quiet}>Quiet link button</button>
          <button className={buttonStyles.primary} disabled>
            Disabled
          </button>
          <input className={inputStyles} placeholder="Text input" aria-label="Example text input" />
        </div>
      </Section>

      <Section title="Pill cards and theme tiles" note="Big solid shapes with illustrations running off the edge carry the screen, with very few labels.">
        <div className="grid max-w-md gap-3">
          <Pill href="#" kicker="5 minutes" title="Photo Drill" bg="var(--cc-coral-bright)" ink="var(--cc-ink)" art={<PhotoArt className="h-full w-full" />} />
          <Pill href="#" kicker="7 of 10 themes" title="Story Vault" bg="var(--cc-violet)" ink="#fff" art={<CardsArt className="h-full w-full" />} />
        </div>
        <div className="mt-4 grid max-w-md grid-cols-2 gap-3">
          <ThemeTile theme="food" href="#" />
          <ThemeTile theme="community" href="#" />
        </div>
      </Section>

      <Section title="Icons" note="Lucide, an open-source rounded line icon set (ISC licence). They look the same on every phone, unlike emoji.">
        <div className="flex flex-wrap gap-5 text-ink">
          {[House, BookOpen, Mic, Trophy, Flame, Lightbulb, MessageCircle, NotebookPen, Award, Lock].map((I, i) => (
            <I key={i} size={30} strokeWidth={2.4} aria-hidden />
          ))}
        </div>
      </Section>

      <Section title="Badges, streak, progress">
        <div className="flex flex-wrap items-center gap-2">
          <StreakBadge days={5} />
          <Badge tone="sun">+10 XP</Badge>
          <Badge tone="mint">Done</Badge>
          <Badge tone="coral">New</Badge>
          <Badge tone="violet">Story</Badge>
        </div>
        <div className="mt-4 flex flex-wrap gap-3">
          <HabitBadge label="Gave a reason" Icon={MessageCircle} color="var(--cc-mint)" />
          <HabitBadge label="Used an example" Icon={NotebookPen} />
          <HabitBadge label="5-day streak" Icon={Flame} color="var(--cc-coral-bright)" />
          <HabitBadge label="All themes" Icon={Lock} earned={false} />
        </div>
        <div className="mt-4 grid max-w-md gap-3">
          <ProgressBar value={7} max={10} label="Themes with a story" showValue color="var(--cc-violet)" />
          <ProgressBar value={6} max={15} label="Talking time today" showValue />
        </div>
      </Section>

      <Section title="Star bands" note="Friendly levels with words, not exact marks.">
        <div className="flex flex-col gap-2">
          {([1, 2, 3, 4, 5] as const).map((v) => (
            <StarRating key={v} value={v} />
          ))}
        </div>
      </Section>

      <Section title="Countdown timer" note="Big and calm. Turns amber in the last minute: never red, never flashing.">
        <div className="flex flex-wrap gap-6">
          <CountdownTimer seconds={300} running={false} size={170} />
          <CountdownTimer seconds={300} running={false} amberAt={400} size={170} />
        </div>
      </Section>

      <Section title="Speaking dock & chat" note="The bottom of the conversation screen. The whole dock changes colour and words with each turn.">
        <DockDemos />
        <div className="mt-4 flex max-w-md flex-col gap-2.5 rounded-card bg-cream p-3 shadow-[inset_0_0_0_2px_var(--cc-line)]">
          <Bubble who="examiner" name="Mrs Lim">Tell me what you think is happening in this photo.</Bubble>
          <Bubble who="you" name="You">I think the residents are having a gathering because…</Bubble>
        </div>
      </Section>

      <Section title="Mrs Lim, the examiner (placeholder art)" note="Four animation states. Later replaced by an illustrator's Rive animation without changing the screens.">
        <ExaminerStates />
        <div className="mt-4 overflow-hidden rounded-card">
          <ExamRoom persona={persona} state="listening" className="w-full" />
        </div>
      </Section>

      <Section title="Story Cards" note="Collectible cards with a rarity frame, word and icon. Tap to flip.">
        <div className="flex flex-wrap gap-4">
          {byRarity.map((c) => (
            <StoryCard key={c.id} card={c} width={180} />
          ))}
        </div>
      </Section>

      <Section title="Celebrations" note="Short and skippable. With 'reduce motion' on, there's no falling confetti.">
        <div className="max-w-md">
          <AnimationDemos />
        </div>
      </Section>

      <Section title="Theme illustrations" note="Layered flat art with 'theme buddy' eyes. Each can be swapped for illustrator art later.">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {THEMES.map((t) => (
            <figure key={t.id} className="overflow-hidden rounded-card text-center" style={{ background: t.color, color: t.ink }}>
              <ThemeIllustration theme={t.id} className="aspect-[100/92] w-full" />
              <figcaption className="pb-2 font-display text-sm font-semibold">{t.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <Section title="Singapore backdrops" note="Original flat scenes for photo placeholders and the exam room window.">
        <div className="grid gap-3 sm:grid-cols-2">
          {SCENES.map((s) => (
            <figure key={s.id}>
              <SgScene scene={s.id} className="aspect-[5/3] w-full rounded-card" />
              <figcaption className="mt-1 font-display text-sm font-semibold">{s.label}</figcaption>
            </figure>
          ))}
        </div>
      </Section>
    </main>
  );
}
