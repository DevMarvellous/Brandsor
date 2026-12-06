"use client";

import Link from "next/link";
import { useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/work", label: "What We Build" },
  { href: "/audit", label: "Free Audit" },
  { href: "/estimate", label: "Scope Planner" },
];

export default function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  return (
    <>
      <header className="w-full sticky top-0 z-50 border-b border-zinc-200/80 dark:border-zinc-800/80 bg-ivory/90 dark:bg-ink/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            {/* Exact Former Brandsor Logo: #F2A900 Gold Background + Bold Black B */}
            <span className="w-9 h-9 rounded-lg bg-primary text-black flex items-center justify-center font-sans font-extrabold text-xl leading-none transition-transform group-hover:scale-105">
              B
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-display font-extrabold text-lg tracking-tight text-ink dark:text-ivory">
                Brandsor
              </span>
              <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-500 dark:text-zinc-400">
                Digital Agency
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-7" aria-label="Main navigation">
            {NAV_LINKS.map((item) => {
              const active =
                item.href !== "/#services" &&
                (pathname === item.href || pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-sm font-semibold transition-colors ${
                    active
                      ? "text-primary-dark dark:text-primary"
                      : "text-zinc-700 dark:text-zinc-300 hover:text-ink dark:hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop Right Controls */}
          <div className="hidden md:flex items-center gap-3 shrink-0">
            <ThemeToggle />
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 rounded-full bg-primary hover:bg-primary-dark text-black px-5 py-2.5 text-sm font-bold shadow-sm transition-colors"
            >
              Book a Call
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Mobile Controls */}
          <div className="flex md:hidden items-center gap-1.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="p-2 rounded-xl border border-zinc-200 dark:border-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[65px] bottom-0 z-40 bg-ivory dark:bg-ink border-t border-zinc-200 dark:border-zinc-800 p-4 overflow-y-auto">
          <div className="flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const active =
                item.href !== "/#services" &&
                (pathname === item.href || pathname?.startsWith(`${item.href}/`));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`rounded-2xl px-4 py-3.5 text-base font-semibold transition-colors ${
                    active
                      ? "bg-primary/15 text-ink dark:text-primary"
                      : "hover:bg-zinc-100 dark:hover:bg-zinc-900 text-zinc-800 dark:text-zinc-200"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-4 mt-2 border-t border-zinc-200 dark:border-zinc-800">
              <Link
                href="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-primary text-black px-5 py-3.5 text-sm font-bold"
              >
                Book Discovery Call
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
