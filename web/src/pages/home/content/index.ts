import type { Lang } from '../../../lib/language';
import en from './en';
import es from './es';
import fr from './fr';
import type { Content } from './types';

export const content: Record<Lang, Content> = { en, es, fr };
export type { Content, SpokenLanguage, WorkItem } from './types';
