import Link from "next/link";
import { ActionForm, SubmitButton } from "@/components/action-form";
import { Brand, Field, H1, Lead, Page, inputStyles } from "@/components/ui";
import { signUp } from "../login/actions";

export default function SignupPage() {
  return (
    <Page>
      <Brand />
      <H1>Create a parent account</H1>
      <Lead>
        A parent or guardian sets up ChitChamp first. Your child then practises on this device while you stay logged
        in.
      </Lead>
      <ActionForm action={signUp}>
        <Field label="Your email address">
          <input name="email" type="email" inputMode="email" autoComplete="email" required className={inputStyles} />
        </Field>
        <Field label="Choose a password" hint="At least 10 characters.">
          <input name="password" type="password" autoComplete="new-password" required className={inputStyles} />
        </Field>
        <Field label="Type the password again">
          <input name="confirm" type="password" autoComplete="new-password" required className={inputStyles} />
        </Field>
        <SubmitButton pendingText="Creating account…">Create account</SubmitButton>
      </ActionForm>
      <p className="mt-6 text-center">
        Already have an account?{" "}
        <Link href="/login" className="font-bold text-coral underline underline-offset-4">
          Log in
        </Link>
      </p>
    </Page>
  );
}
