/**  tailwind.config.cjs  */
const withMT = require("@material-tailwind/react/utils/withMT");

/** @type {import('tailwindcss').Config} */
module.exports = withMT({
  content: [
    "./src/**/*.{astro,html,js,jsx,ts,tsx}",
    //  👇 rutas internas de material-tailwind que contienen clases dinámicas
    "./node_modules/@material-tailwind/react/components/**/*.{js,ts,jsx,tsx}",
    "./node_modules/@material-tailwind/react/theme/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  plugins: [
    require("@tailwindcss/aspect-ratio"),
    //  (opcional) si prefieres no usar withMT:
    //  require("@material-tailwind/react/plugin"),
  ],
});
