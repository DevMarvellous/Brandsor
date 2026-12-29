 export type MockupVariant = "fintech" | "commerce" | "clinic";

export interface PodMember {
  id: "marvellous" | "timothy";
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

// Official Brandsor studio email for global inquiries (backup Gmail retained internally)
export const STUDIO_CONTACT = {
  email: "hello@brandsor.xyz",
  backupEmail: "brandsorhq@gmail.com",
  domain: "brandsor.xyz",
  linkedin: "https://www.linkedin.com/company/brandsor",
  instagram: "https://www.instagram.com/brandsorhq",
  x: "https://x.com/brandsorhq",
  responseTime: "Within 24 business hours",
  location: "Global Remote · Worldwide",
} as const;

export const STUDIO_POD: PodMember[] = [
  {
    id: "marvellous",
    index: "01",
    name: "Marvellous Adepoju",
    role: "Co-Founder · Web Engineering, Brand/UI Design & AI Video",
    discipline: "Web Engineering, Brand/UI Design & AI Video",
    monogram: "MA",
    focus:
      "Designs your brand identity and website UI, builds fast custom Next.js sites and landing pages, produces scroll-stopping AI promo videos, and wires clean Google SEO, AI search, and conversion tracking.",
    deliverables: [
      "Brand identity systems & mobile-first website UI/UX",
      "Custom Next.js websites & fast campaign landing pages",
      "Studio-grade AI promo videos & short-form video ads",
      "Google SEO, structured schema, AI search & pixel tracking",
    ],
  },
  {
    id: "timothy",
    index: "02",
    name: "Timothy Ajayi",
    role: "Co-Founder · Digital Marketing, Strategy & Paid Ads",
    discipline: "Digital Marketing, Strategy & Paid Ads",
    monogram: "TA",
    focus:
      "Turns your offer into plain-English customer messaging, builds your campaign strategy and ad hooks, and manages Meta and Google Ads focused on steady, measurable inbound leads.",
    deliverables: [
      "Offer positioning, customer messaging & ad hooks",
      "Meta (Instagram & Facebook) & Google Ads campaigns",
      "Landing funnel conversion strategy & audience testing",
      "Weekly lead-focused analytics & campaign optimization",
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
      "Google SEO & AI search architecture with direct access to both founders",
    ],
    ctaLabel: "Partner With Brandsor",
    ctaHref: "/contact?sprint=full-growth-partner",
  },
];

export const STUDIO_CONCEPTS: StudioConcept[] = [
  {
    slug: "kestrel-treasury",
    badge: "Studio Concept",
    title: "Fast Business Websites & Web Apps",
    category: "Web Design + Next.js + SEO",
    industry: "Websites & Digital Products",
    timeline: "2–4 Week Build",
    tagline:
      "Clean, mobile-first websites that load in under a second and make it obvious how to buy or contact you.",
    summary:
      "Most small business sites lose buyers on mobile data because they are slow, cluttered, and vague. We build fast custom websites with clear headlines, clean structure, and working Google & AI search setup.",
    challenge:
      "Visitors open your site on their phone, wait 6 seconds for heavy images to load, see vague buzzwords, and leave before ever clicking Contact.",
    approach:
      "We strip out the clutter, write plain-English headlines that explain what you sell in 3 seconds, build in Next.js for instant loading, and wire direct lead forms and WhatsApp/email alerts.",
    disciplineBreakdown: {
      design:
        "High-contrast typography, real photography, zero template clutter, and comfortable 16px+ reading sizes on phones.",
      marketing:
        "Clear offer messaging, proof right where buyers look, and simple inquiry flows built to turn visitors into real messages.",
      engineering:
        "Fast static-first Next.js builds, clean SEO metadata, structured schema, and zero bloated plugins.",
    },
    deliverables: [
      "Custom mobile-first website design",
      "Fast Next.js build & hosting setup",
      "Google SEO, schema & AI search (llms.txt)",
      "Spam-protected contact & lead routing",
    ],
    metrics: [
      { value: "< 1.0s", label: "Target Mobile Load Time" },
      { value: "100%", label: "Code & Domain Ownership" },
      { value: "95+", label: "PageSpeed Target" },
      { value: "2–4 Wks", label: "Typical Delivery" },
    ],
    mockupVariant: "fintech",
    palette: ["#09090B", "#18181B", "#F2A900", "#FFFFFF"],
  },
  {
    slug: "atelier-solara",
    badge: "Studio Concept",
    title: "Brand Identity, Logos & Social Kits",
    category: "Brand Design + Visual Systems",
    industry: "Identity & Design Systems",
    timeline: "1–2 Week Sprint",
    tagline:
      "Sharp logos, color systems, banners, and promotional flyers that make your business look established from day one.",
    summary:
      "If your logo looks blurry, your Instagram banners don't match your website, and your flyers look like reused Canva templates, people assume your service is average too. We fix your entire visual identity cleanly.",
    challenge:
      "Businesses often piece together random logos, clashing colors, and unreadable text graphics that hurt trust before a customer even reads their offer.",
    approach:
      "We design one crisp geometric brand mark, pair it with high-contrast colors and readable fonts, and hand over print-sharp PNGs, vector files, social banners, and flyer templates.",
    disciplineBreakdown: {
      design:
        "Original logo mark, disciplined color system, crisp vector outlines (no blurry font fallbacks), and clean social banners.",
      marketing:
        "Visual hierarchy built for real phone screens so your flyers and social profiles read clearly in 2 seconds.",
      engineering:
        "Proper favicons, 1200x630 social link previews (OG cards), and clean brand assets ready for web and print.",
    },
    deliverables: [
      "Original logo mark & wordmark (SVG + 4x PNG)",
      "Color palette & typography guidelines",
      "LinkedIn, X, Instagram & YouTube banners",
      "Promotional flyers & social templates",
    ],
    metrics: [
      { value: "4x HD", label: "Crisp Vector & PNG Exports" },
      { value: "1–2 Wks", label: "Full Identity Turnaround" },
      { value: "All Sizes", label: "Social, Web & Print Ready" },
      { value: "Zero", label: "Generic Recycled Templates" },
    ],
    mockupVariant: "commerce",
    palette: ["#09090B", "#F2A900", "#FFFFFF", "#3F3F46"],
  },
  {
    slug: "meridian-health",
    badge: "Studio Concept",
    title: "AI Product Commercials & Motion Video Ads",
    category: "AI Video + Motion Graphics + Paid Ads",
    industry: "Video Ads & Campaigns",
    timeline: "72-Hour Turnaround",
    tagline:
      "15-second studio-style product commercials and kinetic motion ads built to stop the scroll on Reels, TikTok, and Meta Ads.",
    summary:
      "Traditional studio shoots cost thousands and take weeks. Using your existing product photos or app UI, we produce sharp AI commercials and clean motion-graphics reels with punchy hooks and tight sound design.",
    challenge:
      "Running boring static product photos on Meta or TikTok burns your ad budget fast—people scroll straight past static ads in half a second.",
    approach:
      "We pair strong 3-second opening hooks with cinematic product shots or crisp motion typography, master the audio cleanly, and deliver multiple hook variations ready to test in your ad campaigns.",
    disciplineBreakdown: {
      design:
        "Cinematic lighting direction, clean kinetic typography overlaid cleanly (zero garbled AI text), and safe-zone mobile framing.",
      marketing:
        "Three distinct scroll-stopping ad angles per offer so you can test which hook brings the cheapest clicks and leads.",
      engineering:
        "Delivered in 9:16 vertical (Reels/TikTok/Shorts) and 1:1 feed formats, mastered to -14 LUFS loudness standards.",
    },
    deliverables: [
      "3 distinct 15s AI or Motion Video Ads",
      "Multiple 3-second opening hook variations",
      "9:16 vertical + 1:1 feed formats",
      "Crisp captions & mastered sound design",
    ],
    metrics: [
      { value: "72 Hrs", label: "Starter Pack Delivery" },
      { value: "3 Hooks", label: "Scroll-Stopping Variations" },
      { value: "9:16 + 1:1", label: "Reels, TikTok & Feed Ready" },
      { value: "-14 LUFS", label: "Broadcast Audio Mastering" },
    ],
    mockupVariant: "clinic",
    palette: ["#09090B", "#18181B", "#F2A900", "#E4E4E7"],
  },
];

export const STUDIO_PROCESS: StudioProcessStep[] = [
  {
    step: "01",
    phase: "Days 1–2",
    title: "Brief & Clear Plan",
    detail:
      "You tell us what you need on our Contact page. The Brandsor team replies within 24 hours with a fixed scope, clear price, and exact timeline.",
  },
  {
    step: "02",
    phase: "Week 1",
    title: "Design, Copy & Video",
    detail:
      "We design your visuals, write plain-English copy that sells clearly, and produce your AI or motion video ads so everything matches.",
  },
  {
    step: "03",
    phase: "Weeks 2–3",
    title: "Build, Speed & Tracking",
    detail:
      "We build your fast website or landing page, test it on real mobile phones, and wire Google SEO, AI search, and ad tracking.",
  },
  {
    step: "04",
    phase: "Launch",
    title: "Go Live & Full Handover",
    detail:
      "We launch cleanly and hand over 100% ownership of your code, design files, videos, and ad accounts—plus optional ongoing ad management.",
  },
];

export const STUDIO_FAQS: StudioFaq[] = [
  {
    q: "How is Brandsor different from hiring random freelancers?",
    a: "You work directly with one cohesive studio team handling web engineering, brand design, AI & motion video ads, and paid campaigns together—so nothing clashes, gets lost in translation, or gets delayed.",
  },
  {
    q: "How do I start a project with Brandsor?",
    a: "Click 'Start a Project' and fill out the 60-second brief on our Contact page (or email hello@brandsor.xyz). We reply within 24 business hours with a clear plan, fixed price, and delivery timeline.",
  },
  {
    q: "Do you work with clients outside Nigeria?",
    a: "Yes. Brandsor is a global remote studio working with founders and brands across Nigeria, the UK, the US, Canada, and Europe—with clear Naira (₦), USD ($), and GBP (£) billing.",
  },
  {
    q: "How does payment work?",
    a: "Simple 50 / 50 split: 50% upfront deposit locks your sprint slot and starts work, and the final 50% is paid upon final approval before full handover.",
  },
  {
    q: "Do we keep full ownership of everything you build?",
    a: "Always. Once settled, 100% of your website code, domain setup, brand design files, video ads, and ad accounts belong directly to your business.",
  },
];

export function getConceptBySlug(slug: string): StudioConcept | undefined {
  return STUDIO_CONCEPTS.find((c) => c.slug === slug);
}
