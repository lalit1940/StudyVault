import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          DEFAULT: "#050505",
          950: "#070707",
          900: "#0b0b0c",
          800: "#121214",
          700: "#1a1a1d",
        },
        ember: {
          50: "#fff4ea",
          100: "#ffe3c7",
          200: "#ffc58f",
          300: "#ffa257",
          400: "#ff8130",
          500: "#f2640f",
          600: "#cc5500",
          700: "#a14308",
          800: "#7c360d",
          900: "#5c2a0e",
        },
        gold: {
          300: "#ffd58a",
          400: "#ffc261",
          500: "#f5a623",
        },
      },
      fontFamily: {
        display: ["Sora", "Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Display", "Segoe UI", "sans-serif"],
        sans: ["Inter", "-apple-system", "BlinkMacSystemFont", "SF Pro Text", "Segoe UI", "sans-serif"],
        mono: ["JetBrains Mono", "SF Mono", "ui-monospace", "Menlo", "monospace"],
      },
      boxShadow: {
        glass: "0 1px 0 0 rgba(255,255,255,0.08) inset, 0 0 0 1px rgba(255,255,255,0.06), 0 24px 60px -20px rgba(0,0,0,0.85), 0 8px 24px -8px rgba(0,0,0,0.6)",
        "glass-hover": "0 1px 0 0 rgba(255,190,120,0.22) inset, 0 0 0 1px rgba(255,128,48,0.35), 0 30px 80px -20px rgba(0,0,0,0.9), 0 0 60px -10px rgba(242,100,15,0.35)",
        ember: "0 0 0 1px rgba(255,150,70,0.5), 0 10px 40px -8px rgba(242,100,15,0.55)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "0.55" },
          "50%": { opacity: "1" },
        },
        sheen: {
          "0%": { transform: "translateX(-120%) skewX(-18deg)" },
          "100%": { transform: "translateX(220%) skewX(-18deg)" },
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0,0,0) scale(1)" },
          "50%": { transform: "translate3d(4%, -3%, 0) scale(1.08)" },
        },
      },
      animation: {
        float: "float 7s ease-in-out infinite",
        "glow-pulse": "glowPulse 4s ease-in-out infinite",
        sheen: "sheen 1.1s ease-in-out",
        drift: "drift 22s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
