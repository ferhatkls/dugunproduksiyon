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
      colors: {
        "surface-canvas": "#0B0C0E",
        "surface-elevated": "#121417",
        "surface-card": "#181B1F",
        "surface-container": "#1f2022",
        "surface-container-high": "#292a2c",
        "border-hairline": "#26292E",
        primary: {
          DEFAULT: "#f2ca50",
          container: "#d4af37",
          fixed: "#ffe088",
          dark: "#b89025",
        },
        secondary: {
          DEFAULT: "#e9c176",
          container: "#604403",
          fixed: "#ffdea5",
        },
        tertiary: "#d1cec9",
        "cream-muted": "#C2BFB8",
        "gold-muted": "#A38035",
        "text-pure": "#FFFFFF",
        "on-surface": "#e3e2e5",
        "on-surface-variant": "#d0c5af",
      },
      fontFamily: {
        serif: ["'Playfair Display'", "Georgia", "serif"],
        sans: ["'Plus Jakarta Sans'", "-apple-system", "sans-serif"],
        display: ["'Playfair Display'", "serif"],
      },
      letterSpacing: {
        tag: "0.18em",
        "tag-wide": "0.26em",
        "tag-widest": "0.32em",
      },
      spacing: {
        "space-xs": "0.25rem",
        "space-sm": "0.5rem",
        "space-md": "1rem",
        "space-lg": "2rem",
        "space-xl": "3.5rem",
        "space-2xl": "6rem",
        gutter: "1.5rem",
        "gutter-desktop": "2.5rem",
        margin: "1.5rem",
        "margin-tablet": "3rem",
        "margin-desktop": "6rem",
      },
      borderRadius: {
        none: "0px",
      },
      animation: {
        "ken-burns": "kenburns 28s ease-in-out infinite alternate",
        "film-glow": "filmGlowSweep 16s ease-in-out infinite",
        "sound-wave": "soundWave 1.2s ease-in-out infinite",
        "pulse-subtle": "pulseSubtle 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        kenburns: {
          "0%": { transform: "scale(1.0)" },
          "50%": { transform: "scale(1.06) translate(-0.5%, -0.5%)" },
          "100%": { transform: "scale(1.0)" },
        },
        filmGlowSweep: {
          "0%": { transform: "translateX(-100%) rotate(25deg)", opacity: "0" },
          "30%": { opacity: "0.12" },
          "60%": { opacity: "0.12" },
          "100%": { transform: "translateX(200%) rotate(25deg)", opacity: "0" },
        },
        soundWave: {
          "0%, 100%": { height: "4px" },
          "50%": { height: "18px" },
        },
        pulseSubtle: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.4" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
