import type { Metadata } from "next";
import { PageFrame } from "@/components/section-nav";
import { ServiceIcon } from "@/components/service-icon";
import { ButtonLink, Eyebrow, PageHero, PhotoFrame, Section, TextLink } from "@/components/ui";
import { howWeWork, services, servicesRail } from "@/lib/content";

export const metadata: Metadata = { title: "Our Services" };

export default function ServicesPage() {
  return (
    <PageFrame kicker="On this page" items={servicesRail}>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Services" }]} title="Our Services">
        <p>
          Technical services for stronger organisations and better programme outcomes. AWG Consulting supports
          organisations to generate evidence, improve programme delivery, strengthen people and systems, and
          develop initiatives that create measurable social value.
        </p>
      </PageHero>
      <Section id="practices">
        <div className="space-y-16">
          {services.map((service, index) => (
            <article key={service.slug} className="grid items-center gap-10 lg:grid-cols-2">
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <span className="flex h-12 w-12 items-center justify-center bg-sand text-navy">
                  <ServiceIcon name={service.icon} className="h-5 w-5" />
                </span>
                <p className="mt-5 text-[12px] font-medium uppercase tracking-[0.16em] text-gold">
                  Service {service.number}
                </p>
                <h2 className="mt-2 font-serif text-4xl text-navy">{service.title}</h2>
                <p className="mt-3 max-w-md text-[16px] leading-7 text-slate">{service.overviewSummary}</p>
                <div className="mt-5">
                  <TextLink href={`/services/${service.slug}`}>Explore this service</TextLink>
                </div>
              </div>
              <PhotoFrame
                src={service.image}
                alt={service.photo}
                caption={service.photo}
                className={index % 2 === 1 ? "min-h-72 lg:order-1" : "min-h-72"}
              />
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
      <Section id="get-in-touch" tone="navy">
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
