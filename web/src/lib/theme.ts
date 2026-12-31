export type Theme = 'dark' | 'light';

const KEY = 'site-theme';

// index.html sets data-theme before the first paint; React reads it back.
export const currentTheme = (): Theme =>
  document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';

export function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
  try { localStorage.setItem(KEY, theme); } catch { /* storage unavailable */ }
}
