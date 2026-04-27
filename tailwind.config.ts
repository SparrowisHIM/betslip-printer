import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: {
          950: "oklch(0.125 0.022 235)",
          900: "oklch(0.18 0.028 232)",
          850: "oklch(0.225 0.034 226)",
          800: "oklch(0.285 0.038 222)",
          700: "oklch(0.36 0.045 218)",
        },
        stake: {
          blue: "oklch(0.78 0.105 238)",
          cyan: "oklch(0.79 0.14 214)",
          muted: "oklch(0.72 0.037 225)",
          line: "oklch(0.43 0.042 220)",
          green: "oklch(0.67 0.16 158)",
        },
        ticket: {
          paper: "#ecf3f5",
          faded: "#b6c5ca",
          ink: "#14252e",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      boxShadow: {
        stage: "0 36px 120px rgba(0, 0, 0, 0.42)",
        panel: "0 24px 70px rgba(0, 0, 0, 0.34)",
        glow: "0 0 48px rgba(34, 211, 238, 0.18)",
      },
    },
  },
  plugins: [],
} satisfies Config;
