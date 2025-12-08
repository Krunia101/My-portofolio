/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy1: "#0B1A2A",
        navy2: "#112A46",
        navy3: "#2C3E55",
        white1: "#F3F4F5",
        grey1:  "#A7B3BD",
        gold1:  "#DCB13C",
      },
    },
  },
  plugins: [],
};
