import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Check, Mail, Globe } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
import { STUDIO_CONTACT, STUDIO_POD } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "About & Team",
  description:
    "Meet the two founders behind Brandsor, a remote studio for brand design, fast websites, AI and motion video ads, and paid campaigns.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About & Team | Brandsor",
    description:
      "Meet the leadership behind Brandsor Digital Studio — web engineering, brand design, AI & motion video ads, and paid acquisition under one roof.",
    url: "https://brandsor.xyz/about",
    images: [
      {
        url: "https://brandsor.xyz/og-banner-v2.png",
        secureUrl: "https://brandsor.xyz/og-banner-v2.png",
        width: 1200,
        height: 630,
        alt: "About Brandsor Digital Studio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["https://brandsor.xyz/og-banner-v2.png"],
  },
};

const ABOUT_SCHEMA_JSONLD = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  name: "About Brandsor Digital Studio",
  url: "https://brandsor.xyz/about",
  mainEntity: {
    "@type": "Organization",
    "@id": "https://brandsor.xyz/#organization",
    name: "Brandsor",
    url: "https://brandsor.xyz",
    email: "hello@brandsor.xyz",
    sameAs: [
      "https://www.linkedin.com/company/brandsor",
      "https://www.instagram.com/brandsorhq",
    ],
    founder: [
      {
        "@type": "Person",
        name: "Marvellous Adepoju",
        jobTitle: "Co-Founder · Web Engineering, Brand/UI Design & AI Video",
        sameAs: ["https://www.linkedin.com/in/marveldevelops", "https://marveldevelops.com"],
      },
      {
        "@type": "Person",
        name: "Timothy Ajayi",
        jobTitle: "Co-Founder · Digital Marketing, Strategy & Paid Ads",
      },
    ],
  },
};

const PRINCIPLES = [
  {
    title: "Clarity over buzzwords",
    detail:
      "If a customer cannot tell what you sell and how to reach you in five seconds on a phone screen, the design has failed—no matter how fancy it looks.",
  },
  {
    title: "One team, zero handoff chaos",
    detail:
      "Your logo, website, video ads, and paid campaigns are designed and shipped together so your ads match your landing page seamlessly.",
  },
  {
    title: "Speed & full ownership",
    detail:
      "Every site is built to load fast on mobile data, every video pack ships in days, and you keep 100% ownership of all code, files, and ad accounts.",
  },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#1D1D1F]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(ABOUT_SCHEMA_JSONLD) }}
      />

      <Navbar />

      <main className="flex-1">
        {/* Hero */}
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-[#F2A900]/25">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-36 sm:pb-24">
            <div className="max-w-3xl space-y-5">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#F2A900]/35 bg-[#F2A900]/10 px-3.5 py-1.5 backdrop-blur-md">
                <Globe className="w-3.5 h-3.5 text-[#F2A900]" />
                <span className="font-mono text-xs text-zinc-100">
                  About Brandsor · Global Remote Studio
                </span>
              </div>

              <h1
                className="font-display font-extrabold tracking-[-0.035em] leading-[1.03] text-white"
                style={{ fontSize: "clamp(2.2rem, 5.4vw, 4.1rem)" }}
              >
                One studio built to replace{" "}
                <span className="text-[#F2A900]">four disconnected freelancers.</span>
              </h1>

              <p className="text-base leading-relaxed text-zinc-300 sm:hidden">
                Brand design, fast websites, AI video ads, and paid ads under one team.
              </p>
              <p className="hidden sm:block text-base sm:text-lg lg:text-xl leading-relaxed text-zinc-300 max-w-2xl">
                Most growing businesses hire one person for a logo, another for a website, another
                for video ads, and a fourth for paid campaigns—and nothing matches. Brandsor brings
                all four disciplines under one focused team.
              </p>
            </div>
          </div>
        </section>

        {/* Meet the Team */}
        <section className="py-16 sm:py-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <div className="max-w-2xl">
              <h2
                className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F]"
                style={{ fontSize: "clamp(1.85rem, 4vw, 3rem)" }}
              >
                Meet the team behind Brandsor.
              </h2>
              <p className="mt-3 hidden sm:block text-base sm:text-lg text-[#424245]">
                No account-manager middlemen. You work directly with the people designing your
                brand, engineering your website, producing your video ads, and managing your
                campaigns.
              </p>
            </div>

            <div className="apple-panel grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] overflow-hidden">
              {STUDIO_POD.map((member) => (
                <article key={member.id} className="p-7 sm:p-10 flex flex-col justify-between gap-7">
                  <div className="space-y-4">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-[#09090B] border border-[#F2A900]/45 flex items-center justify-center font-mono text-base font-bold text-[#F2A900] shrink-0">
                        {member.monogram}
                      </div>
                      <div>
                        <h3 className="font-display font-extrabold text-2xl tracking-tight text-[#1D1D1F]">
                          {member.name}
                        </h3>
                        <p className="text-xs sm:text-sm font-semibold text-[#9A6700] mt-0.5">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    <p className="text-base leading-relaxed text-[#424245]">{member.focus}</p>
                  </div>

                  <div className="pt-5 border-t border-black/[0.08] space-y-3">
                    <p className="font-mono text-xs font-semibold text-[#6E6E73]">Core Focus</p>
                    <ul className="space-y-2.5">
                      {member.deliverables.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm sm:text-base text-[#1D1D1F]"
                        >
                          <span className="w-5 h-5 rounded-full bg-[#09090B] text-[#F2A900] flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* How We Operate */}
        <section className="pb-16 sm:pb-24">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-8">
            <h2
              className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-[#1D1D1F]"
              style={{ fontSize: "clamp(1.75rem, 3.6vw, 2.75rem)" }}
            >
              Three rules we never compromise on.
            </h2>

            <div className="apple-panel grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-black/[0.08] overflow-hidden">
              {PRINCIPLES.map((item, idx) => (
                <div key={item.title} className="p-6 sm:p-8 space-y-3">
                  <span className="inline-block rounded-full bg-[#F2A900]/18 px-2.5 py-0.5 font-mono text-xs font-bold text-[#9A6700]">
                    Rule 0{idx + 1}
                  </span>
                  <h3 className="font-display font-bold text-xl text-[#1D1D1F]">{item.title}</h3>
                  <p className="text-sm sm:text-base leading-relaxed text-[#424245]">
                    {item.detail}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Band */}
        <section className="bg-[#09090B] text-white border-t border-[#F2A900]/25">
          <div className="max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-22 flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div className="max-w-2xl space-y-3">
              <h2
                className="font-display font-extrabold tracking-[-0.03em] leading-[1.06] text-white"
                style={{ fontSize: "clamp(1.9rem, 4vw, 3rem)" }}
              >
                Want to build with Brandsor?
              </h2>
              <p className="text-base sm:text-lg text-zinc-300">
                Tell us what you are launching and we will reply within 24 hours with a clear plan
                and fixed quote.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3.5 shrink-0">
              <Link
                href="/contact"
                className="group apple-btn-signal min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 text-base font-bold"
              >
                Start a Project
                <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="apple-btn-glass-dark min-h-[52px] inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm sm:text-base font-semibold"
              >
                <Mail className="w-4 h-4 text-[#F2A900]" />
                {STUDIO_CONTACT.email}
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
