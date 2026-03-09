import type { Config } from "tailwindcss";

export default {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./data/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        coffee: {
          50: "#fff8f1",
          100: "#fcefdc",
          200: "#f6d5ae",
          300: "#efb97e",
          400: "#e69c56",
          500: "#d98231",
          600: "#b36523",
          700: "#864a1f",
          800: "#5c3318",
          900: "#2d1812",
          950: "#140c09"
        }
      },
      boxShadow: {
        glow: "0 20px 60px rgba(217, 130, 49, 0.22)"
      },
      keyframes: {
        floaty: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" }
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(22px)" },
          "100%": { opacity: "1", transform: "translateY(0px)" }
        },
        shine: {
          "0%": { transform: "translateX(-130%)" },
          "100%": { transform: "translateX(130%)" }
        }
      },
      animation: {
        floaty: "floaty 5s ease-in-out infinite",
        fadeUp: "fadeUp .8s ease both"
      }
    }
  },
  plugins: [],
} satisfies Config;
