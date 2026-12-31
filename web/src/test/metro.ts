import type { MetroData } from '../pages/metro/types';

/** A small made-up data file: one quiet line and one with a disruption. */
export const metro: MetroData = {
  generated_at: '2026-12-31T10:00:00+01:00',
  history_start: '2026-11-12',
  summary: { lines_total: 2, lines_disrupted: 1, lines_normal: 1 },
  lines: [
    { code: '1', name: 'La Défense ↔ Château de Vincennes', color: '#FFCD00', status: 'normal', messages: [] },
    {
      code: '4', name: 'Clignancourt ↔ Bagneux', color: '#BE418D', status: 'perturbed',
      messages: [
        { severity: 'perturbed', title: 'Signal failure', body: 'Trains are delayed.', begin: '20261231T080000', end: '20261231T100000' },
        { severity: 'information', status: 'past', title: 'Old news' },
      ],
      stats: { by_month: { '2026-11': 2, '2026-12': 3 }, by_year: { '2026': 5 }, max_clear_days: 9, current_clear_streak: 0 },
    },
  ],
};
