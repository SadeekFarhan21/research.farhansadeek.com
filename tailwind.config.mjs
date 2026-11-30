/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,md,js,ts,jsx,tsx}'],
  darkMode: 'class',
  theme: {
    extend: {
      fontFamily: {
        sans: ['Quicksand', 'system-ui', '-apple-system', 'sans-serif'],
      },
    },
  },
  plugins: [],
};
