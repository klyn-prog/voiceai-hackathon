import Link from "next/link";
import { Suspense } from "react";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { Brand, Card, Field, H1, Loading, Page, inputStyles } from "@/components/ui";
import { requireAdmin } from "@/lib/admin";
import { env } from "@/lib/env";
import { store } from "@/lib/store";
import { createInvite, setInviteActive } from "./actions";

export default function AdminPage() {
  return (
    <Suspense fallback={<Loading />}>
      <Admin />
    </Suspense>
  );
}

async function Admin() {
  await requireAdmin();
  const s = store();
  const codes = s.listInvites();
  const parentCount = s.countParents();
  const childCount = s.countChildren();
  const required = env.inviteCodesRequired();

  return (
    <Page narrow={false}>
      <div className="flex items-center justify-between">
        <Brand />
        <Link href="/parent" className="font-bold text-ink-soft underline">
          Parent area
        </Link>
      </div>
      <H1>Admin</H1>
      <p className="mb-6 text-ink-soft">
        {parentCount ?? 0} parents · {childCount ?? 0} children. Costs, photos and safety review pages arrive in Phase 5.
      </p>

      <Card className="mb-6">
        <h2 className="mb-1 text-lg font-display font-bold">Invite codes</h2>
        <p className="mb-4 text-ink-soft">
          Invite-only sign-up is currently <strong>{required ? "ON" : "OFF"}</strong>.{" "}
          {required
            ? "New parents need a code. To open sign-up to everyone, set INVITE_CODES_REQUIRED=false in .env.local and restart."
            : "Anyone can sign up. To require codes, set INVITE_CODES_REQUIRED=true in .env.local and restart."}
        </p>
        <ActionForm action={createInvite} className="mb-6 grid gap-x-3 sm:grid-cols-[1fr_8rem]">
          <Field label="Who is it for? (optional note)" hint="e.g. 'Tan family' or 'School newsletter'">
            <input name="note" maxLength={80} className={inputStyles} />
          </Field>
          <Field label="How many uses?" hint="Families">
            <input name="maxUses" type="number" min={1} max={500} defaultValue={1} className={inputStyles} />
          </Field>
          <div className="sm:col-span-2">
            <SubmitButton pendingText="Creating…">Create invite code</SubmitButton>
          </div>
        </ActionForm>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-line">
                <th className="py-2 pr-3">Code</th>
                <th className="py-2 pr-3">Note</th>
                <th className="py-2 pr-3">Used</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {(codes ?? []).map((c) => (
                <tr key={c.code} className="border-b border-line">
                  <td className="py-2 pr-3 font-mono font-bold">{c.code}</td>
                  <td className="py-2 pr-3">{c.note ?? "—"}</td>
                  <td className="py-2 pr-3">
                    {c.uses} / {c.max_uses}
                  </td>
                  <td className="py-2">
                    <form action={setInviteActive}>
                      <input type="hidden" name="code" value={c.code} />
                      <input type="hidden" name="active" value={String(!c.active)} />
                      <button className="rounded-xl border-2 border-line px-3 py-1 font-bold">
                        {c.active ? "Active — turn off" : "Off — turn on"}
                      </button>
                    </form>
                  </td>
                </tr>
              ))}
              {!codes?.length && (
                <tr>
                  <td colSpan={4} className="py-3 text-ink-soft">
                    No codes yet.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </Card>
    </Page>
  );
}
