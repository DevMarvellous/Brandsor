export type VaultCategory =
  | "Social Bios"
  | "Launch Posts"
  | "Cold Outreach"
  | "Follow-Ups"
  | "Teardown Guide";

export interface VaultItem {
  id: string;
  category: VaultCategory;
  title: string;
  platform: string;
  note?: string;
  content: string;
}

export type BrandAssetCategory =
  | "Promo Flyers"
  | "Wordmarks"
  | "Cube & Icons"
  | "Social Avatars"
  | "Banners"
  | "Link Previews";

export interface BrandKitAsset {
  id: string;
  name: string;
  category: BrandAssetCategory;
  url: string;
  filename: string;
  dimensions: string;
  format: "SVG" | "PNG";
  usage: string;
  previewSurface: "dark" | "light" | "checker";
}

export interface LaunchChecklistItem {
  id: string;
  group: string;
  label: string;
  hint: string;
}

export interface QuotePackageSpec {
  id: "brand-website" | "ai-video-ads" | "full-growth-partner";
  name: string;
  defaultTimeline: string;
  defaultNgn: number;
  defaultUsd: number;
  deliverables: string[];
}

export const VAULT_ITEMS: VaultItem[] = [
  // --- SOCIAL BIOS ---
  {
    id: "bio-linkedin-tagline",
    category: "Social Bios",
    title: "LinkedIn Company Tagline",
    platform: "LinkedIn · 105 / 120 chars",
    note: "Pair with Custom Button -> https://brandsor.xyz/teardown",
    content:
      "Brand design, fast websites, AI promo videos, and paid ads built by one 2-founder studio. Global remote.",
  },
  {
    id: "bio-linkedin-about",
    category: "Social Bios",
    title: "LinkedIn Company About / Overview",
    platform: "LinkedIn Company Page & Facebook About",
    note: "Specialties: Brand Identity Design, Custom Web Development, Next.js Websites, AI Promo Videos, Meta Ads, Google Ads, SEO & AI Search",
    content: `Most growing businesses split their brand, website, video ads, and paid campaigns across four disconnected freelancers. The site looks one way, the ads sound another way, and nobody owns the final lead count.

Brandsor fixes that with a direct two-founder studio. You work straight with Marvellous Adepoju (Web Engineering, Brand/UI Design & AI Promo Videos) and Timothy Ajayi (Digital Marketing, Strategy & Paid Ads).

How we work with businesses worldwide:
1. Brand & Website Sprint: Brand identity, custom fast Next.js website, and Google + AI search setup.
2. AI Video & Paid Ads Kit: Studio-grade AI promo videos, static ad creatives, a dedicated campaign landing page, and Meta + Google Ads.
3. Full Brandsor Growth Partner: All four capabilities built and managed together.

Want an honest look at where your current site or ads are losing buyers? Request a free 3-minute video teardown recorded by both founders at https://brandsor.xyz/teardown.

Email: hello@brandsor.xyz`,
  },
  {
    id: "bio-instagram",
    category: "Social Bios",
    title: "Instagram Profile Bio",
    platform: "Instagram (@brandsorhq) · 146 / 150 chars",
    note: "Display Name: Brandsor | Web, AI Video & Ads · Links: brandsor.xyz/teardown + brandsor.xyz/contact",
    content: `Brand design, fast websites, AI promo videos & paid ads.
Built directly by 2 founders for global & local brands.
Get a free 3-min site/ad teardown:`,
  },
  {
    id: "bio-x",
    category: "Social Bios",
    title: "X / Twitter Bio",
    platform: "X (@brandsorxyz) · 149 / 160 chars",
    note: "Location: Global Remote · Website: https://brandsor.xyz/teardown",
    content:
      "Brand design, fast websites, AI promo videos, and Meta/Google ads built by Marvellous Adepoju & Timothy Ajayi. Free 3-min site or ad teardown below.",
  },
  {
    id: "bio-youtube",
    category: "Social Bios",
    title: "YouTube Channel Description",
    platform: "YouTube (@brandsorxyz)",
    note: "Use unlisted videos for client teardowns + public Shorts for 15s AI promo demos.",
    content: `Brandsor is a two-founder remote digital studio run by Marvellous Adepoju (Web Engineering, Brand/UI Design & AI Promo Videos) and Timothy Ajayi (Digital Marketing, Strategy & Paid Ads).

On this channel we share 15-second AI promo video showcases, website speed breakdowns, and honest ad funnel teardowns for business owners.

Work with us:
- Free 3-Minute Website or Ad Teardown: https://brandsor.xyz/teardown
- Start a Project Brief: https://brandsor.xyz/contact
- View Our Craft: https://brandsor.xyz/work
- Email: hello@brandsor.xyz`,
  },
  {
    id: "bio-facebook",
    category: "Social Bios",
    title: "Facebook Page Intro Bio",
    platform: "Facebook · 96 / 101 chars",
    note: "Action Button: Learn More -> https://brandsor.xyz/teardown",
    content:
      "Brand design, fast websites, AI promo videos & paid ads. Direct 2-founder studio. Global remote.",
  },
  {
    id: "bio-whatsapp",
    category: "Social Bios",
    title: "WhatsApp Business Description & Greeting",
    platform: "WhatsApp Business · 224 / 256 chars",
    note: "Add 4 catalogue items pointing to /teardown and /contact?sprint=...",
    content: `PROFILE DESCRIPTION:
Brandsor is a digital studio led by Marvellous Adepoju and Timothy Ajayi. We build brand identities, fast custom websites, AI promo videos, and Meta & Google Ad campaigns for growing businesses worldwide.

AUTO GREETING MESSAGE:
Hi, thanks for reaching out to Brandsor. You are speaking directly with co-founders Marvellous and Timothy.

Let us know what you need help with (website, brand design, AI promo videos, or paid ads) or drop your website/Instagram link if you want a free 3-minute video teardown.`,
  },

  // --- LAUNCH POSTS ---
  {
    id: "post-linkedin-launch",
    category: "Launch Posts",
    title: "LinkedIn Launch Post (Personal + Company Repost)",
    platform: "LinkedIn",
    note: "Drop https://brandsor.xyz/teardown in the FIRST COMMENT right after posting.",
    content: `Timothy Ajayi and I just launched Brandsor.

Over the last few months we kept noticing the same headache for small and mid-sized businesses. A founder hires one person for a logo, another for a website, a videographer for promos, and a fourth person to run Meta or Google Ads. The website loads slowly on mobile, the ad promises something different from the landing page, and nobody takes ownership when leads stay flat.

So we combined our two sides into one two-person studio. I handle brand design, custom fast websites, SEO, and AI promo videos. Timothy handles offer strategy, customer messaging, and Meta and Google Ads.

We kept the offers simple:
1. Brand & Website Sprint (Brand identity, fast custom Next.js website, Google and AI search).
2. AI Video & Paid Ads Kit (AI promo videos, ad creatives, a focused landing page, and tracked ad campaigns).
3. Full Brandsor Growth Partner (all four built together).

Because Brandsor is brand new, we are proving our work upfront instead of asking anyone to trust a sales pitch. This month we are recording free 3-minute video teardowns for business owners who want an honest look at what is slowing down their website or leaking ad spend. Both of us review your link and send the video within 48 hours.

If you run a business and want one, comment "teardown" below or grab the link in the first comment.`,
  },
  {
    id: "post-instagram-launch",
    category: "Launch Posts",
    title: "Instagram Launch Caption",
    platform: "Instagram Feed / Carousel",
    note: "Pair with logo-wordmark-dark-bg.png + 3 package slides.",
    content: `Brandsor is officially live.

We are Marvellous Adepoju and Timothy Ajayi, and we built Brandsor so business owners do not have to juggle separate freelancers for their brand, website, promo videos, and paid ads.

Marvellous handles brand design, fast custom websites, and studio-grade AI promo videos. Timothy handles offer messaging, campaign strategy, and Meta and Google Ads.

Three ways to work with us:
1. Brand & Website Sprint
2. AI Video & Paid Ads Kit
3. Full Brandsor Growth Partner

Since we are just opening our doors, we want to earn trust with actual work. If you have a live website or active ads and want two honest pairs of eyes on them, DM us the word "TEARDOWN" with your link. We will record a free 3-minute video showing the top three fixes you can apply right away.

Link in bio -> brandsor.xyz/teardown`,
  },

  // --- COLD OUTREACH ---
  {
    id: "outreach-play1-ig",
    category: "Cold Outreach",
    title: "Play 1 — Free 3-Min Teardown (Instagram DM)",
    platform: "Instagram DM",
    note: "Always replace [specific leak] with a real observation from their phone view.",
    content: `Hey [Name], saw your [ad / page] for [Business Name] today. The [product/service] looks solid, but when I opened your site on mobile I noticed [specific leak, e.g., the hero took about 5 seconds to load and the booking button is pushed below the fold].

My co-founder Timothy and I run a small web and paid ads studio. Mind if we record a quick 3-minute screen-share showing 3 fixes you can hand to your team? Free, nothing to book.`,
  },
  {
    id: "outreach-play1-linkedin",
    category: "Cold Outreach",
    title: "Play 1 — Free 3-Min Teardown (LinkedIn Connect + DM)",
    platform: "LinkedIn",
    note: "Send connection note first; send DM once accepted.",
    content: `CONNECTION NOTE:
Hi [Name], came across [Business Name] and noticed a quick mobile speed and conversion fix on your [landing page / homepage]. Happy to connect here.

FIRST DM AFTER ACCEPT:
Thanks for connecting, [Name].

When I checked [Business Name]'s site earlier, I spotted [specific leak, e.g., your Meta ad points straight to the homepage instead of a matching offer page, and the main CTA gets buried on mobile].

My co-founder Timothy (paid ads & messaging) and I (design & web engineering) record short 3-minute video teardowns for founders. Want us to send one over for [Business Name] this week?`,
  },
  {
    id: "outreach-play1-email",
    category: "Cold Outreach",
    title: "Play 1 — Free 3-Min Teardown (Cold Email)",
    platform: "Cold Email",
    note: "Subject options: 'quick note on [Business Name]'s mobile site' or '3-min video for [Business Name]?'",
    content: `Subject: quick note on [Business Name]'s mobile site

Hi [Name],

I was looking at [Business Name]'s [website / current Instagram ad] earlier and noticed [specific leak, e.g., the page takes over 4 seconds to open on mobile and there is no clear booking CTA above the fold].

My co-founder Timothy and I run Brandsor (brandsor.xyz). I handle brand design, fast websites, and AI promo videos, and he runs offer strategy and Meta/Google ads.

Would you mind if we record a private 3-minute video walking through the top 3 fixes to lift inquiries from your current traffic? You can hand it straight to your team to implement.

Best,
[Marvellous / Timothy]
Co-Founder, Brandsor
https://brandsor.xyz`,
  },
  {
    id: "outreach-play2-ecom",
    category: "Cold Outreach",
    title: "Play 2 — 15s Sample AI Video (E-Commerce / D2C)",
    platform: "DM or Cold Email",
    note: "Subject (if email): 15-sec promo video idea for [Product Name]",
    content: `Hey [Name], love the look of [Product Name] on your page.

I noticed most of your recent posts and ads are static photos. My co-founder and I produce studio-grade 15-second AI promo videos built specifically for Instagram Reels and Meta Ads, without needing a physical shoot.

Want me to make a free 15-second sample video for [Product Name] using your existing product photos so you can see how it looks?`,
  },
  {
    id: "outreach-play2-local",
    category: "Cold Outreach",
    title: "Play 2 — 15s Sample AI Video (Clinics, Restaurants, Real Estate, Coaches)",
    platform: "DM or Cold Email",
    note: "Swap [Offer / Listing / Dish] to match their exact business.",
    content: `Hi [Name], I checked out [Business Name] and saw your [signature offer / dish / property listing / treatment].

Most businesses in your space still run static flyers on Instagram and Meta Ads, which people scroll straight past. My co-founder Timothy (paid ads) and I (design & AI video) turn existing photos and highlights into sharp 15-second AI promo reels built for Reels and Meta lead-gen ads.

Can we put together a free 15-second sample video for [Offer / Listing / Dish] this week and send the private link over for your feedback?`,
  },

  // --- FOLLOW-UPS ---
  {
    id: "followup-cadence",
    category: "Follow-Ups",
    title: "Day 3, Day 7 & Day 14 Follow-Up Cadence",
    platform: "DM / Email",
    note: "Keep follow-ups calm, short, and zero-guilt.",
    content: `DAY 3 (Gentle bump + 1 micro-insight):
Hey [Name], quick follow-up on this. One extra detail I noticed on [Business Name]'s site is [1-line observation, e.g., your Meta Pixel is not firing a Lead event on the contact form]. Still happy to send that free 3-min video if useful.

DAY 7 (Alternate angle):
Hi [Name], in case a website review is lower priority right now, we also put together free 15-second AI promo video samples for Instagram and Meta ads. You can also drop your link anytime at https://brandsor.xyz/teardown whenever timing fits.

DAY 14 (Clean close):
Hey [Name], I will assume this is not a focus right now and stop following up. Wishing you a strong month with [Business Name]. Feel free to reach back out anytime at hello@brandsor.xyz.`,
  },
  {
    id: "followup-reply-handling",
    category: "Follow-Ups",
    title: "Honest Reply Handling Cheat Sheet",
    platform: "DM / Email / WhatsApp",
    note: "Zero bluffing — direct honest answers when they ask for past work or price.",
    content: `WHEN THEY SAY "SEND YOUR PORTFOLIO":
Sure thing. You can view our Studio Concepts and technical craft at https://brandsor.xyz/work. Brandsor is a newly launched two-founder studio, which is why we prefer proving our quality directly on your business first with a free 3-minute teardown or 15-second AI video sample before you spend anything. Want us to send one over for [Business Name]?

WHEN THEY SAY "HOW MUCH DO YOU CHARGE?":
It depends on the exact scope, because an AI Video & Paid Ads Kit is different from a full Brand & Website Sprint. Once we look at your link (or finish your 3-minute teardown), we send a fixed quote upfront with 50% to start and 50% on delivery. Want to share your goal here or drop a 60-second brief at https://brandsor.xyz/contact?`,
  },

  // --- TEARDOWN GUIDE ---
  {
    id: "teardown-blueprint",
    category: "Teardown Guide",
    title: "3-Minute Teardown Recording Checklist (0:00 – 3:00)",
    platform: "OBS Studio / Loom (Free) -> Unlisted YouTube",
    note: "5-min prep: Open Tab 1 (Site + iPhone DevTools), Tab 2 (PageSpeed Mobile), Tab 3 (Meta Ad Library + Pixel Helper).",
    content: `0:00 – 0:15 (Marvellous — Desktop Homepage):
Intro both founders + promise 3 concrete fixes in under 3 minutes.

0:15 – 0:50 (Marvellous — Chrome DevTools iPhone View):
Call out 1–2 visual trust / mobile UX issues above the fold (small text, weak contrast, buried CTA).

0:50 – 1:15 (Marvellous — PageSpeed Insights Mobile):
Show mobile speed score in plain English + 1 quick SEO/AI-search win.

1:15 – 1:35 (Marvellous — Site / IG Grid):
Share 1 specific 15-second AI promo video idea and hand over to Timothy.

1:35 – 2:10 (Timothy — Headline & CTA / Form):
Read hero headline as a first-time buyer; flag vague CTAs, friction, or missing proof near the button.

2:10 – 2:45 (Timothy — Meta Ad Library & Pixel Helper):
Check ad-to-landing alignment, missing Pixel/CAPI tracking, and give 1 specific ad hook to test next week.

2:45 – 3:00 (Timothy — Zero-Pressure Close):
Summarize the 3 fixes. Invite them to hand it to their team or reply for a quick 15-min call.`,
  },
  {
    id: "teardown-delivery-msg",
    category: "Teardown Guide",
    title: "Teardown Delivery Message Template",
    platform: "Email / DM / WhatsApp",
    note: "Send right after uploading unlisted video.",
    content: `Hey [Name], here is the 3-minute teardown Marvellous and I recorded for [Business Name]:
[Unlisted YouTube or Loom Link]

Quick timestamp summary:
- 0:15 — Mobile first impression & [specific speed/UI issue]
- 1:35 — Offer headline & [specific conversion leak]
- 2:10 — [Ad landing page / pixel / video hook quick win]

Feel free to share it with your team. If you want us to put together a quick plan and fixed quote to fix these for you, just reply here and we will send over a couple of times for a short call.`,
  },
];

