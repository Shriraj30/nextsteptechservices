/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        void: "#05070B",
        panel: "#0A0E16",
        panel2: "#0D1220",
        line: "#1A2131",
        line2: "#242C40",
        ink: "#F4F6FA",
        mute: "#8A93A8",
        mute2: "#5B6478",
        blue: {
          DEFAULT: "#3E7BFA",
          bright: "#6AA1FF",
          dim: "#1E3A78",
        },
        violet: "#7C6CF0",
      },
      fontFamily: {
        display: ["'Space Grotesk'", "sans-serif"],
        body: ["'Inter'", "sans-serif"],
        mono: ["'JetBrains Mono'", "monospace"],
      },
      letterSpacing: {
        widest2: "0.28em",
      },
      backgroundImage: {
        "grid-fade":
          "linear-gradient(to bottom, rgba(62,123,250,0.08), transparent 70%)",
      },
      keyframes: {
        drift: {
          "0%, 100%": { transform: "translate(0,0)" },
          "50%": { transform: "translate(-2%, 2%)" },
        },
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" },
        },
        blink: {
          "0%, 100%": { opacity: 1 },
          "50%": { opacity: 0.2 },
        },
      },
      animation: {
        drift: "drift 18s ease-in-out infinite",
        scanline: "scanline 6s linear infinite",
        blink: "blink 1.4s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
