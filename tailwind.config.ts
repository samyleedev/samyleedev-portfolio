import type { Config } from "tailwindcss";

export default {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      // couleurs de la maquette (variables --fg, --muted, --line, --cell, --acc) et bleu du CV
      colors: {
        ink: "#0e0f13",
        acc: "#9db8f2",
        brand: "#2b4ea2",
        muted: "#ffffffa8",
        line: "#ffffff1a",
        cell: "#ffffff08",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        hand: ["var(--font-hand)", "cursive"],
      },
      keyframes: {
        marquee: {
          "0%": { transform: "translateX(-100vw)" },
          "100%": { transform: "translateX(100vw)" },
        },
      },
      animation: {
        marquee: "marquee linear 30s infinite",
      },
    },
  },
  plugins: [],
} satisfies Config;
