// tailwind.config.js
const defaultTheme = require('tailwindcss/defaultTheme')

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/**/*.{js,jsx,ts,tsx}',
  ],
  theme: {
    extend: {
      colors: {
        primary: "#0C2B5F",     // Dark blue
        secondary: "#1D88BB",   // Light blue
        gold: "#E5AE2F",        // Gold
        lightBlue: "#E6F2FA",   // Light blue background
        darkGray: "#1F2937",    // Dark gray text
        softGray: "#F3F4F6",    // Soft gray
      }
    }
  },
  plugins: [],
};
