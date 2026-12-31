import type { Filter } from './filters';
import { formatWhen } from './format';
import type { MetroData, MetroText } from './types';

interface Props {
  data: MetroData;
  labels: MetroText['labels'];
  filter: Filter;
  onFilter: (filter: Filter) => void;
}

/** The three counts, which also filter the lines below. */
export function Summary({ data, labels, filter, onFilter }: Props) {
  const filters: [Filter, string, number][] = [
    ['all', labels.total, data.summary.lines_total],
    ['disrupted', labels.disrupted, data.summary.lines_disrupted],
    ['normal', labels.normalNow, data.summary.lines_normal],
  ];
  return (
    <dl className="summary-strip" id="summary-line">
      {filters.map(([key, label, value]) => (
        <button key={key} type="button" aria-pressed={filter === key} onClick={() => onFilter(key)}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </button>
      ))}
      <div>
        <dt>{labels.updated}</dt>
        <dd>{formatWhen(data.generated_at)}</dd>
      </div>
    </dl>
  );
}
