/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./views/**/*.hbs", "./public/**/*.js"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#925a98",
          dark: "#74457a",
          deep: "#3e2a44",
          soft: "#f4edf5",
        },
        gold: { DEFAULT: "#d0a551", dark: "#b98c3c" },
        wa: { DEFAULT: "#1faa55", dark: "#178a44" },
        cream: "#faf8f6",
        ink: "#2e2a33",
        muted: "#7a7280",
        line: "#ece4ee",
      },
      fontFamily: {
        cairo: ["Cairo", "sans-serif"],
        readex: ['"Readex Pro"', "system-ui", "sans-serif"],
      },
      boxShadow: {
        soft: "0 10px 30px rgba(62,42,68,.08)",
        card: "0 4px 16px rgba(62,42,68,.05)",
        lift: "0 18px 40px rgba(62,42,68,.15)",
        order: "0 12px 26px rgba(31,170,85,.28)",
      },
      // شاشات "max-width" زي ديزاين الـHTML بالظبط (لازم تفضل مترتبة من الأكبر للأصغر)
      screens: {
        tab: { max: "1024px" },
        tablet: { max: "820px" },
        mob: { max: "680px" },
      },
    },
  },
  plugins: [],
};
