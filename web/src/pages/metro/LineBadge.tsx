import type { Line } from './types';

/** Dark lettering on the light line colours, white on the others. */
function isLight(hex: string) {
  const h = (hex || '#000').replace('#', '');
  const n = parseInt(h.length === 3 ? [...h].map(c => c + c).join('') : h, 16);
  return 0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255) > 160;
}

export function LineBadge({ line }: { line: Line }) {
  return (
    <span className={isLight(line.color) ? 'line-badge dark-text' : 'line-badge'} style={{ background: line.color }}>{line.code}</span>
  );
}
