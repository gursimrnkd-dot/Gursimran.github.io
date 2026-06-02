/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg:      "#0E0E0E",
        surface: "#161616",
        ink:     "#F0EDE6",
        muted:   "#5A5A56",
        accent:  "#C8FA5F",
        border:  "#242420",
      },
      fontFamily: {
        display: ["'Editorial New'", "Georgia", "serif"],
        body:    ["'Neue Montreal'", "'Helvetica Neue'", "sans-serif"],
        mono:    ["'JetBrains Mono'", "monospace"],
      },
      fontSize: {
        "fluid-xs":  "clamp(0.65rem, 1vw, 0.75rem)",
        "fluid-sm":  "clamp(0.8rem, 1.2vw, 0.9rem)",
        "fluid-md":  "clamp(0.9rem, 1.5vw, 1rem)",
        "fluid-lg":  "clamp(1.1rem, 2vw, 1.3rem)",
        "fluid-xl":  "clamp(1.4rem, 3vw, 1.8rem)",
        "fluid-2xl": "clamp(2rem, 5vw, 3.5rem)",
        "fluid-3xl": "clamp(3rem, 8vw, 6rem)",
        "fluid-4xl": "clamp(4.5rem, 12vw, 10rem)",
        "fluid-5xl": "clamp(6rem, 16vw, 14rem)",
      },
      letterSpacing: {
        tighter: "-0.04em",
        tight:   "-0.02em",
        wide:    "0.08em",
        wider:   "0.15em",
        widest:  "0.25em",
      },
      lineHeight: {
        none:    "0.9",
        tight:   "1.0",
        snug:    "1.15",
        relaxed: "1.6",
        loose:   "1.8",
      },
      transitionTimingFunction: {
        expo: "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};
