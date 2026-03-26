import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ivory: "#FAF8F5",
        cream: "#F2EDE6",
        forest: "#2D6A4F",
        sage: "#52B788",
        charcoal: "#1A1A1A",
        "warm-gray": "#6B6B6B",
        coral: "#E63946",
        "card-border": "#E8E4DF",
      },
      fontFamily: {
        sans: [
          "Pretendard",
          "-apple-system",
          "BlinkMacSystemFont",
          "system-ui",
          "sans-serif",
        ],
        display: ["Space Grotesk", "Pretendard", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
