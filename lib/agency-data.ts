export type CaseStudyKind = "Client Project" | "Studio Concept";

export interface CaseStudy {
  slug: string;
  title: string;
  client: string;
  kind: CaseStudyKind;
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

export const AGENCY_CASE_STUDIES: CaseStudy[] = [
  {
    slug: "faadey-couture",
    title: "Luxury Fashion Identity & Diaspora Storefront",
    client: "Faadey Couture",
    kind: "Client Project",
    category: "Brand Direction + Conversion Website",
    year: "2026",
    timeline: "4 Weeks",
    tagline:
      "Replaced a slow catalog site and messy Instagram DM back-and-forth with an editorial mobile lookbook built for UK & US buyers.",
    heroBg: "#12100E",
    heroAccent: "#D4A359",
    heroInk: "#FAF7F2",
    challenge:
      "International shoppers in London and Houston wanted clean photography, sizing clarity, and instant confidence. Slow loading pages and 'DM for price' replies meant serious buyers bounced overnight across time zones.",
    strategy:
      "Paired a quiet luxury editorial visual system with zero-friction mobile browsing. Instead of forcing a complex multi-step cart, every collection opens fast on phone data and builds a pre-filled WhatsApp order note in one tap.",
    execution:
      "Designed cohesive neutral-and-gold visual framing, typography hierarchy, compressed editorial photography grids, fast lookbook filtering, and a 10-second mobile admin upload workflow so new arrivals go live straight from a phone.",
    outcomes: [
      { metric: "< 1.0s", label: "Mobile lookbook load speed on typical phone data" },
      { metric: "1-Tap", label: "Pre-filled WhatsApp order summary for diaspora buyers" },
      { metric: "10 sec", label: "Staff time to publish new collection photos from mobile" },
    ],
    deliverables: [
      "Editorial Typography & Color Direction",
      "High-Speed Mobile Lookbook Web App",
      "1-Tap WhatsApp Order Configurator",
      "Diaspora Shipping & Sizing UX Architecture",
    ],
    palette: [
      { name: "Atelier Ink", hex: "#12100E", role: "Primary background & headers" },
      { name: "Warm Linen", hex: "#FAF7F2", role: "Editorial canvas" },
      { name: "Burnished Brass", hex: "#D4A359", role: "Accent marks & CTAs" },
      { name: "Stone Taupe", hex: "#8C8275", role: "Supporting metadata" },
    ],
    typography: {
      display: "Plus Jakarta Sans",
      body: "Inter",
      pairingNote: "Clean wide-tracked caps for garment titles paired with crisp neutral body proportions.",
    },
    beforePoints: [
      "Heavy unresized images stalling mobile browsers",
      "Overseas buyers stuck waiting 12+ hours for DM replies",
      "Inconsistent product card framing across social & web",
    ],
    afterPoints: [
      "Sub-second editorial lookbook built for thumb browsing",
      "Clear garment details and instant WhatsApp order summary",
      "Cohesive visual presence ready for UK & US shoppers",
    ],
  },
  {
    slug: "fraogo-logistics",
    title: "Courier Brand System & Tracking Experience",
    client: "Fraogo Logistics",
    kind: "Client Project",
    category: "Brand System + Client Portal UI",
    year: "2026",
    timeline: "5 Weeks",
    tagline:
      "Unified the visual credibility of a multi-zone logistics provider while replacing repetitive chat status checks with self-serve tracking.",
    heroBg: "#0B192C",
    heroAccent: "#F2A900",
    heroInk: "#F8FAFC",
    challenge:
      "Businesses trust logistics partners based on visible orderliness. Fraogo was growing fast, yet manual invoices and scattered WhatsApp status inquiries made daily operations look reactive rather than systematic.",
    strategy:
      "Treated the customer-facing portal as the centerpiece of the brand identity. Every tracking screen, status badge, and PDF receipt shares the exact same disciplined navy, amber, and monospace visual language.",
    execution:
      "Built a unified brand palette, crisp status-tracking interface across 11 delivery zones, branded 1-click PDF receipts, and self-serve tracking links customers can open anytime without calling dispatch.",
    outcomes: [
      { metric: "85%", label: "Drop in repetitive 'Where is my order?' phone & chat checks" },
      { metric: "15+ hrs", label: "Weekly operational team hours reclaimed from manual chats" },
      { metric: "< 1 min", label: "Time required to generate branded client invoices" },
    ],
    deliverables: [
      "Logistics Brand Visual Language",
      "Self-Serve Shipment Tracking Interface",
      "Branded 1-Click PDF Invoice Layout",
      "Multi-Zone Rate & Status Components",
    ],
    palette: [
      { name: "Transit Navy", hex: "#0B192C", role: "Primary authority surface" },
      { name: "Signal Amber", hex: "#F2A900", role: "Active status & primary action" },
      { name: "Waybill White", hex: "#F8FAFC", role: "Clean document background" },
      { name: "Dispatch Slate", hex: "#475569", role: "Secondary specs" },
    ],
    typography: {
      display: "Plus Jakarta Sans",
      body: "JetBrains Mono + Inter",
      pairingNote: "Tabulated monospace tracking codes make shipment IDs and receipts scannable at a glance.",
    },
    beforePoints: [
      "Manual invoice formatting slowing down daily dispatch",
      "Dozens of daily chat interruptions asking for rider ETAs",
      "Plain unbranded updates lacking enterprise credibility",
    ],
    afterPoints: [
      "Instant self-serve tracking links trusted by B2B clients",
      "Consistent dark-navy & amber identity on web and PDFs",
      "Clean branded invoices delivered in under a minute",
    ],
  },
  {
    slug: "solara-roasters",
    title: "Specialty Coffee Packaging & D2C Identity",
    client: "Solara Roasters",
    kind: "Studio Concept",
    category: "Brand Identity + Packaging System",
    year: "2026",
    timeline: "3 Weeks",
    tagline:
      "Warm architectural packaging, roast-profile badges, and a direct subscription storefront built to command shelf authority.",
    heroBg: "#1F140E",
    heroAccent: "#E07A38",
    heroInk: "#FFF9F2",
    challenge:
      "Specialty food and coffee brands often fall into either cluttered artisan labels or sterile minimalism. The goal was to craft a tactile identity recognizable from across a cafe bar and legible at phone screen sizes.",
    strategy:
      "Anchored the identity on bold typographic origin stamps, warm terracotta and crema contrast, and a repeatable packaging grid that adapts cleanly across bags, tin canisters, and web product cards.",
    execution:
      "Designed custom wordmark lockups, 4-color roast family palette, typographic tasting-note cards, D2C product layout, and a live shareable Brand Portal for retail stockists and baristas.",
    outcomes: [
      { metric: "4 SKUs", label: "Modular roast packaging grid scaled cleanly" },
      { metric: "AA+", label: "Readable label contrast on both kraft bags and mobile" },
      { metric: "Live", label: "Interactive Brand Portal included in /brand-portal showcase" },
    ],
    deliverables: [
      "Wordmark & Monogram Suite",
      "Packaging Grid & Roast Stamp System",
      "D2C Subscription Landing Concept",
      "Interactive Client Brand Portal",
    ],
    palette: [
      { name: "Espresso Roast", hex: "#1F140E", role: "Primary ground & bold type" },
      { name: "Oat Crema", hex: "#FFF9F2", role: "Canvas & label paper" },
      { name: "Terracotta Bloom", hex: "#E07A38", role: "Roast accent & highlight" },
      { name: "Warm Clay", hex: "#A88B73", role: "Tasting notes & rules" },
    ],
    typography: {
      display: "Plus Jakarta Sans",
      body: "Inter",
      pairingNote: "Heavy geometric display weights balanced by calm tabular flavor descriptors.",
    },
    beforePoints: [
      "Generic stock stickers indistinguishable on retail shelves",
      "Inconsistent tasting notes across social and packaging",
      "Zero centralized kit for wholesale stockists",
    ],
    afterPoints: [
      "Unmistakable warm packaging grid built around clear origin tags",
      "Unified desktop and mobile D2C storefront hierarchy",
      "Stockists grab official logos and print colors in one click",
    ],
  },
  {
    slug: "verve-estates",
    title: "Real Estate Brand System & Buyer Qualification Site",
    client: "Verve Estates",
    kind: "Studio Concept",
    category: "Full Rebrand + Lead Funnel",
    year: "2026",
    timeline: "4 Weeks",
    tagline:
      "Positioned a modern property advisory to win diaspora investors with transparent inspection booking instead of noisy social flyers.",
    heroBg: "#0D1512",
    heroAccent: "#C8A45D",
    heroInk: "#F6F5F0",
    challenge:
      "Property agencies frequently look chaotic online, drowning high-net-worth diaspora buyers in loud promotional flyers and forcing endless WhatsApp questions before anyone books an inspection.",
    strategy:
      "Replaced flyer clutter with architectural calm: deep forest slate, brushed brass gold, clean property specification sheets, and a 3-question inspection qualifier that builds seriousness before the call.",
    execution:
      "Created the complete property advisory identity, investor dossier templates, mobile inspection funnel, and a live Client Brand Portal so partner brokers stay visually consistent across every listing.",
    outcomes: [
      { metric: "3-Step", label: "Guided inspection pre-qualification before booking" },
      { metric: "Live", label: "Interactive Client Brand Portal built for broker teams" },
      { metric: "0 Clutter", label: "Structured spec sheets replacing noisy social flyers" },
    ],
    deliverables: [
      "Property Advisory Identity & Monogram",
      "Listing Dossier & Brochure Grid",
      "Mobile Inspection Funnel Wireframe",
      "Broker Brand Guidelines Portal",
    ],
    palette: [
      { name: "Deep Cypress", hex: "#0D1512", role: "Architectural dark canvas" },
      { name: "Limestone", hex: "#F6F5F0", role: "Clean dossier surface" },
      { name: "Brushed Brass", hex: "#C8A45D", role: "Prestige trim & buttons" },
      { name: "Muted Sage", hex: "#5C6B63", role: "Property metadata" },
    ],
    typography: {
      display: "Plus Jakarta Sans",
      body: "Inter",
      pairingNote: "Measured whitespace and disciplined hairline dividers communicate institutional trust.",
    },
    beforePoints: [
      "Loud promotional flyers lowering perceived property value",
      "Unqualified inspection inquiries wasting agent afternoons",
      "Every partner broker using mismatched fonts and cropped logos",
    ],
    afterPoints: [
      "Calm architectural visual language buyers trust with serious capital",
      "Guided inspection flow collecting budget & timeline upfront",
      "Partner brokers pull approved logos and colors from one link",
    ],
  },
];

export interface AgencyPackage {
  id: string;
  name: string;
  badge?: string;
  timeline: string;
  priceUsd: string;
  priceNgn: string;
  summary: string;
  bestFor: string;
  features: string[];
}

export const AGENCY_PACKAGES: AgencyPackage[] = [
  {
    id: "brand-sprint",
    name: "Brand Foundation Sprint",
    timeline: "2–3 Weeks",
    priceUsd: "$1,200+",
    priceNgn: "₦1.8M+",
    summary:
      "Turn an inconsistent DIY look into a sharp, cohesive visual identity ready for social, decks, and print.",
    bestFor: "Founders launching new offers or fixing mismatched logos, colors, and pitch decks.",
    features: [
      "Brand positioning & messaging clarity brief",
      "Primary logo, monogram & light/dark lockups",
      "Color palette, font hierarchy & contrast rules",
      "6 starter social / deck layout templates",
      "Permanent Live Client Brand Portal (brandsor.xyz/b/...)",
    ],
  },
  {
    id: "brand-and-web",
    name: "Brand + Conversion Website",
    badge: "Most Popular",
    timeline: "4–6 Weeks",
    priceUsd: "$2,800+",
    priceNgn: "₦4.2M+",
    summary:
      "Complete visual identity paired with a fast custom Next.js website built to make buyers trust you on mobile.",
    bestFor: "Service firms, luxury retail, real estate & B2B teams tired of losing leads on slow or outdated sites.",
    features: [
      "Everything in Brand Foundation Sprint",
      "Custom mobile-first website (up to 6 tailored pages)",
      "Conversion copywriting & clear offer positioning",
      "Lead capture, WhatsApp routing & interactive trust tools",
      "Core Web Vitals speed + SEO/AI-Search structure",
      "30-day post-launch refinement & Live Brand Portal",
    ],
  },
  {
    id: "design-retainer",
    name: "Creative & Web Retainer",
    timeline: "Monthly Rolling",
    priceUsd: "$1,000/mo",
    priceNgn: "₦1.5M/mo",
    summary:
      "Dedicated senior brand design and web updates each month without hiring a full-time in-house department.",
    bestFor: "Growing companies launching ongoing campaigns, new pages, pitch decks, and ad creatives.",
    features: [
      "Dedicated campaign landing pages & CRO tweaks",
      "Sales decks, social carousels & ad creative direction",
      "Continuous Live Brand Portal updates as you grow",
      "48-hour typical turnaround on queued design tasks",
      "Pause or cancel anytime between monthly cycles",
    ],
  },
];

export const AGENCY_PROCESS = [
  {
    step: "01",
    week: "Week 1",
    title: "Discovery & Positioning",
    detail:
      "We audit where visitors currently hesitate, tighten what you promise in plain English, and lock clear direction before designing a single pixel.",
  },
  {
    step: "02",
    week: "Week 2",
    title: "Visual Identity System",
    detail:
      "We craft your logo suite, typography, color hierarchy, and real-world mockups so you see how your brand holds up on mobile screens first.",
  },
  {
    step: "03",
    week: "Weeks 3–4",
    title: "Conversion Web Build",
    detail:
      "If your scope includes a website, we engineer fast pages with sharp copy, verifiable proof formatting, and direct WhatsApp or booking paths.",
  },
  {
    step: "04",
    week: "Launch",
    title: "Handoff & Live Brand Portal",
    detail:
      "Instead of burying your logos in an expiring zip link, we deliver all files cleanly plus a permanent live Brand Portal link for your team.",
  },
];

export const AGENCY_FAQS = [
  {
    q: "How is Brandsor different from a typical design agency?",
    a: "Most agencies hand you a static PDF and leave you with slow templates or confusing Google Drive folders. We focus purely on visual trust that turns visitors into inquiries, write plain clear web copy alongside the visuals, build fast custom Next.js sites, and include a permanent Live Brand Portal your team can pull logos and hex codes from anytime.",
  },
  {
    q: "We already have a logo — do we have to scrap it?",
    a: "Not automatically. If your existing mark works cleanly, we keep it and upgrade the typography, colors, layouts, and website around it. If it breaks on small mobile headers or feels dated next to your pricing, we tell you honestly and refine it.",
  },
  {
    q: "How long does a full Brand + Website engagement take?",
    a: "Brand Foundation Sprints typically wrap in 2–3 weeks. A complete Brand + Conversion Website runs 4–6 weeks depending on page count and how quickly feedback and photography come back.",
  },
  {
    q: "Do we own 100% of the logos, source files, and website code?",
    a: "Yes. Upon final milestone completion, every vector file (SVG/EPS/PNG), font license guidance, Live Brand Portal, and production website repository belongs completely to your company.",
  },
  {
    q: "How do payments work?",
    a: "Standard milestone billing is 50% upfront to reserve production focus and schedule, 25% at approved identity/design milestone, and 25% upon final launch and asset handoff.",
  },
  {
    q: "Do you handle custom software portals or automations too?",
    a: "Brandsor focuses on brand strategy, visual identity, websites, and conversion tools. When a client needs deep custom software systems or backend workflow engineering, we scope it cleanly with Marvellous's engineering practice (Marvel Develops) so neither side cuts corners.",
  },
];

export interface AuditQuestion {
  id: string;
  category: "Clarity" | "Visual Consistency" | "Mobile UX" | "Proof & Trust" | "Lead Capture";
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
    question: "Does your website speak to business outcomes rather than internal buzzwords?",
    fixHint: "Rewrite service descriptions around the buyer headaches you solve, not internal labels.",
  },
  {
    id: "q3",
    category: "Visual Consistency",
    question: "Do your website, Instagram graphics, and proposals share the exact same palette and fonts?",
    fixHint: "Consolidate to 1 primary color, 1 accent, and 1 font pairing across social and web.",
  },
  {
    id: "q4",
    category: "Visual Consistency",
    question: "Do your logo, buttons, and cards look sharp and legible in both dark and light settings?",
    fixHint: "Create clean light/dark logo variants and enforce accessible text contrast.",
  },
  {
    id: "q5",
    category: "Mobile UX",
    question: "Does your homepage load cleanly in under 3 seconds on mobile data without Office Wi-Fi?",
    fixHint: "Compress hero photography to modern WebP formats and strip bloated sliders.",
  },
  {
    id: "q6",
    category: "Mobile UX",
    question: "Are all headline sizes, menus, and action buttons easy to read and tap with one thumb?",
    fixHint: "Increase mobile button height and ensure zero horizontal scrolling on 375px screens.",
  },
  {
    id: "q7",
    category: "Proof & Trust",
    question: "Are real outcomes, specific before/after examples, or client results visible before someone scrolls to the footer?",
    fixHint: "Move a concise case transformation or verified client metric right below your hero section.",
  },
  {
    id: "q8",
    category: "Proof & Trust",
    question: "Do you clearly explain your timeline, process, and what working with you looks like?",
    fixHint: "Add a 4-step process roadmap and transparent FAQ to remove hidden-cost fear.",
  },
  {
    id: "q9",
    category: "Lead Capture",
    question: "Do you focus visitors onto 1 primary next step instead of 5 competing buttons?",
    fixHint: "Pick one flagship CTA across your navbar and hero (Book Call, Free Audit, or WhatsApp).",
  },
  {
    id: "q10",
    category: "Lead Capture",
    question: "Have you tested your own contact form or booking link this month and confirmed instant delivery?",
    fixHint: "Verify domain email auth and ensure every inquiry lands in both a database and inbox.",
  },
];

