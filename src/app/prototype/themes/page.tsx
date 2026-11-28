import Link from "next/link";
import { ArrowLeft, Shuffle } from "lucide-react";
import { ThemeTile } from "@/components/ds/pills";
import { buttonStyles } from "@/components/ui";
import { THEMES } from "@/config/themes";

export default function PrototypeThemes() {
  return (
    <main className="mx-auto max-w-md px-4 pb-10 pt-4">
      <Link href="/prototype/home" className="inline-flex items-center gap-1 font-display font-semibold text-ink-soft">
        <ArrowLeft size={18} strokeWidth={2.6} aria-hidden /> Home
      </Link>
      <h1 className="mt-3 text-center font-display text-[1.7rem] font-bold leading-tight">Pick a theme to talk about</h1>
      <p className="mb-5 mt-1 text-center font-medium text-ink-soft">Mrs Lim will show you a photo about it.</p>
      <div className="grid grid-cols-2 gap-3">
        {THEMES.map((t) => (
          <ThemeTile key={t.id} theme={t.id} href="/prototype/drill" />
        ))}
      </div>
      <Link href="/prototype/drill" className={`${buttonStyles.ink} mt-6`}>
        <Shuffle size={20} strokeWidth={2.6} aria-hidden /> Surprise me
      </Link>
    </main>
  );
}
