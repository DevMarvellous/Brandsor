import React from "react";
import { Linkedin, Instagram, Mail, Globe } from "lucide-react";
import { STUDIO_CONTACT } from "@/lib/agency-data";

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export type SocialLink = {
  label: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
  external?: boolean;
};

// Dedicated Brandsor studio channels
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Email Brandsor",
    href: `mailto:${STUDIO_CONTACT.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "Brandsor on LinkedIn",
    href: STUDIO_CONTACT.linkedin,
    Icon: Linkedin,
    external: true,
  },
  {
    label: "Brandsor on Instagram",
    href: STUDIO_CONTACT.instagram,
    Icon: Instagram,
    external: true,
  },
  {
    label: "Brandsor on X",
    href: STUDIO_CONTACT.x,
    Icon: XIcon,
    external: true,
  },
  {
    label: "Brandsor Website",
    href: "https://brandsor.xyz",
    Icon: Globe,
    external: true,
  },
];

export default function SocialIcons() {
  return (
    <div className="flex items-center gap-3">
      {SOCIAL_LINKS.map(({ label, href, Icon, external }) => (
        <a
          key={label}
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          aria-label={label}
          className="w-9 h-9 rounded-full border border-white/10 bg-surface-dark text-zinc-400 hover:border-signal/60 hover:text-signal flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-signal"
        >
          <Icon className="w-4 h-4" />
        </a>
      ))}
    </div>
  );
}
