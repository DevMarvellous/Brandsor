import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, Check, Sparkles } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroMotionBackdrop from "@/components/HeroMotionBackdrop";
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
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#09090B]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaJsonLd) }}
      />
      <Navbar />

      <main className="flex-1">
        {/* Hero + Direct AEO Answer Block */}
        <section className="relative overflow-hidden bg-[#09090B] text-white border-b border-white/10">
          <HeroMotionBackdrop />
          <div className="relative z-10 max-w-5xl mx-auto px-5 sm:px-8 pt-28 pb-16 sm:pt-32 sm:pb-20">
            <Link
              href="/services"
              className="inline-flex items-center gap-1.5 text-sm font-mono text-zinc-300 hover:text-[#F2A900] transition-colors mb-8"
            >
              <ArrowLeft className="w-4 h-4" />
              All Services
            </Link>

            <div className="flex flex-wrap items-center gap-3 mb-5">
              <span className="font-mono text-sm font-semibold text-[#F2A900]">{service.tag}</span>
              <span className="rounded-full border border-white/20 bg-white/[0.06] px-3.5 py-1 font-mono text-xs text-zinc-200 backdrop-blur-sm">
                Typical sprint: {service.timeline}
              </span>
            </div>

            <h1 className="font-display font-extrabold text-4xl sm:text-6xl tracking-tight leading-[1.04] max-w-4xl">
              {service.h1}
            </h1>

            {/* Direct AEO/GEO Summary Block */}
            <div className="mt-8 rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-6 sm:p-7 max-w-3xl">
              <p className="text-base sm:text-lg text-zinc-100 leading-relaxed">
                {service.aeoAnswer}
              </p>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
              <Link
                href={`/contact?sprint=${service.sprintParam}`}
                className="apple-btn-signal min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-bold"
              >
                Start a Project Quote
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link
                href="/free-kit"
                className="apple-btn-glass-dark min-h-[48px] inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold"
              >
                <Sparkles className="w-4 h-4 text-[#F2A900]" />
                Free Leak Grader &amp; Hooks
              </Link>
            </div>
          </div>
        </section>

        {/* Deliverables + Ideal Buyer */}
        <section className="py-14 sm:py-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-7 apple-panel p-7 sm:p-9 space-y-5">
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#09090B]">
                What is included in this sprint
              </h2>
              <ul className="space-y-3.5">
                {service.deliverables.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm sm:text-base text-zinc-700 leading-relaxed"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#09090B] text-[#F2A900] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-5">
              <div className="apple-panel p-7 space-y-4">
                <h3 className="font-display font-bold text-lg text-[#09090B]">Best fit for</h3>
                <p className="text-base sm:text-lg text-[#09090B] font-medium leading-relaxed">
                  {service.idealFor}
                </p>
                <div className="pt-4 border-t border-black/[0.08] space-y-2 text-sm text-zinc-600">
                  <p>
                    <strong className="text-[#09090B]">Delivery team:</strong> Brandsor Digital Studio
                  </p>
                  <p>
                    <strong className="text-[#09090B]">Availability:</strong> Global Remote ·
                    Worldwide
                  </p>
                  <p>
                    <strong className="text-[#09090B]">Ownership:</strong> 100% client-owned code,
                    assets &amp; ad accounts
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3 Core Outcomes */}
        <section className="pb-14 sm:pb-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#09090B] mb-8">
              Why businesses choose Brandsor for {service.shortTitle.toLowerCase()}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.outcomes.map((item) => (
                <div
                  key={item.title}
                  className="apple-panel p-6 space-y-2.5"
                >
                  <h3 className="font-display font-bold text-lg text-[#09090B]">{item.title}</h3>
                  <p className="text-sm text-zinc-600 leading-relaxed">{item.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Service FAQs (AEO visible answers matching FAQPage JSON-LD) */}
        <section className="pb-16 sm:pb-20">
          <div className="max-w-5xl mx-auto px-5 sm:px-8">
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl tracking-tight text-[#09090B] mb-8">
              Common questions about {service.shortTitle}
            </h2>
            <div className="apple-panel divide-y divide-black/[0.08] overflow-hidden">
              {service.faqs.map((faq) => (
                <div
                  key={faq.q}
                  className="p-6 sm:p-7 space-y-2"
                >
                  <h3 className="font-display font-bold text-base sm:text-lg text-[#09090B]">
                    {faq.q}
                  </h3>
                  <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">{faq.a}</p>
                </div>
              ))}
            </div>

            {/* Related Services Internal Linking */}
            <div className="mt-14 pt-10 border-t border-black/10">
              <h3 className="font-display font-bold text-lg text-[#09090B] mb-5">
                Other Brandsor services
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/services/${other.slug}`}
                    className="group apple-panel p-5 flex items-center justify-between gap-2 transition-all hover:-translate-y-0.5"
                  >
                    <span className="font-display font-bold text-base text-[#09090B]">
                      {other.shortTitle}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-zinc-500 group-hover:text-[#09090B] shrink-0" />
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
