/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        'nsic-blue': '#003366',
        'nsic-gold': '#FFD700',
      }
    },
  },
  plugins: [],
}


