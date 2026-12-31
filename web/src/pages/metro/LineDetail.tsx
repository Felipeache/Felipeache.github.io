import { CountTable } from './CountTable';
import { parisKeys } from './format';
import { LineBadge } from './LineBadge';
import { Messages } from './Messages';
import type { Line, LineStats, MetroText } from './types';

const NO_STATS: LineStats = { by_month: {}, by_year: {}, max_clear_days: 0, current_clear_streak: 0 };

export function LineDetail({ line, labels }: { line?: Line; labels: MetroText['labels'] }) {
  if (!line) return <div className="detail-panel" id="detail-panel"><p className="muted">{labels.select}</p></div>;
  const stats = line.stats || NO_STATS;
  const { month, year } = parisKeys();
  const boxes: [number, string][] = [
    [stats.by_year[year] || 0, labels.yearTotal],
    [stats.by_month[month] || 0, labels.monthTotal],
    [stats.max_clear_days || 0, labels.maxClear],
    [stats.current_clear_streak || 0, labels.currentClear],
  ];
  return (
    <div className="detail-panel" id="detail-panel">
      <div className="detail-head">
        <LineBadge line={line} />
        <div>
          <h3>{'Line ' + line.code}</h3>
          <p className="muted">{line.name}</p>
          <span className={'status-pill ' + line.status}>{labels[line.status] || line.status}</span>
        </div>
      </div>
      <Messages messages={(line.messages || []).filter(m => m.status !== 'past')} labels={labels} />
      <div className="stats-grid">
        {boxes.map(([value, label]) => (
          <div key={label} className="stat-box">
            <p className="num">{value}</p>
            <p className="lbl">{label}</p>
          </div>
        ))}
      </div>
      <CountTable title={labels.byMonth} counts={stats.by_month} empty={labels.noneYet} />
      <CountTable title={labels.byYear} counts={stats.by_year} empty={labels.noneYet} />
    </div>
  );
}
