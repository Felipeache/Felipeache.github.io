import { useEffect } from 'react';

/** The seasonal script edits the page itself, so it starts only after React has rendered. */
export function useChristmas(ready: boolean) {
  useEffect(() => {
    if (!ready || document.getElementById('christmas-script')) return;
    const script = document.createElement('script');
    script.id = 'christmas-script';
    script.src = '/assets/christmas.js';
    document.body.appendChild(script);
  }, [ready]);
}
