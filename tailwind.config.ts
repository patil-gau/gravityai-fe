import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F7F9",
        foreground: "#0F0F12",
        border: "#E5E7EB",
        accent: {
          DEFAULT: "#F5F0FF",
          foreground: "#0F0F12",
        },
        ring: "#6E46FF",
        primary: {
          DEFAULT: "#F7F7F9",
          foreground: "#0F0F12",
        },
        purple: {
          50: "#F5F0FF",
          100: "#E8D9FF",
          200: "#D1B3FF",
          300: "#BA8DFF",
          400: "#C08CFF",
          500: "#8A5CFF",
          600: "#6E46FF",
          700: "#5A3ACC",
          800: "#452E99",
          900: "#302166",
        },
      },
      borderRadius: {
        lg: "1rem",
        md: "0.75rem",
        sm: "0.5rem",
      },
      boxShadow: {
        "lg/10": "0 10px 15px -3px rgba(0, 0, 0, 0.05), 0 4px 6px -2px rgba(0, 0, 0, 0.03)",
      },
      backgroundImage: {
        "gradient-purple": "linear-gradient(90deg, #6E46FF, #8A5CFF, #C08CFF)",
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
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
