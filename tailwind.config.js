/** Tailwind is used by the training page only. */
export default {
  content: { relative: true, files: ['./web/src/pages/training/**/*.{ts,tsx}'] },
  theme: {
    extend: {
      colors: { bg: 'rgb(var(--c-bg) / <alpha-value>)', card: 'rgb(var(--c-card) / <alpha-value>)', line: 'rgb(var(--c-line) / <alpha-value>)', strava: '#FC4C02', terra: '#D97757', violet: '#8B5CF6' },
      fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
    },
  },
  // The reset is written by hand in training.css, scoped to the training content.
  corePlugins: { preflight: false },
};
