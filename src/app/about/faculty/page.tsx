import type { Metadata } from "next";
import Link from "next/link";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, Crumb, Eyebrow, PhotoFrame, Section } from "@/components/ui";
import { facultyRail, people, practiceLeads } from "@/lib/content";

export const metadata: Metadata = { title: "Meet the Faculty" };

export default function FacultyPage() {
  const lead = people.find((person) => person.group === "leadership");
  const experts = people.filter((person) => person.group === "expert");

  return (
    <PageFrame kicker="On this page" items={facultyRail}>
      <Section id="overview">
        <Crumb
          items={[
            { href: "/", label: "Home" },
            { href: "/about", label: "About Us" },
            { label: "Meet the Faculty" },
          ]}
        />
        <h1 className="max-w-4xl font-serif text-5xl leading-tight font-bold text-navy md:text-[3.4rem]">
          Meet the Faculty
        </h1>
        <p className="mt-5 max-w-3xl text-[19px] leading-8 text-slate">
          The leaders and technical experts who bring research, programme, capacity-development and CSR expertise
          to every AWG assignment.
        </p>
        <p className="mt-3 max-w-3xl text-[16px] leading-7 text-slate">
          Each profile shows professional qualifications, areas of expertise and selected relevant experience.
        </p>
      </Section>
      {lead && (
        <Section id="leadership" tone="mist">
          <Eyebrow>Leadership</Eyebrow>
          <div className="grid items-center gap-8 lg:grid-cols-[280px_1fr]">
            <PhotoFrame src={lead.image} alt="Faculty portrait" imageClassName="object-[center_18%]" className="min-h-80" />
            <div>
              <h2 className="font-serif text-4xl text-navy">{lead.name}</h2>
              <p className="mt-2 text-[13px] font-medium uppercase tracking-[0.16em] text-gold">Executive lead</p>
              <p className="mt-4 max-w-2xl text-[17px] leading-8 text-slate">{lead.summary}</p>
              <p className="mt-4 text-[15px] text-slate">Qualifications. {lead.qualifications}</p>
              <p className="mt-1 text-[15px] text-slate">Expertise. {lead.expertise}</p>
              <Link href={`/about/faculty/${lead.slug}`} className="mt-5 inline-flex text-[15px] font-medium text-navy">
                Contact and full profile →
              </Link>
            </div>
          </div>
        </Section>
      )}
      <Section id="experts">
        <Eyebrow>Technical experts</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">Specialists across our four practices</h2>
        <p className="mt-3 text-[15px] text-slate">Publish only confirmed profiles and obtain consent for photographs and biographies.</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {experts.map((person) => (
            <Link key={person.slug} href={`/about/faculty/${person.slug}`} className="border border-line p-5 hover:border-navy">
              <PhotoFrame src={person.image} alt="Faculty portrait" imageClassName="object-[center_18%]" className="mb-4 min-h-56" />
              <h3 className="font-serif text-xl text-navy">{person.name}</h3>
              <p className="mt-1 text-[14px] text-slate">{person.title}</p>
              <p className="mt-3 text-[14px] leading-6 text-slate">{person.summary}</p>
            </Link>
          ))}
        </div>
      </Section>
      <Section id="practice" tone="mist">
        <Eyebrow>Expertise by practice</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">Who to speak with</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          {practiceLeads.map((practice) => (
            <Link key={practice.href} href={practice.href} className="border border-line bg-white p-6 hover:border-navy">
              <h3 className="font-serif text-2xl text-navy">{practice.title}</h3>
              <p className="mt-3 text-[15px] text-slate">Practice lead: {practice.lead}</p>
            </Link>
          ))}
        </div>
      </Section>
      <Section id="profile">
        <Eyebrow>Profile view</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">What a full profile shows</h2>
        <p className="mt-4 max-w-2xl text-[16px] leading-7 text-slate">
          A published profile carries the person’s name, practice, qualifications, expertise and selected
          experience, with a portrait used only with written consent.
        </p>
        {lead && (
          <div className="mt-6">
            <ButtonLink href={`/about/faculty/${lead.slug}`} variant="navy">
              Open a profile
            </ButtonLink>
          </div>
        )}
      </Section>
      <Section id="get-in-touch" tone="ink">
        <h2 className="font-serif text-4xl font-bold md:text-5xl">Talk to the right expert.</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-8 text-white/75">
          Tell us about your assignment and we will connect you with the people best placed to help.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/contact">Discuss a Project</ButtonLink>
          <ButtonLink href="/contact" variant="light">
            Contact AWG
          </ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
