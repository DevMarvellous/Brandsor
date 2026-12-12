export type CapabilityKind = "Core Service" | "Studio Concept";

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  kind: CapabilityKind;
  category: string;
  year: string;
  timeline: string;
  tagline: string;
  heroBg: string;
  heroAccent: string;
  heroInk: string;
  challenge: string;
  strategy: string;
  execution: string;
  outcomes: { metric: string; label: string }[];
  deliverables: string[];
  palette: { name: string; hex: string; role: string }[];
  typography: { display: string; body: string; pairingNote: string };
  beforePoints: string[];
  afterPoints: string[];
}

export const AGENCY_SERVICES = [
  {
    id: "web-development",
    tag: "01 · Engineering",
    name: "Web Development & Conversion Sites",
    timeline: "2–5 Weeks",
    summary:
      "Fast, mobile-first business websites, landing pages, and custom web apps engineered to load in under 2 seconds and turn visitors into real inquiries.",
    bestFor: "Businesses tired of slow templates, broken forms, or sites that look unprofessional on phones.",
    features: [
      "Custom Next.js / modern web design built for mobile speed",
      "Clear conversion copywriting & structured lead capture",
      "Direct WhatsApp, booking calendar & email lead routing",
      "Technical SEO, Core Web Vitals & clean analytics setup",
      "100% ownership of your code, domain & hosting",
    ],
  },
  {
    id: "digital-marketing",
    tag: "02 · Growth & Acquisition",
    name: "Digital Marketing, Paid Ads & SEO / GEO",
    badge: "Growth Engine",
    timeline: "Ongoing or Campaign Sprint",
    summary:
      "Targeted Meta & Google Ads, conversion funnels, and modern SEO + AI Search (GEO / AEO) so qualified buyers actually find your business and book.",
    bestFor: "Brands that already deliver great value but struggle with consistent traffic, leads, and visibility.",
    features: [
      "Meta (Instagram / Facebook) & Google Ads campaign strategy",
      "Dedicated ad landing pages & conversion tracking setup",
      "Search Engine Optimization (SEO) + AI Search (GEO / AEO)",
      "Content direction, offer messaging & funnel optimization",
      "Clear weekly reporting focused on real leads, not vanity likes",
    ],
  },
  {
    id: "brand-uiux",
    tag: "03 · Visual Identity",
    name: "Brand Identity, UI/UX & Creative Design",
    timeline: "2–4 Weeks",
    summary:
      "Cohesive visual identity systems, UI/UX design, pitch decks, and social/motion creative so your business looks authoritative everywhere buyers see you.",
    bestFor: "Growing companies replacing inconsistent DIY graphics with a clean, trustworthy visual standard.",
    features: [
      "Logo refinement, color hierarchy & typography systems",
      "Website & app UI/UX design built for thumb-friendly reading",
      "High-trust sales decks, social templates & ad creatives",
      "Consistent visual rules your team can actually follow",
      "Flexible custom scope for local & global remote teams",
    ],
  },
];

// Honest Studio Concepts & Capability Blueprints (zero fabricated client claims)
export const AGENCY_CASE_STUDIES: CaseStudy[] = [];
export const AGENCY_PROCESS = [
  {
    step: "01",
    week: "Week 1",
    title: "Discovery, Audit & Strategy",
    detail:
      "We map your audience, find where your current website or marketing leaks trust, and agree on one clear roadmap before starting.",
  },
  {
    step: "02",
    week: "Week 2",
    title: "Design, Copy & Direction",
    detail:
      "We align your visual identity, page structure, messaging, and marketing angle so everything feels consistent on mobile and desktop.",
  },
  {
    step: "03",
    week: "Weeks 3–4",
    title: "Build, SEO / GEO & Tracking",
    detail:
      "We engineer your fast website, wire clean conversion tracking, set up SEO & AI Search (GEO/AEO) fundamentals, and test every form.",
  },
  {
    step: "04",
    week: "Launch+",
    title: "Launch & Growth Optimization",
    detail:
      "We go live cleanly, hand over full ownership, and optionally run ongoing digital marketing, paid ads, and conversion improvements.",
  },
];

