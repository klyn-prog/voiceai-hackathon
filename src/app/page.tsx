import { redirect } from "next/navigation";
import { Suspense } from "react";
import { BookOpen, Mic, Trophy } from "lucide-react";
import { Chip } from "@/components/art/chip";
import { DemoButton } from "@/components/demo-button";
import { ButtonLink } from "@/components/ui";
import { appConfig } from "@/config/app";
import { getUser } from "@/lib/session";

export default function Home() {
  return (
    <main className="mx-auto max-w-md">
      <Suspense fallback={null}>
        <RedirectIfLoggedIn />
      </Suspense>

      {/* Coral hero with Chip and the wordmark */}
      <section className="flex flex-col items-center rounded-b-[2.5rem] bg-coral-bright px-6 pb-8 pt-10 text-center text-ink">
        <Chip mood="hello" size={150} />
        <h1 className="mt-2 font-display text-6xl font-bold lowercase tracking-tight text-cream [text-shadow:0_3px_0_var(--cc-ink)]">
          {appConfig.name}
        </h1>
        <p className="mt-2 font-display text-xl font-semibold leading-snug">
          Get confident for your PSLE Oral, one friendly chat at a time.
        </p>
      </section>

      <div className="px-4 pb-16 pt-6">
        <ul className="flex flex-col gap-2">
          {[
            { Icon: Mic, bg: "var(--cc-ink)", fg: "#fff", text: "Talk about photos with a kind AI examiner" },
            { Icon: BookOpen, bg: "var(--cc-violet)", fg: "#fff", text: "Turn real-life moments into exam-ready stories" },
            { Icon: Trophy, bg: "var(--cc-sun)", fg: "var(--cc-ink)", text: "Earn XP for good habits, like giving reasons" },
          ].map(({ Icon, bg, fg, text }) => (
            <li key={text} className="flex items-center gap-3 font-medium">
              <span className="grid size-10 shrink-0 place-items-center rounded-2xl" style={{ background: bg, color: fg }}>
                <Icon size={20} strokeWidth={2.4} aria-hidden />
              </span>
              {text}
            </li>
          ))}
        </ul>
        <p className="mt-4 text-ink-soft">Free, with no ads. For Primary 5 and 6.</p>

        <div className="mt-6 flex flex-col gap-3">
          <DemoButton />
          <ButtonLink href="/prototype" variant="ink">
            Preview the main screens
          </ButtonLink>
          <ButtonLink href="/signup" variant="secondary">
            Parents: create an account
          </ButtonLink>
          <ButtonLink href="/login" variant="quiet">
            Log in
          </ButtonLink>
          <ButtonLink href="/privacy" variant="quiet">
            How we protect your child&apos;s privacy
          </ButtonLink>
        </div>
        <p className="mt-6 text-sm text-ink-soft">
          A parent or guardian sets up {appConfig.name} first. Our feedback is inspired by the PSLE Oral format and is not
          official SEAB marking.
        </p>
      </div>
    </main>
  );
}

async function RedirectIfLoggedIn() {
  if (await getUser()) redirect("/start");
  return null;
}
