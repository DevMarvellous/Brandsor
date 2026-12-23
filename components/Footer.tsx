import Link from "next/link";
import { ArrowUpRight, Mail, Globe } from "lucide-react";
import BrandMark from "./BrandMark";
import SocialIcons from "./SocialIcons";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export default function Footer() {
  return (
    <footer className="w-full bg-obsidian text-white border-t border-white/[0.08]">
      <div className="max-w-6xl mx-auto px-4 py-14 sm:px-6 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <BrandMark className="w-9 h-9" />
              <span className="flex flex-col leading-none">
                <span className="font-display font-bold text-lg tracking-tight text-white">
                  Brandsor
                </span>
                <span className="font-mono text-[11px] text-zinc-400 mt-0.5">
                  Digital Studio
                </span>
              </span>
            </Link>

            <p className="text-sm leading-relaxed text-zinc-400 max-w-sm">
              A founder-led global remote studio uniting Brand &amp; UI/UX Design,
              Custom Websites, AI Promo Videos, and Paid Ads under one roof.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-surface-dark px-4 py-2 text-xs font-medium text-zinc-200 hover:border-signal hover:text-signal transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-signal" />
                {STUDIO_CONTACT.email}
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400">
                <Globe className="w-3.5 h-3.5 text-zinc-500" />
                Global Remote
              </span>
            </div>
          </div>

          {/* Studio Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Studio
            </h3>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li>
                <Link href="/services" className="hover:text-signal transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#services" className="hover:text-signal transition-colors">
                  Focused Sprints
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-signal transition-colors">
                  Selected Craft
                </Link>
              </li>
              <li>
                <Link href="/#pod" className="hover:text-signal transition-colors">
                  Meet the Founders
                </Link>
              </li>
              <li>
                <Link href="/#faq" className="hover:text-signal transition-colors">
                  Questions
                </Link>
              </li>
            </ul>
          </div>

          {/* Conversion Column */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-display text-sm font-semibold text-white">
              Start Here
            </h3>
            <ul className="space-y-3 text-sm text-zinc-300">
              <li>
                <Link
                  href="/teardown"
                  className="inline-flex items-center gap-1.5 text-signal hover:text-white font-medium transition-colors"
                >
                  Request a Free 3-Min Video Teardown
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 hover:text-signal transition-colors"
                >
                  Start a Project (60-Second Brief)
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
            <p className="text-xs text-zinc-500 leading-relaxed pt-1">
              Direct founder responses {STUDIO_CONTACT.responseTime.toLowerCase()}.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-5 gap-y-2 text-xs text-zinc-500">
            <p>
              © {new Date().getFullYear()} Brandsor ({STUDIO_CONTACT.domain}). All rights reserved.
            </p>
            <nav aria-label="Legal links" className="flex items-center gap-4">
              <Link href="/privacy" className="hover:text-zinc-200 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-zinc-200 transition-colors">
                Terms of Service
              </Link>
            </nav>
          </div>
          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}
