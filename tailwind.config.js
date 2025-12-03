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
          base: '#0f172a', // Deep Midnight Blue (Slate 900)
          surface: '#1e293b', // Lighter Blue-Grey for cards (Slate 800)
          primary: '#a855f7', // Neon Purple (Purple 500)
          secondary: '#eab308', // Glowing Gold (Yellow 500)
          accent: '#ec4899', // Neon Pink (Pink 500)
          text: '#f8fafc', // Off-white (Slate 50)
          muted: '#94a3b8', // Muted Blue-Grey (Slate 400)
          danger: '#ef4444', // Red 500
          success: '#22c55e', // Green 500
        }
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
