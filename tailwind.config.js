/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        cat: {
          base: '#FDF6E3', // Creamy background
          primary: '#FF9F1C', // Orange cat color
          secondary: '#FFBF69', // Lighter orange
          accent: '#2EC4B6', // Teal for contrast (eyes?)
          text: '#2B2D42', // Dark text
          muted: '#8D99AE', // Muted text
          danger: '#EF233C', // Red for "angry"
          success: '#A7C957', // Green for "happy"
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
