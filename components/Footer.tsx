import Link from "next/link";
import { ArrowUpRight, MessageSquare, Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="w-full border-t border-zinc-200 bg-white dark:border-zinc-800 dark:bg-[#08080B]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-14">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="space-y-4 md:col-span-5">
            <Link href="/" className="inline-flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary font-sans text-lg font-extrabold leading-none text-black">B</span>
              <span className="font-display text-xl font-extrabold tracking-tight text-ink dark:text-ivory">Brandsor</span>
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
              We help businesses get noticed online, reach more customers and turn more website visitors into enquiries.
            </p>
            <a href="https://wa.me/2349030891731?text=Hi%20Brandsor%2C%20I%27d%20like%20to%20discuss%20a%20project." target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-zinc-300 px-4 py-2 text-xs font-bold text-ink transition hover:border-primary dark:border-zinc-700 dark:text-ivory">
              <MessageSquare className="h-3.5 w-3.5 text-primary" /> Chat with us on WhatsApp
            </a>
          </div>

          <div className="space-y-3 md:col-span-3">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Explore</h3>
            <ul className="space-y-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <li><Link href="/#services" className="transition-colors hover:text-primary">Our services</Link></li>
              <li><Link href="/work" className="transition-colors hover:text-primary">Our work</Link></li>
              <li><Link href="/contact" className="transition-colors hover:text-primary">Start a project</Link></li>
            </ul>
          </div>

          <div className="space-y-3 md:col-span-4">
            <h3 className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">Useful tools</h3>
            <ul className="space-y-2.5 text-sm font-medium text-zinc-700 dark:text-zinc-300">
              <li><Link href="/audit" className="inline-flex items-center gap-1 transition-colors hover:text-primary">Free website check <ArrowUpRight className="h-3.5 w-3.5" /></Link></li>
              <li><Link href="/estimate" className="inline-flex items-center gap-1 transition-colors hover:text-primary">Project planner <ArrowUpRight className="h-3.5 w-3.5" /></Link></li>
            </ul>
            <a href="https://www.linkedin.com/company/brandsor" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 pt-2 text-sm font-semibold text-zinc-600 transition hover:text-primary dark:text-zinc-300">
              <Linkedin className="h-4 w-4" /> Follow Brandsor on LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-200 pt-6 text-center dark:border-zinc-800 sm:flex-row sm:text-left">
          <p className="text-xs text-zinc-500 dark:text-zinc-400">© {new Date().getFullYear()} Brandsor. All rights reserved.</p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">Built by <a href="https://marveldevelops.com" target="_blank" rel="noopener" className="font-semibold text-zinc-600 underline decoration-zinc-400/60 underline-offset-2 transition hover:text-primary dark:text-zinc-300">Marvel Develops</a></p>
        </div>
      </div>
    </footer>
  );
}
