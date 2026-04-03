/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Multiversial Media Brand Palette
        obsidian: '#0D0D0D',
        gold: {
          light: '#F1D39A',
          DEFAULT: '#C5A367',
          dark: '#B38E4A',
        },
        crimson: '#8B0000',
        silver: '#E0E0E0',
      },
      backgroundImage: {
        'gold-gradient': 'linear-gradient(135deg, #C5A367 0%, #F1D39A 50%, #B38E4A 100%)',
      },
    },
  },
  plugins: [],
}