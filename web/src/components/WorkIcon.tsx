// Line icons for the cards that have no screenshot, keyed by the page each card opens.
const PATHS: Record<string, string> = {
  'validation': '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0"/><path d="M15 11l2.5 2.5L22 9"/>',
  'deduplication': '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H4a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h1"/>',
  'training': '<path d="M3 12h4l3-8 4 16 3-8h4"/>',
  'customer-identity-delivery': '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M6 16a3 3 0 0 1 6 0M14 10h4M14 14h4"/>',
  'retail-pos-ingestion': '<path d="M5 8h14l-1 12H6L5 8z"/><path d="M9 10V6a3 3 0 0 1 6 0v4"/>'
};

export function WorkIcon({ href }: { href: string }) {
  const key = href.split('/').pop()!.replace('.html', '');
  return (
    <span className="work-shot work-icon" aria-hidden="true">
      <svg viewBox="0 0 24 24" focusable="false" fill="none" stroke="currentColor" strokeWidth="1.6"
        strokeLinecap="round" strokeLinejoin="round" dangerouslySetInnerHTML={{ __html: PATHS[key] ?? '' }} />
    </span>
  );
}
