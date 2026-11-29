import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, Crumb, Eyebrow, PhotoFrame, Section, TextLink } from "@/components/ui";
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
      <Section id="overview">
        <Crumb
          items={[
            { href: "/", label: "Home" },
            { href: "/services", label: "Services" },
            { label: service.title },
          ]}
        />
        <h1 className="max-w-4xl font-serif text-5xl leading-tight font-bold text-navy md:text-[3.25rem]">
          {service.title}
        </h1>
        <p className="mt-4 font-serif text-2xl text-navy">{service.headline}</p>
        <p className="mt-5 max-w-3xl text-[18px] leading-8 text-slate">{service.lede}</p>
      </Section>
      <Section id="what-we-do" tone="mist">
        <Eyebrow>What we do</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">Our {service.title} services</h2>
        <ul className="mt-8 grid gap-3 md:grid-cols-2">
          {service.whatWeDo.map((item) => (
            <li key={item} className="border border-line bg-white px-4 py-3 text-[15px] leading-6 text-charcoal">
              {item}
            </li>
          ))}
        </ul>
      </Section>
      <Section id="emphasis">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Our emphasis</Eyebrow>
            <h2 className="font-serif text-4xl font-bold text-navy">{service.emphasisTitle}</h2>
            <p className="mt-4 text-[17px] leading-8 text-slate">{service.emphasisBody}</p>
          </div>
          <PhotoFrame src={service.image} alt={service.photo} caption={service.photo} />
        </div>
      </Section>
      <Section id="outputs" tone="mist">
        <Eyebrow>Potential outputs</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">What you can expect</h2>
        <p className="mt-4 max-w-2xl text-[17px] leading-8 text-slate">{service.outputs}</p>
      </Section>
      <Section id="related">
        <Eyebrow>Related services</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">Explore our other practices</h2>
        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {related.map((item) => (
            <article key={item.slug} className="border border-line p-5">
              <h3 className="font-serif text-2xl text-navy">{item.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate">{item.homeSummary}</p>
              <div className="mt-4">
                <TextLink href={`/services/${item.slug}`}>Learn more</TextLink>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section id="get-in-touch" tone="ink">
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
