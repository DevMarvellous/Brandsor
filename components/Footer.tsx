import Link from "next/link";
import { ArrowUpRight, Mail, Globe } from "lucide-react";
import BrandMark from "./BrandMark";
import SocialIcons from "./SocialIcons";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export default function Footer() {
  return (
    <footer className="w-full bg-[#09090B] text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 py-14 sm:px-8 sm:py-18">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group">
              <BrandMark className="w-9 h-9" />
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                Brandsor
              </span>
            </Link>

            <p className="text-sm sm:text-base leading-relaxed text-zinc-400 max-w-sm">
              Digital studio building brand identities, fast custom websites, AI &amp; motion video
              ads, and paid campaigns.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="apple-btn-glass-dark inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium"
              >
                <Mail className="w-4 h-4 text-[#F2A900]" />
                {STUDIO_CONTACT.email}
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-xs text-zinc-400">
                <Globe className="w-3.5 h-3.5" />
                Global Remote
              </span>
            </div>
          </div>

          {/* Studio Links */}
          <div className="md:col-span-3 space-y-3.5">
            <h3 className="font-display text-sm font-bold text-white">Studio</h3>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-400">
              <li>
                <Link href="/services" className="hover:text-white transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Work
                </Link>
              </li>
              <li>
                <Link href="/guides" className="hover:text-white transition-colors">
                  Guides
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About &amp; Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Action Column */}
          <div className="md:col-span-4 space-y-3.5">
            <h3 className="font-display text-sm font-bold text-white">Work With Us</h3>
            <ul className="space-y-3 text-sm sm:text-base text-zinc-300">
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 text-[#F2A900] hover:text-white font-semibold transition-colors"
                >
                  Start a Project (60-Sec Brief)
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
              <li>
                <Link
                  href="/free-kit"
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
                >
                  Free Leak Grader &amp; 15 Ad Hooks
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
              <li>
                <Link
                  href="/free"
                  className="inline-flex items-center gap-1.5 text-zinc-300 hover:text-white transition-colors"
                >
                  Free Studio Kits &amp; Checklists
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-zinc-400 hover:text-white transition-colors"
                >
                  Explore All Services
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
            </ul>
            <p className="text-xs sm:text-sm text-zinc-500 leading-relaxed pt-1">
              Direct studio replies {STUDIO_CONTACT.responseTime.toLowerCase()}.
            </p>
          </div>
        </div>

        <div className="mt-12 pt-7 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-zinc-500">
            <p>© {new Date().getFullYear()} Brandsor. All rights reserved.</p>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}
