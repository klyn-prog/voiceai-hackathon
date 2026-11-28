import { Brand, ButtonLink, H1, Lead, Page } from "@/components/ui";

export default function GoodbyePage() {
  return (
    <Page>
      <Brand />
      <H1>Your account has been deleted</H1>
      <Lead>
        We&apos;ve permanently deleted your account, your children&apos;s profiles and all their practice data. Thank
        you for trying ChitChamp.
      </Lead>
      <ButtonLink href="/" variant="secondary">
        Back to the start
      </ButtonLink>
    </Page>
  );
}