export const ESTIMATOR_BASE_OPTIONS = [
  {
    id: "identity",
    name: "Brand Identity Sprint",
    desc: "Logo suite, palette, typography, starter templates & Live Brand Portal",
    minUsd: 1200,
    maxUsd: 1800,
    weeks: 2,
  },
  {
    id: "website",
    name: "High-Converting Website Only",
    desc: "Already have a strong brand identity; need fast copywriting, design & Next.js build",
    minUsd: 1800,
    maxUsd: 2600,
    weeks: 3,
  },
  {
    id: "full-rebrand",
    name: "Full Brand + Conversion Website",
    desc: "Complete rebrand, custom conversion website, SEO/GEO structure & Brand Portal",
    minUsd: 2800,
    maxUsd: 4500,
    weeks: 5,
  },
  {
    id: "retainer",
    name: "Monthly Creative & Web Retainer",
    desc: "Ongoing campaign pages, decks, brand assets & continuous optimization",
    minUsd: 1000,
    maxUsd: 1500,
    weeks: 4,
  },
];

export const ESTIMATOR_ADDONS = [
  { id: "copywriting", label: "Deep Conversion Copywriting & Offer Positioning", addUsd: 450, addWeeks: 1 },
  { id: "interactive-tool", label: "Custom Interactive Lead Magnet (Audit / Calculator)", addUsd: 650, addWeeks: 1 },
  { id: "collateral", label: "Pitch Deck + 10 Social Launch Templates", addUsd: 400, addWeeks: 1 },
  { id: "ecommerce-wa", label: "Mobile Lookbook + 1-Tap WhatsApp Order Builder", addUsd: 550, addWeeks: 1 },
];

