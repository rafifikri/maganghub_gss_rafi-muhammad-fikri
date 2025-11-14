/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        poppins: ["Poppins", "sans-serif"],
      },
      colors: {
        "poke-yellow": "#FFCB05",
        "poke-blue": "#2A75BB",
        "poke-dark": "#333333",
      },
    },
  },
  plugins: [],
};
