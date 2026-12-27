export interface BrandsorFreeGift {
  slug: string
  dmKeyword: string
  badge: string
  title: string
  shortDescription: string
  formatLabel: string
  readTime: string
  downloadUrl: string
  downloadFilename: string
  highlights: string[]
}

export const BRANDSOR_FREE_GIFTS: BrandsorFreeGift[] = [
  {
    slug: 'video-ad-storyboard',
    dmKeyword: 'VIDEO',
    badge: 'DM Keyword: VIDEO',
    title: '72-Hour AI & Motion Video Ad Storyboard & Spec Kit',
    shortDescription:
      'Second-by-second 15s commercial shot structure, 9:16 Reels/TikTok pixel safe zones, and the exact -14 LUFS FFmpeg audio mastering command.',
    formatLabel: 'Compact Blueprint (.MD)',
    readTime: '3-min read',
    downloadUrl: '/free-gifts/brandsor-72h-video-ad-storyboard.md',
    downloadFilename: 'Brandsor-72h-Video-Ad-Storyboard-Kit.md',
    highlights: [
      'Exact 0–2.5s Hook, 2.5–7.5s Proof, 7.5–11.5s Benefit & 11.5–15s Offer grid',
      '9:16 vertical safe-zone pixel margins so Reels/TikTok captions never block copy',
      'Copy-paste -14 LUFS FFmpeg mastering command + 3-hook testing rule',
    ],
  },
  {
    slug: 'meta-ad-fatigue-fix',
    dmKeyword: 'FATIGUE',
    badge: 'DM Keyword: FATIGUE',
    title: 'Meta Ads Creative Fatigue & Landing Page Leak Fix',
    shortDescription:
      '10 concrete creative and landing-page fixes to revive stalled Instagram & Facebook ad campaigns and cut wasted spend.',
    formatLabel: '10-Point Checklist (.MD)',
    readTime: '3-min read',
    downloadUrl: '/free-gifts/brandsor-meta-ad-fatigue-checklist.md',
    downloadFilename: 'Brandsor-Meta-Ads-Fatigue-Checklist.md',
    highlights: [
      'Exact frequency & CTR thresholds that signal creative fatigue early',
      'How to refresh winning ads by swapping only the opening 3 seconds',
      'Mobile landing speed, Pixel/CAPI verification & Meta Ad Library audit steps',
    ],
  },
  {
    slug: 'brand-trust-audit',
    dmKeyword: 'BRAND',
    badge: 'DM Keyword: BRAND',
    title: '12 Visual Mistakes Making Good Businesses Look Cheap',
    shortDescription:
      'A plain-English visual audit covering the exact logo, typography, link-preview, and contrast leaks costing you high-value buyers.',
    formatLabel: 'Brand Audit (.MD)',
    readTime: '3-min read',
    downloadUrl: '/free-gifts/brandsor-brand-visual-trust-audit.md',
    downloadFilename: 'Brandsor-12-Visual-Brand-Trust-Fixes.md',
    highlights: [
      'Fixes blurry logo exports, stretched circular avatars & broken WhatsApp OG cards',
      'Eliminates tiny unreadable mobile flyer copy & mismatched ad-to-site branding',
      'Fastest visual upgrades to raise perceived brand authority immediately',
    ],
  },
  {
    slug: 'reels-safezone-overlay',
    dmKeyword: 'SAFEZONE',
    badge: 'DM Keyword: SAFEZONE',
    title: 'Transparent 9:16 Reels, TikTok & Shorts Safe-Zone Overlay (PNG)',
    shortDescription:
      'A real pixel-accurate 1080×1920 transparent PNG overlay you drop directly onto your CapCut, Premiere, or DaVinci timeline so captions and icons never cover your ad copy.',
    formatLabel: 'Transparent PNG (1080×1920)',
    readTime: 'Instant use',
    downloadUrl: '/free-gifts/brandsor-9x16-safezone-overlay-1080x1920.png',
    downloadFilename: 'Brandsor-9x16-SafeZone-Overlay-1080x1920.png',
    highlights: [
      'Exact UI danger zones shaded cleanly: Top 240px, Bottom 420px & Right 160px',
      'Crisp dashed amber safe-area border with center crosshair alignment mark',
      'True transparent 32-bit PNG — delete the guide layer right before exporting',
    ],
  },
]

export function getBrandsorGiftBySlug(slug: string): BrandsorFreeGift | undefined {
  return BRANDSOR_FREE_GIFTS.find((g) => g.slug === slug)
}
