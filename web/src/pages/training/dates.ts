import type { Session } from './types';

const pad = (n: number) => String(n).padStart(2, '0');

/** Calendar date on the viewer's clock. */
export const isoDate = (d: Date) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** Midnight, local time. */
export const parseDate = (iso: string) => new Date(iso + 'T00:00:00');
export const dayNum = (iso: string) => Date.parse(iso + 'T00:00:00Z') / 86400000;
export const addDays = (iso: string, n: number) => new Date((dayNum(iso) + n) * 86400000).toISOString().slice(0, 10);
export const mondayIso = (iso: string) => addDays(iso, -((new Date(iso + 'T00:00:00Z').getUTCDay() + 6) % 7));
export const formatDate = (iso: string, options: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' }) =>
  parseDate(iso).toLocaleDateString('en-GB', options);

export const weekIndex = (weeks: { start: string; end: string }[], today: string) => {
  const i = weeks.findIndex(w => today >= w.start && today <= w.end);
  return i >= 0 ? i : today < weeks[0].start ? 0 : weeks.length - 1;
};

/** A day is only "missed" if the data covers the whole of it. */
export const liveStatus = (session: Session, today: string, asOf: string): Session['status'] =>
  session.status === 'rest' || session.status === 'done' ? session.status
    : session.date === today ? 'today' : session.date > today ? 'upcoming' : session.date < asOf ? 'missed' : 'no data';
