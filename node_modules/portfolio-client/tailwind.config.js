/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        fynity: {
          base: "#061B13",
          panel: "#10251F",
          emerald: "#047857",
          gold: "#D6B56D",
          lightGold: "#F5D98B",
          muted: "#C4D1C9",
        },
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Playfair Display", "serif"],
      },
    },
  },
  plugins: [],
};
