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

// Official Brandsor studio email for global inquiries
export const STUDIO_CONTACT = {
  email: "brandsorhq@gmail.com",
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
      "Shapes how customers see your business—from your logo, colors, and website layout to scroll-stopping ad visuals and AI promo video art direction.",
    deliverables: [
      "Brand identity systems & visual guidelines",
      "Desktop & mobile-first website UI/UX design",
      "Ad creatives & visual direction for AI promo videos",
    ],
  },
  {
    id: "marketing",
    index: "02",
    name: "Growth Lead",
    role: "Digital Marketer, AI Video & Paid Ads",
    discipline: "Offer Positioning, AI Video & Demand",
    monogram: "MK",
    focus:
      "Turns your offer into clear messaging, high-converting AI promo videos, and targeted Meta and Google Ads campaigns built to bring in steady inquiries.",
    deliverables: [
      "Customer-focused offer copy & ad hooks",
      "AI promo video scripts, concepts & ad creatives",
      "Meta & Google Ads setup, testing & weekly lead reports",
    ],
  },
  {
    id: "engineering",
    index: "03",
    name: "Marvellous",
    role: "Lead Web Engineer",
    discipline: "Custom Websites, Speed & Search",
    monogram: "MA",
    focus:
      "Builds custom Next.js websites and campaign landing pages that load fast on mobile, track every lead accurately, and show up cleanly on Google and AI search.",
    deliverables: [
      "Custom Next.js & TypeScript website engineering",
      "Fast mobile performance & verified conversion tracking",
      "Google SEO, structured schema & AI search readiness",
    ],
  },
];

export const STUDIO_SPRINTS: StudioSprint[] = [
  {
    id: "brand-website-sprint",
    index: "01",
    tag: "Brand + Website + Search",
    name: "Brand & Website Sprint",
    timeline: "3–4 Weeks",
    summary:
      "Look credible at first glance and turn more visitors into paying inquiries. We design your brand, build a fast custom website, and set up Google and AI search so buyers find you easily.",
    idealFor:
      "Businesses outgrowing an outdated template or looking to raise perceived value before scaling sales and outreach.",
    deliverables: [
      "Brand identity system (logo direction, colors, typography & visual style)",
      "Plain-English, customer-focused page copy and layout structure",
      "Custom Next.js website built for fast mobile loading (95+ Lighthouse target)",
      "Google SEO, structured schema & AI search setup (llms.txt)",
      "Direct lead routing to your email, CRM, or booking calendar",
    ],
    ctaLabel: "Scope This Sprint",
    ctaHref: "/contact?sprint=brand-website",
  },
  {
    id: "ai-video-paid-ads-kit",
    index: "02",
    tag: "AI Video + Paid Ads",
    name: "AI Video & Paid Ads Kit",
    badge: "Fastest Pipeline",
    timeline: "2–3 Weeks",
    summary:
      "Get studio-grade AI promo videos, matching ad creatives, a dedicated campaign landing page, and tracked Meta & Google Ads—built to turn ad spend into real leads.",
    idealFor:
      "Businesses with a proven product or service that want steady inbound leads without hiring a full film crew or sending clicks to a slow homepage.",
    deliverables: [
      "Custom AI promo videos and short-form ad creatives (Reels, Shorts, TikTok)",
      "High-contrast static ad creatives and tested offer hooks",
      "Dedicated mobile-first campaign landing page built to convert",
      "Meta & Google Ads setup with verified Pixel, CAPI, and GA4 tracking",
      "Weekly lead-focused reporting and campaign optimization",
    ],
    ctaLabel: "Build Your Ads Kit",
    ctaHref: "/contact?sprint=ai-video-ads",
  },
  {
    id: "full-brandsor-growth-partner",
    index: "03",
    tag: "All 4 Capabilities",
    name: "Full Brandsor Growth Partner",
    timeline: "4–6 Weeks + Ongoing",
    summary:
      "Our complete end-to-end partnership uniting all four capabilities—Brand Design, Custom Website, AI Promo Videos, and Paid Ads—under one accountable senior team.",
    idealFor:
      "Founders launching a flagship offer, entering a new market, or replacing disconnected freelancers with one cohesive growth team.",
    deliverables: [
      "Complete brand identity and reusable website design system",
      "Custom multi-page Next.js website plus campaign landing pages",
      "AI promo video suite and fresh ad creatives for paid social",
      "Full Meta & Google Ads management with verified lead attribution",
      "Google SEO & AI search architecture with direct access to all 3 leads",
    ],
    ctaLabel: "Partner With Brandsor",
    ctaHref: "/contact?sprint=full-growth-partner",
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
    title: "Audit & Action Plan",
    detail:
      "All three leads review your brand, website speed, and ad funnel together—delivering one clear roadmap before any design, video, or code work begins.",
  },
  {
    step: "02",
    phase: "Weeks 1–2",
    title: "Brand, Copy & AI Promo Videos",
    detail:
      "Our Designer and Marketer build your visual system, plain-English page copy, ad creatives, and AI promo videos in parallel so every touchpoint matches.",
  },
  {
    step: "03",
    phase: "Weeks 2–4",
    title: "Website, Tracking & Search",
    detail:
      "Our Engineer builds your custom Next.js website or landing page, tunes mobile speed, verifies Meta and Google conversion tracking, and sets up Google and AI search.",
  },
  {
    step: "04",
    phase: "Launch & Scale",
    title: "Go Live & Grow Leads",
    detail:
      "We launch smoothly and hand over full ownership of every file—then optionally stay on to run your paid ads, produce fresh AI promo videos, and improve conversion rates.",
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    q: "How is Brandsor different from a traditional agency or solo freelancers?",
    a: "Instead of managing three separate freelancers or paying for layers of account managers, you work directly with our 3-person senior pod: a Brand & UI/UX Designer, a Digital Marketer, and a Lead Web Engineer. Your brand, website, AI promo videos, and paid ads are built together from day one.",
  },
  {
    q: "What do I actually get in the Free 3-Minute Video Teardown?",
    a: "Send us your website, landing page, or active ad link. Within 48 hours, our team records a short, custom video walking through the top three design, messaging, video, or speed fixes that can lift buyer trust and leads—yours to keep with zero obligation.",
  },
  {
    q: "Do you work with businesses outside your time zone?",
    a: "Yes. Brandsor is a global remote studio working with founders and teams across North America, the UK, Europe, and Africa. We share clear async video updates alongside scheduled calls that fit your calendar.",
  },
  {
    q: "How are projects scoped and priced?",
    a: "Because an AI Video & Paid Ads Kit has a very different scope from a full Brand & Website Sprint or ongoing Growth Partner plan, we quote fixed proposals after reviewing your goals. Share a quick brief on our Contact page and we will reply within 24 business hours with clear deliverables, timeline, and pricing.",
  },
  {
    q: "Do we keep full ownership of our website, videos, design files, and ad accounts?",
    a: "Always. Once completed, 100% of your website source code, domain setup, brand design files, AI promo videos, and advertising accounts belong directly to your business.",
  },
];

export function getConceptBySlug(slug: string): StudioConcept | undefined {
  return STUDIO_CONCEPTS.find((c) => c.slug === slug);
}
