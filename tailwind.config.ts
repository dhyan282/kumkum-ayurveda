import type { Config } from "tailwindcss";

/**
 * Palette is drawn from the materials of an Ayurvedic dispensary:
 * sandalwood paste paper, tulsi leaf, turmeric root, kansa brass.
 * The three dosha hues are a data palette — air, fire, earth — and are
 * only used where a dosha is actually being named.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        sandal: "#F7F2E5", // page base — sandalwood paste on handmade paper
        paper: "#FDFBF4", // raised card surface
        shell: "#EDE4CE", // muted band / inset
        ink: "#16241D", // body text
        muted: "#5B6A5F", // secondary text
        tulsi: {
          DEFAULT: "#0E3A2B", // deep herbal green — dark sections, primary
          deep: "#092A1F",
          soft: "#1B4B38",
        },
        leaf: "#2E6A4F",
        turmeric: {
          DEFAULT: "#D19A21", // the one accent
          deep: "#A87614",
          wash: "#F3E4BC",
        },
        vata: "#6E7FA3", // air + ether
        pitta: "#C2632B", // fire + water
        kapha: "#4F7A5B", // earth + water
      },
      /**
       * Tailwind's default opacity scale starts at 5 and moves in fives, but this
       * design leans on much fainter washes and hairlines than that — a border at
       * 12% and a watermark at 8% are load-bearing here. Add the fine low steps so
       * `border-tulsi/12` and friends resolve instead of silently failing to compile.
       */
      opacity: {
        2: "0.02",
        4: "0.04",
        6: "0.06",
        8: "0.08",
        12: "0.12",
        14: "0.14",
        16: "0.16",
        18: "0.18",
        22: "0.22",
        28: "0.28",
      },
      fontFamily: {
        display: ["var(--font-display)", "Georgia", "serif"],
        sans: ["var(--font-body)", "system-ui", "sans-serif"],
        mono: ["var(--font-mono)", "ui-monospace", "monospace"],
        sanskrit: ["var(--font-sanskrit)", "Georgia", "serif"],
      },
      fontSize: {
        "2xs": ["0.6875rem", { lineHeight: "1rem" }],
        display: ["clamp(2.6rem, 7vw, 5.25rem)", { lineHeight: "0.98", letterSpacing: "-0.02em" }],
        title: ["clamp(1.9rem, 4vw, 3.1rem)", { lineHeight: "1.06", letterSpacing: "-0.015em" }],
        lede: ["clamp(1.05rem, 1.5vw, 1.3rem)", { lineHeight: "1.6" }],
      },
      spacing: {
        section: "clamp(4.5rem, 9vw, 8.5rem)",
      },
      maxWidth: {
        shell: "78rem",
        prose: "42rem",
      },
      boxShadow: {
        lift: "0 1px 2px rgba(14,58,43,.05), 0 18px 40px -24px rgba(14,58,43,.28)",
        press: "0 1px 0 rgba(14,58,43,.10)",
        glow: "0 0 0 1px rgba(209,154,33,.35), 0 18px 50px -20px rgba(209,154,33,.45)",
      },
      backgroundImage: {
        "turmeric-sheen": "linear-gradient(100deg, #D19A21 0%, #E5BC55 45%, #A87614 100%)",
        "tulsi-depth": "radial-gradient(120% 100% at 15% 0%, #1B4B38 0%, #0E3A2B 45%, #092A1F 100%)",
      },
      transitionTimingFunction: {
        unfurl: "cubic-bezier(.2,.8,.2,1)",
      },
      keyframes: {
        // 4-7-8: the whole page shares one slow breathing cadence.
        breath: {
          "0%": { transform: "scale(1)", opacity: "0.5" },
          "21%": { transform: "scale(1.05)", opacity: "0.85" },
          "58%": { transform: "scale(1.05)", opacity: "0.85" },
          "100%": { transform: "scale(1)", opacity: "0.5" },
        },
        drift: {
          "0%,100%": { transform: "translate3d(0,0,0) rotate(0deg)" },
          "33%": { transform: "translate3d(2.5%,-3%,0) rotate(4deg)" },
          "66%": { transform: "translate3d(-2%,2.5%,0) rotate(-3deg)" },
        },
        sway: {
          "0%,100%": { transform: "rotate(-2.5deg)" },
          "50%": { transform: "rotate(2.5deg)" },
        },
        turn: {
          from: { transform: "rotate(0deg)" },
          to: { transform: "rotate(360deg)" },
        },
        ticker: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        unfurl: {
          from: { opacity: "0", transform: "translateY(14px) scale(.985)" },
          to: { opacity: "1", transform: "translateY(0) scale(1)" },
        },
        trace: {
          from: { strokeDashoffset: "1" },
          to: { strokeDashoffset: "0" },
        },
      },
      animation: {
        breath: "breath 19s cubic-bezier(.37,0,.63,1) infinite",
        drift: "drift 34s ease-in-out infinite",
        sway: "sway 9s ease-in-out infinite",
        turn: "turn 90s linear infinite",
        ticker: "ticker 42s linear infinite",
        unfurl: "unfurl .9s cubic-bezier(.2,.8,.2,1) both",
      },
    },
  },
  plugins: [],
};

export default config;
