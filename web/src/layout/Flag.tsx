import type { SpokenLanguage } from '../pages/home/content';

const FLAGS = {
  es: (
    <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/></svg>
  ),
  en: (
    <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#fff" strokeWidth="8"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" strokeWidth="3"/><path d="M30,0 V40 M0,20 H60" stroke="#fff" strokeWidth="12"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" strokeWidth="7"/></svg>
  ),
  fr: (
    <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="20" height="40" fill="#002395"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ED2939"/></svg>
  ),
  it: (
    <svg viewBox="0 0 60 40" aria-hidden="true" focusable="false"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#CE2B37"/></svg>
  ),
};

export const Flag = ({ code }: { code: SpokenLanguage['code'] }) => FLAGS[code];
