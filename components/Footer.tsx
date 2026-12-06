import Link from "next/link";
import { ArrowUpRight, MessageSquare } from "lucide-react";
import SocialIcons from "./SocialIcons";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 dark:border-zinc-800 bg-white dark:bg-[#08080B] mt-16">
      <div className="max-w-6xl mx-auto px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="w-8 h-8 rounded-lg bg-ink dark:bg-primary text-primary dark:text-ink flex items-center justify-center font-display font-extrabold text-base border border-primary/30">
                B
              </span>
              <span className="font-display font-extrabold text-xl tracking-tight text-ink dark:text-ivory">
                Brandsor
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-sm">
              Brand identity systems, high-converting websites, and permanent Live Client Brand
              Portals built to earn immediate trust from serious buyers.
            </p>
            <a
              href="https://wa.me/2349030891731?text=Hi%20Brandsor%2C%20I%27d%20like%20to%20discuss%20a%20brand%20or%20website%20project."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-300 dark:border-zinc-700 px-4 py-2 text-xs font-bold text-ink dark:text-ivory hover:border-primary hover:text-primary transition-colors"
            >
              <MessageSquare className="w-3.5 h-3.5 text-primary" />
              Chat on WhatsApp (+234 903 089 1731)
            </a>
          </div>

          <div className="md:col-span-3 space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Agency
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <li>
                <Link href="/work" className="hover:text-primary transition-colors">
                  Case Studies &amp; Work
                </Link>
              </li>
              <li>
                <Link href="/brand-portal" className="hover:text-primary transition-colors">
                  Live Brand Portal Demo
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-primary transition-colors">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              Free Client Tools
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <li>
                <Link
                  href="/audit"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  2-Minute Brand &amp; Web Trust Audit
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/estimate"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Interactive Scope &amp; Budget Estimator
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            © {new Date().getFullYear()} Brandsor (`brandsor.xyz`). All rights reserved.
          </p>
          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}
