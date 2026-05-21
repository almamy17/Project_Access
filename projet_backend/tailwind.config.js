/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/*.{js,jsx,ts,tsx,png,jpg}",
    "./src/composants/*.{js,jsx,ts,tsx}",
    "./node_modules/react-minimal-side-navigation/lib/index.js"
    // "./src/**/*.{js,jsx,ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        orange: {
          '500': '#FF7900',
        },
        green: {
          '500': '#50BE87',
        },
        rose: {
          '500': '#FFB4E6',
        },
      },
    },
  },
  plugins: [],
}

