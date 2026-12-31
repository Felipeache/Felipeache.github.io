import { Reveal } from '../../layout/Reveal';
import { Stats } from './Stats';
import type { SectionText } from './types';

export function Section({ section, listClassName }: { section: SectionText; listClassName?: string }) {
  return (
    <Reveal>
      <h2>{section.heading}</h2>
      {section.text && <p>{section.text}</p>}
      {section.stats && <Stats stats={section.stats} />}
      {section.steps && (
        <ol className="stepper" role="list">
          {section.steps.map((step, i) => (
            <li key={i} className="step">
              <span className="step-num">{i + 1}</span>
              <p className="step-text">{step}</p>
            </li>
          ))}
        </ol>
      )}
      {section.items && (
        <ul className={listClassName}>{section.items.map((item, i) => <li key={i}>{item}</li>)}</ul>
      )}
      {section.tags && (
        <div className="chips">{section.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}</div>
      )}
    </Reveal>
  );
}