export const AGENCY_FAQS = [
  {
    q: "What services does Brandsor offer?",
    a: "Brandsor is a global remote digital agency combining Web Development, Digital Marketing (Meta & Google Ads, funnels, SEO, GEO & AI Search), and Brand / UI-UX Design. You can hire us for one focused sprint or a complete web-and-growth setup.",
  },
  {
    q: "Where is Brandsor based, and do you work with international clients?",
    a: "We operate fully remote and work with businesses globally across the UK, US, Canada, Europe, and Africa. All discovery calls, updates, and handoffs run smoothly across time zones.",
  },
  {
    q: "How does pricing work?",
    a: "Every business is at a different stage, so we do not force a rigid one-size-fits-all dollar tier. Tell us your goals and current stage via our Scope Planner or Contact form, and we will send a fair, transparent custom quote tailored to your exact deliverables.",
  },
  {
    q: "Do you handle SEO and AI Search (GEO / AEO)?",
    a: "Yes. Every website we engineer ships with clean technical SEO, fast mobile load times, structured schema markup (JSON-LD), and clear plain-English content structured so Google, Bing, ChatGPT, Perplexity, and Gemini can accurately read and recommend your business.",
  },
  {
    q: "Do we keep full ownership of our website, domain, and ad accounts?",
    a: "100% yes. Your domain, website repository, design assets, and ad accounts belong directly to your business — zero lock-in.",
  },
  {
    q: "How fast can we launch?",
    a: "Focused landing pages, audits, or marketing campaign setups typically launch in 1–2 weeks. Full custom websites and brand systems usually wrap in 3–5 weeks depending on scope.",
  },
];

export interface AuditQuestion {
  id: string;
  category: "Clarity" | "Visual Trust" | "Mobile Speed" | "SEO & Marketing" | "Lead Capture";
  question: string;
  fixHint: string;
}

export const AUDIT_QUESTIONS: AuditQuestion[] = [
  {
    id: "q1",
    category: "Clarity",
    question: "Can a cold stranger tell what you sell and who it is for within 5 seconds of landing?",
    fixHint: "Replace vague slogans at the top of your homepage with a plain 1-sentence outcome headline.",
  },
  {
    id: "q2",
    category: "Clarity",
    question: "Does your copy explain clear business outcomes instead of confusing industry jargon?",
    fixHint: "Rewrite service sections around the exact customer problems you solve in everyday language.",
  },
  {
    id: "q3",
    category: "Visual Trust",
    question: "Do your website, social graphics, and ad creatives share consistent colors and typography?",
    fixHint: "Standardize on one cohesive color palette and font pairing across web and social.",
  },
  {
    id: "q4",
    category: "Visual Trust",
    question: "Does your website look credible enough to justify your prices to a first-time buyer?",
    fixHint: "Clean up layout spacing, remove stock clutter, and display transparent process and FAQs.",
  },
  {
    id: "q5",
    category: "Mobile Speed",
    question: "Does your homepage load cleanly in under 3 seconds on mobile data without office Wi-Fi?",
    fixHint: "Compress heavy images, strip bloated scripts, and optimize mobile first paint.",
  },
  {
    id: "q6",
    category: "Mobile Speed",
    question: "Are headlines, menus, and buttons effortless to read and tap with one thumb on a phone?",
    fixHint: "Increase mobile button tap targets and eliminate awkward horizontal overflow.",
  },
  {
    id: "q7",
    category: "SEO & Marketing",
    question: "Does your site show up clearly on Google and AI Search tools (ChatGPT, Gemini, Perplexity) when buyers search your service?",
    fixHint: "Add structured metadata, FAQ schema, clear service pages, and an llms.txt summary.",
  },
  {
    id: "q8",
    category: "SEO & Marketing",
    question: "If you run Meta or Google Ads, do clicks land on a dedicated page with conversion tracking?",
    fixHint: "Route ad traffic to a focused campaign landing page with verified pixel & event tracking.",
  },
  {
    id: "q9",
    category: "Lead Capture",
    question: "Do you guide visitors toward ONE obvious next step instead of 5 competing buttons?",
    fixHint: "Pick one flagship CTA across your navbar and hero (Book Call, Free Audit, or WhatsApp).",
  },
  {
    id: "q10",
    category: "Lead Capture",
    question: "Have you tested your own contact form this month and confirmed inquiries actually arrive fast?",
    fixHint: "Verify your form database + email notifications so zero leads fail silently.",
  },
];

