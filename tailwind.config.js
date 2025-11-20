/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        deepGreen: '#386641',
        warmBeige: '#E6E1D5',
        offWhite: '#FFF',
        lightGreyish: '#F5F1E8',
        mutedGreen: '#6A994E',
        accentRed: '#E63946',
      },
    },
  },
  plugins: [],
}
