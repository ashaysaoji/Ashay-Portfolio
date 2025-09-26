/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Space Grotesk", "Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        wider2: "0.06em",
      },
      maxWidth: {
        // allow very wide sections when you want the page to feel “full”
        "8xl": "96rem",
        "9xl": "110rem",
      },
      boxShadow: {
        cyanGlow: "0 0 60px -15px rgba(34,211,238,0.45)",
      },
    },
  },
  plugins: [],
};
