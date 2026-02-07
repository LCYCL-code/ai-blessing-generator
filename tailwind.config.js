/** @type {import('tailwindcss').Config} */

export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      colors: {
        background: "#faf8f5", // 奶油白
        cream: {
          50: "#fdfcfa",
          100: "#faf8f5",
          200: "#f5f0e8",
          300: "#ebe4d8",
          400: "#d9cfc0",
        },
        primary: "#8b7355", // 暖棕色
        secondary: "#a89683", // 柔和米色
        accent: "#c4a77d", // 金棕色
        text: {
          primary: "#3d3d3d", // 深灰
          secondary: "#6b6b6b", // 中灰
          muted: "#9a9a9a", // 浅灰
        },
      },
      fontFamily: {
        serif: ['"Playfair Display"', '"Noto Serif SC"', 'Georgia', 'serif'],
      },
      animation: {
        "fade-in": "fadeIn 0.5s ease-out",
        "fade-up": "fadeUp 0.5s ease-out",
        "pulse-slow": "pulse 3s cubic-bezier(0.4, 0, 0.6, 1) infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(10px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
    },
  },
  plugins: [],
};