export const BRAND_KIT_ASSETS: BrandKitAsset[] = [
  {
    id: "wordmark-dark-svg",
    name: "Wordmark Lockup — Dark BG (Vector)",
    category: "Wordmarks",
    url: "/brand-kit/logo-wordmark-dark-bg.svg",
    filename: "brandsor-wordmark-dark-bg.svg",
    dimensions: "360 × 80",
    format: "SVG",
    usage: "Pure path outlines (no font needed). Use on dark decks, websites, and video overlays.",
    previewSurface: "dark",
  },
  {
    id: "wordmark-light-svg",
    name: "Wordmark Lockup — Light BG (Vector)",
    category: "Wordmarks",
    url: "/brand-kit/logo-wordmark-light-bg.svg",
    filename: "brandsor-wordmark-light-bg.svg",
    dimensions: "360 × 80",
    format: "SVG",
    usage: "Pure path outlines for white invoices, PDF proposals, and light documents.",
    previewSurface: "light",
  },
  {
    id: "wordmark-dark-png",
    name: "Wordmark Lockup — Dark BG (Transparent)",
    category: "Wordmarks",
    url: "/brand-kit/logo-wordmark-dark-bg.png",
    filename: "brandsor-wordmark-dark-bg.png",
    dimensions: "1440 × 320",
    format: "PNG",
    usage: "High-res transparent PNG for Canva, CapCut video watermarks, and dark social slides.",
    previewSurface: "dark",
  },
  {
    id: "wordmark-light-png",
    name: "Wordmark Lockup — Light BG (Transparent)",
    category: "Wordmarks",
    url: "/brand-kit/logo-wordmark-light-bg.png",
    filename: "brandsor-wordmark-light-bg.png",
    dimensions: "1440 × 320",
    format: "PNG",
    usage: "High-res transparent PNG for Google Docs proposals, letterhead, and light slides.",
    previewSurface: "light",
  },
  {
    id: "cube-svg",
    name: "Cube #06 Emblem (Vector)",
    category: "Cube & Icons",
    url: "/brand-kit/logo-cube-transparent.svg",
    filename: "brandsor-cube-transparent.svg",
    dimensions: "512 × 512",
    format: "SVG",
    usage: "Standalone scalable Cube #06 icon for Figma, merchandise, and UI badges.",
    previewSurface: "checker",
  },
  {
    id: "cube-png",
    name: "Cube #06 Emblem (Transparent PNG)",
    category: "Cube & Icons",
    url: "/brand-kit/logo-cube-transparent.png",
    filename: "brandsor-cube-transparent.png",
    dimensions: "1024 × 1024",
    format: "PNG",
    usage: "Transparent PNG watermark for AI promo reels, pitch decks, and social graphics.",
    previewSurface: "checker",
  },
  {
    id: "site-icon-svg",
    name: "Site Favicon Icon (Vector)",
    category: "Cube & Icons",
    url: "/icon.svg",
    filename: "brandsor-icon.svg",
    dimensions: "Vector",
    format: "SVG",
    usage: "Primary web icon and crisp browser favicon source.",
    previewSurface: "dark",
  },
  {
    id: "pwa-icon-512",
    name: "App / PWA Icon (512px)",
    category: "Cube & Icons",
    url: "/icon-512.png",
    filename: "brandsor-icon-512.png",
    dimensions: "512 × 512",
    format: "PNG",
    usage: "Square app icon for PWA home screen, Schema logo, and directory listings.",
    previewSurface: "dark",
  },
  {
    id: "avatar-dark",
    name: "Social Avatar — Obsidian Dark",
    category: "Social Avatars",
    url: "/brand-kit/avatar-dark-1080x1080.png",
    filename: "brandsor-avatar-dark-1080x1080.png",
    dimensions: "1080 × 1080",
    format: "PNG",
    usage: "Primary profile picture for Instagram, LinkedIn, X, YouTube, Facebook & WhatsApp Business.",
    previewSurface: "dark",
  },
  {
    id: "avatar-light",
    name: "Social Avatar — Clean Light",
    category: "Social Avatars",
    url: "/brand-kit/avatar-light-1080x1080.png",
    filename: "brandsor-avatar-light-1080x1080.png",
    dimensions: "1080 × 1080",
    format: "PNG",
    usage: "Alternate light-mode avatar for press kits, dark directories, and partner logos.",
    previewSurface: "light",
  },
  {
    id: "banner-linkedin",
    name: "LinkedIn Company Banner (2x)",
    category: "Banners",
    url: "/brand-kit/linkedin-company-banner-2256x382.png",
    filename: "brandsor-linkedin-company-banner-2256x382.png",
    dimensions: "2256 × 382",
    format: "PNG",
    usage: "LinkedIn Company Page cover with left logo safe zone clear.",
    previewSurface: "dark",
  },
  {
    id: "banner-x",
    name: "X / Twitter Header Banner (2x)",
    category: "Banners",
    url: "/brand-kit/x-header-banner-3000x1000.png",
    filename: "brandsor-x-header-banner-3000x1000.png",
    dimensions: "3000 × 1000",
    format: "PNG",
    usage: "X profile header with bottom-left avatar safe zone clear.",
    previewSurface: "dark",
  },
  {
    id: "banner-youtube",
    name: "YouTube Channel Banner",
    category: "Banners",
    url: "/brand-kit/youtube-channel-banner-2560x1440.png",
    filename: "brandsor-youtube-channel-banner-2560x1440.png",
    dimensions: "2560 × 1440",
    format: "PNG",
    usage: "YouTube channel art centered inside the 1546 × 423 mobile-safe zone.",
    previewSurface: "dark",
  },
  {
    id: "banner-facebook",
    name: "Facebook Page Cover Banner (2x)",
    category: "Banners",
    url: "/brand-kit/facebook-cover-banner-1640x624.png",
    filename: "brandsor-facebook-cover-banner-1640x624.png",
    dimensions: "1640 × 624",
    format: "PNG",
    usage: "Facebook Business Page cover centered for desktop & mobile cropping.",
    previewSurface: "dark",
  },
  {
    id: "og-main",
    name: "Primary OpenGraph Share Card (2x)",
    category: "Link Previews",
    url: "/og-image.png",
    filename: "brandsor-og-image-2400x1260.png",
    dimensions: "2400 × 1260",
    format: "PNG",
    usage: "Default rich preview when sharing brandsor.xyz on LinkedIn, X, Slack, and Facebook.",
    previewSurface: "dark",
  },
  {
    id: "og-whatsapp",
    name: "WhatsApp Square Share Card",
    category: "Link Previews",
    url: "/og-whatsapp.png",
    filename: "brandsor-og-whatsapp-800x800.png",
    dimensions: "800 × 800",
    format: "PNG",
    usage: "Square link preview card for WhatsApp, Telegram, and mobile chats.",
    previewSurface: "dark",
  },
  {
    id: "flyer-01",
    name: "Flyer 01 — Cinema Spotlight (3D Cube)",
    category: "Promo Flyers",
    url: "/brand-kit/flyer-01-cinema-spotlight.png",
    filename: "brandsor-flyer-01-cinema-spotlight.png",
    dimensions: "2160 × 2700 (4:5)",
    format: "PNG",
    usage: "High-impact dark 3D Brandsor cube promo flyer for Instagram, LinkedIn & WhatsApp Status.",
    previewSurface: "dark",
  },
  {
    id: "flyer-02",
    name: "Flyer 02 — Swiss Poster (Hire One Team)",
    category: "Promo Flyers",
    url: "/brand-kit/flyer-02-swiss-one-team.png",
    filename: "brandsor-flyer-02-swiss-one-team.png",
    dimensions: "2160 × 2700 (4:5)",
    format: "PNG",
    usage: "Bold halftone collage street poster pitching all 4 Brandsor services together.",
    previewSurface: "light",
  },
  {
    id: "flyer-03",
    name: "Flyer 03 — Editorial Services Sheet",
    category: "Promo Flyers",
    url: "/brand-kit/flyer-03-editorial-services.png",
    filename: "brandsor-flyer-03-editorial-services.png",
    dimensions: "2160 × 2700 (4:5)",
    format: "PNG",
    usage: "Clean 2x2 service breakdown covering Brand, Websites, AI Promo Videos & Paid Ads.",
    previewSurface: "light",
  },
  {
    id: "flyer-04",
    name: "Flyer 04 — AI Promo Videos Poster",
    category: "Promo Flyers",
    url: "/brand-kit/flyer-04-swiss-ai-videos.png",
    filename: "brandsor-flyer-04-swiss-ai-videos.png",
    dimensions: "2160 × 2700 (4:5)",
    format: "PNG",
    usage: "Promotional flyer highlighting 15s product launch reels, ad hooks & explainers.",
    previewSurface: "light",
  },
  {
    id: "flyer-05",
    name: "Flyer 05 — Fast Websites & SEO Poster",
    category: "Promo Flyers",
    url: "/brand-kit/flyer-05-swiss-fast-websites.png",
    filename: "brandsor-flyer-05-swiss-fast-websites.png",
    dimensions: "2160 × 2700 (4:5)",
    format: "PNG",
    usage: "Promotional flyer pitching sub-2s mobile websites, Google SEO & AI search readiness.",
    previewSurface: "light",
  },
  {
    id: "flyer-06",
    name: "Flyer 06 — Free 3-Min Teardown Poster",
    category: "Promo Flyers",
    url: "/brand-kit/flyer-06-swiss-free-teardown.png",
    filename: "brandsor-flyer-06-swiss-free-teardown.png",
    dimensions: "2160 × 2700 (4:5)",
    format: "PNG",
    usage: "Direct lead-magnet flyer driving prospects straight to brandsor.xyz/teardown.",
    previewSurface: "dark",
  },
];

