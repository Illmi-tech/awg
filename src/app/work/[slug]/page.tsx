import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, Crumb, Eyebrow, PendingNote, PhotoFrame, Section, TextLink } from "@/components/ui";
import { caseRail, caseStudies, getCaseStudy, getService } from "@/lib/content";

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  return { title: study?.title ?? "Case study" };
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();
  const related = getService(study.related);

  const facts = [
    ["Sector", study.sector],
    ["Location", study.location],
    ["Client", study.client],
    ["Service area", study.serviceArea],
    ["Period", study.period],
  ];

  return (
    <PageFrame kicker="On this page" items={caseRail}>
      <Section id="glance" tone="ink">
        <Crumb
          light
          items={[
            { href: "/", label: "Home" },
            { href: "/work", label: "Our Work" },
            { label: "Case study" },
          ]}
        />
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-gold">{study.label}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-5xl leading-tight font-bold text-white">{study.title}</h1>
        <p className="mt-4 max-w-2xl text-[18px] leading-8 text-white/75">{study.summary}</p>
        <PendingNote>This case study will be published only after the work is documented, verified and approved.</PendingNote>
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_280px]">
          <PhotoFrame src={study.image} alt="Project photograph" className="min-h-72" />
          <dl className="grid content-start gap-4">
            <div>
              <dt className="text-[12px] font-medium uppercase tracking-[0.16em] text-gold">At a glance</dt>
            </div>
            {facts.map(([label, value]) => (
              <div key={label} className="border-t border-white/15 pt-3">
                <dt className="text-[12px] uppercase tracking-[0.14em] text-white/60">{label}</dt>
                <dd className="mt-1 text-[16px] text-white">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </Section>
      <Section id="story">
        {[
          ["The challenge", study.challenge],
          ["Our approach", study.approach],
          ["Our contribution", study.contribution],
          ["Results and learning", study.results],
        ].map(([title, body]) => (
          <article key={title} className="grid gap-4 border-t border-line py-8 lg:grid-cols-2 lg:gap-10">
            <h2 className="font-serif text-3xl text-navy">{title}</h2>
            <p className="text-[17px] leading-8 text-slate">{body}</p>
          </article>
        ))}
      </Section>
      {related && (
        <Section id="related">
          <Eyebrow>Related expertise</Eyebrow>
          <h2 className="font-serif text-4xl font-bold text-navy">Explore the related service</h2>
          <article className="mt-6 max-w-xl border border-line p-6">
            <h3 className="font-serif text-2xl text-navy">{related.title}</h3>
            <p className="mt-3 text-[15px] leading-7 text-slate">{related.homeSummary}</p>
            <div className="mt-4">
              <TextLink href={`/services/${related.slug}`}>Learn more</TextLink>
            </div>
          </article>
        </Section>
      )}
      <Section id="get-in-touch" tone="navy">
        <h2 className="font-serif text-4xl font-bold">Discuss a similar assignment.</h2>
        <p className="mt-3 text-[17px] text-white/75">Tell us about your requirements.</p>
        <div className="mt-6">
          <ButtonLink href="/contact">Discuss a Similar Assignment</ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
