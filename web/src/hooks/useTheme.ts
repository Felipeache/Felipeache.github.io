import { useState } from 'react';
import { track } from '../lib/analytics';
import { useClientLayoutEffect } from './useClientLayoutEffect';
import { applyTheme, currentTheme, type Theme } from '../lib/theme';

export function useTheme() {
  // Pages are pre-rendered dark; the visitor's own choice is applied before painting.
  const [theme, setTheme] = useState<Theme>('dark');
  useClientLayoutEffect(() => setTheme(currentTheme()), []);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    setTheme(next);
    track('click/theme-' + next);
  };
  return { theme, toggleTheme };
}
