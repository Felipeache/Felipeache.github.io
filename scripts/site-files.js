// The React pages, one HTML file each under web/.
export const PAGES = [
  'index.html', 'training.html', 'metro.html', '404.html',
  'projects/deduplication.html', 'projects/validation.html', 'projects/customer-identity-delivery.html',
  'projects/retail-pos-ingestion.html', 'projects/pdf-toolkit.html',
];

// Files published exactly as they are.
// An explicit list: private files (athlete-private.js, athlete-activities*.json) can never be picked up.
export const STATIC_FILES = [
  'CNAME', 'robots.txt', 'sitemap.xml',
  'data/athlete.js', 'data/training.js', 'data/metro.js',
  'assets/',
];

/** Served by the development server only, never published. */
export const LOCAL_ONLY = ['athlete-private.js'];

export const isStatic = path => STATIC_FILES.some(entry => (entry.endsWith('/') ? path.startsWith(entry) : path === entry));
