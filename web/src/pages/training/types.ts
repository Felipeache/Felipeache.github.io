export type WeekType = 'load' | 'down' | 'race';
export type Group = 'Base' | 'Build' | 'Peak' | 'Race week' | 'Recovery' | 'Taper';

export interface Activity { date: string; sport: string; group: string; km: number; moving_s: number; elev: number; effort: number }
export interface Session {
  date: string; day: string; title: string; detail: string; km: number; doneKm?: number;
  status: 'rest' | 'done' | 'today' | 'upcoming' | 'missed' | 'no data';
}
export interface PlanWeek {
  start: string; type: WeekType; phase: string; km: number; doneKm: number;
  leftKm?: number | null; behindKm: number; sessions: Session[];
}
export interface CalendarWeek { start: string; end: string; km: number | null; type: WeekType; group: Group; phase: string }
export interface Race { key: string; name: string; date: string; estimate: string; goalPace: string; pb: string; faster: number }

export interface RacePlanData {
  calendar: CalendarWeek[];
  phases: { group: Group; purpose: string; start: string; end: string }[];
  raceDays: { date: string; name: string }[];
  races: Race[];
  weeks: PlanWeek[];
  weeksTotal: number;
  ramp: { start: string; km: number | null; type: WeekType; phase: string }[];
  peakKm: number;
  recent4wKm: number;
  notes: string[];
}

export type Metrics = 'dist' | 'elev' | 'time' | 'effort';
export interface RangeSummary extends Record<Metrics, number> {
  spark: Record<Metrics, number[]>;
  avg: Record<Metrics, number>;
}

/** data/athlete.js, written by the daily job. Public. */
export interface AthleteData {
  generated: string;
  source: string;
  effortLabel: string;
  history: Activity[];
  ranges: Record<string, Record<string, RangeSummary>>;
  racePlan: RacePlanData;
  latestRuns: { when: string; dist: number | string; pace: string; time: string; hr: number; elev: number }[];
  load: { ctl: number; atl: number; tsb: number; ctl_d: number; atl_d: number };
}

export interface Best { name: string; seconds: number; date: string }

/** athlete-private.js. Exists only on my own computer. */
export interface RecoveryDay {
  date: string; sleep?: number | null; sleepScore?: number | null; hrv?: number | null; hrvLow?: number | null;
  hrvHigh?: number | null; rhr?: number | null; stress?: number | null; bb?: number | null;
}

declare global {
  interface Window {
    ATHLETE?: AthleteData;
    ATHLETE_PRIVATE?: { recovery?: RecoveryDay[] };
    TRAINING_DATA?: { pbs?: { best?: (Best | null)[] } };
  }
}
