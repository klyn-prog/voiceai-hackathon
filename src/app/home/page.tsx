import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Avatar } from "@/components/avatar";
import { ReadingFontToggle } from "@/components/ds/reading-font-toggle";
import { Brand, Card, Loading, Page } from "@/components/ui";
import { getActiveChild } from "@/lib/session";
import { switchPlayer } from "../parent/actions";

/** The child's home screen. Phase 2 replaces this with the real design. */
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
          <button className="flex items-center gap-2 rounded-2xl border-2 border-line bg-surface px-3 py-1 font-bold">
            <Avatar color={child.avatar} label="" initial={child.nickname[0]?.toUpperCase()} size={28} />
            Switch
          </button>
        </form>
      </div>
      <h1 className="mb-2 mt-8 text-3xl font-extrabold">Hi, {child.nickname}! 👋</h1>
      <p className="mb-6 text-ink-soft">You&apos;re all set up. Practice activities are coming soon.</p>
      <div className="space-y-4">
        <Link href="/prototype/drill" className="block">
          <Card>
            <p className="text-lg font-extrabold">📸 Photo Drill</p>
            <p className="text-ink-soft">Talk about a photo with a friendly examiner. Tap for a preview — the real thing arrives in Phase 3.</p>
          </Card>
        </Link>
        <Link href="/prototype/vault" className="block">
          <Card>
            <p className="text-lg font-extrabold">📚 Story Vault</p>
            <p className="text-ink-soft">Collect your own stories to use in the exam. Tap for a preview — coming in Phase 4.</p>
          </Card>
        </Link>
      </div>
      <div className="mt-6">
        <ReadingFontToggle />
      </div>
      <p className="mt-10 text-center">
        <Link href="/parent" className="text-sm font-bold text-ink-soft underline underline-offset-4">
          🔒 Parent area
        </Link>
      </p>
    </Page>
  );
}
