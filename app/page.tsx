import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Gauge,
  Compass,
  Sparkles,
  Globe2,
  MousePointerClick,
  Search,
  Smartphone,
  TrendingUp,
  Code2,
  Palette,
  Megaphone,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CaseStudyCard from "@/components/CaseStudyCard";
import AgencyFaq from "@/components/AgencyFaq";
import {
  AGENCY_CASE_STUDIES,
  AGENCY_FAQS,
  AGENCY_PROCESS,
  AGENCY_SERVICES,
} from "@/lib/agency-data";

const problems = [
  "Your website looks outdated or does not explain why people should choose you.",
  "You get website visitors, but too few enquiries turn into customers.",
  "Your business is difficult to find when people search online.",
];

const outcomes = [
  { icon: Code2, title: "A website that works harder", copy: "Clear messaging, fast pages and simple ways for customers to contact you." },
  { icon: TrendingUp, title: "More people finding you", copy: "Practical marketing that helps the right people discover your business." },
  { icon: Palette, title: "A business people trust", copy: "Consistent, professional design across the places customers meet you." },
];

export default function HomePage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: AGENCY_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <div className="min-h-screen flex flex-col bg-ivory dark:bg-ink text-ink dark:text-ivory">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <Navbar />

      <main className="flex-1">
        {/* Hero: plain-language promise + visual proof of capability */}
        <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80 bg-editorial-grid">
          <div className="pointer-events-none absolute -right-32 top-10 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />
          <div className="max-w-6xl mx-auto px-4 pt-14 pb-12 sm:px-6 sm:pt-20 lg:pt-24 lg:pb-16">
            <div className="grid items-center gap-12 lg:grid-cols-[1.05fr_.95fr] lg:gap-10">
              <div className="relative z-10 max-w-2xl">
                <div className="reveal-up inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 bg-white/90 dark:bg-zinc-900/90 px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-ink dark:text-primary">
                  <Globe2 className="h-3.5 w-3.5 text-primary" />
                  Digital agency · Working worldwide
                </div>
                <h1 className="reveal-up delay-100 mt-6 font-display text-[2.65rem] leading-[1.04] tracking-[-0.045em] font-extrabold sm:text-5xl lg:text-[3.8rem]">
                  Get noticed. Win trust. <span className="text-primary-dark dark:text-primary">Grow your business.</span>
                </h1>
                <p className="reveal-up delay-200 mt-6 max-w-xl text-base leading-7 text-zinc-600 dark:text-zinc-300 sm:text-lg sm:leading-8">
                  We build websites and run digital marketing that help businesses reach more people, get better enquiries and turn more visitors into customers.
                </p>
                <div className="reveal-up delay-300 mt-8 flex flex-col gap-3 sm:flex-row">
                  <Link href="/contact" className="group inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold text-black shadow-lg shadow-primary/20 transition duration-300 hover:-translate-y-1 hover:bg-primary-dark">
                    Tell us about your business <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                  <Link href="/work" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-zinc-300 bg-white/80 px-7 py-4 text-sm font-bold text-ink transition duration-300 hover:-translate-y-1 hover:border-primary dark:border-zinc-700 dark:bg-zinc-900/80 dark:text-ivory">
                    See what we can do <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
                <div className="reveal-up delay-300 mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-zinc-500 dark:text-zinc-400">
                  <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Clear project plans</span>
                  <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> Built around your goals</span>
                  <span className="inline-flex items-center gap-1.5"><Check className="h-3.5 w-3.5 text-primary" /> No pressure consultation</span>
                </div>
              </div>

              {/* Custom interface composition; no new stock assets or logo changes */}
              <div className="hero-showcase relative mx-auto w-full max-w-[540px] lg:ml-auto">
                <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-primary/20 via-transparent to-zinc-400/10 blur-2xl" />
                <div className="relative rounded-[1.7rem] border border-zinc-300/80 bg-white/90 p-3 shadow-2xl shadow-zinc-900/10 dark:border-zinc-700 dark:bg-zinc-900/95 dark:shadow-black/30 sm:p-4">
                  <div className="flex items-center justify-between border-b border-zinc-200 px-2 pb-3 dark:border-zinc-700">
                    <div className="flex items-center gap-1.5"><span className="h-2 w-2 rounded-full bg-red-400"/><span className="h-2 w-2 rounded-full bg-yellow-400"/><span className="h-2 w-2 rounded-full bg-green-500"/></div>
                    <span className="font-mono text-[9px] tracking-widest text-zinc-400">YOUR BUSINESS, ONLINE</span>
                    <Globe2 className="h-3.5 w-3.5 text-zinc-400"/>
                  </div>
                  <div className="grid grid-cols-[1fr_82px] gap-3 p-2 sm:grid-cols-[1fr_112px] sm:gap-4 sm:p-3">
                    <div className="relative min-h-[250px] overflow-hidden rounded-2xl bg-[#17241F] p-5 text-white sm:min-h-[300px] sm:p-7">
                      <div className="absolute -right-10 -top-12 h-48 w-48 rounded-full border-[26px] border-white/10"/>
                      <div className="relative flex h-full flex-col justify-between">
                        <div className="font-mono text-[9px] uppercase tracking-[.22em] text-white/60">A better first impression</div>
                        <div>
                          <div className="max-w-[260px] text-2xl font-semibold leading-[1.08] tracking-tight sm:text-3xl">Make it easy to choose you.</div>
                          <p className="mt-3 max-w-[230px] text-[10px] leading-5 text-white/65 sm:text-xs">A clear message. A focused offer. A simple next step.</p>
                          <span className="mt-5 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[10px] font-bold text-black">Explore services <ArrowUpRight className="h-3 w-3"/></span>
                        </div>
                        <div className="flex items-center justify-between border-t border-white/20 pt-3 text-[9px] text-white/50"><span>DESIGN · DEVELOPMENT</span><span>01 / 03</span></div>
                      </div>
                    </div>
                    <div className="flex flex-col gap-3">
                      <div className="flex-1 rounded-2xl border border-zinc-200 bg-[#F7F5EF] p-3 dark:border-zinc-700 dark:bg-zinc-800">
                        <div className="flex items-center justify-between"><Search className="h-3.5 w-3.5 text-primary-dark"/><span className="text-[8px] text-zinc-400">SEARCH</span></div>
                        <div className="mt-8 space-y-2"><div className="h-1.5 w-full rounded bg-zinc-300"/><div className="h-1.5 w-4/5 rounded bg-zinc-300"/><div className="h-1.5 w-2/3 rounded bg-primary"/></div>
                        <div className="mt-5 rounded-lg bg-white p-2 dark:bg-zinc-700"><div className="h-1 w-3/4 rounded bg-zinc-300"/><div className="mt-2 h-1 w-1/2 rounded bg-zinc-200"/></div>
                      </div>
                      <div className="flex-1 rounded-2xl bg-primary p-3 text-black">
                        <TrendingUp className="h-4 w-4"/>
                        <div className="mt-8 text-xl font-extrabold">More leads.</div>
                        <div className="mt-1 text-[9px] leading-4 text-black/70">A clearer path from first click to enquiry.</div>
                        <div className="mt-4 flex h-8 items-end gap-1">{[28,42,35,58,48,78,92].map((h,i)=><span key={i} className="flex-1 rounded-t bg-black/65" style={{height:h+"%"}}/>)}</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-zinc-200 px-2 pt-3 dark:border-zinc-700">
                    <span className="text-[9px] font-semibold tracking-wide text-zinc-500">WEB DESIGN · MARKETING · GROWTH</span>
                    <span className="inline-flex items-center gap-1 text-[9px] font-bold text-zinc-700 dark:text-zinc-200"><span className="h-1.5 w-1.5 rounded-full bg-green-500"/> READY FOR BUSINESS</span>
                  </div>
                </div>
                <div className="float-card absolute -bottom-5 -left-3 hidden items-center gap-3 rounded-2xl border border-zinc-200 bg-white px-4 py-3 shadow-xl dark:border-zinc-700 dark:bg-zinc-800 sm:flex">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/15 text-primary-dark"><MousePointerClick className="h-4 w-4"/></span>
                  <span><span className="block text-xs font-bold">Built for action</span><span className="block text-[10px] text-zinc-500">Not just a pretty page</span></span>
                </div>
                <div className="float-card delay-500 absolute -right-2 top-10 hidden rounded-xl border border-zinc-200 bg-white px-3 py-2 shadow-lg dark:border-zinc-700 dark:bg-zinc-800 sm:block">
                  <span className="flex items-center gap-2 text-[10px] font-semibold"><span className="h-2 w-2 rounded-full bg-green-500"/> Mobile-ready experience</span>
                </div>
              </div>
            </div>
            <div className="mt-16 grid grid-cols-2 gap-3 border-t border-zinc-200 pt-7 dark:border-zinc-800 sm:grid-cols-4 sm:gap-5">
              {[
                { icon: Smartphone, label: "Works on every screen", note: "Mobile-first builds" },
                { icon: Search, label: "Easier to find", note: "Search-ready foundations" },
                { icon: MousePointerClick, label: "Clear next steps", note: "Built to convert" },
                { icon: Megaphone, label: "Reach the right people", note: "Practical marketing" },
              ].map(({icon: Icon,label,note}) => <div key={label} className="flex items-start gap-3"><span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary/15 text-primary-dark dark:text-primary"><Icon className="h-4 w-4"/></span><span><span className="block text-xs font-bold sm:text-sm">{label}</span><span className="mt-1 block text-[10px] text-zinc-500 sm:text-xs">{note}</span></span></div>)}
            </div>
          </div>
        </section>

        {/* Customer problem first */}
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="reveal-up">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">Sound familiar?</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Good businesses can still get overlooked online.</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400">If your online presence is not bringing in the right customers, it may be time to fix the experience and the way people find you.</p>
            <Link href="/contact" className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-ink underline decoration-primary decoration-2 underline-offset-4 transition-colors hover:text-primary-dark dark:text-ivory">Let's talk about your goals <ArrowUpRight className="h-4 w-4"/></Link>
          </div>
          <div className="grid gap-3">
            {problems.map((problem,i)=><div key={problem} className="reveal-up flex gap-4 rounded-2xl border border-zinc-200 bg-white/80 p-5 transition duration-300 hover:-translate-y-1 hover:border-primary/70 dark:border-zinc-800 dark:bg-zinc-900/60" style={{animationDelay:(i*100)+"ms"}}><span className="font-mono text-sm font-bold text-primary">0{i+1}</span><p className="text-sm leading-6 text-zinc-700 dark:text-zinc-300">{problem}</p></div>)}
          </div>
        </section>

        {/* Benefits before service terminology */}
        <section id="services" className="border-y border-zinc-200/80 bg-white/60 py-16 dark:border-zinc-800/80 dark:bg-zinc-900/30 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl reveal-up">
              <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">How we help</span>
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Everything working together, with one clear goal.</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">Your website, marketing and design should support each other — and make it easier for customers to choose your business.</p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {outcomes.map(({icon:Icon,title,copy},i)=><article key={title} className="reveal-up group rounded-3xl border border-zinc-200 bg-ivory p-6 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-ink" style={{animationDelay:(i*100)+"ms"}}><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary-dark transition duration-300 group-hover:rotate-[-5deg] group-hover:bg-primary group-hover:text-black dark:text-primary"><Icon className="h-5 w-5"/></span><h3 className="mt-5 font-display text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{copy}</p></article>)}
            </div>
          </div>
        </section>

        {/* Service detail cards retained, with simpler copy around them */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl reveal-up">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">What we do</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">The services your business needs to grow.</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">Choose one service or bring us the bigger challenge. We will help you work out what makes sense.</p>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {AGENCY_SERVICES.map((svc,idx)=>{
              const Icon = idx===0 ? Code2 : idx===1 ? TrendingUp : Palette;
              return <article key={svc.id} className={`reveal-up group flex flex-col rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${svc.badge ? "border-primary bg-ink text-ivory shadow-lg shadow-primary/10" : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/70"}`}>
                <div className="flex items-center justify-between"><span className={`inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider ${svc.badge?"text-primary":"text-zinc-500 dark:text-zinc-400"}`}><Icon className="h-4 w-4 text-primary"/>{idx===0?"Websites":idx===1?"Marketing":"Design"}</span>{svc.badge&&<span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-black">Popular</span>}</div>
                <h3 className="mt-5 font-display text-xl font-extrabold leading-snug">{idx===0?"Websites & web applications":idx===1?"Digital marketing & SEO":"Design & user experience"}</h3>
                <p className={`mt-3 text-sm leading-6 ${svc.badge?"text-zinc-300":"text-zinc-600 dark:text-zinc-300"}`}>{idx===0?"Fast, easy-to-use websites that explain what you offer and make it simple for customers to get in touch.":idx===1?"Reach more of the right people through search, useful content and well-managed advertising.":"Give your business a clear, professional look across your website, products and marketing."}</p>
                <ul className="mt-5 space-y-2.5">{svc.features.slice(0,4).map(feature=><li key={feature} className={`flex gap-2.5 text-xs leading-5 ${svc.badge?"text-zinc-200":"text-zinc-600 dark:text-zinc-300"}`}><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"/>{feature}</li>)}</ul>
                <div className="mt-auto pt-7"><Link href={`/contact?service=${encodeURIComponent(svc.name)}`} className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition duration-300 ${svc.badge?"bg-primary text-black hover:bg-primary-dark":"bg-ink text-white hover:bg-zinc-700 dark:bg-ivory dark:text-ink dark:hover:bg-white"}`}>Discuss this service <ArrowUpRight className="h-4 w-4"/></Link></div>
              </article>;
            })}
          </div>
        </section>

        {/* Work: honest concepts and capability examples */}
        <section className="border-y border-zinc-200/80 bg-white/60 py-16 dark:border-zinc-800/80 dark:bg-zinc-900/30 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div className="max-w-2xl"><span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">Selected work</span><h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">See how ideas become useful experiences.</h2><p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">Explore real capabilities and clearly labelled studio concepts. Each project shows how we think through a business challenge.</p></div>
              <Link href="/work" className="inline-flex shrink-0 items-center gap-2 text-sm font-bold hover:text-primary-dark dark:hover:text-primary">Explore all projects <ArrowUpRight className="h-4 w-4"/></Link>
            </div>
            <div className="mt-9 grid gap-6 md:grid-cols-2 lg:grid-cols-3">{AGENCY_CASE_STUDIES.map(study=><div key={study.slug} className="reveal-up"><CaseStudyCard study={study}/></div>)}</div>
          </div>
        </section>

        {/* Free tools */}
        <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="grid gap-5 md:grid-cols-2">
            <Link href="/audit" className="group rounded-3xl border border-zinc-200 bg-white p-6 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900/70 sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/15 text-primary-dark dark:text-primary"><Gauge className="h-5 w-5"/></span>
              <h3 className="mt-4 font-display text-2xl font-extrabold">Find out what is holding your website back.</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">Get a free website check and see practical ways to improve your site, search visibility and enquiries.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary-dark dark:text-primary">Get your free website check <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/></span>
            </Link>
            <Link href="/estimate" className="group rounded-3xl border border-zinc-200 bg-ivory p-6 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl dark:border-zinc-800 dark:bg-ink sm:p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-black"><Compass className="h-5 w-5"/></span>
              <h3 className="mt-4 font-display text-2xl font-extrabold">Not sure what your project needs?</h3>
              <p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-300">Use our planner to outline the work, understand the timeline and prepare for a useful conversation.</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-ink dark:text-primary">Plan your project <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1"/></span>
            </Link>
          </div>
        </section>

        {/* Simple, reassuring process */}
        <section className="border-y border-zinc-200/80 py-16 dark:border-zinc-800/80 sm:py-20">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="max-w-2xl"><span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">How it works</span><h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">A clear process from first call to launch.</h2><p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">You will know what happens next, what we need from you and what we are working towards.</p></div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AGENCY_PROCESS.map((item,i)=><article key={item.step} className="reveal-up rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"><div className="flex items-center justify-between"><span className="font-display text-3xl font-black text-primary">{item.step}</span><span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{item.week}</span></div><h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{item.detail}</p></article>)}
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-4xl px-4 py-14 sm:px-6 sm:py-16">
          <div className="mb-8 text-center"><span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">Good to know</span><h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Questions before getting started?</h2></div>
          <AgencyFaq />
        </section>

        {/* Conversion-focused closing */}
        <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20">
          <div className="relative overflow-hidden rounded-3xl border border-zinc-800 bg-ink p-8 text-ivory sm:p-12 lg:p-14">
            <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-primary/20 blur-3xl"/>
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
              <div className="max-w-2xl"><span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary"><Sparkles className="h-3.5 w-3.5"/> Let's make your next move count</span><h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Tell us what you want to improve. We will help you plan the next step.</h2><p className="mt-4 text-sm leading-7 text-zinc-300">Share your goals, your current website or the challenge you are facing. We will review it and get back to you with practical next steps.</p></div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col"><Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-primary-dark">Start a conversation <ArrowUpRight className="h-4 w-4"/></Link><Link href="/work" className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-600 px-7 py-3.5 text-sm font-bold text-ivory transition hover:border-primary">View our work</Link></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
