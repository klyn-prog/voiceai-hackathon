import Link from "next/link";
import { Check, Heart, Lightbulb } from "lucide-react";
import { Chip } from "@/components/art/chip";
import { ThemeArt } from "@/components/art/theme-art";
import { StarRating } from "@/components/ds/stars";
import { Bubble } from "@/components/ds/turn";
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
    <main className="mx-auto max-w-md pb-12">
      <CelebrateOnce message={`Session complete! +${totalXp} XP`} />

      {/* Chip cheers on a mustard header */}
      <header className="flex flex-col items-center gap-2 rounded-b-[2.25rem] bg-sun px-4 pb-6 pt-5 text-ink">
        <Chip mood="cheering" size={110} decorative />
        <h1 className="font-display text-[1.9rem] font-bold leading-none">Great chat, Mei!</h1>
        <StarRating value={f.overall} size={30} />
        <p className="text-center text-sm font-medium">Practice feedback inspired by the PSLE format, not an official mark.</p>
      </header>

      <div className="flex flex-col gap-3 px-4 pt-5">
        <section className="flex gap-3 rounded-[1.5rem] bg-mint p-4 text-ink">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-ink text-white">
            <Check size={22} strokeWidth={3} aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-lg font-semibold leading-tight">You did well</h2>
            <ul className="mt-1 flex flex-col gap-1">
              {f.strengths.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="flex gap-3 rounded-[1.5rem] bg-surface p-4 shadow-[inset_0_0_0_3px_var(--cc-sun)]">
          <span className="grid size-11 shrink-0 place-items-center rounded-2xl bg-sun text-ink">
            <Lightbulb size={22} strokeWidth={2.6} aria-hidden />
          </span>
          <div>
            <h2 className="font-display text-lg font-semibold leading-tight">Try next time</h2>
            <p className="mt-1 font-semibold">{f.improve.title}</p>
            <p className="text-ink-soft">{f.improve.tip}</p>
          </div>
        </section>

        <Link href="/prototype/vault" className="flex gap-3 overflow-hidden rounded-[1.5rem] bg-violet p-3 text-white">
          <ThemeArt theme={suggested.themes[0]} className="h-24 w-20 shrink-0 rounded-2xl" />
          <div className="py-1">
            <h2 className="flex items-center gap-1.5 font-display text-lg font-semibold leading-tight">
              <Heart size={18} strokeWidth={2.6} aria-hidden /> Story idea
            </h2>
            <p className="mt-1 text-sm">{f.storySuggestion.text}</p>
          </div>
        </Link>

        <Link href="/prototype/home" className={`${buttonStyles.ink} mt-2`}>
          Collect +{totalXp} XP
        </Link>

        {/* The details, tucked away so the first view stays light */}
        <details className="group rounded-[1.5rem] bg-surface p-4 shadow-card">
          <summary className="cursor-pointer list-none text-center font-display font-semibold text-ink-soft underline underline-offset-4">
            See the full conversation and skills
          </summary>
          <div className="mt-4 flex flex-col gap-5">
            <section>
              <h3 className="mb-2 font-display text-lg font-semibold">Each skill</h3>
              <ul className="flex flex-col gap-2">
                {f.skills.map((s) => (
                  <li key={s.label} className="flex flex-wrap items-center justify-between gap-1">
                    <span className="font-medium">{s.label}</span>
                    <StarRating value={s.stars} size={18} />
                  </li>
                ))}
              </ul>
            </section>
            <section>
              <h3 className="mb-1 font-display text-lg font-semibold">XP earned</h3>
              <ul>
                {f.xpEarned.map((x) => (
                  <li key={x.label} className="flex justify-between py-1">
                    <span>{x.label}</span>
                    <span className="font-display font-semibold text-gold-ink">+{x.xp} XP</span>
                  </li>
                ))}
              </ul>
            </section>
            <section className="flex flex-col gap-2.5">
              <h3 className="font-display text-lg font-semibold">Your conversation</h3>
              {fakeTranscript.map((line, i) => (
                <div key={i} className={`flex flex-col ${line.speaker === "child" ? "items-end" : "items-start"}`}>
                  <Bubble who={line.speaker === "examiner" ? "examiner" : "you"} name={line.speaker === "examiner" ? persona.name : "You"}>
                    {line.text}
                  </Bubble>
                  {line.mark && (
                    <p
                      className={`mt-1 max-w-[85%] rounded-pill px-3 py-1 text-sm font-semibold ${
                        line.mark.kind === "strong" ? "bg-mint text-ink" : "bg-sun-soft text-ink"
                      }`}
                    >
                      {line.mark.kind === "strong" ? "✓ Strong moment: " : "💡 Try this: "}
                      {line.mark.note}
                    </p>
                  )}
                </div>
              ))}
            </section>
          </div>
        </details>
      </div>
    </main>
  );
}
