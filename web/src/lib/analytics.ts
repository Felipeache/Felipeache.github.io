// siteTrack comes from assets/analytics.js, shared with the pages that are not migrated yet.
declare global {
  interface Window { siteTrack?: (path: string) => void }
}

export const track = (path: string) => window.siteTrack?.(path);

const SITE_HOSTS = ['henao.me', 'www.henao.me', 'felipeache.github.io'];
const PAGES: [string, string][] = [
  ['pdf-toolkit', 'project-pdf-toolkit'], ['deduplication', 'project-deduplication'], ['validation', 'project-validation'],
  ['customer-identity', 'project-customer-identity'], ['retail-pos', 'project-retail-pos'], ['training', 'training'],
];

function labelFor(a: HTMLAnchorElement): string {
  const href = a.getAttribute('href') || '';
  if (href.startsWith('mailto:')) return 'email';
  const cv = href.match(/assets\/CV_Luis_Felipe_Henao_([A-Za-z]{2})\.pdf$/);
  if (cv) return 'cv-' + cv[1].toLowerCase();
  if (a.hostname === 'www.linkedin.com') return 'linkedin';
  if (a.hostname === 'github.com') return 'github';
  // The header links to home sections as "#work" on the home page and "/#work" elsewhere.
  const section = href.match(/^\/?#(.*)$/);
  if (section) return section[1] === 'contact' ? 'contact-button' : 'section/' + section[1];
  if (a.classList.contains('back')) return 'back';
  if (href.endsWith('.apk')) return 'apk-pdf-toolkit';
  const page = PAGES.find(([part]) => href.includes(part));
  if (page) return page[1];
  return a.hostname.includes('strava.com') ? 'strava' : 'other';
}

const linkOf = (event: Event) => (event.target as Element).closest?.('a[href]') as HTMLAnchorElement | null;

/** Visit, click and time-on-page events. Call once. */
export function startTracking(): void {
  let from: URL | null = null;
  try { from = document.referrer ? new URL(document.referrer) : null; } catch { from = null; }
  track(from && SITE_HOSTS.includes(from.hostname) ? `nav/${from.pathname} > ${location.pathname}` : `entry${location.pathname}`);

  document.addEventListener('click', event => {
    const a = linkOf(event);
    if (a) track('click/' + labelFor(a));
  });
  // A middle-click opens the CV in a new tab without firing 'click'; count those too.
  document.addEventListener('auxclick', event => {
    if (event.button !== 1) return;
    const a = linkOf(event);
    const label = a ? labelFor(a) : '';
    if (label.startsWith('cv-')) track('click/' + label);
  });

  const start = Date.now();
  window.addEventListener('pagehide', () => {
    const sec = Math.round((Date.now() - start) / 1000);
    const bucket = sec < 10 ? 'under-10s' : sec < 60 ? '10-60s' : sec < 180 ? '1-3min' : 'over-3min';
    track(`time/${bucket}${location.pathname}`);
  }, { once: true });
}
