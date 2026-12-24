"use client";

import type { MockupVariant } from "@/lib/agency-data";

interface ShowcasePhotoSpec {
  src: string;
  alt: string;
  label: string;
  aspectClass: string;
}

const SHOWCASE_PHOTOS: Record<MockupVariant, ShowcasePhotoSpec> = {
  fintech: {
    src: "/showcase/hero-studio.jpg",
    alt: "Custom fast website and mobile interface displayed on a matte-black laptop and phone in a dark studio",
    label: "Websites & Digital Products",
    aspectClass: "aspect-[16/10]",
  },
  commerce: {
    src: "/showcase/brand-identity.jpg",
    alt: "Brushed steel and warm gold geometric brand sculpture lit inside a dark architectural studio",
    label: "Brand Identity & Visual Systems",
    aspectClass: "aspect-[4/3]",
  },
  clinic: {
    src: "/showcase/commercial-video.jpg",
    alt: "Cinematic luxury watch commercial frame lit by warm golden and crisp white studio spotlights",
    label: "AI & Motion Video Ads",
    aspectClass: "aspect-[4/3]",
  },
};

export function ConceptMockupCanvas({
  variant,
  compact = false,
}: {
  variant: MockupVariant;
  compact?: boolean;
}) {
  const photo = SHOWCASE_PHOTOS[variant];

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl bg-obsidian border border-black/15 shadow-studio-md ${
        compact ? "aspect-[16/10]" : photo.aspectClass
      }`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
      />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent p-5">
        <span className="inline-block rounded-full bg-black/75 border border-white/15 px-3 py-1 font-mono text-xs font-semibold text-white backdrop-blur-sm">
          {photo.label}
        </span>
      </div>
    </div>
  );
}

export function HeroStudioShowcase() {
  return <ConceptMockupCanvas variant="fintech" />;
}
