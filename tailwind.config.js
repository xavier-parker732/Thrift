/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        background: "#050810",
        foreground: "#f5f7ff",
        surface: "#0A0F23",
        "surface-2": "#0f1530",
        gold: { DEFAULT: "#FFD700", soft: "#f7c948" },
        border: "rgba(255, 215, 0, 0.18)",
        "muted-foreground": "#8a93b8",
      },
      fontFamily: {
        display: ['"Syne"', "sans-serif"],
        body: ['"Rajdhani"', "sans-serif"],
      },
    },
  },
  plugins: [],
};
