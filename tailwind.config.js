/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#f0f9ff',
          100: '#e0f2fe',
          200: '#bae6fd',
          300: '#7dd3fc',
          400: '#38bdf8',
          500: '#0ea5e9',
          600: '#0284c7',
          700: '#0369a1',
          800: '#075985',
          900: '#0c4a6e',
        },
        // Soft warm palette inspired by the Figma sidebar/cards
        sand: {
          50: '#fdf5eb',
          100: '#f7e6d5',
          200: '#f0d6be',
          300: '#e9c3a3',
          400: '#e0a57a',
          500: '#d98a55',
          600: '#c8703e',
          700: '#a45834',
          800: '#7c432a',
          900: '#5d3321',
        },
      },
    },
  },
  plugins: [],
}

