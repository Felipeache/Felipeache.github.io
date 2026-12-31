import { addDays, formatDate } from './dates';
import { formatMinutes, formatNumber, sportName } from './format';
import type { Activity } from './types';

/** What I did in a past week. */
export function WeekActivities({ start, history, effortLabel }: { start: string; history: Activity[]; effortLabel: string }) {
  const end = addDays(start, 6);
  const list = history.filter(a => a.date >= start && a.date <= end);
  const sum = (key: 'km' | 'moving_s' | 'elev' | 'effort') => list.reduce((t, a) => t + a[key], 0);
  return (
    <>
      <p className="text-xs text-zinc-500 mb-2">All sports · what I did</p>
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 mb-4">
        {[['Activities', list.length], ['Distance', formatNumber(sum('km'), 1) + ' km'], ['Moving time', formatMinutes(sum('moving_s') / 60)], ['Elevation', formatNumber(sum('elev')) + ' m'], [effortLabel, formatNumber(sum('effort'))]].map(([l, v]) =>
          <div key={l} className="bg-bg/60 border border-line rounded-xl p-3"><div className="text-xs text-zinc-400">{l}</div><div className="num text-xl font-bold mt-1">{v}</div></div>)}
      </div>
      {list.length ? (
        <ul className="space-y-2">
          {list.map((a, i) => (
            <li key={i} className="flex flex-wrap items-center gap-x-3 gap-y-1 text-left rounded-xl border border-line bg-bg/40 px-3 py-2.5">
              <span className="num text-xs text-zinc-400 w-20">{formatDate(a.date, { weekday: 'short', day: 'numeric' })}</span>
              <span className="text-sm font-semibold flex-1 min-w-[6rem]">{sportName(a.sport)}</span>
              <span className="num text-xs text-zinc-300">{a.km ? formatNumber(a.km, 1) + ' km · ' : ''}{formatMinutes(a.moving_s / 60)}{a.elev ? ' · ' + formatNumber(a.elev) + ' m' : ''}</span>
            </li>
          ))}
        </ul>
      ) : <p className="text-sm text-zinc-500">No activities this week.</p>}
    </>
  );
}
