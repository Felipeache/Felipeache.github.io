// Times are shown for Paris, not for the visitor's own timezone.
const PARIS = 'Europe/Paris';

export function formatWhen(iso: string) {
  if (!iso) return '-';
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short', timeZone: PARIS });
  } catch {
    return iso;
  }
}

/** PRIM stamps look like 20261112T093656, already in Paris wall time. */
export function formatPrimStamp(stamp?: string) {
  if (!stamp) return '';
  const m = stamp.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})$/);
  return m ? `${m[3]}/${m[2]}/${m[1]} ${m[4]}:${m[5]}` : stamp;
}

/** The current month (YYYY-MM) and year in Paris, the keys of the counts. */
export function parisKeys(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', { timeZone: PARIS, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const part = (type: string) => parts.find(p => p.type === type)!.value;
  return { month: `${part('year')}-${part('month')}`, year: part('year') };
}
