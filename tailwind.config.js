/** @type {import('tailwindcss').Config} */
// Additive utility layer over the Agentra/SYNQENTRA template.
// preflight is OFF so Tailwind never resets the 9k-line base theme.
// Colors/fonts reference the --sq-* CSS vars in synqentra-brand.css, so that
// file stays the single source of truth for the brand tokens.
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx}",
    "./src/pages/html/**/*.html",
  ],
  corePlugins: { preflight: false },
  theme: {
    extend: {
      colors: {
        obsidian: "var(--sq-obsidian)",
        graphite: "var(--sq-graphite)",
        cobalt: "var(--sq-cobalt)",
        "cobalt-press": "var(--sq-cobalt-press)",
        ice: "var(--sq-ice)",
        peri: "var(--sq-peri)",
        porcelain: "var(--sq-porcelain)",
        deep: "var(--sq-deep)",
        steel: "var(--sq-steel)",
        "surface-0": "var(--sq-surface-0)",
        "surface-1": "var(--sq-surface-1)",
        "surface-2": "var(--sq-surface-2)",
        "surface-3": "var(--sq-surface-3)",
        "sq-line": "var(--sq-line)",
        "sq-line-strong": "var(--sq-line-strong)",
        "sq-text": "var(--sq-text)",
        "sq-text-muted": "var(--sq-text-muted)",
      },
      fontFamily: {
        display: ["Manrope", "system-ui", "sans-serif"],
        sans: ["Inter", "system-ui", "sans-serif"],
      },
      boxShadow: {
        glow: "var(--sq-glow)",
        card: "10px 4px 60px 0 rgba(8, 11, 20, .5)",
      },
      borderRadius: { pill: "999px", card: "20px" },
      transitionTimingFunction: { out: "var(--sq-ease-out)" },
      maxWidth: { prose: "65ch" },
      backgroundImage: {
        "sq-fill": "var(--sq-fill)",
        "sq-gradient": "var(--ai-startup-gradient)",
      },
    },
  },
  plugins: [],
};
