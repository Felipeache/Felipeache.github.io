export type Status = 'normal' | 'perturbed' | 'blocked' | 'information';

export interface Message {
  severity?: Status;
  status?: string;
  tags?: string[];
  title?: string;
  body?: string;
  begin?: string;
  end?: string;
}

export interface LineStats {
  by_month: Record<string, number>;
  by_year: Record<string, number>;
  max_clear_days: number;
  current_clear_streak: number;
}

export interface Line {
  code: string;
  name: string;
  color: string;
  status: Status;
  messages?: Message[];
  stats?: LineStats;
}

/** data/metro.js, written by scripts/sync_metro.py. */
export interface MetroData {
  generated_at: string;
  history_start?: string;
  summary: { lines_total: number; lines_disrupted: number; lines_normal: number };
  lines: Line[];
}

export type LabelKey =
  | 'empty' | 'lines' | 'detail' | 'select' | 'normal' | 'perturbed' | 'blocked' | 'information' | 'noMessages' | 'planned' | 'until'
  | 'yearTotal' | 'monthTotal' | 'maxClear' | 'currentClear' | 'byMonth' | 'byYear' | 'noneYet' | 'updated' | 'historyFrom'
  | 'disrupted' | 'normalNow' | 'total';

export interface MetroText {
  meta: { title: string; description: string };
  back: string;
  note: string;
  title: string;
  lead: string;
  footer: string;
  labels: Record<LabelKey, string>;
  how: { title: string; steps: string[] };
  credit: string;
}

declare global {
  interface Window { METRO_DATA?: MetroData }
}
