import { Twitter, Instagram, Github, Linkedin, type LucideIcon } from "lucide-react";

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  Icon: LucideIcon;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "LinkedIn", handle: "Brandsor", href: "https://www.linkedin.com/company/brandsor", Icon: Linkedin },
];

export default function SocialIcons() {
  return (
    <div className="flex items-center gap-4 text-zinc-500 dark:text-zinc-400">
      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className="transition-colors hover:text-primary">
          <Icon className="h-5 w-5" />
        </a>
      ))}
    </div>
  );
}
