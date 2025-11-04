/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html"
  ],
  theme: {
    extend: {
      colors: {
        primary: '#22c55e', // Green 500
        secondary: '#2563eb', // Blue 600
      },
    },
  },
  plugins: [],
};

