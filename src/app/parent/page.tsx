import Link from "next/link";
import { redirect } from "next/navigation";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { Avatar } from "@/components/avatar";
import { ReadingFontToggle } from "@/components/ds/reading-font-toggle";
import { Brand, ButtonLink, Card, Field, H1, Loading, Notice, Page, buttonStyles, inputStyles } from "@/components/ui";
import { appConfig } from "@/config/app";
import { signOut } from "@/app/login/actions";
import { isAdminEmail, nextSetupStep, requireParentUnlocked } from "@/lib/session";
import { deleteAccount, deleteChild, leaveParentArea } from "./actions";

const SAVED: Record<string, string> = {
  pin: "Your new PIN is saved.",
  child: "Child added.",
  deleted: "That profile and all of its practice data have been deleted.",
};

export default function ParentPage(props: PageProps<"/parent">) {
  return (
    <Suspense fallback={<Loading />}>
      <Parent searchParams={props.searchParams} />
    </Suspense>
  );
}

async function Parent({ searchParams }: { searchParams: PageProps<"/parent">["searchParams"] }) {
  const account = await requireParentUnlocked();
  const step = nextSetupStep(account);
  if (step) redirect(step);
  const saved = SAVED[String((await searchParams).saved ?? "")];

  return (
    <Page>
      <div className="flex items-center justify-between">
        <Brand />
        <form action={leaveParentArea}>
          <button className="rounded-2xl bg-coral px-4 py-2 font-bold text-white">Back to practice</button>
        </form>
      </div>
      <H1>Parent area</H1>
      <p className="mb-5 text-sm text-ink-soft">Logged in as {account.user.email}</p>
      {saved && <Notice tone="success">{saved}</Notice>}

      <h2 className="mb-3 text-lg font-display font-bold">Your children</h2>
      <div className="mb-4 space-y-3">
        {account.children.map((child) => (
          <Card key={child.id}>
            <div className="flex items-center gap-3">
              <Avatar color={child.avatar} label="" initial={child.nickname[0]?.toUpperCase()} size={48} />
              <div>
                <p className="text-lg font-display font-bold">{child.nickname}</p>
                <p className="text-sm text-ink-soft">{child.level === "P5" ? "Primary 5" : "Primary 6"}</p>
              </div>
            </div>
            <p className="mt-3 text-sm text-ink-soft">
              Practice sessions, scores and Story Cards will appear here from Phase 3.
            </p>
            <details className="mt-3">
              <summary className="cursor-pointer font-bold text-ink-soft underline underline-offset-4">
                Delete {child.nickname}&apos;s data
              </summary>
              <ActionForm action={deleteChild} className="mt-3">
                <input type="hidden" name="childId" value={child.id} />
                <label className="mb-3 flex gap-3">
                  <input type="checkbox" name="confirm" className="mt-1 size-5 accent-coral" />
                  <span>
                    I understand this permanently deletes {child.nickname}&apos;s profile and all their practice,
                    scores and Story Cards. It cannot be undone.
                  </span>
                </label>
                <SubmitButton variant="danger" pendingText="Deleting…">
                  Delete permanently
                </SubmitButton>
              </ActionForm>
            </details>
          </Card>
        ))}
      </div>
      {account.children.length < appConfig.maxChildrenPerParent && (
        <ButtonLink href="/parent/children/new" variant="secondary">
          + Add another child
        </ButtonLink>
      )}

      <h2 className="mb-3 mt-8 text-lg font-display font-bold">Settings</h2>
      <div className="space-y-3">
        <ReadingFontToggle />
        <ButtonLink href="/parent/pin?from=settings" variant="secondary">
          Change parent PIN
        </ButtonLink>
        <ButtonLink href="/privacy" variant="secondary">
          Privacy notice
        </ButtonLink>
        {isAdminEmail(account.user.email) && (
          <ButtonLink href="/admin" variant="secondary">
            Admin
          </ButtonLink>
        )}
        <form action={signOut}>
          <button className={buttonStyles.secondary}>Log out of this device</button>
        </form>
      </div>

      <h2 className="mb-3 mt-8 text-lg font-display font-bold">Delete everything</h2>
      <Card>
        <p className="mb-3">
          This deletes your account, all your children&apos;s profiles, and all their practice data. It cannot be
          undone.
        </p>
        <ActionForm action={deleteAccount}>
          <Field label="Type DELETE to confirm">
            <input name="confirm" autoComplete="off" autoCapitalize="characters" className={inputStyles} />
          </Field>
          <SubmitButton variant="danger" pendingText="Deleting…">
            Delete my account and all data
          </SubmitButton>
        </ActionForm>
      </Card>
      <p className="mt-6 text-center text-sm">
        <Link href="/privacy" className="text-ink-soft underline">
          How we use your data
        </Link>
      </p>
    </Page>
  );
}
