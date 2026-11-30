import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageFrame } from "@/components/section-nav";
import { ButtonLink, Crumb, PendingNote, PhotoFrame, Section } from "@/components/ui";
import { articles, getArticle } from "@/lib/content";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticle(slug);
  return { title: article?.title ?? "Insight" };
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = getArticle(slug);
  if (!article) notFound();

  return (
    <PageFrame
      kicker="On this page"
      items={[
        { id: "article", label: "Article" },
        { id: "get-in-touch", label: "Get in touch" },
      ]}
    >
      <Section id="article">
        <Crumb
          items={[
            { href: "/", label: "Home" },
            { href: "/insights", label: "Insights" },
            { label: article.category },
          ]}
        />
        <p className="text-[12px] font-medium uppercase tracking-[0.16em] text-gold">{article.category}</p>
        <h1 className="mt-3 max-w-4xl font-serif text-5xl leading-tight font-bold text-navy">{article.title}</h1>
        <p className="mt-4 text-[14px] text-slate">{article.author}</p>
        <PhotoFrame src={article.image} alt={article.title} className="mt-8 min-h-72" />
        <p className="mt-6 max-w-3xl text-[18px] leading-8 text-slate">{article.summary}</p>
        <PendingNote>
          The full text of this piece has not been published yet. Titles in the design are held here so the
          library has a home; nothing is presented as a finished report, brief or finding.
        </PendingNote>
      </Section>
      <Section id="get-in-touch" tone="navy">
        <h2 className="font-serif text-4xl font-bold">Working on something similar?</h2>
        <div className="mt-6">
          <ButtonLink href="/contact">Discuss a Project</ButtonLink>
        </div>
      </Section>
    </PageFrame>
  );
}
