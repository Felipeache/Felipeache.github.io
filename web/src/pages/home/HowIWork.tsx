import { Reveal } from '../../layout/Reveal';
import type { Content } from './content';

export function HowIWork({ t }: { t: Content }) {
  return (
    <section id="how">
      <Reveal className="wrap">
        <h2 id="how-title">{t.how.title}</h2>
        <div className="how-grid" id="how-grid">
          {t.how.items.map(([title, text]) => (
            <div key={title} className="how-card">
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
