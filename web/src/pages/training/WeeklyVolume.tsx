import { useState } from 'react';
import { addDays, formatDate, mondayIso, weekIndex } from './dates';
import { TYPE_LABEL } from './labels';
import type { Activity, RacePlanData } from './types';

/** Planned kilometres as bars, the kilometres I ran as numbers. */
export function WeeklyVolume({ plan: rp, history, today }: { plan: RacePlanData; history: Activity[]; today: string }) {
  const [hov, setHov] = useState<number | null>(null);
  const thisWeek = mondayIso(today);
  const rampNow = weekIndex(rp.calendar, today);
  const ran = rp.ramp.map(w => w.start > thisWeek ? null
    : Math.round(history.filter(a => a.group === 'Run' && a.date >= w.start && a.date <= addDays(w.start, 6)).reduce((t, a) => t + a.km, 0)));
  const maxKm = Math.max(rp.peakKm * 1.1, ...rp.ramp.map(w => w.km || 0));
  const h = hov != null ? rp.ramp[hov] : null;
  return (
    <>
      <h3 className="text-sm font-semibold mt-6 mb-2">Weekly running volume</h3>
      <div className="h-5 mb-1 text-xs num text-zinc-400">
        {h ? <span key={hov} className="pop"><b className="text-zinc-100">Week of {formatDate(h.start)}</b> · {h.km == null ? 'km not set yet' : h.km + ' km'} · {h.phase} · {TYPE_LABEL[h.type]}{ran[hov!] != null && ` · ran ${ran[hov!]} km`}</span> : <span>Bars: planned · numbers: km I ran · dashed bars = km not set in my plan yet · recent running {rp.recent4wKm} km/week</span>}
      </div>
      <div className="relative">
        <div className="flex items-end gap-1 h-36" onMouseLeave={() => setHov(null)}>
          {rp.ramp.map((w, i) => (
            <button key={w.start} onMouseEnter={() => setHov(i)} onFocus={() => setHov(i)} aria-label={`Week of ${w.start}: ${w.km == null ? 'km not set yet' : w.km + ' km planned'}${ran[i] == null ? '' : `, ${ran[i]} km run`}`} className="flex-1 min-w-0 h-full flex flex-col">
              <span className="num h-4 text-[10px] text-zinc-300">{ran[i]}</span>
              <span className="flex-1 w-full flex items-end">
              <div className={`bar w-full rounded-t ${w.km == null ? 'border border-dashed border-zinc-600' : ''}`} style={{ height: w.km == null ? '12%' : `${(w.km / maxKm) * 100}%`, opacity: hov == null || hov === i ? 1 : 0.5,
                background: i === rampNow ? '#FC4C02' : w.type === 'race' ? '#8B5CF6' : w.type === 'down' ? '#60A5FA' : '#D97757' }} />
              </span>
            </button>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 mt-2 text-[11px] text-zinc-400">
        {[['#FC4C02', 'This week'], ['#D97757', 'Load week'], ['#60A5FA', 'Down week (cut-back, recovery, taper)'], ['#8B5CF6', 'Race week']].map(([c, l]) =>
          <span key={l} className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: c }} />{l}</span>)}
      </div>
    </>
  );
}
