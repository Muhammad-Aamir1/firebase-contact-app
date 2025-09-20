/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        gray: "#1f1d1b",
        yellow: "#FFEAAE",
        red: "#D01C28",
        purple: "#5F00D9",
        orange:"#eb9d0e"
      },
    },
    plugins: [],
  },
};
