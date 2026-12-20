import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0B0B0B",
        bone: "#F3F0E9",
        paper: "#E8E4DA",
        rust: "#B23B2E",
        smoke: "#8A867D",
      },
      fontFamily: {
        display: ["Archivo", "Arial Black", "Helvetica", "sans-serif"],
        sans: ["Space Grotesk", "Arial", "sans-serif"],
        gothic: ["UnifrakturMaguntia", "Georgia", "serif"],
      },
      letterSpacing: {
        tightest: "-0.06em",
      },
      keyframes: {
        fadeUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};

export default config;