export const DAY_ONE_CHECKLIST: LaunchChecklistItem[] = [
  {
    id: "env-admin-password",
    group: "Tech & Email",
    label: "Set ADMIN_PASSWORD & ADMIN_AUTH_SECRET in Vercel",
    hint: "Locks /admin with strong credentials (never share publicly).",
  },
  {
    id: "email-dns-warmup",
    group: "Pre-Outreach (4 Essentials)",
    label: "Buy hello@brandsor.xyz + add SPF, DKIM & DMARC TXT records in Cloudflare DNS",
    hint: "Prevents cold outreach from landing in Spam. Warm up slowly: 10–15 handwritten DMs/emails per day (never blast 100 on Day 1).",
  },
  {
    id: "payments-setup",
    group: "Pre-Outreach (4 Essentials)",
    label: "Test instant Naira (₦) & USD/GBP ($/£) payment links before pitching foreign brands",
    hint: "Test Paystack/Flutterwave USD, Selar USD, Grey/Geegpay, or Wise + 50% upfront deposit invoice PDF.",
  },
  {
    id: "three-spec-videos",
    group: "Pre-Outreach (4 Essentials)",
    label: "Render & embed 3 real 15-second showcase video ads on brandsor.xyz & @brandsorhq",
    hint: "Produce 1 skincare/perfume AI ad, 1 watch/fashion AI ad, and 1 SaaS Remotion motion launch reel—embed muted tap-to-unmute player on homepage.",
  },
  {
    id: "meta-ad-library-list",
    group: "Pre-Outreach (4 Essentials)",
    label: "Build 50-brand active advertiser list from Meta Ad Library (facebook.com/ads/library)",
    hint: "Target e-commerce, skincare, fashion, clinics & SaaS running tired static flyers for 14+ days (they already spend money on ads!).",
  },
  {
    id: "env-brevo",
    group: "Tech & Email",
    label: "Add free BREVO_API_KEY in Vercel & test /contact and /free-kit forms",
    hint: "300 free emails/day delivered straight to hello@brandsor.xyz (or backup brandsorhq@gmail.com).",
  },
  {
    id: "seo-gsc-bing",
    group: "Search & AI",
    label: "Verify brandsor.xyz in Google Search Console, GA4 (G-PHKPJDS76P) & Bing Webmaster Tools",
    hint: "Submit https://brandsor.xyz/sitemap.xml and ping IndexNow above whenever new guides launch.",
  },
  {
    id: "social-uploads",
    group: "Social Profiles",
    label: "Upload avatars, banners & bios on LinkedIn (/company/brandsor), IG (@brandsorhq), X & TikTok",
    hint: "Use the Brand Kit & Outreach/Bios tabs right inside this app.",
  },
  {
    id: "outreach-5s-hook",
    group: "Case Studies & Outreach",
    label: "Send 5 custom 5-second watermarked product hook samples/day to Meta Ad Library prospects",
    hint: "Takes 25 mins per prospect using their product photo—never build free 3-week websites!",
  },
  {
    id: "founding-case-study-offer",
    group: "Case Studies & Outreach",
    label: "Close first 2–3 paid 50%-off Founding Case-Study Video Ad Packs",
    hint: "Still paid 50% upfront + written agreement for testimonial & permission to showcase ad metrics.",
  },
  {
    id: "dm-gift-hooks",
    group: "DM-Keyword Free Gifts",
    label: 'Run DM Keyword #1 ("HOOKS") -> Free Leak Grader + 15 Video Ad Hooks (brandsor.xyz/free-kit)',
    hint: "Post short reel/carousel on IG & LinkedIn: 'Comment or DM HOOKS for 15 scroll-stopping 3-second video ad scripts.'",
  },
  {
    id: "dm-gift-video-blueprint",
    group: "DM-Keyword Free Gifts",
    label: 'Package DM Keyword #2 ("VIDEO") -> 72-Hour AI & Motion Video Ad Blueprint PDF',
    hint: "1-page visual PDF covering 3-second hook framing, 9:16 Reels/TikTok safe zones & -14 LUFS sound checklist.",
  },
  {
    id: "dm-gift-ad-fatigue",
    group: "DM-Keyword Free Gifts",
    label: 'Package DM Keyword #3 ("ADS") -> Meta Creative Fatigue & Landing Page Leak Fix PDF',
    hint: "Shows paying advertisers 10 landing page & creative swaps that cut cost per lead.",
  },
  {
    id: "dm-gift-brand-trust",
    group: "DM-Keyword Free Gifts",
    label: 'Package DM Keyword #4 ("BRAND") -> 12 Visual Mistakes Making Good Businesses Look Cheap PDF',
    hint: "Before/after visual checklist of blurry logos, font clashes & cluttered flyers -> leads into Brand & Website Sprint.",
  },
];

