import type { Metadata } from "next";
import { PageFrame } from "@/components/section-nav";
import { ServiceIcon } from "@/components/service-icon";
import { ButtonLink, Crumb, Eyebrow, PhotoFrame, Section, TextLink } from "@/components/ui";
import { howWeWork, services, servicesRail } from "@/lib/content";

export const metadata: Metadata = { title: "Our Services" };

export default function ServicesPage() {
  return (
    <PageFrame kicker="On this page" items={servicesRail}>
      <Section id="overview">
        <Crumb items={[{ href: "/", label: "Home" }, { label: "Services" }]} />
        <h1 className="font-serif text-5xl leading-tight font-bold text-navy md:text-[3.4rem]">Our Services</h1>
        <p className="mt-5 max-w-3xl text-[19px] leading-8 text-slate">
          Technical services for stronger organisations and better programme outcomes. AWG Consulting supports
          organisations to generate evidence, improve programme delivery, strengthen people and systems, and
          develop initiatives that create measurable social value.
        </p>
      </Section>
      <Section id="practices" tone="mist">
        <Eyebrow>Our four practices</Eyebrow>
        <div className="grid gap-6 md:grid-cols-2">
          {services.map((service) => (
            <article key={service.slug} className="bg-white">
              <PhotoFrame src={service.image} alt={service.photo} className="min-h-52" />
              <div className="border border-t-0 border-line p-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center bg-mist text-navy">
                    <ServiceIcon name={service.icon} className="h-5 w-5" />
                  </span>
                  <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-gold">Service {service.number}</p>
                </div>
                <h2 className="mt-4 font-serif text-3xl text-navy">{service.title}</h2>
                <p className="mt-3 text-[16px] leading-7 text-slate">{service.overviewSummary}</p>
                <div className="mt-5">
                  <TextLink href={`/services/${service.slug}`}>Explore this service</TextLink>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section id="how-we-work">
        <Eyebrow>How we work</Eyebrow>
        <h2 className="max-w-xl font-serif text-4xl font-bold text-navy md:text-5xl">
          Four steps from brief to practical next steps
        </h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {howWeWork.map((step) => (
            <li key={step.number} className="border-t-2 border-navy pt-4">
              <p className="text-[13px] font-medium text-gold">{step.number}</p>
              <h3 className="mt-2 font-serif text-2xl text-navy">{step.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate">{step.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="get-in-touch" tone="ink">
        <h2 className="font-serif text-4xl font-bold md:text-5xl">Tell us what you need.</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-8 text-white/75">
          Share your requirements and we will recommend the right starting point.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact">Discuss Your Requirements</ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
