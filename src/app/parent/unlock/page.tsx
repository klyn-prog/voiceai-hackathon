import Link from "next/link";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { Brand, Field, H1, Lead, Notice, Page, buttonStyles, inputStyles } from "@/components/ui";
import { appConfig } from "@/config/app";
import { DEMO_PIN } from "@/lib/demo";
import { env } from "@/lib/env";
import { signOut } from "@/app/login/actions";
import { unlockWithPin } from "../actions";

export default function UnlockPage() {
  return (
    <Page>
      <Brand />
      <H1>Parent area</H1>
      <Lead>Please enter your parent PIN.</Lead>
      {env.demoLogin() && <Notice>Demo family PIN: {DEMO_PIN}</Notice>}
      <ActionForm action={unlockWithPin}>
        <Field label="Parent PIN">
          <input
            name="pin"
            type="password"
            inputMode="numeric"
            pattern="[0-9]*"
            maxLength={appConfig.pin.length}
            autoComplete="off"
            required
            autoFocus
            className={`${inputStyles} tracking-[0.5em]`}
          />
        </Field>
        <SubmitButton pendingText="Checking…">Open parent area</SubmitButton>
      </ActionForm>
      <Link href="/play" className={`${buttonStyles.secondary} mt-3`}>
        Back to practice
      </Link>
      <form action={signOut} className="mt-6">
        <button type="submit" className={buttonStyles.quiet}>
          Forgot your PIN? Log out, then log in again with your password
        </button>
      </form>
    </Page>
  );
}
