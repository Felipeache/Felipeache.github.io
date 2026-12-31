import { addDays, isoDate, mondayIso } from '../pages/training/dates';
import type { AthleteData, RangeSummary } from '../pages/training/types';

/** A small made-up data file: one past week and the current one. */
const today = isoDate(new Date());
const monday = mondayIso(today);
const lastMonday = addDays(monday, -7);
const summary: RangeSummary = {
  dist: 12, elev: 100, time: 70, effort: 50,
  spark: { dist: [8, 9, 10, 12], elev: [50, 60, 70, 100], time: [50, 55, 60, 70], effort: [30, 35, 40, 50] },
  avg: { dist: 9, elev: 60, time: 55, effort: 35 },
};

export const athlete: AthleteData = {
  generated: today,
  source: 'Garmin',
  effortLabel: 'Training load',
  history: [{ date: lastMonday, sport: 'StrengthTraining', group: 'Other', km: 0, moving_s: 3600, elev: 0, effort: 20 }],
  ranges: { 'Last 7 Days': { All: summary } },
  racePlan: {
    calendar: [
      { start: lastMonday, end: addDays(lastMonday, 6), km: 30, type: 'load', group: 'Base', phase: 'Base 1' },
      { start: monday, end: addDays(monday, 6), km: 32, type: 'load', group: 'Base', phase: 'Base 2' },
    ],
    phases: [{ group: 'Base', purpose: 'Build the base', start: lastMonday, end: addDays(monday, 6) }],
    raceDays: [],
    races: [{ key: 'marathon', name: 'Marathon', date: addDays(today, 100), estimate: '3:59:00', goalPace: '5:40', pb: '4:10:00', faster: 660 }],
    weeks: [{ start: monday, type: 'load', phase: 'Base 2', km: 32, doneKm: 5, behindKm: 0, sessions: [{ date: today, day: 'Mon', title: 'Easy run', detail: 'Keep it relaxed', km: 6, status: 'upcoming' }] }],
    weeksTotal: 2,
    ramp: [{ start: lastMonday, km: 30, type: 'load', phase: 'Base 1' }, { start: monday, km: null, type: 'load', phase: 'Base 2' }],
    peakKm: 60,
    recent4wKm: 25,
    notes: ['Paces are a guide.'],
  },
  latestRuns: [{ when: 'Yesterday', dist: 6.2, pace: '5:50', time: '36:10', hr: 150, elev: 40 }],
  load: { ctl: 30, atl: 35, tsb: -5, ctl_d: 1, atl_d: 2 },
};
