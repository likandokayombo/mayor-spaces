/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['CoveredByYourGrace-Regular', 'sans-serif'], // set Geist as the default sans
      },
    },
  },
  plugins: [],
}
