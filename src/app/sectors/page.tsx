import type { Metadata } from "next";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, Crumb, Eyebrow, Section } from "@/components/ui";
import { sectors, sectorsRail } from "@/lib/content";

export const metadata: Metadata = { title: "Sectors We Serve" };

export default function SectorsPage() {
  return (
    <PageFrame kicker="On this page" items={sectorsRail}>
      <Section id="overview">
        <Crumb items={[{ href: "/", label: "Home" }, { label: "Sectors" }]} />
        <h1 className="font-serif text-5xl leading-tight font-bold text-navy md:text-[3.4rem]">Sectors We Serve</h1>
        <p className="mt-5 max-w-3xl text-[19px] leading-8 text-slate">
          Working across institutions and sectors. AWG Consulting works with organisations across the public,
          private and social-impact sectors, adapting services to different institutional contexts, programme
          objectives and operating environments.
        </p>
      </Section>
      <Section id="sectors" tone="mist">
        <div className="grid gap-5 md:grid-cols-2">
          {sectors.map((sector) => (
            <article key={sector.title} className="border border-line bg-white p-6">
              <h2 className="font-serif text-2xl text-navy">{sector.title}</h2>
              <p className="mt-3 text-[16px] leading-7 text-slate">{sector.body}</p>
            </article>
          ))}
          <article className="flex flex-col justify-between bg-navy p-6 text-white">
            <div>
              <Eyebrow>Not sure where you fit?</Eyebrow>
              <p className="font-serif text-3xl">Tell us about your institution and we will explain how we can help.</p>
            </div>
            <div className="mt-6">
              <ButtonLink href="/contact" variant="gold">
                Talk to Us
              </ButtonLink>
            </div>
          </article>
        </div>
      </Section>
      <Section id="get-in-touch" tone="ink">
        <h2 className="font-serif text-4xl font-bold md:text-5xl">Talk to us about your sector.</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-8 text-white/75">
          Describe your institutional setting and what you are trying to achieve.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact">Talk to Us About Your Sector</ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
