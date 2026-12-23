"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { STUDIO_FAQS } from "@/lib/agency-data";

export default function AgencyFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-black/15 border-y border-black/15">
      {STUDIO_FAQS.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.q} className="bg-transparent">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-5 py-6 text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-obsidian rounded-lg"
            >
              <span className="font-display font-bold text-lg sm:text-xl tracking-tight text-obsidian group-hover:text-zinc-600 transition-colors">
                {item.q}
              </span>
              <span
                className={`w-10 h-10 shrink-0 rounded-full border flex items-center justify-center transition-colors ${
                  isOpen
                    ? "bg-obsidian border-obsidian text-white"
                    : "border-black/20 text-obsidian group-hover:border-obsidian"
                }`}
              >
                {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
              </span>
            </button>

            {isOpen && (
              <div className="pb-6 pr-2 sm:pr-12 text-base sm:text-lg leading-relaxed text-zinc-700">
                <p>{item.a}</p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
