import Link from "next/link";
import { ArrowUpRight, Mail, Globe } from "lucide-react";
import BrandMark from "./BrandMark";
import SocialIcons from "./SocialIcons";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export default function Footer() {
  return (
    <footer className="w-full bg-obsidian text-white border-t border-white/10">
      <div className="max-w-6xl mx-auto px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <BrandMark className="w-10 h-10" />
              <span className="font-display font-extrabold text-xl tracking-tight text-white">
                Brandsor
              </span>
            </Link>

            <p className="text-base leading-relaxed text-zinc-300 max-w-sm">
              A founder-led global remote digital studio uniting Brand &amp; UI Design, Custom Fast
              Websites, AI Promo Videos, and Paid Ads under one roof.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-1">
              <a
                href={`mailto:${STUDIO_CONTACT.email}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-surface-dark px-5 py-2.5 text-sm font-medium text-white hover:border-signal hover:text-signal transition-colors"
              >
                <Mail className="w-4 h-4 text-signal" />
                {STUDIO_CONTACT.email}
              </a>
              <span className="inline-flex items-center gap-1.5 font-mono text-sm text-zinc-300">
                <Globe className="w-4 h-4 text-zinc-400" />
                Global Remote
              </span>
            </div>
          </div>

          {/* Studio Links */}
          <div className="md:col-span-3 space-y-4">
            <h3 className="font-display text-base font-bold text-white">Studio</h3>
            <ul className="space-y-3.5 text-base text-zinc-300">
              <li>
                <Link href="/services" className="hover:text-signal transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-signal transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/#pod" className="hover:text-signal transition-colors">
                  Founders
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
            <h3 className="font-display text-base font-bold text-white">Start Here</h3>
            <ul className="space-y-3.5 text-base text-zinc-300">
              <li>
                <Link
                  href="/teardown"
                  className="inline-flex items-center gap-1.5 text-signal hover:text-white font-semibold transition-colors"
                >
                  Free 3-Min Video Teardown
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-1.5 hover:text-signal transition-colors"
                >
                  Start a Project (60-Sec Brief)
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </li>
            </ul>
            <p className="text-sm text-zinc-400 leading-relaxed pt-1">
              Direct replies from founders Marvellous &amp; Timothy{" "}
              {STUDIO_CONTACT.responseTime.toLowerCase()}.
            </p>
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-zinc-400">
            <p>
              © {new Date().getFullYear()} Brandsor ({STUDIO_CONTACT.domain}). All rights reserved.
            </p>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
          </div>
          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}
