import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        blue: "#c4dae8",
        butter: "#feefb8",
        chocopie: "#432f2e",
        brand: "#1f7ae8",
        cream: "#fef9e5",
      },
      borderRadius: {
        card: "16px",
      },
    },
  },
  plugins: [],
};

export default config;
