import colors from 'tailwindcss/colors';

/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        'brand-blue': '#2D5BFF',
        'brand-orange': '#FF5F38',
        'brand-black': '#1A1A1A',
        'brand-lime': '#C5FF41',
        'brand-bg': '#B0C4DE',
        'brand-surface': '#F8F9FB',
        gray: {
          ...colors.neutral,
          700: '#262626',
          800: '#171717',
          900: '#0A0A0A',
          950: '#000000',
        }
      },
      fontFamily: {
        'satoshi': ['Satoshi', 'sans-serif'],
      }
    },
  },
  plugins: [],
}
// Force tailwind reload
