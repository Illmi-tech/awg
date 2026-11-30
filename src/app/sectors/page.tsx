import type { Metadata } from "next";
import { BookOpen, Briefcase, Globe, GraduationCap, Landmark, Shield, Users } from "lucide-react";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, PageHero, Section, TextLink } from "@/components/ui";
import { sectors, sectorsRail } from "@/lib/content";

const sectorIcons = [Globe, Landmark, Users, GraduationCap, Shield, Briefcase, BookOpen];

export const metadata: Metadata = { title: "Sectors We Serve" };

export default function SectorsPage() {
  return (
    <PageFrame kicker="On this page" items={sectorsRail}>
      <PageHero crumbs={[{ href: "/", label: "Home" }, { label: "Sectors" }]} title="Sectors We Serve">
        <p>
          Working across institutions and sectors. AWG Consulting works with organisations across the public,
          private and social-impact sectors, adapting services to different institutional contexts, programme
          objectives and operating environments.
        </p>
      </PageHero>
      <Section id="sectors" tone="mist">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {sectors.map((sector, index) => {
            const Icon = sectorIcons[index] ?? Globe;
            return (
              <article key={sector.title} className="border-t-2 border-gold bg-white p-6">
                <span className="flex h-12 w-12 items-center justify-center bg-sand text-navy">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h2 className="mt-5 font-serif text-2xl text-navy">{sector.title}</h2>
                <p className="mt-3 text-[16px] leading-7 text-slate">{sector.body}</p>
              </article>
            );
          })}
          <article className="flex flex-col justify-between border-t-2 border-gold bg-sand p-6">
            <div>
              <h2 className="font-serif text-3xl text-navy">Not sure where you fit?</h2>
              <p className="mt-3 text-[16px] leading-7 text-slate">
                Tell us about your institution and we will explain how we can help.
              </p>
            </div>
            <div className="mt-6">
              <TextLink href="/contact">Talk to Us</TextLink>
            </div>
          </article>
        </div>
      </Section>
      <Section id="get-in-touch" tone="navy">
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
