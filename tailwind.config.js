import defaultTheme from "tailwindcss/defaultTheme";
const colors = require("tailwindcss/colors");

export default {
  darkMode: "class",
  content: [
    "./public/**/*.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
    "./.storybook/**/*.{js,ts}",
    "./storybook/**/*.{js,ts}",
  ],

  theme: {
    extend: {
      colors: {
        "white-text": "#e0e0e0",
        "white-opacity": "#807d7d",
        magenta: "#8c2c7c",
        "grey-1": "#282828",
        "grey-2": "#363636",
        "grey-3": "#1B202C",
        "deg-peach": "#ffa984",
        "deg-purple": "#c5a9f3",
      },

      fontfamily: {
        sans: ["Kumbh Sans", ...defaultTheme.fontFamily.sans],
      },
    },
    screens: {
      xs: "475px",
      // => @media (min-width: 475px) { ... }
      sm: "640px",
      // => @media (min-width: 640px) { ... }

      md: "768px",
      // => @media (min-width: 768px) { ... }

      lg: "1025px",
      // => @media (min-width: 1024px) { ... }

      xl: "1280px",
      // => @media (min-width: 1280px) { ... }

      "2xl": "1536px",
      // => @media (min-width: 1536px) { ... }
    },
    minHeight: {
      "full-std": "calc(100vh - 116px)",
    },
  },
};
