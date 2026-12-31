import { useState } from 'react';
import { track } from '../lib/analytics';
import { pickLanguage, storeLanguage, type Lang } from '../lib/language';
import { reducedMotion } from '../lib/motion';
import { useClientLayoutEffect } from './useClientLayoutEffect';

/**
 * The visitor's language. A page that only exists in English passes `multilingual: false`,
 * which leaves their stored choice alone.
 */
export function useLanguage(multilingual: boolean) {
  const [lang, setLang] = useState<Lang>('en');
  const [swapping, setSwapping] = useState(false);
  const [ready, setReady] = useState(false);

  useClientLayoutEffect(() => {
    if (multilingual) setLang(pickLanguage());
    setReady(true);
  }, [multilingual]);

  const changeLanguage = (next: Lang) => {
    track('click/lang-' + next);
    storeLanguage(next);
    if (reducedMotion()) return setLang(next);
    setSwapping(true);
    window.setTimeout(() => {
      setLang(next);
      requestAnimationFrame(() => setSwapping(false));
    }, 160);
  };

  return { lang, ready, swapping, changeLanguage };
}
