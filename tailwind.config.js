/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        pattaya: ["Pattaya", "sans-serif"],
        kanit: ["Kanit", "sans-serif"],
        itim: ["Itim", "cursive"],
      },
    },
  },
  plugins: [],
};
