/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#0B0C0E",
        surface: "#14161A",
        raised: "#1C1F26",
        line: "#2A2E38",
        paper: "#F3EEE6",
        muted: "#C4BEB4",
        amber: "#E0C36A",
        "amber-deep": "#C9A227",
        signal: "#F0C2C2",
        "signal-deep": "#B23A3A",
        info: "#A9C3D4",
      },
      fontFamily: {
        display: ["Fraunces", "Georgia", "serif"],
        sans: ['"Source Sans 3"', "system-ui", "sans-serif"],
      },
      maxWidth: {
        page: "72rem",
      },
    },
  },
  plugins: [],
};
