import type { Group, WeekType } from './types';

export const TYPE_LABEL: Record<WeekType, string> = { load: 'Load week', down: 'Down week', race: 'Race week' };
export const TYPE_CLASS: Record<WeekType, string> = {
  load: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  down: 'bg-sky-500/15 text-sky-400 border-sky-500/30',
  race: 'bg-violet/15 text-violet border-violet/30',
};
export const GROUP_COLOR: Record<Group, string> = {
  Base: '#2DD4BF', Build: '#D97757', Peak: '#FC4C02', 'Race week': '#8B5CF6', Recovery: '#60A5FA', Taper: '#F59E0B',
};