export const ESTIMATOR_BASE_OPTIONS = [
  {
    id: "website",
    name: "Conversion Website / Landing Page",
    desc: "Fast mobile-first website engineered with clean copy, SEO/GEO fundamentals & lead routing",
    weeks: 3,
  },
  {
    id: "marketing",
    name: "Digital Marketing, Paid Ads & Funnel",
    desc: "Meta / Google Ads strategy, conversion landing page, tracking setup & lead generation",
    weeks: 2,
  },
  {
    id: "full-growth",
    name: "Website + Digital Marketing + Branding",
    desc: "Complete agency engagement combining visual direction, custom site, SEO/GEO & paid acquisition",
    weeks: 5,
  },
  {
    id: "brand-uiux",
    name: "Brand Identity & UI/UX Design",
    desc: "Cohesive visual identity, UI/UX design system, pitch decks & ad creative templates",
    weeks: 3,
  },
];

export const ESTIMATOR_ADDONS = [
  { id: "seo-geo", label: "Intense SEO, GEO & AI Search Optimization (Schema + llms.txt)", addWeeks: 1 },
  { id: "paid-ads", label: "Meta / Google Ads Campaign Setup & Pixel Tracking", addWeeks: 1 },
  { id: "interactive-tool", label: "Interactive Lead Magnet (Audit Quiz or Scope Tool)", addWeeks: 1 },
  { id: "creative-kit", label: "Social Ad Creatives & Pitch Deck Design", addWeeks: 1 },
];

export const ESTIMATOR_TIMELINES = [
  { id: "asap", label: "ASAP / Priority Sprint", weekDelta: -1 },
  { id: "standard", label: "Standard 3–5 Week Pace", weekDelta: 0 },
  { id: "flexible", label: "Flexible / Exploring Options", weekDelta: 1 },
];

export interface DemoBrandPortal {
  slug: string;
  brandName: string;
  tagline: string;
  industry: string;
  updatedAt: string;
  heroBg: string;
  heroAccent: string;
  heroInk: string;
  markSvg: string;
  summary: string;
  colors: { name: string; hex: string; role: string; usage: string }[];
  fonts: {
    display: string;
    body: string;
    mono: string;
    sampleHeadline: string;
    sampleBody: string;
  };
  voiceRules: string[];
  dos: string[];
  donts: string[];
}

export const DEMO_BRAND_PORTALS: DemoBrandPortal[] = [
  {
    slug: "solara-roasters",
    brandName: "Solara Roasters",
    tagline: "Single-origin warmth, roasted daily.",
    industry: "Specialty Coffee Concept",
    updatedAt: "Studio Concept",
    heroBg: "#1F140E",
    heroAccent: "#E07A38",
    heroInk: "#FFF9F2",
    markSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="20" fill="#E07A38"/><circle cx="40" cy="40" r="21" stroke="#1F140E" stroke-width="5"/><path d="M40 19C34 29 34 51 40 61" stroke="#1F140E" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    summary:
      "Internal studio concept demonstrating how approved logos, color codes, and voice guidelines can live in one clean link.",
    colors: [
      { name: "Espresso Ink", hex: "#1F140E", role: "Primary", usage: "Primary text, dark backgrounds, headers" },
      { name: "Oat Crema", hex: "#FFF9F2", role: "Canvas", usage: "Labels, light web sections, cards" },
      { name: "Terracotta Bloom", hex: "#E07A38", role: "Accent", usage: "Buttons, badges, highlights" },
      { name: "Warm Clay", hex: "#A88B73", role: "Muted", usage: "Borders and supporting copy" },
    ],
    fonts: {
      display: "Plus Jakarta Sans (Bold 800)",
      body: "Inter (Regular / Medium)",
      mono: "JetBrains Mono",
      sampleHeadline: "Bright citrus. Velvet cocoa finish.",
      sampleBody: "Every product card leads with plain taste cues before origin specs.",
    },
    voiceRules: [
      "Describe products in plain everyday language.",
      "Keep mobile headlines under 6 words.",
      "Maintain warm confidence without exclamation overload.",
    ],
    dos: [
      "Keep clear breathing room around the primary mark.",
      "Maintain high contrast on dark and light cards.",
    ],
    donts: [
      "Never stretch or add heavy drop shadows to the mark.",
      "Never mix unrelated neon colors into campaigns.",
    ],
  },
];
