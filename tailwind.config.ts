import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "tli-green": "#10452e",
        "tli-green-dark": "#0a2e1c",
        "tli-green-light": "#156040",
        "tli-gold": "#cc9900",
        "tli-gold-dark": "#a67c00",
        "tli-gold-light": "#e6b800",
        "tli-blue": "#003366",
        "tli-blue-dark": "#002244",
      },
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
