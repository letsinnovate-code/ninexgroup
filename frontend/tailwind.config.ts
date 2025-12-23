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
        primary: "#00B4D8",
        "navy-dark": "#0A1628",
        "navy-footer": "#0D1B2A",
        "bg-light": "#F8F9FA",
      },
      fontFamily: {
        manrope: ["var(--font-manrope)", "Manrope", "sans-serif"],
        lato: ["var(--font-lato)", "Lato", "sans-serif"],
      },
      fontSize: {
        "46": "46.27px",
      },
      lineHeight: {
        "120": "120%",
      },
      
      container: {
        center: true,
        padding: "1.5rem",
        screens: {
          sm: "640px",
          md: "768px",
          lg: "1024px",
          xl: "1280px",
        },
      },
    },
  },
  plugins: [],
};
export default config;
