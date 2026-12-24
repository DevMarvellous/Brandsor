"use client";

/**
 * Subtle, 60fps architectural motion backdrop for the Brandsor hero.
 * Zero heavy JS loops, zero tacky neon blobs, respects prefers-reduced-motion.
 */
export default function HeroMotionBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Subtle precision architectural grid */}
      <div
        className="absolute inset-0 opacity-[0.18] brandsor-grid-drift"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 30%, #000 30%, transparent 100%)",
        }}
      />

      {/* Slow architectural gold light-sweep beam across top right */}
      <div
        className="absolute -top-32 right-[-10%] h-[520px] w-[620px] rounded-full opacity-25 blur-3xl brandsor-beam-float"
        style={{
          background:
            "radial-gradient(circle at center, rgba(242,169,0,0.38) 0%, rgba(242,169,0,0.08) 48%, transparent 72%)",
        }}
      />

      {/* Subtle moving hairline scan beam */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-signal/60 to-transparent brandsor-scan-x" />
    </div>
  );
}
