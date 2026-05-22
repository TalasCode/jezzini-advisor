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
        ink: "#07111F",
        midnight: "#0B1628",
        steel: "#7E8A9E",
        mist: "#D9E0EA",
        cloud: "#F4F7FB",
        line: "rgba(126, 138, 158, 0.22)",
        gold: "#C9B07A",
      },
      boxShadow: {
        panel: "0 30px 80px -42px rgba(4, 13, 28, 0.72)",
        soft: "0 22px 50px -28px rgba(6, 15, 30, 0.45)",
      },
      backgroundImage: {
        grid: "linear-gradient(rgba(217, 224, 234, 0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(217, 224, 234, 0.08) 1px, transparent 1px)",
      },
      fontFamily: {
        sans: ["var(--font-manrope)", "sans-serif"],
        display: ["var(--font-cormorant)", "serif"],
      },
      maxWidth: {
        "8xl": "88rem",
      },
    },
  },
  plugins: [],
};

export default config;
