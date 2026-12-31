import en from './en';
import es from './es';
import fr from './fr';
import type { Content, Lang } from './types';

export const content: Record<Lang, Content> = { en, es, fr };
export type { Content, Lang, SpokenLanguage, WorkItem } from './types';
