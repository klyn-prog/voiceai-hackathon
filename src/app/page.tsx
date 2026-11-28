import { redirect } from "next/navigation";
import { Suspense } from "react";
import { appConfig } from "@/config/app";
import { Brand, ButtonLink, Card, Page } from "@/components/ui";
import { DemoButton } from "@/components/demo-button";
import { getUser } from "@/lib/session";

export default function Home() {
  return (
    <Page>
      <Brand />
      <Suspense fallback={null}>
        <RedirectIfLoggedIn />
      </Suspense>
      <h1 className="mb-3 mt-10 text-3xl font-extrabold leading-tight">
        Get confident for your PSLE Oral — one friendly chat at a time.
      </h1>
      <p className="mb-6 text-lg text-ink-soft">
        {appConfig.name} lets Primary 5 and 6 students practise talking about photos with a kind AI examiner, collect
        their own stories to use in the exam, and get gentle feedback. Free, with no ads.
      </p>
      <Card className="mb-6">
        <ul className="space-y-2">
          <li>🗣️ Photo conversation practice with a friendly examiner</li>
          <li>📚 Story Vault: turn real-life moments into exam-ready examples</li>
          <li>⭐ Earn XP for good habits like giving reasons</li>
        </ul>
      </Card>
      <div className="space-y-3">
        <DemoButton />
        <ButtonLink href="/signup">Parents: create an account</ButtonLink>
        <ButtonLink href="/login" variant="secondary">
          Log in
        </ButtonLink>
        <ButtonLink href="/prototype" variant="secondary">
          👀 Preview the main screens
        </ButtonLink>
        <ButtonLink href="/privacy" variant="quiet">
          How we protect your child&apos;s privacy
        </ButtonLink>
      </div>
      <p className="mt-8 text-sm text-ink-soft">
        A parent or guardian sets up {appConfig.name} first. Our feedback is inspired by the PSLE Oral format and is not
        official SEAB marking.
      </p>
    </Page>
  );
}

async function RedirectIfLoggedIn() {
  if (await getUser()) redirect("/start");
  return null;
}
