import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1rem",
        sm: "1.25rem",
        md: "2rem",
        lg: "2.5rem",
        xl: "3rem",
        "2xl": "4rem",
      },
      screens: {
        "2xl": "1280px",
      },
    },
    extend: {
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        // EduNova Brand Palette from Document 04 & Phase 03.3A Hybrid Baseline
        navy: {
          950: "#0A1624", // Deep Slate / Ultra Navy
          900: "#10243A", // Midnight Navy
          800: "#1B365D", // Navy Surface / Royal Navy
          700: "#224E77",
          600: "#2C6395",
          100: "#E3EBF3",
          50: "#F1F5F9",
          base: "#0A1624",
          surface: "#1B365D",
        },
        gold: {
          700: "#8F6F30",
          600: "#AA863E",
          500: "#C6A15B", // Champagne Gold
          400: "#D4B476",
          300: "#E6CA85", // Light Gold Foil
          light: "#E6CA85",
          100: "#F6EEDC",
          50: "#FAF6EE",
        },
        ivory: {
          DEFAULT: "#F8F6F0", // Warm Ivory
          50: "#FCFBF8",
          100: "#F8F6F0",
          200: "#EFECE2",
          300: "#E4DEC8",
        },
        charcoal: "#252B32",
        "muted-grey": "#747B84",
        "slate-muted": "#64748B",
      },
      boxShadow: {
        luxury: "0 10px 30px -10px rgba(10, 22, 36, 0.15), 0 0 1px 1px rgba(198, 161, 91, 0.1)",
        "luxury-lg": "0 20px 40px -15px rgba(10, 22, 36, 0.25), 0 0 2px 1px rgba(198, 161, 91, 0.2)",
        "gold-glow": "0 0 20px -3px rgba(198, 161, 91, 0.35)",
        "gold-glow-lg": "0 0 35px -5px rgba(198, 161, 91, 0.45)",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
        camera: "cubic-bezier(0.45, 0.05, 0.55, 0.95)",
      },
      fontFamily: {
        playfair: ["var(--font-playfair)", "serif"],
        manrope: ["var(--font-manrope)", "sans-serif"],
        sans: ["var(--font-manrope)", "sans-serif"],
        serif: ["var(--font-playfair)", "serif"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(8px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.4s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
};

export default config;
