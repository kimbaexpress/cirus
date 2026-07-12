import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: ["class"],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        cirus: {
          page: "#071124",
          band: "#0c1730",
          card: "#101b34",
          ink: "#f3f7ff",
          muted: "rgba(226, 237, 255, 0.66)",
          blue: "#83b5ff"
        }
      },
      fontFamily: {
        sans: ["Nunito", "Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};

export default config;
