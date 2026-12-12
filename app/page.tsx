import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Gauge,
  Compass,
  Sparkles,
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
import AgencyFaq from "@/components/AgencyFaq";
import {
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
        {/* Hero: editorial typography with a custom-built digital growth visual */}
        <section className="hero-atmosphere relative isolate overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/80">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-orb hero-orb-a" aria-hidden="true" />
          <div className="hero-orb hero-orb-b" aria-hidden="true" />
          <div className="hero-noise" aria-hidden="true" />
          <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-16 sm:px-6 sm:pb-20 sm:pt-20 lg:grid-cols-[1.05fr_.95fr] lg:gap-14 lg:pb-24 lg:pt-24">
            <div className="hero-copy">
              <p className="mb-6 inline-flex items-center gap-3 text-xs font-semibold tracking-[.16em] text-zinc-600 dark:text-zinc-400">
                <span className="h-px w-8 bg-primary" />
                DIGITAL PARTNER FOR AMBITIOUS BUSINESSES
              </p>
              <h1 className="hero-title font-display text-[clamp(2.65rem,5.2vw,4.45rem)] font-extrabold leading-[1.02] tracking-[-.045em] text-ink dark:text-ivory">
                Build a stronger <span className="hero-title-accent">presence.</span><br />
                Grow with purpose.
              </h1>
              <p className="mt-6 max-w-[54ch] text-base leading-7 text-zinc-700 dark:text-zinc-300 sm:text-[1.05rem] sm:leading-8">
                We bring websites, search and digital marketing together to help people discover your business, understand its value and take action.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Link href="/contact" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold text-black transition duration-300 hover:-translate-y-0.5 hover:bg-primary-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary">
                  Discuss your project <ArrowUpRight className="h-4 w-4" />
                </Link>
                <Link href="/work" className="inline-flex min-h-14 items-center justify-center gap-2 rounded-full border border-zinc-300/90 bg-white/45 px-7 py-4 text-sm font-semibold text-ink transition duration-300 hover:-translate-y-0.5 hover:border-primary dark:border-zinc-700 dark:bg-white/[.03] dark:text-ivory">
                  Explore our services <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-zinc-300/70 pt-6 text-xs font-medium text-zinc-600 dark:border-zinc-700 dark:text-zinc-400">
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Strategy before execution</span>
                <span className="inline-flex items-center gap-2"><span className="h-1.5 w-1.5 rounded-full bg-primary" />Built around your goals</span>
              </div>
            </div>

            <div className="hero-visual" aria-label="A visual showing how strategy, digital presence and growth work together">
              <div className="hero-visual-topline"><span>THE BIGGER PICTURE</span><span className="hero-live-dot">CONNECTED</span></div>
              <div className="hero-visual-canvas">
                <div className="hero-visual-glow" />
                <div className="hero-visual-orbit hero-visual-orbit-one" />
                <div className="hero-visual-orbit hero-visual-orbit-two" />
                <div className="hero-core">
                  <span className="hero-core-mark">B.</span>
                  <span className="hero-core-label">YOUR BUSINESS</span>
                </div>
                <div className="hero-node hero-node-search"><span className="hero-node-icon"><Search className="h-4 w-4" /></span><span><b>Discovery</b><small>Search & visibility</small></span></div>
                <div className="hero-node hero-node-web"><span className="hero-node-icon"><Code2 className="h-4 w-4" /></span><span><b>Experience</b><small>Websites & design</small></span></div>
                <div className="hero-node hero-node-growth"><span className="hero-node-icon"><TrendingUp className="h-4 w-4" /></span><span><b>Growth</b><small>Marketing & insight</small></span></div>
                <span className="hero-visual-spark hero-spark-one" />
                <span className="hero-visual-spark hero-spark-two" />
                <span className="hero-visual-spark hero-spark-three" />
              </div>
              <div className="hero-visual-foot"><span>ONE CONNECTED DIGITAL PRESENCE</span><span>01 / 03</span></div>
            </div>
          </div>
        </section>

        {/* Customer problem first */}
        <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
          <div className="reveal-up">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">Sound familiar?</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl">Good businesses deserve to be easy to find.</h2>
            <p className="mt-4 text-sm leading-7 text-zinc-600 dark:text-zinc-400">A website should do more than sit online. It should explain what you offer, answer key questions and make the next step obvious.</p>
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
              <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">One connected online presence. One clear goal.</h2>
              <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">Your website, marketing and visuals should tell the same story and help customers feel confident taking the next step.</p>
            </div>
            <div className="mt-9 grid gap-4 md:grid-cols-3">
              {outcomes.map(({icon:Icon,title,copy},i)=><article key={title} className="home-benefit-card reveal-up group rounded-3xl border border-zinc-200 bg-ivory p-6 transition duration-300 hover:-translate-y-1 hover:border-primary hover:shadow-xl hover:shadow-zinc-900/5 dark:border-zinc-800 dark:bg-ink" style={{animationDelay:(i*100)+"ms"}}><span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary-dark transition duration-300 group-hover:rotate-[-5deg] group-hover:bg-primary group-hover:text-black dark:text-primary"><Icon className="h-5 w-5"/></span><h3 className="mt-5 font-display text-xl font-extrabold">{title}</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{copy}</p></article>)}
            </div>
          </div>
        </section>

        {/* Service detail cards retained, with simpler copy around them */}
        <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="max-w-2xl reveal-up">
            <span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">What we do</span>
            <h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Practical digital services for your next stage of growth.</h2>
            <p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">Start with the problem you need to solve. We will help you choose the right service and a sensible plan.</p>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-3">
            {AGENCY_SERVICES.map((svc,idx)=>{
              const Icon = idx===0 ? Code2 : idx===1 ? TrendingUp : Palette;
              return <article key={svc.id} className={`home-service-card reveal-up group flex flex-col rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${svc.badge ? "border-primary bg-ink text-ivory shadow-lg shadow-primary/10" : "border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-900/70"}`}>
                <div className="flex items-center justify-between"><span className={`inline-flex items-center gap-2 font-mono text-[11px] font-bold uppercase tracking-wider ${svc.badge?"text-primary":"text-zinc-500 dark:text-zinc-400"}`}><Icon className="h-4 w-4 text-primary"/>{idx===0?"Websites":idx===1?"Marketing":"Design"}</span>{svc.badge&&<span className="rounded-full bg-primary px-3 py-1 text-[10px] font-bold text-black">Popular</span>}</div>
                <h3 className="mt-5 font-display text-xl font-extrabold leading-snug">{idx===0?"Websites & web applications":idx===1?"Digital marketing & SEO":"Design & user experience"}</h3>
                <p className={`mt-3 text-sm leading-6 ${svc.badge?"text-zinc-300":"text-zinc-600 dark:text-zinc-300"}`}>{idx===0?"Websites that explain your offer clearly, work smoothly on phones and make it easy for customers to contact you.":idx===1?"Help the right people discover your business through search, useful content and carefully planned campaigns.":"Create a consistent, professional experience across your website and marketing materials."}</p>
                <ul className="mt-5 space-y-2.5">{svc.features.slice(0,4).map(feature=><li key={feature} className={`flex gap-2.5 text-xs leading-5 ${svc.badge?"text-zinc-200":"text-zinc-600 dark:text-zinc-300"}`}><Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-primary"/>{feature}</li>)}</ul>
                <div className="mt-auto pt-7"><Link href={`/contact?service=${encodeURIComponent(svc.name)}`} className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-bold transition duration-300 ${svc.badge?"bg-primary text-black hover:bg-primary-dark":"bg-ink text-white hover:bg-zinc-700 dark:bg-ivory dark:text-ink dark:hover:bg-white"}`}>Discuss this service <ArrowUpRight className="h-4 w-4"/></Link></div>
              </article>;
            })}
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
            <div className="max-w-2xl"><span className="font-mono text-xs font-bold uppercase tracking-widest text-primary-dark dark:text-primary">How it works</span><h2 className="mt-3 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Know what happens next, at every stage.</h2><p className="mt-3 text-sm leading-7 text-zinc-600 dark:text-zinc-400">We agree on the goal, explain the work and keep you informed from start to finish.</p></div>
            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AGENCY_PROCESS.map((item,i)=><article key={item.step} className="home-process-card reveal-up rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900/60"><div className="flex items-center justify-between"><span className="font-display text-3xl font-black text-primary">{item.step}</span><span className="font-mono text-[10px] uppercase tracking-wider text-zinc-500">{item.week}</span></div><h3 className="mt-4 font-display text-lg font-bold">{item.title}</h3><p className="mt-2 text-sm leading-6 text-zinc-600 dark:text-zinc-400">{item.detail}</p></article>)}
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
              <div className="max-w-2xl"><span className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-wider text-primary"><Sparkles className="h-3.5 w-3.5"/> Let's make your next move count</span><h2 className="mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl">What would you like your business to do better online?</h2><p className="mt-4 text-sm leading-7 text-zinc-300">Tell us what is working, what is not and what you want to achieve. We will discuss the best next step with you.</p></div>
              <div className="flex shrink-0 flex-col gap-3 sm:flex-row lg:flex-col"><Link href="/contact" className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-bold text-black transition hover:-translate-y-1 hover:bg-primary-dark">Start a conversation <ArrowUpRight className="h-4 w-4"/></Link><Link href="/work" className="inline-flex items-center justify-center gap-2 rounded-full border border-zinc-600 px-7 py-3.5 text-sm font-bold text-ivory transition hover:border-primary">Explore our services</Link></div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
