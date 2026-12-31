import type { Line } from './types';

export type Filter = 'all' | 'disrupted' | 'normal';

export function matches(line: Line, filter: Filter) {
  const disrupted = line.status === 'perturbed' || line.status === 'blocked';
  return filter === 'all' || (filter === 'disrupted') === disrupted;
}
