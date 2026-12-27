import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BrandsorGiftGateClient from "@/components/BrandsorGiftGateClient";
import { BRANDSOR_FREE_GIFTS, getBrandsorGiftBySlug } from "@/lib/free-gifts-data";

export function generateStaticParams() {
  return BRANDSOR_FREE_GIFTS.map((g) => ({ slug: g.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const gift = getBrandsorGiftBySlug(params.slug);
  if (!gift) return { title: "Kit Not Found" };
  return {
    title: `${gift.title} (Free Download)`,
    description: gift.shortDescription,
    alternates: { canonical: `/free/${gift.slug}` },
  };
}

export default function BrandsorGiftDetailPage({ params }: { params: { slug: string } }) {
  const gift = getBrandsorGiftBySlug(params.slug);
  if (!gift) notFound();

  return (
    <div className="min-h-screen flex flex-col bg-[#F5F5F7] text-[#09090B]">
      <Navbar />

      <main className="flex-1 pt-28 sm:pt-32 pb-20">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 space-y-6">
          <Link
            href="/free"
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-600 hover:text-[#09090B]"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            All Free Studio Kits
          </Link>

          <BrandsorGiftGateClient gift={gift} />
        </div>
      </main>

      <Footer />
    </div>
  );
}
