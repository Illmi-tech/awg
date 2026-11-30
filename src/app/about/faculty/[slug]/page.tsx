import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, Crumb, Eyebrow, PendingNote, PhotoFrame, Section } from "@/components/ui";
import { getPerson, people } from "@/lib/content";

export function generateStaticParams() {
  return people.map((person) => ({ slug: person.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const person = getPerson(slug);
  return { title: person ? `${person.name} · Faculty` : "Faculty" };
}

export default async function ProfilePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const person = getPerson(slug);
  if (!person) notFound();

  return (
    <PageFrame
      kicker="On this page"
      items={[
        { id: "profile", label: "Profile" },
        { id: "experience", label: "Experience" },
        { id: "get-in-touch", label: "Get in touch" },
      ]}
    >
      <Section id="profile">
        <Crumb
          items={[
            { href: "/", label: "Home" },
            { href: "/about", label: "About Us" },
            { href: "/about/faculty", label: "Meet the Faculty" },
            { label: person.name },
          ]}
        />
        <div className="grid gap-8 lg:grid-cols-[280px_1fr]">
          <PhotoFrame src={person.image} alt="Faculty portrait" imageClassName="object-[center_18%]" className="min-h-80" />
          <div>
            <h1 className="font-serif text-5xl font-bold text-navy">{person.name}</h1>
            <p className="mt-3 text-[13px] font-medium uppercase tracking-[0.16em] text-gold">{person.title}</p>
            <p className="mt-5 max-w-2xl text-[17px] leading-8 text-slate">{person.summary}</p>
            <PendingNote>
              This profile is a placeholder. The name, title and biography will be published once they are
              confirmed.
            </PendingNote>
          </div>
        </div>
      </Section>
      <Section id="experience" tone="mist">
        <div className="grid gap-8 md:grid-cols-3">
          <article>
            <Eyebrow>Professional qualifications</Eyebrow>
            <p className="text-[16px] leading-7 text-slate">{person.qualifications}</p>
          </article>
          <article>
            <Eyebrow>Areas of expertise</Eyebrow>
            <p className="text-[16px] leading-7 text-slate">{person.expertise}</p>
          </article>
          <article>
            <Eyebrow>Selected relevant experience</Eyebrow>
            <p className="text-[16px] leading-7 text-slate">{person.experience}</p>
          </article>
        </div>
      </Section>
      <Section id="get-in-touch" tone="navy">
        <h2 className="font-serif text-4xl font-bold">Talk to the right expert.</h2>
        <div className="mt-6">
          <ButtonLink href="/contact">Discuss a Project</ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
