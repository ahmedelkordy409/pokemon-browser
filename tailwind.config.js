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
          light: '#E0F2F7',
          DEFAULT: '#00B8D4',
          dark: '#0097A7',
        },
        accent: {
          purple: '#9C27B0',
          pink: '#E91E63',
        }
      },
    },
  },
  plugins: [],
}
