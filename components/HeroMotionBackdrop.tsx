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

      {/* Warm tungsten architectural light ribbon (Displace cinema mood) */}
      <div
        className="absolute -top-36 right-[-12%] h-[540px] w-[760px] rounded-full blur-3xl brandsor-ribbon-a"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242,169,0,0.28) 0%, rgba(180,110,20,0.12) 45%, transparent 72%)",
        }}
      />

      {/* Cool silver-slate counter-beam for depth */}
      <div
        className="absolute bottom-[-24%] left-[-12%] h-[480px] w-[680px] rounded-full blur-3xl brandsor-ribbon-b"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(228,228,231,0.16) 0%, rgba(113,113,122,0.08) 45%, transparent 72%)",
        }}
      />

      {/* Moving hairline specular sweep */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent brandsor-scan-x" />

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
