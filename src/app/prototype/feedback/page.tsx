import Link from "next/link";
import { ThemeArt } from "@/components/art/theme-art";
import { StarRating } from "@/components/ds/stars";
import { buttonStyles } from "@/components/ui";
import { getPersona } from "@/config/personas";
import { fakeCards, fakeFeedback, fakeTranscript } from "@/prototype/data";
import { CelebrateOnce } from "./celebrate-once";

export default function PrototypeFeedback() {
  const f = fakeFeedback;
  const persona = getPersona();
  const totalXp = f.xpEarned.reduce((s, x) => s + x.xp, 0);
  const suggested = fakeCards.find((c) => c.id === f.storySuggestion.cardId)!;

  return (
    <main className="mx-auto max-w-md px-4 pb-16 pt-5">
      <CelebrateOnce message={`🎉 Session complete! +${totalXp} XP`} />

      <section className="rounded-card bg-surface p-5 text-center shadow-card">
        <p className="text-sm font-bold uppercase tracking-wide text-ink-soft">Your conversation</p>
        <div className="mt-2 flex justify-center">
          <StarRating value={f.overall} size={36} />
        </div>
        <p className="mt-2 text-sm text-ink-soft">Rubric-inspired practice feedback — not an official PSLE mark.</p>
      </section>

      <section className="mt-4 rounded-card border-2 border-teal bg-teal-soft p-4">
        <h2 className="mb-2 text-lg font-extrabold text-teal">🌟 What you did well</h2>
        <ul className="space-y-2">
          {f.strengths.map((s) => (
            <li key={s} className="flex gap-2">
              <span aria-hidden className="font-extrabold text-teal">✓</span>
              {s}
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 rounded-card border-2 border-amber-line bg-sun-soft p-4">
        <h2 className="mb-1 text-lg font-extrabold text-gold-ink">💡 One thing to try next time</h2>
        <p className="font-extrabold">{f.improve.title}</p>
        <p className="mt-1">{f.improve.tip}</p>
      </section>

      {/* Story suggestion */}
      <section className="mt-4 flex gap-3 overflow-hidden rounded-card border border-line bg-surface p-3 shadow-card">
        <ThemeArt theme={suggested.themes[0]} className="h-24 w-20 shrink-0 rounded-2xl" />
        <div>
          <p className="text-sm font-bold text-ink-soft">{f.storySuggestion.when}</p>
          <p className="font-extrabold">{f.storySuggestion.text}</p>
          <Link href="/prototype/vault" className="mt-1 inline-block text-sm font-bold text-coral underline">
            Open Story Vault
          </Link>
        </div>
      </section>

      <section className="mt-4 rounded-card border border-line bg-surface p-4">
        <h2 className="mb-3 text-lg font-extrabold">How you did on each skill</h2>
        <ul className="space-y-2">
          {f.skills.map((s) => (
            <li key={s.label} className="flex flex-wrap items-center justify-between gap-1">
              <span className="font-bold">{s.label}</span>
              <StarRating value={s.stars} size={18} />
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 rounded-card border border-line bg-surface p-4">
        <h2 className="mb-1 text-lg font-extrabold">XP earned</h2>
        <ul className="divide-y divide-line">
          {f.xpEarned.map((x) => (
            <li key={x.label} className="flex justify-between py-1.5">
              <span>{x.label}</span>
              <span className="font-extrabold text-gold-ink">+{x.xp} XP</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-4 rounded-card border border-line bg-surface p-4">
        <h2 className="mb-1 text-lg font-extrabold">Your conversation</h2>
        <p className="mb-3 text-sm text-ink-soft">
          <span className="font-bold text-teal">✓ Strong moments</span> and{" "}
          <span className="font-bold text-gold-ink">💡 tips</span> are marked.
        </p>
        <ol className="space-y-3">
          {fakeTranscript.map((line, i) => (
            <li key={i}>
              <p className="text-xs font-bold uppercase tracking-wide text-ink-soft">
                {line.speaker === "examiner" ? persona.name : "You"}
              </p>
              <p
                className={
                  line.mark?.kind === "strong"
                    ? "rounded-2xl border-l-4 border-teal bg-teal-soft p-3"
                    : line.mark?.kind === "tip"
                      ? "rounded-2xl border-l-4 border-dashed border-amber-line bg-sun-soft p-3"
                      : line.speaker === "examiner"
                        ? "text-ink-soft"
                        : ""
                }
              >
                {line.text}
                {line.mark && (
                  <span
                    className={`mt-1 block text-sm font-extrabold ${
                      line.mark.kind === "strong" ? "text-teal" : "text-gold-ink"
                    }`}
                  >
                    {line.mark.kind === "strong" ? "✓ Strong moment: " : "💡 Try this: "}
                    {line.mark.note}
                  </span>
                )}
              </p>
            </li>
          ))}
        </ol>
      </section>

      <div className="mt-6 space-y-3">
        <Link href="/prototype/drill" className={buttonStyles.primary}>
          Try another photo
        </Link>
        <Link href="/prototype/home" className={buttonStyles.secondary}>
          Back to home
        </Link>
      </div>
    </main>
  );
}
