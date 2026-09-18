/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        ink: '#07111f',
        gold: '#d9ad63',
        sand: '#f5f1e9',
      },
      boxShadow: {
        soft: '0 20px 70px rgba(7,17,31,.12)',
      },
    },
  },
  plugins: [],
}
