import { cleanup } from '@testing-library/react';
import { afterEach, beforeEach } from 'vitest';

beforeEach(() => {
  localStorage.clear();
  // Reduced motion: changes happen at once, with no fades or timers to wait for.
  window.matchMedia = query => ({ matches: query.includes('reduce'), media: query, addEventListener() {}, removeEventListener() {} }) as unknown as MediaQueryList;
  document.documentElement.setAttribute('data-theme', 'dark');
});

afterEach(cleanup);
