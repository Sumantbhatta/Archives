/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        paper: '#FDFBF7',
        butter: '#FCD34D',
        charcoal: '#2D2D2D',
        pencil: '#E5E5E5',
      },
      fontFamily: {
        'patrick': ['"Patrick Hand"', 'cursive'],
        'gloria': ['"Gloria Hallelujah"', 'cursive'],
        'kannada': ['"Noto Sans Kannada"', 'sans-serif'],
        'hubballi': ['"Hubballi"', 'cursive'],
        'malige': ['"Malige"', 'cursive'],
        'caveat': ['Caveat', 'cursive'],
        'indie': ['"Indie Flower"', 'cursive'],
      },
      boxShadow: {
        'sketch': '2px 2px 5px rgba(0, 0, 0, 0.1), -1px -1px 2px rgba(0, 0, 0, 0.05)',
      },
      backgroundImage: {
        'paper-texture': "url('https://www.transparenttextures.com/patterns/cream-paper.png')",
      }
    },
  },
  plugins: [],
}
