/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: { DEFAULT: "#123a31", soft: "#4f6b64", faint: "#8aa09a" },
        leaf: { DEFAULT: "#1e9e6a", soft: "#dcf3e7", deep: "#127a50" },
        sun: { DEFAULT: "#f4a71d", soft: "#fff0cc", deep: "#a86d00" },
        azure: { DEFAULT: "#2e8fd6", soft: "#dbeefb", deep: "#1b6aa5" },
        coral: { DEFAULT: "#e4584b", soft: "#fde3df", deep: "#b53a2f" },
      },
      fontFamily: {
        display: [
          "Unbounded",
          "ui-rounded",
          "ui-sans-serif",
          "system-ui",
          "sans-serif",
        ],
      },
      boxShadow: {
        panel:
          "0 1px 1px rgba(18,58,49,.04), 0 18px 40px -18px rgba(18,58,49,.22)",
      },
    },
  },
  plugins: [],
};
