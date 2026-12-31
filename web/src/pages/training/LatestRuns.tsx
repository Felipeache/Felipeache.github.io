import { Activity } from 'lucide-react';
import { Card } from './Card';
import type { AthleteData } from './types';

export function LatestRuns({ runs }: { runs: AthleteData['latestRuns'] }) {
  return (
    <Card id="latest-run" icon={Activity} title="Latest runs">
      <ul className="space-y-2">
        {runs.map(r => (
          <li key={r.when} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-left rounded-xl border border-line bg-bg/40 px-3 py-2.5">
            <span className="text-xs text-zinc-400">{r.when}</span>
            <p className="num text-sm text-zinc-300">{r.dist} km @ {r.pace}/km · {r.time} · avg HR {r.hr} bpm · {r.elev} m gain</p>
          </li>
        ))}
      </ul>
    </Card>
  );
}
