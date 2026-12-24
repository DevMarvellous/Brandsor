"use client";

/**
 * Displace-inspired 60fps pure-CSS atmospheric cinema backdrop.
 * Zero video/image payload for instant mobile LCP (< 0.5s), zero JS loop lag,
 * and respects prefers-reduced-motion automatically.
 */
export default function HeroMotionBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-[#09090B]"
    >
      {/* Subtle architectural perspective grid */}
      <div
        className="absolute -inset-24 opacity-[0.16] brandsor-grid-drift"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.09) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.09) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 35%, #000 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 35%, #000 25%, transparent 100%)",
        }}
      />

      {/* Warm Brandsor amber-orange cinema light ribbon */}
      <div
        className="absolute -top-32 right-[-10%] h-[580px] w-[820px] rounded-full blur-3xl brandsor-ribbon-a"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(255,154,0,0.42) 0%, rgba(242,169,0,0.22) 45%, transparent 72%)",
        }}
      />

      {/* Secondary warm amber counter-glow on lower left */}
      <div
        className="absolute bottom-[-22%] left-[-10%] h-[480px] w-[680px] rounded-full blur-3xl brandsor-ribbon-b"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242,169,0,0.22) 0%, rgba(255,122,0,0.09) 48%, transparent 72%)",
        }}
      />

      {/* Moving hairline amber specular sweep */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2A900]/80 to-transparent brandsor-scan-x" />

      {/* Crisp bottom vignette grounding the bottom metadata strip */}
      <div
        className="absolute inset-x-0 bottom-0 h-44"
        style={{
          background: "linear-gradient(to top, #09090B 0%, rgba(9,9,11,0) 100%)",
        }}
      />
    </div>
  );
}
