import { dayNum, formatDate } from './dates';
import { gap } from './format';
import type { Race } from './types';

export function RaceCountdowns({ races, today }: { races: Race[]; today: string }) {
  return (
    <div className="grid sm:grid-cols-2 gap-3 mb-5">
      {races.map(r => (
        <div key={r.key} className={`rounded-xl border p-4 ${r.key === 'marathon' ? 'border-strava/40 bg-strava/5' : 'border-line bg-bg/60'}`}>
          <div className="flex flex-wrap items-baseline justify-center gap-2">
            <span className="text-xs text-zinc-400 font-medium">{r.name} · {formatDate(r.date)}</span>
            {r.key === 'marathon' && <span className="text-[10px] font-bold uppercase tracking-wide text-strava">A-race</span>}
          </div>
          <div className="flex flex-col items-center mt-1">
            <span className="num text-3xl font-bold">{Math.max(0, dayNum(r.date) - dayNum(today))}</span>
            <span className="text-xs text-zinc-500">days to go</span>
          </div>
          <div className="num text-xs text-zinc-400 mt-2">Fitness estimate <b className="text-zinc-100">{r.estimate}</b> @ {r.goalPace}/km</div>
          <div className="num text-xs text-zinc-500">PB {r.pb} · {r.faster === 0 ? 'matches your PB' : r.faster > 0 ? `${gap(r.faster)} faster than PB` : `${gap(r.faster)} slower than PB`}</div>
        </div>
      ))}
    </div>
  );
}
