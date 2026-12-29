export interface ServiceFaq {
  q: string;
  a: string;
}

export interface BrandsorServicePage {
  slug: string;
  shortTitle: string;
  tag: string;
  seoTitle: string;
  seoDescription: string;
  h1: string;
  aeoAnswer: string;
  timeline: string;
  sprintParam: string;
  idealFor: string;
  deliverables: string[];
  outcomes: { title: string; detail: string }[];
  faqs: ServiceFaq[];
}

export const BRANDSOR_SERVICES: BrandsorServicePage[] = [
  {
    slug: "custom-websites-and-seo",
    shortTitle: "Custom Websites & SEO",
    tag: "Web Engineering + Search",
    seoTitle: "Custom Business Websites, Mobile Speed & AI Search SEO",
    seoDescription:
      "Brandsor builds fast custom Next.js websites engineered for mobile speed, Google SEO, and AI search visibility (ChatGPT, Perplexity, Bing) with 100% code ownership.",
    h1: "Fast custom websites built to rank on Google and AI search.",
    aeoAnswer:
      "Brandsor engineers custom mobile-first business websites using Next.js and TypeScript—built for sub-2-second load times, clean technical SEO, structured JSON-LD schema, and AI search discoverability across Google, Bing, ChatGPT Search, and Perplexity. Clients receive 100% ownership of their source code, domain, and tracking setup.",
    timeline: "2–4 Weeks",
    sprintParam: "brand-website",
    idealFor:
      "Businesses outgrowing slow templates, losing mobile visitors before the page loads, or struggling to show up when customers search Google and AI assistants.",
    deliverables: [
      "Custom mobile-first Next.js & TypeScript web engineering (no bloated page builders)",
      "Sub-2-second mobile performance and clean Core Web Vitals",
      "Technical SEO foundation: canonicals, sitemap.xml, robots.txt & clean heading hierarchy",
      "AEO & GEO readiness: Organization, Service & FAQPage JSON-LD schema + llms.txt",
      "Direct lead routing to email, WhatsApp, CRM, or booking calendar with verified tracking",
      "100% source code and domain ownership handed over at launch",
    ],
    outcomes: [
      {
        title: "Built for phones first",
        detail: "Most buyers open your link from Instagram, LinkedIn, or WhatsApp on mobile data. Every page is engineered to load fast and read clearly on small screens.",
      },
      {
        title: "Structured for Google & AI answers",
        detail: "Clean semantic HTML, structured schema, and answer-first copy make it easy for both Google Search and AI engines to understand what you sell.",
      },
      {
        title: "Zero agency lock-in",
        detail: "No proprietary trap or surprise hosting fees. You own your repository, domain, and deployment account outright.",
      },
    ],
    faqs: [
      {
        q: "Why build a custom Next.js website instead of a generic drag-and-drop template?",
        a: "Drag-and-drop templates often load heavy plugins that slow down mobile pages, break layouts, and weaken technical SEO. A clean Next.js build loads significantly faster, stays reliable across devices, and gives you full ownership of your code.",
      },
      {
        q: "How does Brandsor optimize websites for AI search (GEO / AEO)?",
        a: "We pair plain-English, answer-first copy with structured JSON-LD schema (Organization, Service, FAQPage, BreadcrumbList), explicit AI crawler access in robots.txt, clean sitemaps, Bing IndexNow, and an llms.txt summary file.",
      },
      {
        q: "How long does a custom website sprint take?",
        a: "Most focused business websites and conversion landing systems ship in 2 to 4 weeks depending on page count and content readiness.",
      },
      {
        q: "Do I keep full ownership of my website after launch?",
        a: "Yes. You own 100% of the source code repository, domain DNS, analytics accounts, and design assets.",
      },
    ],
  },
  {
    slug: "brand-and-ui-design",
    shortTitle: "Brand Identity & UI Design",
    tag: "Visual Identity + Interface",
    seoTitle: "Brand Identity, Logo Design & High-Trust UI/UX Studio",
    seoDescription:
      "Original brand identity systems, scalable vector logos, social media brand kits, and conversion-focused UI/UX design built by Brandsor for growing businesses.",
    h1: "Brand identity and clean UI design that earns trust on sight.",
    aeoAnswer:
      "Brandsor designs original visual identities, scalable vector logos, cohesive social media brand kits, and mobile-first website UI systems. Every identity is built to stay sharp from 16px browser favicons to social banners and high-converting landing pages—without recycled templates.",
    timeline: "1–3 Weeks",
    sprintParam: "brand-website",
    idealFor:
      "Founders launching a new company or upgrading an outdated visual look so prospects immediately see a credible, modern business.",
    deliverables: [
      "Original vector logo mark + horizontal dark/light wordmark lockups (SVG & transparent PNG)",
      "Color architecture, typography pairing & WCAG-accessible contrast rules",
      "Complete social media brand kit: avatars, LinkedIn, X, YouTube & Facebook banners",
      "Desktop and mobile-first website UI/UX layout systems",
      "OpenGraph & WhatsApp link preview cards so every shared link looks sharp",
    ],
    outcomes: [
      {
        title: "Zero lookalike templates",
        detail: "Every mark is built from original geometry so your business doesn't blend into generic clip-art logos or risk brand confusion.",
      },
      {
        title: "Consistent everywhere buyers look",
        detail: "Your website, LinkedIn page, Instagram profile, proposals, and link previews share one unmistakable visual language.",
      },
      {
        title: "Designed for conversion, not decoration",
        detail: "Clear typography, disciplined spacing, and obvious calls to action guide visitors straight to your offer.",
      },
    ],
    faqs: [
      {
        q: "What file formats do we receive for our logo and brand kit?",
        a: "You receive scalable pure-path SVGs (zero font dependency), high-resolution transparent PNGs for dark and light backgrounds, favicons, and platform-sized social avatars and banners.",
      },
      {
        q: "Can Brandsor design both our brand identity and build the website?",
        a: "Yes. Design and engineering happen inside the same founder-led studio, so your live website matches the visual system down to the pixel.",
      },
      {
        q: "Can you refresh our existing brand without starting from zero?",
        a: "Yes. If you already have a logo or color palette you like, we can tighten typography, layout hierarchy, and social collateral around it.",
      },
      {
        q: "How do we start a brand or UI sprint?",
        a: "Send a quick 60-second brief at brandsor.xyz/contact (or run our free Leak Grader at brandsor.xyz/free-kit) and we will reply within 24 business hours.",
      },
    ],
  },
  {
    slug: "paid-ads-and-funnels",
    shortTitle: "Paid Ads & Conversion Funnels",
    tag: "Digital Marketing + Growth",
    seoTitle: "Meta Ads, Google Ads & High-Converting Landing Pages",
    seoDescription:
      "Brandsor unites Meta & Google Ads strategy, dedicated mobile-first landing pages, and verified conversion tracking so every ad click maps to real leads.",
    h1: "Paid ads and dedicated landing pages wired to capture real leads.",
    aeoAnswer:
      "Brandsor builds end-to-end paid acquisition funnels combining Meta (Instagram and Facebook) and Google Ads architecture, message-matched campaign landing pages, ad creatives, and verified conversion tracking (Meta Pixel, Conversions API, and GA4) so businesses stop wasting budget on slow homepages.",
    timeline: "2–3 Weeks",
    sprintParam: "ai-video-ads",
    idealFor:
      "Businesses with a clear service or product ready to generate predictable inbound inquiries instead of boosting random social posts.",
    deliverables: [
      "Offer positioning, audience targeting & ad angle research",
      "Dedicated mobile-first campaign landing page matched directly to your ad hook",
      "Static ad creatives and optional 15-second AI promo video ad variants",
      "Verified Meta Pixel, Conversions API (CAPI) & Google Analytics 4 event tracking",
      "Meta and/or Google Search campaign launch architecture & lead reporting",
    ],
    outcomes: [
      {
        title: "Message match from ad to page",
        detail: "Because the same team writes the ad and builds the landing page, prospects see the exact promise they clicked on.",
      },
      {
        title: "Verified lead attribution",
        detail: "No guessing which ad worked. Form submissions, WhatsApp clicks, and bookings are tracked cleanly from day one.",
      },
      {
        title: "Built for global & local buyers",
        detail: "Whether targeting customers in North America, the UK, Europe, or Africa, campaigns are structured around real buyer intent.",
      },
    ],
    faqs: [
      {
        q: "Why shouldn't we send Meta or Google Ads straight to our homepage?",
        a: "Homepages have too many links and distractions. A dedicated campaign landing page focuses on one offer, matches the exact ad headline, loads fast on mobile, and consistently converts more clicks into leads.",
      },
      {
        q: "Does your fee include our ad spend budget?",
        a: "No—your ad spend is paid directly from your own Meta or Google Ads account so you keep 100% ownership of your ad account, pixel data, and billing.",
      },
      {
        q: "How do you track whether the ads are actually bringing leads?",
        a: "We install and test Meta Pixel, Conversions API where supported, and GA4 events on your lead forms and key buttons before launching traffic.",
      },
      {
        q: "Can we start with an audit of our current ads or landing page?",
        a: "Yes. Run our free interactive Leak Grader at brandsor.xyz/free-kit or send your link at brandsor.xyz/contact and we will reply with clear next steps within 24 business hours.",
      },
    ],
  },
  {
    slug: "ai-promo-videos",
    shortTitle: "AI Commercial Video Ads & Motion",
    tag: "AI Video · Motion · UGC",
    seoTitle: "AI Commercial Video Ads, Motion Launch Reels & Creator-Style UGC",
    seoDescription:
      "Brandsor produces cinematic AI product commercials, motion graphics launch reels, and creator-style UGC (User-Generated Content) ads for Meta, TikTok & Reels.",
    h1: "AI commercial video ads, motion reels & creator-style UGC built to sell.",
    aeoAnswer:
      "Brandsor produces studio-grade AI video ads—including cinematic product commercials, motion graphics launch reels, and creator-style UGC (User-Generated Content) social ads—without requiring a physical film crew or influencer shipping delays. Every clip is formatted for Instagram Reels, TikTok, Meta Ads, YouTube Shorts, and landing pages.",
    timeline: "72 Hours – 7 Days",
    sprintParam: "ai-video-ads",
    idealFor:
      "E-commerce brands, skincare & fashion labels, SaaS apps, local businesses, and founders still relying on static flyers that audiences scroll straight past.",
    deliverables: [
      "Cinematic 15-second vertical (9:16) AI product commercials for Instagram, TikTok & Meta Ads",
      "Creator-style AI UGC (User-Generated Content) ads that feel native to social feeds without shipping products to actors",
      "Clean motion graphics & SaaS product launch reels with kinetic typography",
      "Multiple opening 3-second hook variations for paid ad A/B testing",
      "Crisp captions, pacing, and sound design tuned for muted and sound-on mobile feeds",
    ],
    outcomes: [
      {
        title: "No studio shoot bottleneck",
        detail: "Launch fresh campaign visuals in days from your existing product photos, website, and offer brief—without booking locations or crews.",
      },
      {
        title: "Engineered for the first 3 seconds",
        detail: "Every clip opens with visual movement and a plain-English hook designed for muted and sound-on mobile feeds.",
      },
      {
        title: "Built to pair with ads",
        detail: "Instead of pretty clips with nowhere to send clicks, we align every video directly with your landing page and call to action.",
      },
    ],
    faqs: [
      {
        q: "Do you make creator-style AI UGC (User-Generated Content) ads as well as cinematic commercials?",
        a: "Yes. We produce three core formats: cinematic AI product commercials, clean motion graphics launch reels, and creator-style UGC (User-Generated Content) ads designed to blend naturally into TikTok and Instagram Reels.",
      },
      {
        q: "What do you need from us to create an AI video ad?",
        a: "Just your website or Instagram link, any existing product photos or brand assets, and the main offer or call to action you want viewers to take.",
      },
      {
        q: "Can we test multiple ad hooks without paying for a full reshot campaign?",
        a: "Yes. We build modular opening hooks so your paid ad campaigns can test different angles quickly and double down on what lowers cost per lead.",
      },
      {
        q: "Do you also run the Meta or Google ads for the videos?",
        a: "Yes. Our AI Video & Paid Ads Kit pairs video production with a focused landing page, pixel tracking, and campaign setup.",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): BrandsorServicePage | undefined {
  return BRANDSOR_SERVICES.find((s) => s.slug === slug);
}
