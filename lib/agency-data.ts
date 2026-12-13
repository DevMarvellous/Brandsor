export type MockupVariant = "fintech" | "commerce" | "clinic";

export interface PodMember {
  id: "design" | "marketing" | "engineering";
  index: string;
  name: string;
  role: string;
  discipline: string;
  monogram: string;
  focus: string;
  deliverables: string[];
}

export interface StudioSprint {
  id: string;
  index: string;
  tag: string;
  name: string;
  badge?: string;
  timeline: string;
  summary: string;
  idealFor: string;
  deliverables: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface StudioConcept {
  slug: string;
  badge: "Studio Concept";
  title: string;
  category: string;
  industry: string;
  timeline: string;
  tagline: string;
  summary: string;
  challenge: string;
  approach: string;
  disciplineBreakdown: {
    design: string;
    marketing: string;
    engineering: string;
  };
  deliverables: string[];
  metrics: { label: string; value: string }[];
  mockupVariant: MockupVariant;
  palette: string[];
}

export interface StudioFaq {
  q: string;
  a: string;
}

export interface StudioProcessStep {
  step: string;
  phase: string;
  title: string;
  detail: string;
}

// Placeholder studio email cleanly noted for global agency inquiries
export const STUDIO_CONTACT = {
  email: "hello@brandsor.xyz",
  domain: "brandsor.xyz",
  responseTime: "Within 24 business hours",
  location: "Global Remote · Worldwide",
} as const;

export const STUDIO_POD: PodMember[] = [
  {
    id: "design",
    index: "01",
    name: "Design Lead",
    role: "Brand Identity & UI/UX Designer",
    discipline: "Visual Direction & Interface Craft",
    monogram: "DS",
    focus:
      "Shapes the visual authority of your brand—from typography, color architecture, and interface systems to high-converting ad creative that earns instant buyer trust.",
    deliverables: [
      "Brand identity systems & visual direction",
      "Desktop & mobile-first UI/UX architecture",
      "High-contrast ad creatives & pitch collateral",
    ],
  },
  {
    id: "marketing",
    index: "02",
    name: "Growth Lead",
    role: "Digital Marketer & Paid Acquisition",
    discipline: "Offer Positioning & Demand Capture",
    monogram: "MK",
    focus:
      "Translates your expertise into crisp positioning, high-intent Meta and Google Ads campaigns, and structured landing funnels built to turn cold clicks into qualified calls.",
    deliverables: [
      "Offer positioning & conversion messaging",
      "Meta & Google Ads campaign architecture",
      "Funnel analytics, testing & weekly lead reporting",
    ],
  },
  {
    id: "engineering",
    index: "03",
    name: "Marvellous",
    role: "Lead Web Engineer",
    discipline: "Frontend Architecture, Speed & Search",
    monogram: "MA",
    focus:
      "Engineers custom Next.js websites and campaign landing systems that load in around a second on mobile, wire pixel-perfect conversion tracking, and stay discoverable across Google and AI search.",
    deliverables: [
      "Custom Next.js & TypeScript web engineering",
      "Sub-1.5s Core Web Vitals & clean conversion tracking",
      "Technical SEO, structured schema & AI search readiness",
    ],
  },
];

export const STUDIO_SPRINTS: StudioSprint[] = [
  {
    id: "brand-conversion-site",
    index: "01",
    tag: "Design + Engineering",
    name: "Brand & High-Converting Website",
    timeline: "3–4 Weeks",
    summary:
      "A complete visual elevation and custom-engineered website built to command higher prices, load effortlessly on mobile, and turn serious visitors into booked inquiries.",
    idealFor:
      "Growing companies outgrowing dated templates or looking to elevate market credibility before scaling outreach.",
    deliverables: [
      "Visual identity refinement, typography & color system",
      "Conversion-focused copy structure & page hierarchy",
      "Custom Next.js build tuned for 95+ Lighthouse scores",
      "Technical SEO, structured JSON-LD & AI search readiness",
      "Direct CRM, email, and calendar lead routing",
    ],
    ctaLabel: "Scope This Sprint",
    ctaHref: "/contact?sprint=brand-website",
  },
  {
    id: "paid-ads-landing-engine",
    index: "02",
    tag: "Marketing + Engineering",
    name: "Paid Ads & Landing Page Engine",
    badge: "Fastest Pipeline",
    timeline: "2–3 Weeks",
    summary:
      "Focused Meta and Google acquisition paired with a purpose-built landing page and verified conversion tracking—so every ad dollar maps directly to real pipeline.",
    idealFor:
      "Teams with a proven offer who want predictable, measurable inbound leads instead of sending paid traffic to a slow homepage.",
    deliverables: [
      "Offer angle research & 3–5 ad creative concepts",
      "Dedicated mobile-first campaign landing page",
      "Meta Pixel, Conversions API & GA4 event verification",
      "Campaign launch architecture across Meta or Google",
      "Lead-focused performance dashboard & optimization",
    ],
    ctaLabel: "Build Your Funnel",
    ctaHref: "/contact?sprint=paid-ads-engine",
  },
  {
    id: "full-growth-pod",
    index: "03",
    tag: "All 3 Specialists",
    name: "Full 3-Person Growth Pod",
    timeline: "4–6 Weeks + Ongoing",
    summary:
      "Our flagship end-to-end engagement. Designer, Marketer, and Engineer collaborate from day one to align your brand perception, web platform, search visibility, and paid growth.",
    idealFor:
      "Ambitious founders launching a flagship product, entering new markets, or replacing three disconnected agencies with one senior team.",
    deliverables: [
      "Complete brand identity & modular web design system",
      "Multi-page custom Next.js website + campaign landers",
      "Full-funnel Meta & Google Ads strategy & creative kit",
      "Search & AI-search architecture (schema, sitemap, llms.txt)",
      "Direct async channel with all 3 senior leads—zero account managers",
    ],
    ctaLabel: "Partner With the Pod",
    ctaHref: "/contact?sprint=full-growth-pod",
  },
];

export const STUDIO_CONCEPTS: StudioConcept[] = [
  {
    slug: "kestrel-treasury",
    badge: "Studio Concept",
    title: "Kestrel Treasury — B2B Liquidity Platform & Acquisition Funnel",
    category: "Web Engineering + Brand UI + B2B Growth",
    industry: "B2B Fintech & Treasury",
    timeline: "4-Week Sprint Spec",
    tagline:
      "An institutional web presence and demo-qualification engine built for modern cross-border finance teams.",
    summary:
      "Designed and architected to demonstrate how high-trust B2B platforms replace dense feature tables with interactive product proof, crisp mobile speed, and frictionless demo qualification.",
    challenge:
      "B2B financial platforms routinely lose CFO and finance-lead buyers in the first ten seconds—either burying product value under abstract jargon or routing high-intent search clicks into bloated 12-field contact forms.",
    approach:
      "We paired restrained architectural dark-mode UI with live-feeling product telemetry above the fold, plain-English compliance cues, and a focused two-step demo booking flow aligned directly to LinkedIn and Search ad intent.",
    disciplineBreakdown: {
      design:
        "Dark architectural interface language with tabular monospace numerals, restrained gold action cues, and interactive dashboard framing that proves product maturity on sight.",
      marketing:
        "Segmented ad messaging for CFOs versus Operations leads, paired with a dedicated high-intent search landing page and objection-handling proof strips.",
      engineering:
        "Static-first Next.js architecture with zero-layout-shift SVG charting, crisp sub-second first paint, and server-verified conversion event tracking.",
    },
    deliverables: [
      "Institutional Visual Direction & Component System",
      "Interactive Product Showcase & Marketing Site",
      "LinkedIn & Search Ad Creative Angles",
      "2-Step Demo Qualification & Event Tracking",
    ],
    metrics: [
      { value: "99/100", label: "Target Lighthouse Performance" },
      { value: "< 1.0s", label: "Mobile First Contentful Paint" },
      { value: "2-Step", label: "Qualified Demo Booking Flow" },
      { value: "3 Ad Angles", label: "CFO & Ops Paid Creative Variants" },
    ],
    mockupVariant: "fintech",
    palette: ["#0A0F1A", "#141D2E", "#F2A900", "#F8FAFC"],
  },
  {
    slug: "atelier-solara",
    badge: "Studio Concept",
    title: "Atelier Solara — Specialty Coffee D2C Flagship & Paid Social Kit",
    category: "Brand Direction + Storefront UX + Paid Social",
    industry: "Consumer Goods & Hospitality",
    timeline: "3-Week Sprint Spec",
    tagline:
      "Tactile packaging hierarchy, thumb-first mobile product storytelling, and cohesive Meta ad creative for modern D2C brands.",
    summary:
      "A flagship consumer brand exploration aligning packaging typography, high-contrast mobile product cards, and scroll-stopping Reels creative into a single unified purchase journey.",
    challenge:
      "Direct-to-consumer brands frequently experience steep drop-offs between social ads and product pages when visual tone breaks, subscription benefits feel buried, and mobile product pages lag on cellular connections.",
    approach:
      "We designed a warm, high-contrast editorial system where the Meta ad visual language flows seamlessly into a fast mobile storefront—leading with clear tasting notes, transparent subscription savings, and one-thumb cart actions.",
    disciplineBreakdown: {
      design:
        "Warm espresso and oat-alabaster palette, crisp editorial typography, custom tin/packaging visual hierarchy, and thumb-zone mobile commerce ergonomics.",
      marketing:
        "Three distinct Meta Reels & Stories creative hooks (origin craft, freshness guarantee, subscription savings) mapped directly to matching landing copy.",
      engineering:
        "Image-optimized storefront shell engineered for cellular speed, instant variant switching, and clean AddToCart + Purchase Conversions API instrumentation.",
    },
    deliverables: [
      "Packaging & Editorial Brand System",
      "Mobile-First Product & Subscription UX",
      "Meta Reels & Carousel Ad Creative Kit",
      "Conversions API & Checkout Event Spec",
    ],
    metrics: [
      { value: "98/100", label: "Mobile Storefront Speed Target" },
      { value: "< 1.1s", label: "Cellular Product Page Load" },
      { value: "WCAG AA+", label: "Contrast Across Light & Dark UI" },
      { value: "4 Formats", label: "Unified Web, Packaging & Ad Kit" },
    ],
    mockupVariant: "commerce",
    palette: ["#1B130F", "#FAF6F0", "#D96B27", "#786457"],
  },
  {
    slug: "meridian-health",
    badge: "Studio Concept",
    title: "Meridian Health — Private Clinic Brand & Patient Booking Engine",
    category: "UI/UX Design + Conversion Site + Local & AI Search",
    industry: "Private Healthcare & Diagnostics",
    timeline: "3-Week Sprint Spec",
    tagline:
      "Calm clinical authority paired with a guided 3-step appointment booking experience and structured local discovery.",
    summary:
      "Built to illustrate how modern clinics and high-trust advisory practices replace cluttered directories and phone-only booking with serene visual clarity and measurable patient acquisition.",
    challenge:
      "Private healthcare and specialist practices often rely on outdated websites that fail to reassure first-time patients, hide appointment availability, and miss high-intent Google and AI-assistant searches.",
    approach:
      "We combined serene botanical-slate visual restraint with an immediate 3-step booking intake right in the hero, transparent clinician cues, and clean structured data so both search engines and patients get answers instantly.",
    disciplineBreakdown: {
      design:
        "Calm porcelain and deep-slate palette with accessible typography, reassuring clinician profiles, and a zero-clutter patient intake card.",
      marketing:
        "High-intent Google Search campaign structure targeting treatment-ready queries, paired with clear trust signals and fast callback expectations.",
      engineering:
        "Accessible, keyboard-navigable booking flow with structured MedicalClinic & FAQ schema, fast mobile performance, and verified lead-source attribution.",
    },
    deliverables: [
      "Calm Clinical Identity & Visual Hierarchy",
      "3-Step Guided Patient Booking Interface",
      "Google Search Campaign & Landing Architecture",
      "Local SEO & AI Search Structured Schema",
    ],
    metrics: [
      { value: "99/100", label: "Accessibility & Speed Target" },
      { value: "< 1.1s", label: "Mobile First Paint Target" },
      { value: "3-Step", label: "Guided Appointment Intake Flow" },
      { value: "100%", label: "Tracked Call & Form Attribution" },
    ],
    mockupVariant: "clinic",
    palette: ["#0E1715", "#F4F6F4", "#2A6F5B", "#C89B3C"],
  },
];

export const STUDIO_PROCESS: StudioProcessStep[] = [
  {
    step: "01",
    phase: "Days 1–4",
    title: "Teardown & Growth Blueprint",
    detail:
      "All three leads audit your brand perception, website speed, and acquisition funnel together—delivering one clear sprint roadmap before any pixels or code move.",
  },
  {
    step: "02",
    phase: "Week 1–2",
    title: "Visual Direction & Messaging",
    detail:
      "Our Designer and Marketer lock your interface hierarchy, visual system, conversion copy, and ad angles in parallel so design and demand reinforce each other.",
  },
  {
    step: "03",
    phase: "Weeks 2–4",
    title: "Engineering, Tracking & Search",
    detail:
      "Our Engineer ships your custom Next.js build, optimizes mobile performance, wires verified pixel and analytics events, and structures technical SEO and AI search readiness.",
  },
  {
    step: "04",
    phase: "Launch & Scale",
    title: "Go Live & Optimize Pipeline",
    detail:
      "We launch cleanly with full asset ownership in your hands—then optionally stay on to run paid acquisition, test creative angles, and compound conversion rate.",
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    q: "How is Brandsor different from a traditional agency or solo freelancers?",
    a: "Instead of hiring three disconnected freelancers or paying an agency layer of account managers, you work directly with our 3-person senior pod: one Lead Engineer, one Brand & UI/UX Designer, and one Digital Marketer. Strategy, visual craft, code, and paid acquisition move in lockstep from day one.",
  },
  {
    q: "What do I actually get in the Free 3-Minute Video Teardown?",
    a: "Send us your website, landing page, or active ad link. Within 48 hours, our pod records a concise, custom video walking through the top three visual, messaging, and technical fixes that will immediately lift buyer trust and lead conversion—yours to keep with zero obligation.",
  },
  {
    q: "Do you work with companies outside your time zone?",
    a: "Yes. Brandsor is a global remote studio partnering with founders and teams across North America, the UK, Europe, and Africa. We run crisp async Loom updates alongside scheduled live milestones that fit cleanly into your calendar.",
  },
  {
    q: "How are engagements scoped and priced?",
    a: "Because a focused landing-page-and-ads engine requires a very different scope from a full brand and multi-page web build, we quote fixed sprint proposals after reviewing your goals. Share a quick brief on our Contact page and we will reply with clear deliverables, timeline, and investment within 24 hours.",
  },
  {
    q: "Do we keep full ownership of our website, design files, and ad accounts?",
    a: "Always. Upon completion, 100% of the source code repository, domain configuration, design assets, and advertising accounts live directly under your company's ownership.",
  },
];

export function getConceptBySlug(slug: string): StudioConcept | undefined {
  return STUDIO_CONCEPTS.find((c) => c.slug === slug);
}
