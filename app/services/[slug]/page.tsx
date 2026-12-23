import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, PlayCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BRANDSOR_SERVICES, getServiceBySlug } from "@/lib/services-seo";

export function generateStaticParams() {
  return BRANDSOR_SERVICES.map((service) => ({ slug: service.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.seoTitle,
    description: service.seoDescription,
    alternates: { canonical: `/services/${service.slug}` },
    openGraph: {
      title: `${service.seoTitle} | Brandsor`,
      description: service.seoDescription,
      url: `https://brandsor.xyz/services/${service.slug}`,
      images: [
        {
          url: "https://brandsor.xyz/og-banner-v2.png",
          secureUrl: "https://brandsor.xyz/og-banner-v2.png",
          width: 1200,
          height: 630,
          alt: service.shortTitle,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      images: ["https://brandsor.xyz/og-banner-v2.png"],
    },
  };
}

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const otherServices = BRANDSOR_SERVICES.filter((s) => s.slug !== service.slug);

  const schemaJsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://brandsor.xyz/" },
          { "@type": "ListItem", position: 2, name: "Services", item: "https://brandsor.xyz/services" },
          {
            "@type": "ListItem",
            position: 3,
            name: service.shortTitle,
            item: `https://brandsor.xyz/services/${service.slug}`,
          },
        ],
      },
      {
        "@type": "Service",
        name: service.shortTitle,
        serviceType: service.tag,
        description: service.aeoAnswer,
        url: `https://brandsor.xyz/services/${service.slug}`,
        areaServed: "Worldwide",
        provider: { "@id": "https://brandsor.xyz/#organization" },
      },
      {
        "@type": "FAQPage",
        mainEntity: service.faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-surface-light text-obsidian">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* Hero + Direct AEO Answer Block */}
        <section className="bg-obsidian text-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-14 pb-16 sm:pt-18 sm:pb-20">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-zinc-300 hover:text-signal transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All Services
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-mono text-sm font-semibold text-signal">{service.tag}</span>
              <span className="rounded-full border border-white/20 bg-surface-dark px-3.5 py-1 font-mono text-sm text-zinc-200">
                Typical sprint: {service.timeline}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.04] max-w-4xl">
              {service.h1}
            </h1>

            {/* Direct AEO/GEO Summary Block */}
            <div className="mt-8 rounded-2xl border border-white/15 bg-surface-dark p-6 sm:p-7 max-w-3xl">
              <p className="font-mono text-sm font-semibold text-signal mb-2">
                PLAIN-ENGLISH OVERVIEW
              </p>
              <p className="text-base sm:text-lg text-zinc-100 leading-relaxed">
                {service.aeoAnswer}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href="/teardown"
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-6 py-3 text-sm font-bold transition-colors"
              >
                <PlayCircle className="w-4 h-4" />
                Get a Free 3-Min Teardown
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href={`/contact?sprint=${service.sprintParam}`}
                className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full border border-white/25 hover:border-white/50 text-white px-6 py-3 text-sm font-semibold transition-colors"
              >
                Request a Fixed Sprint Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* Deliverables + Ideal Buyer */}
        <section className="py-16 sm:py-20 bg-white border-b border-black/[0.08]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-12 gap-10">
            <div className="lg:col-span-7 space-y-5">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-obsidian">
                What is included in this sprint
              </h2>
              <ul className="space-y-3.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-full bg-obsidian text-signal flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-surface-light border border-black/10 p-6 sm:p-7 space-y-4">
                <p className="font-mono text-sm font-semibold text-zinc-700">BEST FIT FOR</p>
                <p className="text-base sm:text-lg text-obsidian font-medium leading-relaxed">
                  {service.idealFor}
                </p>
                <div className="pt-4 border-t border-black/10 space-y-2 text-sm text-zinc-700">
                  <p>
                    <strong className="text-obsidian">Founders executing:</strong> Marvellous
                    Adepoju &amp; Timothy Ajayi
                  </p>
                  <p>
                    <strong className="text-obsidian">Availability:</strong> Global Remote ·
                    Worldwide
                  </p>
                  <p>
                    <strong className="text-obsidian">Ownership:</strong> 100% client-owned code,
                    assets &amp; ad accounts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Outcomes */}
        <section className="py-16 sm:py-20 bg-surface-light">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-obsidian mb-8">
              Why businesses choose Brandsor for {service.shortTitle.toLowerCase()}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.outcomes.map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl bg-white border border-black/[0.08] p-6 space-y-2.5"
                >
                  <h3 className="font-display font-bold text-lg text-obsidian">{item.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service FAQs (AEO visible answers matching FAQPage JSON-LD) */}
        <section className="py-16 sm:py-20 bg-white border-t border-black/[0.08]">
          <div className="max-w-5xl mx-auto px-4 sm:px-6">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-obsidian mb-8">
              Common questions about {service.shortTitle}
            </h2>
            <div className="space-y-4">
              {service.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-2xl bg-surface-light border border-black/[0.08] p-6 space-y-2"
                >
                  <h3 className="font-display font-bold text-base sm:text-lg text-obsidian">
                    {faq.q}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>

            {/* Related Services Internal Linking */}
            <div className="mt-14 pt-10 border-t border-black/[0.08]">
              <p className="font-mono text-xs font-semibold text-zinc-600 mb-4">
                OTHER BRANDSOR SERVICES
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="group rounded-2xl border border-black/[0.08] hover:border-black/25 bg-surface-light p-5 flex items-center justify-between gap-2 transition-colors"
                  >
                    <span className="font-display font-bold text-sm text-obsidian">
                      {other.shortTitle}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-obsidian shrink-0" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
