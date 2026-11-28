import { redirect } from "next/navigation";
import { Suspense } from "react";
import { Loading } from "@/components/ui";
import { getAccount, nextSetupStep } from "@/lib/session";

/** Sends a logged-in parent to wherever they are up to. */
export default function StartPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Route />
    </Suspense>
  );
}

async function Route(): Promise<null> {
  const account = await getAccount();
  redirect(nextSetupStep(account) ?? "/play");
}
