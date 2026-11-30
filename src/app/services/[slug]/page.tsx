import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Check } from "lucide-react";
import { PageFrame } from "@/components/section-nav";
import { ServiceIcon } from "@/components/service-icon";
import { ButtonLink, Eyebrow, PageHero, PhotoFrame, Section, TextLink } from "@/components/ui";
import { getService, serviceRail, services } from "@/lib/content";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  return { title: service?.title ?? "Service" };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const related = services.filter((item) => item.slug !== service.slug);

  return (
    <PageFrame kicker="On this page" items={serviceRail}>
      <PageHero
        crumbs={[
          { href: "/", label: "Home" },
          { href: "/services", label: "Services" },
          { label: service.title },
        ]}
        title={service.title}
      >
        <p className="font-serif text-2xl text-white">{service.headline}</p>
        <p>{service.lede}</p>
      </PageHero>
      <Section id="what-we-do">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="max-w-3xl font-serif text-4xl font-bold text-navy">Our {service.title} services</h2>
        <ul className="mt-8 grid gap-x-10 gap-y-4 md:grid-cols-2">
          {service.whatWeDo.map((item) => (
            <li key={item} className="flex gap-3 text-[15px] leading-6 text-charcoal">
              <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </Section>
      <Section id="emphasis" tone="mist">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <PhotoFrame src={service.image} alt={service.photo} caption={service.photo} />
          <div>
            <Eyebrow>Our emphasis</Eyebrow>
            <h2 className="font-serif text-4xl font-bold text-navy">{service.emphasisTitle}</h2>
            <p className="mt-4 text-[17px] leading-8 text-slate">{service.emphasisBody}</p>
          </div>
        </div>
        <div id="outputs" className="mt-16 grid scroll-mt-40 items-start gap-8 lg:grid-cols-2 min-[1100px]:scroll-mt-28">
          <div>
            <Eyebrow>Potential outputs</Eyebrow>
            <h2 className="font-serif text-4xl font-bold text-navy">What you can expect</h2>
          </div>
          <p className="border-t-2 border-gold pt-4 text-[17px] leading-8 text-slate">{service.outputs}</p>
        </div>
      </Section>
      <Section id="related" tone="sand">
        <Eyebrow>Related services</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">Explore our other practices</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {related.map((item) => (
            <article key={item.slug} className="border-t-2 border-gold bg-white p-6">
              <span className="flex h-12 w-12 items-center justify-center bg-sand text-navy">
                <ServiceIcon name={item.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 font-serif text-2xl text-navy">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate">{item.homeSummary}</p>
              <div className="mt-4">
                <TextLink href={`/services/${item.slug}`}>Learn more</TextLink>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section id="get-in-touch" tone="navy">
        <h2 className="max-w-2xl font-serif text-4xl font-bold md:text-5xl">{service.cta}</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-8 text-white/75">
          Tell us about your requirements and we will respond with a practical way forward.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href={`/contact?service=${encodeURIComponent(service.title)}`}>Discuss a Project</ButtonLink>
          <ButtonLink href="/contact" variant="light">
            Contact Us
          </ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
