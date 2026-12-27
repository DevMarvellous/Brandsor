# The 72-Hour AI & Motion Video Ad Storyboard & Spec Kit
> Compact production cheat sheet by Brandsor (https://brandsor.xyz)

Stop burning ad budget on slow 30-second logo intros. Use this 15-second commercial blueprint for Instagram Reels, TikTok, and Meta Ads.

---

## 1. The 15-Second Scroll-Stopping Shot Grid
- **0.0s – 2.5s (THE HOOK):** Zero logo intro. Open immediately on high-contrast product texture motion, a sharp visual contrast, or a 4-word bold pattern interrupt calling out the exact buyer pain.
- **2.5s – 7.5s (VISUAL PROOF):** 2–3 tight cuts (under 2s each) showing the product or app UI solving the problem cleanly—shot from crisp real product photography or sharp vector motion graphics.
- **7.5s – 11.5s (SINGLE BENEFIT):** One concrete reason to care (faster results, cleaner build, zero monthly bloat). Never cram 5 features into 4 seconds.
- **11.5s – 15.0s (CRISP OFFER & CTA):** Clean dark or high-contrast end card with 1 clear action (`Shop Now`, `Send DM`, or `yourdomain.com`).

## 2. Mobile 9:16 Safe Zones (`1080 x 1920`)
- Keep all headlines & product focal points inside:
  - **Top margin:** Clear top `240px` (status bar & Reels header)
  - **Bottom margin:** Clear bottom `420px` (caption & CTA button overlay)
  - **Right margin:** Clear right `160px` (Like / Comment / Share icons)
- **Typography Rule:** Never leave text generation to an AI video model. Render clean visual footage text-free, then composite crisp bold typography in post.

## 3. Broadcast Sound Mastering (`-14 LUFS` Local FFmpeg One-Liner)
Normalize dialogue + SFX so your ad hits clean and loud without clipping on phone speakers:
```bash
ffmpeg -i input.mp4 -af "loudnorm=I=-14:TP=-1.5:LRA=11" -c:v copy -c:a aac -b:a 192k output_mastered.mp4
```

## 4. The 3-Hook Testing Rule
Before scaling ad spend, export **3 variants** swapping **only the first 3 seconds**:
1. **Visual Shock / Texture Hook**
2. **Problem Callout Hook**
3. **Direct Value / Price-Anchor Hook**

Need studio-grade AI or motion video ads shipped in 72 hours?
- Start a brief: https://brandsor.xyz/contact
- Free 15 Video Hooks & Leak Grader: https://brandsor.xyz/free-kit
