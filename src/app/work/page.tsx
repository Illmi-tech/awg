import type { Metadata } from "next";
import { PageFrame } from "@/components/section-nav";
import { WorkBrowser } from "@/components/work-browser";
import { ButtonLink, Crumb, Eyebrow, Section } from "@/components/ui";
import { caseFormat, workRail } from "@/lib/content";

export const metadata: Metadata = { title: "Our Work" };

export default function WorkPage() {
  return (
    <PageFrame kicker="On this page" items={workRail}>
      <Section id="overview">
        <Crumb items={[{ href: "/", label: "Home" }, { label: "Our Work" }]} />
        <h1 className="font-serif text-5xl leading-tight font-bold text-navy md:text-[3.4rem]">Our Work</h1>
        <p className="mt-4 font-serif text-2xl text-navy">Practical experience. Clear contributions. Documented results.</p>
        <p className="mt-5 max-w-3xl text-[18px] leading-8 text-slate">
          The work we present shows the challenge an organisation faced, the approach taken, AWG’s specific
          contribution and the outcomes achieved.
        </p>
      </Section>
      <Section id="studies" tone="mist">
        <WorkBrowser />
      </Section>
      <Section id="attribution">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Attribution</Eyebrow>
            <h2 className="font-serif text-4xl font-bold text-navy">Clear about who did what</h2>
            <p className="mt-4 text-[17px] leading-8 text-slate">
              Work delivered by Illmi Children’s Foundation before AWG’s establishment, or outside an AWG
              contract, is labelled as institutional experience of our foundation.
            </p>
          </div>
          <div className="border border-line p-6">
            <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-gold">Label used on cards</p>
            <p className="mt-3 font-serif text-2xl text-navy">Illmi Children’s Foundation institutional experience</p>
            <p className="mt-3 text-[15px] leading-7 text-slate">
              Used for work delivered by the Foundation. AWG assignments carry the AWG Consulting label and name
              the client where permission is granted.
            </p>
          </div>
        </div>
      </Section>
      <Section id="format" tone="mist">
        <Eyebrow>How we present our work</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">Every case study follows the same clear format</h2>
        <ol className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseFormat.map((item) => (
            <li key={item.number} className="bg-white p-5">
              <p className="text-[13px] text-gold">{item.number}</p>
              <h3 className="mt-2 font-serif text-2xl text-navy">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate">{item.body}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section id="get-in-touch" tone="ink">
        <h2 className="font-serif text-4xl font-bold md:text-5xl">Have a similar challenge?</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-8 text-white/75">
          We would be glad to discuss how our experience applies to your assignment.
        </p>
        <div className="mt-8">
          <ButtonLink href="/contact">Discuss a Similar Assignment</ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