export const QUOTE_PACKAGES: QuotePackageSpec[] = [
  {
    id: "brand-website",
    name: "Brand & Website Sprint",
    defaultTimeline: "3–4 Weeks",
    defaultNgn: 650000,
    defaultUsd: 1500,
    deliverables: [
      "Brand identity system (logo direction, colors, typography & visual guidelines)",
      "Plain-English, customer-focused page copy and layout hierarchy",
      "Custom Next.js website built for fast mobile loading",
      "Google SEO, structured schema & AI search setup (llms.txt)",
      "Direct lead routing to your inbox, CRM, or booking calendar",
    ],
  },
  {
    id: "ai-video-ads",
    name: "AI Video & Paid Ads Kit",
    defaultTimeline: "2–3 Weeks",
    defaultNgn: 450000,
    defaultUsd: 1200,
    deliverables: [
      "Custom 15–20s AI promo videos & short-form ad hooks (Reels, Shorts, TikTok)",
      "High-contrast static ad creatives matched to your offer",
      "Dedicated mobile-first campaign landing page built to convert",
      "Meta & Google Ads setup with verified Pixel, CAPI & GA4 tracking",
      "Weekly lead-focused reporting & campaign optimization",
    ],
  },
  {
    id: "full-growth-partner",
    name: "Full Brandsor Growth Partner",
    defaultTimeline: "4–6 Weeks",
    defaultNgn: 1200000,
    defaultUsd: 3000,
    deliverables: [
      "Complete brand identity & reusable website design system",
      "Multi-page custom Next.js website + dedicated ad landing pages",
      "AI promo video suite & tested ad creatives for paid social",
      "Full Meta & Google Ads setup, tracking & optimization",
      "Google SEO & AI search architecture with direct access to Marvellous & Timothy",
    ],
  },
];
