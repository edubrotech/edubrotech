import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        // Brand Identity from EduBroTech Logo
        brand: {
          terracotta: {
            DEFAULT: "#D34A32",
            hover: "#E0573E",
            dark: "#B33822",
            light: "#F7D8D0",
            subtle: "rgba(211, 74, 50, 0.12)",
            border: "rgba(211, 74, 50, 0.3)",
          },
          cream: {
            DEFAULT: "#F6EEDA",
            light: "#FFFDF7",
            muted: "#D8CEB9",
            dark: "#A39780",
            subtle: "rgba(246, 238, 218, 0.12)",
            border: "rgba(246, 238, 218, 0.25)",
          },
          amber: {
            DEFAULT: "#E5835C",
            light: "#F5B499",
            dark: "#BF613B",
            subtle: "rgba(229, 131, 92, 0.15)",
          },
          slate: {
            950: "#0A1017",
            900: "#0F1722",
            850: "#131E2B",
            800: "#182637",
            750: "#1E3045",
            700: "#263B54",
            600: "#365173",
            500: "#50729C",
            400: "#809EBF",
            300: "#B5C8DC",
            200: "#DCE5EE",
            100: "#F1F5F9",
          },
        },
        // Deep Slate Navy Surface System
        obsidian: {
          DEFAULT: "#0F1722",
          dark: "#0A1017",
          surface: "#131E2B",
          card: "rgba(19, 30, 43, 0.85)",
          border: "#263B54",
          borderLight: "#365173",
          hover: "#182637",
        },
        // Harmonized palette for seamless upgrade
        cyber: {
          emerald: "#D34A32", // Primary Accent: Brand Terracotta
          cyan: "#F6EEDA",    // Secondary Accent: Brand Cream
          mint: "#E5835C",    // Accent: Warm Amber / Coral
          muted: "#94A7BD",   // Slate Gray
          light: "#FFFDF7",   // Warm White
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "sans-serif"],
        heading: ["var(--font-heading)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      boxShadow: {
        "terracotta-glow": "0 0 25px -4px rgba(211, 74, 50, 0.45)",
        "cream-glow": "0 0 25px -4px rgba(246, 238, 218, 0.3)",
        "amber-glow": "0 0 25px -4px rgba(229, 131, 92, 0.35)",
        "emerald-glow": "0 0 25px -4px rgba(211, 74, 50, 0.45)",
        "cyan-glow": "0 0 25px -4px rgba(246, 238, 218, 0.3)",
        "mint-glow": "0 0 20px -4px rgba(229, 131, 92, 0.35)",
        "glass": "0 8px 32px 0 rgba(0, 0, 0, 0.45)",
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "brand-grid": "linear-gradient(to right, rgba(38, 59, 84, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 59, 84, 0.18) 1px, transparent 1px)",
        "cyber-grid": "linear-gradient(to right, rgba(38, 59, 84, 0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(38, 59, 84, 0.18) 1px, transparent 1px)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "brand-float": "brandFloat 6s ease-in-out infinite",
        "cyber-float": "brandFloat 6s ease-in-out infinite",
      },
      keyframes: {
        brandFloat: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
