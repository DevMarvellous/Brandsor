"use client";

import { useEffect, useRef } from "react";

/**
 * Brandsor signature #F2A900 Amber Liquid Glass atmospheric motion backdrop.
 * Pure GPU-accelerated CSS + subtle desktop pointer-reactive amber spotlight
 * (0 KB image/video download = instant mobile LCP).
 */
export default function HeroMotionBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const container = containerRef.current;
    const spotlight = spotlightRef.current;
    if (!container || !spotlight) return;

    let rafId = 0;
    let targetX = 0;
    let targetY = 0;
    let curX = 0;
    let curY = 0;
    let active = false;

    const animate = () => {
      curX += (targetX - curX) * 0.55;
      curY += (targetY - curY) * 0.55;
      spotlight.style.transform = `translate3d(${(curX - 280).toFixed(1)}px, ${(
        curY - 280
      ).toFixed(1)}px, 0)`;

      if (Math.abs(targetX - curX) > 0.4 || Math.abs(targetY - curY) > 0.4) {
        rafId = window.requestAnimationFrame(animate);
      } else {
        rafId = 0;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse") return;
      const rect = container.getBoundingClientRect();
      const inside =
        e.clientY >= rect.top - 80 &&
        e.clientY <= rect.bottom + 80 &&
        e.clientX >= rect.left &&
        e.clientX <= rect.right;

      if (!inside) {
        if (active) {
          active = false;
          spotlight.style.opacity = "0";
        }
        return;
      }

      targetX = e.clientX - rect.left;
      targetY = e.clientY - rect.top;

      if (!active) {
        active = true;
        curX = targetX;
        curY = targetY;
        spotlight.style.opacity = "1";
      }

      if (!rafId) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none bg-[#09090B]"
    >
      {/* Subtle architectural perspective grid */}
      <div
        className="absolute -inset-24 opacity-[0.16] brandsor-grid-drift"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(242,169,0,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(ellipse 90% 80% at 50% 35%, #000 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 90% 80% at 50% 35%, #000 25%, transparent 100%)",
        }}
      />

      {/* Desktop mouse-reactive warm amber hero spotlight */}
      <div
        ref={spotlightRef}
        className="hidden md:block absolute top-0 left-0 w-[560px] h-[560px] rounded-full opacity-0 transition-opacity duration-500 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(242,169,0,0.22) 0%, rgba(255,176,32,0.08) 42%, transparent 72%)",
        }}
      />

      {/* Rich Brandsor #F2A900 amber-gold backlight behind floating glass prisms */}
      <div
        className="absolute -top-24 right-[-8%] h-[620px] w-[860px] rounded-full blur-3xl brandsor-ribbon-a"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242,169,0,0.52) 0%, rgba(255,149,0,0.26) 44%, transparent 72%)",
        }}
      />

      {/* Secondary warm amber lower-left ambient beam */}
      <div
        className="absolute bottom-[-22%] left-[-10%] h-[500px] w-[700px] rounded-full blur-3xl brandsor-ribbon-b"
        style={{
          background:
            "radial-gradient(ellipse at center, rgba(242,169,0,0.28) 0%, rgba(217,119,6,0.12) 48%, transparent 72%)",
        }}
      />

      {/* Floating Amber Liquid Glass Prism #1 (right upper architectural slab) */}
      <div
        className="absolute top-[14%] right-[4%] sm:right-[7%] w-44 h-44 sm:w-72 sm:h-72 rounded-[36px] brandsor-glass-float-a"
        style={{
          background:
            "linear-gradient(135deg, rgba(242,169,0,0.26) 0%, rgba(255,255,255,0.08) 52%, rgba(242,169,0,0.12) 100%)",
          backdropFilter: "blur(24px) saturate(200%)",
          WebkitBackdropFilter: "blur(24px) saturate(200%)",
          border: "1px solid rgba(255,220,130,0.38)",
          boxShadow:
            "inset 0 2px 0 rgba(255,255,255,0.42), inset 0 -1px 0 rgba(242,169,0,0.35), 0 24px 64px rgba(0,0,0,0.45)",
        }}
      />

      {/* Floating Amber Liquid Glass Prism #2 (lower right overlapping orb/pill) */}
      <div
        className="absolute bottom-[22%] right-[16%] sm:right-[22%] w-28 h-28 sm:w-44 sm:h-44 rounded-full brandsor-glass-float-b"
        style={{
          background:
            "radial-gradient(circle at 30% 25%, rgba(255,225,140,0.42) 0%, rgba(242,169,0,0.22) 55%, rgba(242,169,0,0.06) 100%)",
          backdropFilter: "blur(20px) saturate(210%)",
          WebkitBackdropFilter: "blur(20px) saturate(210%)",
          border: "1px solid rgba(255,224,140,0.45)",
          boxShadow:
            "inset 0 2px 0 rgba(255,255,255,0.55), 0 18px 48px rgba(242,169,0,0.25)",
        }}
      />

      {/* Moving hairline amber specular sweep */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#F2A900] to-transparent brandsor-scan-x" />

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
