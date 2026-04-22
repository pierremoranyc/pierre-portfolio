/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        ink: {
          950: "#04080f",
          900: "#07111f",
          850: "#0a1628",
          800: "#0e1c31",
        },
        electric: {
          200: "#b8efff",
          300: "#77dcff",
          400: "#30c9ff",
          500: "#00a9ff",
          600: "#0077ff",
        },
        signal: {
          mint: "#4fe3c1",
          gold: "#f6c65b",
        },
      },
      boxShadow: {
        "blue-soft": "0 0 36px rgba(0, 169, 255, 0.16)",
        "card-hover": "0 22px 70px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(119, 220, 255, 0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(119, 220, 255, 0.055) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};
