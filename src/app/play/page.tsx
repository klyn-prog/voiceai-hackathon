import Link from "next/link";
import { Suspense } from "react";
import { Avatar } from "@/components/avatar";
import { Brand, Loading, Page } from "@/components/ui";
import { requireSetupComplete } from "@/lib/session";
import { chooseChild } from "../parent/actions";

/** "Who's practising?" — the screen a child sees on a parent's logged-in device. */
export default function PlayPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Picker />
    </Suspense>
  );
}

async function Picker() {
  const account = await requireSetupComplete();
  return (
    <Page>
      <Brand />
      <h1 className="mb-6 mt-10 text-center text-3xl font-display font-bold">Who&apos;s practising?</h1>
      <div className="grid grid-cols-2 gap-4">
        {account.children.map((child) => (
          <form key={child.id} action={chooseChild}>
            <input type="hidden" name="childId" value={child.id} />
            <button className="flex w-full flex-col items-center gap-2 rounded-3xl border-2 border-line bg-surface p-5 text-xl font-display font-bold shadow-sm hover:border-coral">
              <Avatar color={child.avatar} label="" initial={child.nickname[0]?.toUpperCase()} size={72} />
              {child.nickname}
            </button>
          </form>
        ))}
      </div>
      <p className="mt-10 text-center">
        <Link href="/parent" className="font-bold text-ink-soft underline underline-offset-4">
          Parent area
        </Link>
      </p>
    </Page>
  );
}
