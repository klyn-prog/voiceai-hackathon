import Link from "next/link";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { Brand, Card, Field, H1, Lead, Loading, Page, inputStyles } from "@/components/ui";
import { env } from "@/lib/env";
import { requireUser } from "@/lib/session";
import { store } from "@/lib/store";
import { giveConsent } from "../actions";

export default function ConsentPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Consent />
    </Suspense>
  );
}

function Tick({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <label className="mb-3 flex gap-3 rounded-2xl border-2 border-line bg-surface p-4">
      <input type="checkbox" name={name} required className="mt-1 size-5 shrink-0 accent-coral" />
      <span>{children}</span>
    </label>
  );
}

async function Consent() {
  const user = await requireUser();
  const existing = store().hasEverConsented(user.id);
  const needsInvite = !existing && env.inviteCodesRequired();

  return (
    <Page>
      <Brand />
      <H1>{existing ? "We've updated our privacy notice" : "Before your child starts"}</H1>
      <Lead>Please read this short summary. The full details are in our privacy notice.</Lead>

      <Card className="mb-5 space-y-3 text-[0.98rem]">
        <p>
          <strong>Voice:</strong> when your child practises, their voice is sent live to our voice AI provider (Inworld,
          based overseas) so the examiner can listen and reply. <strong>We do not record or keep audio.</strong>
        </p>
        <p>
          <strong>Text:</strong> we keep a written transcript of each practice so we can give feedback. Transcripts are
          checked and scored by OpenAI (based overseas). We send only what&apos;s needed — never your email or your
          child&apos;s profile details.
        </p>
        <p>
          <strong>Your control:</strong> you can see your child&apos;s practice and delete their data at any time. Deleting
          really removes it.
        </p>
        <p>
          <strong>Safety:</strong> if your child says something that suggests they may be unsafe, the app gently stops,
          shows them where to get help, and alerts our small safety team.
        </p>
      </Card>

      <ActionForm action={giveConsent}>
        <Tick name="guardian">I am this child&apos;s parent or legal guardian.</Tick>
        <Tick name="voice">I agree to my child&apos;s voice being processed live by Inworld (not recorded or stored).</Tick>
        <Tick name="ai">I agree to my child&apos;s practice transcripts being processed by OpenAI for feedback and safety.</Tick>
        <Tick name="privacy">
          I have read the{" "}
          <Link href="/privacy" target="_blank" className="font-bold text-coral underline">
            privacy notice
          </Link>
          .
        </Tick>
        {needsInvite && (
          <Field label="Invite code" hint="ChitChamp is invite-only for now. Enter the code you were given.">
            <input name="invite" autoCapitalize="characters" autoComplete="off" required className={inputStyles} />
          </Field>
        )}
        <SubmitButton pendingText="Saving…">I agree — continue</SubmitButton>
      </ActionForm>
    </Page>
  );
}
