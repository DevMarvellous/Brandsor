import { Linkedin, Instagram, Mail, Globe, type LucideIcon } from "lucide-react";
import { STUDIO_CONTACT } from "@/lib/agency-data";

export type SocialLink = {
  label: string;
  href: string;
  Icon: LucideIcon;
  external?: boolean;
};

// Dedicated Brandsor studio channels (placeholder social URLs ready for official handles)
export const SOCIAL_LINKS: SocialLink[] = [
  {
    label: "Email Brandsor",
    href: `mailto:${STUDIO_CONTACT.email}`,
    Icon: Mail,
    external: false,
  },
  {
    label: "Brandsor on LinkedIn",
    href: "https://www.linkedin.com/company/brandsor",
    Icon: Linkedin,
    external: true,
  },
  {
    label: "Brandsor on Instagram",
    href: "https://instagram.com/brandsor.xyz",
    Icon: Instagram,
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
