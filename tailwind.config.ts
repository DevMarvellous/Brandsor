import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        obsidian: "#09090B",
        "surface-dark": "#121217",
        "surface-light": "#F4F5F7",
        // Compatibility alias mapped to cool stone (zero warm cream)
        alabaster: "#F4F5F7",
        signal: "#F2A900",
        "signal-hover": "#D99700",
        // High-contrast ink on light surfaces (replaces low-contrast amber-ink)
        "amber-ink": "#18181B",
        primary: "#F2A900",
        ink: "#09090B",
      },
      fontFamily: {
        sans: ["'DM Sans'", "system-ui", "-apple-system", "sans-serif"],
        display: ["'Bricolage Grotesque'", "system-ui", "sans-serif"],
        mono: ["'IBM Plex Mono'", "ui-monospace", "monospace"],
      },
      boxShadow: {
        "studio-sm": "0 1px 2px rgba(9, 9, 11, 0.05), 0 1px 3px rgba(9, 9, 11, 0.04)",
        "studio-md": "0 8px 24px rgba(9, 9, 11, 0.06), 0 1px 3px rgba(9, 9, 11, 0.04)",
        "studio-dark": "0 20px 48px -16px rgba(0, 0, 0, 0.55)",
      },
    },
  },
  plugins: [require("@tailwindcss/typography")],
};

export default config;
