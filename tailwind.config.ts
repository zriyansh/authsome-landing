import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "#0A0A0A",
        surface: "#121212",
        elevated: "#171717",
        border: "#222222",
        text: {
          DEFAULT: "#FAFAFA",
          muted: "#A1A1A1",
          faint: "#737373",
        },
        accent: {
          DEFAULT: "#83CA16",
          soft: "#B9F5EB",
        },
        terminal: {
          bg: "#0F0F0F",
          chrome: "#171717",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
      maxWidth: {
        container: "1100px",
      },
      letterSpacing: {
        tightest: "-0.04em",
      },
    },
  },
  plugins: [],
};

export default config;
