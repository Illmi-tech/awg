import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { PageFrame } from "@/components/section-nav";
import { EnquiryForm } from "@/components/enquiry-form";
import { Crumb, Eyebrow, Section } from "@/components/ui";
import { contactRail, enquiryCategories, serviceOptions } from "@/lib/content";

export const metadata: Metadata = { title: "Contact" };

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string }>;
}) {
  const { service } = await searchParams;
  const selected = service && serviceOptions.includes(service) ? service : "";

  return (
    <PageFrame kicker="On this page" items={contactRail}>
      <Section id="overview">
        <Crumb items={[{ href: "/", label: "Home" }, { label: "Contact" }]} />
        <h1 className="max-w-3xl font-serif text-5xl leading-tight font-bold text-navy md:text-[3.4rem]">
          Let’s discuss your next assignment.
        </h1>
        <p className="mt-5 max-w-3xl text-[19px] leading-8 text-slate">
          If your organisation is planning a research assignment, strengthening a programme, building
          institutional capacity or developing a social-impact initiative, we would welcome the opportunity to
          understand your requirements.
        </p>
      </Section>
      <Section id="form" tone="mist">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr]">
          <div className="bg-white p-6 md:p-8">
            <Eyebrow>Consultancy enquiry form</Eyebrow>
            <EnquiryForm defaultService={selected} />
          </div>
          <aside id="details" className="scroll-mt-28">
            <h2 className="font-serif text-3xl text-navy">Contact details</h2>
            <ul className="mt-6 space-y-4 text-[15px] leading-6 text-slate">
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 text-gold" />
                <span>Email to be confirmed</span>
              </li>
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-gold" />
                <span>Telephone to be confirmed</span>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-gold" />
                <span>Office address, if public, to be confirmed</span>
              </li>
            </ul>
            <p className="mt-6 text-[14px] leading-6 text-slate">LinkedIn and business hours will be added once confirmed.</p>
            <h3 className="mt-8 font-serif text-2xl text-navy">Enquiry categories</h3>
            <ul className="mt-3 space-y-2 text-[15px] text-slate">
              {enquiryCategories.map((category) => (
                <li key={category}>{category}</li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </PageFrame>
  );
}
