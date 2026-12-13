"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { STUDIO_FAQS } from "@/lib/agency-data";

export default function AgencyFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/10 border-y border-black/10">
      {STUDIO_FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="bg-transparent">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 py-5 sm:py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-ink rounded-lg"
            >
              <div className="flex items-baseline gap-4 min-w-0">
                <span className="font-mono text-xs font-semibold text-amber-ink shrink-0">
                  0{idx + 1}
                </span>
                <span className="font-display font-bold text-base sm:text-lg tracking-tight text-obsidian group-hover:text-amber-ink transition-colors">
                  {item.q}
                </span>
              </div>
              <span
                className={`w-9 h-9 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                  isOpen
                    ? "bg-obsidian border-obsidian text-white"
                    : "border-black/15 text-obsidian group-hover:border-obsidian"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="pb-6 pl-0 sm:pl-9 pr-2 sm:pr-12 text-sm sm:text-base leading-relaxed text-zinc-600">
                <p>{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
