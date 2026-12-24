"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandMark from "./BrandMark";

const NAV_LINKS = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/#process", label: "Process" },
  { href: "/#faq", label: "FAQ" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4 pointer-events-none">
        <div
          className={`pointer-events-auto max-w-5xl mx-auto flex items-center justify-between gap-3 rounded-full px-3.5 py-2 sm:px-5 sm:py-2.5 liquid-glass-dark ${
            scrolled ? "liquid-glass-dark-scrolled" : ""
          }`}
        >
          {/* Brand */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group rounded-full pl-1 pr-2 py-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <BrandMark className="w-8 h-8 sm:w-9 sm:h-9 transition-transform duration-200 group-hover:scale-[1.04]" />
            <span className="font-display font-extrabold text-lg sm:text-xl tracking-tight text-white">
              Brandsor
            </span>
          </Link>

          {/* Desktop Centered Links */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isHash = item.href.startsWith("/#");
              const active =
                !isHash &&
                (pathname === item.href || pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`text-sm font-medium transition-colors rounded-full px-2.5 py-1.5 ${
                    active ? "text-white font-semibold bg-white/10" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Solid-White Displace CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="/contact"
              className="group inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-zinc-100 text-obsidian px-5 py-2.5 text-sm font-bold transition-colors duration-200"
            >
              Start a Project
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-2">
            <Link
              href="/contact"
              className="inline-flex items-center gap-1 rounded-full bg-white text-obsidian px-3.5 py-2 text-xs font-bold min-h-[38px]"
            >
              Start
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full border border-white/15 bg-white/10 text-white active:scale-95 transition-transform"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Liquid Glass Sheet */}
      {isMobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/55 backdrop-blur-sm pt-20 px-4 pb-6 flex flex-col justify-between"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <div
            className="rounded-3xl p-4 liquid-glass-dark space-y-1.5"
            onClick={(e) => e.stopPropagation()}
          >
            {NAV_LINKS.map((item) => {
              const isHash = item.href.startsWith("/#");
              const active =
                !isHash &&
                (pathname === item.href || pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`min-h-[50px] flex items-center justify-between rounded-2xl px-4 py-3 text-base font-semibold transition-colors ${
                    active
                      ? "bg-white/15 text-white"
                      : "text-zinc-200 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-70" />
                </Link>
              );
            })}

            <div className="pt-3 mt-2 border-t border-white/12">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-2xl bg-white text-obsidian px-5 py-3 text-base font-bold"
              >
                Start a Project
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
