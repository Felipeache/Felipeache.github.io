import { CalendarDays, Flag } from 'lucide-react';
import { useState } from 'react';
import { Card } from './Card';
import { formatDate, isoDate, parseDate } from './dates';
import { GROUP_COLOR, TYPE_CLASS, TYPE_LABEL } from './labels';
import type { RacePlanData, WeekType } from './types';
import { useToday } from './useToday';

const mondayOf = (d: Date) => {
  const monday = new Date(d);
  monday.setDate(monday.getDate() - ((monday.getDay() + 6) % 7));
  return monday;
};

/** The whole plan as a month grid, coloured by phase. */
export function PhaseCalendar({ plan: rp }: { plan: RacePlanData }) {
  const [hovWk, setHovWk] = useState<number | null>(null);
  const todayIso = useToday();
  const byStart = Object.fromEntries(rp.calendar.map(w => [w.start, w]));
  const maxKm = Math.max(...rp.calendar.map(w => w.km || 0));
  const raceByDate = Object.fromEntries(rp.raceDays.map(r => [r.date, r]));
  const first = parseDate(rp.calendar[0].start), last = parseDate(rp.calendar[rp.calendar.length - 1].end);
  const months: Date[] = [];
  for (let m = new Date(first.getFullYear(), first.getMonth(), 1); m <= last; m = new Date(m.getFullYear(), m.getMonth() + 1, 1)) months.push(m);
  const hw = hovWk != null ? rp.calendar[hovWk] : null;

  return (
    <Card id="calendar" icon={CalendarDays} title="Training Calendar" subtitle={`Every week from ${formatDate(rp.calendar[0].start)} to the marathon, by phase and load type`}>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5 mb-3 text-[11px] text-zinc-400">
        {rp.phases.map((p, i) => <span key={i} title={p.purpose} className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-sm" style={{ background: GROUP_COLOR[p.group] }} />{p.group} <span className="text-zinc-600">{formatDate(p.start)}–{formatDate(p.end)}</span></span>)}
      </div>
      <div className="flex flex-wrap justify-center gap-2 mb-3">
        {(Object.keys(TYPE_LABEL) as WeekType[]).map(t => <span key={t} className={`text-[10px] font-bold uppercase tracking-wide px-2 py-0.5 rounded-full border ${TYPE_CLASS[t]}`}>{TYPE_LABEL[t]}</span>)}
        <span className="text-[11px] text-zinc-500 self-center">Load = building, Down = cut-back / recovery / taper</span>
      </div>
      <div className="h-5 mb-2 text-xs num text-zinc-400">
        {hw ? <span key={hovWk} className="pop"><b className="text-zinc-100">{formatDate(hw.start)} to {formatDate(hw.end)}</b> · {hw.phase} · {TYPE_LABEL[hw.type]} · {hw.km == null ? 'km not set yet' : hw.km + ' km'}</span> : <span>Hover a week for details</span>}
      </div>
      <div className="overflow-x-auto">
        <div className="min-w-[560px] grid sm:grid-cols-2 gap-x-5 gap-y-5">
          {months.map(m => {
            const gridStart = mondayOf(m);
            const monthEnd = new Date(m.getFullYear(), m.getMonth() + 1, 0);
            const rows = [];
            for (let ws = new Date(gridStart); ws <= monthEnd && ws <= last; ws.setDate(ws.getDate() + 7)) rows.push(new Date(ws));
            return (
              <div key={m.toISOString()}>
                <div className="text-sm font-semibold mb-1.5">{m.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</div>
                <div className="grid grid-cols-[repeat(7,minmax(0,1fr))_64px] gap-1 text-[10px] text-zinc-500 mb-1 text-center">
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={i}>{d}</div>)}<div>Week</div>
                </div>
                <div className="space-y-1">
                  {rows.map(ws => {
                    const wsIso = isoDate(ws), w = byStart[wsIso], wi = w ? rp.calendar.indexOf(w) : null;
                    const col = w ? GROUP_COLOR[w.group] : undefined;
                    return (
                      <div key={wsIso} onMouseEnter={() => w && setHovWk(wi)} onMouseLeave={() => setHovWk(null)}
                        className="grid grid-cols-[repeat(7,minmax(0,1fr))_64px] gap-1 rounded-lg p-0.5 transition-all"
                        style={{ background: col ? col + (hovWk === wi ? '33' : '18') : 'transparent', boxShadow: hovWk === wi && col ? `inset 0 0 0 1px ${col}` : 'none', opacity: w ? 1 : 0.45 }}>
                        {[0, 1, 2, 3, 4, 5, 6].map(k => {
                          const d = new Date(ws); d.setDate(d.getDate() + k);
                          const di = isoDate(d), inMonth = d.getMonth() === m.getMonth(), race = raceByDate[di];
                          const rest = k === 2 || k === 4;
                          return (
                            <div key={k} title={race ? race.name : rest ? 'Rest day' : 'Run day'}
                              className={`relative h-9 rounded-md grid place-items-center num text-xs ${inMonth ? 'text-zinc-200' : 'text-zinc-600'} ${di === todayIso ? 'ring-2 ring-strava' : ''} ${race ? 'bg-violet/40 text-white font-bold' : ''}`}>
                              {race ? <Flag size={11} className="absolute top-0.5 right-0.5" /> : null}
                              <span>{d.getDate()}</span>
                              {w ? <span className="absolute bottom-0.5 w-1 h-1 rounded-full" style={{ background: rest ? '#52525B' : col }} /> : null}
                            </div>
                          );
                        })}
                        <div className="flex flex-col items-center justify-center gap-0.5">
                          {w ? <>
                            <span className={`text-[9px] font-bold uppercase px-1.5 rounded-full border ${TYPE_CLASS[w.type]}`}>{w.type}</span>
                            <span className="num text-[11px] text-zinc-300">{w.km == null ? 'TBD' : Math.round(w.km) + ' km'}</span>
                            {w.km != null && <span className="h-1 rounded-full" style={{ width: `${(w.km / maxKm) * 100}%`, background: col }} />}
                          </> : <span className="text-[10px] text-zinc-600">·</span>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <p className="text-xs text-zinc-500 mt-3">Dots: coloured = run day, grey = rest day (Wed, Fri). Flags mark the two races. Volumes are from my plan; TBD weeks are not set yet.</p>
    </Card>
  );
}
