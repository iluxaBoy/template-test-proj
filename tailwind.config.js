/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{vue,js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#030718',
        secondary: '#6A54FF',
        accent: '#57E1FF',
      },
    },
  },
  plugins: [],
}
