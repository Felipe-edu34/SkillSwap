import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: [
          "var(--font-inter)",
          "system-ui",
          "-apple-system",
          "sans-serif",
        ],
        display: [
          "var(--font-display)",
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
        serif: [
          "var(--font-display)",
          "var(--font-inter)",
          "system-ui",
          "sans-serif",
        ],
      },
      colors: {
        canvas: "rgb(var(--bg-canvas) / <alpha-value>)",
        mist: "rgb(var(--bg-mist) / <alpha-value>)",
        surface: "rgb(var(--bg-surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--bg-surface-hover) / <alpha-value>)",
        edge: "rgb(var(--border-subtle) / <alpha-value>)",
        "edge-strong": "rgb(var(--border-strong) / <alpha-value>)",
        ink: "rgb(var(--text-primary) / <alpha-value>)",
        "ink-secondary": "rgb(var(--text-secondary) / <alpha-value>)",
        "ink-muted": "rgb(var(--text-muted) / <alpha-value>)",
        brand: {
          DEFAULT: "rgb(var(--brand) / <alpha-value>)",
          hover: "rgb(var(--brand-hover) / <alpha-value>)",
          soft: "rgb(var(--brand-soft) / <alpha-value>)",
          border: "rgb(var(--brand-border) / <alpha-value>)",
          ink: "rgb(var(--brand-ink) / <alpha-value>)",
        },
        sage: {
          DEFAULT: "rgb(var(--sage) / <alpha-value>)",
          hover: "rgb(var(--sage-hover) / <alpha-value>)",
          soft: "rgb(var(--sage-soft) / <alpha-value>)",
          border: "rgb(var(--sage-border) / <alpha-value>)",
          ink: "rgb(var(--sage-ink) / <alpha-value>)",
        },
        amber: {
          DEFAULT: "rgb(var(--amber) / <alpha-value>)",
          vivid: "rgb(var(--amber-vivid) / <alpha-value>)",
          hover: "rgb(var(--amber-hover) / <alpha-value>)",
          soft: "rgb(var(--amber-soft) / <alpha-value>)",
          border: "rgb(var(--amber-border) / <alpha-value>)",
          ink: "rgb(var(--amber-ink) / <alpha-value>)",
        },
        danger: {
          DEFAULT: "rgb(var(--danger) / <alpha-value>)",
          soft: "rgb(var(--danger-soft) / <alpha-value>)",
          border: "rgb(var(--danger-border) / <alpha-value>)",
          ink: "rgb(var(--danger-ink) / <alpha-value>)",
        },
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(16, 32, 39, 0.05)",
        calm:
          "0 8px 24px -6px rgba(16, 32, 39, 0.08), 0 2px 6px -2px rgba(16, 32, 39, 0.04)",
        "calm-lg":
          "0 18px 40px -12px rgba(16, 32, 39, 0.16), 0 4px 12px -4px rgba(16, 32, 39, 0.06)",
      },
      transitionTimingFunction: {
        fluid: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
