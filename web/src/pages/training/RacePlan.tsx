import { ChevronLeft, ChevronRight, Flag, Layers } from 'lucide-react';
import { useState } from 'react';
import { Card } from './Card';
import { addDays, formatDate, mondayIso, weekIndex } from './dates';
import { RaceCountdowns } from './RaceCountdowns';
import type { AthleteData } from './types';
import { useToday } from './useToday';
import { WeekActivities } from './WeekActivities';
import { WeeklyVolume } from './WeeklyVolume';
import { WeekPlan } from './WeekPlan';

const ARROW = 'w-9 h-9 grid place-items-center rounded-lg border border-line text-zinc-300 hover:border-strava disabled:opacity-30 disabled:cursor-not-allowed';

export function RacePlan({ data }: { data: AthleteData }) {
  const { racePlan: rp, history } = data;
  const today = useToday();
  const [picked, setPicked] = useState<string | null>(null); // Monday of the week on show; null = this week
  const thisWeek = mondayIso(today);
  const firstWeek = history.length ? mondayIso(history[0].date) : thisWeek;
  const planned = rp.weeks[rp.weeks.length - 1].start;
  const lastWeek = planned > thisWeek ? planned : thisWeek;
  const start = picked || thisWeek;
  const week = start >= thisWeek ? rp.weeks.find(w => w.start === start) : undefined;
  const calendar = rp.calendar.find(w => w.start === start);
  const runKm = history.filter(a => a.group === 'Run' && a.date >= start && a.date <= addDays(start, 6)).reduce((t, a) => t + a.km, 0);
  const rampNow = weekIndex(rp.calendar, today);

  return (
    <Card id="race" icon={Flag} title="Road to Paris Marathon 2027 · Race Plan" subtitle={`Follow my training to my second marathon · week ${rampNow + 1} of ${rp.weeksTotal}`}>
      <div className="flex justify-center mb-4">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full bg-violet/15 text-violet border border-violet/30">
          <Layers size={12} /> {rp.calendar[rampNow].phase}
        </span>
      </div>

      <RaceCountdowns races={rp.races} today={today} />

      <div className="flex items-center justify-center gap-2 mb-2">
        <button type="button" className={ARROW} aria-label="Previous week" disabled={start <= firstWeek} onClick={() => setPicked(addDays(start, -7))}><ChevronLeft size={16} /></button>
        <span aria-live="polite" className="num text-xs text-zinc-300 min-w-[11rem]">{formatDate(start)} to {formatDate(addDays(start, 6))} {addDays(start, 6).slice(0, 4)}{start === thisWeek ? ' (this week)' : ''}</span>
        <button type="button" className={ARROW} aria-label="Next week" disabled={start >= lastWeek} onClick={() => setPicked(addDays(start, 7))}><ChevronRight size={16} /></button>
      </div>
      {week ? <WeekPlan week={week} today={today} asOf={data.generated} note={rp.notes[0]} /> : (
        <>
          {calendar && <p className="num text-xs text-zinc-400 mb-2">{calendar.phase} · ran {Math.round(runKm)}{calendar.km != null && ` of ${Math.round(calendar.km)} planned`} km</p>}
          <WeekActivities start={start} history={history} effortLabel={data.effortLabel} />
        </>
      )}

      <WeeklyVolume plan={rp} history={history} today={today} />
    </Card>
  );
}
