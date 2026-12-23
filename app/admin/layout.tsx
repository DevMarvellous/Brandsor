import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    default: "Brandsor Admin",
    template: "%s | Brandsor Admin",
  },
  description: "Private founder workspace for Brandsor operations.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
  manifest: "/admin-manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Brandsor HQ",
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-obsidian text-white selection:bg-signal selection:text-obsidian">
      {children}
    </div>
  );
}
