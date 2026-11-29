import type { Metadata } from "next";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <Section>
      <h1 className="font-serif text-5xl font-bold text-navy">Privacy Policy</h1>
      <div className="mt-8 max-w-3xl space-y-5 text-[17px] leading-8 text-slate">
        <p>
          This notice explains how AWG Consulting handles information sent through the enquiry form on this
          website. It should be reviewed and approved before the site is treated as the firm’s final public
          policy.
        </p>
        <p>
          When you submit an enquiry we store your name, organisation, job title, work email, telephone number if
          you provide one, the service and category you select, your description of the assignment, and the
          optional timeline and referral fields. We use that information to reply and to understand the request.
        </p>
        <p>
          Enquiries are stored in AWG Consulting’s database. They are not sold. Access is limited to people who
          need it to respond. You can ask for a copy of your enquiry, or for it to be corrected or deleted, by
          writing to the official business email once that address is published.
        </p>
        <p>The site does not use this form to build advertising profiles, and it does not place marketing cookies.</p>
      </div>
    </Section>
  );
}
