"use client";

import { useState } from "react";
import CaseStudyCard from "@/components/CaseStudyCard";
import { AGENCY_CASE_STUDIES, type CapabilityKind } from "@/lib/agency-data";

export default function WorkFilterClient() {
  const [filter, setFilter] = useState<"All" | CapabilityKind>("All");

  const filtered =
    filter === "All"
      ? AGENCY_CASE_STUDIES
      : AGENCY_CASE_STUDIES.filter((s) => s.kind === filter);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-2">
        {(["All", "Core Service", "Studio Concept"] as const).map((tab) => {
          const count =
            tab === "All"
              ? AGENCY_CASE_STUDIES.length
              : AGENCY_CASE_STUDIES.filter((s) => s.kind === tab).length;
          return (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`rounded-full px-4 py-2 font-mono text-xs font-bold transition-colors ${
                filter === tab
                  ? "bg-ink dark:bg-primary text-ivory dark:text-ink"
                  : "border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-primary"
              }`}
            >
              {tab} ({count})
            </button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((study) => (
          <CaseStudyCard key={study.slug} study={study} />
        ))}
      </div>
    </div>
  );
}
