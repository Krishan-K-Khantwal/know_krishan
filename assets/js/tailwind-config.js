tailwind.config = {
  theme: {
    extend: {
      colors: {
        paper: "#fffdf7",
        ink: "#121212",
        pop: {
          pink: "#ff4071",
          cyan: "#00e5ff",
          yellow: "#ffe600",
          purple: "#7000ff",
          green: "#10b981",
          red: "#dc2626",
        },
        obsidian: "#090a0d",
        solid: "#111319",
        main: "#f4f1ea",
        muted: "#a1a5b3",
        lime: "#d9ff43",
        sky: "#38bdf8",
        amber: "#f5b041",
        coral: "#ff5c5c",
        rose: "#fb7185",
      },
      fontFamily: {
        display: ["Righteous", "cursive"],
        body: ["Space Grotesk", "sans-serif"],
        dossier: ['"Arial Black"', "Impact", '"Helvetica Neue"', "system-ui", "sans-serif"],
        ui: ["Inter", "-apple-system", "BlinkMacSystemFont", '"Segoe UI"', "Roboto", "sans-serif"],
      },
      boxShadow: {
        block: "6px 6px 0px #121212",
        blockSm: "3px 3px 0px #121212",
        blockMd: "4px 4px 0px #121212",
        blockXs: "2px 2px 0px #121212",
        blockHover: "8px 8px 0px #121212",
        blockActive: "2px 2px 0px #121212",
      },
      keyframes: {
        pulseDot: {
          "0%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(16,185,129,0.7)" },
          "70%": { transform: "scale(1)", boxShadow: "0 0 0 8px rgba(16,185,129,0)" },
          "100%": { transform: "scale(0.95)", boxShadow: "0 0 0 0 rgba(16,185,129,0)" },
        },
        jitter: {
          "0%": { transform: "rotate(-6deg) translate(0px, 0px)" },
          "100%": { transform: "rotate(-5deg) translate(2px, 2px)" },
        },
        recPulse: {
          "0%, 100%": { opacity: "1", transform: "scale(1)" },
          "50%": { opacity: "0.35", transform: "scale(0.8)" },
        },
        scrollLeft: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
        scrollRight: {
          "0%": { transform: "translateX(-50%)" },
          "100%": { transform: "translateX(0)" },
        },
      },
      animation: {
        "pulse-dot": "pulseDot 1.8s infinite",
        shake: "jitter 0.25s infinite alternate",
        "rec-pulse": "recPulse 1.3s ease-in-out infinite",
        "marquee-left": "scrollLeft 35s linear infinite",
        "marquee-right": "scrollRight 35s linear infinite",
      },
    },
  },
};
