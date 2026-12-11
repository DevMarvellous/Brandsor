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
              {/* Exact Former Brandsor Logo: #F2A900 Gold Background + Bold Black B */}
              <span className="w-8 h-8 rounded-lg bg-primary text-black flex items-center justify-center font-sans font-extrabold text-lg leading-none">
                B
              </span>
              <span className="font-display font-extrabold text-xl tracking-tight text-ink dark:text-ivory">
                Brandsor
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-zinc-600 dark:text-zinc-400 max-w-sm">
              A remote full-service digital agency helping businesses build stronger brands and grow online through branding, web development, digital marketing and search optimisation.
            </p>
            <a
              href="https://wa.me/2349030891731?text=Hi%20Brandsor%2C%20I%27d%20like%20to%20discuss%20a%20website%20or%20marketing%20project."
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
                <Link href="/#services" className="hover:text-primary transition-colors">
                  Services &amp; Capabilities
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-primary transition-colors">
                  What We Build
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
              Free Growth Tools
            </h3>
            <ul className="space-y-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <li>
                <Link
                  href="/audit"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  2-Minute Website &amp; Marketing Audit
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
              <li>
                <Link
                  href="/estimate"
                  className="inline-flex items-center gap-1 hover:text-primary transition-colors"
                >
                  Interactive Scope &amp; Timeline Planner
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-zinc-200 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400">
            <p>© {new Date().getFullYear()} Brandsor (brandsor.xyz) · Full-Service Digital Agency.</p>
            <span className="hidden sm:inline" aria-hidden="true">·</span>
            <p>
              Built by{" "}
              <a
                href="https://marveldevelops.com"
                target="_blank"
                rel="noopener"
                className="font-semibold text-zinc-600 dark:text-zinc-300 underline decoration-zinc-400/60 underline-offset-2 hover:text-primary transition-colors"
              >
                Marvel Develops
              </a>
            </p>
          </div>
          <SocialIcons />
        </div>
      </div>
    </footer>
  );
}
