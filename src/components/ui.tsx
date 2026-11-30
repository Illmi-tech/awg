import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function Eyebrow({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <p className={cn("mb-4 text-[12px] font-medium uppercase tracking-[0.22em]", light ? "text-gold" : "text-gold")}>
      {children}
    </p>
  );
}

export function Section({
  id,
  children,
  tone = "paper",
  className,
}: {
  id?: string;
  children: React.ReactNode;
  tone?: "paper" | "mist" | "sand" | "navy" | "ink";
  className?: string;
}) {
  return (
    <section
      id={id}
      className={cn(
        "scroll-mt-40 px-5 py-16 sm:px-8 sm:py-20 min-[1100px]:scroll-mt-28 md:py-24",
        tone === "mist" && "bg-mist",
        tone === "sand" && "bg-sand",
        tone === "navy" && "bg-navy text-white",
        tone === "ink" && "bg-ink text-white",
        className,
      )}
    >
      <div className="mx-auto w-full max-w-[1000px]">{children}</div>
    </section>
  );
}

const buttonStyles = {
  gold: "bg-gold text-navy hover:bg-gold-deep",
  navy: "bg-navy text-white hover:bg-ink",
  outline: "border border-navy/15 bg-white text-navy hover:border-navy",
  light: "bg-white text-navy hover:bg-mist",
  ghost: "border border-white/40 bg-transparent text-white hover:border-white",
};

export function ButtonLink({
  href,
  children,
  variant = "gold",
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: keyof typeof buttonStyles;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex h-12 items-center justify-center gap-2 px-5 text-[15px] font-medium transition-colors",
        buttonStyles[variant],
        className,
      )}
    >
      {children}
    </Link>
  );
}

export function TextLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Link href={href} className="group inline-flex items-center gap-2 text-[15px] font-medium text-navy">
      {children}
      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
    </Link>
  );
}

export function PhotoFrame({
  caption,
  src,
  alt,
  className,
  imageClassName,
}: {
  caption?: string;
  src?: string;
  alt?: string;
  className?: string;
  imageClassName?: string;
}) {
  return (
    <figure className={cn("relative min-h-72 overflow-hidden bg-navy", className)}>
      {src ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={src}
          alt={alt ?? caption ?? ""}
          className={cn("absolute inset-0 h-full w-full object-cover", imageClassName)}
        />
      ) : (
        <>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(184,134,43,0.35),transparent_42%),linear-gradient(160deg,#1c3a68_0%,#0b1a33_70%)]" />
          <div className="absolute inset-6 border border-white/15" />
        </>
      )}
      {caption ? (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-ink/85 via-ink/45 to-transparent px-4 pt-10 pb-3 text-[13px] leading-5 text-white">
          {caption}
        </figcaption>
      ) : null}
    </figure>
  );
}

export function PendingNote({ children }: { children: React.ReactNode }) {
  return (
    <p className="mt-4 border-l-2 border-gold pl-3 text-[13px] leading-5 text-slate">{children}</p>
  );
}

export function Crumb({
  items,
  light = false,
}: {
  items: { href?: string; label: string }[];
  light?: boolean;
}) {
  return (
    <nav aria-label="Breadcrumb" className={cn("mb-6 text-[13px]", light ? "text-white/70" : "text-slate")}>
      <ol className="flex flex-wrap items-center gap-2">
        {items.map((item, index) => (
          <li key={item.label} className="flex items-center gap-2">
            {index > 0 && <span aria-hidden="true">/</span>}
            {item.href ? (
              <Link href={item.href} className={light ? "hover:text-white" : "hover:text-navy"}>
                {item.label}
              </Link>
            ) : (
              <span className={light ? "text-white" : "text-charcoal"}>{item.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function PageHero({
  id = "overview",
  crumbs,
  title,
  children,
}: {
  id?: string;
  crumbs: { href?: string; label: string }[];
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <Section id={id} tone="ink" className="relative overflow-hidden">
      <div className="pointer-events-none absolute -top-28 right-[-8rem] h-80 w-80 rounded-full border border-white/10" />
      <div className="pointer-events-none absolute right-16 -bottom-36 h-64 w-64 rounded-full border border-white/10" />
      <div className="relative">
        <Crumb items={crumbs} light />
        <h1 className="max-w-4xl font-serif text-5xl leading-tight font-bold text-white md:text-[3.4rem]">{title}</h1>
        {children ? <div className="mt-5 max-w-3xl space-y-4 text-[19px] leading-8 text-white/75">{children}</div> : null}
      </div>
    </Section>
  );
}
