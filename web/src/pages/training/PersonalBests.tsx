import { Card } from './Card';
import { formatDate } from './dates';
import { clock } from './format';
import type { Best } from './types';

const DISTANCES = [['5K', '5 km'], ['10K', '10 km'], ['Half-Marathon', '21 km (half marathon)'], ['Marathon', '42 km (marathon)']];
const TROPHY = ['M7 4h10v3a5 5 0 0 1-10 0V4z', 'M5 4H3v2a4 4 0 0 0 4 4M19 4h2v2a4 4 0 0 1-4 4', 'M10 15h4v3h2v2H8v-2h2z'];

export function PersonalBests({ best }: { best: (Best | null)[] }) {
  return (
    <Card id="pbs" title="All-time personal bests">
      <div className="trophies">
        {DISTANCES.map(([key, label]) => {
          const record = best.find(x => x && x.name === key);
          return (
            <article key={key} className="trophy-card">
              <div className="trophy-head">
                <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={record ? 'trophy earned' : 'trophy'}>
                  {TROPHY.map(d => <path key={d} d={d} />)}
                </svg>
                <h3>{label}</h3>
              </div>
              {record ? (
                <>
                  <p className="trophy-time">{clock(record.seconds)}</p>
                  <p className="trophy-date">{formatDate(record.date, { day: 'numeric', month: 'short', year: 'numeric' })}</p>
                </>
              ) : <p className="trophy-date">Not yet</p>}
            </article>
          );
        })}
      </div>
    </Card>
  );
}
