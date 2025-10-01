/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        night:    "#0a1020",
        midnight: "#0b1530",
        ink:      "#0f1b3d",
        primary: { 600: "#2563eb", 700: "#1d4ed8" }, // electric blue
        accent:  { 400: "#22d3ee", 500: "#06b6d4" }  // cyan accents
      },
      boxShadow: {
        soft: "0 10px 30px rgba(2,6,23,.40)"
      },
      borderRadius: {
        "2xl": "1.5rem"
      }
    }
  },
  plugins: []
};
