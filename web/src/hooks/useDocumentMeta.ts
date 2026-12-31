import { useEffect } from 'react';
import type { Lang } from '../lib/language';

/** Keeps <html lang>, the tab title and the description in the chosen language. */
export function useDocumentMeta(ready: boolean, lang: Lang, meta: { title: string; description: string }) {
  useEffect(() => {
    if (!ready) return;
    document.documentElement.lang = lang;
    document.title = meta.title;
    document.querySelector('meta[name="description"]')?.setAttribute('content', meta.description);
  }, [ready, lang, meta]);
}
