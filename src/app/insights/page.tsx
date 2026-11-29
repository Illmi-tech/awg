import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/section-nav";
import { InsightsBrowser } from "@/components/insights-browser";
import { ButtonLink, Crumb, Eyebrow, PhotoFrame, Section } from "@/components/ui";
import { articles, insightsRail } from "@/lib/content";

export const metadata: Metadata = { title: "Insights & Publications" };

export default function InsightsPage() {
  const featured = articles[0];

  return (
    <PageFrame kicker="On this page" items={insightsRail}>
      <Section id="overview">
        <Crumb items={[{ href: "/", label: "Home" }, { label: "Insights" }]} />
        <h1 className="font-serif text-5xl leading-tight font-bold text-navy md:text-[3.4rem]">
          Insights & Publications
        </h1>
        <p className="mt-5 max-w-3xl text-[19px] leading-8 text-slate">
          Ideas and evidence for better decisions. Explore research, practical perspectives and technical
          resources on organisational effectiveness, programme delivery, data and evidence, capacity development
          and social impact.
        </p>
      </Section>
      <Section id="featured" tone="mist">
        <Link href={`/insights/${featured.slug}`} className="grid items-center gap-8 bg-white lg:grid-cols-2">
          <PhotoFrame src={featured.image} alt={featured.title} className="min-h-72" />
          <div className="p-6 lg:p-8">
            <Eyebrow>Featured · {featured.category}</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight text-navy">{featured.title}</h2>
            <p className="mt-4 text-[16px] leading-7 text-slate">{featured.summary}</p>
            <p className="mt-3 text-[14px] text-slate">{featured.author}</p>
            <p className="mt-5 text-[15px] font-medium text-navy">Read the article →</p>
          </div>
        </Link>
      </Section>
      <Section id="latest">
        <Eyebrow>Browse by category</Eyebrow>
        <InsightsBrowser />
      </Section>
      <Section id="get-in-touch" tone="ink">
        <h2 className="font-serif text-4xl font-bold md:text-5xl">Working on something similar?</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-8 text-white/75">
          We welcome conversations about research, evidence and programme delivery.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact">Discuss a Project</ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
