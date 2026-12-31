import { useEffect, useState } from 'react';
import { useInView } from '../../hooks/useInView';
import type { Stat } from './types';

const DURATION = 1100;

/** The number counts up from zero when the box is first seen. */
function StatBox({ stat }: { stat: Stat }) {
  const [ref, inView] = useInView<HTMLDivElement>();
  const [shown, setShown] = useState<string | null>(null);

  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let timer = 0;
    const tick = () => {
      const progress = Math.max(0, Math.min(1, (performance.now() - start) / DURATION));
      const eased = 1 - Math.pow(1 - progress, 3);
      setShown(progress < 1 ? String(Math.round(Number(stat.num) * eased)) : null);
      if (progress < 1) timer = window.setTimeout(tick, 16);
    };
    tick();
    return () => window.clearTimeout(timer);
  }, [inView, stat.num]);

  return (
    <div ref={ref} className={inView ? 'stat in' : 'stat'}>
      <p className="stat-value">
        <span className="count">{shown ?? stat.num}</span>
        {stat.unit && <span className="unit">{stat.unit}</span>}
      </p>
      <p className="stat-label">{stat.label}</p>
    </div>
  );
}

export function Stats({ stats }: { stats: Stat[] }) {
  return <div className="stats">{stats.map((stat, i) => <StatBox key={i} stat={stat} />)}</div>;
}
