import type { ReactNode } from 'react';
import { createRoot, hydrateRoot } from 'react-dom/client';
import { startTracking } from '../lib/analytics';
import { reducedMotion } from '../lib/motion';

/** Starts a page: fade-in support, React, then visit and click counting. */
export function boot(page: ReactNode): void {
  if (!reducedMotion() && 'IntersectionObserver' in window) document.documentElement.classList.add('js-reveal');
  const root = document.getElementById('root')!;
  // The build pre-renders the page; the dev server starts with an empty root.
  if (root.firstElementChild) hydrateRoot(root, page);
  else createRoot(root).render(page);
  startTracking();
}
