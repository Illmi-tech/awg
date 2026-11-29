"use client";

import { useState } from "react";
import Link from "next/link";
import { PhotoFrame } from "@/components/ui";
import { caseStudies } from "@/lib/content";
import { cn } from "@/lib/cn";

const filters = ["All", "Research and evidence", "Programme advisory", "Human capital", "CSR and sustainability"];

export function WorkBrowser() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? caseStudies : [];

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            className={cn(
              "shrink-0 border px-3 py-1.5 text-[13px]",
              filter === item ? "border-navy bg-navy text-white" : "border-line bg-white text-slate",
            )}
          >
            {item}
          </button>
        ))}
      </div>
      {visible.length === 0 ? (
        <p className="mt-8 border border-line bg-white px-5 py-8 text-[16px] leading-7 text-slate">
          No verified case study in this area has been approved for publication yet. Work is added only when it
          can be documented and attributed.
        </p>
      ) : (
        <div className="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((study) => (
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
      )}
    </div>
  );
}
