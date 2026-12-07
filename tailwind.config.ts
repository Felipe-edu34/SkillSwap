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
        stone: "rgb(var(--bg-stone) / <alpha-value>)",
        surface: "rgb(var(--bg-surface) / <alpha-value>)",
        "surface-hover": "rgb(var(--bg-surface-hover) / <alpha-value>)",
        edge: "rgb(var(--border-subtle) / <alpha-value>)",
        "edge-strong": "rgb(var(--border-strong) / <alpha-value>)",
        ink: "rgb(var(--text-primary) / <alpha-value>)",
        "ink-secondary": "rgb(var(--text-secondary) / <alpha-value>)",
        "ink-muted": "rgb(var(--text-muted) / <alpha-value>)",
        terracotta: {
          DEFAULT: "rgb(var(--terracotta) / <alpha-value>)",
          vivid: "rgb(var(--terracotta-vivid) / <alpha-value>)",
          hover: "rgb(var(--terracotta-hover) / <alpha-value>)",
          soft: "rgb(var(--terracotta-soft) / <alpha-value>)",
          border: "rgb(var(--terracotta-border) / <alpha-value>)",
          ink: "rgb(var(--terracotta-ink) / <alpha-value>)",
        },
        olive: {
          DEFAULT: "rgb(var(--olive) / <alpha-value>)",
          hover: "rgb(var(--olive-hover) / <alpha-value>)",
          soft: "rgb(var(--olive-soft) / <alpha-value>)",
          border: "rgb(var(--olive-border) / <alpha-value>)",
          ink: "rgb(var(--olive-ink) / <alpha-value>)",
        },
        ochre: {
          DEFAULT: "rgb(var(--ochre) / <alpha-value>)",
          vivid: "rgb(var(--ochre-vivid) / <alpha-value>)",
          hover: "rgb(var(--ochre-hover) / <alpha-value>)",
          soft: "rgb(var(--ochre-soft) / <alpha-value>)",
          border: "rgb(var(--ochre-border) / <alpha-value>)",
          ink: "rgb(var(--ochre-ink) / <alpha-value>)",
        },
        danger: {
          DEFAULT: "rgb(var(--danger) / <alpha-value>)",
          soft: "rgb(var(--danger-soft) / <alpha-value>)",
          border: "rgb(var(--danger-border) / <alpha-value>)",
          ink: "rgb(var(--danger-ink) / <alpha-value>)",
        },
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(31, 26, 22, 0.05)",
        earth:
          "0 8px 24px -6px rgba(31, 26, 22, 0.07), 0 2px 6px -2px rgba(31, 26, 22, 0.04)",
        "earth-lg":
          "0 18px 40px -12px rgba(31, 26, 22, 0.14), 0 4px 12px -4px rgba(31, 26, 22, 0.06)",
      },
      transitionTimingFunction: {
        fluid: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
