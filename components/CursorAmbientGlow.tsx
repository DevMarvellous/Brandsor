"use client";

import { useEffect, useRef } from "react";

/**
 * Subtle desktop-only (#F2A900 Amber Liquid Glass) cursor lighting & interactive ring.
 * - Zero React state re-renders (pure ref + requestAnimationFrame lerp on GPU transform).
 * - Automatically inert on touch/mobile devices and when prefers-reduced-motion is enabled.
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
    let ringX = -400;
    let ringY = -400;
    let visible = false;
    let hoveringInteractive = false;
    let pressed = false;
    let rafId = 0;
    let idleFrames = 0;

    const INTERACTIVE_SELECTOR =
      'a, button, [role="button"], [role="tab"], input, textarea, select, label, summary';

    const tick = () => {
      auraX += (targetX - auraX) * 0.13;
      auraY += (targetY - auraY) * 0.13;
      ringX += (targetX - ringX) * 0.3;
      ringY += (targetY - ringY) * 0.3;

      const scale = pressed ? 0.82 : hoveringInteractive ? 1.55 : 1;

      aura.style.transform = `translate3d(${(auraX - 210).toFixed(1)}px, ${(auraY - 210).toFixed(
        1
      )}px, 0)`;
      ring.style.transform = `translate3d(${(ringX - 11).toFixed(1)}px, ${(ringY - 11).toFixed(
        1
      )}px, 0) scale(${scale})`;

      const settled =
        Math.abs(targetX - auraX) < 0.25 &&
        Math.abs(targetY - auraY) < 0.25 &&
        Math.abs(targetX - ringX) < 0.25 &&
        Math.abs(targetY - ringY) < 0.25;

      if (settled) {
        idleFrames += 1;
      } else {
        idleFrames = 0;
      }

      if (idleFrames < 8) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const scheduleTick = () => {
      idleFrames = 0;
      if (!rafId) {
        rafId = window.requestAnimationFrame(tick);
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
        ringX = targetX;
        ringY = targetY;
        aura.style.opacity = "1";
        ring.style.opacity = "1";
      }

      const el = e.target as Element | null;
      const isInteractive = Boolean(el?.closest?.(INTERACTIVE_SELECTOR));
      if (isInteractive !== hoveringInteractive) {
        hoveringInteractive = isInteractive;
        ring.style.borderColor = isInteractive
          ? "rgba(242, 169, 0, 0.72)"
          : "rgba(242, 169, 0, 0.38)";
        ring.style.backgroundColor = isInteractive
          ? "rgba(242, 169, 0, 0.12)"
          : "rgba(255, 255, 255, 0.03)";
      }

      scheduleTick();
    };

    const onPointerDown = () => {
      pressed = true;
      scheduleTick();
    };

    const onPointerUp = () => {
      pressed = false;
      scheduleTick();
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
      {/* Soft ambient amber spotlight aura */}
      <div
        ref={auraRef}
        className="pointer-events-none fixed top-0 left-0 w-[420px] h-[420px] rounded-full opacity-0 transition-opacity duration-300 will-change-transform"
        style={{
          background:
            "radial-gradient(circle, rgba(242,169,0,0.13) 0%, rgba(242,169,0,0.045) 36%, rgba(242,169,0,0) 70%)",
        }}
      />

      {/* Delicate Liquid Glass cursor ring */}
      <div
        ref={ringRef}
        className="pointer-events-none fixed top-0 left-0 w-[22px] h-[22px] rounded-full opacity-0 will-change-transform"
        style={{
          border: "1px solid rgba(242, 169, 0, 0.38)",
          backgroundColor: "rgba(255, 255, 255, 0.03)",
          boxShadow:
            "inset 0 1px 0 rgba(255, 255, 255, 0.45), 0 0 14px rgba(242, 169, 0, 0.22)",
          transition:
            "opacity 220ms ease, border-color 180ms ease, background-color 180ms ease",
        }}
      />
    </div>
  );
}
