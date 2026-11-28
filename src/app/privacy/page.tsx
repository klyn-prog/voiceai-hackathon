import { Brand, Card, H1, Page } from "@/components/ui";
import { appConfig } from "@/config/app";

export const metadata = { title: `Privacy notice — ${appConfig.name}` };

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-6">
      <h2 className="mb-2 text-lg font-display font-bold">{title}</h2>
      <div className="space-y-2">{children}</div>
    </section>
  );
}

// DRAFT (Phase 1). Finalised in Phase 5 once every feature it describes is built.
export default function PrivacyPage() {
  return (
    <Page>
      <Brand />
      <H1>Privacy notice for parents</H1>
      <p className="mb-6 text-sm text-ink-soft">Version {appConfig.consentVersion} · Draft</p>

      <Card className="mb-6">
        <p>
          <strong>In short:</strong> we collect as little as possible, we never keep recordings of your child&apos;s
          voice, we never sell data or show ads, and you can delete everything at any time.
        </p>
      </Card>

      <Section title="Who we are">
        <p>
          {appConfig.name} is a free practice app for the PSLE English Oral exam, run by an individual in Singapore. We
          follow Singapore&apos;s Personal Data Protection Act (PDPA). Our feedback is inspired by the exam format and
          is not official SEAB marking.
        </p>
      </Section>

      <Section title="What we collect">
        <ul className="list-disc space-y-1 pl-5">
          <li>Your email address and password, to log you in. Passwords are scrambled (hashed) so nobody can read them.</li>
          <li>A record of the consent you gave and when.</li>
          <li>Your child&apos;s first name or nickname, and whether they are in P5 or P6. No full names, schools, photos or birthdays.</li>
          <li>Written transcripts of practice sessions, scores and feedback.</li>
          <li>Story Cards your child creates about their own experiences (with names and places removed).</li>
          <li>Usage counts (such as minutes practised) so we can keep the app free and set fair daily limits.</li>
        </ul>
        <p>
          <strong>We do not keep audio.</strong> Your child&apos;s voice is streamed live to our voice provider so the
          examiner can hear and reply, then discarded.
        </p>
      </Section>

      <Section title="Who we share it with">
        <p>We use a few trusted services, some of them overseas. Each gets only what it needs:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>
            <strong>Inworld AI</strong> (USA): your child&apos;s live voice during practice, to run the conversation. Set
            to the strictest data-retention option available to us.
          </li>
          <li>
            <strong>OpenAI</strong> (USA): practice transcripts, to score them, write Story Cards and check for safety.
            No names or emails are sent.
          </li>
          <li>
            <strong>Storage:</strong> your account, your children&apos;s profiles and their practice data are kept in a
            database on the computer that runs this copy of {appConfig.name}, not on a cloud service.
          </li>
        </ul>
        <p>
          We choose providers that protect data to a standard comparable to the PDPA, as the PDPA requires for overseas
          transfers.
        </p>
      </Section>

      <Section title="Keeping children safe">
        <p>
          The AI examiner is instructed to stay on topic, never to ask for personal details, and to keep everything
          age-appropriate. What is said is checked by an automatic safety filter.
        </p>
        <p>
          If your child says something suggesting they may be unsafe (for example bullying, self-harm or abuse), the
          practice stops, your child is kindly encouraged to talk to a trusted adult, and is shown Singapore helplines
          for children. A note is saved for our private safety review. For your child&apos;s protection, these notes are
          not shown in the parent account.
        </p>
      </Section>

      <Section title="Your choices">
        <ul className="list-disc space-y-1 pl-5">
          <li>See your child&apos;s practice, scores and Story Cards in the parent area.</li>
          <li>Delete a child&apos;s data, or your whole account, at any time from the parent area. This permanently deletes it.</li>
          <li>Withdraw consent at any time by deleting your account.</li>
          <li>Accounts not used for 12 months are deleted automatically.</li>
        </ul>
      </Section>

      <Section title="Questions">
        <p>Contact details for privacy questions will be added here before launch.</p>
      </Section>
    </Page>
  );
}
