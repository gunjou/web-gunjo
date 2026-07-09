/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        gsf: {
          moss: "var(--gsf-moss)",
          sage: "var(--gsf-sage)",
          cream: "var(--gsf-cream)",
          sand: "var(--gsf-sand)",
          bronze: "var(--gsf-bronze)",
        },
      },
    },
  },
  plugins: [],
};
