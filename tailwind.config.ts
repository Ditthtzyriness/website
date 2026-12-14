import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: "#FDFBF7",
        ink: "#111111",
        sun: "#FFD644",
        coral: "#FF6B6B",
        mint: "#4ECDC4",
      },
      fontFamily: {
        display: ["var(--font-space)", "sans-serif"],
        body: ["var(--font-jakarta)", "sans-serif"],
        mono: ["var(--font-jetbrains)", "monospace"],
      },
      boxShadow: {
        hard: "4px 4px 0px 0px #111111",
        "hard-sm": "2px 2px 0px 0px #111111",
        "hard-lg": "8px 8px 0px 0px #111111",
      },
    },
  },
  plugins: [],
};

export default config;
