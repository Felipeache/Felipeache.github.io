
export interface WorkItem {
  kind: 'atWork' | 'own';
  title: string;
  text: string;
  href: string;
  link: string;
  stack?: string[];
  metric?: string;
  image?: string;
}

export interface SpokenLanguage {
  code: 'es' | 'fr' | 'en' | 'it';
  name: string;
  level: string;
  cefr?: string;
}

export interface Content {
  meta: { title: string; description: string };
  hero: {
    greeting: string;
    intro: string;
    life: string;
    role: string;
    certifiedLabel: string;
    certs: string[];
  };
  work: { title: string; atWork: string; own: string; note: string; items: WorkItem[] };
  how: { title: string; items: string[][] };
  contact: { title: string; cv: string };
  footer: string;
  languages: { speak: string; items: SpokenLanguage[] };
}
