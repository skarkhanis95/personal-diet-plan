import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        pastel: {
          mint: "#ccfbf1",
          lavender: "#e9d5ff",
          peach: "#ffedd5",
          sky: "#e0f2fe",
          rose: "#ffe4e6",
          violet: "#ede9fe",
          amber: "#fef3c7",
        },
      },
    },
  },
  plugins: [],
};
export default config;
