/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        winter: {
          50: "#f0f7fc",
          100: "#dcebf7",
          200: "#bfd8ec",
          300: "#94bad9",
          400: "#6393ba",
          500: "#3c6f97",
          600: "#285376",
          700: "#1c3c57",
          800: "#12273b",
          900: "#0c1927",
          950: "#07101b",
        },
        fire: {
          50: "#fff7ed",
          100: "#ffedd5",
          200: "#fed7aa",
          300: "#fdba74",
          400: "#fb923c",
          500: "#f97316",
          600: "#ea580c",
          700: "#c2410c",
          glow: "rgba(251, 146, 60, 0.35)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
