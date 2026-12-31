import { Activity, BatteryCharging, Gauge, HeartPulse, Moon } from 'lucide-react';
import { Card } from './Card';
import { formatDate } from './dates';
import { Sparkline } from './Sparkline';
import type { RecoveryDay } from './types';

const MEASURES = [
  { key: 'sleep', label: 'Sleep', unit: 'h', icon: Moon, color: '#60A5FA' },
  { key: 'hrv', label: 'HRV', unit: 'ms', icon: Activity, color: '#8B5CF6' },
  { key: 'rhr', label: 'Resting HR', unit: 'bpm', icon: HeartPulse, color: '#FC4C02' },
  { key: 'stress', label: 'Stress', unit: 'avg', icon: Gauge, color: '#F59E0B' },
  { key: 'bb', label: 'Body Battery', unit: 'peak', icon: BatteryCharging, color: '#10B981' },
] as const;

/** Health data. Only ever shown on my own computer: the site is published without it. */
export function Recovery({ days }: { days: RecoveryDay[] }) {
  return (
    <Card id="recovery" title="Recovery" subtitle={`Only on this computer · last ${days.length} days from Garmin · dashed line = average`}>
      <div className="grid grid-cols-2 xl:grid-cols-5 gap-3">
        {MEASURES.map(({ key, label, unit, icon: Icon, color }) => {
          const rows = days.filter(d => d[key] != null);
          const last = rows[rows.length - 1];
          const values = rows.map(d => d[key]!);
          const avg = values.length ? values.reduce((a, v) => a + v, 0) / values.length : 0;
          return (
            <div key={key} className="bg-bg/60 border border-line rounded-xl p-3">
              <div className="flex items-center justify-center gap-1.5 text-xs text-zinc-400 font-medium"><Icon size={14} /> {label}</div>
              {last ? (
                <>
                  <div className="mt-1"><span className="num text-2xl font-bold">{key === 'sleep' ? last.sleep!.toFixed(1) : last[key]}</span> <span className="text-xs text-zinc-500">{unit}</span></div>
                  <div className="num text-[11px] text-zinc-500 mb-1">{formatDate(last.date)}{key === 'hrv' && last.hrvLow ? ` · range ${last.hrvLow}–${last.hrvHigh}` : ''}{key === 'sleep' && last.sleepScore ? ` · score ${last.sleepScore}` : ''}</div>
                  {rows.length > 1 && <Sparkline series={values} avg={avg} color={color} />}
                </>
              ) : <div className="text-xs text-zinc-600 mt-2">no data</div>}
            </div>
          );
        })}
      </div>
    </Card>
  );
}
