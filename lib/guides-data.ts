export interface StudioGuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface StudioGuide {
  slug: string;
  category: "AI Video Ads" | "Motion Graphics" | "Paid Ads" | "Websites & SEO";
  title: string;
  description: string;
  readTime: string;
  publishedAt: string;
  targetKeyword: string;
  summary: string;
  sections: StudioGuideSection[];
  ctaLabel: string;
  ctaHref: string;
}

export const STUDIO_GUIDES: StudioGuide[] = [
  {
    slug: "ai-product-video-ads-for-ecommerce-brands",
    category: "AI Video Ads",
    title: "AI Product Video Ads for E-Commerce: How to Turn Product Photos Into High-Converting Reels",
    description:
      "A practical guide to producing studio-style 15-second AI product video ads from existing product photos for Instagram Reels, TikTok, and Meta Ads without booking an expensive film crew.",
    readTime: "6 min read",
    publishedAt: "2026-12-24",
    targetKeyword: "AI product video ads for ecommerce",
    summary:
      "Traditional studio product shoots cost thousands and take weeks to schedule. Here is how modern e-commerce brands turn crisp product photography into scroll-stopping 15-second video ads in days.",
    sections: [
      {
        heading: "Why Static Product Flyers Quietly Drain Your Ad Budget",
        paragraphs: [
          "Open Instagram Reels, TikTok, or Facebook Feed right now and watch how fast your own thumb moves. Static product graphics with plain price tags get skipped in under half a second unless the viewer already knows your brand.",
          "When you run paid ads using only static flyers, ad fatigue hits fast: the platform shows the same still image repeatedly, click-through rates drop, and your cost per message or purchase climbs every single week.",
        ],
      },
      {
        heading: "How Real Product-First AI Video Ads Actually Work",
        paragraphs: [
          "Good AI commercial ads never invent a random fake bottle or warp your logo into gibberish. The right workflow starts with your real, clean product photography as the locked visual reference, then directs controlled studio lighting, camera orbit, water/smoke/texture motion, and editorial pacing around it.",
          "Just as importantly, ad copy and logos should never be left to an AI video generator to spell. Clean studio production renders the cinematic visual shots text-free, then overlays razor-sharp typography, brand logos, captions, and broadcast-mastered (-14 LUFS) sound design in post-production.",
        ],
        bullets: [
          "Start from a crisp, well-lit photo of your actual product so labels stay accurate.",
          "Keep every shot under 2.5 seconds with movement on frame 1 (zero slow logo intros).",
          "Overlay crisp 3-to-5 word hooks inside mobile safe zones so captions never cover your copy.",
          "Export both 9:16 vertical (Reels/TikTok/Shorts) and 1:1 square feed versions.",
        ],
      },
      {
        heading: "The 3-Hook Testing Rule Before Scaling Any Campaign",
        paragraphs: [
          "Most brands waste budget betting everything on one single 30-second video. Performance marketers know the first 3 seconds decide 80% of your cost per click.",
          "Instead of one expensive shoot, test three distinct 15-second variations with three completely different opening hooks—a visual shock hook, a problem-call-out hook, and a direct offer/benefit hook—then put your budget behind the clear winner.",
        ],
      },
      {
        heading: "Which Product Niches See the Fastest Return",
        paragraphs: [
          "Physical products with strong visual appeal and healthy margins see the fastest lift from video ads: skincare serums, perfumes and fragrances, streetwear and sneakers, wristwatches, luxury hair, food and beverages, furniture, and home decor.",
        ],
      },
    ],
    ctaLabel: "Order a 3-Ad Video Test Pack",
    ctaHref: "/contact?sprint=ai-video-ads",
  },
  {
    slug: "motion-graphics-launch-videos-for-saas-and-apps",
    category: "Motion Graphics",
    title: "Motion Graphics Launch Videos for SaaS & Apps: Why Clean UI Motion Beats Boring Screen Recordings",
    description:
      "Learn why kinetic typography and code-driven motion graphics convert better than silent Loom screen recordings for SaaS product launches, fintech apps, and B2B websites.",
    readTime: "5 min read",
    publishedAt: "2026-12-24",
    targetKeyword: "motion graphics launch video for SaaS",
    summary:
      "Launching a software product or app with a raw silent screen recording makes great engineering look amateur. Here is how crisp 15-to-30 second motion graphics explain your product in half a minute.",
    sections: [
      {
        heading: "The Problem With Raw Screen Recordings on Launch Day",
        paragraphs: [
          "Founders spend months building a clean web app or mobile product, then record a 2-minute cursor-wandering screen capture where tiny buttons are unreadable on a phone screen. Busy buyers close the video within 8 seconds.",
          "A tight motion graphics launch reel zooms straight into the one workflow that saves the user time or money, highlights the exact UI action with bold 4-word typography, and syncs clean sound effects to every click and transition.",
        ],
      },
      {
        heading: "Motion Graphics vs. Realistic AI Video: Pick the Right Format",
        paragraphs: [
          "Realistic AI video shines for physical products like perfume, food, or fashion. For software, fintechs, agencies, and B2B platforms, clean kinetic motion graphics win every time because every pixel of your interface, headline, and logo stays 100% razor-sharp with zero visual distortion.",
        ],
        bullets: [
          "0–3s: Name the exact painful problem your software eliminates.",
          "3–12s: Show 2–3 zoomed, beat-synced UI moments proving how fast the fix is.",
          "12–22s: Highlight 1 concrete outcome (time saved, faster checkout, cleaner tracking).",
          "22–30s: Crisp end card with your exact URL and one clear next step.",
        ],
      },
      {
        heading: "Where One 30-Second Launch Reel Works Overtime",
        paragraphs: [
          "Once produced, a single crisp motion launch video pays off across five channels simultaneously: pinned at the top of your Product Hunt launch, embedded on your homepage hero, cut into 15-second LinkedIn/X feed clips, used as paid retargeting creative, and dropped directly into cold outreach messages.",
        ],
      },
    ],
    ctaLabel: "Scope a Motion Launch Video",
    ctaHref: "/contact?sprint=ai-video-ads",
  },
  {
    slug: "why-static-meta-ads-stop-converting-and-how-to-fix-creative-fatigue",
    category: "Paid Ads",
    title: "Why Static Meta Ads Stop Converting (And How Fresh Video Hooks Fix Creative Fatigue)",
    description:
      "Understand why profitable Instagram and Facebook ad campaigns suddenly stall after 2–3 weeks and how pairing fresh video ad hooks with a dedicated mobile landing page lowers lead costs.",
    readTime: "6 min read",
    publishedAt: "2026-12-24",
    targetKeyword: "fix Meta ads creative fatigue with video hooks",
    summary:
      "When your Instagram or Facebook ads get plenty of impressions but fewer inquiries every week, the targeting is rarely the real culprit. Usually two leaks are draining your spend: creative fatigue and a slow destination page.",
    sections: [
      {
        heading: "Sign #1: Your Frequency Climbs While Replies Drop",
        paragraphs: [
          "Meta's ad algorithm rewards ads that stop thumbs and hold attention past the 3-second mark. When you run the exact same static image for 30+ days, your audience develops banner blindness. Meta notices fewer people stopping to watch or click, and charges you more per 1,000 impressions.",
        ],
      },
      {
        heading: "Sign #2: Sending Cold Ad Clicks to a Cluttered Homepage",
        paragraphs: [
          "Even a brilliant video ad fails if the buyer taps Learn More and lands on a slow 7-second homepage with 10 menu links and vague corporate slogans. Cold ad traffic needs a fast, focused mobile landing page that repeats the exact promise from the ad and puts one obvious button above the fold.",
        ],
        bullets: [
          "Test your landing page on mobile data (not office Wi-Fi) using Google PageSpeed Insights.",
          "Match the landing page headline word-for-word to the ad promise they just clicked.",
          "Verify Meta Pixel and GA4 Lead/Contact events fire cleanly so Meta optimizes for real buyers, not accidental clicks.",
        ],
      },
      {
        heading: "The Simple 3-Week Creative Refresh Cadence",
        paragraphs: [
          "Growing brands treat ad creative like fuel, not a one-time poster. Rotating 3 fresh 15-second video hooks every few weeks keeps your click costs low and gives the algorithm fresh winners to scale.",
        ],
      },
    ],
    ctaLabel: "Build Your Video + Ads Kit",
    ctaHref: "/contact?sprint=ai-video-ads",
  },
  {
    slug: "fast-custom-website-vs-wordpress-for-small-businesses",
    category: "Websites & SEO",
    title: "Fast Custom Websites vs. WordPress: What Actually Matters for Mobile Speed, Google SEO & AI Search",
    description:
      "An honest plain-English comparison of custom Next.js websites versus plugin-heavy WordPress templates across mobile speed, security, maintenance, Google SEO, and AI search visibility.",
    readTime: "6 min read",
    publishedAt: "2026-12-24",
    targetKeyword: "custom fast website vs WordPress for small business",
    summary:
      "Business owners are constantly pushed toward bloated page builders without understanding the hidden speed and maintenance cost. Here is the honest comparison so you pick the right foundation once.",
    sections: [
      {
        heading: "Why Mobile Speed Quietly Controls Trust and Search Rankings",
        paragraphs: [
          "Over 75% of local and social buyers open your website on a phone over mobile data. A WordPress site loaded with a heavy theme, slider plugin, and 25 add-ons regularly takes 5 to 8 seconds to display its first headline on cellular connections.",
          "A clean static-first Next.js website hosted on a global CDN loads in under 1 second, requires zero plugin security patching every Friday, and passes Google's Core Web Vitals out of the box.",
        ],
      },
      {
        heading: "How Google Search and AI Search (ChatGPT & Perplexity) Read Your Site",
        paragraphs: [
          "Search is no longer just ten blue links. Buyers increasingly ask ChatGPT, Perplexity, and Google AI Overviews to recommend trustworthy service providers. AI systems favor sites that are cleanly structured, fast to crawl, and explicit about what they do.",
        ],
        bullets: [
          "Give each core service its own dedicated, plain-English page instead of cramming everything on one vague homepage.",
          "Include clean JSON-LD Organization, Service, and FAQ structured data.",
          "Publish an llms.txt file at your root domain summarizing your services and contact paths clearly for AI crawlers.",
          "Verify both Google Search Console and Bing Webmaster Tools (Bing directly powers ChatGPT Search and Microsoft Copilot).",
        ],
      },
      {
        heading: "When WordPress Still Makes Sense vs. When Custom Wins",
        paragraphs: [
          "If your non-technical team edits 10 layouts every single day and you have someone maintaining plugin updates and backups, a disciplined WordPress setup can work. If you want a fast, secure, zero-maintenance business website that looks custom, ranks cleanly on Google and AI search, and converts mobile visitors without monthly builder bloat, a custom Next.js build is the stronger long-term asset.",
        ],
      },
    ],
    ctaLabel: "Scope a Fast Custom Website",
    ctaHref: "/contact?sprint=brand-website",
  },
];

export function getGuideBySlug(slug: string): StudioGuide | undefined {
  return STUDIO_GUIDES.find((g) => g.slug === slug);
}
