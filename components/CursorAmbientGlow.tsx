"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only (#F2A900 Amber Liquid Glass) cursor lighting & interactive ring.
 * - Ring locks 1:1 instantly to pointer coordinates (zero drag / zero lag).
 * - Soft ambient glow tracks tightly on GPU transform with zero React re-renders.
 * - Automatically inert on touch/mobile devices and prefers-reduced-motion.
 */
export default function CursorAmbientGlow() {
  const auraRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || prefersReduced) return;

    const aura = auraRef.current;
    const ring = ringRef.current;
    if (!aura || !ring) return;

    let targetX = -400;
    let targetY = -400;
    let auraX = -400;
    let auraY = -400;
    let visible = false;
    let hoveringInteractive = false;
    let pressed = false;
    let rafId = 0;

    const INTERACTIVE_SELECTOR =
      'a, button, [role="button"], [role="tab"], input, textarea, select, label, summary';

    const updateRingNow = () => {
      const scale = pressed ? 0.84 : hoveringInteractive ? 1.5 : 1;
      ring.style.transform = `translate3d(${(targetX - 11).toFixed(1)}px, ${(
        targetY - 11
      ).toFixed(1)}px, 0) scale(${scale})`;
    };

    const tickAura = () => {
      // Snappy 0.62 follow so ambient light feels responsive with zero sluggish drag
      auraX += (targetX - auraX) * 0.62;
      auraY += (targetY - auraY) * 0.62;

      aura.style.transform = `translate3d(${(auraX - 200).toFixed(1)}px, ${(
        auraY - 200
      ).toFixed(1)}px, 0)`;

      if (Math.abs(targetX - auraX) > 0.3 || Math.abs(targetY - auraY) > 0.3) {
        rafId = window.requestAnimationFrame(tickAura);
      } else {
        auraX = targetX;
        auraY = targetY;
        aura.style.transform = `translate3d(${(targetX - 200).toFixed(1)}px, ${(
          targetY - 200
        ).toFixed(1)}px, 0)`;
        rafId = 0;
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType && e.pointerType !== "mouse" && e.pointerType !== "pen") return;

      targetX = e.clientX;
      targetY = e.clientY;

      if (!visible) {
        visible = true;
        auraX = targetX;
        auraY = targetY;
        aura.style.opacity = "1";
        ring.style.opacity = "1";
      }

      const el = e.target as Element | null;
      const isInteractive = Boolean(el?.closest?.(INTERACTIVE_SELECTOR));
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
        ring.style.borderColor = isInteractive
          ? "rgba(242, 169, 0, 0.78)"
          : "rgba(242, 169, 0, 0.42)";
        ring.style.backgroundColor = isInteractive
          ? "rgba(242, 169, 0, 0.14)"
          : "rgba(255, 255, 255, 0.03)";
      }

      // Instant 1:1 update for the cursor ring — zero frame delay
      updateRingNow();

      if (!rafId) {
        rafId = window.requestAnimationFrame(tickAura);
      }
    };

    const onPointerDown = () => {
      pressed = true;
      updateRingNow();
    };

    const onPointerUp = () => {
      pressed = false;
      updateRingNow();
    };

    const onMouseLeaveWindow = () => {
      visible = false;
      aura.style.opacity = "0";
      ring.style.opacity = "0";
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", onMouseLeaveWindow);

    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      document.documentElement.removeEventListener("mouseleave", onMouseLeaveWindow);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="hidden md:block pointer-events-none fixed inset-0 z-40 overflow-hidden select-none"
    >
      {/* Responsive ambient amber spotlight aura */}
      <div
        ref={auraRef}
        className="pointer-events-none fixed top-0 left-0 w-[400px] h-[400px] rounded-full opacity-0 transition-opacity duration-200 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(242,169,0,0.13) 0%, rgba(242,169,0,0.045) 36%, rgba(242,169,0,0) 70%)",
        }}
      />

      {/* Instant 1:1 Liquid Glass cursor ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 w-[22px] h-[22px] rounded-full opacity-0 will-change-transform"
        style={{
          border: "1px solid rgba(242, 169, 0, 0.42)",
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 0 14px rgba(242, 169, 0, 0.24)",
          transition:
            "opacity 150ms ease, border-color 140ms ease, background-color 140ms ease",
        }}
      />
    </div>
  );
}
