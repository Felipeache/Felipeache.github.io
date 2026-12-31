import { useEffect, useState } from 'react';
import { isoDate } from './dates';

/** Today by the viewer's clock, not the day the data was built. */
export function useToday() {
  const [today, setToday] = useState(() => isoDate(new Date()));
  useEffect(() => {
    const id = window.setInterval(() => setToday(isoDate(new Date())), 60000);
    return () => window.clearInterval(id);
  }, []);
  return today;
}
