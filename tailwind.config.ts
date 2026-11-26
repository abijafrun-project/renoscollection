import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#F8F5EF",
        cream: "#EFE8DC",
        beige: "#D8C9B6",
        charcoal: "#292724",
        gold: "#B59A70",
        "gold-dark": "#967B52",
      },
      fontFamily: {
        serif: ["var(--font-cormorant)", "var(--font-arabic)", "Georgia", "serif"],
        sans: ["var(--font-jakarta)", "var(--font-arabic)", "system-ui", "sans-serif"],
        arabic: ["var(--font-arabic)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        editorial: "0.18em",
        luxury: "0.12em",
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
