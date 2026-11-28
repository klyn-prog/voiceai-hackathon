import { demoLogin } from "@/app/login/actions";
import { buttonStyles } from "@/components/ui";
import { env } from "@/lib/env";

/** One-tap entry to the demo family. Only shown when DEMO_LOGIN=true. */
export function DemoButton() {
  if (!env.demoLogin()) return null;
  return (
    <form action={demoLogin}>
      <button type="submit" className={`${buttonStyles.primary} bg-teal`}>
        ▶ Try the demo — no login needed
      </button>
    </form>
  );
}
