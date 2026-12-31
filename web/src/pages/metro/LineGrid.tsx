import { LineBadge } from './LineBadge';
import type { Line, MetroText } from './types';

interface Props {
  lines: Line[];
  selected?: string;
  labels: MetroText['labels'];
  onSelect: (code: string) => void;
}

export function LineGrid({ lines, selected, labels, onSelect }: Props) {
  return (
    <div className="line-grid" id="line-grid" role="list">
      {lines.map(line => (
        <button key={line.code} type="button" role="listitem" aria-pressed={line.code === selected}
          className={line.code === selected ? 'line-card is-selected' : 'line-card'} onClick={() => onSelect(line.code)}>
          <LineBadge line={line} />
          <div className="line-meta">
            <strong>{'Line ' + line.code}</strong>
            <p className="route">{line.name}</p>
            <span className={'status-pill ' + line.status}>{labels[line.status] || line.status}</span>
          </div>
        </button>
      ))}
    </div>
  );
}
