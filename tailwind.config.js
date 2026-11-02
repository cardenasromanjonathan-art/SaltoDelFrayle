/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{html,js,ts,jsx,tsx}"],
  corePlugins: { preflight: true },
  theme: {
    extend: {
      colors: {
        brand: {
          dark: "#143f43",
          deep: "#213b3d",
          sand: "#f6f3ed",
          beige: "#ebe5d9",
          muted: "#687674",
          border: "#d6dcd4",
        },
        canvas: "#f6f3ed",
        surface: "#fffdfa",
        ink: "#213b3d",
        body: "#213b3d",
        subtle: "#687674",
        line: "#d6dcd4",
        sand: "#ebe5d9",
        mist: "#e5edea",
        "primary-foreground": "#fffdfa",
        "amber-soft": "#f5eddc",
        "amber-ink": "#8a642c",
        wine: "#8a3d45",
      },
      fontFamily: {
        serif: ["'Cormorant Garamond'", "serif"],
        sans: ["'Inter'", "sans-serif"],
      },
    },
  },
  plugins: [],
};
