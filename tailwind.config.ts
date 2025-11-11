import type { Config } from "tailwindcss";

const neonBlue = "#1f75ff";
const neonOrange = "#ff7a1f";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        neonBlue,
        neonOrange,
        slateBg: "#06080f"
      },
      fontFamily: {
        sans: ["'Inter'", "system-ui", "sans-serif"]
      },
      boxShadow: {
        glow: "0 0 25px rgba(31, 117, 255, 0.45)"
      }
    }
  },
  plugins: []
};

export default config;
