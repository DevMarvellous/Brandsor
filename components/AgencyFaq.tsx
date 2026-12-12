"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { AGENCY_FAQS } from "@/lib/agency-data";

export default function AgencyFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="faq-list space-y-3">
      {AGENCY_FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className="faq-item rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 overflow-hidden transition-colors"
          >
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              aria-controls={`agency-faq-answer-${idx}`}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left"
            >
              <span className="font-display font-bold text-base sm:text-lg text-ink dark:text-ivory">
                {item.q}
              </span>
              <span className="w-8 h-8 shrink-0 rounded-full border border-zinc-200 dark:border-zinc-700 flex items-center justify-center text-ink dark:text-ivory">
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>
            {isOpen && (
              <div id={`agency-faq-answer-${idx}`} className="faq-answer px-5 pb-5 sm:px-6 sm:pb-6 pt-0 text-sm sm:text-base leading-relaxed text-zinc-600 dark:text-zinc-300 border-t border-zinc-100 dark:border-zinc-800/80">
                <p className="pt-4">{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
