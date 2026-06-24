import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        heading: ["var(--font-heading)", "Georgia", "serif"],
        body: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          navy: {
            DEFAULT: "#1B3A6B",
            light: "#2A4F8A",
            dark: "#122847",
          },
          yellow: {
            DEFAULT: "#F5A623",
            light: "#F7BC5E",
          },
          black: {
            DEFAULT: "#0A0A0A",
            light: "#1A1A1A",
          },
        },
      },
      fontSize: {
        "display-xl": [
          "clamp(3.5rem, 10vw, 9rem)",
          { lineHeight: "0.95", letterSpacing: "-0.02em" },
        ],
        "display-lg": [
          "clamp(2.5rem, 6vw, 5.5rem)",
          { lineHeight: "1.0", letterSpacing: "-0.02em" },
        ],
        "display-md": [
          "clamp(2rem, 4vw, 3.5rem)",
          { lineHeight: "1.1", letterSpacing: "-0.01em" },
        ],
      },
      spacing: {
        section: "clamp(4rem, 10vw, 8rem)",
        "section-lg": "clamp(6rem, 14vw, 12rem)",
      },
      maxWidth: {
        content: "72rem",
        narrow: "48rem",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
        "out-cubic": "cubic-bezier(0.33, 1, 0.68, 1)",
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(0%)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        marquee: "marquee 30s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
