import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
    "./lib/**/*.{js,ts,jsx,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        blush: "#F8EDEB",
        sage: "#CDEAC0",
        sky: "#BEE3F8",
        lilac: "#E9D8FD",
        charcoal: "#2D3748"
      }
    }
  },
  plugins: []
};

export default config;
