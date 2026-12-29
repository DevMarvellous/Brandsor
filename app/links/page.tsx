import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Flame, Gift, Layers, Briefcase, Mail, Globe } from "lucide-react";
import BrandMark from "@/components/BrandMark";
import SocialIcons from "@/components/SocialIcons";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "Links — Brandsor Digital Studio",
  description:
    "Quick links to Brandsor: Start a Project, Free Leak Grader & 15 Video Hooks, Free Studio Downloads, Services, and Selected Work.",
  alternates: { canonical: "/links" },
};

const STUDIO_LINKS = [
  {
    title: "Start a Project (60-Sec Brief)",
    subtitle: "Websites, branding, paid ads & AI commercial video ads",
    href: "/contact",
    Icon: Briefcase,
    highlight: true,
  },
  {
    title: "Free Ad & Website Leak Grader",
    subtitle: "Score your site & unlock 15 high-converting video hooks",
    href: "/free-kit",
    Icon: Flame,
    highlight: false,
  },
  {
    title: "Free Studio Kits & Safe-Zone Overlay",
    subtitle: "Video brief, ad fatigue fix, brand audit & 9:16 overlay",
    href: "/free",
    Icon: Gift,
    highlight: false,
  },
  {
    title: "Explore Studio Services",
    subtitle: "Websites, Brand/UI, Paid Ads & AI Video / UGC",
    href: "/services",
    Icon: Layers,
    highlight: false,
  },
  {
    title: "Visit Brandsor.xyz",
    subtitle: "Full studio showcase & selected work",
    href: "/",
    Icon: Globe,
    highlight: false,
  },
];

export default function BrandsorLinksPage() {
  return (
    <main className="min-h-screen bg-[#09090B] text-white px-4 py-12 sm:py-16">
      <div className="mx-auto w-full max-w-md space-y-7">
        {/* Studio Header */}
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="flex h-20 w-20 items-center justify-center rounded-3xl border border-[#F2A900]/45 bg-[#141418] shadow-[0_0_40px_-8px_rgba(242,169,0,0.45)]">
            <BrandMark className="h-12 w-12" />
          </div>
          <div className="space-y-1">
            <h1 className="font-display text-2xl font-extrabold tracking-tight text-white">
              Brandsor
            </h1>
            <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#F2A900]">
              Global Remote Digital Studio
            </p>
            <p className="font-sans text-sm text-zinc-400 max-w-xs mx-auto pt-1">
              Brands, fast websites, paid ads &amp; AI video ads that actually sell.
            </p>
          </div>
        </div>

        {/* Link Stack */}
        <div className="space-y-3">
          {STUDIO_LINKS.map(({ title, subtitle, href, Icon, highlight }) => (
            <Link
              key={title}
              href={href}
              className={
                highlight
                  ? "group flex items-center justify-between gap-3 rounded-2xl border border-[#F2A900] bg-[#F2A900] px-4 py-4 text-[#09090B] shadow-[0_12px_32px_-10px_rgba(242,169,0,0.55)] transition-transform hover:-translate-y-0.5"
                  : "group flex items-center justify-between gap-3 rounded-2xl border border-white/12 bg-white/[0.05] px-4 py-3.5 text-white backdrop-blur transition-all hover:-translate-y-0.5 hover:border-[#F2A900]/60 hover:bg-white/[0.09]"
              }
            >
              <div className="flex items-center gap-3.5 min-w-0">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    highlight
                      ? "bg-[#09090B]/10 text-[#09090B]"
                      : "bg-white/10 text-[#F2A900]"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </span>
                <div className="min-w-0 text-left">
                  <p
                    className={`font-sans text-sm font-bold leading-snug ${
                      highlight ? "text-[#09090B]" : "text-white"
                    }`}
                  >
                    {title}
                  </p>
                  <p
                    className={`font-sans text-xs truncate ${
                      highlight ? "text-[#09090B]/75" : "text-zinc-400"
                    }`}
                  >
                    {subtitle}
                  </p>
                </div>
              </div>
              <ArrowUpRight
                className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                  highlight ? "text-[#09090B]" : "text-zinc-400 group-hover:text-[#F2A900]"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Direct Email + Social Icons */}
        <div className="flex flex-col items-center gap-4 pt-2">
          <a
            href={`mailto:${STUDIO_CONTACT.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 font-mono text-xs text-zinc-200 hover:border-[#F2A900]/60 hover:text-[#F2A900] transition-colors"
          >
            <Mail className="h-3.5 w-3.5 text-[#F2A900]" />
            {STUDIO_CONTACT.email}
          </a>
          <SocialIcons />
          <p className="font-mono text-[11px] text-zinc-500">brandsor.xyz</p>
        </div>
      </div>
    </main>
  );
}
