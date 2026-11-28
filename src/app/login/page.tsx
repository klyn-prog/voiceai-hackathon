import Link from "next/link";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { DemoButton } from "@/components/demo-button";
import { Brand, Field, H1, Lead, Page, inputStyles } from "@/components/ui";
import { logIn } from "./actions";

export default function LoginPage() {
  return (
    <Page>
      <Brand />
      <H1>Parents: log in</H1>
      <Lead>Welcome back.</Lead>
      <div className="mb-6">
        <DemoButton />
      </div>
      <ActionForm action={logIn}>
        <Field label="Email address">
          <input name="email" type="email" inputMode="email" autoComplete="email" required className={inputStyles} />
        </Field>
        <Field label="Password">
          <input name="password" type="password" autoComplete="current-password" required className={inputStyles} />
        </Field>
        <SubmitButton pendingText="Logging in…">Log in</SubmitButton>
      </ActionForm>
      <p className="mt-6 text-center">
        New here?{" "}
        <Link href="/signup" className="font-bold text-coral underline underline-offset-4">
          Create a parent account
        </Link>
      </p>
      <p className="mt-6 text-sm text-ink-soft">
        Forgot your password? Ask the person who runs this ChitChamp to reset it (see README).
      </p>
    </Page>
  );
}
