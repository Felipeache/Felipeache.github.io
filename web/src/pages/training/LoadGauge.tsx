import { CircleCheck } from 'lucide-react';
import { Card } from './Card';
import type { AthleteData } from './types';

/** Fitness, fatigue and form. */
export function LoadGauge({ load, source }: { load: AthleteData['load']; source: string }) {
  const { ctl, atl, tsb, ctl_d, atl_d } = load;
  const status = tsb < -30 ? 'High Risk' : tsb < -10 ? 'Overreaching' : tsb <= 5 ? 'Optimal Training Zone' : tsb <= 20 ? 'Fresh' : 'Detraining';
  const sg = (v: number) => (v >= 0 ? '+' : '') + v.toFixed(1);
  // TSB scale -30..+25, optimal band -10..+5
  const lo = -30, hi = 25, pos = (v: number) => ((v - lo) / (hi - lo)) * 100;
  return (
    <Card id="load" title="Training Load & Fatigue">
      <div className="flex justify-center mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
          <CircleCheck size={13} /> {status}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-3 mb-6">
        {([['Fitness', 'CTL', ctl, sg(ctl_d) + ' vs 7d ago', '#FC4C02'], ['Fatigue', 'ATL', atl, sg(atl_d) + ' vs 7d ago', '#D97757'], ['Form', 'TSB', tsb, 'CTL − ATL', '#8B5CF6']] as const).map(([n, k, v, sub, c]) => (
          <div key={k} className="bg-bg/60 border border-line rounded-xl p-3">
            <div className="text-xs text-zinc-400 flex items-center justify-center gap-1.5"><span className="w-2 h-2 rounded-full" style={{ background: c }} />{n} <span className="text-zinc-600">({k})</span></div>
            <div className="num text-2xl font-bold mt-1">{v > 0 && k === 'TSB' ? '+' : ''}{v.toFixed(1)}</div>
            <div className="num text-[11px] text-zinc-500">{sub}</div>
          </div>
        ))}
      </div>
      <div className="relative h-3 rounded-full overflow-visible" style={{ background: 'linear-gradient(90deg,#DC2626 0%,#F59E0B 25%,#10B981 45%,#10B981 62%,#60A5FA 80%,#9CA3AF 100%)' }}>
        <div className="absolute -top-1 -bottom-1 w-1.5 rounded bg-white shadow-[0_0_0_3px_#181B20] transition-all duration-700" style={{ left: `calc(${pos(tsb)}% - 3px)` }} />
      </div>
      <div className="flex justify-between text-[10px] text-zinc-500 mt-2 uppercase tracking-wide">
        <span>High risk</span><span>Optimal</span><span>Fresh</span><span>Detraining</span>
      </div>
      <p className="text-xs text-zinc-400 mt-3">Form of <b className="num text-zinc-200">{sg(tsb)}</b>. The productive band is −10 to +5. CTL/ATL are computed here from {source === 'Garmin' ? 'effort estimated from Garmin training load' : 'Strava Relative Effort'} (42-day and 7-day averages), not an official {source} metric.</p>
    </Card>
  );
}
