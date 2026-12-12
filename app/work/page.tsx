import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Code2, Megaphone, Palette, Check } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AGENCY_SERVICES } from "@/lib/agency-data";

export const metadata: Metadata = {
  title: "What We Build — Brandsor Digital Agency",
  description: "Explore the websites, digital marketing and design services Brandsor provides to help businesses reach more customers.",
};

const serviceIcons = [Code2, Megaphone, Palette];

export default function WorkPage() {
  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <Navbar />
      <main className="flex-1">
        <section className="page-hero border-b border-zinc-200 dark:border-zinc-800">
          <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
            <span className="page-kicker">What We Do</span>
            <h1 className="page-title mt-4 max-w-3xl font-display font-extrabold tracking-tight">The right digital tools to help your business grow.</h1>
            <p className="page-intro mt-5 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8">From your website to the way customers find you, we help make every part of your online presence work better.</p>
          </div>
        </section>
        <section className="mx-auto grid max-w-6xl gap-5 px-4 py-14 sm:px-6 sm:py-18 md:grid-cols-2 lg:grid-cols-3">
          {AGENCY_SERVICES.map((service, index) => {
            const Icon = serviceIcons[index] || Code2;
            return (
              <article key={service.id} className="service-page-card flex flex-col rounded-3xl border border-zinc-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-primary/70 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-7">
                <div className="flex items-center justify-between"><span className="service-index">0{index+1} / 03</span><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary-dark dark:text-primary"><Icon className="h-5 w-5" /></span></div>
                <h2 className="mt-5 font-display text-2xl font-extrabold">{service.name}</h2>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600 dark:text-zinc-300">{service.summary}</p>
                <p className="mt-4 text-xs font-semibold text-zinc-500 dark:text-zinc-400">A good fit for: {service.bestFor}</p>
                <ul className="mt-6 flex-1 space-y-3 border-t border-zinc-100 pt-5 text-sm dark:border-zinc-800">
                  {service.features.map((feature) => <li key={feature} className="flex items-start gap-2.5 text-zinc-700 dark:text-zinc-300"><Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" /><span>{feature}</span></li>)}
                </ul>
                <Link href={`/contact?service=${encodeURIComponent(service.name)}`} className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-ink transition hover:text-primary-dark dark:text-ivory dark:hover:text-primary">Discuss this service <ArrowUpRight className="h-4 w-4" /></Link>
              </article>
            );
          })}
        </section>
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
          <div className="flex flex-col justify-between gap-5 rounded-3xl bg-ink p-7 text-ivory sm:flex-row sm:items-center sm:p-10">
            <div><h2 className="font-display text-2xl font-extrabold sm:text-3xl">Have a project in mind?</h2><p className="mt-2 max-w-xl text-sm leading-relaxed text-zinc-300">Tell us what you want to achieve. We’ll help you work out the right next step.</p></div>
            <Link href="/contact" className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-bold text-black transition hover:-translate-y-0.5 hover:bg-primary-dark">Talk to Brandsor <ArrowUpRight className="h-4 w-4" /></Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
