"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import type { NavItem } from "@/lib/content";
import { cn } from "@/lib/cn";

export function PageFrame({
  kicker,
  items,
  children,
}: {
  kicker: string;
  items: NavItem[];
  children: React.ReactNode;
}) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const nodes = items
      .map((item) => document.getElementById(item.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (nodes.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(visible.target.id);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.4, 0.7] },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [items]);

  return (
    <div className="min-[1100px]:grid min-[1100px]:grid-cols-[280px_minmax(0,1fr)]">
      <aside className="sticky top-24 z-30 hidden h-[calc(100vh-6rem)] flex-col self-start overflow-y-auto border-r border-line bg-white px-7 py-8 min-[1100px]:flex">
        <p className="text-[11px] font-medium uppercase tracking-[0.22em] text-slate">{kicker}</p>
        <Link
          href="/contact"
          className="mt-4 inline-flex h-11 items-center justify-center bg-gold px-4 text-center text-[14px] font-medium text-navy transition-colors hover:bg-gold-deep"
        >
          Discuss a Project
        </Link>
        <nav className="mt-8 flex flex-col" aria-label={kicker}>
          {items.map((item, index) => {
            const current = active === item.id;
            const number = String(index + 1).padStart(2, "0");
            return (
              <a
                key={item.id}
                href={item.href ?? `#${item.id}`}
                className={cn(
                  "relative flex items-center gap-3 border-l border-line py-2.5 pl-4 text-[14px] transition-colors",
                  current ? "font-semibold text-navy" : "text-slate hover:text-navy",
                )}
                aria-current={current ? "true" : undefined}
              >
                {current && (
                  <motion.span
                    layoutId="rail-marker"
                    className="absolute top-1 bottom-1 -left-px w-[3px] bg-gold"
                  />
                )}
                <span className={cn("w-6 shrink-0 text-[12px] tabular-nums", current ? "text-gold" : "text-slate")}>
                  {number}
                </span>
                <span className="min-w-0 flex-1">{item.label}</span>
                {current && <span className="shrink-0 text-gold">→</span>}
              </a>
            );
          })}
        </nav>
      </aside>
      <div className="min-w-0">
        <div className="sticky top-20 z-30 border-b border-line bg-white/95 backdrop-blur sm:top-24 min-[1100px]:hidden">
          <div className="flex gap-2 overflow-x-auto px-4 py-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {items.map((item) => (
              <a
                key={item.id}
                href={item.href ?? `#${item.id}`}
                className={cn(
                  "shrink-0 border px-3 py-1.5 text-[13px] whitespace-nowrap",
                  active === item.id ? "border-navy bg-navy text-white" : "border-line text-slate",
                )}
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
        {children}
      </div>
    </div>
  );
}
