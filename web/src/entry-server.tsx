import { renderToString } from 'react-dom/server';
import { HomePage } from './pages/home/HomePage';
import { NotFoundPage } from './pages/not-found/NotFoundPage';
import { projects, type Slug } from './pages/project/content';
import { ProjectPage } from './pages/project/ProjectPage';

/** The pages that are written into the HTML at build time, by file name. */
export const pages: Record<string, () => string> = {
  'index.html': () => renderToString(<HomePage />),
  '404.html': () => renderToString(<NotFoundPage />),
  ...Object.fromEntries(Object.keys(projects).map(slug =>
    [`projects/${slug}.html`, () => renderToString(<ProjectPage slug={slug as Slug} />)])),
};
