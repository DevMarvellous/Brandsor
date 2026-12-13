"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import BrandMark from "./BrandMark";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/work", label: "Craft" },
  { href: "/#pod", label: "Pod" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="w-full sticky top-0 z-50 border-b border-white/[0.08] bg-obsidian/90 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-xl"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <BrandMark className="w-9 h-9 transition-transform duration-200 group-hover:scale-[1.04]" />
            <span className="flex flex-col leading-none">
              <span className="font-display font-bold text-[17px] tracking-tight text-white">
                Brandsor
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-400 mt-0.5">
                Digital Studio
              </span>
            </span>
          </Link>

          {/* Desktop 4-Link Navigation */}
          <nav className="hidden md:flex items-center gap-8" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const isHash = item.href.startsWith("/#");
              const active =
                !isHash &&
                (pathname === item.href || pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal rounded-md px-1 py-0.5 ${
                    active ? "text-signal" : "text-zinc-300 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Primary Conversion CTA */}
          <div className="hidden md:flex items-center shrink-0">
            <Link
              href="/teardown"
              className="group inline-flex items-center gap-1.5 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-5 py-2.5 text-sm font-bold shadow-sm transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              Free 3-Min Teardown
              <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          {/* Mobile Hamburger Trigger */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-xl border border-white/15 bg-surface-dark text-white hover:border-signal/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[72px] bottom-0 z-40 bg-obsidian border-t border-white/10 px-4 py-6 overflow-y-auto">
          <div className="flex flex-col gap-1.5">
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
                  className={`min-h-[48px] flex items-center justify-between rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors ${
                    active
                      ? "bg-signal/15 text-signal border border-signal/30"
                      : "text-zinc-200 hover:bg-white/[0.05]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ArrowUpRight className="w-4 h-4 opacity-50" />
                </Link>
              );
            })}

            <div className="pt-5 mt-3 border-t border-white/10">
              <Link
                href="/teardown"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 rounded-full bg-signal hover:bg-signal-hover text-obsidian px-5 py-3.5 text-sm font-bold transition-colors"
              >
                Free 3-Min Teardown
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
