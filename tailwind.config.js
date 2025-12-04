/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#F9F5EB', // 米色背景 (Beige/Parchment)
        ink: '#2C3E50',   // 墨水蓝 (Deep Blue/Grey)
        wood: '#8D6E63',  // 木质强调 (Warm Wood)
        stamp: '#C0392B', // 印章红 (Vintage Red)
        cat: {
          base: '#F9F5EB', // Mapping base to paper for backward compatibility
          surface: '#F2EAD3', // Slightly darker paper for cards
          primary: '#8D6E63', // Mapping primary to wood
          secondary: '#C0392B', // Mapping secondary to stamp
          accent: '#E67E22', // Warm Orange for accents
          text: '#2C3E50', // Mapping text to ink
          muted: '#95A5A6', // Muted Grey
          danger: '#ef4444',
          success: '#27ae60', // Vintage Green
        }
      },
      fontFamily: {
        sans: ['"Nunito"', 'system-ui', 'sans-serif'],
        serif: ['"Noto Serif SC"', 'serif'],
      },
      backgroundImage: {
        'noise': "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='0.05'/%3E%3C/svg%3E\")",
      },
    },
  },
  plugins: [],
}
