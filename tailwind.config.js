/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{js,jsx,ts,tsx}', './components/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: { 50:'#eff6ff', 500:'#2563eb', 600:'#1d4ed8' }
      },
      keyframes: { float: {'0%,100%':{transform:'translateY(0px)'},'50%':{transform:'translateY(-6px)'}} },
      animation: { float: 'float 3s ease-in-out infinite' }
    },
  },
  plugins: [],
}
