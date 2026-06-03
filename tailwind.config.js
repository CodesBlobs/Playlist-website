/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      backdropBlur: {
        'xl': '20px',
      },
      colors: {
        glass: {
          light: 'rgba(255, 255, 255, 0.15)',
          lighter: 'rgba(255, 255, 255, 0.25)',
        }
      }
    },
  },
  plugins: [],
}
