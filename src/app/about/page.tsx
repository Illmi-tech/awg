import type { Metadata } from "next";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, Crumb, Eyebrow, PhotoFrame, Section, TextLink } from "@/components/ui";
import { aboutRail, approach, people, scenes } from "@/lib/content";

export const metadata: Metadata = { title: "About Us" };

export default function AboutPage() {
  return (
    <PageFrame kicker="On this page" items={aboutRail}>
      <Section id="who-we-are" className="pb-8">
        <Crumb items={[{ href: "/", label: "Home" }, { label: "About Us" }]} />
        <h1 className="max-w-4xl font-serif text-5xl leading-tight font-bold text-navy md:text-[3.4rem]">About Us</h1>
        <p className="mt-5 max-w-3xl text-[19px] leading-8 text-slate">
          An authoritative research, advisory and technical services consultancy with deep roots in practical
          programme delivery.
        </p>
      </Section>
      <Section id="who-we-are-body" className="pt-0">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
              Evidence, institutions and programmes that work
            </h2>
            <div className="mt-6 space-y-4 text-[17px] leading-8 text-slate">
              <p>
                AWG Consulting is a research, advisory and technical services consultancy established to help
                organisations make evidence-informed decisions, strengthen institutional systems and deliver
                effective programmes.
              </p>
              <p>
                Our work spans data, research and evidence generation; project management and programme advisory;
                human capital development; and corporate social responsibility advisory.
              </p>
              <p>
                We work with non-governmental organisations, development partners, government institutions,
                foundations and private-sector organisations, providing technical support shaped by each client’s
                objectives and operating context.
              </p>
            </div>
          </div>
          <PhotoFrame
            src={scenes.team}
            alt="The consulting team in a working session"
            caption="A working session"
            className="min-h-[420px]"
          />
        </div>
      </Section>
      <Section id="mission" tone="mist">
        <div className="grid gap-10 md:grid-cols-2">
          <article>
            <Eyebrow>Our mission</Eyebrow>
            <p className="font-serif text-3xl leading-snug text-navy md:text-4xl">
              To provide high-quality research, advisory and technical services that strengthen organisational
              capacity, improve programme effectiveness and contribute to sustainable social impact.
            </p>
          </article>
          <article>
            <Eyebrow>Our vision</Eyebrow>
            <p className="font-serif text-3xl leading-snug text-navy md:text-4xl">
              To be a trusted research and advisory partner helping organisations make informed decisions,
              strengthen institutional performance and achieve sustainable outcomes.
            </p>
          </article>
        </div>
      </Section>
      <Section id="approach">
        <Eyebrow>Our approach</Eyebrow>
        <h2 className="max-w-xl font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
          Understand first. Then work collaboratively.
        </h2>
        <p className="mt-5 max-w-3xl text-[17px] leading-8 text-slate">
          We begin by understanding the client’s objectives, challenges, institutional context and intended
          results. We then work collaboratively to identify the right approach, apply appropriate methods and
          support practical implementation.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {approach.map((item) => (
            <article key={item.title} className="border-t-2 border-gold pt-4">
              <h3 className="font-serif text-2xl text-navy">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-7 text-slate">{item.body}</p>
            </article>
          ))}
        </div>
      </Section>
      <Section id="foundation" tone="mist">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Our institutional foundation</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
              Built on the Foundation’s experience
            </h2>
            <div className="mt-5 space-y-4 text-[17px] leading-8 text-slate">
              <p>
                AWG Consulting operates as the consultancy and technical services arm of Illmi Children’s
                Foundation. The consultancy builds on the Foundation’s experience in education, gender and
                protection, entrepreneurship, community development, policy advocacy, research and humanitarian
                programming.
              </p>
              <p>
                Through AWG Consulting, this experience informs a wider range of research, technical assistance,
                institutional strengthening, project management, capacity-development and advisory services for
                organisations and businesses.
              </p>
            </div>
          </div>
          <PhotoFrame
            src={scenes.foundation}
            alt="A teacher working with pupils in a Nigerian classroom"
            caption="A learning session"
          />
        </div>
      </Section>
      <Section id="faculty">
        <Eyebrow>Meet the faculty</Eyebrow>
        <h2 className="font-serif text-4xl font-bold text-navy">Leadership and technical expertise</h2>
        <p className="mt-3 text-[15px] text-slate">Confirmed profiles only, with consent for photographs and biographies.</p>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {people.slice(0, 3).map((person) => (
            <article key={person.slug} className="border border-line p-5">
              <h3 className="font-serif text-2xl text-navy">{person.name}</h3>
              <p className="mt-1 text-[14px] text-slate">{person.title}</p>
              <p className="mt-3 text-[15px] leading-7 text-slate">{person.summary}</p>
              <div className="mt-4">
                <TextLink href={`/about/faculty/${person.slug}`}>View profile</TextLink>
              </div>
            </article>
          ))}
        </div>
      </Section>
      <Section id="get-in-touch" tone="ink">
        <h2 className="font-serif text-4xl font-bold md:text-5xl">Meet the faculty, or talk to us directly.</h2>
        <p className="mt-4 max-w-xl text-[17px] leading-8 text-white/75">
          We are happy to introduce the people who would work on your assignment.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <ButtonLink href="/about/faculty">Meet the Faculty</ButtonLink>
          <ButtonLink href="/contact" variant="light">
            Contact AWG
          </ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
