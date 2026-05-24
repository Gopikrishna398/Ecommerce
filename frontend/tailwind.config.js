/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0f172a",
        mist: "#f8fafc",
        ember: "#ea580c",
        sand: "#f8f5ef",
      },
      fontFamily: {
        sans: ['"Manrope"', "ui-sans-serif", "system-ui", "sans-serif"],
        display: ['"Clash Display"', '"Manrope"', "ui-sans-serif", "sans-serif"],
      },
      boxShadow: {
        float: "0 18px 45px rgba(15, 23, 42, 0.14)",
      },
    },
  },
  plugins: [],
};
