import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class", '[data-theme="dark"]'],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./content/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          DEFAULT: "var(--bg-primary)",
          card: "var(--bg-card)",
          subtle: "var(--bg-subtle)",
        },
        peach: {
          DEFAULT: "var(--bg-alt)",
          light: "var(--bg-alt-light)",
        },
        maroon: {
          DEFAULT: "var(--accent-maroon)",
          dark: "var(--accent-maroon-hover)",
          footer: "var(--bg-footer)",
          tint: "var(--accent-maroon-tint)",
          glow: "var(--accent-maroon-glow)",
        },
        amberwarm: {
          DEFAULT: "var(--accent-amber)",
        },
        ink: {
          DEFAULT: "var(--text-primary)",
          muted: "var(--text-muted)",
          soft: "var(--text-soft)",
        },
        warm: {
          border: "var(--border-card)",
          divider: "var(--border-divider)",
        },
      },
      fontFamily: {
        serif: ["var(--font-fraunces)", "Georgia", "serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      boxShadow: {
        card: "var(--shadow-card)",
        "card-hover": "var(--shadow-card-hover)",
        dropdown: "var(--shadow-dropdown)",
        glow: "var(--shadow-glow)",
      },
      borderRadius: {
        card: "16px",
        btn: "8px",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 34s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
