import { createRoot, hydrateRoot } from 'react-dom/client';
import { App } from './App';
import { startTracking } from './lib/analytics';
import { reducedMotion } from './lib/motion';
import './styles.css';

if (!reducedMotion() && 'IntersectionObserver' in window) document.documentElement.classList.add('js-reveal');

const root = document.getElementById('root')!;
// The build pre-renders the page; the dev server starts with an empty root.
if (root.firstElementChild) hydrateRoot(root, <App />);
else createRoot(root).render(<App />);

startTracking();
