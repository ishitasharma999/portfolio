/** @type {import('tailwindcss').Config} */
module.exports = {
  // Every file that uses className must be listed so Tailwind can find the classes.
  content: ["./src/**/*.{ts,tsx}"],
  presets: [require("nativewind/preset")],
  // "class" lets the toggle button control the theme instead of only following the OS.
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        accent: {
          DEFAULT: "#0f766e",
          light: "#5eead4",
        },
      },
    },
  },
  plugins: [],
};
