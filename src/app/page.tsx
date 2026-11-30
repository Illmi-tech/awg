import Link from "next/link";
import { Globe, Search, Sprout, Target, Users } from "lucide-react";
import { PageFrame } from "@/components/section-nav";
import { Reveal } from "@/components/reveal";
import { ServiceIcon } from "@/components/service-icon";
import { ButtonLink, Eyebrow, PhotoFrame, Section, TextLink } from "@/components/ui";
import {
  articles,
  audiences,
  caseStudies,
  homeRail,
  people,
  scenes,
  services,
  whyAwg,
} from "@/lib/content";

export default function HomePage() {
  return (
    <PageFrame kicker="Explore AWG" items={homeRail}>
      <Section id="overview" tone="ink" className="relative overflow-hidden pt-16 md:pt-20">
        <div className="pointer-events-none absolute -top-24 right-[-6rem] h-72 w-72 rounded-full border border-white/10" />
        <div className="relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <Reveal>
            <Eyebrow>Research | Advisory | Technical services</Eyebrow>
            <h1 className="font-serif text-[2.6rem] leading-[1.08] font-bold text-white sm:text-6xl lg:text-[4.5rem] lg:leading-[1.08]">
              Evidence.
              <br />
              Strategy.
              <br />
              <span className="text-gold">Results.</span>
            </h1>
            <p className="mt-6 max-w-xl text-[19px] leading-[1.65] text-white/80">
              We help organisations make informed decisions, strengthen institutional capacity and deliver
              effective programmes through research, advisory and technical services.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ButtonLink href="/services" variant="ghost">
                Explore Our Services
              </ButtonLink>
              <ButtonLink href="/contact">Discuss a Project</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <PhotoFrame
              src={scenes.hero}
              alt="Nigerian professionals planning a programme together"
              caption="Programme planning session"
              className="min-h-[420px]"
            />
          </Reveal>
        </div>
      </Section>

      <Section id="who-we-are">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <Reveal>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
              Turning evidence into actionable solutions
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="space-y-5 text-[17px] leading-8 text-slate">
            <p>
              Organisations make better decisions when they have reliable evidence, effective systems and the
              capacity to turn plans into results.
            </p>
            <p>
              AWG Consulting provides research, data, advisory and project management services that help
              organisations understand their operating environments, address institutional challenges and improve
              programme performance.
            </p>
            <p>
              We combine technical expertise with practical experience and context-specific understanding to
              develop solutions that connect evidence, strategy and implementation.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section id="our-services" tone="mist">
        <div>
          <Eyebrow>Our services</Eyebrow>
          <h2 className="max-w-xl font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
            Our work is organised around four complementary service areas
          </h2>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {services.map((service, index) => (
            <Reveal key={service.slug} delay={index * 0.05} className="border-t-2 border-gold bg-white p-7">
              <div className="flex h-12 w-12 items-center justify-center bg-sand text-navy">
                <ServiceIcon name={service.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 font-serif text-[22px] leading-8 font-semibold text-navy">{service.title}</h3>
              <p className="mt-3 text-[16px] leading-7 text-slate">{service.homeSummary}</p>
              <div className="mt-5">
                <TextLink href={`/services/${service.slug}`}>Learn more</TextLink>
              </div>
            </Reveal>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/services" variant="navy">
            View all services
          </ButtonLink>
        </div>
      </Section>

      <Section id="why-awg" tone="navy">
        <Eyebrow>Why AWG</Eyebrow>
        <h2 className="max-w-2xl font-serif text-4xl leading-tight font-bold text-white md:text-5xl">
          Technical expertise grounded in practical context
        </h2>
        <div className="mt-12 grid gap-8 sm:grid-cols-2 xl:grid-cols-5">
          {whyAwg.map((item, index) => {
            const Icon = [Search, Globe, Users, Target, Sprout][index] ?? Search;
            return (
              <article key={item.title} className="min-w-0 border-t border-gold pt-6">
                <Icon className="h-6 w-6 text-gold" aria-hidden />
                <h3 className="mt-5 font-serif text-[22px] leading-7 font-semibold text-balance text-white">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-white/75">{item.body}</p>
              </article>
            );
          })}
        </div>
      </Section>

      <Section id="who-we-work-with">
        <Eyebrow>Who we work with</Eyebrow>
        <h2 className="max-w-2xl font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
          Organisations seeking stronger performance and measurable social value
        </h2>
        <p className="mt-5 max-w-3xl text-[17px] leading-8 text-slate">
          We work with organisations seeking to strengthen institutional performance, improve programme quality
          and deliver measurable social value.
        </p>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {audiences.map((audience) => (
            <li key={audience} className="min-w-0 border border-line p-5 font-serif text-[20px] leading-7 text-balance text-navy">
              {audience}
            </li>
          ))}
        </ul>
      </Section>

      <Section id="our-foundation" tone="sand">
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <PhotoFrame
            src={scenes.foundation}
            alt="A teacher working with pupils in a Nigerian classroom"
            caption="A learning session"
          />
          <div>
            <Eyebrow>Our institutional foundation</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">Experience informed by practice</h2>
            <div className="mt-6 space-y-4 text-[17px] leading-8 text-slate">
              <p>
                AWG Consulting is the consultancy and technical services arm of Illmi Children’s Foundation. It
                draws on the Foundation’s practical experience in education, gender and protection,
                entrepreneurship, community development, policy advocacy and humanitarian programming.
              </p>
              <p>
                This institutional foundation informs AWG’s approach to research, technical assistance,
                institutional strengthening, project management and capacity development.
              </p>
            </div>
            <div className="mt-8">
              <TextLink href="/about">Learn about AWG Consulting</TextLink>
            </div>
          </div>
        </div>
      </Section>

      <Section id="meet-the-faculty" tone="mist">
        <Eyebrow>Meet the faculty</Eyebrow>
        <h2 className="font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">The people behind the work</h2>
        <p className="mt-4 max-w-3xl text-[17px] leading-8 text-slate">
          Researchers, programme specialists, trainers and advisers who bring technical depth and practical
          experience to every assignment.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {people.slice(0, 4).map((person) => (
            <Link key={person.slug} href={`/about/faculty/${person.slug}`} className="group bg-white">
              <PhotoFrame
                src={person.image}
                alt="Faculty portrait"
                imageClassName="object-[center_18%]"
                className="min-h-72"
              />
              <div className="p-5">
                <h3 className="font-serif text-xl text-navy group-hover:underline">{person.name}</h3>
                <p className="mt-1 text-[14px] text-slate">{person.title}</p>
                <p className="mt-3 text-[14px] leading-6 text-slate">
                  Areas of expertise and selected relevant experience.
                </p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/about/faculty" variant="navy">
            Meet the faculty
          </ButtonLink>
        </div>
      </Section>

      <Section id="our-work">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <Eyebrow>Selected work</Eyebrow>
            <h2 className="font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
              Practical experience. Clear contributions.
            </h2>
            <p className="mt-4 max-w-2xl text-[17px] leading-8 text-slate">
              Up to three verified case studies or institutional assignments, each linking to a full page.
            </p>
          </div>
          <TextLink href="/work">View all work</TextLink>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {caseStudies.slice(0, 3).map((study) => (
            <Link key={study.slug} href={`/work/${study.slug}`} className="group bg-white">
              <PhotoFrame src={study.image} alt="Project photograph" className="min-h-48" />
              <div className="border border-t-0 border-line p-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">{study.label}</p>
                <h3 className="mt-3 font-serif text-2xl text-navy group-hover:underline">{study.title}</h3>
                <p className="mt-3 text-[15px] leading-7 text-slate">{study.summary}</p>
                <p className="mt-4 text-[14px] font-medium text-navy">Read the case study →</p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      <Section id="insights" tone="mist">
        <Eyebrow>Insights</Eyebrow>
        <h2 className="max-w-xl font-serif text-4xl leading-tight font-bold text-navy md:text-5xl">
          Ideas and evidence for better decisions
        </h2>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <Link key={article.slug} href={`/insights/${article.slug}`} className="group bg-white">
              <PhotoFrame src={article.image} alt={article.title} className="min-h-44" />
              <div className="p-5">
                <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">{article.category}</p>
                <h3 className="mt-3 font-serif text-[22px] leading-7 text-navy group-hover:underline">
                  {article.title}
                </h3>
                <p className="mt-3 text-[15px] leading-7 text-slate">{article.summary}</p>
                <p className="mt-4 text-[13px] text-slate">{article.author}</p>
                <p className="mt-4 text-[14px] font-medium text-navy">Read more →</p>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <ButtonLink href="/insights" variant="navy">
            Explore our insights
          </ButtonLink>
        </div>
      </Section>

      <Section id="get-in-touch" tone="navy">
        <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_auto]">
          <div>
            <h2 className="max-w-xl font-serif text-4xl leading-tight font-bold text-white md:text-6xl">Let’s discuss the work ahead.</h2>
            <p className="mt-5 max-w-2xl text-[17px] leading-8 text-white/75">
              Whether you are planning a research assignment, strengthening a programme or investing in
              organisational capacity, AWG Consulting welcomes conversations about how we can support your
              objectives.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <ButtonLink href="/contact">Discuss a Project</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">
              Contact Us
            </ButtonLink>
          </div>
        </div>
      </Section>
    </PageFrame>
  );
}