export const ESTIMATOR_TIMELINES = [
  { id: "standard", label: "Standard Pace (Best Value)", multiplier: 1.0, weekDelta: 0 },
  { id: "priority", label: "Priority Sprint (Dedicated Fast-Track)", multiplier: 1.25, weekDelta: -1 },
  { id: "flexible", label: "Flexible Schedule (Next Month Start)", multiplier: 0.95, weekDelta: 1 },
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
    industry: "Specialty Coffee & Hospitality",
    updatedAt: "v2.4 · Approved Kit",
    heroBg: "#1F140E",
    heroAccent: "#E07A38",
    heroInk: "#FFF9F2",
    markSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="20" fill="#E07A38"/><circle cx="40" cy="40" r="21" stroke="#1F140E" stroke-width="5"/><path d="M40 19C34 29 34 51 40 61" stroke="#1F140E" stroke-width="4.5" stroke-linecap="round"/></svg>`,
    summary:
      "Official identity portal for Solara packaging vendors, cafe partners, and marketing collaborators. Use these approved marks, color codes, and tasting-card standards across print and web.",
    colors: [
      { name: "Espresso Ink", hex: "#1F140E", role: "Primary", usage: "Primary text, dark packaging backgrounds, header bars" },
      { name: "Oat Crema", hex: "#FFF9F2", role: "Canvas", usage: "Bag labels, light website sections, menu cards" },
      { name: "Terracotta Bloom", hex: "#E07A38", role: "Accent", usage: "Primary CTA buttons, roast badges, geometric marks" },
      { name: "Warm Clay", hex: "#A88B73", role: "Muted", usage: "Origin sub-labels, table borders, hairline dividers" },
    ],
    fonts: {
      display: "Plus Jakarta Sans (Bold 800)",
      body: "Inter (Regular / Medium)",
      mono: "JetBrains Mono",
      sampleHeadline: "Bright citrus. Velvet cocoa finish.",
      sampleBody: "Every Solara bag leads with two plain taste cues before roast date or farm elevation.",
    },
    voiceRules: [
      "Describe coffee by how it actually tastes in the cup, never pretentious wine jargon.",
      "Keep packaging headlines under 5 words so mobile product shots stay readable.",
      "Use warm grounded confidence; avoid exclamation mark overload.",
    ],
    dos: [
      "Give the primary mark at least 20% clear breathing room around the outer radius.",
      "Pair Espresso Ink text cleanly on Oat Crema or white labels for high contrast.",
      "Show roast date and origin prominently in JetBrains Mono.",
    ],
    donts: [
      "Never place Terracotta Bloom text directly on dark wood textures.",
      "Never stretch, rotate, or add drop-shadows behind the geometric bean mark.",
      "Never introduce bright neon greens or unrelated blues to seasonal campaigns.",
    ],
  },
  {
    slug: "verve-estates",
    brandName: "Verve Architectural",
    tagline: "Measured spaces built to endure.",
    industry: "Real Estate & Property Advisory",
    updatedAt: "v1.8 · Partner Ready",
    heroBg: "#0D1512",
    heroAccent: "#C8A45D",
    heroInk: "#F6F5F0",
    markSvg: `<svg viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="80" height="80" rx="20" fill="#C8A45D"/><path d="M20 26L40 58L60 26" stroke="#0D1512" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/><line x1="28" y1="26" x2="52" y2="26" stroke="#0D1512" stroke-width="4" stroke-linecap="round"/></svg>`,
    summary:
      "Partner broker and dossier reference portal for Verve Architectural. Designed so every property brochure, social post, and investor deck carries identical institutional weight.",
    colors: [
      { name: "Deep Cypress", hex: "#0D1512", role: "Primary", usage: "Investor presentation covers, dark web sections, footer" },
      { name: "Limestone Paper", hex: "#F6F5F0", role: "Canvas", usage: "Property fact sheets, editorial copy cards, light UI" },
      { name: "Brushed Brass", hex: "#C8A45D", role: "Accent", usage: "Primary booking buttons, architectural rule dividers" },
      { name: "Slate Moss", hex: "#5C6B63", role: "Muted", usage: "Plot dimensions, neighborhood specs, timestamps" },
    ],
    fonts: {
      display: "Plus Jakarta Sans (SemiBold 700)",
      body: "Inter (Regular 400)",
      mono: "JetBrains Mono",
      sampleHeadline: "Verified titles. Clear timelines.",
      sampleBody: "Investors do not buy architectural adjectives. Give them clear plot sizes, build milestones, and direct proof.",
    },
    voiceRules: [
      "Lead with verifiable facts: location landmarks, title status, build stage, and payment schedule.",
      "Avoid ALL-CAPS urgency gimmicks ('LAST PLOT SELLING FAST!!!').",
      "Use calm measured pacing suitable for diaspora buyers committing serious capital.",
    ],
    dos: [
      "Frame every property image inside clean 16px corners or straight architectural edges.",
      "Use Limestone Paper backgrounds on printable investor brochures to save ink cleanly.",
      "Link directly to the 3-step inspection booking qualifier from social bios.",
    ],
    donts: [
      "Never stamp bright yellow starburst badges or red 'HOT DEAL' stickers over renders.",
      "Never mix partner brokerage fonts over Verve's primary Plus Jakarta Sans titles.",
      "Never distort photo aspect ratios when resizing listings for Instagram Stories.",
    ],
  },
];
