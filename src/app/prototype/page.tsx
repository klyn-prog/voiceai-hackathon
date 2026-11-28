import Link from "next/link";
import { SgScene, type SceneId } from "@/components/art/sg-scenes";
import { Brand, Page } from "@/components/ui";

const SCREENS: { href: string; title: string; body: string; scene: SceneId }[] = [
  { href: "/prototype/home", title: "1. Home", body: "Streak, XP, today's practice", scene: "hdb" },
  { href: "/prototype/drill", title: "2. Photo + prep time", body: "Full-screen photo, calm timer, notes", scene: "voiddeck" },
  { href: "/prototype/live", title: "3. Live conversation", body: "Exam room, your turn / examiner speaking", scene: "field" },
  { href: "/prototype/feedback", title: "4. Feedback", body: "Stars, strengths, one thing to improve", scene: "hawker" },
  { href: "/prototype/vault", title: "5. Story Vault", body: "Story Cards, theme map, new card reveal", scene: "mrt" },
];

export default function PrototypeHub() {
  return (
    <Page>
      <Brand />
      <h1 className="mb-2 mt-6 text-2xl font-extrabold">Clickable prototype</h1>
      <p className="mb-5 text-ink-soft">
        A look-and-feel preview of the main screens with pretend data. The voice examiner isn&apos;t connected yet — the
        conversation is acted out automatically.
      </p>
      <div className="space-y-3">
        {SCREENS.map((s) => (
          <Link
            key={s.href}
            href={s.href}
            className="flex items-center gap-3 overflow-hidden rounded-card border border-line bg-surface shadow-card transition hover:shadow-lift"
          >
            <SgScene scene={s.scene} className="h-20 w-24 shrink-0" />
            <span className="py-2 pr-3">
              <span className="block font-extrabold">{s.title}</span>
              <span className="block text-sm text-ink-soft">{s.body}</span>
            </span>
          </Link>
        ))}
      </div>
      <p className="mt-6 text-center">
        <Link href="/design" className="font-bold text-coral underline underline-offset-4">
          See the design system →
        </Link>
      </p>
    </Page>
  );
}
