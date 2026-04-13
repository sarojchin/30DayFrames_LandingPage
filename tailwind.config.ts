import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#FAFAF7",
        ink: "#111111",
        accent: {
          DEFAULT: "#E85D3A",
          700: "#C84A2A",
        },
      },
      fontFamily: {
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
      },
      maxWidth: {
        content: "72rem",
      },
      boxShadow: {
        phone:
          "0 10px 40px -10px rgba(0,0,0,0.25), 0 2px 8px -2px rgba(0,0,0,0.08)",
      },
    },
  },
  plugins: [],
};

export default config;
