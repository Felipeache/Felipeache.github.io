import type { Lang } from '../../lib/language';

export interface Stat {
  num: string;
  unit?: string;
  label: string;
}

export interface SectionText {
  heading: string;
  text?: string;
  stats?: Stat[];
  steps?: string[];
  items?: string[];
  tags?: string[];
}

export interface DownloadText {
  button: string;
  size: string;
  verifyHeading: string;
  verify: string;
  expected: string;
  expectedSha: string;
  md5: string;
  sha256: string;
  commands: string[][];
  copy: string;
  copied: string;
}

export interface ProjectContent {
  meta: { title: string; description: string };
  back: string;
  note: string;
  title: string;
  lead: string;
  sections: SectionText[];
  impact?: { heading: string; stat?: Stat; text: string };
  privateNote: string;
  footer: string;
  /** Only the Android app has these three. */
  badges?: string[];
  screenshot?: { alt: string; caption: string };
  download?: DownloadText;
}

export type ProjectText = Record<Lang, ProjectContent>;
