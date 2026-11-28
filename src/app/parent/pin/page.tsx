import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { Brand, Field, H1, Lead, Loading, Page, inputStyles } from "@/components/ui";
import { appConfig } from "@/config/app";
import { requireParentUnlocked } from "@/lib/session";
import { setPin } from "../actions";

export default function PinPage(props: PageProps<"/parent/pin">) {
  return (
    <Suspense fallback={<Loading />}>
      <Pin searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Pin({ searchParams }: { searchParams: PageProps<"/parent/pin">["searchParams"] }) {
  const account = await requireParentUnlocked();
  if (!account.hasConsented) redirect("/parent/consent");
  const fromSettings = (await searchParams).from === "settings";

  const pinInput = (name: string) => (
    <input
      name={name}
      type="password"
      inputMode="numeric"
      pattern="[0-9]*"
      maxLength={appConfig.pin.length}
      autoComplete="off"
      required
      className={`${inputStyles} tracking-[0.5em]`}
    />
  );

  return (
    <Page>
      <Brand />
      <H1>{fromSettings ? "Change your parent PIN" : "Choose a parent PIN"}</H1>
      <Lead>
        Your child will use ChitChamp on this device while you stay logged in. This {appConfig.pin.length}-digit PIN
        keeps the parent area (settings and deleting data) just for you. Pick one your child doesn&apos;t know.
      </Lead>
      <ActionForm action={setPin}>
        {fromSettings && <input type="hidden" name="from" value="settings" />}
        <Field label={`New ${appConfig.pin.length}-digit PIN`}>{pinInput("pin")}</Field>
        <Field label="Type it again">{pinInput("confirm")}</Field>
        <SubmitButton pendingText="Saving…">Save PIN</SubmitButton>
      </ActionForm>
    </Page>
  );
}
