import { Flame, Mountain, Route, Timer, TrendingDown, TrendingUp, type LucideIcon } from 'lucide-react';
import { Card } from './Card';
import { formatMinutes, formatNumber } from './format';
import { Sparkline } from './Sparkline';
import type { Metrics, RangeSummary } from './types';

interface MetricProps { icon: LucideIcon; label: string; value: string; unit: string; delta: number; series: number[]; avg: number; color: string }

function Metric({ icon: Icon, label, value, unit, delta, series, avg, color }: MetricProps) {
  const up = delta >= 0;
  const Trend = up ? TrendingUp : TrendingDown;
  return (
    <div className="bg-bg/60 border border-line rounded-xl p-4 flex flex-col gap-2 transition-colors hover:border-strava/40">
      <div className="flex items-center justify-center gap-2 text-xs text-zinc-400 font-medium"><Icon size={14} /> {label}</div>
      <div className="flex items-baseline justify-center gap-1">
        <span className="num text-2xl font-bold tracking-tight">{value}</span>
        <span className="text-xs text-zinc-500">{unit}</span>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className={`num text-xs font-semibold inline-flex items-center gap-0.5 ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
          <Trend size={12} />{up ? '+' : ''}{delta.toFixed(1)}%
        </span>
        <Sparkline series={series} avg={avg} color={color} />
      </div>
    </div>
  );
}

/** The last seven days against the four weeks before. */
export function WeeklySummary({ summary: d, effortLabel }: { summary: RangeSummary; effortLabel: string }) {
  const change = (key: Metrics) => d.avg[key] ? ((d.spark[key][3] - d.avg[key]) / d.avg[key]) * 100 : 0;
  const series = (key: Metrics) => ({ delta: change(key), series: d.spark[key], avg: d.avg[key] });
  return (
    <Card id="summary" title="Weekly Summary" subtitle={<>All sports · vs average of the previous 4 weeks <span className="text-zinc-600">(dashed line)</span></>}>
      <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-400 mb-3"><span className="w-2 h-2 rounded-full bg-strava" /> Current</div>
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-3 pop">
        <Metric icon={Route} label="Distance" value={formatNumber(d.dist, d.dist < 100 ? 1 : 0)} unit="km" {...series('dist')} color="#FC4C02" />
        <Metric icon={Mountain} label="Elevation" value={formatNumber(d.elev)} unit="m" {...series('elev')} color="#D97757" />
        <Metric icon={Timer} label="Moving time" value={formatMinutes(d.time)} unit="" {...series('time')} color="#FC4C02" />
        <Metric icon={Flame} label={effortLabel} value={formatNumber(d.effort)} unit="pts" {...series('effort')} color="#8B5CF6" />
      </div>
    </Card>
  );
}
