import type { Lang } from '../content';

// Same key as the pages that are not migrated yet, so the choice follows the visitor.
const KEY = 'site-lang';

export const LANGS: Lang[] = ['es', 'en', 'fr'];
export const LANG_NAMES: Record<Lang, string> = { es: 'Español', en: 'English', fr: 'Français' };

const isLang = (value: string | null): value is Lang => LANGS.includes(value as Lang);

export function pickLanguage(): Lang {
  let stored: string | null = null;
  try { stored = localStorage.getItem(KEY); } catch { /* storage unavailable */ }
  if (isLang(stored)) return stored;
  const browser = (navigator.language || 'en').slice(0, 2).toLowerCase();
  return isLang(browser) ? browser : 'en';
}

export function storeLanguage(lang: Lang): void {
  try { localStorage.setItem(KEY, lang); } catch { /* storage unavailable */ }
}

export const cvHref = (lang: Lang) => `assets/CV_Luis_Felipe_Henao_${lang.toUpperCase()}.pdf`;
