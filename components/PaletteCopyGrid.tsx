"use client";

import { useState } from "react";
import { Copy, Check } from "lucide-react";

export default function PaletteCopyGrid({
  palette,
}: {
  palette: { name: string; hex: string; role: string }[];
}) {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);

  const handleCopy = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
      setCopiedHex(hex);
      setTimeout(() => setCopiedHex(null), 1600);
    } catch {
      // Ignore clipboard failures
    }
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {palette.map((swatch) => (
        <button
          key={swatch.hex}
          type="button"
          onClick={() => handleCopy(swatch.hex)}
          className="text-left rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 overflow-hidden hover:border-primary transition-colors group"
        >
          <div className="h-24 w-full relative" style={{ backgroundColor: swatch.hex }}>
            <span className="absolute top-3 right-3 inline-flex items-center gap-1 rounded-full bg-black/55 backdrop-blur px-2.5 py-1 font-mono text-[11px] font-bold text-white">
              {copiedHex === swatch.hex ? (
                <>
                  <Check className="w-3 h-3 text-emerald-300" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="w-3 h-3" />
                  {swatch.hex}
                </>
              )}
            </span>
          </div>
          <div className="p-4">
            <p className="font-display font-bold text-sm text-ink dark:text-ivory">
              {swatch.name}
            </p>
            <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">{swatch.role}</p>
          </div>
        </button>
      ))}
    </div>
  );
}
