import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: {
          50: "#f8fafc",
          100: "#eef2f7",
          200: "#d8e0ea",
          500: "#64748b",
          700: "#263244",
          900: "#0f172a",
          950: "#07111f"
        },
        jewel: {
          emerald: "#047857",
          sapphire: "#1d4ed8",
          ruby: "#be123c",
          gold: "#b7791f",
          rose: "#be6670"
        },
        champagne: "#f6dfb7",
        pearl: "#fbfaf8"
      },
      fontFamily: {
        sans: [
          "Inter",
          "ui-sans-serif",
          "system-ui",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "sans-serif"
        ],
        display: ["Georgia", "Cambria", "Times New Roman", "serif"]
      },
      boxShadow: {
        glow: "0 24px 80px rgba(183, 121, 31, 0.18)",
        lift: "0 18px 55px rgba(15, 23, 42, 0.14)"
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(18px)" },
          "100%": { opacity: "1", transform: "translateY(0)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        shimmer: {
          "0%": { backgroundPosition: "-220% 0" },
          "100%": { backgroundPosition: "220% 0" }
        },
        "slide-in": {
          "0%": { opacity: "0", transform: "translateX(18px)" },
          "100%": { opacity: "1", transform: "translateX(0)" }
        }
      },
      animation: {
        "fade-up": "fade-up 700ms ease forwards",
        float: "float 5s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite",
        "slide-in": "slide-in 350ms ease forwards"
      }
    }
  },
  plugins: []
};

export default config;
