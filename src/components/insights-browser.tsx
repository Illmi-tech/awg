"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { PhotoFrame } from "@/components/ui";
import { articles, insightCategories } from "@/lib/content";
import { cn } from "@/lib/cn";

export function InsightsBrowser() {
  const [category, setCategory] = useState("All");
  const visible = useMemo(
    () => (category === "All" ? articles : articles.filter((article) => article.category === category)),
    [category],
  );

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {insightCategories.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setCategory(item)}
            className={cn(
              "shrink-0 border px-3 py-1.5 text-[13px]",
              category === item ? "border-navy bg-navy text-white" : "border-line bg-white text-slate",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {visible.map((article) => (
          <Link key={article.slug} href={`/insights/${article.slug}`} className="group border border-line bg-white">
            <PhotoFrame src={article.image} alt={article.title} className="min-h-44" />
            <div className="p-5">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-gold">{article.category}</p>
              <h3 className="mt-3 font-serif text-[22px] leading-7 text-navy group-hover:underline">{article.title}</h3>
              <p className="mt-3 text-[15px] leading-7 text-slate">{article.summary}</p>
              <p className="mt-4 text-[13px] text-slate">{article.author}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
