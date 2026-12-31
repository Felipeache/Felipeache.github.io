// Pages and files not migrated to React yet. They are published exactly as they are.
// An explicit list: private files (athlete-private.js, athlete-activities*.json) can never be picked up.
export const LEGACY = [
  'training.html', 'metro.html', '404.html', 'CNAME', 'robots.txt', 'sitemap.xml',
  'data/athlete.js', 'data/training.js', 'data/metro.js',
  'projects/', 'assets/', 'vendor/',
];

export const isLegacy = path => LEGACY.some(entry => (entry.endsWith('/') ? path.startsWith(entry) : path === entry));
