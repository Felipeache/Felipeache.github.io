// The React pages, one HTML file each under web/.
export const PAGES = [
  'index.html', 'training.html',
  'projects/deduplication.html', 'projects/validation.html', 'projects/customer-identity-delivery.html',
  'projects/retail-pos-ingestion.html', 'projects/pdf-toolkit.html',
];

// Pages and files not migrated to React yet. They are published exactly as they are.
// An explicit list: private files (athlete-private.js, athlete-activities*.json) can never be picked up.
export const LEGACY = [
  'metro.html', '404.html', 'CNAME', 'robots.txt', 'sitemap.xml',
  'data/athlete.js', 'data/training.js', 'data/metro.js',
  'assets/', 'vendor/',
];

/** Served by the development server only, never published. */
export const LOCAL_ONLY = ['athlete-private.js'];

export const isLegacy = path => LEGACY.some(entry => (entry.endsWith('/') ? path.startsWith(entry) : path === entry));
