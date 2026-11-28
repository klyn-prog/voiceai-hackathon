import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { Avatar } from "@/components/avatar";
import { Brand, Field, H1, Lead, Loading, Page, inputStyles } from "@/components/ui";
import { appConfig } from "@/config/app";
import { requireParentUnlocked } from "@/lib/session";
import { AVATARS } from "@/lib/validation";
import { addChild } from "../../actions";

export default function NewChildPage() {
  return (
    <Suspense fallback={<Loading />}>
      <NewChild />
    </Suspense>
  );
}

async function NewChild() {
  const account = await requireParentUnlocked();
  if (!account.hasConsented) redirect("/parent/consent");
  if (account.children.length >= appConfig.maxChildrenPerParent) redirect("/parent");
  const first = account.children.length === 0;

  return (
    <Page>
      <Brand />
      <H1>{first ? "Add your child" : "Add another child"}</H1>
      <Lead>
        Please use a <strong>first name or nickname only</strong> — never a full name. This is what the examiner will
        call them.
      </Lead>
      <ActionForm action={addChild}>
        <Field label="First name or nickname">
          <input name="nickname" maxLength={20} autoComplete="off" required className={inputStyles} />
        </Field>
        <fieldset className="mb-4">
          <legend className="mb-2 font-bold">Which level?</legend>
          <div className="grid grid-cols-2 gap-3">
            {(["P5", "P6"] as const).map((level, i) => (
              <label
                key={level}
                className="flex min-h-12 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-line bg-surface font-bold has-[:checked]:border-coral has-[:checked]:bg-coral-soft"
              >
                <input type="radio" name="level" value={level} defaultChecked={i === 1} className="accent-coral" />
                {level === "P5" ? "Primary 5" : "Primary 6"}
              </label>
            ))}
          </div>
        </fieldset>
        <fieldset className="mb-6">
          <legend className="mb-2 font-bold">Pick a colour</legend>
          <div className="flex flex-wrap gap-3">
            {AVATARS.map((a, i) => (
              <label key={a} className="cursor-pointer rounded-full p-1 has-[:checked]:ring-4 has-[:checked]:ring-ink">
                <input type="radio" name="avatar" value={a} defaultChecked={i === 0} className="sr-only" />
                <Avatar color={a} label={a} size={48} />
              </label>
            ))}
          </div>
        </fieldset>
        <SubmitButton pendingText="Adding…">Add child</SubmitButton>
      </ActionForm>
    </Page>
  );
}
