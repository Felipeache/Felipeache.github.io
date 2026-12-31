import { useChristmas } from './useChristmas';
import { useLanguage } from './useLanguage';
import { useTheme } from './useTheme';

/** Everything the shared layout needs: language, theme and the seasonal decoration. */
export function useSiteSettings({ multilingual = true } = {}) {
  const language = useLanguage(multilingual);
  const theme = useTheme();
  useChristmas(language.ready);
  return { ...language, ...theme, multilingual };
}

export type SiteSettings = ReturnType<typeof useSiteSettings>;
