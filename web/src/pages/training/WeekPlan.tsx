import { Info, Moon, TriangleAlert } from 'lucide-react';
import { liveStatus, parseDate } from './dates';
import { TYPE_CLASS, TYPE_LABEL } from './labels';
import type { PlanWeek, Session } from './types';

const STATUS_CLASS: Record<Session['status'], string> = { done: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30', today: 'bg-strava/15 text-strava border-strava/40',
                upcoming: 'bg-bg text-zinc-400 border-line', 'no data': 'bg-bg text-zinc-500 border-line border-dashed', rest: '', missed: 'bg-rose-500/10 text-rose-400 border-rose-500/30' };

interface Props {
  week: PlanWeek;
  today: string;
  /** Day the data was built. */
  asOf: string;
  note: string;
}

/** The sessions planned for the current or a coming week. */
export function WeekPlan({ week: wk, today, asOf, note }: Props) {
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2 mb-2">
        <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full border ${TYPE_CLASS[wk.type]}`}>{TYPE_LABEL[wk.type]}</span>
        <span className="num text-xs text-zinc-400">{wk.phase} · {Math.round(wk.doneKm)} / {Math.round(wk.km)} km</span>
      </div>
    <div className="h-1.5 rounded-full bg-bg overflow-hidden mb-3"><div className="bar h-full bg-strava rounded-full" style={{ width: `${Math.min(100, (wk.doneKm / wk.km) * 100)}%`, transition: 'width .6s' }} /></div>
    {wk.leftKm != null && wk.behindKm > 0 && (
      <div className="mb-3 flex items-start justify-center gap-2 rounded-lg border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-300">
        <TriangleAlert size={14} className="mt-0.5 shrink-0" />
        <span><b>Behind target by about {Math.round(wk.behindKm)} km.</b> {Math.round(wk.leftKm)} km still to run this week, so the remaining runs are bigger than a normal split. The long run is capped at 32 km.</span>
      </div>
    )}
    <ul key={wk.start} className="space-y-2 pop">
      {wk.sessions.map(s0 => ({ ...s0, status: liveStatus(s0, today, asOf) })).map(se => se.status === 'rest' ? (
        <li key={se.date} className={`relative flex items-center gap-3 text-left rounded-xl border border-dashed bg-transparent px-3 py-2.5 text-zinc-500 ${se.date === today ? 'border-strava ring-1 ring-strava/60 bg-strava/5' : 'border-line'}`}>
          {se.date === today && <span className="absolute -top-2 left-3 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-strava text-white">Today</span>}
          <div className={`w-11 shrink-0 text-center ${se.date === today ? 'text-strava' : ''}`}><div className="text-[10px] uppercase">{se.day}</div><div className="num font-bold">{parseDate(se.date).getDate()}</div></div>
          <Moon size={16} className="shrink-0" />
          <div className="flex-1 min-w-0"><span className="text-sm font-semibold text-zinc-400">{se.title}</span><p className="text-xs">{se.detail}</p></div>
          <span className="text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full border border-line">rest</span>
        </li>
      ) : (
        <li key={se.date} className={`relative flex items-start gap-3 text-left rounded-xl border p-3 ${se.date === today ? 'border-strava ring-1 ring-strava/60 bg-strava/5' : 'border-line bg-bg/40'}`}>
          {se.date === today && <span className="absolute -top-2 left-3 text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-strava text-white">Today</span>}
          <div className={`w-11 shrink-0 text-center ${se.date === today ? 'text-strava' : ''}`}><div className="text-[10px] uppercase opacity-70">{se.day}</div><div className="num font-bold">{parseDate(se.date).getDate()}</div></div>
          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2"><span className="text-sm font-semibold">{se.title}</span><span className="num text-xs text-zinc-400">{se.km} km</span></div>
            <p className="text-xs text-zinc-400 leading-relaxed">{se.detail}</p>
          </div>
          <span className={`text-[10px] font-bold uppercase tracking-wide px-2 py-1 rounded-full border ${STATUS_CLASS[se.status]}`}>{se.status === 'done' ? `done ${se.doneKm} km` : se.status}</span>
        </li>
      ))}
    </ul>
    <p className="text-xs text-zinc-500 mt-2"><Info size={11} className="inline -mt-0.5" /> {note} Wed and Fri are rest days (strength optional).</p>
    </>
  );
}
