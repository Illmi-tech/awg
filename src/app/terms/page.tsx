import type { Metadata } from "next";
import { Section } from "@/components/ui";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <Section>
      <h1 className="font-serif text-5xl font-bold text-navy">Terms of Use</h1>
      <div className="mt-8 max-w-3xl space-y-5 text-[17px] leading-8 text-slate">
        <p>
          This website presents AWG Consulting, the consultancy and technical services arm of Illmi Children’s
          Foundation. The pages describe services and invite an enquiry. They are not an offer to contract, and
          an engagement begins only when both sides agree scope, responsibilities and terms in writing.
        </p>
        <p>
          Case studies, faculty profiles and publications appear only when the underlying facts, photographs and
          permissions have been confirmed. Placeholder pages are marked as awaiting confirmation and should not
          be read as completed assignments or published research.
        </p>
        <p>
          You may use the site to learn about AWG Consulting and to send an enquiry. You may not copy the site
          design or present its content as your own. These terms should be confirmed by AWG before launch.
        </p>
      </div>
    </Section>
  );
}
