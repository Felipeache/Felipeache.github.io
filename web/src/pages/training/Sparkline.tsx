export function Sparkline({ series, avg, color = '#FC4C02' }: { series: number[]; avg: number; color?: string }) {
  const w = 110, h = 34, pad = 3;
  const all = [...series, avg];
  const lo = Math.min(...all), hi = Math.max(...all);
  const span = hi - lo || 1;
  const x = (i: number) => pad + (i * (w - pad * 2)) / (series.length - 1);
  const y = (v: number) => h - pad - ((v - lo) / span) * (h - pad * 2);
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} aria-hidden="true">
      <line x1={pad} x2={w - pad} y1={y(avg)} y2={y(avg)} stroke="#6B7280" strokeDasharray="3 3" strokeWidth="1" />
      <polyline points={series.map((v, i) => `${x(i)},${y(v)}`).join(' ')} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx={x(series.length - 1)} cy={y(series[series.length - 1])} r="3" fill={color} />
    </svg>
  );
}
