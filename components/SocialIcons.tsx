import { Twitter, Instagram, Github, Linkedin, type LucideIcon } from "lucide-react";

export type SocialLink = {
  label: string;
  handle: string;
  href: string;
  Icon: LucideIcon;
};

export const SOCIAL_LINKS: SocialLink[] = [
  { label: "X", handle: "@marveldevelops_", href: "https://x.com/marveldevelops_", Icon: Twitter },
  { label: "Instagram", handle: "@marvel.develops", href: "https://instagram.com/marvel.develops", Icon: Instagram },
  { label: "LinkedIn", handle: "Marvellous Adepoju", href: "https://www.linkedin.com/in/marveldevelops", Icon: Linkedin },
  { label: "GitHub", handle: "DevMarvellous", href: "https://github.com/DevMarvellous", Icon: Github },
];

export default function SocialIcons() {
  return (
    <div className="flex items-center gap-4 text-zinc-500 dark:text-zinc-400">
      {SOCIAL_LINKS.map(({ label, href, Icon }) => (
        <a
          key={label}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={label}
          className="hover:text-primary transition-colors"
        >
          <Icon className="w-5 h-5" />
        </a>
      ))}
    </div>
  );
}
